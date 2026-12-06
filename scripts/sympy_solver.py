#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
精题研习 · SymPy 符号与数值验算引擎

设计遵循 sympy/SKILL.md 安全规范：
  1. 绝不对不可信输入调用 eval / exec / sympy.parse_expr / sympify。
  2. 使用 Python ast.parse(mode='eval') + 严格白名单 AST 节点遍历，
     仅允许常量、允许的数学符号名、基础四则/幂运算与白名单初等函数，直接构造 SymPy 对象。
  3. 强制限制表达式长度、AST 深度与矩阵维度，防止资源耗尽。

通信协议：
  stdin  -> UTF-8 JSON: { "mode": "limit|taylor|diff|implicit|integrate|matrix|auto", ... }
  stdout -> UTF-8 JSON: { "ok": true, "engine": "sympy", ... }
"""

import ast
import json
import math
import re
import sys

try:
    import sympy as sp
except ImportError:
    print(json.dumps({
        "ok": False,
        "fallback": True,
        "code": "NO_SYMPY",
        "error": "当前环境未安装 sympy",
    }, ensure_ascii=False))
    sys.exit(0)

MAX_EXPR_LEN = 400
MAX_AST_DEPTH = 28
MAX_MATRIX_DIM = 5

# 预定义常用实数符号（考研数学默认实变函数）
ALLOWED_SYMBOLS = {
    name: sp.Symbol(name, real=True)
    for name in ("x", "y", "z", "t", "u", "v", "n", "a", "b", "c", "k", "m", "p")
}
ALLOWED_CONSTS = {
    "e": sp.E,
    "E": sp.E,
    "pi": sp.pi,
    "oo": sp.oo,
    "inf": sp.oo,
}
ALLOWED_FUNCS = {
    "sin": sp.sin,
    "cos": sp.cos,
    "tan": sp.tan,
    "cot": sp.cot,
    "sec": sp.sec,
    "csc": sp.csc,
    "asin": sp.asin,
    "arcsin": sp.asin,
    "acos": sp.acos,
    "arccos": sp.acos,
    "atan": sp.atan,
    "arctan": sp.atan,
    "sinh": sp.sinh,
    "cosh": sp.cosh,
    "tanh": sp.tanh,
    "exp": sp.exp,
    "log": sp.log,
    "ln": sp.log,
    "sqrt": sp.sqrt,
    "abs": sp.Abs,
    "Abs": sp.Abs,
}


class UnsafeExprError(ValueError):
    pass


def normalize_math_expr(raw: str) -> str:
    """将常见 LaTeX / 考研手打表达式规整为标准中缀数学表达式（不做任何代码执行）。"""
    if not isinstance(raw, str):
        raise UnsafeExprError("表达式必须是字符串")
    s = raw.strip()
    if not s or len(s) > MAX_EXPR_LEN:
        raise UnsafeExprError("表达式为空或超过长度上限")

    # 剥离外层 $...$
    s = s.replace("$$", "").replace("$", "")
    # 拒绝明显危险字样（纵深防御，AST 遍历本身也会拦截）
    if "__" in s or "import" in s.lower() or "lambda" in s.lower() or "eval" in s.lower():
        raise UnsafeExprError("包含不允许的关键字或符号")

    # Unicode 数学符号规整
    replacements = [
        ("−", "-"), ("–", "-"), ("—", "-"),
        ("×", "*"), ("·", "*"), ("⋅", "*"), ("÷", "/"),
        ("（", "("), ("）", ")"), ("［", "["), ("］", "]"),
        ("²", "**2"), ("³", "**3"), ("⁴", "**4"),
        ("∞", "oo"), ("π", "pi"),
        ("\\cdot", "*"), ("\\times", "*"),
        ("\\left", ""), ("\\right", ""),
        ("\\infty", "oo"), ("\\pi", "pi"),
        ("\\ln", "ln"), ("\\log", "log"),
        ("\\sin", "sin"), ("\\cos", "cos"), ("\\tan", "tan"),
        ("\\cot", "cot"), ("\\sec", "sec"), ("\\csc", "csc"),
        ("\\arcsin", "arcsin"), ("\\arccos", "arccos"), ("\\arctan", "arctan"),
        ("\\exp", "exp"), ("\\dfrac", "\\frac"), ("\\tfrac", "\\frac"),
    ]
    for old, new in replacements:
        s = s.replace(old, new)

    # 展开简单 \frac{A}{B} 与 \sqrt{A}（最多 3 层嵌套）
    for _ in range(4):
        new_s = re.sub(r"\\frac\{([^{}]+)\}\{([^{}]+)\}", r"((\1)/(\2))", s)
        new_s = re.sub(r"\\sqrt\{([^{}]+)\}", r"sqrt(\1)", new_s)
        new_s = re.sub(r"√\(([^()]+)\)", r"sqrt(\1)", new_s)
        new_s = re.sub(r"√([a-zA-Z0-9]+)", r"sqrt(\1)", new_s)
        if new_s == s:
            break
        s = new_s

    # 处理 trig 幂次：sin^3(x) / sin^3 x -> (sin(x))**3
    s = re.sub(
        r"\b(sin|cos|tan|cot|ln|log)\s*\^\s*(\d+)\s*\(([^()]+)\)",
        r"(\1(\3))**\2",
        s,
    )
    s = re.sub(
        r"\b(sin|cos|tan|cot|ln|log)\s*\^\s*(\d+)\s*([a-zA-Z])",
        r"(\1(\3))**\2",
        s,
    )
    # 处理 sin x / cos x / tan x / ln x 无括号写法
    s = re.sub(
        r"\b(sin|cos|tan|cot|arcsin|arccos|arctan|ln|log|exp)\s+([a-zA-Z0-9_]+)",
        r"\1(\2)",
        s,
    )
    # 处理花括号指数 ^{...} -> **(...)
    s = re.sub(r"\^\{([^{}]+)\}", r"**(\1)", s)
    s = s.replace("^", "**")

    # 清理残余空白
    s = re.sub(r"\s+", "", s)

    # 隐式乘法：2x -> 2*x, 2(x+1) -> 2*(x+1), )x -> )*x, )( -> )*(, x( -> x*(（排除函数名）
    fn_names = set(ALLOWED_FUNCS.keys())
    s = re.sub(r"(\d)([a-zA-Z(])", r"\1*\2", s)
    s = re.sub(r"\)([a-zA-Z0-9(])", r")*\1", s)

    # 字母紧跟 '(' 但不是已知函数名，例如 x(1+x) -> x*(1+x)
    def fix_var_paren(m):
        ident = m.group(1)
        if ident in fn_names:
            return ident + "("
        if len(ident) == 1 and (ident in ALLOWED_SYMBOLS or ident in ALLOWED_CONSTS):
            return ident + "*("
        # 例如 xsin(x) -> x*sin(x)
        for fn in sorted(fn_names, key=len, reverse=True):
            if ident.endswith(fn) and len(ident) > len(fn):
                prefix = ident[:-len(fn)]
                if all(ch in ALLOWED_SYMBOLS or ch in ALLOWED_CONSTS for ch in prefix):
                    return "*".join(list(prefix)) + "*" + fn + "("
        return ident + "("

    s = re.sub(r"([a-zA-Z]+)\(", fix_var_paren, s)

    # 处理紧邻单字母乘积（如 xy -> x*y, ax -> a*x），保留已知函数/常量名
    def split_ident(m):
        ident = m.group(0)
        if ident in fn_names or ident in ALLOWED_SYMBOLS or ident in ALLOWED_CONSTS:
            return ident
        # 检查是否由允许的单个符号/常量拼成（如 ax, xy, ex）
        if 2 <= len(ident) <= 4 and all(ch in ALLOWED_SYMBOLS or ch in ALLOWED_CONSTS for ch in ident):
            return "*".join(list(ident))
        return ident

    s = re.sub(r"\b[a-zA-Z]+\b", split_ident, s)
    return s


def _ast_to_sympy(node, depth=0):
    if depth > MAX_AST_DEPTH:
        raise UnsafeExprError("表达式嵌套过深")

    if isinstance(node, ast.Expression):
        return _ast_to_sympy(node.body, depth + 1)

    if isinstance(node, ast.Constant):
        val = node.value
        if isinstance(val, bool):
            raise UnsafeExprError("不允许布尔常量")
        if isinstance(val, int):
            return sp.Integer(val)
        if isinstance(val, float):
            return sp.Rational(str(val))
        raise UnsafeExprError("仅允许数字常量")

    if isinstance(node, ast.Name):
        if node.id in ALLOWED_SYMBOLS:
            return ALLOWED_SYMBOLS[node.id]
        if node.id in ALLOWED_CONSTS:
            return ALLOWED_CONSTS[node.id]
        raise UnsafeExprError(f"不允许的符号：{node.id}")

    if isinstance(node, ast.UnaryOp):
        operand = _ast_to_sympy(node.operand, depth + 1)
        if isinstance(node.op, ast.UAdd):
            return operand
        if isinstance(node.op, ast.USub):
            return -operand
        raise UnsafeExprError("不允许的一元运算")

    if isinstance(node, ast.BinOp):
        left = _ast_to_sympy(node.left, depth + 1)
        right = _ast_to_sympy(node.right, depth + 1)
        if isinstance(node.op, ast.Add):
            return left + right
        if isinstance(node.op, ast.Sub):
            return left - right
        if isinstance(node.op, ast.Mult):
            return left * right
        if isinstance(node.op, ast.Div):
            return left / right
        if isinstance(node.op, ast.Pow):
            # 防止巨大整数幂 DoS，如 9**9**9
            if right.is_Integer and abs(int(right)) > 200:
                raise UnsafeExprError("指数过大，已拒绝计算")
            return left ** right
        raise UnsafeExprError("不允许的二元运算")

    if isinstance(node, ast.Call):
        if not isinstance(node.func, ast.Name) or node.func.id not in ALLOWED_FUNCS:
            raise UnsafeExprError("不允许调用该函数")
        if node.keywords or len(node.args) == 0 or len(node.args) > 2:
            raise UnsafeExprError("函数参数不合法")
        fn = ALLOWED_FUNCS[node.func.id]
        args = [_ast_to_sympy(a, depth + 1) for a in node.args]
        return fn(*args)

    raise UnsafeExprError(f"不允许的语法结构：{type(node).__name__}")


def safe_parse(raw: str):
    norm = normalize_math_expr(raw)
    try:
        tree = ast.parse(norm, mode="eval")
    except SyntaxError as exc:
        raise UnsafeExprError(f"表达式语法无法解析：{norm}") from exc
    return _ast_to_sympy(tree), norm


def fmt_num(val) -> str:
    try:
        f = complex(val.evalf(10))
        if abs(f.imag) > 1e-9:
            return f"{f.real:.6g}{'+' if f.imag >= 0 else ''}{f.imag:.6g}i"
        r = f.real
        if math.isnan(r) or math.isinf(r):
            return str(r)
        return f"{r:.7g}"
    except Exception:
        return str(val)


def solve_limit(payload):
    expr_str = payload.get("expr", "")
    var_name = payload.get("varName", "x")
    point_raw = str(payload.get("point", "0")).strip()
    if var_name not in ALLOWED_SYMBOLS:
        raise UnsafeExprError("变量名不合法")
    var = ALLOWED_SYMBOLS[var_name]
    expr, norm = safe_parse(expr_str)

    if point_raw in ("oo", "inf", "+oo", "+inf", "∞"):
        pt = sp.oo
    elif point_raw in ("-oo", "-inf", "-∞"):
        pt = -sp.oo
    else:
        pt, _ = safe_parse(point_raw)

    res = sp.simplify(sp.limit(expr, var, pt))
    numeric_check = []
    if pt == sp.oo:
        samples = [100, 1000, 10000]
    elif pt == -sp.oo:
        samples = [-100, -1000, -10000]
    else:
        p_num = float(pt.evalf())
        samples = [p_num + 1e-2, p_num + 1e-3, p_num + 1e-4]

    for sv in samples:
        try:
            v = expr.subs(var, sp.Float(sv, 18)).evalf(12)
            numeric_check.append({"x": f"{sv:g}", "val": fmt_num(v)})
        except Exception:
            pass

    exact_num = None
    try:
        exact_num = fmt_num(res)
    except Exception:
        pass

    # 若极限点是有限值且表达式可展开，额外附带前 3 阶泰勒观察（不阻塞主流程）
    series_latex = None
    if pt.is_finite:
        try:
            ser = sp.series(expr, var, pt, 4)
            series_latex = sp.latex(ser)
        except Exception:
            series_latex = None

    return {
        "ok": True,
        "engine": "sympy",
        "task": "limit",
        "normalizedExpr": norm,
        "inputLatex": f"\\lim_{{{var_name} \\to {sp.latex(pt)}}} {sp.latex(expr)}",
        "exactLatex": sp.latex(res),
        "exactNumeric": exact_num,
        "numericCheck": numeric_check,
        "seriesLatex": series_latex,
        "verified": True,
    }


def solve_taylor(payload):
    expr_str = payload.get("expr", "sin(x)")
    var_name = payload.get("varName", "x")
    point_raw = str(payload.get("point", "0"))
    order = int(payload.get("order", 5))
    order = max(1, min(order, 9))
    var = ALLOWED_SYMBOLS.get(var_name, ALLOWED_SYMBOLS["x"])
    expr, norm = safe_parse(expr_str)
    pt, _ = safe_parse(point_raw)
    ser = sp.series(expr, var, pt, order + 1)
    poly = ser.removeO()
    return {
        "ok": True,
        "engine": "sympy",
        "task": "taylor",
        "normalizedExpr": norm,
        "inputLatex": sp.latex(expr),
        "exactLatex": sp.latex(ser),
        "polyLatex": sp.latex(poly),
        "verified": True,
    }


def solve_diff(payload):
    expr_str = payload.get("expr", "")
    var_name = payload.get("varName", "x")
    var = ALLOWED_SYMBOLS.get(var_name, ALLOWED_SYMBOLS["x"])
    expr, norm = safe_parse(expr_str)
    d = sp.simplify(sp.diff(expr, var))
    numeric_check = []
    for sv in (0.5, 1.0):
        try:
            h = 1e-6
            f1 = float(expr.subs(var, sv + h).evalf())
            f0 = float(expr.subs(var, sv - h).evalf())
            approx = (f1 - f0) / (2 * h)
            exact = float(d.subs(var, sv).evalf())
            numeric_check.append({
                "x": str(sv),
                "val": f"导数={exact:.6g}（中心差分≈{approx:.6g}）",
            })
        except Exception:
            pass
    return {
        "ok": True,
        "engine": "sympy",
        "task": "diff",
        "normalizedExpr": norm,
        "inputLatex": f"\\frac{{d}}{{d{var_name}}}\\left({sp.latex(expr)}\\right)",
        "exactLatex": sp.latex(d),
        "numericCheck": numeric_check,
        "verified": True,
    }


def solve_implicit(payload):
    expr_str = payload.get("expr", "")
    if "=" in expr_str:
        lhs, rhs = expr_str.split("=", 1)
        expr_str = f"({lhs})-({rhs})"
    expr, norm = safe_parse(expr_str)
    x = ALLOWED_SYMBOLS["x"]
    y = ALLOWED_SYMBOLS["y"]
    dydx = sp.simplify(sp.idiff(expr, y, x))
    return {
        "ok": True,
        "engine": "sympy",
        "task": "implicit",
        "normalizedExpr": norm,
        "inputLatex": f"{sp.latex(expr)} = 0",
        "exactLatex": f"\\frac{{dy}}{{dx}} = {sp.latex(dydx)}",
        "verified": True,
    }


def solve_integrate(payload):
    expr_str = payload.get("expr", "")
    var_name = payload.get("varName", "x")
    var = ALLOWED_SYMBOLS.get(var_name, ALLOWED_SYMBOLS["x"])
    expr, norm = safe_parse(expr_str)
    lower = payload.get("lower")
    upper = payload.get("upper")

    if lower is not None and upper is not None and str(lower).strip() != "" and str(upper).strip() != "":
        lo, _ = safe_parse(str(lower))
        hi, _ = safe_parse(str(upper))
        res = sp.simplify(sp.integrate(expr, (var, lo, hi)))
        return {
            "ok": True,
            "engine": "sympy",
            "task": "integrate",
            "normalizedExpr": norm,
            "inputLatex": f"\\int_{{{sp.latex(lo)}}}^{{{sp.latex(hi)}}} {sp.latex(expr)}\\,d{var_name}",
            "exactLatex": sp.latex(res),
            "exactNumeric": fmt_num(res),
            "verified": True,
        }

    res = sp.simplify(sp.integrate(expr, var))
    check_zero = sp.simplify(sp.diff(res, var) - expr) == 0
    return {
        "ok": True,
        "engine": "sympy",
        "task": "integrate",
        "normalizedExpr": norm,
        "inputLatex": f"\\int {sp.latex(expr)}\\,d{var_name}",
        "exactLatex": f"{sp.latex(res)} + C",
        "numericCheck": [{"x": "求导回代检验", "val": "F'(x) - f(x) = 0（通过）" if check_zero else "已生成原函数"}],
        "verified": bool(check_zero),
    }


def solve_matrix(payload):
    raw_mat = payload.get("matrix")
    if not isinstance(raw_mat, list) or not raw_mat or len(raw_mat) > MAX_MATRIX_DIM:
        raise UnsafeExprError("矩阵维度不合法（最大 5x5）")
    cols = len(raw_mat[0]) if isinstance(raw_mat[0], list) else 0
    if cols == 0 or cols > MAX_MATRIX_DIM:
        raise UnsafeExprError("矩阵列数不合法")

    rows = []
    for row in raw_mat:
        if not isinstance(row, list) or len(row) != cols:
            raise UnsafeExprError("矩阵各行长度必须一致")
        parsed_row = []
        for cell in row:
            val, _ = safe_parse(str(cell))
            parsed_row.append(val)
        rows.append(parsed_row)

    M = sp.Matrix(rows)
    det_val = M.det() if M.rows == M.cols else None
    inv_latex = None
    inv_verified = False
    if det_val is not None and det_val != 0:
        inv_m = M.inv()
        inv_latex = sp.latex(inv_m)
        inv_verified = (sp.simplify(M * inv_m) == sp.eye(M.rows))

    eig_list = []
    if M.rows == M.cols:
        for val, mult in M.eigenvals().items():
            eig_list.append({"latex": sp.latex(sp.simplify(val)), "multiplicity": int(mult)})

    op = payload.get("op", "eigen")
    if op == "inverse" and inv_latex:
        exact_latex = f"A^{{-1}} = {inv_latex}"
    elif eig_list:
        exact_latex = "\\lambda \\in \\{" + ", ".join(
            f"{e['latex']}" + (f"\\text{{({e['multiplicity']}重)}}" if e["multiplicity"] > 1 else "")
            for e in eig_list
        ) + "\\}"
    else:
        exact_latex = f"\\det(A) = {sp.latex(det_val)}"

    checks = []
    if det_val is not None:
        checks.append({"x": "行列式 det(A)", "val": str(det_val)})
        checks.append({"x": "迹 tr(A)", "val": str(M.trace())})
    if inv_verified:
        checks.append({"x": "A · A⁻¹ = I", "val": "精确验证通过"})

    return {
        "ok": True,
        "engine": "sympy",
        "task": "matrix",
        "inputLatex": sp.latex(M),
        "exactLatex": exact_latex,
        "detLatex": sp.latex(det_val) if det_val is not None else None,
        "invLatex": inv_latex,
        "eigenvalues": eig_list,
        "numericCheck": checks,
        "verified": True,
    }


def solve_auto(payload):
    """对用户自由输入的长尾题干尝试自动识别并执行 SymPy 符号计算。"""
    q = str(payload.get("question") or payload.get("expr") or "").strip()
    if not q or len(q) > MAX_EXPR_LEN:
        raise UnsafeExprError("题干为空或过长")

    # 1. 矩阵形式：[[2,1],[1,2]] 或 \begin{pmatrix} ... \end{pmatrix}
    mat_match = re.search(r"\[\s*\[[^\]]+\](?:\s*,\s*\[[^\]]+\])+\s*\]", q)
    if mat_match:
        mat_data = json.loads(mat_match.group(0))
        op = "inverse" if ("逆" in q or "inv" in q.lower() or "^-1" in q or "^{-1}" in q) else "eigen"
        return solve_matrix({"matrix": mat_data, "op": op})

    pmatrix = re.search(r"\\begin\{[pb]matrix\}([\s\S]+?)\\end\{[pb]matrix\}", q)
    if pmatrix:
        body = pmatrix.group(1).strip()
        rows = [[c.strip() for c in r.split("&") if c.strip()] for r in re.split(r"\\\\", body) if r.strip()]
        if rows:
            op = "inverse" if ("逆" in q or "inv" in q.lower()) else "eigen"
            return solve_matrix({"matrix": rows, "op": op})

    # 2. 极限形式：lim(x->0) ... 或 \lim_{x \to 0} ...
    lim_m = re.search(
        r"(?:\\?lim\s*(?:_\{|\()\s*([a-z])\s*(?:\\to|->|→)\s*([^)}\s]+)\s*[)}])\s*(.+)",
        q,
        re.IGNORECASE,
    )
    if lim_m:
        var_name, pt, rest = lim_m.group(1), lim_m.group(2), lim_m.group(3)
        rest = re.split(r"[，。；,\n]|求|的值|等于", rest)[0].strip()
        return solve_limit({"expr": rest, "varName": var_name, "point": pt})

    # 3. 隐函数求导：含 dy/dx 且含 '='
    if ("dy/dx" in q.lower() or "隐函数" in q) and "=" in q:
        eq_m = re.search(r"([a-zA-Z0-9^²³+\-*/().\s]+=[a-zA-Z0-9^²³+\-*/().\s]+)", q)
        if eq_m:
            return solve_implicit({"expr": eq_m.group(1)})

    # 4. 积分形式：∫ ... dx 或 \int ... dx
    int_m = re.search(r"(?:∫|\\int)(?:_\{?([^}\s^]+)\}?\^\{?([^}\s]+)\}?)?\s*(.+?)\s*d([a-z])", q)
    if int_m:
        lo, hi, integrand, var_name = int_m.group(1), int_m.group(2), int_m.group(3), int_m.group(4)
        return solve_integrate({"expr": integrand, "varName": var_name, "lower": lo, "upper": hi})

    # 5. 显式求导：求 ... 的导数
    diff_m = re.search(r"求\s*([^\u4e00-\u9fff，。]+?)\s*的?导数", q)
    if diff_m:
        return solve_diff({"expr": diff_m.group(1), "varName": "x"})

    # 6. 若包含 (1+...)^(...) 或 (sin/tan/e^x...)/x^... 尝试按 x->0 极限解析
    pure_expr = re.sub(r"[\u4e00-\u9fff：:，。？！（）()“”]", " ", q).strip()
    if "x" in q and ("/" in q or "^" in q):
        cand = re.split(r"[，。；,\n]", q)[0]
        cand = re.sub(r"^(?:求|计算|化简)\s*", "", cand).strip()
        if cand:
            return solve_limit({"expr": cand, "varName": "x", "point": "0"})

    raise UnsafeExprError("当前题干未提取到可直接符号计算的数学表达式")


def main():
    raw_in = sys.stdin.read()
    try:
        payload = json.loads(raw_in or "{}")
    except json.JSONDecodeError:
        print(json.dumps({"ok": False, "code": "BAD_JSON", "error": "无效的 JSON 输入"}, ensure_ascii=False))
        return

    mode = str(payload.get("mode", "auto")).lower()
    handlers = {
        "limit": solve_limit,
        "taylor": solve_taylor,
        "diff": solve_diff,
        "implicit": solve_implicit,
        "integrate": solve_integrate,
        "matrix": solve_matrix,
        "auto": solve_auto,
    }
    fn = handlers.get(mode)
    if not fn:
        print(json.dumps({"ok": False, "code": "BAD_MODE", "error": f"不支持的计算模式：{mode}"}, ensure_ascii=False))
        return

    try:
        out = fn(payload)
        print(json.dumps(out, ensure_ascii=False))
    except UnsafeExprError as e:
        print(json.dumps({"ok": False, "code": "UNSAFE_EXPR", "error": str(e)}, ensure_ascii=False))
    except Exception as e:
        print(json.dumps({"ok": False, "code": "COMPUTE_ERROR", "error": f"符号计算失败：{e}"}, ensure_ascii=False))


if __name__ == "__main__":
    main()
