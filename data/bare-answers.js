/**
 * 裸 AI 回答（生成物，勿手改）
 *
 * 由 tools/gen-bare.js 于 2026-11-28T13:49:27.211Z 调用 MiniMax-M3 真实生成。
 * 用途：作为「没有 SOP 的 AI 会怎么答」的对照证据。
 *
 * gaps 字段是人工按实际输出标注的"它缺了什么"，
 * 不是模板文案 —— 每题缺的都不一样，必须对照着写。
 */

window.BARE_ANSWERS = {
  "p-taylor-sinx": {
    "content": "可以利用泰勒展开：\n\n\\[\n\\sin x=x-\\frac{x^3}{3!}+O(x^5)\n\\]\n\n因此\n\n\\[\n\\sin x-x=-\\frac{x^3}{6}+O(x^5).\n\\]\n\n两边除以 \\(x^3\\)：\n\n\\[\n\\frac{\\sin x-x}{x^3}\n=-\\frac16+O(x^2).\n\\]\n\n令 \\(x\\to0\\)，得到\n\n\\[\n\\boxed{\\displaystyle \\lim_{x\\to0}\\frac{\\sin x-x}{x^3}=-\\frac16}.\n\\]\n\n也可以连续使用三次洛必达法则：\n\n\\[\n\\lim_{x\\to0}\\frac{\\sin x-x}{x^3}\n=\\lim_{x\\to0}\\frac{\\cos x-1}{3x^2}\n=\\lim_{x\\to0}\\frac{-\\sin x}{6x}\n=\\lim_{x\\to0}\\frac{-\\cos x}{6}\n=-\\frac16.\n\\]",
    "model": "MiniMax-M3",
    "at": "2026-11-28",
    "ms": 7685,
    "tokens": 476,
    "gaps": []
  },
  "p-lhopital-lnx": {
    "content": "这是典型的 **\\(0/0\\) 型极限**：\n\n\\[\n\\lim_{x\\to1}\\frac{\\ln x}{x-1}\n\\]\n\n当 \\(x\\to1\\) 时，\\(\\ln x\\to0\\)，\\(x-1\\to0\\)。使用洛必达法则：\n\n\\[\n\\lim_{x\\to1}\\frac{\\ln x}{x-1}\n=\\lim_{x\\to1}\\frac{\\frac1x}{1}\n=\\frac{1}{1}=1.\n\\]\n\n因此答案是：\n\n\\[\n\\boxed{1}\n\\]",
    "model": "MiniMax-M3",
    "at": "2026-11-28",
    "ms": 2857,
    "tokens": 277,
    "gaps": []
  },
  "p-tan-sin": {
    "content": "利用三角恒等式化简：\n\n\\[\n\\begin{aligned}\n\\lim_{x\\to0}\\frac{\\tan x-\\sin x}{\\sin^3x}\n&=\\lim_{x\\to0}\\frac{\\frac{\\sin x}{\\cos x}-\\sin x}{\\sin^3x}\\\\\n&=\\lim_{x\\to0}\\frac{\\sin x(1-\\cos x)}{\\sin^3x\\cos x}\\\\\n&=\\lim_{x\\to0}\\frac{1-\\cos x}{\\sin^2x\\cos x}.\n\\end{aligned}\n\\]\n\n又因为\n\n\\[\n\\sin^2x=(1-\\cos x)(1+\\cos x),\n\\]\n\n所以\n\n\\[\n\\frac{1-\\cos x}{\\sin^2x\\cos x}\n=\\frac{1}{(1+\\cos x)\\cos x}.\n\\]\n\n因此\n\n\\[\n\\boxed{\\lim_{x\\to0}\\frac{\\tan x-\\sin x}{\\sin^3x}\n=\\frac{1}{(1+1)\\cdot1}=\\frac12}.\n\\]",
    "model": "MiniMax-M3",
    "at": "2026-11-28",
    "ms": 3919,
    "tokens": 441,
    "gaps": []
  },
  "p-1inf-power": {
    "content": "这是典型的 \\(1^\\infty\\) 型极限：\n\n\\[\n\\lim_{x\\to 0}(1+2x)^{1/x}.\n\\]\n\n令 \\(t=2x\\)，则 \\(x=\\frac t2\\)，且 \\(t\\to0\\)。于是\n\n\\[\n(1+2x)^{1/x}\n=(1+t)^{2/t}\n=\\left[(1+t)^{1/t}\\right]^2.\n\\]\n\n利用标准极限\n\n\\[\n\\lim_{t\\to0}(1+t)^{1/t}=e,\n\\]\n\n可得\n\n\\[\n\\boxed{\\lim_{x\\to0}(1+2x)^{1/x}=e^2}.\n\\]\n\n也可以取对数验证：\n\n\\[\n\\ln L=\\lim_{x\\to0}\\frac{\\ln(1+2x)}x\n=2\\lim_{x\\to0}\\frac{\\ln(1+2x)}{2x}=2,\n\\]\n\n所以 \\(L=e^2\\)。",
    "model": "MiniMax-M3",
    "at": "2026-11-28",
    "ms": 2785,
    "tokens": 368,
    "gaps": []
  },
  "p-seq-monotone": {
    "content": "关键是：**先证明数列有界，再证明它单调递增**，从而利用单调有界定理得到极限。\n\n### 1. 证明 \\(0<x_n<2\\)\n\n因为\n\\[\nx_1=\\sqrt2<2.\n\\]\n\n若 \\(0<x_n<2\\)，则\n\\[\n2<2+x_n<4,\n\\]\n所以\n\\[\n\\sqrt2<\\sqrt{2+x_n}<2.\n\\]\n即\n\\[\n0<x_{n+1}<2.\n\\]\n\n由数学归纳法，对任意 \\(n\\ge1\\)，都有\n\\[\n0<x_n<2.\n\\]\n\n因此数列 \\(\\{x_n\\}\\) 有上界 \\(2\\)。\n\n### 2. 证明数列单调递增\n\n由于 \\(x_n>0\\)，且 \\(x_n<2\\)，有\n\\[\nx_{n+1}>x_n\n\\iff \\sqrt{2+x_n}>x_n\n\\iff 2+x_n>x_n^2.\n\\]\n而\n\\[\n2+x_n-x_n^2=(2-x_n)(x_n+1)>0,\n\\]\n所以\n\\[\nx_{n+1}>x_n.\n\\]\n\n因此，\\(\\{x_n\\}\\) 是单调递增数列，并且有上界 \\(2\\)，故其极限存在。设\n\\[\n\\lim_{n\\to\\infty}x_n=L.\n\\]\n\n### 3. 求极限\n\n对递推式\n\\[\nx_{n+1}=\\sqrt{2+x_n}\n\\]\n两边取极限，利用根号函数的连续性，得到\n\\[\nL=\\sqrt{2+L}.\n\\]\n因为 \\(L>0\\)，两边平方：\n\\[\nL^2=2+L,\n\\]\n即\n\\[\nL^2-L-2=0,\n\\]\n所以\n\\[\n(L-2)(L+1)=0.\n\\]\n由于 \\(L>0\\)，舍去 \\(L=-1\\)，得到\n\\[\n\\boxed{L=2}.\n\\]\n\n因此\n\\[\n\\boxed{\\lim_{n\\to\\infty}x_n=2}.\n\\]",
    "model": "MiniMax-M3",
    "at": "2026-11-28",
    "ms": 72205,
    "tokens": 1060,
    "gaps": []
  },
  "p-linalg-inverse": {
    "content": "对于二阶矩阵\n\\[\nA=\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix},\n\\]\n若 \\(ad-bc\\neq 0\\)，则\n\\[\nA^{-1}=\\frac1{ad-bc}\\begin{pmatrix}d&-b\\\\-c&a\\end{pmatrix}.\n\\]\n\n这里\n\\[\n\\det A=1\\cdot4-2\\cdot3=-2\\neq0,\n\\]\n所以 \\(A\\) 可逆。于是\n\\[\nA^{-1}\n=\\frac1{-2}\\begin{pmatrix}4&-2\\\\-3&1\\end{pmatrix}\n=\\begin{pmatrix}\n-2&1\\\\[2pt]\n\\frac32&-\\frac12\n\\end{pmatrix}.\n\\]\n\n因此，\n\\[\n\\boxed{A^{-1}=\\begin{pmatrix}-2&1\\\\ \\frac32&-\\frac12\\end{pmatrix}}.\n\\]",
    "model": "MiniMax-M3",
    "at": "2026-11-28",
    "ms": 3042,
    "tokens": 291,
    "gaps": []
  },
  "p-linalg-eigen": {
    "content": "对矩阵  \n\\[\nA=\\begin{pmatrix}2&1\\\\1&2\\end{pmatrix}\n\\]\n求特征值，需要解特征方程\n\\[\n\\det(A-\\lambda I)=0.\n\\]\n\n计算行列式：\n\\[\n\\begin{aligned}\n\\det(A-\\lambda I)\n&=\\begin{vmatrix}\n2-\\lambda&1\\\\\n1&2-\\lambda\n\\end{vmatrix}\\\\\n&=(2-\\lambda)^2-1\\\\\n&=\\lambda^2-4\\lambda+3\\\\\n&=(\\lambda-1)(\\lambda-3).\n\\end{aligned}\n\\]\n\n令其等于 \\(0\\)，得到\n\\[\n\\lambda_1=1,\\qquad \\lambda_2=3.\n\\]\n\n因此，\\(A\\) 的全部特征值为  \n\\[\n\\boxed{1,\\ 3}.\n\\]",
    "model": "MiniMax-M3",
    "at": "2026-11-28",
    "ms": 1763,
    "tokens": 247,
    "gaps": []
  },
  "p-prob-bayes": {
    "content": "用**贝叶斯公式**。\n\n设：\n\n- \\(D\\)：实际患病，\\(P(D)=0.1\\%=0.001\\)\n- \\(+\\)：检测结果为阳性\n- 真阳性率：\\(P(+\\mid D)=99\\%=0.99\\)\n- 假阳性率：\\(P(+\\mid D^c)=5\\%=0.05\\)\n\n根据全概率公式：\n\n\\[\nP(+)=P(+\\mid D)P(D)+P(+\\mid D^c)P(D^c)\n\\]\n\n\\[\n=0.99\\times0.001+0.05\\times0.999\n=0.00099+0.04995\n=0.05094\n\\]\n\n因此，检出阳性后实际患病的概率为：\n\n\\[\nP(D\\mid +)\n=\\frac{P(+\\mid D)P(D)}{P(+)}\n=\\frac{0.99\\times0.001}{0.05094}\n\\approx0.0194\n\\]\n\n即：\n\n\\[\n\\boxed{P(D\\mid +)\\approx1.94\\%}\n\\]\n\n也可以用人数直观理解：假设检测 \\(10\\) 万人，其中约 \\(100\\) 人患病，阳性 \\(99\\) 人；其余 \\(99900\\) 人未患病，其中假阳性约 \\(4995\\) 人。因此阳性总人数为 \\(5094\\)，其中真正患病的概率为\n\n\\[\n\\frac{99}{99+4995}=\\frac{99}{5094}\\approx1.94\\%.\n\\]\n\n虽然检测灵敏度很高，但由于患病率很低，未患病者产生的假阳性人数远多于真正患病的阳性人数。",
    "model": "MiniMax-M3",
    "at": "2026-11-28",
    "ms": 5526,
    "tokens": 723,
    "gaps": []
  },
  "p-prob-expectation": {
    "content": "已知  \n\\[\nX\\sim B\\left(3,\\frac12\\right),\n\\]\n即 \\(X\\) 服从二项分布，其中试验次数 \\(n=3\\)，成功概率 \\(p=\\frac12\\)。\n\n利用二项分布的公式：\n\\[\nE(X)=np,\\qquad D(X)=np(1-p).\n\\]\n\n代入得：\n\\[\nE(X)=3\\times\\frac12=\\frac32,\n\\]\n\\[\nD(X)=3\\times\\frac12\\times\\left(1-\\frac12\\right)=\\frac34.\n\\]\n\n因此答案为：\n\\[\n\\boxed{E(X)=\\frac32,\\qquad D(X)=\\frac34.}\n\\]",
    "model": "MiniMax-M3",
    "at": "2026-11-28",
    "ms": 3147,
    "tokens": 248,
    "gaps": []
  },
  "p-t261": {
    "content": "**【解析】**\n\n将原式展开得：\n$$F(x)=x\\int_0^x e^t\\,dt - \\int_0^x t e^t\\,dt$$\n\n两边对 $x$ 求导：\n$$F'(x)=\\int_0^x e^t\\,dt + x e^x - x e^x = e^x - 1$$\n\n令 $F'(x)=0$，解得 $x=0$。又 $F''(x)=e^x>0$，故 $x=0$ 为极小值点，且 $F(0)=0$。\n\n**【答案】**\n$$\\boxed{x=0\\text{ 为极小值点，极小值 }F(0)=0}$$",
    "model": "夸克题解风格 · 常规简答",
    "at": "传统搜题对照",
    "gaps": []
  },
  "p-t262": {
    "content": "**【解析】**\n\n对 $y=\\int_0^x (t^2-2t)\\,dt$ 连续求导：\n$$y'=x^2-2x,\\qquad y''=2x-2$$\n\n令 $y''=0$，得 $x=1$。\n\n当 $x<1$ 时 $y''<0$，曲线上凸；当 $x>1$ 时 $y''>0$，曲线下凹。代入得 $y(1)=\\int_0^1 (t^2-2t)\\,dt=-\\dfrac{2}{3}$。\n\n**【答案】**\n$$\\boxed{\\text{上凸 }(-\\infty,1)\\text{，下凹 }(1,+\\infty)\\text{，拐点 }\\left(1,-\\frac{2}{3}\\right)}$$",
    "model": "夸克题解风格 · 常规简答",
    "at": "传统搜题对照",
    "gaps": []
  },
  "p-t263": {
    "content": "**【解析】**\n\n对等式 $\\int_0^{x^2} f(t)\\,dt = x^3 + x^4$ 两边同时对 $x$ 求导：\n$$f(x^2)\\cdot 2x = 3x^2 + 4x^3$$\n\n两边同除以 $2x$ 得：\n$$f(x^2)=\\frac{3}{2}x + 2x^2$$\n\n令 $u=x^2\\ (u\\ge 0)$，则 $x=\\sqrt{u}$，代入即得 $f(u)=\\dfrac{3}{2}\\sqrt{u}+2u$。\n\n**【答案】**\n$$\\boxed{f(x)=\\frac{3}{2}\\sqrt{x}+2x\\quad(x\\ge 0)}$$",
    "model": "夸克题解风格 · 常规简答",
    "at": "传统搜题对照",
    "gaps": []
  },
  "p-t264": {
    "content": "**【解析】**\n\n对等式 $f(x)+2\\int_0^x f(t)\\,dt = e^x$ 两边求导得：\n$$f'(x)+2f(x)=e^x$$\n\n解此一阶线性微分方程得通解：\n$$f(x)=Ce^{-2x}+\\frac{1}{3}e^x$$\n\n令 $x=0$ 代入原方程得 $f(0)=1$，故 $C=\\dfrac{2}{3}$。\n\n**【答案】**\n$$\\boxed{f(x)=\\frac{2}{3}e^{-2x}+\\frac{1}{3}e^x}$$",
    "model": "夸克题解风格 · 常规简答",
    "at": "传统搜题对照",
    "gaps": []
  },
  "p-t265": {
    "content": "**【解析】**\n\n将原方程改写为 $f(x)=1+e^x\\int_0^x e^{-t}f(t)\\,dt$，两边求导得：\n$$f'(x)=e^x\\int_0^x e^{-t}f(t)\\,dt + f(x) = 2f(x)-1$$\n\n解微分方程并代入初值 $f(0)=1$，即得 $f(x)=\\dfrac{1}{2}e^{2x}+\\dfrac{1}{2}$。\n\n**【答案】**\n$$\\boxed{f(x)=\\frac{1}{2}e^{2x}+\\frac{1}{2}}$$",
    "model": "夸克题解风格 · 常规简答",
    "at": "传统搜题对照",
    "gaps": []
  },
  "p-t266": {
    "content": "**【解析】**\n\n对等式连续求导两次：\n$$f'(x)+\\int_0^x f(u)\\,du = 1,\\qquad f''(x)+f(x)=0$$\n\n通解为 $f(x)=C_1\\cos x + C_2\\sin x$。令 $x=0$ 得 $f(0)=1,\\ f'(0)=1$，解得 $C_1=1,\\ C_2=1$。\n\n**【答案】**\n$$\\boxed{f(x)=\\cos x+\\sin x}$$",
    "model": "夸克题解风格 · 常规简答",
    "at": "传统搜题对照",
    "gaps": []
  },
  "p-t267": {
    "content": "**【解析】**\n\n当 $x\\in[0,1]$ 时，有 $x^2\\ge x^3$。\n\n由定积分比较性质可得：\n$$\\int_0^1 x^2\\,dx > \\int_0^1 x^3\\,dx$$\n\n**【答案】**\n$$\\boxed{I_1 > I_2}$$",
    "model": "夸克题解风格 · 常规简答",
    "at": "传统搜题对照",
    "gaps": []
  },
  "p-t268": {
    "content": "**【解析】**\n\n构造辅助函数 $H(x)=e^x\\int_0^x f(t)\\,dt$。\n\n显然 $H(0)=0$，$H(1)=e\\int_0^1 f(t)\\,dt=0$。由罗尔定理，存在 $\\xi\\in(0,1)$ 使得：\n$$H'(\\xi)=e^\\xi\\left(f(\\xi)+\\int_0^\\xi f(t)\\,dt\\right)=0$$\n\n从而 $f(\\xi)+\\int_0^\\xi f(t)\\,dt=0$，命题得证。\n\n**【答案】**\n$$\\boxed{\\text{令 }H(x)=e^x\\int_0^x f(t)\\,dt\\text{，由罗尔定理得证}}$$",
    "model": "夸克题解风格 · 常规简答",
    "at": "传统搜题对照",
    "gaps": []
  },
  "p-t269": {
    "content": "**【解析】**\n\n直接积分得：\n$$\\int_0^{+\\infty}\\frac{dx}{1+x^2}=\\Big[\\arctan x\\Big]_0^{+\\infty}=\\frac{\\pi}{2}-0=\\frac{\\pi}{2}$$\n\n**【答案】**\n$$\\boxed{\\frac{\\pi}{2}}$$",
    "model": "夸克题解风格 · 常规简答",
    "at": "传统搜题对照",
    "gaps": []
  },
  "p-t270": {
    "content": "**【解析】**\n\n令 $x=\\sin^2 t\\ (0\\le t\\le \\frac{\\pi}{2})$，则 $dx=2\\sin t\\cos t\\,dt$，代入得：\n$$\\int_0^1\\frac{dx}{\\sqrt{x(1-x)}}=\\int_0^{\\frac{\\pi}{2}}\\frac{2\\sin t\\cos t}{\\sin t\\cos t}\\,dt=\\int_0^{\\frac{\\pi}{2}}2\\,dt=\\pi$$\n\n**【答案】**\n$$\\boxed{\\pi}$$",
    "model": "夸克题解风格 · 常规简答",
    "at": "传统搜题对照",
    "gaps": []
  },
  "p-t191": {
    "content": "**【解析】**\n\n令 $g(x)=f(x)-x^2$，则 $g(0)=0,\\ g(1)=0$，由罗尔定理存在 $\\xi\\in(0,1)$ 使 $g'(\\xi)=0$，即 $f'(\\xi)=2\\xi$。\n\n**【答案】**\n$$\\boxed{\\text{令 }g(x)=f(x)-x^2\\text{，由罗尔定理得证}}$$",
    "model": "夸克题解风格 · 常规简答",
    "at": "传统搜题对照",
    "gaps": []
  },
  "p-t192": {
    "content": "**【解析】**\n\n设 $f(c)=-1$，则 $f'(c)=0$。由泰勒公式 $f(x)=-1+\\frac{1}{2}f''(\\xi)(x-c)^2$。取 $x=0$ 或 $1$ 使 $|x-c|\\ge \\frac{1}{2}$，即得 $f''(\\xi)\\ge 8$。\n\n**【答案】**\n$$\\boxed{f''(\\xi)\\ge 8}$$",
    "model": "夸克题解风格 · 常规简答",
    "at": "传统搜题对照",
    "gaps": []
  },
  "p-t193": {
    "content": "**【解析】**\n\n在 $x=0$ 处三阶泰勒展开 $f(1)$ 与 $f(-1)$ 后相减，消去 $f(0)$ 与 $f''(0)$，得 $\\frac{f'''(\\xi_1)+f'''(\\xi_2)}{6}=2$，故必存在 $\\xi$ 使 $f'''(\\xi)\\ge 3$。\n\n**【答案】**\n$$\\boxed{f'''(\\xi)\\ge 3}$$",
    "model": "夸克题解风格 · 常规简答",
    "at": "传统搜题对照",
    "gaps": []
  },
  "p-t194": {
    "content": "**【解析】**\n\n将 $\\ln(1+x)$ 在 $0$ 处泰勒展开，利用 $f'(\\xi)<1$ 与 $f''(\\xi)>-1$ 可得 $x-\\frac{x^2}{2}<\\ln(1+x)<x$。\n\n**【答案】**\n$$\\boxed{x-\\frac{x^2}{2}<\\ln(1+x)<x}$$",
    "model": "夸克题解风格 · 常规简答",
    "at": "传统搜题对照",
    "gaps": []
  },
  "p-t195": {
    "content": "**【解析】**\n\n在 $x$ 处二阶展开 $f(1)$ 与 $f(0)$ 后相减消去 $f(x)$，再利用 $|f''|\\le M$ 与 $x^2+(1-x)^2\\le 1$ 放缩即得。\n\n**【答案】**\n$$\\boxed{\\left|f'(x)-f(1)+f(0)\\right|\\le M}$$",
    "model": "夸克题解风格 · 常规简答",
    "at": "传统搜题对照",
    "gaps": []
  },
  "p-t196": {
    "content": "**【解析】**\n\n将 $18^\\circ$ 化为 $\\frac{\\pi}{10}$，代入 $\\sin x\\approx x-\\frac{x^3}{6}$ 得 $0.3090$，误差 $|R|\\le \\frac{(\\pi/10)^5}{120}<2.6\\times 10^{-5}$。\n\n**【答案】**\n$$\\boxed{0.3090,\\quad |R_3|\\le 2.6\\times 10^{-5}}$$",
    "model": "夸克题解风格 · 常规简答",
    "at": "传统搜题对照",
    "gaps": []
  },
  "p-t197": {
    "content": "**【解析】**\n\n令 $c=\\frac{x_1+x_2}{2}$，在 $c$ 处二阶泰勒展开 $f(x_1)$ 与 $f(x_2)$ 相加，由 $f''>0$ 即得证。\n\n**【答案】**\n$$\\boxed{f\\left(\\frac{x_1+x_2}{2}\\right)\\le \\frac{f(x_1)+f(x_2)}{2}}$$",
    "model": "夸克题解风格 · 常规简答",
    "at": "传统搜题对照",
    "gaps": []
  },
  "p-t198": {
    "content": "**【解析】**\n\n令 $g(x)=\\frac{f(x)}{x}$，则 $g'(x)=\\frac{xf'(x)-f(x)}{x^2}=\\frac{f'(x)-f'(\\xi)}{x}>0$，故 $g(x)$ 单调递增。\n\n**【答案】**\n$$\\boxed{\\frac{f(a)}{a}<\\frac{f(b)}{b}}$$",
    "model": "夸克题解风格 · 常规简答",
    "at": "传统搜题对照",
    "gaps": []
  },
  "p-t199": {
    "content": "**【解析】**\n\n取 $c\\in(0,1)$ 使 $f(c)=\\frac{1}{2}$，在 $[0,c]$ 和 $[c,1]$ 上分别用拉格朗日中值定理得 $f'(\\xi)=\\frac{1}{2c}$、$f'(\\eta)=\\frac{1}{2(1-c)}$，取倒数相加即得 $2$。\n\n**【答案】**\n$$\\boxed{\\frac{1}{f'(\\xi)}+\\frac{1}{f'(\\eta)}=2}$$",
    "model": "夸克题解风格 · 常规简答",
    "at": "传统搜题对照",
    "gaps": []
  },
  "p-t200": {
    "content": "**【解析】**\n\n由边界极限为 $+\\infty$ 可截出闭区间 $[a_1,b_1]$ 使端点值大于内部某点 $f(x_0)$，故最小值点 $\\xi\\in(a_1,b_1)$ 必在内部，由费马引理得 $f'(\\xi)=0$。\n\n**【答案】**\n$$\\boxed{\\exists\\xi\\in(a,b),\\ f'(\\xi)=0}$$",
    "model": "夸克题解风格 · 常规简答",
    "at": "传统搜题对照",
    "gaps": []
  }
};
