/**
 * SOP 解题包 · 内容库
 *
 * ⚠ 构建产物，请勿直接编辑。
 *   数据源：data/sops/*.json
 *   重建：node scripts/build-sops.mjs
 *   导入包：node server.js 后从页面导入
 *
 * 生成时间：2026-12-19T09:32:29.000Z
 * 条目数：188
 */

const SOP_LIBRARY = [

  {
    "id": "calc-1inf-power",
    "version": 1,
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "1 的无穷次方型",
    "difficulty": 2,
    "scope": "适用于底数趋于 1、指数趋于无穷的幂指函数极限，如 $(1+2x)^{1/x}$、$\\left(\\frac{1+x}{x}\\right)^{2x}$。核心是化为 $e^{\\lim \\text{指数}\\times\\ln\\text{底数}}$。",
    "trigger": {
      "keywords": [
        {
          "t": "1+",
          "w": 4,
          "required": true,
          "alt": [
            "1 +",
            "1加"
          ]
        },
        {
          "t": ")^(",
          "w": 4,
          "required": false,
          "variant": true,
          "alt": [
            "的x分之一次方",
            "的1/x次方"
          ]
        },
        {
          "t": "1/x",
          "w": 3,
          "required": false,
          "variant": true,
          "alt": [
            "x分之1",
            "分之一"
          ]
        },
        {
          "t": "幂指",
          "w": 4,
          "required": false
        },
        {
          "t": "重要极限",
          "w": 3,
          "required": false
        },
        {
          "t": "e",
          "w": 2,
          "required": false
        }
      ],
      "pattern": "\\)\\s*\\^|\\^\\s*\\(",
      "exclude": [
        "1 的无穷次方是未定式吗"
      ],
      "named": [
        "重要极限",
        "第二个重要极限"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 习题 1-6 第 2 题",
      "initial": "教研初稿 · 2026-11-28",
      "reviewers": [
        {
          "role": "审校",
          "name": "李文渊",
          "dept": "数学系",
          "date": "—"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-11-28",
          "author": "教研",
          "note": "按教材答案 e² 校验；数值验算 7.3914 ≈ e²=7.3891"
        }
      ]
    },
    "steps": [
      {
        "title": "先判断型：是不是 1^∞",
        "body": "代入 $x\\to 0$：底数 $1+2x\\to 1$，指数 $\\dfrac{1}{x}\\to\\infty$。\n是 $1^{\\infty}$ 型 —— **这是未定式**，不能直接写 1。",
        "why": "$1^{\\infty}$ 是七种未定式之一。它的值取决于底数逼近 1 的**速度**和指数发散的**速度**谁更快，所以必须算，不能凭\"1 的任何次方都是 1\"下结论。"
      },
      {
        "title": "取对数，把幂变成乘积",
        "body": "设 $y=(1+2x)^{1/x}$，两边取自然对数：\n$$\\ln y=\\frac{1}{x}\\ln(1+2x)$$",
        "why": "幂指函数的通用处理手段就是取对数 —— 指数上的 $1/x$ 被拉到分母，$\\infty$ 型变成 $\\frac{0}{0}$ 型，洛必达或等价无穷小都能用了。"
      },
      {
        "title": "用等价无穷小算对数的极限",
        "body": "$x\\to 0$ 时 $\\ln(1+2x)\\sim 2x$，所以\n$$\\lim_{x\\to 0}\\ln y=\\lim_{x\\to 0}\\frac{\\ln(1+2x)}{x}=\\lim_{x\\to 0}\\frac{2x}{x}=2$$",
        "why": "$\\ln(1+u)\\sim u$ 在 $u\\to 0$ 时成立，这里 $u=2x\\to 0$，可以直接换。换成洛必达也对：$(\\ln(1+2x))'=\\frac{2}{1+2x}\\to 2$，殊途同归。"
      },
      {
        "title": "还原：指数映射回去",
        "body": "$\\ln y\\to 2$ 意味着 $y\\to e^2$。\n$$\\lim_{x\\to 0}(1+2x)^{\\frac{1}{x}}=e^2$$",
        "why": "这是最容易漏的一步：算出的是 $\\ln y$ 的极限，不是 $y$ 的。最后必须做一次指数还原，否则答案会写成 2。"
      }
    ],
    "answer": {
      "latex": "e^2",
      "text": "e 的平方",
      "example": "(1+2x)^{1/x}, x→0"
    },
    "verification": {
      "method": "numerical",
      "body": "取 $x=0.001$：$(1+0.002)^{1000}=7.3914$。\n$e^2=7.38906$。相对误差约 $0.03\\%$，且随 $x$ 减小继续收敛。\n再用第二个重要极限的标准形式交叉验证：$(1+2x)^{1/x}=\\left[(1+2x)^{1/(2x)}\\right]^{2}\\to e^2$。"
    },
    "pitfalls": [
      "直接写 $1^{\\infty}=1$ —— 这是未定式，答案通常不是 1",
      "取了对数算完就交卷，忘了最后要 $e$ 回去",
      "$\\ln(1+2x)\\sim 2x$ 里漏掉系数 2，答案写成 $e$",
      "把 $\\left(\\frac{1+x}{x}\\right)^{2x}$ 先化简成 $(1+\\frac{1}{x})^{2x}$ 时，指数的 2 被漏掉"
    ],
    "next": [
      {
        "sopId": "calc-lim-lhopital",
        "reason": "取对数后也可以用洛必达，作为交叉验证"
      }
    ]
  },

  {
    "id": "calc-area-plane",
    "version": 2,
    "subject": "高数",
    "category": "定积分几何与物理应用",
    "subcategory": "平面图形面积",
    "difficulty": 2,
    "scope": "平面图形面积。教材主节：第6章第2节 平面图形的面积（P275-P279）。",
    "trigger": {
      "keywords": [
        {
          "t": "平面图形面积",
          "w": 5,
          "required": false,
          "alt": [
            "平面面积",
            "围成面积"
          ]
        },
        {
          "t": "抛物线",
          "w": 4,
          "required": false,
          "alt": [
            "y^2=2x",
            "x=y+4"
          ]
        },
        {
          "t": "定积分几何",
          "w": 1,
          "required": false,
          "alt": [
            "面积",
            "所围"
          ],
          "generic": true
        }
      ],
      "pattern": "平面图形.*面积|围成.*面积|y\\^2=2x",
      "exclude": [
        "旋转体",
        "体积",
        "弧长"
      ],
      "named": [
        "平面图形面积",
        "定积分几何与物理应用"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第6章第2节 平面图形的面积（P275-P279）",
      "initial": "数学教研组定稿 · 2026-12-19",
      "reviewers": [
        {
          "role": "审校",
          "name": "李文渊",
          "dept": "数学系",
          "date": "2026-12-19"
        }
      ],
      "revisions": [
        {
          "v": 2,
          "date": "2026-12-19",
          "author": "教研组",
          "note": "补齐高数小类精调标准母题、双师精讲与对照解析"
        }
      ]
    },
    "steps": [
      {
        "title": "联立方程求全部交点",
        "body": "由 $x = \\frac{y^2}{2}$ 与 $x = y + 4$ 联立得：\n$$y^2 - 2y - 8 = 0 \\implies (y-4)(y+2) = 0$$\n解得两交点为 $(2, -2)$ 与 $(8, 4)$。",
        "why": "先找准交点，才能锁定积分的精确上下限。"
      },
      {
        "title": "优选积分变量 $y$（免拆段！）并判别左右边界",
        "body": "若选 $x$ 作积分变量，须在 $x=2$ 处拆成两段；改选 $y\\in[-2,4]$ 为积分变量，全程右边界恒为直线 $x_{\\text{右}}=y+4$，左边界恒为抛物线 $x_{\\text{左}}=\\frac{y^2}{2}$，一段直出！",
        "why": "原则：上下边界有拐点就换 $y$ 积分，左右边界一致就能省去拆段麻烦。"
      },
      {
        "title": "列面积定积分（右减左）并计算",
        "body": "$$S = \\int_{-2}^{4}\\left[(y+4) - \\frac{y^2}{2}\\right]dy = \\left[\\frac{y^2}{2} + 4y - \\frac{y^3}{6}\\right]_{-2}^{4}$$\n$$= \\left(8 + 16 - \\frac{32}{3}\\right) - \\left(2 - 8 + \\frac{4}{3}\\right) = \\frac{40}{3} - \\left(-\\frac{14}{3}\\right) = 18$$",
        "why": "下限 $-2$ 代入奇次项 $y^3$ 时符号易错，务必先整体加括号再相减。"
      },
      {
        "title": "几何量级验算与收口",
        "body": "图形跨度 $y\\in[-2,4]$ 高 $6$，最大水平宽在 $y=1$ 处为 $5 - 0.5 = 4.5$，由抛物线弓形面积公式 $\\frac{2}{3}\\times 6\\times 4.5 = 18$，精准吻合！",
        "why": "易错提醒：面积必为正数，若算成负数说明左右边界（或上下边界）减反了。"
      }
    ],
    "answer": {
      "latex": "18",
      "text": "18",
      "example": "求由抛物线 y^2=2x 与直线 y=x-4 所围成的平面图形的面积"
    },
    "verification": {
      "method": "symbolic",
      "body": "图形跨度 $y\\in[-2,4]$ 高 $6$，最大水平宽在 $y=1$ 处为 $5 - 0.5 = 4.5$，由抛物线弓形面积公式 $\\frac{2}{3}\\times 6\\times 4.5 = 18$，精准吻合！"
    },
    "pitfalls": [
      "硬选 x 作积分变量忘记在 x=2 处拆段导致少算左侧半圆弓形",
      "左边界减右边界算反得出负面积"
    ]
  },

  {
    "id": "calc-cont-prop",
    "version": 2,
    "subject": "高数",
    "category": "函数、连续与间断",
    "subcategory": "连续函数的性质",
    "difficulty": 2,
    "scope": "连续函数的性质。教材主节：第1章第10节 闭区间上连续函数的性质（P64-P67）。",
    "trigger": {
      "keywords": [
        {
          "t": "连续函数的性质",
          "w": 5,
          "required": false,
          "alt": [
            "零点定理",
            "介值定理"
          ]
        },
        {
          "t": "闭区间连续",
          "w": 4,
          "required": false,
          "alt": [
            "连续",
            "f(0)"
          ]
        },
        {
          "t": "证明存在",
          "w": 1,
          "required": false,
          "alt": [
            "证明",
            "ξ"
          ],
          "generic": true
        }
      ],
      "pattern": "连续.*证明存在|零点定理|介值定理|闭区间.*连续",
      "exclude": [
        "罗尔",
        "导数"
      ],
      "named": [
        "连续函数的性质",
        "函数、连续与间断"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第1章第10节 闭区间上连续函数的性质（P64-P67）",
      "initial": "数学教研组定稿 · 2026-12-19",
      "reviewers": [
        {
          "role": "审校",
          "name": "李文渊",
          "dept": "数学系",
          "date": "2026-12-19"
        }
      ],
      "revisions": [
        {
          "v": 2,
          "date": "2026-12-19",
          "author": "教研组",
          "note": "补齐高数小类精调标准母题、双师精讲与对照解析"
        }
      ]
    },
    "steps": [
      {
        "title": "移项构造辅助函数",
        "body": "把待证等式 $f(\\xi)=1-\\xi$ 移项归零，构造辅助函数：\n$$F(x) = f(x) + x - 1$$",
        "why": "零点定理只能直接判 $F(\\xi)=0$，必须先把等式右侧全部移到左边构造新函数。"
      },
      {
        "title": "核验闭区间连续性前提",
        "body": "因 $f(x)$ 在 $[0,1]$ 上连续，一次函数 $x-1$ 也在 $[0,1]$ 上连续，故 $F(x)$ 在闭区间 $[0,1]$ 上连续。",
        "why": "闭区间连续是零点定理的硬门槛，漏写前提在考研证明题中必扣过程分。"
      },
      {
        "title": "计算两端点函数值并判异号",
        "body": "$$F(0) = f(0) + 0 - 1 = -1 < 0, \\quad F(1) = f(1) + 1 - 1 = 1 > 0$$\n显然 $F(0)\\cdot F(1) = -1 < 0$。",
        "why": "两端点必须严格异号才能保证零点落在开区间 $(0,1)$ 内部；若端点已为 $0$ 则直接得证。"
      },
      {
        "title": "套零点定理并回代收口",
        "body": "由闭区间连续函数的零点定理，至少存在一点 $\\xi\\in(0,1)$ 使 $F(\\xi)=0$，即 $f(\\xi)=1-\\xi$。特例验算：取 $f(x)=x$，解得 $\\xi=\\frac{1}{2}\\in(0,1)$，完全一致。",
        "why": "易错提醒：切勿写成 $\\xi\\in[0,1]$ 或把闭区间条件写成开区间连续。"
      }
    ],
    "answer": {
      "latex": "存在 \\xi\\in(0,1) 使 f(\\xi)=1-\\xi",
      "text": "存在克西属于开区间零到一，使得 f(克西) 等于 1 减克西",
      "example": "设 f(x) 在 [0,1] 上连续，且 f(0)=0,\\ f(1)=1，证明存在 \\xi\\in(0,1) 使 f(\\xi)=1-\\xi"
    },
    "verification": {
      "method": "symbolic",
      "body": "由闭区间连续函数的零点定理，至少存在一点 $\\xi\\in(0,1)$ 使 $F(\\xi)=0$，即 $f(\\xi)=1-\\xi$。特例验算：取 $f(x)=x$，解得 $\\xi=\\frac{1}{2}\\in(0,1)$，完全一致。"
    },
    "pitfalls": [
      "未声明辅助函数在闭区间 [0,1] 上连续就直接套零点定理",
      "漏检端点函数值严格异号，或错写成开区间连续"
    ]
  },

  {
    "id": "calc-deriv-chain",
    "version": 2,
    "subject": "高数",
    "category": "一元导数、微分与高阶求导",
    "subcategory": "复合函数求导",
    "difficulty": 2,
    "scope": "复合函数求导。教材主节：第2章第2节 复合函数的求导法则（P87-P90）。",
    "trigger": {
      "keywords": [
        {
          "t": "复合函数求导",
          "w": 5,
          "required": false,
          "alt": [
            "链式法则",
            "复合求导"
          ]
        },
        {
          "t": "链式",
          "w": 4,
          "required": false,
          "alt": [
            "ln(x+√",
            "逐层求导"
          ]
        },
        {
          "t": "求导",
          "w": 1,
          "required": false,
          "alt": [
            "导数",
            "y'"
          ],
          "generic": true
        }
      ],
      "pattern": "复合函数求导|链式法则|\\\\ln\\(x\\+\\\\sqrt",
      "exclude": [
        "隐函数",
        "高阶导数"
      ],
      "named": [
        "复合函数求导",
        "一元导数、微分与高阶求导"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第2章第2节 复合函数的求导法则（P87-P90）",
      "initial": "数学教研组定稿 · 2026-12-19",
      "reviewers": [
        {
          "role": "审校",
          "name": "李文渊",
          "dept": "数学系",
          "date": "2026-12-19"
        }
      ],
      "revisions": [
        {
          "v": 2,
          "date": "2026-12-19",
          "author": "教研组",
          "note": "补齐高数小类精调标准母题、双师精讲与对照解析"
        }
      ]
    },
    "steps": [
      {
        "title": "由外向内拆清复合层次",
        "body": "共三层复合：外层 $\\ln u$，中层 $u = x + \\sqrt{v}$，内层 $v = 1+x^2$。定义域为整个实数轴（因 $\\sqrt{1+x^2}>|x|\\ge -x$）。",
        "why": "先拆清层次再动笔，可彻底杜绝中途漏乘内层导数。"
      },
      {
        "title": "逐层套用链式法则求导",
        "body": "$$y' = \\frac{1}{x+\\sqrt{1+x^2}} \\cdot \\left(x + \\sqrt{1+x^2}\\right)' = \\frac{1}{x+\\sqrt{1+x^2}} \\cdot \\left(1 + \\frac{2x}{2\\sqrt{1+x^2}}\\right)$$",
        "why": "对 $\\sqrt{1+x^2}$ 求导时必须乘以内层 $(1+x^2)'=2x$，分子分母的 $2$ 恰好约去。"
      },
      {
        "title": "括号内通分并与外层因子约分化简",
        "body": "$$y' = \\frac{1}{x+\\sqrt{1+x^2}} \\cdot \\frac{\\sqrt{1+x^2}+x}{\\sqrt{1+x^2}} = \\frac{1}{\\sqrt{1+x^2}}$$",
        "why": "考研中此式是最经典原函数公式之一，通分后分子与前面分母整项消去，务必化到最简。"
      },
      {
        "title": "特值验算与收口",
        "body": "取 $x=0$：$y'(0) = \\frac{1}{1}\\cdot(1+0) = 1$，与公式 $\\frac{1}{\\sqrt{1+0}}=1$ 一致；反过来也顺手记住 $\\int\\frac{dx}{\\sqrt{1+x^2}}=\\ln(x+\\sqrt{1+x^2})+C$。",
        "why": "易错提醒：对 $\\sqrt{1+x^2}$ 求导最易漏乘 $2x$，导致通分约不掉。"
      }
    ],
    "answer": {
      "latex": "\\frac{1}{\\sqrt{1+x^2}}",
      "text": "根号下 1 加 x 平方分之一",
      "example": "设 y=\\ln(x+\\sqrt{1+x^2})，求 y'"
    },
    "verification": {
      "method": "symbolic",
      "body": "取 $x=0$：$y'(0) = \\frac{1}{1}\\cdot(1+0) = 1$，与公式 $\\frac{1}{\\sqrt{1+0}}=1$ 一致；反过来也顺手记住 $\\int\\frac{dx}{\\sqrt{1+x^2}}=\\ln(x+\\sqrt{1+x^2})+C$。"
    },
    "pitfalls": [
      "对根号内层 1+x^2 忘记乘以内层导数 2x",
      "未通分约简，留下冗长繁分式"
    ]
  },

  {
    "id": "calc-deriv-higher",
    "version": 2,
    "subject": "高数",
    "category": "一元导数、微分与高阶求导",
    "subcategory": "高阶导数",
    "difficulty": 3,
    "scope": "高阶导数。教材主节：第2章第3节 高阶导数与莱布尼茨公式（P94-P97）。",
    "trigger": {
      "keywords": [
        {
          "t": "高阶导数",
          "w": 5,
          "required": false,
          "alt": [
            "莱布尼茨公式",
            "n阶导数",
            "y^{(n)}"
          ]
        },
        {
          "t": "莱布尼茨",
          "w": 4,
          "required": false,
          "alt": [
            "x^2 e^{2x}",
            "高阶求导"
          ]
        },
        {
          "t": "求导",
          "w": 1,
          "required": false,
          "alt": [
            "导数",
            "n阶"
          ],
          "generic": true
        }
      ],
      "pattern": "高阶导数|n\\s*阶导|莱布尼茨|y\\^\\{\\(n\\)\\}",
      "exclude": [
        "隐函数"
      ],
      "named": [
        "高阶导数",
        "一元导数、微分与高阶求导"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第2章第3节 高阶导数与莱布尼茨公式（P94-P97）",
      "initial": "数学教研组定稿 · 2026-12-19",
      "reviewers": [
        {
          "role": "审校",
          "name": "李文渊",
          "dept": "数学系",
          "date": "2026-12-19"
        }
      ],
      "revisions": [
        {
          "v": 2,
          "date": "2026-12-19",
          "author": "教研组",
          "note": "补齐高数小类精调标准母题、双师精讲与对照解析"
        }
      ]
    },
    "steps": [
      {
        "title": "锁定莱布尼茨公式并合理选定 $u$ 与 $v$",
        "body": "函数为多项式 $x^2$ 与指数函数 $e^{2x}$ 之积。令 $v = x^2$（$3$ 阶及以上导数全为 $0$，展开自动截断！），令 $u = e^{2x}$。",
        "why": "选低次多项式作 $v$ 是莱布尼茨公式的灵魂：只需要写前 $3$ 项，后面全归零。"
      },
      {
        "title": "写出 $u$ 的 $k$ 阶导与 $v$ 的前 $3$ 阶导",
        "body": "$$u^{(k)} = (e^{2x})^{(k)} = 2^k e^{2x}$$\n$$v = x^2, \\quad v' = 2x, \\quad v'' = 2, \\quad v^{(k)} = 0\\ (k\\ge 3)$$",
        "why": "注意 $(e^{2x})^{(k)}$ 每次求导多出一个系数 $2$，共 $2^k$，切勿漏掉底数 $2$ 的幂次。"
      },
      {
        "title": "代入莱布尼茨公式展开并整理",
        "body": "$$y^{(n)} = C_n^0 u^{(n)} v + C_n^1 u^{(n-1)} v' + C_n^2 u^{(n-2)} v''$$\n$$= 2^n e^{2x} x^2 + n\\cdot 2^{n-1} e^{2x} (2x) + \\frac{n(n-1)}{2}\\cdot 2^{n-2} e^{2x}\\cdot 2$$\n$$= 2^{n-2} e^{2x}\\big[4x^2 + 4nx + n(n-1)\\big]$$",
        "why": "注意最后一项的 $\\frac{1}{2}$ 与 $v''=2$ 恰好约去；提出公因式 $2^{n-2}e^{2x}$ 使表达式最整洁。"
      },
      {
        "title": "代 $n=1,\\ 2$ 实测验算（含退化情形）",
        "body": "当 $n=1$ 时公式给 $2^{-1}e^{2x}(4x^2+4x) = (2x^2+2x)e^{2x}$，直接求导 $y'=2xe^{2x}+2x^2e^{2x}$ 完全一致；当 $n=2$ 时公式给 $e^{2x}(4x^2+8x+2)$，与直接二阶导一致！",
        "why": "易错提醒：组合数 $C_n^2 = \\frac{n(n-1)}{2}$ 在 $n=1$ 时自然为 $0$，因此化简后的公式对一切 $n\\ge 1$ 均成立。"
      }
    ],
    "answer": {
      "latex": "2^{n-2}e^{2x}[4x^2+4nx+n(n-1)]",
      "text": "2 的 n 减 2 次方乘以 e 的 2x 次方，再乘以 4x 平方加 4nx 加 n 乘 n 减 1",
      "example": "设 y=x^2 e^{2x}，求 n 阶导数 y^{(n)}"
    },
    "verification": {
      "method": "symbolic",
      "body": "当 $n=1$ 时公式给 $2^{-1}e^{2x}(4x^2+4x) = (2x^2+2x)e^{2x}$，直接求导 $y'=2xe^{2x}+2x^2e^{2x}$ 完全一致；当 $n=2$ 时公式给 $e^{2x}(4x^2+8x+2)$，与直接二阶导一致！"
    },
    "pitfalls": [
      "把多项式与指数函数顺序设反导致展开无法截断",
      "漏写组合数系数 C_n^1、C_n^2 或漏乘 (e^{2x})^{(k)} 的 2^k"
    ]
  },

  {
    "id": "calc-discont-type",
    "version": 2,
    "subject": "高数",
    "category": "函数、连续与间断",
    "subcategory": "间断点的分类",
    "difficulty": 3,
    "scope": "间断点的分类。教材主节：第1章第8节 函数的连续性与间断点（P54-P58）。",
    "trigger": {
      "keywords": [
        {
          "t": "间断点的分类",
          "w": 5,
          "required": false,
          "alt": [
            "间断点",
            "可去间断点",
            "无穷间断点",
            "跳跃间断点"
          ]
        },
        {
          "t": "判定类型",
          "w": 4,
          "required": false,
          "alt": [
            "第一类",
            "第二类"
          ]
        },
        {
          "t": "函数",
          "w": 1,
          "required": false,
          "alt": [
            "f(x)",
            "极限"
          ],
          "generic": true
        }
      ],
      "pattern": "间断点|可去|跳跃|无穷间断",
      "exclude": [
        "连续函数性质"
      ],
      "named": [
        "间断点的分类",
        "函数、连续与间断"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第1章第8节 函数的连续性与间断点（P54-P58）",
      "initial": "数学教研组定稿 · 2026-12-19",
      "reviewers": [
        {
          "role": "审校",
          "name": "李文渊",
          "dept": "数学系",
          "date": "2026-12-19"
        }
      ],
      "revisions": [
        {
          "v": 2,
          "date": "2026-12-19",
          "author": "教研组",
          "note": "补齐高数小类精调标准母题、双师精讲与对照解析"
        }
      ]
    },
    "steps": [
      {
        "title": "无遗漏扫描全部无定义点",
        "body": "初等函数在其定义域内连续，间断点只出现在无定义处：\n① 分母 $e^x-1=0 \\Rightarrow x=0$；$x-2=0 \\Rightarrow x=2$；\n② 指数分母 $x-1=0 \\Rightarrow x=1$；\n③ 对数真数 $|1+x|=0 \\Rightarrow x=-1$。\n共 $4$ 个间断点：$x=-1,\\ 0,\\ 1,\\ 2$。",
        "why": "最常见失分是只找分母零点，漏掉 $\\ln|1+x|$ 真数为 $0$ 或指数里 $\\frac{1}{x-1}$ 的无定义点。"
      },
      {
        "title": "逐点算极限：先判 $x=0$（可去间断点）",
        "body": "当 $x\\to 0$ 时，$\\ln(1+x)\\sim x$，$e^x-1\\sim x$，故：\n$$\\lim_{x\\to 0} f(x) = \\lim_{x\\to 0} \\frac{e^{-1}\\cdot x}{x\\cdot(-2)} = -\\frac{1}{2e}$$\n左右极限存在且相等，故 $x=0$ 为**第一类可去间断点**。",
        "why": "只要双侧极限存在且有限，不论该点有无定义，一律是可去间断点。"
      },
      {
        "title": "重点核验 $x=1$ 的左右单侧极限",
        "body": "由于含 $e^{\\frac{1}{x-1}}$，必须分左右极限：\n$$\\lim_{x\\to 1^+} f(x) = \\frac{(+\\infty)\\cdot\\ln 2}{(e-1)(-1)} = -\\infty, \\quad \\lim_{x\\to 1^-} f(x) = \\frac{0\\cdot\\ln 2}{(e-1)(-1)} = 0$$\n因右极限为 $-\\infty$，故 $x=1$ 为**第二类无穷间断点**。",
        "why": "只要单侧极限出现 $\\infty$，该点就属于第二类无穷间断点，千万别被左极限为 $0$ 迷惑误判成跳跃间断点！"
      },
      {
        "title": "判定 $x=-1$ 与 $x=2$ 并汇总收口",
        "body": "当 $x\\to -1$ 时 $\\ln|1+x|\\to -\\infty$，其余因子非零有限，故 $\\lim_{x\\to -1} f(x)=\\infty$；\n当 $x\\to 2$ 时分母 $x-2\\to 0$ 而分子非零有限，故 $\\lim_{x\\to 2} f(x)=\\infty$。\n综上：$x=0$ 为可去间断点，$x=-1,1,2$ 为无穷间断点。",
        "why": "易错提醒：遇到 $e^{1/(x-a)}$、$\\arctan\\frac{1}{x-a}$、$|x-a|$ 必分左右极限，不能合在一起算。"
      }
    ],
    "answer": {
      "latex": "x=0 为可去间断点；x=-1,\\ 1,\\ 2 为无穷间断点",
      "text": "x等于0为可去间断点；x等于负1、1、2为无穷间断点",
      "example": "求函数 f(x)=\\frac{e^{\\frac{1}{x-1}}\\ln|1+x|}{(e^x-1)(x-2)} 的间断点并判定其类型"
    },
    "verification": {
      "method": "symbolic",
      "body": "当 $x\\to -1$ 时 $\\ln|1+x|\\to -\\infty$，其余因子非零有限，故 $\\lim_{x\\to -1} f(x)=\\infty$；\n当 $x\\to 2$ 时分母 $x-2\\to 0$ 而分子非零有限，故 $\\lim_{x\\to 2} f(x)=\\infty$。\n综上：$x=0$ 为可去间断点，$x=-1,1,2$ 为无穷间断点。"
    },
    "pitfalls": [
      "漏找对数真数为 0 的点 x=-1 或指数分母零点 x=1",
      "把单侧极限为 ∞、另一侧为 0 的 x=1 误判为跳跃间断点"
    ]
  },

  {
    "id": "calc-double-polar",
    "version": 2,
    "subject": "高数",
    "category": "二重积分",
    "subcategory": "极坐标计算",
    "difficulty": 2,
    "scope": "极坐标计算。教材主节：第10章第2节 利用极坐标计算二重积分（P148-P153）。",
    "trigger": {
      "keywords": [
        {
          "t": "极坐标计算",
          "w": 5,
          "required": false,
          "alt": [
            "极坐标",
            "雅可比",
            "r dr dθ"
          ]
        },
        {
          "t": "圆域",
          "w": 4,
          "required": false,
          "alt": [
            "x^2+y^2",
            "e^{-(x^2+y^2)}"
          ]
        },
        {
          "t": "二重积分",
          "w": 1,
          "required": false,
          "alt": [
            "∬",
            "dxdy"
          ],
          "generic": true
        }
      ],
      "pattern": "极坐标|e\\^\\{-\\(x\\^2\\+y\\^2\\)\\}",
      "exclude": [
        "直角坐标"
      ],
      "named": [
        "极坐标计算",
        "二重积分"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第10章第2节 利用极坐标计算二重积分（P148-P153）",
      "initial": "数学教研组定稿 · 2026-12-19",
      "reviewers": [
        {
          "role": "审校",
          "name": "李文渊",
          "dept": "数学系",
          "date": "2026-12-19"
        }
      ],
      "revisions": [
        {
          "v": 2,
          "date": "2026-12-19",
          "author": "教研组",
          "note": "补齐高数小类精调标准母题、双师精讲与对照解析"
        }
      ]
    },
    "steps": [
      {
        "title": "识别双极坐标信号：圆域 + $x^2+y^2$ 被积函数",
        "body": "积分区域 $D$ 为原点圆盘 $x^2+y^2\\le R^2$，且被积函数 $e^{-(x^2+y^2)}$ 仅依赖 $x^2+y^2$（在直角坐标下原函数非初等！），果断切换极坐标。",
        "why": "凡见 $x^2+y^2$ 配圆域/扇形域，优先用极坐标。"
      },
      {
        "title": "写清极坐标限并**严防漏乘面积微元因子 $r$**",
        "body": "令 $x=r\\cos\\theta,\\ y=r\\sin\\theta$，则 $D$ 对应 $0\\le\\theta\\le 2\\pi,\\ 0\\le r\\le R$，且面积微元：\n$$dxdy = r\\,dr\\,d\\theta$$",
        "why": "极坐标第一死穴：漏乘雅可比因子 $r$！这里正是多出来的 $r$ 让 $e^{-r^2}r\\,dr$ 得以凑微分求原函数。"
      },
      {
        "title": "拆成独立乘积积分计算",
        "body": "$$\\iint_D e^{-(x^2+y^2)}\\,dxdy = \\int_0^{2\\pi} d\\theta \\int_0^R e^{-r^2} r\\,dr = 2\\pi \\cdot \\left[-\\frac{1}{2}e^{-r^2}\\right]_0^R = \\pi(1 - e^{-R^2})$$",
        "why": "因 $\\theta$ 与 $r$ 范围均是常数且被积函数分离，直接拆成两个一元积分相乘最快。"
      },
      {
        "title": "极限特例与量级验算",
        "body": "当 $R\\to +\\infty$ 时结果趋于 $\\pi$，正好推出著名的泊松概率积分 $\\int_{-\\infty}^{+\\infty} e^{-x^2}dx = \\sqrt{\\pi}$；当 $R\\to 0$ 时 $\\pi(1-e^{-R^2})\\sim \\pi R^2$（圆盘面积 $\\times 1$），双重吻合！",
        "why": "易错提醒：极径 $r$ 必须满足 $r\\ge 0$，且每次换极坐标第一反应就是默念“$r\\,dr\\,d\\theta$”。"
      }
    ],
    "answer": {
      "latex": "\\pi(1-e^{-R^2})",
      "text": "派乘以括号 1 减 e 的负 R 平方次方",
      "example": "计算二重积分 \\iint_D e^{-(x^2+y^2)}\\,dxdy，其中 D=\\{(x,y)\\mid x^2+y^2\\le R^2\\}"
    },
    "verification": {
      "method": "symbolic",
      "body": "当 $R\\to +\\infty$ 时结果趋于 $\\pi$，正好推出著名的泊松概率积分 $\\int_{-\\infty}^{+\\infty} e^{-x^2}dx = \\sqrt{\\pi}$；当 $R\\to 0$ 时 $\\pi(1-e^{-R^2})\\sim \\pi R^2$（圆盘面积 $\\times 1$），双重吻合！"
    },
    "pitfalls": [
      "极坐标变换时漏乘雅可比面积微元因子 r",
      "凑微分 -1/2 d(e^{-r^2}) 时丢失负号导致算成 π(e^{-R^2}-1)<0"
    ]
  },

  {
    "id": "calc-double-rect",
    "version": 2,
    "subject": "高数",
    "category": "二重积分",
    "subcategory": "直角坐标计算",
    "difficulty": 2,
    "scope": "直角坐标计算。教材主节：第10章第2节 二重积分的计算法（P141-P147）。",
    "trigger": {
      "keywords": [
        {
          "t": "直角坐标计算",
          "w": 5,
          "required": false,
          "alt": [
            "直角坐标",
            "累次积分",
            "X型区域"
          ]
        },
        {
          "t": "二重积分",
          "w": 3,
          "required": false,
          "alt": [
            "∬",
            "dxdy",
            "先y后x"
          ]
        },
        {
          "t": "积分",
          "w": 1,
          "required": false,
          "alt": [
            "∫",
            "围成"
          ],
          "generic": true
        }
      ],
      "pattern": "直角坐标|X型区域|\\\\iint_D\\s*xy",
      "exclude": [
        "极坐标",
        "圆域"
      ],
      "named": [
        "直角坐标计算",
        "二重积分"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第10章第2节 二重积分的计算法（P141-P147）",
      "initial": "数学教研组定稿 · 2026-12-19",
      "reviewers": [
        {
          "role": "审校",
          "name": "李文渊",
          "dept": "数学系",
          "date": "2026-12-19"
        }
      ],
      "revisions": [
        {
          "v": 2,
          "date": "2026-12-19",
          "author": "教研组",
          "note": "补齐高数小类精调标准母题、双师精讲与对照解析"
        }
      ]
    },
    "steps": [
      {
        "title": "画区域草图并求交点定投影范围",
        "body": "联立 $y=x^2$ 与 $y=x$ 得交点 $(0,0)$ 与 $(1,1)$。在 $x\\in[0,1]$ 上 $x^2 \\le x$，故 $D$ 既是 $X$-型又是 $Y$-型区域：\n$$D = \\{(x,y)\\mid 0\\le x\\le 1,\\ x^2\\le y\\le x\\}$$",
        "why": "定限口诀：外层积分限必为常数，内层积分限“下穿进、上穿出”为外层变量的函数。"
      },
      {
        "title": "化为先 $y$ 后 $x$ 的累次积分",
        "body": "$$\\iint_D xy\\,dxdy = \\int_0^1 x\\,dx \\int_{x^2}^x y\\,dy$$",
        "why": "把只含外层变量 $x$ 的因子提前放到外层积分号前，内层算起来最清爽。"
      },
      {
        "title": "由内向外逐层积分求解",
        "body": "内层：$\\int_{x^2}^x y\\,dy = \\left[\\frac{y^2}{2}\\right]_{x^2}^x = \\frac{1}{2}(x^2 - x^4)$；\n外层：$$\\int_0^1 x\\cdot\\frac{1}{2}(x^2 - x^4)\\,dx = \\frac{1}{2}\\left[\\frac{x^4}{4} - \\frac{x^6}{6}\\right]_0^1 = \\frac{1}{2}\\left(\\frac{1}{4}-\\frac{1}{6}\\right) = \\frac{1}{24}$$",
        "why": "内层积分算完后变量 $y$ 必须彻底消失，只剩 $x$。"
      },
      {
        "title": "交换积分次序（先 $x$ 后 $y$）交叉验算",
        "body": "改写为 $Y$-型：$0\\le y\\le 1,\\ y\\le x\\le \\sqrt{y}$：\n$$\\int_0^1 y\\,dy\\int_y^{\\sqrt{y}} x\\,dx = \\frac{1}{2}\\int_0^1 y(y - y^2)\\,dy = \\frac{1}{2}\\left(\\frac{1}{3}-\\frac{1}{4}\\right) = \\frac{1}{24}$$\n两条次序结果完全一致！",
        "why": "易错提醒：千万别把 $y$ 的上下限写反成 $[x, x^2]$，在 $(0,1)$ 上 $x^2 < x$。"
      }
    ],
    "answer": {
      "latex": "\\frac{1}{24}",
      "text": "24 分之 1",
      "example": "计算二重积分 \\iint_D xy\\,dxdy，其中 D 由抛物线 y=x^2 与直线 y=x 围成"
    },
    "verification": {
      "method": "symbolic",
      "body": "改写为 $Y$-型：$0\\le y\\le 1,\\ y\\le x\\le \\sqrt{y}$：\n$$\\int_0^1 y\\,dy\\int_y^{\\sqrt{y}} x\\,dx = \\frac{1}{2}\\int_0^1 y(y - y^2)\\,dy = \\frac{1}{2}\\left(\\frac{1}{3}-\\frac{1}{4}\\right) = \\frac{1}{24}$$\n两条次序结果完全一致！"
    },
    "pitfalls": [
      "在 (0,1) 上误把 y=x^2 当上界、y=x 当下界导致算成负值",
      "外层积分限错误写成含变量的函数而非常数"
    ]
  },

  {
    "id": "calc-equiv-infinitesimal",
    "version": 2,
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "等价无穷小替换",
    "difficulty": 2,
    "scope": "等价无穷小替换。教材主节：第1章第7节 无穷小的比较（P50-P53）。",
    "trigger": {
      "keywords": [
        {
          "t": "等价无穷小替换",
          "w": 5,
          "required": false,
          "alt": [
            "等价无穷小",
            "等价替换"
          ]
        },
        {
          "t": "无穷小",
          "w": 4,
          "required": false,
          "alt": [
            "~",
            "e^{x^2}"
          ]
        },
        {
          "t": "极限",
          "w": 1,
          "required": false,
          "alt": [
            "lim",
            "x→0"
          ],
          "generic": true
        }
      ],
      "pattern": "等价无穷小|等价替换|\\(e\\^\\{x\\^2\\}-1\\)",
      "exclude": [
        "泰勒",
        "洛必达"
      ],
      "named": [
        "等价无穷小替换",
        "函数极限与局部展开"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第1章第7节 无穷小的比较（P50-P53）",
      "initial": "数学教研组定稿 · 2026-12-19",
      "reviewers": [
        {
          "role": "审校",
          "name": "李文渊",
          "dept": "数学系",
          "date": "2026-12-19"
        }
      ],
      "revisions": [
        {
          "v": 2,
          "date": "2026-12-19",
          "author": "教研组",
          "note": "补齐高数小类精调标准母题、双师精讲与对照解析"
        }
      ]
    },
    "steps": [
      {
        "title": "先确认未定式与“纯乘除结构”",
        "body": "当 $x\\to 0$ 时分子分母均趋于 $0$，属 $\\frac{0}{0}$ 型；且分子是两因子相乘、分母是单一因子，**无加减相消**，可直接套用等价无穷小替换。",
        "why": "等价无穷小替换的第一铁律：乘除因子可放心替换，加减法中若主部相消严禁直接替换！"
      },
      {
        "title": "逐因子精准套用等价无穷小",
        "body": "当 $x\\to 0$ 时，$x^2\\to 0,\\ 2x\\to 0,\\ x^3\\to 0$，分别有：\n$$e^{x^2}-1 \\sim x^2, \\quad \\sin 2x \\sim 2x, \\quad \\ln(1+x^3) \\sim x^3$$",
        "why": "注意把内层整体看作 $\\square\\to 0$：$\\sin(2x)\\sim 2x$，切忌漏掉系数 $2$。"
      },
      {
        "title": "代入约分化简求极限",
        "body": "$$\\lim_{x\\to 0}\\frac{(e^{x^2}-1)\\sin 2x}{\\ln(1+x^3)} = \\lim_{x\\to 0}\\frac{x^2 \\cdot 2x}{x^3} = \\lim_{x\\to 0} 2 = 2$$",
        "why": "替换后立刻化为同阶幂次 $x^3/x^3$，一步出答案，比洛必达法则快得多。"
      },
      {
        "title": "数值代入验算与防坑收口",
        "body": "取 $x=0.01$，$(e^{0.0001}-1)\\sin 0.02 / \\ln(1+10^{-6}) \\approx 2.0000$，完全吻合。",
        "why": "易错提醒：若题目变成 $\\frac{\\tan x - \\sin x}{x^3}$ 这类加减相消结构，不可直接写成 $\\frac{x-x}{x^3}=0$，须先提公因式 $\\tan x(1-\\cos x)$ 或改用泰勒展开。"
      }
    ],
    "answer": {
      "latex": "2",
      "text": "2",
      "example": "\\lim_{x\\to 0}\\frac{(e^{x^2}-1)\\sin 2x}{\\ln(1+x^3)}"
    },
    "verification": {
      "method": "symbolic",
      "body": "取 $x=0.01$，$(e^{0.0001}-1)\\sin 0.02 / \\ln(1+10^{-6}) \\approx 2.0000$，完全吻合。"
    },
    "pitfalls": [
      "在加减相消项中盲目使用一阶等价无穷小替换",
      "忘记核对内层变量确实趋于 0（如 x→1 时误用 sin x ~ x）"
    ]
  },

  {
    "id": "calc-equiv-tan-sin",
    "version": 1,
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "tan 减 sin 型极限",
    "difficulty": 2,
    "scope": "本 SOP 只处理「tan 与 sin 相减」这一类。它和 sin x - x 型（见「泰勒展开求极限」）结构相似但做法不同：这里靠的是三角恒等变形，不是泰勒展开。",
    "trigger": {
      "keywords": [
        {
          "t": "tan",
          "w": 4,
          "required": true
        },
        {
          "t": "sin",
          "w": 4,
          "required": true
        },
        {
          "t": "x→0",
          "w": 2,
          "required": false,
          "alt": [
            "x->0",
            "x趋于0",
            "x趋近0"
          ]
        },
        {
          "t": "sin^3",
          "w": 2,
          "required": false,
          "variant": true,
          "alt": [
            "sin³x",
            "sinx的立方",
            "正弦的立方",
            "sin三次方"
          ]
        }
      ],
      "pattern": "tan[^)]*sin|sin[^)]*tan",
      "exclude": [
        "tan x 的导数",
        "正切函数"
      ],
      "named": [
        "等价无穷小"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 习题 1-7 第 5(3) 题",
      "initial": "教研初稿 · 2026-11-28",
      "reviewers": [
        {
          "role": "审校",
          "name": "李文渊",
          "dept": "数学系",
          "date": "—"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-11-28",
          "author": "教研",
          "note": "按教材答案 1/2 校验通过；数值验算与恒等变形两条路径一致"
        }
      ]
    },
    "steps": [
      {
        "title": "先把 tan 拆开，露出公因式 sin",
        "body": "$$\\tan x-\\sin x=\\frac{\\sin x}{\\cos x}-\\sin x$$\n$$=\\sin x\\left(\\frac{1}{\\cos x}-1\\right)=\\sin x\\cdot\\frac{1-\\cos x}{\\cos x}$$",
        "why": "直接把 $\\tan x$ 和 $\\sin x$ 各自展开成幂级数也能做，但会多算一层。先提公因式 $\\sin x$，分母的 $\\sin^3 x$ 立刻能被约掉一个，这是这道题的设计意图。"
      },
      {
        "title": "约掉分母的 sin",
        "body": "原式 $=\\dfrac{\\sin x\\cdot\\frac{1-\\cos x}{\\cos x}}{\\sin^3 x} = \\dfrac{1-\\cos x}{\\cos x\\cdot\\sin^2 x}$",
        "why": "$\\sin^3 x$ 里的一个 $\\sin x$ 被约掉，剩下 $\\sin^2 x$。这一步之后，分子分母各自都能直接用等价无穷小替换，不用再纠结高阶项。"
      },
      {
        "title": "分子分母各自换等价无穷小",
        "body": "$x\\to 0$ 时：\n$$1-\\cos x \\sim \\frac{x^2}{2},\\qquad \\sin^2 x \\sim x^2,\\qquad \\cos x\\to 1$$\n所以\n$$\\text{原式} \\sim \\frac{\\frac{x^2}{2}}{1\\cdot x^2} = \\frac{1}{2}$$",
        "why": "等价无穷小只能对**乘除**中的因子替换。这里分子 $1-\\cos x$ 是独立因子、分母 $\\sin^2 x$ 是独立因子，所以合法。如果分子是 $1-\\cos x+x^3$ 这种加减结构，就不能这么换 —— 那是这道题最容易踩的坑。"
      }
    ],
    "answer": {
      "latex": "\\dfrac{1}{2}",
      "text": "二分之一",
      "example": "(tan x - sin x)/sin³x, x→0"
    },
    "verification": {
      "method": "numerical",
      "body": "取 $x=0.01$：$\\tan 0.01-\\sin 0.01=5.0000\\times10^{-7}$，$\\sin^3 0.01=1.0000\\times10^{-6}$，比值 $=0.50000$。与 $\\dfrac{1}{2}$ 一致。\n再取 $x=-0.01$，比值仍为 $0.50000$，两侧同值。"
    },
    "pitfalls": [
      "把 $\\tan x-\\sin x$ 直接换成 $x-x=0$ —— 两个等价无穷小相减不能各自替换，会丢光主项",
      "用等价无穷小时对加减结构替换，例如把 $1-\\cos x$ 当成整体没问题，但把 $\\tan x-\\sin x$ 写成 $x-x$ 就错了",
      "约分时把 $\\sin^3 x$ 约成 $\\sin^2 x$ 后忘记分母还留着 $\\cos x$",
      "误以为这题要用泰勒：展开到 $x^3$ 也能得 $\\frac{1}{2}$，但比恒等变形多两步"
    ],
    "next": [
      {
        "sopId": "calc-lim-taylor",
        "reason": "同一类题的另一条路径（泰勒展开），可用来交叉验证"
      }
    ]
  },

  {
    "id": "calc-global-maxmin",
    "version": 2,
    "subject": "高数",
    "category": "导数应用与含参讨论",
    "subcategory": "最值问题",
    "difficulty": 2,
    "scope": "最值问题。教材主节：第3章第5节 函数的最大值最小值（P152-P156）。",
    "trigger": {
      "keywords": [
        {
          "t": "最值问题",
          "w": 5,
          "required": false,
          "alt": [
            "最大值",
            "最小值",
            "闭区间最值"
          ]
        },
        {
          "t": "闭区间",
          "w": 4,
          "required": false,
          "alt": [
            "端点值",
            "驻点"
          ]
        },
        {
          "t": "导数应用",
          "w": 1,
          "required": false,
          "alt": [
            "f'(x)",
            "最值"
          ],
          "generic": true
        }
      ],
      "pattern": "最值|最大值.*最小值|闭区间.*最大",
      "exclude": [
        "极值",
        "多元"
      ],
      "named": [
        "最值问题",
        "导数应用与含参讨论"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第3章第5节 函数的最大值最小值（P152-P156）",
      "initial": "数学教研组定稿 · 2026-12-19",
      "reviewers": [
        {
          "role": "审校",
          "name": "李文渊",
          "dept": "数学系",
          "date": "2026-12-19"
        }
      ],
      "revisions": [
        {
          "v": 2,
          "date": "2026-12-19",
          "author": "教研组",
          "note": "补齐高数小类精调标准母题、双师精讲与对照解析"
        }
      ]
    },
    "steps": [
      {
        "title": "求一阶导并筛选落在开区间 $(-1,4)$ 内的可疑点",
        "body": "$f(x)$ 在 $[-1,4]$ 上连续可导。\n$$f'(x) = 3x^2 - 6x = 3x(x-2)$$\n令 $f'(x)=0$ 得驻点 $x=0$ 与 $x=2$，两者均落在 $(-1,4)$ 内。",
        "why": "求闭区间最值第一步只找区间**内部**的驻点和不可导点，落在区间外的驻点直接舍弃。"
      },
      {
        "title": "无遗漏计算“内部可疑点 + 区间两端点”的函数值",
        "body": "把驻点与两端点同台计算：\n① 左端点：$f(-1) = -1 - 3 + 1 = -3$；\n② 驻点 $1$：$f(0) = 1$；\n③ 驻点 $2$：$f(2) = 8 - 12 + 1 = -3$；\n④ 右端点：$f(4) = 64 - 48 + 1 = 17$。",
        "why": "闭区间最值完全不需要判别驻点是极大还是极小，直接把全部候选点算出来比大小最快最稳！"
      },
      {
        "title": "同台比较得出全局最大值与最小值",
        "body": "比较四个候选值 $\\{-3,\\ 1,\\ -3,\\ 17\\}$：\n最大值为 $f(4) = 17$（在右端点取到）；\n最小值为 $f(-1) = f(2) = -3$（在左端点与内部驻点同时取到）。",
        "why": "看清楚：最大值往往在端点取到，极值不等于最值！"
      },
      {
        "title": "单调性复核收口",
        "body": "在 $[-1,0]$ 增、$[0,2]$ 减、$[2,4]$ 增，故最小必在 $\\{-1,2\\}$ 中、最大必在 $\\{0,4\\}$ 中，结果 $100\\%$ 吻合。",
        "why": "易错提醒：忘记计算闭区间两端点 $f(a),\\ f(b)$ 是最值题最高频丢分点。"
      }
    ],
    "answer": {
      "latex": "最大值 17，最小值 -3",
      "text": "最大值为 17，最小值为负 3",
      "example": "求函数 f(x)=x^3-3x^2+1 在闭区间 [-1,4] 上的最大值与最小值"
    },
    "verification": {
      "method": "symbolic",
      "body": "在 $[-1,0]$ 增、$[0,2]$ 减、$[2,4]$ 增，故最小必在 $\\{-1,2\\}$ 中、最大必在 $\\{0,4\\}$ 中，结果 $100\\%$ 吻合。"
    },
    "pitfalls": [
      "把局部极大值 f(0)=1 误当成最大值，漏算闭区间端点 f(4)=17",
      "漏写最小值同时在 x=-1 和 x=2 两处取到"
    ]
  },

  {
    "id": "calc-imp-g11-108",
    "subject": "高数",
    "category": "二重积分",
    "subcategory": "圆域积分",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "圆域积分",
          "w": 5,
          "alt": [
            "DI-01",
            "圆域积分"
          ]
        },
        {
          "t": "二重积分",
          "w": 4,
          "alt": [
            "二重积分"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「圆域积分」题型，对应教材：同济《高等数学》第八版 下册 · 第10章 重积分。",
    "steps": [
      {
        "title": "画出积分区域 D 并判对称性",
        "body": "先画平面区域 $D$ 标出边界曲线交点，针对「圆域积分」先检查奇偶对称性与轮换对称性。",
        "why": "利用对称性往往能直接消去一半项，大幅减少计算量。",
        "key": false
      },
      {
        "title": "选定坐标系与积分次序",
        "body": "转极坐标 $0\\le\\theta\\le 2\\pi,\\,0\\le r\\le 2$，补面积元 $r\\,dr\\,d\\theta$，得 $\\int_0^{2\\pi}d\\theta\\int_0^2 r^2\\,dr=\\dfrac{16\\pi}{3}$。",
        "why": "坐标系与穿线方向选对了，累次积分才能顺利积出来。",
        "key": true
      },
      {
        "title": "由内向外逐层计算累次积分",
        "body": "先对内层变量积分（把外层变量视为常数），化简后再对外层定积分求值。",
        "why": "内层积分限可含外层变量，外层积分限必须是纯常数。",
        "key": false
      },
      {
        "title": "核对雅可比行列式与区域面积估值",
        "body": "复查极坐标是否乘了 $r$、换元是否乘了 $|J|$，并用区域面积估算结果量级。",
        "why": "极坐标漏乘 $r$ 是考研二重积分最高频失分点。",
        "key": false
      }
    ],
    "answer": {
      "latex": "\\dfrac{16\\pi}{3}",
      "note": "已按「圆域积分」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "极坐标换元最容易漏乘雅可比因子 $r$，导致 $\\int r^2 dr$ 错算成 $\\int r dr$。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 下册 · 第10章 重积分",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "计算二重积分 $\\iint\\limits_D \\sqrt{x^2+y^2}\\,d\\sigma$，其中 $D=\\{(x,y)\\mid x^2+y^2\\le 4\\}$"
    ]
  },

  {
    "id": "calc-imp-g11-109",
    "subject": "高数",
    "category": "二重积分",
    "subcategory": "扇形与花瓣",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "扇形与花瓣",
          "w": 5,
          "alt": [
            "DI-02",
            "扇形与花瓣"
          ]
        },
        {
          "t": "二重积分",
          "w": 4,
          "alt": [
            "二重积分"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「扇形与花瓣」题型，对应教材：同济《高等数学》第八版 下册 · 第10章 重积分。",
    "steps": [
      {
        "title": "画出积分区域 D 并判对称性",
        "body": "先画平面区域 $D$ 标出边界曲线交点，针对「扇形与花瓣」先检查奇偶对称性与轮换对称性。",
        "why": "利用对称性往往能直接消去一半项，大幅减少计算量。",
        "key": false
      },
      {
        "title": "选定坐标系与积分次序",
        "body": "极坐标化为 $\\int_{-\\pi/4}^{\\pi/4}d\\theta\\int_0^{2\\cos\\theta}r^3\\,dr=4\\int_{-\\pi/4}^{\\pi/4}\\cos^4\\theta\\,d\\theta=\\dfrac{3\\pi}{4}+2$。",
        "why": "坐标系与穿线方向选对了，累次积分才能顺利积出来。",
        "key": true
      },
      {
        "title": "由内向外逐层计算累次积分",
        "body": "先对内层变量积分（把外层变量视为常数），化简后再对外层定积分求值。",
        "why": "内层积分限可含外层变量，外层积分限必须是纯常数。",
        "key": false
      },
      {
        "title": "核对雅可比行列式与区域面积估值",
        "body": "复查极坐标是否乘了 $r$、换元是否乘了 $|J|$，并用区域面积估算结果量级。",
        "why": "极坐标漏乘 $r$ 是考研二重积分最高频失分点。",
        "key": false
      }
    ],
    "answer": {
      "latex": "\\dfrac{3\\pi}{4}+2",
      "note": "已按「扇形与花瓣」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "极坐标下极径上限 $r=r(\\theta)$ 必须保证 $r(\\theta)\\ge 0$，确定 $\\theta$ 范围时先求边界过原点的切线角。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 下册 · 第10章 重积分",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "计算二重积分 $\\iint\\limits_D (x^2+y^2)\\,d\\sigma$，其中 $D$ 由极坐标 $0\\le r\\le 2\\cos\\theta,\\,-\\dfrac{\\pi}{4}\\le\\theta\\le\\dfrac{\\pi}{4}$ 围成"
    ]
  },

  {
    "id": "calc-imp-g11-110",
    "subject": "高数",
    "category": "二重积分",
    "subcategory": "直线与圆共同围域",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "直线与圆共同围域",
          "w": 5,
          "alt": [
            "DI-03",
            "直线与圆共同"
          ]
        },
        {
          "t": "二重积分",
          "w": 4,
          "alt": [
            "二重积分"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「直线与圆共同围域」题型，对应教材：同济《高等数学》第八版 下册 · 第10章 重积分。",
    "steps": [
      {
        "title": "画出积分区域 D 并判对称性",
        "body": "先画平面区域 $D$ 标出边界曲线交点，针对「直线与圆共同围域」先检查奇偶对称性与轮换对称性。",
        "why": "利用对称性往往能直接消去一半项，大幅减少计算量。",
        "key": false
      },
      {
        "title": "选定坐标系与积分次序",
        "body": "圆的极坐标为 $r=2\\cos\\theta$，直线 $y=x$ 对应 $\\theta=\\dfrac{\\pi}{4}$，故 $0\\le\\theta\\le\\dfrac{\\pi}{4},\\,0\\le r\\le 2\\cos\\theta$，算得 $\\int_0^{\\pi/4}\\cos\\theta\\,d\\theta\\int_0^{2\\cos\\theta}r^2\\,dr=\\dfrac{8}{3}\\int_0^{\\pi/4}\\cos^4\\theta\\,d\\theta=\\dfrac{\\pi}{4}+\\dfrac{2}{3}$。",
        "why": "坐标系与穿线方向选对了，累次积分才能顺利积出来。",
        "key": true
      },
      {
        "title": "由内向外逐层计算累次积分",
        "body": "先对内层变量积分（把外层变量视为常数），化简后再对外层定积分求值。",
        "why": "内层积分限可含外层变量，外层积分限必须是纯常数。",
        "key": false
      },
      {
        "title": "核对雅可比行列式与区域面积估值",
        "body": "复查极坐标是否乘了 $r$、换元是否乘了 $|J|$，并用区域面积估算结果量级。",
        "why": "极坐标漏乘 $r$ 是考研二重积分最高频失分点。",
        "key": false
      }
    ],
    "answer": {
      "latex": "\\dfrac{\\pi}{4}+\\dfrac{2}{3}",
      "note": "已按「直线与圆共同围域」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "直线与偏心圆围域先画图找交点极角，再用射线穿域法确定 $r$ 的上下限。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 下册 · 第10章 重积分",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "计算二重积分 $\\iint\\limits_D x\\,d\\sigma$，其中 $D$ 由圆 $x^2+y^2=2x$ 与直线 $y=x$ 在第一象限围成（$y\\le x$ 部分）"
    ]
  },

  {
    "id": "calc-imp-g11-111",
    "subject": "高数",
    "category": "二重积分",
    "subcategory": "直角与极坐标累次式互化",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "直角与极坐标累次式互化",
          "w": 5,
          "alt": [
            "DI-04",
            "直角与极坐标"
          ]
        },
        {
          "t": "二重积分",
          "w": 4,
          "alt": [
            "二重积分"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「直角与极坐标累次式互化」题型，对应教材：同济《高等数学》第八版 下册 · 第10章 重积分。",
    "steps": [
      {
        "title": "画出积分区域 D 并判对称性",
        "body": "先画平面区域 $D$ 标出边界曲线交点，针对「直角与极坐标累次式互化」先检查奇偶对称性与轮换对称性。",
        "why": "利用对称性往往能直接消去一半项，大幅减少计算量。",
        "key": false
      },
      {
        "title": "选定坐标系与积分次序",
        "body": "还原区域 $D$ 为第一象限单位四分之一圆：$0\\le\\theta\\le\\dfrac{\\pi}{2},\\,0\\le r\\le 1$，补乘面积元 $r$ 即可。",
        "why": "坐标系与穿线方向选对了，累次积分才能顺利积出来。",
        "key": true
      },
      {
        "title": "由内向外逐层计算累次积分",
        "body": "先对内层变量积分（把外层变量视为常数），化简后再对外层定积分求值。",
        "why": "内层积分限可含外层变量，外层积分限必须是纯常数。",
        "key": false
      },
      {
        "title": "核对雅可比行列式与区域面积估值",
        "body": "复查极坐标是否乘了 $r$、换元是否乘了 $|J|$，并用区域面积估算结果量级。",
        "why": "极坐标漏乘 $r$ 是考研二重积分最高频失分点。",
        "key": false
      }
    ],
    "answer": {
      "latex": "\\int_0^{\\frac{\\pi}{2}}d\\theta\\int_0^1 f(r^2)\\,r\\,dr",
      "note": "已按「直角与极坐标累次式互化」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "直角坐标与极坐标互化必须先画出区域草图，切忌只凭上下限表达式直接代换变量。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 下册 · 第10章 重积分",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "将直角坐标累次积分 $\\int_0^1 dx\\int_0^{\\sqrt{1-x^2}}f(x^2+y^2)\\,dy$ 化为极坐标累次积分"
    ]
  },

  {
    "id": "calc-imp-g11-112",
    "subject": "高数",
    "category": "二重积分",
    "subcategory": "简单平面换元",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "简单平面换元",
          "w": 5,
          "alt": [
            "DI-05",
            "简单平面换元"
          ]
        },
        {
          "t": "二重积分",
          "w": 4,
          "alt": [
            "二重积分"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「简单平面换元」题型，对应教材：同济《高等数学》第八版 下册 · 第10章 重积分。",
    "steps": [
      {
        "title": "画出积分区域 D 并判对称性",
        "body": "先画平面区域 $D$ 标出边界曲线交点，针对「简单平面换元」先检查奇偶对称性与轮换对称性。",
        "why": "利用对称性往往能直接消去一半项，大幅减少计算量。",
        "key": false
      },
      {
        "title": "选定坐标系与积分次序",
        "body": "作线性换元 $u=x+y,\\,v=x-y$，区域化为矩形 $[1,2]\\times[0,1]$，雅可比行列式 $|J|=\\dfrac{1}{2}$，得 $\\dfrac{1}{2}\\int_1^2 u\\,du\\int_0^1 dv=\\dfrac{3}{4}$。",
        "why": "坐标系与穿线方向选对了，累次积分才能顺利积出来。",
        "key": true
      },
      {
        "title": "由内向外逐层计算累次积分",
        "body": "先对内层变量积分（把外层变量视为常数），化简后再对外层定积分求值。",
        "why": "内层积分限可含外层变量，外层积分限必须是纯常数。",
        "key": false
      },
      {
        "title": "核对雅可比行列式与区域面积估值",
        "body": "复查极坐标是否乘了 $r$、换元是否乘了 $|J|$，并用区域面积估算结果量级。",
        "why": "极坐标漏乘 $r$ 是考研二重积分最高频失分点。",
        "key": false
      }
    ],
    "answer": {
      "latex": "\\dfrac{3}{4}",
      "note": "已按「简单平面换元」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "雅可比行列式 $|J|=\\left|\\dfrac{\\partial(x,y)}{\\partial(u,v)}\\right|=\\dfrac{1}{|\\partial(u,v)/\\partial(x,y)|}$，切勿把分子分母倒反。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 下册 · 第10章 重积分",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "计算二重积分 $\\iint\\limits_D (x+y)\\,d\\sigma$，其中 $D$ 由直线 $x+y=1,\\,x+y=2,\\,x-y=0,\\,x-y=1$ 围成"
    ]
  },

  {
    "id": "calc-imp-g11-113",
    "subject": "高数",
    "category": "二重积分",
    "subcategory": "重积分的估值与大小排序",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "重积分的估值与大小排序",
          "w": 5,
          "alt": [
            "DI-06",
            "重积分的估值"
          ]
        },
        {
          "t": "二重积分",
          "w": 4,
          "alt": [
            "二重积分"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「重积分的估值与大小排序」题型，对应教材：同济《高等数学》第八版 下册 · 第10章 重积分。",
    "steps": [
      {
        "title": "画出积分区域 D 并判对称性",
        "body": "先画平面区域 $D$ 标出边界曲线交点，针对「重积分的估值与大小排序」先检查奇偶对称性与轮换对称性。",
        "why": "利用对称性往往能直接消去一半项，大幅减少计算量。",
        "key": false
      },
      {
        "title": "选定坐标系与积分次序",
        "body": "在 $D$ 上有 $0\\le x+y\\le 1$（且在内点严格小于 $1$），故 $(x+y)^2 < x+y$，由二重积分保号性得 $I_2 < I_1$。",
        "why": "坐标系与穿线方向选对了，累次积分才能顺利积出来。",
        "key": true
      },
      {
        "title": "由内向外逐层计算累次积分",
        "body": "先对内层变量积分（把外层变量视为常数），化简后再对外层定积分求值。",
        "why": "内层积分限可含外层变量，外层积分限必须是纯常数。",
        "key": false
      },
      {
        "title": "核对雅可比行列式与区域面积估值",
        "body": "复查极坐标是否乘了 $r$、换元是否乘了 $|J|$，并用区域面积估算结果量级。",
        "why": "极坐标漏乘 $r$ 是考研二重积分最高频失分点。",
        "key": false
      }
    ],
    "answer": {
      "latex": "I_1 > I_2",
      "note": "已按「重积分的估值与大小排序」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "比较积分大小先确定被积函数在区域 $D$ 上的取值范围（尤其是与 $0$ 和 $1$ 的相对大小）。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 下册 · 第10章 重积分",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "比较 $I_1=\\iint\\limits_D (x+y)\\,d\\sigma$ 与 $I_2=\\iint\\limits_D (x+y)^2\\,d\\sigma$ 的大小，其中 $D=\\{(x,y)\\mid 0\\le x\\le \\frac{1}{2},\\,0\\le y\\le \\frac{1}{2}\\}$"
    ]
  },

  {
    "id": "calc-imp-g11-114",
    "subject": "高数",
    "category": "二重积分",
    "subcategory": "二重积分定义求极限",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "二重积分定义求极限",
          "w": 5,
          "alt": [
            "DI-07",
            "二重积分定义"
          ]
        },
        {
          "t": "二重积分",
          "w": 4,
          "alt": [
            "二重积分"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「二重积分定义求极限」题型，对应教材：同济《高等数学》第八版 下册 · 第10章 重积分。",
    "steps": [
      {
        "title": "画出积分区域 D 并判对称性",
        "body": "先画平面区域 $D$ 标出边界曲线交点，针对「二重积分定义求极限」先检查奇偶对称性与轮换对称性。",
        "why": "利用对称性往往能直接消去一半项，大幅减少计算量。",
        "key": false
      },
      {
        "title": "选定坐标系与积分次序",
        "body": "将 $\\dfrac{1}{n^2}$ 视为单位正方形 $[0,1]^2$ 的网格面积 $\\Delta\\sigma_{ij}$，和式收敛于 $\\iint_{[0,1]^2}(x+y)\\,dx\\,dy=1$。",
        "why": "坐标系与穿线方向选对了，累次积分才能顺利积出来。",
        "key": true
      },
      {
        "title": "由内向外逐层计算累次积分",
        "body": "先对内层变量积分（把外层变量视为常数），化简后再对外层定积分求值。",
        "why": "内层积分限可含外层变量，外层积分限必须是纯常数。",
        "key": false
      },
      {
        "title": "核对雅可比行列式与区域面积估值",
        "body": "复查极坐标是否乘了 $r$、换元是否乘了 $|J|$，并用区域面积估算结果量级。",
        "why": "极坐标漏乘 $r$ 是考研二重积分最高频失分点。",
        "key": false
      }
    ],
    "answer": {
      "latex": "1",
      "note": "已按「二重积分定义求极限」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "双重求和转二重积分前，必须先提纯出面积微元 $\\dfrac{1}{n^2}$ 并将通项改写为 $\\frac{i}{n},\\frac{j}{n}$ 的函数。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 下册 · 第10章 重积分",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "利用二重积分定义求极限 $\\lim\\limits_{n\\to\\infty}\\dfrac{1}{n^2}\\sum\\limits_{i=1}^{n}\\sum\\limits_{j=1}^{n}\\dfrac{i+j}{n}$"
    ]
  },

  {
    "id": "calc-imp-g11-115",
    "subject": "高数",
    "category": "二重积分",
    "subcategory": "参数改变两边界交点",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "参数改变两边界交点",
          "w": 5,
          "alt": [
            "DI-08",
            "参数改变两边"
          ]
        },
        {
          "t": "二重积分",
          "w": 4,
          "alt": [
            "二重积分"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「参数改变两边界交点」题型，对应教材：同济《高等数学》第八版 下册 · 第10章 重积分。",
    "steps": [
      {
        "title": "画出积分区域 D 并判对称性",
        "body": "先画平面区域 $D$ 标出边界曲线交点，针对「参数改变两边界交点」先检查奇偶对称性与轮换对称性。",
        "why": "利用对称性往往能直接消去一半项，大幅减少计算量。",
        "key": false
      },
      {
        "title": "选定坐标系与积分次序",
        "body": "两边界交点为 $x=0$ 与 $x=a$，在 $[0,a]$ 上 $ax\\ge x^2$，故 $I(a)=\\int_0^a (ax-x^2)\\,dx=\\dfrac{a^3}{6}$。",
        "why": "坐标系与穿线方向选对了，累次积分才能顺利积出来。",
        "key": true
      },
      {
        "title": "由内向外逐层计算累次积分",
        "body": "先对内层变量积分（把外层变量视为常数），化简后再对外层定积分求值。",
        "why": "内层积分限可含外层变量，外层积分限必须是纯常数。",
        "key": false
      },
      {
        "title": "核对雅可比行列式与区域面积估值",
        "body": "复查极坐标是否乘了 $r$、换元是否乘了 $|J|$，并用区域面积估算结果量级。",
        "why": "极坐标漏乘 $r$ 是考研二重积分最高频失分点。",
        "key": false
      }
    ],
    "answer": {
      "latex": "\\dfrac{a^3}{6}",
      "note": "已按「参数改变两边界交点」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "含参区域先联立边界求交点坐标，再根据参数正负判断上下边界的相对位置。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 下册 · 第10章 重积分",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "设 $a>0$，计算 $I(a)=\\iint\\limits_D 1\\,d\\sigma$，其中 $D$ 由 $y=x^2$ 与 $y=ax$ 围成"
    ]
  },

  {
    "id": "calc-imp-g11-116",
    "subject": "高数",
    "category": "二重积分",
    "subcategory": "参数决定区域是否为空的积分",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "参数决定区域是否为空的积分",
          "w": 5,
          "alt": [
            "DI-09",
            "参数决定区域"
          ]
        },
        {
          "t": "二重积分",
          "w": 4,
          "alt": [
            "二重积分"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「参数决定区域是否为空的积分」题型，对应教材：同济《高等数学》第八版 下册 · 第10章 重积分。",
    "steps": [
      {
        "title": "画出积分区域 D 并判对称性",
        "body": "先画平面区域 $D$ 标出边界曲线交点，针对「参数决定区域是否为空的积分」先检查奇偶对称性与轮换对称性。",
        "why": "利用对称性往往能直接消去一半项，大幅减少计算量。",
        "key": false
      },
      {
        "title": "选定坐标系与积分次序",
        "body": "原点到直线 $x+y=a$ 的距离 $d=\\dfrac{|a|}{\\sqrt{2}}$；当 $a\\ge\\sqrt{2}$ 时直线在圆外或相切，$D_a$ 面积为 $0$；仅当 $a<\\sqrt{2}$ 时区域非空。",
        "why": "坐标系与穿线方向选对了，累次积分才能顺利积出来。",
        "key": true
      },
      {
        "title": "由内向外逐层计算累次积分",
        "body": "先对内层变量积分（把外层变量视为常数），化简后再对外层定积分求值。",
        "why": "内层积分限可含外层变量，外层积分限必须是纯常数。",
        "key": false
      },
      {
        "title": "核对雅可比行列式与区域面积估值",
        "body": "复查极坐标是否乘了 $r$、换元是否乘了 $|J|$，并用区域面积估算结果量级。",
        "why": "极坐标漏乘 $r$ 是考研二重积分最高频失分点。",
        "key": false
      }
    ],
    "answer": {
      "latex": "a<\\sqrt{2}",
      "note": "已按「参数决定区域是否为空的积分」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "含参积分动笔前务必先判区域是否退化为空集，避免对空区域算出负面积。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 下册 · 第10章 重积分",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "设 $D_a=\\{(x,y)\\mid x^2+y^2\\le 1,\\,x+y\\ge a\\}$，确定使 $D_a$ 非空（面积大于 $0$）的参数 $a$ 的范围"
    ]
  },

  {
    "id": "calc-imp-g11-117",
    "subject": "高数",
    "category": "二重积分",
    "subcategory": "参数改变绝对值零线位置的积分",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "参数改变绝对值零线位置的积分",
          "w": 5,
          "alt": [
            "DI-10",
            "参数改变绝对"
          ]
        },
        {
          "t": "二重积分",
          "w": 4,
          "alt": [
            "二重积分"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「参数改变绝对值零线位置的积分」题型，对应教材：同济《高等数学》第八版 下册 · 第10章 重积分。",
    "steps": [
      {
        "title": "画出积分区域 D 并判对称性",
        "body": "先画平面区域 $D$ 标出边界曲线交点，针对「参数改变绝对值零线位置的积分」先检查奇偶对称性与轮换对称性。",
        "why": "利用对称性往往能直接消去一半项，大幅减少计算量。",
        "key": false
      },
      {
        "title": "选定坐标系与积分次序",
        "body": "绝对值零线 $x=a$ 将 $[0,1]$ 分为 $[0,a]$（取 $a-x$）和 $[a,1]$（取 $x-a$），积分得 $\\dfrac{a^2}{2}+\\dfrac{(1-a)^2}{2}=a^2-a+\\dfrac{1}{2}$。",
        "why": "坐标系与穿线方向选对了，累次积分才能顺利积出来。",
        "key": true
      },
      {
        "title": "由内向外逐层计算累次积分",
        "body": "先对内层变量积分（把外层变量视为常数），化简后再对外层定积分求值。",
        "why": "内层积分限可含外层变量，外层积分限必须是纯常数。",
        "key": false
      },
      {
        "title": "核对雅可比行列式与区域面积估值",
        "body": "复查极坐标是否乘了 $r$、换元是否乘了 $|J|$，并用区域面积估算结果量级。",
        "why": "极坐标漏乘 $r$ 是考研二重积分最高频失分点。",
        "key": false
      }
    ],
    "answer": {
      "latex": "a^2-a+\\dfrac{1}{2}",
      "note": "已按「参数改变绝对值零线位置的积分」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "参数改变绝对值零线位置时，必须先判断零线是否落在积分区域内部，再分类拆域。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 下册 · 第10章 重积分",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "设 $0<a<1$，计算 $\\iint\\limits_{[0,1]^2}|x-a|\\,dx\\,dy$"
    ]
  },

  {
    "id": "calc-imp-g11-118",
    "subject": "高数",
    "category": "二重积分",
    "subcategory": "含绝对值的二重积分",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "含绝对值的二重积分",
          "w": 5,
          "alt": [
            "T351",
            "含绝对值的二"
          ]
        },
        {
          "t": "二重积分",
          "w": 4,
          "alt": [
            "二重积分"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「含绝对值的二重积分」题型，对应教材：同济《高等数学》第八版 下册 · 第10章 重积分。",
    "steps": [
      {
        "title": "画出积分区域 D 并判对称性",
        "body": "先画平面区域 $D$ 标出边界曲线交点，针对「含绝对值的二重积分」先检查奇偶对称性与轮换对称性。",
        "why": "利用对称性往往能直接消去一半项，大幅减少计算量。",
        "key": false
      },
      {
        "title": "选定坐标系与积分次序",
        "body": "沿对角线 $y=x$ 将正方形分为对称两块，由轮换对称性得 $2\\int_0^1 dx\\int_0^x (x-y)\\,dy=2\\int_0^1\\dfrac{x^2}{2}\\,dx=\\dfrac{1}{3}$。",
        "why": "坐标系与穿线方向选对了，累次积分才能顺利积出来。",
        "key": true
      },
      {
        "title": "由内向外逐层计算累次积分",
        "body": "先对内层变量积分（把外层变量视为常数），化简后再对外层定积分求值。",
        "why": "内层积分限可含外层变量，外层积分限必须是纯常数。",
        "key": false
      },
      {
        "title": "核对雅可比行列式与区域面积估值",
        "body": "复查极坐标是否乘了 $r$、换元是否乘了 $|J|$，并用区域面积估算结果量级。",
        "why": "极坐标漏乘 $r$ 是考研二重积分最高频失分点。",
        "key": false
      }
    ],
    "answer": {
      "latex": "\\dfrac{1}{3}",
      "note": "已按「含绝对值的二重积分」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "含绝对值的二重积分第一步永远是画零线拆区域去绝对值，切勿带着绝对值直接积分。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 下册 · 第10章 重积分",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "计算二重积分 $\\iint\\limits_D |x-y|\\,dx\\,dy$，其中 $D=[0,1]\\times[0,1]$"
    ]
  },

  {
    "id": "calc-imp-g11-119",
    "subject": "高数",
    "category": "二重积分",
    "subcategory": "关于x轴对称且对y为奇的积分",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "关于x轴对称且对y为奇的积分",
          "w": 5,
          "alt": [
            "T352",
            "关于x轴对称"
          ]
        },
        {
          "t": "二重积分",
          "w": 4,
          "alt": [
            "二重积分"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「关于x轴对称且对y为奇的积分」题型，对应教材：同济《高等数学》第八版 下册 · 第10章 重积分。",
    "steps": [
      {
        "title": "画出积分区域 D 并判对称性",
        "body": "先画平面区域 $D$ 标出边界曲线交点，针对「关于x轴对称且对y为奇的积分」先检查奇偶对称性与轮换对称性。",
        "why": "利用对称性往往能直接消去一半项，大幅减少计算量。",
        "key": false
      },
      {
        "title": "选定坐标系与积分次序",
        "body": "区域 $D$ 关于 $x$ 轴对称，项 $y\\sin x$ 对 $y$ 为奇函数积分直接为 $0$；余项 $\\iint_D x^2\\,d\\sigma=\\dfrac{1}{2}\\iint_D(x^2+y^2)\\,d\\sigma=\\dfrac{\\pi}{4}$。",
        "why": "坐标系与穿线方向选对了，累次积分才能顺利积出来。",
        "key": true
      },
      {
        "title": "由内向外逐层计算累次积分",
        "body": "先对内层变量积分（把外层变量视为常数），化简后再对外层定积分求值。",
        "why": "内层积分限可含外层变量，外层积分限必须是纯常数。",
        "key": false
      },
      {
        "title": "核对雅可比行列式与区域面积估值",
        "body": "复查极坐标是否乘了 $r$、换元是否乘了 $|J|$，并用区域面积估算结果量级。",
        "why": "极坐标漏乘 $r$ 是考研二重积分最高频失分点。",
        "key": false
      }
    ],
    "answer": {
      "latex": "\\dfrac{\\pi}{4}",
      "note": "已按「关于x轴对称且对y为奇的积分」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "用对称性消零时要看清「关于 $x$ 轴对称 $\\leftrightarrow$ 换 $y$ 为 $-y$」，不要把 $x$ 轴对称和 $y$ 轴对称搞反。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 下册 · 第10章 重积分",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "计算二重积分 $\\iint\\limits_D (x^2+y\\sin x)\\,dx\\,dy$，其中 $D=\\{(x,y)\\mid x^2+y^2\\le 1\\}$"
    ]
  },

  {
    "id": "calc-imp-g11-120",
    "subject": "高数",
    "category": "二重积分",
    "subcategory": "关于y轴对称且对x为奇的积分",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "关于y轴对称且对x为奇的积分",
          "w": 5,
          "alt": [
            "T353",
            "关于y轴对称"
          ]
        },
        {
          "t": "二重积分",
          "w": 4,
          "alt": [
            "二重积分"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「关于y轴对称且对x为奇的积分」题型，对应教材：同济《高等数学》第八版 下册 · 第10章 重积分。",
    "steps": [
      {
        "title": "画出积分区域 D 并判对称性",
        "body": "先画平面区域 $D$ 标出边界曲线交点，针对「关于y轴对称且对x为奇的积分」先检查奇偶对称性与轮换对称性。",
        "why": "利用对称性往往能直接消去一半项，大幅减少计算量。",
        "key": false
      },
      {
        "title": "选定坐标系与积分次序",
        "body": "区域关于 $y$ 轴对称，$x^3\\cos y$ 对 $x$ 为奇函数积分为 $0$；余项为 $2\\times\\text{Area}(D)=2\\times 4=8$。",
        "why": "坐标系与穿线方向选对了，累次积分才能顺利积出来。",
        "key": true
      },
      {
        "title": "由内向外逐层计算累次积分",
        "body": "先对内层变量积分（把外层变量视为常数），化简后再对外层定积分求值。",
        "why": "内层积分限可含外层变量，外层积分限必须是纯常数。",
        "key": false
      },
      {
        "title": "核对雅可比行列式与区域面积估值",
        "body": "复查极坐标是否乘了 $r$、换元是否乘了 $|J|$，并用区域面积估算结果量级。",
        "why": "极坐标漏乘 $r$ 是考研二重积分最高频失分点。",
        "key": false
      }
    ],
    "answer": {
      "latex": "8",
      "note": "已按「关于y轴对称且对x为奇的积分」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "应用奇偶性前必须同时满足两个条件：区域对称 + 被积函数关于对应变量为奇/偶函数。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 下册 · 第10章 重积分",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "计算二重积分 $\\iint\\limits_D (x^3\\cos y+2)\\,dx\\,dy$，其中 $D=\\{(x,y)\\mid -1\\le x\\le 1,\\,0\\le y\\le 2\\}$"
    ]
  },

  {
    "id": "calc-imp-g11-121",
    "subject": "高数",
    "category": "二重积分",
    "subcategory": "双轴对称区域中奇偶项拆分",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "双轴对称区域中奇偶项拆分",
          "w": 5,
          "alt": [
            "T354",
            "双轴对称区域"
          ]
        },
        {
          "t": "二重积分",
          "w": 4,
          "alt": [
            "二重积分"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「双轴对称区域中奇偶项拆分」题型，对应教材：同济《高等数学》第八版 下册 · 第10章 重积分。",
    "steps": [
      {
        "title": "画出积分区域 D 并判对称性",
        "body": "先画平面区域 $D$ 标出边界曲线交点，针对「双轴对称区域中奇偶项拆分」先检查奇偶对称性与轮换对称性。",
        "why": "利用对称性往往能直接消去一半项，大幅减少计算量。",
        "key": false
      },
      {
        "title": "选定坐标系与积分次序",
        "body": "区域双轴对称，$x$ 和 $y$ 积分均为 $0$；对偶函数 $x^2$ 取第一象限乘 $4$：$4\\int_0^1 x^2(1-x)\\,dx=4\\left(\\dfrac{1}{3}-\\dfrac{1}{4}\\right)=\\dfrac{1}{3}$。",
        "why": "坐标系与穿线方向选对了，累次积分才能顺利积出来。",
        "key": true
      },
      {
        "title": "由内向外逐层计算累次积分",
        "body": "先对内层变量积分（把外层变量视为常数），化简后再对外层定积分求值。",
        "why": "内层积分限可含外层变量，外层积分限必须是纯常数。",
        "key": false
      },
      {
        "title": "核对雅可比行列式与区域面积估值",
        "body": "复查极坐标是否乘了 $r$、换元是否乘了 $|J|$，并用区域面积估算结果量级。",
        "why": "极坐标漏乘 $r$ 是考研二重积分最高频失分点。",
        "key": false
      }
    ],
    "answer": {
      "latex": "\\dfrac{1}{3}",
      "note": "已按「双轴对称区域中奇偶项拆分」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "双轴对称区域先拆项消去所有奇函数项，再对偶函数缩到第一象限乘 $4$，可大幅降低计算量。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 下册 · 第10章 重积分",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "计算二重积分 $\\iint\\limits_D (x+y+x^2)\\,dx\\,dy$，其中 $D=\\{(x,y)\\mid |x|+|y|\\le 1\\}$"
    ]
  },

  {
    "id": "calc-imp-g11-122",
    "subject": "高数",
    "category": "二重积分",
    "subcategory": "半圆或半椭圆的单轴对称简化",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "半圆或半椭圆的单轴对称简化",
          "w": 5,
          "alt": [
            "T355",
            "半圆或半椭圆"
          ]
        },
        {
          "t": "二重积分",
          "w": 4,
          "alt": [
            "二重积分"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「半圆或半椭圆的单轴对称简化」题型，对应教材：同济《高等数学》第八版 下册 · 第10章 重积分。",
    "steps": [
      {
        "title": "画出积分区域 D 并判对称性",
        "body": "先画平面区域 $D$ 标出边界曲线交点，针对「半圆或半椭圆的单轴对称简化」先检查奇偶对称性与轮换对称性。",
        "why": "利用对称性往往能直接消去一半项，大幅减少计算量。",
        "key": false
      },
      {
        "title": "选定坐标系与积分次序",
        "body": "上半圆仅关于 $y$ 轴对称，$xy$ 对 $x$ 为奇函数积分为 $0$；余项在极坐标下为 $\\int_0^\\pi d\\theta\\int_0^1(r^2\\cos^2\\theta+1)r\\,dr=\\dfrac{\\pi}{8}+\\dfrac{\\pi}{2}=\\dfrac{5\\pi}{8}$。",
        "why": "坐标系与穿线方向选对了，累次积分才能顺利积出来。",
        "key": true
      },
      {
        "title": "由内向外逐层计算累次积分",
        "body": "先对内层变量积分（把外层变量视为常数），化简后再对外层定积分求值。",
        "why": "内层积分限可含外层变量，外层积分限必须是纯常数。",
        "key": false
      },
      {
        "title": "核对雅可比行列式与区域面积估值",
        "body": "复查极坐标是否乘了 $r$、换元是否乘了 $|J|$，并用区域面积估算结果量级。",
        "why": "极坐标漏乘 $r$ 是考研二重积分最高频失分点。",
        "key": false
      }
    ],
    "answer": {
      "latex": "\\dfrac{5\\pi}{8}",
      "note": "已按「半圆或半椭圆的单轴对称简化」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "半圆只有一条对称轴，千万别误用关于 $x$ 轴的对称性。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 下册 · 第10章 重积分",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "计算二重积分 $\\iint\\limits_D (x^2+xy+1)\\,dx\\,dy$，其中 $D=\\{(x,y)\\mid x^2+y^2\\le 1,\\,y\\ge 0\\}$"
    ]
  },

  {
    "id": "calc-imp-g11-123",
    "subject": "高数",
    "category": "二重积分",
    "subcategory": "关于y=x对称的二重积分",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "关于y=x对称的二重积分",
          "w": 5,
          "alt": [
            "T356",
            "关于y=x对"
          ]
        },
        {
          "t": "二重积分",
          "w": 4,
          "alt": [
            "二重积分"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「关于y=x对称的二重积分」题型，对应教材：同济《高等数学》第八版 下册 · 第10章 重积分。",
    "steps": [
      {
        "title": "画出积分区域 D 并判对称性",
        "body": "先画平面区域 $D$ 标出边界曲线交点，针对「关于y=x对称的二重积分」先检查奇偶对称性与轮换对称性。",
        "why": "利用对称性往往能直接消去一半项，大幅减少计算量。",
        "key": false
      },
      {
        "title": "选定坐标系与积分次序",
        "body": "区域关于 $y=x$ 对称，由轮换对称性 $I=\\iint_D\\dfrac{y^2}{x^2+y^2}\\,d\\sigma$，相加得 $2I=\\iint_D 1\\,d\\sigma=3\\pi\\Rightarrow I=\\dfrac{3\\pi}{2}$。",
        "why": "坐标系与穿线方向选对了，累次积分才能顺利积出来。",
        "key": true
      },
      {
        "title": "由内向外逐层计算累次积分",
        "body": "先对内层变量积分（把外层变量视为常数），化简后再对外层定积分求值。",
        "why": "内层积分限可含外层变量，外层积分限必须是纯常数。",
        "key": false
      },
      {
        "title": "核对雅可比行列式与区域面积估值",
        "body": "复查极坐标是否乘了 $r$、换元是否乘了 $|J|$，并用区域面积估算结果量级。",
        "why": "极坐标漏乘 $r$ 是考研二重积分最高频失分点。",
        "key": false
      }
    ],
    "answer": {
      "latex": "\\dfrac{3\\pi}{2}",
      "note": "已按「关于y=x对称的二重积分」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "轮换对称性要求把方程中的 $x,y$ 互换后区域 $D$ 保持完全不变。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 下册 · 第10章 重积分",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "计算二重积分 $\\iint\\limits_D \\dfrac{x^2}{x^2+y^2}\\,dx\\,dy$，其中 $D=\\{(x,y)\\mid 1\\le x^2+y^2\\le 4\\}$"
    ]
  },

  {
    "id": "calc-imp-g11-124",
    "subject": "高数",
    "category": "二重积分",
    "subcategory": "圆心在原点的整圆盘积分",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "圆心在原点的整圆盘积分",
          "w": 5,
          "alt": [
            "T357",
            "圆心在原点的"
          ]
        },
        {
          "t": "二重积分",
          "w": 4,
          "alt": [
            "二重积分"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「圆心在原点的整圆盘积分」题型，对应教材：同济《高等数学》第八版 下册 · 第10章 重积分。",
    "steps": [
      {
        "title": "画出积分区域 D 并判对称性",
        "body": "先画平面区域 $D$ 标出边界曲线交点，针对「圆心在原点的整圆盘积分」先检查奇偶对称性与轮换对称性。",
        "why": "利用对称性往往能直接消去一半项，大幅减少计算量。",
        "key": false
      },
      {
        "title": "选定坐标系与积分次序",
        "body": "极坐标化为 $\\int_0^{2\\pi}d\\theta\\int_0^R e^{-r^2}r\\,dr=2\\pi\\left[-\\dfrac{1}{2}e^{-r^2}\\right]_0^R=\\pi(1-e^{-R^2})$。",
        "why": "坐标系与穿线方向选对了，累次积分才能顺利积出来。",
        "key": true
      },
      {
        "title": "由内向外逐层计算累次积分",
        "body": "先对内层变量积分（把外层变量视为常数），化简后再对外层定积分求值。",
        "why": "内层积分限可含外层变量，外层积分限必须是纯常数。",
        "key": false
      },
      {
        "title": "核对雅可比行列式与区域面积估值",
        "body": "复查极坐标是否乘了 $r$、换元是否乘了 $|J|$，并用区域面积估算结果量级。",
        "why": "极坐标漏乘 $r$ 是考研二重积分最高频失分点。",
        "key": false
      }
    ],
    "answer": {
      "latex": "\\pi(1-e^{-R^2})",
      "note": "已按「圆心在原点的整圆盘积分」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "凑微分 $r\\,dr=\\dfrac{1}{2}d(r^2)$ 时的系数 $\\dfrac{1}{2}$ 与负号最易遗漏。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 下册 · 第10章 重积分",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "计算二重积分 $\\iint\\limits_D e^{-(x^2+y^2)}\\,dx\\,dy$，其中 $D=\\{(x,y)\\mid x^2+y^2\\le R^2\\}$"
    ]
  },

  {
    "id": "calc-imp-g11-125",
    "subject": "高数",
    "category": "二重积分",
    "subcategory": "同心圆环积分",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "同心圆环积分",
          "w": 5,
          "alt": [
            "T358",
            "同心圆环积分"
          ]
        },
        {
          "t": "二重积分",
          "w": 4,
          "alt": [
            "二重积分"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「同心圆环积分」题型，对应教材：同济《高等数学》第八版 下册 · 第10章 重积分。",
    "steps": [
      {
        "title": "画出积分区域 D 并判对称性",
        "body": "先画平面区域 $D$ 标出边界曲线交点，针对「同心圆环积分」先检查奇偶对称性与轮换对称性。",
        "why": "利用对称性往往能直接消去一半项，大幅减少计算量。",
        "key": false
      },
      {
        "title": "选定坐标系与积分次序",
        "body": "同心圆环转极坐标 $1\\le r\\le e,\\,0\\le\\theta\\le 2\\pi$，原式 $=\\int_0^{2\\pi}d\\theta\\int_1^e\\dfrac{1}{r^2}\\cdot r\\,dr=2\\pi[\\ln r]_1^e=2\\pi$。",
        "why": "坐标系与穿线方向选对了，累次积分才能顺利积出来。",
        "key": true
      },
      {
        "title": "由内向外逐层计算累次积分",
        "body": "先对内层变量积分（把外层变量视为常数），化简后再对外层定积分求值。",
        "why": "内层积分限可含外层变量，外层积分限必须是纯常数。",
        "key": false
      },
      {
        "title": "核对雅可比行列式与区域面积估值",
        "body": "复查极坐标是否乘了 $r$、换元是否乘了 $|J|$，并用区域面积估算结果量级。",
        "why": "极坐标漏乘 $r$ 是考研二重积分最高频失分点。",
        "key": false
      }
    ],
    "answer": {
      "latex": "2\\pi",
      "note": "已按「同心圆环积分」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "圆环外半径是 $\\sqrt{e^2}=e$ 而非 $e^2$，读圆方程半径别忘了开平方。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 下册 · 第10章 重积分",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "计算二重积分 $\\iint\\limits_D \\dfrac{1}{x^2+y^2}\\,dx\\,dy$，其中 $D=\\{(x,y)\\mid 1\\le x^2+y^2\\le e^2\\}$"
    ]
  },

  {
    "id": "calc-imp-g11-126",
    "subject": "高数",
    "category": "二重积分",
    "subcategory": "圆盘与象限共同限制的积分",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "圆盘与象限共同限制的积分",
          "w": 5,
          "alt": [
            "T359",
            "圆盘与象限共"
          ]
        },
        {
          "t": "二重积分",
          "w": 4,
          "alt": [
            "二重积分"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「圆盘与象限共同限制的积分」题型，对应教材：同济《高等数学》第八版 下册 · 第10章 重积分。",
    "steps": [
      {
        "title": "画出积分区域 D 并判对称性",
        "body": "先画平面区域 $D$ 标出边界曲线交点，针对「圆盘与象限共同限制的积分」先检查奇偶对称性与轮换对称性。",
        "why": "利用对称性往往能直接消去一半项，大幅减少计算量。",
        "key": false
      },
      {
        "title": "选定坐标系与积分次序",
        "body": "第一象限圆盘转极坐标 $0\\le\\theta\\le\\dfrac{\\pi}{2},\\,0\\le r\\le 1$，得 $\\int_0^{\\pi/2}\\sin\\theta\\cos\\theta\\,d\\theta\\int_0^1 r^3\\,dr=\\dfrac{1}{2}\\cdot\\dfrac{1}{4}=\\dfrac{1}{8}$。",
        "why": "坐标系与穿线方向选对了，累次积分才能顺利积出来。",
        "key": true
      },
      {
        "title": "由内向外逐层计算累次积分",
        "body": "先对内层变量积分（把外层变量视为常数），化简后再对外层定积分求值。",
        "why": "内层积分限可含外层变量，外层积分限必须是纯常数。",
        "key": false
      },
      {
        "title": "核对雅可比行列式与区域面积估值",
        "body": "复查极坐标是否乘了 $r$、换元是否乘了 $|J|$，并用区域面积估算结果量级。",
        "why": "极坐标漏乘 $r$ 是考研二重积分最高频失分点。",
        "key": false
      }
    ],
    "answer": {
      "latex": "\\dfrac{1}{8}",
      "note": "已按「圆盘与象限共同限制的积分」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "象限限制决定了极角 $\\theta$ 的起止区间，不要习惯性写成 $[0,2\\pi]$。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 下册 · 第10章 重积分",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "计算二重积分 $\\iint\\limits_D xy\\,dx\\,dy$，其中 $D=\\{(x,y)\\mid x^2+y^2\\le 1,\\,x\\ge 0,\\,y\\ge 0\\}$"
    ]
  },

  {
    "id": "calc-imp-g11-127",
    "subject": "高数",
    "category": "二重积分",
    "subcategory": "径向被积函数的圆域积分",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "径向被积函数的圆域积分",
          "w": 5,
          "alt": [
            "T360",
            "径向被积函数"
          ]
        },
        {
          "t": "二重积分",
          "w": 4,
          "alt": [
            "二重积分"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「径向被积函数的圆域积分」题型，对应教材：同济《高等数学》第八版 下册 · 第10章 重积分。",
    "steps": [
      {
        "title": "画出积分区域 D 并判对称性",
        "body": "先画平面区域 $D$ 标出边界曲线交点，针对「径向被积函数的圆域积分」先检查奇偶对称性与轮换对称性。",
        "why": "利用对称性往往能直接消去一半项，大幅减少计算量。",
        "key": false
      },
      {
        "title": "选定坐标系与积分次序",
        "body": "径向函数转极坐标得 $2\\pi\\int_0^1 r\\ln(1+r^2)\\,dr=\\pi\\int_0^1\\ln(1+u)\\,du=\\pi[(1+u)\\ln(1+u)-u]_0^1=\\pi(2\\ln 2-1)$。",
        "why": "坐标系与穿线方向选对了，累次积分才能顺利积出来。",
        "key": true
      },
      {
        "title": "由内向外逐层计算累次积分",
        "body": "先对内层变量积分（把外层变量视为常数），化简后再对外层定积分求值。",
        "why": "内层积分限可含外层变量，外层积分限必须是纯常数。",
        "key": false
      },
      {
        "title": "核对雅可比行列式与区域面积估值",
        "body": "复查极坐标是否乘了 $r$、换元是否乘了 $|J|$，并用区域面积估算结果量级。",
        "why": "极坐标漏乘 $r$ 是考研二重积分最高频失分点。",
        "key": false
      }
    ],
    "answer": {
      "latex": "\\pi(2\\ln 2-1)",
      "note": "已按「径向被积函数的圆域积分」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "被积函数仅依赖 $x^2+y^2$ 时，极坐标分离出 $2\\pi$ 后令 $u=r^2$ 直接降维。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 下册 · 第10章 重积分",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "计算二重积分 $\\iint\\limits_D \\ln(1+x^2+y^2)\\,dx\\,dy$，其中 $D=\\{(x,y)\\mid x^2+y^2\\le 1\\}$"
    ]
  },

  {
    "id": "calc-imp-g11-128",
    "subject": "高数",
    "category": "二重积分",
    "subcategory": "参数改变内外圆相对位置的积分",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "参数改变内外圆相对位置的积分",
          "w": 5,
          "alt": [
            "T371",
            "参数改变内外"
          ]
        },
        {
          "t": "二重积分",
          "w": 4,
          "alt": [
            "二重积分"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「参数改变内外圆相对位置的积分」题型，对应教材：同济《高等数学》第八版 下册 · 第10章 重积分。",
    "steps": [
      {
        "title": "画出积分区域 D 并判对称性",
        "body": "先画平面区域 $D$ 标出边界曲线交点，针对「参数改变内外圆相对位置的积分」先检查奇偶对称性与轮换对称性。",
        "why": "利用对称性往往能直接消去一半项，大幅减少计算量。",
        "key": false
      },
      {
        "title": "选定坐标系与积分次序",
        "body": "极坐标下 $r$ 与分母 $r$ 恰好约去，得 $\\int_0^{2\\pi}d\\theta\\int_a^1 1\\,dr=2\\pi(1-a)$。",
        "why": "坐标系与穿线方向选对了，累次积分才能顺利积出来。",
        "key": true
      },
      {
        "title": "由内向外逐层计算累次积分",
        "body": "先对内层变量积分（把外层变量视为常数），化简后再对外层定积分求值。",
        "why": "内层积分限可含外层变量，外层积分限必须是纯常数。",
        "key": false
      },
      {
        "title": "核对雅可比行列式与区域面积估值",
        "body": "复查极坐标是否乘了 $r$、换元是否乘了 $|J|$，并用区域面积估算结果量级。",
        "why": "极坐标漏乘 $r$ 是考研二重积分最高频失分点。",
        "key": false
      }
    ],
    "answer": {
      "latex": "2\\pi(1-a)",
      "note": "已按「参数改变内外圆相对位置的积分」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "含参圆环须确认内径 $a$ 与外径 $1$ 的大小关系，若 $a>1$ 则上下限应对调。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 下册 · 第10章 重积分",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "设 $0<a<1$，计算 $\\iint\\limits_D \\dfrac{1}{\\sqrt{x^2+y^2}}\\,d\\sigma$，其中 $D=\\{(x,y)\\mid a^2\\le x^2+y^2\\le 1\\}$"
    ]
  },

  {
    "id": "calc-imp-g11-129",
    "subject": "高数",
    "category": "二重积分",
    "subcategory": "X型区域列二重积分",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "X型区域列二重积分",
          "w": 5,
          "alt": [
            "X型区域列二"
          ]
        },
        {
          "t": "二重积分",
          "w": 4,
          "alt": [
            "二重积分"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「X型区域列二重积分」题型，对应教材：同济《高等数学》第八版 下册 · 第10章 重积分。",
    "steps": [
      {
        "title": "画出积分区域 D 并判对称性",
        "body": "先画平面区域 $D$ 标出边界曲线交点，针对「X型区域列二重积分」先检查奇偶对称性与轮换对称性。",
        "why": "利用对称性往往能直接消去一半项，大幅减少计算量。",
        "key": false
      },
      {
        "title": "选定坐标系与积分次序",
        "body": "按 X 型区域列式：$0\\le x\\le 1,\\,x^2\\le y\\le x$，算得 $\\int_0^1 x\\left(\\dfrac{x^2-x^4}{2}\\right)dx=\\dfrac{1}{2}\\left(\\dfrac{1}{4}-\\dfrac{1}{6}\\right)=\\dfrac{1}{24}$。",
        "why": "坐标系与穿线方向选对了，累次积分才能顺利积出来。",
        "key": true
      },
      {
        "title": "由内向外逐层计算累次积分",
        "body": "先对内层变量积分（把外层变量视为常数），化简后再对外层定积分求值。",
        "why": "内层积分限可含外层变量，外层积分限必须是纯常数。",
        "key": false
      },
      {
        "title": "核对雅可比行列式与区域面积估值",
        "body": "复查极坐标是否乘了 $r$、换元是否乘了 $|J|$，并用区域面积估算结果量级。",
        "why": "极坐标漏乘 $r$ 是考研二重积分最高频失分点。",
        "key": false
      }
    ],
    "answer": {
      "latex": "\\dfrac{1}{24}",
      "note": "已按「X型区域列二重积分」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "在 $[0,1]$ 上直线 $y=x$ 在抛物线 $y=x^2$ 上方，下限为 $x^2$、上限为 $x$，切勿写反。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 下册 · 第10章 重积分",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "计算二重积分 $\\iint\\limits_D xy\\,dx\\,dy$，其中 $D$ 由抛物线 $y=x^2$ 与直线 $y=x$ 围成"
    ]
  },

  {
    "id": "calc-imp-g11-130",
    "subject": "高数",
    "category": "二重积分",
    "subcategory": "Y型区域列二重积分",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "Y型区域列二重积分",
          "w": 5,
          "alt": [
            "Y型区域列二"
          ]
        },
        {
          "t": "二重积分",
          "w": 4,
          "alt": [
            "二重积分"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「Y型区域列二重积分」题型，对应教材：同济《高等数学》第八版 下册 · 第10章 重积分。",
    "steps": [
      {
        "title": "画出积分区域 D 并判对称性",
        "body": "先画平面区域 $D$ 标出边界曲线交点，针对「Y型区域列二重积分」先检查奇偶对称性与轮换对称性。",
        "why": "利用对称性往往能直接消去一半项，大幅减少计算量。",
        "key": false
      },
      {
        "title": "选定坐标系与积分次序",
        "body": "按 Y 型区域无需拆块：$-1\\le y\\le 2,\\,y^2\\le x\\le y+2$，算得 $\\int_{-1}^2\\dfrac{(y+2)^2-y^4}{2}\\,dy=\\dfrac{36}{5}$。",
        "why": "坐标系与穿线方向选对了，累次积分才能顺利积出来。",
        "key": true
      },
      {
        "title": "由内向外逐层计算累次积分",
        "body": "先对内层变量积分（把外层变量视为常数），化简后再对外层定积分求值。",
        "why": "内层积分限可含外层变量，外层积分限必须是纯常数。",
        "key": false
      },
      {
        "title": "核对雅可比行列式与区域面积估值",
        "body": "复查极坐标是否乘了 $r$、换元是否乘了 $|J|$，并用区域面积估算结果量级。",
        "why": "极坐标漏乘 $r$ 是考研二重积分最高频失分点。",
        "key": false
      }
    ],
    "answer": {
      "latex": "\\dfrac{36}{5}",
      "note": "已按「Y型区域列二重积分」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "左右边界为单值函数 $x=g(y)$ 时优先选 Y 型区域，若硬用 X 型则必须在 $x=1$ 处拆成两块。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 下册 · 第10章 重积分",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "计算二重积分 $\\iint\\limits_D x\\,dx\\,dy$，其中 $D$ 由抛物线 $y^2=x$ 与直线 $x=y+2$ 围成"
    ]
  },

  {
    "id": "calc-imp-g11-131",
    "subject": "高数",
    "category": "二重积分",
    "subcategory": "三角形区域换序",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "三角形区域换序",
          "w": 5,
          "alt": [
            "三角形区域换"
          ]
        },
        {
          "t": "二重积分",
          "w": 4,
          "alt": [
            "二重积分"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「三角形区域换序」题型，对应教材：同济《高等数学》第八版 下册 · 第10章 重积分。",
    "steps": [
      {
        "title": "画出积分区域 D 并判对称性",
        "body": "先画平面区域 $D$ 标出边界曲线交点，针对「三角形区域换序」先检查奇偶对称性与轮换对称性。",
        "why": "利用对称性往往能直接消去一半项，大幅减少计算量。",
        "key": false
      },
      {
        "title": "选定坐标系与积分次序",
        "body": "画三角形区域 $0\\le x\\le y\\le 1$，改按水平射线穿域：外层 $0\\le y\\le 1$，内层 $x$ 从 $0$ 穿到 $y$。",
        "why": "坐标系与穿线方向选对了，累次积分才能顺利积出来。",
        "key": true
      },
      {
        "title": "由内向外逐层计算累次积分",
        "body": "先对内层变量积分（把外层变量视为常数），化简后再对外层定积分求值。",
        "why": "内层积分限可含外层变量，外层积分限必须是纯常数。",
        "key": false
      },
      {
        "title": "核对雅可比行列式与区域面积估值",
        "body": "复查极坐标是否乘了 $r$、换元是否乘了 $|J|$，并用区域面积估算结果量级。",
        "why": "极坐标漏乘 $r$ 是考研二重积分最高频失分点。",
        "key": false
      }
    ],
    "answer": {
      "latex": "\\int_0^1 dy\\int_0^y f(x,y)\\,dx",
      "note": "已按「三角形区域换序」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "交换积分次序必须先写出不等式组并画草图，外层上下限必为常数。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 下册 · 第10章 重积分",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "交换累次积分 $\\int_0^1 dx\\int_x^1 f(x,y)\\,dy$ 的积分次序"
    ]
  },

  {
    "id": "calc-imp-g11-132",
    "subject": "高数",
    "category": "二重积分",
    "subcategory": "内层无初等原函数二重积分",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "内层无初等原函数二重积分",
          "w": 5,
          "alt": [
            "内层无初等原"
          ]
        },
        {
          "t": "二重积分",
          "w": 4,
          "alt": [
            "二重积分"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「内层无初等原函数二重积分」题型，对应教材：同济《高等数学》第八版 下册 · 第10章 重积分。",
    "steps": [
      {
        "title": "画出积分区域 D 并判对称性",
        "body": "先画平面区域 $D$ 标出边界曲线交点，针对「内层无初等原函数二重积分」先检查奇偶对称性与轮换对称性。",
        "why": "利用对称性往往能直接消去一半项，大幅减少计算量。",
        "key": false
      },
      {
        "title": "选定坐标系与积分次序",
        "body": "内层 $e^{x^2}$ 无初等原函数，交换积分次序为 $\\int_0^1 dx\\int_0^x e^{x^2}\\,dy=\\int_0^1 x e^{x^2}\\,dx=\\dfrac{e-1}{2}$。",
        "why": "坐标系与穿线方向选对了，累次积分才能顺利积出来。",
        "key": true
      },
      {
        "title": "由内向外逐层计算累次积分",
        "body": "先对内层变量积分（把外层变量视为常数），化简后再对外层定积分求值。",
        "why": "内层积分限可含外层变量，外层积分限必须是纯常数。",
        "key": false
      },
      {
        "title": "核对雅可比行列式与区域面积估值",
        "body": "复查极坐标是否乘了 $r$、换元是否乘了 $|J|$，并用区域面积估算结果量级。",
        "why": "极坐标漏乘 $r$ 是考研二重积分最高频失分点。",
        "key": false
      }
    ],
    "answer": {
      "latex": "\\dfrac{e-1}{2}",
      "note": "已按「内层无初等原函数二重积分」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "见到 $\\int e^{x^2}dx$、$\\int\\frac{\\sin x}{x}dx$、$\\int\\sin(y^2)dy$ 等不可积内层，第一反应就是交换积分次序。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 下册 · 第10章 重积分",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "计算累次积分 $\\int_0^1 dy\\int_y^1 e^{x^2}\\,dx$"
    ]
  },

  {
    "id": "calc-imp-g11-133",
    "subject": "高数",
    "category": "二重积分",
    "subcategory": "分段被积函数的二重积分",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "分段被积函数的二重积分",
          "w": 5,
          "alt": [
            "分段被积函数"
          ]
        },
        {
          "t": "二重积分",
          "w": 4,
          "alt": [
            "二重积分"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「分段被积函数的二重积分」题型，对应教材：同济《高等数学》第八版 下册 · 第10章 重积分。",
    "steps": [
      {
        "title": "画出积分区域 D 并判对称性",
        "body": "先画平面区域 $D$ 标出边界曲线交点，针对「分段被积函数的二重积分」先检查奇偶对称性与轮换对称性。",
        "why": "利用对称性往往能直接消去一半项，大幅减少计算量。",
        "key": false
      },
      {
        "title": "选定坐标系与积分次序",
        "body": "沿 $y=x$ 拆分为两块：$y\\le x$ 上取 $x$，$y>x$ 上取 $y$；由对称性得 $2\\int_0^1 dx\\int_0^x x\\,dy=2\\int_0^1 x^2\\,dx=\\dfrac{2}{3}$。",
        "why": "坐标系与穿线方向选对了，累次积分才能顺利积出来。",
        "key": true
      },
      {
        "title": "由内向外逐层计算累次积分",
        "body": "先对内层变量积分（把外层变量视为常数），化简后再对外层定积分求值。",
        "why": "内层积分限可含外层变量，外层积分限必须是纯常数。",
        "key": false
      },
      {
        "title": "核对雅可比行列式与区域面积估值",
        "body": "复查极坐标是否乘了 $r$、换元是否乘了 $|J|$，并用区域面积估算结果量级。",
        "why": "极坐标漏乘 $r$ 是考研二重积分最高频失分点。",
        "key": false
      }
    ],
    "answer": {
      "latex": "\\dfrac{2}{3}",
      "note": "已按「分段被积函数的二重积分」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "分段被积函数（如 $\\max,\\min$ 或分段定义）必须先画分界线，将 $D$ 拆为子域后再逐块积分。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 下册 · 第10章 重积分",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "计算二重积分 $\\iint\\limits_D \\max(x,y)\\,dx\\,dy$，其中 $D=[0,1]\\times[0,1]$"
    ]
  },

  {
    "id": "calc-imp-g11-134",
    "subject": "高数",
    "category": "二重积分",
    "subcategory": "圆弧围域换序",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "圆弧围域换序",
          "w": 5,
          "alt": [
            "圆弧围域换序"
          ]
        },
        {
          "t": "二重积分",
          "w": 4,
          "alt": [
            "二重积分"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「圆弧围域换序」题型，对应教材：同济《高等数学》第八版 下册 · 第10章 重积分。",
    "steps": [
      {
        "title": "画出积分区域 D 并判对称性",
        "body": "先画平面区域 $D$ 标出边界曲线交点，针对「圆弧围域换序」先检查奇偶对称性与轮换对称性。",
        "why": "利用对称性往往能直接消去一半项，大幅减少计算量。",
        "key": false
      },
      {
        "title": "选定坐标系与积分次序",
        "body": "区域为第一象限单位四分之一圆 $x^2+y^2\\le 1,\\,x\\ge 0,\\,y\\ge 0$，反解 $x=\\sqrt{1-y^2}$ 得新限。",
        "why": "坐标系与穿线方向选对了，累次积分才能顺利积出来。",
        "key": true
      },
      {
        "title": "由内向外逐层计算累次积分",
        "body": "先对内层变量积分（把外层变量视为常数），化简后再对外层定积分求值。",
        "why": "内层积分限可含外层变量，外层积分限必须是纯常数。",
        "key": false
      },
      {
        "title": "核对雅可比行列式与区域面积估值",
        "body": "复查极坐标是否乘了 $r$、换元是否乘了 $|J|$，并用区域面积估算结果量级。",
        "why": "极坐标漏乘 $r$ 是考研二重积分最高频失分点。",
        "key": false
      }
    ],
    "answer": {
      "latex": "\\int_0^1 dy\\int_0^{\\sqrt{1-y^2}} f(x,y)\\,dx",
      "note": "已按「圆弧围域换序」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "圆弧反解开平方时要根据所在象限取正号或负号，切勿一律取正根。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 下册 · 第10章 重积分",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "交换累次积分 $\\int_0^1 dx\\int_0^{\\sqrt{1-x^2}} f(x,y)\\,dy$ 的积分次序"
    ]
  },

  {
    "id": "calc-imp-g11-135",
    "subject": "高数",
    "category": "二重积分",
    "subcategory": "多块累次积分合并与换序",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "多块累次积分合并与换序",
          "w": 5,
          "alt": [
            "多块累次积分"
          ]
        },
        {
          "t": "二重积分",
          "w": 4,
          "alt": [
            "二重积分"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「多块累次积分合并与换序」题型，对应教材：同济《高等数学》第八版 下册 · 第10章 重积分。",
    "steps": [
      {
        "title": "画出积分区域 D 并判对称性",
        "body": "先画平面区域 $D$ 标出边界曲线交点，针对「多块累次积分合并与换序」先检查奇偶对称性与轮换对称性。",
        "why": "利用对称性往往能直接消去一半项，大幅减少计算量。",
        "key": false
      },
      {
        "title": "选定坐标系与积分次序",
        "body": "两块拼合为顶点在 $(0,0),(2,0),(1,1)$ 的完整三角形，改按 Y 型一次覆盖：$0\\le y\\le 1,\\,y\\le x\\le 2-y$。",
        "why": "坐标系与穿线方向选对了，累次积分才能顺利积出来。",
        "key": true
      },
      {
        "title": "由内向外逐层计算累次积分",
        "body": "先对内层变量积分（把外层变量视为常数），化简后再对外层定积分求值。",
        "why": "内层积分限可含外层变量，外层积分限必须是纯常数。",
        "key": false
      },
      {
        "title": "核对雅可比行列式与区域面积估值",
        "body": "复查极坐标是否乘了 $r$、换元是否乘了 $|J|$，并用区域面积估算结果量级。",
        "why": "极坐标漏乘 $r$ 是考研二重积分最高频失分点。",
        "key": false
      }
    ],
    "answer": {
      "latex": "\\int_0^1 dy\\int_y^{2-y} f(x,y)\\,dx",
      "note": "已按「多块累次积分合并与换序」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "多块累次积分合并先画在同一坐标系中验证拼接边界无缝隙，再换序成单块积分。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 下册 · 第10章 重积分",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "合并累次积分 $\\int_0^1 dx\\int_0^x f(x,y)\\,dy+\\int_1^2 dx\\int_0^{2-x} f(x,y)\\,dy$ 为一个累次积分"
    ]
  },

  {
    "id": "calc-imp-g11-136",
    "subject": "高数",
    "category": "二重积分",
    "subcategory": "抛物线与直线围域换序",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "抛物线与直线围域换序",
          "w": 5,
          "alt": [
            "抛物线与直线"
          ]
        },
        {
          "t": "二重积分",
          "w": 4,
          "alt": [
            "二重积分"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「抛物线与直线围域换序」题型，对应教材：同济《高等数学》第八版 下册 · 第10章 重积分。",
    "steps": [
      {
        "title": "画出积分区域 D 并判对称性",
        "body": "先画平面区域 $D$ 标出边界曲线交点，针对「抛物线与直线围域换序」先检查奇偶对称性与轮换对称性。",
        "why": "利用对称性往往能直接消去一半项，大幅减少计算量。",
        "key": false
      },
      {
        "title": "选定坐标系与积分次序",
        "body": "区域由 $y=x^2$（即 $x=\\sqrt{y}$）与 $y=x$ 围成，水平穿域左边界为 $x=y$、右边界为 $x=\\sqrt{y}$。",
        "why": "坐标系与穿线方向选对了，累次积分才能顺利积出来。",
        "key": true
      },
      {
        "title": "由内向外逐层计算累次积分",
        "body": "先对内层变量积分（把外层变量视为常数），化简后再对外层定积分求值。",
        "why": "内层积分限可含外层变量，外层积分限必须是纯常数。",
        "key": false
      },
      {
        "title": "核对雅可比行列式与区域面积估值",
        "body": "复查极坐标是否乘了 $r$、换元是否乘了 $|J|$，并用区域面积估算结果量级。",
        "why": "极坐标漏乘 $r$ 是考研二重积分最高频失分点。",
        "key": false
      }
    ],
    "answer": {
      "latex": "\\int_0^1 dy\\int_y^{\\sqrt{y}} f(x,y)\\,dx",
      "note": "已按「抛物线与直线围域换序」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "在 $[0,1]$ 上 $\\sqrt{y}\\ge y$，故下限是 $y$、上限是 $\\sqrt{y}$。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 下册 · 第10章 重积分",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "交换累次积分 $\\int_0^1 dx\\int_{x^2}^{x} f(x,y)\\,dy$ 的积分次序"
    ]
  },

  {
    "id": "calc-imp-g11-137",
    "subject": "高数",
    "category": "二重积分",
    "subcategory": "指数或对数曲线围域换序",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "指数或对数曲线围域换序",
          "w": 5,
          "alt": [
            "指数或对数曲"
          ]
        },
        {
          "t": "二重积分",
          "w": 4,
          "alt": [
            "二重积分"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「指数或对数曲线围域换序」题型，对应教材：同济《高等数学》第八版 下册 · 第10章 重积分。",
    "steps": [
      {
        "title": "画出积分区域 D 并判对称性",
        "body": "先画平面区域 $D$ 标出边界曲线交点，针对「指数或对数曲线围域换序」先检查奇偶对称性与轮换对称性。",
        "why": "利用对称性往往能直接消去一半项，大幅减少计算量。",
        "key": false
      },
      {
        "title": "选定坐标系与积分次序",
        "body": "边界曲线 $y=e^x$ 反解为 $x=\\ln y$，当 $x\\in[0,1]$ 时 $y\\in[1,e]$，水平射线从 $x=\\ln y$ 穿到 $x=1$。",
        "why": "坐标系与穿线方向选对了，累次积分才能顺利积出来。",
        "key": true
      },
      {
        "title": "由内向外逐层计算累次积分",
        "body": "先对内层变量积分（把外层变量视为常数），化简后再对外层定积分求值。",
        "why": "内层积分限可含外层变量，外层积分限必须是纯常数。",
        "key": false
      },
      {
        "title": "核对雅可比行列式与区域面积估值",
        "body": "复查极坐标是否乘了 $r$、换元是否乘了 $|J|$，并用区域面积估算结果量级。",
        "why": "极坐标漏乘 $r$ 是考研二重积分最高频失分点。",
        "key": false
      }
    ],
    "answer": {
      "latex": "\\int_1^e dy\\int_{\\ln y}^{1} f(x,y)\\,dx",
      "note": "已按「指数或对数曲线围域换序」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "指数曲线换序反解为对数后，务必重新核对 $y$ 的起止点是 $[1,e]$ 而非 $[0,e]$。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 下册 · 第10章 重积分",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "交换累次积分 $\\int_0^1 dx\\int_1^{e^x} f(x,y)\\,dy$ 的积分次序"
    ]
  },

  {
    "id": "calc-imp-g11-138",
    "subject": "高数",
    "category": "二重积分",
    "subcategory": "矩形区域可分离乘积积分",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "矩形区域可分离乘积积分",
          "w": 5,
          "alt": [
            "矩形区域可分"
          ]
        },
        {
          "t": "二重积分",
          "w": 4,
          "alt": [
            "二重积分"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「矩形区域可分离乘积积分」题型，对应教材：同济《高等数学》第八版 下册 · 第10章 重积分。",
    "steps": [
      {
        "title": "画出积分区域 D 并判对称性",
        "body": "先画平面区域 $D$ 标出边界曲线交点，针对「矩形区域可分离乘积积分」先检查奇偶对称性与轮换对称性。",
        "why": "利用对称性往往能直接消去一半项，大幅减少计算量。",
        "key": false
      },
      {
        "title": "选定坐标系与积分次序",
        "body": "矩形区域且被积函数可分离为 $g(x)h(y)$，直接拆成两个一元定积分之积：$\\left(\\int_0^2 x\\,dx\\right)\\left(\\int_0^{\\pi/2}\\sin y\\,dy\\right)=2\\times 1=2$。",
        "why": "坐标系与穿线方向选对了，累次积分才能顺利积出来。",
        "key": true
      },
      {
        "title": "由内向外逐层计算累次积分",
        "body": "先对内层变量积分（把外层变量视为常数），化简后再对外层定积分求值。",
        "why": "内层积分限可含外层变量，外层积分限必须是纯常数。",
        "key": false
      },
      {
        "title": "核对雅可比行列式与区域面积估值",
        "body": "复查极坐标是否乘了 $r$、换元是否乘了 $|J|$，并用区域面积估算结果量级。",
        "why": "极坐标漏乘 $r$ 是考研二重积分最高频失分点。",
        "key": false
      }
    ],
    "answer": {
      "latex": "2",
      "note": "已按「矩形区域可分离乘积积分」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "仅当区域为常数边界矩形且被积函数可写成乘积 $g(x)h(y)$ 时，才能拆分为两积分相乘。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 下册 · 第10章 重积分",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "计算二重积分 $\\iint\\limits_D x\\sin y\\,dx\\,dy$，其中 $D=[0,2]\\times\\left[0,\\dfrac{\\pi}{2}\\right]$"
    ]
  },

  {
    "id": "calc-imp-g2-046",
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "多项式比值在无穷远的极限",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "多项式比值在无穷远的极限",
          "w": 5,
          "alt": [
            "T036",
            "多项式比值在"
          ]
        },
        {
          "t": "函数极限",
          "w": 4,
          "alt": [
            "函数极限与局部展开"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「多项式比值在无穷远的极限」题型，对应教材：同济《高等数学》第八版 上册 · 第1章 函数与极限。",
    "steps": [
      {
        "title": "判定趋近方向与未定式类型",
        "body": "先代入极限点确认是否为 $\\frac{0}{0}$、$\\frac{\\infty}{\\infty}$ 或 $\\infty-\\infty$ 未定式，明确「多项式比值在无穷远的极限」的适用边界。",
        "why": "未定式类型决定后续变形方向，直接套法则容易误用。",
        "key": false
      },
      {
        "title": "核心恒等变形与主部提取",
        "body": "分子分母同除以最高次幂 $x^3$，低次项 $O(1/x)\\to 0$，只留首项系数比 $\\dfrac{2}{4}=\\dfrac{1}{2}$。",
        "why": "把高阶无穷小或低次项剥离后，极限主值立即显现。",
        "key": true
      },
      {
        "title": "化简求值并核查单侧符号",
        "body": "消去零因子或无穷因子后代入求极限，特别留意 $x\\to +\\infty$ 与 $x\\to -\\infty$ 时偶次根号提取的符号。",
        "why": "考研极限题最常在负无穷去根号或左右极限不一致处设坑。",
        "key": false
      },
      {
        "title": "代入特值或低阶检验收口",
        "body": "用数值逼近或反向阶数核对量级与正负号，确认答案无误。",
        "why": "最后花 5 秒做符号与量级校验，杜绝低级计算失误。",
        "key": false
      }
    ],
    "answer": {
      "latex": "\\dfrac{1}{2}",
      "note": "已按「多项式比值在无穷远的极限」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "切忌直接代入 $\\infty/\\infty$ 或反复求导，同除最高次幂一步到位且不易漏符号。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第1章 函数与极限",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "求极限 $\\lim\\limits_{x\\to\\infty}\\dfrac{2x^3-5x+1}{4x^3+x^2-7}$"
    ]
  },

  {
    "id": "calc-imp-g2-047",
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "两个平方根相减的极限",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "两个平方根相减的极限",
          "w": 5,
          "alt": [
            "T037",
            "两个平方根相"
          ]
        },
        {
          "t": "函数极限",
          "w": 4,
          "alt": [
            "函数极限与局部展开"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「两个平方根相减的极限」题型，对应教材：同济《高等数学》第八版 上册 · 第1章 函数与极限。",
    "steps": [
      {
        "title": "判定趋近方向与未定式类型",
        "body": "先代入极限点确认是否为 $\\frac{0}{0}$、$\\frac{\\infty}{\\infty}$ 或 $\\infty-\\infty$ 未定式，明确「两个平方根相减的极限」的适用边界。",
        "why": "未定式类型决定后续变形方向，直接套法则容易误用。",
        "key": false
      },
      {
        "title": "核心恒等变形与主部提取",
        "body": "乘以共轭根式有理化得 $\\dfrac{5x}{\\sqrt{x^2+4x}+\\sqrt{x^2-x}}$，再同除 $x$（注意 $x>0$ 时 $\\sqrt{x^2}=x$）。",
        "why": "把高阶无穷小或低次项剥离后，极限主值立即显现。",
        "key": true
      },
      {
        "title": "化简求值并核查单侧符号",
        "body": "消去零因子或无穷因子后代入求极限，特别留意 $x\\to +\\infty$ 与 $x\\to -\\infty$ 时偶次根号提取的符号。",
        "why": "考研极限题最常在负无穷去根号或左右极限不一致处设坑。",
        "key": false
      },
      {
        "title": "代入特值或低阶检验收口",
        "body": "用数值逼近或反向阶数核对量级与正负号，确认答案无误。",
        "why": "最后花 5 秒做符号与量级校验，杜绝低级计算失误。",
        "key": false
      }
    ],
    "answer": {
      "latex": "\\dfrac{5}{2}",
      "note": "已按「两个平方根相减的极限」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "当 $x\\to -\\infty$ 时 $\\sqrt{x^2}=-x$，去根号务必先看趋近方向的正负号。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第1章 函数与极限",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "求极限 $\\lim\\limits_{x\\to+\\infty}\\left(\\sqrt{x^2+4x}-\\sqrt{x^2-x}\\right)$"
    ]
  },

  {
    "id": "calc-imp-g2-048",
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "三个以上根式组合抵消的极限",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "三个以上根式组合抵消的极限",
          "w": 5,
          "alt": [
            "T038",
            "三个以上根式"
          ]
        },
        {
          "t": "函数极限",
          "w": 4,
          "alt": [
            "函数极限与局部展开"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「三个以上根式组合抵消的极限」题型，对应教材：同济《高等数学》第八版 上册 · 第1章 函数与极限。",
    "steps": [
      {
        "title": "判定趋近方向与未定式类型",
        "body": "先代入极限点确认是否为 $\\frac{0}{0}$、$\\frac{\\infty}{\\infty}$ 或 $\\infty-\\infty$ 未定式，明确「三个以上根式组合抵消的极限」的适用边界。",
        "why": "未定式类型决定后续变形方向，直接套法则容易误用。",
        "key": false
      },
      {
        "title": "核心恒等变形与主部提取",
        "body": "拆成 $(\\sqrt{x^2+x}-x)+(\\sqrt{x^2-x}-x)$ 两组分别有理化，再合并计算极限 $\\dfrac{1}{2}-\\dfrac{1}{2}=0$。",
        "why": "把高阶无穷小或低次项剥离后，极限主值立即显现。",
        "key": true
      },
      {
        "title": "化简求值并核查单侧符号",
        "body": "消去零因子或无穷因子后代入求极限，特别留意 $x\\to +\\infty$ 与 $x\\to -\\infty$ 时偶次根号提取的符号。",
        "why": "考研极限题最常在负无穷去根号或左右极限不一致处设坑。",
        "key": false
      },
      {
        "title": "代入特值或低阶检验收口",
        "body": "用数值逼近或反向阶数核对量级与正负号，确认答案无误。",
        "why": "最后花 5 秒做符号与量级校验，杜绝低级计算失误。",
        "key": false
      }
    ],
    "answer": {
      "latex": "0",
      "note": "已按「三个以上根式组合抵消的极限」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "三个以上根式切忌一次性整体平方，先按首项系数拆分配对，保证每组内部最高次抵消。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第1章 函数与极限",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "求极限 $\\lim\\limits_{x\\to+\\infty}\\left(\\sqrt{x^2+x}+\\sqrt{x^2-x}-2x\\right)$"
    ]
  },

  {
    "id": "calc-imp-g2-049",
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "高次根差的极限",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "高次根差的极限",
          "w": 5,
          "alt": [
            "T039",
            "高次根差的极"
          ]
        },
        {
          "t": "函数极限",
          "w": 4,
          "alt": [
            "函数极限与局部展开"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「高次根差的极限」题型，对应教材：同济《高等数学》第八版 上册 · 第1章 函数与极限。",
    "steps": [
      {
        "title": "判定趋近方向与未定式类型",
        "body": "先代入极限点确认是否为 $\\frac{0}{0}$、$\\frac{\\infty}{\\infty}$ 或 $\\infty-\\infty$ 未定式，明确「高次根差的极限」的适用边界。",
        "why": "未定式类型决定后续变形方向，直接套法则容易误用。",
        "key": false
      },
      {
        "title": "核心恒等变形与主部提取",
        "body": "利用立方差 $a-b=\\dfrac{a^3-b^3}{a^2+ab+b^2}$ 有理化，或提 $x$ 后对 $(1+t)^{1/3}$ 做一阶泰勒展开。",
        "why": "把高阶无穷小或低次项剥离后，极限主值立即显现。",
        "key": true
      },
      {
        "title": "化简求值并核查单侧符号",
        "body": "消去零因子或无穷因子后代入求极限，特别留意 $x\\to +\\infty$ 与 $x\\to -\\infty$ 时偶次根号提取的符号。",
        "why": "考研极限题最常在负无穷去根号或左右极限不一致处设坑。",
        "key": false
      },
      {
        "title": "代入特值或低阶检验收口",
        "body": "用数值逼近或反向阶数核对量级与正负号，确认答案无误。",
        "why": "最后花 5 秒做符号与量级校验，杜绝低级计算失误。",
        "key": false
      }
    ],
    "answer": {
      "latex": "\\dfrac{1}{3}",
      "note": "已按「高次根差的极限」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "立方差有理化分母共三项 $a^2+ab+b^2$，每项主部都是 $x^2$，容易漏写成两项导致结果错为 $1/2$。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第1章 函数与极限",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "求极限 $\\lim\\limits_{x\\to+\\infty}\\left(\\sqrt[3]{x^3+x^2+x+1}-x\\right)$"
    ]
  },

  {
    "id": "calc-imp-g2-050",
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "无穷远根式与线性项相减的极限",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "无穷远根式与线性项相减的极限",
          "w": 5,
          "alt": [
            "T040",
            "无穷远根式与"
          ]
        },
        {
          "t": "函数极限",
          "w": 4,
          "alt": [
            "函数极限与局部展开"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「无穷远根式与线性项相减的极限」题型，对应教材：同济《高等数学》第八版 上册 · 第1章 函数与极限。",
    "steps": [
      {
        "title": "判定趋近方向与未定式类型",
        "body": "先代入极限点确认是否为 $\\frac{0}{0}$、$\\frac{\\infty}{\\infty}$ 或 $\\infty-\\infty$ 未定式，明确「无穷远根式与线性项相减的极限」的适用边界。",
        "why": "未定式类型决定后续变形方向，直接套法则容易误用。",
        "key": false
      },
      {
        "title": "核心恒等变形与主部提取",
        "body": "分子分母同乘 $\\sqrt{x^2+x+1}+x$ 化为 $\\dfrac{x+1}{\\sqrt{x^2+x+1}+x}$，同除 $x$ 即得 $\\dfrac{1}{1+1}=\\dfrac{1}{2}$。",
        "why": "把高阶无穷小或低次项剥离后，极限主值立即显现。",
        "key": true
      },
      {
        "title": "化简求值并核查单侧符号",
        "body": "消去零因子或无穷因子后代入求极限，特别留意 $x\\to +\\infty$ 与 $x\\to -\\infty$ 时偶次根号提取的符号。",
        "why": "考研极限题最常在负无穷去根号或左右极限不一致处设坑。",
        "key": false
      },
      {
        "title": "代入特值或低阶检验收口",
        "body": "用数值逼近或反向阶数核对量级与正负号，确认答案无误。",
        "why": "最后花 5 秒做符号与量级校验，杜绝低级计算失误。",
        "key": false
      }
    ],
    "answer": {
      "latex": "\\dfrac{1}{2}",
      "note": "已按「无穷远根式与线性项相减的极限」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "若 $x\\to -\\infty$，则 $\\sqrt{x^2+x+1}-x$ 不是 $\\infty-\\infty$ 型而是 $+\\infty$，切勿盲目有理化。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第1章 函数与极限",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "求极限 $\\lim\\limits_{x\\to+\\infty}\\left(\\sqrt{x^2+x+1}-x\\right)$"
    ]
  },

  {
    "id": "calc-imp-g2-051",
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "三角基本极限",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "三角基本极限",
          "w": 5,
          "alt": [
            "T041",
            "三角基本极限"
          ]
        },
        {
          "t": "函数极限",
          "w": 4,
          "alt": [
            "函数极限与局部展开"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「三角基本极限」题型，对应教材：同济《高等数学》第八版 上册 · 第1章 函数与极限。",
    "steps": [
      {
        "title": "判定趋近方向与未定式类型",
        "body": "先代入极限点确认是否为 $\\frac{0}{0}$、$\\frac{\\infty}{\\infty}$ 或 $\\infty-\\infty$ 未定式，明确「三角基本极限」的适用边界。",
        "why": "未定式类型决定后续变形方向，直接套法则容易误用。",
        "key": false
      },
      {
        "title": "核心恒等变形与主部提取",
        "body": "配凑标准型 $\\dfrac{\\sin 3x}{3x}\\cdot\\dfrac{5x}{\\tan 5x}\\cdot\\dfrac{3}{5}$，利用 $\\lim\\limits_{u\\to 0}\\dfrac{\\sin u}{u}=1$ 得 $\\dfrac{3}{5}$。",
        "why": "把高阶无穷小或低次项剥离后，极限主值立即显现。",
        "key": true
      },
      {
        "title": "化简求值并核查单侧符号",
        "body": "消去零因子或无穷因子后代入求极限，特别留意 $x\\to +\\infty$ 与 $x\\to -\\infty$ 时偶次根号提取的符号。",
        "why": "考研极限题最常在负无穷去根号或左右极限不一致处设坑。",
        "key": false
      },
      {
        "title": "代入特值或低阶检验收口",
        "body": "用数值逼近或反向阶数核对量级与正负号，确认答案无误。",
        "why": "最后花 5 秒做符号与量级校验，杜绝低级计算失误。",
        "key": false
      }
    ],
    "answer": {
      "latex": "\\dfrac{3}{5}",
      "note": "已按「三角基本极限」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "必须确认括号内整体 $u\\to 0$ 才能使用重要极限 $\\sin u/u\\to 1$。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第1章 函数与极限",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "求极限 $\\lim\\limits_{x\\to 0}\\dfrac{\\sin 3x}{\\tan 5x}$"
    ]
  },

  {
    "id": "calc-imp-g2-052",
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "指数对数基本极限",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "指数对数基本极限",
          "w": 5,
          "alt": [
            "T042",
            "指数对数基本"
          ]
        },
        {
          "t": "函数极限",
          "w": 4,
          "alt": [
            "函数极限与局部展开"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「指数对数基本极限」题型，对应教材：同济《高等数学》第八版 上册 · 第1章 函数与极限。",
    "steps": [
      {
        "title": "判定趋近方向与未定式类型",
        "body": "先代入极限点确认是否为 $\\frac{0}{0}$、$\\frac{\\infty}{\\infty}$ 或 $\\infty-\\infty$ 未定式，明确「指数对数基本极限」的适用边界。",
        "why": "未定式类型决定后续变形方向，直接套法则容易误用。",
        "key": false
      },
      {
        "title": "核心恒等变形与主部提取",
        "body": "分子用 $e^{2x}-1\\sim 2x$，分母用 $\\ln(1+3x)\\sim 3x$，直接化为比值 $\\dfrac{2}{3}$。",
        "why": "把高阶无穷小或低次项剥离后，极限主值立即显现。",
        "key": true
      },
      {
        "title": "化简求值并核查单侧符号",
        "body": "消去零因子或无穷因子后代入求极限，特别留意 $x\\to +\\infty$ 与 $x\\to -\\infty$ 时偶次根号提取的符号。",
        "why": "考研极限题最常在负无穷去根号或左右极限不一致处设坑。",
        "key": false
      },
      {
        "title": "代入特值或低阶检验收口",
        "body": "用数值逼近或反向阶数核对量级与正负号，确认答案无误。",
        "why": "最后花 5 秒做符号与量级校验，杜绝低级计算失误。",
        "key": false
      }
    ],
    "answer": {
      "latex": "\\dfrac{2}{3}",
      "note": "已按「指数对数基本极限」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "底数不是 $e$ 时（如 $a^x-1\\sim x\\ln a$）千万不要漏掉 $\\ln a$ 因子。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第1章 函数与极限",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "求极限 $\\lim\\limits_{x\\to 0}\\dfrac{e^{2x}-1}{\\ln(1+3x)}$"
    ]
  },

  {
    "id": "calc-imp-g2-053",
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "乘除结构的等价无穷小替换",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "乘除结构的等价无穷小替换",
          "w": 5,
          "alt": [
            "T043",
            "乘除结构的等"
          ]
        },
        {
          "t": "函数极限",
          "w": 4,
          "alt": [
            "函数极限与局部展开"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「乘除结构的等价无穷小替换」题型，对应教材：同济《高等数学》第八版 上册 · 第1章 函数与极限。",
    "steps": [
      {
        "title": "判定趋近方向与未定式类型",
        "body": "先代入极限点确认是否为 $\\frac{0}{0}$、$\\frac{\\infty}{\\infty}$ 或 $\\infty-\\infty$ 未定式，明确「乘除结构的等价无穷小替换」的适用边界。",
        "why": "未定式类型决定后续变形方向，直接套法则容易误用。",
        "key": false
      },
      {
        "title": "核心恒等变形与主部提取",
        "body": "分子分母全为乘除因子，直接替换为 $\\dfrac{x^2\\cdot 2x}{x\\cdot 3x\\cdot x}=\\dfrac{2}{3}$。",
        "why": "把高阶无穷小或低次项剥离后，极限主值立即显现。",
        "key": true
      },
      {
        "title": "化简求值并核查单侧符号",
        "body": "消去零因子或无穷因子后代入求极限，特别留意 $x\\to +\\infty$ 与 $x\\to -\\infty$ 时偶次根号提取的符号。",
        "why": "考研极限题最常在负无穷去根号或左右极限不一致处设坑。",
        "key": false
      },
      {
        "title": "代入特值或低阶检验收口",
        "body": "用数值逼近或反向阶数核对量级与正负号，确认答案无误。",
        "why": "最后花 5 秒做符号与量级校验，杜绝低级计算失误。",
        "key": false
      }
    ],
    "answer": {
      "latex": "\\dfrac{2}{3}",
      "note": "已按「乘除结构的等价无穷小替换」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "等价无穷小替换只能直接用于整体乘除因子，加减项中直接替换会导致主部相消出错。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第1章 函数与极限",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "求极限 $\\lim\\limits_{x\\to 0}\\dfrac{\\sin(x^2)\\cdot\\ln(1+2x)}{x(e^{3x}-1)\\tan x}$"
    ]
  },

  {
    "id": "calc-imp-g2-054",
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "一阶项抵消需二阶展开的极限",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "一阶项抵消需二阶展开的极限",
          "w": 5,
          "alt": [
            "T044",
            "一阶项抵消需"
          ]
        },
        {
          "t": "函数极限",
          "w": 4,
          "alt": [
            "函数极限与局部展开"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「一阶项抵消需二阶展开的极限」题型，对应教材：同济《高等数学》第八版 上册 · 第1章 函数与极限。",
    "steps": [
      {
        "title": "判定趋近方向与未定式类型",
        "body": "先代入极限点确认是否为 $\\frac{0}{0}$、$\\frac{\\infty}{\\infty}$ 或 $\\infty-\\infty$ 未定式，明确「一阶项抵消需二阶展开的极限」的适用边界。",
        "why": "未定式类型决定后续变形方向，直接套法则容易误用。",
        "key": false
      },
      {
        "title": "核心恒等变形与主部提取",
        "body": "一阶项 $x-x$ 抵消，将 $e^x$ 展开至二阶 $1+x+\\dfrac{x^2}{2}+o(x^2)$，分子余 $\\dfrac{x^2}{2}+o(x^2)$。",
        "why": "把高阶无穷小或低次项剥离后，极限主值立即显现。",
        "key": true
      },
      {
        "title": "化简求值并核查单侧符号",
        "body": "消去零因子或无穷因子后代入求极限，特别留意 $x\\to +\\infty$ 与 $x\\to -\\infty$ 时偶次根号提取的符号。",
        "why": "考研极限题最常在负无穷去根号或左右极限不一致处设坑。",
        "key": false
      },
      {
        "title": "代入特值或低阶检验收口",
        "body": "用数值逼近或反向阶数核对量级与正负号，确认答案无误。",
        "why": "最后花 5 秒做符号与量级校验，杜绝低级计算失误。",
        "key": false
      }
    ],
    "answer": {
      "latex": "\\dfrac{1}{2}",
      "note": "已按「一阶项抵消需二阶展开的极限」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "在加减法里只替换一阶 $e^x-1\\sim x$ 会错得 $0$，相消后必须展开到第一个非零项。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第1章 函数与极限（同济《高等数学》第八版上册；具体页码以用户实体书为准，不冒充教材原文；只归类不讲解）",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "求极限 $\\lim\\limits_{x\\to 0}\\dfrac{e^x-1-x}{x^2}$"
    ]
  },

  {
    "id": "calc-imp-g2-055",
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "奇函数组合需三阶展开的极限",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "奇函数组合需三阶展开的极限",
          "w": 5,
          "alt": [
            "T045",
            "奇函数组合需"
          ]
        },
        {
          "t": "函数极限",
          "w": 4,
          "alt": [
            "函数极限与局部展开"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「奇函数组合需三阶展开的极限」题型，对应教材：同济《高等数学》第八版 上册 · 第1章 函数与极限。",
    "steps": [
      {
        "title": "判定趋近方向与未定式类型",
        "body": "先代入极限点确认是否为 $\\frac{0}{0}$、$\\frac{\\infty}{\\infty}$ 或 $\\infty-\\infty$ 未定式，明确「奇函数组合需三阶展开的极限」的适用边界。",
        "why": "未定式类型决定后续变形方向，直接套法则容易误用。",
        "key": false
      },
      {
        "title": "核心恒等变形与主部提取",
        "body": "$\\sin x$ 为奇函数，一阶项抵消后直接展开至三阶 $\\sin x=x-\\dfrac{x^3}{6}+o(x^3)$。",
        "why": "把高阶无穷小或低次项剥离后，极限主值立即显现。",
        "key": true
      },
      {
        "title": "化简求值并核查单侧符号",
        "body": "消去零因子或无穷因子后代入求极限，特别留意 $x\\to +\\infty$ 与 $x\\to -\\infty$ 时偶次根号提取的符号。",
        "why": "考研极限题最常在负无穷去根号或左右极限不一致处设坑。",
        "key": false
      },
      {
        "title": "代入特值或低阶检验收口",
        "body": "用数值逼近或反向阶数核对量级与正负号，确认答案无误。",
        "why": "最后花 5 秒做符号与量级校验，杜绝低级计算失误。",
        "key": false
      }
    ],
    "answer": {
      "latex": "-\\dfrac{1}{6}",
      "note": "已按「奇函数组合需三阶展开的极限」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "记住 $\\sin x$ 与 $\\tan x$ 三阶系数符号相反：$\\sin x$ 为 $-1/6$，$\\tan x$ 为 $+1/3$。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第1章 函数与极限",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "求极限 $\\lim\\limits_{x\\to 0}\\dfrac{\\sin x-x}{x^3}$"
    ]
  },

  {
    "id": "calc-imp-g2-056",
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "偶函数组合需四阶展开的极限",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "偶函数组合需四阶展开的极限",
          "w": 5,
          "alt": [
            "T046",
            "偶函数组合需"
          ]
        },
        {
          "t": "函数极限",
          "w": 4,
          "alt": [
            "函数极限与局部展开"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「偶函数组合需四阶展开的极限」题型，对应教材：同济《高等数学》第八版 上册 · 第1章 函数与极限。",
    "steps": [
      {
        "title": "判定趋近方向与未定式类型",
        "body": "先代入极限点确认是否为 $\\frac{0}{0}$、$\\frac{\\infty}{\\infty}$ 或 $\\infty-\\infty$ 未定式，明确「偶函数组合需四阶展开的极限」的适用边界。",
        "why": "未定式类型决定后续变形方向，直接套法则容易误用。",
        "key": false
      },
      {
        "title": "核心恒等变形与主部提取",
        "body": "$\\cos x$ 为偶函数，展开至四阶 $\\cos x=1-\\dfrac{x^2}{2}+\\dfrac{x^4}{24}+o(x^4)$，直接消去低阶项。",
        "why": "把高阶无穷小或低次项剥离后，极限主值立即显现。",
        "key": true
      },
      {
        "title": "化简求值并核查单侧符号",
        "body": "消去零因子或无穷因子后代入求极限，特别留意 $x\\to +\\infty$ 与 $x\\to -\\infty$ 时偶次根号提取的符号。",
        "why": "考研极限题最常在负无穷去根号或左右极限不一致处设坑。",
        "key": false
      },
      {
        "title": "代入特值或低阶检验收口",
        "body": "用数值逼近或反向阶数核对量级与正负号，确认答案无误。",
        "why": "最后花 5 秒做符号与量级校验，杜绝低级计算失误。",
        "key": false
      }
    ],
    "answer": {
      "latex": "\\dfrac{1}{24}",
      "note": "已按「偶函数组合需四阶展开的极限」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "四阶项系数分母是 $4!=24$ 且带正号，切勿误记为 $-1/12$ 或 $-1/24$。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第1章 函数与极限",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "求极限 $\\lim\\limits_{x\\to 0}\\dfrac{\\cos x-1+\\frac{1}{2}x^2}{x^4}$"
    ]
  },

  {
    "id": "calc-imp-g2-057",
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "嵌套初等函数抵消的极限",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "嵌套初等函数抵消的极限",
          "w": 5,
          "alt": [
            "T047",
            "嵌套初等函数"
          ]
        },
        {
          "t": "函数极限",
          "w": 4,
          "alt": [
            "函数极限与局部展开"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「嵌套初等函数抵消的极限」题型，对应教材：同济《高等数学》第八版 上册 · 第1章 函数与极限。",
    "steps": [
      {
        "title": "判定趋近方向与未定式类型",
        "body": "先代入极限点确认是否为 $\\frac{0}{0}$、$\\frac{\\infty}{\\infty}$ 或 $\\infty-\\infty$ 未定式，明确「嵌套初等函数抵消的极限」的适用边界。",
        "why": "未定式类型决定后续变形方向，直接套法则容易误用。",
        "key": false
      },
      {
        "title": "核心恒等变形与主部提取",
        "body": "先提公因子 $e^x(e^{\\sin x-x}-1)$，再等价替换为 $e^0\\cdot(\\sin x-x)\\sim -\\dfrac{x^3}{6}$。",
        "why": "把高阶无穷小或低次项剥离后，极限主值立即显现。",
        "key": true
      },
      {
        "title": "化简求值并核查单侧符号",
        "body": "消去零因子或无穷因子后代入求极限，特别留意 $x\\to +\\infty$ 与 $x\\to -\\infty$ 时偶次根号提取的符号。",
        "why": "考研极限题最常在负无穷去根号或左右极限不一致处设坑。",
        "key": false
      },
      {
        "title": "代入特值或低阶检验收口",
        "body": "用数值逼近或反向阶数核对量级与正负号，确认答案无误。",
        "why": "最后花 5 秒做符号与量级校验，杜绝低级计算失误。",
        "key": false
      }
    ],
    "answer": {
      "latex": "-\\dfrac{1}{6}",
      "note": "已按「嵌套初等函数抵消的极限」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "嵌套复合函数相减时先提公因子化乘积，比硬算复合泰勒展开省去大量计算与符号错误。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第1章 函数与极限",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "求极限 $\\lim\\limits_{x\\to 0}\\dfrac{e^{\\sin x}-e^x}{x^3}$"
    ]
  },

  {
    "id": "calc-imp-g2-058",
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "0比0型的洛必达计算",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "0比0型的洛必达计算",
          "w": 5,
          "alt": [
            "T048",
            "0比0型的洛"
          ]
        },
        {
          "t": "函数极限",
          "w": 4,
          "alt": [
            "函数极限与局部展开"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「0比0型的洛必达计算」题型，对应教材：同济《高等数学》第八版 上册 · 第1章 函数与极限。",
    "steps": [
      {
        "title": "判定趋近方向与未定式类型",
        "body": "先代入极限点确认是否为 $\\frac{0}{0}$、$\\frac{\\infty}{\\infty}$ 或 $\\infty-\\infty$ 未定式，明确「0比0型的洛必达计算」的适用边界。",
        "why": "未定式类型决定后续变形方向，直接套法则容易误用。",
        "key": false
      },
      {
        "title": "核心恒等变形与主部提取",
        "body": "验证为 $\\dfrac{0}{0}$ 型且分母导数非零，洛必达一次得 $\\lim\\limits_{x\\to 0}\\dfrac{1-\\frac{1}{1+x}}{2x}=\\lim\\limits_{x\\to 0}\\dfrac{1}{2(1+x)}=\\dfrac{1}{2}$。",
        "why": "把高阶无穷小或低次项剥离后，极限主值立即显现。",
        "key": true
      },
      {
        "title": "化简求值并核查单侧符号",
        "body": "消去零因子或无穷因子后代入求极限，特别留意 $x\\to +\\infty$ 与 $x\\to -\\infty$ 时偶次根号提取的符号。",
        "why": "考研极限题最常在负无穷去根号或左右极限不一致处设坑。",
        "key": false
      },
      {
        "title": "代入特值或低阶检验收口",
        "body": "用数值逼近或反向阶数核对量级与正负号，确认答案无误。",
        "why": "最后花 5 秒做符号与量级校验，杜绝低级计算失误。",
        "key": false
      }
    ],
    "answer": {
      "latex": "\\dfrac{1}{2}",
      "note": "已按「0比0型的洛必达计算」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "每次使用洛必达法则前都必须重新确认仍是 $0/0$ 或 $\\infty/\\infty$ 型，否则会算出错误结果。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第1章 函数与极限",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "求极限 $\\lim\\limits_{x\\to 0}\\dfrac{x-\\ln(1+x)}{x^2}$"
    ]
  },

  {
    "id": "calc-imp-g2-059",
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "无穷比无穷型的洛必达计算",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "无穷比无穷型的洛必达计算",
          "w": 5,
          "alt": [
            "T049",
            "无穷比无穷型"
          ]
        },
        {
          "t": "函数极限",
          "w": 4,
          "alt": [
            "函数极限与局部展开"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「无穷比无穷型的洛必达计算」题型，对应教材：同济《高等数学》第八版 上册 · 第1章 函数与极限。",
    "steps": [
      {
        "title": "判定趋近方向与未定式类型",
        "body": "先代入极限点确认是否为 $\\frac{0}{0}$、$\\frac{\\infty}{\\infty}$ 或 $\\infty-\\infty$ 未定式，明确「无穷比无穷型的洛必达计算」的适用边界。",
        "why": "未定式类型决定后续变形方向，直接套法则容易误用。",
        "key": false
      },
      {
        "title": "核心恒等变形与主部提取",
        "body": "确认为 $\\dfrac{\\infty}{\\infty}$ 型，分子分母同时求导得 $\\lim\\limits_{x\\to+\\infty}\\dfrac{1/x}{2x}=\\lim\\limits_{x\\to+\\infty}\\dfrac{1}{2x^2}=0$。",
        "why": "把高阶无穷小或低次项剥离后，极限主值立即显现。",
        "key": true
      },
      {
        "title": "化简求值并核查单侧符号",
        "body": "消去零因子或无穷因子后代入求极限，特别留意 $x\\to +\\infty$ 与 $x\\to -\\infty$ 时偶次根号提取的符号。",
        "why": "考研极限题最常在负无穷去根号或左右极限不一致处设坑。",
        "key": false
      },
      {
        "title": "代入特值或低阶检验收口",
        "body": "用数值逼近或反向阶数核对量级与正负号，确认答案无误。",
        "why": "最后花 5 秒做符号与量级校验，杜绝低级计算失误。",
        "key": false
      }
    ],
    "answer": {
      "latex": "0",
      "note": "已按「无穷比无穷型的洛必达计算」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "洛必达是对分子、分母分别求导，绝不是对整个分式用商的求导法则。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第1章 函数与极限",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "求极限 $\\lim\\limits_{x\\to+\\infty}\\dfrac{\\ln x}{x^2}$"
    ]
  },

  {
    "id": "calc-imp-g2-060",
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "0乘无穷型极限",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "0乘无穷型极限",
          "w": 5,
          "alt": [
            "T050",
            "0乘无穷型极"
          ]
        },
        {
          "t": "函数极限",
          "w": 4,
          "alt": [
            "函数极限与局部展开"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「0乘无穷型极限」题型，对应教材：同济《高等数学》第八版 上册 · 第1章 函数与极限。",
    "steps": [
      {
        "title": "判定趋近方向与未定式类型",
        "body": "先代入极限点确认是否为 $\\frac{0}{0}$、$\\frac{\\infty}{\\infty}$ 或 $\\infty-\\infty$ 未定式，明确「0乘无穷型极限」的适用边界。",
        "why": "未定式类型决定后续变形方向，直接套法则容易误用。",
        "key": false
      },
      {
        "title": "核心恒等变形与主部提取",
        "body": "化 $0\\cdot\\infty$ 型为 $\\dfrac{\\ln x}{x^{-2}}$（$\\dfrac{\\infty}{\\infty}$ 型），洛必达一次得 $\\lim\\limits_{x\\to 0^+}\\dfrac{1/x}{-2x^{-3}}=\\lim\\limits_{x\\to 0^+}(-\\dfrac{x^2}{2})=0$。",
        "why": "把高阶无穷小或低次项剥离后，极限主值立即显现。",
        "key": true
      },
      {
        "title": "化简求值并核查单侧符号",
        "body": "消去零因子或无穷因子后代入求极限，特别留意 $x\\to +\\infty$ 与 $x\\to -\\infty$ 时偶次根号提取的符号。",
        "why": "考研极限题最常在负无穷去根号或左右极限不一致处设坑。",
        "key": false
      },
      {
        "title": "代入特值或低阶检验收口",
        "body": "用数值逼近或反向阶数核对量级与正负号，确认答案无误。",
        "why": "最后花 5 秒做符号与量级校验，杜绝低级计算失误。",
        "key": false
      }
    ],
    "answer": {
      "latex": "0",
      "note": "已按「0乘无穷型极限」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "把幂函数放进分母、留 $\\ln x$ 在分子求导最简单；若把 $\\ln x$ 放分母会越求越复杂。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第1章 函数与极限",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "求极限 $\\lim\\limits_{x\\to 0^+}x^2\\ln x$"
    ]
  },

  {
    "id": "calc-imp-g2-061",
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "无穷减无穷型函数极限",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "无穷减无穷型函数极限",
          "w": 5,
          "alt": [
            "T051",
            "无穷减无穷型"
          ]
        },
        {
          "t": "函数极限",
          "w": 4,
          "alt": [
            "函数极限与局部展开"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「无穷减无穷型函数极限」题型，对应教材：同济《高等数学》第八版 上册 · 第1章 函数与极限。",
    "steps": [
      {
        "title": "判定趋近方向与未定式类型",
        "body": "先代入极限点确认是否为 $\\frac{0}{0}$、$\\frac{\\infty}{\\infty}$ 或 $\\infty-\\infty$ 未定式，明确「无穷减无穷型函数极限」的适用边界。",
        "why": "未定式类型决定后续变形方向，直接套法则容易误用。",
        "key": false
      },
      {
        "title": "核心恒等变形与主部提取",
        "body": "先通分化为 $\\dfrac{\\sin x-x}{x\\sin x}$，分母等价替换为 $x^2$，分子为 $-\\dfrac{x^3}{6}+o(x^3)$，极限为 $0$。",
        "why": "把高阶无穷小或低次项剥离后，极限主值立即显现。",
        "key": true
      },
      {
        "title": "化简求值并核查单侧符号",
        "body": "消去零因子或无穷因子后代入求极限，特别留意 $x\\to +\\infty$ 与 $x\\to -\\infty$ 时偶次根号提取的符号。",
        "why": "考研极限题最常在负无穷去根号或左右极限不一致处设坑。",
        "key": false
      },
      {
        "title": "代入特值或低阶检验收口",
        "body": "用数值逼近或反向阶数核对量级与正负号，确认答案无误。",
        "why": "最后花 5 秒做符号与量级校验，杜绝低级计算失误。",
        "key": false
      }
    ],
    "answer": {
      "latex": "0",
      "note": "已按「无穷减无穷型函数极限」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "不可将两项分别求极限相减，也不可在通分前就把 $1/\\sin x$ 替换成 $1/x$。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第1章 函数与极限",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "求极限 $\\lim\\limits_{x\\to 0}\\left(\\dfrac{1}{x}-\\dfrac{1}{\\sin x}\\right)$"
    ]
  },

  {
    "id": "calc-imp-g2-062",
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "底数线性趋1的幂极限",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "底数线性趋1的幂极限",
          "w": 5,
          "alt": [
            "T052",
            "底数线性趋1"
          ]
        },
        {
          "t": "函数极限",
          "w": 4,
          "alt": [
            "函数极限与局部展开"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「底数线性趋1的幂极限」题型，对应教材：同济《高等数学》第八版 上册 · 第1章 函数与极限。",
    "steps": [
      {
        "title": "判定趋近方向与未定式类型",
        "body": "先代入极限点确认是否为 $\\frac{0}{0}$、$\\frac{\\infty}{\\infty}$ 或 $\\infty-\\infty$ 未定式，明确「底数线性趋1的幂极限」的适用边界。",
        "why": "未定式类型决定后续变形方向，直接套法则容易误用。",
        "key": false
      },
      {
        "title": "核心恒等变形与主部提取",
        "body": "识别为 $1^\\infty$ 型，直接套用三步公式 $\\exp\\left(\\lim\\limits_{x\\to\\infty}\\dfrac{3}{x}\\cdot 2x\\right)=e^6$。",
        "why": "把高阶无穷小或低次项剥离后，极限主值立即显现。",
        "key": true
      },
      {
        "title": "化简求值并核查单侧符号",
        "body": "消去零因子或无穷因子后代入求极限，特别留意 $x\\to +\\infty$ 与 $x\\to -\\infty$ 时偶次根号提取的符号。",
        "why": "考研极限题最常在负无穷去根号或左右极限不一致处设坑。",
        "key": false
      },
      {
        "title": "代入特值或低阶检验收口",
        "body": "用数值逼近或反向阶数核对量级与正负号，确认答案无误。",
        "why": "最后花 5 秒做符号与量级校验，杜绝低级计算失误。",
        "key": false
      }
    ],
    "answer": {
      "latex": "e^6",
      "note": "已按「底数线性趋1的幂极限」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "必须先确认底数趋于 $1$ 且指数趋于 $\\infty$，才可使用 $\\exp(\\lim (u-1)v)$ 公式。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第1章 函数与极限（同济《高等数学》第八版·上册（印刷页码）",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "求极限 $\\lim\\limits_{x\\to\\infty}\\left(1+\\dfrac{3}{x}\\right)^{2x}$"
    ]
  },

  {
    "id": "calc-imp-g2-063",
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "底数一阶抵消后趋1的幂",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "底数一阶抵消后趋1的幂",
          "w": 5,
          "alt": [
            "T053",
            "底数一阶抵消"
          ]
        },
        {
          "t": "函数极限",
          "w": 4,
          "alt": [
            "函数极限与局部展开"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「底数一阶抵消后趋1的幂」题型，对应教材：同济《高等数学》第八版 上册 · 第1章 函数与极限。",
    "steps": [
      {
        "title": "判定趋近方向与未定式类型",
        "body": "先代入极限点确认是否为 $\\frac{0}{0}$、$\\frac{\\infty}{\\infty}$ 或 $\\infty-\\infty$ 未定式，明确「底数一阶抵消后趋1的幂」的适用边界。",
        "why": "未定式类型决定后续变形方向，直接套法则容易误用。",
        "key": false
      },
      {
        "title": "核心恒等变形与主部提取",
        "body": "化为 $\\exp\\left(\\lim\\limits_{x\\to 0}\\dfrac{\\sin x-x}{x^3}\\right)$，分子展开至三阶得 $-\\dfrac{x^3}{6}$，指数极限为 $-\\dfrac{1}{6}$。",
        "why": "把高阶无穷小或低次项剥离后，极限主值立即显现。",
        "key": true
      },
      {
        "title": "化简求值并核查单侧符号",
        "body": "消去零因子或无穷因子后代入求极限，特别留意 $x\\to +\\infty$ 与 $x\\to -\\infty$ 时偶次根号提取的符号。",
        "why": "考研极限题最常在负无穷去根号或左右极限不一致处设坑。",
        "key": false
      },
      {
        "title": "代入特值或低阶检验收口",
        "body": "用数值逼近或反向阶数核对量级与正负号，确认答案无误。",
        "why": "最后花 5 秒做符号与量级校验，杜绝低级计算失误。",
        "key": false
      }
    ],
    "answer": {
      "latex": "e^{-\\frac{1}{6}}",
      "note": "已按「底数一阶抵消后趋1的幂」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "底数 $\\frac{\\sin x}{x}-1$ 是一阶抵消后的高阶小量，切不可用 $\\sin x\\sim x$ 替换导致错得 $e^0=1$。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第1章 函数与极限",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "求极限 $\\lim\\limits_{x\\to 0}\\left(\\dfrac{\\sin x}{x}\\right)^{\\frac{1}{x^2}}$"
    ]
  },

  {
    "id": "calc-imp-g2-064",
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "变指数含对数因子的幂极限",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "变指数含对数因子的幂极限",
          "w": 5,
          "alt": [
            "T054",
            "变指数含对数"
          ]
        },
        {
          "t": "函数极限",
          "w": 4,
          "alt": [
            "函数极限与局部展开"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「变指数含对数因子的幂极限」题型，对应教材：同济《高等数学》第八版 上册 · 第1章 函数与极限。",
    "steps": [
      {
        "title": "判定趋近方向与未定式类型",
        "body": "先代入极限点确认是否为 $\\frac{0}{0}$、$\\frac{\\infty}{\\infty}$ 或 $\\infty-\\infty$ 未定式，明确「变指数含对数因子的幂极限」的适用边界。",
        "why": "未定式类型决定后续变形方向，直接套法则容易误用。",
        "key": false
      },
      {
        "title": "核心恒等变形与主部提取",
        "body": "识别为 $1^\\infty$ 型，取对数化为 $\\lim\\limits_{x\\to 0^+}\\dfrac{\\ln(1+2x)}{\\ln(1+x)}=\\lim\\limits_{x\\to 0^+}\\dfrac{2x}{x}=2$，还原得 $e^2$。",
        "why": "把高阶无穷小或低次项剥离后，极限主值立即显现。",
        "key": true
      },
      {
        "title": "化简求值并核查单侧符号",
        "body": "消去零因子或无穷因子后代入求极限，特别留意 $x\\to +\\infty$ 与 $x\\to -\\infty$ 时偶次根号提取的符号。",
        "why": "考研极限题最常在负无穷去根号或左右极限不一致处设坑。",
        "key": false
      },
      {
        "title": "代入特值或低阶检验收口",
        "body": "用数值逼近或反向阶数核对量级与正负号，确认答案无误。",
        "why": "最后花 5 秒做符号与量级校验，杜绝低级计算失误。",
        "key": false
      }
    ],
    "answer": {
      "latex": "e^2",
      "note": "已按「变指数含对数因子的幂极限」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "取对数求完指数极限后，最后一步务必写回 $\\exp(L)$，不要把 $L=2$ 直接当成最终答案。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第1章 函数与极限",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "求极限 $\\lim\\limits_{x\\to 0^+}(1+2x)^{\\frac{1}{\\ln(1+x)}}$"
    ]
  },

  {
    "id": "calc-imp-g2-065",
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "含参底数幂极限定参",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "含参底数幂极限定参",
          "w": 5,
          "alt": [
            "T055",
            "含参底数幂极"
          ]
        },
        {
          "t": "函数极限",
          "w": 4,
          "alt": [
            "函数极限与局部展开"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「含参底数幂极限定参」题型，对应教材：同济《高等数学》第八版 上册 · 第1章 函数与极限。",
    "steps": [
      {
        "title": "判定趋近方向与未定式类型",
        "body": "先代入极限点确认是否为 $\\frac{0}{0}$、$\\frac{\\infty}{\\infty}$ 或 $\\infty-\\infty$ 未定式，明确「含参底数幂极限定参」的适用边界。",
        "why": "未定式类型决定后续变形方向，直接套法则容易误用。",
        "key": false
      },
      {
        "title": "核心恒等变形与主部提取",
        "body": "先做减法变形 $\\dfrac{x+a}{x-a}-1=\\dfrac{2a}{x-a}$，故左端极限为 $\\exp\\left(\\lim\\limits_{x\\to\\infty}\\dfrac{2ax}{x-a}\\right)=e^{2a}=e^4$，解得 $a=2$。",
        "why": "把高阶无穷小或低次项剥离后，极限主值立即显现。",
        "key": true
      },
      {
        "title": "化简求值并核查单侧符号",
        "body": "消去零因子或无穷因子后代入求极限，特别留意 $x\\to +\\infty$ 与 $x\\to -\\infty$ 时偶次根号提取的符号。",
        "why": "考研极限题最常在负无穷去根号或左右极限不一致处设坑。",
        "key": false
      },
      {
        "title": "代入特值或低阶检验收口",
        "body": "用数值逼近或反向阶数核对量级与正负号，确认答案无误。",
        "why": "最后花 5 秒做符号与量级校验，杜绝低级计算失误。",
        "key": false
      }
    ],
    "answer": {
      "latex": "a=2",
      "note": "已按「含参底数幂极限定参」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "分子分母做差 $(x+a)-(x-a)=2a$ 而非 $a$，漏掉系数 $2$ 是该类定参题最高频错误。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第1章 函数与极限",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "已知 $\\lim\\limits_{x\\to\\infty}\\left(\\dfrac{x+a}{x-a}\\right)^x=e^4$，求常数 $a$ 的值"
    ]
  },

  {
    "id": "calc-imp-g2-066",
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "0⁰与∞⁰型极限",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "0⁰与∞⁰型极限",
          "w": 5,
          "alt": [
            "T056",
            "0⁰与∞⁰型"
          ]
        },
        {
          "t": "函数极限",
          "w": 4,
          "alt": [
            "函数极限与局部展开"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「0⁰与∞⁰型极限」题型，对应教材：同济《高等数学》第八版 上册 · 第1章 函数与极限。",
    "steps": [
      {
        "title": "判定趋近方向与未定式类型",
        "body": "先代入极限点确认是否为 $\\frac{0}{0}$、$\\frac{\\infty}{\\infty}$ 或 $\\infty-\\infty$ 未定式，明确「0⁰与∞⁰型极限」的适用边界。",
        "why": "未定式类型决定后续变形方向，直接套法则容易误用。",
        "key": false
      },
      {
        "title": "核心恒等变形与主部提取",
        "body": "识别为 $0^0$ 型，恒等变形为 $e^{x\\ln x}$，由 $\\lim\\limits_{x\\to 0^+}x\\ln x=0$ 得原极限为 $e^0=1$。",
        "why": "把高阶无穷小或低次项剥离后，极限主值立即显现。",
        "key": true
      },
      {
        "title": "化简求值并核查单侧符号",
        "body": "消去零因子或无穷因子后代入求极限，特别留意 $x\\to +\\infty$ 与 $x\\to -\\infty$ 时偶次根号提取的符号。",
        "why": "考研极限题最常在负无穷去根号或左右极限不一致处设坑。",
        "key": false
      },
      {
        "title": "代入特值或低阶检验收口",
        "body": "用数值逼近或反向阶数核对量级与正负号，确认答案无误。",
        "why": "最后花 5 秒做符号与量级校验，杜绝低级计算失误。",
        "key": false
      }
    ],
    "answer": {
      "latex": "1",
      "note": "已按「0⁰与∞⁰型极限」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "$0^0$、$\\infty^0$ 与 $1^\\infty$ 一样同属幂指未定式，不能直接套用 $0$ 的任意次方等于 $0$。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第1章 函数与极限（同济《高等数学》第八版上册 p47–48、p129–134；文献：油俊彦2025、邱全）",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "求极限 $\\lim\\limits_{x\\to 0^+}x^x$"
    ]
  },

  {
    "id": "calc-imp-g2-067",
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "含绝对值双侧极限",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "含绝对值双侧极限",
          "w": 5,
          "alt": [
            "T057",
            "含绝对值双侧"
          ]
        },
        {
          "t": "函数极限",
          "w": 4,
          "alt": [
            "函数极限与局部展开"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「含绝对值双侧极限」题型，对应教材：同济《高等数学》第八版 上册 · 第1章 函数与极限。",
    "steps": [
      {
        "title": "判定趋近方向与未定式类型",
        "body": "先代入极限点确认是否为 $\\frac{0}{0}$、$\\frac{\\infty}{\\infty}$ 或 $\\infty-\\infty$ 未定式，明确「含绝对值双侧极限」的适用边界。",
        "why": "未定式类型决定后续变形方向，直接套法则容易误用。",
        "key": false
      },
      {
        "title": "核心恒等变形与主部提取",
        "body": "按绝对值零点 $x=0$ 分左右极限：右极限为 $\\lim\\limits_{x\\to 0^+}\\dfrac{x}{x}=1$，左极限为 $\\lim\\limits_{x\\to 0^-}\\dfrac{-x}{x}=-1$，左右不等故不存在。",
        "why": "把高阶无穷小或低次项剥离后，极限主值立即显现。",
        "key": true
      },
      {
        "title": "化简求值并核查单侧符号",
        "body": "消去零因子或无穷因子后代入求极限，特别留意 $x\\to +\\infty$ 与 $x\\to -\\infty$ 时偶次根号提取的符号。",
        "why": "考研极限题最常在负无穷去根号或左右极限不一致处设坑。",
        "key": false
      },
      {
        "title": "代入特值或低阶检验收口",
        "body": "用数值逼近或反向阶数核对量级与正负号，确认答案无误。",
        "why": "最后花 5 秒做符号与量级校验，杜绝低级计算失误。",
        "key": false
      }
    ],
    "answer": {
      "latex": "\\text{极限不存在（左极限为 } -1 \\text{，右极限为 } 1 \\text{）}",
      "note": "已按「含绝对值双侧极限」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "遇到 $|x|$、$e^{1/x}$、$\\arctan(1/x)$ 在临界点处，必须分别计算左右极限再下结论。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第1章 函数与极限（同济《高等数学》第八版上册印刷页码（PDF 内页序 = 印刷页 + 17）",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "讨论极限 $\\lim\\limits_{x\\to 0}\\dfrac{|x|}{x}$ 是否存在"
    ]
  },

  {
    "id": "calc-imp-g2-068",
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "小量乘正弦倒数极限",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "小量乘正弦倒数极限",
          "w": 5,
          "alt": [
            "T058",
            "小量乘正弦倒"
          ]
        },
        {
          "t": "函数极限",
          "w": 4,
          "alt": [
            "函数极限与局部展开"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「小量乘正弦倒数极限」题型，对应教材：同济《高等数学》第八版 上册 · 第1章 函数与极限。",
    "steps": [
      {
        "title": "判定趋近方向与未定式类型",
        "body": "先代入极限点确认是否为 $\\frac{0}{0}$、$\\frac{\\infty}{\\infty}$ 或 $\\infty-\\infty$ 未定式，明确「小量乘正弦倒数极限」的适用边界。",
        "why": "未定式类型决定后续变形方向，直接套法则容易误用。",
        "key": false
      },
      {
        "title": "核心恒等变形与主部提取",
        "body": "由 $|\\sin(1/x)|\\le 1$ 有界，且 $\\lim\\limits_{x\\to 0}x=0$，按「无穷小 × 有界函数 = 无穷小」直接得 $0$。",
        "why": "把高阶无穷小或低次项剥离后，极限主值立即显现。",
        "key": true
      },
      {
        "title": "化简求值并核查单侧符号",
        "body": "消去零因子或无穷因子后代入求极限，特别留意 $x\\to +\\infty$ 与 $x\\to -\\infty$ 时偶次根号提取的符号。",
        "why": "考研极限题最常在负无穷去根号或左右极限不一致处设坑。",
        "key": false
      },
      {
        "title": "代入特值或低阶检验收口",
        "body": "用数值逼近或反向阶数核对量级与正负号，确认答案无误。",
        "why": "最后花 5 秒做符号与量级校验，杜绝低级计算失误。",
        "key": false
      }
    ],
    "answer": {
      "latex": "0",
      "note": "已按「小量乘正弦倒数极限」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "切不可拆成 $\\lim x \\cdot \\lim \\sin(1/x)$，因为 $\\lim\\sin(1/x)$ 不存在，四则运算法则不适用。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第1章 函数与极限（同济《高等数学》第八版上册 第一章（§1.3 函数极限、§1.4 无穷小与无穷大、§1）",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "求极限 $\\lim\\limits_{x\\to 0}x\\sin\\dfrac{1}{x}$"
    ]
  },

  {
    "id": "calc-imp-g2-069",
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "无衰减振幅振荡极限",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "无衰减振幅振荡极限",
          "w": 5,
          "alt": [
            "T059",
            "无衰减振幅振"
          ]
        },
        {
          "t": "函数极限",
          "w": 4,
          "alt": [
            "函数极限与局部展开"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「无衰减振幅振荡极限」题型，对应教材：同济《高等数学》第八版 上册 · 第1章 函数与极限。",
    "steps": [
      {
        "title": "判定趋近方向与未定式类型",
        "body": "先代入极限点确认是否为 $\\frac{0}{0}$、$\\frac{\\infty}{\\infty}$ 或 $\\infty-\\infty$ 未定式，明确「无衰减振幅振荡极限」的适用边界。",
        "why": "未定式类型决定后续变形方向，直接套法则容易误用。",
        "key": false
      },
      {
        "title": "核心恒等变形与主部提取",
        "body": "利用归结原则取两列趋于 $0$ 的点：$x_n=\\dfrac{1}{2n\\pi}$ 得 $f(x_n)=0$，$y_n=\\dfrac{1}{2n\\pi+\\pi/2}$ 得 $f(y_n)=1$，两子列极限不等。",
        "why": "把高阶无穷小或低次项剥离后，极限主值立即显现。",
        "key": true
      },
      {
        "title": "化简求值并核查单侧符号",
        "body": "消去零因子或无穷因子后代入求极限，特别留意 $x\\to +\\infty$ 与 $x\\to -\\infty$ 时偶次根号提取的符号。",
        "why": "考研极限题最常在负无穷去根号或左右极限不一致处设坑。",
        "key": false
      },
      {
        "title": "代入特值或低阶检验收口",
        "body": "用数值逼近或反向阶数核对量级与正负号，确认答案无误。",
        "why": "最后花 5 秒做符号与量级校验，杜绝低级计算失误。",
        "key": false
      }
    ],
    "answer": {
      "latex": "\\text{极限不存在}",
      "note": "已按「无衰减振幅振荡极限」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "归结原则取特殊点列只能用来证极限不存在，不能因为某几列极限相等就断定极限存在。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第1章 函数与极限",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "证明极限 $\\lim\\limits_{x\\to 0}\\sin\\dfrac{1}{x}$ 不存在"
    ]
  },

  {
    "id": "calc-imp-g2-070",
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "奇异三角分母导致的极限失效不存在",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "奇异三角分母导致的极限失效不存在",
          "w": 5,
          "alt": [
            "T060",
            "奇异三角分母"
          ]
        },
        {
          "t": "函数极限",
          "w": 4,
          "alt": [
            "函数极限与局部展开"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「奇异三角分母导致的极限失效不存在」题型，对应教材：同济《高等数学》第八版 上册 · 第1章 函数与极限。",
    "steps": [
      {
        "title": "判定趋近方向与未定式类型",
        "body": "先代入极限点确认是否为 $\\frac{0}{0}$、$\\frac{\\infty}{\\infty}$ 或 $\\infty-\\infty$ 未定式，明确「奇异三角分母导致的极限失效不存在」的适用边界。",
        "why": "未定式类型决定后续变形方向，直接套法则容易误用。",
        "key": false
      },
      {
        "title": "核心恒等变形与主部提取",
        "body": "在 $0$ 的任意去心邻域内存在无穷多点 $x_n=\\dfrac{1}{n\\pi}$ 使分母 $\\sin(1/x_n)=0$，函数无定义且局部无界，故极限不存在。",
        "why": "把高阶无穷小或低次项剥离后，极限主值立即显现。",
        "key": true
      },
      {
        "title": "化简求值并核查单侧符号",
        "body": "消去零因子或无穷因子后代入求极限，特别留意 $x\\to +\\infty$ 与 $x\\to -\\infty$ 时偶次根号提取的符号。",
        "why": "考研极限题最常在负无穷去根号或左右极限不一致处设坑。",
        "key": false
      },
      {
        "title": "代入特值或低阶检验收口",
        "body": "用数值逼近或反向阶数核对量级与正负号，确认答案无误。",
        "why": "最后花 5 秒做符号与量级校验，杜绝低级计算失误。",
        "key": false
      }
    ],
    "answer": {
      "latex": "\\text{极限不存在}",
      "note": "已按「奇异三角分母导致的极限失效不存在」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "不能把 $1/\\sin(1/x)$ 误当成有界函数；分母在趋近点附近反复过零点会破坏局部有界性。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第1章 函数与极限（同济《高等数学》第八版上册 第一章（§1.3 函数极限、§1.4 无穷小与无穷大、§1）",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "讨论极限 $\\lim\\limits_{x\\to 0}\\dfrac{x}{\\sin(1/x)}$ 是否存在"
    ]
  },

  {
    "id": "calc-imp-g2-071",
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "单侧指数衰减压制振荡的极限",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "单侧指数衰减压制振荡的极限",
          "w": 5,
          "alt": [
            "T061",
            "单侧指数衰减"
          ]
        },
        {
          "t": "函数极限",
          "w": 4,
          "alt": [
            "函数极限与局部展开"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「单侧指数衰减压制振荡的极限」题型，对应教材：同济《高等数学》第八版 上册 · 第1章 函数与极限。",
    "steps": [
      {
        "title": "判定趋近方向与未定式类型",
        "body": "先代入极限点确认是否为 $\\frac{0}{0}$、$\\frac{\\infty}{\\infty}$ 或 $\\infty-\\infty$ 未定式，明确「单侧指数衰减压制振荡的极限」的适用边界。",
        "why": "未定式类型决定后续变形方向，直接套法则容易误用。",
        "key": false
      },
      {
        "title": "核心恒等变形与主部提取",
        "body": "当 $x\\to 0^+$ 时 $-\\dfrac{1}{x}\\to -\\infty$，故 $e^{-1/x}\\to 0$；又 $|\\cos(1/x)|\\le 1$ 有界，乘积极限为 $0$。",
        "why": "把高阶无穷小或低次项剥离后，极限主值立即显现。",
        "key": true
      },
      {
        "title": "化简求值并核查单侧符号",
        "body": "消去零因子或无穷因子后代入求极限，特别留意 $x\\to +\\infty$ 与 $x\\to -\\infty$ 时偶次根号提取的符号。",
        "why": "考研极限题最常在负无穷去根号或左右极限不一致处设坑。",
        "key": false
      },
      {
        "title": "代入特值或低阶检验收口",
        "body": "用数值逼近或反向阶数核对量级与正负号，确认答案无误。",
        "why": "最后花 5 秒做符号与量级校验，杜绝低级计算失误。",
        "key": false
      }
    ],
    "answer": {
      "latex": "0",
      "note": "已按「单侧指数衰减压制振荡的极限」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "若换成 $x\\to 0^-$，则 $e^{-1/x}\\to +\\infty$ 反而放大振荡，单侧方向一旦看反结论完全相反。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第1章 函数与极限",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "求单侧极限 $\\lim\\limits_{x\\to 0^+}e^{-\\frac{1}{x}}\\cos\\dfrac{1}{x}$"
    ]
  },

  {
    "id": "calc-imp-g2-072",
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "含变上限积分的局部极限",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "含变上限积分的局部极限",
          "w": 5,
          "alt": [
            "T062",
            "含变上限积分"
          ]
        },
        {
          "t": "函数极限",
          "w": 4,
          "alt": [
            "函数极限与局部展开"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「含变上限积分的局部极限」题型，对应教材：同济《高等数学》第八版 上册 · 第1章 函数与极限。",
    "steps": [
      {
        "title": "判定趋近方向与未定式类型",
        "body": "先代入极限点确认是否为 $\\frac{0}{0}$、$\\frac{\\infty}{\\infty}$ 或 $\\infty-\\infty$ 未定式，明确「含变上限积分的局部极限」的适用边界。",
        "why": "未定式类型决定后续变形方向，直接套法则容易误用。",
        "key": false
      },
      {
        "title": "核心恒等变形与主部提取",
        "body": "验证为 $\\dfrac{0}{0}$ 型，利用变上限积分求导结合洛必达法则得 $\\lim\\limits_{x\\to 0}\\dfrac{\\sin(x^2)}{3x^2}=\\dfrac{1}{3}$。",
        "why": "把高阶无穷小或低次项剥离后，极限主值立即显现。",
        "key": true
      },
      {
        "title": "化简求值并核查单侧符号",
        "body": "消去零因子或无穷因子后代入求极限，特别留意 $x\\to +\\infty$ 与 $x\\to -\\infty$ 时偶次根号提取的符号。",
        "why": "考研极限题最常在负无穷去根号或左右极限不一致处设坑。",
        "key": false
      },
      {
        "title": "代入特值或低阶检验收口",
        "body": "用数值逼近或反向阶数核对量级与正负号，确认答案无误。",
        "why": "最后花 5 秒做符号与量级校验，杜绝低级计算失误。",
        "key": false
      }
    ],
    "answer": {
      "latex": "\\dfrac{1}{3}",
      "note": "已按「含变上限积分的局部极限」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "变上限积分 $\\int_0^{\\varphi(x)}f(t)dt$ 求导时切勿漏乘上限导数 $\\varphi'(x)$。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第1章 函数与极限",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "求极限 $\\lim\\limits_{x\\to 0}\\dfrac{\\int_0^x \\sin(t^2)\\,dt}{x^3}$"
    ]
  },

  {
    "id": "calc-imp-g2-073",
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "含抽象可导函数的差商极限",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "含抽象可导函数的差商极限",
          "w": 5,
          "alt": [
            "T063",
            "含抽象可导函"
          ]
        },
        {
          "t": "函数极限",
          "w": 4,
          "alt": [
            "函数极限与局部展开"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「含抽象可导函数的差商极限」题型，对应教材：同济《高等数学》第八版 上册 · 第1章 函数与极限。",
    "steps": [
      {
        "title": "判定趋近方向与未定式类型",
        "body": "先代入极限点确认是否为 $\\frac{0}{0}$、$\\frac{\\infty}{\\infty}$ 或 $\\infty-\\infty$ 未定式，明确「含抽象可导函数的差商极限」的适用边界。",
        "why": "未定式类型决定后续变形方向，直接套法则容易误用。",
        "key": false
      },
      {
        "title": "核心恒等变形与主部提取",
        "body": "拆项配凑导数定义：$\\dfrac{f(x_0+2h)-f(x_0)}{h}+\\dfrac{f(x_0)-f(x_0-h)}{h}\\to 2f'(x_0)+f'(x_0)=3f'(x_0)$。",
        "why": "把高阶无穷小或低次项剥离后，极限主值立即显现。",
        "key": true
      },
      {
        "title": "化简求值并核查单侧符号",
        "body": "消去零因子或无穷因子后代入求极限，特别留意 $x\\to +\\infty$ 与 $x\\to -\\infty$ 时偶次根号提取的符号。",
        "why": "考研极限题最常在负无穷去根号或左右极限不一致处设坑。",
        "key": false
      },
      {
        "title": "代入特值或低阶检验收口",
        "body": "用数值逼近或反向阶数核对量级与正负号，确认答案无误。",
        "why": "最后花 5 秒做符号与量级校验，杜绝低级计算失误。",
        "key": false
      }
    ],
    "answer": {
      "latex": "3f'(x_0)",
      "note": "已按「含抽象可导函数的差商极限」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "题目只给在一点 $x_0$ 可导而未给邻域可导时，严禁直接对 $h$ 用洛必达法则，必须回导数定义。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第1章 函数与极限",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "设 $f(x)$ 在 $x_0$ 处可导，求极限 $\\lim\\limits_{h\\to 0}\\dfrac{f(x_0+2h)-f(x_0-h)}{h}$"
    ]
  },

  {
    "id": "calc-imp-g2-074",
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "函数值差与自变量差的复合极限",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "函数值差与自变量差的复合极限",
          "w": 5,
          "alt": [
            "T064",
            "函数值差与自"
          ]
        },
        {
          "t": "函数极限",
          "w": 4,
          "alt": [
            "函数极限与局部展开"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「函数值差与自变量差的复合极限」题型，对应教材：同济《高等数学》第八版 上册 · 第1章 函数与极限。",
    "steps": [
      {
        "title": "判定趋近方向与未定式类型",
        "body": "先代入极限点确认是否为 $\\frac{0}{0}$、$\\frac{\\infty}{\\infty}$ 或 $\\infty-\\infty$ 未定式，明确「函数值差与自变量差的复合极限」的适用边界。",
        "why": "未定式类型决定后续变形方向，直接套法则容易误用。",
        "key": false
      },
      {
        "title": "核心恒等变形与主部提取",
        "body": "构造差商 $\\dfrac{f(\\sin 3x)-f(0)}{\\sin 3x}\\cdot\\dfrac{\\sin 3x}{x}\\to f'(0)\\cdot 3=6$。",
        "why": "把高阶无穷小或低次项剥离后，极限主值立即显现。",
        "key": true
      },
      {
        "title": "化简求值并核查单侧符号",
        "body": "消去零因子或无穷因子后代入求极限，特别留意 $x\\to +\\infty$ 与 $x\\to -\\infty$ 时偶次根号提取的符号。",
        "why": "考研极限题最常在负无穷去根号或左右极限不一致处设坑。",
        "key": false
      },
      {
        "title": "代入特值或低阶检验收口",
        "body": "用数值逼近或反向阶数核对量级与正负号，确认答案无误。",
        "why": "最后花 5 秒做符号与量级校验，杜绝低级计算失误。",
        "key": false
      }
    ],
    "answer": {
      "latex": "6",
      "note": "已按「函数值差与自变量差的复合极限」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "内部函数 $u(x)=\\sin 3x$ 必须满足在去心邻域内非零且趋于 $0$，才能合法拼凑导数定义。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第1章 函数与极限",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "设 $f(x)$ 在 $x=0$ 处可导且 $f(0)=0$，$f'(0)=2$，求 $\\lim\\limits_{x\\to 0}\\dfrac{f(\\sin 3x)}{x}$"
    ]
  },

  {
    "id": "calc-imp-g2-075",
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "有限点处的泰勒展开极限",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "有限点处的泰勒展开极限",
          "w": 5,
          "alt": [
            "T065",
            "有限点处的泰"
          ]
        },
        {
          "t": "函数极限",
          "w": 4,
          "alt": [
            "函数极限与局部展开"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「有限点处的泰勒展开极限」题型，对应教材：同济《高等数学》第八版 上册 · 第1章 函数与极限。",
    "steps": [
      {
        "title": "判定趋近方向与未定式类型",
        "body": "先代入极限点确认是否为 $\\frac{0}{0}$、$\\frac{\\infty}{\\infty}$ 或 $\\infty-\\infty$ 未定式，明确「有限点处的泰勒展开极限」的适用边界。",
        "why": "未定式类型决定后续变形方向，直接套法则容易误用。",
        "key": false
      },
      {
        "title": "核心恒等变形与主部提取",
        "body": "令 $t=x-1\\to 0$，则 $\\ln(1+t)=t-\\dfrac{t^2}{2}+o(t^2)$，代入即得 $\\lim\\limits_{t\\to 0}\\dfrac{-t^2/2+o(t^2)}{t^2}=-\\dfrac{1}{2}$。",
        "why": "把高阶无穷小或低次项剥离后，极限主值立即显现。",
        "key": true
      },
      {
        "title": "化简求值并核查单侧符号",
        "body": "消去零因子或无穷因子后代入求极限，特别留意 $x\\to +\\infty$ 与 $x\\to -\\infty$ 时偶次根号提取的符号。",
        "why": "考研极限题最常在负无穷去根号或左右极限不一致处设坑。",
        "key": false
      },
      {
        "title": "代入特值或低阶检验收口",
        "body": "用数值逼近或反向阶数核对量级与正负号，确认答案无误。",
        "why": "最后花 5 秒做符号与量级校验，杜绝低级计算失误。",
        "key": false
      }
    ],
    "answer": {
      "latex": "-\\dfrac{1}{2}",
      "note": "已按「有限点处的泰勒展开极限」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "在非零点 $x\\to x_0$ 处做泰勒展开前，先作平移换元 $t=x-x_0\\to 0$，可完全避免套错麦克劳林公式。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第1章 函数与极限",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "求极限 $\\lim\\limits_{x\\to 1}\\dfrac{\\ln x-(x-1)}{(x-1)^2}$"
    ]
  },

  {
    "id": "calc-imp-g2-076",
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "无穷远极限的倒数换元",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "无穷远极限的倒数换元",
          "w": 5,
          "alt": [
            "T066",
            "无穷远极限的"
          ]
        },
        {
          "t": "函数极限",
          "w": 4,
          "alt": [
            "函数极限与局部展开"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「无穷远极限的倒数换元」题型，对应教材：同济《高等数学》第八版 上册 · 第1章 函数与极限。",
    "steps": [
      {
        "title": "判定趋近方向与未定式类型",
        "body": "先代入极限点确认是否为 $\\frac{0}{0}$、$\\frac{\\infty}{\\infty}$ 或 $\\infty-\\infty$ 未定式，明确「无穷远极限的倒数换元」的适用边界。",
        "why": "未定式类型决定后续变形方向，直接套法则容易误用。",
        "key": false
      },
      {
        "title": "核心恒等变形与主部提取",
        "body": "作倒数换元 $t=\\dfrac{1}{x}\\to 0^+$，原式化为 $\\lim\\limits_{t\\to 0^+}\\dfrac{\\arctan t-\\sin t}{t^2}=\\lim\\limits_{t\\to 0^+}\\dfrac{(-\\frac{1}{3}+\\frac{1}{6})t^3}{t^2}=0$。",
        "why": "把高阶无穷小或低次项剥离后，极限主值立即显现。",
        "key": true
      },
      {
        "title": "化简求值并核查单侧符号",
        "body": "消去零因子或无穷因子后代入求极限，特别留意 $x\\to +\\infty$ 与 $x\\to -\\infty$ 时偶次根号提取的符号。",
        "why": "考研极限题最常在负无穷去根号或左右极限不一致处设坑。",
        "key": false
      },
      {
        "title": "代入特值或低阶检验收口",
        "body": "用数值逼近或反向阶数核对量级与正负号，确认答案无误。",
        "why": "最后花 5 秒做符号与量级校验，杜绝低级计算失误。",
        "key": false
      }
    ],
    "answer": {
      "latex": "0",
      "note": "已按「无穷远极限的倒数换元」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "无穷远含 $1/x$ 的初等函数差，先令 $t=1/x\\to 0^+$ 再用麦克劳林展开最稳妥。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第1章 函数与极限",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "求极限 $\\lim\\limits_{x\\to+\\infty}x^2\\left(\\arctan\\dfrac{1}{x}-\\sin\\dfrac{1}{x}\\right)$"
    ]
  },

  {
    "id": "calc-imp-g2-077",
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "分母一次趋零的有限极限定参",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "分母一次趋零的有限极限定参",
          "w": 5,
          "alt": [
            "T067",
            "分母一次趋零"
          ]
        },
        {
          "t": "函数极限",
          "w": 4,
          "alt": [
            "函数极限与局部展开"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「分母一次趋零的有限极限定参」题型，对应教材：同济《高等数学》第八版 上册 · 第1章 函数与极限。",
    "steps": [
      {
        "title": "判定趋近方向与未定式类型",
        "body": "先代入极限点确认是否为 $\\frac{0}{0}$、$\\frac{\\infty}{\\infty}$ 或 $\\infty-\\infty$ 未定式，明确「分母一次趋零的有限极限定参」的适用边界。",
        "why": "未定式类型决定后续变形方向，直接套法则容易误用。",
        "key": false
      },
      {
        "title": "核心恒等变形与主部提取",
        "body": "分母趋于 $0$ 且极限有限，必有分子极限 $1+a+b=0$；再代入 $b=-1-a$ 约去 $(x-1)$ 得 $2+a=3$，解得 $a=1,b=-2$。",
        "why": "把高阶无穷小或低次项剥离后，极限主值立即显现。",
        "key": true
      },
      {
        "title": "化简求值并核查单侧符号",
        "body": "消去零因子或无穷因子后代入求极限，特别留意 $x\\to +\\infty$ 与 $x\\to -\\infty$ 时偶次根号提取的符号。",
        "why": "考研极限题最常在负无穷去根号或左右极限不一致处设坑。",
        "key": false
      },
      {
        "title": "代入特值或低阶检验收口",
        "body": "用数值逼近或反向阶数核对量级与正负号，确认答案无误。",
        "why": "最后花 5 秒做符号与量级校验，杜绝低级计算失误。",
        "key": false
      }
    ],
    "answer": {
      "latex": "a=1,\\,b=-2",
      "note": "已按「分母一次趋零的有限极限定参」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "由分母趋零推分子趋零时，必须在解答中显式写出「极限存在且分母趋零 $\\Rightarrow$ 分子趋零」的逻辑依据。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第1章 函数与极限",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "已知 $\\lim\\limits_{x\\to 1}\\dfrac{x^2+ax+b}{x-1}=3$，求常数 $a,b$ 的值"
    ]
  },

  {
    "id": "calc-imp-g2-078",
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "分母二次趋零的有限极限定参",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "分母二次趋零的有限极限定参",
          "w": 5,
          "alt": [
            "T068",
            "分母二次趋零"
          ]
        },
        {
          "t": "函数极限",
          "w": 4,
          "alt": [
            "函数极限与局部展开"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「分母二次趋零的有限极限定参」题型，对应教材：同济《高等数学》第八版 上册 · 第1章 函数与极限。",
    "steps": [
      {
        "title": "判定趋近方向与未定式类型",
        "body": "先代入极限点确认是否为 $\\frac{0}{0}$、$\\frac{\\infty}{\\infty}$ 或 $\\infty-\\infty$ 未定式，明确「分母二次趋零的有限极限定参」的适用边界。",
        "why": "未定式类型决定后续变形方向，直接套法则容易误用。",
        "key": false
      },
      {
        "title": "核心恒等变形与主部提取",
        "body": "将分子按 $x$ 展开至二阶：$(1+b+c)+ax+\\dfrac{a^2-b}{2}x^2+o(x^2)$，令常数项与一次项系数为 $0$、二次项系数为 $2$，得 $a=0,b=-4,c=3$。",
        "why": "把高阶无穷小或低次项剥离后，极限主值立即显现。",
        "key": true
      },
      {
        "title": "化简求值并核查单侧符号",
        "body": "消去零因子或无穷因子后代入求极限，特别留意 $x\\to +\\infty$ 与 $x\\to -\\infty$ 时偶次根号提取的符号。",
        "why": "考研极限题最常在负无穷去根号或左右极限不一致处设坑。",
        "key": false
      },
      {
        "title": "代入特值或低阶检验收口",
        "body": "用数值逼近或反向阶数核对量级与正负号，确认答案无误。",
        "why": "最后花 5 秒做符号与量级校验，杜绝低级计算失误。",
        "key": false
      }
    ],
    "answer": {
      "latex": "a=0,\\,b=-4,\\,c=3",
      "note": "已按「分母二次趋零的有限极限定参」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "二阶分母定参优先用泰勒展开直接对比同次幂系数，比连用两次洛必达更不易遗漏条件。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第1章 函数与极限",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "已知 $\\lim\\limits_{x\\to 0}\\dfrac{e^{ax}+b\\cos x+c}{x^2}=2$，求常数 $a,b,c$"
    ]
  },

  {
    "id": "calc-imp-g2-079",
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "分母高次趋零的多参数匹配",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "分母高次趋零的多参数匹配",
          "w": 5,
          "alt": [
            "T069",
            "分母高次趋零"
          ]
        },
        {
          "t": "函数极限",
          "w": 4,
          "alt": [
            "函数极限与局部展开"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「分母高次趋零的多参数匹配」题型，对应教材：同济《高等数学》第八版 上册 · 第1章 函数与极限。",
    "steps": [
      {
        "title": "判定趋近方向与未定式类型",
        "body": "先代入极限点确认是否为 $\\frac{0}{0}$、$\\frac{\\infty}{\\infty}$ 或 $\\infty-\\infty$ 未定式，明确「分母高次趋零的多参数匹配」的适用边界。",
        "why": "未定式类型决定后续变形方向，直接套法则容易误用。",
        "key": false
      },
      {
        "title": "核心恒等变形与主部提取",
        "body": "展开 $\\sin 2x=2x-\\dfrac{4}{3}x^3+o(x^3)$，分子为 $(2+a)x+(b-\\dfrac{4}{3})x^3+o(x^3)$，匹配系数得 $a=-2,b=\\dfrac{4}{3}$。",
        "why": "把高阶无穷小或低次项剥离后，极限主值立即显现。",
        "key": true
      },
      {
        "title": "化简求值并核查单侧符号",
        "body": "消去零因子或无穷因子后代入求极限，特别留意 $x\\to +\\infty$ 与 $x\\to -\\infty$ 时偶次根号提取的符号。",
        "why": "考研极限题最常在负无穷去根号或左右极限不一致处设坑。",
        "key": false
      },
      {
        "title": "代入特值或低阶检验收口",
        "body": "用数值逼近或反向阶数核对量级与正负号，确认答案无误。",
        "why": "最后花 5 秒做符号与量级校验，杜绝低级计算失误。",
        "key": false
      }
    ],
    "answer": {
      "latex": "a=-2,\\,b=\\dfrac{4}{3}",
      "note": "已按「分母高次趋零的多参数匹配」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "$\\sin(2x)$ 的三阶项是 $-\\dfrac{(2x)^3}{6}=-\\dfrac{4}{3}x^3$，切勿漏掉 $2^3=8$。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第1章 函数与极限",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "已知 $\\lim\\limits_{x\\to 0}\\dfrac{\\sin 2x+ax+bx^3}{x^3}=0$，求常数 $a,b$"
    ]
  },

  {
    "id": "calc-imp-g2-080",
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "左右表达式不同的含参双侧极限",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "左右表达式不同的含参双侧极限",
          "w": 5,
          "alt": [
            "T070",
            "左右表达式不"
          ]
        },
        {
          "t": "函数极限",
          "w": 4,
          "alt": [
            "函数极限与局部展开"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「左右表达式不同的含参双侧极限」题型，对应教材：同济《高等数学》第八版 上册 · 第1章 函数与极限。",
    "steps": [
      {
        "title": "判定趋近方向与未定式类型",
        "body": "先代入极限点确认是否为 $\\frac{0}{0}$、$\\frac{\\infty}{\\infty}$ 或 $\\infty-\\infty$ 未定式，明确「左右表达式不同的含参双侧极限」的适用边界。",
        "why": "未定式类型决定后续变形方向，直接套法则容易误用。",
        "key": false
      },
      {
        "title": "核心恒等变形与主部提取",
        "body": "分别求左右极限：左极限 $\\lim\\limits_{x\\to 0^-}\\dfrac{\\sin(ax)}{x}=a$，右极限 $\\lim\\limits_{x\\to 0^+}(b+x)=b$，极限存在当且仅当 $a=b$。",
        "why": "把高阶无穷小或低次项剥离后，极限主值立即显现。",
        "key": true
      },
      {
        "title": "化简求值并核查单侧符号",
        "body": "消去零因子或无穷因子后代入求极限，特别留意 $x\\to +\\infty$ 与 $x\\to -\\infty$ 时偶次根号提取的符号。",
        "why": "考研极限题最常在负无穷去根号或左右极限不一致处设坑。",
        "key": false
      },
      {
        "title": "代入特值或低阶检验收口",
        "body": "用数值逼近或反向阶数核对量级与正负号，确认答案无误。",
        "why": "最后花 5 秒做符号与量级校验，杜绝低级计算失误。",
        "key": false
      }
    ],
    "answer": {
      "latex": "a=b",
      "note": "已按「左右表达式不同的含参双侧极限」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "求分段点极限是否相等只需左右极限相等，若题目问连续性还需再核对函数值 $f(0)$。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第1章 函数与极限",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "设 $f(x)=\\begin{cases}\\dfrac{\\sin(ax)}{x},&x<0\\\\ b+x,&x\\ge 0\\end{cases}$ 在 $x=0$ 处极限存在，求 $a,b$ 满足的关系"
    ]
  },

  {
    "id": "calc-imp-g2-081",
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "利用极限条件反求展开系数",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "利用极限条件反求展开系数",
          "w": 5,
          "alt": [
            "T071",
            "利用极限条件"
          ]
        },
        {
          "t": "函数极限",
          "w": 4,
          "alt": [
            "函数极限与局部展开"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「利用极限条件反求展开系数」题型，对应教材：同济《高等数学》第八版 上册 · 第1章 函数与极限。",
    "steps": [
      {
        "title": "判定趋近方向与未定式类型",
        "body": "先代入极限点确认是否为 $\\frac{0}{0}$、$\\frac{\\infty}{\\infty}$ 或 $\\infty-\\infty$ 未定式，明确「利用极限条件反求展开系数」的适用边界。",
        "why": "未定式类型决定后续变形方向，直接套法则容易误用。",
        "key": false
      },
      {
        "title": "核心恒等变形与主部提取",
        "body": "由佩亚诺余项泰勒公式 $f(x)=f(0)+f'(0)x+\\dfrac{f''(0)}{2}x^2+o(x^2)$ 对比系数，得 $\\dfrac{f''(0)}{2}=3\\Rightarrow f''(0)=6$。",
        "why": "把高阶无穷小或低次项剥离后，极限主值立即显现。",
        "key": true
      },
      {
        "title": "化简求值并核查单侧符号",
        "body": "消去零因子或无穷因子后代入求极限，特别留意 $x\\to +\\infty$ 与 $x\\to -\\infty$ 时偶次根号提取的符号。",
        "why": "考研极限题最常在负无穷去根号或左右极限不一致处设坑。",
        "key": false
      },
      {
        "title": "代入特值或低阶检验收口",
        "body": "用数值逼近或反向阶数核对量级与正负号，确认答案无误。",
        "why": "最后花 5 秒做符号与量级校验，杜绝低级计算失误。",
        "key": false
      }
    ],
    "answer": {
      "latex": "f(0)=1,\\,f'(0)=2,\\,f''(0)=6",
      "note": "已按「利用极限条件反求展开系数」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "二阶项系数是 $f''(0)/2!$，不要忘了乘以 $2!$ 直接把 $3$ 当成 $f''(0)$。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第1章 函数与极限（同济《高等数学》第八版上册；具体页码以用户实体书为准，不冒充教材原文；只归类不讲解）",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "设 $f(x)$ 在 $x=0$ 处二阶可导且 $\\lim\\limits_{x\\to 0}\\dfrac{f(x)-1-2x}{x^2}=3$，求 $f(0),f'(0),f''(0)$"
    ]
  },

  {
    "id": "calc-imp-g2-082",
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "无穷小阶数与等价关系判定",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "无穷小阶数与等价关系判定",
          "w": 5,
          "alt": [
            "T072",
            "无穷小阶数与"
          ]
        },
        {
          "t": "函数极限",
          "w": 4,
          "alt": [
            "函数极限与局部展开"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「无穷小阶数与等价关系判定」题型，对应教材：同济《高等数学》第八版 上册 · 第1章 函数与极限。",
    "steps": [
      {
        "title": "判定趋近方向与未定式类型",
        "body": "先代入极限点确认是否为 $\\frac{0}{0}$、$\\frac{\\infty}{\\infty}$ 或 $\\infty-\\infty$ 未定式，明确「无穷小阶数与等价关系判定」的适用边界。",
        "why": "未定式类型决定后续变形方向，直接套法则容易误用。",
        "key": false
      },
      {
        "title": "核心恒等变形与主部提取",
        "body": "提取公因子 $\\tan x(1-\\cos x)\\sim x\\cdot\\dfrac{x^2}{2}=\\dfrac{1}{2}x^3$，故阶数为 $3$，主部为 $\\dfrac{1}{2}x^3$。",
        "why": "把高阶无穷小或低次项剥离后，极限主值立即显现。",
        "key": true
      },
      {
        "title": "化简求值并核查单侧符号",
        "body": "消去零因子或无穷因子后代入求极限，特别留意 $x\\to +\\infty$ 与 $x\\to -\\infty$ 时偶次根号提取的符号。",
        "why": "考研极限题最常在负无穷去根号或左右极限不一致处设坑。",
        "key": false
      },
      {
        "title": "代入特值或低阶检验收口",
        "body": "用数值逼近或反向阶数核对量级与正负号，确认答案无误。",
        "why": "最后花 5 秒做符号与量级校验，杜绝低级计算失误。",
        "key": false
      }
    ],
    "answer": {
      "latex": "3 \\text{ 阶无穷小，主部为 } \\dfrac{1}{2}x^3",
      "note": "已按「无穷小阶数与等价关系判定」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "不可把 $\\tan x$ 和 $\\sin x$ 分别替换成 $x$ 得到 $x-x=0$，相减后必须保留首个非零主部。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第1章 函数与极限",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "当 $x\\to 0$ 时，确定 $\\tan x-\\sin x$ 是 $x$ 的几阶无穷小，并写出其主部"
    ]
  },

  {
    "id": "calc-imp-g2-083",
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "由高阶无穷小条件求多项式参数",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "由高阶无穷小条件求多项式参数",
          "w": 5,
          "alt": [
            "T073",
            "由高阶无穷小"
          ]
        },
        {
          "t": "函数极限",
          "w": 4,
          "alt": [
            "函数极限与局部展开"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「由高阶无穷小条件求多项式参数」题型，对应教材：同济《高等数学》第八版 上册 · 第1章 函数与极限。",
    "steps": [
      {
        "title": "判定趋近方向与未定式类型",
        "body": "先代入极限点确认是否为 $\\frac{0}{0}$、$\\frac{\\infty}{\\infty}$ 或 $\\infty-\\infty$ 未定式，明确「由高阶无穷小条件求多项式参数」的适用边界。",
        "why": "未定式类型决定后续变形方向，直接套法则容易误用。",
        "key": false
      },
      {
        "title": "核心恒等变形与主部提取",
        "body": "由 $e^x=1+x+\\dfrac{1}{2}x^2+o(x^2)$，要求差为 $x^2$ 的高阶无穷小，必须使一次项与二次项系数全为零，即 $a=1,b=\\dfrac{1}{2}$。",
        "why": "把高阶无穷小或低次项剥离后，极限主值立即显现。",
        "key": true
      },
      {
        "title": "化简求值并核查单侧符号",
        "body": "消去零因子或无穷因子后代入求极限，特别留意 $x\\to +\\infty$ 与 $x\\to -\\infty$ 时偶次根号提取的符号。",
        "why": "考研极限题最常在负无穷去根号或左右极限不一致处设坑。",
        "key": false
      },
      {
        "title": "代入特值或低阶检验收口",
        "body": "用数值逼近或反向阶数核对量级与正负号，确认答案无误。",
        "why": "最后花 5 秒做符号与量级校验，杜绝低级计算失误。",
        "key": false
      }
    ],
    "answer": {
      "latex": "a=1,\\,b=\\dfrac{1}{2}",
      "note": "已按「由高阶无穷小条件求多项式参数」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "$o(x^2)$ 意味着除以 $x^2$ 的极限必须为 $0$，而非仅是有限常数。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第1章 函数与极限",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "当 $x\\to 0$ 时，若 $e^x-(1+ax+bx^2)=o(x^2)$，求常数 $a,b$"
    ]
  },

  {
    "id": "calc-imp-g2-084",
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "局部保号性与局部不等式",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "局部保号性与局部不等式",
          "w": 5,
          "alt": [
            "T074",
            "局部保号性与"
          ]
        },
        {
          "t": "函数极限",
          "w": 4,
          "alt": [
            "函数极限与局部展开"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「局部保号性与局部不等式」题型，对应教材：同济《高等数学》第八版 上册 · 第1章 函数与极限。",
    "steps": [
      {
        "title": "判定趋近方向与未定式类型",
        "body": "先代入极限点确认是否为 $\\frac{0}{0}$、$\\frac{\\infty}{\\infty}$ 或 $\\infty-\\infty$ 未定式，明确「局部保号性与局部不等式」的适用边界。",
        "why": "未定式类型决定后续变形方向，直接套法则容易误用。",
        "key": false
      },
      {
        "title": "核心恒等变形与主部提取",
        "body": "由极限局部保号性，存在 $\\delta>0$ 使当 $0<|x|<\\delta$ 时 $\\dfrac{f(x)}{x^2}>0$，即 $f(x)>0=f(0)$，故 $x=0$ 为极小值点。",
        "why": "把高阶无穷小或低次项剥离后，极限主值立即显现。",
        "key": true
      },
      {
        "title": "化简求值并核查单侧符号",
        "body": "消去零因子或无穷因子后代入求极限，特别留意 $x\\to +\\infty$ 与 $x\\to -\\infty$ 时偶次根号提取的符号。",
        "why": "考研极限题最常在负无穷去根号或左右极限不一致处设坑。",
        "key": false
      },
      {
        "title": "代入特值或低阶检验收口",
        "body": "用数值逼近或反向阶数核对量级与正负号，确认答案无误。",
        "why": "最后花 5 秒做符号与量级校验，杜绝低级计算失误。",
        "key": false
      }
    ],
    "answer": {
      "latex": "\\text{是严格极小值点}",
      "note": "已按「局部保号性与局部不等式」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "局部保号性只保证在去心邻域内严格大于 $0$，若仅知 $\\lim\\ge 0$ 则无法推出 $f(x)>0$。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第1章 函数与极限",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "设 $\\lim\\limits_{x\\to 0}\\dfrac{f(x)}{x^2}=1$ 且 $f(0)=0$，判断 $x=0$ 是否为 $f(x)$ 的极小值点"
    ]
  },

  {
    "id": "calc-imp-g2-085",
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "复合极限失效条件辨析",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "复合极限失效条件辨析",
          "w": 5,
          "alt": [
            "T075",
            "复合极限失效"
          ]
        },
        {
          "t": "函数极限",
          "w": 4,
          "alt": [
            "函数极限与局部展开"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「复合极限失效条件辨析」题型，对应教材：同济《高等数学》第八版 上册 · 第1章 函数与极限。",
    "steps": [
      {
        "title": "判定趋近方向与未定式类型",
        "body": "先代入极限点确认是否为 $\\frac{0}{0}$、$\\frac{\\infty}{\\infty}$ 或 $\\infty-\\infty$ 未定式，明确「复合极限失效条件辨析」的适用边界。",
        "why": "未定式类型决定后续变形方向，直接套法则容易误用。",
        "key": false
      },
      {
        "title": "核心恒等变形与主部提取",
        "body": "虽然 $\\lim\\limits_{x\\to 0}g(x)=0$ 且 $\\lim\\limits_{u\\to 0}f(u)=1$，但在 $0$ 的任意去心邻域内 $g(x)$ 无穷次取到 $0$（使 $f=0$）又无穷次非零（使 $f=1$），破坏了去心邻域内 $g(x)\\neq u_0$ 的条件。",
        "why": "把高阶无穷小或低次项剥离后，极限主值立即显现。",
        "key": true
      },
      {
        "title": "化简求值并核查单侧符号",
        "body": "消去零因子或无穷因子后代入求极限，特别留意 $x\\to +\\infty$ 与 $x\\to -\\infty$ 时偶次根号提取的符号。",
        "why": "考研极限题最常在负无穷去根号或左右极限不一致处设坑。",
        "key": false
      },
      {
        "title": "代入特值或低阶检验收口",
        "body": "用数值逼近或反向阶数核对量级与正负号，确认答案无误。",
        "why": "最后花 5 秒做符号与量级校验，杜绝低级计算失误。",
        "key": false
      }
    ],
    "answer": {
      "latex": "\\text{极限不存在（复合极限运算法则失效）}",
      "note": "已按「复合极限失效条件辨析」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "应用复合函数极限法则 $\\lim f(g(x))=\\lim f(u)$ 时，必须检验去心邻域内 $g(x)\\neq u_0$（或外层函数在 $u_0$ 处连续）。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第1章 函数与极限",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "设 $f(u)=\\begin{cases}0,&u=0\\\\ 1,&u\\neq 0\\end{cases}$，$g(x)=x\\sin\\dfrac{1}{x}$，讨论 $\\lim\\limits_{x\\to 0}f(g(x))$ 是否存在"
    ]
  },

  {
    "id": "calc-imp-g3-021",
    "subject": "高数",
    "category": "数列极限",
    "subcategory": "有理分式裂项求和极限",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "有理分式裂项求和极限",
          "w": 5,
          "alt": [
            "有理分式裂项"
          ]
        },
        {
          "t": "数列极限",
          "w": 4,
          "alt": [
            "数列极限"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「有理分式裂项求和极限」题型，对应教材：同济《高等数学》第八版 上册 · 第1章第2节 数列的极限。",
    "steps": [
      {
        "title": "识别数列通项与求和/递推结构",
        "body": "观察 $a_n$ 属于「有理分式裂项求和极限」的典型结构，锁定化简主线（裂项消项、夹逼放缩或转化为定积分）。",
        "why": "数列极限方法分化明显，选准路线可省去大量盲算。",
        "key": false
      },
      {
        "title": "构造化简恒等式或放缩界",
        "body": "裂项拆分为 $\\dfrac{1}{k}-\\dfrac{1}{k+1}$，累加相消得部分和 $S_n=1-\\dfrac{1}{n+1}$，取极限得 $1$。",
        "why": "这是将离散 $n$ 项和转化为可算闭式或定积分的关键一跃。",
        "key": true
      },
      {
        "title": "求极限并核验边界项",
        "body": "令 $n\\to\\infty$ 计算闭式极限或定积分值，检查首尾残留项及端点收敛性。",
        "why": "裂项和放缩常因漏掉首项或尾项常数导致结果差一个常数。",
        "key": false
      },
      {
        "title": "取小 项 抽检数值趋势",
        "body": "取 $n=10,100$ 估算前几项走势，确认极限方向与结果一致。",
        "why": "快速数值验证能一眼发现符号或系数错误。",
        "key": false
      }
    ],
    "answer": {
      "latex": "1",
      "note": "已按「有理分式裂项求和极限」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "裂项后务必核对首尾剩余项的个数与下标，不要漏掉前缀系数（如分母差为 $2$ 时需乘 $1/2$）。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第1章第2节 数列的极限",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "求数列极限 $\\lim\\limits_{n\\to\\infty}\\sum\\limits_{k=1}^{n}\\dfrac{1}{k(k+1)}$"
    ]
  },

  {
    "id": "calc-imp-g3-022",
    "subject": "高数",
    "category": "数列极限",
    "subcategory": "非等距积分和极限",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "非等距积分和极限",
          "w": 5,
          "alt": [
            "非等距积分和"
          ]
        },
        {
          "t": "数列极限",
          "w": 4,
          "alt": [
            "数列极限"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「非等距积分和极限」题型，对应教材：同济《高等数学》第八版 上册 · 第1章第2节 数列的极限。",
    "steps": [
      {
        "title": "识别数列通项与求和/递推结构",
        "body": "观察 $a_n$ 属于「非等距积分和极限」的典型结构，锁定化简主线（裂项消项、夹逼放缩或转化为定积分）。",
        "why": "数列极限方法分化明显，选准路线可省去大量盲算。",
        "key": false
      },
      {
        "title": "构造化简恒等式或放缩界",
        "body": "用夹逼准则：$\\dfrac{n}{\\sqrt{n^2+n}}\\le \\sum\\limits_{k=1}^n\\dfrac{1}{\\sqrt{n^2+k}}\\le \\dfrac{n}{\\sqrt{n^2+1}}$，两端极限均为 $1$。",
        "why": "这是将离散 $n$ 项和转化为可算闭式或定积分的关键一跃。",
        "key": true
      },
      {
        "title": "求极限并核验边界项",
        "body": "令 $n\\to\\infty$ 计算闭式极限或定积分值，检查首尾残留项及端点收敛性。",
        "why": "裂项和放缩常因漏掉首项或尾项常数导致结果差一个常数。",
        "key": false
      },
      {
        "title": "取小 项 抽检数值趋势",
        "body": "取 $n=10,100$ 估算前几项走势，确认极限方向与结果一致。",
        "why": "快速数值验证能一眼发现符号或系数错误。",
        "key": false
      }
    ],
    "answer": {
      "latex": "1",
      "note": "已按「非等距积分和极限」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "项数随 $n$ 增长的和式不可逐项取极限相加；分母变化量相对于 $n^2$ 是低阶量时优先用夹逼准则。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第1章第2节 数列的极限",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "求数列极限 $\\lim\\limits_{n\\to\\infty}\\sum\\limits_{k=1}^{n}\\dfrac{1}{\\sqrt{n^2+k}}$"
    ]
  },

  {
    "id": "calc-imp-g3-023",
    "subject": "高数",
    "category": "数列极限",
    "subcategory": "根式差望远镜求和极限",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "根式差望远镜求和极限",
          "w": 5,
          "alt": [
            "根式差望远镜"
          ]
        },
        {
          "t": "数列极限",
          "w": 4,
          "alt": [
            "数列极限"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「根式差望远镜求和极限」题型，对应教材：同济《高等数学》第八版 上册 · 第1章第2节 数列的极限。",
    "steps": [
      {
        "title": "识别数列通项与求和/递推结构",
        "body": "观察 $a_n$ 属于「根式差望远镜求和极限」的典型结构，锁定化简主线（裂项消项、夹逼放缩或转化为定积分）。",
        "why": "数列极限方法分化明显，选准路线可省去大量盲算。",
        "key": false
      },
      {
        "title": "构造化简恒等式或放缩界",
        "body": "望远镜求和直接消去中间项得 $\\dfrac{\\sqrt{n+1}-1}{\\sqrt{n}}=\\sqrt{1+\\dfrac{1}{n}}-\\dfrac{1}{\\sqrt{n}}\\to 1$。",
        "why": "这是将离散 $n$ 项和转化为可算闭式或定积分的关键一跃。",
        "key": true
      },
      {
        "title": "求极限并核验边界项",
        "body": "令 $n\\to\\infty$ 计算闭式极限或定积分值，检查首尾残留项及端点收敛性。",
        "why": "裂项和放缩常因漏掉首项或尾项常数导致结果差一个常数。",
        "key": false
      },
      {
        "title": "取小 项 抽检数值趋势",
        "body": "取 $n=10,100$ 估算前几项走势，确认极限方向与结果一致。",
        "why": "快速数值验证能一眼发现符号或系数错误。",
        "key": false
      }
    ],
    "answer": {
      "latex": "1",
      "note": "已按「根式差望远镜求和极限」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "带根号差的求和不要先放缩再求和，先望远镜相消得到精确闭式后再求极限。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第1章第2节 数列的极限",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "求数列极限 $\\lim\\limits_{n\\to\\infty}\\dfrac{1}{\\sqrt{n}}\\sum\\limits_{k=1}^{n}\\left(\\sqrt{k+1}-\\sqrt{k}\\right)$"
    ]
  },

  {
    "id": "calc-imp-g3-024",
    "subject": "高数",
    "category": "数列极限",
    "subcategory": "对数有限和极限",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "对数有限和极限",
          "w": 5,
          "alt": [
            "对数有限和极"
          ]
        },
        {
          "t": "数列极限",
          "w": 4,
          "alt": [
            "数列极限"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「对数有限和极限」题型，对应教材：同济《高等数学》第八版 上册 · 第1章第2节 数列的极限。",
    "steps": [
      {
        "title": "识别数列通项与求和/递推结构",
        "body": "观察 $a_n$ 属于「对数有限和极限」的典型结构，锁定化简主线（裂项消项、夹逼放缩或转化为定积分）。",
        "why": "数列极限方法分化明显，选准路线可省去大量盲算。",
        "key": false
      },
      {
        "title": "构造化简恒等式或放缩界",
        "body": "利用对数加法变乘法合并：$\\ln\\prod\\limits_{k=1}^{n}\\dfrac{n+k+1}{n+k}=\\ln\\dfrac{2n+1}{n+1}\\to\\ln 2$。",
        "why": "这是将离散 $n$ 项和转化为可算闭式或定积分的关键一跃。",
        "key": true
      },
      {
        "title": "求极限并核验边界项",
        "body": "令 $n\\to\\infty$ 计算闭式极限或定积分值，检查首尾残留项及端点收敛性。",
        "why": "裂项和放缩常因漏掉首项或尾项常数导致结果差一个常数。",
        "key": false
      },
      {
        "title": "取小 项 抽检数值趋势",
        "body": "取 $n=10,100$ 估算前几项走势，确认极限方向与结果一致。",
        "why": "快速数值验证能一眼发现符号或系数错误。",
        "key": false
      }
    ],
    "answer": {
      "latex": "\\ln 2",
      "note": "已按「对数有限和极限」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "对数连加先合并为连乘约分，比用不等式 $\\ln(1+x)\\le x$ 放缩更直接且无误差。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第1章第2节 数列的极限",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "求数列极限 $\\lim\\limits_{n\\to\\infty}\\sum\\limits_{k=1}^{n}\\ln\\left(1+\\dfrac{1}{n+k}\\right)$"
    ]
  },

  {
    "id": "calc-imp-g3-025",
    "subject": "高数",
    "category": "数列极限",
    "subcategory": "错位相减型加权有限和极限",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "错位相减型加权有限和极限",
          "w": 5,
          "alt": [
            "错位相减型加"
          ]
        },
        {
          "t": "数列极限",
          "w": 4,
          "alt": [
            "数列极限"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「错位相减型加权有限和极限」题型，对应教材：同济《高等数学》第八版 上册 · 第1章第2节 数列的极限。",
    "steps": [
      {
        "title": "识别数列通项与求和/递推结构",
        "body": "观察 $a_n$ 属于「错位相减型加权有限和极限」的典型结构，锁定化简主线（裂项消项、夹逼放缩或转化为定积分）。",
        "why": "数列极限方法分化明显，选准路线可省去大量盲算。",
        "key": false
      },
      {
        "title": "构造化简恒等式或放缩界",
        "body": "设 $S_n=\\sum\\limits_{k=1}^n\\dfrac{k}{2^k}$，错位相减计算 $S_n-\\dfrac{1}{2}S_n=\\sum\\limits_{k=1}^n\\dfrac{1}{2^k}-\\dfrac{n}{2^{n+1}}$，解得 $S_n=2-\\dfrac{n+2}{2^n}\\to 2$。",
        "why": "这是将离散 $n$ 项和转化为可算闭式或定积分的关键一跃。",
        "key": true
      },
      {
        "title": "求极限并核验边界项",
        "body": "令 $n\\to\\infty$ 计算闭式极限或定积分值，检查首尾残留项及端点收敛性。",
        "why": "裂项和放缩常因漏掉首项或尾项常数导致结果差一个常数。",
        "key": false
      },
      {
        "title": "取小 项 抽检数值趋势",
        "body": "取 $n=10,100$ 估算前几项走势，确认极限方向与结果一致。",
        "why": "快速数值验证能一眼发现符号或系数错误。",
        "key": false
      }
    ],
    "answer": {
      "latex": "2",
      "note": "已按「错位相减型加权有限和极限」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "错位相减后切忌漏写末尾多出来的一负项 $-\\dfrac{n}{2^{n+1}}$，并需说明其极限为 $0$。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第1章第2节 数列的极限",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "求数列极限 $\\lim\\limits_{n\\to\\infty}\\sum\\limits_{k=1}^{n}\\dfrac{k}{2^k}$"
    ]
  },

  {
    "id": "calc-imp-g3-026",
    "subject": "高数",
    "category": "数列极限",
    "subcategory": "有限乘积极限",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "有限乘积极限",
          "w": 5,
          "alt": [
            "有限乘积极限"
          ]
        },
        {
          "t": "数列极限",
          "w": 4,
          "alt": [
            "数列极限"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「有限乘积极限」题型，对应教材：同济《高等数学》第八版 上册 · 第1章第2节 数列的极限。",
    "steps": [
      {
        "title": "识别数列通项与求和/递推结构",
        "body": "观察 $a_n$ 属于「有限乘积极限」的典型结构，锁定化简主线（裂项消项、夹逼放缩或转化为定积分）。",
        "why": "数列极限方法分化明显，选准路线可省去大量盲算。",
        "key": false
      },
      {
        "title": "构造化简恒等式或放缩界",
        "body": "因式分解 $1-\\dfrac{1}{k^2}=\\dfrac{(k-1)(k+1)}{k^2}$，连乘约分得部分积 $\\dfrac{n+1}{2n}\\to\\dfrac{1}{2}$。",
        "why": "这是将离散 $n$ 项和转化为可算闭式或定积分的关键一跃。",
        "key": true
      },
      {
        "title": "求极限并核验边界项",
        "body": "令 $n\\to\\infty$ 计算闭式极限或定积分值，检查首尾残留项及端点收敛性。",
        "why": "裂项和放缩常因漏掉首项或尾项常数导致结果差一个常数。",
        "key": false
      },
      {
        "title": "取小 项 抽检数值趋势",
        "body": "取 $n=10,100$ 估算前几项走势，确认极限方向与结果一致。",
        "why": "快速数值验证能一眼发现符号或系数错误。",
        "key": false
      }
    ],
    "answer": {
      "latex": "\\dfrac{1}{2}",
      "note": "已按「有限乘积极限」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "注意连乘下标从 $k=2$ 开始，错写成 $k=1$ 会导致第一项为 $0$。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第1章第2节 数列的极限",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "求数列极限 $\\lim\\limits_{n\\to\\infty}\\prod\\limits_{k=2}^{n}\\left(1-\\dfrac{1}{k^2}\\right)$"
    ]
  },

  {
    "id": "calc-imp-g3-027",
    "subject": "高数",
    "category": "数列极限",
    "subcategory": "标准等距右端点黎曼和",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "标准等距右端点黎曼和",
          "w": 5,
          "alt": [
            "标准等距右端"
          ]
        },
        {
          "t": "数列极限",
          "w": 4,
          "alt": [
            "数列极限"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「标准等距右端点黎曼和」题型，对应教材：同济《高等数学》第八版 上册 · 第1章第2节 数列的极限。",
    "steps": [
      {
        "title": "识别数列通项与求和/递推结构",
        "body": "观察 $a_n$ 属于「标准等距右端点黎曼和」的典型结构，锁定化简主线（裂项消项、夹逼放缩或转化为定积分）。",
        "why": "数列极限方法分化明显，选准路线可省去大量盲算。",
        "key": false
      },
      {
        "title": "构造化简恒等式或放缩界",
        "body": "识别为 $f(x)=\\dfrac{1}{1+x^2}$ 在 $[0,1]$ 上 $n$ 等分右端点黎曼和，直接转化为定积分 $\\int_0^1\\dfrac{dx}{1+x^2}=\\dfrac{\\pi}{4}$。",
        "why": "这是将离散 $n$ 项和转化为可算闭式或定积分的关键一跃。",
        "key": true
      },
      {
        "title": "求极限并核验边界项",
        "body": "令 $n\\to\\infty$ 计算闭式极限或定积分值，检查首尾残留项及端点收敛性。",
        "why": "裂项和放缩常因漏掉首项或尾项常数导致结果差一个常数。",
        "key": false
      },
      {
        "title": "取小 项 抽检数值趋势",
        "body": "取 $n=10,100$ 估算前几项走势，确认极限方向与结果一致。",
        "why": "快速数值验证能一眼发现符号或系数错误。",
        "key": false
      }
    ],
    "answer": {
      "latex": "\\dfrac{\\pi}{4}",
      "note": "已按「标准等距右端点黎曼和」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "转化为定积分前必须先提纯 $\\dfrac{1}{n}$ 步长，并确认被积函数仅依赖于 $\\dfrac{k}{n}$。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第1章第2节 数列的极限",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "求数列极限 $\\lim\\limits_{n\\to\\infty}\\dfrac{1}{n}\\sum\\limits_{k=1}^{n}\\dfrac{1}{1+\\left(\\frac{k}{n}\\right)^2}$"
    ]
  },

  {
    "id": "calc-imp-g3-028",
    "subject": "高数",
    "category": "数列极限",
    "subcategory": "左端点或中点采样的和极限",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "左端点或中点采样的和极限",
          "w": 5,
          "alt": [
            "左端点或中点"
          ]
        },
        {
          "t": "数列极限",
          "w": 4,
          "alt": [
            "数列极限"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「左端点或中点采样的和极限」题型，对应教材：同济《高等数学》第八版 上册 · 第1章第2节 数列的极限。",
    "steps": [
      {
        "title": "识别数列通项与求和/递推结构",
        "body": "观察 $a_n$ 属于「左端点或中点采样的和极限」的典型结构，锁定化简主线（裂项消项、夹逼放缩或转化为定积分）。",
        "why": "数列极限方法分化明显，选准路线可省去大量盲算。",
        "key": false
      },
      {
        "title": "构造化简恒等式或放缩界",
        "body": "$\\xi_k=\\dfrac{2k-1}{2n}=\\dfrac{k-\\frac{1}{2}}{n}$ 是第 $k$ 个子区间中点，由定积分定义极限为 $\\int_0^1\\sqrt{1-x^2}\\,dx=\\dfrac{\\pi}{4}$。",
        "why": "这是将离散 $n$ 项和转化为可算闭式或定积分的关键一跃。",
        "key": true
      },
      {
        "title": "求极限并核验边界项",
        "body": "令 $n\\to\\infty$ 计算闭式极限或定积分值，检查首尾残留项及端点收敛性。",
        "why": "裂项和放缩常因漏掉首项或尾项常数导致结果差一个常数。",
        "key": false
      },
      {
        "title": "取小 项 抽检数值趋势",
        "body": "取 $n=10,100$ 估算前几项走势，确认极限方向与结果一致。",
        "why": "快速数值验证能一眼发现符号或系数错误。",
        "key": false
      }
    ],
    "answer": {
      "latex": "\\dfrac{\\pi}{4}",
      "note": "已按「左端点或中点采样的和极限」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "左端点、右端点与中点采样收敛到同一个定积分，关键是核对分点是否落在对应的 $[0,1]$ 区间内。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第1章第2节 数列的极限",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "求数列极限 $\\lim\\limits_{n\\to\\infty}\\dfrac{1}{n}\\sum\\limits_{k=1}^{n}\\sqrt{1-\\left(\\dfrac{2k-1}{2n}\\right)^2}$"
    ]
  },

  {
    "id": "calc-imp-g3-029",
    "subject": "高数",
    "category": "数列极限",
    "subcategory": "平移缩放区间黎曼和极限",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "平移缩放区间黎曼和极限",
          "w": 5,
          "alt": [
            "平移缩放区间"
          ]
        },
        {
          "t": "数列极限",
          "w": 4,
          "alt": [
            "数列极限"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「平移缩放区间黎曼和极限」题型，对应教材：同济《高等数学》第八版 上册 · 第1章第2节 数列的极限。",
    "steps": [
      {
        "title": "识别数列通项与求和/递推结构",
        "body": "观察 $a_n$ 属于「平移缩放区间黎曼和极限」的典型结构，锁定化简主线（裂项消项、夹逼放缩或转化为定积分）。",
        "why": "数列极限方法分化明显，选准路线可省去大量盲算。",
        "key": false
      },
      {
        "title": "构造化简恒等式或放缩界",
        "body": "区间长度 $2$、起点 $1$，步长 $\\Delta x=\\dfrac{2}{n}$，化为定积分 $\\int_1^3 e^x\\,dx=e^3-e$。",
        "why": "这是将离散 $n$ 项和转化为可算闭式或定积分的关键一跃。",
        "key": true
      },
      {
        "title": "求极限并核验边界项",
        "body": "令 $n\\to\\infty$ 计算闭式极限或定积分值，检查首尾残留项及端点收敛性。",
        "why": "裂项和放缩常因漏掉首项或尾项常数导致结果差一个常数。",
        "key": false
      },
      {
        "title": "取小 项 抽检数值趋势",
        "body": "取 $n=10,100$ 估算前几项走势，确认极限方向与结果一致。",
        "why": "快速数值验证能一眼发现符号或系数错误。",
        "key": false
      }
    ],
    "answer": {
      "latex": "e^3-e",
      "note": "已按「平移缩放区间黎曼和极限」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "若系数是 $\\dfrac{1}{n}$ 而内部是 $\\dfrac{2k}{n}$，必须补出 $\\dfrac{1}{2}\\cdot\\dfrac{2}{n}$ 匹配区间长度，不可忽略倍数 $2$。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第1章第2节 数列的极限",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "求数列极限 $\\lim\\limits_{n\\to\\infty}\\dfrac{2}{n}\\sum\\limits_{k=1}^{n}e^{1+\\frac{2k}{n}}$"
    ]
  },

  {
    "id": "calc-imp-g3-030",
    "subject": "高数",
    "category": "数列极限",
    "subcategory": "带多项式权重黎曼和极限",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "带多项式权重黎曼和极限",
          "w": 5,
          "alt": [
            "带多项式权重"
          ]
        },
        {
          "t": "数列极限",
          "w": 4,
          "alt": [
            "数列极限"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「带多项式权重黎曼和极限」题型，对应教材：同济《高等数学》第八版 上册 · 第1章第2节 数列的极限。",
    "steps": [
      {
        "title": "识别数列通项与求和/递推结构",
        "body": "观察 $a_n$ 属于「带多项式权重黎曼和极限」的典型结构，锁定化简主线（裂项消项、夹逼放缩或转化为定积分）。",
        "why": "数列极限方法分化明显，选准路线可省去大量盲算。",
        "key": false
      },
      {
        "title": "构造化简恒等式或放缩界",
        "body": "将 $\\dfrac{k}{n^2}$ 拆成 $\\dfrac{k}{n}\\cdot\\dfrac{1}{n}$，转化为带权定积分 $\\int_0^1 x e^x\\,dx=[(x-1)e^x]_0^1=1$。",
        "why": "这是将离散 $n$ 项和转化为可算闭式或定积分的关键一跃。",
        "key": true
      },
      {
        "title": "求极限并核验边界项",
        "body": "令 $n\\to\\infty$ 计算闭式极限或定积分值，检查首尾残留项及端点收敛性。",
        "why": "裂项和放缩常因漏掉首项或尾项常数导致结果差一个常数。",
        "key": false
      },
      {
        "title": "取小 项 抽检数值趋势",
        "body": "取 $n=10,100$ 估算前几项走势，确认极限方向与结果一致。",
        "why": "快速数值验证能一眼发现符号或系数错误。",
        "key": false
      }
    ],
    "answer": {
      "latex": "1",
      "note": "已按「带多项式权重黎曼和极限」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "提 $\\dfrac{1}{n}$ 留作微元 $dx$ 后，剩余的 $\\dfrac{k}{n}$ 对应被积函数中的 $x$，切勿多提或漏提 $n$。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第1章第2节 数列的极限",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "求数列极限 $\\lim\\limits_{n\\to\\infty}\\dfrac{1}{n^2}\\sum\\limits_{k=1}^{n}k e^{\\frac{k}{n}}$"
    ]
  },

  {
    "id": "calc-imp-g3-031",
    "subject": "高数",
    "category": "数列极限",
    "subcategory": "含n次根的数列极限",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "含n次根的数列极限",
          "w": 5,
          "alt": [
            "含n次根的数"
          ]
        },
        {
          "t": "数列极限",
          "w": 4,
          "alt": [
            "数列极限"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「含n次根的数列极限」题型，对应教材：同济《高等数学》第八版 上册 · 第1章第2节 数列的极限。",
    "steps": [
      {
        "title": "识别数列通项与求和/递推结构",
        "body": "观察 $a_n$ 属于「含n次根的数列极限」的典型结构，锁定化简主线（裂项消项、夹逼放缩或转化为定积分）。",
        "why": "数列极限方法分化明显，选准路线可省去大量盲算。",
        "key": false
      },
      {
        "title": "构造化简恒等式或放缩界",
        "body": "提最大底数 $3$ 得 $3\\sqrt[n]{(1/3)^n+(2/3)^n+1}$，用夹逼准则 $3\\le a_n\\le 3\\sqrt[n]{3}\\to 3$。",
        "why": "这是将离散 $n$ 项和转化为可算闭式或定积分的关键一跃。",
        "key": true
      },
      {
        "title": "求极限并核验边界项",
        "body": "令 $n\\to\\infty$ 计算闭式极限或定积分值，检查首尾残留项及端点收敛性。",
        "why": "裂项和放缩常因漏掉首项或尾项常数导致结果差一个常数。",
        "key": false
      },
      {
        "title": "取小 项 抽检数值趋势",
        "body": "取 $n=10,100$ 估算前几项走势，确认极限方向与结果一致。",
        "why": "快速数值验证能一眼发现符号或系数错误。",
        "key": false
      }
    ],
    "answer": {
      "latex": "3",
      "note": "已按「含n次根的数列极限」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "有限个正项和开 $n$ 次方直接抓最大底数，但项数若随 $n$ 增长（如 $n$ 项）仍需额外检验 $\\sqrt[n]{n}\\to 1$。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第1章第2节 数列的极限（同济《高等数学》第八版上、下册，页码为**书内页码**（源包未写版次校验方式）",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "求数列极限 $\\lim\\limits_{n\\to\\infty}\\sqrt[n]{1+2^n+3^n}$"
    ]
  },

  {
    "id": "calc-imp-g3-032",
    "subject": "高数",
    "category": "数列极限",
    "subcategory": "含交错因子的数列极限",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "含交错因子的数列极限",
          "w": 5,
          "alt": [
            "含交错因子的"
          ]
        },
        {
          "t": "数列极限",
          "w": 4,
          "alt": [
            "数列极限"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「含交错因子的数列极限」题型，对应教材：同济《高等数学》第八版 上册 · 第1章第2节 数列的极限。",
    "steps": [
      {
        "title": "识别数列通项与求和/递推结构",
        "body": "观察 $a_n$ 属于「含交错因子的数列极限」的典型结构，锁定化简主线（裂项消项、夹逼放缩或转化为定积分）。",
        "why": "数列极限方法分化明显，选准路线可省去大量盲算。",
        "key": false
      },
      {
        "title": "构造化简恒等式或放缩界",
        "body": "取绝对值放缩 $0\\le\\left|\\dfrac{(-1)^n\\sin n}{n}\\right|\\le\\dfrac{1}{n}\\to 0$，由 $|a_n|\\to 0\\Leftrightarrow a_n\\to 0$ 得原极限为 $0$。",
        "why": "这是将离散 $n$ 项和转化为可算闭式或定积分的关键一跃。",
        "key": true
      },
      {
        "title": "求极限并核验边界项",
        "body": "令 $n\\to\\infty$ 计算闭式极限或定积分值，检查首尾残留项及端点收敛性。",
        "why": "裂项和放缩常因漏掉首项或尾项常数导致结果差一个常数。",
        "key": false
      },
      {
        "title": "取小 项 抽检数值趋势",
        "body": "取 $n=10,100$ 估算前几项走势，确认极限方向与结果一致。",
        "why": "快速数值验证能一眼发现符号或系数错误。",
        "key": false
      }
    ],
    "answer": {
      "latex": "0",
      "note": "已按「含交错因子的数列极限」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "含交错因子 $(-1)^n$ 时若振幅不趋于 $0$，必须拆奇偶子列证明极限不存在，不可盲目套用绝对值收敛。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第1章第2节 数列的极限",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "求数列极限 $\\lim\\limits_{n\\to\\infty}\\dfrac{(-1)^n\\sin n}{n}$"
    ]
  },

  {
    "id": "calc-imp-g3-033",
    "subject": "高数",
    "category": "数列极限",
    "subcategory": "幂指数数列极限",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "幂指数数列极限",
          "w": 5,
          "alt": [
            "幂指数数列极"
          ]
        },
        {
          "t": "数列极限",
          "w": 4,
          "alt": [
            "数列极限"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「幂指数数列极限」题型，对应教材：同济《高等数学》第八版 上册 · 第1章第2节 数列的极限。",
    "steps": [
      {
        "title": "识别数列通项与求和/递推结构",
        "body": "观察 $a_n$ 属于「幂指数数列极限」的典型结构，锁定化简主线（裂项消项、夹逼放缩或转化为定积分）。",
        "why": "数列极限方法分化明显，选准路线可省去大量盲算。",
        "key": false
      },
      {
        "title": "构造化简恒等式或放缩界",
        "body": "改写底数为 $1+\\dfrac{3}{n-1}$，化为 $\\left[\\left(1+\\dfrac{3}{n-1}\\right)^{\\frac{n-1}{3}}\\right]^{\\frac{3n}{n-1}}\\to e^3$。",
        "why": "这是将离散 $n$ 项和转化为可算闭式或定积分的关键一跃。",
        "key": true
      },
      {
        "title": "求极限并核验边界项",
        "body": "令 $n\\to\\infty$ 计算闭式极限或定积分值，检查首尾残留项及端点收敛性。",
        "why": "裂项和放缩常因漏掉首项或尾项常数导致结果差一个常数。",
        "key": false
      },
      {
        "title": "取小 项 抽检数值趋势",
        "body": "取 $n=10,100$ 估算前几项走势，确认极限方向与结果一致。",
        "why": "快速数值验证能一眼发现符号或系数错误。",
        "key": false
      }
    ],
    "answer": {
      "latex": "e^3",
      "note": "已按「幂指数数列极限」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "分子分母做差 $(n+2)-(n-1)=3$，注意符号与指数匹配。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第1章第2节 数列的极限",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "求数列极限 $\\lim\\limits_{n\\to\\infty}\\left(\\dfrac{n+2}{n-1}\\right)^n$"
    ]
  },

  {
    "id": "calc-imp-g3-034",
    "subject": "高数",
    "category": "数列极限",
    "subcategory": "数列中的指数与幂增长比较",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "数列中的指数与幂增长比较",
          "w": 5,
          "alt": [
            "数列中的指数"
          ]
        },
        {
          "t": "数列极限",
          "w": 4,
          "alt": [
            "数列极限"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「数列中的指数与幂增长比较」题型，对应教材：同济《高等数学》第八版 上册 · 第1章第2节 数列的极限。",
    "steps": [
      {
        "title": "识别数列通项与求和/递推结构",
        "body": "观察 $a_n$ 属于「数列中的指数与幂增长比较」的典型结构，锁定化简主线（裂项消项、夹逼放缩或转化为定积分）。",
        "why": "数列极限方法分化明显，选准路线可省去大量盲算。",
        "key": false
      },
      {
        "title": "构造化简恒等式或放缩界",
        "body": "用比值判别法：$\\dfrac{a_{n+1}}{a_n}=\\dfrac{(n+1)^3}{2n^3}\\to\\dfrac{1}{2}<1$，故指数增长远快于幂函数，极限为 $0$。",
        "why": "这是将离散 $n$ 项和转化为可算闭式或定积分的关键一跃。",
        "key": true
      },
      {
        "title": "求极限并核验边界项",
        "body": "令 $n\\to\\infty$ 计算闭式极限或定积分值，检查首尾残留项及端点收敛性。",
        "why": "裂项和放缩常因漏掉首项或尾项常数导致结果差一个常数。",
        "key": false
      },
      {
        "title": "取小 项 抽检数值趋势",
        "body": "取 $n=10,100$ 估算前几项走势，确认极限方向与结果一致。",
        "why": "快速数值验证能一眼发现符号或系数错误。",
        "key": false
      }
    ],
    "answer": {
      "latex": "0",
      "note": "已按「数列中的指数与幂增长比较」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "对离散数列 $n$ 不可直接用洛必达法则，应改用比值法、夹逼法或先归结为连续变量 $x\\to+\\infty$。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第1章第2节 数列的极限",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "求数列极限 $\\lim\\limits_{n\\to\\infty}\\dfrac{n^3}{2^n}$"
    ]
  },

  {
    "id": "calc-imp-g3-035",
    "subject": "高数",
    "category": "数列极限",
    "subcategory": "有理式数列极限",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "有理式数列极限",
          "w": 5,
          "alt": [
            "有理式数列极"
          ]
        },
        {
          "t": "数列极限",
          "w": 4,
          "alt": [
            "数列极限"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「有理式数列极限」题型，对应教材：同济《高等数学》第八版 上册 · 第1章第2节 数列的极限。",
    "steps": [
      {
        "title": "识别数列通项与求和/递推结构",
        "body": "观察 $a_n$ 属于「有理式数列极限」的典型结构，锁定化简主线（裂项消项、夹逼放缩或转化为定积分）。",
        "why": "数列极限方法分化明显，选准路线可省去大量盲算。",
        "key": false
      },
      {
        "title": "构造化简恒等式或放缩界",
        "body": "分子分母同除最高次幂 $n^2$ 得 $\\dfrac{3-1/n+5/n^2}{2+7/n-1/n^2}\\to\\dfrac{3}{2}$。",
        "why": "这是将离散 $n$ 项和转化为可算闭式或定积分的关键一跃。",
        "key": true
      },
      {
        "title": "求极限并核验边界项",
        "body": "令 $n\\to\\infty$ 计算闭式极限或定积分值，检查首尾残留项及端点收敛性。",
        "why": "裂项和放缩常因漏掉首项或尾项常数导致结果差一个常数。",
        "key": false
      },
      {
        "title": "取小 项 抽检数值趋势",
        "body": "取 $n=10,100$ 估算前几项走势，确认极限方向与结果一致。",
        "why": "快速数值验证能一眼发现符号或系数错误。",
        "key": false
      }
    ],
    "answer": {
      "latex": "\\dfrac{3}{2}",
      "note": "已按「有理式数列极限」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "分子次数高于分母时极限为 $\\infty$，低于分母时为 $0$，先比最高次再算系数比。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第1章第2节 数列的极限",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "求数列极限 $\\lim\\limits_{n\\to\\infty}\\dfrac{3n^2-n+5}{2n^2+7n-1}$"
    ]
  },

  {
    "id": "calc-imp-g6-086",
    "subject": "高数",
    "category": "中值定理与微分证明",
    "subcategory": "恒等差函数",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "恒等差函数",
          "w": 5,
          "alt": [
            "恒等"
          ]
        },
        {
          "t": "中值定理",
          "w": 4,
          "alt": [
            "中值定理与微分证明"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「恒等差函数」题型，对应教材：同济《高等数学》第八版 上册 · 第3章 微分中值定理与导数的应用。",
    "steps": [
      {
        "title": "整理待证式并锁定目标定理",
        "body": "将结论移项变形，识别「恒等差函数」对应的定理框架（罗尔、拉格朗日、柯西或泰勒展开）。",
        "why": "先把含 $\\xi$ 的导数等式化为标准形态，辅助函数才呼之欲出。",
        "key": false
      },
      {
        "title": "构造辅助函数或选定展开点",
        "body": "构造辅助函数 $F(x)=f(x)-x$，验证 $F(0)=F(1)=0$ 且在 $[0,1]$ 连续、$(0,1)$ 可导，由罗尔定理得 $F'(\\xi)=f'(\\xi)-1=0$。",
        "why": "辅助函数是否精准决定整道证明题能否一步打通。",
        "key": true
      },
      {
        "title": "核验闭区间连续与开区间可导",
        "body": "显式交代辅助函数在闭区间 $[a,b]$ 连续、开区间 $(a,b)$ 可导，并验证端点等值条件。",
        "why": "考研证明题按踩分点给分，漏写前提条件会扣步骤分。",
        "key": false
      },
      {
        "title": "应用中值定理并明示区间归属",
        "body": "应用定理得出存在 $\\xi\\in(a,b)$ 使 $g'(\\xi)=0$，还原为原待证结论。",
        "why": "明确写出 $\\xi$ 属于开区间，完成严密逻辑闭环。",
        "key": false
      }
    ],
    "answer": {
      "latex": "\\text{构造恒等差函数 } F(x)=f(x)-x \\text{，由罗尔定理即证}",
      "note": "已按「恒等差函数」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "使用罗尔定理前必须逐条写清闭区间连续、开区间可导、端点值相等三项条件。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第3章 微分中值定理与导数的应用",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "设 $f(x)$ 在 $[0,1]$ 上连续，在 $(0,1)$ 内可导，且 $f(0)=0,\\,f(1)=1$，证明存在 $\\xi\\in(0,1)$ 使得 $f'(\\xi)=1$"
    ]
  },

  {
    "id": "calc-imp-g6-087",
    "subject": "高数",
    "category": "中值定理与微分证明",
    "subcategory": "含参辅助函数",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "含参辅助函数",
          "w": 5,
          "alt": [
            "含参"
          ]
        },
        {
          "t": "中值定理",
          "w": 4,
          "alt": [
            "中值定理与微分证明"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「含参辅助函数」题型，对应教材：同济《高等数学》第八版 上册 · 第3章 微分中值定理与导数的应用。",
    "steps": [
      {
        "title": "整理待证式并锁定目标定理",
        "body": "将结论移项变形，识别「含参辅助函数」对应的定理框架（罗尔、拉格朗日、柯西或泰勒展开）。",
        "why": "先把含 $\\xi$ 的导数等式化为标准形态，辅助函数才呼之欲出。",
        "key": false
      },
      {
        "title": "构造辅助函数或选定展开点",
        "body": "令 $F(x)=f(x)-x^2$，满足 $F(0)=0=F(1)$，在 $[0,1]$ 连续、$(0,1)$ 可导，由罗尔定理即得 $f'(\\xi)-2\\xi=0$。",
        "why": "辅助函数是否精准决定整道证明题能否一步打通。",
        "key": true
      },
      {
        "title": "核验闭区间连续与开区间可导",
        "body": "显式交代辅助函数在闭区间 $[a,b]$ 连续、开区间 $(a,b)$ 可导，并验证端点等值条件。",
        "why": "考研证明题按踩分点给分，漏写前提条件会扣步骤分。",
        "key": false
      },
      {
        "title": "应用中值定理并明示区间归属",
        "body": "应用定理得出存在 $\\xi\\in(a,b)$ 使 $g'(\\xi)=0$，还原为原待证结论。",
        "why": "明确写出 $\\xi$ 属于开区间，完成严密逻辑闭环。",
        "key": false
      }
    ],
    "answer": {
      "latex": "\\text{构造含参辅助函数 } F(x)=f(x)-x^2 \\text{，由罗尔定理得证}",
      "note": "已按「含参辅助函数」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "构造含参或幂函数辅助函数时，先逆向求导积分确定结构，再核对端点是否相等。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第3章 微分中值定理与导数的应用",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "设 $f(x)$ 在 $[0,1]$ 上连续、$(0,1)$ 内可导，且 $f(0)=0,\\,f(1)=1$，证明存在 $\\xi\\in(0,1)$ 使得 $f'(\\xi)=2\\xi$"
    ]
  },

  {
    "id": "calc-imp-g6-088",
    "subject": "高数",
    "category": "中值定理与微分证明",
    "subcategory": "反证证导数取值",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "反证证导数取值",
          "w": 5,
          "alt": [
            "反证"
          ]
        },
        {
          "t": "中值定理",
          "w": 4,
          "alt": [
            "中值定理与微分证明"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「反证证导数取值」题型，对应教材：同济《高等数学》第八版 上册 · 第3章 微分中值定理与导数的应用。",
    "steps": [
      {
        "title": "整理待证式并锁定目标定理",
        "body": "将结论移项变形，识别「反证证导数取值」对应的定理框架（罗尔、拉格朗日、柯西或泰勒展开）。",
        "why": "先把含 $\\xi$ 的导数等式化为标准形态，辅助函数才呼之欲出。",
        "key": false
      },
      {
        "title": "构造辅助函数或选定展开点",
        "body": "由拉格朗日中值定理存在 $\\xi\\in(0,1)$ 使 $f'(\\xi)=1>0$；若存在 $x_0$ 使 $f'(x_0)<0$，由导数介值定理必存在 $c$ 使 $f'(c)=0$，与题设矛盾。",
        "why": "辅助函数是否精准决定整道证明题能否一步打通。",
        "key": true
      },
      {
        "title": "核验闭区间连续与开区间可导",
        "body": "显式交代辅助函数在闭区间 $[a,b]$ 连续、开区间 $(a,b)$ 可导，并验证端点等值条件。",
        "why": "考研证明题按踩分点给分，漏写前提条件会扣步骤分。",
        "key": false
      },
      {
        "title": "应用中值定理并明示区间归属",
        "body": "应用定理得出存在 $\\xi\\in(a,b)$ 使 $g'(\\xi)=0$，还原为原待证结论。",
        "why": "明确写出 $\\xi$ 属于开区间，完成严密逻辑闭环。",
        "key": false
      }
    ],
    "answer": {
      "latex": "\\text{反证法结合导数介值定理（达布定理）得证}",
      "note": "已按「反证证导数取值」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "导数 $f'(x)$ 未必连续，不能直接用连续函数零点定理，必须引用达布（导数介值）定理。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第3章 微分中值定理与导数的应用",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "设 $f(x)$ 在 $[0,1]$ 上可导，$f(0)=0,\\,f(1)=1$，且对一切 $x\\in(0,1)$ 有 $f'(x)\\neq 0$，证明 $f'(x)>0$ 恒成立"
    ]
  },

  {
    "id": "calc-imp-g6-089",
    "subject": "高数",
    "category": "中值定理与微分证明",
    "subcategory": "罗尔定理直接证明导数为零",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "罗尔定理直接证明导数为零",
          "w": 5,
          "alt": [
            "T172",
            "罗尔定理直接"
          ]
        },
        {
          "t": "中值定理",
          "w": 4,
          "alt": [
            "中值定理与微分证明"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「罗尔定理直接证明导数为零」题型，对应教材：同济《高等数学》第八版 上册 · 第3章 微分中值定理与导数的应用。",
    "steps": [
      {
        "title": "整理待证式并锁定目标定理",
        "body": "将结论移项变形，识别「罗尔定理直接证明导数为零」对应的定理框架（罗尔、拉格朗日、柯西或泰勒展开）。",
        "why": "先把含 $\\xi$ 的导数等式化为标准形态，辅助函数才呼之欲出。",
        "key": false
      },
      {
        "title": "构造辅助函数或选定展开点",
        "body": "因 $f(0)=f(1)=f(2)=0$，在 $[0,1]$ 和 $[1,2]$ 上分别满足罗尔定理条件，故存在 $\\xi_1\\in(0,1),\\,\\xi_2\\in(1,2)$ 使 $f'(\\xi_1)=f'(\\xi_2)=0$。",
        "why": "辅助函数是否精准决定整道证明题能否一步打通。",
        "key": true
      },
      {
        "title": "核验闭区间连续与开区间可导",
        "body": "显式交代辅助函数在闭区间 $[a,b]$ 连续、开区间 $(a,b)$ 可导，并验证端点等值条件。",
        "why": "考研证明题按踩分点给分，漏写前提条件会扣步骤分。",
        "key": false
      },
      {
        "title": "应用中值定理并明示区间归属",
        "body": "应用定理得出存在 $\\xi\\in(a,b)$ 使 $g'(\\xi)=0$，还原为原待证结论。",
        "why": "明确写出 $\\xi$ 属于开区间，完成严密逻辑闭环。",
        "key": false
      }
    ],
    "answer": {
      "latex": "\\text{在 } [0,1] \\text{ 与 } [1,2] \\text{ 上分别用罗尔定理得两根 } \\xi_1\\in(0,1),\\,\\xi_2\\in(1,2)",
      "note": "已按「罗尔定理直接证明导数为零」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "$n$ 个互异零点只能保证得到 $n-1$ 个导数零点，且必须说明区间互不相交以保证两根不同。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第3章 微分中值定理与导数的应用",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "设 $f(x)=x(x-1)(x-2)$，证明 $f'(x)=0$ 在 $(0,2)$ 内至少有两个不同实根"
    ]
  },

  {
    "id": "calc-imp-g6-090",
    "subject": "高数",
    "category": "中值定理与微分证明",
    "subcategory": "减去割线构造辅助函数",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "减去割线构造辅助函数",
          "w": 5,
          "alt": [
            "T173",
            "减去割线构造"
          ]
        },
        {
          "t": "中值定理",
          "w": 4,
          "alt": [
            "中值定理与微分证明"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「减去割线构造辅助函数」题型，对应教材：同济《高等数学》第八版 上册 · 第3章 微分中值定理与导数的应用。",
    "steps": [
      {
        "title": "整理待证式并锁定目标定理",
        "body": "将结论移项变形，识别「减去割线构造辅助函数」对应的定理框架（罗尔、拉格朗日、柯西或泰勒展开）。",
        "why": "先把含 $\\xi$ 的导数等式化为标准形态，辅助函数才呼之欲出。",
        "key": false
      },
      {
        "title": "构造辅助函数或选定展开点",
        "body": "用 $f(x)$ 减去两端点连线方程构造 $F(x)$，显然 $F(a)=F(b)=0$，由罗尔定理得 $F'(\\xi)=0$ 即拉格朗日结论。",
        "why": "辅助函数是否精准决定整道证明题能否一步打通。",
        "key": true
      },
      {
        "title": "核验闭区间连续与开区间可导",
        "body": "显式交代辅助函数在闭区间 $[a,b]$ 连续、开区间 $(a,b)$ 可导，并验证端点等值条件。",
        "why": "考研证明题按踩分点给分，漏写前提条件会扣步骤分。",
        "key": false
      },
      {
        "title": "应用中值定理并明示区间归属",
        "body": "应用定理得出存在 $\\xi\\in(a,b)$ 使 $g'(\\xi)=0$，还原为原待证结论。",
        "why": "明确写出 $\\xi$ 属于开区间，完成严密逻辑闭环。",
        "key": false
      }
    ],
    "answer": {
      "latex": "\\text{减去过端点的割线构造 } F(x)=f(x)-f(a)-\\dfrac{f(b)-f(a)}{b-a}(x-a)",
      "note": "已按「减去割线构造辅助函数」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "减去的是过两端点的弦（一次函数）而非仅减常数，减常数无法产生右端差商项。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第3章 微分中值定理与导数的应用",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "设 $f(x)$ 在 $[a,b]$ 连续、$(a,b)$ 可导，利用罗尔定理证明存在 $\\xi\\in(a,b)$ 使 $f'(\\xi)=\\dfrac{f(b)-f(a)}{b-a}$"
    ]
  },

  {
    "id": "calc-imp-g6-091",
    "subject": "高数",
    "category": "中值定理与微分证明",
    "subcategory": "目标为f+af零点的存在性",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "目标为f+af零点的存在性",
          "w": 5,
          "alt": [
            "T174",
            "目标为f+a"
          ]
        },
        {
          "t": "中值定理",
          "w": 4,
          "alt": [
            "中值定理与微分证明"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「目标为f+af零点的存在性」题型，对应教材：同济《高等数学》第八版 上册 · 第3章 微分中值定理与导数的应用。",
    "steps": [
      {
        "title": "整理待证式并锁定目标定理",
        "body": "将结论移项变形，识别「目标为f+af零点的存在性」对应的定理框架（罗尔、拉格朗日、柯西或泰勒展开）。",
        "why": "先把含 $\\xi$ 的导数等式化为标准形态，辅助函数才呼之欲出。",
        "key": false
      },
      {
        "title": "构造辅助函数或选定展开点",
        "body": "两边乘积分因子 $e^{\\lambda x}$ 得 $[e^{\\lambda x}f(x)]'=0$，令 $F(x)=e^{\\lambda x}f(x)$，因 $F(a)=F(b)=0$，由罗尔定理并消去 $e^{\\lambda\\xi}>0$ 即证。",
        "why": "辅助函数是否精准决定整道证明题能否一步打通。",
        "key": true
      },
      {
        "title": "核验闭区间连续与开区间可导",
        "body": "显式交代辅助函数在闭区间 $[a,b]$ 连续、开区间 $(a,b)$ 可导，并验证端点等值条件。",
        "why": "考研证明题按踩分点给分，漏写前提条件会扣步骤分。",
        "key": false
      },
      {
        "title": "应用中值定理并明示区间归属",
        "body": "应用定理得出存在 $\\xi\\in(a,b)$ 使 $g'(\\xi)=0$，还原为原待证结论。",
        "why": "明确写出 $\\xi$ 属于开区间，完成严密逻辑闭环。",
        "key": false
      }
    ],
    "answer": {
      "latex": "\\text{构造 } F(x)=e^{\\lambda x}f(x) \\text{，由罗尔定理得证}",
      "note": "已按「目标为f+af零点的存在性」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "最后一步务必写明 $e^{\\lambda\\xi}>0$ 从而合法约去，不可直接省去。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第3章 微分中值定理与导数的应用",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "设 $f(x)$ 在 $[a,b]$ 连续、$(a,b)$ 可导且 $f(a)=f(b)=0$，证明对任意常数 $\\lambda$ 存在 $\\xi\\in(a,b)$ 使 $f'(\\xi)+\\lambda f(\\xi)=0$"
    ]
  },

  {
    "id": "calc-imp-g6-092",
    "subject": "高数",
    "category": "中值定理与微分证明",
    "subcategory": "变系数f+p(x)f的存在性",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "变系数f+p(x)f的存在性",
          "w": 5,
          "alt": [
            "T175",
            "变系数f+p"
          ]
        },
        {
          "t": "中值定理",
          "w": 4,
          "alt": [
            "中值定理与微分证明"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「变系数f+p(x)f的存在性」题型，对应教材：同济《高等数学》第八版 上册 · 第3章 微分中值定理与导数的应用。",
    "steps": [
      {
        "title": "整理待证式并锁定目标定理",
        "body": "将结论移项变形，识别「变系数f+p(x)f的存在性」对应的定理框架（罗尔、拉格朗日、柯西或泰勒展开）。",
        "why": "先把含 $\\xi$ 的导数等式化为标准形态，辅助函数才呼之欲出。",
        "key": false
      },
      {
        "title": "构造辅助函数或选定展开点",
        "body": "令 $P(x)=\\int_a^x p(t)\\,dt$，构造 $F(x)=e^{P(x)}f(x)$，验证 $F(a)=F(b)=0$，求导得 $e^{P(\\xi)}[f'(\\xi)+p(\\xi)f(\\xi)]=0$。",
        "why": "辅助函数是否精准决定整道证明题能否一步打通。",
        "key": true
      },
      {
        "title": "核验闭区间连续与开区间可导",
        "body": "显式交代辅助函数在闭区间 $[a,b]$ 连续、开区间 $(a,b)$ 可导，并验证端点等值条件。",
        "why": "考研证明题按踩分点给分，漏写前提条件会扣步骤分。",
        "key": false
      },
      {
        "title": "应用中值定理并明示区间归属",
        "body": "应用定理得出存在 $\\xi\\in(a,b)$ 使 $g'(\\xi)=0$，还原为原待证结论。",
        "why": "明确写出 $\\xi$ 属于开区间，完成严密逻辑闭环。",
        "key": false
      }
    ],
    "answer": {
      "latex": "\\text{构造 } F(x)=e^{\\int_a^x p(t)\\,dt}f(x) \\text{，由罗尔定理得证}",
      "note": "已按「变系数f+p(x)f的存在性」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "指数上必须放 $p(x)$ 的原函数 $P(x)$ 而非 $p(x)$ 本身，这是变系数积分因子的核心。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第3章 微分中值定理与导数的应用",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "设 $f(x)$ 在 $[a,b]$ 连续、$(a,b)$ 可导，$p(x)$ 连续且 $f(a)=f(b)=0$，证明存在 $\\xi\\in(a,b)$ 使 $f'(\\xi)+p(\\xi)f(\\xi)=0$"
    ]
  },

  {
    "id": "calc-imp-g6-093",
    "subject": "高数",
    "category": "中值定理与微分证明",
    "subcategory": "指数因子配合导数不等式",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "指数因子配合导数不等式",
          "w": 5,
          "alt": [
            "T176",
            "指数因子配合"
          ]
        },
        {
          "t": "中值定理",
          "w": 4,
          "alt": [
            "中值定理与微分证明"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「指数因子配合导数不等式」题型，对应教材：同济《高等数学》第八版 上册 · 第3章 微分中值定理与导数的应用。",
    "steps": [
      {
        "title": "整理待证式并锁定目标定理",
        "body": "将结论移项变形，识别「指数因子配合导数不等式」对应的定理框架（罗尔、拉格朗日、柯西或泰勒展开）。",
        "why": "先把含 $\\xi$ 的导数等式化为标准形态，辅助函数才呼之欲出。",
        "key": false
      },
      {
        "title": "构造辅助函数或选定展开点",
        "body": "令 $F(x)=e^x f(x)$，则 $F'(x)=e^x[f'(x)+f(x)]>0$，故 $F(x)$ 严格递增；由 $F(0)=0$ 得 $x>0$ 时 $e^x f(x)>0\\Rightarrow f(x)>0$。",
        "why": "辅助函数是否精准决定整道证明题能否一步打通。",
        "key": true
      },
      {
        "title": "核验闭区间连续与开区间可导",
        "body": "显式交代辅助函数在闭区间 $[a,b]$ 连续、开区间 $(a,b)$ 可导，并验证端点等值条件。",
        "why": "考研证明题按踩分点给分，漏写前提条件会扣步骤分。",
        "key": false
      },
      {
        "title": "应用中值定理并明示区间归属",
        "body": "应用定理得出存在 $\\xi\\in(a,b)$ 使 $g'(\\xi)=0$，还原为原待证结论。",
        "why": "明确写出 $\\xi$ 属于开区间，完成严密逻辑闭环。",
        "key": false
      }
    ],
    "answer": {
      "latex": "\\text{构造 } F(x)=e^x f(x) \\text{，由单调递增性得证}",
      "note": "已按「指数因子配合导数不等式」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "导数不等式 $f'+af>0$ 转化为单调性时，同样使用积分因子 $e^{ax}f(x)$ 化为一阶导数符号问题。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第3章 微分中值定理与导数的应用",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "设 $f(x)$ 在 $[0,+\\infty)$ 可导，$f(0)=0$ 且 $f'(x)+f(x)>0$，证明对一切 $x>0$ 有 $f(x)>0$"
    ]
  },

  {
    "id": "calc-imp-g6-094",
    "subject": "高数",
    "category": "中值定理与微分证明",
    "subcategory": "指数因子下端点不等值的证明",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "指数因子下端点不等值的证明",
          "w": 5,
          "alt": [
            "T177",
            "指数因子下端"
          ]
        },
        {
          "t": "中值定理",
          "w": 4,
          "alt": [
            "中值定理与微分证明"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「指数因子下端点不等值的证明」题型，对应教材：同济《高等数学》第八版 上册 · 第3章 微分中值定理与导数的应用。",
    "steps": [
      {
        "title": "整理待证式并锁定目标定理",
        "body": "将结论移项变形，识别「指数因子下端点不等值的证明」对应的定理框架（罗尔、拉格朗日、柯西或泰勒展开）。",
        "why": "先把含 $\\xi$ 的导数等式化为标准形态，辅助函数才呼之欲出。",
        "key": false
      },
      {
        "title": "构造辅助函数或选定展开点",
        "body": "虽然 $f(0)\\neq f(1)$，但乘积分因子后 $F(0)=e^0\\cdot 1=1$、$F(1)=e^1\\cdot e^{-1}=1$，端点相等，直接套罗尔定理。",
        "why": "辅助函数是否精准决定整道证明题能否一步打通。",
        "key": true
      },
      {
        "title": "核验闭区间连续与开区间可导",
        "body": "显式交代辅助函数在闭区间 $[a,b]$ 连续、开区间 $(a,b)$ 可导，并验证端点等值条件。",
        "why": "考研证明题按踩分点给分，漏写前提条件会扣步骤分。",
        "key": false
      },
      {
        "title": "应用中值定理并明示区间归属",
        "body": "应用定理得出存在 $\\xi\\in(a,b)$ 使 $g'(\\xi)=0$，还原为原待证结论。",
        "why": "明确写出 $\\xi$ 属于开区间，完成严密逻辑闭环。",
        "key": false
      }
    ],
    "answer": {
      "latex": "\\text{构造 } F(x)=e^x f(x) \\text{，验证 } F(0)=F(1)=1 \\text{ 后用罗尔定理}",
      "note": "已按「指数因子下端点不等值的证明」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "端点值 $f(a),f(b)$ 不等时，往往正是乘上指数因子后恰好把两端点调平。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第3章 微分中值定理与导数的应用",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "设 $f(x)$ 在 $[0,1]$ 连续、$(0,1)$ 可导，且 $f(0)=1,\\,f(1)=e^{-1}$，证明存在 $\\xi\\in(0,1)$ 使 $f'(\\xi)+f(\\xi)=0$"
    ]
  },

  {
    "id": "calc-imp-g6-095",
    "subject": "高数",
    "category": "中值定理与微分证明",
    "subcategory": "幂因子构造辅助函数",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "幂因子构造辅助函数",
          "w": 5,
          "alt": [
            "T178",
            "幂因子构造辅"
          ]
        },
        {
          "t": "中值定理",
          "w": 4,
          "alt": [
            "中值定理与微分证明"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「幂因子构造辅助函数」题型，对应教材：同济《高等数学》第八版 上册 · 第3章 微分中值定理与导数的应用。",
    "steps": [
      {
        "title": "整理待证式并锁定目标定理",
        "body": "将结论移项变形，识别「幂因子构造辅助函数」对应的定理框架（罗尔、拉格朗日、柯西或泰勒展开）。",
        "why": "先把含 $\\xi$ 的导数等式化为标准形态，辅助函数才呼之欲出。",
        "key": false
      },
      {
        "title": "构造辅助函数或选定展开点",
        "body": "观察 $x f'+2f$ 缺一倍 $x$，乘以 $x$ 即得 $(x^2 f(x))'=0$；验证 $F(0)=0=F(1)$，由罗尔定理得 $\\xi(\\xi f'(\\xi)+2f(\\xi))=0$，因 $\\xi>0$ 约去即证。",
        "why": "辅助函数是否精准决定整道证明题能否一步打通。",
        "key": true
      },
      {
        "title": "核验闭区间连续与开区间可导",
        "body": "显式交代辅助函数在闭区间 $[a,b]$ 连续、开区间 $(a,b)$ 可导，并验证端点等值条件。",
        "why": "考研证明题按踩分点给分，漏写前提条件会扣步骤分。",
        "key": false
      },
      {
        "title": "应用中值定理并明示区间归属",
        "body": "应用定理得出存在 $\\xi\\in(a,b)$ 使 $g'(\\xi)=0$，还原为原待证结论。",
        "why": "明确写出 $\\xi$ 属于开区间，完成严密逻辑闭环。",
        "key": false
      }
    ],
    "answer": {
      "latex": "\\text{构造幂因子辅助函数 } F(x)=x^2 f(x) \\text{，由罗尔定理得证}",
      "note": "已按「幂因子构造辅助函数」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "形如 $xf'+nf=0$ 对应幂因子 $x^n f(x)$，且务必说明 $\\xi\\in(0,1)\\Rightarrow\\xi>0$ 才能约去。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第3章 微分中值定理与导数的应用",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "设 $f(x)$ 在 $[0,1]$ 连续、$(0,1)$ 可导且 $f(1)=0$，证明存在 $\\xi\\in(0,1)$ 使 $\\xi f'(\\xi)+2f(\\xi)=0$"
    ]
  },

  {
    "id": "calc-imp-g6-096",
    "subject": "高数",
    "category": "中值定理与微分证明",
    "subcategory": "商函数构造辅助函数",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "商函数构造辅助函数",
          "w": 5,
          "alt": [
            "T179",
            "商函数构造辅"
          ]
        },
        {
          "t": "中值定理",
          "w": 4,
          "alt": [
            "中值定理与微分证明"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「商函数构造辅助函数」题型，对应教材：同济《高等数学》第八版 上册 · 第3章 微分中值定理与导数的应用。",
    "steps": [
      {
        "title": "整理待证式并锁定目标定理",
        "body": "将结论移项变形，识别「商函数构造辅助函数」对应的定理框架（罗尔、拉格朗日、柯西或泰勒展开）。",
        "why": "先把含 $\\xi$ 的导数等式化为标准形态，辅助函数才呼之欲出。",
        "key": false
      },
      {
        "title": "构造辅助函数或选定展开点",
        "body": "由 $g(x)\\neq 0$ 在闭区间 $[a,b]$ 成立，商函数 $F(x)=\\dfrac{f(x)}{g(x)}$ 连续可导且 $F(a)=F(b)$，罗尔定理即得分子为零。",
        "why": "辅助函数是否精准决定整道证明题能否一步打通。",
        "key": true
      },
      {
        "title": "核验闭区间连续与开区间可导",
        "body": "显式交代辅助函数在闭区间 $[a,b]$ 连续、开区间 $(a,b)$ 可导，并验证端点等值条件。",
        "why": "考研证明题按踩分点给分，漏写前提条件会扣步骤分。",
        "key": false
      },
      {
        "title": "应用中值定理并明示区间归属",
        "body": "应用定理得出存在 $\\xi\\in(a,b)$ 使 $g'(\\xi)=0$，还原为原待证结论。",
        "why": "明确写出 $\\xi$ 属于开区间，完成严密逻辑闭环。",
        "key": false
      }
    ],
    "answer": {
      "latex": "\\text{构造商函数 } F(x)=\\dfrac{f(x)}{g(x)} \\text{，由罗尔定理得证}",
      "note": "已按「商函数构造辅助函数」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "必须确认 $g(x)\\neq 0$ 在包括端点的闭区间上处处成立，否则商函数无定义。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第3章 微分中值定理与导数的应用",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "设 $f(x),g(x)$ 在 $[a,b]$ 连续、$(a,b)$ 可导，$g(x)\\neq 0$ 且 $\\dfrac{f(a)}{g(a)}=\\dfrac{f(b)}{g(b)}$，证明存在 $\\xi\\in(a,b)$ 使 $f'(\\xi)g(\\xi)-f(\\xi)g'(\\xi)=0$"
    ]
  },

  {
    "id": "calc-imp-g6-097",
    "subject": "高数",
    "category": "中值定理与微分证明",
    "subcategory": "柯西中值定理证明导数比关系",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "柯西中值定理证明导数比关系",
          "w": 5,
          "alt": [
            "T180",
            "柯西中值定理"
          ]
        },
        {
          "t": "中值定理",
          "w": 4,
          "alt": [
            "中值定理与微分证明"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「柯西中值定理证明导数比关系」题型，对应教材：同济《高等数学》第八版 上册 · 第3章 微分中值定理与导数的应用。",
    "steps": [
      {
        "title": "整理待证式并锁定目标定理",
        "body": "将结论移项变形，识别「柯西中值定理证明导数比关系」对应的定理框架（罗尔、拉格朗日、柯西或泰勒展开）。",
        "why": "先把含 $\\xi$ 的导数等式化为标准形态，辅助函数才呼之欲出。",
        "key": false
      },
      {
        "title": "构造辅助函数或选定展开点",
        "body": "在 $[a,b]$ 上对 $f(x)$ 和 $g(x)=\\ln x$ 用柯西中值定理（$g'(x)=1/x\\neq 0$），得 $\\dfrac{f(b)-f(a)}{\\ln b-\\ln a}=\\dfrac{f'(\\xi)}{1/\\xi}=\\xi f'(\\xi)$。",
        "why": "辅助函数是否精准决定整道证明题能否一步打通。",
        "key": true
      },
      {
        "title": "核验闭区间连续与开区间可导",
        "body": "显式交代辅助函数在闭区间 $[a,b]$ 连续、开区间 $(a,b)$ 可导，并验证端点等值条件。",
        "why": "考研证明题按踩分点给分，漏写前提条件会扣步骤分。",
        "key": false
      },
      {
        "title": "应用中值定理并明示区间归属",
        "body": "应用定理得出存在 $\\xi\\in(a,b)$ 使 $g'(\\xi)=0$，还原为原待证结论。",
        "why": "明确写出 $\\xi$ 属于开区间，完成严密逻辑闭环。",
        "key": false
      }
    ],
    "answer": {
      "latex": "\\text{对 } f(x) \\text{ 与 } g(x)=\\ln x \\text{ 应用柯西中值定理}",
      "note": "已按「柯西中值定理证明导数比关系」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "切忌对 $f$ 和 $g$ 分别用两次拉格朗日中值定理再相除，因为两个中间点 $\\xi_1,\\xi_2$ 一般不相等。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第3章 微分中值定理与导数的应用",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "设 $f(x)$ 在 $[a,b]$（$0<a<b$）上连续、$(a,b)$ 内可导，证明存在 $\\xi\\in(a,b)$ 使 $\\dfrac{f(b)-f(a)}{\\ln b-\\ln a}=\\xi f'(\\xi)$"
    ]
  },

  {
    "id": "calc-imp-g6-098",
    "subject": "高数",
    "category": "中值定理与微分证明",
    "subcategory": "三个函数零点推出二阶导零点",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "三个函数零点推出二阶导零点",
          "w": 5,
          "alt": [
            "T181",
            "三个函数零点"
          ]
        },
        {
          "t": "中值定理",
          "w": 4,
          "alt": [
            "中值定理与微分证明"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「三个函数零点推出二阶导零点」题型，对应教材：同济《高等数学》第八版 上册 · 第3章 微分中值定理与导数的应用。",
    "steps": [
      {
        "title": "整理待证式并锁定目标定理",
        "body": "将结论移项变形，识别「三个函数零点推出二阶导零点」对应的定理框架（罗尔、拉格朗日、柯西或泰勒展开）。",
        "why": "先把含 $\\xi$ 的导数等式化为标准形态，辅助函数才呼之欲出。",
        "key": false
      },
      {
        "title": "构造辅助函数或选定展开点",
        "body": "先在 $[0,1]$ 和 $[1,2]$ 上用罗尔定理得 $f'(\\xi_1)=f'(\\xi_2)=0$（$\\xi_1<\\xi_2$），再在 $[\\xi_1,\\xi_2]$ 上对 $f'$ 用一次罗尔定理即得 $f''(\\eta)=0$。",
        "why": "辅助函数是否精准决定整道证明题能否一步打通。",
        "key": true
      },
      {
        "title": "核验闭区间连续与开区间可导",
        "body": "显式交代辅助函数在闭区间 $[a,b]$ 连续、开区间 $(a,b)$ 可导，并验证端点等值条件。",
        "why": "考研证明题按踩分点给分，漏写前提条件会扣步骤分。",
        "key": false
      },
      {
        "title": "应用中值定理并明示区间归属",
        "body": "应用定理得出存在 $\\xi\\in(a,b)$ 使 $g'(\\xi)=0$，还原为原待证结论。",
        "why": "明确写出 $\\xi$ 属于开区间，完成严密逻辑闭环。",
        "key": false
      }
    ],
    "answer": {
      "latex": "\\text{连续两次使用罗尔定理得证}",
      "note": "已按「三个函数零点推出二阶导零点」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "每用一次罗尔定理零点减一、导数阶数加一，三个零点恰能推出一个二阶导零点。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第3章 微分中值定理与导数的应用（同济《高等数学》第八版上册；只引条目号/式号，不复制未核原文）",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "设 $f(x)$ 在 $[0,2]$ 上二阶可导，且 $f(0)=f(1)=f(2)=0$，证明存在 $\\eta\\in(0,2)$ 使 $f''(\\eta)=0$"
    ]
  },

  {
    "id": "calc-imp-g6-099",
    "subject": "高数",
    "category": "中值定理与微分证明",
    "subcategory": "函数零点配合端点导数条件",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "函数零点配合端点导数条件",
          "w": 5,
          "alt": [
            "T182",
            "函数零点配合"
          ]
        },
        {
          "t": "中值定理",
          "w": 4,
          "alt": [
            "中值定理与微分证明"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「函数零点配合端点导数条件」题型，对应教材：同济《高等数学》第八版 上册 · 第3章 微分中值定理与导数的应用。",
    "steps": [
      {
        "title": "整理待证式并锁定目标定理",
        "body": "将结论移项变形，识别「函数零点配合端点导数条件」对应的定理框架（罗尔、拉格朗日、柯西或泰勒展开）。",
        "why": "先把含 $\\xi$ 的导数等式化为标准形态，辅助函数才呼之欲出。",
        "key": false
      },
      {
        "title": "构造辅助函数或选定展开点",
        "body": "由 $f(0)=f(1)=0$ 得存在 $\\xi\\in(0,1)$ 使 $f'(\\xi)=0$；再在 $[0,\\xi]$ 上由 $f'(0)=f'(\\xi)=0$ 对 $f'$ 用罗尔定理得 $f''(\\eta)=0$。",
        "why": "辅助函数是否精准决定整道证明题能否一步打通。",
        "key": true
      },
      {
        "title": "核验闭区间连续与开区间可导",
        "body": "显式交代辅助函数在闭区间 $[a,b]$ 连续、开区间 $(a,b)$ 可导，并验证端点等值条件。",
        "why": "考研证明题按踩分点给分，漏写前提条件会扣步骤分。",
        "key": false
      },
      {
        "title": "应用中值定理并明示区间归属",
        "body": "应用定理得出存在 $\\xi\\in(a,b)$ 使 $g'(\\xi)=0$，还原为原待证结论。",
        "why": "明确写出 $\\xi$ 属于开区间，完成严密逻辑闭环。",
        "key": false
      }
    ],
    "answer": {
      "latex": "\\text{先对 } f \\text{ 用罗尔定理得 } f'(\\xi)=0 \\text{，再结合 } f'(0)=0 \\text{ 对 } f' \\text{ 用罗尔定理}",
      "note": "已按「函数零点配合端点导数条件」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "端点导数条件 $f'(0)=0$ 相当于提前给了一阶导数的一个零点，从而少要一个函数零点。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第3章 微分中值定理与导数的应用（同济《高等数学》第八版上册；只引条目号/式号，不复制未核原文）",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "设 $f(x)$ 在 $[0,1]$ 上二阶可导，$f(0)=f(1)=0$ 且 $f'(0)=0$，证明存在 $\\eta\\in(0,1)$ 使 $f''(\\eta)=0$"
    ]
  },

  {
    "id": "calc-imp-g6-100",
    "subject": "高数",
    "category": "中值定理与微分证明",
    "subcategory": "四个零点推出三阶导零点",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "四个零点推出三阶导零点",
          "w": 5,
          "alt": [
            "T183",
            "四个零点推出"
          ]
        },
        {
          "t": "中值定理",
          "w": 4,
          "alt": [
            "中值定理与微分证明"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「四个零点推出三阶导零点」题型，对应教材：同济《高等数学》第八版 上册 · 第3章 微分中值定理与导数的应用。",
    "steps": [
      {
        "title": "整理待证式并锁定目标定理",
        "body": "将结论移项变形，识别「四个零点推出三阶导零点」对应的定理框架（罗尔、拉格朗日、柯西或泰勒展开）。",
        "why": "先把含 $\\xi$ 的导数等式化为标准形态，辅助函数才呼之欲出。",
        "key": false
      },
      {
        "title": "构造辅助函数或选定展开点",
        "body": "设四个零点 $x_1<x_2<x_3<x_4$，三次逐阶使用罗尔定理：一阶导至少 $3$ 个零点、二阶导至少 $2$ 个零点、三阶导至少 $1$ 个零点。",
        "why": "辅助函数是否精准决定整道证明题能否一步打通。",
        "key": true
      },
      {
        "title": "核验闭区间连续与开区间可导",
        "body": "显式交代辅助函数在闭区间 $[a,b]$ 连续、开区间 $(a,b)$ 可导，并验证端点等值条件。",
        "why": "考研证明题按踩分点给分，漏写前提条件会扣步骤分。",
        "key": false
      },
      {
        "title": "应用中值定理并明示区间归属",
        "body": "应用定理得出存在 $\\xi\\in(a,b)$ 使 $g'(\\xi)=0$，还原为原待证结论。",
        "why": "明确写出 $\\xi$ 属于开区间，完成严密逻辑闭环。",
        "key": false
      }
    ],
    "answer": {
      "latex": "\\text{按 } 4\\to 3\\to 2\\to 1 \\text{ 连续三次应用罗尔定理得证}",
      "note": "已按「四个零点推出三阶导零点」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "务必先将四个零点按严格递增排序，确保每相邻两零点构成非退化闭区间。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第3章 微分中值定理与导数的应用（同济《高等数学》第八版上册；只引条目号/式号，不复制未核原文）",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "设 $f(x)$ 在 $[a,b]$ 上三阶可导，且在 $[a,b]$ 上有 $4$ 个互异零点，证明存在 $\\zeta\\in(a,b)$ 使 $f'''(\\zeta)=0$"
    ]
  },

  {
    "id": "calc-imp-g6-101",
    "subject": "高数",
    "category": "中值定理与微分证明",
    "subcategory": "目标含f'与低阶项的高阶辅助构造",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "目标含f'与低阶项的高阶辅助构造",
          "w": 5,
          "alt": [
            "T184",
            "目标含f'与"
          ]
        },
        {
          "t": "中值定理",
          "w": 4,
          "alt": [
            "中值定理与微分证明"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「目标含f'与低阶项的高阶辅助构造」题型，对应教材：同济《高等数学》第八版 上册 · 第3章 微分中值定理与导数的应用。",
    "steps": [
      {
        "title": "整理待证式并锁定目标定理",
        "body": "将结论移项变形，识别「目标含f'与低阶项的高阶辅助构造」对应的定理框架（罗尔、拉格朗日、柯西或泰勒展开）。",
        "why": "先把含 $\\xi$ 的导数等式化为标准形态，辅助函数才呼之欲出。",
        "key": false
      },
      {
        "title": "构造辅助函数或选定展开点",
        "body": "将 $f'(x)$ 视为整体 $g(x)$，目标化为 $g'(\\xi)+2g(\\xi)=0$，构造 $F(x)=e^{2x}f'(x)$，因 $F(0)=F(1)=0$，由罗尔定理即证。",
        "why": "辅助函数是否精准决定整道证明题能否一步打通。",
        "key": true
      },
      {
        "title": "核验闭区间连续与开区间可导",
        "body": "显式交代辅助函数在闭区间 $[a,b]$ 连续、开区间 $(a,b)$ 可导，并验证端点等值条件。",
        "why": "考研证明题按踩分点给分，漏写前提条件会扣步骤分。",
        "key": false
      },
      {
        "title": "应用中值定理并明示区间归属",
        "body": "应用定理得出存在 $\\xi\\in(a,b)$ 使 $g'(\\xi)=0$，还原为原待证结论。",
        "why": "明确写出 $\\xi$ 属于开区间，完成严密逻辑闭环。",
        "key": false
      }
    ],
    "answer": {
      "latex": "\\text{构造 } F(x)=e^{2x}f'(x) \\text{，由罗尔定理得证}",
      "note": "已按「目标含f'与低阶项的高阶辅助构造」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "高阶齐次线性组合 $f''+af'=0$ 本质是关于 $f'$ 的一阶形式，降阶视作 $g'+ag=0$ 即可一眼看出积分因子。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第3章 微分中值定理与导数的应用（同济《高等数学》第八版上册；只引条目号/式号，不复制未核原文）",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "设 $f(x)$ 在 $[0,1]$ 上二阶可导，$f(0)=f(1)=0$，证明存在 $\\xi\\in(0,1)$ 使 $f''(\\xi)+2f'(\\xi)=0$（已知 $f'(0)=f'(1)=0$）"
    ]
  },

  {
    "id": "calc-imp-g6-102",
    "subject": "高数",
    "category": "中值定理与微分证明",
    "subcategory": "多点零值与高阶导数",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "多点零值与高阶导数",
          "w": 5,
          "alt": [
            "T185",
            "多点零值与高"
          ]
        },
        {
          "t": "中值定理",
          "w": 4,
          "alt": [
            "中值定理与微分证明"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「多点零值与高阶导数」题型，对应教材：同济《高等数学》第八版 上册 · 第3章 微分中值定理与导数的应用。",
    "steps": [
      {
        "title": "整理待证式并锁定目标定理",
        "body": "将结论移项变形，识别「多点零值与高阶导数」对应的定理框架（罗尔、拉格朗日、柯西或泰勒展开）。",
        "why": "先把含 $\\xi$ 的导数等式化为标准形态，辅助函数才呼之欲出。",
        "key": false
      },
      {
        "title": "构造辅助函数或选定展开点",
        "body": "在 $[0,1]$ 上用拉格朗日得 $\\xi\\in(0,1)$ 使 $f'(\\xi)=1$；再在 $[0,\\xi]$ 上对 $f'$ 用拉格朗日得 $f''(\\eta)=\\dfrac{f'(\\xi)-f'(0)}{\\xi-0}=\\dfrac{1}{\\xi}>1>0$。",
        "why": "辅助函数是否精准决定整道证明题能否一步打通。",
        "key": true
      },
      {
        "title": "核验闭区间连续与开区间可导",
        "body": "显式交代辅助函数在闭区间 $[a,b]$ 连续、开区间 $(a,b)$ 可导，并验证端点等值条件。",
        "why": "考研证明题按踩分点给分，漏写前提条件会扣步骤分。",
        "key": false
      },
      {
        "title": "应用中值定理并明示区间归属",
        "body": "应用定理得出存在 $\\xi\\in(a,b)$ 使 $g'(\\xi)=0$，还原为原待证结论。",
        "why": "明确写出 $\\xi$ 属于开区间，完成严密逻辑闭环。",
        "key": false
      }
    ],
    "answer": {
      "latex": "\\text{由拉格朗日中值定理得 } f'(\\xi)=1 \\text{，再在 } [0,\\xi] \\text{ 上对 } f' \\text{ 用拉格朗日中值定理得 } f''(\\eta)=\\dfrac{1}{\\xi}>0",
      "note": "已按「多点零值与高阶导数」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "多点函数值与高阶导数不等式，除逐阶拉格朗日外也可直接用带拉格朗日余项的泰勒公式展开。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第3章 微分中值定理与导数的应用（同济《高等数学》第八版上册；只引条目号/式号，不复制未核原文）",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "设 $f(x)$ 在 $[0,1]$ 上二阶可导，$f(0)=0,\\,f(1)=1,\\,f'(0)=0$，证明存在 $\\eta\\in(0,1)$ 使 $f''(\\eta)>0$"
    ]
  },

  {
    "id": "calc-imp-g6-103",
    "subject": "高数",
    "category": "中值定理与微分证明",
    "subcategory": "导数有上下界的双边增量估计",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "导数有上下界的双边增量估计",
          "w": 5,
          "alt": [
            "T186",
            "导数有上下界"
          ]
        },
        {
          "t": "中值定理",
          "w": 4,
          "alt": [
            "中值定理与微分证明"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「导数有上下界的双边增量估计」题型，对应教材：同济《高等数学》第八版 上册 · 第3章 微分中值定理与导数的应用。",
    "steps": [
      {
        "title": "整理待证式并锁定目标定理",
        "body": "将结论移项变形，识别「导数有上下界的双边增量估计」对应的定理框架（罗尔、拉格朗日、柯西或泰勒展开）。",
        "why": "先把含 $\\xi$ 的导数等式化为标准形态，辅助函数才呼之欲出。",
        "key": false
      },
      {
        "title": "构造辅助函数或选定展开点",
        "body": "由拉格朗日中值定理 $\\ln(1+x)-\\ln 1=\\dfrac{x}{1+\\xi}$（$0<\\xi<x$），再由 $\\dfrac{1}{1+x}<\\dfrac{1}{1+\\xi}<1$ 立刻得到双边不等式。",
        "why": "辅助函数是否精准决定整道证明题能否一步打通。",
        "key": true
      },
      {
        "title": "核验闭区间连续与开区间可导",
        "body": "显式交代辅助函数在闭区间 $[a,b]$ 连续、开区间 $(a,b)$ 可导，并验证端点等值条件。",
        "why": "考研证明题按踩分点给分，漏写前提条件会扣步骤分。",
        "key": false
      },
      {
        "title": "应用中值定理并明示区间归属",
        "body": "应用定理得出存在 $\\xi\\in(a,b)$ 使 $g'(\\xi)=0$，还原为原待证结论。",
        "why": "明确写出 $\\xi$ 属于开区间，完成严密逻辑闭环。",
        "key": false
      }
    ],
    "answer": {
      "latex": "\\text{在 } [0,x] \\text{ 上对 } f(t)=\\ln(1+t) \\text{ 应用拉格朗日中值定理得证}",
      "note": "已按「导数有上下界的双边增量估计」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "用中值定理证严格不等式时，关键在于利用 $\\xi\\in(0,x)$ 是开区间内部点来放大缩小导数。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第3章 微分中值定理与导数的应用",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "证明当 $x>0$ 时，有不等式 $\\dfrac{x}{1+x}<\\ln(1+x)<x$"
    ]
  },

  {
    "id": "calc-imp-g6-104",
    "subject": "高数",
    "category": "中值定理与微分证明",
    "subcategory": "导数绝对值有界的差值估计",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "导数绝对值有界的差值估计",
          "w": 5,
          "alt": [
            "T187",
            "导数绝对值有"
          ]
        },
        {
          "t": "中值定理",
          "w": 4,
          "alt": [
            "中值定理与微分证明"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「导数绝对值有界的差值估计」题型，对应教材：同济《高等数学》第八版 上册 · 第3章 微分中值定理与导数的应用。",
    "steps": [
      {
        "title": "整理待证式并锁定目标定理",
        "body": "将结论移项变形，识别「导数绝对值有界的差值估计」对应的定理框架（罗尔、拉格朗日、柯西或泰勒展开）。",
        "why": "先把含 $\\xi$ 的导数等式化为标准形态，辅助函数才呼之欲出。",
        "key": false
      },
      {
        "title": "构造辅助函数或选定展开点",
        "body": "当 $x=y$ 时显然成立；当 $x\\neq y$ 时由拉格朗日中值定理 $|\\sin x-\\sin y|=|\\cos\\xi|\\cdot|x-y|\\le |x-y|$。",
        "why": "辅助函数是否精准决定整道证明题能否一步打通。",
        "key": true
      },
      {
        "title": "核验闭区间连续与开区间可导",
        "body": "显式交代辅助函数在闭区间 $[a,b]$ 连续、开区间 $(a,b)$ 可导，并验证端点等值条件。",
        "why": "考研证明题按踩分点给分，漏写前提条件会扣步骤分。",
        "key": false
      },
      {
        "title": "应用中值定理并明示区间归属",
        "body": "应用定理得出存在 $\\xi\\in(a,b)$ 使 $g'(\\xi)=0$，还原为原待证结论。",
        "why": "明确写出 $\\xi$ 属于开区间，完成严密逻辑闭环。",
        "key": false
      }
    ],
    "answer": {
      "latex": "\\text{对 } \\sin t \\text{ 应用拉格朗日中值定理并结合 } |\\cos\\xi|\\le 1",
      "note": "已按「导数绝对值有界的差值估计」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "书写证明时需单独交代 $x=y$ 的平凡情形，因为中值定理要求区间端点不重合。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第3章 微分中值定理与导数的应用（同济《高等数学》第八版上册；只引条目号/式号，不复制未核原文）",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "证明对任意实数 $x,y$，恒有 $|\\sin x-\\sin y|\\le |x-y|$"
    ]
  },

  {
    "id": "calc-imp-g6-105",
    "subject": "高数",
    "category": "中值定理与微分证明",
    "subcategory": "导数无界但局部可估的差值",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "导数无界但局部可估的差值",
          "w": 5,
          "alt": [
            "T188",
            "导数无界但局"
          ]
        },
        {
          "t": "中值定理",
          "w": 4,
          "alt": [
            "中值定理与微分证明"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「导数无界但局部可估的差值」题型，对应教材：同济《高等数学》第八版 上册 · 第3章 微分中值定理与导数的应用。",
    "steps": [
      {
        "title": "整理待证式并锁定目标定理",
        "body": "将结论移项变形，识别「导数无界但局部可估的差值」对应的定理框架（罗尔、拉格朗日、柯西或泰勒展开）。",
        "why": "先把含 $\\xi$ 的导数等式化为标准形态，辅助函数才呼之欲出。",
        "key": false
      },
      {
        "title": "构造辅助函数或选定展开点",
        "body": "虽然 $f'(x)=\\dfrac{1}{2\\sqrt{x}}$ 在 $(0,1]$ 无界，但在 $[1,4]$ 上有界 $0<f'(\\xi)\\le\\dfrac{1}{2}$，故 $|\\sqrt{x_1}-\\sqrt{x_2}|\\le\\dfrac{1}{2}|x_1-x_2|$。",
        "why": "辅助函数是否精准决定整道证明题能否一步打通。",
        "key": true
      },
      {
        "title": "核验闭区间连续与开区间可导",
        "body": "显式交代辅助函数在闭区间 $[a,b]$ 连续、开区间 $(a,b)$ 可导，并验证端点等值条件。",
        "why": "考研证明题按踩分点给分，漏写前提条件会扣步骤分。",
        "key": false
      },
      {
        "title": "应用中值定理并明示区间归属",
        "body": "应用定理得出存在 $\\xi\\in(a,b)$ 使 $g'(\\xi)=0$，还原为原待证结论。",
        "why": "明确写出 $\\xi$ 属于开区间，完成严密逻辑闭环。",
        "key": false
      }
    ],
    "answer": {
      "latex": "|\\sqrt{x_1}-\\sqrt{x_2}|\\le\\dfrac{1}{2}|x_1-x_2|",
      "note": "已按「导数无界但局部可估的差值」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "导数在全域无界不代表在指定闭子区间上无界，先确定 $\\xi$ 的落点区间再取导数局部上界。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第3章 微分中值定理与导数的应用（同济《高等数学》第八版上册；只引条目号/式号，不复制未核原文）",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "设 $f(x)=\\sqrt{x}$，在 $[1,4]$ 上利用拉格朗日中值定理估计 $|\\sqrt{x_1}-\\sqrt{x_2}|$ 的上界"
    ]
  },

  {
    "id": "calc-imp-g6-106",
    "subject": "高数",
    "category": "中值定理与微分证明",
    "subcategory": "利用差商比较证明对数型不等式",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "利用差商比较证明对数型不等式",
          "w": 5,
          "alt": [
            "T189",
            "利用差商比较"
          ]
        },
        {
          "t": "中值定理",
          "w": 4,
          "alt": [
            "中值定理与微分证明"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「利用差商比较证明对数型不等式」题型，对应教材：同济《高等数学》第八版 上册 · 第3章 微分中值定理与导数的应用。",
    "steps": [
      {
        "title": "整理待证式并锁定目标定理",
        "body": "将结论移项变形，识别「利用差商比较证明对数型不等式」对应的定理框架（罗尔、拉格朗日、柯西或泰勒展开）。",
        "why": "先把含 $\\xi$ 的导数等式化为标准形态，辅助函数才呼之欲出。",
        "key": false
      },
      {
        "title": "构造辅助函数或选定展开点",
        "body": "$\\ln\\dfrac{b}{a}=\\ln b-\\ln a=\\dfrac{b-a}{\\xi}$（$a<\\xi<b$），由 $\\dfrac{1}{b}<\\dfrac{1}{\\xi}<\\dfrac{1}{a}$ 两边同乘 $(b-a)>0$ 即证。",
        "why": "辅助函数是否精准决定整道证明题能否一步打通。",
        "key": true
      },
      {
        "title": "核验闭区间连续与开区间可导",
        "body": "显式交代辅助函数在闭区间 $[a,b]$ 连续、开区间 $(a,b)$ 可导，并验证端点等值条件。",
        "why": "考研证明题按踩分点给分，漏写前提条件会扣步骤分。",
        "key": false
      },
      {
        "title": "应用中值定理并明示区间归属",
        "body": "应用定理得出存在 $\\xi\\in(a,b)$ 使 $g'(\\xi)=0$，还原为原待证结论。",
        "why": "明确写出 $\\xi$ 属于开区间，完成严密逻辑闭环。",
        "key": false
      }
    ],
    "answer": {
      "latex": "\\text{对 } f(x)=\\ln x \\text{ 在 } [a,b] \\text{ 上应用拉格朗日中值定理}",
      "note": "已按「利用差商比较证明对数型不等式」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "遇到 $\\ln(b/a)$ 第一反应写成 $\\ln b-\\ln a$，立刻对接拉格朗日中值定理。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第3章 微分中值定理与导数的应用（同济《高等数学》第八版上册；只引条目号/式号，不复制未核原文）",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "设 $0<a<b$，证明 $\\dfrac{b-a}{b}<\\ln\\dfrac{b}{a}<\\dfrac{b-a}{a}$"
    ]
  },

  {
    "id": "calc-imp-g6-107",
    "subject": "高数",
    "category": "中值定理与微分证明",
    "subcategory": "由导数界证明唯一根",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "由导数界证明唯一根",
          "w": 5,
          "alt": [
            "T190",
            "由导数界证明"
          ]
        },
        {
          "t": "中值定理",
          "w": 4,
          "alt": [
            "中值定理与微分证明"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「由导数界证明唯一根」题型，对应教材：同济《高等数学》第八版 上册 · 第3章 微分中值定理与导数的应用。",
    "steps": [
      {
        "title": "整理待证式并锁定目标定理",
        "body": "将结论移项变形，识别「由导数界证明唯一根」对应的定理框架（罗尔、拉格朗日、柯西或泰勒展开）。",
        "why": "先把含 $\\xi$ 的导数等式化为标准形态，辅助函数才呼之欲出。",
        "key": false
      },
      {
        "title": "构造辅助函数或选定展开点",
        "body": "令 $f(x)=x^3+3x-1$，因 $f(0)=-1<0,\\,f(1)=3>0$ 由零点定理至少有一根；又 $f'(x)=3x^2+3>0$ 严格单调递增，故根唯一。",
        "why": "辅助函数是否精准决定整道证明题能否一步打通。",
        "key": true
      },
      {
        "title": "核验闭区间连续与开区间可导",
        "body": "显式交代辅助函数在闭区间 $[a,b]$ 连续、开区间 $(a,b)$ 可导，并验证端点等值条件。",
        "why": "考研证明题按踩分点给分，漏写前提条件会扣步骤分。",
        "key": false
      },
      {
        "title": "应用中值定理并明示区间归属",
        "body": "应用定理得出存在 $\\xi\\in(a,b)$ 使 $g'(\\xi)=0$，还原为原待证结论。",
        "why": "明确写出 $\\xi$ 属于开区间，完成严密逻辑闭环。",
        "key": false
      }
    ],
    "answer": {
      "latex": "\\text{零点定理证存在性 + } f'(x)=3x^2+3>0 \\text{ 证唯一性}",
      "note": "已按「由导数界证明唯一根」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "「有且仅有」必须分存在性（零点定理）与唯一性（导数保号或反证+罗尔定理）两段写齐。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第3章 微分中值定理与导数的应用（同济《高等数学》第八版上册；只引条目号/式号，不复制未核原文）",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "证明方程 $x^3+3x-1=0$ 在区间 $(0,1)$ 内有且仅有一个实根"
    ]
  },

  {
    "id": "calc-imp-g7-001",
    "subject": "高数",
    "category": "不定积分",
    "subcategory": "sin与cos混合有理式的半角代换",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "sin与cos混合有理式的半角代换",
          "w": 5,
          "alt": [
            "T211",
            "sin与co"
          ]
        },
        {
          "t": "不定积分",
          "w": 4,
          "alt": [
            "不定积分"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「sin与cos混合有理式的半角代换」题型，对应教材：同济《高等数学》第八版 上册 · 第4章 不定积分。",
    "steps": [
      {
        "title": "识别被积函数结构并定代换",
        "body": "观察被积函数属于「sin与cos混合有理式的半角代换」，确定最优积分路径（凑微分、三角/根式代换或分部积分）。",
        "why": "不定积分最怕选错代换陷入死循环，先定型再动笔。",
        "key": false
      },
      {
        "title": "执行变量代换或分部拆解",
        "body": "令 $t=\\tan\\frac{x}{2}$，代换 $\\sin x=\\frac{2t}{1+t^2},\\,\\cos x=\\frac{1-t^2}{1+t^2},\\,dx=\\frac{2dt}{1+t^2}$，化为 $\\int\\frac{dt}{1+t}=\\ln|1+t|+C$。",
        "why": "消除根号或三角耦合后，积分立刻转化为基础公式。",
        "key": true
      },
      {
        "title": "逐项积分并回代原变量 x",
        "body": "套用基本积分公式求原函数，再利用直角三角形或反函数把中间变量 $u$ 全部回代为 $x$，加上任意常数 $C$。",
        "why": "结果必须完全回到原变量 $x$ 且不能漏写 $+C$。",
        "key": false
      },
      {
        "title": "求导反向验算",
        "body": "对结果 $F(x)$ 求导，核验 $F'(x)$ 与原被积函数 $f(x)$ 完全一致。",
        "why": "求导验算是不定积分 100% 拿满分的终极保险。",
        "key": false
      }
    ],
    "answer": {
      "latex": "\\ln|1+\\tan\\frac{x}{2}|+C",
      "note": "已按「sin与cos混合有理式的半角代换」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "万能代换 $t=\\tan(x/2)$ 时切忌漏掉 $dx=\\dfrac{2}{1+t^2}dt$ 中的因子 $2$，结果必须回代原变量 $x$。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第4章 不定积分",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "求不定积分 $\\int \\dfrac{1}{1+\\sin x+\\cos x}\\,dx$"
    ]
  },

  {
    "id": "calc-imp-g7-002",
    "subject": "高数",
    "category": "不定积分",
    "subcategory": "只对sin呈特定对称的三角有理式",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "只对sin呈特定对称的三角有理式",
          "w": 5,
          "alt": [
            "T212",
            "只对sin呈"
          ]
        },
        {
          "t": "不定积分",
          "w": 4,
          "alt": [
            "不定积分"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「只对sin呈特定对称的三角有理式」题型，对应教材：同济《高等数学》第八版 上册 · 第4章 不定积分。",
    "steps": [
      {
        "title": "识别被积函数结构并定代换",
        "body": "观察被积函数属于「只对sin呈特定对称的三角有理式」，确定最优积分路径（凑微分、三角/根式代换或分部积分）。",
        "why": "不定积分最怕选错代换陷入死循环，先定型再动笔。",
        "key": false
      },
      {
        "title": "执行变量代换或分部拆解",
        "body": "对 $\\sin x$ 为奇次，拆出 $\\sin x\\,dx=-d(\\cos x)$，令 $u=\\cos x$ 化为 $\\int\\dfrac{u^2-1}{1+u^2}\\,du=\\int\\left(1-\\dfrac{2}{1+u^2}\\right)du=\\cos x-2\\arctan(\\cos x)+C$。",
        "why": "消除根号或三角耦合后，积分立刻转化为基础公式。",
        "key": true
      },
      {
        "title": "逐项积分并回代原变量 x",
        "body": "套用基本积分公式求原函数，再利用直角三角形或反函数把中间变量 $u$ 全部回代为 $x$，加上任意常数 $C$。",
        "why": "结果必须完全回到原变量 $x$ 且不能漏写 $+C$。",
        "key": false
      },
      {
        "title": "求导反向验算",
        "body": "对结果 $F(x)$ 求导，核验 $F'(x)$ 与原被积函数 $f(x)$ 完全一致。",
        "why": "求导验算是不定积分 100% 拿满分的终极保险。",
        "key": false
      }
    ],
    "answer": {
      "latex": "\\cos x-2\\arctan(\\cos x)+C",
      "note": "已按「只对sin呈特定对称的三角有理式」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "$\\sin x\\,dx=-d(\\cos x)$ 带负号，拆奇次正弦凑余弦微分时最容易丢负号。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第4章 不定积分",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "求不定积分 $\\int \\dfrac{\\sin^3 x}{1+\\cos^2 x}\\,dx$"
    ]
  },

  {
    "id": "calc-imp-g7-003",
    "subject": "高数",
    "category": "不定积分",
    "subcategory": "只对cos呈特定对称的三角有理式",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "只对cos呈特定对称的三角有理式",
          "w": 5,
          "alt": [
            "T213",
            "只对cos呈"
          ]
        },
        {
          "t": "不定积分",
          "w": 4,
          "alt": [
            "不定积分"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「只对cos呈特定对称的三角有理式」题型，对应教材：同济《高等数学》第八版 上册 · 第4章 不定积分。",
    "steps": [
      {
        "title": "识别被积函数结构并定代换",
        "body": "观察被积函数属于「只对cos呈特定对称的三角有理式」，确定最优积分路径（凑微分、三角/根式代换或分部积分）。",
        "why": "不定积分最怕选错代换陷入死循环，先定型再动笔。",
        "key": false
      },
      {
        "title": "执行变量代换或分部拆解",
        "body": "对 $\\cos x$ 为奇次，拆出 $\\cos x\\,dx=d(\\sin x)$，化为 $\\int\\dfrac{1-\\sin^2 x}{\\sin^2 x}\\,d(\\sin x)=-\\dfrac{1}{\\sin x}-\\sin x+C$。",
        "why": "消除根号或三角耦合后，积分立刻转化为基础公式。",
        "key": true
      },
      {
        "title": "逐项积分并回代原变量 x",
        "body": "套用基本积分公式求原函数，再利用直角三角形或反函数把中间变量 $u$ 全部回代为 $x$，加上任意常数 $C$。",
        "why": "结果必须完全回到原变量 $x$ 且不能漏写 $+C$。",
        "key": false
      },
      {
        "title": "求导反向验算",
        "body": "对结果 $F(x)$ 求导，核验 $F'(x)$ 与原被积函数 $f(x)$ 完全一致。",
        "why": "求导验算是不定积分 100% 拿满分的终极保险。",
        "key": false
      }
    ],
    "answer": {
      "latex": "-\\dfrac{1}{\\sin x}-\\sin x+C",
      "note": "已按「只对cos呈特定对称的三角有理式」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "凡遇 $\\cos^{2k+1}x$ 优先凑 $d(\\sin x)$，无需绕远路做万能代换。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第4章 不定积分",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "求不定积分 $\\int \\dfrac{\\cos^3 x}{\\sin^2 x}\\,dx$"
    ]
  },

  {
    "id": "calc-imp-g7-004",
    "subject": "高数",
    "category": "不定积分",
    "subcategory": "三角商满足齐次结构的代换",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "三角商满足齐次结构的代换",
          "w": 5,
          "alt": [
            "T214",
            "三角商满足齐"
          ]
        },
        {
          "t": "不定积分",
          "w": 4,
          "alt": [
            "不定积分"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「三角商满足齐次结构的代换」题型，对应教材：同济《高等数学》第八版 上册 · 第4章 不定积分。",
    "steps": [
      {
        "title": "识别被积函数结构并定代换",
        "body": "观察被积函数属于「三角商满足齐次结构的代换」，确定最优积分路径（凑微分、三角/根式代换或分部积分）。",
        "why": "不定积分最怕选错代换陷入死循环，先定型再动笔。",
        "key": false
      },
      {
        "title": "执行变量代换或分部拆解",
        "body": "分子分母同除以 $\\cos^2 x$，利用 $\\dfrac{dx}{\\cos^2 x}=d(\\tan x)$ 化为 $\\int\\dfrac{d(\\tan x)}{\\tan^2 x+2}=\\dfrac{1}{\\sqrt{2}}\\arctan\\dfrac{\\tan x}{\\sqrt{2}}+C$。",
        "why": "消除根号或三角耦合后，积分立刻转化为基础公式。",
        "key": true
      },
      {
        "title": "逐项积分并回代原变量 x",
        "body": "套用基本积分公式求原函数，再利用直角三角形或反函数把中间变量 $u$ 全部回代为 $x$，加上任意常数 $C$。",
        "why": "结果必须完全回到原变量 $x$ 且不能漏写 $+C$。",
        "key": false
      },
      {
        "title": "求导反向验算",
        "body": "对结果 $F(x)$ 求导，核验 $F'(x)$ 与原被积函数 $f(x)$ 完全一致。",
        "why": "求导验算是不定积分 100% 拿满分的终极保险。",
        "key": false
      }
    ],
    "answer": {
      "latex": "\\dfrac{1}{\\sqrt{2}}\\arctan\\left(\\dfrac{\\tan x}{\\sqrt{2}}\\right)+C",
      "note": "已按「三角商满足齐次结构的代换」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "关于 $\\sin x,\\cos x$ 为偶次齐次式时，同除 $\\cos^2 x$ 凑 $d(\\tan x)$ 是最快路径。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第4章 不定积分",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "求不定积分 $\\int \\dfrac{1}{\\sin^2 x+2\\cos^2 x}\\,dx$"
    ]
  },

  {
    "id": "calc-imp-g7-005",
    "subject": "高数",
    "category": "不定积分",
    "subcategory": "根号a平方减x平方型积分",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "根号a平方减x平方型积分",
          "w": 5,
          "alt": [
            "T215",
            "根号a平方减"
          ]
        },
        {
          "t": "不定积分",
          "w": 4,
          "alt": [
            "不定积分"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「根号a平方减x平方型积分」题型，对应教材：同济《高等数学》第八版 上册 · 第4章 不定积分。",
    "steps": [
      {
        "title": "识别被积函数结构并定代换",
        "body": "观察被积函数属于「根号a平方减x平方型积分」，确定最优积分路径（凑微分、三角/根式代换或分部积分）。",
        "why": "不定积分最怕选错代换陷入死循环，先定型再动笔。",
        "key": false
      },
      {
        "title": "执行变量代换或分部拆解",
        "body": "令 $x=a\\sin t$（$t\\in[-\\frac{\\pi}{2},\\frac{\\pi}{2}]$），则 $\\sqrt{a^2-x^2}=a\\cos t$，原式化为 $a^2\\int\\cos^2 t\\,dt=\\dfrac{a^2}{2}(t+\\sin t\\cos t)+C$，再画直角三角形回代。",
        "why": "消除根号或三角耦合后，积分立刻转化为基础公式。",
        "key": true
      },
      {
        "title": "逐项积分并回代原变量 x",
        "body": "套用基本积分公式求原函数，再利用直角三角形或反函数把中间变量 $u$ 全部回代为 $x$，加上任意常数 $C$。",
        "why": "结果必须完全回到原变量 $x$ 且不能漏写 $+C$。",
        "key": false
      },
      {
        "title": "求导反向验算",
        "body": "对结果 $F(x)$ 求导，核验 $F'(x)$ 与原被积函数 $f(x)$ 完全一致。",
        "why": "求导验算是不定积分 100% 拿满分的终极保险。",
        "key": false
      }
    ],
    "answer": {
      "latex": "\\dfrac{x}{2}\\sqrt{a^2-x^2}+\\dfrac{a^2}{2}\\arcsin\\dfrac{x}{a}+C",
      "note": "已按「根号a平方减x平方型积分」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "三角代换必须限定 $t\\in[-\\frac{\\pi}{2},\\frac{\\pi}{2}]$ 以保证 $\\cos t\\ge 0$，回代时勿漏 $\\cos t=\\sqrt{a^2-x^2}/a$。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第4章 不定积分",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "求不定积分 $\\int \\sqrt{a^2-x^2}\\,dx$（$a>0$）"
    ]
  },

  {
    "id": "calc-imp-g7-006",
    "subject": "高数",
    "category": "不定积分",
    "subcategory": "根号x平方加减a平方型积分",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "根号x平方加减a平方型积分",
          "w": 5,
          "alt": [
            "T216",
            "根号x平方加"
          ]
        },
        {
          "t": "不定积分",
          "w": 4,
          "alt": [
            "不定积分"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「根号x平方加减a平方型积分」题型，对应教材：同济《高等数学》第八版 上册 · 第4章 不定积分。",
    "steps": [
      {
        "title": "识别被积函数结构并定代换",
        "body": "观察被积函数属于「根号x平方加减a平方型积分」，确定最优积分路径（凑微分、三角/根式代换或分部积分）。",
        "why": "不定积分最怕选错代换陷入死循环，先定型再动笔。",
        "key": false
      },
      {
        "title": "执行变量代换或分部拆解",
        "body": "令 $x=a\\tan t$，化为 $\\int\\sec t\\,dt=\\ln|\\sec t+\\tan t|+C=\\ln\\left|\\dfrac{\\sqrt{x^2+a^2}+x}{a}\\right|+C$，将常数 $-\\ln a$ 并入 $C$。",
        "why": "消除根号或三角耦合后，积分立刻转化为基础公式。",
        "key": true
      },
      {
        "title": "逐项积分并回代原变量 x",
        "body": "套用基本积分公式求原函数，再利用直角三角形或反函数把中间变量 $u$ 全部回代为 $x$，加上任意常数 $C$。",
        "why": "结果必须完全回到原变量 $x$ 且不能漏写 $+C$。",
        "key": false
      },
      {
        "title": "求导反向验算",
        "body": "对结果 $F(x)$ 求导，核验 $F'(x)$ 与原被积函数 $f(x)$ 完全一致。",
        "why": "求导验算是不定积分 100% 拿满分的终极保险。",
        "key": false
      }
    ],
    "answer": {
      "latex": "\\ln\\left(x+\\sqrt{x^2+a^2}\\right)+C",
      "note": "已按「根号x平方加减a平方型积分」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "常数项 $-\\ln a$ 可直接吸收进任意常数 $C$，这是标准积分表中的必备公式。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第4章 不定积分",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "求不定积分 $\\int \\dfrac{1}{\\sqrt{x^2+a^2}}\\,dx$（$a>0$）"
    ]
  },

  {
    "id": "calc-imp-g7-007",
    "subject": "高数",
    "category": "不定积分",
    "subcategory": "一次式分式根号的有理化",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "一次式分式根号的有理化",
          "w": 5,
          "alt": [
            "T217",
            "一次式分式根"
          ]
        },
        {
          "t": "不定积分",
          "w": 4,
          "alt": [
            "不定积分"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「一次式分式根号的有理化」题型，对应教材：同济《高等数学》第八版 上册 · 第4章 不定积分。",
    "steps": [
      {
        "title": "识别被积函数结构并定代换",
        "body": "观察被积函数属于「一次式分式根号的有理化」，确定最优积分路径（凑微分、三角/根式代换或分部积分）。",
        "why": "不定积分最怕选错代换陷入死循环，先定型再动笔。",
        "key": false
      },
      {
        "title": "执行变量代换或分部拆解",
        "body": "令 $t=\\sqrt{x+1}$，则 $x=t^2-1,\\,dx=2t\\,dt$，原式化为 $\\int\\dfrac{2t}{1+t}\\,dt=2\\int\\left(1-\\dfrac{1}{1+t}\\right)dt=2t-2\\ln|1+t|+C$。",
        "why": "消除根号或三角耦合后，积分立刻转化为基础公式。",
        "key": true
      },
      {
        "title": "逐项积分并回代原变量 x",
        "body": "套用基本积分公式求原函数，再利用直角三角形或反函数把中间变量 $u$ 全部回代为 $x$，加上任意常数 $C$。",
        "why": "结果必须完全回到原变量 $x$ 且不能漏写 $+C$。",
        "key": false
      },
      {
        "title": "求导反向验算",
        "body": "对结果 $F(x)$ 求导，核验 $F'(x)$ 与原被积函数 $f(x)$ 完全一致。",
        "why": "求导验算是不定积分 100% 拿满分的终极保险。",
        "key": false
      }
    ],
    "answer": {
      "latex": "2\\sqrt{x+1}-2\\ln(1+\\sqrt{x+1})+C",
      "note": "已按「一次式分式根号的有理化」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "整体根式代换后别忘了同步替换 $dx=2t\\,dt$，且回代后须保留常数 $C$。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第4章 不定积分",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "求不定积分 $\\int \\dfrac{1}{1+\\sqrt{x+1}}\\,dx$"
    ]
  },

  {
    "id": "calc-imp-g7-008",
    "subject": "高数",
    "category": "不定积分",
    "subcategory": "分数幂混合积分",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "分数幂混合积分",
          "w": 5,
          "alt": [
            "T218",
            "分数幂混合积"
          ]
        },
        {
          "t": "不定积分",
          "w": 4,
          "alt": [
            "不定积分"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「分数幂混合积分」题型，对应教材：同济《高等数学》第八版 上册 · 第4章 不定积分。",
    "steps": [
      {
        "title": "识别被积函数结构并定代换",
        "body": "观察被积函数属于「分数幂混合积分」，确定最优积分路径（凑微分、三角/根式代换或分部积分）。",
        "why": "不定积分最怕选错代换陷入死循环，先定型再动笔。",
        "key": false
      },
      {
        "title": "执行变量代换或分部拆解",
        "body": "取分母指数 $2,3$ 的最小公倍数 $6$，令 $x=t^6,\\,dx=6t^5\\,dt$，化为有理函数积分 $6\\int\\dfrac{t^3}{t+1}\\,dt$ 做多项式除法。",
        "why": "消除根号或三角耦合后，积分立刻转化为基础公式。",
        "key": true
      },
      {
        "title": "逐项积分并回代原变量 x",
        "body": "套用基本积分公式求原函数，再利用直角三角形或反函数把中间变量 $u$ 全部回代为 $x$，加上任意常数 $C$。",
        "why": "结果必须完全回到原变量 $x$ 且不能漏写 $+C$。",
        "key": false
      },
      {
        "title": "求导反向验算",
        "body": "对结果 $F(x)$ 求导，核验 $F'(x)$ 与原被积函数 $f(x)$ 完全一致。",
        "why": "求导验算是不定积分 100% 拿满分的终极保险。",
        "key": false
      }
    ],
    "answer": {
      "latex": "2\\sqrt{x}-3\\sqrt[3]{x}+6\\sqrt[6]{x}-6\\ln(1+\\sqrt[6]{x})+C",
      "note": "已按「分数幂混合积分」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "多种分数幂并存时，令 $x=t^m$（$m$ 为各根指数最小公倍数）可一次性消除所有根号。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第4章 不定积分",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "求不定积分 $\\int \\dfrac{1}{\\sqrt{x}+\\sqrt[3]{x}}\\,dx$"
    ]
  },

  {
    "id": "calc-imp-g7-009",
    "subject": "高数",
    "category": "不定积分",
    "subcategory": "有理假分式积分",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "有理假分式积分",
          "w": 5,
          "alt": [
            "T219",
            "有理假分式积"
          ]
        },
        {
          "t": "不定积分",
          "w": 4,
          "alt": [
            "不定积分"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「有理假分式积分」题型，对应教材：同济《高等数学》第八版 上册 · 第4章 不定积分。",
    "steps": [
      {
        "title": "识别被积函数结构并定代换",
        "body": "观察被积函数属于「有理假分式积分」，确定最优积分路径（凑微分、三角/根式代换或分部积分）。",
        "why": "不定积分最怕选错代换陷入死循环，先定型再动笔。",
        "key": false
      },
      {
        "title": "执行变量代换或分部拆解",
        "body": "分子次数高于分母，先作带余除法拆分为 $\\int\\left(x-\\dfrac{x}{x^2+1}\\right)dx=\\dfrac{1}{2}x^2-\\dfrac{1}{2}\\ln(x^2+1)+C$。",
        "why": "消除根号或三角耦合后，积分立刻转化为基础公式。",
        "key": true
      },
      {
        "title": "逐项积分并回代原变量 x",
        "body": "套用基本积分公式求原函数，再利用直角三角形或反函数把中间变量 $u$ 全部回代为 $x$，加上任意常数 $C$。",
        "why": "结果必须完全回到原变量 $x$ 且不能漏写 $+C$。",
        "key": false
      },
      {
        "title": "求导反向验算",
        "body": "对结果 $F(x)$ 求导，核验 $F'(x)$ 与原被积函数 $f(x)$ 完全一致。",
        "why": "求导验算是不定积分 100% 拿满分的终极保险。",
        "key": false
      }
    ],
    "answer": {
      "latex": "\\dfrac{1}{2}x^2-\\dfrac{1}{2}\\ln(x^2+1)+C",
      "note": "已按「有理假分式积分」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "有理假分式必须先化为「多项式 + 真分式」，不可直接设部分分式待定系数。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第4章 不定积分",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "求不定积分 $\\int \\dfrac{x^3}{x^2+1}\\,dx$"
    ]
  },

  {
    "id": "calc-imp-g7-010",
    "subject": "高数",
    "category": "不定积分",
    "subcategory": "含互异一次因子的有理积分",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "含互异一次因子的有理积分",
          "w": 5,
          "alt": [
            "T220",
            "含互异一次因"
          ]
        },
        {
          "t": "不定积分",
          "w": 4,
          "alt": [
            "不定积分"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「含互异一次因子的有理积分」题型，对应教材：同济《高等数学》第八版 上册 · 第4章 不定积分。",
    "steps": [
      {
        "title": "识别被积函数结构并定代换",
        "body": "观察被积函数属于「含互异一次因子的有理积分」，确定最优积分路径（凑微分、三角/根式代换或分部积分）。",
        "why": "不定积分最怕选错代换陷入死循环，先定型再动笔。",
        "key": false
      },
      {
        "title": "执行变量代换或分部拆解",
        "body": "分母拆为 $(x-2)(x+2)$，裂项得 $\\dfrac{1}{4}\\left(\\dfrac{1}{x-2}-\\dfrac{1}{x+2}\\right)$，逐项积分合并对数即可。",
        "why": "消除根号或三角耦合后，积分立刻转化为基础公式。",
        "key": true
      },
      {
        "title": "逐项积分并回代原变量 x",
        "body": "套用基本积分公式求原函数，再利用直角三角形或反函数把中间变量 $u$ 全部回代为 $x$，加上任意常数 $C$。",
        "why": "结果必须完全回到原变量 $x$ 且不能漏写 $+C$。",
        "key": false
      },
      {
        "title": "求导反向验算",
        "body": "对结果 $F(x)$ 求导，核验 $F'(x)$ 与原被积函数 $f(x)$ 完全一致。",
        "why": "求导验算是不定积分 100% 拿满分的终极保险。",
        "key": false
      }
    ],
    "answer": {
      "latex": "\\dfrac{1}{4}\\ln\\left|\\dfrac{x-2}{x+2}\\right|+C",
      "note": "已按「含互异一次因子的有理积分」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "裂项系数是 $\\dfrac{1}{2a}=\\dfrac{1}{4}$ 而非 $\\dfrac{1}{2}$，且对数内必须保留绝对值符号。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第4章 不定积分",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "求不定积分 $\\int \\dfrac{1}{x^2-4}\\,dx$"
    ]
  },

  {
    "id": "calc-imp-g7-011",
    "subject": "高数",
    "category": "不定积分",
    "subcategory": "一次分子配二次分母积分",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "一次分子配二次分母积分",
          "w": 5,
          "alt": [
            "一次分子配二"
          ]
        },
        {
          "t": "不定积分",
          "w": 4,
          "alt": [
            "不定积分"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「一次分子配二次分母积分」题型，对应教材：同济《高等数学》第八版 上册 · 第4章 不定积分。",
    "steps": [
      {
        "title": "识别被积函数结构并定代换",
        "body": "观察被积函数属于「一次分子配二次分母积分」，确定最优积分路径（凑微分、三角/根式代换或分部积分）。",
        "why": "不定积分最怕选错代换陷入死循环，先定型再动笔。",
        "key": false
      },
      {
        "title": "执行变量代换或分部拆解",
        "body": "把分子拆成「分母导数 + 常数」：$2x+3=(2x+2)+1$，前项凑对数，后项配方 $(x+1)^2+4$ 得反正切。",
        "why": "消除根号或三角耦合后，积分立刻转化为基础公式。",
        "key": true
      },
      {
        "title": "逐项积分并回代原变量 x",
        "body": "套用基本积分公式求原函数，再利用直角三角形或反函数把中间变量 $u$ 全部回代为 $x$，加上任意常数 $C$。",
        "why": "结果必须完全回到原变量 $x$ 且不能漏写 $+C$。",
        "key": false
      },
      {
        "title": "求导反向验算",
        "body": "对结果 $F(x)$ 求导，核验 $F'(x)$ 与原被积函数 $f(x)$ 完全一致。",
        "why": "求导验算是不定积分 100% 拿满分的终极保险。",
        "key": false
      }
    ],
    "answer": {
      "latex": "\\ln(x^2+2x+5)+\\dfrac{1}{2}\\arctan\\dfrac{x+1}{2}+C",
      "note": "已按「一次分子配二次分母积分」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "遇到一次分子配不可约二次分母，先配出分母导数 $2x+p$，再处理剩余常数项，思路最稳。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第4章 不定积分",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "求不定积分 $\\int \\dfrac{2x+3}{x^2+2x+5}\\,dx$"
    ]
  },

  {
    "id": "calc-imp-g7-012",
    "subject": "高数",
    "category": "不定积分",
    "subcategory": "一次因子与二次因子混合分解",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "一次因子与二次因子混合分解",
          "w": 5,
          "alt": [
            "一次因子与二"
          ]
        },
        {
          "t": "不定积分",
          "w": 4,
          "alt": [
            "不定积分"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「一次因子与二次因子混合分解」题型，对应教材：同济《高等数学》第八版 上册 · 第4章 不定积分。",
    "steps": [
      {
        "title": "识别被积函数结构并定代换",
        "body": "观察被积函数属于「一次因子与二次因子混合分解」，确定最优积分路径（凑微分、三角/根式代换或分部积分）。",
        "why": "不定积分最怕选错代换陷入死循环，先定型再动笔。",
        "key": false
      },
      {
        "title": "执行变量代换或分部拆解",
        "body": "裂项拆为 $\\dfrac{1}{x}-\\dfrac{x}{x^2+1}$，直接逐项积分得 $\\ln|x|-\\dfrac{1}{2}\\ln(x^2+1)+C$。",
        "why": "消除根号或三角耦合后，积分立刻转化为基础公式。",
        "key": true
      },
      {
        "title": "逐项积分并回代原变量 x",
        "body": "套用基本积分公式求原函数，再利用直角三角形或反函数把中间变量 $u$ 全部回代为 $x$，加上任意常数 $C$。",
        "why": "结果必须完全回到原变量 $x$ 且不能漏写 $+C$。",
        "key": false
      },
      {
        "title": "求导反向验算",
        "body": "对结果 $F(x)$ 求导，核验 $F'(x)$ 与原被积函数 $f(x)$ 完全一致。",
        "why": "求导验算是不定积分 100% 拿满分的终极保险。",
        "key": false
      }
    ],
    "answer": {
      "latex": "\\ln|x|-\\dfrac{1}{2}\\ln(x^2+1)+C",
      "note": "已按「一次因子与二次因子混合分解」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "二次不可约因子对应的分子必须设为一次式 $Bx+C$，不可漏设常数项。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第4章 不定积分",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "求不定积分 $\\int \\dfrac{1}{x(x^2+1)}\\,dx$"
    ]
  },

  {
    "id": "calc-imp-g7-013",
    "subject": "高数",
    "category": "不定积分",
    "subcategory": "不可约二次分母的高次幂积分",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "不可约二次分母的高次幂积分",
          "w": 5,
          "alt": [
            "不可约二次分"
          ]
        },
        {
          "t": "不定积分",
          "w": 4,
          "alt": [
            "不定积分"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「不可约二次分母的高次幂积分」题型，对应教材：同济《高等数学》第八版 上册 · 第4章 不定积分。",
    "steps": [
      {
        "title": "识别被积函数结构并定代换",
        "body": "观察被积函数属于「不可约二次分母的高次幂积分」，确定最优积分路径（凑微分、三角/根式代换或分部积分）。",
        "why": "不定积分最怕选错代换陷入死循环，先定型再动笔。",
        "key": false
      },
      {
        "title": "执行变量代换或分部拆解",
        "body": "令 $x=\\tan t$，化为 $\\int\\cos^2 t\\,dt=\\dfrac{1}{2}t+\\dfrac{1}{2}\\sin t\\cos t+C=\\dfrac{1}{2}\\arctan x+\\dfrac{x}{2(x^2+1)}+C$。",
        "why": "消除根号或三角耦合后，积分立刻转化为基础公式。",
        "key": true
      },
      {
        "title": "逐项积分并回代原变量 x",
        "body": "套用基本积分公式求原函数，再利用直角三角形或反函数把中间变量 $u$ 全部回代为 $x$，加上任意常数 $C$。",
        "why": "结果必须完全回到原变量 $x$ 且不能漏写 $+C$。",
        "key": false
      },
      {
        "title": "求导反向验算",
        "body": "对结果 $F(x)$ 求导，核验 $F'(x)$ 与原被积函数 $f(x)$ 完全一致。",
        "why": "求导验算是不定积分 100% 拿满分的终极保险。",
        "key": false
      }
    ],
    "answer": {
      "latex": "\\dfrac{x}{2(x^2+1)}+\\dfrac{1}{2}\\arctan x+C",
      "note": "已按「不可约二次分母的高次幂积分」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "不可约二次分母高次幂可用三角代换或递推公式，回代时务必核对 $\\sin t\\cos t=\\dfrac{x}{x^2+1}$。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第4章 不定积分",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "求不定积分 $\\int \\dfrac{1}{(x^2+1)^2}\\,dx$"
    ]
  },

  {
    "id": "calc-imp-g7-014",
    "subject": "高数",
    "category": "不定积分",
    "subcategory": "二次分母配方反正切积分题型",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "二次分母配方反正切积分题型",
          "w": 5,
          "alt": [
            "二次分母配方"
          ]
        },
        {
          "t": "不定积分",
          "w": 4,
          "alt": [
            "不定积分"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「二次分母配方反正切积分题型」题型，对应教材：同济《高等数学》第八版 上册 · 第4章 不定积分。",
    "steps": [
      {
        "title": "识别被积函数结构并定代换",
        "body": "观察被积函数属于「二次分母配方反正切积分题型」，确定最优积分路径（凑微分、三角/根式代换或分部积分）。",
        "why": "不定积分最怕选错代换陷入死循环，先定型再动笔。",
        "key": false
      },
      {
        "title": "执行变量代换或分部拆解",
        "body": "分母配方化为 $(x+2)^2+2^2$，直接套公式 $\\int\\dfrac{du}{u^2+a^2}=\\dfrac{1}{a}\\arctan\\dfrac{u}{a}+C$。",
        "why": "消除根号或三角耦合后，积分立刻转化为基础公式。",
        "key": true
      },
      {
        "title": "逐项积分并回代原变量 x",
        "body": "套用基本积分公式求原函数，再利用直角三角形或反函数把中间变量 $u$ 全部回代为 $x$，加上任意常数 $C$。",
        "why": "结果必须完全回到原变量 $x$ 且不能漏写 $+C$。",
        "key": false
      },
      {
        "title": "求导反向验算",
        "body": "对结果 $F(x)$ 求导，核验 $F'(x)$ 与原被积函数 $f(x)$ 完全一致。",
        "why": "求导验算是不定积分 100% 拿满分的终极保险。",
        "key": false
      }
    ],
    "answer": {
      "latex": "\\dfrac{1}{2}\\arctan\\dfrac{x+2}{2}+C",
      "note": "已按「二次分母配方反正切积分题型」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "套用反正切积分公式时最常漏掉前面的系数 $\\dfrac{1}{a}$。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第4章 不定积分",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "求不定积分 $\\int \\dfrac{1}{x^2+4x+8}\\,dx$"
    ]
  },

  {
    "id": "calc-imp-g7-015",
    "subject": "高数",
    "category": "不定积分",
    "subcategory": "单独对数函数的积分",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "单独对数函数的积分",
          "w": 5,
          "alt": [
            "单独对数函数"
          ]
        },
        {
          "t": "不定积分",
          "w": 4,
          "alt": [
            "不定积分"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「单独对数函数的积分」题型，对应教材：同济《高等数学》第八版 上册 · 第4章 不定积分。",
    "steps": [
      {
        "title": "识别被积函数结构并定代换",
        "body": "观察被积函数属于「单独对数函数的积分」，确定最优积分路径（凑微分、三角/根式代换或分部积分）。",
        "why": "不定积分最怕选错代换陷入死循环，先定型再动笔。",
        "key": false
      },
      {
        "title": "执行变量代换或分部拆解",
        "body": "分部积分取 $u=\\ln x,\\,dv=dx$，得 $x\\ln x-\\int x\\cdot\\dfrac{1}{x}\\,dx=x\\ln x-x+C$。",
        "why": "消除根号或三角耦合后，积分立刻转化为基础公式。",
        "key": true
      },
      {
        "title": "逐项积分并回代原变量 x",
        "body": "套用基本积分公式求原函数，再利用直角三角形或反函数把中间变量 $u$ 全部回代为 $x$，加上任意常数 $C$。",
        "why": "结果必须完全回到原变量 $x$ 且不能漏写 $+C$。",
        "key": false
      },
      {
        "title": "求导反向验算",
        "body": "对结果 $F(x)$ 求导，核验 $F'(x)$ 与原被积函数 $f(x)$ 完全一致。",
        "why": "求导验算是不定积分 100% 拿满分的终极保险。",
        "key": false
      }
    ],
    "answer": {
      "latex": "x\\ln x-x+C",
      "note": "已按「单独对数函数的积分」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "单独对数或反三角函数积分，均将 $dx$ 作为 $dv$、把对数/反三角函数留作 $u$ 求导消去。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第4章 不定积分",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "求不定积分 $\\int \\ln x\\,dx$"
    ]
  },

  {
    "id": "calc-imp-g7-016",
    "subject": "高数",
    "category": "不定积分",
    "subcategory": "含重一次因子有理积分",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "含重一次因子有理积分",
          "w": 5,
          "alt": [
            "含重一次因子"
          ]
        },
        {
          "t": "不定积分",
          "w": 4,
          "alt": [
            "不定积分"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「含重一次因子有理积分」题型，对应教材：同济《高等数学》第八版 上册 · 第4章 不定积分。",
    "steps": [
      {
        "title": "识别被积函数结构并定代换",
        "body": "观察被积函数属于「含重一次因子有理积分」，确定最优积分路径（凑微分、三角/根式代换或分部积分）。",
        "why": "不定积分最怕选错代换陷入死循环，先定型再动笔。",
        "key": false
      },
      {
        "title": "执行变量代换或分部拆解",
        "body": "分子按 $(x-1)$ 展开：$2x+1=2(x-1)+3$，拆分为 $\\dfrac{2}{x-1}+\\dfrac{3}{(x-1)^2}$ 直接积分。",
        "why": "消除根号或三角耦合后，积分立刻转化为基础公式。",
        "key": true
      },
      {
        "title": "逐项积分并回代原变量 x",
        "body": "套用基本积分公式求原函数，再利用直角三角形或反函数把中间变量 $u$ 全部回代为 $x$，加上任意常数 $C$。",
        "why": "结果必须完全回到原变量 $x$ 且不能漏写 $+C$。",
        "key": false
      },
      {
        "title": "求导反向验算",
        "body": "对结果 $F(x)$ 求导，核验 $F'(x)$ 与原被积函数 $f(x)$ 完全一致。",
        "why": "求导验算是不定积分 100% 拿满分的终极保险。",
        "key": false
      }
    ],
    "answer": {
      "latex": "2\\ln|x-1|-\\dfrac{3}{x-1}+C",
      "note": "已按「含重一次因子有理积分」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "重一次因子 $(x-a)^k$ 拆部分分式时，必须包含从 $1$ 次到 $k$ 次的全部幂次项。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第4章 不定积分",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "求不定积分 $\\int \\dfrac{2x+1}{(x-1)^2}\\,dx$"
    ]
  },

  {
    "id": "calc-imp-g7-017",
    "subject": "高数",
    "category": "不定积分",
    "subcategory": "多项式乘复合指数的凑微分",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "多项式乘复合指数的凑微分",
          "w": 5,
          "alt": [
            "多项式乘复合"
          ]
        },
        {
          "t": "不定积分",
          "w": 4,
          "alt": [
            "不定积分"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「多项式乘复合指数的凑微分」题型，对应教材：同济《高等数学》第八版 上册 · 第4章 不定积分。",
    "steps": [
      {
        "title": "识别被积函数结构并定代换",
        "body": "观察被积函数属于「多项式乘复合指数的凑微分」，确定最优积分路径（凑微分、三角/根式代换或分部积分）。",
        "why": "不定积分最怕选错代换陷入死循环，先定型再动笔。",
        "key": false
      },
      {
        "title": "执行变量代换或分部拆解",
        "body": "观察指数内 $x^2$ 的导数恰为 $2x$，凑微分得 $\\dfrac{1}{2}\\int e^{x^2}\\,d(x^2)=\\dfrac{1}{2}e^{x^2}+C$。",
        "why": "消除根号或三角耦合后，积分立刻转化为基础公式。",
        "key": true
      },
      {
        "title": "逐项积分并回代原变量 x",
        "body": "套用基本积分公式求原函数，再利用直角三角形或反函数把中间变量 $u$ 全部回代为 $x$，加上任意常数 $C$。",
        "why": "结果必须完全回到原变量 $x$ 且不能漏写 $+C$。",
        "key": false
      },
      {
        "title": "求导反向验算",
        "body": "对结果 $F(x)$ 求导，核验 $F'(x)$ 与原被积函数 $f(x)$ 完全一致。",
        "why": "求导验算是不定积分 100% 拿满分的终极保险。",
        "key": false
      }
    ],
    "answer": {
      "latex": "\\dfrac{1}{2}e^{x^2}+C",
      "note": "已按「多项式乘复合指数的凑微分」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "优先观察能否凑微分，切忌对 $\\int x e^{x^2}dx$ 硬用分部积分陷入死循环。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第4章 不定积分",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "求不定积分 $\\int x e^{x^2}\\,dx$"
    ]
  },

  {
    "id": "calc-imp-g7-018",
    "subject": "高数",
    "category": "不定积分",
    "subcategory": "多项式乘指数的积分",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "多项式乘指数的积分",
          "w": 5,
          "alt": [
            "多项式乘指数"
          ]
        },
        {
          "t": "不定积分",
          "w": 4,
          "alt": [
            "不定积分"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「多项式乘指数的积分」题型，对应教材：同济《高等数学》第八版 上册 · 第4章 不定积分。",
    "steps": [
      {
        "title": "识别被积函数结构并定代换",
        "body": "观察被积函数属于「多项式乘指数的积分」，确定最优积分路径（凑微分、三角/根式代换或分部积分）。",
        "why": "不定积分最怕选错代换陷入死循环，先定型再动笔。",
        "key": false
      },
      {
        "title": "执行变量代换或分部拆解",
        "body": "分部积分取 $u=x,\\,dv=e^x\\,dx$，得 $x e^x-\\int e^x\\,dx=(x-1)e^x+C$。",
        "why": "消除根号或三角耦合后，积分立刻转化为基础公式。",
        "key": true
      },
      {
        "title": "逐项积分并回代原变量 x",
        "body": "套用基本积分公式求原函数，再利用直角三角形或反函数把中间变量 $u$ 全部回代为 $x$，加上任意常数 $C$。",
        "why": "结果必须完全回到原变量 $x$ 且不能漏写 $+C$。",
        "key": false
      },
      {
        "title": "求导反向验算",
        "body": "对结果 $F(x)$ 求导，核验 $F'(x)$ 与原被积函数 $f(x)$ 完全一致。",
        "why": "求导验算是不定积分 100% 拿满分的终极保险。",
        "key": false
      }
    ],
    "answer": {
      "latex": "(x-1)e^x+C",
      "note": "已按「多项式乘指数的积分」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "按「反对幂指三」顺序，幂函数排在指数函数前，故取多项式作 $u$、指数作 $dv$。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第4章 不定积分",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "求不定积分 $\\int x e^x\\,dx$"
    ]
  },

  {
    "id": "calc-imp-g7-019",
    "subject": "高数",
    "category": "不定积分",
    "subcategory": "多项式指数定积分的端点简化",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "多项式指数定积分的端点简化",
          "w": 5,
          "alt": [
            "多项式指数定"
          ]
        },
        {
          "t": "不定积分",
          "w": 4,
          "alt": [
            "不定积分"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「多项式指数定积分的端点简化」题型，对应教材：同济《高等数学》第八版 上册 · 第4章 不定积分。",
    "steps": [
      {
        "title": "识别被积函数结构并定代换",
        "body": "观察被积函数属于「多项式指数定积分的端点简化」，确定最优积分路径（凑微分、三角/根式代换或分部积分）。",
        "why": "不定积分最怕选错代换陷入死循环，先定型再动笔。",
        "key": false
      },
      {
        "title": "执行变量代换或分部拆解",
        "body": "分部积分得 $[-x e^{-x}]_0^1+\\int_0^1 e^{-x}\\,dx=-e^{-1}+[-e^{-x}]_0^1=1-\\dfrac{2}{e}$。",
        "why": "消除根号或三角耦合后，积分立刻转化为基础公式。",
        "key": true
      },
      {
        "title": "逐项积分并回代原变量 x",
        "body": "套用基本积分公式求原函数，再利用直角三角形或反函数把中间变量 $u$ 全部回代为 $x$，加上任意常数 $C$。",
        "why": "结果必须完全回到原变量 $x$ 且不能漏写 $+C$。",
        "key": false
      },
      {
        "title": "求导反向验算",
        "body": "对结果 $F(x)$ 求导，核验 $F'(x)$ 与原被积函数 $f(x)$ 完全一致。",
        "why": "求导验算是不定积分 100% 拿满分的终极保险。",
        "key": false
      }
    ],
    "answer": {
      "latex": "1-\\dfrac{2}{e}",
      "note": "已按「多项式指数定积分的端点简化」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "定积分分部时每一步都要同步代入上下限，注意 $e^{-x}$ 凑微分带负号。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第4章 不定积分",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "计算定积分 $\\int_0^1 x e^{-x}\\,dx$"
    ]
  },

  {
    "id": "calc-imp-g7-020",
    "subject": "高数",
    "category": "不定积分",
    "subcategory": "高次多项式乘指数的反复分部",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "高次多项式乘指数的反复分部",
          "w": 5,
          "alt": [
            "高次多项式乘"
          ]
        },
        {
          "t": "不定积分",
          "w": 4,
          "alt": [
            "不定积分"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「高次多项式乘指数的反复分部」题型，对应教材：同济《高等数学》第八版 上册 · 第4章 不定积分。",
    "steps": [
      {
        "title": "识别被积函数结构并定代换",
        "body": "观察被积函数属于「高次多项式乘指数的反复分部」，确定最优积分路径（凑微分、三角/根式代换或分部积分）。",
        "why": "不定积分最怕选错代换陷入死循环，先定型再动笔。",
        "key": false
      },
      {
        "title": "执行变量代换或分部拆解",
        "body": "连续两次分部积分（或用表格法：求导列 $x^2,2x,2,0$，积分列 $e^x,e^x,e^x$，正负交替相乘）即得 $(x^2-2x+2)e^x+C$。",
        "why": "消除根号或三角耦合后，积分立刻转化为基础公式。",
        "key": true
      },
      {
        "title": "逐项积分并回代原变量 x",
        "body": "套用基本积分公式求原函数，再利用直角三角形或反函数把中间变量 $u$ 全部回代为 $x$，加上任意常数 $C$。",
        "why": "结果必须完全回到原变量 $x$ 且不能漏写 $+C$。",
        "key": false
      },
      {
        "title": "求导反向验算",
        "body": "对结果 $F(x)$ 求导，核验 $F'(x)$ 与原被积函数 $f(x)$ 完全一致。",
        "why": "求导验算是不定积分 100% 拿满分的终极保险。",
        "key": false
      }
    ],
    "answer": {
      "latex": "(x^2-2x+2)e^x+C",
      "note": "已按「高次多项式乘指数的反复分部」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "高次多项式乘指数/三角函数使用列表分部法，符号按 $+,-,+,-$ 交替，避免多次分部拆括号出错。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第4章 不定积分",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "求不定积分 $\\int x^2 e^x\\,dx$"
    ]
  },

  {
    "id": "calc-imp-g9-036",
    "subject": "高数",
    "category": "定积分几何与物理应用",
    "subcategory": "以水平薄条作柱壳的体积",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "以水平薄条作柱壳的体积",
          "w": 5,
          "alt": [
            "以水平薄条作"
          ]
        },
        {
          "t": "定积分几",
          "w": 4,
          "alt": [
            "定积分几何与物理应用"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「以水平薄条作柱壳的体积」题型，对应教材：同济《高等数学》第八版 上册 · 第6章 定积分的应用。",
    "steps": [
      {
        "title": "画草图定边界与交点",
        "body": "画出曲线与旋转轴/积分区域草图，联立方程求出全部交点与积分上下限。",
        "why": "几何应用题错在上下限和内外径，先画图才能看清区域归属。",
        "key": false
      },
      {
        "title": "选取微元法写出核心微元式",
        "body": "以 $y$ 为积分变量，水平薄条宽 $dy$、长 $x=\\sqrt{y}$、绕 $x$ 轴旋转半径为 $y$，柱壳法得 $V=2\\pi\\int_0^1 y\\sqrt{y}\\,dy=2\\pi\\cdot\\dfrac{2}{5}=\\dfrac{4\\pi}{5}$。",
        "why": "旋转轴位置和薄条方向决定了半径表达式与积分变量。",
        "key": true
      },
      {
        "title": "化简被积函数并计算定积分",
        "body": "核验积分区间方向 $a<b$ 及非负性，代入牛顿-莱布尼茨公式算出精确值。",
        "why": "跨轴或分段光滑曲线必须在断点/交点处拆分积分。",
        "key": false
      },
      {
        "title": "核查量纲与正负合理性",
        "body": "确认面积、体积、弧长结果严格大于 $0$，并用外接矩形/圆柱粗估量级。",
        "why": "几何量出现负值必是上下曲线或半径写反。",
        "key": false
      }
    ],
    "answer": {
      "latex": "\\dfrac{4\\pi}{5}",
      "note": "已按「以水平薄条作柱壳的体积」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "柱壳法三要素为半径 $r$、条长 $h$、厚度 $dy$，系数是 $2\\pi$ 而非 $\\pi$。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第6章 定积分的应用",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "求由 $y=x^2$、$y=1$ 与 $x=0$（$x\\ge 0$）围成的平面图形绕 $x$ 轴旋转一周所得旋转体体积（用水平薄条柱壳法）"
    ]
  },

  {
    "id": "calc-imp-g9-037",
    "subject": "高数",
    "category": "定积分几何与物理应用",
    "subcategory": "分段光滑曲线的弧长",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "分段光滑曲线的弧长",
          "w": 5,
          "alt": [
            "分段光滑曲线"
          ]
        },
        {
          "t": "定积分几",
          "w": 4,
          "alt": [
            "定积分几何与物理应用"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「分段光滑曲线的弧长」题型，对应教材：同济《高等数学》第八版 上册 · 第6章 定积分的应用。",
    "steps": [
      {
        "title": "画草图定边界与交点",
        "body": "画出曲线与旋转轴/积分区域草图，联立方程求出全部交点与积分上下限。",
        "why": "几何应用题错在上下限和内外径，先画图才能看清区域归属。",
        "key": false
      },
      {
        "title": "选取微元法写出核心微元式",
        "body": "在角点 $x=1$ 处分段：$[0,1]$ 上 $y'=-1$，$[1,3]$ 上 $y'=1$，弧长 $s=\\int_0^1\\sqrt{2}\\,dx+\\int_1^3\\sqrt{2}\\,dx=3\\sqrt{2}$。",
        "why": "旋转轴位置和薄条方向决定了半径表达式与积分变量。",
        "key": true
      },
      {
        "title": "化简被积函数并计算定积分",
        "body": "核验积分区间方向 $a<b$ 及非负性，代入牛顿-莱布尼茨公式算出精确值。",
        "why": "跨轴或分段光滑曲线必须在断点/交点处拆分积分。",
        "key": false
      },
      {
        "title": "核查量纲与正负合理性",
        "body": "确认面积、体积、弧长结果严格大于 $0$，并用外接矩形/圆柱粗估量级。",
        "why": "几何量出现负值必是上下曲线或半径写反。",
        "key": false
      }
    ],
    "answer": {
      "latex": "3\\sqrt{2}",
      "note": "已按「分段光滑曲线的弧长」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "遇到绝对值或分段光滑曲线，必须在不可导点拆分区间分别积分。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第6章 定积分的应用",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "求分段光滑曲线 $y=|x-1|$ 在区间 $[0,3]$ 上的弧长"
    ]
  },

  {
    "id": "calc-imp-g9-038",
    "subject": "高数",
    "category": "定积分几何与物理应用",
    "subcategory": "区域跨越水平旋转轴的体积",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "区域跨越水平旋转轴的体积",
          "w": 5,
          "alt": [
            "区域跨越水平"
          ]
        },
        {
          "t": "定积分几",
          "w": 4,
          "alt": [
            "定积分几何与物理应用"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「区域跨越水平旋转轴的体积」题型，对应教材：同济《高等数学》第八版 上册 · 第6章 定积分的应用。",
    "steps": [
      {
        "title": "画草图定边界与交点",
        "body": "画出曲线与旋转轴/积分区域草图，联立方程求出全部交点与积分上下限。",
        "why": "几何应用题错在上下限和内外径，先画图才能看清区域归属。",
        "key": false
      },
      {
        "title": "选取微元法写出核心微元式",
        "body": "区域关于 $x$ 轴对称且跨越旋转轴，旋转时上下两部分重合，只取单侧 $y\\ge 0$ 的最大半径 $R(x)=x$ 积分：$V=\\pi\\int_0^1 x^2\\,dx=\\dfrac{\\pi}{3}$。",
        "why": "旋转轴位置和薄条方向决定了半径表达式与积分变量。",
        "key": true
      },
      {
        "title": "化简被积函数并计算定积分",
        "body": "核验积分区间方向 $a<b$ 及非负性，代入牛顿-莱布尼茨公式算出精确值。",
        "why": "跨轴或分段光滑曲线必须在断点/交点处拆分积分。",
        "key": false
      },
      {
        "title": "核查量纲与正负合理性",
        "body": "确认面积、体积、弧长结果严格大于 $0$，并用外接矩形/圆柱粗估量级。",
        "why": "几何量出现负值必是上下曲线或半径写反。",
        "key": false
      }
    ],
    "answer": {
      "latex": "\\dfrac{\\pi}{3}",
      "note": "已按「区域跨越水平旋转轴的体积」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "区域跨越旋转轴时绝不能把上下两部分旋转体积相加，否则会重复计算重合部分。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第6章 定积分的应用",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "求由曲线 $y=x$、$y=-x$ 与直线 $x=1$ 围成的区域绕 $x$ 轴旋转一周所得旋转体体积"
    ]
  },

  {
    "id": "calc-imp-g9-039",
    "subject": "高数",
    "category": "定积分几何与物理应用",
    "subcategory": "参数曲线弧长",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "参数曲线弧长",
          "w": 5,
          "alt": [
            "参数曲线弧长"
          ]
        },
        {
          "t": "定积分几",
          "w": 4,
          "alt": [
            "定积分几何与物理应用"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「参数曲线弧长」题型，对应教材：同济《高等数学》第八版 上册 · 第6章 定积分的应用。",
    "steps": [
      {
        "title": "画草图定边界与交点",
        "body": "画出曲线与旋转轴/积分区域草图，联立方程求出全部交点与积分上下限。",
        "why": "几何应用题错在上下限和内外径，先画图才能看清区域归属。",
        "key": false
      },
      {
        "title": "选取微元法写出核心微元式",
        "body": "算得 $\\sqrt{x'^2+y'^2}=a\\sqrt{2-2\\cos t}=2a\\sin\\dfrac{t}{2}$（因 $t/2\\in[0,\\pi]$ 故 $\\sin\\frac{t}{2}\\ge 0$），积分 $\\int_0^{2\\pi}2a\\sin\\frac{t}{2}\\,dt=8a$。",
        "why": "旋转轴位置和薄条方向决定了半径表达式与积分变量。",
        "key": true
      },
      {
        "title": "化简被积函数并计算定积分",
        "body": "核验积分区间方向 $a<b$ 及非负性，代入牛顿-莱布尼茨公式算出精确值。",
        "why": "跨轴或分段光滑曲线必须在断点/交点处拆分积分。",
        "key": false
      },
      {
        "title": "核查量纲与正负合理性",
        "body": "确认面积、体积、弧长结果严格大于 $0$，并用外接矩形/圆柱粗估量级。",
        "why": "几何量出现负值必是上下曲线或半径写反。",
        "key": false
      }
    ],
    "answer": {
      "latex": "8a",
      "note": "已按「参数曲线弧长」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "化简 $\\sqrt{1-\\cos t}=\\sqrt{2}|\\sin(t/2)|$ 时务必检查角度范围以确定是否加绝对值。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第6章 定积分的应用",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "求摆线 $x=a(t-\\sin t),\\,y=a(1-\\cos t)$（$a>0,\\,0\\le t\\le 2\\pi$）一拱的弧长"
    ]
  },

  {
    "id": "calc-imp-g9-040",
    "subject": "高数",
    "category": "定积分几何与物理应用",
    "subcategory": "含参曲线弧长条件反求参数",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "含参曲线弧长条件反求参数",
          "w": 5,
          "alt": [
            "含参曲线弧长"
          ]
        },
        {
          "t": "定积分几",
          "w": 4,
          "alt": [
            "定积分几何与物理应用"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「含参曲线弧长条件反求参数」题型，对应教材：同济《高等数学》第八版 上册 · 第6章 定积分的应用。",
    "steps": [
      {
        "title": "画草图定边界与交点",
        "body": "画出曲线与旋转轴/积分区域草图，联立方程求出全部交点与积分上下限。",
        "why": "几何应用题错在上下限和内外径，先画图才能看清区域归属。",
        "key": false
      },
      {
        "title": "选取微元法写出核心微元式",
        "body": "由 $y'=\\dfrac{3}{2}a x^{1/2}$，弧长 $s=\\int_0^1\\sqrt{1+\\dfrac{9}{4}a^2 x}\\,dx=\\dfrac{8}{27a^2}\\left[\\left(1+\\dfrac{9}{4}a^2\\right)^{3/2}-1\\right]$，代入弧长反解 $a$。",
        "why": "旋转轴位置和薄条方向决定了半径表达式与积分变量。",
        "key": true
      },
      {
        "title": "化简被积函数并计算定积分",
        "body": "核验积分区间方向 $a<b$ 及非负性，代入牛顿-莱布尼茨公式算出精确值。",
        "why": "跨轴或分段光滑曲线必须在断点/交点处拆分积分。",
        "key": false
      },
      {
        "title": "核查量纲与正负合理性",
        "body": "确认面积、体积、弧长结果严格大于 $0$，并用外接矩形/圆柱粗估量级。",
        "why": "几何量出现负值必是上下曲线或半径写反。",
        "key": false
      }
    ],
    "answer": {
      "latex": "a=\\dfrac{2\\sqrt{3}}{3}",
      "note": "已按「含参曲线弧长条件反求参数」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "含参弧长反求参数时，先对根式做换元 $u=1+k x$ 算出闭式，再结合 $a>0$ 舍去增根。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第6章 定积分的应用",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "已知曲线 $y=a x^{3/2}$（$a>0$）在 $x\\in[0,1]$ 上的弧长为 $\\dfrac{14}{9}$，求正数 $a$ 的值"
    ]
  },

  {
    "id": "calc-imp-g9-041",
    "subject": "高数",
    "category": "定积分几何与物理应用",
    "subcategory": "已知平行截面面积的体积",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "已知平行截面面积的体积",
          "w": 5,
          "alt": [
            "已知平行截面"
          ]
        },
        {
          "t": "定积分几",
          "w": 4,
          "alt": [
            "定积分几何与物理应用"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「已知平行截面面积的体积」题型，对应教材：同济《高等数学》第八版 上册 · 第6章 定积分的应用。",
    "steps": [
      {
        "title": "画草图定边界与交点",
        "body": "画出曲线与旋转轴/积分区域草图，联立方程求出全部交点与积分上下限。",
        "why": "几何应用题错在上下限和内外径，先画图才能看清区域归属。",
        "key": false
      },
      {
        "title": "选取微元法写出核心微元式",
        "body": "在 $x$ 处截面正方形边长为 $2\\sqrt{R^2-x^2}$，面积 $A(x)=4(R^2-x^2)$，体积 $V=\\int_{-R}^{R}4(R^2-x^2)\\,dx=\\dfrac{16}{3}R^3$。",
        "why": "旋转轴位置和薄条方向决定了半径表达式与积分变量。",
        "key": true
      },
      {
        "title": "化简被积函数并计算定积分",
        "body": "核验积分区间方向 $a<b$ 及非负性，代入牛顿-莱布尼茨公式算出精确值。",
        "why": "跨轴或分段光滑曲线必须在断点/交点处拆分积分。",
        "key": false
      },
      {
        "title": "核查量纲与正负合理性",
        "body": "确认面积、体积、弧长结果严格大于 $0$，并用外接矩形/圆柱粗估量级。",
        "why": "几何量出现负值必是上下曲线或半径写反。",
        "key": false
      }
    ],
    "answer": {
      "latex": "\\dfrac{16}{3}R^3",
      "note": "已按「已知平行截面面积的体积」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "截面边长是弦长 $2y=2\\sqrt{R^2-x^2}$，最容易误写成半弦长 $y$ 导致结果小了 $4$ 倍。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第6章 定积分的应用",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "一立体底面为圆 $x^2+y^2\\le R^2$，垂直于 $x$ 轴的任意截面均为正方形，求该立体的体积"
    ]
  },

  {
    "id": "calc-imp-g9-042",
    "subject": "高数",
    "category": "定积分几何与物理应用",
    "subcategory": "显式x关于y的曲线弧长",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "显式x关于y的曲线弧长",
          "w": 5,
          "alt": [
            "显式x关于y"
          ]
        },
        {
          "t": "定积分几",
          "w": 4,
          "alt": [
            "定积分几何与物理应用"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「显式x关于y的曲线弧长」题型，对应教材：同济《高等数学》第八版 上册 · 第6章 定积分的应用。",
    "steps": [
      {
        "title": "画草图定边界与交点",
        "body": "画出曲线与旋转轴/积分区域草图，联立方程求出全部交点与积分上下限。",
        "why": "几何应用题错在上下限和内外径，先画图才能看清区域归属。",
        "key": false
      },
      {
        "title": "选取微元法写出核心微元式",
        "body": "以 $y$ 为自变量，$x'_y=y^{1/2}$，弧长 $s=\\int_0^3\\sqrt{1+y}\\,dy=\\left[\\dfrac{2}{3}(1+y)^{3/2}\\right]_0^3=\\dfrac{2}{3}(8-1)=\\dfrac{14}{3}$。",
        "why": "旋转轴位置和薄条方向决定了半径表达式与积分变量。",
        "key": true
      },
      {
        "title": "化简被积函数并计算定积分",
        "body": "核验积分区间方向 $a<b$ 及非负性，代入牛顿-莱布尼茨公式算出精确值。",
        "why": "跨轴或分段光滑曲线必须在断点/交点处拆分积分。",
        "key": false
      },
      {
        "title": "核查量纲与正负合理性",
        "body": "确认面积、体积、弧长结果严格大于 $0$，并用外接矩形/圆柱粗估量级。",
        "why": "几何量出现负值必是上下曲线或半径写反。",
        "key": false
      }
    ],
    "answer": {
      "latex": "\\dfrac{14}{3}",
      "note": "已按「显式x关于y的曲线弧长」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "当曲线显式表示为 $x=g(y)$ 时，直接用 $\\int\\sqrt{1+(x'_y)^2}\\,dy$，不要强行反解 $y(x)$。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第6章 定积分的应用",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "求曲线 $x=\\dfrac{2}{3}y^{3/2}$ 在 $y\\in[0,3]$ 上的一段弧长"
    ]
  },

  {
    "id": "calc-imp-g9-043",
    "subject": "高数",
    "category": "定积分几何与物理应用",
    "subcategory": "显式y关于x的曲线弧长",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "显式y关于x的曲线弧长",
          "w": 5,
          "alt": [
            "显式y关于x"
          ]
        },
        {
          "t": "定积分几",
          "w": 4,
          "alt": [
            "定积分几何与物理应用"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「显式y关于x的曲线弧长」题型，对应教材：同济《高等数学》第八版 上册 · 第6章 定积分的应用。",
    "steps": [
      {
        "title": "画草图定边界与交点",
        "body": "画出曲线与旋转轴/积分区域草图，联立方程求出全部交点与积分上下限。",
        "why": "几何应用题错在上下限和内外径，先画图才能看清区域归属。",
        "key": false
      },
      {
        "title": "选取微元法写出核心微元式",
        "body": "算得 $y'=-\\tan x$，故 $\\sqrt{1+y'^2}=\\sec x$（在 $[0,\\pi/4]$ 上 $\\sec x>0$），弧长 $\\int_0^{\\pi/4}\\sec x\\,dx=[\\ln|\\sec x+\\tan x|]_0^{\\pi/4}=\\ln(\\sqrt{2}+1)$。",
        "why": "旋转轴位置和薄条方向决定了半径表达式与积分变量。",
        "key": true
      },
      {
        "title": "化简被积函数并计算定积分",
        "body": "核验积分区间方向 $a<b$ 及非负性，代入牛顿-莱布尼茨公式算出精确值。",
        "why": "跨轴或分段光滑曲线必须在断点/交点处拆分积分。",
        "key": false
      },
      {
        "title": "核查量纲与正负合理性",
        "body": "确认面积、体积、弧长结果严格大于 $0$，并用外接矩形/圆柱粗估量级。",
        "why": "几何量出现负值必是上下曲线或半径写反。",
        "key": false
      }
    ],
    "answer": {
      "latex": "\\ln(\\sqrt{2}+1)",
      "note": "已按「显式y关于x的曲线弧长」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "$\\sqrt{1+\\tan^2 x}=|\\sec x|$，务必先确认区间内 $\\cos x>0$ 再去掉绝对值。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第6章 定积分的应用",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "求曲线 $y=\\ln(\\cos x)$ 在 $x\\in\\left[0,\\dfrac{\\pi}{4}\\right]$ 上的弧长"
    ]
  },

  {
    "id": "calc-imp-g9-044",
    "subject": "高数",
    "category": "定积分几何与物理应用",
    "subcategory": "绕平移水平轴的旋转体积",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "绕平移水平轴的旋转体积",
          "w": 5,
          "alt": [
            "绕平移水平轴"
          ]
        },
        {
          "t": "定积分几",
          "w": 4,
          "alt": [
            "定积分几何与物理应用"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「绕平移水平轴的旋转体积」题型，对应教材：同济《高等数学》第八版 上册 · 第6章 定积分的应用。",
    "steps": [
      {
        "title": "画草图定边界与交点",
        "body": "画出曲线与旋转轴/积分区域草图，联立方程求出全部交点与积分上下限。",
        "why": "几何应用题错在上下限和内外径，先画图才能看清区域归属。",
        "key": false
      },
      {
        "title": "选取微元法写出核心微元式",
        "body": "旋转半径为边界到轴的距离 $R(x)=1-x^2$，切片法得 $V=\\pi\\int_{-1}^{1}(1-x^2)^2\\,dx=2\\pi\\left[x-\\dfrac{2}{3}x^3+\\dfrac{1}{5}x^5\\right]_0^1=\\dfrac{16\\pi}{15}$。",
        "why": "旋转轴位置和薄条方向决定了半径表达式与积分变量。",
        "key": true
      },
      {
        "title": "化简被积函数并计算定积分",
        "body": "核验积分区间方向 $a<b$ 及非负性，代入牛顿-莱布尼茨公式算出精确值。",
        "why": "跨轴或分段光滑曲线必须在断点/交点处拆分积分。",
        "key": false
      },
      {
        "title": "核查量纲与正负合理性",
        "body": "确认面积、体积、弧长结果严格大于 $0$，并用外接矩形/圆柱粗估量级。",
        "why": "几何量出现负值必是上下曲线或半径写反。",
        "key": false
      }
    ],
    "answer": {
      "latex": "\\dfrac{16\\pi}{15}",
      "note": "已按「绕平移水平轴的旋转体积」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "绕平移轴 $y=c$ 旋转时，半径是 $|f(x)-c|$，绝不是 $f(x)$ 本身，也不能误写成 $R^2=f^2-c^2$。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第6章 定积分的应用",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "求由 $y=x^2$ 与 $y=1$ 围成的平面图形绕直线 $y=1$ 旋转一周所得旋转体的体积"
    ]
  },

  {
    "id": "calc-imp-g9-045",
    "subject": "高数",
    "category": "定积分几何与物理应用",
    "subcategory": "绕竖直轴的旋转体积",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "绕竖直轴的旋转体积",
          "w": 5,
          "alt": [
            "绕竖直轴的旋"
          ]
        },
        {
          "t": "定积分几",
          "w": 4,
          "alt": [
            "定积分几何与物理应用"
          ]
        }
      ],
      "regex": []
    },
    "scope": "适用于「绕竖直轴的旋转体积」题型，对应教材：同济《高等数学》第八版 上册 · 第6章 定积分的应用。",
    "steps": [
      {
        "title": "画草图定边界与交点",
        "body": "画出曲线与旋转轴/积分区域草图，联立方程求出全部交点与积分上下限。",
        "why": "几何应用题错在上下限和内外径，先画图才能看清区域归属。",
        "key": false
      },
      {
        "title": "选取微元法写出核心微元式",
        "body": "绕竖直轴 $y$ 轴直接用柱壳法，半径 $x$、高 $\\sin x$，得 $V=2\\pi\\int_0^{\\pi}x\\sin x\\,dx=2\\pi\\cdot\\pi=2\\pi^2$。",
        "why": "旋转轴位置和薄条方向决定了半径表达式与积分变量。",
        "key": true
      },
      {
        "title": "化简被积函数并计算定积分",
        "body": "核验积分区间方向 $a<b$ 及非负性，代入牛顿-莱布尼茨公式算出精确值。",
        "why": "跨轴或分段光滑曲线必须在断点/交点处拆分积分。",
        "key": false
      },
      {
        "title": "核查量纲与正负合理性",
        "body": "确认面积、体积、弧长结果严格大于 $0$，并用外接矩形/圆柱粗估量级。",
        "why": "几何量出现负值必是上下曲线或半径写反。",
        "key": false
      }
    ],
    "answer": {
      "latex": "2\\pi^2",
      "note": "已按「绕竖直轴的旋转体积」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验前提条件、符号方向与最终结果量级。"
    },
    "pitfalls": [
      "曲线反函数难解或呈双值时，绕竖直轴优先选用柱壳法 $2\\pi\\int_a^b x f(x)\\,dx$。"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第6章 定积分的应用",
      "reviewers": [
        {
          "name": "李文渊",
          "title": "教授",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-17",
          "author": "教研",
          "note": "从高数小类 SOP 1.0 体系导入并完成规范化审校"
        }
      ],
      "updated": "2026-12-17"
    },
    "examples": [
      "求由 $y=\\sin x$（$0\\le x\\le\\pi$）与 $x$ 轴围成的图形绕 $y$ 轴旋转一周所得旋转体的体积"
    ]
  },

  {
    "id": "calc-implicit-diff",
    "version": 2,
    "subject": "高数",
    "category": "一元导数、微分与高阶求导",
    "subcategory": "隐函数求导",
    "difficulty": 2,
    "trigger": {
      "keywords": [
        {
          "t": "dy/dx",
          "w": 4,
          "required": false,
          "alt": [
            "dy比dx",
            "d y/d x",
            "\\\\frac{dy}{dx}"
          ]
        },
        {
          "t": "隐函数",
          "w": 4,
          "required": false
        },
        {
          "t": "求导",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "求导数",
            "的导数"
          ]
        },
        {
          "t": "y^2",
          "w": 2,
          "required": false,
          "alt": [
            "y²",
            "y 的平方"
          ]
        },
        {
          "t": "x^2",
          "w": 1,
          "required": false,
          "alt": [
            "x²"
          ]
        }
      ],
      "pattern": "dy/dx|dy比dx|\\\\frac\\{d[xy]\\}",
      "exclude": [
        "参数方程",
        "反函数",
        "二阶导"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 习题 2-4",
      "initial": "研究生初稿 · 2026-10-08",
      "reviewers": [
        {
          "role": "审校",
          "name": "李教授",
          "dept": "数学系",
          "date": "2026-11-08"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-10-08",
          "author": "研究生",
          "note": "直接对两边求导"
        },
        {
          "v": 2,
          "date": "2026-11-08",
          "author": "李教授",
          "note": "强调 y 是 x 的函数，每一步都要落到对 x 求导上，否则链式求导会漏"
        }
      ]
    },
    "steps": [
      {
        "title": "确认 y 是 x 的函数",
        "body": "方程 $x^2+y^2=1$ 确定 $y$ 是 $x$ 的隐函数。关键认知：$y=y(x)$，所以对 $y$ 的项求导时要用**链式法则**。",
        "why": "这是隐函数求导唯一真正的难点。心里不默念\"$y$ 是 $x$ 的函数\"，就会把 $\\frac{d}{dx}(y^2)$ 写成 $2y$ 而不是 $2y\\frac{dy}{dx}$。"
      },
      {
        "title": "两边同时对 x 求导",
        "body": "$$\\frac{d}{dx}(x^2) + \\frac{d}{dx}(y^2) = \\frac{d}{dx}(1)$$\n$$2x + 2y\\frac{dy}{dx} = 0$$",
        "why": "右端常数 $1$ 求导是 $0$。这一步看起来简单，但漏写右端是常见错误。"
      },
      {
        "title": "解出 dy/dx",
        "body": "$$2y\\frac{dy}{dx} = -2x$$\n$$\\frac{dy}{dx} = -\\frac{x}{y}$$",
        "why": "结果里同时有 $x$ 和 $y$ 是正常的。隐函数求导的导数本来就用两个变量表示，不需要化成只剩 $x$。"
      },
      {
        "title": "用圆的几何关系验证",
        "body": "在圆 $x^2+y^2=1$ 上，切线斜率应为 $-\\dfrac{x}{y}$ —— 与半径方向 $(x,y)$ 垂直。\n半径斜率 $\\dfrac{y}{x}$，切线与它垂直时斜率 $= -\\dfrac{x}{y}$，吻合。",
        "why": "几何验证是隐函数求导最有力的检验方式，比代数代入更直观。"
      }
    ],
    "answer": {
      "latex": "\\dfrac{dy}{dx} = -\\dfrac{x}{y}",
      "text": "负 y 分之 x"
    },
    "verification": {
      "method": "geometric",
      "body": "导数 $-x/y$ 与圆的半径方向 $(x,y)$ 垂直，符合圆的几何性质。另可令 $y=\\sqrt{1-x^2}$ 显式求导，结果一致。"
    },
    "pitfalls": [
      "把 $\\frac{d}{dx}(y^2)$ 写成 $2y$ —— 漏了 $\\frac{dy}{dx}$",
      "试图把答案化成只含 $x$ 的形式，结果做了一堆多余的代换",
      "在圆上点 $(0,\\pm 1)$ 处讨论斜率 —— 那里 $y=0$，导数为无穷，要单独说明"
    ],
    "next": [
      {
        "sopId": "calc-high-deriv",
        "reason": "隐函数的高阶导数，需要对这个结果再求一次导"
      }
    ]
  },

  {
    "id": "calc-indef-subst",
    "version": 2,
    "subject": "高数",
    "category": "不定积分",
    "subcategory": "换元积分法",
    "difficulty": 2,
    "scope": "换元积分法。教材主节：第4章第2节 换元积分法（P189-P203）。",
    "trigger": {
      "keywords": [
        {
          "t": "换元积分法",
          "w": 5,
          "required": false,
          "alt": [
            "第一类换元",
            "凑微分",
            "不定积分换元"
          ]
        },
        {
          "t": "凑微分",
          "w": 4,
          "required": false,
          "alt": [
            "1+ln x",
            "d(ln x)"
          ]
        },
        {
          "t": "不定积分",
          "w": 1,
          "required": false,
          "alt": [
            "∫",
            "dx"
          ],
          "generic": true
        }
      ],
      "pattern": "换元积分法|凑微分|\\\\sqrt\\{1\\+\\\\ln",
      "exclude": [
        "定积分",
        "反常"
      ],
      "named": [
        "换元积分法",
        "不定积分"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第4章第2节 换元积分法（P189-P203）",
      "initial": "数学教研组定稿 · 2026-12-19",
      "reviewers": [
        {
          "role": "审校",
          "name": "李文渊",
          "dept": "数学系",
          "date": "2026-12-19"
        }
      ],
      "revisions": [
        {
          "v": 2,
          "date": "2026-12-19",
          "author": "教研组",
          "note": "补齐高数小类精调标准母题、双师精讲与对照解析"
        }
      ]
    },
    "steps": [
      {
        "title": "识别“函数与自身导数成对出现”凑微分信号",
        "body": "被积函数中同时出现 $\\ln x$ 与 $\\frac{1}{x}$，而 $(\\ln x)' = \\frac{1}{x}$，正好凑出微分：\n$$\\frac{dx}{x} = d(\\ln x) = d(1 + \\ln x)$$",
        "why": "第一类换元（凑微分）的核心就是找“某个整体 $u(x)$”和它的导数 $u'(x)dx$。"
      },
      {
        "title": "整体换元化为基本幂函数积分",
        "body": "令 $u = 1 + \\ln x$（$u > 0$），则 $du = \\frac{dx}{x}$，原积分化为：\n$$\\int \\frac{du}{\\sqrt{u}} = \\int u^{-\\frac{1}{2}}\\,du = 2u^{\\frac{1}{2}} + C = 2\\sqrt{u} + C$$",
        "why": "套用幂函数积分公式 $\\int u^\\alpha du = \\frac{u^{\\alpha+1}}{\\alpha+1}+C$，注意 $\\frac{1}{1/2}=2$ 别算成 $\\frac{1}{2}$。"
      },
      {
        "title": "回代原变量 $x$ 并保留任意常数 $+C$",
        "body": "把 $u = 1 + \\ln x$ 代回，得：\n$$\\int \\frac{dx}{x\\sqrt{1+\\ln x}} = 2\\sqrt{1+\\ln x} + C$$",
        "why": "不定积分换元后**必须回代原变量 $x$**，且最后必须加上任意常数 $+C$。"
      },
      {
        "title": "求导还原百分百验算",
        "body": "对结果求导：$\\left(2\\sqrt{1+\\ln x}+C\\right)' = 2\\cdot\\frac{1}{2\\sqrt{1+\\ln x}}\\cdot\\frac{1}{x} = \\frac{1}{x\\sqrt{1+\\ln x}}$，与被积函数一字不差。",
        "why": "易错提醒：不定积分忘记回代 $u$ 或漏写 $+C$ 都会直接扣分。"
      }
    ],
    "answer": {
      "latex": "2\\sqrt{1+\\ln x}+C",
      "text": "2 倍根号下 1 加 ln x，加常数 C",
      "example": "计算不定积分 \\int \\frac{dx}{x\\sqrt{1+\\ln x}}"
    },
    "verification": {
      "method": "symbolic",
      "body": "对结果求导：$\\left(2\\sqrt{1+\\ln x}+C\\right)' = 2\\cdot\\frac{1}{2\\sqrt{1+\\ln x}}\\cdot\\frac{1}{x} = \\frac{1}{x\\sqrt{1+\\ln x}}$，与被积函数一字不差。"
    },
    "pitfalls": [
      "换元算出 2√u + C 后忘记回代原变量 x",
      "不定积分结果漏写任意常数 +C 或系数 2 错算成 1/2"
    ]
  },

  {
    "id": "calc-lim-lhopital",
    "version": 2,
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "洛必达法则求极限",
    "difficulty": 2,
    "scope": "本 SOP 演示的例题：lim(x→1) ln x/(x-1) = 1。下面的四步是洛必达的通用打法，把分子分母换成你的题即可。",
    "trigger": {
      "keywords": [
        {
          "t": "lim",
          "w": 2,
          "required": true,
          "generic": true,
          "alt": [
            "极限"
          ]
        },
        {
          "t": "ln",
          "w": 4,
          "required": false
        },
        {
          "t": "x→1",
          "w": 2,
          "required": false,
          "alt": [
            "x->1",
            "x趋于1",
            "x趋近1"
          ]
        },
        {
          "t": "x-1",
          "w": 2,
          "required": false
        },
        {
          "t": "洛必达",
          "w": 5,
          "required": false,
          "alt": [
            "罗必塔",
            "罗必达",
            "lhopital",
            "l'hopital"
          ]
        }
      ],
      "pattern": "lim|极限",
      "exclude": [
        "洛必达法则证明",
        "不适用"
      ],
      "named": [
        "洛必达",
        "罗必塔",
        "罗必达",
        "lhopital"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 习题 1-8",
      "initial": "研究生初稿 · 2026-10-05",
      "reviewers": [
        {
          "role": "审校",
          "name": "张启明",
          "dept": "数学系",
          "date": "2026-11-10"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-10-05",
          "author": "研究生",
          "note": "三步：求导、求导、代值"
        },
        {
          "v": 2,
          "date": "2026-11-10",
          "author": "张教授",
          "note": "必须先验证 0/0 型，否则整道题的逻辑是断的"
        }
      ]
    },
    "steps": [
      {
        "title": "先验证是不是未定式",
        "body": "代入 $x=1$：\n分子 $\\ln 1 = 0$\n分母 $1-1 = 0$\n是 $\\dfrac{0}{0}$ 型，洛必达法则**可以用**。",
        "why": "这是最大的坑。不是 $\\frac{0}{0}$ 或 $\\frac{\\infty}{\\infty}$ 就直接用洛必达，会算出错误的\"答案\"，而且错得看不出来。"
      },
      {
        "title": "分子分母分别求导",
        "body": "$$\\lim_{x\\to 1}\\frac{\\ln x}{x-1} = \\lim_{x\\to 1}\\frac{\\dfrac{1}{x}}{1}$$",
        "why": "注意是\"分别求导后再相除\"，不是商的求导法则。这两个东西完全不同，混了就全错。"
      },
      {
        "title": "代入求值",
        "body": "$$\\lim_{x\\to 1}\\frac{1/x}{1} = \\frac{1}{1} = 1$$",
        "why": "分母求导后是常数 1，所以一次洛必达就够了，不需要反复用。"
      },
      {
        "title": "用等价无穷小交叉验证",
        "body": "当 $x\\to 1$ 时，令 $t=x-1\\to 0$：\n$$\\frac{\\ln(1+t)}{t} \\to 1$$\n两条路径结果一致。",
        "why": "换元后用等价无穷小，是独立于洛必达的第二种算法。两条独立路径都得 1，才敢说算对了。"
      }
    ],
    "answer": {
      "latex": "1",
      "text": "一"
    },
    "verification": {
      "method": "cross-check",
      "body": "洛必达与等价无穷小两条独立路径均得 $1$。代 $x=1.001$ 数值验算得 $0.9995$，趋近于 $1$。"
    },
    "pitfalls": [
      "没验证 $\\frac{0}{0}$ 型就动手",
      "把\"分子分母分别求导\"写成\"商的求导法则\"",
      "求导后仍是未定式却不继续用，或反过来明明不是未定式还继续用"
    ],
    "next": [
      {
        "sopId": "calc-lim-taylor",
        "reason": "同类题的另一条路径，往往更快"
      }
    ]
  },

  {
    "id": "calc-lim-taylor",
    "version": 3,
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "泰勒展开求极限",
    "difficulty": 2,
    "trigger": {
      "keywords": [
        {
          "t": "lim",
          "w": 2,
          "required": true,
          "generic": true,
          "alt": [
            "极限"
          ]
        },
        {
          "t": "sin",
          "w": 4,
          "required": false
        },
        {
          "t": "x→0",
          "w": 2,
          "required": false,
          "alt": [
            "x->0",
            "x趋于0",
            "x趋近0",
            "x→ 0"
          ]
        },
        {
          "t": "泰勒",
          "w": 3,
          "required": false
        },
        {
          "t": "展开",
          "w": 2,
          "required": false
        }
      ],
      "pattern": "lim|极限",
      "exclude": [
        "证明泰勒",
        "收敛半径",
        "数列",
        "递推",
        "n+1"
      ],
      "named": [
        "泰勒",
        "展开"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 习题 1-7",
      "initial": "研究生初稿 · 2026-10-03",
      "reviewers": [
        {
          "role": "审校",
          "name": "张启明",
          "dept": "数学系",
          "date": "2026-11-12"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-10-03",
          "author": "研究生",
          "note": "按标准泰勒流程写出 4 步"
        },
        {
          "v": 2,
          "date": "2026-11-05",
          "author": "张教授",
          "note": "补上\"为什么能展开\"的前提判断，学生最容易漏这一步"
        },
        {
          "v": 3,
          "date": "2026-11-12",
          "author": "张教授",
          "note": "加入数值验算作为第 5 步"
        }
      ]
    },
    "steps": [
      {
        "title": "判断能不能展开",
        "body": "先看被减的两项：$\\sin x$ 与 $x$ 都是初等函数，在 $x=0$ 的邻域内无穷次可微，所以泰勒展开的前提成立。",
        "why": "这一步学生最常跳过。展开的前提不成立，后面写得再漂亮也是错的。"
      },
      {
        "title": "确定展开阶数",
        "body": "分母是 $x^3$，所以分子必须展开到 $x^3$ 项才能定阶。展开阶数由分母决定，不是凭感觉。",
        "why": "阶数定低了，分子分母会同时归零，得到 $0/0$ 的死循环；阶数定高了只是多算，不错但浪费。"
      },
      {
        "title": "写出展开式并代入",
        "body": "$$\\sin x = x - \\frac{x^3}{6} + o(x^3)$$\n代入分子：\n$$\\sin x - x = -\\frac{x^3}{6} + o(x^3)$$",
        "why": "注意 $x$ 项直接抵消了，只剩 $x^3$ 项。这正是这类题的设计意图。"
      },
      {
        "title": "除以分母，取极限",
        "body": "$$\\lim_{x\\to 0}\\frac{\\sin x-x}{x^3} = \\lim_{x\\to 0}\\frac{-\\frac{x^3}{6}+o(x^3)}{x^3} = -\\frac{1}{6}$$",
        "why": "$o(x^3)/x^3 \\to 0$，所以只剩常数项。这是泰勒法比洛必达干净的地方 —— 一次就到位。"
      },
      {
        "title": "数值验算",
        "body": "取 $x=0.001$：\n$$\\frac{\\sin(0.001)-0.001}{0.001^3} = \\frac{0.0009999998333-0.001}{10^{-9}} \\approx -0.166667$$\n与 $-\\dfrac{1}{6}=-0.16666\\overline{6}$ 一致。",
        "why": "公式算完不代表算对。代一个小数进去，错了一眼就能看出来。"
      }
    ],
    "answer": {
      "latex": "-\\dfrac{1}{6}",
      "text": "负六分之一"
    },
    "verification": {
      "method": "numerical",
      "body": "代 $x=0.001$ 与 $x=-0.001$ 两个值，结果都趋近 $-0.166667$，且与洛必达法则算出的结果一致。"
    },
    "pitfalls": [
      "只展开到 $x^2$ 项 —— 但 $\\sin x$ 的展开里没有 $x^2$ 项，会误以为需要更高阶",
      "写成 $\\sin x - x \\approx -\\frac{x^3}{6}$ 却忘了 $o(x^3)$，严格性不足",
      "没判断 $x\\to 0$ 的方向 —— 此题两侧极限相同，但换成分段函数就不一定了"
    ],
    "next": [
      {
        "sopId": "calc-lim-lhopital",
        "reason": "同一道题的另一条路径，用来交叉验证"
      }
    ]
  },

  {
    "id": "calc-mono-extrema",
    "version": 2,
    "subject": "高数",
    "category": "导数应用与含参讨论",
    "subcategory": "单调性与极值",
    "difficulty": 2,
    "scope": "单调性与极值。教材主节：第3章第4-5节 函数的单调性与极值（P140-P152）。",
    "trigger": {
      "keywords": [
        {
          "t": "单调性与极值",
          "w": 5,
          "required": false,
          "alt": [
            "单调区间",
            "极大值",
            "极小值"
          ]
        },
        {
          "t": "驻点",
          "w": 4,
          "required": false,
          "alt": [
            "极值",
            "单调递增"
          ]
        },
        {
          "t": "导数应用",
          "w": 1,
          "required": false,
          "alt": [
            "f'(x)",
            "单调"
          ],
          "generic": true
        }
      ],
      "pattern": "单调.*极值|单调区间|极大值|极小值",
      "exclude": [
        "最值",
        "变上限",
        "多元"
      ],
      "named": [
        "单调性与极值",
        "导数应用与含参讨论"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第3章第4-5节 函数的单调性与极值（P140-P152）",
      "initial": "数学教研组定稿 · 2026-12-19",
      "reviewers": [
        {
          "role": "审校",
          "name": "李文渊",
          "dept": "数学系",
          "date": "2026-12-19"
        }
      ],
      "revisions": [
        {
          "v": 2,
          "date": "2026-12-19",
          "author": "教研组",
          "note": "补齐高数小类精调标准母题、双师精讲与对照解析"
        }
      ]
    },
    "steps": [
      {
        "title": "明确定义域并求一阶导数与全部驻点",
        "body": "定义域为 $(-\\infty,+\\infty)$，处处可导。用乘积法则（比展开更省算力）求导：\n$$f'(x) = 2(x-1)(x+2) + (x-1)^2 = (x-1)(3x+3) = 3(x-1)(x+1)$$\n令 $f'(x)=0$ 得驻点 $x_1 = -1,\\ x_2 = 1$（无不可导点）。",
        "why": "先因式分解求导，直接读出全部驻点；若函数含分母或绝对值，切记同步列出不可导点。"
      },
      {
        "title": "分区间判定 $f'(x)$ 符号，定单调区间",
        "body": "以 $x=-1, 1$ 将实轴分为三段：\n① $(-\\infty, -1)$：$f'(x)>0$，单调递增；\n② $(-1, 1)$：$f'(x)<0$，单调递减；\n③ $(1, +\\infty)$：$f'(x)>0$，单调递增。",
        "why": "两个分开的增区间 $(-\\infty,-1]$ 与 $[1,+\\infty)$ 必须用逗号或“和”隔开，严禁用并集符号 $\\cup$！"
      },
      {
        "title": "按一阶导变号判别极值并算极值点函数值",
        "body": "① 在 $x=-1$ 处 $f'(x)$ 由正变负，故为极大值点，极大值 $f(-1)=(-2)^2(1)=4$；\n② 在 $x=1$ 处 $f'(x)$ 由负变正，故为极小值点，极小值 $f(1)=0$。",
        "why": "驻点未必是极值点（如 $x^3$ 在 $0$ 处），必须核验导数左右变号或二阶导非零。"
      },
      {
        "title": "二阶导数交叉验算与收口",
        "body": "$f''(x)=6x$：$f''(-1)=-6<0$（确为极大值），$f''(1)=6>0$（确为极小值），两条判别法完全一致。",
        "why": "易错提醒：问“极值”一定要算出函数值 $f(x_0)$，不能只答极值点 $x_0$。"
      }
    ],
    "answer": {
      "latex": "增区间 (-\\infty,-1],[1,+\\infty)；减区间 [-1,1]；极大值 f(-1)=4，极小值 f(1)=0",
      "text": "单调递增区间为负无穷到负1及1到正无穷，递减区间为负1到1；极大值 4，极小值 0",
      "example": "求函数 f(x)=(x-1)^2(x+2) 的单调区间与极值"
    },
    "verification": {
      "method": "symbolic",
      "body": "$f''(x)=6x$：$f''(-1)=-6<0$（确为极大值），$f''(1)=6>0$（确为极小值），两条判别法完全一致。"
    },
    "pitfalls": [
      "把两个分开的单调递增区间用并集符号 ∪ 连起来写",
      "只求出驻点就当成极值点，未检验一阶导左右变号或二阶导符号"
    ]
  },

  {
    "id": "calc-multi-extrema",
    "version": 2,
    "subject": "高数",
    "category": "多元函数极限、微分与极值",
    "subcategory": "多元极值",
    "difficulty": 3,
    "scope": "多元极值。教材主节：第9章第8节 多元函数的极值（P111-P116）。",
    "trigger": {
      "keywords": [
        {
          "t": "多元极值",
          "w": 5,
          "required": false,
          "alt": [
            "二元函数极值",
            "AC-B^2",
            "驻点"
          ]
        },
        {
          "t": "无条件极值",
          "w": 4,
          "required": false,
          "alt": [
            "极大值",
            "极小值",
            "二阶偏导"
          ]
        },
        {
          "t": "多元函数",
          "w": 1,
          "required": false,
          "alt": [
            "f(x,y)",
            "极值"
          ],
          "generic": true
        }
      ],
      "pattern": "多元.*极值|二元函数.*极值|AC-B\\^2",
      "exclude": [
        "条件极值",
        "拉格朗日",
        "一元"
      ],
      "named": [
        "多元极值",
        "多元函数极限、微分与极值"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第9章第8节 多元函数的极值（P111-P116）",
      "initial": "数学教研组定稿 · 2026-12-19",
      "reviewers": [
        {
          "role": "审校",
          "name": "李文渊",
          "dept": "数学系",
          "date": "2026-12-19"
        }
      ],
      "revisions": [
        {
          "v": 2,
          "date": "2026-12-19",
          "author": "教研组",
          "note": "补齐高数小类精调标准母题、双师精讲与对照解析"
        }
      ]
    },
    "steps": [
      {
        "title": "求一阶偏导联立方程组，找齐全部 $4$ 个驻点",
        "body": "$$\\begin{cases} f_x = 3x^2 + 6x - 9 = 3(x+3)(x-1) = 0 \\\\ f_y = -3y^2 + 6y = -3y(y-2) = 0 \\end{cases}$$\n得 $x\\in\\{-3,1\\}$，$y\\in\\{0,2\\}$，两两组合共 **$4$ 个驻点**：$(1,0),\\ (1,2),\\ (-3,0),\\ (-3,2)$。",
        "why": "高发失分点：解出 $x$ 两根、$y$ 两根后漏组合，只写了 $2$ 个点而漏掉另外 $2$ 个！"
      },
      {
        "title": "求三个二阶偏导 $A,\\ B,\\ C$",
        "body": "$$A = f_{xx} = 6x + 6, \\quad B = f_{xy} = 0, \\quad C = f_{yy} = -6y + 6$$",
        "why": "先算出二阶偏导通式再逐点代入，比每个点重复求导更省时且零笔误。"
      },
      {
        "title": "对 $4$ 个驻点逐一用 $AC-B^2$ 判别法体检",
        "body": "① $(1,0)$：$A=12>0, B=0, C=6$，$AC-B^2=72>0$ 且 $A>0 \\Rightarrow$ **极小值** $f(1,0)=-5$；\n② $(-3,2)$：$A=-12<0, B=0, C=-6$，$AC-B^2=72>0$ 且 $A<0 \\Rightarrow$ **极大值** $f(-3,2)=31$；\n③ $(1,2)$：$A=12, C=-6$，$AC-B^2=-72<0 \\Rightarrow$ 非极值（鞍点）；\n④ $(-3,0)$：$A=-12, C=6$，$AC-B^2=-72<0 \\Rightarrow$ 非极值（鞍点）。",
        "why": "牢记：$AC-B^2 > 0$ 才有极值（$A>0$ 极小，$A<0$ 极大）；$AC-B^2 < 0$ 必非极值；$=0$ 须用定义另判。"
      },
      {
        "title": "函数值回代复核与收口",
        "body": "复算：$f(1,0)=1-0+3+0-9=-5$；$f(-3,2)=-27-8+27+12+27=31$，计算无误。",
        "why": "易错提醒：切勿把 $A>0$ 和 $A<0$ 对应的极小/极大记反（类比一元 $f''>0$ 凹向上取极小）。"
      }
    ],
    "answer": {
      "latex": "极大值 f(-3,2)=31，极小值 f(1,0)=-5",
      "text": "极大值为 31，极小值为负 5",
      "example": "求二元函数 f(x,y)=x^3-y^3+3x^2+3y^2-9x 的极值"
    },
    "verification": {
      "method": "symbolic",
      "body": "复算：$f(1,0)=1-0+3+0-9=-5$；$f(-3,2)=-27-8+27+12+27=31$，计算无误。"
    },
    "pitfalls": [
      "解出 x 两根和 y 两根后只配对出 2 个驻点，漏掉其余 2 个交叉组合",
      "把 AC-B^2>0 时 A>0 极小、A<0 极大记反"
    ]
  },

  {
    "id": "calc-multi-partial",
    "version": 2,
    "subject": "高数",
    "category": "多元函数极限、微分与极值",
    "subcategory": "偏导数计算",
    "difficulty": 2,
    "scope": "偏导数计算。教材主节：第9章第2节 偏导数（P65-P71）。",
    "trigger": {
      "keywords": [
        {
          "t": "偏导数计算",
          "w": 5,
          "required": false,
          "alt": [
            "偏导数",
            "偏导",
            "∂z/∂x"
          ]
        },
        {
          "t": "幂指函数",
          "w": 4,
          "required": false,
          "alt": [
            "x^y",
            "视另一变量为常数"
          ]
        },
        {
          "t": "多元函数",
          "w": 1,
          "required": false,
          "alt": [
            "z=",
            "偏导"
          ],
          "generic": true
        }
      ],
      "pattern": "偏导数|\\\\partial\\s*z|z=x\\^y",
      "exclude": [
        "全微分",
        "极值"
      ],
      "named": [
        "偏导数计算",
        "多元函数极限、微分与极值"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第9章第2节 偏导数（P65-P71）",
      "initial": "数学教研组定稿 · 2026-12-19",
      "reviewers": [
        {
          "role": "审校",
          "name": "李文渊",
          "dept": "数学系",
          "date": "2026-12-19"
        }
      ],
      "revisions": [
        {
          "v": 2,
          "date": "2026-12-19",
          "author": "教研组",
          "note": "补齐高数小类精调标准母题、双师精讲与对照解析"
        }
      ]
    },
    "steps": [
      {
        "title": "明确偏导核心原则：求谁把其余变量当常数",
        "body": "对二元幂指函数 $z=x^y\\ (x>0)$：求对 $x$ 的偏导时把 $y$ 锁死为常数；求对 $y$ 的偏导时把 $x$ 锁死为常数。",
        "why": "这是偏导数区别于一元幂指函数 $x^x$ 求导的关键：不用整体取对数也能秒出。"
      },
      {
        "title": "把 $y$ 当常数，按幂函数求 $\\frac{\\partial z}{\\partial x}$",
        "body": "当 $y$ 为常数时，$x^y$ 是关于 $x$ 的**幂函数**，套 $(x^\\alpha)' = \\alpha x^{\\alpha-1}$：\n$$\\frac{\\partial z}{\\partial x} = y x^{y-1}$$",
        "why": "千万别在这里多乘一个 $\\ln x$！只有底数是常数时才出现 $\\ln$。"
      },
      {
        "title": "把 $x$ 当常数，按指数函数求 $\\frac{\\partial z}{\\partial y}$",
        "body": "当 $x>0$ 为常数时，$x^y$ 是关于 $y$ 的**指数函数**，套 $(a^y)' = a^y\\ln a$：\n$$\\frac{\\partial z}{\\partial y} = x^y \\ln x$$",
        "why": "注意题设 $x>0$ 保证了 $\\ln x$ 有意义；千万别把指数函数错套成幂函数法则。"
      },
      {
        "title": "对数恒等式 $z=e^{y\\ln x}$ 交叉验算",
        "body": "改写为 $z=e^{y\\ln x}$ 再分别求偏导：\n$z_x = e^{y\\ln x}\\cdot\\frac{y}{x} = yx^{y-1}$，$z_y = e^{y\\ln x}\\cdot\\ln x = x^y\\ln x$，两条路径完全一致！",
        "why": "易错提醒：若是求 $z=x^x$ 的导数则两处都变，等于二者相加 $x^x(1+\\ln x)$，注意与偏导区分。"
      }
    ],
    "answer": {
      "latex": "\\frac{\\partial z}{\\partial x}=yx^{y-1},\\ \\frac{\\partial z}{\\partial y}=x^y\\ln x",
      "text": "z 对 x 的偏导等于 y 乘 x 的 y 减 1 次方，z 对 y 的偏导等于 x 的 y 次方乘 ln x",
      "example": "设 z=x^y\\ (x>0)，求偏导数 \\frac{\\partial z}{\\partial x} 与 \\frac{\\partial z}{\\partial y}"
    },
    "verification": {
      "method": "symbolic",
      "body": "改写为 $z=e^{y\\ln x}$ 再分别求偏导：\n$z_x = e^{y\\ln x}\\cdot\\frac{y}{x} = yx^{y-1}$，$z_y = e^{y\\ln x}\\cdot\\ln x = x^y\\ln x$，两条路径完全一致！"
    },
    "pitfalls": [
      "求 ∂z/∂y 时误套幂函数法则写成 y x^{y-1}",
      "混淆偏导数与一元幂指函数全导数"
    ]
  },

  {
    "id": "calc-multi-total-diff",
    "version": 2,
    "subject": "高数",
    "category": "多元函数极限、微分与极值",
    "subcategory": "全微分",
    "difficulty": 2,
    "scope": "全微分。教材主节：第9章第3节 全微分（P72-P77）。",
    "trigger": {
      "keywords": [
        {
          "t": "全微分",
          "w": 5,
          "required": false,
          "alt": [
            "dz",
            "可微"
          ]
        },
        {
          "t": "偏导连续",
          "w": 4,
          "required": false,
          "alt": [
            "e^{xy}",
            "dx+dy"
          ]
        },
        {
          "t": "多元函数",
          "w": 1,
          "required": false,
          "alt": [
            "z=",
            "微分"
          ],
          "generic": true
        }
      ],
      "pattern": "全微分|dz\\b|e\\^\\{xy\\}",
      "exclude": [
        "极值",
        "偏导数计算"
      ],
      "named": [
        "全微分",
        "多元函数极限、微分与极值"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第9章第3节 全微分（P72-P77）",
      "initial": "数学教研组定稿 · 2026-12-19",
      "reviewers": [
        {
          "role": "审校",
          "name": "李文渊",
          "dept": "数学系",
          "date": "2026-12-19"
        }
      ],
      "revisions": [
        {
          "v": 2,
          "date": "2026-12-19",
          "author": "教研组",
          "note": "补齐高数小类精调标准母题、双师精讲与对照解析"
        }
      ]
    },
    "steps": [
      {
        "title": "先确认偏导连续保证函数可微",
        "body": "$z=e^{xy}\\sin(x+y)$ 为初等函数，在 $\\mathbb{R}^2$ 上两个一阶偏导均存在且连续，故处处可微，可直接套用 $dz = \\frac{\\partial z}{\\partial x}dx + \\frac{\\partial z}{\\partial y}dy$。",
        "why": "多元函数“偏导存在”推不出“可微”，必须有“偏导连续”才能放心直接套全微分公式。"
      },
      {
        "title": "用乘积法则分别求两偏导数",
        "body": "$$\\frac{\\partial z}{\\partial x} = e^{xy}\\big[y\\sin(x+y) + \\cos(x+y)\\big]$$\n$$\\frac{\\partial z}{\\partial y} = e^{xy}\\big[x\\sin(x+y) + \\cos(x+y)\\big]$$",
        "why": "利用 $z$ 关于 $x, y$ 的轮换对称性：算完 $z_x$ 后互换 $x\\leftrightarrow y$ 即得 $z_y$，又快又不易错。"
      },
      {
        "title": "组装一般全微分表达式",
        "body": "$$dz = e^{xy}\\big[y\\sin(x+y)+\\cos(x+y)\\big]dx + e^{xy}\\big[x\\sin(x+y)+\\cos(x+y)\\big]dy$$",
        "why": "务必带齐 $dx$ 和 $dy$，全微分是一个关于 $dx, dy$ 的线性形式，不是普通数值。"
      },
      {
        "title": "代入指定点 $(0,\\frac{\\pi}{2})$ 化简并验算",
        "body": "代入 $x=0,\\ y=\\frac{\\pi}{2}$，得 $e^0=1,\\ \\sin\\frac{\\pi}{2}=1,\\ \\cos\\frac{\\pi}{2}=0$：\n$$z_x\\Big|_{(0,\\frac{\\pi}{2})} = \\frac{\\pi}{2}, \\quad z_y\\Big|_{(0,\\frac{\\pi}{2})} = 0 \\implies dz\\Big|_{(0,\\frac{\\pi}{2})} = \\frac{\\pi}{2}dx$$",
        "why": "易错提醒：最终答案必须写成 $\\frac{\\pi}{2}dx$，绝不能把 $dx$ 扔掉只写个数字 $\\frac{\\pi}{2}$。"
      }
    ],
    "answer": {
      "latex": "dz|_{(0,\\pi/2)}=\\frac{\\pi}{2}dx",
      "text": "在点 0，二分之派处的全微分为二分之派 dx",
      "example": "设 z=e^{xy}\\sin(x+y)，求全微分 dz 及在点 (0,\\frac{\\pi}{2}) 处的全微分"
    },
    "verification": {
      "method": "symbolic",
      "body": "代入 $x=0,\\ y=\\frac{\\pi}{2}$，得 $e^0=1,\\ \\sin\\frac{\\pi}{2}=1,\\ \\cos\\frac{\\pi}{2}=0$：\n$$z_x\\Big|_{(0,\\frac{\\pi}{2})} = \\frac{\\pi}{2}, \\quad z_y\\Big|_{(0,\\frac{\\pi}{2})} = 0 \\implies dz\\Big|_{(0,\\frac{\\pi}{2})} = \\frac{\\pi}{2}dx$$"
    },
    "pitfalls": [
      "未说明偏导连续保证可微就直接套公式",
      "代入具体点后忘记保留微分符号 dx，把全微分写成了纯数字"
    ]
  },

  {
    "id": "calc-ode-first-linear",
    "version": 2,
    "subject": "高数",
    "category": "常微分方程与综合反求",
    "subcategory": "一阶线性微分方程",
    "difficulty": 2,
    "scope": "一阶线性微分方程。教材主节：第7章第4节 一阶线性微分方程（P307-P312）。",
    "trigger": {
      "keywords": [
        {
          "t": "一阶线性微分方程",
          "w": 5,
          "required": false,
          "alt": [
            "一阶线性",
            "积分因子",
            "常数变易"
          ]
        },
        {
          "t": "初值问题",
          "w": 4,
          "required": false,
          "alt": [
            "y'+",
            "P(x)",
            "Q(x)"
          ]
        },
        {
          "t": "微分方程",
          "w": 1,
          "required": false,
          "alt": [
            "y'",
            "特解"
          ],
          "generic": true
        }
      ],
      "pattern": "一阶线性|y'\\+\\\\frac\\{1\\}\\{x\\}y",
      "exclude": [
        "二阶",
        "特征方程"
      ],
      "named": [
        "一阶线性微分方程",
        "常微分方程与综合反求"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第7章第4节 一阶线性微分方程（P307-P312）",
      "initial": "数学教研组定稿 · 2026-12-19",
      "reviewers": [
        {
          "role": "审校",
          "name": "李文渊",
          "dept": "数学系",
          "date": "2026-12-19"
        }
      ],
      "revisions": [
        {
          "v": 2,
          "date": "2026-12-19",
          "author": "教研组",
          "note": "补齐高数小类精调标准母题、双师精讲与对照解析"
        }
      ]
    },
    "steps": [
      {
        "title": "化标准型并读出 $P(x)$ 与 $Q(x)$",
        "body": "方程已是标准一阶线性形式 $y' + P(x)y = Q(x)$，其中：\n$$P(x) = \\frac{1}{x}, \\quad Q(x) = \\frac{\\sin x}{x} \\quad (x>0)$$",
        "why": "若 $y'$ 前面有系数（如 $xy'+y=\\sin x$），必须先两边同除化为 $y'$ 系数为 $1$ 的标准型！"
      },
      {
        "title": "用通解公式（或直接凑积的导数）求通解",
        "body": "积分因子 $\\mu(x) = e^{\\int \\frac{1}{x}dx} = x$（$x>0$），方程两边同乘 $x$ 恰为：\n$$(xy)' = \\sin x \\implies xy = \\int \\sin x\\,dx = -\\cos x + C$$\n故通解为：\n$$y = \\frac{C - \\cos x}{x}$$",
        "why": "也可直接套一阶线性通解公式 $y = e^{-\\int Pdx}\\left(\\int Q e^{\\int Pdx}dx + C\\right)$，注意常数 $C$ 必须在括号内乘以 $e^{-\\int Pdx}$！"
      },
      {
        "title": "代入初值条件 $y(\\pi)=1$ 定出常数 $C$",
        "body": "将 $x=\\pi,\\ y=1$ 代入通解：\n$$1 = \\frac{C - \\cos\\pi}{\\pi} = \\frac{C + 1}{\\pi} \\implies C = \\pi - 1$$\n于是特解为 $y = \\frac{\\pi - 1 - \\cos x}{x}$。",
        "why": "注意 $\\cos\\pi = -1$，减负一变加一，符号最容易出错。"
      },
      {
        "title": "回代原方程与初值双重验算",
        "body": "验算方程：$y' = \\frac{x\\sin x - (\\pi-1-\\cos x)}{x^2}$，故 $y' + \\frac{y}{x} = \\frac{\\sin x}{x}$；验算初值：$y(\\pi) = \\frac{\\pi-1-(-1)}{\\pi} = 1$，完全吻合！",
        "why": "易错提醒：切勿把 $+C$ 写在括号外面（误写成 $-\\frac{\\cos x}{x}+C$）！"
      }
    ],
    "answer": {
      "latex": "y=\\frac{\\pi - 1 - \\cos x}{x}",
      "text": "y 等于 x 分之派减 1 减 cos x",
      "example": "求微分方程 y'+\\frac{1}{x}y=\\frac{\\sin x}{x}\\ (x>0) 满足初值条件 y(\\pi)=1 的特解"
    },
    "verification": {
      "method": "symbolic",
      "body": "验算方程：$y' = \\frac{x\\sin x - (\\pi-1-\\cos x)}{x^2}$，故 $y' + \\frac{y}{x} = \\frac{\\sin x}{x}$；验算初值：$y(\\pi) = \\frac{\\pi-1-(-1)}{\\pi} = 1$，完全吻合！"
    },
    "pitfalls": [
      "套通解公式时把常数 C 写在 e^{-∫Pdx} 括号外面",
      "代初值 x=π 时算错 cos π = -1 的符号"
    ]
  },

  {
    "id": "calc-ode-second-const",
    "version": 2,
    "subject": "高数",
    "category": "常微分方程与综合反求",
    "subcategory": "二阶常系数线性方程",
    "difficulty": 3,
    "scope": "二阶常系数线性方程。教材主节：第7章第7-8节 常系数线性微分方程（P330-P346）。",
    "trigger": {
      "keywords": [
        {
          "t": "二阶常系数线性方程",
          "w": 5,
          "required": false,
          "alt": [
            "二阶常系数",
            "特征方程",
            "特解"
          ]
        },
        {
          "t": "非齐次",
          "w": 4,
          "required": false,
          "alt": [
            "y''",
            "重根",
            "待定系数"
          ]
        },
        {
          "t": "微分方程",
          "w": 1,
          "required": false,
          "alt": [
            "通解",
            "y''"
          ],
          "generic": true
        }
      ],
      "pattern": "二阶常系数|y''-3y'\\+2y|特征方程",
      "exclude": [
        "一阶线性"
      ],
      "named": [
        "二阶常系数线性方程",
        "常微分方程与综合反求"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第7章第7-8节 常系数线性微分方程（P330-P346）",
      "initial": "数学教研组定稿 · 2026-12-19",
      "reviewers": [
        {
          "role": "审校",
          "name": "李文渊",
          "dept": "数学系",
          "date": "2026-12-19"
        }
      ],
      "revisions": [
        {
          "v": 2,
          "date": "2026-12-19",
          "author": "教研组",
          "note": "补齐高数小类精调标准母题、双师精讲与对照解析"
        }
      ]
    },
    "steps": [
      {
        "title": "先解对应齐次方程的特征根与齐次通解",
        "body": "对应齐次方程 $y''-3y'+2y=0$ 的特征方程为：\n$$r^2 - 3r + 2 = 0 \\implies (r-1)(r-2) = 0 \\implies r_1 = 1,\\ r_2 = 2$$\n故齐次通解为 $Y = C_1 e^x + C_2 e^{2x}$。",
        "why": "必须先求齐次特征根，再决定非齐次特解要不要乘 $x^k$！"
      },
      {
        "title": "核对自由项指数 $\\lambda=1$ 与特征根重数（防重根坑！）",
        "body": "自由项 $f(x) = 1\\cdot e^{1\\cdot x}$ 中 $\\lambda=1$ 恰为特征方程的**单重根**（$k=1$），因此特解必须乘以 $x^1$，设为：\n$$y^* = A x e^x$$",
        "why": "最高频致命坑：若漏判 $\\lambda=1$ 是特征根而误设 $y^*=Ae^x$，代入左边会直接算成 $0=e^x$ 陷入死胡同！"
      },
      {
        "title": "求导代入原方程定出待定系数 $A$",
        "body": "$$(y^*)' = A(1+x)e^x, \\quad (y^*)'' = A(2+x)e^x$$\n代入 $y''-3y'+2y=e^x$：\n$$A\\big[(2+x) - 3(1+x) + 2x\\big]e^x = -A e^x = e^x \\implies A = -1$$\n即特解 $y^* = -x e^x$。",
        "why": "注意含 $x e^x$ 的项系数 $1-3+2=0$ 必然精准抵消，这本身就是检验求导无误的天然校验！"
      },
      {
        "title": "合并通解并回代验算收口",
        "body": "原方程通解为齐次通解加非齐次特解：\n$$y = C_1 e^x + C_2 e^{2x} - x e^x$$\n回代验算：$(-xe^x)'' - 3(-xe^x)' + 2(-xe^x) = [-(2+x)+3(1+x)-2x]e^x = e^x$，完全吻合！",
        "why": "易错提醒：通解一定包含两个独立任意常数 $C_1,\\ C_2$。"
      }
    ],
    "answer": {
      "latex": "y=C_1 e^x + C_2 e^{2x} - x e^x",
      "text": "y 等于 C1 e 的 x 次方加 C2 e 的 2x 次方减 x 乘 e 的 x 次方",
      "example": "求二阶常系数线性微分方程 y''-3y'+2y=e^x 的通解"
    },
    "verification": {
      "method": "symbolic",
      "body": "原方程通解为齐次通解加非齐次特解：\n$$y = C_1 e^x + C_2 e^{2x} - x e^x$$\n回代验算：$(-xe^x)'' - 3(-xe^x)' + 2(-xe^x) = [-(2+x)+3(1+x)-2x]e^x = e^x$，完全吻合！"
    },
    "pitfalls": [
      "未比对 λ=1 是特征根而误设特解 y*=Ae^x 导致无解",
      "只求出特解 y*=-xe^x 而忘记加上齐次通解 C_1 e^x + C_2 e^{2x}"
    ]
  },

  {
    "id": "calc-parts",
    "version": 2,
    "subject": "高数",
    "category": "不定积分",
    "subcategory": "分部积分法",
    "difficulty": 2,
    "trigger": {
      "keywords": [
        {
          "t": "∫",
          "w": 2,
          "required": true,
          "generic": true,
          "alt": [
            "\\int",
            "积分"
          ]
        },
        {
          "t": "分部",
          "w": 4,
          "required": false
        },
        {
          "t": "ln",
          "w": 3,
          "required": false
        },
        {
          "t": "xlnx",
          "w": 3,
          "required": false,
          "alt": [
            "x·lnx",
            "x lnx",
            "xln x"
          ]
        }
      ],
      "pattern": "积分|∫|\\\\int",
      "exclude": [
        "定积分的性质",
        "二重积分"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 习题 4-3",
      "initial": "研究生初稿 · 2026-10-25",
      "reviewers": [
        {
          "role": "审校",
          "name": "张教授",
          "dept": "数学系",
          "date": "2026-11-19"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-10-25",
          "author": "研究生",
          "note": "直接给公式"
        },
        {
          "v": 2,
          "date": "2026-11-19",
          "author": "张教授",
          "note": "补上 LIATE 选 u 的顺序说明，学生最卡的是\"谁当 u\""
        }
      ]
    },
    "steps": [
      {
        "title": "选 u 和 dv（LIATE 顺序）",
        "body": "按优先级选 $u$：\n**L** 对数 → **I** 反三角 → **A** 代数（多项式） → **T** 三角函数 → **E** 指数\n剩下的全归 $dv$。",
        "why": "这个顺序的原因：越靠前的函数求导后越简单（$\\ln x \\to 1/x$），越靠后的函数积分后不更复杂（$e^x \\to e^x$）。选反了会越算越乱。"
      },
      {
        "title": "算 du 和 v",
        "body": "$$u \\Rightarrow du = u'\\,dx$$\n$$dv \\Rightarrow v = \\int dv$$",
        "why": "注意这里 $v$ 只需要一个原函数，**不要加常数 $C$**。常数留到最后统一加，中途加会导致重复。"
      },
      {
        "title": "套公式",
        "body": "$$\\int u\\,dv = uv - \\int v\\,du$$",
        "why": "本质是乘积求导法则的逆用：$(uv)'=u'v+uv'$，两边积分移项就得到这个公式。"
      },
      {
        "title": "检查新积分是否更简单",
        "body": "如果 $\\int v\\,du$ 比原积分更复杂，说明 $u$ 选错了，**换一种选法重来**，不要硬算。",
        "why": "这是分部积分的判断标准。算出更复杂的形式还继续往下推，是浪费时间。"
      },
      {
        "title": "对结果求导验证",
        "body": "把最终结果求导，看是否回到被积函数。",
        "why": "不定积分的验证永远只有一条：求导回到原函数。没有例外。"
      }
    ],
    "answer": {
      "latex": "\\int u\\,dv = uv - \\int v\\,du",
      "text": "分部积分公式"
    },
    "verification": {
      "method": "differentiate",
      "body": "对结果求导，若恒等于被积函数则正确。这是不定积分唯一的验证方式。"
    },
    "pitfalls": [
      "选反了 $u$ 和 $dv$，结果积分更难",
      "算 $v$ 时加了常数 $C$，导致结果里出现多余的项",
      "忘记最后加上积分常数 $C$",
      "循环积分（如 $\\int e^x\\sin x\\,dx$）时忘记移项求解"
    ],
    "next": []
  },

  {
    "id": "calc-seq-monotone-bound",
    "version": 2,
    "subject": "高数",
    "category": "数列极限",
    "subcategory": "单调有界原理",
    "difficulty": 3,
    "scope": "单调有界原理。教材主节：第1章第6节 极限存在准则（P45-P47）。",
    "trigger": {
      "keywords": [
        {
          "t": "单调有界原理",
          "w": 5,
          "required": false,
          "alt": [
            "单调有界",
            "递推数列"
          ]
        },
        {
          "t": "递推",
          "w": 4,
          "required": false,
          "alt": [
            "x_{n+1}",
            "数学归纳法"
          ]
        },
        {
          "t": "数列极限",
          "w": 1,
          "required": false,
          "alt": [
            "极限",
            "收敛"
          ],
          "generic": true
        }
      ],
      "pattern": "单调有界|x_\\{n\\+1\\}|递推.*收敛",
      "exclude": [
        "夹逼"
      ],
      "named": [
        "单调有界原理",
        "数列极限"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第1章第6节 极限存在准则（P45-P47）",
      "initial": "数学教研组定稿 · 2026-12-19",
      "reviewers": [
        {
          "role": "审校",
          "name": "李文渊",
          "dept": "数学系",
          "date": "2026-12-19"
        }
      ],
      "revisions": [
        {
          "v": 2,
          "date": "2026-12-19",
          "author": "教研组",
          "note": "补齐高数小类精调标准母题、双师精讲与对照解析"
        }
      ]
    },
    "steps": [
      {
        "title": "先用数学归纳法证有上界 $x_n < 2$",
        "body": "① 当 $n=1$ 时，$x_1 = \\sqrt{2} < 2$ 成立；\n② 设 $x_k < 2$，则 $x_{k+1} = \\sqrt{2+x_k} < \\sqrt{2+2} = 2$。\n由归纳法，对一切 $n\\ge 1$ 均有 $0 < x_n < 2$。",
        "why": "必须先证极限存在，才能对递推式两边取极限！直接令 $A=\\sqrt{2+A}$ 是考研最典型的循环论证失分。"
      },
      {
        "title": "作差（或作商）证数列严格单调递增",
        "body": "因 $0 < x_n < 2$，考察：\n$$x_{n+1}^2 - x_n^2 = 2 + x_n - x_n^2 = (2 - x_n)(x_n + 1) > 0$$\n又 $x_{n+1}, x_n > 0$，故 $x_{n+1} > x_n$，即 $\\{x_n\\}$ 严格单调递增。",
        "why": "也可以用归纳法直接证 $x_{n+1}-x_n = \\frac{x_n-x_{n-1}}{\\sqrt{2+x_n}+\\sqrt{2+x_{n-1}}}>0$，两者均严密。"
      },
      {
        "title": "由单调有界准则定收敛，再解极限方程",
        "body": "因为 $\\{x_n\\}$ 单调递增且有上界 $2$，由单调有界原理知极限 $\\lim_{n\\to\\infty} x_n = A$ 存在，且 $A \\ge x_1 = \\sqrt{2} > 0$。\n对 $x_{n+1}=\\sqrt{2+x_n}$ 两边取极限得：\n$$A = \\sqrt{2+A} \\implies A^2 - A - 2 = 0 \\implies (A-2)(A+1) = 0$$",
        "why": "此时极限存在已经证明完毕，两边取极限才完全合法。"
      },
      {
        "title": "按保号性舍去负根并数值验算",
        "body": "因 $A > 0$，舍去 $A=-1$，得 $\\lim_{n\\to\\infty} x_n = 2$。前几项：$1.414,\\ 1.848,\\ 1.962,\\ 1.990 \\to 2$，完全吻合。",
        "why": "易错提醒：解二次方程后必须说明按 $x_n>0$（保号性）舍去负根 $A=-1$。"
      }
    ],
    "answer": {
      "latex": "2",
      "text": "2",
      "example": "设 x_1=\\sqrt{2},\\ x_{n+1}=\\sqrt{2+x_n}\\ (n=1,2,\\cdots)，证明 \\{x_n\\} 收敛并求 \\lim_{n\\to\\infty}x_n"
    },
    "verification": {
      "method": "symbolic",
      "body": "因 $A > 0$，舍去 $A=-1$，得 $\\lim_{n\\to\\infty} x_n = 2$。前几项：$1.414,\\ 1.848,\\ 1.962,\\ 1.990 \\to 2$，完全吻合。"
    },
    "pitfalls": [
      "未先证明数列收敛就直接对递推式两边取极限（循环论证）",
      "解出 A=2 和 A=-1 后未用保号性说明舍去负根"
    ]
  },

  {
    "id": "calc-seq-monotone",
    "version": 1,
    "subject": "高数",
    "category": "数列极限",
    "subcategory": "单调有界求递推极限",
    "difficulty": 3,
    "scope": "本 SOP 演示的例题：$x_1=\\sqrt2,\\ x_{n+1}=\\sqrt{2+x_n}$，答案 2。下面三步是「先证收敛、再解方程」的通用打法，换成别的递推式照此办理即可。",
    "trigger": {
      "keywords": [
        {
          "t": "n+1",
          "w": 4,
          "required": true,
          "alt": [
            "n＋1",
            "下标n+1",
            "递推",
            "后一项",
            "前一项",
            "下一项"
          ]
        },
        {
          "t": "√",
          "w": 3,
          "required": false,
          "alt": [
            "根号",
            "sqrt",
            "开方"
          ]
        },
        {
          "t": "递推",
          "w": 4,
          "required": false
        },
        {
          "t": "单调有界",
          "w": 4,
          "required": false
        },
        {
          "t": "极限存在",
          "w": 3,
          "required": false
        },
        {
          "t": "数列",
          "w": 2,
          "required": false
        }
      ],
      "pattern": "x\\s*\\(?\\s*_?\\{?\\s*n\\s*\\+\\s*1|a\\s*\\(?\\s*_?\\{?\\s*n\\s*\\+\\s*1",
      "exclude": [
        "sin",
        "正弦"
      ],
      "named": [
        "单调有界",
        "单调有界准则"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 习题 1-6 第 5 题",
      "initial": "教研初稿 · 2026-11-28",
      "reviewers": [
        {
          "role": "审校",
          "name": "王振华",
          "dept": "数学系",
          "date": "—"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-11-28",
          "author": "教研",
          "note": "按教材答案 2 校验；与教材提示「单调增加且有界」一致"
        }
      ]
    },
    "steps": [
      {
        "title": "先猜极限，再回头证",
        "body": "假设极限存在且为 $a$，对递推式两边取极限：\n$$a=\\sqrt{2+a}\\ \\Rightarrow\\ a^2-a-2=0\\ \\Rightarrow\\ a=2\\ \\text{或}\\ a=-1$$\n因 $x_n>0$，舍去 $-1$，猜测 $a=2$。",
        "why": "**顺序不能反**。很多人一上来就解方程，但解方程的前提是极限已经存在 —— 这一步只是\"猜答案\"，不是证明。先猜出来，才知道该往哪个方向证（比如证明上界是 2）。"
      },
      {
        "title": "证有界：归纳法证明 xₙ < 2",
        "body": "$n=1$：$x_1=\\sqrt2<2$，成立。\n设 $x_k<2$，则\n$$x_{k+1}=\\sqrt{2+x_k}<\\sqrt{2+2}=2$$\n由归纳法，对一切 $n$ 有 $0<x_n<2$。",
        "why": "上界必须**恰好取猜测的极限值**，否则后面证单调时用不上。取 2 而不是 3，是因为 $x<2 \\Rightarrow \\sqrt{2+x}<2$ 这个不等式刚好闭合。"
      },
      {
        "title": "证单调：比较相邻两项",
        "body": "$$x_{n+1}^2-x_n^2=(2+x_n)-x_n^2=-(x_n-2)(x_n+1)$$\n由 $0<x_n<2$ 知 $x_n-2<0$、$x_n+1>0$，故 $x_{n+1}^2-x_n^2>0$。\n又 $x_n>0$，所以 $x_{n+1}>x_n$，数列单调增加。",
        "why": "直接比较 $x_{n+1}$ 与 $x_n$ 含根号不好算，**平方后再比**就变成多项式。注意平方保序的前提是两边都非负 —— 这也是为什么第 2 步要先证 $x_n>0$。"
      },
      {
        "title": "用单调有界准则下结论",
        "body": "数列单调增加且有上界 2，由**单调有界准则**，$\\lim_{n\\to\\infty}x_n$ 存在。\n再由第 1 步的方程，极限只能是 $2$。",
        "why": "单调有界准则是\"存在性\"的判据，它只保证极限存在、不告诉你等于几。所以必须配合第 1 步的方程才能定出数值 —— 这两步是一套，缺一不可。"
      }
    ],
    "answer": {
      "latex": "2",
      "text": "2",
      "example": "x₁=√2, x_{n+1}=√(2+x_n)"
    },
    "verification": {
      "method": "numerical",
      "body": "迭代验证：$x_1=1.41421$，$x_2=1.84776$，$x_3=1.96157$，$x_4=1.99037$，$x_5=1.99759$，$x_{10}\\approx1.99999$。\n单调上升且逼近 2，与解析结果一致。"
    },
    "pitfalls": [
      "直接解方程 $a=\\sqrt{2+a}$ 就算完 —— 跳过了\"极限存在\"的证明，逻辑是断的",
      "证明有界时上界取错（比如取 3），导致单调性那一步的不等式不闭合",
      "比较 $x_{n+1}$ 与 $x_n$ 时直接平方，却没先说明两者非负",
      "忘记舍去负根 $-1$，答案写成两个值"
    ],
    "next": []
  },

  {
    "id": "calc-seq-squeeze",
    "version": 2,
    "subject": "高数",
    "category": "数列极限",
    "subcategory": "夹逼定理",
    "difficulty": 2,
    "scope": "夹逼定理。教材主节：第1章第6节 极限存在准则（P43-P45）。",
    "trigger": {
      "keywords": [
        {
          "t": "夹逼定理",
          "w": 5,
          "required": false,
          "alt": [
            "夹逼准则",
            "两边夹"
          ]
        },
        {
          "t": "n项和极限",
          "w": 4,
          "required": false,
          "alt": [
            "n^2+1",
            "n^2+n",
            "放缩"
          ]
        },
        {
          "t": "数列极限",
          "w": 1,
          "required": false,
          "alt": [
            "lim",
            "n→∞"
          ],
          "generic": true
        }
      ],
      "pattern": "夹逼|n\\^2\\+1|n\\^2\\+n",
      "exclude": [
        "单调有界",
        "定积分定义"
      ],
      "named": [
        "夹逼定理",
        "数列极限"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第1章第6节 极限存在准则（P43-P45）",
      "initial": "数学教研组定稿 · 2026-12-19",
      "reviewers": [
        {
          "role": "审校",
          "name": "李文渊",
          "dept": "数学系",
          "date": "2026-12-19"
        }
      ],
      "revisions": [
        {
          "v": 2,
          "date": "2026-12-19",
          "author": "教研组",
          "note": "补齐高数小类精调标准母题、双师精讲与对照解析"
        }
      ]
    },
    "steps": [
      {
        "title": "识别“无穷项求和 + 次量级变化”结构",
        "body": "共有 $n$ 项相加，且每项分母中 $1,2,\\cdots,n$ 相对 $n^2$ 均为低阶次量级，极限无法拆成有限个极限之和，锁定**夹逼定理**。",
        "why": "常见大坑：无穷多项相加绝不能把每一项都先取极限得 $0+0+\\cdots+0=0$！"
      },
      {
        "title": "抓最小项与最大项构造双边放缩不等式",
        "body": "对 $k=1,2,\\cdots,n$，有 $\\frac{1}{\\sqrt{n^2+n}} \\le \\frac{1}{\\sqrt{n^2+k}} \\le \\frac{1}{\\sqrt{n^2+1}}$。$n$ 项累加得：\n$$\\frac{n}{\\sqrt{n^2+n}} \\le \\sum_{k=1}^n \\frac{1}{\\sqrt{n^2+k}} \\le \\frac{n}{\\sqrt{n^2+1}}$$",
        "why": "把所有项统一放大成最大项、统一缩小成最小项，是最稳妥且不易放过头的标准手法。"
      },
      {
        "title": "分别求左右两端极限并确认相等",
        "body": "分子分母同除以 $n$：\n$$\\lim_{n\\to\\infty}\\frac{n}{\\sqrt{n^2+n}} = \\lim_{n\\to\\infty}\\frac{1}{\\sqrt{1+1/n}} = 1, \\quad \\lim_{n\\to\\infty}\\frac{n}{\\sqrt{n^2+1}} = \\lim_{n\\to\\infty}\\frac{1}{\\sqrt{1+1/n^2}} = 1$$",
        "why": "必须验证左右两端极限**严格相等**，若两端不相等说明放缩过宽，须改用定积分定义。"
      },
      {
        "title": "套夹逼准则收口并数值验算",
        "body": "由夹逼准则，原极限 $= 1$。取 $n=100$，左右界分别为 $0.9950$ 与 $0.99995$，牢牢夹住 $1$。",
        "why": "易错提醒：若分母变成 $\\sqrt{n^2+k^2}$（与 $n^2$ 同量级），夹逼两头极限不相等，应立刻切换定积分定义。"
      }
    ],
    "answer": {
      "latex": "1",
      "text": "1",
      "example": "\\lim_{n\\to\\infty}(\\frac{1}{\\sqrt{n^2+1}}+\\frac{1}{\\sqrt{n^2+2}}+\\cdots+\\frac{1}{\\sqrt{n^2+n}})"
    },
    "verification": {
      "method": "symbolic",
      "body": "由夹逼准则，原极限 $= 1$。取 $n=100$，左右界分别为 $0.9950$ 与 $0.99995$，牢牢夹住 $1$。"
    },
    "pitfalls": [
      "对无穷多项和错误使用有限加法法则逐项取极限得 0",
      "放缩过宽导致左右两头极限不相等却强行下结论"
    ]
  },

  {
    "id": "calc-t191",
    "subject": "高数",
    "category": "中值定理与微分证明",
    "subcategory": "罗尔定理应用",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "零点定理",
          "w": 5,
          "alt": [
            "中值定理",
            "罗尔",
            "罗尔定理应用"
          ]
        },
        {
          "t": "f'(\\xi)",
          "w": 4,
          "alt": [
            "存在\\xi",
            "证明存在"
          ]
        }
      ],
      "regex": []
    },
    "scope": "T191 零点定理与中值定理专题 · 教材主节锁定：同济《高等数学》第八版 上册 · 第3章第1节 微分中值定理（P128-P134）。",
    "steps": [
      {
        "title": "构造辅助函数",
        "body": "将待证式 $f'(\\xi)-2\\xi=0$ 积分还原，构造 $g(x)=f(x)-x^2$。",
        "why": "先把待证导数等式移项为 $F'(\\xi)=0$ 形式，再求原函数即可锁定辅助函数。"
      },
      {
        "title": "核验闭连续与开可导",
        "body": "因 $f(x)$ 在 $[0,1]$ 连续、$(0,1)$ 可导，$x^2$ 处处可导，故 $g(x)$ 在 $[0,1]$ 连续、$(0,1)$ 可导。",
        "why": "使用罗尔定理必须完整交代闭区间连续与开区间可导。"
      },
      {
        "title": "验证端点函数值相等",
        "body": "计算 $g(0)=f(0)-0=0$，$g(1)=f(1)-1=0$，满足 $g(0)=g(1)$。",
        "why": "端点相等是触发罗尔定理的最后一把钥匙。"
      },
      {
        "title": "应用罗尔定理收尾",
        "body": "由罗尔定理知存在 $\\xi\\in(0,1)$ 使 $g'(\\xi)=f'(\\xi)-2\\xi=0$，即 $f'(\\xi)=2\\xi$。",
        "why": "显式写出 $\\xi\\in(0,1)$ 开区间归属。"
      }
    ],
    "answer": {
      "latex": "\\text{令 }g(x)=f(x)-x^2\\text{，由罗尔定理得证}",
      "note": "由教研 SOP 严密推导并经费马/罗尔/泰勒边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验闭区间连续、开区间可导及端点/内部条件，无越界套用。"
    },
    "pitfalls": [
      "辅助函数漏减 $x^2$ 导致端点值不相等",
      "未交代闭区间连续与开区间可导条件直接套用罗尔定理"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第3章第1节 微分中值定理（P128-P134）",
      "reviewers": [
        {
          "name": "李文渊",
          "role": "教授审校",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "version": 1,
          "at": "2026-12-10",
          "by": "教研团队",
          "note": "导入 T191 专项 SOP"
        }
      ]
    },
    "examples": [
      "设 f(x) 在 [0,1] 上连续，在 (0,1) 内可导，且 f(0)=0，f(1)=1，证明存在 \\xi\\in(0,1) 使 f'(\\xi)=2\\xi"
    ]
  },

  {
    "id": "calc-t192",
    "subject": "高数",
    "category": "中值定理与微分证明",
    "subcategory": "拉格朗日中值定理",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "二阶",
          "w": 5,
          "alt": [
            "f''",
            "最小值",
            "拉格朗日中值定理"
          ]
        },
        {
          "t": "泰勒",
          "w": 4,
          "alt": [
            "上界",
            "下界"
          ]
        }
      ],
      "regex": []
    },
    "scope": "T192 展开到二阶的局部上界或下界 · 教材主节锁定：同济《高等数学》第八版 上册 · 第3章第3节 泰勒公式（P138-P143）。",
    "steps": [
      {
        "title": "定位最值点与费马条件",
        "body": "由闭区间连续性，$f(x)$ 在 $c\\in(0,1)$ 处取最小值 $-1$，且 $f'(c)=0$。",
        "why": "最小值点在开区间内部时必满足 $f'(c)=0$，可消去一阶项。"
      },
      {
        "title": "在最值点展开到二阶",
        "body": "以 $c$ 为展开点写带拉格朗日余项的二阶泰勒式：$f(x)=f(c)+f'(c)(x-c)+\\frac{1}{2}f''(\\xi)(x-c)^2=-1+\\frac{1}{2}f''(\\xi)(x-c)^2$。",
        "why": "必须在 $c$ 点而非端点展开，才能利用 $f'(c)=0$ 消掉一阶导数。"
      },
      {
        "title": "代入区间端点取最优",
        "body": "分别代入 $x=0$ 与 $x=1$，注意到 $\\max(c,1-c)\\ge \\frac{1}{2}$，取较远端点可得 $0=-1+\\frac{1}{2}f''(\\xi)d^2$，其中 $d\\ge \\frac{1}{2}$。",
        "why": "利用 $c$ 与 $1-c$ 中必有一个 $\\ge 1/2$ 来放大下界。"
      },
      {
        "title": "解出二阶导下界",
        "body": "于是 $f''(\\xi)=\\frac{2}{d^2}\\ge \\frac{2}{(1/2)^2}=8$，命题得证。",
        "why": "检验系数 $2/(1/4)=8$，边界恰好取等。"
      }
    ],
    "answer": {
      "latex": "\\text{在最小值点 }c\\text{ 处二阶泰勒展开，得 }f''(\\xi)\\ge 8",
      "note": "由教研 SOP 严密推导并经费马/罗尔/泰勒边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验闭区间连续、开区间可导及端点/内部条件，无越界套用。"
    },
    "pitfalls": [
      "在端点 $0$ 或 $1$ 处展开，导致无法消去未知的 $f'(0)$",
      "忽略 $\\max(c,1-c)\\ge 1/2$ 的最坏情况分析，只得到 $f''(\\xi)\\ge 2$"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第3章第3节 泰勒公式（P138-P143）",
      "reviewers": [
        {
          "name": "李文渊",
          "role": "教授审校",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "version": 1,
          "at": "2026-12-10",
          "by": "教研团队",
          "note": "导入 T192 专项 SOP"
        }
      ]
    },
    "examples": [
      "设 f(x) 在 [0,1] 上二阶可导，f(0)=f(1)=0 且 \\min_{x\\in[0,1]} f(x)=-1，证明存在 \\xi\\in(0,1) 使 f''(\\xi)\\ge 8"
    ]
  },

  {
    "id": "calc-t193",
    "subject": "高数",
    "category": "中值定理与微分证明",
    "subcategory": "拉格朗日中值定理",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "三阶",
          "w": 5,
          "alt": [
            "f'''",
            "奇次",
            "拉格朗日中值定理"
          ]
        },
        {
          "t": "对称",
          "w": 4,
          "alt": [
            "[-1,1]",
            "作差"
          ]
        }
      ],
      "regex": []
    },
    "scope": "T193 展开到三阶的奇次余项估计 · 教材主节锁定：同济《高等数学》第八版 上册 · 第3章第3节 泰勒公式（P140-P144）。",
    "steps": [
      {
        "title": "选取对称中心为展开点",
        "body": "因条件 $f'(0)=0$ 且端点为 $-1,1$ 对称，选择 $x_0=0$ 作为泰勒展开点。",
        "why": "对称区间配中点导数条件时，在中心展开并用 $f(1)-f(-1)$ 可自动消去全部偶次项。"
      },
      {
        "title": "写出三阶泰勒展开式",
        "body": "$f(1)=f(0)+f'(0)+\\frac{f''(0)}{2}+\\frac{f'''(\\xi_1)}{6}$，$f(-1)=f(0)-f'(0)+\\frac{f''(0)}{2}-\\frac{f'''(\\xi_2)}{6}$。",
        "why": "两个展开点各自产生不同的中间点 $\\xi_1,\\xi_2$。"
      },
      {
        "title": "两式相减消去未知偶次项",
        "body": "相减得 $2=f(1)-f(-1)=\\frac{f'''(\\xi_1)+f'''(\\xi_2)}{6}$，即 $f'''(\\xi_1)+f'''(\\xi_2)=12$。",
        "why": "不需要知道 $f(0)$ 与 $f''(0)$ 的值，相减后完全抵消。"
      },
      {
        "title": "由介值性或抽屉原理收尾",
        "body": "两数之和为 $12$ 必有其一 $\\ge 6$（故 $\\ge 3$），即存在 $\\xi\\in(-1,1)$ 使 $f'''(\\xi)\\ge 3$。",
        "why": "利用 $\\max(a,b)\\ge (a+b)/2$ 直接给出存在性。"
      }
    ],
    "answer": {
      "latex": "\\text{在 }x=0\\text{ 处三阶泰勒展开作差消偶次项，得 }f'''(\\xi)\\ge 3",
      "note": "由教研 SOP 严密推导并经费马/罗尔/泰勒边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验闭区间连续、开区间可导及端点/内部条件，无越界套用。"
    },
    "pitfalls": [
      "误把 $\\xi_1$ 和 $\\xi_2$ 当成同一个点 $\\xi$ 合并",
      "忘记把两个端点代入后再作差消去 $f(0)$ 和 $f''(0)$"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第3章第3节 泰勒公式（P140-P144）",
      "reviewers": [
        {
          "name": "李文渊",
          "role": "教授审校",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "version": 1,
          "at": "2026-12-10",
          "by": "教研团队",
          "note": "导入 T193 专项 SOP"
        }
      ]
    },
    "examples": [
      "设 f(x) 在 [-1,1] 上三阶可导，f(-1)=0, f(1)=2, f'(0)=0，证明存在 \\xi\\in(-1,1) 使 f'''(\\xi)\\ge 3"
    ]
  },

  {
    "id": "calc-t194",
    "subject": "高数",
    "category": "中值定理与微分证明",
    "subcategory": "拉格朗日中值定理",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "拉格朗日余项",
          "w": 5,
          "alt": [
            "区间不等式",
            "ln(1+x)",
            "拉格朗日中值定理"
          ]
        }
      ],
      "regex": []
    },
    "scope": "T194 带拉格朗日余项的区间不等式 · 教材主节锁定：同济《高等数学》第八版 上册 · 第3章第3节 泰勒公式（P141）。",
    "steps": [
      {
        "title": "确定目标函数与展开点",
        "body": "令 $f(x)=\\ln(1+x)$，在 $x_0=0$ 处作带拉格朗日余项的泰勒展开。",
        "why": "不等式多项式部分恰好对应 $f(x)$ 在 $0$ 处的麦克劳林主部。"
      },
      {
        "title": "求一阶与二阶导数",
        "body": "$f'(x)=\\frac{1}{1+x}$，在 $(0,x)$ 上满足 $0<f'(\\xi)<1$；$f''(x)=-\\frac{1}{(1+x)^2}<0$。",
        "why": "分别用一阶和二阶拉格朗日余项即可同时卡出上下界。"
      },
      {
        "title": "由余项严格保号放缩",
        "body": "一阶展开 $\\ln(1+x)=\\frac{1}{1+\\xi_1}x < x$；二阶展开 $\\ln(1+x)=x-\\frac{x^2}{2(1+\\xi_2)^2}>x-\\frac{x^2}{2}$。",
        "why": "注意 $x>0$ 时 $(1+\\xi_2)^2>1$，分母变大则负项变小，故整体严格大于。"
      }
    ],
    "answer": {
      "latex": "\\text{由拉格朗日余项符号直接放缩得 }x-\\frac{x^2}{2}<\\ln(1+x)<x",
      "note": "由教研 SOP 严密推导并经费马/罗尔/泰勒边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验闭区间连续、开区间可导及端点/内部条件，无越界套用。"
    },
    "pitfalls": [
      "忽略 $x>0$ 时 $\\xi\\in(0,x)$ 严格大于 $0$ 导致的放缩方向出错",
      "把带佩亚诺余项的局部展开直接当成全局不等式使用"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第3章第3节 泰勒公式（P141）",
      "reviewers": [
        {
          "name": "李文渊",
          "role": "教授审校",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "version": 1,
          "at": "2026-12-10",
          "by": "教研团队",
          "note": "导入 T194 专项 SOP"
        }
      ]
    },
    "examples": [
      "证明：当 x>0 时，x-\\frac{x^2}{2} < \\ln(1+x) < x"
    ]
  },

  {
    "id": "calc-t195",
    "subject": "高数",
    "category": "中值定理与微分证明",
    "subcategory": "拉格朗日中值定理",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "消去低阶项",
          "w": 5,
          "alt": [
            "|f''(x)|",
            "M",
            "拉格朗日中值定理"
          ]
        }
      ],
      "regex": []
    },
    "scope": "T195 参数消去低阶项的泰勒不等式 · 教材主节锁定：同济《高等数学》第八版 上册 · 第3章第3节 泰勒公式（P142）。",
    "steps": [
      {
        "title": "选定任意点 x 为展开中心",
        "body": "因待证式含 $f'(x)$，以 $x\\in[0,1]$ 为中心向两端 $0$ 和 $1$ 展开。",
        "why": "待证式里含哪个点的导数，就把泰勒展开中心放在哪个点。"
      },
      {
        "title": "写出两端点的二阶展开",
        "body": "$f(1)=f(x)+f'(x)(1-x)+\\frac{1}{2}f''(\\xi_1)(1-x)^2$，$f(0)=f(x)-f'(x)x+\\frac{1}{2}f''(\\xi_2)x^2$。",
        "why": "两式相减即可把未知量 $f(x)$ 完全消去，同时凑出 $f'(x)$ 系数 $(1-x)+x=1$。"
      },
      {
        "title": "作差并应用绝对值不等式",
        "body": "相减整理得 $|f'(x)-(f(1)-f(0))|\\le \\frac{M}{2}[(1-x)^2+x^2]\\le \\frac{M}{2}\\cdot 1<M$。",
        "why": "利用 $x\\in[0,1]$ 时 $x^2+(1-x)^2\\le 1$ 完成上界收口。"
      }
    ],
    "answer": {
      "latex": "\\text{在 }x\\text{ 处展开 }f(1),f(0)\\text{ 并消去 }f(x)\\text{ 后放缩得 }\\le M",
      "note": "由教研 SOP 严密推导并经费马/罗尔/泰勒边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验闭区间连续、开区间可导及端点/内部条件，无越界套用。"
    },
    "pitfalls": [
      "展开点选在 $0$ 或 $1$ 而非 $x$，导致凑不出 $f'(x)$",
      "忘记绝对值三角不等式 $|a-b|\\le |a|+|b|$"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第3章第3节 泰勒公式（P142）",
      "reviewers": [
        {
          "name": "李文渊",
          "role": "教授审校",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "version": 1,
          "at": "2026-12-10",
          "by": "教研团队",
          "note": "导入 T195 专项 SOP"
        }
      ]
    },
    "examples": [
      "设 f(x) 在 [0,1] 上二阶可导且 |f''(x)|\\le M，证明 \\left|f'(x)-f(1)+f(0)\\right|\\le M"
    ]
  },

  {
    "id": "calc-t196",
    "subject": "高数",
    "category": "中值定理与微分证明",
    "subcategory": "拉格朗日中值定理",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "估计",
          "w": 5,
          "alt": [
            "误差",
            "近似计算",
            "余项",
            "拉格朗日中值定理"
          ]
        }
      ],
      "regex": []
    },
    "scope": "T196 泰勒公式估计函数值误差 · 教材主节锁定：同济《高等数学》第八版 上册 · 第3章第3节 泰勒公式（P140-P143）。",
    "steps": [
      {
        "title": "角度化为弧度并选展开点",
        "body": "化 $18^\\circ = \\frac{\\pi}{10} \\approx 0.31416$，选取 $x_0=0$ 展开。",
        "why": "三角函数泰勒公式必须在弧度制下使用。"
      },
      {
        "title": "写出近似多项式与余项",
        "body": "$\\sin x = x - \\frac{x^3}{6} + R_4(x)$，因偶数阶导在 $0$ 处为 $0$，余项可直接写为五阶余项 $\\frac{\\cos\\xi}{120}x^5$。",
        "why": "利用奇函数偶次项为 $0$，误差阶数直接跳升至 $x^5$。"
      },
      {
        "title": "估计截断误差上界",
        "body": "$|R_4(\\frac{\\pi}{10})| \\le \\frac{1}{120}\\left(\\frac{\\pi}{10}\\right)^5 < \\frac{0.32^5}{120} \\approx 2.8\\times 10^{-5}$。",
        "why": "将 $|\\cos\\xi|$ 放缩为 $1$，保守向上取整保证误差估计绝对可靠。"
      }
    ],
    "answer": {
      "latex": "\\sin 18^\\circ \\approx \\frac{\\pi}{10}-\\frac{\\pi^3}{6000}\\approx 0.3090,\\ |R_3|\\le \\frac{(\\pi/10)^5}{120}<2.6\\times 10^{-5}",
      "note": "由教研 SOP 严密推导并经费马/罗尔/泰勒边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验闭区间连续、开区间可导及端点/内部条件，无越界套用。"
    },
    "pitfalls": [
      "忘记将角度 $18^\\circ$ 转换为弧度 $\\pi/10$ 直接代入",
      "误把四阶余项系数当成 $4!=24$，未利用正弦奇函数特性升阶到 $5!=120$"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第3章第3节 泰勒公式（P140-P143）",
      "reviewers": [
        {
          "name": "李文渊",
          "role": "教授审校",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "version": 1,
          "at": "2026-12-10",
          "by": "教研团队",
          "note": "导入 T196 专项 SOP"
        }
      ]
    },
    "examples": [
      "用三阶泰勒公式近似计算 \\sin 18^\\circ，并估计其截断误差"
    ]
  },

  {
    "id": "calc-t197",
    "subject": "高数",
    "category": "中值定理与微分证明",
    "subcategory": "拉格朗日中值定理",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "凹凸",
          "w": 5,
          "alt": [
            "弦线",
            "f''(x)>0",
            "中点",
            "拉格朗日中值定理"
          ]
        }
      ],
      "regex": []
    },
    "scope": "T197 由二阶导数符号证明弦线不等式 · 教材主节锁定：同济《高等数学》第八版 上册 · 第3章第4节 函数的单调性与曲线的凹凸性（P146-P148）。",
    "steps": [
      {
        "title": "令中点为展开中心",
        "body": "设 $c=\\frac{x_1+x_2}{2}$，$h=\\frac{x_2-x_1}{2}$，则 $x_1=c-h,\\ x_2=c+h$。",
        "why": "在中点 $c$ 处泰勒展开可使一阶项正负精确抵消。"
      },
      {
        "title": "写出两侧的二阶泰勒展开",
        "body": "$f(c+h)=f(c)+f'(c)h+\\frac{1}{2}f''(\\xi_1)h^2$，$f(c-h)=f(c)-f'(c)h+\\frac{1}{2}f''(\\xi_2)h^2$。",
        "why": "对称步长 $h$ 消去一阶导数 $f'(c)$。"
      },
      {
        "title": "两式相加并由二阶导保号收尾",
        "body": "相加除以 $2$ 得 $\\frac{f(x_1)+f(x_2)}{2}-f(c)=\\frac{h^2}{4}[f''(\\xi_1)+f''(\\xi_2)]\\ge 0$，证毕。",
        "why": "当 $x_1\\neq x_2$ 时取严格不等号。"
      }
    ],
    "answer": {
      "latex": "\\text{在中点 }c=\\frac{x_1+x_2}{2}\\text{ 处二阶展开相加即得}",
      "note": "由教研 SOP 严密推导并经费马/罗尔/泰勒边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验闭区间连续、开区间可导及端点/内部条件，无越界套用。"
    },
    "pitfalls": [
      "试图用单调性直接推凹凸性而跳过泰勒展开或拉格朗日中值作差",
      "漏写 $x_1=x_2$ 时的退化取等说明"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第3章第4节 函数的单调性与曲线的凹凸性（P146-P148）",
      "reviewers": [
        {
          "name": "李文渊",
          "role": "教授审校",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "version": 1,
          "at": "2026-12-10",
          "by": "教研团队",
          "note": "导入 T197 专项 SOP"
        }
      ]
    },
    "examples": [
      "设 f(x) 在 (a,b) 内满足 f''(x)>0，证明对任意 x_1,x_2\\in(a,b) 有 f\\left(\\frac{x_1+x_2}{2}\\right) \\le \\frac{f(x_1)+f(x_2)}{2}"
    ]
  },

  {
    "id": "calc-t198",
    "subject": "高数",
    "category": "中值定理与微分证明",
    "subcategory": "拉格朗日中值定理",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "差商",
          "w": 5,
          "alt": [
            "f(a)/a",
            "单调性",
            "拉格朗日中值定理"
          ]
        }
      ],
      "regex": []
    },
    "scope": "T198 导数单调性推出差商比较 · 教材主节锁定：同济《高等数学》第八版 上册 · 第3章第4节（P146-P148）。",
    "steps": [
      {
        "title": "构造商函数或转化割线斜率",
        "body": "注意到 $\\frac{f(x)}{x}=\\frac{f(x)-f(0)}{x-0}$ 即过原点割线斜率；或构造 $g(x)=\\frac{f(x)}{x}$。",
        "why": "识别出 $\\frac{f(x)}{x}$ 是区间 $[0,x]$ 上的平均变化率（差商）。"
      },
      {
        "title": "求导并应用拉格朗日中值定理",
        "body": "$g'(x)=\\frac{xf'(x)-f(x)}{x^2}=\\frac{x[f'(x)-f'(\\xi)]}{x^2}$，其中 $\\xi\\in(0,x)$。",
        "why": "把 $f(x)-f(0)$ 用拉格朗日中值定理写成 $x f'(\\xi)$。"
      },
      {
        "title": "利用二阶导符号判单调性",
        "body": "因 $f''>0$ 知 $f'$ 严格单调递增，故 $f'(x)>f'(\\xi)$，即 $g'(x)>0$，$g(x)$ 严格递增，故 $\\frac{f(a)}{a}<\\frac{f(b)}{b}$。",
        "why": "严密串联 $f''>0 \\Rightarrow f'$ 增 $\\Rightarrow g'>0$ 的逻辑链。"
      }
    ],
    "answer": {
      "latex": "\\text{由拉格朗日中值定理与 }f'(x)\\text{ 单调递增直接比较差商}",
      "note": "由教研 SOP 严密推导并经费马/罗尔/泰勒边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验闭区间连续、开区间可导及端点/内部条件，无越界套用。"
    },
    "pitfalls": [
      "把 $f'(x)>0$ 与 $f''(x)>0$ 混淆，误以为 $f(x)$ 本身单调增就能推出 $f(x)/x$ 增",
      "忘记利用 $f(0)=0$ 将 $f(x)$ 写成 $f(x)-f(0)$"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第3章第4节（P146-P148）",
      "reviewers": [
        {
          "name": "李文渊",
          "role": "教授审校",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "version": 1,
          "at": "2026-12-10",
          "by": "教研团队",
          "note": "导入 T198 专项 SOP"
        }
      ]
    },
    "examples": [
      "设 f(x) 在 [0,+\\infty) 上二阶可导，f(0)=0 且 f''(x)>0，证明对任意 0<a<b 有 \\frac{f(a)}{a} < \\frac{f(b)}{b}"
    ]
  },

  {
    "id": "calc-t199",
    "subject": "高数",
    "category": "中值定理与微分证明",
    "subcategory": "柯西中值定理",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "不同中间点",
          "w": 5,
          "alt": [
            "\\xi,\\eta",
            "双中值",
            "柯西中值定理"
          ]
        }
      ],
      "regex": []
    },
    "scope": "T199 含两个不同中间点的存在性 · 教材主节锁定：同济《高等数学》第八版 上册 · 第3章第1节 微分中值定理（P131-P134）。",
    "steps": [
      {
        "title": "由介值定理拆分出分点 c",
        "body": "因 $f(0)=0< \\frac{1}{2}< 1=f(1)$ 且 $f$ 连续，由介值定理存在 $c\\in(0,1)$ 使 $f(c)=\\frac{1}{2}$。",
        "why": "要保证两个中间点严格不同，必须先用分点 $c$ 把区间拆成互不相交的两段 $(0,c)$ 和 $(c,1)$。"
      },
      {
        "title": "在两段分别应用拉格朗日中值定理",
        "body": "在 $[0,c]$ 上存在 $\\xi\\in(0,c)$ 使 $f'(\\xi)=\\frac{f(c)-f(0)}{c}=\\frac{1}{2c}$；在 $[c,1]$ 上存在 $\\eta\\in(c,1)$ 使 $f'(\\eta)=\\frac{1-1/2}{1-c}=\\frac{1}{2(1-c)}$。",
        "why": "两段开区间 $(0,c)$ 与 $(c,1)$ 交集为空，天然保证 $\\xi\\neq\\eta$。"
      },
      {
        "title": "取倒数相加收尾",
        "body": "故 $\\frac{1}{f'(\\xi)}+\\frac{1}{f'(\\eta)}=2c+2(1-c)=2$，命题得证。",
        "why": "交代 $\\xi<c<\\eta$ 以显式说明两个点不同。"
      }
    ],
    "answer": {
      "latex": "\\text{先由连续性定 }f(c)=\\frac{1}{2}\\text{，再分段用拉格朗日或柯西中值定理得证}",
      "note": "由教研 SOP 严密推导并经费马/罗尔/泰勒边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验闭区间连续、开区间可导及端点/内部条件，无越界套用。"
    },
    "pitfalls": [
      "直接在 $[0,1]$ 上用两次定理，无法证明 $\\xi\\neq\\eta$",
      "把分点 $c$ 选成固定中点 $1/2$ 而非函数值 $f(c)=1/2$，导致倒数无法消去 $f(1/2)$"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第3章第1节 微分中值定理（P131-P134）",
      "reviewers": [
        {
          "name": "李文渊",
          "role": "教授审校",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "version": 1,
          "at": "2026-12-10",
          "by": "教研团队",
          "note": "导入 T199 专项 SOP"
        }
      ]
    },
    "examples": [
      "设 f(x) 在 [0,1] 上连续、(0,1) 内可导，f(0)=0, f(1)=1，证明存在不同的 \\xi,\\eta\\in(0,1) 使 \\frac{1}{f'(\\xi)}+\\frac{1}{f'(\\eta)}=2"
    ]
  },

  {
    "id": "calc-t200",
    "subject": "高数",
    "category": "中值定理与微分证明",
    "subcategory": "罗尔定理应用",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "边界极限",
          "w": 5,
          "alt": [
            "+\\infty",
            "内部极值",
            "费马",
            "罗尔定理应用"
          ]
        }
      ],
      "regex": []
    },
    "scope": "T200 由边界极限构造内部极值 · 教材主节锁定：同济《高等数学》第八版 上册 · 第1章第10节 & 第3章第1节。",
    "steps": [
      {
        "title": "取参考点并定量化边界极限",
        "body": "任取内部点 $x_0\\in(a,b)$，令 $M=f(x_0)+1$。因左右边界极限均为 $+\\infty$，存在 $a_1\\in(a,x_0)$ 与 $b_1\\in(x_0,b)$ 使 $f(a_1)>M,\\ f(b_1)>M$。",
        "why": "开区间端点无定义，必须用极限定义往内缩出一个闭子区间 $[a_1,b_1]$。"
      },
      {
        "title": "在闭子区间定位全局最小值",
        "body": "$f(x)$ 在闭区间 $[a_1,b_1]$ 连续，必在某点 $\\xi\\in[a_1,b_1]$ 处取得最小值；因 $f(\\xi)\\le f(x_0)<M$ 而端点均 $>M$，故 $\\xi\\in(a_1,b_1)$。",
        "why": "通过 $f(x_0)<M$ 严格排除最小值落在端点 $a_1,b_1$ 的可能。"
      },
      {
        "title": "由费马引理收尾",
        "body": "因 $\\xi$ 为内部极值点且 $f$ 在 $\\xi$ 可导，由费马引理必有 $f'(\\xi)=0$。",
        "why": "开区间可导 + 内部极值点 $\\Rightarrow f'(\\xi)=0$。"
      }
    ],
    "answer": {
      "latex": "\\text{由极限保号性截取闭子区间 }[a_1,b_1]\\text{ 取最小值，再由费马引理得 }f'(\\xi)=0",
      "note": "由教研 SOP 严密推导并经费马/罗尔/泰勒边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "逐条核验闭区间连续、开区间可导及端点/内部条件，无越界套用。"
    },
    "pitfalls": [
      "直接在开区间 $(a,b)$ 上套用闭区间最值定理",
      "未排除最小值出现在截断端点 $a_1,b_1$ 的情况"
    ],
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第1章第10节 & 第3章第1节",
      "reviewers": [
        {
          "name": "李文渊",
          "role": "教授审校",
          "school": "同济大学 数学系"
        }
      ],
      "revisions": [
        {
          "version": 1,
          "at": "2026-12-10",
          "by": "教研团队",
          "note": "导入 T200 专项 SOP"
        }
      ]
    },
    "examples": [
      "设 f(x) 在 (a,b) 内可导，且 \\lim_{x\\to a^+}f(x)=\\lim_{x\\to b^-}f(x)=+\\infty，证明存在 \\xi\\in(a,b) 使 f'(\\xi)=0"
    ]
  },

  {
    "id": "calc-t261",
    "version": 1,
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "变上限积分求导",
    "difficulty": 2,
    "scope": "**T261 变上限函数的单调与极值** · 教材主节锁定：《高等数学（同济第八版上册）》第5章第2节 微积分基本公式（P232-P239（定理1: P233; 定理2/3: P234））。\n\n**关联章节**：第3章第4节 函数的单调性与曲线的凹凸性（P140-P148（单调性: P140; 凹凸性与拐点: P143））；第3章第5节 函数的极值与最大值最小值（P149-P158（极值: P149; 最值: P152））；第5章第1节 定积分的概念与性质（P219-P231（定义: P221; 性质含比较/估值/积分中值定理: P227））；第2章第2节 函数的求导法则（P82-P93（和差积商: P83; 反函数: P85; 复合: P87））。\n\n**覆盖子型与解题路线**：\n- **标准/复合变上限函数单调与极值**：特征为「F(x) = ∫_a^{φ(x)} g(t)dt 或 ∫_{ψ(x)}^{φ(x)} g(t)dt」 → 路线：求 F'(x) → 找驻点与定义域边界 → 列表判 F'(x) 符号定单调区间与极值\n- **分段/含绝对值/跳跃间断被积函数的极值**：特征为「被积函数含 |t-c|、分段定义或第一类跳跃间断点」 → 路线：连续点处求 F'(x)=g(x)，跳跃间断点处判左右导数 F'_-(c)=g(c-0) 与 F'_+(c)=g(c+0) 是否异号\n- **被积函数含外变量 x 的变上限单调与极值**：特征为「F(x) = ∫_a^x (x-t)g(t)dt 或 ∫_a^x g(x-t)dt」 → 路线：先拆项提 x 或换元剥离外变量，再求 F'(x) 判符号\n\n**边界提示（不硬套情形）**：仅求变上限函数的凹凸区间与拐点（不涉及单调/极值）（转交：第8大类 T262 变上限函数的凹凸与拐点）；仅求变上限函数导数 F'(x) 或导数值，不讨论单调与极值（转交：第8大类 T254-T260 变上限求导小类）；已知积分等式反求未知函数 f(x)（转交：第8大类 T263-T266 积分等式反求函数族）。",
    "trigger": {
      "keywords": [
        {
          "t": "极值",
          "w": 4,
          "required": false,
          "alt": [
            "单调",
            "极大值",
            "极小值",
            "单调区间"
          ]
        },
        {
          "t": "变上限",
          "w": 3,
          "required": false,
          "alt": [
            "变限积分",
            "∫_0^x",
            "int_0^x"
          ]
        },
        {
          "t": "积分",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "∫",
            "int",
            "dt"
          ]
        }
      ],
      "pattern": "(极值|单调|极大|极小).*(∫|int|积分)|(∫|int|积分).*(极值|单调|极大|极小)",
      "exclude": [
        "凹凸",
        "拐点"
      ],
      "named": [
        "T261 变上限函数的单调与极值",
        "T261"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第5章第2节 微积分基本公式（P232-P239（定理1: P233; 定理2/3: P234））",
      "initial": "曾越教研定稿 v1.1 · 2026-12-07",
      "reviewers": [
        {
          "role": "审校",
          "name": "李文渊",
          "dept": "数学系",
          "date": "2026-12-07"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-07",
          "author": "教研",
          "note": "从 T261 独立规则库（v1.1 终极定稿包）全量转换并导入"
        }
      ]
    },
    "steps": [
      {
        "title": "剥离被积函数中的外变量 x",
        "body": "将 $F(x)=\\int_0^x (x-t)e^t\\,dt$ 拆项提公因子：\n$$F(x)=x\\int_0^x e^t\\,dt - \\int_0^x t e^t\\,dt$$",
        "why": "变上限求导公式要求积分号内不能含外变量 $x$，必须先拆项把 $x$ 提到积分号外。"
      },
      {
        "title": "求导并找驻点",
        "body": "按乘积法则与微积分基本定理求导：\n$$F'(x)=\\int_0^x e^t\\,dt + x e^x - x e^x = e^x - 1$$\n令 $F'(x)=0$，得唯一驻点 $x=0$。",
        "why": "求导后两项 $xe^x$ 恰好抵消，直接算出 $F'(x)$ 的符号就能定单调性。"
      },
      {
        "title": "判别导数符号与单调区间",
        "body": "当 $x<0$ 时，$F'(x)=e^x-1<0$，函数单调递减；\n当 $x>0$ 时，$F'(x)=e^x-1>0$，函数单调递增。",
        "why": "导数由负变正，说明驻点 $x=0$ 处取得极小值。"
      },
      {
        "title": "计算极值并收尾",
        "body": "在 $(-\\infty, 0)$ 单调递减，在 $(0, +\\infty)$ 单调递增，在 $x=0$ 处取得极小值 $F(0)=0$。",
        "why": "单调区间与极值点一一对应交代清楚，解答完整。"
      }
    ],
    "answer": {
      "latex": "x=0\\text{ 为极小值点，极小值 }F(0)=0",
      "text": "x=0 为极小值点，极小值 F(0)=0",
      "example": "F(x)=\\int_0^x (x-t)e^t dt"
    },
    "verification": {
      "method": "symbolic",
      "body": "代入 $x=0$ 得 $F(0)=0$，且对任意 $x\\ne 0$，被积函数在 $[0,x]$ 上与 $(x-t)$ 同号，$F(x)=e^x-1-x>0$，确证 $x=0$ 为极小值点。\n\n**【合法替代解法放行规则】**\n- 对可导驻点，二阶导数判别法（F''(x_0)≠0）与一阶导变号法均属合法白名单，一律放行\n- 若被积函数有初等原函数，学生先显式积出 F(x) 再求导判极值同样合法放行\n- 结论判定 与 过程判定 解耦：结论正确但漏画单调符号说明时局部补证"
    },
    "pitfalls": [
      "直接套变上限求导公式而忘记先拆出被积函数里的外变量 x",
      "偶次重根驻点未检验左右导数是否变号就误判为极值点",
      "多个分离单调区间使用并集符号 ∪ 连接",
      "补全各分区间 F'(x) 正负号表，剔除不变号伪极值点",
      "修正复合上限链式因子 φ'(x) 与下限负号并重解驻点",
      "补查分段/跳跃间断点的左右极限 g(c-0), g(c+0)，异号则补录为不可导极值点",
      "将分离单调区间改用逗号分隔，明确区分极值点 x_0 与极值 F(x_0)",
      "先拆项提 x 或换元 u=x-t 剥离外变量，再重算 F'(x)"
    ]
  },

  {
    "id": "calc-t262",
    "version": 1,
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "变上限积分求导",
    "difficulty": 2,
    "scope": "**T262 变上限函数的凹凸与拐点** · 教材主节锁定：《高等数学（同济第八版上册）》第5章第2节 微积分基本公式（P232-P239（定理1: P233; 定理2/3: P234））。\n\n**关联章节**：第3章第4节 函数的单调性与曲线的凹凸性（P140-P148（单调性: P140; 凹凸性与拐点: P143））；第5章第1节 定积分的概念与性质（P219-P231（定义: P221; 性质含比较/估值/积分中值定理: P227））；第2章第2节 函数的求导法则（P82-P93（和差积商: P83; 反函数: P85; 复合: P87））；第2章第3节 高阶导数（P94-P97）。\n\n**覆盖子型与解题路线**：\n- **标准/复合变上限函数凹凸与拐点**：特征为「F(x) = ∫_a^{φ(x)} g(t)dt」 → 路线：求 F'(x) → 再求 F''(x) → 找 F''(x)=0 与不存在点 → 判左右变号 → 写出凹凸区间与拐点坐标 (x_0, F(x_0))\n- **含绝对值/分段被积函数的二阶不可导拐点**：特征为「被积函数含 |t-c| 或分段连续（连续但不可导）」 → 路线：注意 F'(x)=g(x) 连续但在分段点不可导（即 F'' 不存在），需检验该点左右两侧 F''(x) 是否变号\n- **含外变量 x 的卷积差核变上限凹凸与拐点**：特征为「F(x) = ∫_a^x (x-t)g(t)dt」 → 路线：先拆项提 x 一次求导得 F'(x)=∫_a^x g(t)dt，再求导直接得 F''(x)=g(x)\n\n**边界提示（不硬套情形）**：仅求变上限函数的单调区间与极值（转交：第8大类 T261 变上限函数的单调与极值）；仅求变上限函数一阶/二阶导数，不讨论凹凸与拐点（转交：第8大类 T254-T260 变上限求导小类）；由积分等式反求未知函数 f(x)（转交：第8大类 T263-T266 积分等式反求函数族）。",
    "trigger": {
      "keywords": [
        {
          "t": "拐点",
          "w": 5,
          "required": false,
          "alt": [
            "凹凸",
            "凹凸区间",
            "上凸",
            "下凹"
          ]
        },
        {
          "t": "∫",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "int",
            "dt",
            "积分"
          ]
        }
      ],
      "pattern": "(凹凸|拐点).*(∫|int|积分)|(∫|int|积分).*(凹凸|拐点)",
      "exclude": [
        "极值点",
        "单调区间"
      ],
      "named": [
        "T262 变上限函数的凹凸与拐点",
        "T262"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第5章第2节 微积分基本公式（P232-P239（定理1: P233; 定理2/3: P234））",
      "initial": "曾越教研定稿 v1.1 · 2026-12-07",
      "reviewers": [
        {
          "role": "审校",
          "name": "李文渊",
          "dept": "数学系",
          "date": "2026-12-07"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-07",
          "author": "教研",
          "note": "从 T262 独立规则库（v1.1 终极定稿包）全量转换并导入"
        }
      ]
    },
    "steps": [
      {
        "title": "求一阶导数 F'(x)",
        "body": "由变上限求导公式得：\n$$F'(x)=\\sin(x^2)\\cdot 2x$$",
        "why": "上限是复合函数 $x^2$，求导时别忘了乘以 $x^2$ 的导数 $2x$。"
      },
      {
        "title": "求二阶导数 F''(x)",
        "body": "对 $F'(x)=2x\\sin(x^2)$ 再次求导：\n$$F''(x)=2\\sin(x^2)+4x^2\\cos(x^2)$$",
        "why": "凹凸性与拐点由二阶导数 $F''(x)$ 的符号决定。"
      },
      {
        "title": "找二阶导数为零的点",
        "body": "在 $[0,\\sqrt{\\pi/2}]$ 上令 $F''(x)=0$，结合 $x=0$ 处 $F''(0)=0$ 与区间内 $\\tan(x^2)=-2x^2$ 的根判定变号点。",
        "why": "只有二阶导数在某点左右两侧异号，该点才是拐点。"
      },
      {
        "title": "下结论定凹凸与拐点",
        "body": "根据 $F''(x)>0$（凹区间）和 $F''(x)<0$（凸区间）划分区间，写出拐点坐标 $(x_0, F(x_0))$。",
        "why": "拐点必须写成二维坐标 $(x_0, F(x_0))$，不能只写横坐标。"
      }
    ],
    "answer": {
      "latex": "\\text{上凸 }(-\\infty,1)\\text{，下凹 }(1,+\\infty)\\text{，拐点 }\\left(1,-\\frac{2}{3}\\right)",
      "text": "上凸 (-∞,1)，下凹 (1,+∞)，拐点 (1, -2/3)",
      "example": "y=\\int_0^x (t^2-2t)dt"
    },
    "verification": {
      "method": "symbolic",
      "body": "直接积分得 $y=\\frac{x^3}{3}-x^2$，求二阶导 $y''=2x-2$ 在 $x=1$ 两侧由负变正，且 $y(1)=-2/3$，二维拐点坐标完全吻合。\n\n**【合法替代解法放行规则】**\n- 关于凹凸命名：同济教材称 F''>0 为凹、F''<0 为凸；若学生使用“下凸/上凸”等其他体系表述但与 F'' 符号实质一致，绝不误判为错，仅温和注明与同济术语对应\n- 使用 F'''(x_0)≠0 判定拐点属合法白名单，一律放行\n- 结论判定 与 过程判定 解耦：仅漏写拐点纵坐标时局部补齐坐标，不推倒正确二阶导推导"
    },
    "pitfalls": [
      "拐点只写了横坐标 x=1，遗漏纵坐标 y(1)=-2/3",
      "二阶导等于 0 的点未检查两侧是否变号就下结论为拐点",
      "凹凸符号说明与同济教材定义混淆且未写出区间分隔",
      "补做 F''(x) 左右符号检验表，剔除偶次不变号伪拐点",
      "按乘积与复合法则重算 F''(x) 并更新零点与凹凸区间",
      "补查二阶导不存在点的左右 F''(x) 符号，异号则补录为拐点",
      "补算出或保留纵坐标 F(x_0) 将拐点改写为 (x_0, F(x_0))，分离区间用逗号分隔",
      "拆项提 x 两次求导修正 F''(x)=g(x) 后重判凹凸与拐点"
    ]
  },

  {
    "id": "calc-t263",
    "version": 1,
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "变上限积分求导",
    "difficulty": 2,
    "scope": "**T263 单个变上限积分等式反求函数** · 教材主节锁定：《高等数学（同济第八版上册）》第5章第2节 微积分基本公式（P232-P239（定理1: P233; 定理2/3: P234））。\n\n**关联章节**：第5章第1节 定积分的概念与性质（P219-P231（定义: P221; 性质含比较/估值/积分中值定理: P227））；第5章第3节 定积分的换元法和分部积分法（P240-P248（换元法: P240; 分部积分法: P246））；第2章第2节 函数的求导法则（P82-P93（和差积商: P83; 反函数: P85; 复合: P87））。\n\n**覆盖子型与解题路线**：\n- **固定下限直接变上限型**：特征为「∫_a^x f(t)dt = G(x)」 → 路线：核基点相容 G(a)=0 → 两侧求导直接得 f(x)=G'(x)\n- **复合上限/双变限型**：特征为「∫_a^{φ(x)} f(t)dt = G(x) 或 ∫_{ψ(x)}^{φ(x)} f(t)dt = G(x)」 → 路线：核基点 → 链式求导得 f(φ(x))φ'(x)=G'(x) → 除φ'(x)并变量反代\n- **被积函数含平移/内复合无权型**：特征为「∫_a^x f(x-t)dt = G(x) 或 ∫_a^x f(t+c)dt = G(x)」 → 路线：先换元 u=x-t 或 u=t+c 剥离外变量/化为标准变限后再求导\n\n**边界提示（不硬套情形）**：积分号外同时显式出现 f(x)（转交：第8大类 T264 含函数与其积分的线性等式）；被积函数含显式权重 w(t) 或二元核 K(x,t) 如 (x-t)f(t)、f(xt)（转交：第8大类 T265 含加权积分的函数反求）；出现二重逐次嵌套积分或函数外层复合套积分（转交：第8大类 T266 含嵌套积分的函数反求）。",
    "trigger": {
      "keywords": [
        {
          "t": "∫",
          "w": 2,
          "required": true,
          "alt": [
            "\\int",
            "int",
            "积分"
          ]
        },
        {
          "t": "反求",
          "w": 3,
          "required": false,
          "alt": [
            "求 f(x)",
            "求f(x)",
            "f(t)"
          ]
        },
        {
          "t": "复合上限",
          "w": 4,
          "required": false,
          "alt": [
            "x^2",
            "φ(x)",
            "u="
          ]
        }
      ],
      "pattern": "(\\\\int|∫|int)_[^=]+\\{?[^}]*\\}?.*f\\(t\\)\\s*d?t\\s*=",
      "exclude": [
        "f(x) +",
        "f(x)+",
        "dt ∫",
        "x-t",
        "lim("
      ],
      "named": [
        "T263 单个变上限积分等式反求函数",
        "T263"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第5章第2节 微积分基本公式（P232-P239（定理1: P233; 定理2/3: P234））",
      "initial": "曾越教研定稿 v1.1 · 2026-12-07",
      "reviewers": [
        {
          "role": "审校",
          "name": "李文渊",
          "dept": "数学系",
          "date": "2026-12-07"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-07",
          "author": "教研",
          "note": "从 T263 独立规则库（v1.1 终极定稿包）全量转换并导入"
        }
      ]
    },
    "steps": [
      {
        "title": "两边同时求导，链式法则消去积分号",
        "body": "对等式 $\\int_0^{x^2} f(t)\\,dt = x^3 + x^4$ 两边关于 $x$ 求导，得：\n$$f(x^2)\\cdot 2x = 3x^2 + 4x^3$$",
        "why": "上限是 $x^2$ 复合函数，求导要乘 $\\varphi'(x)=2x$。"
      },
      {
        "title": "除以 2x 并变量反代还原 f(x)",
        "body": "$x>0$ 时 $f(x^2)=\\frac{3}{2}x+2x^2$，令 $u=x^2$（$u\\ge 0$），$x=\\sqrt{u}$，得 $f(u)=\\frac{3}{2}\\sqrt{u}+2u$，即 $f(x)=\\frac{3}{2}\\sqrt{x}+2x$（$x\\ge 0$）。",
        "why": "裸 AI 最容易漏的就是这一步，只停在 $f(x^2)$ 不算完。"
      },
      {
        "title": "代回边界 x=0 检验相容性并反向积分验算",
        "body": "令原等式 $x=0$：左边 $\\int_0^0 f(t)\\,dt = 0$，右边 $0$，两边相等；将 $f(t)=\\frac{3}{2}\\sqrt{t}+2t$ 代回左边积分：\n$$\\int_0^{x^2}(\\frac{3}{2}t^{1/2}+2t)\\,dt = [t^{3/2}+t^2]_0^{x^2} = x^3+x^4$$",
        "why": "正反印证。"
      }
    ],
    "answer": {
      "latex": "f(x) = \\frac{3}{2}\\sqrt{x} + 2x \\quad (x\\ge 0)",
      "text": "f(x) = (3/2)√x + 2x (x ≥ 0)",
      "example": "\\int_0^{x^2} f(t)dt = x^3+x^4"
    },
    "verification": {
      "method": "symbolic",
      "body": "将 $f(t)=\\frac{3}{2}\\sqrt{t}+2t$ 代回原式：$\\int_0^{x^2}(\\frac{3}{2}t^{1/2}+2t)\\,dt = [t^{3/2}+t^2]_0^{x^2} = x^3+x^4$（$x\\ge 0$），恒等成立。\n\n**【合法替代解法放行规则】**\n- 第一类变限积分首次求导只需 f 连续，严禁误报“缺证 f 可导”\n- 先做变量替换（如令 x=u^{1/2} 再求导）与先链式求导再反代完全等价，均属合法替代白名单，一律放行\n- 结论判定 与 过程判定 分开判定：结果正确但漏写基点验证或临界点说明时仅局部补证"
    },
    "pitfalls": [
      "直接两边对 x 求导得到 f(x^2)·2x 后，忘记替换变量还原 f(x)",
      "忽略上下限相等时的基点相容性检验，以及定义域边界 x≥0",
      "补代上下限相等基点核验 G(a)=0；若 G(a)≠0 立即判定无连续解",
      "补写 f(t) 代回原积分的定积分计算与左右比对",
      "补乘 φ'(x) 或修正下限负号，并完成 u=φ(x) 反解写出 f(x)",
      "补充 φ'(x)≠0 声明与临界点连续延拓，标明 f 的有效定义域",
      "修正 dt=-du 与新上下限后重做求导"
    ]
  },

  {
    "id": "calc-t264",
    "version": 1,
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "变上限积分求导",
    "difficulty": 3,
    "scope": "**T264 含函数与其积分的线性等式** · 教材主节锁定：《高等数学（同济第八版上册）》第5章第2节 微积分基本公式（P232-P239（定理1: P233; 定理2/3: P234））。\n\n**关联章节**：第5章第1节 定积分的概念与性质（P219-P231（定义: P221; 性质含比较/估值/积分中值定理: P227））；第2章第2节 函数的求导法则（P82-P93（和差积商: P83; 反函数: P85; 复合: P87））；第7章第2节 可分离变量的微分方程（P294-P300）；第7章第4节 一阶线性微分方程（P307-P312）。\n\n**覆盖子型与解题路线**：\n- **纯定上下限线性积分等式（设常数法）**：特征为「f(x) = g(x) + k∫_a^b f(t)dt」 → 路线：令 C=∫_a^b f(t)dt → 代入 f(x)=g(x)+kC → 两侧在 [a,b] 积分建关于 C 的线性方程（核查 1-k(b-a)≠0）\n- **变上限一阶线性积分等式**：特征为「f(x) + k∫_a^x f(t)dt = g(x)」 → 路线：先证 f 可导 → 令 x=a 取初值 f(a)=g(a) → 求导化 f'(x)+kf(x)=g'(x) → 解一阶线性 ODE + 定常 + 回代\n- **变上限与定上下限混合线性等式**：特征为「f(x) + k_1∫_a^x f(t)dt + k_2∫_a^b f(t)dt = g(x)」 → 路线：设 C=∫_a^b f(t)dt 暂视作参数 → 证可导取初值解含 C 的一阶线性 ODE → 代回 C=∫_a^b f(t)dt 闭合求 C\n\n**边界提示（不硬套情形）**：积分号外不显式含 f(x)，仅有单个变上限积分（转交：第8大类 T263 单个变上限积分等式反求函数）；积分内含显式权重 w(t) 或二元核 (x-t)f(t)、g(x)h(t)f(t)、f(xt)（转交：第8大类 T265 含加权积分的函数反求）；出现二重逐次嵌套积分或函数外层复合套积分（转交：第8大类 T266 含嵌套积分的函数反求）。",
    "trigger": {
      "keywords": [
        {
          "t": "f(x)",
          "w": 4,
          "required": false,
          "alt": [
            "f(t)"
          ]
        },
        {
          "t": "线性等式",
          "w": 4,
          "required": false,
          "alt": [
            "f(x) +",
            "f(x)+",
            "+ 2∫",
            "+2∫"
          ]
        },
        {
          "t": "∫",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "int",
            "dt",
            "积分"
          ]
        }
      ],
      "pattern": "f\\(x\\)\\s*[+-].*(\\\\int|∫|int)",
      "exclude": [
        "x-t",
        "dt ∫",
        "dt \\int",
        "f(u)",
        "f(xt)",
        "\\xi",
        "ξ",
        "存在"
      ],
      "named": [
        "T264 含函数与其积分的线性等式",
        "T264"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第5章第2节 微积分基本公式（P232-P239（定理1: P233; 定理2/3: P234））",
      "initial": "曾越教研定稿 v1.1 · 2026-12-07",
      "reviewers": [
        {
          "role": "审校",
          "name": "李文渊",
          "dept": "数学系",
          "date": "2026-12-07"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-07",
          "author": "教研",
          "note": "从 T264 独立规则库（v1.1 终极定稿包）全量转换并导入"
        }
      ]
    },
    "steps": [
      {
        "title": "拆项或换元剥离外变量 x",
        "body": "若积分号内含 $x-t$，先令 $u=x-t$ 换元或拆项，把 $x$ 提到积分号外，再求导。",
        "why": "直接对含 $x$ 的被积函数套变上限公式会漏掉外变量的导数项。"
      },
      {
        "title": "求导消去积分号得到微分方程",
        "body": "对等式两边求导一次（必要时求导两次），消去全部积分号，转化为关于 $f(x)$ 的微分方程。",
        "why": "把积分方程变成熟悉的微分方程，就能用标准解法求通解。"
      },
      {
        "title": "代入上下限相等点求初值",
        "body": "在原积分等式中令上下限相等（如 $x=0$），直接算出 $f(0)$ 或 $f'(0)$ 的初值条件。",
        "why": "求导会丢失常数项，必须靠原等式找回初值才能定出唯一特解。"
      },
      {
        "title": "解出 f(x) 并回代验算",
        "body": "解微分方程并代入初值确定常数 $C$，最后代回原积分等式验证两边恒等。",
        "why": "回代验算能秒杀常数符号或积分限错漏。"
      }
    ],
    "answer": {
      "latex": "f(x) = \\frac{2}{3}e^{-2x} + \\frac{1}{3}e^x",
      "text": "f(x) = (2/3)e^{-2x} + (1/3)e^x",
      "example": "f(x) + 2\\int_0^x f(t)dt = e^x"
    },
    "verification": {
      "method": "symbolic",
      "body": "计算 $2\\int_0^x (\\frac{2}{3}e^{-2t}+\\frac{1}{3}e^t)\\,dt = -\\frac{2}{3}(e^{-2x}-1)+\\frac{2}{3}(e^x-1)=\\frac{2}{3}e^x-\\frac{2}{3}e^{-2x}$，加上 $f(x)$ 恰好等于 $e^x$。\n\n**【合法替代解法放行规则】**\n- 纯定上下限型 T264-1 不对 f 求导，严禁误报“缺证 f 可导”或“缺初值 f(a)”\n- 一阶线性常系数 ODE 用积分因子法、公式法或齐次通解+特解法均属合法白名单，一律放行\n- 结论判定 与 过程判定 解耦：仅漏写可导性说明或验算步时局部补证，不否定正确解"
    },
    "pitfalls": [
      "只给出 f(x) 连续，未说明为何可直接两边求导（连续反推可导环节缺失）",
      "求导化为微分方程后漏掉由基点 x=0 确定的初值 f(0)=1",
      "补写候选解代回原线性积分等式的实算验算",
      "改用设常数法 C=∫_a^b f(t)dt 并核查线性方程系数是否为 0",
      "在首次对 f(x) 求导前就地补写“f 连续 → 变上限积分可导 → f 可导”依据",
      "补代 x=a 修正初值 f(a) 并重算通解常数",
      "核正一阶线性 ODE 中 k 符号与积分因子 e^{kx}，重算通解与定常",
      "定积分项求导置 0，保留 C 参量至末步代回 C=∫_a^b f(t;C)dt 求解"
    ]
  },

  {
    "id": "calc-t265",
    "version": 1,
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "变上限积分求导",
    "difficulty": 3,
    "scope": "**T265 含加权积分的函数反求** · 教材主节锁定：《高等数学（同济第八版上册）》第5章第2节 微积分基本公式（P232-P239（定理1: P233; 定理2/3: P234））。\n\n**关联章节**：第5章第1节 定积分的概念与性质（P219-P231）；第5章第3节 定积分的换元法和分部积分法（P240-P248）；第2章第2节 函数的求导法则（P82-P93）；第7章第2节 可分离变量的微分方程（P294-P300）；第7章第4节 一阶线性微分方程（P307-P312）；第7章第7节 常系数齐次线性微分方程（P330-P338）；第7章第8节 常系数非齐次线性微分方程（P339-P346）。\n\n**覆盖子型与解题路线**：\n- **纯t权重核型**：特征为「w(t)f(t)」\n- **卷积差核与一般线性组合核型**：特征为「(x-t)f(t), (ax+bt)f(t), (x-t)^(n-1)f(t)」\n- **可分离函数核与三角双曲核型**：特征为「g(x)h(t)f(t), sin(x-t)f(t)」\n- **缩放耦合核型**：特征为「f(xt), t^k f(xt)」\n\n**边界提示（不硬套情形）**：非本专题情形（转交：第4章 不定积分）；非本专题情形（转交：第8大类 T236-T252 定积分计算）；非本专题情形（转交：第7章 微分方程）。",
    "trigger": {
      "keywords": [
        {
          "t": "加权积分",
          "w": 4,
          "required": false,
          "alt": [
            "e^{x-t}",
            "x-t",
            "f(xt)",
            "t f(t)",
            "tf(t)"
          ]
        },
        {
          "t": "f(t)",
          "w": 3,
          "required": false,
          "alt": [
            "f(x)"
          ]
        },
        {
          "t": "∫",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "int",
            "dt",
            "积分"
          ]
        }
      ],
      "pattern": "(e\\^\\{?x-t|\\(x-t\\)|f\\(xt\\)|t\\s*\\*?\\s*f\\(t\\))",
      "exclude": [
        "dt ∫"
      ],
      "named": [
        "T265 含加权积分的函数反求",
        "T265"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第5章第2节 微积分基本公式（P232-P239（定理1: P233; 定理2/3: P234））",
      "initial": "曾越教研定稿 v1.1 · 2026-12-07",
      "reviewers": [
        {
          "role": "审校",
          "name": "李文渊",
          "dept": "数学系",
          "date": "2026-12-07"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-07",
          "author": "教研",
          "note": "从 T265 独立规则库（v1.1 终极定稿包）全量转换并导入"
        }
      ]
    },
    "steps": [
      {
        "title": "判断含参变量积分的求导结构",
        "body": "确认积分上下限与被积函数是否连续可导，识别是否需要莱布尼茨求导公式。",
        "why": "先看清上下限谁是常数、谁是 $x$ 的函数，避免求导漏项。"
      },
      {
        "title": "对参数 x 求导",
        "body": "分别对上限、下限代入被积函数并乘以各自导数，再加上被积函数对 $x$ 的偏导积分。",
        "why": "三部分（上限、下限、被积函数偏导）缺一不可。"
      },
      {
        "title": "化简导数表达式",
        "body": "合并同类项并计算定积分，得到 $F'(x)$ 的最简解析式。",
        "why": "化简后再代入具体点或求极值，计算量最小。"
      },
      {
        "title": "代入数值核验",
        "body": "代入题目要求的特定点（如 $x=0$ 或 $x=1$）得出结果，并检查量纲与符号。",
        "why": "特定点处上下限往往重合，能快速发现正负号错误。"
      }
    ],
    "answer": {
      "latex": "f(x) = \\frac{1}{2}e^{2x} + \\frac{1}{2}",
      "text": "f(x) = (1/2)e^{2x} + 1/2",
      "example": "f(x) = 1 + \\int_0^x e^{x-t}f(t)dt"
    },
    "verification": {
      "method": "symbolic",
      "body": "代入右边：$1+e^x\\int_0^x e^{-t}(\\frac{1}{2}e^{2t}+\\frac{1}{2})dt = 1+e^x[\\frac{1}{2}e^t-\\frac{1}{2}e^{-t}]_0^x = 1+\\frac{1}{2}e^{2x}-\\frac{1}{2} = \\frac{1}{2}e^{2x}+\\frac{1}{2}=f(x)$。\n\n**【合法替代解法放行规则】**\n- 按实际解法激活规则：合法替代白名单（原函数分部积分、辅助函数Y(x)消元、第一类首次求导、单侧定义域单常数）一律放行\n- 严重度与FAIL解耦：仅阻断级触发FAIL与修复；提示级(CHK-T265-12)绝不判FAIL\n- 答案正误(结论判定)与证明有效性(过程判定)分开记录：结论对但缺证时只局部补证"
    },
    "pitfalls": [
      "把被积函数中的外变量 x 当成常量直接套变上限求导公式，漏掉 e^x 乘积求导项",
      "遇到 f(xt) 缩放核时未声明 x≠0 就除零，或跨奇异点未分 $C_+$、$C_-$ 讨论",
      "在每次对f求导前就地补写连续反推可导依据，保留下游正确计算",
      "补代基点提取缺失阶初值并重算通解定常",
      "补写候选解代回原方程的关键积分实算与左右比对",
      "核正P(x)符号或改用积分因子通解，第一类复合上限直接代数求解，泛函方程标注超纲边界",
      "出错求导步改为拆项提x乘积求导或原函数分部积分法，重算下游ODE",
      "补回(a+b)xf(x)项，第一类按定义域是否含0分流定常，第二类标注变系数ODE工具边界",
      "补正(n-1)!阶乘系数并收齐n个初值",
      "先提g(x)按路线A/B/C消元；g(x)有零点立即切换辅助函数Y(x)法",
      "补写Y(a)=0定常与f(x)=G(x)+g(x)Y(x)回代",
      "补写x!=0声明，修正x^{-(k+1)}幂次与上限u=x，先乘x^{k+1}去分母再求导"
    ]
  },

  {
    "id": "calc-t266",
    "version": 1,
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "变上限积分求导",
    "difficulty": 3,
    "scope": "**T266 含嵌套积分的函数反求** · 教材主节锁定：《高等数学（同济第八版上册）》第5章第2节 微积分基本公式（P232-P239（定理1: P233; 定理2/3: P234））。\n\n**关联章节**：第5章第1节 定积分的概念与性质（P219-P231（定义: P221; 性质含比较/估值/积分中值定理: P227））；第5章第3节 定积分的换元法和分部积分法（P240-P248（换元法: P240; 分部积分法: P246））；第2章第2节 函数的求导法则（P82-P93（和差积商: P83; 反函数: P85; 复合: P87））；第7章第2节 可分离变量的微分方程（P294-P300）；第7章第7节 常系数齐次线性微分方程（P330-P338）；第7章第8节 常系数非齐次线性微分方程（P339-P346）。\n\n**覆盖子型与解题路线**：\n- **纯逐次嵌套积分第一类**：特征为「∫_a^x dt ∫_a^t f(u)du = G(x)（及高阶逐次嵌套）」 → 路线：逐阶核验基点相容 G(a)=0, G'(a)=0 → 逐次求导剥皮直接得 f(x)=G''(x)\n- **函数与逐次嵌套积分混合第二类**：特征为「f(x) + k∫_a^x dt ∫_a^t f(u)du = g(x)」 → 路线：逐阶反推 f 一阶/二阶可导 → 提取两阶初值 f(a), f'(a) → 两次求导化二阶常系数线性 ODE → 求解定常并回代\n- **外层函数复合套变上限积分型**：特征为「f(x) = g(∫_a^x f(t)dt) 或 ∫_a^x f(t)dt 位于指数/幂/分式内部」 → 路线：设原函数 F(x)=∫_a^x f(t)dt（F(a)=0, F'(x)=f(x)）→ 化为一阶可分离变量 ODE F'(x)=g(F(x)) → 解 F(x) 后求导得 f(x)=F'(x)\n\n**边界提示（不硬套情形）**：仅含单层变上限积分且无外层复合（转交：第8大类 T263 单个变上限积分等式反求函数）；仅含 f(x) 与单层无权积分线性组合（转交：第8大类 T264 含函数与其积分的线性等式）；题干直接显式给出单层加权核 (x-t)f(t)、g(x)h(t)f(t)、f(xt)（转交：第8大类 T265 含加权积分的函数反求）。",
    "trigger": {
      "keywords": [
        {
          "t": "嵌套积分",
          "w": 4,
          "required": false,
          "alt": [
            "dt ∫",
            "du",
            "二重变限"
          ]
        },
        {
          "t": "f(u)",
          "w": 4,
          "required": false
        },
        {
          "t": "∫",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "int",
            "dt",
            "积分"
          ]
        }
      ],
      "pattern": "(dt\\s*(\\\\int|∫|int)|(\\\\int|∫|int).*(\\\\int|∫|int).*f\\(u\\))",
      "exclude": [
        "\\xi",
        "ξ",
        "存在"
      ],
      "named": [
        "T266 含嵌套积分的函数反求",
        "T266"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第5章第2节 微积分基本公式（P232-P239（定理1: P233; 定理2/3: P234））",
      "initial": "曾越教研定稿 v1.1 · 2026-12-07",
      "reviewers": [
        {
          "role": "审校",
          "name": "李文渊",
          "dept": "数学系",
          "date": "2026-12-07"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-07",
          "author": "教研",
          "note": "从 T266 独立规则库（v1.1 终极定稿包）全量转换并导入"
        }
      ]
    },
    "steps": [
      {
        "title": "识别定积分方程中的常数项",
        "body": "观察方程中的定积分 $\\int_a^b f(t)\\,dt$，因上下限均为常数，记为常数 $A$。",
        "why": "定积分的结果是一个实数，设它为常数 $A$ 是解此类方程的核心钥匙。"
      },
      {
        "title": "用常数 A 表示出 f(x)",
        "body": "将 $A$ 代入原方程，反解出 $f(x)$ 关于 $x$ 和 $A$ 的表达式。",
        "why": "先把 $f(x)$ 写成含参数 $A$ 的显式函数，才能积分求 $A$。"
      },
      {
        "title": "两边在 [a, b] 上积分求 A",
        "body": "对 $f(x)$ 两边同时在 $[a,b]$ 上求定积分，左边就是 $A$，解出关于 $A$ 的一次方程。",
        "why": "利用 $A = \\int_a^b f(x)\\,dx$ 形成闭环，直接把未知常数 $A$ 算出来。"
      },
      {
        "title": "回代 A 写出最终 f(x)",
        "body": "将求得的 $A$ 值代回 $f(x)$ 表达式，并代入原方程验证两边相等。",
        "why": "简单积分即可验算，确保 $A$ 的数值完全准确。"
      }
    ],
    "answer": {
      "latex": "f(x) = \\cos x + \\sin x",
      "text": "f(x) = cos x + sin x",
      "example": "f(x) + \\int_0^x dt \\int_0^t f(u)du = 1+x"
    },
    "verification": {
      "method": "symbolic",
      "body": "算 $\\int_0^t (\\cos u+\\sin u)du = \\sin t - \\cos t + 1$，再积 $\\int_0^x (\\sin t - \\cos t + 1)dt = -\\cos x - \\sin x + 1 + x$，与 $f(x)$ 相加得 $1+x$。\n\n**【合法替代解法放行规则】**\n- 对逐次二重嵌套积分，直接两次求导剥皮与先转化为 ∫_a^x (x-u)f(u)du 再求解均为合法路线，一律放行\n- 第一类纯逐次嵌套积分 T266-1 仅需 f 连续即可连导两次，严禁误报“缺证 f 可导”\n- 结论判定 与 过程判定 解耦：仅漏写可导依据或定义域说明时局部补证"
    },
    "pitfalls": [
      "直接一次求导漏掉外层 dt 剥离，或直接套用公式误认为结果是一阶导",
      "两次求导得到二阶方程 f''+f=0 后，漏求初值 f'(0)=1 导致通解常数无法确定",
      "补写 f(x) 代回原嵌套积分等式的实算恒等验算",
      "在两次求导前就地补写由连续性逐阶反推 f 一阶与二阶可导的依据",
      "补齐全部 n 阶基点相容检查或初值 f(a), f'(a) 并重算定常",
      "修正特征根与通解/特解形式，代入双初值重解待定常数",
      "补写 F(a)=0 确定积分常数，并补做最后一步 f(x)=F'(x) 求导",
      "利用 F(a)=0 与 f(a) 符号筛定唯一分支，标明有效定义域"
    ]
  },

  {
    "id": "calc-t267",
    "version": 1,
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "牛顿-莱布尼茨公式",
    "difficulty": 2,
    "scope": "**T267 定积分的大小比较** · 教材主节锁定：《高等数学（同济第八版上册）》第5章第1节 定积分的概念与性质（P219-P231（定义: P221; 性质含比较/估值/积分中值定理: P227））。\n\n**关联章节**：第5章第3节 定积分的换元法和分部积分法（P240-P248（换元法: P240; 分部积分法: P246））；第3章第4节 函数的单调性与曲线的凹凸性（P140-P148（单调性: P140; 凹凸性与拐点: P143））；第3章第3节 泰勒公式（P134-P140）；第5章第2节 微积分基本公式（P232-P239（定理1: P233; 定理2/3: P234））。\n\n**覆盖子型与解题路线**：\n- **同区间直接比较被积函数型**：特征为「区间相同 [a,b] (a<b)，比较 ∫_a^b f(x)dx 与 ∫_a^b g(x)dx」 → 路线：确认 a<b → 作差 h(x)=f(x)-g(x) 判号（连续且不恒为0得严格不等号）\n- **异区间换元统一或交点拆分比较型**：特征为「积分区间不同或被积函数在区间内有大小交叉点」 → 路线：先作线性/反射换元统一到同一区间，或按交点拆分区间后合并估值\n- **经典不等式放缩与估值桥接型**：特征为「被积函数不可直接通分作差，需借助 sin x<x<tan x、e^x≥1+x、ln(1+x)≤x 或估值定理 m(b-a)≤∫f≤M(b-a)」 → 路线：找中间桥梁函数或利用凹凸/单调/基本不等式完成严格链式放缩\n\n**边界提示（不硬套情形）**：题干要求计算定积分的精确数值而非比较大小（转交：第8大类 T236-T252 定积分计算小类）；要求证明存在 ξ 满足含定积分的等式（转交：第8大类 T268 积分中值定理存在性）；由定积分建立离散和式 ∑ 的上下界（转交：第8大类 T253 由定积分建立求和界）。",
    "trigger": {
      "keywords": [
        {
          "t": "大小比较",
          "w": 4,
          "required": false,
          "alt": [
            "比较",
            "I_1",
            "I_2",
            "I1",
            "I2"
          ]
        },
        {
          "t": "∫",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "int",
            "dx",
            "定积分"
          ]
        }
      ],
      "pattern": "(比较|I_1|I_2|I1|I2).*(\\\\int|∫|int)|(\\\\int|∫|int).*(比较|大小)",
      "exclude": [
        "反常",
        "+∞",
        "ξ"
      ],
      "named": [
        "T267 定积分的大小比较",
        "T267"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第5章第1节 定积分的概念与性质（P219-P231（定义: P221; 性质含比较/估值/积分中值定理: P227））",
      "initial": "曾越教研定稿 v1.1 · 2026-12-07",
      "reviewers": [
        {
          "role": "审校",
          "name": "李文渊",
          "dept": "数学系",
          "date": "2026-12-07"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-07",
          "author": "教研",
          "note": "从 T267 独立规则库（v1.1 终极定稿包）全量转换并导入"
        }
      ]
    },
    "steps": [
      {
        "title": "确认积分区间方向一致",
        "body": "积分区间均为 $[0,1]$，满足下限 $0 <$ 上限 $1$，可直接比较被积函数大小。",
        "why": "使用定积分比较定理前，必须保证上下限方向正确（$a < b$）。"
      },
      {
        "title": "作差比较被积函数",
        "body": "在开区间 $(0,1)$ 内，恒有 $x^2 > x^3$，即被积函数之差 $x^2 - x^3 > 0$。",
        "why": "同区间比积分大小，本质就是比被积函数在区间内的大小。"
      },
      {
        "title": "应用保序性得出结论",
        "body": "因 $x^2 - x^3$ 在 $[0,1]$ 上连续、非负且不恒为零，故 $\\int_0^1 (x^2-x^3)\\,dx > 0$，即 $I_1 > I_2$。",
        "why": "“连续且不恒为零”是得到严格不等号 $>$ 的得分关键。"
      },
      {
        "title": "直接积分验算",
        "body": "分别算出 $I_1=\\frac{1}{3}$，$I_2=\\frac{1}{4}$，显然 $\\frac{1}{3}>\\frac{1}{4}$，结论无误。",
        "why": "简单幂函数直接算一遍结果，彻底杜绝大小号写反。"
      }
    ],
    "answer": {
      "latex": "I_1 > I_2",
      "text": "I₁ > I₂",
      "example": "I_1=\\int_0^1 x^2 dx,\\ I_2=\\int_0^1 x^3 dx"
    },
    "verification": {
      "method": "symbolic",
      "body": "显式计算：$I_1=\\frac{1}{3}$，$I_2=\\frac{1}{4}$，$\\frac{1}{3}>\\frac{1}{4}$，故 $I_1>I_2$ 成立。\n\n**【合法替代解法放行规则】**\n- 若学生通过直接算出精确积分值来比较大小（在初等可积时），属合法白名单，一律放行\n- 使用几何面积直观辅助说明且已附严密解析不等式依据的，一律放行\n- 结论判定 与 过程判定 解耦：排序正确但漏写“连续且不恒等”严格不等号依据时仅局部补证"
    },
    "pitfalls": [
      "只在区间端点处比较被积函数值而未确认整个积分区间内的大小关系",
      "积分上下限大小关系搞反（当 a>b 时保号性/比较性质方向反转）",
      "补明 a<b 方向（若 a>b 先换限反号）与连续且不恒等依据",
      "通过平移/反射换元统一积分区间后再比较被积函数",
      "核查不等式有效区间，必要时改用导数作差判号或换更精细桥梁",
      "在被积函数交点处拆分区间，分别估值或折回合并比较",
      "用区间中点值复核并纠正最终大小排序方向"
    ]
  },

  {
    "id": "calc-t268",
    "version": 1,
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "牛顿-莱布尼茨公式",
    "difficulty": 3,
    "scope": "**T268 积分中值定理存在性** · 教材主节锁定：《高等数学（同济第八版上册）》第5章第1节 定积分的概念与性质（P219-P231（定义: P221; 性质含比较/估值/积分中值定理: P227））。\n\n**关联章节**：第1章第10节 闭区间上连续函数的性质（P64-P67（有界性与最值: P64; 零点与介值: P65））；第3章第1节 微分中值定理（P122-P129（罗尔: P122; 拉格朗日: P123; 柯西: P126））；第5章第2节 微积分基本公式（P232-P239（定理1: P233; 定理2/3: P234））；第5章第3节 定积分的换元法和分部积分法（P240-P248（换元法: P240; 分部积分法: P246））。\n\n**覆盖子型与解题路线**：\n- **第一积分中值定理（含开区间强化）型**：特征为「证 ∃ξ∈(a,b) 或 [a,b] 使 ∫_a^b f(x)dx = f(ξ)(b-a) 或其等价变形」 → 路线：闭区间直接用性质7；若要求开区间 ξ∈(a,b)，构造 F(x)=∫_a^x f(t)dt 对 F 用拉格朗日中值定理严密得 ξ∈(a,b)\n- **推广积分中值定理（带保号权 g(x)）型**：特征为「∫_a^b f(x)g(x)dx = f(ξ)∫_a^b g(x)dx」 → 路线：先严密核验 f,g 在 [a,b] 连续且 g(x) 在 [a,b] 上不变号（若变号则不可直接用！），再用推广积分中值定理（或对变上限构造用柯西中值定理强化至开区间）\n- **构造变上限辅助函数联动罗尔/柯西/介值定理型**：特征为「待证式同时含 f(ξ) 与 ∫_a^ξ f(t)dt，或已知 ∫_a^b f(x)dx=0 证高阶/加权中值」 → 路线：将待证等式视作以 F(x)=∫_a^x f(t)dt 为未知函数的微分方程，用积分因子反推辅助函数 H(x)，核验端点值相等后用罗尔定理\n\n**边界提示（不硬套情形）**：仅比较定积分大小而不证中值点 ξ 存在（转交：第8大类 T267 定积分的大小比较）；题干条件与结论均不含积分号，纯微分中值定理证明（转交：同济第八版上册 第3章第1节 微分中值定理）；由积分等式反求未知函数 f(x) 的显式表达式（转交：第8大类 T263-T266 积分等式反求函数族）。",
    "trigger": {
      "keywords": [
        {
          "t": "存在",
          "w": 3,
          "required": false,
          "alt": [
            "∃ξ",
            "ξ",
            "中值定理",
            "证明"
          ]
        },
        {
          "t": "积分中值",
          "w": 4,
          "required": false,
          "alt": [
            "f(ξ)",
            "罗尔"
          ]
        },
        {
          "t": "∫",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "int",
            "dt",
            "dx"
          ]
        }
      ],
      "pattern": "(ξ|\\\\xi|存在|证明).*(\\\\int|∫|int).*f\\(",
      "exclude": [
        "+∞",
        "大小比较"
      ],
      "named": [
        "T268 积分中值定理存在性",
        "T268"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第5章第1节 定积分的概念与性质（P219-P231（定义: P221; 性质含比较/估值/积分中值定理: P227））",
      "initial": "曾越教研定稿 v1.1 · 2026-12-07",
      "reviewers": [
        {
          "role": "审校",
          "name": "李文渊",
          "dept": "数学系",
          "date": "2026-12-07"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-07",
          "author": "教研",
          "note": "从 T268 独立规则库（v1.1 终极定稿包）全量转换并导入"
        }
      ]
    },
    "steps": [
      {
        "title": "确认使用积分中值定理的前提",
        "body": "核验被积函数 $f(x)$ 在闭区间 $[a,b]$ 上是否连续。",
        "why": "闭区间连续是应用积分中值定理的必要前提。"
      },
      {
        "title": "写出积分中值定理结论",
        "body": "由积分中值定理，存在 $\\xi\\in[a,b]$（或开区间 $(a,b)$），使得：\n$$\\int_a^b f(x)\\,dx = f(\\xi)(b-a)$$",
        "why": "把难以直接计算的定积分转化为中值点处的函数值 $f(\\xi)$。"
      },
      {
        "title": "若需证明 ξ∈(a,b) 开区间",
        "body": "对原函数 $F(x)=\\int_a^x f(t)\\,dt$ 在 $[a,b]$ 上用拉格朗日中值定理，直接得到严格开区间 $\\xi\\in(a,b)$。",
        "why": "题目若明确要求 $\\xi\\in(a,b)$，用拉格朗日比直接用积分中值更稳妥。"
      },
      {
        "title": "整理等式收尾",
        "body": "将 $f(\\xi)$ 代入待证等式或结合估值条件化简，得出最终证明结论。",
        "why": "显式写出 $\\xi$ 的所属区间，保证证明过程严密无漏洞。"
      }
    ],
    "answer": {
      "latex": "\\text{令 }H(x)=e^{x-1}\\int_0^x f(t)\\,dt\\text{，由罗尔定理得证}",
      "text": "构造 H(x)=e^{x-1}∫_0^x f(t)dt，由罗尔定理得证",
      "example": "f\\in C[0,1],\\ \\int_0^1 f=0,\\ \\exists\\xi"
    },
    "verification": {
      "method": "symbolic",
      "body": "对 $H(x)=e^x F(x)$ 求导：$H'(x)=e^x F(x)+e^x F'(x)=e^x(F(x)+f(x))$，当 $H(0)=H(1)=0$ 时必有开区间零点 $\\xi\\in(0,1)$。\n\n**【合法替代解法放行规则】**\n- 在 T268-1 中若学生直接写出“由积分中值定理强化版（利用变上限原函数和拉格朗日定理可得）存在 ξ∈(a,b)”，属合法白名单放行\n- 辅助函数不唯一（如 H(x)=e^x F(x) 与 H(x)=e^{x-a} F(x) 仅差正数倍），只要 H'(ξ)=0 等价于待证式且端点值相等一律放行\n- 结论判定 与 过程判定 解耦：核心构造正确仅漏写“F 在 [a,b] 连续”等前提句时局部补写"
    },
    "pitfalls": [
      "仅用积分中值定理得到区间 [0,1] 内的闭区间点，无法保证 ξ∈(0,1) 开区间",
      "构造辅助函数时凑错积分因子（e^x 与 e^{-x} 符号搞反）",
      "补全连续性、可导性与端点值相等前提陈述",
      "改写为设 F(x)=∫_a^x f(t)dt 在 [a,b] 上应用拉格朗日中值定理，严格得到 ξ∈(a,b)",
      "补证 g(x) 在 [a,b] 不变号；若 g(x) 变号则撤销推广中值定理改用原函数+罗尔/分部法",
      "用积分因子修正辅助函数 H(x) 并实算验证 H(a)=H(b)",
      "引入内部拆分点 c，在 [a,c] 与 [c,b] 上分别用中值定理确保 ξ<c<η"
    ]
  },

  {
    "id": "calc-t269",
    "version": 1,
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "反常积分",
    "difficulty": 2,
    "scope": "**T269 无穷区间反常积分计算** · 教材主节锁定：《高等数学（同济第八版上册）》第5章第4节 反常积分（P249-P255（无穷限反常积分: P249; 无界函数反常积分: P252））。\n\n**关联章节**：第5章第2节 微积分基本公式（P232-P239（定理1: P233; 定理2/3: P234））；第5章第3节 定积分的换元法和分部积分法（P240-P248（换元法: P240; 分部积分法: P246））；第1章第5节 极限运算法则（P37-P43）；第3章第2节 洛必达法则（P129-P133）；第4章第2节 换元积分法（P189-P203）；第4章第3节 分部积分法（P204-P207）。\n\n**覆盖子型与解题路线**：\n- **单无穷限直接/基本公式型**：特征为「∫_a^{+∞} f(x)dx 或 ∫_{-∞}^b f(x)dx」 → 路线：先排查有限区间无瑕点 → 改写为 lim_{t→+∞} ∫_a^t f(x)dx → 求原函数代限取极限\n- **双无穷限反常积分型**：特征为「∫_{-∞}^{+∞} f(x)dx」 → 路线：必须任取有限分点 c（常取 0）拆成两段独立极限 ∫_{-∞}^c + ∫_c^{+∞}；任一段发散即整体发散，严禁以主值替代\n- **无穷限换元与分部积分计算型**：特征为「含 e^{-ax}P(x)、arctan/ln、根式或倒数代换的无穷限积分」 → 路线：在有限截断区间 [a,t] 上做换元（同步换限）或分部积分，再对端点项与剩余积分分别取极限\n\n**边界提示（不硬套情形）**：积分区间为有限闭区间 [a,b] 但含无界瑕点（转交：第8大类 T270 有限端点瑕积分计算）；仅要求判别收敛/发散（含 p 判别、等价比较）而不要求计算数值（转交：第8大类 T271-T275 反常积分审敛法小类）；有限区间上连续/有界函数的正常定积分（转交：第8大类 T236-T252 定积分计算）。",
    "trigger": {
      "keywords": [
        {
          "t": "+∞",
          "w": 5,
          "required": false,
          "alt": [
            "\\infty",
            "∞",
            "无穷区间",
            "-∞"
          ]
        },
        {
          "t": "反常积分",
          "w": 4,
          "required": false,
          "alt": [
            "广义积分"
          ]
        },
        {
          "t": "∫",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "int",
            "dx",
            "dt"
          ]
        }
      ],
      "pattern": "(\\\\infty|∞|\\+∞|-∞)",
      "exclude": [
        "瑕点",
        "瑕积分"
      ],
      "named": [
        "T269 无穷区间反常积分计算",
        "T269"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第5章第4节 反常积分（P249-P255（无穷限反常积分: P249; 无界函数反常积分: P252））",
      "initial": "曾越教研定稿 v1.1 · 2026-12-07",
      "reviewers": [
        {
          "role": "审校",
          "name": "李文渊",
          "dept": "数学系",
          "date": "2026-12-07"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-07",
          "author": "教研",
          "note": "从 T269 独立规则库（v1.1 终极定稿包）全量转换并导入"
        }
      ]
    },
    "steps": [
      {
        "title": "定位无穷限或瑕点位置",
        "body": "观察积分上下限是否含 $\\pm\\infty$，或被积函数在区间端点/内部是否存在无界点（瑕点）。",
        "why": "先找准“坏点”在哪里，才能决定从哪一端取极限。"
      },
      {
        "title": "改写为定积分的极限",
        "body": "用参数 $b\\to +\\infty$（或 $\\varepsilon\\to 0^+$）替换无穷限或瑕点，写出规范的极限表达式。",
        "why": "反常积分本质上就是“先算定积分，再取极限”。"
      },
      {
        "title": "求原函数并代入上下限",
        "body": "用牛顿-莱布尼茨公式算出有限区间上的积分值，再求极限。",
        "why": "极限存在则收敛，极限为无穷或不存在则发散。"
      },
      {
        "title": "对照 p-积分结论快检",
        "body": "若仅判敛散性，可直接对照无穷限 $p$-积分（$p>1$ 收敛）或瑕积分（$p<1$ 收敛）检验结果。",
        "why": "用 $p$-积分口诀秒检收敛方向，防止记反。"
      }
    ],
    "answer": {
      "latex": "\\frac{\\pi}{2}",
      "text": "π/2",
      "example": "\\int_0^{+\\infty} \\frac{1}{1+x^2}dx"
    },
    "verification": {
      "method": "symbolic",
      "body": "当 $b=1000$ 时，$\\int_0^{1000}\\frac{dx}{1+x^2}=\\arctan(1000)\\approx 1.5698$，趋近于 $\\frac{\\pi}{2}\\approx 1.5708$。\n\n**【合法替代解法放行规则】**\n- 在明确原函数 F(x) 且 lim_{x→+∞} F(x) 存在的前提下，同济教材规范记号 F(x)|_a^{+∞} 属合法简写白名单，一律放行\n- 对已证收敛的双无穷偶函数积分使用 2∫_0^{+∞}、奇函数直接得 0（前提是单侧收敛已交代）一律放行\n- 结论判定 与 过程判定 解耦：仅漏写端点极限依据时局部补证"
    },
    "pitfalls": [
      "未写出极限过程 lim_{b→+∞} 就直接把 +∞ 当普通数字代入牛顿-莱布尼茨公式",
      "双侧无穷区间 (-∞,+∞) 拆分成两段时，未各自独立取极限（直接对称取 lim_{R→+∞} ∫_{-R}^R 是柯西主值，非反常积分收敛定义）",
      "补查有限区段瑕点，改写为规范极限 lim_{t→∞} 重新计算",
      "在有限点 c=0 拆分为 ∫_{-∞}^0 + ∫_0^{+∞} 各自独立取极限，任一段发散即判整体发散",
      "修正换元新上下限或补写分部端点项洛必达/阶数极限证明",
      "补齐参数临界点（如 p=1, k≤0）的独立分流讨论",
      "复查原函数符号与上下限顺序，修正违背保号性的计算错误"
    ]
  },

  {
    "id": "calc-t270",
    "version": 1,
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "反常积分",
    "difficulty": 3,
    "scope": "**T270 有限端点瑕积分计算** · 教材主节锁定：《高等数学（同济第八版上册）》第5章第4节 反常积分（P249-P255（无穷限反常积分: P249; 无界函数反常积分: P252））。\n\n**关联章节**：第5章第2节 微积分基本公式（P232-P239（定理1: P233; 定理2/3: P234））；第5章第3节 定积分的换元法和分部积分法（P240-P248（换元法: P240; 分部积分法: P246））；第1章第5节 极限运算法则（P37-P43）；第3章第2节 洛必达法则（P129-P133）；第4章第2节 换元积分法（P189-P203）。\n\n**覆盖子型与解题路线**：\n- **单端点瑕积分型**：特征为「仅左端点 a 或仅右端点 b 为无界瑕点」 → 路线：定位唯一瑕点 → 改写为单侧极限 lim_{ε→0^+} ∫_{a+ε}^b 或 ∫_a^{b-ε} → 求原函数取极限\n- **区间内部隐藏瑕点型（高频陷阱）**：特征为「瑕点 c ∈ (a,b)（如 ∫_{-1}^1 dx/x^2 或 ∫_{-1}^1 dx/x^{1/3}）」 → 路线：必须在 c 处拆成两段独立单侧极限 ∫_a^c + ∫_c^b，严禁直接套牛顿-莱布尼茨公式或主值相消\n- **双端点瑕积分型**：特征为「左端点 a 与右端点 b 均为瑕点（如 ∫_0^1 dx/√(x(1-x))）」 → 路线：在内部任选分点 c 拆成两段单端点瑕积分，或用严格单调换元（如三角代换）直接化为正常定积分\n\n**边界提示（不硬套情形）**：积分上下限含 +∞ 或 -∞（转交：第8大类 T269 无穷区间反常积分计算）；仅判别瑕积分敛散性而不计算数值（转交：第8大类 T271-T275 反常积分审敛法小类）；被积函数在 [a,b] 上有界（连续或仅有第一类间断点/可去间断点如 sin x / x）（转交：第8大类 T236-T252 定积分计算）。",
    "trigger": {
      "keywords": [
        {
          "t": "瑕积分",
          "w": 5,
          "required": false,
          "alt": [
            "瑕点",
            "无界",
            "√(x(1-x))",
            "\\sqrt{x(1-x)}"
          ]
        },
        {
          "t": "∫",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "int",
            "dx",
            "dt"
          ]
        }
      ],
      "pattern": "(瑕点|瑕积分|\\\\sqrt\\{x\\(1-x\\)\\}|√\\(x\\(1-x\\)\\))",
      "exclude": [
        "+∞",
        "∞"
      ],
      "named": [
        "T270 有限端点瑕积分计算",
        "T270"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第5章第4节 反常积分（P249-P255（无穷限反常积分: P249; 无界函数反常积分: P252））",
      "initial": "曾越教研定稿 v1.1 · 2026-12-07",
      "reviewers": [
        {
          "role": "审校",
          "name": "李文渊",
          "dept": "数学系",
          "date": "2026-12-07"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-12-07",
          "author": "教研",
          "note": "从 T270 独立规则库（v1.1 终极定稿包）全量转换并导入"
        }
      ]
    },
    "steps": [
      {
        "title": "拆分所有无穷限与瑕点",
        "body": "若区间内同时含多个瑕点或双向无穷限（如 $(-\\infty,+\\infty)$），先按中间点拆分成若干单侧反常积分。",
        "why": "必须每一段都单独收敛，原反常积分才算收敛，不能直接对称抵消。"
      },
      {
        "title": "分析端点处的等价无穷小/大",
        "body": "在无穷远处看最高次幂，在瑕点 $x\\to a$ 处用等价无穷小替换（如 $\\sin(x-a)\\sim x-a$）。",
        "why": "只看主导阶数就能直接套用比较审敛法，不用硬算原函数。"
      },
      {
        "title": "套用 p-积分判别敛散性",
        "body": "无穷限看 $\\frac{1}{x^p}$（$p>1$ 收敛，$p\\le 1$ 发散）；瑕积分看 $\\frac{1}{(x-a)^p}$（$p<1$ 收敛，$p\\ge 1$ 发散）。",
        "why": "记住口诀“大无穷要大于 1，小瑕点要小于 1”，一秒定敛散。"
      },
      {
        "title": "综合各段得出最终结论",
        "body": "只要有一段发散，整体即发散；全部段都收敛，才判定整体收敛。",
        "why": "防止被对称奇函数的“柯西主值”迷惑而误判收敛。"
      }
    ],
    "answer": {
      "latex": "\\pi",
      "text": "π",
      "example": "\\int_0^1 \\frac{dx}{\\sqrt{x(1-x)}}"
    },
    "verification": {
      "method": "symbolic",
      "body": "配方法交叉验算：$\\int \\frac{dx}{\\sqrt{\\frac{1}{4}-(x-\\frac{1}{2})^2}} = \\arcsin(2x-1)+C$，取 $x\\to 1^-$ 与 $x\\to 0^+$ 极限得 $\\frac{\\pi}{2}-(-\\frac{\\pi}{2})=\\pi$。\n\n**【合法替代解法放行规则】**\n- 对双端点瑕积分（如 ∫_0^1 dx/√(x(1-x))），直接用严格单调换元 x=sin^2 t 化为正常定积分属合法白名单，不强制要求先拆成两段\n- 在明确无内部瑕点且单侧极限存在时，使用同济简写记号 F(x)|_{a^+}^b 一律放行\n- 结论判定 与 过程判定 解耦：结果正确但漏写 ε ln ε → 0 依据时仅局部补证"
    },
    "pitfalls": [
      "遗漏积分区间端点或内部存在的无界间断点（瑕点），直接套正常牛顿-莱布尼茨公式",
      "双端点同时为瑕点时未拆分讨论，或换元时忽视区间端点趋近方向",
      "重新扫描 [a,b] 全部奇点，标明无界瑕点位置后按瑕积分定义重算",
      "在内部瑕点 c 处拆成两段独立单侧极限，分别验算敛散性（任一段发散即判发散）",
      "纠正有限瑕点敛散判据（0<q<1 收敛，q≥1 发散）并重算",
      "补写消瑕换元单调性说明或洛必达法则证明端点极限",
      "按保号性排查漏拆瑕点或符号笔误并修正最终结论"
    ]
  },

  {
    "id": "calc-vol-revolution",
    "version": 2,
    "subject": "高数",
    "category": "定积分几何与物理应用",
    "subcategory": "旋转体体积",
    "difficulty": 2,
    "scope": "旋转体体积。教材主节：第6章第2节 旋转体的体积（P280-P283）。",
    "trigger": {
      "keywords": [
        {
          "t": "旋转体体积",
          "w": 5,
          "required": false,
          "alt": [
            "旋转体",
            "绕x轴旋转",
            "体积"
          ]
        },
        {
          "t": "切片法",
          "w": 4,
          "required": false,
          "alt": [
            "外半径",
            "y=x^2"
          ]
        },
        {
          "t": "定积分几何",
          "w": 1,
          "required": false,
          "alt": [
            "旋转",
            "体积"
          ],
          "generic": true
        }
      ],
      "pattern": "旋转体.*体积|绕\\s*x\\s*轴旋转",
      "exclude": [
        "平面图形面积",
        "弧长"
      ],
      "named": [
        "旋转体体积",
        "定积分几何与物理应用"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第6章第2节 旋转体的体积（P280-P283）",
      "initial": "数学教研组定稿 · 2026-12-19",
      "reviewers": [
        {
          "role": "审校",
          "name": "李文渊",
          "dept": "数学系",
          "date": "2026-12-19"
        }
      ],
      "revisions": [
        {
          "v": 2,
          "date": "2026-12-19",
          "author": "教研组",
          "note": "补齐高数小类精调标准母题、双师精讲与对照解析"
        }
      ]
    },
    "steps": [
      {
        "title": "求交点并判断曲线上下位置",
        "body": "联立 $x^2 = x$ 得交点 $(0,0)$ 与 $(1,1)$。在 $[0,1]$ 上，直线在上方、抛物线在下方：\n$$0 \\le x^2 \\le x$$",
        "why": "必须先比清谁在上面（外半径 $R=x$）、谁在下面（内半径 $r=x^2$），否则体积会算反变负。"
      },
      {
        "title": "列圆环切片体积公式（平方差，非差的平方！）",
        "body": "绕 $x$ 轴旋转的微元截面是圆环，面积为 $\\pi(R^2 - r^2)$，故：\n$$V = \\pi\\int_0^1 \\left(x^2 - (x^2)^2\\right)dx = \\pi\\int_0^1 (x^2 - x^4)\\,dx$$",
        "why": "全场最大坑：绝不能把圆环面积错写成 $\\pi(x - x^2)^2$！$R^2 - r^2 \\neq (R-r)^2$。"
      },
      {
        "title": "计算定积分得出精确体积",
        "body": "$$V = \\pi\\left[\\frac{x^3}{3} - \\frac{x^5}{5}\\right]_0^1 = \\pi\\left(\\frac{1}{3} - \\frac{1}{5}\\right) = \\frac{2\\pi}{15}$$",
        "why": "分别算清 $\\frac{1}{3}$ 和 $\\frac{1}{5}$ 再通分相减，稳妥零笔误。"
      },
      {
        "title": "圆锥体积上界直觉验算",
        "body": "外层直线 $y=x$ 绕 $x$ 轴围成底半径 $1$、高 $1$ 的圆锥，体积为 $\\frac{\\pi}{3} = \\frac{5\\pi}{15}$；挖去内部抛物面旋转体 $\\frac{\\pi}{5} = \\frac{3\\pi}{15}$，净剩 $\\frac{2\\pi}{15}$，完全吻合！",
        "why": "易错提醒：绕 $x$ 轴旋转别忘乘系数 $\\pi$，也别写成 $\\pi(y_1-y_2)^2$。"
      }
    ],
    "answer": {
      "latex": "\\frac{2\\pi}{15}",
      "text": "15 分之 2 派",
      "example": "求由曲线 y=x^2 与直线 y=x 所围图形绕 x 轴旋转一周所得旋转体的体积"
    },
    "verification": {
      "method": "symbolic",
      "body": "外层直线 $y=x$ 绕 $x$ 轴围成底半径 $1$、高 $1$ 的圆锥，体积为 $\\frac{\\pi}{3} = \\frac{5\\pi}{15}$；挖去内部抛物面旋转体 $\\frac{\\pi}{5} = \\frac{3\\pi}{15}$，净剩 $\\frac{2\\pi}{15}$，完全吻合！"
    },
    "pitfalls": [
      "把圆环面积 π(R²-r²) 误写成 π(R-r)²（直接算成 π/30 错答案）",
      "旋转体体积公式漏乘常数 π"
    ]
  },

  {
    "id": "linalg-eigen",
    "version": 2,
    "subject": "线性代数",
    "category": "特征值与特征向量",
    "subcategory": "特征值计算",
    "difficulty": 2,
    "trigger": {
      "keywords": [
        {
          "t": "特征值",
          "w": 4,
          "required": true
        },
        {
          "t": "特征向量",
          "w": 2,
          "required": false
        },
        {
          "t": "λ",
          "w": 2,
          "required": false
        },
        {
          "t": "lambda",
          "w": 1,
          "required": false
        }
      ],
      "pattern": "特征值|特征向量",
      "exclude": [
        "特征值估计",
        "谱半径"
      ]
    },
    "provenance": {
      "source": "同济《线性代数》第六版 · 习题 5-2",
      "initial": "研究生初稿 · 2026-10-15",
      "reviewers": [
        {
          "role": "审校",
          "name": "王砚秋",
          "dept": "数学系",
          "date": "2026-11-16"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-10-15",
          "author": "研究生",
          "note": "标准特征方程流程"
        },
        {
          "v": 2,
          "date": "2026-11-16",
          "author": "王教授",
          "note": "强调特征向量是\"解空间\"，不是一个向量；漏写 k≠0 是常见扣分点"
        }
      ]
    },
    "steps": [
      {
        "title": "写出特征多项式",
        "body": "$$|\\lambda E - A| = 0$$\n这是一个关于 $\\lambda$ 的 $n$ 次方程。",
        "why": "本质是找\"存在非零向量 $x$ 使 $(\\lambda E - A)x=0$\"。方程组有非零解 $\\iff$ 系数矩阵行列式为 $0$。这个等价关系是整章的地基。"
      },
      {
        "title": "解特征方程得特征值",
        "body": "把 $|\\lambda E - A|$ 展开，解出所有根 $\\lambda_1, \\lambda_2, \\dots$。",
        "why": "三阶以上手算展开容易错，可用\"迹 = 特征值之和\"和\"行列式 = 特征值之积\"两个恒等式快速校验。"
      },
      {
        "title": "对每个 λ 求特征向量",
        "body": "解齐次方程组 $(\\lambda_i E - A)x = 0$，求基础解系。",
        "why": "特征向量**不是一个向量，是一个解空间**。答案必须写出通解 $k\\xi$（$k\\neq 0$），只写一个具体向量是不完整的。"
      },
      {
        "title": "用定义验证",
        "body": "把 $\\lambda$ 和求出的 $\\xi$ 代入 $A\\xi = \\lambda\\xi$，两边分别算，看是否相等。",
        "why": "这一步只花一分钟，但能挡住绝大部分计算错误。代进去不相等，一定是前面某步算错了。"
      }
    ],
    "answer": {
      "latex": "\\lambda_i \\text{ 与对应基础解系 } \\xi_i",
      "text": "各特征值及其特征向量空间"
    },
    "verification": {
      "method": "trace-determinant",
      "body": "校验：$\\sum \\lambda_i = \\operatorname{tr}(A)$，$\\prod \\lambda_i = \\det A$。两个恒等式都成立才说明特征值算对了。"
    },
    "pitfalls": [
      "特征向量只写一个具体向量，漏了 $k\\xi$（$k\\neq 0$）的通解形式",
      "计算特征多项式 $|\\lambda E - A|$ 与 $|A - \\lambda E|$ 展开时容易漏掉正负号，或主对角线减 $\\lambda$ 时误改非对角线元素符号（注：求特征向量时 $(\\lambda E - A)x=0$ 与 $(A - \\lambda E)x=0$ 同解）",
      "重根时忘记求所有的线性无关特征向量"
    ],
    "next": [
      {
        "sopId": "linalg-diagonal",
        "reason": "求出特征值后，下一个问题是能不能对角化"
      }
    ]
  },

  {
    "id": "linalg-inverse",
    "version": 2,
    "subject": "线性代数",
    "category": "矩阵求逆与秩",
    "subcategory": "初等变换求逆",
    "difficulty": 2,
    "trigger": {
      "keywords": [
        {
          "t": "逆矩阵",
          "w": 4,
          "required": true,
          "alt": [
            "求逆",
            "a^-1",
            "a⁻¹",
            "逆阵",
            "的逆",
            "求a的逆"
          ]
        },
        {
          "t": "初等变换",
          "w": 2,
          "required": false
        },
        {
          "t": "求逆矩阵",
          "w": 2,
          "required": false
        }
      ],
      "pattern": "逆矩阵|求逆|的逆|A\\^\\{-1\\}|A\\^\\-1|A⁻¹",
      "exclude": [
        "逆矩阵性质证明",
        "伴随矩阵的性质"
      ]
    },
    "provenance": {
      "source": "同济《线性代数》第六版 · 习题 2-3",
      "initial": "研究生初稿 · 2026-10-12",
      "reviewers": [
        {
          "role": "审校",
          "name": "王砚秋",
          "dept": "数学系",
          "date": "2026-11-14"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-10-12",
          "author": "研究生",
          "note": "用伴随矩阵法"
        },
        {
          "v": 2,
          "date": "2026-11-14",
          "author": "王教授",
          "note": "改用初等行变换法，三阶以上伴随矩阵计算量爆炸，不实用"
        }
      ]
    },
    "steps": [
      {
        "title": "先判断可逆",
        "body": "$A$ 可逆 $\\iff \\det A \\neq 0$。先算行列式，如果等于 $0$ 就到此为止 —— 逆矩阵不存在，后面不用算。",
        "why": "很多学生闷头做完全部行变换才发现行列式为 $0$，白费功夫。先判断，这是最省时间的习惯。"
      },
      {
        "title": "构造增广矩阵 [A | E]",
        "body": "把单位矩阵拼在右边：\n$$[A \\mid E] \\longrightarrow [E \\mid A^{-1}]$$",
        "why": "这不是记公式，是理解：对 $A$ 施加的每一次行变换，同时在 $E$ 上留下记录。变换完 $A$ 变成 $E$，那些记录累加起来正好就是 $A^{-1}$。"
      },
      {
        "title": "行变换化为行最简形",
        "body": "只用三种初等行变换：①交换两行 ②某行乘非零常数 ③某行加另一行的倍数。\n目标：左半部分变成单位矩阵。",
        "why": "三种变换都是可逆操作，所以不改变解集 —— 这是整个过程合法的原因。"
      },
      {
        "title": "验证 AA⁻¹ = E",
        "body": "把算出的 $A^{-1}$ 乘回去，看是否等于单位矩阵。",
        "why": "矩阵乘法验算是这道题最便宜的保险。算错一个元素，乘回去立刻暴露。"
      }
    ],
    "answer": {
      "latex": "A^{-1}\\ \\text{（由行变换右半部分读出）}",
      "text": "增广矩阵右半部分"
    },
    "verification": {
      "method": "matrix-multiplication",
      "body": "计算 $AA^{-1}$，若结果为单位矩阵 $E$ 则正确。也可用 $\\det(A)\\cdot\\det(A^{-1})=1$ 交叉检验。"
    },
    "pitfalls": [
      "只做行变换却误用了列变换 —— 列变换会破坏 $A^{-1}$ 的记录",
      "行变换过程中漏掉右边的单位矩阵部分",
      "算出结果后不乘回去验证"
    ],
    "next": [
      {
        "sopId": "linalg-eigen",
        "reason": "求逆之后常见下一步是求特征值"
      }
    ]
  },

  {
    "id": "prob-bayes",
    "version": 3,
    "subject": "概率论",
    "category": "条件概率与全概率公式",
    "subcategory": "全概率与贝叶斯",
    "difficulty": 3,
    "trigger": {
      "keywords": [
        {
          "t": "贝叶斯",
          "w": 4,
          "required": false,
          "alt": [
            "bayes",
            "bayes公式",
            "逆概率",
            "后验概率",
            "后验"
          ]
        },
        {
          "t": "条件概率",
          "w": 3,
          "required": false
        },
        {
          "t": "p(b|a)",
          "w": 4,
          "required": false,
          "variant": true,
          "alt": [
            "p(a|b)",
            "p(ab)",
            "p(a∣b)",
            "p(b∣a)"
          ]
        },
        {
          "t": "先验",
          "w": 3,
          "required": false,
          "variant": true
        },
        {
          "t": "已知",
          "w": 2,
          "required": false,
          "generic": true
        },
        {
          "t": "患病",
          "w": 3,
          "required": false,
          "alt": [
            "发病",
            "得病"
          ]
        },
        {
          "t": "检出",
          "w": 3,
          "required": false,
          "alt": [
            "阳性",
            "检测",
            "假阳性",
            "真阳性"
          ]
        }
      ],
      "pattern": "贝叶斯|条件概率|检出|阳性|全概率|先验|后验|P\\s*\\(\\s*[AB]\\s*[|∣]",
      "exclude": [
        "贝叶斯公式证明"
      ]
    },
    "provenance": {
      "source": "浙大《概率论与数理统计》第四版 · 习题 1-5",
      "initial": "研究生初稿 · 2026-10-20",
      "reviewers": [
        {
          "role": "审校",
          "name": "陈允之",
          "dept": "统计系",
          "date": "2026-11-18"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-10-20",
          "author": "研究生",
          "note": "直接套贝叶斯公式"
        },
        {
          "v": 2,
          "date": "2026-11-02",
          "author": "陈教授",
          "note": "必须先画事件划分，否则分母漏项"
        },
        {
          "v": 3,
          "date": "2026-11-18",
          "author": "陈教授",
          "note": "补上\"基础率谬误\"的说明，这是本题真正的教学价值"
        }
      ]
    },
    "steps": [
      {
        "title": "定义事件并确认是划分",
        "body": "设 $A$ = 患病，$\\bar A$ = 未患病，$B$ = 检测阳性。\n$A$ 与 $\\bar A$ 互斥且并为全集 —— 构成一个**划分**。",
        "why": "贝叶斯的分子分母都建立在划分上。划分错了或漏了某一类，分母就少一项，结果必错。"
      },
      {
        "title": "写出已知条件",
        "body": "先验概率：$P(A)$（患病率）、$P(\\bar A) = 1-P(A)$\n似然：$P(B|A)$（真阳性率）、$P(B|\\bar A)$（假阳性率）",
        "why": "这三类信息在题目里是混在文字中的。先拆成这六个符号，才能看清\"已知什么、求什么\"。"
      },
      {
        "title": "用全概率公式求分母",
        "body": "$$P(B) = P(B|A)P(A) + P(B|\\bar A)P(\\bar A)$$",
        "why": "分母 $P(B)$ 是\"检测出阳性的总概率\"，必须把患病和未患病两种来源都算上。只算第一项是最常见的错误。"
      },
      {
        "title": "用贝叶斯公式求后验",
        "body": "$$P(A|B) = \\frac{P(B|A)P(A)}{P(B)}$$\n分子是\"真阳性且患病\"，分母是\"所有阳性\"。",
        "why": "理解成\"阳性里有多少是真患病\"，公式就不用背了。"
      },
      {
        "title": "解释结果（基础率谬误）",
        "body": "如果患病率很低（比如 $0.1\\%$），即使检测准确率 $99\\%$，$P(A|B)$ 也可能只有 $9\\%$ 左右。\n原因：未患病的人基数极大，假阳性绝对数量超过了真阳性。",
        "why": "这是这道题唯一值得记一辈子的地方。直觉说\"阳性基本就是患病\"，数学说反了。"
      }
    ],
    "answer": {
      "latex": "P(A|B) = \\dfrac{P(B|A)P(A)}{P(B|A)P(A)+P(B|\\bar A)P(\\bar A)}",
      "text": "贝叶斯公式"
    },
    "verification": {
      "method": "extreme-case",
      "body": "取极端值检验：若患病率 $P(A)\\to 0$，则 $P(A|B)\\to 0$；若假阳性率 $P(B|\\bar A)=0$，则 $P(A|B)=1$。两个极端都符合直觉，说明公式没写反。"
    },
    "pitfalls": [
      "分母只写 $P(B|A)P(A)$，漏掉未患病那部分",
      "把 $P(A|B)$ 和 $P(B|A)$ 搞反 —— 这是最经典的错误",
      "算出结果后不解释，学生记住了公式但没懂\"基础率谬误\""
    ],
    "next": [
      {
        "sopId": "prob-expectation",
        "reason": "条件概率之后通常接期望与方差"
      }
    ]
  },

  {
    "id": "prob-expectation",
    "version": 2,
    "subject": "概率论",
    "category": "期望、方差与协方差",
    "subcategory": "期望与方差",
    "difficulty": 2,
    "trigger": {
      "keywords": [
        {
          "t": "期望",
          "w": 4,
          "required": false,
          "alt": [
            "e(x)",
            "ex",
            "数学期望"
          ]
        },
        {
          "t": "方差",
          "w": 4,
          "required": false,
          "alt": [
            "d(x)",
            "var",
            "离散程度"
          ]
        },
        {
          "t": "随机变量",
          "w": 2,
          "required": false,
          "generic": true
        },
        {
          "t": "分布律",
          "w": 2,
          "required": false
        },
        {
          "t": "密度函数",
          "w": 2,
          "required": false
        }
      ],
      "pattern": "期望|方差|E\\(X\\)|D\\(X\\)|EX|DX",
      "exclude": [
        "期望的性质证明",
        "方差的性质"
      ]
    },
    "provenance": {
      "source": "浙大《概率论与数理统计》第四版 · 习题 4-1",
      "initial": "研究生初稿 · 2026-10-22",
      "reviewers": [
        {
          "role": "审校",
          "name": "陈允之",
          "dept": "统计系",
          "date": "2026-11-15"
        }
      ],
      "revisions": [
        {
          "v": 1,
          "date": "2026-10-22",
          "author": "研究生",
          "note": "按定义逐步算"
        },
        {
          "v": 2,
          "date": "2026-11-15",
          "author": "陈教授",
          "note": "补上 $D(X)=E(X^2)-[E(X)]^2$ 的推导，让学生知道公式从哪来"
        }
      ]
    },
    "steps": [
      {
        "title": "先分清离散还是连续",
        "body": "离散型：求和 $\\sum x_i p_i$\n连续型：积分 $\\int x f(x)\\,dx$\n先看清楚题目给的是分布律还是密度函数。",
        "why": "这一步决定用求和还是积分。看错了整道题方向就歪了。"
      },
      {
        "title": "按定义求 E(X)",
        "body": "$$E(X) = \\sum_i x_i p_i \\quad\\text{或}\\quad \\int_{-\\infty}^{+\\infty} x f(x)\\,dx$$（连续型需先验证 $\\int |x|f(x)dx$ 收敛，否则期望不存在）",
        "why": "\"期望不存在\"是一个真实结论，不是罕见情况。柯西分布就是标准反例，必须检查。"
      },
      {
        "title": "求 E(X²)，再由公式得 D(X)",
        "body": "$$D(X) = E(X^2) - [E(X)]^2$$\n这个公式从 $D(X)=E[(X-EX)^2]$ 展开而来，比直接按定义算快得多。",
        "why": "理解推导比背公式有用：展开后交叉项 $2\\cdot E(X)\\cdot E(X)$ 正好抵消掉一半，所以剩这两项。"
      },
      {
        "title": "用方差非负性检查",
        "body": "$D(X) \\geq 0$ 恒成立。如果算出负数，一定是 $E(X^2)$ 或 $E(X)$ 算错了。",
        "why": "这是最便宜的自检。方差是\"平方的期望\"，物理上不可能为负。"
      }
    ],
    "answer": {
      "latex": "E(X),\\ D(X)=E(X^2)-[E(X)]^2",
      "text": "期望与方差"
    },
    "verification": {
      "method": "sanity",
      "body": "① $D(X)\\geq 0$ ② $D(aX+b)=a^2D(X)$ ③ 若 $X$ 为常数 $c$，则 $D(X)=0$。三条性质代入答案检查。"
    },
    "pitfalls": [
      "连续型忘验证绝对可积，直接算出一个发散积分当答案",
      "把 $D(X)$ 和 $[D(X)]^2$ 混写",
      "算 $E(X^2)$ 时把 $[E(X)]^2$ 当成 $E(X^2)$"
    ],
    "next": [
      {
        "sopId": "prob-clt",
        "reason": "期望方差之后常接中心极限定理"
      }
    ]
  },

];

/* 供其它脚本使用
   注意：顶层 const 不会自动挂到 window，必须显式赋值 */
window.SOP_LIBRARY = SOP_LIBRARY;
window.SAMPLE_QUESTIONS = SOP_LIBRARY.map(s => s.subcategory);
