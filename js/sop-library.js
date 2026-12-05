/**
 * SOP 解题包 · 内容库
 *
 * ⚠ 构建产物，请勿直接编辑。
 *   数据源：data/sops/*.json
 *   重建：node scripts/build-sops.mjs
 *   导入包：node server.js 后从页面导入
 *
 * 生成时间：2026-12-02T12:34:20.169Z
 * 条目数：11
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
      "解 $(\\lambda E - A)x=0$ 时用错矩阵 —— 写成 $(A-\\lambda E)$ 结果差一个负号",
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
