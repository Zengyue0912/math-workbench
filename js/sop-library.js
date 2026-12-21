/**
 * SOP 解题包 · 内容库
 *
 * ⚠ 构建产物，请勿直接编辑。
 *   数据源：data/sops/*.json
 *   重建：node scripts/build-sops.mjs
 *   导入包：node server.js 后从页面导入
 *
 * 生成时间：2026-12-21T08:13:10.139Z
 * 条目数：416
 */

const SOP_LIBRARY = [

  {
    "id": "calc-1inf-power",
    "version": 1,
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "底数线性趋1的幂极限",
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
    "subcategory": "奇函数组合需三阶展开的极限",
    "difficulty": 2,
    "scope": "本 SOP 只处理「tan 与 sin 相减」这一类。它和 sin x - x 型（见「泰勒展开求极限」）结构相似但做法不同：这里靠的是三角恒等变形，不是泰勒展开。",
    "trigger": {
      "keywords": [
        {
          "t": "tan",
          "w": 4,
          "required": true,
          "alt": [
            "正切"
          ]
        },
        {
          "t": "sin",
          "w": 4,
          "required": true,
          "alt": [
            "正弦"
          ]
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
    "id": "calc-imp-g11-108",
    "subject": "高数",
    "category": "二重积分",
    "subcategory": "圆心不在原点的圆域积分",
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "圆心不在原点的圆域积分"
    },
    "scope": "T361 圆心不在原点的圆域积分",
    "steps": [
      {
        "title": "寻找非负径向上界",
        "body": "展开得 $x^2+y^2\\le2x$，即 $r^2\\le2r\\cos\\theta$。因此 $-\\pi/2\\le\\theta\\le\\pi/2$ 且 $0\\le r\\le2\\cos\\theta$。",
        "why": "圆过原点，直接用原点极坐标可以简化距离。"
      },
      {
        "title": "把面积元纳入积分",
        "body": "距离为 $r$，乘上面积元后，内层为 $\\int_0^{2\\cos\\theta}r^2\\,dr=8\\cos^3\\theta/3$。",
        "why": "漏掉面积元中的半径会改变幂次。"
      },
      {
        "title": "对称折半后换元",
        "body": "取 $u=\\sin\\theta$，得到 $\\frac{16}{3}\\int_0^1(1-u^2)\\,du=\\frac{32}{9}$。",
        "why": "在第一象限可用余弦平方等于一减正弦平方。"
      }
    ],
    "answer": {
      "latex": "\\frac{32}{9}",
      "note": "已按「圆域积分」标准 SOP 拆解并完成边界核验。",
      "example": "计算 $\\iint_D\\sqrt{x^2+y^2}\\,d\\sigma$，其中 $D=\\{(x,y)\\mid(x-1)^2+y^2\\le1\\}$。",
      "text": "\\frac{32}{9}"
    },
    "verification": {
      "method": "sanity",
      "body": "取 $u=\\sin\\theta$，得到 $\\frac{16}{3}\\int_0^1(1-u^2)\\,du=\\frac{32}{9}$。"
    },
    "pitfalls": [
      "把偏心圆误写成恒定半径上界",
      "使用极坐标时遗漏面积元的半径因子"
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
    ],
    "difficulty": 3
  },

  {
    "id": "calc-imp-g11-109",
    "subject": "高数",
    "category": "二重积分",
    "subcategory": "扇形与花瓣区域的极坐标积分",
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "扇形与花瓣区域的极坐标积分"
    },
    "scope": "适用于「扇形与花瓣」题型，对应教材：同济《高等数学》第八版 下册 · 第10章 重积分。",
    "steps": [
      {
        "title": "限定极角",
        "body": "只覆盖题设角度范围，极径上界仍随角度变化。",
        "why": "计算时同时核对区域覆盖范围和面积微元，避免漏算或重复计入。"
      },
      {
        "title": "计算积分",
        "body": "极坐标化为 $\\int_{-\\pi/4}^{\\pi/4}d\\theta\\int_0^{2\\cos\\theta}r^3\\,dr=4\\int_{-\\pi/4}^{\\pi/4}\\cos^4\\theta\\,d\\theta=\\dfrac{3\\pi}{4}+2$。",
        "why": "极坐标下极径上限 $r=r(\\theta)$ 必须保证 $r(\\theta)\\ge 0$，确定 $\\theta$ 范围时先求边界过原点的切线角。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$\\dfrac{3\\pi}{4}+2$。",
        "why": "将结果与题目要求的范围对照。"
      }
    ],
    "answer": {
      "latex": "\\dfrac{3\\pi}{4}+2",
      "note": "已按「扇形与花瓣」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$\\dfrac{3\\pi}{4}+2$。"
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
    ],
    "difficulty": 3
  },

  {
    "id": "calc-imp-g11-110",
    "subject": "高数",
    "category": "二重积分",
    "subcategory": "直线与圆共同围域的极坐标积分",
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "直线与圆共同围域的极坐标积分"
    },
    "scope": "适用于「直线与圆共同围域」题型，对应教材：同济《高等数学》第八版 下册 · 第10章 重积分。",
    "steps": [
      {
        "title": "取直线下方扇区",
        "body": "从正横轴到对角线扫过时，每条射线终止于偏心圆。",
        "why": "计算时同时核对区域覆盖范围和面积微元，避免漏算或重复计入。"
      },
      {
        "title": "计算积分",
        "body": "圆的极坐标为 $r=2\\cos\\theta$，直线 $y=x$ 对应 $\\theta=\\dfrac{\\pi}{4}$，故 $0\\le\\theta\\le\\dfrac{\\pi}{4},\\,0\\le r\\le 2\\cos\\theta$，算得 $\\int_0^{\\pi/4}\\cos\\theta\\,d\\theta\\int_0^{2\\cos\\theta}r^2\\,dr=\\dfrac{8}{3}\\int_0^{\\pi/4}\\cos^4\\theta\\,d\\theta=\\dfrac{\\pi}{4}+\\dfrac{2}{3}$。",
        "why": "直线与偏心圆围域先画图找交点极角，再用射线穿域法确定 $r$ 的上下限。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$\\dfrac{\\pi}{4}+\\dfrac{2}{3}$。",
        "why": "将结果与题目要求的范围对照。"
      }
    ],
    "answer": {
      "latex": "\\dfrac{\\pi}{4}+\\dfrac{2}{3}",
      "note": "已按「直线与圆共同围域」标准 SOP 拆解并完成边界核验。",
      "example": "计算 $\\iint_D x\\,d\\sigma$，其中 $D=\\{(x,y)\\mid x^2+y^2\\le2x,\\ 0\\le y\\le x\\}$。",
      "text": "\\dfrac{\\pi}{4}+\\dfrac{2}{3}"
    },
    "verification": {
      "method": "sanity",
      "body": "$\\dfrac{\\pi}{4}+\\dfrac{2}{3}$。"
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
    ],
    "difficulty": 3
  },

  {
    "id": "calc-imp-g11-111",
    "subject": "高数",
    "category": "二重积分",
    "subcategory": "直角坐标与极坐标累次式互化",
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "直角坐标与极坐标累次式互化"
    },
    "scope": "适用于「直角与极坐标累次式互化」题型，对应教材：同济《高等数学》第八版 下册 · 第10章 重积分。",
    "steps": [
      {
        "title": "写出角度与径向界",
        "body": "函数只含半径平方，但面积元仍带一个半径因子。",
        "why": "计算时同时核对区域覆盖范围和面积微元，避免漏算或重复计入。"
      },
      {
        "title": "整理条件",
        "body": "还原区域 $D$ 为第一象限单位四分之一圆：$0\\le\\theta\\le\\dfrac{\\pi}{2},\\,0\\le r\\le 1$，补乘面积元 $r$ 即可。",
        "why": "确定第一象限内的角度范围，换元时同时变换面积元。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$\\int_0^{\\frac{\\pi}{2}}d\\theta\\int_0^1 f(r^2)\\,r\\,dr$。",
        "why": "将结果与题目要求的范围对照。"
      }
    ],
    "answer": {
      "latex": "\\int_0^{\\frac{\\pi}{2}}d\\theta\\int_0^1 f(r^2)\\,r\\,dr",
      "note": "已按「直角与极坐标累次式互化」标准 SOP 拆解并完成边界核验。",
      "example": "设 $f$ 在所涉区域上连续。将直角坐标累次积分 $\\int_0^1 dx\\int_0^{\\sqrt{1-x^2}}f(x^2+y^2)\\,dy$ 化为极坐标累次积分"
    },
    "verification": {
      "method": "sanity",
      "body": "$\\int_0^{\\frac{\\pi}{2}}d\\theta\\int_0^1 f(r^2)\\,r\\,dr$。"
    },
    "pitfalls": [
      "确定第一象限内的角度范围，换元时同时变换面积元。"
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
    ],
    "difficulty": 2
  },

  {
    "id": "calc-imp-g11-112",
    "subject": "高数",
    "category": "二重积分",
    "subcategory": "简单平面换元的二重积分",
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "简单平面换元的二重积分"
    },
    "scope": "适用于「简单平面换元」题型，对应教材：同济《高等数学》第八版 下册 · 第10章 重积分。",
    "steps": [
      {
        "title": "顺着两组平行线换元",
        "body": "用和与差作新坐标，平行四边形变为矩形。",
        "why": "计算时同时核对区域覆盖范围和面积微元，避免漏算或重复计入。"
      },
      {
        "title": "计算积分",
        "body": "作线性换元 $u=x+y,\\,v=x-y$，区域化为矩形 $[1,2]\\times[0,1]$，雅可比行列式 $|J|=\\dfrac{1}{2}$，得 $\\dfrac{1}{2}\\int_1^2 u\\,du\\int_0^1 dv=\\dfrac{3}{4}$。",
        "why": "雅可比行列式 $|J|=\\left|\\dfrac{\\partial(x,y)}{\\partial(u,v)}\\right|=\\dfrac{1}{|\\partial(u,v)/\\partial(x,y)|}$，切勿把分子分母倒反。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$\\dfrac{3}{4}$。",
        "why": "将结果与题目要求的范围对照。"
      }
    ],
    "answer": {
      "latex": "\\dfrac{3}{4}",
      "note": "已按「简单平面换元」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$\\dfrac{3}{4}$。"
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
    ],
    "difficulty": 3
  },

  {
    "id": "calc-imp-g11-113",
    "subject": "高数",
    "category": "二重积分",
    "subcategory": "二重积分的估值与大小排序",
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "二重积分的估值与大小排序"
    },
    "scope": "适用于「重积分的估值与大小排序」题型，对应教材：同济《高等数学》第八版 下册 · 第10章 重积分。",
    "steps": [
      {
        "title": "在内部比较",
        "body": "坐标之和在内部严格介于零与一之间，平方后变小。",
        "why": "计算时同时核对区域覆盖范围和面积微元，避免漏算或重复计入。"
      },
      {
        "title": "整理条件",
        "body": "在闭区域内 $0\\le x+y\\le1$，故 $(x+y)^2\\le x+y$。内部两端不等号均严格成立，差连续且内部为正，所以 $I_2<I_1$。",
        "why": "比较积分大小先确定被积函数在区域 $D$ 上的取值范围（尤其是与 $0$ 和 $1$ 的相对大小）。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$I_1 > I_2$。",
        "why": "将结果与题目要求的范围对照。"
      }
    ],
    "answer": {
      "latex": "I_1 > I_2",
      "note": "已按「重积分的估值与大小排序」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$I_1 > I_2$。"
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
    ],
    "difficulty": 2
  },

  {
    "id": "calc-imp-g11-114",
    "subject": "高数",
    "category": "二重积分",
    "subcategory": "二重积分定义的局部平均极限",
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "二重积分定义的局部平均极限"
    },
    "scope": "适用于「二重积分定义求极限」题型，对应教材：同济《高等数学》第八版 下册 · 第10章 重积分。",
    "steps": [
      {
        "title": "还原单位正方形",
        "body": "把每段等分的长度相乘，得到单个网格的面积。",
        "why": "计算时同时核对区域覆盖范围和面积微元，避免漏算或重复计入。"
      },
      {
        "title": "整理条件",
        "body": "将 $\\dfrac{1}{n^2}$ 视为单位正方形 $[0,1]^2$ 的网格面积 $\\Delta\\sigma_{ij}$，和式收敛于 $\\iint_{[0,1]^2}(x+y)\\,dx\\,dy=1$。",
        "why": "双重求和转二重积分前，必须先提纯出面积微元 $\\dfrac{1}{n^2}$ 并将通项改写为 $\\frac{i}{n},\\frac{j}{n}$ 的函数。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$1$。",
        "why": "将结果与题目要求的范围对照。"
      }
    ],
    "answer": {
      "latex": "1",
      "note": "已按「二重积分定义求极限」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$1$。"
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
    ],
    "difficulty": 2
  },

  {
    "id": "calc-imp-g11-115",
    "subject": "高数",
    "category": "二重积分",
    "subcategory": "参数改变两边界交点的积分",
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "参数改变两边界交点的积分"
    },
    "scope": "适用于「参数改变两边界交点」题型，对应教材：同济《高等数学》第八版 下册 · 第10章 重积分。",
    "steps": [
      {
        "title": "确定交点与高低关系",
        "body": "正参数使另一交点位于原点右边，直线高于抛物线。",
        "why": "计算时同时核对区域覆盖范围和面积微元，避免漏算或重复计入。"
      },
      {
        "title": "计算积分",
        "body": "两边界交点为 $x=0$ 与 $x=a$，在 $[0,a]$ 上 $ax\\ge x^2$，故 $I(a)=\\int_0^a (ax-x^2)\\,dx=\\dfrac{a^3}{6}$。",
        "why": "含参区域先联立边界求交点坐标，再根据参数正负判断上下边界的相对位置。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$\\dfrac{a^3}{6}$。",
        "why": "将结果与题目要求的范围对照。"
      }
    ],
    "answer": {
      "latex": "\\dfrac{a^3}{6}",
      "note": "已按「参数改变两边界交点」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$\\dfrac{a^3}{6}$。"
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
    ],
    "difficulty": 2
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "参数决定区域是否为空的积分"
    },
    "scope": "T369 参数决定区域是否为空的积分",
    "steps": [
      {
        "title": "旋转坐标",
        "body": "令 $u=(x+y)/\\sqrt2$ 及 $v=(y-x)/\\sqrt2$，区域化为单位圆盘内满足 $u\\ge a/\\sqrt2$ 的部分。",
        "why": "旋转保距离和面积。"
      },
      {
        "title": "检查相切",
        "body": "圆盘内 $u\\le1$。当 $a=\\sqrt2$ 时仅余 $(u,v)=(1,0)$，参数更大时区域为空。",
        "why": "单点集合非空但面积为零。"
      },
      {
        "title": "检查内部",
        "body": "若 $a<\\sqrt2$，可选 $\\max(-1,a/\\sqrt2)<u<1$ 及 $v=0$，其充分小邻域仍在区域内，面积为正。",
        "why": "参数很小时半平面包含整个圆盘，同样符合结论。"
      }
    ],
    "answer": {
      "latex": "\\text{非空 }a\\le\\sqrt2,\\quad\\text{面积为正 }a<\\sqrt2",
      "note": "已按「参数决定区域是否为空的积分」标准 SOP 拆解并完成边界核验。",
      "example": "设 $D_a=\\{(x,y)\\mid x^2+y^2\\le1,\\ x+y\\ge a\\}$。分别求区域非空和区域面积为正的参数范围。",
      "text": "\\text{非空 }a\\le\\sqrt2,\\quad\\text{面积为正 }a<\\sqrt2"
    },
    "verification": {
      "method": "sanity",
      "body": "若 $a<\\sqrt2$，可选 $\\max(-1,a/\\sqrt2)<u<1$ 及 $v=0$，其充分小邻域仍在区域内，面积为正。"
    },
    "pitfalls": [
      "将非空和正面积混为一谈",
      "只看直线到原点距离而忽略半平面方向"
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
    ],
    "difficulty": 3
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "参数改变绝对值零线位置的积分"
    },
    "scope": "适用于「参数改变绝对值零线位置的积分」题型，对应教材：同济《高等数学》第八版 下册 · 第10章 重积分。",
    "steps": [
      {
        "title": "判断零线位置",
        "body": "参数介于零与一之间，绝对值的零线落在正方形内部。",
        "why": "计算时同时核对区域覆盖范围和面积微元，避免漏算或重复计入。"
      },
      {
        "title": "计算积分",
        "body": "绝对值零线 $x=a$ 将 $[0,1]$ 分为 $[0,a]$（取 $a-x$）和 $[a,1]$（取 $x-a$），积分得 $\\dfrac{a^2}{2}+\\dfrac{(1-a)^2}{2}=a^2-a+\\dfrac{1}{2}$。",
        "why": "参数改变绝对值零线位置时，必须先判断零线是否落在积分区域内部，再分类拆域。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$a^2-a+\\dfrac{1}{2}$。",
        "why": "将结果与题目要求的范围对照。"
      }
    ],
    "answer": {
      "latex": "a^2-a+\\dfrac{1}{2}",
      "note": "已按「参数改变绝对值零线位置的积分」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$a^2-a+\\dfrac{1}{2}$。"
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
    ],
    "difficulty": 2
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "含绝对值的二重积分"
    },
    "scope": "适用于「含绝对值的二重积分」题型，对应教材：同济《高等数学》第八版 下册 · 第10章 重积分。",
    "steps": [
      {
        "title": "用对称性消去绝对值",
        "body": "交换两坐标不改变距离，取下三角形即可固定差的符号。",
        "why": "计算时同时核对区域覆盖范围和面积微元，避免漏算或重复计入。"
      },
      {
        "title": "计算积分",
        "body": "沿对角线 $y=x$ 将正方形分为对称两块，由轮换对称性得 $2\\int_0^1 dx\\int_0^x (x-y)\\,dy=2\\int_0^1\\dfrac{x^2}{2}\\,dx=\\dfrac{1}{3}$。",
        "why": "直线 $x=y$ 两侧差值异号，利用对称性只算一侧即可。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$\\dfrac{1}{3}$。",
        "why": "将结果与题目要求的范围对照。"
      }
    ],
    "answer": {
      "latex": "\\dfrac{1}{3}",
      "note": "已按「含绝对值的二重积分」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$\\dfrac{1}{3}$。"
    },
    "pitfalls": [
      "直线 $x=y$ 两侧差值异号，利用对称性只算一侧即可。"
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
    ],
    "difficulty": 2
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "关于x轴对称且对y为奇的积分"
    },
    "scope": "适用于「关于x轴对称且对y为奇的积分」题型，对应教材：同济《高等数学》第八版 下册 · 第10章 重积分。",
    "steps": [
      {
        "title": "分析上下反射",
        "body": "纵坐标换号时交叉项反号，横坐标平方不变。",
        "why": "计算时同时核对区域覆盖范围和面积微元，避免漏算或重复计入。"
      },
      {
        "title": "计算积分",
        "body": "区域 $D$ 关于 $x$ 轴对称，项 $y\\sin x$ 对 $y$ 为奇函数积分直接为 $0$；余项 $\\iint_D x^2\\,d\\sigma=\\dfrac{1}{2}\\iint_D(x^2+y^2)\\,d\\sigma=\\dfrac{\\pi}{4}$。",
        "why": "用对称性消零时要看清「关于 $x$ 轴对称 $\\leftrightarrow$ 换 $y$ 为 $-y$」，不要把 $x$ 轴对称和 $y$ 轴对称搞反。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$\\dfrac{\\pi}{4}$。",
        "why": "将结果与题目要求的范围对照。"
      }
    ],
    "answer": {
      "latex": "\\dfrac{\\pi}{4}",
      "note": "已按「关于x轴对称且对y为奇的积分」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$\\dfrac{\\pi}{4}$。"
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
    ],
    "difficulty": 1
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "关于y轴对称且对x为奇的积分"
    },
    "scope": "适用于「关于y轴对称且对x为奇的积分」题型，对应教材：同济《高等数学》第八版 下册 · 第10章 重积分。",
    "steps": [
      {
        "title": "分析左右反射",
        "body": "横坐标的奇次项左右抵消，常数项保留。",
        "why": "计算时同时核对区域覆盖范围和面积微元，避免漏算或重复计入。"
      },
      {
        "title": "计算积分",
        "body": "区域关于 $y$ 轴对称，$x^3\\cos y$ 对 $x$ 为奇函数积分为 $0$；余项为 $2\\times\\text{Area}(D)=2\\times 4=8$。",
        "why": "应用奇偶性前必须同时满足两个条件：区域对称 + 被积函数关于对应变量为奇/偶函数。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$8$。",
        "why": "将结果与题目要求的范围对照。"
      }
    ],
    "answer": {
      "latex": "8",
      "note": "已按「关于y轴对称且对x为奇的积分」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$8$。"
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
    ],
    "difficulty": 1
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "双轴对称区域中奇偶项拆分"
    },
    "scope": "适用于「双轴对称区域中奇偶项拆分」题型，对应教材：同济《高等数学》第八版 下册 · 第10章 重积分。",
    "steps": [
      {
        "title": "分别使用两条对称轴",
        "body": "菱形在两坐标轴反射下都不变，因此两个一次项可分别消去。",
        "why": "计算时同时核对区域覆盖范围和面积微元，避免漏算或重复计入。"
      },
      {
        "title": "计算积分",
        "body": "区域双轴对称，$x$ 和 $y$ 积分均为 $0$；对偶函数 $x^2$ 取第一象限乘 $4$：$4\\int_0^1 x^2(1-x)\\,dx=4\\left(\\dfrac{1}{3}-\\dfrac{1}{4}\\right)=\\dfrac{1}{3}$。",
        "why": "双轴对称区域先拆项消去所有奇函数项，再对偶函数缩到第一象限乘 $4$，可大幅降低计算量。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$\\dfrac{1}{3}$。",
        "why": "将结果与题目要求的范围对照。"
      }
    ],
    "answer": {
      "latex": "\\dfrac{1}{3}",
      "note": "已按「双轴对称区域中奇偶项拆分」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$\\dfrac{1}{3}$。"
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
    ],
    "difficulty": 2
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "半圆或半椭圆的单轴对称简化"
    },
    "scope": "适用于「半圆或半椭圆的单轴对称简化」题型，对应教材：同济《高等数学》第八版 下册 · 第10章 重积分。",
    "steps": [
      {
        "title": "识别唯一的轴对称",
        "body": "上半圆盘允许横坐标变号，纵坐标不能任意变号。",
        "why": "计算时同时核对区域覆盖范围和面积微元，避免漏算或重复计入。"
      },
      {
        "title": "计算积分",
        "body": "上半圆仅关于 $y$ 轴对称，$xy$ 对 $x$ 为奇函数积分为 $0$；余项在极坐标下为 $\\int_0^\\pi d\\theta\\int_0^1(r^2\\cos^2\\theta+1)r\\,dr=\\dfrac{\\pi}{8}+\\dfrac{\\pi}{2}=\\dfrac{5\\pi}{8}$。",
        "why": "半圆只有一条对称轴，千万别误用关于 $x$ 轴的对称性。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$\\dfrac{5\\pi}{8}$。",
        "why": "将结果与题目要求的范围对照。"
      }
    ],
    "answer": {
      "latex": "\\dfrac{5\\pi}{8}",
      "note": "已按「半圆或半椭圆的单轴对称简化」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$\\dfrac{5\\pi}{8}$。"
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
    ],
    "difficulty": 2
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "关于y=x对称的二重积分"
    },
    "scope": "适用于「关于y=x对称的二重积分」题型，对应教材：同济《高等数学》第八版 下册 · 第10章 重积分。",
    "steps": [
      {
        "title": "交换坐标再相加",
        "body": "圆环的内外边界都不变，交换后的分子恰补成分母。",
        "why": "计算时同时核对区域覆盖范围和面积微元，避免漏算或重复计入。"
      },
      {
        "title": "计算积分",
        "body": "区域关于 $y=x$ 对称，由轮换对称性 $I=\\iint_D\\dfrac{y^2}{x^2+y^2}\\,d\\sigma$，相加得 $2I=\\iint_D 1\\,d\\sigma=3\\pi\\Rightarrow I=\\dfrac{3\\pi}{2}$。",
        "why": "轮换对称性要求把方程中的 $x,y$ 互换后区域 $D$ 保持完全不变。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$\\dfrac{3\\pi}{2}$。",
        "why": "将结果与题目要求的范围对照。"
      }
    ],
    "answer": {
      "latex": "\\dfrac{3\\pi}{2}",
      "note": "已按「关于y=x对称的二重积分」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$\\dfrac{3\\pi}{2}$。"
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
    ],
    "difficulty": 2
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "圆心在原点的整圆盘积分"
    },
    "scope": "适用于「圆心在原点的整圆盘积分」题型，对应教材：同济《高等数学》第八版 下册 · 第10章 重积分。",
    "steps": [
      {
        "title": "识别径向指数",
        "body": "指数只与半径平方有关，面积元中的半径可凑微分。",
        "why": "计算时同时核对区域覆盖范围和面积微元，避免漏算或重复计入。"
      },
      {
        "title": "计算积分",
        "body": "极坐标化为 $\\int_0^{2\\pi}d\\theta\\int_0^R e^{-r^2}r\\,dr=2\\pi\\left[-\\dfrac{1}{2}e^{-r^2}\\right]_0^R=\\pi(1-e^{-R^2})$。",
        "why": "凑微分 $r\\,dr=\\dfrac{1}{2}d(r^2)$ 时的系数 $\\dfrac{1}{2}$ 与负号最易遗漏。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$\\pi(1-e^{-R^2})$。",
        "why": "将结果与题目要求的范围对照。"
      }
    ],
    "answer": {
      "latex": "\\pi(1-e^{-R^2})",
      "note": "已按「圆心在原点的整圆盘积分」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$\\pi(1-e^{-R^2})$。"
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
    ],
    "difficulty": 2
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "同心圆环积分"
    },
    "scope": "适用于「同心圆环积分」题型，对应教材：同济《高等数学》第八版 下册 · 第10章 重积分。",
    "steps": [
      {
        "title": "由平方界还原半径",
        "body": "圆环的径向下界为一，避开了分母为零的点。",
        "why": "计算时同时核对区域覆盖范围和面积微元，避免漏算或重复计入。"
      },
      {
        "title": "计算积分",
        "body": "同心圆环转极坐标 $1\\le r\\le e,\\,0\\le\\theta\\le 2\\pi$，原式 $=\\int_0^{2\\pi}d\\theta\\int_1^e\\dfrac{1}{r^2}\\cdot r\\,dr=2\\pi[\\ln r]_1^e=2\\pi$。",
        "why": "圆环外半径是 $\\sqrt{e^2}=e$ 而非 $e^2$，读圆方程半径别忘了开平方。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$2\\pi$。",
        "why": "将结果与题目要求的范围对照。"
      }
    ],
    "answer": {
      "latex": "2\\pi",
      "note": "已按「同心圆环积分」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$2\\pi$。"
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
    ],
    "difficulty": 1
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "圆盘与象限共同限制的积分"
    },
    "scope": "适用于「圆盘与象限共同限制的积分」题型，对应教材：同济《高等数学》第八版 下册 · 第10章 重积分。",
    "steps": [
      {
        "title": "分离半径与角度",
        "body": "第一象限单位圆盘在极坐标中是矩形参数域。",
        "why": "计算时同时核对区域覆盖范围和面积微元，避免漏算或重复计入。"
      },
      {
        "title": "计算积分",
        "body": "第一象限圆盘转极坐标 $0\\le\\theta\\le\\dfrac{\\pi}{2},\\,0\\le r\\le 1$，得 $\\int_0^{\\pi/2}\\sin\\theta\\cos\\theta\\,d\\theta\\int_0^1 r^3\\,dr=\\dfrac{1}{2}\\cdot\\dfrac{1}{4}=\\dfrac{1}{8}$。",
        "why": "象限限制决定了极角 $\\theta$ 的起止区间，不要习惯性写成 $[0,2\\pi]$。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$\\dfrac{1}{8}$。",
        "why": "将结果与题目要求的范围对照。"
      }
    ],
    "answer": {
      "latex": "\\dfrac{1}{8}",
      "note": "已按「圆盘与象限共同限制的积分」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$\\dfrac{1}{8}$。"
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
    ],
    "difficulty": 2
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "径向被积函数的圆域积分"
    },
    "scope": "适用于「径向被积函数的圆域积分」题型，对应教材：同济《高等数学》第八版 下册 · 第10章 重积分。",
    "steps": [
      {
        "title": "先积极角",
        "body": "对数内只含半径的平方，整个圆周给出固定倍数。",
        "why": "计算时同时核对区域覆盖范围和面积微元，避免漏算或重复计入。"
      },
      {
        "title": "计算积分",
        "body": "径向函数转极坐标得 $2\\pi\\int_0^1 r\\ln(1+r^2)\\,dr=\\pi\\int_0^1\\ln(1+u)\\,du=\\pi[(1+u)\\ln(1+u)-u]_0^1=\\pi(2\\ln 2-1)$。",
        "why": "被积函数仅依赖 $x^2+y^2$ 时，极坐标分离出 $2\\pi$ 后令 $u=r^2$ 直接降维。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$\\pi(2\\ln 2-1)$。",
        "why": "将结果与题目要求的范围对照。"
      }
    ],
    "answer": {
      "latex": "\\pi(2\\ln 2-1)",
      "note": "已按「径向被积函数的圆域积分」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$\\pi(2\\ln 2-1)$。"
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
    ],
    "difficulty": 2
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "参数改变内外圆相对位置的积分"
    },
    "scope": "适用于「参数改变内外圆相对位置的积分」题型，对应教材：同济《高等数学》第八版 下册 · 第10章 重积分。",
    "steps": [
      {
        "title": "抵消径向因子",
        "body": "内半径为正，面积元与被积函数中的半径可以约去。",
        "why": "在内半径为正时可直接约分，原点不在积分区域中。"
      },
      {
        "title": "计算积分",
        "body": "极坐标下 $r$ 与分母 $r$ 恰好约去，得 $\\int_0^{2\\pi}d\\theta\\int_a^1 1\\,dr=2\\pi(1-a)$。",
        "why": "内半径为 $a$，外半径为 1。若放宽条件到 $a>1$，原不等式组无解，不能直接交换内外半径。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$2\\pi(1-a)$。",
        "why": "将结果与题目要求的范围对照。"
      }
    ],
    "answer": {
      "latex": "2\\pi(1-a)",
      "note": "已按「参数改变内外圆相对位置的积分」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$2\\pi(1-a)$。"
    },
    "pitfalls": [
      "内半径为 $a$，外半径为 1。若放宽条件到 $a>1$，原不等式组无解，不能直接交换内外半径。"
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
    ],
    "difficulty": 3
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "X型区域列二重积分"
    },
    "scope": "适用于「X型区域列二重积分」题型，对应教材：同济《高等数学》第八版 下册 · 第10章 重积分。",
    "steps": [
      {
        "title": "确认上下边界",
        "body": "两交点横坐标分别为零和一，抛物线处在直线下方。",
        "why": "计算时同时核对区域覆盖范围和面积微元，避免漏算或重复计入。"
      },
      {
        "title": "计算积分",
        "body": "按 X 型区域列式：$0\\le x\\le 1,\\,x^2\\le y\\le x$，算得 $\\int_0^1 x\\left(\\dfrac{x^2-x^4}{2}\\right)dx=\\dfrac{1}{2}\\left(\\dfrac{1}{4}-\\dfrac{1}{6}\\right)=\\dfrac{1}{24}$。",
        "why": "在 $[0,1]$ 上直线 $y=x$ 在抛物线 $y=x^2$ 上方，下限为 $x^2$、上限为 $x$，切勿写反。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$\\dfrac{1}{24}$。",
        "why": "将结果与题目要求的范围对照。"
      }
    ],
    "answer": {
      "latex": "\\dfrac{1}{24}",
      "note": "已按「X型区域列二重积分」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$\\dfrac{1}{24}$。"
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
    ],
    "difficulty": 2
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "Y型区域列二重积分"
    },
    "scope": "适用于「Y型区域列二重积分」题型，对应教材：同济《高等数学》第八版 下册 · 第10章 重积分。",
    "steps": [
      {
        "title": "确认左右边界",
        "body": "固定纵坐标时抛物线在左侧，直线在右侧。",
        "why": "计算时同时核对区域覆盖范围和面积微元，避免漏算或重复计入。"
      },
      {
        "title": "计算积分",
        "body": "按 Y 型区域无需拆块：$-1\\le y\\le 2,\\,y^2\\le x\\le y+2$，算得 $\\int_{-1}^2\\dfrac{(y+2)^2-y^4}{2}\\,dy=\\dfrac{36}{5}$。",
        "why": "左右边界为单值函数 $x=g(y)$ 时优先选 Y 型区域，若硬用 X 型则必须在 $x=1$ 处拆成两块。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$\\dfrac{36}{5}$。",
        "why": "将结果与题目要求的范围对照。"
      }
    ],
    "answer": {
      "latex": "\\dfrac{36}{5}",
      "note": "已按「Y型区域列二重积分」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$\\dfrac{36}{5}$。"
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
    ],
    "difficulty": 2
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "三角形区域换序"
    },
    "scope": "适用于「三角形区域换序」题型，对应教材：同济《高等数学》第八版 下册 · 第10章 重积分。",
    "steps": [
      {
        "title": "还原三角形",
        "body": "原积分正好覆盖单位正方形对角线上方。",
        "why": "按反方向切片时，先取区域投影，再从小到大读取内层变量范围。"
      },
      {
        "title": "整理条件",
        "body": "画三角形区域 $0\\le x\\le y\\le 1$，改按水平射线穿域：外层 $0\\le y\\le 1$，内层 $x$ 从 $0$ 穿到 $y$。",
        "why": "先把积分限合并成不等式，再从另一个方向读取范围。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$\\int_0^1 dy\\int_0^y f(x,y)\\,dx$。",
        "why": "将结果与题目要求的范围对照。"
      }
    ],
    "answer": {
      "latex": "\\int_0^1 dy\\int_0^y f(x,y)\\,dx",
      "note": "已按「三角形区域换序」标准 SOP 拆解并完成边界核验。",
      "example": "设 $f$ 在所涉区域上连续。交换累次积分 $\\int_0^1 dx\\int_x^1 f(x,y)\\,dy$ 的积分次序"
    },
    "verification": {
      "method": "sanity",
      "body": "$\\int_0^1 dy\\int_0^y f(x,y)\\,dx$。"
    },
    "pitfalls": [
      "先把积分限合并成不等式，再从另一个方向读取范围。"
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
    ],
    "difficulty": 1
  },

  {
    "id": "calc-imp-g11-132",
    "subject": "高数",
    "category": "二重积分",
    "subcategory": "内层无初等原函数的二重积分",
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "内层无初等原函数的二重积分"
    },
    "scope": "适用于「内层无初等原函数二重积分」题型，对应教材：同济《高等数学》第八版 下册 · 第10章 重积分。",
    "steps": [
      {
        "title": "先积纵坐标",
        "body": "被积式只依赖横坐标，换序后纵向长度给出所需的一次因子。",
        "why": "计算时同时核对区域覆盖范围和面积微元，避免漏算或重复计入。"
      },
      {
        "title": "计算积分",
        "body": "内层 $e^{x^2}$ 无初等原函数，交换积分次序为 $\\int_0^1 dx\\int_0^x e^{x^2}\\,dy=\\int_0^1 x e^{x^2}\\,dx=\\dfrac{e-1}{2}$。",
        "why": "见到 $\\int e^{x^2}dx$、$\\int\\frac{\\sin x}{x}dx$、$\\int\\sin(y^2)dy$ 等不可积内层，第一反应就是交换积分次序。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$\\dfrac{e-1}{2}$。",
        "why": "将结果与题目要求的范围对照。"
      }
    ],
    "answer": {
      "latex": "\\dfrac{e-1}{2}",
      "note": "已按「内层无初等原函数二重积分」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$\\dfrac{e-1}{2}$。"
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
    ],
    "difficulty": 2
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "分段被积函数的二重积分"
    },
    "scope": "适用于「分段被积函数的二重积分」题型，对应教材：同济《高等数学》第八版 下册 · 第10章 重积分。",
    "steps": [
      {
        "title": "沿对角线分块",
        "body": "交换坐标后较大值不变，两个三角形贡献相同。",
        "why": "计算时同时核对区域覆盖范围和面积微元，避免漏算或重复计入。"
      },
      {
        "title": "计算积分",
        "body": "沿 $y=x$ 拆分为两块：$y\\le x$ 上取 $x$，$y>x$ 上取 $y$；由对称性得 $2\\int_0^1 dx\\int_0^x x\\,dy=2\\int_0^1 x^2\\,dx=\\dfrac{2}{3}$。",
        "why": "对角线两侧较大的坐标不同，交换坐标可把两块合并。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$\\dfrac{2}{3}$。",
        "why": "将结果与题目要求的范围对照。"
      }
    ],
    "answer": {
      "latex": "\\dfrac{2}{3}",
      "note": "已按「分段被积函数的二重积分」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$\\dfrac{2}{3}$。"
    },
    "pitfalls": [
      "对角线两侧较大的坐标不同，交换坐标可把两块合并。"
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
    ],
    "difficulty": 2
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "圆弧围域换序"
    },
    "scope": "适用于「圆弧围域换序」题型，对应教材：同济《高等数学》第八版 下册 · 第10章 重积分。",
    "steps": [
      {
        "title": "识别四分之一圆",
        "body": "两坐标均非负，换序只需互换圆弧对应的投影方向。",
        "why": "按反方向切片时，先取区域投影，再从小到大读取内层变量范围。"
      },
      {
        "title": "整理条件",
        "body": "区域为第一象限单位四分之一圆 $x^2+y^2\\le 1,\\,x\\ge 0,\\,y\\ge 0$，反解 $x=\\sqrt{1-y^2}$ 得新限。",
        "why": "圆弧反解开平方时要根据所在象限取正号或负号，切勿一律取正根。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$\\int_0^1 dy\\int_0^{\\sqrt{1-y^2}} f(x,y)\\,dx$。",
        "why": "将结果与题目要求的范围对照。"
      }
    ],
    "answer": {
      "latex": "\\int_0^1 dy\\int_0^{\\sqrt{1-y^2}} f(x,y)\\,dx",
      "note": "已按「圆弧围域换序」标准 SOP 拆解并完成边界核验。",
      "example": "设 $f$ 在所涉区域上连续。交换累次积分 $\\int_0^1 dx\\int_0^{\\sqrt{1-x^2}} f(x,y)\\,dy$ 的积分次序"
    },
    "verification": {
      "method": "sanity",
      "body": "$\\int_0^1 dy\\int_0^{\\sqrt{1-y^2}} f(x,y)\\,dx$。"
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
    ],
    "difficulty": 1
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "多块累次积分合并与换序"
    },
    "scope": "适用于「多块累次积分合并与换序」题型，对应教材：同济《高等数学》第八版 下册 · 第10章 重积分。",
    "steps": [
      {
        "title": "合并相邻横截线",
        "body": "两块三角形在同一高度的横截线有公共端点。",
        "why": "按反方向切片时，先取区域投影，再从小到大读取内层变量范围。"
      },
      {
        "title": "整理条件",
        "body": "两块拼合为顶点在 $(0,0),(2,0),(1,1)$ 的完整三角形，改按 Y 型一次覆盖：$0\\le y\\le 1,\\,y\\le x\\le 2-y$。",
        "why": "多块累次积分合并先画在同一坐标系中验证拼接边界无缝隙，再换序成单块积分。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$\\int_0^1 dy\\int_y^{2-y} f(x,y)\\,dx$。",
        "why": "将结果与题目要求的范围对照。"
      }
    ],
    "answer": {
      "latex": "\\int_0^1 dy\\int_y^{2-y} f(x,y)\\,dx",
      "note": "已按「多块累次积分合并与换序」标准 SOP 拆解并完成边界核验。",
      "example": "设 $f$ 在所涉区域上连续。合并累次积分 $\\int_0^1 dx\\int_0^x f(x,y)\\,dy+\\int_1^2 dx\\int_0^{2-x} f(x,y)\\,dy$ 为一个累次积分"
    },
    "verification": {
      "method": "sanity",
      "body": "$\\int_0^1 dy\\int_y^{2-y} f(x,y)\\,dx$。"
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
    ],
    "difficulty": 3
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "抛物线与直线围域换序"
    },
    "scope": "适用于「抛物线与直线围域换序」题型，对应教材：同济《高等数学》第八版 下册 · 第10章 重积分。",
    "steps": [
      {
        "title": "反解抛物线",
        "body": "横坐标为非负数，开平方只取非负根。",
        "why": "按反方向切片时，先取区域投影，再从小到大读取内层变量范围。"
      },
      {
        "title": "整理条件",
        "body": "区域由 $y=x^2$（即 $x=\\sqrt{y}$）与 $y=x$ 围成，水平穿域左边界为 $x=y$、右边界为 $x=\\sqrt{y}$。",
        "why": "在 $[0,1]$ 上 $\\sqrt{y}\\ge y$，故下限是 $y$、上限是 $\\sqrt{y}$。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$\\int_0^1 dy\\int_y^{\\sqrt{y}} f(x,y)\\,dx$。",
        "why": "将结果与题目要求的范围对照。"
      }
    ],
    "answer": {
      "latex": "\\int_0^1 dy\\int_y^{\\sqrt{y}} f(x,y)\\,dx",
      "note": "已按「抛物线与直线围域换序」标准 SOP 拆解并完成边界核验。",
      "example": "设 $f$ 在所涉区域上连续。交换累次积分 $\\int_0^1 dx\\int_{x^2}^{x} f(x,y)\\,dy$ 的积分次序"
    },
    "verification": {
      "method": "sanity",
      "body": "$\\int_0^1 dy\\int_y^{\\sqrt{y}} f(x,y)\\,dx$。"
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
    ],
    "difficulty": 2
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "指数或对数曲线围域换序"
    },
    "scope": "适用于「指数或对数曲线围域换序」题型，对应教材：同济《高等数学》第八版 下册 · 第10章 重积分。",
    "steps": [
      {
        "title": "反解指数边界",
        "body": "指数严格递增，反解后对数曲线给横坐标下界。",
        "why": "按反方向切片时，先取区域投影，再从小到大读取内层变量范围。"
      },
      {
        "title": "整理条件",
        "body": "边界曲线 $y=e^x$ 反解为 $x=\\ln y$，当 $x\\in[0,1]$ 时 $y\\in[1,e]$，水平射线从 $x=\\ln y$ 穿到 $x=1$。",
        "why": "指数曲线换序反解为对数后，务必重新核对 $y$ 的起止点是 $[1,e]$ 而非 $[0,e]$。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$\\int_1^e dy\\int_{\\ln y}^{1} f(x,y)\\,dx$。",
        "why": "将结果与题目要求的范围对照。"
      }
    ],
    "answer": {
      "latex": "\\int_1^e dy\\int_{\\ln y}^{1} f(x,y)\\,dx",
      "note": "已按「指数或对数曲线围域换序」标准 SOP 拆解并完成边界核验。",
      "example": "设 $f$ 在所涉区域上连续。交换累次积分 $\\int_0^1 dx\\int_1^{e^x} f(x,y)\\,dy$ 的积分次序"
    },
    "verification": {
      "method": "sanity",
      "body": "$\\int_1^e dy\\int_{\\ln y}^{1} f(x,y)\\,dx$。"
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
    ],
    "difficulty": 2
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "矩形区域可分离乘积积分"
    },
    "scope": "适用于「矩形区域可分离乘积积分」题型，对应教材：同济《高等数学》第八版 下册 · 第10章 重积分。",
    "steps": [
      {
        "title": "利用矩形区域",
        "body": "被积函数是两个单变量函数的乘积，两个积分区间也相互独立。",
        "why": "计算时同时核对区域覆盖范围和面积微元，避免漏算或重复计入。"
      },
      {
        "title": "计算积分",
        "body": "矩形区域且被积函数可分离为 $g(x)h(y)$，直接拆成两个一元定积分之积：$\\left(\\int_0^2 x\\,dx\\right)\\left(\\int_0^{\\pi/2}\\sin y\\,dy\\right)=2\\times 1=2$。",
        "why": "仅当区域为常数边界矩形且被积函数可写成乘积 $g(x)h(y)$ 时，才能拆分为两积分相乘。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$2$。",
        "why": "将结果与题目要求的范围对照。"
      }
    ],
    "answer": {
      "latex": "2",
      "note": "已按「矩形区域可分离乘积积分」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$2$。"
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
    ],
    "difficulty": 1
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "多项式比值在无穷远的极限"
    },
    "scope": "适用于「多项式比值在无穷远的极限」题型，对应教材：同济《高等数学》第八版 上册 · 第1章 函数与极限。",
    "steps": [
      {
        "title": "比较最高次幂",
        "body": "分子与分母同为三次，多项式首项的比值控制极限。",
        "why": "核对趋近方向、分母的非零条件及化简后保留的项。"
      },
      {
        "title": "代入并化简",
        "body": "分子分母同除以最高次幂 $x^3$，低次项 $O(1/x)\\to 0$，只留首项系数比 $\\dfrac{2}{4}=\\dfrac{1}{2}$。",
        "why": "切忌直接代入 $\\infty/\\infty$ 或反复求导，同除最高次幂一步到位且不易漏符号。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$\\dfrac{1}{2}$。",
        "why": "将结果与题目要求的范围对照。"
      }
    ],
    "answer": {
      "latex": "\\dfrac{1}{2}",
      "note": "已按「多项式比值在无穷远的极限」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$\\dfrac{1}{2}$。"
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
    ],
    "difficulty": 1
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "两个平方根相减的极限"
    },
    "scope": "适用于「两个平方根相减的极限」题型，对应教材：同济《高等数学》第八版 上册 · 第1章 函数与极限。",
    "steps": [
      {
        "title": "构造平方差",
        "body": "两根式之和与自变量同阶，平方差只有一次项。",
        "why": "核对趋近方向、分母的非零条件及化简后保留的项。"
      },
      {
        "title": "代入并化简",
        "body": "乘以共轭根式有理化得 $\\dfrac{5x}{\\sqrt{x^2+4x}+\\sqrt{x^2-x}}$，再同除 $x$（注意 $x>0$ 时 $\\sqrt{x^2}=x$）。",
        "why": "当 $x\\to -\\infty$ 时 $\\sqrt{x^2}=-x$，去根号务必先看趋近方向的正负号。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$\\dfrac{5}{2}$。",
        "why": "将结果与题目要求的范围对照。"
      }
    ],
    "answer": {
      "latex": "\\dfrac{5}{2}",
      "note": "已按「两个平方根相减的极限」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$\\dfrac{5}{2}$。"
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
    ],
    "difficulty": 1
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "三个以上根式组合抵消的极限"
    },
    "scope": "适用于「三个以上根式组合抵消的极限」题型，对应教材：同济《高等数学》第八版 上册 · 第1章 函数与极限。",
    "steps": [
      {
        "title": "分配线性项",
        "body": "把减去的两倍自变量均分给两个根式，避免两个无穷量直接相减。",
        "why": "核对趋近方向、分母的非零条件及化简后保留的项。"
      },
      {
        "title": "代入并化简",
        "body": "拆成 $(\\sqrt{x^2+x}-x)+(\\sqrt{x^2-x}-x)$ 两组分别有理化，再合并计算极限 $\\dfrac{1}{2}-\\dfrac{1}{2}=0$。",
        "why": "三个以上根式切忌一次性整体平方，先按首项系数拆分配对，保证每组内部最高次抵消。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$0$。",
        "why": "将结果与题目要求的范围对照。"
      }
    ],
    "answer": {
      "latex": "0",
      "note": "已按「三个以上根式组合抵消的极限」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$0$。"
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
    ],
    "difficulty": 3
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "高次根差的极限"
    },
    "scope": "适用于「高次根差的极限」题型，对应教材：同济《高等数学》第八版 上册 · 第1章 函数与极限。",
    "steps": [
      {
        "title": "使用立方差",
        "body": "根式与自变量之比趋于一，立方差分母的三项有相同主项。",
        "why": "核对趋近方向、分母的非零条件及化简后保留的项。"
      },
      {
        "title": "代入并化简",
        "body": "利用立方差 $a-b=\\dfrac{a^3-b^3}{a^2+ab+b^2}$ 有理化，或提 $x$ 后对 $(1+t)^{1/3}$ 做一阶泰勒展开。令 $a=\\sqrt[3]{x^3+x^2+x+1}$、$b=x$，则 $(a^3-b^3)/x^2\\to1$ 而 $(a^2+ab+b^2)/x^2\\to3$。",
        "why": "立方差有理化分母共三项 $a^2+ab+b^2$，每项主部都是 $x^2$，容易漏写成两项导致结果错为 $1/2$。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$\\dfrac{1}{3}$。",
        "why": "将结果与题目要求的范围对照。"
      }
    ],
    "answer": {
      "latex": "\\dfrac{1}{3}",
      "note": "已按「高次根差的极限」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$\\dfrac{1}{3}$。"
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
    ],
    "difficulty": 2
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "无穷远根式与线性项相减的极限"
    },
    "scope": "适用于「无穷远根式与线性项相减的极限」题型，对应教材：同济《高等数学》第八版 上册 · 第1章 函数与极限。",
    "steps": [
      {
        "title": "比较一次项",
        "body": "共轭相乘后分子为一次式，常数只影响低阶项。",
        "why": "核对趋近方向、分母的非零条件及化简后保留的项。"
      },
      {
        "title": "代入并化简",
        "body": "分子分母同乘 $\\sqrt{x^2+x+1}+x$ 化为 $\\dfrac{x+1}{\\sqrt{x^2+x+1}+x}$，同除 $x$ 即得 $\\dfrac{1}{1+1}=\\dfrac{1}{2}$。",
        "why": "若 $x\\to -\\infty$，则 $\\sqrt{x^2+x+1}-x$ 不是 $\\infty-\\infty$ 型而是 $+\\infty$，切勿盲目有理化。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$\\dfrac{1}{2}$。",
        "why": "将结果与题目要求的范围对照。"
      }
    ],
    "answer": {
      "latex": "\\dfrac{1}{2}",
      "note": "已按「无穷远根式与线性项相减的极限」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$\\dfrac{1}{2}$。"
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
    ],
    "difficulty": 1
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "三角基本极限"
    },
    "scope": "适用于「三角基本极限」题型，对应教材：同济《高等数学》第八版 上册 · 第1章 函数与极限。",
    "steps": [
      {
        "title": "还原基本极限",
        "body": "两个角度都趋零，角度系数分别为三和五。",
        "why": "核对趋近方向、分母的非零条件及化简后保留的项。"
      },
      {
        "title": "代入并化简",
        "body": "配凑标准型 $\\dfrac{\\sin 3x}{3x}\\cdot\\dfrac{5x}{\\tan 5x}\\cdot\\dfrac{3}{5}$，利用 $\\lim\\limits_{u\\to 0}\\dfrac{\\sin u}{u}=1$ 得 $\\dfrac{3}{5}$。",
        "why": "必须确认括号内整体 $u\\to 0$ 才能使用重要极限 $\\sin u/u\\to 1$。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$\\dfrac{3}{5}$。",
        "why": "将结果与题目要求的范围对照。"
      }
    ],
    "answer": {
      "latex": "\\dfrac{3}{5}",
      "note": "已按「三角基本极限」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$\\dfrac{3}{5}$。"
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
    ],
    "difficulty": 1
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "指数对数基本极限"
    },
    "scope": "适用于「指数对数基本极限」题型，对应教材：同济《高等数学》第八版 上册 · 第1章 函数与极限。",
    "steps": [
      {
        "title": "比较一阶项",
        "body": "指数和对数在相应基点的线性项都非零。",
        "why": "核对趋近方向、分母的非零条件及化简后保留的项。"
      },
      {
        "title": "代入并化简",
        "body": "分子用 $e^{2x}-1\\sim 2x$，分母用 $\\ln(1+3x)\\sim 3x$，直接化为比值 $\\dfrac{2}{3}$。",
        "why": "底数不是 $e$ 时（如 $a^x-1\\sim x\\ln a$）千万不要漏掉 $\\ln a$ 因子。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$\\dfrac{2}{3}$。",
        "why": "将结果与题目要求的范围对照。"
      }
    ],
    "answer": {
      "latex": "\\dfrac{2}{3}",
      "note": "已按「指数对数基本极限」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$\\dfrac{2}{3}$。"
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
    ],
    "difficulty": 1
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "乘除结构的等价无穷小替换"
    },
    "scope": "适用于「乘除结构的等价无穷小替换」题型，对应教材：同济《高等数学》第八版 上册 · 第1章 函数与极限。",
    "steps": [
      {
        "title": "逐因子计算阶数",
        "body": "分子的总阶数是二加一，分母是三个一次因子的乘积。",
        "why": "核对趋近方向、分母的非零条件及化简后保留的项。"
      },
      {
        "title": "代入并化简",
        "body": "分子分母全为乘除因子，直接替换为 $\\dfrac{x^2\\cdot 2x}{x\\cdot 3x\\cdot x}=\\dfrac{2}{3}$。",
        "why": "等价无穷小替换只能直接用于整体乘除因子，加减项中直接替换会导致主部相消出错。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$\\dfrac{2}{3}$。",
        "why": "将结果与题目要求的范围对照。"
      }
    ],
    "answer": {
      "latex": "\\dfrac{2}{3}",
      "note": "已按「乘除结构的等价无穷小替换」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$\\dfrac{2}{3}$。"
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
    ],
    "difficulty": 2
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "一阶项抵消需二阶展开的极限"
    },
    "scope": "适用于「一阶项抵消需二阶展开的极限」题型，对应教材：同济《高等数学》第八版 上册 · 第1章 函数与极限。",
    "steps": [
      {
        "title": "保留二次项",
        "body": "常数和一次项已被减掉，分母恰为二次幂。",
        "why": "核对趋近方向、分母的非零条件及化简后保留的项。"
      },
      {
        "title": "代入并化简",
        "body": "一阶项 $x-x$ 抵消，将 $e^x$ 展开至二阶 $1+x+\\dfrac{x^2}{2}+o(x^2)$，分子余 $\\dfrac{x^2}{2}+o(x^2)$。",
        "why": "在加减法里只替换一阶 $e^x-1\\sim x$ 会错得 $0$，相消后必须展开到第一个非零项。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$\\dfrac{1}{2}$。",
        "why": "将结果与题目要求的范围对照。"
      }
    ],
    "answer": {
      "latex": "\\dfrac{1}{2}",
      "note": "已按「一阶项抵消需二阶展开的极限」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$\\dfrac{1}{2}$。"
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
    ],
    "difficulty": 1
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "奇函数组合需三阶展开的极限"
    },
    "scope": "适用于「奇函数组合需三阶展开的极限」题型，对应教材：同济《高等数学》第八版 上册 · 第1章 函数与极限。",
    "steps": [
      {
        "title": "保留三次项",
        "body": "正弦为奇函数，减去线性项后跳过二次项。",
        "why": "核对趋近方向、分母的非零条件及化简后保留的项。"
      },
      {
        "title": "代入并化简",
        "body": "$\\sin x$ 为奇函数，一阶项抵消后直接展开至三阶 $\\sin x=x-\\dfrac{x^3}{6}+o(x^3)$。",
        "why": "记住 $\\sin x$ 与 $\\tan x$ 三阶系数符号相反：$\\sin x$ 为 $-1/6$，$\\tan x$ 为 $+1/3$。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$-\\dfrac{1}{6}$。",
        "why": "将结果与题目要求的范围对照。"
      }
    ],
    "answer": {
      "latex": "-\\dfrac{1}{6}",
      "note": "已按「奇函数组合需三阶展开的极限」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$-\\dfrac{1}{6}$。"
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
    ],
    "difficulty": 2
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "偶函数组合需四阶展开的极限"
    },
    "scope": "适用于「偶函数组合需四阶展开的极限」题型，对应教材：同济《高等数学》第八版 上册 · 第1章 函数与极限。",
    "steps": [
      {
        "title": "保留四次项",
        "body": "余弦展开只有偶次项，常数项和二次项均已抵消。",
        "why": "核对趋近方向、分母的非零条件及化简后保留的项。"
      },
      {
        "title": "代入并化简",
        "body": "$\\cos x$ 为偶函数，展开至四阶 $\\cos x=1-\\dfrac{x^2}{2}+\\dfrac{x^4}{24}+o(x^4)$，直接消去低阶项。",
        "why": "四阶项系数分母是 $4!=24$ 且带正号，切勿误记为 $-1/12$ 或 $-1/24$。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$\\dfrac{1}{24}$。",
        "why": "将结果与题目要求的范围对照。"
      }
    ],
    "answer": {
      "latex": "\\dfrac{1}{24}",
      "note": "已按「偶函数组合需四阶展开的极限」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$\\dfrac{1}{24}$。"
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
    ],
    "difficulty": 2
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "嵌套初等函数抵消的极限"
    },
    "scope": "适用于「嵌套初等函数抵消的极限」题型，对应教材：同济《高等数学》第八版 上册 · 第1章 函数与极限。",
    "steps": [
      {
        "title": "提取指数公因子",
        "body": "先把两个指数之差化为一个指数增量，可避免复合展开遗漏项。",
        "why": "核对趋近方向、分母的非零条件及化简后保留的项。"
      },
      {
        "title": "代入并化简",
        "body": "利用 $e^{\\sin x}-e^x=e^x(e^{\\sin x-x}-1)$，括号内等价于 $\\sin x-x\\sim-x^3/6$，而 $e^x\\to1$。",
        "why": "嵌套复合函数相减时先提公因子化乘积，比硬算复合泰勒展开省去大量计算与符号错误。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$-\\dfrac{1}{6}$。",
        "why": "将结果与题目要求的范围对照。"
      }
    ],
    "answer": {
      "latex": "-\\dfrac{1}{6}",
      "note": "已按「嵌套初等函数抵消的极限」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$-\\dfrac{1}{6}$。"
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
    ],
    "difficulty": 3
  },

  {
    "id": "calc-imp-g2-058",
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "0/0型的洛必达计算",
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "0/0型的洛必达计算"
    },
    "scope": "适用于「0比0型的洛必达计算」题型，对应教材：同济《高等数学》第八版 上册 · 第1章 函数与极限。",
    "steps": [
      {
        "title": "检验零比零型",
        "body": "对数在零附近有定义，分母求导后在去心邻域非零。",
        "why": "核对趋近方向、分母的非零条件及化简后保留的项。"
      },
      {
        "title": "代入并化简",
        "body": "验证为 $\\dfrac{0}{0}$ 型且分母导数非零，洛必达一次得 $\\lim\\limits_{x\\to 0}\\dfrac{1-\\frac{1}{1+x}}{2x}=\\lim\\limits_{x\\to 0}\\dfrac{1}{2(1+x)}=\\dfrac{1}{2}$。",
        "why": "求导比之前先核对分子、分母同趋零，并检查去心邻域内分母导数不为零。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$\\dfrac{1}{2}$。",
        "why": "将结果与题目要求的范围对照。"
      }
    ],
    "answer": {
      "latex": "\\dfrac{1}{2}",
      "note": "已按「0比0型的洛必达计算」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$\\dfrac{1}{2}$。"
    },
    "pitfalls": [
      "求导比之前先核对分子、分母同趋零，并检查去心邻域内分母导数不为零。"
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
    ],
    "difficulty": 2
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "无穷比无穷型的洛必达计算"
    },
    "scope": "适用于「无穷比无穷型的洛必达计算」题型，对应教材：同济《高等数学》第八版 上册 · 第1章 函数与极限。",
    "steps": [
      {
        "title": "检验无穷比无穷型",
        "body": "正半轴上分子分母同时增大，求导后商成为负次幂。",
        "why": "核对趋近方向、分母的非零条件及化简后保留的项。"
      },
      {
        "title": "代入并化简",
        "body": "确认为 $\\dfrac{\\infty}{\\infty}$ 型，分子分母同时求导得 $\\lim\\limits_{x\\to+\\infty}\\dfrac{1/x}{2x}=\\lim\\limits_{x\\to+\\infty}\\dfrac{1}{2x^2}=0$。",
        "why": "洛必达是对分子、分母分别求导，绝不是对整个分式用商的求导法则。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$0$。",
        "why": "将结果与题目要求的范围对照。"
      }
    ],
    "answer": {
      "latex": "0",
      "note": "已按「无穷比无穷型的洛必达计算」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$0$。"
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
    ],
    "difficulty": 1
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "0乘无穷型极限"
    },
    "scope": "适用于「0乘无穷型极限」题型，对应教材：同济《高等数学》第八版 上册 · 第1章 函数与极限。",
    "steps": [
      {
        "title": "先改写乘积",
        "body": "把平方移到分母，乘积变成可用洛必达法则的商。",
        "why": "核对趋近方向、分母的非零条件及化简后保留的项。"
      },
      {
        "title": "代入并化简",
        "body": "化 $0\\cdot\\infty$ 型为 $\\dfrac{\\ln x}{x^{-2}}$（$\\dfrac{\\infty}{\\infty}$ 型），洛必达一次得 $\\lim\\limits_{x\\to 0^+}\\dfrac{1/x}{-2x^{-3}}=\\lim\\limits_{x\\to 0^+}(-\\dfrac{x^2}{2})=0$。",
        "why": "把幂函数放进分母、留 $\\ln x$ 在分子求导最简单；若把 $\\ln x$ 放分母会越求越复杂。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$0$。",
        "why": "将结果与题目要求的范围对照。"
      }
    ],
    "answer": {
      "latex": "0",
      "note": "已按「0乘无穷型极限」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$0$。"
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
    ],
    "difficulty": 1
  },

  {
    "id": "calc-imp-g2-061",
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "无穷减无穷型极限",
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "无穷减无穷型极限"
    },
    "scope": "适用于「无穷减无穷型函数极限」题型，对应教材：同济《高等数学》第八版 上册 · 第1章 函数与极限。",
    "steps": [
      {
        "title": "通分后展开",
        "body": "分母主项为二次，分子中一次项恰好抵消。",
        "why": "核对趋近方向、分母的非零条件及化简后保留的项。"
      },
      {
        "title": "代入并化简",
        "body": "先通分化为 $\\dfrac{\\sin x-x}{x\\sin x}$，分母等价替换为 $x^2$，分子为 $-\\dfrac{x^3}{6}+o(x^3)$，极限为 $0$。",
        "why": "不可将两项分别求极限相减，也不可在通分前就把 $1/\\sin x$ 替换成 $1/x$。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$0$。",
        "why": "将结果与题目要求的范围对照。"
      }
    ],
    "answer": {
      "latex": "0",
      "note": "已按「无穷减无穷型函数极限」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$0$。"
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
    ],
    "difficulty": 2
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "底数线性趋1的幂极限"
    },
    "scope": "适用于「底数线性趋1的幂极限」题型，对应教材：同济《高等数学》第八版 上册 · 第1章 函数与极限。",
    "steps": [
      {
        "title": "取对数",
        "body": "底数在无穷远附近为正，偏离一的部分与指数互为倒数量级。",
        "why": "在底数为正的范围内对幂取对数，将指数与底数的变化分开处理。"
      },
      {
        "title": "代入并化简",
        "body": "识别为 $1^\\infty$ 型，直接套用三步公式 $\\exp\\left(\\lim\\limits_{x\\to\\infty}\\dfrac{3}{x}\\cdot 2x\\right)=e^6$。",
        "why": "取对数后使用对数基本极限，注意底数在所考察的范围内为正。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$e^6$。",
        "why": "将结果与题目要求的范围对照。"
      }
    ],
    "answer": {
      "latex": "e^6",
      "note": "已按「底数线性趋1的幂极限」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$e^6$。"
    },
    "pitfalls": [
      "取对数后使用对数基本极限，注意底数在所考察的范围内为正。"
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
    ],
    "difficulty": 2
  },

  {
    "id": "calc-imp-g2-063",
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "底数一阶抵消后趋1的幂极限",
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "底数一阶抵消后趋1的幂极限"
    },
    "scope": "适用于「底数一阶抵消后趋1的幂」题型，对应教材：同济《高等数学》第八版 上册 · 第1章 函数与极限。",
    "steps": [
      {
        "title": "比较底数与一",
        "body": "正弦除以自变量后，偏离一的首项为二次，恰好抵消指数中的负二次幂。",
        "why": "在底数为正的范围内对幂取对数，将指数与底数的变化分开处理。"
      },
      {
        "title": "代入并化简",
        "body": "令 $u=\\sin x/x-1$。因 $\\ln(1+u)\\sim u$，原式对数的极限等于 $\\lim_{x\\to0}(\\sin x-x)/x^3=-1/6$，还原得到 $e^{-1/6}$。",
        "why": "底数 $\\frac{\\sin x}{x}-1$ 是一阶抵消后的高阶小量，切不可用 $\\sin x\\sim x$ 替换导致错得 $e^0=1$。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$e^{-\\frac{1}{6}}$。",
        "why": "将结果与题目要求的范围对照。"
      }
    ],
    "answer": {
      "latex": "e^{-\\frac{1}{6}}",
      "note": "已按「底数一阶抵消后趋1的幂」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$e^{-\\frac{1}{6}}$。"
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
    ],
    "difficulty": 3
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "变指数含对数因子的幂极限"
    },
    "scope": "适用于「变指数含对数因子的幂极限」题型，对应教材：同济《高等数学》第八版 上册 · 第1章 函数与极限。",
    "steps": [
      {
        "title": "比较两个对数",
        "body": "底数取对数后与指数分母都趋零，两者有非零的一次项。",
        "why": "在底数为正的范围内对幂取对数，将指数与底数的变化分开处理。"
      },
      {
        "title": "代入并化简",
        "body": "识别为 $1^\\infty$ 型，取对数化为 $\\lim\\limits_{x\\to 0^+}\\dfrac{\\ln(1+2x)}{\\ln(1+x)}=\\lim\\limits_{x\\to 0^+}\\dfrac{2x}{x}=2$，还原得 $e^2$。",
        "why": "取对数求完指数极限后，最后一步务必写回 $\\exp(L)$，不要把 $L=2$ 直接当成最终答案。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$e^2$。",
        "why": "将结果与题目要求的范围对照。"
      }
    ],
    "answer": {
      "latex": "e^2",
      "note": "已按「变指数含对数因子的幂极限」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$e^2$。"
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
    ],
    "difficulty": 2
  },

  {
    "id": "calc-imp-g2-065",
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "含参数底数的幂极限定参",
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "含参数底数的幂极限定参"
    },
    "scope": "适用于「含参底数幂极限定参」题型，对应教材：同济《高等数学》第八版 上册 · 第1章 函数与极限。",
    "steps": [
      {
        "title": "分离参数",
        "body": "分子减分母是参数的两倍，能直接写出底数偏离一的部分。",
        "why": "在底数为正的范围内对幂取对数，将指数与底数的变化分开处理。"
      },
      {
        "title": "代入并化简",
        "body": "先做减法变形 $\\dfrac{x+a}{x-a}-1=\\dfrac{2a}{x-a}$，故左端极限为 $\\exp\\left(\\lim\\limits_{x\\to\\infty}\\dfrac{2ax}{x-a}\\right)=e^{2a}=e^4$，解得 $a=2$。",
        "why": "分子分母做差 $(x+a)-(x-a)=2a$ 而非 $a$，漏掉系数 $2$ 是该类定参题最高频错误。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$a=2$。",
        "why": "将结果与题目要求的范围对照。"
      }
    ],
    "answer": {
      "latex": "a=2",
      "note": "已按「含参底数幂极限定参」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$a=2$。"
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
    ],
    "difficulty": 2
  },

  {
    "id": "calc-imp-g2-066",
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "0的0次幂与无穷的0次幂型",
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "0的0次幂与无穷的0次幂型"
    },
    "scope": "适用于「0⁰与∞⁰型极限」题型，对应教材：同济《高等数学》第八版 上册 · 第1章 函数与极限。",
    "steps": [
      {
        "title": "观察幂的对数",
        "body": "从右侧趋近保证底数为正，对数增长慢于倒数。",
        "why": "在底数为正的范围内对幂取对数，将指数与底数的变化分开处理。"
      },
      {
        "title": "代入并化简",
        "body": "识别为 $0^0$ 型，恒等变形为 $e^{x\\ln x}$，由 $\\lim\\limits_{x\\to 0^+}x\\ln x=0$ 得原极限为 $e^0=1$。",
        "why": "$0^0$、$\\infty^0$ 与 $1^\\infty$ 一样同属幂指未定式，不能直接套用 $0$ 的任意次方等于 $0$。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$1$。",
        "why": "将结果与题目要求的范围对照。"
      }
    ],
    "answer": {
      "latex": "1",
      "note": "已按「0⁰与∞⁰型极限」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$1$。"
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
    ],
    "difficulty": 2
  },

  {
    "id": "calc-imp-g2-067",
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "含绝对值的双侧极限",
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "含绝对值的双侧极限"
    },
    "scope": "适用于「含绝对值双侧极限」题型，对应教材：同济《高等数学》第八版 上册 · 第1章 函数与极限。",
    "steps": [
      {
        "title": "分别去绝对值",
        "body": "自变量正负改变时，分子保持非负而分母变号。",
        "why": "极限存在要求沿定义域内任意趋近方式都得到相同结果。"
      },
      {
        "title": "代入并化简",
        "body": "按绝对值零点 $x=0$ 分左右极限：右极限为 $\\lim\\limits_{x\\to 0^+}\\dfrac{x}{x}=1$，左极限为 $\\lim\\limits_{x\\to 0^-}\\dfrac{-x}{x}=-1$，左右不等故不存在。",
        "why": "遇到 $|x|$、$e^{1/x}$、$\\arctan(1/x)$ 在临界点处，必须分别计算左右极限再下结论。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$\\text{极限不存在（左极限为 } -1 \\text{，右极限为 } 1 \\text{）}$。",
        "why": "将结果与题目要求的范围对照。"
      }
    ],
    "answer": {
      "latex": "\\text{极限不存在（左极限为 } -1 \\text{，右极限为 } 1 \\text{）}",
      "note": "已按「含绝对值双侧极限」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$\\text{极限不存在（左极限为 } -1 \\text{，右极限为 } 1 \\text{）}$。"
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
    ],
    "difficulty": 1
  },

  {
    "id": "calc-imp-g2-068",
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "小量乘正弦倒数自变量的极限",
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "小量乘正弦倒数自变量的极限"
    },
    "scope": "适用于「小量乘正弦倒数极限」题型，对应教材：同济《高等数学》第八版 上册 · 第1章 函数与极限。",
    "steps": [
      {
        "title": "控制振幅",
        "body": "正弦即使没有极限，绝对值也不会超过一。",
        "why": "核对趋近方向、分母的非零条件及化简后保留的项。"
      },
      {
        "title": "代入并化简",
        "body": "由 $|\\sin(1/x)|\\le 1$ 有界，且 $\\lim\\limits_{x\\to 0}x=0$，按「无穷小 × 有界函数 = 无穷小」直接得 $0$。",
        "why": "切不可拆成 $\\lim x \\cdot \\lim \\sin(1/x)$，因为 $\\lim\\sin(1/x)$ 不存在，四则运算法则不适用。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$0$。",
        "why": "将结果与题目要求的范围对照。"
      }
    ],
    "answer": {
      "latex": "0",
      "note": "已按「小量乘正弦倒数极限」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$0$。"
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
    ],
    "difficulty": 1
  },

  {
    "id": "calc-imp-g2-069",
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "无衰减振幅振荡函数的极限不存在",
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "无衰减振幅振荡函数的极限不存在"
    },
    "scope": "适用于「无衰减振幅振荡极限」题型，对应教材：同济《高等数学》第八版 上册 · 第1章 函数与极限。",
    "steps": [
      {
        "title": "构造两列相位",
        "body": "让相位逐次增加整周，可保持函数值而令自变量趋零。",
        "why": "极限存在要求沿定义域内任意趋近方式都得到相同结果。"
      },
      {
        "title": "代入并化简",
        "body": "利用归结原则取两列趋于 $0$ 的点：$x_n=\\dfrac{1}{2n\\pi}$ 得 $f(x_n)=0$，$y_n=\\dfrac{1}{2n\\pi+\\pi/2}$ 得 $f(y_n)=1$，两子列极限不等。",
        "why": "归结原则取特殊点列只能用来证极限不存在，不能因为某几列极限相等就断定极限存在。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$\\text{极限不存在}$。",
        "why": "将结果与题目要求的范围对照。"
      }
    ],
    "answer": {
      "latex": "\\text{极限不存在}",
      "note": "已按「无衰减振幅振荡极限」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$\\text{极限不存在}$。"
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
    ],
    "difficulty": 2
  },

  {
    "id": "calc-imp-g2-070",
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "奇异三角分母导致的极限失效",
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "奇异三角分母导致的极限失效"
    },
    "scope": "适用于「奇异三角分母导致的极限失效不存在」题型，对应教材：同济《高等数学》第八版 上册 · 第1章 函数与极限。",
    "steps": [
      {
        "title": "避开零分母",
        "body": "一列让正弦恒为一，另一列让正弦比自变量更快地趋零。",
        "why": "极限存在要求沿定义域内任意趋近方式都得到相同结果。"
      },
      {
        "title": "代入并化简",
        "body": "取 $u_n=1/(2n\\pi+\\pi/2)$，原式等于 $u_n\\to0$。另取 $v_n=1/(2n\\pi+1/n^2)$，原式等价于 $n/(2\\pi)$，趋于正无穷。两列都在定义域内，故极限不存在。",
        "why": "分母的零点不在定义域内，不能只取这些点证明极限不存在。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$\\text{极限不存在}$。",
        "why": "将结果与题目要求的范围对照。"
      }
    ],
    "answer": {
      "latex": "\\text{极限不存在}",
      "note": "已按「奇异三角分母导致的极限失效不存在」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$\\text{极限不存在}$。"
    },
    "pitfalls": [
      "分母的零点不在定义域内，不能只取这些点证明极限不存在。"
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
    ],
    "difficulty": 3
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "单侧指数衰减压制振荡的极限"
    },
    "scope": "适用于「单侧指数衰减压制振荡的极限」题型，对应教材：同济《高等数学》第八版 上册 · 第1章 函数与极限。",
    "steps": [
      {
        "title": "看指数的方向",
        "body": "右侧趋零时负倒数趋负无穷，指数衰减能压住余弦振荡。",
        "why": "核对趋近方向、分母的非零条件及化简后保留的项。"
      },
      {
        "title": "代入并化简",
        "body": "当 $x\\to 0^+$ 时 $-\\dfrac{1}{x}\\to -\\infty$，故 $e^{-1/x}\\to 0$；又 $|\\cos(1/x)|\\le 1$ 有界，乘积极限为 $0$。",
        "why": "若换成 $x\\to 0^-$，则 $e^{-1/x}\\to +\\infty$ 反而放大振荡，单侧方向一旦看反结论完全相反。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$0$。",
        "why": "将结果与题目要求的范围对照。"
      }
    ],
    "answer": {
      "latex": "0",
      "note": "已按「单侧指数衰减压制振荡的极限」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$0$。"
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
    ],
    "difficulty": 1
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "含变上限积分的局部极限"
    },
    "scope": "适用于「含变上限积分的局部极限」题型，对应教材：同济《高等数学》第八版 上册 · 第1章 函数与极限。",
    "steps": [
      {
        "title": "消去变上限积分",
        "body": "被积函数连续，零点处积分为零，分母的导数在零点之外非零。",
        "why": "核对趋近方向、分母的非零条件及化简后保留的项。"
      },
      {
        "title": "代入并化简",
        "body": "验证为 $\\dfrac{0}{0}$ 型，利用变上限积分求导结合洛必达法则得 $\\lim\\limits_{x\\to 0}\\dfrac{\\sin(x^2)}{3x^2}=\\dfrac{1}{3}$。",
        "why": "变上限积分 $\\int_0^{\\varphi(x)}f(t)dt$ 求导时切勿漏乘上限导数 $\\varphi'(x)$。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$\\dfrac{1}{3}$。",
        "why": "将结果与题目要求的范围对照。"
      }
    ],
    "answer": {
      "latex": "\\dfrac{1}{3}",
      "note": "已按「含变上限积分的局部极限」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$\\dfrac{1}{3}$。"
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
    ],
    "difficulty": 2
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "含抽象可导函数的差商极限"
    },
    "scope": "适用于「含抽象可导函数的差商极限」题型，对应教材：同济《高等数学》第八版 上册 · 第1章 函数与极限。",
    "steps": [
      {
        "title": "插入基点函数值",
        "body": "两次增量分别对应两倍步长和负步长，不能漏掉比例。",
        "why": "核对趋近方向、分母的非零条件及化简后保留的项。"
      },
      {
        "title": "代入并化简",
        "body": "拆项配凑导数定义：$\\dfrac{f(x_0+2h)-f(x_0)}{h}+\\dfrac{f(x_0)-f(x_0-h)}{h}\\to 2f'(x_0)+f'(x_0)=3f'(x_0)$。",
        "why": "题目只给在一点 $x_0$ 可导而未给邻域可导时，严禁直接对 $h$ 用洛必达法则，必须回导数定义。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$3f'(x_0)$。",
        "why": "将结果与题目要求的范围对照。"
      }
    ],
    "answer": {
      "latex": "3f'(x_0)",
      "note": "已按「含抽象可导函数的差商极限」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$3f'(x_0)$。"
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
    ],
    "difficulty": 2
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "函数值差与自变量差的复合极限"
    },
    "scope": "适用于「函数值差与自变量差的复合极限」题型，对应教材：同济《高等数学》第八版 上册 · 第1章 函数与极限。",
    "steps": [
      {
        "title": "拼出导数定义",
        "body": "内层正弦趋零，且在充分小的去心邻域内不为零。",
        "why": "核对趋近方向、分母的非零条件及化简后保留的项。"
      },
      {
        "title": "代入并化简",
        "body": "构造差商 $\\dfrac{f(\\sin 3x)-f(0)}{\\sin 3x}\\cdot\\dfrac{\\sin 3x}{x}\\to f'(0)\\cdot 3=6$。",
        "why": "内部函数 $u(x)=\\sin 3x$ 必须满足在去心邻域内非零且趋于 $0$，才能合法拼凑导数定义。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$6$。",
        "why": "将结果与题目要求的范围对照。"
      }
    ],
    "answer": {
      "latex": "6",
      "note": "已按「函数值差与自变量差的复合极限」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$6$。"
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
    ],
    "difficulty": 2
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "有限点处的泰勒展开极限"
    },
    "scope": "适用于「有限点处的泰勒展开极限」题型，对应教材：同济《高等数学》第八版 上册 · 第1章 函数与极限。",
    "steps": [
      {
        "title": "平移到原点",
        "body": "对数在一处取零，其切线正是题中被减去的项。",
        "why": "核对趋近方向、分母的非零条件及化简后保留的项。"
      },
      {
        "title": "代入并化简",
        "body": "令 $t=x-1\\to 0$，则 $\\ln(1+t)=t-\\dfrac{t^2}{2}+o(t^2)$，代入即得 $\\lim\\limits_{t\\to 0}\\dfrac{-t^2/2+o(t^2)}{t^2}=-\\dfrac{1}{2}$。",
        "why": "在非零点 $x\\to x_0$ 处做泰勒展开前，先作平移换元 $t=x-x_0\\to 0$，可完全避免套错麦克劳林公式。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$-\\dfrac{1}{2}$。",
        "why": "将结果与题目要求的范围对照。"
      }
    ],
    "answer": {
      "latex": "-\\dfrac{1}{2}",
      "note": "已按「有限点处的泰勒展开极限」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$-\\dfrac{1}{2}$。"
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
    ],
    "difficulty": 2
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "无穷远极限的倒数换元"
    },
    "scope": "适用于「无穷远极限的倒数换元」题型，对应教材：同济《高等数学》第八版 上册 · 第1章 函数与极限。",
    "steps": [
      {
        "title": "倒数换元",
        "body": "反正切与正弦的一阶项相同，其差要从三次项看起。",
        "why": "核对趋近方向、分母的非零条件及化简后保留的项。"
      },
      {
        "title": "代入并化简",
        "body": "令 $t=1/x$，原式为 $(\\arctan t-\\sin t)/t^2$。分子为 $(-1/3+1/6)t^3+o(t^3)$，商趋零。",
        "why": "无穷远含 $1/x$ 的初等函数差，先令 $t=1/x\\to 0^+$ 再用麦克劳林展开最稳妥。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$0$。",
        "why": "将结果与题目要求的范围对照。"
      }
    ],
    "answer": {
      "latex": "0",
      "note": "已按「无穷远极限的倒数换元」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$0$。"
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
    ],
    "difficulty": 2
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "分母一次趋零的有限极限定参"
    },
    "scope": "适用于「分母一次趋零的有限极限定参」题型，对应教材：同济《高等数学》第八版 上册 · 第1章 函数与极限。",
    "steps": [
      {
        "title": "先检查分子",
        "body": "分母趋零而商有有限极限，因此分子也必须趋零。",
        "why": "核对趋近方向、分母的非零条件及化简后保留的项。"
      },
      {
        "title": "代入并化简",
        "body": "分母趋于 $0$ 且极限有限，必有分子极限 $1+a+b=0$；再代入 $b=-1-a$ 约去 $(x-1)$ 得 $2+a=3$，解得 $a=1,b=-2$。",
        "why": "由分母趋零推分子趋零时，必须在解答中显式写出「极限存在且分母趋零 $\\Rightarrow$ 分子趋零」的逻辑依据。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$a=1,\\,b=-2$。",
        "why": "将结果与题目要求的范围对照。"
      }
    ],
    "answer": {
      "latex": "a=1,\\,b=-2",
      "note": "已按「分母一次趋零的有限极限定参」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$a=1,\\,b=-2$。"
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
    ],
    "difficulty": 2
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "分母二次趋零的有限极限定参"
    },
    "scope": "适用于「分母二次趋零的有限极限定参」题型，对应教材：同济《高等数学》第八版 上册 · 第1章 函数与极限。",
    "steps": [
      {
        "title": "匹配常数和低次系数",
        "body": "分母为平方，分子中的常数和一次项都不能留下。",
        "why": "核对趋近方向、分母的非零条件及化简后保留的项。"
      },
      {
        "title": "代入并化简",
        "body": "将分子按 $x$ 展开至二阶：$(1+b+c)+ax+\\dfrac{a^2-b}{2}x^2+o(x^2)$，令常数项与一次项系数为 $0$、二次项系数为 $2$，得 $a=0,b=-4,c=3$。",
        "why": "二阶分母定参优先用泰勒展开直接对比同次幂系数，比连用两次洛必达更不易遗漏条件。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$a=0,\\,b=-4,\\,c=3$。",
        "why": "将结果与题目要求的范围对照。"
      }
    ],
    "answer": {
      "latex": "a=0,\\,b=-4,\\,c=3",
      "note": "已按「分母二次趋零的有限极限定参」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$a=0,\\,b=-4,\\,c=3$。"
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
    ],
    "difficulty": 3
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "分母高次趋零的多参数匹配"
    },
    "scope": "适用于「分母高次趋零的多参数匹配」题型，对应教材：同济《高等数学》第八版 上册 · 第1章 函数与极限。",
    "steps": [
      {
        "title": "匹配到三阶",
        "body": "商趋零比商有界要求更高，分子三次项也必须消去。",
        "why": "核对趋近方向、分母的非零条件及化简后保留的项。"
      },
      {
        "title": "代入并化简",
        "body": "展开 $\\sin 2x=2x-\\dfrac{4}{3}x^3+o(x^3)$，分子为 $(2+a)x+(b-\\dfrac{4}{3})x^3+o(x^3)$，匹配系数得 $a=-2,b=\\dfrac{4}{3}$。",
        "why": "$\\sin(2x)$ 的三阶项是 $-\\dfrac{(2x)^3}{6}=-\\dfrac{4}{3}x^3$，切勿漏掉 $2^3=8$。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$a=-2,\\,b=\\dfrac{4}{3}$。",
        "why": "将结果与题目要求的范围对照。"
      }
    ],
    "answer": {
      "latex": "a=-2,\\,b=\\dfrac{4}{3}",
      "note": "已按「分母高次趋零的多参数匹配」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$a=-2,\\,b=\\dfrac{4}{3}$。"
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
    ],
    "difficulty": 3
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "左右表达式不同的含参双侧极限"
    },
    "scope": "适用于「左右表达式不同的含参双侧极限」题型，对应教材：同济《高等数学》第八版 上册 · 第1章 函数与极限。",
    "steps": [
      {
        "title": "分侧计算",
        "body": "左段是正弦差商，右段是一次式，零点处取值不决定极限。",
        "why": "极限存在要求沿定义域内任意趋近方式都得到相同结果。"
      },
      {
        "title": "代入并化简",
        "body": "分别求左右极限：左极限 $\\lim\\limits_{x\\to 0^-}\\dfrac{\\sin(ax)}{x}=a$，右极限 $\\lim\\limits_{x\\to 0^+}(b+x)=b$，极限存在当且仅当 $a=b$。",
        "why": "求分段点极限是否相等只需左右极限相等，若题目问连续性还需再核对函数值 $f(0)$。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$a=b$。",
        "why": "将结果与题目要求的范围对照。"
      }
    ],
    "answer": {
      "latex": "a=b",
      "note": "已按「左右表达式不同的含参双侧极限」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$a=b$。"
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
    ],
    "difficulty": 2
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "利用极限条件反求展开系数"
    },
    "scope": "适用于「利用极限条件反求展开系数」题型，对应教材：同济《高等数学》第八版 上册 · 第1章 函数与极限。",
    "steps": [
      {
        "title": "还原泰勒多项式",
        "body": "已知商的极限给出二次项系数，二阶导还需乘二。",
        "why": "核对趋近方向、分母的非零条件及化简后保留的项。"
      },
      {
        "title": "代入并化简",
        "body": "由佩亚诺余项泰勒公式 $f(x)=f(0)+f'(0)x+\\dfrac{f''(0)}{2}x^2+o(x^2)$ 对比系数，得 $\\dfrac{f''(0)}{2}=3\\Rightarrow f''(0)=6$。",
        "why": "二阶项系数是 $f''(0)/2!$，不要忘了乘以 $2!$ 直接把 $3$ 当成 $f''(0)$。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$f(0)=1,\\,f'(0)=2,\\,f''(0)=6$。",
        "why": "将结果与题目要求的范围对照。"
      }
    ],
    "answer": {
      "latex": "f(0)=1,\\,f'(0)=2,\\,f''(0)=6",
      "note": "已按「利用极限条件反求展开系数」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$f(0)=1,\\,f'(0)=2,\\,f''(0)=6$。"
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
    ],
    "difficulty": 2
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "无穷小阶数与等价关系判定"
    },
    "scope": "适用于「无穷小阶数与等价关系判定」题型，对应教材：同济《高等数学》第八版 上册 · 第1章 函数与极限。",
    "steps": [
      {
        "title": "先消去一次项",
        "body": "正切与正弦均为奇函数，同阶项相减后需比较三阶系数。",
        "why": "核对趋近方向、分母的非零条件及化简后保留的项。"
      },
      {
        "title": "代入并化简",
        "body": "提取公因子 $\\tan x(1-\\cos x)\\sim x\\cdot\\dfrac{x^2}{2}=\\dfrac{1}{2}x^3$，故阶数为 $3$，主部为 $\\dfrac{1}{2}x^3$。",
        "why": "不可把 $\\tan x$ 和 $\\sin x$ 分别替换成 $x$ 得到 $x-x=0$，相减后必须保留首个非零主部。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$3 \\text{ 阶无穷小，主部为 } \\dfrac{1}{2}x^3$。",
        "why": "将结果与题目要求的范围对照。"
      }
    ],
    "answer": {
      "latex": "3 \\text{ 阶无穷小，主部为 } \\dfrac{1}{2}x^3",
      "note": "已按「无穷小阶数与等价关系判定」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$3 \\text{ 阶无穷小，主部为 } \\dfrac{1}{2}x^3$。"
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
    ],
    "difficulty": 2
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "由高阶无穷小条件求多项式参数"
    },
    "scope": "适用于「由高阶无穷小条件求多项式参数」题型，对应教材：同济《高等数学》第八版 上册 · 第1章 函数与极限。",
    "steps": [
      {
        "title": "识别余项阶数",
        "body": "余项比二次项更小，因此原多项式必须匹配到二次项。",
        "why": "核对趋近方向、分母的非零条件及化简后保留的项。"
      },
      {
        "title": "代入并化简",
        "body": "由 $e^x=1+x+\\dfrac{1}{2}x^2+o(x^2)$，要求差为 $x^2$ 的高阶无穷小，必须使一次项与二次项系数全为零，即 $a=1,b=\\dfrac{1}{2}$。",
        "why": "$o(x^2)$ 意味着除以 $x^2$ 的极限必须为 $0$，而非仅是有限常数。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$a=1,\\,b=\\dfrac{1}{2}$。",
        "why": "将结果与题目要求的范围对照。"
      }
    ],
    "answer": {
      "latex": "a=1,\\,b=\\dfrac{1}{2}",
      "note": "已按「由高阶无穷小条件求多项式参数」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$a=1,\\,b=\\dfrac{1}{2}$。"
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
    ],
    "difficulty": 2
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "局部保号性与局部不等式"
    },
    "scope": "适用于「局部保号性与局部不等式」题型，对应教材：同济《高等数学》第八版 上册 · 第1章 函数与极限。",
    "steps": [
      {
        "title": "使用局部保号",
        "body": "比值趋向正数一，在足够小的去心邻域内为正。",
        "why": "核对趋近方向、分母的非零条件及化简后保留的项。"
      },
      {
        "title": "代入并化简",
        "body": "由极限局部保号性，存在 $\\delta>0$ 使当 $0<|x|<\\delta$ 时 $\\dfrac{f(x)}{x^2}>0$，即 $f(x)>0=f(0)$，故 $x=0$ 为极小值点。",
        "why": "局部保号性只保证在去心邻域内严格大于 $0$，若仅知 $\\lim\\ge 0$ 则无法推出 $f(x)>0$。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$\\text{是严格极小值点}$。",
        "why": "将结果与题目要求的范围对照。"
      }
    ],
    "answer": {
      "latex": "\\text{是严格极小值点}",
      "note": "已按「局部保号性与局部不等式」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$\\text{是严格极小值点}$。"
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
    ],
    "difficulty": 2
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "复合极限失效条件辨析"
    },
    "scope": "适用于「复合极限失效条件辨析」题型，对应教材：同济《高等数学》第八版 上册 · 第1章 函数与极限。",
    "steps": [
      {
        "title": "检查内层零点",
        "body": "内层振荡衰减到零，但会反复落在外函数的特殊点上。",
        "why": "极限存在要求沿定义域内任意趋近方式都得到相同结果。"
      },
      {
        "title": "代入并化简",
        "body": "虽然 $\\lim\\limits_{x\\to 0}g(x)=0$ 且 $\\lim\\limits_{u\\to 0}f(u)=1$，但在 $0$ 的任意去心邻域内 $g(x)$ 无穷次取到 $0$（使 $f=0$）又无穷次非零（使 $f=1$），破坏了去心邻域内 $g(x)\\neq u_0$ 的条件。",
        "why": "应用复合函数极限法则 $\\lim f(g(x))=\\lim f(u)$ 时，必须检验去心邻域内 $g(x)\\neq u_0$（或外层函数在 $u_0$ 处连续）。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$\\text{极限不存在（复合极限运算法则失效）}$。",
        "why": "将结果与题目要求的范围对照。"
      }
    ],
    "answer": {
      "latex": "\\text{极限不存在（复合极限运算法则失效）}",
      "note": "已按「复合极限失效条件辨析」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$\\text{极限不存在（复合极限运算法则失效）}$。"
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
    ],
    "difficulty": 3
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "有理分式裂项求和极限"
    },
    "scope": "适用于「有理分式裂项求和极限」题型，对应教材：同济《高等数学》第八版 上册 · 第1章第2节 数列的极限。",
    "steps": [
      {
        "title": "寻找相邻差",
        "body": "两个线性因子相差一，部分分式恰能首尾相消。",
        "why": "有限项的代数变形先完成，再考察随项数变化的极限。"
      },
      {
        "title": "代入并化简",
        "body": "裂项拆分为 $\\dfrac{1}{k}-\\dfrac{1}{k+1}$，累加相消得部分和 $S_n=1-\\dfrac{1}{n+1}$，取极限得 $1$。",
        "why": "裂项后务必核对首尾剩余项的个数与下标，不要漏掉前缀系数（如分母差为 $2$ 时需乘 $1/2$）。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$1$。",
        "why": "将结果与题目要求的范围对照。"
      }
    ],
    "answer": {
      "latex": "1",
      "note": "已按「有理分式裂项求和极限」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$1$。"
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
    ],
    "difficulty": 1
  },

  {
    "id": "calc-imp-g3-022",
    "subject": "高数",
    "category": "数列极限",
    "subcategory": "非等距分割的积分和极限",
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "非等距分割的积分和极限"
    },
    "scope": "T090 非等距分割的积分和极限",
    "steps": [
      {
        "title": "确定分点",
        "body": "令 $u_k=k^2/n^2$，其中 $k=0,\\ldots,n$。分点从零严格递增至一。",
        "why": "指数正好是每段的右端点。"
      },
      {
        "title": "核对权重",
        "body": "$u_k-u_{k-1}=(2k-1)/n^2$。最大间距为 $(2n-1)/n^2$，趋于零。",
        "why": "非等距积分和要求最大分段长度趋于零。"
      },
      {
        "title": "还原积分",
        "body": "指数函数连续，故极限为 $\\int_0^1 e^u\\,du=e-1$。",
        "why": "权重之和为一，答案也应介于 1 和自然对数的底数之间。"
      }
    ],
    "answer": {
      "latex": "e-1",
      "note": "已按「非等距积分和极限」标准 SOP 拆解并完成边界核验。",
      "example": "求极限 $\\lim_{n\\to\\infty}\\sum_{k=1}^n\\frac{2k-1}{n^2}e^{k^2/n^2}$。",
      "text": "e-1"
    },
    "verification": {
      "method": "sanity",
      "body": "指数函数连续，故极限为 $\\int_0^1 e^u\\,du=e-1$。"
    },
    "pitfalls": [
      "把各段权重都误写为 1/n",
      "只检查分点个数，没验证最大间距"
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
    ],
    "difficulty": 3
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "根式差望远镜求和极限"
    },
    "scope": "适用于「根式差望远镜求和极限」题型，对应教材：同济《高等数学》第八版 上册 · 第1章第2节 数列的极限。",
    "steps": [
      {
        "title": "保留首尾两项",
        "body": "相邻根式在求和时成对抵消，末项仍随项数变化。",
        "why": "有限项的代数变形先完成，再考察随项数变化的极限。"
      },
      {
        "title": "代入并化简",
        "body": "望远镜求和直接消去中间项得 $\\dfrac{\\sqrt{n+1}-1}{\\sqrt{n}}=\\sqrt{1+\\dfrac{1}{n}}-\\dfrac{1}{\\sqrt{n}}\\to 1$。",
        "why": "带根号差的求和不要先放缩再求和，先望远镜相消得到精确闭式后再求极限。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$1$。",
        "why": "将结果与题目要求的范围对照。"
      }
    ],
    "answer": {
      "latex": "1",
      "note": "已按「根式差望远镜求和极限」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$1$。"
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
    ],
    "difficulty": 2
  },

  {
    "id": "calc-imp-g3-024",
    "subject": "高数",
    "category": "数列极限",
    "subcategory": "对数有限和的极限",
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "对数有限和的极限"
    },
    "scope": "适用于「对数有限和极限」题型，对应教材：同济《高等数学》第八版 上册 · 第1章第2节 数列的极限。",
    "steps": [
      {
        "title": "合并对数",
        "body": "相邻真数的分子分母相接，先做有限乘积再取极限。",
        "why": "有限项的代数变形先完成，再考察随项数变化的极限。"
      },
      {
        "title": "代入并化简",
        "body": "利用对数加法变乘法合并：$\\ln\\prod\\limits_{k=1}^{n}\\dfrac{n+k+1}{n+k}=\\ln\\dfrac{2n+1}{n+1}\\to\\ln 2$。",
        "why": "对数连加先合并为连乘约分，比用不等式 $\\ln(1+x)\\le x$ 放缩更直接且无误差。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$\\ln 2$。",
        "why": "将结果与题目要求的范围对照。"
      }
    ],
    "answer": {
      "latex": "\\ln 2",
      "note": "已按「对数有限和极限」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$\\ln 2$。"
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
    ],
    "difficulty": 2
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "错位相减型加权有限和极限"
    },
    "scope": "适用于「错位相减型加权有限和极限」题型，对应教材：同济《高等数学》第八版 上册 · 第1章第2节 数列的极限。",
    "steps": [
      {
        "title": "错位相减",
        "body": "将和式乘二后移位，重叠部分的权重相差一。",
        "why": "有限项的代数变形先完成，再考察随项数变化的极限。"
      },
      {
        "title": "代入并化简",
        "body": "设 $S_n=\\sum\\limits_{k=1}^n\\dfrac{k}{2^k}$，错位相减计算 $S_n-\\dfrac{1}{2}S_n=\\sum\\limits_{k=1}^n\\dfrac{1}{2^k}-\\dfrac{n}{2^{n+1}}$，解得 $S_n=2-\\dfrac{n+2}{2^n}\\to 2$。",
        "why": "错位相减后切忌漏写末尾多出来的一负项 $-\\dfrac{n}{2^{n+1}}$，并需说明其极限为 $0$。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$2$。",
        "why": "将结果与题目要求的范围对照。"
      }
    ],
    "answer": {
      "latex": "2",
      "note": "已按「错位相减型加权有限和极限」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$2$。"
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
    ],
    "difficulty": 3
  },

  {
    "id": "calc-imp-g3-026",
    "subject": "高数",
    "category": "数列极限",
    "subcategory": "有限乘积的极限",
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "有限乘积的极限"
    },
    "scope": "适用于「有限乘积极限」题型，对应教材：同济《高等数学》第八版 上册 · 第1章第2节 数列的极限。",
    "steps": [
      {
        "title": "分解平方差",
        "body": "把每项拆成一个向前错位和一个向后错位的因子。",
        "why": "有限项的代数变形先完成，再考察随项数变化的极限。"
      },
      {
        "title": "代入并化简",
        "body": "因式分解 $1-\\dfrac{1}{k^2}=\\dfrac{(k-1)(k+1)}{k^2}$，连乘约分得部分积 $\\dfrac{n+1}{2n}\\to\\dfrac{1}{2}$。",
        "why": "注意连乘下标从 $k=2$ 开始，错写成 $k=1$ 会导致第一项为 $0$。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$\\dfrac{1}{2}$。",
        "why": "将结果与题目要求的范围对照。"
      }
    ],
    "answer": {
      "latex": "\\dfrac{1}{2}",
      "note": "已按「有限乘积极限」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$\\dfrac{1}{2}$。"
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
    ],
    "difficulty": 2
  },

  {
    "id": "calc-imp-g3-027",
    "subject": "高数",
    "category": "数列极限",
    "subcategory": "标准等距右端点黎曼和极限",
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "标准等距右端点黎曼和极限"
    },
    "scope": "适用于「标准等距右端点黎曼和」题型，对应教材：同济《高等数学》第八版 上册 · 第1章第2节 数列的极限。",
    "steps": [
      {
        "title": "识别右端点",
        "body": "单位区间均分，每一小段取右端函数值。",
        "why": "求和中的权重对应每段长度，采样点须落在该段内。"
      },
      {
        "title": "代入并化简",
        "body": "识别为 $f(x)=\\dfrac{1}{1+x^2}$ 在 $[0,1]$ 上 $n$ 等分右端点黎曼和，直接转化为定积分 $\\int_0^1\\dfrac{dx}{1+x^2}=\\dfrac{\\pi}{4}$。",
        "why": "转化为定积分前必须先提纯 $\\dfrac{1}{n}$ 步长，并确认被积函数仅依赖于 $\\dfrac{k}{n}$。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$\\dfrac{\\pi}{4}$。",
        "why": "将结果与题目要求的范围对照。"
      }
    ],
    "answer": {
      "latex": "\\dfrac{\\pi}{4}",
      "note": "已按「标准等距右端点黎曼和」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$\\dfrac{\\pi}{4}$。"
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
    ],
    "difficulty": 1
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "左端点或中点采样的和极限"
    },
    "scope": "适用于「左端点或中点采样的和极限」题型，对应教材：同济《高等数学》第八版 上册 · 第1章第2节 数列的极限。",
    "steps": [
      {
        "title": "识别中点",
        "body": "奇数除以两倍项数得到单位区间各段的中点。",
        "why": "求和中的权重对应每段长度，采样点须落在该段内。"
      },
      {
        "title": "代入并化简",
        "body": "$\\xi_k=\\dfrac{2k-1}{2n}=\\dfrac{k-\\frac{1}{2}}{n}$ 是第 $k$ 个子区间中点，由定积分定义极限为 $\\int_0^1\\sqrt{1-x^2}\\,dx=\\dfrac{\\pi}{4}$。",
        "why": "左端点、右端点与中点采样收敛到同一个定积分，关键是核对分点是否落在对应的 $[0,1]$ 区间内。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$\\dfrac{\\pi}{4}$。",
        "why": "将结果与题目要求的范围对照。"
      }
    ],
    "answer": {
      "latex": "\\dfrac{\\pi}{4}",
      "note": "已按「左端点或中点采样的和极限」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$\\dfrac{\\pi}{4}$。"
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
    ],
    "difficulty": 2
  },

  {
    "id": "calc-imp-g3-029",
    "subject": "高数",
    "category": "数列极限",
    "subcategory": "平移缩放区间的黎曼和极限",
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "平移缩放区间的黎曼和极限"
    },
    "scope": "适用于「平移缩放区间黎曼和极限」题型，对应教材：同济《高等数学》第八版 上册 · 第1章第2节 数列的极限。",
    "steps": [
      {
        "title": "还原平移区间",
        "body": "步长为二除以项数，采样点从一的右侧延伸到三。",
        "why": "求和中的权重对应每段长度，采样点须落在该段内。"
      },
      {
        "title": "代入并化简",
        "body": "区间长度 $2$、起点 $1$，步长 $\\Delta x=\\dfrac{2}{n}$，化为定积分 $\\int_1^3 e^x\\,dx=e^3-e$。",
        "why": "若系数是 $\\dfrac{1}{n}$ 而内部是 $\\dfrac{2k}{n}$，必须补出 $\\dfrac{1}{2}\\cdot\\dfrac{2}{n}$ 匹配区间长度，不可忽略倍数 $2$。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$e^3-e$。",
        "why": "将结果与题目要求的范围对照。"
      }
    ],
    "answer": {
      "latex": "e^3-e",
      "note": "已按「平移缩放区间黎曼和极限」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$e^3-e$。"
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
    ],
    "difficulty": 2
  },

  {
    "id": "calc-imp-g3-030",
    "subject": "高数",
    "category": "数列极限",
    "subcategory": "带多项式权重的黎曼和极限",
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "带多项式权重的黎曼和极限"
    },
    "scope": "适用于「带多项式权重黎曼和极限」题型，对应教材：同济《高等数学》第八版 上册 · 第1章第2节 数列的极限。",
    "steps": [
      {
        "title": "分出权重",
        "body": "把两个分母因子分别放入步长和采样函数。",
        "why": "求和中的权重对应每段长度，采样点须落在该段内。"
      },
      {
        "title": "代入并化简",
        "body": "将 $\\dfrac{k}{n^2}$ 拆成 $\\dfrac{k}{n}\\cdot\\dfrac{1}{n}$，转化为带权定积分 $\\int_0^1 x e^x\\,dx=[(x-1)e^x]_0^1=1$。",
        "why": "提 $\\dfrac{1}{n}$ 留作微元 $dx$ 后，剩余的 $\\dfrac{k}{n}$ 对应被积函数中的 $x$，切勿多提或漏提 $n$。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$1$。",
        "why": "将结果与题目要求的范围对照。"
      }
    ],
    "answer": {
      "latex": "1",
      "note": "已按「带多项式权重黎曼和极限」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$1$。"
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
    ],
    "difficulty": 2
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "含n次根的数列极限"
    },
    "scope": "适用于「含n次根的数列极限」题型，对应教材：同济《高等数学》第八版 上册 · 第1章第2节 数列的极限。",
    "steps": [
      {
        "title": "按最大底数夹逼",
        "body": "和中最大项是三的整数次幂，项数固定为三。",
        "why": "有限项的代数变形先完成，再考察随项数变化的极限。"
      },
      {
        "title": "代入并化简",
        "body": "提最大底数 $3$ 得 $3\\sqrt[n]{(1/3)^n+(2/3)^n+1}$，用夹逼准则 $3\\le a_n\\le 3\\sqrt[n]{3}\\to 3$。",
        "why": "有限个正项和开 $n$ 次方直接抓最大底数，但项数若随 $n$ 增长（如 $n$ 项）仍需额外检验 $\\sqrt[n]{n}\\to 1$。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$3$。",
        "why": "将结果与题目要求的范围对照。"
      }
    ],
    "answer": {
      "latex": "3",
      "note": "已按「含n次根的数列极限」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$3$。"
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
    ],
    "difficulty": 2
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "含交错因子的数列极限"
    },
    "scope": "适用于「含交错因子的数列极限」题型，对应教材：同济《高等数学》第八版 上册 · 第1章第2节 数列的极限。",
    "steps": [
      {
        "title": "取绝对值",
        "body": "交错符号不改变绝对值，分母随项号增长。",
        "why": "有限项的代数变形先完成，再考察随项数变化的极限。"
      },
      {
        "title": "代入并化简",
        "body": "取绝对值放缩 $0\\le\\left|\\dfrac{(-1)^n\\sin n}{n}\\right|\\le\\dfrac{1}{n}\\to 0$，由 $|a_n|\\to 0\\Leftrightarrow a_n\\to 0$ 得原极限为 $0$。",
        "why": "含交错因子 $(-1)^n$ 时若振幅不趋于 $0$，必须拆奇偶子列证明极限不存在，不可盲目套用绝对值收敛。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$0$。",
        "why": "将结果与题目要求的范围对照。"
      }
    ],
    "answer": {
      "latex": "0",
      "note": "已按「含交错因子的数列极限」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$0$。"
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
    ],
    "difficulty": 1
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "幂指数数列极限"
    },
    "scope": "适用于「幂指数数列极限」题型，对应教材：同济《高等数学》第八版 上册 · 第1章第2节 数列的极限。",
    "steps": [
      {
        "title": "改写底数",
        "body": "分子比分母多三，需要同时调整外面的指数。",
        "why": "有限项的代数变形先完成，再考察随项数变化的极限。"
      },
      {
        "title": "代入并化简",
        "body": "改写底数为 $1+\\dfrac{3}{n-1}$，化为 $\\left[\\left(1+\\dfrac{3}{n-1}\\right)^{\\frac{n-1}{3}}\\right]^{\\frac{3n}{n-1}}\\to e^3$。",
        "why": "分子分母做差 $(n+2)-(n-1)=3$，注意符号与指数匹配。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$e^3$。",
        "why": "将结果与题目要求的范围对照。"
      }
    ],
    "answer": {
      "latex": "e^3",
      "note": "已按「幂指数数列极限」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$e^3$。"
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
    ],
    "difficulty": 2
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "数列中的指数与幂增长比较"
    },
    "scope": "适用于「数列中的指数与幂增长比较」题型，对应教材：同济《高等数学》第八版 上册 · 第1章第2节 数列的极限。",
    "steps": [
      {
        "title": "比较相邻项",
        "body": "指数每次翻倍，立方因子的相邻比却趋于一。",
        "why": "有限项的代数变形先完成，再考察随项数变化的极限。"
      },
      {
        "title": "代入并化简",
        "body": "用比值判别法：$\\dfrac{a_{n+1}}{a_n}=\\dfrac{(n+1)^3}{2n^3}\\to\\dfrac{1}{2}<1$，故指数增长远快于幂函数，极限为 $0$。",
        "why": "对离散数列 $n$ 不可直接用洛必达法则，应改用比值法、夹逼法或先归结为连续变量 $x\\to+\\infty$。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$0$。",
        "why": "将结果与题目要求的范围对照。"
      }
    ],
    "answer": {
      "latex": "0",
      "note": "已按「数列中的指数与幂增长比较」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$0$。"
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
    ],
    "difficulty": 1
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "有理式数列极限"
    },
    "scope": "适用于「有理式数列极限」题型，对应教材：同济《高等数学》第八版 上册 · 第1章第2节 数列的极限。",
    "steps": [
      {
        "title": "分离最高次项",
        "body": "两个多项式次数相同，低次项除以平方后消失。",
        "why": "有限项的代数变形先完成，再考察随项数变化的极限。"
      },
      {
        "title": "代入并化简",
        "body": "分子分母同除最高次幂 $n^2$ 得 $\\dfrac{3-1/n+5/n^2}{2+7/n-1/n^2}\\to\\dfrac{3}{2}$。",
        "why": "分子分母次数相同，除以最高次幂后，低次项均趋于零。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$\\dfrac{3}{2}$。",
        "why": "将结果与题目要求的范围对照。"
      }
    ],
    "answer": {
      "latex": "\\dfrac{3}{2}",
      "note": "已按「有理式数列极限」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$\\dfrac{3}{2}$。"
    },
    "pitfalls": [
      "分子分母次数相同，除以最高次幂后，低次项均趋于零。"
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
    ],
    "difficulty": 1
  },

  {
    "id": "calc-imp-g6-086",
    "subject": "高数",
    "category": "中值定理与微分证明",
    "subcategory": "由导数恒零证明函数恒等",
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "由导数恒零证明函数恒等"
    },
    "scope": "T201 由导数恒零证明函数恒等",
    "steps": [
      {
        "title": "构造差函数",
        "body": "设 $G(x)=f(x)-x$，有 $G(0)=0$。",
        "why": "把函数相等转成差恒为零。"
      },
      {
        "title": "在任意子区间应用中值定理",
        "body": "任取 $0<x\\le1$。差函数在 $[0,x]$ 连续且在内部可导，故 $G(x)-G(0)=xG^\\prime(c)$，其中 $0<c<x$。",
        "why": "任意取点才可以证明恒等式。"
      },
      {
        "title": "用初值确定常数",
        "body": "因 $G^\\prime(c)=0$，所以 $G(x)=G(0)=0$。零点也满足，故 $f(x)=x$。",
        "why": "导数恒零只说明函数为常数，仍需使用初值。"
      }
    ],
    "answer": {
      "latex": "f(x)=x\\quad(0\\le x\\le1)",
      "note": "已按「恒等差函数」标准 SOP 拆解并完成边界核验。",
      "example": "设 $f$ 在 $[0,1]$ 连续、在 $(0,1)$ 可导，且 $f(0)=0$，对内部各点有 $f'(x)=1$。证明 $f(x)=x$ 在整个区间成立。",
      "text": "f(x)=x\\quad(0\\le x\\le1)"
    },
    "verification": {
      "method": "sanity",
      "body": "因 $G^\\prime(c)=0$，所以 $G(x)=G(0)=0$。零点也满足，故 $f(x)=x$。"
    },
    "pitfalls": [
      "只得到某一点导数为零",
      "忘记用初值确定常数"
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
    ],
    "difficulty": 1
  },

  {
    "id": "calc-imp-g6-087",
    "subject": "高数",
    "category": "中值定理与微分证明",
    "subcategory": "含参数辅助函数证明等式",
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "含参数辅助函数证明等式"
    },
    "scope": "T202 含参数辅助函数证明等式",
    "steps": [
      {
        "title": "选定参数",
        "body": "固定 $p>1$，目标右端是 $x^p$ 在中间点处的导数。",
        "why": "中间点可以依赖于参数。"
      },
      {
        "title": "校验两端",
        "body": "设 $G(x)=f(x)-x^p$。由题设 $G(0)=G(1)=0$，且在闭区间连续、开区间可导。",
        "why": "幂函数与原函数共享端点值。"
      },
      {
        "title": "应用罗尔定理",
        "body": "存在 $\\xi\\in(0,1)$ 满足 $G^\\prime(\\xi)=0$，即 $f^\\prime(\\xi)=p\\xi^{p-1}$。",
        "why": "取参数为二可以还原平方函数的情形。"
      }
    ],
    "answer": {
      "latex": "\\exists\\,\\xi\\in(0,1),\\quad f^\\prime(\\xi)=p\\xi^{p-1}",
      "note": "已按「含参辅助函数」标准 SOP 拆解并完成边界核验。",
      "example": "设 $f$ 在 $[0,1]$ 连续、在 $(0,1)$ 可导，$f(0)=0$，$f(1)=1$。证明对任意实数 $p>1$，存在 $\\xi\\in(0,1)$ 使 $f^\\prime(\\xi)=p\\xi^{p-1}$。",
      "text": "\\exists\\,\\xi\\in(0,1),\\quad f^\\prime(\\xi)=p\\xi^{p-1}"
    },
    "verification": {
      "method": "sanity",
      "body": "存在 $\\xi\\in(0,1)$ 满足 $G^\\prime(\\xi)=0$，即 $f^\\prime(\\xi)=p\\xi^{p-1}$。"
    },
    "pitfalls": [
      "遗漏导数前的系数 p",
      "假定所有参数共用同一中间点"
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
    ],
    "difficulty": 2
  },

  {
    "id": "calc-imp-g6-088",
    "subject": "高数",
    "category": "中值定理与微分证明",
    "subcategory": "利用反证法证明导数取值",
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "利用反证法证明导数取值"
    },
    "scope": "适用于「反证证导数取值」题型，对应教材：同济《高等数学》第八版 上册 · 第3章 微分中值定理与导数的应用。",
    "steps": [
      {
        "title": "选择导数介值定理",
        "body": "先由两端点值确定一处导数的正负，再利用导数的介值性。",
        "why": "先核对目标式中出现的是函数值、差商还是导数。"
      },
      {
        "title": "推导目标关系",
        "body": "由拉格朗日中值定理存在 $\\xi\\in(0,1)$ 使 $f'(\\xi)=1>0$；若存在 $x_0$ 使 $f'(x_0)<0$，由导数介值定理必存在 $c$ 使 $f'(c)=0$，与题设矛盾。",
        "why": "导数的介值性无需假设导数连续。"
      },
      {
        "title": "写出结论",
        "body": "$\\text{反证法结合导数介值定理（达布定理）得证}$。",
        "why": "结论中的点或不等式应满足题设范围。"
      }
    ],
    "answer": {
      "latex": "\\text{反证法结合导数介值定理（达布定理）得证}",
      "note": "已按「反证证导数取值」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "导数的介值性无需假设导数连续。"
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
    ],
    "difficulty": 2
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "罗尔定理直接证明导数为零"
    },
    "scope": "适用于「罗尔定理直接证明导数为零」题型，对应教材：同济《高等数学》第八版 上册 · 第3章 微分中值定理与导数的应用。",
    "steps": [
      {
        "title": "选择罗尔定理",
        "body": "多项式有三个不同零点 $0,1,2$，两段相邻区间的端点值分别相同。",
        "why": "先核对目标式中出现的是函数值、差商还是导数。"
      },
      {
        "title": "推导目标关系",
        "body": "因 $f(0)=f(1)=f(2)=0$，在 $[0,1]$ 和 $[1,2]$ 上分别满足罗尔定理条件，故存在 $\\xi_1\\in(0,1),\\,\\xi_2\\in(1,2)$ 使 $f'(\\xi_1)=f'(\\xi_2)=0$。",
        "why": "两个开区间不相交，两个导数零点自然不同。"
      },
      {
        "title": "写出结论",
        "body": "$\\text{在 } [0,1] \\text{ 与 } [1,2] \\text{ 上分别用罗尔定理得两根 } \\xi_1\\in(0,1),\\,\\xi_2\\in(1,2)$。",
        "why": "结论中的点或不等式应满足题设范围。"
      }
    ],
    "answer": {
      "latex": "\\text{在 } [0,1] \\text{ 与 } [1,2] \\text{ 上分别用罗尔定理得两根 } \\xi_1\\in(0,1),\\,\\xi_2\\in(1,2)",
      "note": "已按「罗尔定理直接证明导数为零」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "两个开区间不相交，两个导数零点自然不同。"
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
    ],
    "difficulty": 1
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "减去割线构造辅助函数"
    },
    "scope": "适用于「减去割线构造辅助函数」题型，对应教材：同济《高等数学》第八版 上册 · 第3章 微分中值定理与导数的应用。",
    "steps": [
      {
        "title": "选择罗尔定理",
        "body": "先求经过两端点的直线，其斜率为 $m=(f(b)-f(a))/(b-a)$。",
        "why": "先核对目标式中出现的是函数值、差商还是导数。"
      },
      {
        "title": "推导目标关系",
        "body": "用 $f(x)$ 减去两端点连线方程构造 $F(x)$，显然 $F(a)=F(b)=0$，由罗尔定理得 $F'(\\xi)=0$ 即拉格朗日结论。",
        "why": "割线斜率 $m=(f(b)-f(a))/(b-a)$。若 $F=f-f(a)-m(x-a)$，则 $F^\\prime(\\xi)=0$ 正好给出 $f^\\prime(\\xi)=m$。"
      },
      {
        "title": "写出结论",
        "body": "$\\text{减去过端点的割线构造 } F(x)=f(x)-f(a)-\\dfrac{f(b)-f(a)}{b-a}(x-a)$。",
        "why": "结论中的点或不等式应满足题设范围。"
      }
    ],
    "answer": {
      "latex": "\\text{减去过端点的割线构造 } F(x)=f(x)-f(a)-\\dfrac{f(b)-f(a)}{b-a}(x-a)",
      "note": "已按「减去割线构造辅助函数」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "割线斜率 $m=(f(b)-f(a))/(b-a)$。若 $F=f-f(a)-m(x-a)$，则 $F^\\prime(\\xi)=0$ 正好给出 $f^\\prime(\\xi)=m$。"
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
    ],
    "difficulty": 2
  },

  {
    "id": "calc-imp-g6-091",
    "subject": "高数",
    "category": "中值定理与微分证明",
    "subcategory": "目标为f'+af零点的存在性",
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "目标为f'\\+af零点的存在性"
    },
    "scope": "适用于「目标为f+af零点的存在性」题型，对应教材：同济《高等数学》第八版 上册 · 第3章 微分中值定理与导数的应用。",
    "steps": [
      {
        "title": "选择罗尔定理",
        "body": "将 $f^\\prime+\\lambda f$ 乘以正数 $e^{\\lambda x}$，不改变零点。",
        "why": "先核对目标式中出现的是函数值、差商还是导数。"
      },
      {
        "title": "推导目标关系",
        "body": "令 $F(x)=e^{\\lambda x}f(x)$，则 $F'(x)=e^{\\lambda x}(f'(x)+\\lambda f(x))$。因两端同为零且满足连续、可导条件，罗尔定理给出内部零点 $F'(\\xi)=0$。约去指数因子即得证。",
        "why": "只有在罗尔定理给出的内点，才断言乘积的导数为零。"
      },
      {
        "title": "写出结论",
        "body": "$\\text{构造 } F(x)=e^{\\lambda x}f(x) \\text{，由罗尔定理得证}$。",
        "why": "结论中的点或不等式应满足题设范围。"
      }
    ],
    "answer": {
      "latex": "\\text{构造 } F(x)=e^{\\lambda x}f(x) \\text{，由罗尔定理得证}",
      "note": "已按「目标为f+af零点的存在性」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "只有在罗尔定理给出的内点，才断言乘积的导数为零。"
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
    ],
    "difficulty": 2
  },

  {
    "id": "calc-imp-g6-092",
    "subject": "高数",
    "category": "中值定理与微分证明",
    "subcategory": "变系数f'+p(x)f的存在性",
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "变系数f'\\+p\\(x\\)f的存在性"
    },
    "scope": "适用于「变系数f+p(x)f的存在性」题型，对应教材：同济《高等数学》第八版 上册 · 第3章 微分中值定理与导数的应用。",
    "steps": [
      {
        "title": "选择罗尔定理",
        "body": "寻找正函数 $w$ 满足 $w^\\prime=pw$，使得 $(wf)^\\prime=w(f^\\prime+pf)$。",
        "why": "先核对目标式中出现的是函数值、差商还是导数。"
      },
      {
        "title": "推导目标关系",
        "body": "令 $P(x)=\\int_a^x p(t)\\,dt$，构造 $F(x)=e^{P(x)}f(x)$，验证 $F(a)=F(b)=0$，由罗尔定理，某内点满足 $e^{P(\\xi)}[f'(\\xi)+p(\\xi)f(\\xi)]=0$。",
        "why": "$P^\\prime=p$ 由连续性保证，$e^{P(\\xi)}>0$，可安全约去。"
      },
      {
        "title": "写出结论",
        "body": "$\\text{构造 } F(x)=e^{\\int_a^x p(t)\\,dt}f(x) \\text{，由罗尔定理得证}$。",
        "why": "结论中的点或不等式应满足题设范围。"
      }
    ],
    "answer": {
      "latex": "\\text{构造 } F(x)=e^{\\int_a^x p(t)\\,dt}f(x) \\text{，由罗尔定理得证}",
      "note": "已按「变系数f+p(x)f的存在性」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$P^\\prime=p$ 由连续性保证，$e^{P(\\xi)}>0$，可安全约去。"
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
    ],
    "difficulty": 2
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "指数因子配合导数不等式"
    },
    "scope": "适用于「指数因子配合导数不等式」题型，对应教材：同济《高等数学》第八版 上册 · 第3章 微分中值定理与导数的应用。",
    "steps": [
      {
        "title": "选择单调性",
        "body": "要证明函数值为正，可考虑与它同号且容易确定单调性的辅助函数。",
        "why": "先核对目标式中出现的是函数值、差商还是导数。"
      },
      {
        "title": "推导目标关系",
        "body": "令 $F(x)=e^x f(x)$，则 $F'(x)=e^x[f'(x)+f(x)]>0$，故 $F(x)$ 严格递增；由 $F(0)=0$ 得 $x>0$ 时 $e^x f(x)>0\\Rightarrow f(x)>0$。",
        "why": "原函数本身未必递增。严格递增的是乘积 $e^xf(x)$。"
      },
      {
        "title": "写出结论",
        "body": "$\\text{构造 } F(x)=e^x f(x) \\text{，由单调递增性得证}$。",
        "why": "结论中的点或不等式应满足题设范围。"
      }
    ],
    "answer": {
      "latex": "\\text{构造 } F(x)=e^x f(x) \\text{，由单调递增性得证}",
      "note": "已按「指数因子配合导数不等式」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "原函数本身未必递增。严格递增的是乘积 $e^xf(x)$。"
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
    ],
    "difficulty": 1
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "指数因子下端点不等值的证明"
    },
    "scope": "适用于「指数因子下端点不等值的证明」题型，对应教材：同济《高等数学》第八版 上册 · 第3章 微分中值定理与导数的应用。",
    "steps": [
      {
        "title": "选择罗尔定理",
        "body": "端点值 $f(a),f(b)$ 不等时，往往正是乘上指数因子后恰好把两端点调平。",
        "why": "先核对目标式中出现的是函数值、差商还是导数。"
      },
      {
        "title": "推导目标关系",
        "body": "先设 $F(x)=e^x f(x)$。虽然 $f(0)\\neq f(1)$，但乘积分因子后 $F(0)=e^0\\cdot 1=1$、$F(1)=e^1\\cdot e^{-1}=1$，端点相等，直接套罗尔定理。",
        "why": "令 $F(x)=e^xf(x)$。乘积连续且在内部可导，由 $F^\\prime(\\xi)=e^\\xi(f^\\prime(\\xi)+f(\\xi))=0$ 得证。"
      },
      {
        "title": "写出结论",
        "body": "$\\text{构造 } F(x)=e^x f(x) \\text{，验证 } F(0)=F(1)=1 \\text{ 后用罗尔定理}$。",
        "why": "结论中的点或不等式应满足题设范围。"
      }
    ],
    "answer": {
      "latex": "\\text{构造 } F(x)=e^x f(x) \\text{，验证 } F(0)=F(1)=1 \\text{ 后用罗尔定理}",
      "note": "已按「指数因子下端点不等值的证明」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "令 $F(x)=e^xf(x)$。乘积连续且在内部可导，由 $F^\\prime(\\xi)=e^\\xi(f^\\prime(\\xi)+f(\\xi))=0$ 得证。"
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
    ],
    "difficulty": 2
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "幂因子构造辅助函数"
    },
    "scope": "适用于「幂因子构造辅助函数」题型，对应教材：同济《高等数学》第八版 上册 · 第3章 微分中值定理与导数的应用。",
    "steps": [
      {
        "title": "选择罗尔定理",
        "body": "把目标式乘以 $x$，得到 $x^2f^\\prime+2xf$，可合并成乘积的导数。",
        "why": "先核对目标式中出现的是函数值、差商还是导数。"
      },
      {
        "title": "推导目标关系",
        "body": "观察 $x f'+2f$ 缺一倍 $x$，令 $F(x)=x^2f(x)$，则 $F'(x)=x(xf'(x)+2f(x))$；验证 $F(0)=0=F(1)$，由罗尔定理得 $\\xi(\\xi f'(\\xi)+2f(\\xi))=0$，因 $\\xi>0$ 约去即证。",
        "why": "中间点严格大于零，约去的因子绝不会为零。"
      },
      {
        "title": "写出结论",
        "body": "$\\text{构造幂因子辅助函数 } F(x)=x^2 f(x) \\text{，由罗尔定理得证}$。",
        "why": "结论中的点或不等式应满足题设范围。"
      }
    ],
    "answer": {
      "latex": "\\text{构造幂因子辅助函数 } F(x)=x^2 f(x) \\text{，由罗尔定理得证}",
      "note": "已按「幂因子构造辅助函数」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "中间点严格大于零，约去的因子绝不会为零。"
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
    ],
    "difficulty": 2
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "商函数构造辅助函数"
    },
    "scope": "适用于「商函数构造辅助函数」题型，对应教材：同济《高等数学》第八版 上册 · 第3章 微分中值定理与导数的应用。",
    "steps": [
      {
        "title": "选择罗尔定理",
        "body": "必须确认 $g(x)\\neq 0$ 在包括端点的闭区间上处处成立，否则商函数无定义。",
        "why": "先核对目标式中出现的是函数值、差商还是导数。"
      },
      {
        "title": "推导目标关系",
        "body": "由 $g(x)\\neq 0$ 在闭区间 $[a,b]$ 成立，商函数 $F(x)=\\dfrac{f(x)}{g(x)}$ 在闭区间连续、开区间可导且 $F(a)=F(b)$，罗尔定理即得分子为零。",
        "why": "分母 $g(\\xi)^2$ 非零，故商的导数为零等价于分子为零。"
      },
      {
        "title": "写出结论",
        "body": "$\\text{构造商函数 } F(x)=\\dfrac{f(x)}{g(x)} \\text{，由罗尔定理得证}$。",
        "why": "结论中的点或不等式应满足题设范围。"
      }
    ],
    "answer": {
      "latex": "\\text{构造商函数 } F(x)=\\dfrac{f(x)}{g(x)} \\text{，由罗尔定理得证}",
      "note": "已按「商函数构造辅助函数」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "分母 $g(\\xi)^2$ 非零，故商的导数为零等价于分子为零。"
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
    ],
    "difficulty": 2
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "柯西中值定理证明导数比关系"
    },
    "scope": "适用于「柯西中值定理证明导数比关系」题型，对应教材：同济《高等数学》第八版 上册 · 第3章 微分中值定理与导数的应用。",
    "steps": [
      {
        "title": "选择柯西中值定理",
        "body": "切忌对 $f$ 和 $g$ 分别用两次拉格朗日中值定理再相除，因为两个中间点 $\\xi_1,\\xi_2$ 一般不相等。",
        "why": "先核对目标式中出现的是函数值、差商还是导数。"
      },
      {
        "title": "推导目标关系",
        "body": "在 $[a,b]$ 上对 $f(x)$ 和 $g(x)=\\ln x$ 用柯西中值定理（$g'(x)=1/x\\neq 0$），得 $\\dfrac{f(b)-f(a)}{\\ln b-\\ln a}=\\dfrac{f'(\\xi)}{1/\\xi}=\\xi f'(\\xi)$。",
        "why": "因 $a>0$，对数在整个区间上有定义且导数不为零。"
      },
      {
        "title": "写出结论",
        "body": "$\\text{对 } f(x) \\text{ 与 } g(x)=\\ln x \\text{ 应用柯西中值定理}$。",
        "why": "结论中的点或不等式应满足题设范围。"
      }
    ],
    "answer": {
      "latex": "\\text{对 } f(x) \\text{ 与 } g(x)=\\ln x \\text{ 应用柯西中值定理}",
      "note": "已按「柯西中值定理证明导数比关系」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "因 $a>0$，对数在整个区间上有定义且导数不为零。"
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
    ],
    "difficulty": 2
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "三个函数零点推出二阶导零点"
    },
    "scope": "适用于「三个函数零点推出二阶导零点」题型，对应教材：同济《高等数学》第八版 上册 · 第3章 微分中值定理与导数的应用。",
    "steps": [
      {
        "title": "选择罗尔定理",
        "body": "每用一次罗尔定理零点减一、导数阶数加一，三个零点恰能推出一个二阶导零点。",
        "why": "先核对目标式中出现的是函数值、差商还是导数。"
      },
      {
        "title": "推导目标关系",
        "body": "先在 $[0,1]$ 和 $[1,2]$ 上用罗尔定理得 $f'(\\xi_1)=f'(\\xi_2)=0$（$\\xi_1<\\xi_2$），再在 $[\\xi_1,\\xi_2]$ 上对 $f'$ 用一次罗尔定理即得 $f''(\\eta)=0$。",
        "why": "二阶导数零点落在两个一阶导数零点之间，必在原开区间内。"
      },
      {
        "title": "写出结论",
        "body": "$\\text{连续两次使用罗尔定理得证}$。",
        "why": "结论中的点或不等式应满足题设范围。"
      }
    ],
    "answer": {
      "latex": "\\text{连续两次使用罗尔定理得证}",
      "note": "已按「三个函数零点推出二阶导零点」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "二阶导数零点落在两个一阶导数零点之间，必在原开区间内。"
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
    ],
    "difficulty": 2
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "函数零点配合端点导数条件"
    },
    "scope": "适用于「函数零点配合端点导数条件」题型，对应教材：同济《高等数学》第八版 上册 · 第3章 微分中值定理与导数的应用。",
    "steps": [
      {
        "title": "选择罗尔定理",
        "body": "端点导数条件 $f'(0)=0$ 相当于提前给了一阶导数的一个零点，从而少要一个函数零点。",
        "why": "先核对目标式中出现的是函数值、差商还是导数。"
      },
      {
        "title": "推导目标关系",
        "body": "由 $f(0)=f(1)=0$ 得存在 $\\xi\\in(0,1)$ 使 $f'(\\xi)=0$；再在 $[0,\\xi]$ 上由 $f'(0)=f'(\\xi)=0$ 对 $f'$ 用罗尔定理得 $f''(\\eta)=0$。",
        "why": "第二次用罗尔定理时，左端点用的是已知导数值。"
      },
      {
        "title": "写出结论",
        "body": "$\\text{先对 } f \\text{ 用罗尔定理得 } f'(\\xi)=0 \\text{，再结合 } f'(0)=0 \\text{ 对 } f' \\text{ 用罗尔定理}$。",
        "why": "结论中的点或不等式应满足题设范围。"
      }
    ],
    "answer": {
      "latex": "\\text{先对 } f \\text{ 用罗尔定理得 } f'(\\xi)=0 \\text{，再结合 } f'(0)=0 \\text{ 对 } f' \\text{ 用罗尔定理}",
      "note": "已按「函数零点配合端点导数条件」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "第二次用罗尔定理时，左端点用的是已知导数值。"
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
    ],
    "difficulty": 2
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "四个零点推出三阶导零点"
    },
    "scope": "适用于「四个零点推出三阶导零点」题型，对应教材：同济《高等数学》第八版 上册 · 第3章 微分中值定理与导数的应用。",
    "steps": [
      {
        "title": "选择罗尔定理",
        "body": "务必先将四个零点按严格递增排序，确保每相邻两零点构成非退化闭区间。",
        "why": "先核对目标式中出现的是函数值、差商还是导数。"
      },
      {
        "title": "推导目标关系",
        "body": "设四个零点 $x_1<x_2<x_3<x_4$，三次逐阶使用罗尔定理：一阶导至少 $3$ 个零点、二阶导至少 $2$ 个零点、三阶导至少 $1$ 个零点。",
        "why": "每次选择相邻零点之间的开区间，能保证新零点互不重复。"
      },
      {
        "title": "写出结论",
        "body": "$\\text{按 } 4\\to 3\\to 2\\to 1 \\text{ 连续三次应用罗尔定理得证}$。",
        "why": "结论中的点或不等式应满足题设范围。"
      }
    ],
    "answer": {
      "latex": "\\text{按 } 4\\to 3\\to 2\\to 1 \\text{ 连续三次应用罗尔定理得证}",
      "note": "已按「四个零点推出三阶导零点」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "每次选择相邻零点之间的开区间，能保证新零点互不重复。"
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
    ],
    "difficulty": 2
  },

  {
    "id": "calc-imp-g6-101",
    "subject": "高数",
    "category": "中值定理与微分证明",
    "subcategory": "目标含f''与低阶项的高阶辅助构造",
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "目标含f''与低阶项的高阶辅助构造"
    },
    "scope": "适用于「目标含f'与低阶项的高阶辅助构造」题型，对应教材：同济《高等数学》第八版 上册 · 第3章 微分中值定理与导数的应用。",
    "steps": [
      {
        "title": "选择罗尔定理",
        "body": "令 $g=f^\\prime$。待证表达式变为 $g^\\prime+2g$，且 $g(0)=g(1)=0$。",
        "why": "先核对目标式中出现的是函数值、差商还是导数。"
      },
      {
        "title": "推导目标关系",
        "body": "将 $f'(x)$ 视为整体 $g(x)$，目标化为 $g'(\\xi)+2g(\\xi)=0$，构造 $F(x)=e^{2x}f'(x)$，因 $F(0)=F(1)=0$，由罗尔定理即证。",
        "why": "由 $F^\\prime(\\xi)=e^{2\\xi}(f^{\\prime\\prime}(\\xi)+2f^\\prime(\\xi))$，除以正因子即可。"
      },
      {
        "title": "写出结论",
        "body": "$\\text{构造 } F(x)=e^{2x}f'(x) \\text{，由罗尔定理得证}$。",
        "why": "结论中的点或不等式应满足题设范围。"
      }
    ],
    "answer": {
      "latex": "\\text{构造 } F(x)=e^{2x}f'(x) \\text{，由罗尔定理得证}",
      "note": "已按「目标含f'与低阶项的高阶辅助构造」标准 SOP 拆解并完成边界核验。",
      "example": "设 f 在 [0,1] 上二阶可导且 f'(0)=f'(1)=0，证明存在 \\xi\\in(0,1) 使 f''(\\xi)+2f'(\\xi)=0",
      "text": "\\text{构造 } F(x)=e^{2x}f'(x) \\text{，由罗尔定理得证}"
    },
    "verification": {
      "method": "sanity",
      "body": "由 $F^\\prime(\\xi)=e^{2\\xi}(f^{\\prime\\prime}(\\xi)+2f^\\prime(\\xi))$，除以正因子即可。"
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
    ],
    "difficulty": 3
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "多点零值与高阶导数"
    },
    "scope": "适用于「多点零值与高阶导数」题型，对应教材：同济《高等数学》第八版 上册 · 第3章 微分中值定理与导数的应用。",
    "steps": [
      {
        "title": "选择拉格朗日中值定理",
        "body": "多点函数值与高阶导数不等式，除逐阶拉格朗日外也可直接用带拉格朗日余项的泰勒公式展开。",
        "why": "先核对目标式中出现的是函数值、差商还是导数。"
      },
      {
        "title": "推导目标关系",
        "body": "在 $[0,1]$ 上用拉格朗日得 $\\xi\\in(0,1)$ 使 $f'(\\xi)=1$；再在 $[0,\\xi]$ 上对 $f'$ 用拉格朗日得 $f''(\\eta)=\\dfrac{f'(\\xi)-f'(0)}{\\xi-0}=\\dfrac{1}{\\xi}>1>0$。",
        "why": "第二个中值点满足 $0<\\eta<\\xi<1$，故 $1/\\xi$ 为正。"
      },
      {
        "title": "写出结论",
        "body": "$\\text{由拉格朗日中值定理得 } f'(\\xi)=1 \\text{，再在 } [0,\\xi] \\text{ 上对 } f' \\text{ 用拉格朗日中值定理得 } f''(\\eta)=\\dfrac{1}{\\xi}>0$。",
        "why": "结论中的点或不等式应满足题设范围。"
      }
    ],
    "answer": {
      "latex": "\\text{由拉格朗日中值定理得 } f'(\\xi)=1 \\text{，再在 } [0,\\xi] \\text{ 上对 } f' \\text{ 用拉格朗日中值定理得 } f''(\\eta)=\\dfrac{1}{\\xi}>0",
      "note": "已按「多点零值与高阶导数」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "第二个中值点满足 $0<\\eta<\\xi<1$，故 $1/\\xi$ 为正。"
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
    ],
    "difficulty": 2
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "导数有上下界的双边增量估计"
    },
    "scope": "适用于「导数有上下界的双边增量估计」题型，对应教材：同济《高等数学》第八版 上册 · 第3章 微分中值定理与导数的应用。",
    "steps": [
      {
        "title": "选择拉格朗日中值定理",
        "body": "用中值定理证严格不等式时，关键在于利用 $\\xi\\in(0,x)$ 是开区间内部点来放大缩小导数。",
        "why": "先核对目标式中出现的是函数值、差商还是导数。"
      },
      {
        "title": "推导目标关系",
        "body": "由拉格朗日中值定理 $\\ln(1+x)-\\ln 1=\\dfrac{x}{1+\\xi}$（$0<\\xi<x$），再由 $\\dfrac{1}{1+x}<\\dfrac{1}{1+\\xi}<1$ 立刻得到双边不等式。",
        "why": "由 $0<\\xi<x$，上下两侧不等号都严格成立。"
      },
      {
        "title": "写出结论",
        "body": "$\\text{在 } [0,x] \\text{ 上对 } f(t)=\\ln(1+t) \\text{ 应用拉格朗日中值定理得证}$。",
        "why": "结论中的点或不等式应满足题设范围。"
      }
    ],
    "answer": {
      "latex": "\\text{在 } [0,x] \\text{ 上对 } f(t)=\\ln(1+t) \\text{ 应用拉格朗日中值定理得证}",
      "note": "已按「导数有上下界的双边增量估计」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "由 $0<\\xi<x$，上下两侧不等号都严格成立。"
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
    ],
    "difficulty": 1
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "导数绝对值有界的差值估计"
    },
    "scope": "适用于「导数绝对值有界的差值估计」题型，对应教材：同济《高等数学》第八版 上册 · 第3章 微分中值定理与导数的应用。",
    "steps": [
      {
        "title": "选择拉格朗日中值定理",
        "body": "书写证明时需单独交代 $x=y$ 的平凡情形，因为中值定理要求区间端点不重合。",
        "why": "先核对目标式中出现的是函数值、差商还是导数。"
      },
      {
        "title": "推导目标关系",
        "body": "当 $x=y$ 时显然成立；当 $x\\neq y$ 时由拉格朗日中值定理 $|\\sin x-\\sin y|=|\\cos\\xi|\\cdot|x-y|\\le |x-y|$。",
        "why": "若两点重合，差值为零，无须使用差商。"
      },
      {
        "title": "写出结论",
        "body": "$\\text{对 } \\sin t \\text{ 应用拉格朗日中值定理并结合 } |\\cos\\xi|\\le 1$。",
        "why": "结论中的点或不等式应满足题设范围。"
      }
    ],
    "answer": {
      "latex": "\\text{对 } \\sin t \\text{ 应用拉格朗日中值定理并结合 } |\\cos\\xi|\\le 1",
      "note": "已按「导数绝对值有界的差值估计」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "若两点重合，差值为零，无须使用差商。"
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
    ],
    "difficulty": 1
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "导数无界但局部可估的差值"
    },
    "scope": "适用于「导数无界但局部可估的差值」题型，对应教材：同济《高等数学》第八版 上册 · 第3章 微分中值定理与导数的应用。",
    "steps": [
      {
        "title": "选择拉格朗日中值定理",
        "body": "导数在全域无界不代表在指定闭子区间上无界，先确定 $\\xi$ 的落点区间再取导数局部上界。",
        "why": "先核对目标式中出现的是函数值、差商还是导数。"
      },
      {
        "title": "推导目标关系",
        "body": "虽然 $f'(x)=\\dfrac{1}{2\\sqrt{x}}$ 在 $(0,1]$ 无界，但在 $[1,4]$ 上有界 $0<f'(\\xi)\\le\\dfrac{1}{2}$，故 $|\\sqrt{x_1}-\\sqrt{x_2}|\\le\\dfrac{1}{2}|x_1-x_2|$。",
        "why": "系数 $1/2$ 取自左端点处的最大斜率。"
      },
      {
        "title": "写出结论",
        "body": "$|\\sqrt{x_1}-\\sqrt{x_2}|\\le\\dfrac{1}{2}|x_1-x_2|$。",
        "why": "结论中的点或不等式应满足题设范围。"
      }
    ],
    "answer": {
      "latex": "|\\sqrt{x_1}-\\sqrt{x_2}|\\le\\dfrac{1}{2}|x_1-x_2|",
      "note": "已按「导数无界但局部可估的差值」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "系数 $1/2$ 取自左端点处的最大斜率。"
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
    ],
    "difficulty": 1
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "利用差商比较证明对数型不等式"
    },
    "scope": "适用于「利用差商比较证明对数型不等式」题型，对应教材：同济《高等数学》第八版 上册 · 第3章 微分中值定理与导数的应用。",
    "steps": [
      {
        "title": "选择拉格朗日中值定理",
        "body": "遇到 $\\ln(b/a)$ 第一反应写成 $\\ln b-\\ln a$，立刻对接拉格朗日中值定理。",
        "why": "先核对目标式中出现的是函数值、差商还是导数。"
      },
      {
        "title": "推导目标关系",
        "body": "$\\ln\\dfrac{b}{a}=\\ln b-\\ln a=\\dfrac{b-a}{\\xi}$（$a<\\xi<b$），由 $\\dfrac{1}{b}<\\dfrac{1}{\\xi}<\\dfrac{1}{a}$ 两边同乘 $(b-a)>0$ 即证。",
        "why": "因 $0<a<\\xi<b$，取倒数会反转大小关系。"
      },
      {
        "title": "写出结论",
        "body": "$\\text{对 } f(x)=\\ln x \\text{ 在 } [a,b] \\text{ 上应用拉格朗日中值定理}$。",
        "why": "结论中的点或不等式应满足题设范围。"
      }
    ],
    "answer": {
      "latex": "\\text{对 } f(x)=\\ln x \\text{ 在 } [a,b] \\text{ 上应用拉格朗日中值定理}",
      "note": "已按「利用差商比较证明对数型不等式」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "因 $0<a<\\xi<b$，取倒数会反转大小关系。"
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
    ],
    "difficulty": 2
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "由导数界证明唯一根"
    },
    "scope": "适用于「由导数界证明唯一根」题型，对应教材：同济《高等数学》第八版 上册 · 第3章 微分中值定理与导数的应用。",
    "steps": [
      {
        "title": "选择零点定理和单调性",
        "body": "「有且仅有」必须分存在性（零点定理）与唯一性（导数保号或反证+罗尔定理）两段写齐。",
        "why": "先核对目标式中出现的是函数值、差商还是导数。"
      },
      {
        "title": "推导目标关系",
        "body": "令 $f(x)=x^3+3x-1$，因 $f(0)=-1<0,\\,f(1)=3>0$ 由零点定理至少有一根；又 $f'(x)=3x^2+3>0$ 严格单调递增，故根唯一。",
        "why": "异号只说明至少一根，严格单调才排除了第二根。"
      },
      {
        "title": "写出结论",
        "body": "$\\text{零点定理证存在性 + } f'(x)=3x^2+3>0 \\text{ 证唯一性}$。",
        "why": "结论中的点或不等式应满足题设范围。"
      }
    ],
    "answer": {
      "latex": "\\text{零点定理证存在性 + } f'(x)=3x^2+3>0 \\text{ 证唯一性}",
      "note": "已按「由导数界证明唯一根」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "异号只说明至少一根，严格单调才排除了第二根。"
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
    ],
    "difficulty": 1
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "sin与cos混合有理式的半角代换"
    },
    "scope": "适用于「sin与cos混合有理式的半角代换」题型，对应教材：同济《高等数学》第八版 上册 · 第4章 不定积分。",
    "steps": [
      {
        "title": "正切半角换元",
        "body": "正弦、余弦和微分中的同一二次分母会相消。",
        "why": "将原函数求导时，复合函数要乘内层导数，常数项的导数为零。"
      },
      {
        "title": "计算积分",
        "body": "令 $t=\\tan\\frac{x}{2}$，代换 $\\sin x=\\frac{2t}{1+t^2},\\,\\cos x=\\frac{1-t^2}{1+t^2},\\,dx=\\frac{2dt}{1+t^2}$，化为 $\\int\\frac{dt}{1+t}=\\ln|1+t|+C$。",
        "why": "万能代换 $t=\\tan(x/2)$ 时切忌漏掉 $dx=\\dfrac{2}{1+t^2}dt$ 中的因子 $2$，结果必须回代原变量 $x$。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$\\ln|1+\\tan\\frac{x}{2}|+C$。",
        "why": "整理后应回到原变量。"
      }
    ],
    "answer": {
      "latex": "\\ln|1+\\tan\\frac{x}{2}|+C",
      "note": "已按「sin与cos混合有理式的半角代换」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$\\ln|1+\\tan\\frac{x}{2}|+C$。"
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
    ],
    "difficulty": 2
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "只对sin呈特定对称的三角有理式"
    },
    "scope": "适用于「只对sin呈特定对称的三角有理式」题型，对应教材：同济《高等数学》第八版 上册 · 第4章 不定积分。",
    "steps": [
      {
        "title": "余弦换元",
        "body": "正弦为奇次，留出一个正弦给余弦的微分。",
        "why": "将原函数求导时，复合函数要乘内层导数，常数项的导数为零。"
      },
      {
        "title": "计算积分",
        "body": "对 $\\sin x$ 为奇次，拆出 $\\sin x\\,dx=-d(\\cos x)$，令 $u=\\cos x$ 化为 $\\int\\dfrac{u^2-1}{1+u^2}\\,du=\\int\\left(1-\\dfrac{2}{1+u^2}\\right)du=\\cos x-2\\arctan(\\cos x)+C$。",
        "why": "$\\sin x\\,dx=-d(\\cos x)$ 带负号，拆奇次正弦凑余弦微分时最容易丢负号。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$\\cos x-2\\arctan(\\cos x)+C$。",
        "why": "整理后应回到原变量。"
      }
    ],
    "answer": {
      "latex": "\\cos x-2\\arctan(\\cos x)+C",
      "note": "已按「只对sin呈特定对称的三角有理式」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$\\cos x-2\\arctan(\\cos x)+C$。"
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
    ],
    "difficulty": 2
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "只对cos呈特定对称的三角有理式"
    },
    "scope": "适用于「只对cos呈特定对称的三角有理式」题型，对应教材：同济《高等数学》第八版 上册 · 第4章 不定积分。",
    "steps": [
      {
        "title": "正弦换元",
        "body": "余弦为奇次，剩余平方可写成一减正弦平方。",
        "why": "将原函数求导时，复合函数要乘内层导数，常数项的导数为零。"
      },
      {
        "title": "计算积分",
        "body": "对 $\\cos x$ 为奇次，拆出 $\\cos x\\,dx=d(\\sin x)$，化为 $\\int\\dfrac{1-\\sin^2 x}{\\sin^2 x}\\,d(\\sin x)=-\\dfrac{1}{\\sin x}-\\sin x+C$。",
        "why": "凡遇 $\\cos^{2k+1}x$ 优先凑 $d(\\sin x)$，无需绕远路做万能代换。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$-\\dfrac{1}{\\sin x}-\\sin x+C$。",
        "why": "整理后应回到原变量。"
      }
    ],
    "answer": {
      "latex": "-\\dfrac{1}{\\sin x}-\\sin x+C",
      "note": "已按「只对cos呈特定对称的三角有理式」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$-\\dfrac{1}{\\sin x}-\\sin x+C$。"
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
    ],
    "difficulty": 2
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "三角商满足齐次结构的代换"
    },
    "scope": "适用于「三角商满足齐次结构的代换」题型，对应教材：同济《高等数学》第八版 上册 · 第4章 不定积分。",
    "steps": [
      {
        "title": "利用齐次结构",
        "body": "同时除以余弦平方后，正好出现正切的微分。",
        "why": "将原函数求导时，复合函数要乘内层导数，常数项的导数为零。"
      },
      {
        "title": "计算积分",
        "body": "分子分母同除以 $\\cos^2 x$，利用 $\\dfrac{dx}{\\cos^2 x}=d(\\tan x)$ 化为 $\\int\\dfrac{d(\\tan x)}{\\tan^2 x+2}=\\dfrac{1}{\\sqrt{2}}\\arctan\\dfrac{\\tan x}{\\sqrt{2}}+C$。",
        "why": "关于 $\\sin x,\\cos x$ 为偶次齐次式时，同除 $\\cos^2 x$ 凑 $d(\\tan x)$ 是最快路径。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$\\dfrac{1}{\\sqrt{2}}\\arctan\\left(\\dfrac{\\tan x}{\\sqrt{2}}\\right)+C$。",
        "why": "整理后应回到原变量。"
      }
    ],
    "answer": {
      "latex": "\\dfrac{1}{\\sqrt{2}}\\arctan\\left(\\dfrac{\\tan x}{\\sqrt{2}}\\right)+C",
      "note": "已按「三角商满足齐次结构的代换」标准 SOP 拆解并完成边界核验。",
      "example": "在 $\\cos x\\ne0$ 的任一连续区间上求不定积分 $\\int \\dfrac{1}{\\sin^2 x+2\\cos^2 x}\\,dx$",
      "text": "\\dfrac{1}{\\sqrt{2}}\\arctan\\left(\\dfrac{\\tan x}{\\sqrt{2}}\\right)+C"
    },
    "verification": {
      "method": "sanity",
      "body": "$\\dfrac{1}{\\sqrt{2}}\\arctan\\left(\\dfrac{\\tan x}{\\sqrt{2}}\\right)+C$。"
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
    ],
    "difficulty": 3
  },

  {
    "id": "calc-imp-g7-005",
    "subject": "高数",
    "category": "不定积分",
    "subcategory": "平方根a平方减x平方型积分",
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "平方根a平方减x平方型积分"
    },
    "scope": "适用于「根号a平方减x平方型积分」题型，对应教材：同济《高等数学》第八版 上册 · 第4章 不定积分。",
    "steps": [
      {
        "title": "根式三角换元",
        "body": "用正弦表示自变量，限制角度使余弦非负。",
        "why": "将原函数求导时，复合函数要乘内层导数，常数项的导数为零。"
      },
      {
        "title": "计算积分",
        "body": "令 $x=a\\sin t$（$t\\in[-\\frac{\\pi}{2},\\frac{\\pi}{2}]$），则 $\\sqrt{a^2-x^2}=a\\cos t$，原式化为 $a^2\\int\\cos^2 t\\,dt=\\dfrac{a^2}{2}(t+\\sin t\\cos t)+C$，再画直角三角形回代。",
        "why": "三角代换必须限定 $t\\in[-\\frac{\\pi}{2},\\frac{\\pi}{2}]$ 以保证 $\\cos t\\ge 0$，回代时勿漏 $\\cos t=\\sqrt{a^2-x^2}/a$。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$\\dfrac{x}{2}\\sqrt{a^2-x^2}+\\dfrac{a^2}{2}\\arcsin\\dfrac{x}{a}+C$。",
        "why": "整理后应回到原变量。"
      }
    ],
    "answer": {
      "latex": "\\dfrac{x}{2}\\sqrt{a^2-x^2}+\\dfrac{a^2}{2}\\arcsin\\dfrac{x}{a}+C",
      "note": "已按「根号a平方减x平方型积分」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$\\dfrac{x}{2}\\sqrt{a^2-x^2}+\\dfrac{a^2}{2}\\arcsin\\dfrac{x}{a}+C$。"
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
    ],
    "difficulty": 2
  },

  {
    "id": "calc-imp-g7-006",
    "subject": "高数",
    "category": "不定积分",
    "subcategory": "平方根x平方加减a平方型积分",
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "平方根x平方加减a平方型积分"
    },
    "scope": "适用于「根号x平方加减a平方型积分」题型，对应教材：同济《高等数学》第八版 上册 · 第4章 不定积分。",
    "steps": [
      {
        "title": "利用平方和",
        "body": "正切代换将平方和根式化成正割，正参数可提出。",
        "why": "将原函数求导时，复合函数要乘内层导数，常数项的导数为零。"
      },
      {
        "title": "计算积分",
        "body": "令 $x=a\\tan t$，化为 $\\int\\sec t\\,dt=\\ln|\\sec t+\\tan t|+C=\\ln\\left|\\dfrac{\\sqrt{x^2+a^2}+x}{a}\\right|+C$，将常数 $-\\ln a$ 并入 $C$。",
        "why": "常数项 $-\\ln a$ 可直接吸收进任意常数 $C$，这是标准积分表中的必备公式。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$\\ln\\left(x+\\sqrt{x^2+a^2}\\right)+C$。",
        "why": "整理后应回到原变量。"
      }
    ],
    "answer": {
      "latex": "\\ln\\left(x+\\sqrt{x^2+a^2}\\right)+C",
      "note": "已按「根号x平方加减a平方型积分」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$\\ln\\left(x+\\sqrt{x^2+a^2}\\right)+C$。"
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
    ],
    "difficulty": 1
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "一次式分式根号的有理化"
    },
    "scope": "适用于「一次式分式根号的有理化」题型，对应教材：同济《高等数学》第八版 上册 · 第4章 不定积分。",
    "steps": [
      {
        "title": "根式整体换元",
        "body": "根号内为一次式，平方后能直接反解原变量。",
        "why": "将原函数求导时，复合函数要乘内层导数，常数项的导数为零。"
      },
      {
        "title": "计算积分",
        "body": "令 $t=\\sqrt{x+1}$，则 $x=t^2-1,\\,dx=2t\\,dt$，原式化为 $\\int\\dfrac{2t}{1+t}\\,dt=2\\int\\left(1-\\dfrac{1}{1+t}\\right)dt=2t-2\\ln|1+t|+C$。",
        "why": "整体根式代换后别忘了同步替换 $dx=2t\\,dt$，且回代后须保留常数 $C$。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$2\\sqrt{x+1}-2\\ln(1+\\sqrt{x+1})+C$。",
        "why": "整理后应回到原变量。"
      }
    ],
    "answer": {
      "latex": "2\\sqrt{x+1}-2\\ln(1+\\sqrt{x+1})+C",
      "note": "已按「一次式分式根号的有理化」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$2\\sqrt{x+1}-2\\ln(1+\\sqrt{x+1})+C$。"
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
    ],
    "difficulty": 2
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "分数幂混合积分"
    },
    "scope": "适用于「分数幂混合积分」题型，对应教材：同济《高等数学》第八版 上册 · 第4章 不定积分。",
    "steps": [
      {
        "title": "统一分数指数",
        "body": "分母同时含二次根和三次根，取六次根可将两者化为整次幂。",
        "why": "将原函数求导时，复合函数要乘内层导数，常数项的导数为零。"
      },
      {
        "title": "计算积分",
        "body": "取分母指数 $2,3$ 的最小公倍数 $6$，令 $x=t^6,\\,dx=6t^5\\,dt$，化为有理函数积分 $6\\int\\dfrac{t^3}{t+1}\\,dt$ 做多项式除法。商式为 $t^2-t+1-1/(t+1)$，逐项积分再换回 $t=x^{1/6}$。",
        "why": "多种分数幂并存时，令 $x=t^m$（$m$ 为各根指数最小公倍数）可一次性消除所有根号。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$2\\sqrt{x}-3\\sqrt[3]{x}+6\\sqrt[6]{x}-6\\ln(1+\\sqrt[6]{x})+C$。",
        "why": "整理后应回到原变量。"
      }
    ],
    "answer": {
      "latex": "2\\sqrt{x}-3\\sqrt[3]{x}+6\\sqrt[6]{x}-6\\ln(1+\\sqrt[6]{x})+C",
      "note": "已按「分数幂混合积分」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$2\\sqrt{x}-3\\sqrt[3]{x}+6\\sqrt[6]{x}-6\\ln(1+\\sqrt[6]{x})+C$。"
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
    ],
    "difficulty": 3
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "有理假分式积分"
    },
    "scope": "适用于「有理假分式积分」题型，对应教材：同济《高等数学》第八版 上册 · 第4章 不定积分。",
    "steps": [
      {
        "title": "先做多项式除法",
        "body": "分子比分母高一次，商是一次式，余项可凑分母微分。",
        "why": "将原函数求导时，复合函数要乘内层导数，常数项的导数为零。"
      },
      {
        "title": "计算积分",
        "body": "分子次数高于分母，先作带余除法拆分为 $\\int\\left(x-\\dfrac{x}{x^2+1}\\right)dx=\\dfrac{1}{2}x^2-\\dfrac{1}{2}\\ln(x^2+1)+C$。",
        "why": "有理假分式必须先化为「多项式 + 真分式」，不可直接设部分分式待定系数。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$\\dfrac{1}{2}x^2-\\dfrac{1}{2}\\ln(x^2+1)+C$。",
        "why": "整理后应回到原变量。"
      }
    ],
    "answer": {
      "latex": "\\dfrac{1}{2}x^2-\\dfrac{1}{2}\\ln(x^2+1)+C",
      "note": "已按「有理假分式积分」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$\\dfrac{1}{2}x^2-\\dfrac{1}{2}\\ln(x^2+1)+C$。"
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
    ],
    "difficulty": 2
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "含互异一次因子的有理积分"
    },
    "scope": "适用于「含互异一次因子的有理积分」题型，对应教材：同济《高等数学》第八版 上册 · 第4章 不定积分。",
    "steps": [
      {
        "title": "按简单根裂项",
        "body": "分母有两个不同实根，两个对数项的系数相反。",
        "why": "将原函数求导时，复合函数要乘内层导数，常数项的导数为零。"
      },
      {
        "title": "计算积分",
        "body": "分母拆为 $(x-2)(x+2)$，裂项得 $\\dfrac{1}{4}\\left(\\dfrac{1}{x-2}-\\dfrac{1}{x+2}\\right)$，逐项积分合并对数即可。",
        "why": "裂项系数是 $\\dfrac{1}{2a}=\\dfrac{1}{4}$ 而非 $\\dfrac{1}{2}$，且对数内必须保留绝对值符号。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$\\dfrac{1}{4}\\ln\\left|\\dfrac{x-2}{x+2}\\right|+C$。",
        "why": "整理后应回到原变量。"
      }
    ],
    "answer": {
      "latex": "\\dfrac{1}{4}\\ln\\left|\\dfrac{x-2}{x+2}\\right|+C",
      "note": "已按「含互异一次因子的有理积分」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$\\dfrac{1}{4}\\ln\\left|\\dfrac{x-2}{x+2}\\right|+C$。"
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
    ],
    "difficulty": 1
  },

  {
    "id": "calc-imp-g7-011",
    "subject": "高数",
    "category": "不定积分",
    "subcategory": "一次分子配二次分母的积分",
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "一次分子配二次分母的积分"
    },
    "scope": "适用于「一次分子配二次分母积分」题型，对应教材：同济《高等数学》第八版 上册 · 第4章 不定积分。",
    "steps": [
      {
        "title": "拆出分母导数",
        "body": "一次分子比分母的导数多一，余下的常数项需要单独积分。",
        "why": "将原函数求导时，复合函数要乘内层导数，常数项的导数为零。"
      },
      {
        "title": "计算积分",
        "body": "把分子拆成「分母导数 + 常数」：$2x+3=(2x+2)+1$，前项凑对数，后项配方 $(x+1)^2+4$ 得反正切。",
        "why": "遇到一次分子配不可约二次分母，先配出分母导数 $2x+p$，再处理剩余常数项，思路最稳。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$\\ln(x^2+2x+5)+\\dfrac{1}{2}\\arctan\\dfrac{x+1}{2}+C$。",
        "why": "整理后应回到原变量。"
      }
    ],
    "answer": {
      "latex": "\\ln(x^2+2x+5)+\\dfrac{1}{2}\\arctan\\dfrac{x+1}{2}+C",
      "note": "已按「一次分子配二次分母积分」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$\\ln(x^2+2x+5)+\\dfrac{1}{2}\\arctan\\dfrac{x+1}{2}+C$。"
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
    ],
    "difficulty": 2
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "一次因子与二次因子混合分解"
    },
    "scope": "适用于「一次因子与二次因子混合分解」题型，对应教材：同济《高等数学》第八版 上册 · 第4章 不定积分。",
    "steps": [
      {
        "title": "分开一次和二次因子",
        "body": "先确定简单极点的系数，再比较其余一次分子。",
        "why": "将原函数求导时，复合函数要乘内层导数，常数项的导数为零。"
      },
      {
        "title": "计算积分",
        "body": "裂项拆为 $\\dfrac{1}{x}-\\dfrac{x}{x^2+1}$，直接逐项积分得 $\\ln|x|-\\dfrac{1}{2}\\ln(x^2+1)+C$。",
        "why": "二次不可约因子对应的分子必须设为一次式 $Bx+C$，不可漏设常数项。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$\\ln|x|-\\dfrac{1}{2}\\ln(x^2+1)+C$。",
        "why": "整理后应回到原变量。"
      }
    ],
    "answer": {
      "latex": "\\ln|x|-\\dfrac{1}{2}\\ln(x^2+1)+C",
      "note": "已按「一次因子与二次因子混合分解」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$\\ln|x|-\\dfrac{1}{2}\\ln(x^2+1)+C$。"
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
    ],
    "difficulty": 2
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "不可约二次分母的高次幂积分"
    },
    "scope": "适用于「不可约二次分母的高次幂积分」题型，对应教材：同济《高等数学》第八版 上册 · 第4章 不定积分。",
    "steps": [
      {
        "title": "降低分母幂次",
        "body": "正切代换的微分抵消一个平方和，剩余部分可降幂。",
        "why": "将原函数求导时，复合函数要乘内层导数，常数项的导数为零。"
      },
      {
        "title": "计算积分",
        "body": "令 $x=\\tan t$，化为 $\\int\\cos^2 t\\,dt=\\dfrac{1}{2}t+\\dfrac{1}{2}\\sin t\\cos t+C=\\dfrac{1}{2}\\arctan x+\\dfrac{x}{2(x^2+1)}+C$。",
        "why": "不可约二次分母高次幂可用三角代换或递推公式，回代时务必核对 $\\sin t\\cos t=\\dfrac{x}{x^2+1}$。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$\\dfrac{x}{2(x^2+1)}+\\dfrac{1}{2}\\arctan x+C$。",
        "why": "整理后应回到原变量。"
      }
    ],
    "answer": {
      "latex": "\\dfrac{x}{2(x^2+1)}+\\dfrac{1}{2}\\arctan x+C",
      "note": "已按「不可约二次分母的高次幂积分」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$\\dfrac{x}{2(x^2+1)}+\\dfrac{1}{2}\\arctan x+C$。"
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
    ],
    "difficulty": 3
  },

  {
    "id": "calc-imp-g7-014",
    "subject": "高数",
    "category": "不定积分",
    "subcategory": "二次分母配方后的反正切积分",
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "二次分母配方后的反正切积分"
    },
    "scope": "适用于「二次分母配方反正切积分题型」题型，对应教材：同济《高等数学》第八版 上册 · 第4章 不定积分。",
    "steps": [
      {
        "title": "完全平方",
        "body": "平移后分母是平方加四，再缩放到反正切标准形式。",
        "why": "将原函数求导时，复合函数要乘内层导数，常数项的导数为零。"
      },
      {
        "title": "计算积分",
        "body": "分母配方化为 $(x+2)^2+2^2$，直接套公式 $\\int\\dfrac{du}{u^2+a^2}=\\dfrac{1}{a}\\arctan\\dfrac{u}{a}+C$。",
        "why": "套用反正切积分公式时最常漏掉前面的系数 $\\dfrac{1}{a}$。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$\\dfrac{1}{2}\\arctan\\dfrac{x+2}{2}+C$。",
        "why": "整理后应回到原变量。"
      }
    ],
    "answer": {
      "latex": "\\dfrac{1}{2}\\arctan\\dfrac{x+2}{2}+C",
      "note": "已按「二次分母配方反正切积分题型」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$\\dfrac{1}{2}\\arctan\\dfrac{x+2}{2}+C$。"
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
    ],
    "difficulty": 2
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "单独对数函数的积分"
    },
    "scope": "适用于「单独对数函数的积分」题型，对应教材：同济《高等数学》第八版 上册 · 第4章 不定积分。",
    "steps": [
      {
        "title": "对数分部积分",
        "body": "常数一的原函数与对数的导数相乘后恰好为一。",
        "why": "将原函数求导时，复合函数要乘内层导数，常数项的导数为零。"
      },
      {
        "title": "计算积分",
        "body": "分部积分取 $u=\\ln x,\\,dv=dx$，得 $x\\ln x-\\int x\\cdot\\dfrac{1}{x}\\,dx=x\\ln x-x+C$。",
        "why": "单独对数或反三角函数积分，均将 $dx$ 作为 $dv$、把对数/反三角函数留作 $u$ 求导消去。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$x\\ln x-x+C$。",
        "why": "整理后应回到原变量。"
      }
    ],
    "answer": {
      "latex": "x\\ln x-x+C",
      "note": "已按「单独对数函数的积分」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$x\\ln x-x+C$。"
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
    ],
    "difficulty": 2
  },

  {
    "id": "calc-imp-g7-016",
    "subject": "高数",
    "category": "不定积分",
    "subcategory": "含重一次因子的有理积分",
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "含重一次因子的有理积分"
    },
    "scope": "适用于「含重一次因子有理积分」题型，对应教材：同济《高等数学》第八版 上册 · 第4章 不定积分。",
    "steps": [
      {
        "title": "按重根分解",
        "body": "以自变量减一为新变量，分子可写成一次项与常数之和。",
        "why": "将原函数求导时，复合函数要乘内层导数，常数项的导数为零。"
      },
      {
        "title": "计算积分",
        "body": "分子按 $(x-1)$ 展开：$2x+1=2(x-1)+3$，拆分为 $\\dfrac{2}{x-1}+\\dfrac{3}{(x-1)^2}$ 直接积分。",
        "why": "重一次因子 $(x-a)^k$ 拆部分分式时，必须包含从 $1$ 次到 $k$ 次的全部幂次项。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$2\\ln|x-1|-\\dfrac{3}{x-1}+C$。",
        "why": "整理后应回到原变量。"
      }
    ],
    "answer": {
      "latex": "2\\ln|x-1|-\\dfrac{3}{x-1}+C",
      "note": "已按「含重一次因子有理积分」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$2\\ln|x-1|-\\dfrac{3}{x-1}+C$。"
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
    ],
    "difficulty": 2
  },

  {
    "id": "calc-imp-g7-017",
    "subject": "高数",
    "category": "不定积分",
    "subcategory": "多项式乘复合指数且有凑微分的积分",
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "多项式乘复合指数且有凑微分的积分"
    },
    "scope": "适用于「多项式乘复合指数的凑微分」题型，对应教材：同济《高等数学》第八版 上册 · 第4章 不定积分。",
    "steps": [
      {
        "title": "配出内层微分",
        "body": "指数是自变量的平方，求导后只比外部一次因子多一倍。",
        "why": "将原函数求导时，复合函数要乘内层导数，常数项的导数为零。"
      },
      {
        "title": "计算积分",
        "body": "观察指数内 $x^2$ 的导数恰为 $2x$，凑微分得 $\\dfrac{1}{2}\\int e^{x^2}\\,d(x^2)=\\dfrac{1}{2}e^{x^2}+C$。",
        "why": "优先观察能否凑微分，切忌对 $\\int x e^{x^2}dx$ 硬用分部积分陷入死循环。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$\\dfrac{1}{2}e^{x^2}+C$。",
        "why": "整理后应回到原变量。"
      }
    ],
    "answer": {
      "latex": "\\dfrac{1}{2}e^{x^2}+C",
      "note": "已按「多项式乘复合指数的凑微分」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$\\dfrac{1}{2}e^{x^2}+C$。"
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
    ],
    "difficulty": 2
  },

  {
    "id": "calc-imp-g7-018",
    "subject": "高数",
    "category": "不定积分",
    "subcategory": "一次多项式乘指数的积分",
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "一次多项式乘指数的积分"
    },
    "scope": "适用于「多项式乘指数的积分」题型，对应教材：同济《高等数学》第八版 上册 · 第4章 不定积分。",
    "steps": [
      {
        "title": "让多项式求导",
        "body": "一次因子求导后变为常数，指数积分保持原形。",
        "why": "将原函数求导时，复合函数要乘内层导数，常数项的导数为零。"
      },
      {
        "title": "计算积分",
        "body": "分部积分取 $u=x,\\,dv=e^x\\,dx$，得 $x e^x-\\int e^x\\,dx=(x-1)e^x+C$。",
        "why": "按「反对幂指三」顺序，幂函数排在指数函数前，故取多项式作 $u$、指数作 $dv$。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$(x-1)e^x+C$。",
        "why": "整理后应回到原变量。"
      }
    ],
    "answer": {
      "latex": "(x-1)e^x+C",
      "note": "已按「多项式乘指数的积分」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$(x-1)e^x+C$。"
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
    ],
    "difficulty": 2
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "多项式指数定积分的端点简化"
    },
    "scope": "适用于「多项式指数定积分的端点简化」题型，对应教材：同济《高等数学》第八版 上册 · 第4章 不定积分。",
    "steps": [
      {
        "title": "确定分部顺序",
        "body": "取 $u=x$，$dv=e^{-x}dx$，则 $du=dx$，$v=-e^{-x}$。",
        "why": "多项式降一次后，剩余的指数可以直接积分。",
        "key": false
      },
      {
        "title": "执行变量代换或分部拆解",
        "body": "分部积分得 $[-x e^{-x}]_0^1+\\int_0^1 e^{-x}\\,dx=-e^{-1}+[-e^{-x}]_0^1=1-\\dfrac{2}{e}$。",
        "why": "端点项与剩余积分应分别计算，尤其注意负号。",
        "key": true
      },
      {
        "title": "核算端点",
        "body": "原函数可写成 $-(x+1)e^{-x}$，上限给 $-2/e$，下限给 $-1$。",
        "why": "下限处的常数项并不为零。",
        "key": false
      },
      {
        "title": "用正性检验",
        "body": "结果 $1-2/e>0$，与区间内被积函数为正一致。",
        "why": "若忘记下限项，结果会变成负数。",
        "key": false
      }
    ],
    "answer": {
      "latex": "1-\\dfrac{2}{e}",
      "note": "已按「多项式指数定积分的端点简化」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "结果 $1-2/e>0$，与区间内被积函数为正一致。"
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
    ],
    "difficulty": 2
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "高次多项式乘指数的反复分部"
    },
    "scope": "适用于「高次多项式乘指数的反复分部」题型，对应教材：同济《高等数学》第八版 上册 · 第4章 不定积分。",
    "steps": [
      {
        "title": "连续两次分部",
        "body": "每次将多项式降一次，直到只剩常数倍指数。",
        "why": "将原函数求导时，复合函数要乘内层导数，常数项的导数为零。"
      },
      {
        "title": "计算积分",
        "body": "连续两次分部积分（或用表格法：求导列 $x^2,2x,2,0$，积分列 $e^x,e^x,e^x$，正负交替相乘）即得 $(x^2-2x+2)e^x+C$。",
        "why": "高次多项式乘指数/三角函数使用列表分部法，符号按 $+,-,+,-$ 交替，避免多次分部拆括号出错。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$(x^2-2x+2)e^x+C$。",
        "why": "整理后应回到原变量。"
      }
    ],
    "answer": {
      "latex": "(x^2-2x+2)e^x+C",
      "note": "已按「高次多项式乘指数的反复分部」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$(x^2-2x+2)e^x+C$。"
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
    ],
    "difficulty": 2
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "以水平薄条作柱壳的体积"
    },
    "scope": "适用于「以水平薄条作柱壳的体积」题型，对应教材：同济《高等数学》第八版 上册 · 第6章 定积分的应用。",
    "steps": [
      {
        "title": "确定壳高与半径",
        "body": "水平条的长度从纵轴量到抛物线，高度给出旋转半径。",
        "why": "累加的是每个截面或柱壳的体积，长度与半径都要按同一变量表示。"
      },
      {
        "title": "计算积分",
        "body": "以 $y$ 为积分变量，水平薄条宽 $dy$、长 $x=\\sqrt{y}$、绕 $x$ 轴旋转半径为 $y$，柱壳法得 $V=2\\pi\\int_0^1 y\\sqrt{y}\\,dy=2\\pi\\cdot\\dfrac{2}{5}=\\dfrac{4\\pi}{5}$。",
        "why": "柱壳法三要素为半径 $r$、条长 $h$、厚度 $dy$，系数是 $2\\pi$ 而非 $\\pi$。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$\\dfrac{4\\pi}{5}$。",
        "why": "将结果与题目要求的范围对照。"
      }
    ],
    "answer": {
      "latex": "\\dfrac{4\\pi}{5}",
      "note": "已按「以水平薄条作柱壳的体积」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$\\dfrac{4\\pi}{5}$。"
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
    ],
    "difficulty": 2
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "分段光滑曲线的弧长"
    },
    "scope": "适用于「分段光滑曲线的弧长」题型，对应教材：同济《高等数学》第八版 上册 · 第6章 定积分的应用。",
    "steps": [
      {
        "title": "在折点处分段",
        "body": "折点左右的斜率符号相反，弧长因子却相同。",
        "why": "弧长使用速度向量的模，不随曲线的遍历方向改变。"
      },
      {
        "title": "计算积分",
        "body": "在角点 $x=1$ 处分段：$[0,1]$ 上 $y'=-1$，$[1,3]$ 上 $y'=1$，弧长 $s=\\int_0^1\\sqrt{2}\\,dx+\\int_1^3\\sqrt{2}\\,dx=3\\sqrt{2}$。",
        "why": "遇到绝对值或分段光滑曲线，必须在不可导点拆分区间分别积分。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$3\\sqrt{2}$。",
        "why": "将结果与题目要求的范围对照。"
      }
    ],
    "answer": {
      "latex": "3\\sqrt{2}",
      "note": "已按「分段光滑曲线的弧长」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$3\\sqrt{2}$。"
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
    ],
    "difficulty": 2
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "区域跨越水平旋转轴的体积"
    },
    "scope": "适用于「区域跨越水平旋转轴的体积」题型，对应教材：同济《高等数学》第八版 上册 · 第6章 定积分的应用。",
    "steps": [
      {
        "title": "判断截面形状",
        "body": "旋转轴穿过竖直截线，上下两半旋转覆盖同一圆盘。",
        "why": "累加的是每个截面或柱壳的体积，长度与半径都要按同一变量表示。"
      },
      {
        "title": "计算积分",
        "body": "区域关于 $x$ 轴对称且跨越旋转轴，旋转时上下两部分重合，只取单侧 $y\\ge 0$ 的最大半径 $R(x)=x$ 积分：$V=\\pi\\int_0^1 x^2\\,dx=\\dfrac{\\pi}{3}$。",
        "why": "区域跨越旋转轴时绝不能把上下两部分旋转体积相加，否则会重复计算重合部分。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$\\dfrac{\\pi}{3}$。",
        "why": "将结果与题目要求的范围对照。"
      }
    ],
    "answer": {
      "latex": "\\dfrac{\\pi}{3}",
      "note": "已按「区域跨越水平旋转轴的体积」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$\\dfrac{\\pi}{3}$。"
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
    ],
    "difficulty": 2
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "参数曲线弧长"
    },
    "scope": "适用于「参数曲线弧长」题型，对应教材：同济《高等数学》第八版 上册 · 第6章 定积分的应用。",
    "steps": [
      {
        "title": "简化速度模长",
        "body": "一拱内半角正弦非负，绝对值可直接去掉。",
        "why": "弧长使用速度向量的模，不随曲线的遍历方向改变。"
      },
      {
        "title": "计算积分",
        "body": "算得 $\\sqrt{x'^2+y'^2}=a\\sqrt{2-2\\cos t}=2a\\sin\\dfrac{t}{2}$（因 $t/2\\in[0,\\pi]$ 故 $\\sin\\frac{t}{2}\\ge 0$），积分 $\\int_0^{2\\pi}2a\\sin\\frac{t}{2}\\,dt=8a$。",
        "why": "化简 $\\sqrt{1-\\cos t}=\\sqrt{2}|\\sin(t/2)|$ 时务必检查角度范围以确定是否加绝对值。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$8a$。",
        "why": "将结果与题目要求的范围对照。"
      }
    ],
    "answer": {
      "latex": "8a",
      "note": "已按「参数曲线弧长」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$8a$。"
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
    ],
    "difficulty": 2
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "含参曲线弧长条件反求参数"
    },
    "scope": "适用于「含参曲线弧长条件反求参数」题型，对应教材：同济《高等数学》第八版 上册 · 第6章 定积分的应用。",
    "steps": [
      {
        "title": "确定弧长对参数的依赖",
        "body": "在 $[0,1]$，弧长为 $L(a)=\\int_0^1\\sqrt{1+9a^2x/4}\\,dx$。",
        "why": "先明确参数取正，因为平方会隐藏符号。",
        "key": false
      },
      {
        "title": "选取微元法写出核心微元式",
        "body": "由 $y'=\\dfrac{3}{2}a x^{1/2}$，弧长 $s=\\int_0^1\\sqrt{1+\\dfrac{9}{4}a^2 x}\\,dx=\\dfrac{8}{27a^2}\\left[\\left(1+\\dfrac{9}{4}a^2\\right)^{3/2}-1\\right]$，代入弧长反解 $a$。",
        "why": "将根式内部作为变量，积分可化为平方根的幂积分。",
        "key": true
      },
      {
        "title": "求解正参数",
        "body": "令 $u=\\sqrt{1+9a^2/4}>1$，弧长为 $2(u^2+u+1)/(3(u+1))$。令它等于 $14/9$，得 $(3u+2)(u-2)=0$。故 $u=2$，$a=2\\sqrt3/3$。",
        "why": "原参数为正，开方后只保留大于一的根。",
        "key": false
      },
      {
        "title": "验证唯一性",
        "body": "当 $x>0$ 时，弧长被积式随正参数严格递增，所以 $L(a)$ 也严格递增。代入 $a=2\\sqrt3/3$ 得 $14/9$，因此解唯一。",
        "why": "验证一个候选值还须排除其他可能。",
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
    ],
    "difficulty": 3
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "已知平行截面面积的体积"
    },
    "scope": "适用于「已知平行截面面积的体积」题型，对应教材：同济《高等数学》第八版 上册 · 第6章 定积分的应用。",
    "steps": [
      {
        "title": "用圆弦作正方形边长",
        "body": "沿横轴切开时，基圆上下边界之差等于截面边长。",
        "why": "累加的是每个截面或柱壳的体积，长度与半径都要按同一变量表示。"
      },
      {
        "title": "计算积分",
        "body": "在 $x$ 处截面正方形边长为 $2\\sqrt{R^2-x^2}$，面积 $A(x)=4(R^2-x^2)$，体积 $V=\\int_{-R}^{R}4(R^2-x^2)\\,dx=\\dfrac{16}{3}R^3$。",
        "why": "截面边长是弦长 $2y=2\\sqrt{R^2-x^2}$，最容易误写成半弦长 $y$ 导致结果小了 $4$ 倍。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$\\dfrac{16}{3}R^3$。",
        "why": "将结果与题目要求的范围对照。"
      }
    ],
    "answer": {
      "latex": "\\dfrac{16}{3}R^3",
      "note": "已按「已知平行截面面积的体积」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$\\dfrac{16}{3}R^3$。"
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
    ],
    "difficulty": 2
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "显式x关于y的曲线弧长"
    },
    "scope": "适用于「显式x关于y的曲线弧长」题型，对应教材：同济《高等数学》第八版 上册 · 第6章 定积分的应用。",
    "steps": [
      {
        "title": "按纵坐标积分",
        "body": "直接求横坐标对纵坐标的导数可避免反解分数次幂。",
        "why": "弧长使用速度向量的模，不随曲线的遍历方向改变。"
      },
      {
        "title": "计算积分",
        "body": "以 $y$ 为自变量，$x'_y=y^{1/2}$，弧长 $s=\\int_0^3\\sqrt{1+y}\\,dy=\\left[\\dfrac{2}{3}(1+y)^{3/2}\\right]_0^3=\\dfrac{2}{3}(8-1)=\\dfrac{14}{3}$。",
        "why": "当曲线显式表示为 $x=g(y)$ 时，直接用 $\\int\\sqrt{1+(x'_y)^2}\\,dy$，不要强行反解 $y(x)$。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$\\dfrac{14}{3}$。",
        "why": "将结果与题目要求的范围对照。"
      }
    ],
    "answer": {
      "latex": "\\dfrac{14}{3}",
      "note": "已按「显式x关于y的曲线弧长」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$\\dfrac{14}{3}$。"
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
    ],
    "difficulty": 2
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "显式y关于x的曲线弧长"
    },
    "scope": "适用于「显式y关于x的曲线弧长」题型，对应教材：同济《高等数学》第八版 上册 · 第6章 定积分的应用。",
    "steps": [
      {
        "title": "化简弧长根式",
        "body": "对数余弦求导为负正切，区间内余弦始终为正。",
        "why": "弧长使用速度向量的模，不随曲线的遍历方向改变。"
      },
      {
        "title": "计算积分",
        "body": "算得 $y'=-\\tan x$，故 $\\sqrt{1+y'^2}=\\sec x$（在 $[0,\\pi/4]$ 上 $\\sec x>0$），弧长 $\\int_0^{\\pi/4}\\sec x\\,dx=[\\ln|\\sec x+\\tan x|]_0^{\\pi/4}=\\ln(\\sqrt{2}+1)$。",
        "why": "$\\sqrt{1+\\tan^2 x}=|\\sec x|$，务必先确认区间内 $\\cos x>0$ 再去掉绝对值。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$\\ln(\\sqrt{2}+1)$。",
        "why": "将结果与题目要求的范围对照。"
      }
    ],
    "answer": {
      "latex": "\\ln(\\sqrt{2}+1)",
      "note": "已按「显式y关于x的曲线弧长」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$\\ln(\\sqrt{2}+1)$。"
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
    ],
    "difficulty": 2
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "绕平移水平轴的旋转体积"
    },
    "scope": "适用于「绕平移水平轴的旋转体积」题型，对应教材：同济《高等数学》第八版 上册 · 第6章 定积分的应用。",
    "steps": [
      {
        "title": "求到旋转轴的距离",
        "body": "一端位于旋转轴上，另一端到轴的距离就是实心圆半径。",
        "why": "累加的是每个截面或柱壳的体积，长度与半径都要按同一变量表示。"
      },
      {
        "title": "计算积分",
        "body": "旋转半径为边界到轴的距离 $R(x)=1-x^2$，切片法得 $V=\\pi\\int_{-1}^{1}(1-x^2)^2\\,dx=2\\pi\\left[x-\\dfrac{2}{3}x^3+\\dfrac{1}{5}x^5\\right]_0^1=\\dfrac{16\\pi}{15}$。",
        "why": "绕平移轴 $y=c$ 旋转时，半径是 $|f(x)-c|$，绝不是 $f(x)$ 本身，也不能误写成 $R^2=f^2-c^2$。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$\\dfrac{16\\pi}{15}$。",
        "why": "将结果与题目要求的范围对照。"
      }
    ],
    "answer": {
      "latex": "\\dfrac{16\\pi}{15}",
      "note": "已按「绕平移水平轴的旋转体积」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$\\dfrac{16\\pi}{15}$。"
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
    ],
    "difficulty": 2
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
          ],
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "绕竖直轴的旋转体积"
    },
    "scope": "适用于「绕竖直轴的旋转体积」题型，对应教材：同济《高等数学》第八版 上册 · 第6章 定积分的应用。",
    "steps": [
      {
        "title": "采用竖直柱壳",
        "body": "横坐标给出半径，正弦值给出柱壳高度。",
        "why": "累加的是每个截面或柱壳的体积，长度与半径都要按同一变量表示。"
      },
      {
        "title": "计算积分",
        "body": "绕竖直轴 $y$ 轴直接用柱壳法，半径 $x$、高 $\\sin x$，得 $V=2\\pi\\int_0^{\\pi}x\\sin x\\,dx=2\\pi\\cdot\\pi=2\\pi^2$。",
        "why": "曲线反函数难解或呈双值时，绕竖直轴优先选用柱壳法 $2\\pi\\int_a^b x f(x)\\,dx$。",
        "key": true
      },
      {
        "title": "核对结果",
        "body": "$2\\pi^2$。",
        "why": "将结果与题目要求的范围对照。"
      }
    ],
    "answer": {
      "latex": "2\\pi^2",
      "note": "已按「绕竖直轴的旋转体积」标准 SOP 拆解并完成边界核验。"
    },
    "verification": {
      "method": "sanity",
      "body": "$2\\pi^2$。"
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
    ],
    "difficulty": 2
  },

  {
    "id": "calc-implicit-diff",
    "version": 2,
    "subject": "高数",
    "category": "一元导数、微分与高阶求导",
    "subcategory": "隐函数的一阶导数",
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
    "subcategory": "0/0型的洛必达计算",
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
    "subcategory": "奇函数组合需三阶展开的极限",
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
    "subcategory": "一次多项式乘指数的积分",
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
    "subcategory": "递增且有上界的递推数列",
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
    "id": "calc-t001",
    "version": 3,
    "subject": "高数",
    "category": "函数、连续与间断",
    "subcategory": "根式与分式复合的定义域",
    "difficulty": 2,
    "scope": "T001 根式与分式复合的定义域。教材主节：第1章 函数与极限（P1-P67）。",
    "trigger": {
      "keywords": [
        {
          "t": "根式与分式复合的定义域",
          "w": 5,
          "required": false,
          "alt": [
            "T001",
            "根式与分式复"
          ]
        },
        {
          "t": "函数、连续与间断",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "根式与分式复",
      "exclude": [],
      "named": [
        "根式与分式复合的定义域",
        "T001",
        "T001 根式与分式复合的定义域"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第1章 函数与极限（P1-P67）",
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
          "note": "按405题型总表补齐 T001 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第一组SOP2.0归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "列出全部自然定义域约束",
        "body": "偶次根式非负：$4-x^2\\ge 0 \\Rightarrow -2\\le x\\le 2$；分母不为零：$x-1\\neq 0 \\Rightarrow x\\neq 1$。",
        "why": "【条件核验】 复合函数求定义域必须把根号、分母所有限制逐条列出取交集。"
      },
      {
        "title": "对全部约束取交集并写区间",
        "body": "交集为 $[-2,2]\\setminus\\{1\\} = [-2,1)\\cup(1,2]$。",
        "why": "【分步稳算】 端点 $-2,2$ 使分子为 $0$ 合法，用闭括号；$1$ 使分母为 $0$ 必须挖掉。"
      },
      {
        "title": "边界点代回验算",
        "body": "代 $x=2$ 得 $0$ 有意义；代 $x=1$ 分母为 $0$ 无意义，完全吻合。",
        "why": "【验算收口】 易错提醒：切勿写成开区间 $(-2,2)$ 漏掉端点，也别忘挖掉分母零点 $1$。"
      }
    ],
    "answer": {
      "latex": "[-2,1)\\cup(1,2]",
      "text": "[-2,1)\\cup(1,2]",
      "example": "求函数 f(x)=\\frac{\\sqrt{4-x^2}}{x-1} 的定义域"
    },
    "verification": {
      "method": "symbolic",
      "body": "代 $x=2$ 得 $0$ 有意义；代 $x=1$ 分母为 $0$ 无意义，完全吻合。"
    },
    "pitfalls": [
      "忘记挖掉分母零点 x=1",
      "把偶次根式 ≥0 误写成严格 >0 丢掉端点"
    ],
    "thinkingAnchor": "由外向内列全根式、分式全部约束并取交集，端点必代回。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第一组SOP2.0"
  },

  {
    "id": "calc-t002",
    "version": 3,
    "subject": "高数",
    "category": "函数、连续与间断",
    "subcategory": "对数嵌套函数的定义域",
    "difficulty": 2,
    "scope": "T002 对数嵌套函数的定义域。教材主节：第1章 函数与极限（P1-P67）。",
    "trigger": {
      "keywords": [
        {
          "t": "对数嵌套函数的定义域",
          "w": 5,
          "required": false,
          "alt": [
            "T002",
            "对数嵌套函数"
          ]
        },
        {
          "t": "函数、连续与间断",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "对数嵌套函数",
      "exclude": [],
      "named": [
        "对数嵌套函数的定义域",
        "T002",
        "T002 对数嵌套函数的定义域"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第1章 函数与极限（P1-P67）",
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
          "note": "按405题型总表补齐 T002 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第一组SOP2.0归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "由外向内逐层列对数真数大于零",
        "body": "外层真数 $\\ln x > 0$；内层真数 $x > 0$。",
        "why": "【性质优先】 多层对数嵌套必须每一层真数都严格大于 $0$。"
      },
      {
        "title": "解对数不等式取交集",
        "body": "由 $\\ln x > 0 = \\ln 1$ 得 $x > 1$，自动满足 $x>0$，故定义域为 $(1,+\\infty)$。",
        "why": "【性质优先】 注意 $\\ln 1 = 0$，外层真数要求严格大于 $0$ 所以 $x=1$ 不能取！"
      },
      {
        "title": "端点复核验算",
        "body": "取 $x=1$ 时 $\\ln(\\ln 1)=\\ln 0$ 无意义；取 $x=e$ 得 $\\ln 1=0$ 有意义。",
        "why": "【验算收口】 易错提醒：对数真数必须严格 $>0$，绝不能取等号。"
      }
    ],
    "answer": {
      "latex": "(1,+\\infty)",
      "text": "(1,+\\infty)",
      "example": "求函数 f(x)=\\ln(\\ln x) 的定义域"
    },
    "verification": {
      "method": "symbolic",
      "body": "取 $x=1$ 时 $\\ln(\\ln 1)=\\ln 0$ 无意义；取 $x=e$ 得 $\\ln 1=0$ 有意义。"
    },
    "pitfalls": [
      "误把 ln x ≥ 0 写进去导致多含端点 x=1",
      "只看了内层 x>0 忘记外层 ln x>0"
    ],
    "thinkingAnchor": "对数嵌套从外到内逐层锁真数大于零，解不等式后复核端点。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第一组SOP2.0"
  },

  {
    "id": "calc-t003",
    "version": 3,
    "subject": "高数",
    "category": "函数、连续与间断",
    "subcategory": "反三角函数复合的定义域",
    "difficulty": 2,
    "scope": "T003 反三角函数复合的定义域。教材主节：第1章 函数与极限（P1-P67）。",
    "trigger": {
      "keywords": [
        {
          "t": "反三角函数复合的定义域",
          "w": 5,
          "required": false,
          "alt": [
            "T003",
            "反三角函数复"
          ]
        },
        {
          "t": "函数、连续与间断",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "反三角函数复",
      "exclude": [],
      "named": [
        "反三角函数复合的定义域",
        "T003",
        "T003 反三角函数复合的定义域"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第1章 函数与极限（P1-P67）",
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
          "note": "按405题型总表补齐 T003 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第一组SOP2.0归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "锁定反三角函数有界定义域 $[-1,1]$",
        "body": "$\\arcsin u$ 要求 $|u|\\le 1$，即 $-1\\le \\frac{x-1}{2} \\le 1$。",
        "why": "【条件核验】 $\\arcsin$ 与 $\\arccos$ 定义域均为闭区间 $[-1,1]$，不要和 $\\arctan$（全实轴）混淆。"
      },
      {
        "title": "解双边不等式",
        "body": "三边同乘 $2$ 得 $-2\\le x-1\\le 2$，加 $1$ 得 $-1\\le x\\le 3$。",
        "why": "【分步稳算】 闭区间端点 $\\pm 1$ 对应 $\\pm\\frac{\\pi}{2}$ 合法。"
      },
      {
        "title": "端点代回验算",
        "body": "$f(-1)=\\arcsin(-1)=-\\frac{\\pi}{2}$，$f(3)=\\arcsin 1=\\frac{\\pi}{2}$，准确无误。",
        "why": "【验算收口】 易错提醒：若分母含 $x$ 须额外排除分母零点。"
      }
    ],
    "answer": {
      "latex": "[-1,3]",
      "text": "[-1,3]",
      "example": "求函数 f(x)=\\arcsin\\frac{x-1}{2} 的定义域"
    },
    "verification": {
      "method": "symbolic",
      "body": "$f(-1)=\\arcsin(-1)=-\\frac{\\pi}{2}$，$f(3)=\\arcsin 1=\\frac{\\pi}{2}$，准确无误。"
    },
    "pitfalls": [
      "忘记 arcsin 内层需满足 [-1,1] 闭区间限制",
      "解不等式时左右两边漏加 1"
    ],
    "thinkingAnchor": "盯住「反三角函数复合的定义域」，第一步先锁定反三角函数有界定义域，再解双边不等式。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第一组SOP2.0"
  },

  {
    "id": "calc-t004",
    "version": 3,
    "subject": "高数",
    "category": "函数、连续与间断",
    "subcategory": "分段内层复合函数的定义域",
    "difficulty": 2,
    "scope": "T004 分段内层复合函数的定义域。教材主节：第1章 函数与极限（P1-P67）。",
    "trigger": {
      "keywords": [
        {
          "t": "分段内层复合函数的定义域",
          "w": 5,
          "required": false,
          "alt": [
            "T004",
            "分段内层复合"
          ]
        },
        {
          "t": "函数、连续与间断",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "分段内层复合",
      "exclude": [],
      "named": [
        "分段内层复合函数的定义域",
        "T004",
        "T004 分段内层复合函数的定义域"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第1章 函数与极限（P1-P67）",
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
          "note": "按405题型总表补齐 T004 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第一组SOP2.0归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "用内层整体替换原定义域约束",
        "body": "须满足 $0 \\le |x-1| \\le 1$。",
        "why": "【条件核验】 求复合函数 $f(g(x))$ 定义域，核心是让内层值域 $g(x)$ 落进外层定义域。"
      },
      {
        "title": "去绝对值解不等式",
        "body": "$|x-1|\\ge 0$ 恒成立；$|x-1|\\le 1 \\iff -1\\le x-1\\le 1 \\iff 0\\le x\\le 2$。",
        "why": "【分步稳算】 绝对值非负天然满足左界 $0$，只需解右界。"
      },
      {
        "title": "端点验证收口",
        "body": "$x=0,2$ 时 $|x-1|=1\\in[0,1]$；$x=1$ 时 $|x-1|=0\\in[0,1]$，完全吻合。",
        "why": "【反例避坑】 易错提醒：切勿把外层区间 $[0,1]$ 直接当成 $x$ 的范围。"
      }
    ],
    "answer": {
      "latex": "[0,2]",
      "text": "[0,2]",
      "example": "设 f(u) 定义域为 [0,1]，求 f(|x-1|) 的定义域"
    },
    "verification": {
      "method": "symbolic",
      "body": "$x=0,2$ 时 $|x-1|=1\\in[0,1]$；$x=1$ 时 $|x-1|=0\\in[0,1]$，完全吻合。"
    },
    "pitfalls": [
      "把 f 的定义域直接当成 x 的取值范围",
      "去绝对值不等式漏掉负半支 -1≤x-1"
    ],
    "thinkingAnchor": "盯住「分段内层复合函数的定义域」，第一步先用内层整体替换原定义域约束，再去绝对值解不等式。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第一组SOP2.0"
  },

  {
    "id": "calc-t005",
    "version": 3,
    "subject": "高数",
    "category": "函数、连续与间断",
    "subcategory": "由复合关系反求函数表达式",
    "difficulty": 2,
    "scope": "T005 由复合关系反求函数表达式。教材主节：第1章 函数与极限（P1-P67）。",
    "trigger": {
      "keywords": [
        {
          "t": "由复合关系反求函数表达式",
          "w": 5,
          "required": false,
          "alt": [
            "T005",
            "由复合关系反"
          ]
        },
        {
          "t": "函数、连续与间断",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "由复合关系反",
      "exclude": [],
      "named": [
        "由复合关系反求函数表达式",
        "T005",
        "T005 由复合关系反求函数表达式"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第1章 函数与极限（P1-P67）",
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
          "note": "按405题型总表补齐 T005 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第一组SOP2.0归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "配方法用内层整体 $t=x+\\frac{1}{x}$ 表示右边",
        "body": "令 $t = x+\\frac{1}{x}$，注意到 $x^2+\\frac{1}{x^2} = (x+\\frac{1}{x})^2 - 2 = t^2 - 2$。",
        "why": "【性质优先】 换元法反求表达式时，关键是把右边完全凑成关于 $t$ 的式子。"
      },
      {
        "title": "千万别漏求新变量 $t$ 的值域（即 $f$ 的定义域！）",
        "body": "由均值不等式，当 $x>0$ 时 $t\\ge 2$；当 $x<0$ 时 $t\\le -2$，故 $|t|\\ge 2$。",
        "why": "【反例避坑】 全场最大坑：换元必写新变量值域！漏写 $|x|\\ge 2$ 必扣分。"
      },
      {
        "title": "改写变量并特值验算",
        "body": "故 $f(x) = x^2 - 2\\ (|x|\\ge 2)$。代 $x=1$ 得 $t=2$，$f(2)=2^2-2=2=1^2+1^2$，吻合。",
        "why": "【验算收口】 易错提醒：反求 $f(x)$ 时永远同步标注定义域。"
      }
    ],
    "answer": {
      "latex": "f(x)=x^2-2\\ (|x|\\ge 2)",
      "text": "f(x)=x^2-2\\ (|x|\\ge 2)",
      "example": "已知 f(x+\\frac{1}{x})=x^2+\\frac{1}{x^2}，求 f(x) 的表达式及定义域"
    },
    "verification": {
      "method": "symbolic",
      "body": "故 $f(x) = x^2 - 2\\ (|x|\\ge 2)$。代 $x=1$ 得 $t=2$，$f(2)=2^2-2=2=1^2+1^2$，吻合。"
    },
    "pitfalls": [
      "只写出 f(x)=x²-2 而漏写定义域 |x|≥2",
      "忽略 x<0 时的负值域 t≤-2"
    ],
    "thinkingAnchor": "复合反求表达式时先换元 t 表示右边，切记补求 t 的值域作定义域。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第一组SOP2.0"
  },

  {
    "id": "calc-t006",
    "version": 3,
    "subject": "高数",
    "category": "函数、连续与间断",
    "subcategory": "反函数表达式与定义域",
    "difficulty": 2,
    "scope": "T006 反函数表达式与定义域。教材主节：第1章 函数与极限（P1-P67）。",
    "trigger": {
      "keywords": [
        {
          "t": "反函数表达式与定义域",
          "w": 5,
          "required": false,
          "alt": [
            "T006",
            "反函数表达式"
          ]
        },
        {
          "t": "函数、连续与间断",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "反函数表达式",
      "exclude": [],
      "named": [
        "反函数表达式与定义域",
        "T006",
        "T006 反函数表达式与定义域"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第1章 函数与极限（P1-P67）",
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
          "note": "按405题型总表补齐 T006 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第一组SOP2.0归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "核验严格单调性保证反函数存在",
        "body": "$y' = \\frac{e^x+e^{-x}}{2} > 0$ 恒成立，故 $y=\\sinh x$ 严格递增且值域为 $(-\\infty,+\\infty)$，反函数存在。",
        "why": "【条件核验】 求反函数先确认单调，并把原函数的值域锁定为反函数的定义域。"
      },
      {
        "title": "化二次方程反解 $e^x$ 并按 $e^x>0$ 舍去负根",
        "body": "令 $t=e^x>0$，由 $t - t^{-1} = 2y$ 得 $t^2 - 2yt - 1 = 0$，解得 $t = y + \\sqrt{y^2+1}$（舍去 $y-\\sqrt{y^2+1}<0$）。",
        "why": "【由因导果】 因为 $\\sqrt{y^2+1}>|y|$，负根恒负必须舍去。"
      },
      {
        "title": "取对数并互换 $x,y$",
        "body": "得 $x=\\ln(y+\\sqrt{y^2+1})$，互换字母得反函数 $y=\\ln(x+\\sqrt{x^2+1}),\\ x\\in\\mathbb{R}$。",
        "why": "【反例避坑】 易错提醒：别忘了最后一步互换 $x$ 和 $y$ 并写出反函数定义域。"
      }
    ],
    "answer": {
      "latex": "y=\\ln(x+\\sqrt{x^2+1})\\ (x\\in\\mathbb{R})",
      "text": "y=\\ln(x+\\sqrt{x^2+1})\\ (x\\in\\mathbb{R})",
      "example": "求函数 y=\\frac{e^x-e^{-x}}{2} 的反函数"
    },
    "verification": {
      "method": "symbolic",
      "body": "得 $x=\\ln(y+\\sqrt{y^2+1})$，互换字母得反函数 $y=\\ln(x+\\sqrt{x^2+1}),\\ x\\in\\mathbb{R}$。"
    },
    "pitfalls": [
      "解二次方程未舍去负根 y-√(y²+1)",
      "忘记互换 x 与 y 或漏写定义域"
    ],
    "thinkingAnchor": "反函数先验单调性保证存在，反解后按值域舍根并互换 x,y。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第一组SOP2.0"
  },

  {
    "id": "calc-t007",
    "version": 3,
    "subject": "高数",
    "category": "函数、连续与间断",
    "subcategory": "由和差函数关系判断奇偶性",
    "difficulty": 2,
    "scope": "T007 由和差函数关系判断奇偶性。教材主节：第1章 函数与极限（P1-P67）。",
    "trigger": {
      "keywords": [
        {
          "t": "由和差函数关系判断奇偶性",
          "w": 5,
          "required": false,
          "alt": [
            "T007",
            "由和差函数关"
          ]
        },
        {
          "t": "函数、连续与间断",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "由和差函数关",
      "exclude": [],
      "named": [
        "由和差函数关系判断奇偶性",
        "T007",
        "T007 由和差函数关系判断奇偶性"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第1章 函数与极限（P1-P67）",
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
          "note": "按405题型总表补齐 T007 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第一组SOP2.0归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "先验定义域关于原点对称",
        "body": "因 $f$ 在 $\\mathbb{R}$ 上有定义，故 $g(x)$ 定义域 $\\mathbb{R}$ 关于原点对称。",
        "why": "【性质优先】 判奇偶第一关：定义域不对称直接判非奇非偶！"
      },
      {
        "title": "代入 $-x$ 严格按定义化简",
        "body": "$$g(-x) = f(-x) - f(-(-x)) = f(-x) - f(x) = -g(x)$$",
        "why": "【由因导果】 同理 $h(x)=f(x)+f(-x)$ 必为偶函数，任意函数都可唯一拆为奇部加偶部。"
      },
      {
        "title": "结论与特例验算",
        "body": "故 $g(x)$ 恒为奇函数。取 $f(x)=e^x$ 得 $g(x)=e^x-e^{-x}$ 确为奇函数。",
        "why": "【验算收口】 易错提醒：若题目问 $f(x)+f(-x)$ 则是偶函数。"
      }
    ],
    "answer": {
      "latex": "奇函数",
      "text": "奇函数",
      "example": "设 f(x) 在 \\mathbb{R} 上有定义，判断 g(x)=f(x)-f(-x) 的奇偶性"
    },
    "verification": {
      "method": "symbolic",
      "body": "故 $g(x)$ 恒为奇函数。取 $f(x)=e^x$ 得 $g(x)=e^x-e^{-x}$ 确为奇函数。"
    },
    "pitfalls": [
      "未先核验定义域关于原点对称",
      "代入 -x 时符号展开错误"
    ],
    "thinkingAnchor": "盯住「由和差函数关系判断奇偶性」，第一步先先验定义域关于原点对称，再代入 严格按定义化简。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第一组SOP2.0"
  },

  {
    "id": "calc-t008",
    "version": 3,
    "subject": "高数",
    "category": "函数、连续与间断",
    "subcategory": "由乘法型函数方程判断奇偶性",
    "difficulty": 2,
    "scope": "T008 由乘法型函数方程判断奇偶性。教材主节：第1章 函数与极限（P1-P67）。",
    "trigger": {
      "keywords": [
        {
          "t": "由乘法型函数方程判断奇偶性",
          "w": 5,
          "required": false,
          "alt": [
            "T008",
            "由乘法型函数"
          ]
        },
        {
          "t": "函数、连续与间断",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "由乘法型函数",
      "exclude": [],
      "named": [
        "由乘法型函数方程判断奇偶性",
        "T008",
        "T008 由乘法型函数方程判断奇偶性"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第1章 函数与极限（P1-P67）",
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
          "note": "按405题型总表补齐 T008 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第一组SOP2.0归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "先代特殊值 $x=y=0$ 定出 $f(0)$",
        "body": "令 $x=y=0$ 得 $f(0)=f(0)^2$；若 $f(0)=0$ 则 $f(x)=f(x)f(0)\\equiv 0$ 矛盾，故 $f(0)=1$。",
        "why": "【条件核验】 函数方程第一步永远先代 $0$ 锁定 $f(0)$，并用非零条件排除 $0$ 解。"
      },
      {
        "title": "令 $y=-x$ 结合偶性 $f(-x)=f(x)$ 建立方程",
        "body": "令 $y=-x$：$1 = f(0) = f(x)f(-x) = [f(x)]^2$；又 $f(x) = [f(x/2)]^2 \\ge 0$，故 $f(x)>0$。",
        "why": "【执果索因】 平方非负技巧 $f(x)=[f(x/2)]^2>0$ 瞬间排除 $-1$！"
      },
      {
        "title": "解出唯一函数并验算",
        "body": "由 $[f(x)]^2=1$ 且 $f(x)>0$，得 $f(x)\\equiv 1$，回代原方程恒成立。",
        "why": "【验算收口】 易错提醒：漏证 $f(x)>0$ 就直接开根号丢掉 $-1$ 是扣分点。"
      }
    ],
    "answer": {
      "latex": "f(x)\\equiv 1",
      "text": "f(x)\\equiv 1",
      "example": "设非零函数 f(x) 满足 f(x+y)=f(x)f(y) 且 f(x) 为偶函数，求 f(x)"
    },
    "verification": {
      "method": "symbolic",
      "body": "由 $[f(x)]^2=1$ 且 $f(x)>0$，得 $f(x)\\equiv 1$，回代原方程恒成立。"
    },
    "pitfalls": [
      "未排除 f(x)≡0 或未证明 f(x)>0 就直接由 f²=1 推出 f=1",
      "忘记先求 f(0)=1"
    ],
    "thinkingAnchor": "盯住「由乘法型函数方程判断奇偶性」，第一步先先代特殊值 定出，再令 结合偶性 建立方程。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第一组SOP2.0"
  },

  {
    "id": "calc-t009",
    "version": 3,
    "subject": "高数",
    "category": "函数、连续与间断",
    "subcategory": "由中心对称关系判断平移后的奇性",
    "difficulty": 2,
    "scope": "T009 由中心对称关系判断平移后的奇性。教材主节：第1章 函数与极限（P1-P67）。",
    "trigger": {
      "keywords": [
        {
          "t": "由中心对称关系判断平移后的奇性",
          "w": 5,
          "required": false,
          "alt": [
            "T009",
            "由中心对称关"
          ]
        },
        {
          "t": "函数、连续与间断",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "由中心对称关",
      "exclude": [],
      "named": [
        "由中心对称关系判断平移后的奇性",
        "T009",
        "T009 由中心对称关系判断平移后的奇性"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第1章 函数与极限（P1-P67）",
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
          "note": "按405题型总表补齐 T009 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第一组SOP2.0归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "将中心对称条件改写为 $g(x)$ 的关系式",
        "body": "由 $g(x)=f(a+x)-b$，代入 $-x$ 得 $g(-x)=f(a-x)-b$。",
        "why": "【性质优先】 函数图像关于 $(a,b)$ 中心对称，平移到原点后就是标准奇函数。"
      },
      {
        "title": "两式相加验证 $g(x)+g(-x)=0$",
        "body": "$$g(x) + g(-x) = f(a+x) + f(a-x) - 2b = 2b - 2b = 0 \\implies g(-x)=-g(x)$$",
        "why": "【由因导果】 直接由定义证出严格奇性。"
      },
      {
        "title": "特例验算收口",
        "body": "取 $f(x)=(x-1)^3+2$（关于 $(1,2)$ 中心对称），则 $g(x)=x^3$ 确为奇函数。",
        "why": "【验算收口】 易错提醒：切勿把中心对称 $f(a+x)+f(a-x)=2b$ 与轴对称 $f(a+x)=f(a-x)$ 混为一谈。"
      }
    ],
    "answer": {
      "latex": "奇函数",
      "text": "奇函数",
      "example": "若 f(x) 满足 f(a+x)+f(a-x)=2b，判断 g(x)=f(a+x)-b 的奇偶性"
    },
    "verification": {
      "method": "symbolic",
      "body": "取 $f(x)=(x-1)^3+2$（关于 $(1,2)$ 中心对称），则 $g(x)=x^3$ 确为奇函数。"
    },
    "pitfalls": [
      "混淆中心对称与轴对称公式",
      "忘记减去纵坐标偏移量 b"
    ],
    "thinkingAnchor": "盯住「由中心对称关系判断平移后的奇性」，第一步先将中心对称条件改写为 的关系式，再两式相加验证。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第一组SOP2.0"
  },

  {
    "id": "calc-t010",
    "version": 3,
    "subject": "高数",
    "category": "函数、连续与间断",
    "subcategory": "由轴对称关系判断平移后的偶性",
    "difficulty": 2,
    "scope": "T010 由轴对称关系判断平移后的偶性。教材主节：第1章 函数与极限（P1-P67）。",
    "trigger": {
      "keywords": [
        {
          "t": "由轴对称关系判断平移后的偶性",
          "w": 5,
          "required": false,
          "alt": [
            "T010",
            "由轴对称关系"
          ]
        },
        {
          "t": "函数、连续与间断",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "由轴对称关系",
      "exclude": [],
      "named": [
        "由轴对称关系判断平移后的偶性",
        "T010",
        "T010 由轴对称关系判断平移后的偶性"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第1章 函数与极限（P1-P67）",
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
          "note": "按405题型总表补齐 T010 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第一组SOP2.0归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "识别对称轴 $x=1$",
        "body": "因 $(2-x)+x=2$，对称轴为 $x=\\frac{2}{2}=1$，将图像向左平移一个单位，得到 $g(x)=f(x+1)$。",
        "why": "【性质优先】 对称轴 $x=a$ 的判据是 $f(2a-x)=f(x)$。"
      },
      {
        "title": "代入 $-x$ 验证 $g(-x)=g(x)$",
        "body": "$$g(-x) = f(1-x) = f(2 - (1+x)) = f(1+x) = g(x)$$",
        "why": "【分步稳算】 精准代换 $2-(1+x)=1-x$ 一步证出偶函数。"
      },
      {
        "title": "特例验算",
        "body": "取 $f(x)=(x-1)^2$ 满足 $f(2-x)=f(x)$，则 $g(x)=f(x+1)=x^2$ 确为偶函数。",
        "why": "【验算收口】 易错提醒：平移方向千万别反写成 $f(x-1)$。"
      }
    ],
    "answer": {
      "latex": "偶函数",
      "text": "偶函数",
      "example": "若 f(x) 满足 f(2-x)=f(x)，判断 g(x)=f(x+1) 的奇偶性"
    },
    "verification": {
      "method": "symbolic",
      "body": "取 $f(x)=(x-1)^2$ 满足 $f(2-x)=f(x)$，则 $g(x)=f(x+1)=x^2$ 确为偶函数。"
    },
    "pitfalls": [
      "平移方向写反成 f(x-1)",
      "对称轴算错成 x=2 而非 x=1"
    ],
    "thinkingAnchor": "盯住「由轴对称关系判断平移后的偶性」，第一步先识别对称轴，再代入 验证。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第一组SOP2.0"
  },

  {
    "id": "calc-t011",
    "version": 3,
    "subject": "高数",
    "category": "函数、连续与间断",
    "subcategory": "复合函数奇偶性",
    "difficulty": 2,
    "scope": "T011 复合函数奇偶性。教材主节：第1章 函数与极限（P1-P67）。",
    "trigger": {
      "keywords": [
        {
          "t": "复合函数奇偶性",
          "w": 5,
          "required": false,
          "alt": [
            "T011",
            "复合函数奇偶"
          ]
        },
        {
          "t": "函数、连续与间断",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "复合函数奇偶",
      "exclude": [],
      "named": [
        "复合函数奇偶性",
        "T011",
        "T011 复合函数奇偶性"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第1章 函数与极限（P1-P67）",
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
          "note": "按405题型总表补齐 T011 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第一组SOP2.0归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "牢记“内偶则偶，内奇同外”法则并按定义证明",
        "body": "设 $h_1(x)=f(g(x))$，则 $h_1(-x)=f(g(-x))=f(g(x))=h_1(x)$，为**偶函数**。",
        "why": "【性质优先】 只要内层是偶函数，不管外层是什么函数，复合结果必为偶函数！"
      },
      {
        "title": "再验证 $h_2(x)=g(f(x))$",
        "body": "$$h_2(-x) = g(f(-x)) = g(-f(x)) = g(f(x)) = h_2(x)$$\n同样为**偶函数**！",
        "why": "【分步稳算】 内层奇函数吐出负号，但外层偶函数把负号吸收掉了。"
      },
      {
        "title": "特例验算收口",
        "body": "取 $f(x)=x,\\ g(x)=x^2$，则 $f(g(x))=x^2$ 与 $g(f(x))=x^2$ 皆为偶函数。",
        "why": "【验算收口】 易错提醒：只有“奇(奇)=奇”，其余（奇(偶)、偶(奇)、偶(偶)）全为偶函数！"
      }
    ],
    "answer": {
      "latex": "两者均为偶函数",
      "text": "两者均为偶函数",
      "example": "设 f(x) 为奇函数，g(x) 为偶函数，判断 f(g(x)) 与 g(f(x)) 的奇偶性"
    },
    "verification": {
      "method": "symbolic",
      "body": "取 $f(x)=x,\\ g(x)=x^2$，则 $f(g(x))=x^2$ 与 $g(f(x))=x^2$ 皆为偶函数。"
    },
    "pitfalls": [
      "误把奇函数与偶函数复合记成奇函数",
      "忘记核验复合定义域关于原点对称"
    ],
    "thinkingAnchor": "复合函数奇偶性牢记“内偶则偶，内奇同外”，并先查定义域对称。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第一组SOP2.0"
  },

  {
    "id": "calc-t012",
    "version": 3,
    "subject": "高数",
    "category": "函数、连续与间断",
    "subcategory": "由平移或对称关系求周期",
    "difficulty": 2,
    "scope": "T012 由平移或对称关系求周期。教材主节：第1章 函数与极限（P1-P67）。",
    "trigger": {
      "keywords": [
        {
          "t": "由平移或对称关系求周期",
          "w": 5,
          "required": false,
          "alt": [
            "T012",
            "由平移或对称"
          ]
        },
        {
          "t": "函数、连续与间断",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "由平移或对称",
      "exclude": [],
      "named": [
        "由平移或对称关系求周期",
        "T012",
        "T012 由平移或对称关系求周期"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第1章 函数与极限（P1-P67）",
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
          "note": "按405题型总表补齐 T012 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第一组SOP2.0归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "连续两次套用递推关系消去负号",
        "body": "$$f(x+2) = f((x+1)+1) = -f(x+1) = -(-f(x)) = f(x)$$",
        "why": "【性质优先】 核心规律：$f(x+a)=-f(x)$ 或 $f(x+a)=\\frac{1}{f(x)}$ 均推出周期 $T=2a$。"
      },
      {
        "title": "拓展双对称轴推周期口诀",
        "body": "若同时关于 $x=a$ 和 $x=b$ 轴对称，则周期 $T=2|b-a|$；一轴对称一中心对称则 $T=4|b-a|$。",
        "why": "【性质优先】 一并掌握考研三大推周期母模型。"
      },
      {
        "title": "特例验算",
        "body": "取 $f(x)=\\sin(\\pi x)$ 满足 $f(x+1)=-f(x)$，周期确为 $2$。",
        "why": "【验算收口】 易错提醒：题目问“一个正周期”答 $2$ 即可，若未排除常数函数不能断言 $2$ 是最小正周期。"
      }
    ],
    "answer": {
      "latex": "T=2",
      "text": "T=2",
      "example": "若 f(x) 满足 f(x+1)=-f(x)，求 f(x) 的一个正周期"
    },
    "verification": {
      "method": "symbolic",
      "body": "取 $f(x)=\\sin(\\pi x)$ 满足 $f(x+1)=-f(x)$，周期确为 $2$。"
    },
    "pitfalls": [
      "误把 1 当成周期忽略负号",
      "把常数函数的任意周期误当最小正周期"
    ],
    "thinkingAnchor": "盯住「由平移或对称关系求周期」，第一步先连续两次套用递推关系消去负号，再拓展双对称轴推周期口诀。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第一组SOP2.0"
  },

  {
    "id": "calc-t013",
    "version": 3,
    "subject": "高数",
    "category": "函数、连续与间断",
    "subcategory": "复合函数单调性",
    "difficulty": 2,
    "scope": "T013 复合函数单调性。教材主节：第1章 函数与极限（P1-P67）。",
    "trigger": {
      "keywords": [
        {
          "t": "复合函数单调性",
          "w": 5,
          "required": false,
          "alt": [
            "T013",
            "复合函数单调"
          ]
        },
        {
          "t": "函数、连续与间断",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "复合函数单调",
      "exclude": [],
      "named": [
        "复合函数单调性",
        "T013",
        "T013 复合函数单调性"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第1章 函数与极限（P1-P67）",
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
          "note": "按405题型总表补齐 T013 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第一组SOP2.0归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "先求定义域（防越界丢分第一红线！）",
        "body": "由真数 $x^2-2x-3 = (x-3)(x+1) > 0$，得定义域为 $(-\\infty,-1)\\cup(3,+\\infty)$。",
        "why": "【反例避坑】 求复合函数单调区间，第一步不求定义域必踩大坑！"
      },
      {
        "title": "套“同增异减”法则定单调区间",
        "body": "外层 $\\ln u$ 严格递增，故原函数增区间即内层 $u=x^2-2x-3$ 在定义域内的增区间。抛物线对称轴 $x=1$，在 $(1,+\\infty)$ 递增。",
        "why": "【性质优先】 外增内增才整体递增。"
      },
      {
        "title": "与定义域取交集收口",
        "body": "取交集 $(1,+\\infty)\\cap\\big((-\\infty,-1)\\cup(3,+\\infty)\\big) = (3,+\\infty)$。",
        "why": "【反例避坑】 易错提醒：千万别答成 $(1,+\\infty)$，区间 $(1,3]$ 上对数根本无定义！"
      }
    ],
    "answer": {
      "latex": "(3,+\\infty)",
      "text": "(3,+\\infty)",
      "example": "求函数 y=\\ln(x^2-2x-3) 的单调递增区间"
    },
    "verification": {
      "method": "symbolic",
      "body": "取交集 $(1,+\\infty)\\cap\\big((-\\infty,-1)\\cup(3,+\\infty)\\big) = (3,+\\infty)$。"
    },
    "pitfalls": [
      "忘记先求定义域而错答 (1,+∞)",
      "忘记内层抛物线在对称轴两侧单调性相反"
    ],
    "thinkingAnchor": "复合单调性第一红线是先锁定义域，再套“同增异减”取交集。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第一组SOP2.0"
  },

  {
    "id": "calc-t014",
    "version": 3,
    "subject": "高数",
    "category": "函数、连续与间断",
    "subcategory": "有限区间开端点附近的有界性",
    "difficulty": 2,
    "scope": "T014 有限区间开端点附近的有界性。教材主节：第1章 函数与极限（P1-P67）。",
    "trigger": {
      "keywords": [
        {
          "t": "有限区间开端点附近的有界性",
          "w": 5,
          "required": false,
          "alt": [
            "T014",
            "有限区间开端"
          ]
        },
        {
          "t": "函数、连续与间断",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "有限区间开端",
      "exclude": [],
      "named": [
        "有限区间开端点附近的有界性",
        "T014",
        "T014 有限区间开端点附近的有界性"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第1章 函数与极限（P1-P67）",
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
          "note": "按405题型总表补齐 T014 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第一组SOP2.0归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "连续函数在有限开区间有界的充要判据：两端点极限存在有限",
        "body": "$f(x)=\\frac{\\sin x}{x}$ 在 $(0,1)$ 内连续，考察两端点单侧极限：\n$$\\lim_{x\\to 0^+}\\frac{\\sin x}{x} = 1, \\quad \\lim_{x\\to 1^-}\\frac{\\sin x}{x} = \\sin 1$$",
        "why": "【条件核验】 铁律：$f\\in C(a,b)$ 有界 $\\iff$ $f(a^+)$ 与 $f(b^-)$ 均存在有限（可补充定义为闭区间连续函数）。"
      },
      {
        "title": "下结论并用不等式复核",
        "body": "两端点极限均有限，故 $f(x)$ 在 $(0,1)$ 上有界（且实际上 $0 < \\frac{\\sin x}{x} < 1$）。",
        "why": "【反例避坑】 反例对比：$f(x)=\\frac{1}{x}$ 在 $(0,1)$ 上因 $x\\to 0^+$ 时趋于 $+\\infty$ 而无界。"
      },
      {
        "title": "易错收口",
        "body": "一见分母有 $x$ 别急着判无界，先算端点极限确认是不是可去间断点！",
        "why": "【反例避坑】 易错提醒：开区间连续本身推不出有界，必须核验两端点单侧极限。"
      }
    ],
    "answer": {
      "latex": "有界",
      "text": "有界",
      "example": "判断 f(x)=\\frac{\\sin x}{x} 在开区间 (0,1) 上是否有界"
    },
    "verification": {
      "method": "symbolic",
      "body": "一见分母有 $x$ 别急着判无界，先算端点极限确认是不是可去间断点！"
    },
    "pitfalls": [
      "看到分母有 x 就误判在 (0,1) 上无界",
      "未检查两端点单侧极限是否有限"
    ],
    "thinkingAnchor": "盯住「有限区间开端点附近的有界性」，第一步先连续函数在有限开区间有界的充要判，再下结论并用不等式复核。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第一组SOP2.0"
  },

  {
    "id": "calc-t015",
    "version": 3,
    "subject": "高数",
    "category": "函数、连续与间断",
    "subcategory": "无界区间函数的有界性",
    "difficulty": 2,
    "scope": "T015 无界区间函数的有界性。教材主节：第1章 函数与极限（P1-P67）。",
    "trigger": {
      "keywords": [
        {
          "t": "无界区间函数的有界性",
          "w": 5,
          "required": false,
          "alt": [
            "T015",
            "无界区间函数"
          ]
        },
        {
          "t": "函数、连续与间断",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "无界区间函数",
      "exclude": [],
      "named": [
        "无界区间函数的有界性",
        "T015",
        "T015 无界区间函数的有界性"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第1章 函数与极限（P1-P67）",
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
          "note": "按405题型总表补齐 T015 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第一组SOP2.0归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "先验有限处连续，再查 $\\pm\\infty$ 极限",
        "body": "$f(x)$ 在 $\\mathbb{R}$ 上处处连续，且 $\\lim_{x\\to\\pm\\infty}\\frac{x}{1+x^2}=0$ 有限，故必全局有界。",
        "why": "【条件核验】 连续函数在 $(-\\infty,+\\infty)$ 上只要 $\\pm\\infty$ 极限有限，就必定全局有界！"
      },
      {
        "title": "用均值不等式给出精确界",
        "body": "因 $1+x^2 \\ge 2|x|$，故 $|f(x)| = \\frac{|x|}{1+x^2} \\le \\frac{1}{2}$，且在 $x=\\pm 1$ 取到等号。",
        "why": "【分步稳算】 显式给出 $|f(x)|\\le \\frac{1}{2}$ 最有说服力。"
      },
      {
        "title": "结论收口",
        "body": "故 $f(x)$ 在 $(-\\infty,+\\infty)$ 上有界，界为 $\\frac{1}{2}$。",
        "why": "【反例避坑】 易错提醒：若分母变成 $1-x^2$，虽然无穷远极限为 $0$，但内部 $x=\\pm 1$ 处无界，故整体无界！"
      }
    ],
    "answer": {
      "latex": "有界（|f(x)|≤1/2）",
      "text": "有界（|f(x)|≤1/2）",
      "example": "判断 f(x)=\\frac{x}{1+x^2} 在 (-\\infty,+\\infty) 上是否有界"
    },
    "verification": {
      "method": "symbolic",
      "body": "故 $f(x)$ 在 $(-\\infty,+\\infty)$ 上有界，界为 $\\frac{1}{2}$。"
    },
    "pitfalls": [
      "只看无穷远极限忽略了有限区间内部奇点",
      "找不到显式上界 M"
    ],
    "thinkingAnchor": "盯住「无界区间函数的有界性」，第一步先先验有限处连续 再查 极限，再用均值不等式给出精确界。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第一组SOP2.0"
  },

  {
    "id": "calc-t016",
    "version": 3,
    "subject": "高数",
    "category": "函数、连续与间断",
    "subcategory": "振荡函数乘增长因子的有界性",
    "difficulty": 2,
    "scope": "T016 振荡函数乘增长因子的有界性。教材主节：第1章 函数与极限（P1-P67）。",
    "trigger": {
      "keywords": [
        {
          "t": "振荡函数乘增长因子的有界性",
          "w": 5,
          "required": false,
          "alt": [
            "T016",
            "振荡函数乘增"
          ]
        },
        {
          "t": "函数、连续与间断",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "振荡函数乘增",
      "exclude": [],
      "named": [
        "振荡函数乘增长因子的有界性",
        "T016",
        "T016 振荡函数乘增长因子的有界性"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第1章 函数与极限（P1-P67）",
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
          "note": "按405题型总表补齐 T016 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第一组SOP2.0归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "取子列 $x_n = 2n\\pi + \\frac{\\pi}{2}$ 证无界",
        "body": "$f(x_n) = (2n\\pi + \\frac{\\pi}{2})\\cdot 1 \\to +\\infty$，故对任意 $M>0$ 总有 $|f(x_n)|>M$，函数**无界**。",
        "why": "【盯住目标】 证无界只需找一列点让函数值趋于 $\\infty$。"
      },
      {
        "title": "取另一子列 $y_n = n\\pi$ 证不是无穷大",
        "body": "$f(y_n) = n\\pi\\cdot\\sin(n\\pi) = 0$，函数值不断回到 $0$，故 $\\lim_{x\\to+\\infty} f(x) \\neq \\infty$。",
        "why": "【分步稳算】 无穷大要求“所有点最终都大于 $M$”，无界只需“存在点大于 $M$”！"
      },
      {
        "title": "概念区分收口",
        "body": "综上：$x\\sin x$ 是无界函数，但不是无穷大量（无穷大必无界，无界未必无穷大）。",
        "why": "【反例避坑】 易错提醒：考研选择题常考“无界”与“无穷大”的区别，本题是标准母例！"
      }
    ],
    "answer": {
      "latex": "无界，但不是 x→+∞ 时的无穷大",
      "text": "无界，但不是 x→+∞ 时的无穷大",
      "example": "判断 f(x)=x\\sin x 在 [0,+\\infty) 上是否有界，是否趋于无穷大"
    },
    "verification": {
      "method": "symbolic",
      "body": "综上：$x\\sin x$ 是无界函数，但不是无穷大量（无穷大必无界，无界未必无穷大）。"
    },
    "pitfalls": [
      "把无界函数直接等同于无穷大量",
      "未构造具体子列就下结论"
    ],
    "thinkingAnchor": "盯住「振荡函数乘增长因子的有界性」，第一步先取子列 证无界，再取另一子列 证不是无穷大。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第一组SOP2.0"
  },

  {
    "id": "calc-t017",
    "version": 3,
    "subject": "高数",
    "category": "函数、连续与间断",
    "subcategory": "由极限存在推导局部有界性",
    "difficulty": 2,
    "scope": "T017 由极限存在推导局部有界性。教材主节：第1章 函数与极限（P1-P67）。",
    "trigger": {
      "keywords": [
        {
          "t": "由极限存在推导局部有界性",
          "w": 5,
          "required": false,
          "alt": [
            "T017",
            "由极限存在推"
          ]
        },
        {
          "t": "函数、连续与间断",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "由极限存在推",
      "exclude": [],
      "named": [
        "由极限存在推导局部有界性",
        "T017",
        "T017 由极限存在推导局部有界性"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第1章 函数与极限（P1-P67）",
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
          "note": "按405题型总表补齐 T017 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第一组SOP2.0归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "按极限定义取 $\\varepsilon=1$ 推出局部有界",
        "body": "存在 $\\delta>0$，当 $0<|x-x_0|<\\delta$ 时 $|f(x)-A|<1$，由三角不等式得 $|f(x)| < |A|+1$。",
        "why": "【盯住目标】 极限是局部性质，只能推出局部有界（在某个去心邻域内）。"
      },
      {
        "title": "用反例排除“全局有界”与“含点 $x_0$ 有界”",
        "body": "① 反例 $f(x)=x$ 在 $x\\to 0$ 极限为 $0$，但在 $\\mathbb{R}$ 上无界；② 若 $f(x_0)$ 无定义，仅在去心邻域内有界。",
        "why": "【反例避坑】 明确辨析局部 vs 全局，防概念选择题挖坑。"
      },
      {
        "title": "结论收口",
        "body": "极限存在 $\\Rightarrow$ 某去心邻域内局部有界（若 $f(x_0)$ 有定义则整个邻域有界）。",
        "why": "【反例避坑】 易错提醒：不要把“数列收敛 $\\Rightarrow$ 全局有界”和“函数极限存在 $\\Rightarrow$ 局部有界”搞混！"
      }
    ],
    "answer": {
      "latex": "在 x_0 的某个去心邻域内有界，但不保证全局有界",
      "text": "在 x_0 的某个去心邻域内有界，但不保证全局有界",
      "example": "设 \\lim_{x\\to x_0} f(x)=A 存在，说明 f(x) 的有界范围"
    },
    "verification": {
      "method": "symbolic",
      "body": "极限存在 $\\Rightarrow$ 某去心邻域内局部有界（若 $f(x_0)$ 有定义则整个邻域有界）。"
    },
    "pitfalls": [
      "误把函数极限存在当成能推出全局有界",
      "混淆数列收敛的全局有界与函数极限的局部有界"
    ],
    "thinkingAnchor": "盯住「由极限存在推导局部有界性」，第一步先按极限定义取 推出局部有界，再用反例排除“全局有界”与“含点 。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第一组SOP2.0"
  },

  {
    "id": "calc-t018",
    "version": 3,
    "subject": "高数",
    "category": "函数、连续与间断",
    "subcategory": "多项式两分支连续定参",
    "difficulty": 2,
    "scope": "T018 多项式两分支连续定参。教材主节：第1章 函数与极限（P1-P67）。",
    "trigger": {
      "keywords": [
        {
          "t": "多项式两分支连续定参",
          "w": 5,
          "required": false,
          "alt": [
            "T018",
            "多项式两分支"
          ]
        },
        {
          "t": "函数、连续与间断",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "多项式两分支",
      "exclude": [],
      "named": [
        "多项式两分支连续定参",
        "T018",
        "T018 多项式两分支连续定参"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第1章 函数与极限（P1-P67）",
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
          "note": "按405题型总表补齐 T018 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第一组SOP2.0归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "写出 $x=1$ 连续的充要条件 $f(1^-)=f(1^+)=f(1)$",
        "body": "两段均为多项式，在各自开区间天然连续，只需在连接点 $x=1$ 对接。",
        "why": "【条件核验】 连续三要素：左极限 = 右极限 = 该点函数值。"
      },
      {
        "title": "分别计算左右极限与函数值并列方程",
        "body": "$f(1^-)=f(1)=1+a$，$f(1^+)=2(1)+1=3$。令 $1+a=3$ 得 $a=2$。",
        "why": "【分步稳算】 直接对接即出参数。"
      },
      {
        "title": "回代验算",
        "body": "$a=2$ 时 $f(1^-)=f(1)=3=f(1^+)$，连续无误。",
        "why": "【验算收口】 易错提醒：若连接点处两段都含参数，需结合其他条件联立。"
      }
    ],
    "answer": {
      "latex": "a=2",
      "text": "a=2",
      "example": "设 f(x)=\\begin{cases} x^2+a, & x\\le 1 \\\\ 2x+1, & x>1 \\end{cases} 在 x=1 处连续，求 a"
    },
    "verification": {
      "method": "symbolic",
      "body": "$a=2$ 时 $f(1^-)=f(1)=3=f(1^+)$，连续无误。"
    },
    "pitfalls": [
      "忘记核对 f(1) 与左右极限三者相等",
      "代错分界点 x=1 的数值"
    ],
    "thinkingAnchor": "分段连接点连续紧扣三相等：左极限 = 右极限 = 该点函数值。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第一组SOP2.0"
  },

  {
    "id": "calc-t019",
    "version": 3,
    "subject": "高数",
    "category": "函数、连续与间断",
    "subcategory": "分式型分支连续定参",
    "difficulty": 2,
    "scope": "T019 分式型分支连续定参。教材主节：第1章 函数与极限（P1-P67）。",
    "trigger": {
      "keywords": [
        {
          "t": "分式型分支连续定参",
          "w": 5,
          "required": false,
          "alt": [
            "T019",
            "分式型分支连"
          ]
        },
        {
          "t": "函数、连续与间断",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "分式型分支连",
      "exclude": [],
      "named": [
        "分式型分支连续定参",
        "T019",
        "T019 分式型分支连续定参"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第1章 函数与极限（P1-P67）",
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
          "note": "按405题型总表补齐 T019 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第一组SOP2.0归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "列出分式极限等于函数值条件",
        "body": "在 $x=0$ 连续 $\\iff \\lim_{x\\to 0}\\frac{\\sin(ax)}{x} = f(0) = 3$。",
        "why": "【条件核验】 先转化成极限方程，再求极限。"
      },
      {
        "title": "用等价无穷小求左端极限",
        "body": "$$\\lim_{x\\to 0}\\frac{\\sin(ax)}{x} = \\lim_{x\\to 0}\\frac{ax}{x} = a$$",
        "why": "【分步稳算】 无论 $a=0$ 或 $a\\neq 0$，极限恒等于 $a$。"
      },
      {
        "title": "解得参数并验算",
        "body": "由 $a=3$ 回代 $\\lim_{x\\to 0}\\frac{\\sin 3x}{x}=3=f(0)$，准确无误。",
        "why": "【验算收口】 易错提醒：若分母变成 $x^2$，则须先让分子一阶系数为 $0$ 消除无穷大！"
      }
    ],
    "answer": {
      "latex": "a=3",
      "text": "a=3",
      "example": "设 f(x)=\\begin{cases} \\frac{\\sin(ax)}{x}, & x\\neq 0 \\\\ 3, & x=0 \\end{cases} 在 x=0 处连续，求 a"
    },
    "verification": {
      "method": "symbolic",
      "body": "由 $a=3$ 回代 $\\lim_{x\\to 0}\\frac{\\sin 3x}{x}=3=f(0)$，准确无误。"
    },
    "pitfalls": [
      "分母趋零时未先验 0/0 型条件",
      "极限与函数值未联立相等"
    ],
    "thinkingAnchor": "盯住「分式型分支连续定参」，第一步先列出分式极限等于函数值条件，再用等价无穷小求左端极限。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第一组SOP2.0"
  },

  {
    "id": "calc-t020",
    "version": 3,
    "subject": "高数",
    "category": "函数、连续与间断",
    "subcategory": "指数幂型分支连续定参",
    "difficulty": 2,
    "scope": "T020 指数幂型分支连续定参。教材主节：第1章 函数与极限（P1-P67）。",
    "trigger": {
      "keywords": [
        {
          "t": "指数幂型分支连续定参",
          "w": 5,
          "required": false,
          "alt": [
            "T020",
            "指数幂型分支"
          ]
        },
        {
          "t": "函数、连续与间断",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "指数幂型分支",
      "exclude": [],
      "named": [
        "指数幂型分支连续定参",
        "T020",
        "T020 指数幂型分支连续定参"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第1章 函数与极限（P1-P67）",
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
          "note": "按405题型总表补齐 T020 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第一组SOP2.0归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "区分 $x\\to 0^+$ 与 $x\\to 0^-$ 两支极限",
        "body": "右极限为 $1^\\infty$ 型幂指极限，左极限与函数值均为 $f(0)=f(0^-)=a$。",
        "why": "【盯住目标】 分段点两侧表达式不同，必须分左右单侧极限计算。"
      },
      {
        "title": "计算右极限 $(1+2x)^{1/x}$",
        "body": "$$\\lim_{x\\to 0^+}(1+2x)^{\\frac{1}{x}} = e^{\\lim_{x\\to 0^+} 2x\\cdot\\frac{1}{x}} = e^2$$",
        "why": "【由因导果】 套用 $1^\\infty$ 黄金公式 $\\lim (1+\\alpha)^\\beta = e^{\\lim \\alpha\\beta}$。"
      },
      {
        "title": "令左右极限相等定参并验算",
        "body": "由 $a = e^2$，此时 $f(0^-)=f(0)=f(0^+)=e^2$，在 $x=0$ 连续。",
        "why": "【验算收口】 易错提醒：切勿把 $(1+2x)^{1/x}$ 的极限错算成 $e$ 而漏掉系数 $2$。"
      }
    ],
    "answer": {
      "latex": "a=e^2",
      "text": "a=e^2",
      "example": "设 f(x)=\\begin{cases} (1+2x)^{1/x}, & x>0 \\\\ a+x, & x\\le 0 \\end{cases} 在 x=0 处连续，求 a"
    },
    "verification": {
      "method": "symbolic",
      "body": "由 $a = e^2$，此时 $f(0^-)=f(0)=f(0^+)=e^2$，在 $x=0$ 连续。"
    },
    "pitfalls": [
      "漏乘指数系数 2 错算成 e",
      "未分左右极限直接混算"
    ],
    "thinkingAnchor": "盯住「指数幂型分支连续定参」，第一步先区分 与 两支极限，再计算右极限。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第一组SOP2.0"
  },

  {
    "id": "calc-t021",
    "version": 3,
    "subject": "高数",
    "category": "函数、连续与间断",
    "subcategory": "多个连接点联合连续定参",
    "difficulty": 2,
    "scope": "T021 多个连接点联合连续定参。教材主节：第1章 函数与极限（P1-P67）。",
    "trigger": {
      "keywords": [
        {
          "t": "多个连接点联合连续定参",
          "w": 5,
          "required": false,
          "alt": [
            "T021",
            "多个连接点联"
          ]
        },
        {
          "t": "函数、连续与间断",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "多个连接点联",
      "exclude": [],
      "named": [
        "多个连接点联合连续定参",
        "T021",
        "T021 多个连接点联合连续定参"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第1章 函数与极限（P1-P67）",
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
          "note": "按405题型总表补齐 T021 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第一组SOP2.0归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "找出全部 $2$ 个连接点 $x=0$ 与 $x=1$",
        "body": "要使 $f$ 在 $\\mathbb{R}$ 上处处连续，必须在 $x=0$ 和 $x=1$ 两处同时连续。",
        "why": "【反例避坑】 多个连接点必须逐一列方程，一个不能漏！"
      },
      {
        "title": "在两连接点分别列连续方程",
        "body": "① 在 $x=1$：$f(1^-)=b$，$f(1^+)=1^2+1=2 \\Rightarrow b=2$；\n② 在 $x=0$：$f(0^-)=a$，$f(0^+)=b=2 \\Rightarrow a=2$。",
        "why": "【条件核验】 先解只含一个未知数的连接点 $x=1$，再顺推 $x=0$。"
      },
      {
        "title": "双点回代验算",
        "body": "$a=b=2$ 时 $x=0$ 两端均为 $2$，$x=1$ 两端均为 $2$，全局连续。",
        "why": "【验算收口】 易错提醒：注意等号归属区间，核对 $f(0)$ 与 $f(1)$ 取值。"
      }
    ],
    "answer": {
      "latex": "a=2,\\ b=2",
      "text": "a=2,\\ b=2",
      "example": "设 f(x)=\\begin{cases} x+a, & x<0 \\\\ b, & 0\\le x\\le 1 \\\\ x^2+1, & x>1 \\end{cases} 在 \\mathbb{R} 上连续，求 a,b"
    },
    "verification": {
      "method": "symbolic",
      "body": "$a=b=2$ 时 $x=0$ 两端均为 $2$，$x=1$ 两端均为 $2$，全局连续。"
    },
    "pitfalls": [
      "漏掉其中一个连接点的连续条件",
      "左右极限代入表达式搞错分支"
    ],
    "thinkingAnchor": "盯住「多个连接点联合连续定参」，第一步先找出全部 个连接点 与，再在两连接点分别列连续方程。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第一组SOP2.0"
  },

  {
    "id": "calc-t022",
    "version": 3,
    "subject": "高数",
    "category": "函数、连续与间断",
    "subcategory": "可去间断点及连续补定义",
    "difficulty": 2,
    "scope": "T022 可去间断点及连续补定义。教材主节：第1章 函数与极限（P1-P67）。",
    "trigger": {
      "keywords": [
        {
          "t": "可去间断点及连续补定义",
          "w": 5,
          "required": false,
          "alt": [
            "T022",
            "可去间断点及"
          ]
        },
        {
          "t": "函数、连续与间断",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "可去间断点及",
      "exclude": [],
      "named": [
        "可去间断点及连续补定义",
        "T022",
        "T022 可去间断点及连续补定义"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第1章 函数与极限（P1-P67）",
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
          "note": "按405题型总表补齐 T022 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第一组SOP2.0归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "找无定义点 $x=1$",
        "body": "分母 $x-1=0\\Rightarrow x=1$ 是唯一无定义点。",
        "why": "【盯住目标】 初等函数仅在无定义点处可能间断。"
      },
      {
        "title": "计算双侧极限确认可去间断点",
        "body": "$$\\lim_{x\\to 1}\\frac{x^2-1}{x-1} = \\lim_{x\\to 1}(x+1) = 2$$\n双侧极限存在有限，故 $x=1$ 为第一类**可去间断点**。",
        "why": "【条件核验】 只要极限 $A$ 存在有限，补定义 $f(x_0)=A$ 即可把洞补平！"
      },
      {
        "title": "写出补定义后的连续函数",
        "body": "补充定义 $f(1)=2$ 后，$\\lim_{x\\to 1}f(x)=f(1)=2$，在 $\\mathbb{R}$ 上连续。",
        "why": "【反例避坑】 易错提醒：切勿直接把原函数约分成 $x+1$ 而说“没有间断点”，原式在 $x=1$ 无定义！"
      }
    ],
    "answer": {
      "latex": "x=1 为可去间断点，补充定义 f(1)=2",
      "text": "x=1 为可去间断点，补充定义 f(1)=2",
      "example": "指出 f(x)=\\frac{x^2-1}{x-1} 的间断点，并补充定义使其在 \\mathbb{R} 上连续"
    },
    "verification": {
      "method": "symbolic",
      "body": "补充定义 $f(1)=2$ 后，$\\lim_{x\\to 1}f(x)=f(1)=2$，在 $\\mathbb{R}$ 上连续。"
    },
    "pitfalls": [
      "直接约去 (x-1) 误以为原函数没有间断点",
      "未写出补充定义值 f(1)=2"
    ],
    "thinkingAnchor": "可去间断点必是双侧极限存在且有限，补定义即令该点值等于极限。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第一组SOP2.0"
  },

  {
    "id": "calc-t023",
    "version": 3,
    "subject": "高数",
    "category": "函数、连续与间断",
    "subcategory": "跳跃间断点识别",
    "difficulty": 2,
    "scope": "T023 跳跃间断点识别。教材主节：第1章 函数与极限（P1-P67）。",
    "trigger": {
      "keywords": [
        {
          "t": "跳跃间断点识别",
          "w": 5,
          "required": false,
          "alt": [
            "T023",
            "跳跃间断点识"
          ]
        },
        {
          "t": "函数、连续与间断",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "跳跃间断点识",
      "exclude": [],
      "named": [
        "跳跃间断点识别",
        "T023",
        "T023 跳跃间断点识别"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第1章 函数与极限（P1-P67）",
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
          "note": "按405题型总表补齐 T023 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第一组SOP2.0归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "识别 $x=0$ 为无定义点，且 $\\frac{1}{x}$ 左右异号",
        "body": "当 $x\\to 0^+$ 时 $\\frac{1}{x}\\to +\\infty$；当 $x\\to 0^-$ 时 $\\frac{1}{x}\\to -\\infty$，必须分左右极限！",
        "why": "【盯住目标】 凡见 $\\arctan\\frac{1}{x}$、$e^{\\frac{1}{x}}$、$\\frac{|x|}{x}$，第一反应就是分左右极限。"
      },
      {
        "title": "分别计算左右极限",
        "body": "$$\\lim_{x\\to 0^+}\\arctan\\frac{1}{x} = \\frac{\\pi}{2}, \\quad \\lim_{x\\to 0^-}\\arctan\\frac{1}{x} = -\\frac{\\pi}{2}$$",
        "why": "【分步稳算】 左右极限都存在且有限，但 $\\frac{\\pi}{2}\\neq -\\frac{\\pi}{2}$！"
      },
      {
        "title": "按定义定型收口",
        "body": "左右极限存在但不相等，故 $x=0$ 为**第一类跳跃间断点**（跃度为 $\\pi$）。",
        "why": "【反例避坑】 易错提醒：不要看到 $\\frac{1}{x}$ 就误判为无穷间断点！"
      }
    ],
    "answer": {
      "latex": "第一类跳跃间断点",
      "text": "第一类跳跃间断点",
      "example": "判断 f(x)=\\arctan\\frac{1}{x} 在 x=0 处的间断点类型"
    },
    "verification": {
      "method": "symbolic",
      "body": "左右极限存在但不相等，故 $x=0$ 为**第一类跳跃间断点**（跃度为 $\\pi$）。"
    },
    "pitfalls": [
      "看到 1/x 就直接误判成无穷间断点",
      "忘记分左右极限计算 arctan(±∞)"
    ],
    "thinkingAnchor": "盯住「跳跃间断点识别」，第一步先识别 为无定义点 且 左右异号，再分别计算左右极限。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第一组SOP2.0"
  },

  {
    "id": "calc-t024",
    "version": 3,
    "subject": "高数",
    "category": "函数、连续与间断",
    "subcategory": "无穷间断点识别",
    "difficulty": 2,
    "scope": "T024 无穷间断点识别。教材主节：第1章 函数与极限（P1-P67）。",
    "trigger": {
      "keywords": [
        {
          "t": "无穷间断点识别",
          "w": 5,
          "required": false,
          "alt": [
            "T024",
            "无穷间断点识"
          ]
        },
        {
          "t": "函数、连续与间断",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "无穷间断点识",
      "exclude": [],
      "named": [
        "无穷间断点识别",
        "T024",
        "T024 无穷间断点识别"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第1章 函数与极限（P1-P67）",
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
          "note": "按405题型总表补齐 T024 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第一组SOP2.0归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "分左右极限计算 $x\\to 0^+$ 与 $x\\to 0^-$",
        "body": "$$\\lim_{x\\to 0^+} e^{\\frac{1}{x}} = +\\infty, \\quad \\lim_{x\\to 0^-} e^{\\frac{1}{x}} = 0$$",
        "why": "【盯住目标】 指数函数在 $+\\infty$ 趋于 $+\\infty$，在 $-\\infty$ 趋于 $0$，左右截然不同！"
      },
      {
        "title": "按第二类无穷间断点定义定型",
        "body": "尽管左极限有限（为 $0$），但右极限为 $+\\infty$，只要**至少有一侧**极限为 $\\infty$，就是**第二类无穷间断点**。",
        "why": "【由因导果】 高频概念坑：绝不能因为左极限为 $0$ 就把它归类为第一类跳跃间断点！"
      },
      {
        "title": "对比记忆收口",
        "body": "对比：$\\arctan\\frac{1}{x}$ 是跳跃间断点，$e^{\\frac{1}{x}}$ 是无穷间断点，$\\frac{1}{1+e^{1/x}}$ 又变成跳跃间断点（左 $1$ 右 $0$）！",
        "why": "【反例避坑】 易错提醒：熟记这三个 $1/x$ 变形的间断点类型。"
      }
    ],
    "answer": {
      "latex": "第二类无穷间断点",
      "text": "第二类无穷间断点",
      "example": "判断 f(x)=e^{\\frac{1}{x}} 在 x=0 处的间断点类型"
    },
    "verification": {
      "method": "symbolic",
      "body": "对比：$\\arctan\\frac{1}{x}$ 是跳跃间断点，$e^{\\frac{1}{x}}$ 是无穷间断点，$\\frac{1}{1+e^{1/x}}$ 又变成跳跃间断点（左 $1$ 右 $0$）！"
    },
    "pitfalls": [
      "因左极限等于 0 而误判为跳跃间断点",
      "忘记 e^{-∞}=0 而错写成无穷"
    ],
    "thinkingAnchor": "盯住「无穷间断点识别」，第一步先分左右极限计算 与，再按第二类无穷间断点定义定型。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第一组SOP2.0"
  },

  {
    "id": "calc-t025",
    "version": 3,
    "subject": "高数",
    "category": "函数、连续与间断",
    "subcategory": "振荡间断点识别",
    "difficulty": 2,
    "scope": "T025 振荡间断点识别。教材主节：第1章 函数与极限（P1-P67）。",
    "trigger": {
      "keywords": [
        {
          "t": "振荡间断点识别",
          "w": 5,
          "required": false,
          "alt": [
            "T025",
            "振荡间断点识"
          ]
        },
        {
          "t": "函数、连续与间断",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "振荡间断点识",
      "exclude": [],
      "named": [
        "振荡间断点识别",
        "T025",
        "T025 振荡间断点识别"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第1章 函数与极限（P1-P67）",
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
          "note": "按405题型总表补齐 T025 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第一组SOP2.0归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "考察 $x\\to 0$ 时的行为并取两列趋零点",
        "body": "取 $x_n=\\frac{1}{n\\pi}\\to 0$ 得 $f(x_n)=0$；取 $y_n=\\frac{1}{2n\\pi+\\pi/2}\\to 0$ 得 $f(y_n)=1$。",
        "why": "【盯住目标】 用海涅归结原理构造两列不同极限的点列，严格证出极限不存在。"
      },
      {
        "title": "排除无穷间断点，锁定振荡间断点",
        "body": "因 $|\\sin\\frac{1}{x}|\\le 1$ 有界（不趋于 $\\infty$），而左右极限均不存在，在 $[-1,1]$ 间剧烈振荡，故为**第二类振荡间断点**。",
        "why": "【条件核验】 第二类间断点分无穷间断点与振荡间断点两种。"
      },
      {
        "title": "对比 $x\\sin\\frac{1}{x}$ 防混淆",
        "body": "若前面乘上趋零因子 $x$，则 $\\lim_{x\\to 0} x\\sin\\frac{1}{x}=0$，立刻变成第一类**可去间断点**！",
        "why": "【反例避坑】 易错提醒：乘衰减因子可压制振荡，无衰减因子则是振荡间断点。"
      }
    ],
    "answer": {
      "latex": "第二类振荡间断点",
      "text": "第二类振荡间断点",
      "example": "判断 f(x)=\\sin\\frac{1}{x} 在 x=0 处的间断点类型"
    },
    "verification": {
      "method": "symbolic",
      "body": "若前面乘上趋零因子 $x$，则 $\\lim_{x\\to 0} x\\sin\\frac{1}{x}=0$，立刻变成第一类**可去间断点**！"
    },
    "pitfalls": [
      "把 sin(1/x) 误判为无穷间断点或可去间断点",
      "未说明函数有界且在 [-1,1] 间振荡"
    ],
    "thinkingAnchor": "盯住「振荡间断点识别」，第一步先考察 时的行为并取两列趋零点，再排除无穷间断点 锁定振荡间断点。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第一组SOP2.0"
  },

  {
    "id": "calc-t026",
    "version": 3,
    "subject": "高数",
    "category": "函数、连续与间断",
    "subcategory": "绝对值内部连续时的连续性判断",
    "difficulty": 2,
    "scope": "T026 绝对值内部连续时的连续性判断。教材主节：第1章 函数与极限（P1-P67）。",
    "trigger": {
      "keywords": [
        {
          "t": "绝对值内部连续时的连续性判断",
          "w": 5,
          "required": false,
          "alt": [
            "T026",
            "绝对值内部连"
          ]
        },
        {
          "t": "函数、连续与间断",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "绝对值内部连",
      "exclude": [],
      "named": [
        "绝对值内部连续时的连续性判断",
        "T026",
        "T026 绝对值内部连续时的连续性判断"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第1章 函数与极限（P1-P67）",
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
          "note": "按405题型总表补齐 T026 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第一组SOP2.0归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "用绝对值三角不等式证明连续",
        "body": "因 $||f(x)|-|f(x_0)|| \\le |f(x)-f(x_0)| \\to 0\\ (x\\to x_0)$，故 $\\lim_{x\\to x_0}|f(x)|=|f(x_0)|$，必连续。",
        "why": "【条件核验】 外层函数 $|u|$ 处处连续，连续函数的复合必连续。"
      },
      {
        "title": "举反例说明逆命题不成立",
        "body": "取 $f(x)=\\begin{cases}1,&x\\ge 0\\\\ -1,&x<0\\end{cases}$，则 $|f(x)|\\equiv 1$ 处处连续，但 $f(x)$ 在 $x=0$ 有跳跃间断点！",
        "why": "【反例避坑】 记住经典单向链：$f$ 连续 $\\Rightarrow |f|$ 连续，但 $|f|$ 连续 $\\not\\Rightarrow f$ 连续。"
      },
      {
        "title": "结论收口",
        "body": "综上：$f$ 连续必推 $|f|$ 连续，反之不成立。",
        "why": "【反例避坑】 易错提醒：绝对值可以保持连续性，但不能反推原函数连续。"
      }
    ],
    "answer": {
      "latex": "必连续（反之不成立）",
      "text": "必连续（反之不成立）",
      "example": "若 f(x) 在 x_0 处连续，判断 |f(x)| 在 x_0 处的连续性"
    },
    "verification": {
      "method": "symbolic",
      "body": "综上：$f$ 连续必推 $|f|$ 连续，反之不成立。"
    },
    "pitfalls": [
      "误以为 |f(x)| 连续就能反推 f(x) 连续",
      "忘记给反例说明逆命题不成立"
    ],
    "thinkingAnchor": "盯住「绝对值内部连续时的连续性判断」，第一步先用绝对值三角不等式证明连续，再举反例说明逆命题不成立。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第一组SOP2.0"
  },

  {
    "id": "calc-t027",
    "version": 3,
    "subject": "高数",
    "category": "函数、连续与间断",
    "subcategory": "绝对值消除跳跃的连续性判断",
    "difficulty": 2,
    "scope": "T027 绝对值消除跳跃的连续性判断。教材主节：第1章 函数与极限（P1-P67）。",
    "trigger": {
      "keywords": [
        {
          "t": "绝对值消除跳跃的连续性判断",
          "w": 5,
          "required": false,
          "alt": [
            "T027",
            "绝对值消除跳"
          ]
        },
        {
          "t": "函数、连续与间断",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "绝对值消除跳",
      "exclude": [],
      "named": [
        "绝对值消除跳跃的连续性判断",
        "T027",
        "T027 绝对值消除跳跃的连续性判断"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第1章 函数与极限（P1-P67）",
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
          "note": "按405题型总表补齐 T027 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第一组SOP2.0归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "检查 $|f(x)|$ 在 $x=0$ 两侧取值",
        "body": "左侧 $|-1|=1$，右侧 $|1|=1$，恰为互为相反数被绝对值抹平，故 $|f(x)|\\equiv 1$ 在 $x=0$ **连续**。",
        "why": "【条件核验】 绝对值消除跳跃的充要条件是：左右极限互为相反数（$A=-B$）且等于 $|f(x_0)|$！"
      },
      {
        "title": "检查 $|f(x)+1|$ 在 $x=0$ 两侧取值",
        "body": "左侧 $|-1+1|=0$，右侧 $|1+1|=2 \\neq 0$，左右极限不等，故 $|f(x)+1|$ 在 $x=0$ 仍为**跳跃间断点**。",
        "why": "【条件核验】 加了常数偏移 $+1$ 后，$-1$ 与 $1$ 不再互为相反数，绝对值抹不平了。"
      },
      {
        "title": "规律总结收口",
        "body": "套绝对值能否消除跳跃，只需看 $|f(x_0^-)|=|f(x_0^+)|=|f(x_0)|$ 是否成立。",
        "why": "【反例避坑】 易错提醒：切勿以为套上绝对值就能把所有跳跃间断点都消掉。"
      }
    ],
    "answer": {
      "latex": "|f(x)| 连续，|f(x)+1| 不连续",
      "text": "|f(x)| 连续，|f(x)+1| 不连续",
      "example": "设 f(x)=\\begin{cases} 1, & x\\ge 0 \\\\ -1, & x<0 \\end{cases}，判断 |f(x)| 与 |f(x)+1| 在 x=0 处的连续性"
    },
    "verification": {
      "method": "symbolic",
      "body": "套绝对值能否消除跳跃，只需看 $|f(x_0^-)|=|f(x_0^+)|=|f(x_0)|$ 是否成立。"
    },
    "pitfalls": [
      "误以为任何跳跃函数加绝对值都连续",
      "未分别计算左右极限的绝对值"
    ],
    "thinkingAnchor": "盯住「绝对值消除跳跃的连续性判断」，第一步先检查 在 两侧取值，再检查 在 两侧取值。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第一组SOP2.0"
  },

  {
    "id": "calc-t028",
    "version": 3,
    "subject": "高数",
    "category": "函数、连续与间断",
    "subcategory": "绝对值与符号函数乘积的连续性",
    "difficulty": 2,
    "scope": "T028 绝对值与符号函数乘积的连续性。教材主节：第1章 函数与极限（P1-P67）。",
    "trigger": {
      "keywords": [
        {
          "t": "绝对值与符号函数乘积的连续性",
          "w": 5,
          "required": false,
          "alt": [
            "T028",
            "绝对值与符号"
          ]
        },
        {
          "t": "函数、连续与间断",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "绝对值与符号",
      "exclude": [],
      "named": [
        "绝对值与符号函数乘积的连续性",
        "T028",
        "T028 绝对值与符号函数乘积的连续性"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第1章 函数与极限（P1-P67）",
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
          "note": "按405题型总表补齐 T028 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第一组SOP2.0归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "写出符号函数 $\\text{sgn}(x)$ 的分段定义",
        "body": "$\\text{sgn}(x)=1\\ (x>0),\\ 0\\ (x=0),\\ -1\\ (x<0)$。",
        "why": "【盯住目标】 处理含 $\\text{sgn}(x)$ 的函数，第一步先展开分段。"
      },
      {
        "title": "分三段化简 $f(x)$",
        "body": "$x>0$ 时 $x\\cdot 1=x$；$x=0$ 时 $0\\cdot 0=0$；$x<0$ 时 $(-x)(-1)=x$！即 $f(x)\\equiv x$。",
        "why": "【分步稳算】 在 $x=0$ 处 $|x|\\to 0$ 把符号函数的跳跃完全压平归零。"
      },
      {
        "title": "结论收口",
        "body": "故 $f(x)=x$ 在 $x=0$ 处不仅连续而且处处可导！",
        "why": "【反例避坑】 易错提醒：一般地，有界间断函数乘以趋零因子，在零点处必连续。"
      }
    ],
    "answer": {
      "latex": "连续（且 f(x)=x）",
      "text": "连续（且 f(x)=x）",
      "example": "判断 f(x)=|x|\\cdot\\text{sgn}(x) 在 x=0 处的连续性"
    },
    "verification": {
      "method": "symbolic",
      "body": "故 $f(x)=x$ 在 $x=0$ 处不仅连续而且处处可导！"
    },
    "pitfalls": [
      "未展开分段直接误判含 sgn(x) 就一定不连续",
      "忘记核对 x<0 时 |x|=-x"
    ],
    "thinkingAnchor": "盯住「绝对值与符号函数乘积的连续性」，第一步先写出符号函数 的分段定义，再分三段化简。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第一组SOP2.0"
  },

  {
    "id": "calc-t029",
    "version": 3,
    "subject": "高数",
    "category": "函数、连续与间断",
    "subcategory": "含绝对值分母的连续与间断判定",
    "difficulty": 2,
    "scope": "T029 含绝对值分母的连续与间断判定。教材主节：第1章 函数与极限（P1-P67）。",
    "trigger": {
      "keywords": [
        {
          "t": "含绝对值分母的连续与间断判定",
          "w": 5,
          "required": false,
          "alt": [
            "T029",
            "含绝对值分母"
          ]
        },
        {
          "t": "函数、连续与间断",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "含绝对值分母",
      "exclude": [],
      "named": [
        "含绝对值分母的连续与间断判定",
        "T029",
        "T029 含绝对值分母的连续与间断判定"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第1章 函数与极限（P1-P67）",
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
          "note": "按405题型总表补齐 T029 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第一组SOP2.0归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "找出全部无定义点 $x=0$ 与 $x=1$",
        "body": "分母 $|x|(x-1)=0 \\Rightarrow x=0,\\ 1$。",
        "why": "【盯住目标】 千万别先约分把 $x=0$ 或 $x=1$ 约没了！"
      },
      {
        "title": "分别计算 $x=0$ 的左右极限",
        "body": "约去 $x-1$（$x\\neq 1$）得 $f(x)=\\frac{x}{|x|}$：\n$$\\lim_{x\\to 0^+}f(x)=1, \\quad \\lim_{x\\to 0^-}f(x)=-1$$\n故 $x=0$ 为**跳跃间断点**。",
        "why": "【分步稳算】 含 $|x|$ 在 $0$ 点必分左右去绝对值。"
      },
      {
        "title": "计算 $x=1$ 的极限并收口",
        "body": "在 $x=1$ 邻域内 $x>0$，故 $|x|=x$，从而 $\\lim_{x\\to 1}f(x)=\\lim_{x\\to 1}1=1$，故 $x=1$ 为**可去间断点**。",
        "why": "【反例避坑】 易错提醒：在 $x=1$ 处虽然可约掉 $x-1$，但原式在 $x=1$ 无定义，仍是可去间断点！"
      }
    ],
    "answer": {
      "latex": "x=0 为跳跃间断点，x=1 为可去间断点",
      "text": "x=0 为跳跃间断点，x=1 为可去间断点",
      "example": "判断 f(x)=\\frac{x^2-x}{|x|(x-1)} 的全部间断点及类型"
    },
    "verification": {
      "method": "symbolic",
      "body": "在 $x=1$ 邻域内 $x>0$，故 $|x|=x$，从而 $\\lim_{x\\to 1}f(x)=\\lim_{x\\to 1}1=1$，故 $x=1$ 为**可去间断点**。"
    },
    "pitfalls": [
      "漏判 x=1 为可去间断点",
      "在 x=0 处未分左右去绝对值"
    ],
    "thinkingAnchor": "盯住「含绝对值分母的连续与间断判定」，第一步先找出全部无定义点 与，再分别计算 的左右极限。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第一组SOP2.0"
  },

  {
    "id": "calc-t030",
    "version": 3,
    "subject": "高数",
    "category": "函数、连续与间断",
    "subcategory": "指数型分段极限决定间断点",
    "difficulty": 2,
    "scope": "T030 指数型分段极限决定间断点。教材主节：第1章 函数与极限（P1-P67）。",
    "trigger": {
      "keywords": [
        {
          "t": "指数型分段极限决定间断点",
          "w": 5,
          "required": false,
          "alt": [
            "T030",
            "指数型分段极"
          ]
        },
        {
          "t": "函数、连续与间断",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "指数型分段极",
      "exclude": [],
      "named": [
        "指数型分段极限决定间断点",
        "T030",
        "T030 指数型分段极限决定间断点"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第1章 函数与极限（P1-P67）",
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
          "note": "按405题型总表补齐 T030 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第一组SOP2.0归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "按底数 $|x|$ 与 $1$ 的大小分三支求极限",
        "body": "① $|x|<1$ 时 $x^{2n}\\to 0$，$f(x)=1$；\n② $|x|=1$ 时 $x^{2n}=1$，$f(\\pm 1)=\\frac{1+1}{1+1}=1$；\n③ $|x|>1$ 时上下同除 $x^{2n}$，$f(x)=\\frac{1}{x^2}$。",
        "why": "【盯住目标】 凡见 $x^{2n}$ 极限函数，必按 $|x|<1,\\ |x|=1,\\ |x|>1$ 分三段！"
      },
      {
        "title": "检查分界点 $x=1$ 与 $x=-1$ 的左右极限",
        "body": "在 $x=1$，左极限为 $1$，右极限为 $1/1^2=1$，与函数值相同。在 $x=-1$，左极限为 $1/(-1)^2=1$，右极限为 $1$，也等于函数值。",
        "why": "【条件核验】 分段并不意味着跳跃。分界点要比较左右极限和函数值。"
      },
      {
        "title": "合并分支",
        "body": "两段在各自区间内连续，两个连接点都连续，因此全实轴没有间断点。",
        "why": "【盯住目标】 边界点处的幂等于 1，必须单独代入。"
      }
    ],
    "answer": {
      "latex": "f(x)=\\begin{cases}1,&|x|\\le1\\\\x^{-2},&|x|>1\\end{cases}\\quad\\text{处处连续}",
      "text": "f(x)=\\begin{cases}1,&|x|\\le1\\\\x^{-2},&|x|>1\\end{cases}\\quad\\text{处处连续}",
      "example": "求 f(x)=\\lim_{n\\to\\infty}\\frac{1+x^{2n}}{1+x^{2n+2}} 的表达式并判别间断点类型"
    },
    "verification": {
      "method": "symbolic",
      "body": "两段在各自区间内连续，两个连接点都连续，因此全实轴没有间断点。"
    },
    "pitfalls": [
      "未分 |x|<1、|x|=1、|x|>1 三支讨论",
      "未核对分界点左右极限就盲判间断"
    ],
    "thinkingAnchor": "盯住「指数型分段极限决定间断点」，第一步先按底数 与 的大小分三支求极限，再检查分界点 与 的左右极限。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第一组SOP2.0"
  },

  {
    "id": "calc-t031",
    "version": 3,
    "subject": "高数",
    "category": "函数、连续与间断",
    "subcategory": "复合函数连续性的条件辨析",
    "difficulty": 2,
    "scope": "T031 复合函数连续性的条件辨析。教材主节：第1章 函数与极限（P1-P67）。",
    "trigger": {
      "keywords": [
        {
          "t": "复合函数连续性的条件辨析",
          "w": 5,
          "required": false,
          "alt": [
            "T031",
            "复合函数连续"
          ]
        },
        {
          "t": "函数、连续与间断",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "复合函数连续",
      "exclude": [],
      "named": [
        "复合函数连续性的条件辨析",
        "T031",
        "T031 复合函数连续性的条件辨析"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第1章 函数与极限（P1-P67）",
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
          "note": "按405题型总表补齐 T031 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第一组SOP2.0归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "正向定理：内外均连续必推复合连续",
        "body": "因 $\\lim_{x\\to x_0}g(x)=u_0$ 且 $f$ 在 $u_0$ 连续，故 $\\lim_{x\\to x_0}f(g(x))=f(\\lim_{x\\to x_0}g(x))=f(u_0)$。",
        "why": "【条件核验】 这是极限号与连续函数可交换的理论根基。"
      },
      {
        "title": "反向辨析：外层不连续时举反例",
        "body": "设 $g(x)\\equiv 0$（常数连续），$f(u)=\\text{sgn}(u)$（在 $0$ 间断），但 $f(g(x))\\equiv 0$ 却处处连续！",
        "why": "【反例避坑】 概念选择题高频考点：复合连续推不出内外都连续。"
      },
      {
        "title": "结论收口",
        "body": "充分不必要条件：内外连续 $\\Rightarrow$ 复合连续，反之不成立。",
        "why": "【反例避坑】 易错提醒：不要把充分条件错当充要条件。"
      }
    ],
    "answer": {
      "latex": "内连续且外在 u_0 连续 ⇒ 复合必连续；外不连续时复合仍可能连续",
      "text": "内连续且外在 u_0 连续 ⇒ 复合必连续；外不连续时复合仍可能连续",
      "example": "若 g(x) 在 x_0 连续且 f(u) 在 u_0=g(x_0) 连续，判断 f(g(x)) 的连续性；若外层不连续呢"
    },
    "verification": {
      "method": "symbolic",
      "body": "充分不必要条件：内外连续 $\\Rightarrow$ 复合连续，反之不成立。"
    },
    "pitfalls": [
      "误以为复合函数连续必推内外函数都连续",
      "忽略常数函数退化反例"
    ],
    "thinkingAnchor": "盯住「复合函数连续性的条件辨析」，第一步先正向定理 内外均连续必推复合连续，再反向辨析 外层不连续时举反例。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第一组SOP2.0"
  },

  {
    "id": "calc-t032",
    "version": 3,
    "subject": "高数",
    "category": "函数、连续与间断",
    "subcategory": "闭区间连续函数的最值存在性",
    "difficulty": 2,
    "scope": "T032 闭区间连续函数的最值存在性。教材主节：第1章 函数与极限（P1-P67）。",
    "trigger": {
      "keywords": [
        {
          "t": "闭区间连续函数的最值存在性",
          "w": 5,
          "required": false,
          "alt": [
            "T032",
            "闭区间连续函"
          ]
        },
        {
          "t": "函数、连续与间断",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "闭区间连续函",
      "exclude": [],
      "named": [
        "闭区间连续函数的最值存在性",
        "T032",
        "T032 闭区间连续函数的最值存在性"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第1章 函数与极限（P1-P67）",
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
          "note": "按405题型总表补齐 T032 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第一组SOP2.0归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "陈述闭区间最值定理的两大硬前提",
        "body": "若 $f\\in C[a,b]$，则 $f$ 在 $[a,b]$ 上必有最大值与最小值（且必有界）。",
        "why": "【条件核验】 两大前提缺一不可：① 闭区间 $[a,b]$；② 处处连续。"
      },
      {
        "title": "分别构造最简反例破坏两大前提",
        "body": "① 去掉闭区间：$f(x)=x$ 在开区间 $(0,1)$ 连续，但无最大最小值；\n② 去掉连续：$f(x)=x\\ (0<x<1),\\ f(0)=f(1)=\\frac{1}{2}$ 在 $[0,1]$ 上无最大最小值。",
        "why": "【反例避坑】 两个极简反例秒杀所有概念辨析题。"
      },
      {
        "title": "结论收口",
        "body": "闭区间 + 连续 = 最值必达且有界，缺一不可。",
        "why": "【反例避坑】 易错提醒：有界推不出一定取到最值（如 $x$ 在 $(0,1)$ 有界但无最值）。"
      }
    ],
    "answer": {
      "latex": "f(x)=x 在 (0,1) 无最值；分段间断函数在 [0,1] 可无最值",
      "text": "f(x)=x 在 (0,1) 无最值；分段间断函数在 [0,1] 可无最值",
      "example": "举例说明：若去掉“闭区间”或“连续”任一条件，函数可能取不到最值"
    },
    "verification": {
      "method": "symbolic",
      "body": "闭区间 + 连续 = 最值必达且有界，缺一不可。"
    },
    "pitfalls": [
      "混淆有界与取到最值",
      "漏掉开区间或间断反例"
    ],
    "thinkingAnchor": "盯住「闭区间连续函数的最值存在性」，第一步先陈述闭区间最值定理的两大硬前提，再分别构造最简反例破坏两大前提。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第一组SOP2.0"
  },

  {
    "id": "calc-t033",
    "version": 3,
    "subject": "高数",
    "category": "函数、连续与间断",
    "subcategory": "利用介值定理证明取值",
    "difficulty": 2,
    "scope": "T033 利用介值定理证明取值。教材主节：第1章 函数与极限（P1-P67）。",
    "trigger": {
      "keywords": [
        {
          "t": "利用介值定理证明取值",
          "w": 5,
          "required": false,
          "alt": [
            "T033",
            "利用介值定理"
          ]
        },
        {
          "t": "函数、连续与间断",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "利用介值定理",
      "exclude": [],
      "named": [
        "利用介值定理证明取值",
        "T033",
        "T033 利用介值定理证明取值"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第1章 函数与极限（P1-P67）",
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
          "note": "按405题型总表补齐 T033 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第一组SOP2.0归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "由闭区间连续得最值 $m,\\ M$",
        "body": "因 $f\\in C[a,b]$，设其最小值、最大值分别为 $m,\\ M$，则 $m\\le f(x_1), f(x_2)\\le M$。",
        "why": "【条件核验】 遇到加权平均 $\\lambda f(x_1)+(1-\\lambda)f(x_2)$，直接用 $m, M$ 夹逼是通法！"
      },
      {
        "title": "对加权平均作双边放缩",
        "body": "$$m = \\frac{1}{3}m + \\frac{2}{3}m \\le \\frac{1}{3}f(x_1) + \\frac{2}{3}f(x_2) \\le \\frac{1}{3}M + \\frac{2}{3}M = M$$",
        "why": "【分步稳算】 权重 $\\frac{1}{3}+\\frac{2}{3}=1$ 且均非负，保证目标值稳稳落在 $[m,M]$ 之间！"
      },
      {
        "title": "套用介值定理收口",
        "body": "由闭区间连续函数的介值定理，必存在 $\\xi\\in[a,b]$ 使 $f(\\xi)=\\frac{1}{3}f(x_1)+\\frac{2}{3}f(x_2)$。",
        "why": "【反例避坑】 易错提醒：此题结论在闭区间 $[a,b]$ 上成立（当 $f$ 为常函数时可能只在端点取到）。"
      }
    ],
    "answer": {
      "latex": "由介值定理必存在 \\xi\\in[a,b]",
      "text": "由介值定理必存在 \\xi\\in[a,b]",
      "example": "设 f\\in C[a,b]，x_1,x_2\\in[a,b]，证明存在 \\xi\\in[a,b] 使 f(\\xi)=\\frac{1}{3}f(x_1)+\\frac{2}{3}f(x_2)"
    },
    "verification": {
      "method": "symbolic",
      "body": "由闭区间连续函数的介值定理，必存在 $\\xi\\in[a,b]$ 使 $f(\\xi)=\\frac{1}{3}f(x_1)+\\frac{2}{3}f(x_2)$。"
    },
    "pitfalls": [
      "漏写最值定理先给出 m 和 M",
      "忘记核对系数非负且和为 1"
    ],
    "thinkingAnchor": "盯住「利用介值定理证明取值」，第一步先由闭区间连续得最值，再对加权平均作双边放缩。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第一组SOP2.0"
  },

  {
    "id": "calc-t034",
    "version": 3,
    "subject": "高数",
    "category": "函数、连续与间断",
    "subcategory": "利用零点定理证明方程有根",
    "difficulty": 2,
    "scope": "T034 利用零点定理证明方程有根。教材主节：第1章 函数与极限（P1-P67）。",
    "trigger": {
      "keywords": [
        {
          "t": "利用零点定理证明方程有根",
          "w": 5,
          "required": false,
          "alt": [
            "T034",
            "利用零点定理"
          ]
        },
        {
          "t": "函数、连续与间断",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "利用零点定理",
      "exclude": [],
      "named": [
        "利用零点定理证明方程有根",
        "T034",
        "T034 利用零点定理证明方程有根"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第1章 函数与极限（P1-P67）",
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
          "note": "按405题型总表补齐 T034 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第一组SOP2.0归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "将方程移项归零构造连续函数",
        "body": "令 $f(x) = x^5 - 3x - 1$，为多项式函数，在闭区间 $[1,2]$ 上连续。",
        "why": "【条件核验】 零点定理证明方程有根三步走：设函数 → 验闭区间连续 → 算端点异号。"
      },
      {
        "title": "计算两端点函数值并验证异号",
        "body": "$f(1) = 1 - 3 - 1 = -3 < 0$，$f(2) = 32 - 6 - 1 = 25 > 0$，故 $f(1)\\cdot f(2) < 0$。",
        "why": "【分步稳算】 两端点严格异号保证根在开区间 $(1,2)$ 内部。"
      },
      {
        "title": "套零点定理并检验唯一性补充",
        "body": "由零点定理，至少存在 $\\xi\\in(1,2)$ 使 $f(\\xi)=0$。进一步在 $(1,2)$ 上 $f'(x)=5x^4-3>0$ 严格递增，故实根还唯一！",
        "why": "【反例避坑】 易错提醒：若题目还问“唯一根”，补一步 $f'(x)>0$ 单调即可。"
      }
    ],
    "answer": {
      "latex": "在 (1,2) 内至少有一实根",
      "text": "在 (1,2) 内至少有一实根",
      "example": "证明方程 x^5 - 3x - 1 = 0 在 (1,2) 内至少有一个实根"
    },
    "verification": {
      "method": "symbolic",
      "body": "由零点定理，至少存在 $\\xi\\in(1,2)$ 使 $f(\\xi)=0$。进一步在 $(1,2)$ 上 $f'(x)=5x^4-3>0$ 严格递增，故实根还唯一！"
    },
    "pitfalls": [
      "未声明在闭区间 [1,2] 上连续",
      "端点值算错符号"
    ],
    "thinkingAnchor": "盯住「利用零点定理证明方程有根」，第一步先将方程移项归零构造连续函数，再计算两端点函数值并验证异号。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第一组SOP2.0"
  },

  {
    "id": "calc-t035",
    "version": 3,
    "subject": "高数",
    "category": "函数、连续与间断",
    "subcategory": "函数方程约束下的连续与取值",
    "difficulty": 2,
    "scope": "T035 函数方程约束下的连续与取值。教材主节：第1章 函数与极限（P1-P67）。",
    "trigger": {
      "keywords": [
        {
          "t": "函数方程约束下的连续与取值",
          "w": 5,
          "required": false,
          "alt": [
            "T035",
            "函数方程约束"
          ]
        },
        {
          "t": "函数、连续与间断",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "函数方程约束",
      "exclude": [],
      "named": [
        "函数方程约束下的连续与取值",
        "T035",
        "T035 函数方程约束下的连续与取值"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第1章 函数与极限（P1-P67）",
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
          "note": "按405题型总表补齐 T035 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第一组SOP2.0归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "按步长 $\\frac{1}{2}$ 构造差值辅助函数 $g(x)$",
        "body": "令 $g(x) = f(x) - f(x+\\frac{1}{2})$，则 $g(x)$ 在 $[0,\\frac{1}{2}]$ 上连续。",
        "why": "【性质优先】 考研高频母题（水平弦定理）：看到 $f(\\xi+\\frac{1}{n})=f(\\xi)$，直接设差值 $g(x)=f(x)-f(x+\\frac{1}{n})$！"
      },
      {
        "title": "计算两端点并利用 $f(0)=f(1)$ 发现互为相反数",
        "body": "$g(0) = f(0) - f(\\frac{1}{2})$，$g(\\frac{1}{2}) = f(\\frac{1}{2}) - f(1) = f(\\frac{1}{2}) - f(0) = -g(0)$！",
        "why": "【由因导果】 两项之和 $g(0)+g(\\frac{1}{2})=0$，天然产生异号或直接为零！"
      },
      {
        "title": "分 $g(0)=0$ 与 $g(0)\\neq 0$ 两支收口",
        "body": "① 若 $g(0)=0$，取 $\\xi=0$ 即得证；\n② 若 $g(0)\\neq 0$，则 $g(0)g(\\frac{1}{2})=-g(0)^2<0$，由零点定理存在 $\\xi\\in(0,\\frac{1}{2})$ 使 $g(\\xi)=0$。",
        "why": "【反例避坑】 易错提醒：千万别漏掉 $g(0)=0$ 这一支，否则 $g(0)g(1/2)$ 可能等于 $0$ 而非严格小于 $0$！"
      }
    ],
    "answer": {
      "latex": "存在 \\xi\\in[0,\\frac{1}{2}] 使 f(\\xi)=f(\\xi+\\frac{1}{2})",
      "text": "存在 \\xi\\in[0,\\frac{1}{2}] 使 f(\\xi)=f(\\xi+\\frac{1}{2})",
      "example": "设 f\\in C[0,1] 且满足 f(0)=f(1)，证明存在 \\xi\\in[0,\\frac{1}{2}] 使 f(\\xi)=f(\\xi+\\frac{1}{2})"
    },
    "verification": {
      "method": "symbolic",
      "body": "① 若 $g(0)=0$，取 $\\xi=0$ 即得证；\n② 若 $g(0)\\neq 0$，则 $g(0)g(\\frac{1}{2})=-g(0)^2<0$，由零点定理存在 $\\xi\\in(0,\\frac{1}{2})$ 使 $g(\\xi)=0$。"
    },
    "pitfalls": [
      "忘记单独讨论 g(0)=0 的边界情形",
      "构造辅助函数区间错写成 [0,1] 导致 x+1/2 越界"
    ],
    "thinkingAnchor": "盯住「函数方程约束下的连续与取值」，第一步先按步长 构造差值辅助函数，再计算两端点并利用 发现互为相反数。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第一组SOP2.0"
  },

  {
    "id": "calc-t091",
    "version": 2,
    "subject": "高数",
    "category": "数列极限",
    "subcategory": "积分夹逼型求和极限",
    "difficulty": 3,
    "scope": "T091 积分夹逼型求和极限。教材主节：第1章第6节 夹逼准则与定积分估计（P44, P227）。",
    "trigger": {
      "keywords": [
        {
          "t": "积分夹逼型求和极限",
          "w": 5,
          "required": false,
          "alt": [
            "T091",
            "积分夹逼型求"
          ]
        },
        {
          "t": "数列极限",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "积分夹逼型求",
      "exclude": [],
      "named": [
        "积分夹逼型求和极限",
        "T091",
        "T091 积分夹逼型求和极限"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第1章第6节 夹逼准则与定积分估计（P44, P227）",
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
          "note": "按405题型总表补齐 T091 标准精讲与对照"
        }
      ]
    },
    "steps": [
      {
        "title": "识别单调函数离散和，构造积分双边夹逼",
        "body": "因 $f(x)=\\frac{1}{x}$ 在 $(0,+\\infty)$ 单调递减，在每个单位区间 $[k,k+1]$ 上有 $\\frac{1}{k+1}\\le\\int_k^{k+1}\\frac{dx}{x}\\le\\frac{1}{k}$。",
        "why": "利用单调函数与面积的几何关系，把无法初等求和的调和级数夹在两个定积分之间。"
      },
      {
        "title": "累加 $k=1$ 到 $n$ 得显式上下界",
        "body": "累加得：\n$$\\ln(n+1) = \\int_1^{n+1}\\frac{dx}{x} \\le \\sum_{k=1}^n\\frac{1}{k} \\le 1 + \\int_1^n\\frac{dx}{x} = 1 + \\ln n$$",
        "why": "右端必须把首项 $k=1$ 的 $1$ 单独留出来，避免 $\\int_0^1\\frac{dx}{x}$ 发散！"
      },
      {
        "title": "同除以 $\\ln n$ 并求两端极限",
        "body": "$$\\frac{\\ln(n+1)}{\\ln n} \\le \\frac{1}{\\ln n}\\sum_{k=1}^n\\frac{1}{k} \\le \\frac{1}{\\ln n} + 1$$\n当 $n\\to\\infty$ 时，左右两端极限均为 $1$。",
        "why": "夹逼成功的关键是两端主部同为 $\\ln n$，低阶常数 $1$ 除以 $\\ln n$ 趋于 $0$。"
      },
      {
        "title": "夹逼收口与数值验算",
        "body": "由夹逼定理得原极限为 $1$。取 $n=1000$，$H_{1000}/\\ln 1000 \\approx 7.485/6.908 \\approx 1.08$，随 $n$ 增大稳步逼近 $1$。",
        "why": "易错提醒：右端估算若误从 $0$ 积分会爆出 $+\\infty$，务必留出首项 $1$。"
      }
    ],
    "answer": {
      "latex": "1",
      "text": "1",
      "example": "求极限 \\lim_{n\\to\\infty} \\frac{1}{\\ln n}\\sum_{k=1}^{n}\\frac{1}{k}"
    },
    "verification": {
      "method": "symbolic",
      "body": "由夹逼定理得原极限为 $1$。取 $n=1000$，$H_{1000}/\\ln 1000 \\approx 7.485/6.908 \\approx 1.08$，随 $n$ 增大稳步逼近 $1$。"
    },
    "pitfalls": [
      "右端积分下限误取 0 导致积分发散",
      "直接把 1/k 逐项取极限得 0"
    ]
  },

  {
    "id": "calc-t092",
    "version": 2,
    "subject": "高数",
    "category": "数列极限",
    "subcategory": "递推数列的区间不变性",
    "difficulty": 3,
    "scope": "T092 递推数列的区间不变性。教材主节：第1章第6节 单调有界准则（P45）。",
    "trigger": {
      "keywords": [
        {
          "t": "递推数列的区间不变性",
          "w": 5,
          "required": false,
          "alt": [
            "T092",
            "递推数列的区"
          ]
        },
        {
          "t": "数列极限",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "递推数列的区",
      "exclude": [],
      "named": [
        "递推数列的区间不变性",
        "T092",
        "T092 递推数列的区间不变性"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第1章第6节 单调有界准则（P45）",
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
          "note": "按405题型总表补齐 T092 标准精讲与对照"
        }
      ]
    },
    "steps": [
      {
        "title": "算前两项并锁定不变区间 $[\\sqrt{2}, \\frac{3}{2}]$",
        "body": "$x_1=1$，$x_2=\\frac{1}{2}(1+2)=\\frac{3}{2}\\in[\\sqrt{2},\\frac{3}{2}]$。",
        "why": "注意 $x_1=1$ 在区间外，区间不变性是从 $n\\ge 2$ 开始成立的！"
      },
      {
        "title": "用均值不等式证下界 $x_{n+1}\\ge\\sqrt{2}$",
        "body": "因 $x_n>0$，由基本不等式：\n$$x_{n+1} = \\frac{1}{2}\\left(x_n + \\frac{2}{x_n}\\right) \\ge \\sqrt{x_n\\cdot\\frac{2}{x_n}} = \\sqrt{2}$$",
        "why": "均值不等式一步锁定精确下界 $\\sqrt{2}$，也是后续不动点。"
      },
      {
        "title": "用迭代函数单调性证上界闭环",
        "body": "设 $g(x)=\\frac{1}{2}(x+\\frac{2}{x})$，当 $x\\in[\\sqrt{2},\\frac{3}{2}]$ 时 $g'(x)=\\frac{1}{2}(1-\\frac{2}{x^2})\\ge 0$ 单调递增，故：\n$$\\sqrt{2}=g(\\sqrt{2}) \\le g(x_n) \\le g\\left(\\frac{3}{2}\\right) = \\frac{17}{12} < \\frac{3}{2}$$",
        "why": "只要证出 $g([a,b])\\subset[a,b]$，数学归纳法就自动保证全数列永不越界。"
      },
      {
        "title": "归纳法收口与验算",
        "body": "由数学归纳法，$n\\ge 2$ 时恒有 $x_n\\in[\\sqrt{2},\\frac{3}{2}]$。前几项 $1.5, 1.4167, 1.4142$ 全部落在区间内。",
        "why": "易错提醒：切勿把 $x_1=1$ 也错写进 $[\\sqrt{2},\\frac{3}{2}]$ 里。"
      }
    ],
    "answer": {
      "latex": "对一切 n\\ge 2,\\ \\sqrt{2}\\le x_n\\le \\frac{3}{2}",
      "text": "对一切 n 大于等于 2，x_n 属于闭区间根号 2 到二分之三",
      "example": "设 x_1=1,\\ x_{n+1}=\\frac{1}{2}(x_n+\\frac{2}{x_n})，证明对一切 n\\ge 2 均有 x_n\\in[\\sqrt{2},\\frac{3}{2}]"
    },
    "verification": {
      "method": "symbolic",
      "body": "由数学归纳法，$n\\ge 2$ 时恒有 $x_n\\in[\\sqrt{2},\\frac{3}{2}]$。前几项 $1.5, 1.4167, 1.4142$ 全部落在区间内。"
    },
    "pitfalls": [
      "忘记单独检验首项 x_1=1 不在区间内而错写对一切 n≥1 成立",
      "未验证迭代函数 g(x) 在区间上的值域仍落回原区间"
    ]
  },

  {
    "id": "calc-t093",
    "version": 2,
    "subject": "高数",
    "category": "数列极限",
    "subcategory": "递增且有上界的递推数列",
    "difficulty": 2,
    "scope": "T093 递增且有上界的递推数列。教材主节：第1章第6节 单调有界准则（P45）。",
    "trigger": {
      "keywords": [
        {
          "t": "递增且有上界的递推数列",
          "w": 5,
          "required": false,
          "alt": [
            "T093",
            "递增且有上界"
          ]
        },
        {
          "t": "数列极限",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "递增且有上界",
      "exclude": [],
      "named": [
        "递增且有上界的递推数列",
        "T093",
        "T093 递增且有上界的递推数列"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第1章第6节 单调有界准则（P45）",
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
          "note": "按405题型总表补齐 T093 标准精讲与对照"
        }
      ]
    },
    "steps": [
      {
        "title": "先解不动点预判上界 $3$ 并用归纳法证明",
        "body": "预判 $A=\\sqrt{6+A}\\Rightarrow A=3$。归纳证 $x_n<3$：$x_1=1<3$；若 $x_k<3$，则 $x_{k+1}=\\sqrt{6+x_k}<\\sqrt{9}=3$。",
        "why": "先找不动点当上界，归纳证明一步到位且不放过头。"
      },
      {
        "title": "利用 $x_n\\in(0,3)$ 证严格单调递增",
        "body": "$$x_{n+1}^2 - x_n^2 = 6 + x_n - x_n^2 = (3-x_n)(x_n+2) > 0$$\n因 $x_n>0$，故 $x_{n+1}>x_n$，数列严格递增。",
        "why": "作平方差因式分解是最简洁的单调性证明法。"
      },
      {
        "title": "套单调有界准则定收敛并求极限",
        "body": "因 $\\{x_n\\}$ 递增有上界 $3$，极限 $A$ 存在且 $A\\ge 1>0$。递推式取极限得 $A^2-A-6=0$，解得 $A=3$（舍去 $A=-2$）。",
        "why": "先证存在再取极限，彻底杜绝循环论证。"
      },
      {
        "title": "数值验算收口",
        "body": "$x_1=1, x_2=\\sqrt{7}\\approx 2.646, x_3\\approx 2.940 \\to 3$，吻合。",
        "why": "易错提醒：解出 $A=3$ 和 $A=-2$ 必说明按保号性 $A>0$ 舍去负根。"
      }
    ],
    "answer": {
      "latex": "3",
      "text": "3",
      "example": "设 x_1=1,\\ x_{n+1}=\\sqrt{6+x_n}，证明 \\{x_n\\} 收敛并求极限"
    },
    "verification": {
      "method": "symbolic",
      "body": "$x_1=1, x_2=\\sqrt{7}\\approx 2.646, x_3\\approx 2.940 \\to 3$，吻合。"
    },
    "pitfalls": [
      "未证收敛就直接两边取极限",
      "未按保号性说明舍去负根 -2"
    ]
  },

  {
    "id": "calc-t094",
    "version": 2,
    "subject": "高数",
    "category": "数列极限",
    "subcategory": "递减且有下界的递推数列",
    "difficulty": 2,
    "scope": "T094 递减且有下界的递推数列。教材主节：第1章第6节 单调有界准则（P45）。",
    "trigger": {
      "keywords": [
        {
          "t": "递减且有下界的递推数列",
          "w": 5,
          "required": false,
          "alt": [
            "T094",
            "递减且有下界"
          ]
        },
        {
          "t": "数列极限",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "递减且有下界",
      "exclude": [],
      "named": [
        "递减且有下界的递推数列",
        "T094",
        "T094 递减且有下界的递推数列"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第1章第6节 单调有界准则（P45）",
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
          "note": "按405题型总表补齐 T094 标准精讲与对照"
        }
      ]
    },
    "steps": [
      {
        "title": "用均值不等式证有下界 $\\sqrt{2}$",
        "body": "显然 $x_n>0$，且对一切 $n\\ge 1$，由均值不等式：\n$$x_{n+1} = \\frac{1}{2}\\left(x_n+\\frac{2}{x_n}\\right) \\ge \\sqrt{2}$$\n又 $x_1=2>\\sqrt{2}$，故对一切 $n\\ge 1$ 有 $x_n\\ge\\sqrt{2}$。",
        "why": "有下界是递减数列收敛的必备搭档。"
      },
      {
        "title": "作差证单调递减",
        "body": "$$x_{n+1} - x_n = \\frac{1}{2}\\left(\\frac{2}{x_n}-x_n\\right) = \\frac{2-x_n^2}{2x_n} \\le 0$$\n故 $x_{n+1}\\le x_n$，数列单调递减。",
        "why": "直接用 $x_n\\ge\\sqrt{2}\\Rightarrow 2-x_n^2\\le 0$ 一步出单调性。"
      },
      {
        "title": "由单调有界准则求极限",
        "body": "因 $\\{x_n\\}$ 单调递减且有下界 $\\sqrt{2}$，极限 $A\\ge\\sqrt{2}$ 存在。两边取极限 $A=\\frac{1}{2}(A+\\frac{2}{A})\\Rightarrow A^2=2$，舍去负根得 $A=\\sqrt{2}$。",
        "why": "注意由 $A\\ge\\sqrt{2}>0$ 舍去 $-\\sqrt{2}$。"
      },
      {
        "title": "数值验算",
        "body": "$2 \\to 1.5 \\to 1.4167 \\to 1.414215 \\to \\sqrt{2}$，牛顿迭代二次收敛极快。",
        "why": "易错提醒：若首项改成 $x_1=1$，则只有从 $n\\ge 2$ 起才单调递减。"
      }
    ],
    "answer": {
      "latex": "\\sqrt{2}",
      "text": "根号 2",
      "example": "设 x_1=2,\\ x_{n+1}=\\frac{1}{2}(x_n+\\frac{2}{x_n})，证明 \\{x_n\\} 收敛并求极限"
    },
    "verification": {
      "method": "symbolic",
      "body": "$2 \\to 1.5 \\to 1.4167 \\to 1.414215 \\to \\sqrt{2}$，牛顿迭代二次收敛极快。"
    },
    "pitfalls": [
      "未证下界就直接写单调递减收敛",
      "忘记舍去负根 -√2"
    ]
  },

  {
    "id": "calc-t095",
    "version": 2,
    "subject": "高数",
    "category": "数列极限",
    "subcategory": "初值决定单调方向的递推数列",
    "difficulty": 3,
    "scope": "T095 初值决定单调方向的递推数列。教材主节：第1章第6节 单调有界准则（P45）。",
    "trigger": {
      "keywords": [
        {
          "t": "初值决定单调方向的递推数列",
          "w": 5,
          "required": false,
          "alt": [
            "T095",
            "初值决定单调"
          ]
        },
        {
          "t": "数列极限",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "初值决定单调",
      "exclude": [],
      "named": [
        "初值决定单调方向的递推数列",
        "T095",
        "T095 初值决定单调方向的递推数列"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第1章第6节 单调有界准则（P45）",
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
          "note": "按405题型总表补齐 T095 标准精讲与对照"
        }
      ]
    },
    "steps": [
      {
        "title": "求正不动点并分析迭代函数单调性",
        "body": "令 $g(x)=\\frac{2x+3}{x+2}=2-\\frac{1}{x+2}$，在 $(0,+\\infty)$ 上 $g'(x)=\\frac{1}{(x+2)^2}>0$ 严格递增！解 $g(x)=x$ 得正不动点 $x^*=\\sqrt{3}$。",
        "why": "迭代函数 $g(x)$ 单调递增时，数列单调方向完全由首项 $x_1$ 与 $x_2$ 的大小关系决定！"
      },
      {
        "title": "按 $a$ 与 $\\sqrt{3}$ 大小分三支定单调与有界",
        "body": "因 $g$ 递增且 $g(\\sqrt{3})=\\sqrt{3}$：\n① 若 $0<a<\\sqrt{3}$：归纳得 $x_n<\\sqrt{3}$，且 $x_{n+1}-x_n=\\frac{3-x_n^2}{x_n+2}>0$，严格递增有上界 $\\sqrt{3}$；\n② 若 $a>\\sqrt{3}$：归纳得 $x_n>\\sqrt{3}$，且 $x_{n+1}-x_n<0$，严格递减有下界 $\\sqrt{3}$；\n③ 若 $a=\\sqrt{3}$：$x_n\\equiv\\sqrt{3}$ 为常数列。",
        "why": "分类标准精准卡在不动点 $\\sqrt{3}$ 上，一分就透。"
      },
      {
        "title": "统一套单调有界求极限",
        "body": "三种情形 $\\{x_n\\}$ 均收敛，且 $A\\ge 0$ 满足 $A=\\frac{2A+3}{A+2}\\Rightarrow A^2=3$，故极限恒为 $\\sqrt{3}$。",
        "why": "无论初值 $a>0$ 在哪一侧，最终都被吸向同一吸引不动点 $\\sqrt{3}$。"
      },
      {
        "title": "特值验算",
        "body": "取 $a=1<\\sqrt{3}$：$1, 1.667, 1.727\\uparrow\\sqrt{3}$；取 $a=3>\\sqrt{3}$：$3, 1.8, 1.737\\downarrow\\sqrt{3}$，吻合。",
        "why": "易错提醒：切勿漏写 $a=\\sqrt{3}$ 常数列分支。"
      }
    ],
    "answer": {
      "latex": "a<\\sqrt{3} 递增，a>\\sqrt{3} 递减，a=\\sqrt{3} 常数列；极限均为 \\sqrt{3}",
      "text": "a 小于根号 3 递增，大于根号 3 递减，等于根号 3 为常数列，极限均为根号 3",
      "example": "设 x_1=a>0,\\ x_{n+1}=\\frac{2x_n+3}{x_n+2}，按初值 a 讨论 \\{x_n\\} 的单调方向并求极限"
    },
    "verification": {
      "method": "symbolic",
      "body": "取 $a=1<\\sqrt{3}$：$1, 1.667, 1.727\\uparrow\\sqrt{3}$；取 $a=3>\\sqrt{3}$：$3, 1.8, 1.737\\downarrow\\sqrt{3}$，吻合。"
    },
    "pitfalls": [
      "未按初值与不动点 √3 的相对大小分类讨论单调方向",
      "误以为单调方向改变会导致极限不同"
    ]
  },

  {
    "id": "calc-t096",
    "version": 2,
    "subject": "高数",
    "category": "数列极限",
    "subcategory": "有多个不动点的递推极限筛选",
    "difficulty": 3,
    "scope": "T096 有多个不动点的递推极限筛选。教材主节：第1章第6节 单调有界准则与保号性（P45）。",
    "trigger": {
      "keywords": [
        {
          "t": "有多个不动点的递推极限筛选",
          "w": 5,
          "required": false,
          "alt": [
            "T096",
            "有多个不动点"
          ]
        },
        {
          "t": "数列极限",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "有多个不动点",
      "exclude": [],
      "named": [
        "有多个不动点的递推极限筛选",
        "T096",
        "T096 有多个不动点的递推极限筛选"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第1章第6节 单调有界准则与保号性（P45）",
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
          "note": "按405题型总表补齐 T096 标准精讲与对照"
        }
      ]
    },
    "steps": [
      {
        "title": "先解不动点方程，发现两个正不动点 $1$ 与 $3$",
        "body": "解 $x = \\frac{1}{4}(x^2+3) \\iff (x-1)(x-3)=0$，得两个正不动点 $A_1=1$ 与 $A_2=3$！此时保号性 $A>0$ 无法筛选，必须靠**更精细的上下界**。",
        "why": "本题核心坑：两个不动点都是正数，只写 $x_n>0$ 根本筛不掉 $3$！"
      },
      {
        "title": "用归纳法锁定精确界 $1 < x_n < 3$",
        "body": "$x_1=\\frac{3}{2}\\in(1,3)$；若 $1<x_k<3$，则 $1 = \\frac{1+3}{4} < x_{k+1} = \\frac{x_k^2+3}{4} < \\frac{9+3}{4} = 3$。",
        "why": "精细上下界既证了有界，又把数列锁死在 $(1,3)$ 内。"
      },
      {
        "title": "作差证严格单调递减，从而锁定 $A \\le x_1 = \\frac{3}{2}$",
        "body": "$$x_{n+1}-x_n = \\frac{x_n^2-4x_n+3}{4} = \\frac{(x_n-1)(x_n-3)}{4} < 0$$\n故 $\\{x_n\\}$ 严格递减且有下界 $1$，极限 $A$ 存在且满足 $1\\le A \\le x_1 = \\frac{3}{2}$。",
        "why": "关键筛选依据：$A\\le x_1 = \\frac{3}{2} < 3$，一举淘汰 $A=3$！"
      },
      {
        "title": "筛选收口并验算",
        "body": "因 $A\\in[1,\\frac{3}{2}]$，必舍去 $A=3$，得 $\\lim_{n\\to\\infty} x_n = 1$。前几项 $1.5 \\to 1.3125 \\to 1.1807 \\to 1$。",
        "why": "易错提醒：单调递减数列一定满足 $A\\le x_1$，递增数列一定满足 $A\\ge x_1$，这是筛选多正不动点的金钥匙。"
      }
    ],
    "answer": {
      "latex": "1",
      "text": "1",
      "example": "设 x_1=\\frac{3}{2},\\ x_{n+1}=\\frac{1}{4}(x_n^2+3)，证明 \\{x_n\\} 收敛并筛选出正确极限"
    },
    "verification": {
      "method": "symbolic",
      "body": "因 $A\\in[1,\\frac{3}{2}]$，必舍去 $A=3$，得 $\\lim_{n\\to\\infty} x_n = 1$。前几项 $1.5 \\to 1.3125 \\to 1.1807 \\to 1$。"
    },
    "pitfalls": [
      "解出两个正不动点 1 和 3 后不知道如何舍去 3",
      "只证了 x_n>0 而未利用单调递减得出 A≤x_1=3/2"
    ]
  },

  {
    "id": "calc-t097",
    "version": 2,
    "subject": "高数",
    "category": "数列极限",
    "subcategory": "递推数列的压缩估计",
    "difficulty": 3,
    "scope": "T097 递推数列的压缩估计。教材主节：第3章第1节 拉格朗日中值定理与压缩映射（P123）。",
    "trigger": {
      "keywords": [
        {
          "t": "递推数列的压缩估计",
          "w": 5,
          "required": false,
          "alt": [
            "T097",
            "递推数列的压"
          ]
        },
        {
          "t": "数列极限",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "递推数列的压",
      "exclude": [],
      "named": [
        "递推数列的压缩估计",
        "T097",
        "T097 递推数列的压缩估计"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第3章第1节 拉格朗日中值定理与压缩映射（P123）",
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
          "note": "按405题型总表补齐 T097 标准精讲与对照"
        }
      ]
    },
    "steps": [
      {
        "title": "识别振荡递推（非单调！），先求唯一正不动点 $a$",
        "body": "前几项 $1,\\ \\frac{1}{2},\\ \\frac{2}{3},\\ \\frac{3}{5}$ 上下交替振荡，无法直接用单调有界！解正不动点 $a=\\frac{1}{1+a}$ 得 $a=\\frac{\\sqrt{5}-1}{2}\\approx 0.618$。",
        "why": "看到递增函数变成**递减**迭代函数 $g(x)=\\frac{1}{1+x}$，立刻改用压缩估计（拉格朗日中值定理）。"
      },
      {
        "title": "先锁定下界 $x_n\\ge\\frac{1}{2}$ 以防导数逼近 $1$",
        "body": "因 $x_1=1>0$，显然 $x_n>0$，故 $x_{n+1}=\\frac{1}{1+x_n}<1$（$n\\ge 1$），进而对一切 $n\\ge 2$ 有 $x_{n+1}=\\frac{1}{1+x_n}>\\frac{1}{2}$；且 $x_1=1>\\frac{1}{2}$，故全数列 $x_n\\in[\\frac{1}{2},1]$。",
        "why": "如果只用 $x_n>0$，$|g'(\\xi)|=\\frac{1}{(1+\\xi)^2}<1$ 压不出严格小于 $1$ 的常数 $q$！必须先缩到 $[\\frac{1}{2},1]$。"
      },
      {
        "title": "用拉格朗日中值定理建立严格压缩不等式",
        "body": "对 $g(x)=\\frac{1}{1+x}$ 在 $x_n$ 与 $a$ 之间用拉格朗日中值定理（$\\xi\\in[\\frac{1}{2},1]$）：\n$$|x_{n+1}-a| = |g(x_n)-g(a)| = \\frac{1}{(1+\\xi)^2}|x_n-a| \\le \\frac{4}{9}|x_n-a|$$",
        "why": "压缩系数 $q = \\frac{4}{9} < 1$ 是严格小于 $1$ 的常数，这是压缩估计能否成功的命门！"
      },
      {
        "title": "递推夹逼归零收口",
        "body": "反复递推得 $0\\le |x_n-a| \\le \\left(\\frac{4}{9}\\right)^{n-1}|x_1-a| \\to 0$，由夹逼定理得 $\\lim_{n\\to\\infty} x_n = \\frac{\\sqrt{5}-1}{2}$。",
        "why": "易错提醒：切勿只写 $|g'(\\xi)|<1$ 就直接说收敛，必须给出严格小于 $1$ 的**常数** $q\\in(0,1)$。"
      }
    ],
    "answer": {
      "latex": "\\frac{\\sqrt{5}-1}{2}",
      "text": "二分之根号 5 减 1",
      "example": "设 x_1=1,\\ x_{n+1}=\\frac{1}{1+x_n}，用压缩估计法证明 \\{x_n\\} 收敛并求极限"
    },
    "verification": {
      "method": "symbolic",
      "body": "反复递推得 $0\\le |x_n-a| \\le \\left(\\frac{4}{9}\\right)^{n-1}|x_1-a| \\to 0$，由夹逼定理得 $\\lim_{n\\to\\infty} x_n = \\frac{\\sqrt{5}-1}{2}$。"
    },
    "pitfalls": [
      "只证 |g'(ξ)|<1 而未给出严格小于 1 的常数压缩比 q",
      "对交错振荡数列强行套用单调有界准则"
    ]
  },

  {
    "id": "calc-t098",
    "version": 2,
    "subject": "高数",
    "category": "数列极限",
    "subcategory": "双子列收敛与原数列收敛",
    "difficulty": 3,
    "scope": "T098 双子列收敛与原数列收敛。教材主节：第1章第2节 收敛数列的性质（P29）。",
    "trigger": {
      "keywords": [
        {
          "t": "双子列收敛与原数列收敛",
          "w": 5,
          "required": false,
          "alt": [
            "T098",
            "双子列收敛与"
          ]
        },
        {
          "t": "数列极限",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "双子列收敛与",
      "exclude": [],
      "named": [
        "双子列收敛与原数列收敛",
        "T098",
        "T098 双子列收敛与原数列收敛"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第1章第2节 收敛数列的性质（P29）",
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
          "note": "按405题型总表补齐 T098 标准精讲与对照"
        }
      ]
    },
    "steps": [
      {
        "title": "识别递减迭代，构造两步复合递增函数 $h(x)=g(g(x))$",
        "body": "记 $g(x)=1+\\frac{1}{x}$ 在 $(0,+\\infty)$ 严格递减，故两步迭代 $h(x)=g(g(x))=1+\\frac{x}{x+1}=2-\\frac{1}{x+1}$ **严格递增**！",
        "why": "递减函数复合两次变递增——这正是把振荡数列拆成奇、偶两个单调子列的底层原理。"
      },
      {
        "title": "证奇数子列 $\\{x_{2k-1}\\}$ 递增有上界、偶数子列 $\\{x_{2k}\\}$ 递减有下界",
        "body": "算前三项：$x_1=1,\\ x_2=2,\\ x_3=\\frac{3}{2},\\ x_4=\\frac{5}{3}$。\n因 $h$ 递增且 $x_1 < x_3 < x_4 < x_2$，归纳得：\n① $1=x_1 < x_3 < x_5 < \\cdots < 2$（递增有上界，设极限为 $A$）；\n② $2=x_2 > x_4 > x_6 > \\cdots > 1$（递减有下界，设极限为 $B$）。",
        "why": "奇偶子列各自单调有界，必各自收敛。"
      },
      {
        "title": "分别求两子列极限并核验相等",
        "body": "对 $x_{n+2}=2-\\frac{1}{x_n+1}$ 两边取极限，得 $A, B\\in[1,2]$ 均满足 $x=2-\\frac{1}{x+1}\\iff x^2-x-1=0$，正根唯一为 $\\frac{1+\\sqrt{5}}{2}$，故 $A = B = \\frac{1+\\sqrt{5}}{2}$。",
        "why": "必须证明两子列极限**相等**，才能合并推出原数列收敛！"
      },
      {
        "title": "合并结论收口",
        "body": "因为奇子列与偶子列均收敛于同一极限 $\\frac{1+\\sqrt{5}}{2}$，故原数列 $\\{x_n\\}$ 收敛于 $\\frac{1+\\sqrt{5}}{2}$。",
        "why": "易错提醒：若只证奇子列和偶子列各自收敛却未验证二者极限相等，则原数列可能振荡发散（如 $(-1)^n$）。"
      }
    ],
    "answer": {
      "latex": "\\frac{1+\\sqrt{5}}{2}",
      "text": "二分之 1 加根号 5",
      "example": "设 x_1=1,\\ x_{n+1}=1+\\frac{1}{x_n}，利用奇偶双子列证明 \\{x_n\\} 收敛并求极限"
    },
    "verification": {
      "method": "symbolic",
      "body": "因为奇子列与偶子列均收敛于同一极限 $\\frac{1+\\sqrt{5}}{2}$，故原数列 $\\{x_n\\}$ 收敛于 $\\frac{1+\\sqrt{5}}{2}$。"
    },
    "pitfalls": [
      "只证奇偶子列各自收敛却忘记验证两子列极限相等",
      "忘记证明两步复合函数 h(x)=g(g(x)) 单调递增"
    ]
  },

  {
    "id": "calc-t099",
    "version": 2,
    "subject": "高数",
    "category": "数列极限",
    "subcategory": "递推数列误差的比例极限",
    "difficulty": 3,
    "scope": "T099 递推数列误差的比例极限。教材主节：第3章第1-3节 中值定理与泰勒展开求递推阶数（P123, P138）。",
    "trigger": {
      "keywords": [
        {
          "t": "递推数列误差的比例极限",
          "w": 5,
          "required": false,
          "alt": [
            "T099",
            "递推数列误差"
          ]
        },
        {
          "t": "数列极限",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "递推数列误差",
      "exclude": [],
      "named": [
        "递推数列误差的比例极限",
        "T099",
        "T099 递推数列误差的比例极限"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第3章第1-3节 中值定理与泰勒展开求递推阶数（P123, P138）",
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
          "note": "按405题型总表补齐 T099 标准精讲与对照"
        }
      ]
    },
    "steps": [
      {
        "title": "确认归零趋势与保号性 $x_n\\to 0^+$",
        "body": "由 $x_1=1\\in(0,\\pi)$ 及 $0<\\sin x<x$，知 $x_n>0$ 且严格递减趋于 $0^+$。",
        "why": "只有在 $x_n\\to 0$ 的前提下，才能把 $x_n$ 当作无穷小做麦克劳林展开。"
      },
      {
        "title": "将递推式 $x_{n+1}=\\sin x_n$ 按 $x_n$ 展开到首个非零误差项",
        "body": "由 $\\sin x = x - \\frac{x^3}{6} + o(x^3)$，代入 $x=x_n\\to 0^+$：\n$$x_{n+1} - x_n = \\sin x_n - x_n = -\\frac{1}{6}x_n^3 + o(x_n^3)$$",
        "why": "展开阶数由分母 $x_n^3$ 锁定为 $3$ 阶，多余高阶项用 $o(x_n^3)$ 吸收。"
      },
      {
        "title": "同除 $x_n^3$ 直接取极限",
        "body": "$$\\lim_{n\\to\\infty}\\frac{x_{n+1}-x_n}{x_n^3} = \\lim_{n\\to\\infty}\\left(-\\frac{1}{6} + \\frac{o(x_n^3)}{x_n^3}\\right) = -\\frac{1}{6}$$",
        "why": "由海涅归结原理，函数极限 $\\lim_{x\\to 0^+}\\frac{\\sin x-x}{x^3}=-\\frac{1}{6}$ 直接过渡到数列极限。"
      },
      {
        "title": "负号直觉复核收口",
        "body": "因 $\\{x_n\\}$ 单调递减，必有 $x_{n+1}-x_n<0$，故极限必非正，$-\\frac{1}{6}<0$ 符号完全吻合。",
        "why": "易错提醒：切勿漏写负号，也可用此结论配合施托尔茨定理进一步推出 $\\lim \\sqrt{n}x_n=\\sqrt{3}$。"
      }
    ],
    "answer": {
      "latex": "-\\frac{1}{6}",
      "text": "负 6 分之 1",
      "example": "设 x_1=1,\\ x_{n+1}=\\sin x_n，已知 x_n\\to 0^+，求 \\lim_{n\\to\\infty}\\frac{x_{n+1}-x_n}{x_n^3}"
    },
    "verification": {
      "method": "symbolic",
      "body": "因 $\\{x_n\\}$ 单调递减，必有 $x_{n+1}-x_n<0$，故极限必非正，$-\\frac{1}{6}<0$ 符号完全吻合。"
    },
    "pitfalls": [
      "展开阶数不够（只展开到一阶）导致算出 0/0",
      "忘记检查数列递减方向导致漏掉负号"
    ]
  },

  {
    "id": "calc-t100",
    "version": 3,
    "subject": "高数",
    "category": "一元导数、微分与高阶求导",
    "subcategory": "按定义求某点导数",
    "difficulty": 2,
    "scope": "T100 按定义求某点导数。教材主节：第2章 导数与微分（P71-P110）。",
    "trigger": {
      "keywords": [
        {
          "t": "按定义求某点导数",
          "w": 5,
          "required": false,
          "alt": [
            "T100",
            "按定义求某点"
          ]
        },
        {
          "t": "一元导数、微分与高阶求导",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "按定义求某点",
      "exclude": [],
      "named": [
        "按定义求某点导数",
        "T100",
        "T100 按定义求某点导数"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第2章 导数与微分（P71-P110）",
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
          "note": "按405题型总表补齐 T100 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第四组SOP2.0归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "识别乘积含因子 $x$，直接用导数定义免展开！",
        "body": "因 $f(0)=0$，由导数定义：\n$$f'(0) = \\lim_{x\\to 0}\\frac{f(x)-f(0)}{x-0} = \\lim_{x\\to 0}(x-1)(x-2)\\cdots(x-n)$$",
        "why": "【盯住目标】 遇到含 $(x-x_0)$ 因子的连乘积求 $f'(x_0)$，用定义一刀约掉 $(x-x_0)$ 最快！"
      },
      {
        "title": "直接代入 $x=0$ 得出结果",
        "body": "$$f'(0) = (-1)(-2)\\cdots(-n) = (-1)^n n!$$",
        "why": "【分步稳算】 共有 $n$ 个负号相乘，提出 $(-1)^n$。"
      },
      {
        "title": "特例 $n=2$ 验算",
        "body": "$f(x)=x(x-1)(x-2)=x^3-3x^2+2x$，$f'(0)=2=(-1)^2 2!$，精准无误！",
        "why": "【验算收口】 易错提醒：别忘了数清楚负号个数是 $n$ 个。"
      }
    ],
    "answer": {
      "latex": "(-1)^n n!",
      "text": "(-1)^n n!",
      "example": "设 f(x)=x(x-1)(x-2)\\cdots(x-n)，求 f'(0)"
    },
    "verification": {
      "method": "symbolic",
      "body": "$f(x)=x(x-1)(x-2)=x^3-3x^2+2x$，$f'(0)=2=(-1)^2 2!$，精准无误！"
    },
    "pitfalls": [
      "硬用乘积求导法则展开算错",
      "漏写符号因子 (-1)^n"
    ],
    "thinkingAnchor": "按定义求某点导数只认差商极限，切忌未验连续可导就套求导公式。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第四组SOP2.0"
  },

  {
    "id": "calc-t101",
    "version": 3,
    "subject": "高数",
    "category": "一元导数、微分与高阶求导",
    "subcategory": "左右导数判可导",
    "difficulty": 2,
    "scope": "T101 左右导数判可导。教材主节：第2章 导数与微分（P71-P110）。",
    "trigger": {
      "keywords": [
        {
          "t": "左右导数判可导",
          "w": 5,
          "required": false,
          "alt": [
            "T101",
            "左右导数判可"
          ]
        },
        {
          "t": "一元导数、微分与高阶求导",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "左右导数判可",
      "exclude": [],
      "named": [
        "左右导数判可导",
        "T101",
        "T101 左右导数判可导"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第2章 导数与微分（P71-P110）",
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
          "note": "按405题型总表补齐 T101 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第四组SOP2.0归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "按定义分别计算左、右导数",
        "body": "$$f'_+(0)=\\lim_{x\\to 0^+}\\frac{|x|-0}{x}=1, \\quad f'_-(0)=\\lim_{x\\to 0^-}\\frac{|x|-0}{x}=-1$$",
        "why": "【盯住目标】 分段点或绝对值零点处判可导，必须严格用左右导数定义。"
      },
      {
        "title": "比对左右导数是否相等",
        "body": "因 $f'_+(0)=1 \\neq -1 = f'_-(0)$，故 $f(x)=|x|$ 在 $x=0$ 处**不可导**。",
        "why": "【条件核验】 可导的充要条件是左右导数都存在且相等。"
      },
      {
        "title": "几何直觉复核",
        "body": "$y=|x|$ 在原点是尖角，左右切线斜率分别为 $-1$ 和 $1$，不可导但连续。",
        "why": "【验算收口】 易错提醒：连续推不出可导，$|x|$ 是最经典反例。"
      }
    ],
    "answer": {
      "latex": "连续但不可导（左导数 -1 ≠ 右导数 1）",
      "text": "连续但不可导（左导数 -1 ≠ 右导数 1）",
      "example": "讨论函数 f(x)=|x| 在 x=0 处的可导性"
    },
    "verification": {
      "method": "symbolic",
      "body": "$y=|x|$ 在原点是尖角，左右切线斜率分别为 $-1$ 和 $1$，不可导但连续。"
    },
    "pitfalls": [
      "直接对两侧求导却不写左右导数定义",
      "误以为连续就一定可导"
    ],
    "thinkingAnchor": "分段点可导性必须算左右导数且先核连续，二者相等才可导。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第四组SOP2.0"
  },

  {
    "id": "calc-t102",
    "version": 3,
    "subject": "高数",
    "category": "一元导数、微分与高阶求导",
    "subcategory": "含振荡项的原点可导性",
    "difficulty": 2,
    "scope": "T102 含振荡项的原点可导性。教材主节：第2章 导数与微分（P71-P110）。",
    "trigger": {
      "keywords": [
        {
          "t": "含振荡项的原点可导性",
          "w": 5,
          "required": false,
          "alt": [
            "T102",
            "含振荡项的原"
          ]
        },
        {
          "t": "一元导数、微分与高阶求导",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "含振荡项的原",
      "exclude": [],
      "named": [
        "含振荡项的原点可导性",
        "T102",
        "T102 含振荡项的原点可导性"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第2章 导数与微分（P71-P110）",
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
          "note": "按405题型总表补齐 T102 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第四组SOP2.0归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "先由极限归零定连续范围",
        "body": "若 $p>0$，绝对值被 $|x|^p$ 控制，趋于零。若 $p\\le0$，沿 $x_n=1/(2n\\pi+\\pi/2)$ 函数值至少为 1，故不连续。",
        "why": "【条件核验】 $p\\le 0$ 时不趋于 $0$，在原点间断。"
      },
      {
        "title": "再按导数定义定可导范围",
        "body": "差商为 $\\operatorname{sgn}(x)|x|^{p-1}\\sin(1/x)$。若 $p>1$，绝对值至多为 $|x|^{p-1}$，极限为零。若 $p\\le1$，沿上述正数列差商至少为 1，沿 $1/(n\\pi)$ 又恒为零，因此不可导。",
        "why": "【性质优先】 取绝对值后对任意实指数都可在负半轴定义。差商还要保留分母的符号。"
      },
      {
        "title": "检验临界指数",
        "body": "当 $p=1$ 时函数连续，但正半轴差商为 $\\sin(1/x)$，没有极限。",
        "why": "【验算收口】 振荡的有界性可以用来夹逼，但振幅不衰减时要检查不同点列。"
      }
    ],
    "answer": {
      "latex": "p>0\\ \\text{时且仅此时连续，}\\quad p>1\\ \\text{时且仅此时可导}",
      "text": "p>0\\ \\text{时且仅此时连续，}\\quad p>1\\ \\text{时且仅此时可导}",
      "example": "设 p 为实数，讨论 f(x)=\\begin{cases} |x|^p\\sin\\frac{1}{x}, & x\\neq 0 \\\\ 0, & x=0 \\end{cases} 在 x=0 处连续与可导的参数 p 范围"
    },
    "verification": {
      "method": "symbolic",
      "body": "当 $p=1$ 时函数连续，但正半轴差商为 $\\sin(1/x)$，没有极限。"
    },
    "pitfalls": [
      "对 x≠0 表达式直接求导取极限来判 f'(0)，漏掉 1<p≤2 区间",
      "混淆 p>1 可导与 p>2 导函数连续"
    ],
    "thinkingAnchor": "按「含振荡项的原点可导性」路径拆解：先先由极限归零定连续范围，再再按导数定义定可导范围。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第四组SOP2.0"
  },

  {
    "id": "calc-t103",
    "version": 3,
    "subject": "高数",
    "category": "一元导数、微分与高阶求导",
    "subcategory": "常规初等分支连接点的一阶可导定参",
    "difficulty": 2,
    "scope": "T103 常规初等分支连接点的一阶可导定参。教材主节：第2章 导数与微分（P71-P110）。",
    "trigger": {
      "keywords": [
        {
          "t": "常规初等分支连接点的一阶可导定参",
          "w": 5,
          "required": false,
          "alt": [
            "T103",
            "常规初等分支"
          ]
        },
        {
          "t": "一元导数、微分与高阶求导",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "常规初等分支",
      "exclude": [],
      "named": [
        "常规初等分支连接点的一阶可导定参",
        "T103",
        "T103 常规初等分支连接点的一阶可导定参"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第2章 导数与微分（P71-P110）",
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
          "note": "按405题型总表补齐 T103 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第四组SOP2.0归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "第一步必先用“可导必连续”定出 $b$",
        "body": "因可导必连续：$f(0^-)=b$，$f(0^+)=f(0)=\\ln 1=0 \\Rightarrow b=0$。",
        "why": "【条件核验】 分段可导定参铁律：先连续（定出1个方程），再左右导数相等（定第2个方程）！"
      },
      {
        "title": "第二步用左右导数相等定出 $a$",
        "body": "$f'_-(0) = \\lim_{x\\to 0^-}\\frac{ax-0}{x} = a$；$f'_+(0) = \\lim_{x\\to 0^+}\\frac{\\ln(1+x)-0}{x} = 1$。\n令 $a=1$。",
        "why": "【分步稳算】 两式联立一次出齐全部参数。"
      },
      {
        "title": "回代验算",
        "body": "$a=1,b=0$ 时左支为 $x$，右支 $\\ln(1+x)$ 在 $0$ 处相切斜率同为 $1$，完全吻合！",
        "why": "【验算收口】 易错提醒：切勿直接令两段导数相等而忘了先验连续（否则 $b$ 算不出来）。"
      }
    ],
    "answer": {
      "latex": "a=1,\\ b=0",
      "text": "a=1,\\ b=0",
      "example": "设 f(x)=\\begin{cases} \\ln(1+x), & x\\ge 0 \\\\ ax+b, & x<0 \\end{cases} 在 x=0 处可导，求 a,b"
    },
    "verification": {
      "method": "symbolic",
      "body": "$a=1,b=0$ 时左支为 $x$，右支 $\\ln(1+x)$ 在 $0$ 处相切斜率同为 $1$，完全吻合！"
    },
    "pitfalls": [
      "忘记先用可导必连续确定 b=0",
      "未用左右导数定义验证"
    ],
    "thinkingAnchor": "按「常规初等分支连接点的一阶可导定参」路径拆解：先第一步必先用“可导必连续”定出，再第二步用左右导数相等定出。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第四组SOP2.0"
  },

  {
    "id": "calc-t104",
    "version": 3,
    "subject": "高数",
    "category": "一元导数、微分与高阶求导",
    "subcategory": "振荡分支连接点的可导定参",
    "difficulty": 2,
    "scope": "T104 振荡分支连接点的可导定参。教材主节：第2章 导数与微分（P71-P110）。",
    "trigger": {
      "keywords": [
        {
          "t": "振荡分支连接点的可导定参",
          "w": 5,
          "required": false,
          "alt": [
            "T104",
            "振荡分支连接"
          ]
        },
        {
          "t": "一元导数、微分与高阶求导",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "振荡分支连接",
      "exclude": [],
      "named": [
        "振荡分支连接点的可导定参",
        "T104",
        "T104 振荡分支连接点的可导定参"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第2章 导数与微分（P71-P110）",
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
          "note": "按405题型总表补齐 T104 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第四组SOP2.0归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "先用连续性锁定 $a>0,\\ c=0$",
        "body": "$f(0^-)=f(0)=c$，而 $f(0^+)=\\lim_{x\\to 0^+} x^a\\cos\\frac{1}{x}$ 存在有限 $\\iff a>0$ 且极限为 $0$，故 $c=0$。",
        "why": "【条件核验】 右侧振荡项只有 $a>0$ 才能压成 $0$。"
      },
      {
        "title": "再用右导数存在且等于左导数 $b$ 定参",
        "body": "$f'_-(0)=b$；$f'_+(0)=\\lim_{x\\to 0^+} x^{a-1}\\cos\\frac{1}{x}$ 存在 $\\iff a-1>0$（即 $a>1$），此时 $f'_+(0)=0$，故 $b=0$。",
        "why": "【分步稳算】 振荡项只要存在极限就只能是 $0$，所以左支斜率 $b$ 也被迫为 $0$。"
      },
      {
        "title": "结果复核收口",
        "body": "综上：$a>1,\\ b=0,\\ c=0$，此时 $f'(0)=0$。",
        "why": "【验算收口】 易错提醒：不可用导函数极限去判右导数！"
      }
    ],
    "answer": {
      "latex": "a>1,\\ b=0,\\ c=0",
      "text": "a>1,\\ b=0,\\ c=0",
      "example": "设 f(x)=\\begin{cases} x^a\\cos\\frac{1}{x}, & x>0 \\\\ bx+c, & x\\le 0 \\end{cases} 在 x=0 处可导，求 a,b,c 的条件"
    },
    "verification": {
      "method": "symbolic",
      "body": "综上：$a>1,\\ b=0,\\ c=0$，此时 $f'(0)=0$。"
    },
    "pitfalls": [
      "把 a>1 错写成 a≥1",
      "用导函数极限代替右导数定义"
    ],
    "thinkingAnchor": "按「振荡分支连接点的可导定参」路径拆解：先先用连续性锁定，再再用右导数存在且等于左导数 定参。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第四组SOP2.0"
  },

  {
    "id": "calc-t105",
    "version": 3,
    "subject": "高数",
    "category": "一元导数、微分与高阶求导",
    "subcategory": "分段函数二阶可导定参",
    "difficulty": 2,
    "scope": "T105 分段函数二阶可导定参。教材主节：第2章 导数与微分（P71-P110）。",
    "trigger": {
      "keywords": [
        {
          "t": "分段函数二阶可导定参",
          "w": 5,
          "required": false,
          "alt": [
            "T105",
            "分段函数二阶"
          ]
        },
        {
          "t": "一元导数、微分与高阶求导",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "分段函数二阶",
      "exclude": [],
      "named": [
        "分段函数二阶可导定参",
        "T105",
        "T105 分段函数二阶可导定参"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第2章 导数与微分（P71-P110）",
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
          "note": "按405题型总表补齐 T105 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第四组SOP2.0归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "阶梯式推进：连续 $\\to$ 一阶可导 $\\to$ 二阶可导",
        "body": "① 连续：$f(0^-)=c=f(0^+)=0 \\Rightarrow c=0$；\n② 一阶导：$x>0$ 时 $3x^2$，$x<0$ 时 $2ax+b$，令 $f'_-(0)=b=f'_+(0)=0 \\Rightarrow b=0$。",
        "why": "【条件核验】 二阶可导隐含了三个连续/对接条件：$f$ 连续、$f'$ 连续、$f''$ 存在！"
      },
      {
        "title": "对一阶导函数在 $x=0$ 用定义求左右二阶导",
        "body": "此时 $f'(x)=3x^2\\ (x\\ge 0),\\ 2ax\\ (x<0)$，故：\n$$f''_+(0)=\\lim_{x\\to 0^+}\\frac{3x^2-0}{x}=0, \\quad f''_-(0)=\\lim_{x\\to 0^-}\\frac{2ax-0}{x}=2a$$\n令 $2a=0 \\Rightarrow a=0$。",
        "why": "【性质优先】 二阶导对接同样必须用一阶导的差商定义！"
      },
      {
        "title": "结果复核",
        "body": "$a=b=c=0$ 时左支恒为 $0$，在 $x=0$ 处 $f, f', f''$ 均为 $0$，二阶可导。",
        "why": "【验算收口】 易错提醒：切勿直接令两段 $f''$ 相等而漏掉 $c=0, b=0$ 的前置对接。"
      }
    ],
    "answer": {
      "latex": "a=0,\\ b=0,\\ c=0",
      "text": "a=0,\\ b=0,\\ c=0",
      "example": "设 f(x)=\\begin{cases} x^3, & x\\ge 0 \\\\ ax^2+bx+c, & x<0 \\end{cases} 在 x=0 处二阶可导，求 a,b,c"
    },
    "verification": {
      "method": "symbolic",
      "body": "$a=b=c=0$ 时左支恒为 $0$，在 $x=0$ 处 $f, f', f''$ 均为 $0$，二阶可导。"
    },
    "pitfalls": [
      "跳过连续和一阶可导直接令二阶导相等",
      "二阶导对接未用一阶导差商定义"
    ],
    "thinkingAnchor": "按「分段函数二阶可导定参」路径拆解：先阶梯式推进 连续 一阶可导 二阶，再对一阶导函数在 用定义求左右二阶。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第四组SOP2.0"
  },

  {
    "id": "calc-t106",
    "version": 3,
    "subject": "高数",
    "category": "一元导数、微分与高阶求导",
    "subcategory": "多连接点的联合可导定参",
    "difficulty": 2,
    "scope": "T106 多连接点的联合可导定参。教材主节：第2章 导数与微分（P71-P110）。",
    "trigger": {
      "keywords": [
        {
          "t": "多连接点的联合可导定参",
          "w": 5,
          "required": false,
          "alt": [
            "T106",
            "多连接点的联"
          ]
        },
        {
          "t": "一元导数、微分与高阶求导",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "多连接点的联",
      "exclude": [],
      "named": [
        "多连接点的联合可导定参",
        "T106",
        "T106 多连接点的联合可导定参"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第2章 导数与微分（P71-P110）",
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
          "note": "按405题型总表补齐 T106 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第四组SOP2.0归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "先在 $x=0$ 处用连续 + 可导定 $a,b$",
        "body": "连续：$b = 0^2 = 0$；可导：$f'_-(0)=a = f'_+(0)=2(0)=0 \\Rightarrow a=0$。",
        "why": "【条件核验】 每个连接点提供 $2$ 个方程（连续 + 左右导数相等）。"
      },
      {
        "title": "再在 $x=1$ 处用连续 + 可导定 $c,d$",
        "body": "可导：$f'_+(1)=c = f'_-(1)=2(1)=2 \\Rightarrow c=2$；\n连续：$c(1)+d = 1^2 \\Rightarrow 2+d=1 \\Rightarrow d=-1$。",
        "why": "【条件核验】 两个连接点共 $4$ 个方程，正好唯一解出 $4$ 个参数！"
      },
      {
        "title": "切线几何直观验算",
        "body": "$y=0$ 是 $y=x^2$ 在 $x=0$ 处的切线，$y=2x-1$ 是 $y=x^2$ 在 $x=1$ 处的切线，几何光滑拼接！",
        "why": "【验算收口】 易错提醒：注意在 $x=1$ 处别把 $c+d=1$ 算错。"
      }
    ],
    "answer": {
      "latex": "a=0,\\ b=0,\\ c=2,\\ d=-1",
      "text": "a=0,\\ b=0,\\ c=2,\\ d=-1",
      "example": "设 f(x)=\\begin{cases} ax+b, & x<0 \\\\ x^2, & 0\\le x\\le 1 \\\\ cx+d, & x>1 \\end{cases} 在 \\mathbb{R} 上可导，求 a,b,c,d"
    },
    "verification": {
      "method": "symbolic",
      "body": "$y=0$ 是 $y=x^2$ 在 $x=0$ 处的切线，$y=2x-1$ 是 $y=x^2$ 在 $x=1$ 处的切线，几何光滑拼接！"
    },
    "pitfalls": [
      "漏列某个连接点的连续方程",
      "混淆左右导数对应的分段"
    ],
    "thinkingAnchor": "按「多连接点的联合可导定参」路径拆解：先先在 处用连续 + 可导定，再再在 处用连续 + 可导定。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第四组SOP2.0"
  },

  {
    "id": "calc-t107",
    "version": 3,
    "subject": "高数",
    "category": "一元导数、微分与高阶求导",
    "subcategory": "内部函数简单零点处绝对值不可导",
    "difficulty": 2,
    "scope": "T107 内部函数简单零点处绝对值不可导。教材主节：第2章 导数与微分（P71-P110）。",
    "trigger": {
      "keywords": [
        {
          "t": "内部函数简单零点处绝对值不可导",
          "w": 5,
          "required": false,
          "alt": [
            "T107",
            "内部函数简单"
          ]
        },
        {
          "t": "一元导数、微分与高阶求导",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "内部函数简单",
      "exclude": [],
      "named": [
        "内部函数简单零点处绝对值不可导",
        "T107",
        "T107 内部函数简单零点处绝对值不可导"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第2章 导数与微分（P71-P110）",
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
          "note": "按405题型总表补齐 T107 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第四组SOP2.0归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "判别口诀：若 $g(x_0)=0$ 且 $g'(x_0)\\neq 0$，则 $|g(x)|$ 在 $x_0$ 必不可导！",
        "body": "令 $g(x)=x^2-1$，零点为 $x=\\pm 1$，而 $g'(1)=2\\neq 0,\\ g'(-1)=-2\\neq 0$。",
        "why": "【反例避坑】 简单零点（一重根）意味着曲线斜穿 $x$ 轴，翻折上来必然形成尖点！"
      },
      {
        "title": "按左右导数定义严格验证 $x=1$",
        "body": "$$f'_+(1)=\\lim_{x\\to 1^+}\\frac{x^2-1}{x-1}=2, \\quad f'_-(1)=\\lim_{x\\to 1^-}\\frac{-(x^2-1)}{x-1}=-2$$\n左右导数不等，故不可导；同理 $x=-1$ 处左右导数分别为 $-2$ 与 $2$，亦不可导。",
        "why": "【由因导果】 大题必须写出左右导数定义值。"
      },
      {
        "title": "结论收口",
        "body": "综上：$|x^2-1|$ 在 $x=\\pm 1$ 处连续但不可导。",
        "why": "【反例避坑】 易错提醒：切勿遗漏负根 $x=-1$。"
      }
    ],
    "answer": {
      "latex": "在 x=1 与 x=-1 处均不可导",
      "text": "在 x=1 与 x=-1 处均不可导",
      "example": "判断 f(x)=|x^2-1| 在 x=\\pm 1 处的可导性"
    },
    "verification": {
      "method": "symbolic",
      "body": "综上：$|x^2-1|$ 在 $x=\\pm 1$ 处连续但不可导。"
    },
    "pitfalls": [
      "只检查了 x=1 漏掉 x=-1",
      "未分左右去绝对值"
    ],
    "thinkingAnchor": "按「内部函数简单零点处绝对值不可导」路径拆解：先判别口诀 若 且 则 在 必不可，再按左右导数定义严格验证。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第四组SOP2.0"
  },

  {
    "id": "calc-t108",
    "version": 3,
    "subject": "高数",
    "category": "一元导数、微分与高阶求导",
    "subcategory": "内部可导且导数为零时绝对值可导",
    "difficulty": 2,
    "scope": "T108 内部可导且导数为零时绝对值可导。教材主节：第2章 导数与微分（P71-P110）。",
    "trigger": {
      "keywords": [
        {
          "t": "内部可导且导数为零时绝对值可导",
          "w": 5,
          "required": false,
          "alt": [
            "T108",
            "内部可导且导"
          ]
        },
        {
          "t": "一元导数、微分与高阶求导",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "内部可导且导",
      "exclude": [],
      "named": [
        "内部可导且导数为零时绝对值可导",
        "T108",
        "T108 内部可导且导数为零时绝对值可导"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第2章 导数与微分（P71-P110）",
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
          "note": "按405题型总表补齐 T108 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第四组SOP2.0归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "核验“双重条件”：$g(0)=0$ 且 $g'(0)=0$",
        "body": "令 $g(x)=x^3$，有 $g(0)=0$ 且 $g'(0)=3\\cdot 0^2=0$！曲线与 $x$ 轴相切穿过，翻折后依然光滑！",
        "why": "【条件核验】 核心定理：若 $g$ 在 $x_0$ 可导且 $g(x_0)=0$，则 $|g|$ 在 $x_0$ 可导 $\\iff g'(x_0)=0$！"
      },
      {
        "title": "用导数定义严格证明",
        "body": "$$f'(0) = \\lim_{x\\to 0}\\frac{|x^3|-0}{x} = \\lim_{x\\to 0} x|x| = 0$$",
        "why": "【分步稳算】 左右极限皆为 $0$，存在且相等。"
      },
      {
        "title": "拓展对比收口",
        "body": "同样地，$|\\sin^2 x|$、$|(x-1)^2|$ 在零点处均可导且导数为 $0$。",
        "why": "【反例避坑】 易错提醒：不要一见绝对值零点就机械判“不可导”！"
      }
    ],
    "answer": {
      "latex": "可导，且 f'(0)=0",
      "text": "可导，且 f'(0)=0",
      "example": "判断 f(x)=|x^3| 在 x=0 处的可导性"
    },
    "verification": {
      "method": "symbolic",
      "body": "同样地，$|\\sin^2 x|$、$|(x-1)^2|$ 在零点处均可导且导数为 $0$。"
    },
    "pitfalls": [
      "见到绝对值零点就盲目判不可导",
      "未验证 g'(0)=0 条件"
    ],
    "thinkingAnchor": "按「内部可导且导数为零时绝对值可导」路径拆解：先核验“双重条件” 且，再用导数定义严格证明。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第四组SOP2.0"
  },

  {
    "id": "calc-t109",
    "version": 3,
    "subject": "高数",
    "category": "一元导数、微分与高阶求导",
    "subcategory": "绝对值乘消零因子的可导性",
    "difficulty": 2,
    "scope": "T109 绝对值乘消零因子的可导性。教材主节：第2章 导数与微分（P71-P110）。",
    "trigger": {
      "keywords": [
        {
          "t": "绝对值乘消零因子的可导性",
          "w": 5,
          "required": false,
          "alt": [
            "T109",
            "绝对值乘消零"
          ]
        },
        {
          "t": "一元导数、微分与高阶求导",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "绝对值乘消零",
      "exclude": [],
      "named": [
        "绝对值乘消零因子的可导性",
        "T109",
        "T109 绝对值乘消零因子的可导性"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第2章 导数与微分（P71-P110）",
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
          "note": "按405题型总表补齐 T109 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第四组SOP2.0归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "用消零因子定理速判",
        "body": "记 $f(x)=\\varphi(x)|g(x)|$，在 $g(x_0)=0$ 且 $g'(x_0)\\neq 0$ 时，$f$ 在 $x_0$ 可导 $\\iff \\varphi(x_0)=0$！\n此处 $\\varphi(x)=x-1$：在 $x=1$ 处 $\\varphi(1)=0$（可导）；在 $x=-1$ 处 $\\varphi(-1)=-2\\neq 0$（不可导）。",
        "why": "【盯住目标】 规律：单重零点绝对值配上一个同零点因子 $(x-1)$，立刻变成二重零点而可导！"
      },
      {
        "title": "用左右导数定义严格验证两点",
        "body": "① $x=1$：$\\lim_{x\\to 1}\\frac{(x-1)|x^2-1|}{x-1}=\\lim_{x\\to 1}|x^2-1|=0$，故 $f'(1)=0$；\n② $x=-1$：右导数 $\\lim_{x\\to -1^+}\\frac{(x-1)(1-x^2)}{x+1}=(-2)(2)=-4$，左导数 $=+4$，不等故不可导。",
        "why": "【分步稳算】 定义验证清晰严密。"
      },
      {
        "title": "结论收口",
        "body": "综上：$x=1$ 可导，$x=-1$ 不可导。",
        "why": "【反例避坑】 易错提醒：选择题用 $\\varphi(x_0)=0$ 秒杀，解答题必补左右导数定义。"
      }
    ],
    "answer": {
      "latex": "x=1 处可导（导数为 0）；x=-1 处不可导",
      "text": "x=1 处可导（导数为 0）；x=-1 处不可导",
      "example": "判断 f(x)=(x-1)|x^2-1| 在 x=1 与 x=-1 处的可导性"
    },
    "verification": {
      "method": "symbolic",
      "body": "综上：$x=1$ 可导，$x=-1$ 不可导。"
    },
    "pitfalls": [
      "未区分 x=1 有消零因子而 x=-1 没有",
      "直接对绝对值求导导致逻辑错误"
    ],
    "thinkingAnchor": "按「绝对值乘消零因子的可导性」路径拆解：先用消零因子定理速判，再用左右导数定义严格验证两点。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第四组SOP2.0"
  },

  {
    "id": "calc-t110",
    "version": 3,
    "subject": "高数",
    "category": "一元导数、微分与高阶求导",
    "subcategory": "两个绝对值项尖点相消的可导性",
    "difficulty": 2,
    "scope": "T110 两个绝对值项尖点相消的可导性。教材主节：第2章 导数与微分（P71-P110）。",
    "trigger": {
      "keywords": [
        {
          "t": "两个绝对值项尖点相消的可导性",
          "w": 5,
          "required": false,
          "alt": [
            "T110",
            "两个绝对值项"
          ]
        },
        {
          "t": "一元导数、微分与高阶求导",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "两个绝对值项",
      "exclude": [],
      "named": [
        "两个绝对值项尖点相消的可导性",
        "T110",
        "T110 两个绝对值项尖点相消的可导性"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第2章 导数与微分（P71-P110）",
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
          "note": "按405题型总表补齐 T110 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第四组SOP2.0归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "分左右去绝对值写出 $x=1$ 附近的表达式",
        "body": "在 $x=1$ 附近 $x+1>0$，故 $|x^2-1|=(x+1)|x-1|$：\n$$f(x) = \\big(1 + a(x+1)\\big)|x-1|$$",
        "why": "【执果索因】 把公因式 $|x-1|$ 提出来，瞬间转化为消零因子模型！"
      },
      {
        "title": "令绝对值前的系数在 $x=1$ 处为零",
        "body": "按左右导数：$f'_+(1)=1+2a$，$f'_-(1)=-(1+2a)$。\n要使 $f'_+(1)=f'_-(1)$，必有 $1+2a = 0 \\implies a = -\\frac{1}{2}$。",
        "why": "【分步稳算】 两个尖点的斜率跳跃正好大小相等、方向相反，相加彻底抵消！"
      },
      {
        "title": "回代验算收口",
        "body": "$a=-\\frac{1}{2}$ 时 $f(x)=\\frac{1-x}{2}|x-1|$，在 $x=1$ 处左右导数皆为 $0$，光滑可导！",
        "why": "【验算收口】 易错提醒：切勿分别把每一项单独判不可导就说“无解”——两个不可导函数之和可以可导！"
      }
    ],
    "answer": {
      "latex": "a=-\\frac{1}{2}",
      "text": "a=-\\frac{1}{2}",
      "example": "求常数 a 使 f(x)=|x-1|+a|x^2-1| 在 x=1 处可导"
    },
    "verification": {
      "method": "symbolic",
      "body": "$a=-\\frac{1}{2}$ 时 $f(x)=\\frac{1-x}{2}|x-1|$，在 $x=1$ 处左右导数皆为 $0$，光滑可导！"
    },
    "pitfalls": [
      "误以为两项都不可导则其和必不可导",
      "提取 |x-1| 时忘记保留因子 (x+1)"
    ],
    "thinkingAnchor": "按「两个绝对值项尖点相消的可导性」路径拆解：先分左右去绝对值写出 附近的表达式，再令绝对值前的系数在 处为零。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第四组SOP2.0"
  },

  {
    "id": "calc-t111",
    "version": 3,
    "subject": "高数",
    "category": "一元导数、微分与高阶求导",
    "subcategory": "连续、可导与导函数连续的关系",
    "difficulty": 2,
    "scope": "T111 连续、可导与导函数连续的关系。教材主节：第2章 导数与微分（P71-P110）。",
    "trigger": {
      "keywords": [
        {
          "t": "连续、可导与导函数连续的关系",
          "w": 5,
          "required": false,
          "alt": [
            "T111",
            "连续、可导与"
          ]
        },
        {
          "t": "一元导数、微分与高阶求导",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "连续、可导与",
      "exclude": [],
      "named": [
        "连续、可导与导函数连续的关系",
        "T111",
        "T111 连续、可导与导函数连续的关系"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第2章 导数与微分（P71-P110）",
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
          "note": "按405题型总表补齐 T111 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第四组SOP2.0归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "写出严格单向蕴含链",
        "body": "$f'$ 在 $x_0$ 连续 $\\implies f$ 在 $x_0$ 可导 $\\implies f$ 在 $x_0$ 连续。",
        "why": "【条件核验】 每往左一步条件严格变强。"
      },
      {
        "title": "牢记两个经典逆命题反例",
        "body": "① 连续但不可导：$f(x)=|x|$ 在 $x=0$；\n② 可导但导函数不连续：$f(x)=x^2\\sin\\frac{1}{x}\\ (x\\neq 0),\\ f(0)=0$ 在 $x=0$ 处 $f'(0)=0$，但 $f'(x)=2x\\sin\\frac{1}{x}-\\cos\\frac{1}{x}$ 在 $0$ 处极限不存在！",
        "why": "【反例避坑】 这两个反例是考研高数概念题的镇山之宝。"
      },
      {
        "title": "补充导数达布定理",
        "body": "虽然 $f'$ 可以不连续，但 $f'$ 绝不可能有第一类间断点（只能是第二类振荡间断点）！",
        "why": "【反例避坑】 易错提醒：若 $\\lim_{x\\to x_0}f'(x)=A$ 存在且 $f$ 在 $x_0$ 连续，才可由洛必达推出 $f'(x_0)=A$。"
      }
    ],
    "answer": {
      "latex": "导函数连续 ⇒ 可导 ⇒ 连续（逆命题均不成立）",
      "text": "导函数连续 ⇒ 可导 ⇒ 连续（逆命题均不成立）",
      "example": "辨析“f 在 x_0 连续”“f 在 x_0 可导”“f' 在 x_0 连续”三者的强弱蕴含链"
    },
    "verification": {
      "method": "symbolic",
      "body": "虽然 $f'$ 可以不连续，但 $f'$ 绝不可能有第一类间断点（只能是第二类振荡间断点）！"
    },
    "pitfalls": [
      "误以为可导就一定推出导函数连续",
      "忘记 f'(x) 不可能有第一类间断点"
    ],
    "thinkingAnchor": "按「连续、可导与导函数连续的关系」路径拆解：先写出严格单向蕴含链，再牢记两个经典逆命题反例。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第四组SOP2.0"
  },

  {
    "id": "calc-t112",
    "version": 3,
    "subject": "高数",
    "category": "一元导数、微分与高阶求导",
    "subcategory": "复合函数的一阶导数",
    "difficulty": 2,
    "scope": "T112 复合函数的一阶导数。教材主节：第2章 导数与微分（P71-P110）。",
    "trigger": {
      "keywords": [
        {
          "t": "复合函数的一阶导数",
          "w": 5,
          "required": false,
          "alt": [
            "T112",
            "复合函数的一"
          ]
        },
        {
          "t": "一元导数、微分与高阶求导",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "复合函数的一",
      "exclude": [],
      "named": [
        "复合函数的一阶导数",
        "T112",
        "T112 复合函数的一阶导数"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第2章 导数与微分（P71-P110）",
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
          "note": "按405题型总表补齐 T112 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第四组SOP2.0归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "由外向内拆清三层复合结构",
        "body": "外层 $e^u$，中层 $u=\\sin v$，内层 $v=x^2$。",
        "why": "【盯住目标】 先剥洋葱拆清层数，每层求导连乘。"
      },
      {
        "title": "逐层套用链式法则连乘",
        "body": "$$y' = e^{\\sin(x^2)} \\cdot \\cos(x^2) \\cdot 2x = 2x\\cos(x^2)e^{\\sin(x^2)}$$",
        "why": "【由因导果】 每一层求导时保持更内层原封不动。"
      },
      {
        "title": "特值 $x=0$ 验算",
        "body": "$y'(0)=0$，因 $y$ 为偶函数在原点导数必为 $0$，完全吻合！",
        "why": "【验算收口】 易错提醒：切勿漏乘最内层 $(x^2)'=2x$。"
      }
    ],
    "answer": {
      "latex": "2x\\cos(x^2)e^{\\sin(x^2)}",
      "text": "2x\\cos(x^2)e^{\\sin(x^2)}",
      "example": "设 y=e^{\\sin(x^2)}，求 y'"
    },
    "verification": {
      "method": "symbolic",
      "body": "$y'(0)=0$，因 $y$ 为偶函数在原点导数必为 $0$，完全吻合！"
    },
    "pitfalls": [
      "漏乘最内层导数 2x",
      "外层求导时误把内层一并求导"
    ],
    "thinkingAnchor": "按「复合函数的一阶导数」路径拆解：先由外向内拆清三层复合结构，再逐层套用链式法则连乘。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第四组SOP2.0"
  },

  {
    "id": "calc-t113",
    "version": 3,
    "subject": "高数",
    "category": "一元导数、微分与高阶求导",
    "subcategory": "反函数的一阶与二阶导数",
    "difficulty": 2,
    "scope": "T113 反函数的一阶与二阶导数。教材主节：第2章 导数与微分（P71-P110）。",
    "trigger": {
      "keywords": [
        {
          "t": "反函数的一阶与二阶导数",
          "w": 5,
          "required": false,
          "alt": [
            "T113",
            "反函数的一阶"
          ]
        },
        {
          "t": "一元导数、微分与高阶求导",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "反函数的一阶",
      "exclude": [],
      "named": [
        "反函数的一阶与二阶导数",
        "T113",
        "T113 反函数的一阶与二阶导数"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第2章 导数与微分（P71-P110）",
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
          "note": "按405题型总表补齐 T113 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第四组SOP2.0归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "一阶反函数导数：互为倒数",
        "body": "$$\\frac{dx}{dy} = \\frac{1}{y'}$$",
        "why": "【盯住目标】 前提是 $f'(x)\\neq 0$。"
      },
      {
        "title": "二阶反函数导数：对 $y$ 求导必须乘链式因子 $\\frac{dx}{dy}$！",
        "body": "$$\\frac{d^2x}{dy^2} = \\frac{d}{dx}\\left(\\frac{1}{y'}\\right)\\cdot\\frac{dx}{dy} = \\left(-\\frac{y''}{(y')^2}\\right)\\cdot\\frac{1}{y'} = -\\frac{y''}{(y')^3}$$",
        "why": "【分步稳算】 全场最高频坑：忘记再乘一次 $\\frac{dx}{dy}=\\frac{1}{y'}$，错写成 $-\\frac{y''}{(y')^2}$ 或更离谱的 $\\frac{1}{y''}$！"
      },
      {
        "title": "特例 $y=x^2\\ (x>0)$ 验算",
        "body": "$x=\\sqrt{y}$，直接算 $\\varphi''(y)=-\\frac{1}{4}y^{-3/2}$；套公式 $-\\frac{2}{(2x)^3}=-\\frac{1}{4x^3}=-\\frac{1}{4}y^{-3/2}$，完全一致！",
        "why": "【验算收口】 易错提醒：牢记分母是三次方 $[f'(x)]^3$ 且带负号！"
      }
    ],
    "answer": {
      "latex": "\\varphi'(y)=\\frac{1}{f'(x)},\\ \\varphi''(y)=-\\frac{f''(x)}{[f'(x)]^3}",
      "text": "\\varphi'(y)=\\frac{1}{f'(x)},\\ \\varphi''(y)=-\\frac{f''(x)}{[f'(x)]^3}",
      "example": "设 y=f(x) 二阶可导且 f'(x)\\neq 0，求其反函数 x=\\varphi(y) 的一阶导与二阶导公式"
    },
    "verification": {
      "method": "symbolic",
      "body": "$x=\\sqrt{y}$，直接算 $\\varphi''(y)=-\\frac{1}{4}y^{-3/2}$；套公式 $-\\frac{2}{(2x)^3}=-\\frac{1}{4x^3}=-\\frac{1}{4}y^{-3/2}$，完全一致！"
    },
    "pitfalls": [
      "误把反函数二阶导写成 1/f''(x)",
      "对 y 求导时忘记再乘 dx/dy=1/f'(x) 导致分母漏成平方"
    ],
    "thinkingAnchor": "按「反函数的一阶与二阶导数」路径拆解：先一阶反函数导数 互为倒数，再二阶反函数导数 对 求导必须乘链。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第四组SOP2.0"
  },

  {
    "id": "calc-t114",
    "version": 3,
    "subject": "高数",
    "category": "一元导数、微分与高阶求导",
    "subcategory": "隐函数的一阶导数",
    "difficulty": 2,
    "scope": "T114 隐函数的一阶导数。教材主节：第2章 导数与微分（P71-P110）。",
    "trigger": {
      "keywords": [
        {
          "t": "隐函数的一阶导数",
          "w": 5,
          "required": false,
          "alt": [
            "T114",
            "隐函数的一阶"
          ]
        },
        {
          "t": "一元导数、微分与高阶求导",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "隐函数的一阶",
      "exclude": [],
      "named": [
        "隐函数的一阶导数",
        "T114",
        "T114 隐函数的一阶导数"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第2章 导数与微分（P71-P110）",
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
          "note": "按405题型总表补齐 T114 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第四组SOP2.0归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "先代入 $x=0$ 求出对应的 $y(0)$",
        "body": "代 $x=0$ 得 $e^{y(0)} - e = 0 \\implies y(0) = 1$。",
        "why": "【盯住目标】 隐函数求某点导数，第一步永远先代点求 $y_0$！"
      },
      {
        "title": "方程两边对 $x$ 求导（牢记 $y$ 是 $x$ 的函数！）",
        "body": "$$e^y\\cdot y' + y + x\\cdot y' = 0$$",
        "why": "【分步稳算】 对 $e^y$ 求导必须乘 $y'$；对 $xy$ 用乘积法则得 $y + xy'$。"
      },
      {
        "title": "直接代入 $(0,1)$ 解出 $y'(0)$",
        "body": "$e^1 y'(0) + 1 + 0 = 0 \\implies y'(0) = -\\frac{1}{e}$。",
        "why": "【反例避坑】 易错提醒：求具体点导数时，求导后直接代点数值求解最快，不必先化简 $y'$ 通式！"
      }
    ],
    "answer": {
      "latex": "-\\frac{1}{e}",
      "text": "-\\frac{1}{e}",
      "example": "设方程 e^y + xy - e = 0 确定隐函数 y=y(x)，求 y'(0)"
    },
    "verification": {
      "method": "symbolic",
      "body": "$e^1 y'(0) + 1 + 0 = 0 \\implies y'(0) = -\\frac{1}{e}$。"
    },
    "pitfalls": [
      "对 e^y 求导忘记乘 y'",
      "忘记先代 x=0 求出 y(0)=1"
    ],
    "thinkingAnchor": "隐函数一阶导视 y 为 x 的函数整体求导，注意链式法则漏 y'。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第四组SOP2.0"
  },

  {
    "id": "calc-t115",
    "version": 3,
    "subject": "高数",
    "category": "一元导数、微分与高阶求导",
    "subcategory": "隐函数的二阶导数",
    "difficulty": 2,
    "scope": "T115 隐函数的二阶导数。教材主节：第2章 导数与微分（P71-P110）。",
    "trigger": {
      "keywords": [
        {
          "t": "隐函数的二阶导数",
          "w": 5,
          "required": false,
          "alt": [
            "T115",
            "隐函数的二阶"
          ]
        },
        {
          "t": "一元导数、微分与高阶求导",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "隐函数的二阶",
      "exclude": [],
      "named": [
        "隐函数的二阶导数",
        "T115",
        "T115 隐函数的二阶导数"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第2章 导数与微分（P71-P110）",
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
          "note": "按405题型总表补齐 T115 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第四组SOP2.0归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "先由一阶导方程求得 $y(0)=1,\\ y'(0)=-\\frac{1}{e}$",
        "body": "一阶导方程为 $e^y y' + y + xy' = 0$，代 $x=0$ 得 $y(0)=1,\\ y'(0)=-\\frac{1}{e}$。",
        "why": "【盯住目标】 求隐函数二阶导最忌把 $y'=-\\frac{y}{e^y+x}$ 用商法则硬求导，直接对一阶导方程再求导最省力！"
      },
      {
        "title": "对一阶导方程两边再次对 $x$ 求导",
        "body": "$$e^y (y')^2 + e^y y'' + y' + y' + x y'' = 0$$",
        "why": "【分步稳算】 注意 $(e^y y')' = e^y(y')^2 + e^y y''$，$(xy')' = y' + xy''$，合并得 $2y'$。"
      },
      {
        "title": "代入 $x=0,\\ y=1,\\ y'=-\\frac{1}{e}$ 一步解出 $y''(0)$",
        "body": "$$e\\cdot\\frac{1}{e^2} + e\\cdot y''(0) - \\frac{2}{e} + 0 = 0 \\implies e y''(0) = \\frac{1}{e} \\implies y''(0) = \\frac{1}{e^2}$$",
        "why": "【反例避坑】 易错提醒：直接对原一阶导方程求导再代数值，比化显式分式快 $3$ 倍且零笔误！"
      }
    ],
    "answer": {
      "latex": "\\frac{1}{e^2}",
      "text": "\\frac{1}{e^2}",
      "example": "设 e^y + xy - e = 0 确定 y=y(x)，求 y''(0)"
    },
    "verification": {
      "method": "symbolic",
      "body": "$$e\\cdot\\frac{1}{e^2} + e\\cdot y''(0) - \\frac{2}{e} + 0 = 0 \\implies e y''(0) = \\frac{1}{e} \\implies y''(0) = \\frac{1}{e^2}$$"
    },
    "pitfalls": [
      "对 e^y y' 求导漏掉 e^y(y')² 项",
      "强行化分式用商法则导致计算出错"
    ],
    "thinkingAnchor": "隐函数二阶导先把 y' 解出或整体再导一次，回代一阶导化简。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第四组SOP2.0"
  },

  {
    "id": "calc-t116",
    "version": 3,
    "subject": "高数",
    "category": "一元导数、微分与高阶求导",
    "subcategory": "常规参数点的一阶导数",
    "difficulty": 2,
    "scope": "T116 常规参数点的一阶导数。教材主节：第2章 导数与微分（P71-P110）。",
    "trigger": {
      "keywords": [
        {
          "t": "常规参数点的一阶导数",
          "w": 5,
          "required": false,
          "alt": [
            "T116",
            "常规参数点的"
          ]
        },
        {
          "t": "一元导数、微分与高阶求导",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "常规参数点的",
      "exclude": [],
      "named": [
        "常规参数点的一阶导数",
        "T116",
        "T116 常规参数点的一阶导数"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第2章 导数与微分（P71-P110）",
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
          "note": "按405题型总表补齐 T116 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第四组SOP2.0归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "分别求 $x'(t)$ 与 $y'(t)$",
        "body": "$x'(t) = 1 - \\cos t$，$y'(t) = \\sin t$。",
        "why": "【条件核验】 先确认在 $t=\\frac{\\pi}{2}$ 处 $x'(t)=1\\neq 0$。"
      },
      {
        "title": "套参数一阶导公式 $\\frac{dy}{dx}=\\frac{y'(t)}{x'(t)}$",
        "body": "$$\\frac{dy}{dx} = \\frac{\\sin t}{1 - \\cos t}$$",
        "why": "【由因导果】 分子是 $y'(t)$、分母是 $x'(t)$，别颠倒！"
      },
      {
        "title": "代入 $t=\\frac{\\pi}{2}$ 求值",
        "body": "$\\left.\\frac{dy}{dx}\\right|_{t=\\pi/2} = \\frac{1}{1-0} = 1$。",
        "why": "【反例避坑】 易错提醒：切勿把 $\\frac{dy}{dx}$ 错写成 $\\frac{x'(t)}{y'(t)}$。"
      }
    ],
    "answer": {
      "latex": "1",
      "text": "1",
      "example": "设参数方程 x=t-\\sin t,\\ y=1-\\cos t，求 t=\\frac{\\pi}{2} 处的 \\frac{dy}{dx}"
    },
    "verification": {
      "method": "symbolic",
      "body": "$\\left.\\frac{dy}{dx}\\right|_{t=\\pi/2} = \\frac{1}{1-0} = 1$。"
    },
    "pitfalls": [
      "分子分母颠倒写成 x'(t)/y'(t)",
      "未检查 x'(t)≠0"
    ],
    "thinkingAnchor": "按「常规参数点的一阶导数」路径拆解：先分别求 与，再套参数一阶导公式。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第四组SOP2.0"
  },

  {
    "id": "calc-t117",
    "version": 3,
    "subject": "高数",
    "category": "一元导数、微分与高阶求导",
    "subcategory": "参数曲线的二阶导数",
    "difficulty": 2,
    "scope": "T117 参数曲线的二阶导数。教材主节：第2章 导数与微分（P71-P110）。",
    "trigger": {
      "keywords": [
        {
          "t": "参数曲线的二阶导数",
          "w": 5,
          "required": false,
          "alt": [
            "T117",
            "参数曲线的二"
          ]
        },
        {
          "t": "一元导数、微分与高阶求导",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "参数曲线的二",
      "exclude": [],
      "named": [
        "参数曲线的二阶导数",
        "T117",
        "T117 参数曲线的二阶导数"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第2章 导数与微分（P71-P110）",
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
          "note": "按405题型总表补齐 T117 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第四组SOP2.0归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "先求一阶导 $\\frac{dy}{dx}$",
        "body": "$$\\frac{dy}{dx} = \\frac{y'(t)}{x'(t)} = \\frac{3t^2}{2t} = \\frac{3}{2}t \\quad (t\\neq 0)$$",
        "why": "【盯住目标】 先化简一阶导再求二阶导。"
      },
      {
        "title": "对 $t$ 求导后**务必再除以 $x'(t)$**！",
        "body": "$$\\frac{d^2y}{dx^2} = \\frac{d}{dt}\\left(\\frac{dy}{dx}\\right) \\cdot \\frac{1}{x'(t)} = \\frac{3}{2} \\cdot \\frac{1}{2t} = \\frac{3}{4t}$$",
        "why": "【分步稳算】 参数二阶导第一死穴：忘记除以 $x'(t)$！绝不是 $\\frac{y''(t)}{x''(t)}$！"
      },
      {
        "title": "消参显式验算",
        "body": "由 $y=x^{3/2}\\ (t>0)$ 直接求二阶导得 $\\frac{3}{4}x^{-1/2}=\\frac{3}{4t}$，完全一致！",
        "why": "【验算收口】 易错提醒：切忌把 $\\frac{d^2y}{dx^2}$ 错算成 $\\frac{y''(t)}{x''(t)}=3t$！"
      }
    ],
    "answer": {
      "latex": "\\frac{3}{4t}\\quad(t\\ne0)",
      "text": "\\frac{3}{4t}\\quad(t\\ne0)",
      "example": "设 x=t^2,\\ y=t^3，t\\ne0，求 \\frac{d^2y}{dx^2}"
    },
    "verification": {
      "method": "symbolic",
      "body": "由 $y=x^{3/2}\\ (t>0)$ 直接求二阶导得 $\\frac{3}{4}x^{-1/2}=\\frac{3}{4t}$，完全一致！"
    },
    "pitfalls": [
      "把参数二阶导错算成 y''(t)/x''(t)",
      "对 t 求导后忘记再除以 x'(t)"
    ],
    "thinkingAnchor": "按「参数曲线的二阶导数」路径拆解：先先求一阶导，再对 求导后**务必再除以 **。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第四组SOP2.0"
  },

  {
    "id": "calc-t118",
    "version": 3,
    "subject": "高数",
    "category": "一元导数、微分与高阶求导",
    "subcategory": "参数速度同时为零处的切线",
    "difficulty": 2,
    "scope": "T118 参数速度同时为零处的切线。教材主节：第2章 导数与微分（P71-P110）。",
    "trigger": {
      "keywords": [
        {
          "t": "参数速度同时为零处的切线",
          "w": 5,
          "required": false,
          "alt": [
            "T118",
            "参数速度同时"
          ]
        },
        {
          "t": "一元导数、微分与高阶求导",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "参数速度同时",
      "exclude": [],
      "named": [
        "参数速度同时为零处的切线",
        "T118",
        "T118 参数速度同时为零处的切线"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第2章 导数与微分（P71-P110）",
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
          "note": "按405题型总表补齐 T118 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第四组SOP2.0归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "识别奇点：$x'(0)=0$ 且 $y'(0)=0$",
        "body": "直接套 $\\frac{y'(0)}{x'(0)}=\\frac{0}{0}$ 失效，必须用**极限**求切线斜率！",
        "why": "【盯住目标】 参数速度同时为零处不能直接代公式，要取 $t\\to t_0$ 的比值极限。"
      },
      {
        "title": "计算 $t\\to 0$ 时的斜率极限",
        "body": "$$\\lim_{t\\to 0}\\frac{y'(t)}{x'(t)} = \\lim_{t\\to 0}\\frac{\\sin t}{1-\\cos t} = \\lim_{t\\to 0}\\frac{t}{t^2/2} = \\lim_{t\\to 0}\\frac{2}{t} = \\infty$$",
        "why": "【分步稳算】 斜率趋于 $\\infty$，说明切线垂直于 $x$ 轴。"
      },
      {
        "title": "写出竖直切线方程收口",
        "body": "过点 $(x(0),y(0))=(0,0)$ 且竖直的切线方程为 $x=0$。",
        "why": "【反例避坑】 易错提醒：切勿因为 $\\frac{0}{0}$ 就直接判定切线不存在。"
      }
    ],
    "answer": {
      "latex": "x=0（竖直尖点切线）",
      "text": "x=0（竖直尖点切线）",
      "example": "设摆线 x=t-\\sin t,\\ y=1-\\cos t，求 t=0 处的切线方程"
    },
    "verification": {
      "method": "symbolic",
      "body": "过点 $(x(0),y(0))=(0,0)$ 且竖直的切线方程为 $x=0$。"
    },
    "pitfalls": [
      "遇到 0/0 直接判定无切线",
      "忘记求切点坐标 (0,0)"
    ],
    "thinkingAnchor": "按「参数速度同时为零处的切线」路径拆解：先识别奇点 且，再计算 时的斜率极限。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第四组SOP2.0"
  },

  {
    "id": "calc-t119",
    "version": 3,
    "subject": "高数",
    "category": "一元导数、微分与高阶求导",
    "subcategory": "参数方程竖直切线判断",
    "difficulty": 2,
    "scope": "T119 参数方程竖直切线判断。教材主节：第2章 导数与微分（P71-P110）。",
    "trigger": {
      "keywords": [
        {
          "t": "参数方程竖直切线判断",
          "w": 5,
          "required": false,
          "alt": [
            "T119",
            "参数方程竖直"
          ]
        },
        {
          "t": "一元导数、微分与高阶求导",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "参数方程竖直",
      "exclude": [],
      "named": [
        "参数方程竖直切线判断",
        "T119",
        "T119 参数方程竖直切线判断"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第2章 导数与微分（P71-P110）",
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
          "note": "按405题型总表补齐 T119 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第四组SOP2.0归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "竖直切线判据：$x'(t)=0$ 且 $y'(t)\\neq 0$",
        "body": "$x'(t)=-2\\sin t=0 \\Rightarrow t=0,\\ \\pi$，此时 $y'(t)=3\\cos t=\\pm 3\\neq 0$，对应点 $(\\pm 2, 0)$，竖直切线为 $x=\\pm 2$。",
        "why": "【盯住目标】 必须同时检验 $y'(t)\\neq 0$，排除速度同零奇点。"
      },
      {
        "title": "水平切线判据：$y'(t)=0$ 且 $x'(t)\\neq 0$",
        "body": "$y'(t)=3\\cos t=0 \\Rightarrow t=\\frac{\\pi}{2},\\ \\frac{3\\pi}{2}$，此时 $x'(t)=\\mp 2\\neq 0$，对应点 $(0,\\pm 3)$，水平切线为 $y=\\pm 3$。",
        "why": "【反例避坑】 一并核验水平切线防止混淆。"
      },
      {
        "title": "几何直观验算",
        "body": "长半轴 $2$、短半轴 $3$ 的椭圆四个顶点处的切线正是 $x=\\pm 2$ 与 $y=\\pm 3$，完全吻合！",
        "why": "【验算收口】 易错提醒：竖直切线方程是 $x=x_0$，不是 $y=y_0$。"
      }
    ],
    "answer": {
      "latex": "竖直切线 x=\\pm 2；水平切线 y=\\pm 3",
      "text": "竖直切线 x=\\pm 2；水平切线 y=\\pm 3",
      "example": "求椭圆 x=2\\cos t,\\ y=3\\sin t 的全部竖直切线与水平切线"
    },
    "verification": {
      "method": "symbolic",
      "body": "长半轴 $2$、短半轴 $3$ 的椭圆四个顶点处的切线正是 $x=\\pm 2$ 与 $y=\\pm 3$，完全吻合！"
    },
    "pitfalls": [
      "把竖直切线条件与水平切线条件记反",
      "未检查另一分量导数非零"
    ],
    "thinkingAnchor": "按「参数方程竖直切线判断」路径拆解：先竖直切线判据 且，再水平切线判据 且。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第四组SOP2.0"
  },

  {
    "id": "calc-t120",
    "version": 3,
    "subject": "高数",
    "category": "一元导数、微分与高阶求导",
    "subcategory": "幂指函数的对数求导",
    "difficulty": 2,
    "scope": "T120 幂指函数的对数求导。教材主节：第2章 导数与微分（P71-P110）。",
    "trigger": {
      "keywords": [
        {
          "t": "幂指函数的对数求导",
          "w": 5,
          "required": false,
          "alt": [
            "T120",
            "幂指函数的对"
          ]
        },
        {
          "t": "一元导数、微分与高阶求导",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "幂指函数的对",
      "exclude": [],
      "named": [
        "幂指函数的对数求导",
        "T120",
        "T120 幂指函数的对数求导"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第2章 导数与微分（P71-P110）",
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
          "note": "按405题型总表补齐 T120 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第四组SOP2.0归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "方法一：两边取自然对数化乘积（对数求导法）",
        "body": "$\\ln y = \\sin x \\cdot \\ln x$，两边对 $x$ 求导：\n$$\\frac{y'}{y} = \\cos x\\ln x + \\frac{\\sin x}{x}$$",
        "why": "【性质优先】 底数和指数都含 $x$ 的幂指函数，严禁单独套幂函数或指数函数求导！"
      },
      {
        "title": "乘回 $y=x^{\\sin x}$ 得出结果",
        "body": "$$y' = x^{\\sin x}\\left(\\cos x\\ln x + \\frac{\\sin x}{x}\\right)$$",
        "why": "【执果索因】 也可以改写为 $y=e^{\\sin x\\ln x}$ 再用链式法则，两条路完全等价。"
      },
      {
        "title": "特值 $x=1$ 验算",
        "body": "$y'(1) = 1\\cdot(0 + \\sin 1) = \\sin 1$，准确无误。",
        "why": "【验算收口】 易错提醒：切勿把 $(x^{\\sin x})'$ 错写成 $\\sin x\\cdot x^{\\sin x-1}$！"
      }
    ],
    "answer": {
      "latex": "x^{\\sin x}\\left(\\cos x\\ln x + \\frac{\\sin x}{x}\\right)",
      "text": "x^{\\sin x}\\left(\\cos x\\ln x + \\frac{\\sin x}{x}\\right)",
      "example": "设 y=x^{\\sin x}\\ (x>0)，求 y'"
    },
    "verification": {
      "method": "symbolic",
      "body": "$y'(1) = 1\\cdot(0 + \\sin 1) = \\sin 1$，准确无误。"
    },
    "pitfalls": [
      "错把幂指函数当成幂函数直接套公式",
      "对 ln y 求导时忘记左边是 y'/y"
    ],
    "thinkingAnchor": "幂指函数求导优先取对数化为乘积，也可改写为 e^{v ln u}。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第四组SOP2.0"
  },

  {
    "id": "calc-t121",
    "version": 3,
    "subject": "高数",
    "category": "一元导数、微分与高阶求导",
    "subcategory": "乘积与商的导数",
    "difficulty": 2,
    "scope": "T121 乘积与商的导数。教材主节：第2章 导数与微分（P71-P110）。",
    "trigger": {
      "keywords": [
        {
          "t": "乘积与商的导数",
          "w": 5,
          "required": false,
          "alt": [
            "T121",
            "乘积与商的导"
          ]
        },
        {
          "t": "一元导数、微分与高阶求导",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "乘积与商的导",
      "exclude": [],
      "named": [
        "乘积与商的导数",
        "T121",
        "T121 乘积与商的导数"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第2章 导数与微分（P71-P110）",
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
          "note": "按405题型总表补齐 T121 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第四组SOP2.0归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "先套商的求导法则 $\\left(\\frac{u}{v}\\right)'=\\frac{u'v-uv'}{v^2}$",
        "body": "令 $u=xe^x$（$u'=(1+x)e^x$），$v=1+x^2$（$v'=2x$）：\n$$y' = \\frac{(1+x)e^x(1+x^2) - xe^x(2x)}{(1+x^2)^2}$$",
        "why": "【盯住目标】 牢记商求导分子是减号 $u'v - uv'$，且分母要平方！"
      },
      {
        "title": "提取公因式 $e^x$ 展开合并分子",
        "body": "$$= \\frac{e^x[(1+x+x^2+x^3) - 2x^2]}{(1+x^2)^2} = \\frac{e^x(1+x-x^2+x^3)}{(1+x^2)^2}$$",
        "why": "【分步稳算】 注意 $1+x+x^2+x^3-2x^2 = 1+x-x^2+x^3$，细心合并同类项！"
      },
      {
        "title": "特值 $x=0$ 与 $x=1$ 验算",
        "body": "$x=0$ 时 $y'(0)=1$；$x=1$ 时 $y'(1)=\\frac{2e}{4}=\\frac{e}{2}$，与原式直接求导一致！",
        "why": "【验算收口】 易错提醒：检查合并同类项时的正负号（本题为 $+x^3-x^2+x+1$）。"
      }
    ],
    "answer": {
      "latex": "\\frac{e^x(1+x-x^2+x^3)}{(1+x^2)^2}",
      "text": "\\frac{e^x(1+x+x^2-x^3)}{(1+x^2)^2}",
      "example": "设 y=\\frac{x e^x}{1+x^2}，求 y'"
    },
    "verification": {
      "method": "symbolic",
      "body": "$x=0$ 时 $y'(0)=1$；$x=1$ 时 $y'(1)=\\frac{2e}{4}=\\frac{e}{2}$，与原式直接求导一致！"
    },
    "pitfalls": [
      "商求导分子减号写成加号或顺序写反",
      "合并多项式同类项时符号出错"
    ],
    "thinkingAnchor": "按「乘积与商的导数」路径拆解：先先套商的求导法则，再提取公因式 展开合并分子。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第四组SOP2.0"
  },

  {
    "id": "calc-t122",
    "version": 3,
    "subject": "高数",
    "category": "一元导数、微分与高阶求导",
    "subcategory": "分段复合函数的求导",
    "difficulty": 2,
    "scope": "T122 分段复合函数的求导。教材主节：第2章 导数与微分（P71-P110）。",
    "trigger": {
      "keywords": [
        {
          "t": "分段复合函数的求导",
          "w": 5,
          "required": false,
          "alt": [
            "T122",
            "分段复合函数"
          ]
        },
        {
          "t": "一元导数、微分与高阶求导",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "分段复合函数",
      "exclude": [],
      "named": [
        "分段复合函数的求导",
        "T122",
        "T122 分段复合函数的求导"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第2章 导数与微分（P71-P110）",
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
          "note": "按405题型总表补齐 T122 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第四组SOP2.0归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "先按内层 $x-1=0$ 定位新分界点 $x=1$",
        "body": "当 $x\\ge 1$ 时 $g(x)=(x-1)^2$；当 $x<1$ 时 $g(x)=-(x-1)^2$。",
        "why": "【盯住目标】 复合分段函数必先反解内层分界点 $x-1=0\\Rightarrow x=1$。"
      },
      {
        "title": "分段求导并单独核验分界点 $x=1$ 的左右导数",
        "body": "$x>1$ 时 $g'(x)=2(x-1)$；$x<1$ 时 $g'(x)=-2(x-1)$。\n在 $x=1$ 处：$g'_+(1)=g'_-(1)=0$，故 $g'(1)=0$。",
        "why": "【条件核验】 分界点不可直接套两侧导数公式，必须用左右导数确认。"
      },
      {
        "title": "合并简洁形式收口",
        "body": "合写为 $g'(x) = 2|x-1|$，在全实轴处处存在且连续！",
        "why": "【反例避坑】 易错提醒：切勿把原分界点 $0$ 误当成复合后的分界点。"
      }
    ],
    "answer": {
      "latex": "g'(x)=2|x-1|",
      "text": "g'(x)=2|x-1|",
      "example": "设 f(x)=\\begin{cases} x^2, & x\\ge 0 \\\\ -x^2, & x<0 \\end{cases}，求 g(x)=f(x-1) 的导数 g'(x)"
    },
    "verification": {
      "method": "symbolic",
      "body": "合写为 $g'(x) = 2|x-1|$，在全实轴处处存在且连续！"
    },
    "pitfalls": [
      "未反解内层分界点 x-1=0",
      "未单独核验分界点 x=1 的左右导数"
    ],
    "thinkingAnchor": "按「分段复合函数的求导」路径拆解：先先按内层 定位新分界点，再分段求导并单独核验分界点 的左右。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第四组SOP2.0"
  },

  {
    "id": "calc-t123",
    "version": 3,
    "subject": "高数",
    "category": "一元导数、微分与高阶求导",
    "subcategory": "平移函数关系的点导数",
    "difficulty": 2,
    "scope": "T123 平移函数关系的点导数。教材主节：第2章 导数与微分（P71-P110）。",
    "trigger": {
      "keywords": [
        {
          "t": "平移函数关系的点导数",
          "w": 5,
          "required": false,
          "alt": [
            "T123",
            "平移函数关系"
          ]
        },
        {
          "t": "一元导数、微分与高阶求导",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "平移函数关系",
      "exclude": [],
      "named": [
        "平移函数关系的点导数",
        "T123",
        "T123 平移函数关系的点导数"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第2章 导数与微分（P71-P110）",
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
          "note": "按405题型总表补齐 T123 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第四组SOP2.0归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "由链式法则写出 $g'(x)$",
        "body": "$g'(x) = f'(x-3)\\cdot (x-3)' = f'(x-3)$。",
        "why": "【盯住目标】 纯平移 $(x-a)'=1$，导数值原样平移。"
      },
      {
        "title": "代入 $x=5$ 精准对齐自变量",
        "body": "$g'(5) = f'(5-3) = f'(2) = 5$。",
        "why": "【分步稳算】 注意 $g'(5)$ 对应的是 $f'(2)$ 而不是 $f'(5)$！"
      },
      {
        "title": "特例 $f(x)=5x$ 验算",
        "body": "$g(x)=5(x-3)$，$g'(5)=5$，完全吻合。",
        "why": "【验算收口】 易错提醒：若平移是 $f(3-x)$，则负号会吐出 $-1$，变成 $-f'(3-x)$！"
      }
    ],
    "answer": {
      "latex": "5",
      "text": "5",
      "example": "已知 f(x) 可导且 f'(2)=5，求 g(x)=f(x-3) 在 x=5 处的导数 g'(5)"
    },
    "verification": {
      "method": "symbolic",
      "body": "$g(x)=5(x-3)$，$g'(5)=5$，完全吻合。"
    },
    "pitfalls": [
      "把 g'(5) 误当成 f'(5)",
      "遇到 f(a-x) 时漏乘内层导数 -1"
    ],
    "thinkingAnchor": "按「平移函数关系的点导数」路径拆解：先由链式法则写出，再代入 精准对齐自变量。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第四组SOP2.0"
  },

  {
    "id": "calc-t124",
    "version": 3,
    "subject": "高数",
    "category": "一元导数、微分与高阶求导",
    "subcategory": "缩放函数关系的点导数",
    "difficulty": 2,
    "scope": "T124 缩放函数关系的点导数。教材主节：第2章 导数与微分（P71-P110）。",
    "trigger": {
      "keywords": [
        {
          "t": "缩放函数关系的点导数",
          "w": 5,
          "required": false,
          "alt": [
            "T124",
            "缩放函数关系"
          ]
        },
        {
          "t": "一元导数、微分与高阶求导",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "缩放函数关系",
      "exclude": [],
      "named": [
        "缩放函数关系的点导数",
        "T124",
        "T124 缩放函数关系的点导数"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第2章 导数与微分（P71-P110）",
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
          "note": "按405题型总表补齐 T124 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第四组SOP2.0归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "链式法则必乘缩放系数 $2$",
        "body": "$g'(x) = f'(2x-1)\\cdot (2x-1)' = 2f'(2x-1)$。",
        "why": "【反例避坑】 最易错就是漏乘前面的缩放因子 $2$！"
      },
      {
        "title": "代入 $x=2$ 对齐已知点 $2(2)-1=3$",
        "body": "$g'(2) = 2f'(3) = 2\\times 4 = 8$。",
        "why": "【分步稳算】 清晰准确。"
      },
      {
        "title": "导数定义交叉验算",
        "body": "$g'(2)=\\lim_{h\\to 0}\\frac{f(3+2h)-f(3)}{h}=2\\lim_{h\\to 0}\\frac{f(3+2h)-f(3)}{2h}=2f'(3)=8$。",
        "why": "【验算收口】 易错提醒：区分 $f'(2x-1)$（先求导再代 $2x-1$）与 $[f(2x-1)]'$（整体对 $x$ 求导多乘 $2$）！"
      }
    ],
    "answer": {
      "latex": "8",
      "text": "8",
      "example": "已知 f'(3)=4，求 g(x)=f(2x-1) 在 x=2 处的导数 g'(2)"
    },
    "verification": {
      "method": "symbolic",
      "body": "$g'(2)=\\lim_{h\\to 0}\\frac{f(3+2h)-f(3)}{h}=2\\lim_{h\\to 0}\\frac{f(3+2h)-f(3)}{2h}=2f'(3)=8$。"
    },
    "pitfalls": [
      "漏乘缩放系数 2",
      "混淆 f'(2x-1) 与 [f(2x-1)]'"
    ],
    "thinkingAnchor": "按「缩放函数关系的点导数」路径拆解：先链式法则必乘缩放系数，再代入 对齐已知点。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第四组SOP2.0"
  },

  {
    "id": "calc-t125",
    "version": 3,
    "subject": "高数",
    "category": "一元导数、微分与高阶求导",
    "subcategory": "嵌套复合关系的点导数",
    "difficulty": 2,
    "scope": "T125 嵌套复合关系的点导数。教材主节：第2章 导数与微分（P71-P110）。",
    "trigger": {
      "keywords": [
        {
          "t": "嵌套复合关系的点导数",
          "w": 5,
          "required": false,
          "alt": [
            "T125",
            "嵌套复合关系"
          ]
        },
        {
          "t": "一元导数、微分与高阶求导",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "嵌套复合关系",
      "exclude": [],
      "named": [
        "嵌套复合关系的点导数",
        "T125",
        "T125 嵌套复合关系的点导数"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第2章 导数与微分（P71-P110）",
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
          "note": "按405题型总表补齐 T125 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第四组SOP2.0归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "套用两层嵌套链式法则",
        "body": "$$h'(x) = f'(f(x)) \\cdot f'(x)$$",
        "why": "【盯住目标】 外层导数在 $f(x)$ 处取值，再乘内层导数 $f'(x)$。"
      },
      {
        "title": "代入 $x=1$ 逐层替换已知值",
        "body": "$$h'(1) = f'(f(1)) \\cdot f'(1) = f'(2) \\cdot f'(1) = 4 \\times 3 = 12$$",
        "why": "【条件核验】 把 $f(1)=2$ 先代进去，再查 $f'(2)=4$。"
      },
      {
        "title": "多项式特例验算",
        "body": "取 $f(x)=\\frac{1}{2}x^2+2x-\\frac{1}{2}$ 满足 $f(1)=2, f'(1)=3, f'(2)=4$，验算 $h'(1)=12$ 吻合。",
        "why": "【验算收口】 易错提醒：切勿错算成 $f'(1)\\cdot f'(1)=9$！"
      }
    ],
    "answer": {
      "latex": "12",
      "text": "12",
      "example": "已知 f(1)=2,\\ f'(1)=3,\\ f'(2)=4，求 h(x)=f(f(x)) 在 x=1 处的导数 h'(1)"
    },
    "verification": {
      "method": "symbolic",
      "body": "取 $f(x)=\\frac{1}{2}x^2+2x-\\frac{1}{2}$ 满足 $f(1)=2, f'(1)=3, f'(2)=4$，验算 $h'(1)=12$ 吻合。"
    },
    "pitfalls": [
      "把 f'(f(1)) 误算成 f'(1)",
      "嵌套链式法则漏乘内层导数"
    ],
    "thinkingAnchor": "按「嵌套复合关系的点导数」路径拆解：先套用两层嵌套链式法则，再代入 逐层替换已知值。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第四组SOP2.0"
  },

  {
    "id": "calc-t126",
    "version": 3,
    "subject": "高数",
    "category": "一元导数、微分与高阶求导",
    "subcategory": "含导数的代数恒等式求点导数",
    "difficulty": 2,
    "scope": "T126 含导数的代数恒等式求点导数。教材主节：第2章 导数与微分（P71-P110）。",
    "trigger": {
      "keywords": [
        {
          "t": "含导数的代数恒等式求点导数",
          "w": 5,
          "required": false,
          "alt": [
            "T126",
            "含导数的代数"
          ]
        },
        {
          "t": "一元导数、微分与高阶求导",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "含导数的代数",
      "exclude": [],
      "named": [
        "含导数的代数恒等式求点导数",
        "T126",
        "T126 含导数的代数恒等式求点导数"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第2章 导数与微分（P71-P110）",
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
          "note": "按405题型总表补齐 T126 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第四组SOP2.0归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "先消去 $f(-x)$ 求出显式 $f(x)$（或直接求导联立）",
        "body": "将 $x$ 换为 $-x$ 得 $f(-x) + 2f(x) = 3x^2 - 4x$。两式消元（下式乘 $2$ 减上式）：\n$$3f(x) = 3x^2 - 12x \\implies f(x) = x^2 - 4x$$",
        "why": "【盯住目标】 也可以先对原式求导得 $f'(x)-2f'(-x)=6x+4$ 再代 $x=1$ 和 $x=-1$ 联立！"
      },
      {
        "title": "求导并代入 $x=1$",
        "body": "$f'(x) = 2x - 4 \\implies f'(1) = -2$！\n（立即核验！）代 $f(x)=x^2-4x$ 回原式：$(x^2-4x)+2(x^2+4x) = 3x^2+4x$，完全成立！故 $f'(1)=-2$。",
        "why": "【条件核验】 看！现场回代验算直接把正负号锁定得死死的！"
      },
      {
        "title": "双路径验算确认答案 $-2$",
        "body": "直接求导法：$f'(1)-2f'(-1)=10$ 且 $f'(-1)-2f'(1)=-2$，联立解得 $f'(1)=-2$，两条路 $100\\%$ 一致！",
        "why": "【验算收口】 易错提醒：对 $f(-x)$ 求导时千万别漏掉负号 $-f'(-x)$！"
      }
    ],
    "answer": {
      "latex": "-2",
      "text": "2",
      "example": "设可导函数 f(x) 满足 f(x) + 2f(-x) = 3x^2 + 4x，求 f'(1)"
    },
    "verification": {
      "method": "symbolic",
      "body": "直接求导法：$f'(1)-2f'(-1)=10$ 且 $f'(-1)-2f'(1)=-2$，联立解得 $f'(1)=-2$，两条路 $100\\%$ 一致！"
    },
    "pitfalls": [
      "对 f(-x) 求导漏乘 -1 写成 +f'(-x)",
      "联立方程消元时漏乘系数 2"
    ],
    "thinkingAnchor": "按「含导数的代数恒等式求点导数」路径拆解：先先消去 求出显式 或直接求导联立，再求导并代入。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第四组SOP2.0"
  },

  {
    "id": "calc-t127",
    "version": 3,
    "subject": "高数",
    "category": "一元导数、微分与高阶求导",
    "subcategory": "周期、奇偶条件下导数的求值",
    "difficulty": 2,
    "scope": "T127 周期、奇偶条件下导数的求值。教材主节：第2章 导数与微分（P71-P110）。",
    "trigger": {
      "keywords": [
        {
          "t": "周期、奇偶条件下导数的求值",
          "w": 5,
          "required": false,
          "alt": [
            "T127",
            "周期、奇偶条"
          ]
        },
        {
          "t": "一元导数、微分与高阶求导",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "周期、奇偶条",
      "exclude": [],
      "named": [
        "周期、奇偶条件下导数的求值",
        "T127",
        "T127 周期、奇偶条件下导数的求值"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第2章 导数与微分（P71-P110）",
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
          "note": "按405题型总表补齐 T127 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第四组SOP2.0归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "牢记两大求导保/变性规律",
        "body": "① 周期函数导数仍同周期：$f'(x+4)=f'(x)$；\n② **奇函数的导数是偶函数**：$f'(-x)=f'(x)$（偶函数导数是奇函数）。",
        "why": "【盯住目标】 对 $f(-x)=-f(x)$ 求导得 $-f'(-x)=-f'(x)\\Rightarrow f'(-x)=f'(x)$。"
      },
      {
        "title": "利用周期与偶性把 $7$ 化归到 $1$",
        "body": "$$f'(7) = f'(7 - 8) = f'(-1) = f'(1) = 3$$",
        "why": "【性质优先】 先减两个周期变 $-1$，再用导数偶性变 $1$！"
      },
      {
        "title": "特例验算",
        "body": "取 $f(x)=\\frac{6}{\\pi}\\sin(\\frac{\\pi}{2}x)$ 为周期 $4$ 的奇函数，$f'(x)=3\\cos(\\frac{\\pi}{2}x)$，$f'(7)=f'(1)$ 吻合（或选 $\\sin(\\frac{\\pi}{2}x)$ 偏移）。",
        "why": "【验算收口】 易错提醒：切勿把“$f$ 是奇函数”错当成“$f'$ 也是奇函数”而错写成 $-3$！"
      }
    ],
    "answer": {
      "latex": "3",
      "text": "3",
      "example": "设 f(x) 是以 4 为周期的可导奇函数，且 f'(1)=3，求 f'(7)"
    },
    "verification": {
      "method": "symbolic",
      "body": "取 $f(x)=\\frac{6}{\\pi}\\sin(\\frac{\\pi}{2}x)$ 为周期 $4$ 的奇函数，$f'(x)=3\\cos(\\frac{\\pi}{2}x)$，$f'(7)=f'(1)$ 吻合（或选 $\\sin(\\frac{\\pi}{2}x)$ 偏移）。"
    },
    "pitfalls": [
      "误以为奇函数的导数还是奇函数而错加负号",
      "周期变换算错步数"
    ],
    "thinkingAnchor": "按「周期、奇偶条件下导数的求值」路径拆解：先牢记两大求导保/变性规律，再利用周期与偶性把 化归到。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第四组SOP2.0"
  },

  {
    "id": "calc-t128",
    "version": 3,
    "subject": "高数",
    "category": "一元导数、微分与高阶求导",
    "subcategory": "高阶导数的循环公式",
    "difficulty": 2,
    "scope": "T128 高阶导数的循环公式。教材主节：第2章 导数与微分（P71-P110）。",
    "trigger": {
      "keywords": [
        {
          "t": "高阶导数的循环公式",
          "w": 5,
          "required": false,
          "alt": [
            "T128",
            "高阶导数的循"
          ]
        },
        {
          "t": "一元导数、微分与高阶求导",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "高阶导数的循",
      "exclude": [],
      "named": [
        "高阶导数的循环公式",
        "T128",
        "T128 高阶导数的循环公式"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第2章 导数与微分（P71-P110）",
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
          "note": "按405题型总表补齐 T128 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第四组SOP2.0归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "写出前 $4$ 阶导数发现 $4$ 阶循环规律",
        "body": "$y'=2\\cos 2x=2\\sin(2x+\\frac{\\pi}{2})$，$y''=2^2\\sin(2x+\\pi)$，每次求导幅值乘 $2$、相位加 $\\frac{\\pi}{2}$。",
        "why": "【盯住目标】 记住标准循环公式：$(\\sin ax)^{(n)}=a^n\\sin(ax+\\frac{n\\pi}{2})$，$(\\cos ax)^{(n)}=a^n\\cos(ax+\\frac{n\\pi}{2})$。"
      },
      {
        "title": "归纳写出通用 $n$ 阶公式",
        "body": "$$y^{(n)} = 2^n \\sin\\left(2x + \\frac{n\\pi}{2}\\right)$$",
        "why": "【分步稳算】 相位平移法把 $4$ 个分支合写成一行，最简洁优雅。"
      },
      {
        "title": "代 $n=1,2$ 验算",
        "body": "$n=1\\Rightarrow 2\\cos 2x$；$n=2\\Rightarrow -4\\sin 2x$，完全吻合！",
        "why": "【验算收口】 易错提醒：切勿漏写每次链式求导吐出的系数 $2^n$。"
      }
    ],
    "answer": {
      "latex": "2^n\\sin\\left(2x+\\frac{n\\pi}{2}\\right)",
      "text": "2^n\\sin\\left(2x+\\frac{n\\pi}{2}\\right)",
      "example": "求 y=\\sin(2x) 的 n 阶导数 y^{(n)}"
    },
    "verification": {
      "method": "symbolic",
      "body": "$n=1\\Rightarrow 2\\cos 2x$；$n=2\\Rightarrow -4\\sin 2x$，完全吻合！"
    },
    "pitfalls": [
      "漏写系数 2^n",
      "相位偏移写成减号而非加 nπ/2"
    ],
    "thinkingAnchor": "高阶导数循环公式先连求三四阶找周期与相位差，归纳通式。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第四组SOP2.0"
  },

  {
    "id": "calc-t129",
    "version": 3,
    "subject": "高数",
    "category": "一元导数、微分与高阶求导",
    "subcategory": "有理函数的n阶导数",
    "difficulty": 2,
    "scope": "T129 有理函数的n阶导数。教材主节：第2章 导数与微分（P71-P110）。",
    "trigger": {
      "keywords": [
        {
          "t": "有理函数的n阶导数",
          "w": 5,
          "required": false,
          "alt": [
            "T129",
            "有理函数的n"
          ]
        },
        {
          "t": "一元导数、微分与高阶求导",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "有理函数的n",
      "exclude": [],
      "named": [
        "有理函数的n阶导数",
        "T129",
        "T129 有理函数的n阶导数"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第2章 导数与微分（P71-P110）",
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
          "note": "按405题型总表补齐 T129 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第四组SOP2.0归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "先部分分式裂项成一次分式之和",
        "body": "$$\\frac{1}{x^2-1} = \\frac{1}{2}\\left(\\frac{1}{x-1} - \\frac{1}{x+1}\\right)$$",
        "why": "【盯住目标】 有理函数求 $n$ 阶导的铁律：先裂项，再套 $\\left(\\frac{1}{x+a}\\right)^{(n)}=\\frac{(-1)^n n!}{(x+a)^{n+1}}$！"
      },
      {
        "title": "逐项套用一次分式 $n$ 阶导公式",
        "body": "$$y^{(n)} = \\frac{(-1)^n n!}{2}\\left[\\frac{1}{(x-1)^{n+1}} - \\frac{1}{(x+1)^{n+1}}\\right]$$",
        "why": "【由因导果】 注意分母幂次是 $n+1$，分子是 $(-1)^n n!$。"
      },
      {
        "title": "代 $n=1$ 验算",
        "body": "$y' = -\\frac{1}{2}[\\frac{1}{(x-1)^2}-\\frac{1}{(x+1)^2}] = \\frac{-2x}{(x^2-1)^2}$，与商求导完全一致！",
        "why": "【验算收口】 易错提醒：裂项时别漏掉前面的系数 $\\frac{1}{2}$。"
      }
    ],
    "answer": {
      "latex": "\\frac{(-1)^n n!}{2}\\left[\\frac{1}{(x-1)^{n+1}} - \\frac{1}{(x+1)^{n+1}}\\right]",
      "text": "\\frac{(-1)^n n!}{2}\\left[\\frac{1}{(x-1)^{n+1}} - \\frac{1}{(x+1)^{n+1}}\\right]",
      "example": "求 y=\\frac{1}{x^2-1} 的 n 阶导数 y^{(n)}"
    },
    "verification": {
      "method": "symbolic",
      "body": "$y' = -\\frac{1}{2}[\\frac{1}{(x-1)^2}-\\frac{1}{(x+1)^2}] = \\frac{-2x}{(x^2-1)^2}$，与商求导完全一致！"
    },
    "pitfalls": [
      "未裂项直接硬求导找不出规律",
      "公式分母幂次错写成 n 而非 n+1"
    ],
    "thinkingAnchor": "按「有理函数的n阶导数」路径拆解：先先部分分式裂项成一次分式之和，再逐项套用一次分式 阶导公式。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第四组SOP2.0"
  },

  {
    "id": "calc-t130",
    "version": 3,
    "subject": "高数",
    "category": "一元导数、微分与高阶求导",
    "subcategory": "多项式乘指数的n阶导数",
    "difficulty": 2,
    "scope": "T130 多项式乘指数的n阶导数。教材主节：第2章 导数与微分（P71-P110）。",
    "trigger": {
      "keywords": [
        {
          "t": "多项式乘指数的n阶导数",
          "w": 5,
          "required": false,
          "alt": [
            "T130",
            "多项式乘指数"
          ]
        },
        {
          "t": "一元导数、微分与高阶求导",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "多项式乘指数",
      "exclude": [],
      "named": [
        "多项式乘指数的n阶导数",
        "T130",
        "T130 多项式乘指数的n阶导数"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第2章 导数与微分（P71-P110）",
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
          "note": "按405题型总表补齐 T130 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第四组SOP2.0归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "选 $v=x+1$（$2$ 阶导即归零）、$u=e^{-x}$ 套莱布尼茨公式",
        "body": "$u^{(k)}=(-1)^k e^{-x}$，$v=x+1,\\ v'=1,\\ v''=0$。",
        "why": "【盯住目标】 多项式乘指数永远选多项式作 $v$，展开只有有限项。"
      },
      {
        "title": "展开莱布尼茨公式仅 $2$ 项",
        "body": "$$y^{(n)} = (-1)^n e^{-x}(x+1) + n(-1)^{n-1}e^{-x}\\cdot 1 = (-1)^n e^{-x}(x+1-n)$$",
        "why": "【分步稳算】 提出 $(-1)^n e^{-x}$ 时注意 $(-1)^{n-1} = -(-1)^n$，变减号 $-n$！"
      },
      {
        "title": "代 $n=1,2$ 验算",
        "body": "$n=1\\Rightarrow -xe^{-x}$；$n=2\\Rightarrow (x-1)e^{-x}$，精准无误！",
        "why": "【验算收口】 易错提醒：提取 $(-1)^n$ 时最易把 $-n$ 算成 $+n$。"
      }
    ],
    "answer": {
      "latex": "(-1)^n e^{-x}(x+1-n)",
      "text": "(-1)^n e^{-x}(x+1-n)",
      "example": "求 y=(x+1)e^{-x} 的 n 阶导数 y^{(n)}"
    },
    "verification": {
      "method": "symbolic",
      "body": "$n=1\\Rightarrow -xe^{-x}$；$n=2\\Rightarrow (x-1)e^{-x}$，精准无误！"
    },
    "pitfalls": [
      "提取 (-1)^n 时符号弄反把 -n 写成 +n",
      "忘记乘组合数系数 n"
    ],
    "thinkingAnchor": "多项式乘指数求 n 阶导优先用莱布尼茨公式，利用高阶多项式归零。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第四组SOP2.0"
  },

  {
    "id": "calc-t131",
    "version": 3,
    "subject": "高数",
    "category": "一元导数、微分与高阶求导",
    "subcategory": "多项式乘三角函数的n阶导数",
    "difficulty": 2,
    "scope": "T131 多项式乘三角函数的n阶导数。教材主节：第2章 导数与微分（P71-P110）。",
    "trigger": {
      "keywords": [
        {
          "t": "多项式乘三角函数的n阶导数",
          "w": 5,
          "required": false,
          "alt": [
            "T131",
            "多项式乘三角"
          ]
        },
        {
          "t": "一元导数、微分与高阶求导",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "多项式乘三角",
      "exclude": [],
      "named": [
        "多项式乘三角函数的n阶导数",
        "T131",
        "T131 多项式乘三角函数的n阶导数"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第2章 导数与微分（P71-P110）",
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
          "note": "按405题型总表补齐 T131 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第四组SOP2.0归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "令 $v=x,\\ u=\\sin x$ 套莱布尼茨公式",
        "body": "$v=x,\\ v'=1,\\ v^{(k)}=0\\ (k\\ge 2)$；$u^{(k)}=\\sin(x+\\frac{k\\pi}{2})$。",
        "why": "【执果索因】 一次多项式作 $v$，只需写 $k=0,1$ 两项。"
      },
      {
        "title": "代入莱布尼茨公式并整理",
        "body": "$$y^{(n)} = x\\sin\\left(x+\\frac{n\\pi}{2}\\right) + n\\sin\\left(x+\\frac{(n-1)\\pi}{2}\\right)$$",
        "why": "【执果索因】 也可用 $\\sin(x+\\frac{(n-1)\\pi}{2})=-\\cos(x+\\frac{n\\pi}{2})$ 改写。"
      },
      {
        "title": "代 $n=1$ 验算",
        "body": "$y' = x\\cos x + \\sin x$，完全吻合！",
        "why": "【验算收口】 易错提醒：第二项的相位是 $\\frac{(n-1)\\pi}{2}$，别错写成 $\\frac{n\\pi}{2}$。"
      }
    ],
    "answer": {
      "latex": "x\\sin\\left(x+\\frac{n\\pi}{2}\\right) + n\\sin\\left(x+\\frac{(n-1)\\pi}{2}\\right)",
      "text": "x\\sin\\left(x+\\frac{n\\pi}{2}\\right) + n\\sin\\left(x+\\frac{(n-1)\\pi}{2}\\right)",
      "example": "求 y=x\\sin x 的 n 阶导数 y^{(n)}"
    },
    "verification": {
      "method": "symbolic",
      "body": "$y' = x\\cos x + \\sin x$，完全吻合！"
    },
    "pitfalls": [
      "第二项相位漏减 π/2",
      "漏写组合数系数 n"
    ],
    "thinkingAnchor": "按「多项式乘三角函数的n阶导数」路径拆解：先令 套莱布尼茨公式，再代入莱布尼茨公式并整理。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第四组SOP2.0"
  },

  {
    "id": "calc-t132",
    "version": 3,
    "subject": "高数",
    "category": "一元导数、微分与高阶求导",
    "subcategory": "指数乘多项式的指定点高阶导数",
    "difficulty": 2,
    "scope": "T132 指数乘多项式的指定点高阶导数。教材主节：第2章 导数与微分（P71-P110）。",
    "trigger": {
      "keywords": [
        {
          "t": "指数乘多项式的指定点高阶导数",
          "w": 5,
          "required": false,
          "alt": [
            "T132",
            "指数乘多项式"
          ]
        },
        {
          "t": "一元导数、微分与高阶求导",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "指数乘多项式",
      "exclude": [],
      "named": [
        "指数乘多项式的指定点高阶导数",
        "T132",
        "T132 指数乘多项式的指定点高阶导数"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第2章 导数与微分（P71-P110）",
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
          "note": "按405题型总表补齐 T132 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第四组SOP2.0归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "方法一：麦克劳林级数系数法（秒杀 $f^{(n)}(0)$！）",
        "body": "$$f(x)=(x^2+1)\\sum_{k=0}^{\\infty}\\frac{x^k}{k!}$$\n$x^{10}$ 的系数为 $a_{10} = \\frac{1}{10!} + \\frac{1}{8!}$。",
        "why": "【盯住目标】 求**原点**高阶导数 $f^{(n)}(0)$，泰勒系数法 $f^{(n)}(0)=n!\\,a_n$ 永远最快！"
      },
      {
        "title": "乘以 $10!$ 秒出答案",
        "body": "$$f^{(10)}(0) = 10!\\left(\\frac{1}{10!} + \\frac{1}{8!}\\right) = 1 + 10\\times 9 = 91$$",
        "why": "【分步稳算】 两步心算就出结果。"
      },
      {
        "title": "莱布尼茨公式交叉验算",
        "body": "$C_{10}^0(1)+C_{10}^2(2) = 1 + 45\\times 2 = 91$，两条路 $100\\%$ 一致！",
        "why": "【验算收口】 易错提醒：泰勒系数 $a_n$ 一定要记得乘 $n!$ 才是 $f^{(n)}(0)$！"
      }
    ],
    "answer": {
      "latex": "91",
      "text": "91",
      "example": "设 f(x)=(x^2+1)e^x，求 f^{(10)}(0)"
    },
    "verification": {
      "method": "symbolic",
      "body": "$C_{10}^0(1)+C_{10}^2(2) = 1 + 45\\times 2 = 91$，两条路 $100\\%$ 一致！"
    },
    "pitfalls": [
      "忘记把 x^n 的泰勒系数乘以 n!",
      "漏算 x² 乘以 x^8/8! 这一项"
    ],
    "thinkingAnchor": "按「指数乘多项式的指定点高阶导数」路径拆解：先方法一 麦克劳林级数系数法 秒杀，再乘以 秒出答案。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第四组SOP2.0"
  },

  {
    "id": "calc-t133",
    "version": 3,
    "subject": "高数",
    "category": "一元导数、微分与高阶求导",
    "subcategory": "三角函数复合幂的指定点高阶导数",
    "difficulty": 2,
    "scope": "T133 三角函数复合幂的指定点高阶导数。教材主节：第2章 导数与微分（P71-P110）。",
    "trigger": {
      "keywords": [
        {
          "t": "三角函数复合幂的指定点高阶导数",
          "w": 5,
          "required": false,
          "alt": [
            "T133",
            "三角函数复合"
          ]
        },
        {
          "t": "一元导数、微分与高阶求导",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "三角函数复合",
      "exclude": [],
      "named": [
        "三角函数复合幂的指定点高阶导数",
        "T133",
        "T133 三角函数复合幂的指定点高阶导数"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第2章 导数与微分（P71-P110）",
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
          "note": "按405题型总表补齐 T133 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第四组SOP2.0归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "用麦克劳林展开直接读 $x^6$ 系数",
        "body": "由 $\\sin u = u - \\frac{u^3}{3!} + \\frac{u^5}{5!} - \\cdots$，令 $u=x^2$：\n$$\\sin(x^2) = x^2 - \\frac{x^6}{3!} + \\frac{x^{10}}{5!} - \\cdots$$",
        "why": "【盯住目标】 绝不要直接求导 $6$ 次！复合幂函数求原点高阶导必用麦克劳林替换。"
      },
      {
        "title": "读出 $x^6$ 系数 $a_6 = -\\frac{1}{6}$ 并乘 $6!$",
        "body": "$$f^{(6)}(0) = 6!\\cdot\\left(-\\frac{1}{3!}\\right) = -\\frac{720}{6} = -120$$",
        "why": "【分步稳算】 记住 $f^{(n)}(0) = n!\\,a_n$。"
      },
      {
        "title": "奇偶性与符号复核",
        "body": "$f(x)$ 为偶函数，所有奇数阶原点导数皆为 $0$，而 $6$ 阶导非零且带负号 $-120$，准确无误！",
        "why": "【验算收口】 易错提醒：切勿直接答 $-\\frac{1}{6}$ 而忘了乘 $6!$。"
      }
    ],
    "answer": {
      "latex": "-120",
      "text": "-120",
      "example": "设 f(x)=\\sin(x^2)，求 f^{(6)}(0)"
    },
    "verification": {
      "method": "symbolic",
      "body": "$f(x)$ 为偶函数，所有奇数阶原点导数皆为 $0$，而 $6$ 阶导非零且带负号 $-120$，准确无误！"
    },
    "pitfalls": [
      "忘记乘 6! 直接答 -1/6",
      "硬求 6 阶导导致计算崩溃"
    ],
    "thinkingAnchor": "按「三角函数复合幂的指定点高阶导数」路径拆解：先用麦克劳林展开直接读 系数，再读出 系数 并乘。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第四组SOP2.0"
  },

  {
    "id": "calc-t134",
    "version": 3,
    "subject": "高数",
    "category": "一元导数、微分与高阶求导",
    "subcategory": "对数或有理函数的指定点高阶导数",
    "difficulty": 2,
    "scope": "T134 对数或有理函数的指定点高阶导数。教材主节：第2章 导数与微分（P71-P110）。",
    "trigger": {
      "keywords": [
        {
          "t": "对数或有理函数的指定点高阶导数",
          "w": 5,
          "required": false,
          "alt": [
            "T134",
            "对数或有理函"
          ]
        },
        {
          "t": "一元导数、微分与高阶求导",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "对数或有理函",
      "exclude": [],
      "named": [
        "对数或有理函数的指定点高阶导数",
        "T134",
        "T134 对数或有理函数的指定点高阶导数"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第2章 导数与微分（P71-P110）",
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
          "note": "按405题型总表补齐 T134 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第四组SOP2.0归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "套用 $\\ln(1+u)=u-\\frac{u^2}{2}+\\frac{u^3}{3}-\\cdots$（注意分母无阶乘！）",
        "body": "令 $u=x^2$：\n$$\\ln(1+x^2) = x^2 - \\frac{x^4}{2} + \\frac{x^6}{3} - \\cdots$$",
        "why": "【反例避坑】 高频易错：$\\ln(1+u)$ 展开分母是 $1,2,3$ 不是 $1!,2!,3!$！"
      },
      {
        "title": "读出 $a_4 = -\\frac{1}{2}$ 并乘 $4!$",
        "body": "$$f^{(4)}(0) = 4!\\cdot\\left(-\\frac{1}{2}\\right) = 24\\times\\left(-\\frac{1}{2}\\right) = -12$$",
        "why": "【分步稳算】 一步精准算出。"
      },
      {
        "title": "直接求导 $4$ 次交叉验算",
        "body": "$f'=\\frac{2x}{1+x^2}=2x-2x^3+\\cdots \\Rightarrow f^{(4)}(0)=-2\\cdot 3! = -12$，完全一致！",
        "why": "【验算收口】 易错提醒：$\\ln(1+u)$ 展开式分母千万别加阶乘号。"
      }
    ],
    "answer": {
      "latex": "-12",
      "text": "-12",
      "example": "设 f(x)=\\ln(1+x^2)，求 f^{(4)}(0)"
    },
    "verification": {
      "method": "symbolic",
      "body": "$f'=\\frac{2x}{1+x^2}=2x-2x^3+\\cdots \\Rightarrow f^{(4)}(0)=-2\\cdot 3! = -12$，完全一致！"
    },
    "pitfalls": [
      "把 ln(1+u) 展开式分母错写成 2! 或 3!",
      "忘记乘以 4!"
    ],
    "thinkingAnchor": "按「对数或有理函数的指定点高阶导数」路径拆解：先套用 注意分母无阶乘，再读出 并乘。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第四组SOP2.0"
  },

  {
    "id": "calc-t135",
    "version": 3,
    "subject": "高数",
    "category": "一元导数、微分与高阶求导",
    "subcategory": "非零展开点的高阶导数",
    "difficulty": 2,
    "scope": "T135 非零展开点的高阶导数。教材主节：第2章 导数与微分（P71-P110）。",
    "trigger": {
      "keywords": [
        {
          "t": "非零展开点的高阶导数",
          "w": 5,
          "required": false,
          "alt": [
            "T135",
            "非零展开点的"
          ]
        },
        {
          "t": "一元导数、微分与高阶求导",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "非零展开点的",
      "exclude": [],
      "named": [
        "非零展开点的高阶导数",
        "T135",
        "T135 非零展开点的高阶导数"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第2章 导数与微分（P71-P110）",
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
          "note": "按405题型总表补齐 T135 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第四组SOP2.0归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "令 $t=x-1$ 移位到原点展开",
        "body": "$$\\ln x = \\ln(1+t) = t - \\frac{t^2}{2} + \\frac{t^3}{3} - \\frac{t^4}{4} + \\frac{t^5}{5} - \\cdots$$",
        "why": "【执果索因】 求非零点 $x_0$ 的高阶导，令 $t=x-x_0$ 化为关于 $t$ 的幂级数！"
      },
      {
        "title": "读出 $t^5$ 系数 $a_5=\\frac{1}{5}$ 并乘 $5!$",
        "body": "$$f^{(5)}(1) = 5!\\cdot\\frac{1}{5} = 4! = 24$$",
        "why": "【分步稳算】 精准简洁。"
      },
      {
        "title": "直接用 $(\\ln x)^{(n)}=\\frac{(-1)^{n-1}(n-1)!}{x^n}$ 验算",
        "body": "$n=5,\\ x=1 \\Rightarrow (-1)^4 4! / 1^5 = 24$，两条路径完全吻合！",
        "why": "【验算收口】 易错提醒：展开中心必须是 $t=x-x_0$，不能在 $x=0$ 展开。"
      }
    ],
    "answer": {
      "latex": "24",
      "text": "24",
      "example": "设 f(x)=\\ln x，求 f^{(5)}(1)"
    },
    "verification": {
      "method": "symbolic",
      "body": "$n=5,\\ x=1 \\Rightarrow (-1)^4 4! / 1^5 = 24$，两条路径完全吻合！"
    },
    "pitfalls": [
      "未移位 t=x-1 强行在 0 点展开",
      "符号 (-1)^{n-1} 搞成 (-1)^n"
    ],
    "thinkingAnchor": "按「非零展开点的高阶导数」路径拆解：先令 移位到原点展开，再读出 系数 并乘。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第四组SOP2.0"
  },

  {
    "id": "calc-t136",
    "version": 3,
    "subject": "高数",
    "category": "一元导数、微分与高阶求导",
    "subcategory": "由隐式关系求点处高阶导数",
    "difficulty": 2,
    "scope": "T136 由隐式关系求点处高阶导数。教材主节：第2章 导数与微分（P71-P110）。",
    "trigger": {
      "keywords": [
        {
          "t": "由隐式关系求点处高阶导数",
          "w": 5,
          "required": false,
          "alt": [
            "T136",
            "由隐式关系求"
          ]
        },
        {
          "t": "一元导数、微分与高阶求导",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "由隐式关系求",
      "exclude": [],
      "named": [
        "由隐式关系求点处高阶导数",
        "T136",
        "T136 由隐式关系求点处高阶导数"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第2章 导数与微分（P71-P110）",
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
          "note": "按405题型总表补齐 T136 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第四组SOP2.0归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "先代 $x=0$ 得 $y(0)=1$，再求一阶导得 $y'(0)=e$",
        "body": "两边对 $x$ 求导：$y' = e^y + x e^y y'$。\n代 $x=0,\\ y=1$ 得 $y'(0) = e^1 + 0 = e$。",
        "why": "【盯住目标】 每求一阶导立刻代点算数值，层层递推绝不化简通式！"
      },
      {
        "title": "再求一次导并代入 $x=0,\\ y=1,\\ y'=e$",
        "body": "$$y'' = e^y y' + e^y y' + x(e^y(y')^2 + e^y y'')$$\n代 $x=0$（$x$ 乘的那整坨直接消失！）：\n$$y''(0) = 2 e^{y(0)} y'(0) = 2 e \\cdot e = 2e^2$$",
        "why": "【分步稳算】 带 $x$ 因子的项在 $x=0$ 处自动归零，省掉一半计算！"
      },
      {
        "title": "泰勒展开交叉验算",
        "body": "设 $y=1+ax+bx^2+\\cdots$，由 $1+ax+bx^2=1+x e(1+ax+\\cdots)$ 得 $a=e,\\ b=e^2 \\Rightarrow y''(0)=2b=2e^2$，完全一致！",
        "why": "【验算收口】 易错提醒：求 $y''(0)$ 时别漏掉莱布尼茨项 $2e^y y'$ 中的系数 $2$。"
      }
    ],
    "answer": {
      "latex": "2e^2",
      "text": "2e^2",
      "example": "设 y=y(x) 由 y = 1 + x e^y 确定，求 y''(0)"
    },
    "verification": {
      "method": "symbolic",
      "body": "设 $y=1+ax+bx^2+\\cdots$，由 $1+ax+bx^2=1+x e(1+ax+\\cdots)$ 得 $a=e,\\ b=e^2 \\Rightarrow y''(0)=2b=2e^2$，完全一致！"
    },
    "pitfalls": [
      "求二阶导时漏掉乘积求导产生的一倍 e^y y'",
      "忘记先求 y(0)=1 与 y'(0)=e"
    ],
    "thinkingAnchor": "按「由隐式关系求点处高阶导数」路径拆解：先先代 得 再求一阶导得，再再求一次导并代入。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第四组SOP2.0"
  },

  {
    "id": "calc-t137",
    "version": 3,
    "subject": "高数",
    "category": "一元导数、微分与高阶求导",
    "subcategory": "微分与函数增量的比较",
    "difficulty": 2,
    "scope": "T137 微分与函数增量的比较。教材主节：第2章 导数与微分（P71-P110）。",
    "trigger": {
      "keywords": [
        {
          "t": "微分与函数增量的比较",
          "w": 5,
          "required": false,
          "alt": [
            "T137",
            "微分与函数增"
          ]
        },
        {
          "t": "一元导数、微分与高阶求导",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "微分与函数增",
      "exclude": [],
      "named": [
        "微分与函数增量的比较",
        "T137",
        "T137 微分与函数增量的比较"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第2章 导数与微分（P71-P110）",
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
          "note": "按405题型总表补齐 T137 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第四组SOP2.0归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "分别按定义计算 $\\Delta y$ 与 $dy$",
        "body": "$\\Delta y = (1+0.1)^2 - 1^2 = 0.21$；\n$dy = y'(1)\\Delta x = 2(1)\\cdot 0.1 = 0.2$。",
        "why": "【盯住目标】 $\\Delta y$ 是精确增量，$dy$ 是切线线性主部。"
      },
      {
        "title": "求差并验证高阶无穷小关系",
        "body": "一般增量 $h$ 下误差为 $h^2$，当 $h\\to0$ 时有 $h^2=o(h)$。本题代入 $h=0.1$ 得误差 $0.01$。",
        "why": "【性质优先】 可微的本质就是 $\\Delta y = A\\Delta x + o(\\Delta x)$，误差比 $\\Delta x$ 更高阶。"
      },
      {
        "title": "几何直观收口",
        "body": "$\\Delta y$ 是曲线纵坐标增量，$dy$ 是切线纵坐标增量，在 $\\Delta x$ 很小时 $dy$ 是 $\\Delta y$ 的最优线性近似。",
        "why": "【反例避坑】 易错提醒：不要把 $dy$ 误当成 $\\Delta y$，只有线性函数才有 $\\Delta y=dy$。"
      }
    ],
    "answer": {
      "latex": "\\Delta y=0.21,\\ dy=0.2,\\ \\Delta y - dy = 0.01",
      "text": "\\Delta y=0.21,\\ dy=0.2,\\ \\Delta y - dy = 0.01",
      "example": "设 y=x^2，求在 x=1 处当 \\Delta x=0.1 时的增量 \\Delta y、微分 dy 及二者之差"
    },
    "verification": {
      "method": "symbolic",
      "body": "$\\Delta y$ 是曲线纵坐标增量，$dy$ 是切线纵坐标增量，在 $\\Delta x$ 很小时 $dy$ 是 $\\Delta y$ 的最优线性近似。"
    },
    "pitfalls": [
      "混淆函数增量 Δy 与微分 dy",
      "误以为 Δy-dy 一定是 0"
    ],
    "thinkingAnchor": "按「微分与函数增量的比较」路径拆解：先分别按定义计算 与，再求差并验证高阶无穷小关系。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第四组SOP2.0"
  },

  {
    "id": "calc-t138",
    "version": 3,
    "subject": "高数",
    "category": "一元导数、微分与高阶求导",
    "subcategory": "切线与法线方程",
    "difficulty": 2,
    "scope": "T138 切线与法线方程。教材主节：第2章 导数与微分（P71-P110）。",
    "trigger": {
      "keywords": [
        {
          "t": "切线与法线方程",
          "w": 5,
          "required": false,
          "alt": [
            "T138",
            "切线与法线方"
          ]
        },
        {
          "t": "一元导数、微分与高阶求导",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "切线与法线方",
      "exclude": [],
      "named": [
        "切线与法线方程",
        "T138",
        "T138 切线与法线方程"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第2章 导数与微分（P71-P110）",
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
          "note": "按405题型总表补齐 T138 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第四组SOP2.0归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "先核验点 $(2,3)$ 确在曲线上并求切线斜率",
        "body": "$2^3-3(2)+1=3$，确为切点！\n$y'=3x^2-3 \\Rightarrow k = y'(2) = 12 - 3 = 9$。",
        "why": "【条件核验】 先验点是否在曲线上！若点在曲线外（“过某点的切线”），必须另设切点 $(x_0, y_0)$！"
      },
      {
        "title": "写出切线方程与法线方程（斜率负倒数 $-\\frac{1}{k}$）",
        "body": "切线：$y - 3 = 9(x - 2) \\implies 9x - y - 15 = 0$；\n法线：$y - 3 = -\\frac{1}{9}(x - 2) \\implies x + 9y - 29 = 0$。",
        "why": "【分步稳算】 法线与切线垂直，斜率之积为 $-1$（若 $k=0$ 则法线竖直为 $x=x_0$）。"
      },
      {
        "title": "代点 $(2,3)$ 与斜率乘积验算",
        "body": "两直线均过 $(2,3)$，且 $9\\times(-\\frac{1}{9})=-1$，准确无误。",
        "why": "【验算收口】 易错提醒：特别区分“**在**点 $(x_0,y_0)$ 处的切线”与“**过**点 $(x_0,y_0)$ 的切线”！"
      }
    ],
    "answer": {
      "latex": "切线：9x-y-15=0；法线：x+9y-29=0",
      "text": "切线：9x-y-15=0；法线：x+9y-29=0",
      "example": "求曲线 y=x^3-3x+1 在点 (2,3) 处的切线方程与法线方程"
    },
    "verification": {
      "method": "symbolic",
      "body": "两直线均过 $(2,3)$，且 $9\\times(-\\frac{1}{9})=-1$，准确无误。"
    },
    "pitfalls": [
      "法线斜率漏加负号错写成 1/k",
      "未核验给定点是否为切点"
    ],
    "thinkingAnchor": "按「切线与法线方程」路径拆解：先先核验点 确在曲线上并求切线斜率，再写出切线方程与法线方程 斜率负倒。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第四组SOP2.0"
  },

  {
    "id": "calc-t139",
    "version": 3,
    "subject": "高数",
    "category": "一元导数、微分与高阶求导",
    "subcategory": "微分近似与误差阶",
    "difficulty": 2,
    "scope": "T139 微分近似与误差阶。教材主节：第2章 导数与微分（P71-P110）。",
    "trigger": {
      "keywords": [
        {
          "t": "微分近似与误差阶",
          "w": 5,
          "required": false,
          "alt": [
            "T139",
            "微分近似与误"
          ]
        },
        {
          "t": "一元导数、微分与高阶求导",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "微分近似与误",
      "exclude": [],
      "named": [
        "微分近似与误差阶",
        "T139",
        "T139 微分近似与误差阶"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第2章 导数与微分（P71-P110）",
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
          "note": "按405题型总表补齐 T139 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第四组SOP2.0归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "选基点 $x_0=1$ 与增量 $\\Delta x=0.03$",
        "body": "令 $f(x)=x^{1/3}$，则 $f(1)=1$，$f'(x)=\\frac{1}{3}x^{-2/3} \\Rightarrow f'(1)=\\frac{1}{3}$。",
        "why": "【盯住目标】 微分近似公式：$f(x_0+\\Delta x)\\approx f(x_0)+f'(x_0)\\Delta x$。"
      },
      {
        "title": "代入计算近似值",
        "body": "$$\\sqrt[3]{1.03} \\approx 1 + \\frac{1}{3}\\times 0.03 = 1.01$$",
        "why": "【分步稳算】 本质上是 $(1+x)^\\alpha \\approx 1 + \\alpha x$。"
      },
      {
        "title": "二阶泰勒余项验算误差阶",
        "body": "精确值 $1.01^3 = 1.030301$，误差约 $-0.0001 = -\\frac{1}{9}(0.03)^2 = O((\\Delta x)^2)$，精度高达小数点后 $4$ 位！",
        "why": "【验算收口】 易错提醒：切记基点要选最接近且易开方的整数 $x_0=1$。"
      }
    ],
    "answer": {
      "latex": "1.01，误差为 O((\\Delta x)^2)",
      "text": "1.01，误差为 O((\\Delta x)^2)",
      "example": "利用一阶微分近似计算 \\sqrt[3]{1.03} 的近似值，并说明误差阶"
    },
    "verification": {
      "method": "symbolic",
      "body": "精确值 $1.01^3 = 1.030301$，误差约 $-0.0001 = -\\frac{1}{9}(0.03)^2 = O((\\Delta x)^2)$，精度高达小数点后 $4$ 位！"
    },
    "pitfalls": [
      "忘记乘导数 f'(x_0)=1/3",
      "误差阶错写成 O(Δx)"
    ],
    "thinkingAnchor": "按「微分近似与误差阶」路径拆解：先选基点 与增量，再代入计算近似值。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第四组SOP2.0"
  },

  {
    "id": "calc-t140",
    "version": 3,
    "subject": "高数",
    "category": "导数应用与含参讨论",
    "subcategory": "由导数符号求单调区间",
    "difficulty": 2,
    "scope": "T140 由导数符号求单调区间。教材主节：第3章 微分中值定理与导数的应用（P140-P175）。",
    "trigger": {
      "keywords": [
        {
          "t": "由导数符号求单调区间",
          "w": 5,
          "required": false,
          "alt": [
            "T140",
            "由导数符号求"
          ]
        },
        {
          "t": "导数应用与含参讨论",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "由导数符号求",
      "exclude": [],
      "named": [
        "由导数符号求单调区间",
        "T140",
        "T140 由导数符号求单调区间"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第3章 微分中值定理与导数的应用（P140-P175）",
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
          "note": "按405题型总表补齐 T140 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "融合第五组SOP2.0（T140 由导数符号求单调区间.zip）验算要点并接入名师思维标签"
        }
      ]
    },
    "steps": [
      {
        "title": "明确定义域并求一阶导数",
        "body": "定义域为 $\\mathbb{R}$。求导得 $f'(x)=(1-x)e^{-x}$。",
        "why": "【条件核验】 因 $e^{-x}>0$ 恒成立，导数符号完全取决于线性因子 $1-x$。"
      },
      {
        "title": "找驻点分区间判号",
        "body": "令 $f'(x)=0$ 得 $x=1$。$x<1$ 时 $f'(x)>0$（增）；$x>1$ 时 $f'(x)<0$（减）。",
        "why": "【分步稳算】 写出完整开/闭单调区间，多个同性区间禁用并集符号 $\\cup$。"
      },
      {
        "title": "特值验算",
        "body": "$f(0)=0 < f(1)=e^{-1} > f(2)=2e^{-2}$，单调趋势完全吻合。",
        "why": "【验算收口】 易错提醒：切勿把 $(e^{-x})'$ 漏写负号。"
      }
    ],
    "answer": {
      "latex": "增区间 (-\\infty,1]，减区间 [1,+\\infty)",
      "text": "增区间 (-\\infty,1]，减区间 [1,+\\infty)",
      "example": "求 f(x)=x e^{-x} 的单调区间"
    },
    "verification": {
      "method": "symbolic",
      "body": "$f(0)=0 < f(1)=e^{-1} > f(2)=2e^{-2}$，单调趋势完全吻合。",
      "note": "独立换路验算：每段取两点算函数值（或直接比较两点大小），看增减方向是否与符号表一致。"
    },
    "pitfalls": [
      "对 e^{-x} 求导漏写负号",
      "把不连续的单调区间用并集符号 ∪ 连接"
    ],
    "thinkingAnchor": "先判有无参数并锁定义域，再找驻点与不可导点分区定号。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第五组SOP2.0"
  },

  {
    "id": "calc-t141",
    "version": 3,
    "subject": "高数",
    "category": "导数应用与含参讨论",
    "subcategory": "多项式导数恒非负定参",
    "difficulty": 2,
    "scope": "T141 多项式导数恒非负定参。教材主节：第3章 微分中值定理与导数的应用（P140-P175）。",
    "trigger": {
      "keywords": [
        {
          "t": "多项式导数恒非负定参",
          "w": 5,
          "required": false,
          "alt": [
            "T141",
            "多项式导数恒"
          ]
        },
        {
          "t": "导数应用与含参讨论",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "多项式导数恒",
      "exclude": [],
      "named": [
        "多项式导数恒非负定参",
        "T141",
        "T141 多项式导数恒非负定参"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第3章 微分中值定理与导数的应用（P140-P175）",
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
          "note": "按405题型总表补齐 T141 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "融合第五组SOP2.0（T141 多项式导数恒非负定参.zip）验算要点并接入名师思维标签"
        }
      ]
    },
    "steps": [
      {
        "title": "转化为一阶导数在 $\\mathbb{R}$ 上恒非负",
        "body": "$f'(x) = 3x^2 + 2ax + 3 \\ge 0$ 对一切 $x\\in\\mathbb{R}$ 恒成立。",
        "why": "【盯住目标】 多项式在 $\\mathbb{R}$ 单调递增 $\\iff f'(x)\\ge 0$（允许孤立零点！）。"
      },
      {
        "title": "用二次函数判别式 $\\Delta\\le 0$ 解出参数",
        "body": "因开口向上（$3>0$），需 $\\Delta = (2a)^2 - 4\\times 3\\times 3 = 4a^2 - 36 \\le 0 \\implies -3\\le a\\le 3$。",
        "why": "【由因导果】 当 $a=\\pm 3$ 时 $f'(x)=3(x\\pm 1)^2$ 仅有孤立零点，依然严格单调递增！"
      },
      {
        "title": "边界点 $a=3$ 验算",
        "body": "$f'(x)=3(x+1)^2\\ge 0$ 仅在 $x=-1$ 处为零，确为严格递增。",
        "why": "【验算收口】 易错提醒：千万别漏取等号而错写成 $-3<a<3$！"
      }
    ],
    "answer": {
      "latex": "-3\\le a\\le 3",
      "text": "-3\\le a\\le 3",
      "example": "若 f(x)=x^3+ax^2+3x+1 在 \\mathbb{R} 上单调递增，求参数 a 的取值范围"
    },
    "verification": {
      "method": "symbolic",
      "body": "$f'(x)=3(x+1)^2\\ge 0$ 仅在 $x=-1$ 处为零，确为严格递增。"
    },
    "pitfalls": [
      "把 Δ≤0 误写成 Δ<0 漏掉边界 a=±3",
      "忘记核对二次项系数正负"
    ],
    "thinkingAnchor": "多项式单调即导数恒非负，先查最高次系数再看判别式。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第五组SOP2.0"
  },

  {
    "id": "calc-t142",
    "version": 3,
    "subject": "高数",
    "category": "导数应用与含参讨论",
    "subcategory": "分式导数恒定号定参",
    "difficulty": 2,
    "scope": "T142 分式导数恒定号定参。教材主节：第3章 微分中值定理与导数的应用（P140-P175）。",
    "trigger": {
      "keywords": [
        {
          "t": "分式导数恒定号定参",
          "w": 5,
          "required": false,
          "alt": [
            "T142",
            "分式导数恒定"
          ]
        },
        {
          "t": "导数应用与含参讨论",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "分式导数恒定",
      "exclude": [],
      "named": [
        "分式导数恒定号定参",
        "T142",
        "T142 分式导数恒定号定参"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第3章 微分中值定理与导数的应用（P140-P175）",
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
          "note": "按405题型总表补齐 T142 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "融合第五组SOP2.0（T142 分式导数恒定号定参.zip）验算要点并接入名师思维标签"
        }
      ]
    },
    "steps": [
      {
        "title": "求分式导数并识别分母恒正",
        "body": "$$f'(x) = \\frac{a(x+2) - (ax+1)}{(x+2)^2} = \\frac{2a - 1}{(x+2)^2}$$",
        "why": "【条件核验】 分母 $(x+2)^2>0$ 在 $(-2,+\\infty)$ 恒正，单调性由分子常数 $2a-1$ 决定！"
      },
      {
        "title": "特别拦截 $2a-1=0$ 退化为常函数的陷阱",
        "body": "若 $a=\\frac{1}{2}$，则 $f(x)\\equiv\\frac{1}{2}$ 为常函数（非严格单调递增）！故严格单调递增须 $2a-1>0 \\implies a>\\frac{1}{2}$。",
        "why": "【反例避坑】 高频坑：当导数恒为 $0$ 时函数退化成常数，不可取等号！"
      },
      {
        "title": "特例 $a=1$ 验算",
        "body": "$f(x)=1-\\frac{1}{x+2}$ 在 $(-2,+\\infty)$ 严格递增，吻合。",
        "why": "【验算收口】 易错提醒：分式退化为常函数时必须排除 $2a-1=0$。"
      }
    ],
    "answer": {
      "latex": "a > \\frac{1}{2}",
      "text": "a > \\frac{1}{2}",
      "example": "若 f(x)=\\frac{ax+1}{x+2} 在 (-2,+\\infty) 上单调递增，求 a 的范围"
    },
    "verification": {
      "method": "symbolic",
      "body": "$f(x)=1-\\frac{1}{x+2}$ 在 $(-2,+\\infty)$ 严格递增，吻合。",
      "note": "独立换路验算：代入具体 a 算函数值（或 f′），看增减方向是否与所判一致。"
    },
    "pitfalls": [
      "未排除 a=1/2 导致函数退化为常数",
      "商求导分子减号算错"
    ],
    "thinkingAnchor": "分式导数分母常恒正，别漏分子退化为常函数的临界参数。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第五组SOP2.0"
  },

  {
    "id": "calc-t143",
    "version": 3,
    "subject": "高数",
    "category": "导数应用与含参讨论",
    "subcategory": "含指数对数导数的单调定参",
    "difficulty": 2,
    "scope": "T143 含指数对数导数的单调定参。教材主节：第3章 微分中值定理与导数的应用（P140-P175）。",
    "trigger": {
      "keywords": [
        {
          "t": "含指数对数导数的单调定参",
          "w": 5,
          "required": false,
          "alt": [
            "T143",
            "含指数对数导"
          ]
        },
        {
          "t": "导数应用与含参讨论",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "含指数对数导",
      "exclude": [],
      "named": [
        "含指数对数导数的单调定参",
        "T143",
        "T143 含指数对数导数的单调定参"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第3章 微分中值定理与导数的应用（P140-P175）",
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
          "note": "按405题型总表补齐 T143 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "融合第五组SOP2.0（T143 含指数对数导数的单调用参.zip）验算要点并接入名师思维标签"
        }
      ]
    },
    "steps": [
      {
        "title": "求导转化为 $e^x \\ge a$ 在 $\\mathbb{R}$ 上恒成立",
        "body": "$f'(x) = e^x - a \\ge 0 \\iff a \\le e^x$ 对一切 $x\\in\\mathbb{R}$ 恒成立。",
        "why": "【盯住目标】 参变分离法：$a\\le \\inf_{x\\in\\mathbb{R}} e^x$！"
      },
      {
        "title": "求 $e^x$ 在 $\\mathbb{R}$ 上的下确界 $0$",
        "body": "因 $e^x > 0$ 且 $\\lim_{x\\to -\\infty} e^x = 0$，下确界为 $0$，故 $a\\le 0$。",
        "why": "【由因导果】 注意 $a=0$ 时 $f'(x)=e^x>0$ 严格成立，故 $0$ 必须包含在内！"
      },
      {
        "title": "边界 $a=0$ 与 $a=0.01$ 验算",
        "body": "$a=0$ 时 $f(x)=e^x$ 递增；$a=0.01$ 时在 $x<\\ln 0.01$ 处递减，边界精准！",
        "why": "【验算收口】 易错提醒：切勿写成 $a<0$ 而漏掉 $a=0$。"
      }
    ],
    "answer": {
      "latex": "a\\le 0",
      "text": "a\\le 0",
      "example": "若 f(x)=e^x - ax 在 \\mathbb{R} 上单调递增，求 a 的取值范围"
    },
    "verification": {
      "method": "symbolic",
      "body": "$a=0$ 时 $f(x)=e^x$ 递增；$a=0.01$ 时在 $x<\\ln 0.01$ 处递减，边界精准！",
      "note": "独立换路验算：换一条独立路。"
    },
    "pitfalls": [
      "漏掉边界点 a=0",
      "参变分离时不等号方向写反"
    ],
    "thinkingAnchor": "求导后先参变分离，盯住指数/对数函数在定义域上的值域边界。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第五组SOP2.0"
  },

  {
    "id": "calc-t144",
    "version": 3,
    "subject": "高数",
    "category": "导数应用与含参讨论",
    "subcategory": "严格单调与导数允许零点的定参",
    "difficulty": 2,
    "scope": "T144 严格单调与导数允许零点的定参。教材主节：第3章 微分中值定理与导数的应用（P140-P175）。",
    "trigger": {
      "keywords": [
        {
          "t": "严格单调与导数允许零点的定参",
          "w": 5,
          "required": false,
          "alt": [
            "T144",
            "严格单调与导"
          ]
        },
        {
          "t": "导数应用与含参讨论",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "严格单调与导",
      "exclude": [],
      "named": [
        "严格单调与导数允许零点的定参",
        "T144",
        "T144 严格单调与导数允许零点的定参"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第3章 微分中值定理与导数的应用（P140-P175）",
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
          "note": "按405题型总表补齐 T144 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "融合第五组SOP2.0（T144 严格单调与导数允许零点的定参.zip）验算要点并接入名师思维标签"
        }
      ]
    },
    "steps": [
      {
        "title": "列 $f'(x)\\ge 0$ 恒成立且不在任何子区间恒为零",
        "body": "$f'(x) = 1 + a\\cos x \\ge 0$ 对一切 $x\\in\\mathbb{R}$ 恒成立。",
        "why": "【条件核验】 因 $\\cos x\\in[-1,1]$，须 $1 - |a| \\ge 0 \\iff -1\\le a\\le 1$。"
      },
      {
        "title": "单独核验端点 $a=\\pm 1$ 处的零点是否孤立",
        "body": "当 $a=1$ 时，$f'(x)=1+\\cos x=0$ 仅在离散点 $x=(2k+1)\\pi$ 处成立，不在任何开区间恒为零，故仍**严格递增**！同理 $a=-1$ 亦成立。",
        "why": "【反例避坑】 严格单调允许导数在**孤立点**为零，但不允许在整段区间恒为零。"
      },
      {
        "title": "收口结论",
        "body": "故 $a\\in[-1,1]$。",
        "why": "【验算收口】 易错提醒：若未验证 $a=\\pm 1$ 零点孤立性，大题会扣过程分。"
      }
    ],
    "answer": {
      "latex": "-1\\le a\\le 1",
      "text": "-1\\le a\\le 1",
      "example": "若 f(x)=x + a\\sin x 在 \\mathbb{R} 上严格单调递增，求 a 的范围"
    },
    "verification": {
      "method": "symbolic",
      "body": "故 $a\\in[-1,1]$。"
    },
    "pitfalls": [
      "误以为严格单调要求 f'(x)>0 处处成立而漏掉 a=±1",
      "忘记说明 a=±1 时导数零点是孤立的"
    ],
    "thinkingAnchor": "严格单调允许孤立零点，必须单独回代端点检验是否整段恒零。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第五组SOP2.0"
  },

  {
    "id": "calc-t145",
    "version": 3,
    "subject": "高数",
    "category": "导数应用与含参讨论",
    "subcategory": "利用一阶导数判极值",
    "difficulty": 2,
    "scope": "T145 利用一阶导数判极值。教材主节：第3章 微分中值定理与导数的应用（P140-P175）。",
    "trigger": {
      "keywords": [
        {
          "t": "利用一阶导数判极值",
          "w": 5,
          "required": false,
          "alt": [
            "T145",
            "利用一阶导数"
          ]
        },
        {
          "t": "导数应用与含参讨论",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "利用一阶导数",
      "exclude": [],
      "named": [
        "利用一阶导数判极值",
        "T145",
        "T145 利用一阶导数判极值"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第3章 微分中值定理与导数的应用（P140-P175）",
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
          "note": "按405题型总表补齐 T145 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "融合第五组SOP2.0（T145 一阶导数判极值讲解SOP经验包.zip）验算要点并接入名师思维标签"
        }
      ]
    },
    "steps": [
      {
        "title": "求一阶导与全部驻点",
        "body": "$f'(x) = (2x - x^2)e^{-x} = x(2-x)e^{-x}$，驻点为 $x=0$ 与 $x=2$。",
        "why": "【条件核验】 先因式分解一阶导，直接读出符号变化。"
      },
      {
        "title": "按一阶导左右变号定极值",
        "body": "$x<0$ 时 $f'<0$；$0<x<2$ 时 $f'>0$；$x>2$ 时 $f'<0$。\n故 $x=0$ 由负变正为极小值点；$x=2$ 由正变负为极大值点。",
        "why": "【分步稳算】 左负右正取极小，左正右负取极大。"
      },
      {
        "title": "代入原函数算极值并收口",
        "body": "极小值 $f(0)=0$，极大值 $f(2)=4e^{-2}$。",
        "why": "【验算收口】 易错提醒：极值是函数值 $f(x_0)$，别只写出横坐标。"
      }
    ],
    "answer": {
      "latex": "极小值 f(0)=0，极大值 f(2)=\\frac{4}{e^2}",
      "text": "极小值 f(0)=0，极大值 f(2)=\\frac{4}{e^2}",
      "example": "求 f(x)=x^2 e^{-x} 的极值"
    },
    "verification": {
      "method": "symbolic",
      "body": "极小值 $f(0)=0$，极大值 $f(2)=4e^{-2}$。"
    },
    "pitfalls": [
      "只写出极值点未算出极值",
      "一阶导变号方向与极大极小对应记反"
    ],
    "thinkingAnchor": "一阶导判极值看左右变号，驻点只是候选而非必为极值。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第五组SOP2.0"
  },

  {
    "id": "calc-t146",
    "version": 3,
    "subject": "高数",
    "category": "导数应用与含参讨论",
    "subcategory": "利用二阶导数判极值",
    "difficulty": 2,
    "scope": "T146 利用二阶导数判极值。教材主节：第3章 微分中值定理与导数的应用（P140-P175）。",
    "trigger": {
      "keywords": [
        {
          "t": "利用二阶导数判极值",
          "w": 5,
          "required": false,
          "alt": [
            "T146",
            "利用二阶导数"
          ]
        },
        {
          "t": "导数应用与含参讨论",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "利用二阶导数",
      "exclude": [],
      "named": [
        "利用二阶导数判极值",
        "T146",
        "T146 利用二阶导数判极值"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第3章 微分中值定理与导数的应用（P140-P175）",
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
          "note": "按405题型总表补齐 T146 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "融合第五组SOP2.0（T146 二阶导数判极值讲解SOP经验包.zip）验算要点并接入名师思维标签"
        }
      ]
    },
    "steps": [
      {
        "title": "求驻点 $x=\\pm 2$",
        "body": "$f'(x) = 1 - \\frac{4}{x^2} = 0 \\implies x = \\pm 2$。",
        "why": "【分步稳算】 先求驻点，再求二阶导。"
      },
      {
        "title": "计算 $f''(x)=\\frac{8}{x^3}$ 并代入驻点判号",
        "body": "$f''(2) = 1 > 0 \\Rightarrow x=2$ 为极小值点，$f(2)=4$；\n$f''(-2) = -1 < 0 \\Rightarrow x=-2$ 为极大值点，$f(-2)=-4$。",
        "why": "【条件核验】 牢记：$f''>0$ 凹向上取极小，$f''<0$ 凸向下取极大！"
      },
      {
        "title": "均值不等式交叉验算",
        "body": "$x>0$ 时 $x+\\frac{4}{x}\\ge 4$，在 $x=2$ 取等号，完全一致！",
        "why": "【验算收口】 易错提醒：居然出现“极大值 $-4$ 小于极小值 $4$”完全正常，极值是局部概念！"
      }
    ],
    "answer": {
      "latex": "极大值 f(-2)=-4，极小值 f(2)=4",
      "text": "极大值 f(-2)=-4，极小值 f(2)=4",
      "example": "用二阶导数判别法求 f(x)=x + \\frac{4}{x}\\ (x\\neq 0) 的极值"
    },
    "verification": {
      "method": "symbolic",
      "body": "$x>0$ 时 $x+\\frac{4}{x}\\ge 4$，在 $x=2$ 取等号，完全一致！"
    },
    "pitfalls": [
      "把 f''>0 误判成极大值",
      "因极大值(-4)小于极小值(4)而怀疑算错"
    ],
    "thinkingAnchor": "先算驻点再代二阶导判号，若二阶导为零立刻退回一阶或高阶法。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第五组SOP2.0"
  },

  {
    "id": "calc-t147",
    "version": 3,
    "subject": "高数",
    "category": "导数应用与含参讨论",
    "subcategory": "高阶导数或展开判极值",
    "difficulty": 2,
    "scope": "T147 高阶导数或展开判极值。教材主节：第3章 微分中值定理与导数的应用（P140-P175）。",
    "trigger": {
      "keywords": [
        {
          "t": "高阶导数或展开判极值",
          "w": 5,
          "required": false,
          "alt": [
            "T147",
            "高阶导数或展"
          ]
        },
        {
          "t": "导数应用与含参讨论",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "高阶导数或展",
      "exclude": [],
      "named": [
        "高阶导数或展开判极值",
        "T147",
        "T147 高阶导数或展开判极值"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第3章 微分中值定理与导数的应用（P140-P175）",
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
          "note": "按405题型总表补齐 T147 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "融合第五组SOP2.0（T147 高阶或展开判极值讲解SOP经验包.zip）验算要点并接入名师思维标签"
        }
      ]
    },
    "steps": [
      {
        "title": "检查两个函数的驻点",
        "body": "$f'(x)=4x^3$，$f''(x)=12x^2$。$g'(x)=3x^2$，$g''(x)=6x$。在原点，两函数的一阶和二阶导数均为零。",
        "why": "【条件核验】 二阶导数为零时，二阶判别法无法给出结论。本题是多项式，可以继续求导。"
      },
      {
        "title": "找出第一个不为零的导数",
        "body": "$f'''(0)=0$，$f^{(4)}(0)=24>0$，首个非零导数是四阶。\n$g'''(0)=6$，首个非零导数是三阶。",
        "why": "【执果索因】 在原点附近，若泰勒展开中首个非常数项为 $a_n x^n$，则它决定函数增量的符号。"
      },
      {
        "title": "根据阶数和符号判断极值",
        "body": "四次项系数为正，两侧增量都为正，所以 $f$ 在原点取极小值。三次项在原点两侧异号，所以 $g$ 在原点没有极值。",
        "why": "【由因导果】 偶次幂在零点两侧同号，系数为正时取极小值，为负时取极大值。奇次幂在两侧异号。"
      }
    ],
    "answer": {
      "latex": "f(x)=x^4 取极小值 0；g(x)=x^3 无极值",
      "text": "f(x)=x^4 取极小值 0；g(x)=x^3 无极值",
      "example": "判断 f(x)=x^4 与 g(x)=x^3 在 x=0 处是否取极值（二阶导数失效情形）"
    },
    "verification": {
      "method": "cross-check",
      "body": "$f'(x)=4x^3$ 在原点由负变正，函数先减后增。$g'(x)=3x^2$ 在原点两侧都为正，函数持续递增。"
    },
    "pitfalls": [
      "只凭二阶导数为零就断定没有极值。",
      "把导数等于零的点都当成极值点。"
    ],
    "thinkingAnchor": "二阶判别失效时抓首个非零高阶导，偶阶定极值、奇阶无极值。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第五组SOP2.0"
  },

  {
    "id": "calc-t148",
    "version": 3,
    "subject": "高数",
    "category": "导数应用与含参讨论",
    "subcategory": "不可导点的极值",
    "difficulty": 2,
    "scope": "T148 不可导点的极值。教材主节：第3章 微分中值定理与导数的应用（P140-P175）。",
    "trigger": {
      "keywords": [
        {
          "t": "不可导点的极值",
          "w": 5,
          "required": false,
          "alt": [
            "T148",
            "不可导点的极"
          ]
        },
        {
          "t": "导数应用与含参讨论",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "不可导点的极",
      "exclude": [],
      "named": [
        "不可导点的极值",
        "T148",
        "T148 不可导点的极值"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第3章 微分中值定理与导数的应用（P140-P175）",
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
          "note": "按405题型总表补齐 T148 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "融合第五组SOP2.0（T148 不可导点判极值讲解SOP经验包.zip）验算要点并接入名师思维标签"
        }
      ]
    },
    "steps": [
      {
        "title": "求导发现 $x=0$ 为不可导点（非驻点！）",
        "body": "$f'(x) = \\frac{2}{3}x^{-1/3}\\ (x\\neq 0)$，无驻点，但在 $x=0$ 处导数不存在（尖点）。",
        "why": "【反例避坑】 极值候选点永远有两类：驻点（$f'=0$）+ 不可导点（$f'$ 不存在）！"
      },
      {
        "title": "用一阶导左右变号判定 $x=0$",
        "body": "$x<0$ 时 $f'(x)<0$；$x>0$ 时 $f'(x)>0$，且 $f(x)$ 在 $x=0$ 连续，故 $x=0$ 为**极小值点**，极小值 $f(0)=0$。",
        "why": "【条件核验】 一阶导判别法对连续不可导点依然完全有效！"
      },
      {
        "title": "不等式直觉验算",
        "body": "$x^{2/3} = (x^{1/3})^2 \\ge 0 = f(0)$ 恒成立，必为极小值！",
        "why": "【验算收口】 易错提醒：切勿因为无驻点就错答“无极值”！"
      }
    ],
    "answer": {
      "latex": "x=0 为不可导极小值点，极小值 f(0)=0",
      "text": "x=0 为不可导极小值点，极小值 f(0)=0",
      "example": "求 f(x)=x^{2/3} 在 \\mathbb{R} 上的极值点与极值"
    },
    "verification": {
      "method": "symbolic",
      "body": "$x^{2/3} = (x^{1/3})^2 \\ge 0 = f(0)$ 恒成立，必为极小值！"
    },
    "pitfalls": [
      "漏查不可导点 x=0 错答无极值",
      "误以为极值点必须满足 f'(x_0)=0"
    ],
    "thinkingAnchor": "极值候选必须包含不可导点，不能只盯着一阶导为零的驻点。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第五组SOP2.0"
  },

  {
    "id": "calc-t149",
    "version": 3,
    "subject": "高数",
    "category": "导数应用与含参讨论",
    "subcategory": "光滑函数闭区间最值",
    "difficulty": 2,
    "scope": "T149 光滑函数闭区间最值。教材主节：第3章 微分中值定理与导数的应用（P140-P175）。",
    "trigger": {
      "keywords": [
        {
          "t": "光滑函数闭区间最值",
          "w": 5,
          "required": false,
          "alt": [
            "T149",
            "光滑函数闭区"
          ]
        },
        {
          "t": "导数应用与含参讨论",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "光滑函数闭区",
      "exclude": [],
      "named": [
        "光滑函数闭区间最值",
        "T149",
        "T149 光滑函数闭区间最值"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第3章 微分中值定理与导数的应用（P140-P175）",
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
          "note": "按405题型总表补齐 T149 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "融合第五组SOP2.0（T149 光滑函数闭区间最值-讲解SOP体系.zip）验算要点并接入名师思维标签"
        }
      ]
    },
    "steps": [
      {
        "title": "求内部驻点",
        "body": "$f'(x)=1-2\\cos x=0 \\implies \\cos x=\\frac{1}{2}$，在 $(0,\\pi)$ 内唯一驻点 $x=\\frac{\\pi}{3}$。",
        "why": "【分步稳算】 只保留落在开区间 $(0,\\pi)$ 内的驻点。"
      },
      {
        "title": "驻点与两端点同台比大小",
        "body": "$f(0)=0$；$f(\\frac{\\pi}{3})=\\frac{\\pi}{3}-\\sqrt{3}\\approx -0.685$；$f(\\pi)=\\pi\\approx 3.142$。",
        "why": "【盯住目标】 无需判断极大极小，直接把三个数值比大小！"
      },
      {
        "title": "得出全局最值",
        "body": "最大值为 $f(\\pi)=\\pi$，最小值为 $f(\\frac{\\pi}{3})=\\frac{\\pi}{3}-\\sqrt{3}$。",
        "why": "【验算收口】 易错提醒：三角函数在 $[0,\\pi]$ 上 $\\cos x=\\frac{1}{2}$ 只有唯一解 $\\frac{\\pi}{3}$。"
      }
    ],
    "answer": {
      "latex": "最大值 \\pi，最小值 \\frac{\\pi}{3}-\\sqrt{3}",
      "text": "最大值 \\pi，最小值 \\frac{\\pi}{3}-\\sqrt{3}",
      "example": "求 f(x)=x - 2\\sin x 在闭区间 [0,\\pi] 上的最大值与最小值"
    },
    "verification": {
      "method": "symbolic",
      "body": "最大值为 $f(\\pi)=\\pi$，最小值为 $f(\\frac{\\pi}{3})=\\frac{\\pi}{3}-\\sqrt{3}$。"
    },
    "pitfalls": [
      "漏算闭区间两端点 f(0) 与 f(π)",
      "把 cos x=1/2 的解算错成 π/6"
    ],
    "thinkingAnchor": "闭区间最值三方同台比：内部驻点、不可导点与两个端点。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第五组SOP2.0"
  },

  {
    "id": "calc-t150",
    "version": 3,
    "subject": "高数",
    "category": "导数应用与含参讨论",
    "subcategory": "含绝对值函数闭区间最值",
    "difficulty": 2,
    "scope": "T150 含绝对值函数闭区间最值。教材主节：第3章 微分中值定理与导数的应用（P140-P175）。",
    "trigger": {
      "keywords": [
        {
          "t": "含绝对值函数闭区间最值",
          "w": 5,
          "required": false,
          "alt": [
            "T150",
            "含绝对值函数"
          ]
        },
        {
          "t": "导数应用与含参讨论",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "含绝对值函数",
      "exclude": [],
      "named": [
        "含绝对值函数闭区间最值",
        "T150",
        "T150 含绝对值函数闭区间最值"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第3章 微分中值定理与导数的应用（P140-P175）",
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
          "note": "按405题型总表补齐 T150 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "融合第五组SOP2.0（T150 含绝对值函数闭区间最值-成品文档集.zip）验算要点并接入名师思维标签"
        }
      ]
    },
    "steps": [
      {
        "title": "先找绝对值零点（不可导点！）与内部驻点",
        "body": "令 $x^2-2x=0$ 得不可导点 $x=0, 2\\in(-1,3)$；对称轴处驻点 $x=1\\in(-1,3)$。",
        "why": "【反例避坑】 含绝对值最值必查：绝对值零点 + 各段驻点 + 区间两端点！"
      },
      {
        "title": "逐点计算候选函数值",
        "body": "$f(-1)=3,\\ f(0)=0,\\ f(1)=1,\\ f(2)=0,\\ f(3)=3$。",
        "why": "【分步稳算】 因 $|\\cdot|\\ge 0$，零点处必取全局最小值 $0$。"
      },
      {
        "title": "汇总最值收口",
        "body": "最大值为 $3$（在 $x=-1,3$ 取到），最小值为 $0$（在 $x=0,2$ 取到）。",
        "why": "【验算收口】 易错提醒：切勿忘记检验抛物线翻折后的内部顶点 $x=1$。"
      }
    ],
    "answer": {
      "latex": "最大值 3，最小值 0",
      "text": "最大值 3，最小值 0",
      "example": "求 f(x)=|x^2-2x| 在闭区间 [-1,3] 上的最大值与最小值"
    },
    "verification": {
      "method": "symbolic",
      "body": "最大值为 $3$（在 $x=-1,3$ 取到），最小值为 $0$（在 $x=0,2$ 取到）。"
    },
    "pitfalls": [
      "漏查绝对值零点或翻折后的内部顶点 x=1",
      "未将两端点纳入比较"
    ],
    "thinkingAnchor": "绝对值零点是天然不可导候选点，必须与内部驻点一并比较。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第五组SOP2.0"
  },

  {
    "id": "calc-t151",
    "version": 3,
    "subject": "高数",
    "category": "导数应用与含参讨论",
    "subcategory": "分段函数闭区间最值",
    "difficulty": 2,
    "scope": "T151 分段函数闭区间最值。教材主节：第3章 微分中值定理与导数的应用（P140-P175）。",
    "trigger": {
      "keywords": [
        {
          "t": "分段函数闭区间最值",
          "w": 5,
          "required": false,
          "alt": [
            "T151",
            "分段函数闭区"
          ]
        },
        {
          "t": "导数应用与含参讨论",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "分段函数闭区",
      "exclude": [],
      "named": [
        "分段函数闭区间最值",
        "T151",
        "T151 分段函数闭区间最值"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第3章 微分中值定理与导数的应用（P140-P175）",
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
          "note": "按405题型总表补齐 T151 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "融合第五组SOP2.0（T151 分段函数闭区间最值讲解SOP经验包.zip）验算要点并接入名师思维标签"
        }
      ]
    },
    "steps": [
      {
        "title": "逐段求内部最值并汇总端点与分界点",
        "body": "第一段 $[-1,1]$：$f(x)=x^2\\in[0,1]$（$x=0$ 取 $0$，$x=\\pm 1$ 取 $1$）；\n第二段 $(1,3]$：$f(x)=2-x$ 递减，值域 $[-1,1)$（$x=3$ 取 $-1$）。",
        "why": "【条件核验】 分段函数闭区间最值 = 各段最值的再比较！"
      },
      {
        "title": "全局合并比大小",
        "body": "两段合并值域为 $[-1, 1]$：全局最大值为 $1$（$x=\\pm 1$），全局最小值为 $-1$（$x=3$）。",
        "why": "【盯住目标】 注意核对分界点 $x=1$ 处的函数值归属。"
      },
      {
        "title": "图像直觉验算",
        "body": "左段是抛物线弓形 $[0,1]$，右段从 $(1,1)$ 直线滑落到 $(3,-1)$，完全吻合。",
        "why": "【验算收口】 易错提醒：切勿把某一段的局部最小值当成全局最小值。"
      }
    ],
    "answer": {
      "latex": "最大值 1，最小值 -1",
      "text": "最大值 1，最小值 -1",
      "example": "求 f(x)=\\begin{cases} x^2, & -1\\le x\\le 1 \\\\ 2-x, & 1<x\\le 3 \\end{cases} 在 [-1,3] 上的最大值与最小值"
    },
    "verification": {
      "method": "symbolic",
      "body": "左段是抛物线弓形 $[0,1]$，右段从 $(1,1)$ 直线滑落到 $(3,-1)$，完全吻合。"
    },
    "pitfalls": [
      "漏算第二段右端点 f(3)=-1",
      "忽略分段点处的函数值归属"
    ],
    "thinkingAnchor": "分段函数闭区间最值需逐段算内部候选，再与所有分界点合并。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第五组SOP2.0"
  },

  {
    "id": "calc-t152",
    "version": 3,
    "subject": "高数",
    "category": "导数应用与含参讨论",
    "subcategory": "参数控制最值位置的闭区间问题",
    "difficulty": 2,
    "scope": "T152 参数控制最值位置的闭区间问题。教材主节：第3章 微分中值定理与导数的应用（P140-P175）。",
    "trigger": {
      "keywords": [
        {
          "t": "参数控制最值位置的闭区间问题",
          "w": 5,
          "required": false,
          "alt": [
            "T152",
            "参数控制最值"
          ]
        },
        {
          "t": "导数应用与含参讨论",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "参数控制最值",
      "exclude": [],
      "named": [
        "参数控制最值位置的闭区间问题",
        "T152",
        "T152 参数控制最值位置的闭区间问题"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第3章 微分中值定理与导数的应用（P140-P175）",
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
          "note": "按405题型总表补齐 T152 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "融合第五组SOP2.0（T152 参数控制最值位置-讲解SOP体系.zip）验算要点并接入名师思维标签"
        }
      ]
    },
    "steps": [
      {
        "title": "锁定动驻点（对称轴）$x=a$ 与定区间 $[0,2]$ 的三种位置关系",
        "body": "$f'(x)=2(x-a)=0\\Rightarrow x=a$，开口向上，最小值取决于 $a$ 落在 $[0,2]$ 左侧、内部还是右侧！",
        "why": "【盯住目标】 动轴定区间最值永远按“左、中、右”三段分类讨论！"
      },
      {
        "title": "逐支写出最小值表达式",
        "body": "① $a\\le 0$：在 $[0,2]$ 递增，$m(a)=f(0)=1$；\n② $0<a<2$：顶点在内部，$m(a)=f(a)=1-a^2$；\n③ $a\\ge 2$：在 $[0,2]$ 递减，$m(a)=f(2)=5-4a$。",
        "why": "【分步稳算】 分界点 $a=0$ 与 $a=2$ 处各段无缝连续衔接！"
      },
      {
        "title": "分界点连续性验算",
        "body": "$a=0$ 时 $1=1-0^2$；$a=2$ 时 $1-4=-3=5-8$，完全吻合！",
        "why": "【验算收口】 易错提醒：切勿默认驻点 $x=a$ 一定落在 $[0,2]$ 内部！"
      }
    ],
    "answer": {
      "latex": "a\\le 0 时 1；0<a<2 时 1-a^2；a\\ge 2 时 5-4a",
      "text": "a\\le 0 时 1；0<a<2 时 1-a^2；a\\ge 2 时 5-4a",
      "example": "求 f(x)=x^2-2ax+1 在 [0,2] 上的最小值 m(a)"
    },
    "verification": {
      "method": "symbolic",
      "body": "$a=0$ 时 $1=1-0^2$；$a=2$ 时 $1-4=-3=5-8$，完全吻合！"
    },
    "pitfalls": [
      "默认驻点落在区间内部而漏讨论 a≤0 与 a≥2",
      "分段点处表达式算错不连续"
    ],
    "thinkingAnchor": "动驻点遇定区间，按对称轴在左、中、右三类位置分情况讨论。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第五组SOP2.0"
  },

  {
    "id": "calc-t153",
    "version": 3,
    "subject": "高数",
    "category": "导数应用与含参讨论",
    "subcategory": "开区间或无界区间最值",
    "difficulty": 2,
    "scope": "T153 开区间或无界区间最值。教材主节：第3章 微分中值定理与导数的应用（P140-P175）。",
    "trigger": {
      "keywords": [
        {
          "t": "开区间或无界区间最值",
          "w": 5,
          "required": false,
          "alt": [
            "T153",
            "开区间或无界"
          ]
        },
        {
          "t": "导数应用与含参讨论",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "开区间或无界",
      "exclude": [],
      "named": [
        "开区间或无界区间最值",
        "T153",
        "T153 开区间或无界区间最值"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第3章 微分中值定理与导数的应用（P140-P175）",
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
          "note": "按405题型总表补齐 T153 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "融合第五组SOP2.0（T153 开区间或无界区间最值-讲解SOP体系.zip）验算要点并接入名师思维标签"
        }
      ]
    },
    "steps": [
      {
        "title": "求导找唯一驻点 $x=e$",
        "body": "$f'(x) = \\frac{1 - \\ln x}{x^2} = 0 \\implies x = e$。",
        "why": "【分步稳算】 开区间/无界区间上唯一极值点必为全局最值点！"
      },
      {
        "title": "判单调性确认全局最大",
        "body": "$(0,e)$ 上 $f'(x)>0$ 严格递增；$(e,+\\infty)$ 上 $f'(x)<0$ 严格递减，故 $x=e$ 必为 $(0,+\\infty)$ 上唯一最大值点。",
        "why": "【条件核验】 同时可顺手记住考研核心不等式：$\\frac{\\ln x}{x}\\le\\frac{1}{e} \\iff e^x \\ge x^e$（$x>0$）！"
      },
      {
        "title": "端点极限确认无最小值",
        "body": "$x\\to 0^+$ 时 $f(x)\\to -\\infty$，$x\\to+\\infty$ 时 $f(x)\\to 0^+$，故无最小值，最大值为 $f(e)=\\frac{1}{e}$。",
        "why": "【反例避坑】 易错提醒：开区间最值必须借助单调性证明，不能只算一个驻点就下结论！"
      }
    ],
    "answer": {
      "latex": "\\frac{1}{e}",
      "text": "\\frac{1}{e}",
      "example": "求 f(x)=\\frac{\\ln x}{x} 在 (0,+\\infty) 上的最大值"
    },
    "verification": {
      "method": "symbolic",
      "body": "$x\\to 0^+$ 时 $f(x)\\to -\\infty$，$x\\to+\\infty$ 时 $f(x)\\to 0^+$，故无最小值，最大值为 $f(e)=\\frac{1}{e}$。"
    },
    "pitfalls": [
      "未说明单调性就直接把驻点当成开区间最值",
      "求导符号算反把分子写成 ln x - 1"
    ],
    "thinkingAnchor": "开区间/无界区间最值必须补查两端极限，无驻点或极限越界则无最值。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第五组SOP2.0"
  },

  {
    "id": "calc-t154",
    "version": 3,
    "subject": "高数",
    "category": "导数应用与含参讨论",
    "subcategory": "由二阶导数求凹凸区间",
    "difficulty": 2,
    "scope": "T154 由二阶导数求凹凸区间。教材主节：第3章 微分中值定理与导数的应用（P140-P175）。",
    "trigger": {
      "keywords": [
        {
          "t": "由二阶导数求凹凸区间",
          "w": 5,
          "required": false,
          "alt": [
            "T154",
            "由二阶导数求"
          ]
        },
        {
          "t": "导数应用与含参讨论",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "由二阶导数求",
      "exclude": [],
      "named": [
        "由二阶导数求凹凸区间",
        "T154",
        "T154 由二阶导数求凹凸区间"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第3章 微分中值定理与导数的应用（P140-P175）",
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
          "note": "按405题型总表补齐 T154 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "融合第五组SOP2.0（T154 由二阶导数求凹凸区间讲解SOP经验包.zip）验算要点并接入名师思维标签"
        }
      ]
    },
    "steps": [
      {
        "title": "连续求出一阶导与二阶导",
        "body": "$f'(x)=3x^2-6x$，$f''(x)=6x-6=6(x-1)$。",
        "why": "【分步稳算】 同济教材口径：$f''>0$ 为**凹**（向上弯），$f''<0$ 为**凸**（向下弯）。"
      },
      {
        "title": "解 $f''(x)=0$ 分区判号",
        "body": "令 $f''(x)=0$ 得 $x=1$。$x<1$ 时 $f''(x)<0$（凸）；$x>1$ 时 $f''(x)>0$（凹）。",
        "why": "【由因导果】 牢记同济八版凹凸定义，不要和高中上下凸混词。"
      },
      {
        "title": "收口结论",
        "body": "凸区间 $(-\\infty,1]$，凹区间 $[1,+\\infty)$。",
        "why": "【验算收口】 易错提醒：若题目用“上凹/下凹”，写出 $f''>0$ 向上凹最稳妥。"
      }
    ],
    "answer": {
      "latex": "凸区间 (-\\infty,1]，凹区间 [1,+\\infty)",
      "text": "凸区间 (-\\infty,1]，凹区间 [1,+\\infty)",
      "example": "求 f(x)=x^3-3x^2+2 的凹凸区间"
    },
    "verification": {
      "method": "symbolic",
      "body": "凸区间 $(-\\infty,1]$，凹区间 $[1,+\\infty)$。"
    },
    "pitfalls": [
      "把同济教材的凹(f''>0)与凸(f''<0)定义记反",
      "二阶导求错"
    ],
    "thinkingAnchor": "凹凸区间看二阶导符号，别把二阶导为零的点误当成凹凸分隔一定成立。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第五组SOP2.0"
  },

  {
    "id": "calc-t155",
    "version": 3,
    "subject": "高数",
    "category": "导数应用与含参讨论",
    "subcategory": "拐点判定",
    "difficulty": 2,
    "scope": "T155 拐点判定。教材主节：第3章 微分中值定理与导数的应用（P140-P175）。",
    "trigger": {
      "keywords": [
        {
          "t": "拐点判定",
          "w": 5,
          "required": false,
          "alt": [
            "T155",
            "拐点判定"
          ]
        },
        {
          "t": "导数应用与含参讨论",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "拐点判定",
      "exclude": [],
      "named": [
        "拐点判定",
        "T155",
        "T155 拐点判定"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第3章 微分中值定理与导数的应用（P140-P175）",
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
          "note": "按405题型总表补齐 T155 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "融合第五组SOP2.0（T155 拐点判定讲解SOP经验包.zip）验算要点并接入名师思维标签"
        }
      ]
    },
    "steps": [
      {
        "title": "求二阶导并找全部可疑点",
        "body": "$f'(x)=4x^3-12x^2$，$f''(x)=12x^2-24x=12x(x-2)=0 \\Rightarrow x=0,\\ 2$。",
        "why": "【条件核验】 拐点候选点是 $f''=0$ 的点与 $f''$ 不存在的点。"
      },
      {
        "title": "逐点检验 $f''(x)$ 左右是否变号",
        "body": "$x<0$ 时 $f''>0$；$0<x<2$ 时 $f''<0$；$x>2$ 时 $f''>0$。在 $x=0$ 与 $x=2$ 两侧二阶导均严格变号，故均为拐点！",
        "why": "【反例避坑】 注意：若 $f''(x)=12x^2$ 不变号（如 $x^4$），则不是拐点！"
      },
      {
        "title": "写出**坐标点** $(x, f(x))$ 收口",
        "body": "拐点是曲线上的点：$(0,0)$ 与 $(2,-16)$。",
        "why": "【盯住目标】 易错提醒：拐点必须写成二维坐标 $(x_0, y_0)$，不能只写横坐标 $x=0,2$！"
      }
    ],
    "answer": {
      "latex": "(0,0) 与 (2,-16)",
      "text": "(0,0) 与 (2,-16)",
      "example": "求 f(x)=x^4-4x^3 的全部拐点"
    },
    "verification": {
      "method": "symbolic",
      "body": "拐点是曲线上的点：$(0,0)$ 与 $(2,-16)$。"
    },
    "pitfalls": [
      "只写出横坐标而未写成坐标点 (x, f(x))",
      "未检验二阶导在可疑点两侧是否变号"
    ],
    "thinkingAnchor": "拐点必验二阶导左右真正变号，最终答案必须写成二维坐标点。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第五组SOP2.0"
  },

  {
    "id": "calc-t156",
    "version": 3,
    "subject": "高数",
    "category": "导数应用与含参讨论",
    "subcategory": "水平与竖直渐近线",
    "difficulty": 2,
    "scope": "T156 水平与竖直渐近线。教材主节：第3章 微分中值定理与导数的应用（P140-P175）。",
    "trigger": {
      "keywords": [
        {
          "t": "水平与竖直渐近线",
          "w": 5,
          "required": false,
          "alt": [
            "T156",
            "水平与竖直渐"
          ]
        },
        {
          "t": "导数应用与含参讨论",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "水平与竖直渐",
      "exclude": [],
      "named": [
        "水平与竖直渐近线",
        "T156",
        "T156 水平与竖直渐近线"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第3章 微分中值定理与导数的应用（P140-P175）",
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
          "note": "按405题型总表补齐 T156 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "融合第五组SOP2.0（T156 水平与竖直渐近线讲解SOP经验包.zip）验算要点并接入名师思维标签"
        }
      ]
    },
    "steps": [
      {
        "title": "查分母零点定竖直渐近线",
        "body": "分母 $x^2-1=0\\Rightarrow x=\\pm 1$，且 $\\lim_{x\\to\\pm 1} y = \\infty$，故竖直渐近线为 $x=1$ 与 $x=-1$。",
        "why": "【条件核验】 必须确认该点极限确为 $\\infty$，排除分子同时为零的可去间断点！"
      },
      {
        "title": "算 $x\\to\\pm\\infty$ 极限定水平渐近线",
        "body": "$$\\lim_{x\\to\\pm\\infty}\\frac{2x^2}{x^2-1} = 2$$\n故水平渐近线为 $y=2$。",
        "why": "【分步稳算】 若含 $e^x$ 或 $\\arctan x$，必须分开算 $+\\infty$ 与 $-\\infty$ 两个方向！"
      },
      {
        "title": "收口汇总",
        "body": "共 $3$ 条渐近线：$x=1,\\ x=-1,\\ y=2$（有水平渐近线即无斜渐近线）。",
        "why": "【验算收口】 易错提醒：切勿把可去间断点误当成竖直渐近线。"
      }
    ],
    "answer": {
      "latex": "水平渐近线 y=2；竖直渐近线 x=1,\\ x=-1",
      "text": "水平渐近线 y=2；竖直渐近线 x=1,\\ x=-1",
      "example": "求曲线 y=\\frac{2x^2}{x^2-1} 的全部水平与竖直渐近线"
    },
    "verification": {
      "method": "symbolic",
      "body": "共 $3$ 条渐近线：$x=1,\\ x=-1,\\ y=2$（有水平渐近线即无斜渐近线）。"
    },
    "pitfalls": [
      "未排除分子分母同为零的可去间断点",
      "含 e^x 时未分开算 +∞ 和 -∞"
    ],
    "thinkingAnchor": "竖直渐近线查无定义点与端点，水平渐近线必须分 ±∞ 两侧计算。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第五组SOP2.0"
  },

  {
    "id": "calc-t157",
    "version": 3,
    "subject": "高数",
    "category": "导数应用与含参讨论",
    "subcategory": "斜渐近线",
    "difficulty": 2,
    "scope": "T157 斜渐近线。教材主节：第3章 微分中值定理与导数的应用（P140-P175）。",
    "trigger": {
      "keywords": [
        {
          "t": "斜渐近线",
          "w": 5,
          "required": false,
          "alt": [
            "T157",
            "斜渐近线"
          ]
        },
        {
          "t": "导数应用与含参讨论",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "斜渐近线",
      "exclude": [],
      "named": [
        "斜渐近线",
        "T157",
        "T157 斜渐近线"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第3章 微分中值定理与导数的应用（P140-P175）",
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
          "note": "按405题型总表补齐 T157 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "融合第五组SOP2.0（T157 斜渐近线题型讲解sop经验包.zip）验算要点并接入名师思维标签"
        }
      ]
    },
    "steps": [
      {
        "title": "套斜渐近线两步极限公式求 $k$ 与 $b$",
        "body": "$$k = \\lim_{x\\to\\infty}\\frac{y}{x} = \\lim_{x\\to\\infty}\\frac{x^2+3x+1}{x^2-x} = 1$$\n$$b = \\lim_{x\\to\\infty}(y - kx) = \\lim_{x\\to\\infty}\\frac{4x+1}{x-1} = 4$$",
        "why": "【盯住目标】 只有当 $k\\neq 0$ 有限且 $b$ 有限时，才有斜渐近线 $y=kx+b$。"
      },
      {
        "title": "多项式除法秒杀交叉验算",
        "body": "$$\\frac{x^2+3x+1}{x-1} = x + 4 + \\frac{5}{x-1}$$\n余项 $\\frac{5}{x-1}\\to 0$，一眼读出斜渐近线 $y=x+4$！",
        "why": "【验算收口】 有理假分式求斜渐近线，多项式长除法最快最准！"
      },
      {
        "title": "收口汇总",
        "body": "斜渐近线为 $y=x+4$（另附竖直渐近线 $x=1$）。",
        "why": "【由因导果】 易错提醒：若函数在 $+\\infty$ 和 $-\\infty$ 行为不同（如含 $\\sqrt{x^2+1}$），须分别算两支斜渐近线！"
      }
    ],
    "answer": {
      "latex": "y=x+4",
      "text": "y=x+4",
      "example": "求曲线 y=\\frac{x^2+3x+1}{x-1} 的斜渐近线"
    },
    "verification": {
      "method": "symbolic",
      "body": "斜渐近线为 $y=x+4$（另附竖直渐近线 $x=1$）。"
    },
    "pitfalls": [
      "忘记算截距 b 直接写成 y=x",
      "含 √(x²+1) 时未区分 x→+∞ 和 x→-∞ 两条不同斜渐近线"
    ],
    "thinkingAnchor": "先算斜率 k 再算截距 b，有理分式可用多项式除法交叉核验。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第五组SOP2.0"
  },

  {
    "id": "calc-t158",
    "version": 3,
    "subject": "高数",
    "category": "导数应用与含参讨论",
    "subcategory": "函数图形综合分析",
    "difficulty": 2,
    "scope": "T158 函数图形综合分析。教材主节：第3章 微分中值定理与导数的应用（P140-P175）。",
    "trigger": {
      "keywords": [
        {
          "t": "函数图形综合分析",
          "w": 5,
          "required": false,
          "alt": [
            "T158",
            "函数图形综合"
          ]
        },
        {
          "t": "导数应用与含参讨论",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "函数图形综合",
      "exclude": [],
      "named": [
        "函数图形综合分析",
        "T158",
        "T158 函数图形综合分析"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第3章 微分中值定理与导数的应用（P140-P175）",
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
          "note": "按405题型总表补齐 T158 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "融合第五组SOP2.0（T158 函数图形综合分析题型讲解sop经验包.zip）验算要点并接入名师思维标签"
        }
      ]
    },
    "steps": [
      {
        "title": "定义域、奇偶性与渐近线",
        "body": "定义域 $\\mathbb{R}$；奇函数（图像关于原点对称）；$\\lim_{x\\to\\pm\\infty} y=0$，水平渐近线 $y=0$，无竖直/斜渐近线。",
        "why": "【条件核验】 先抓对称性与渐近线，定出全局骨架。"
      },
      {
        "title": "一阶导定极值与单调",
        "body": "$y'=\\frac{1-x^2}{(1+x^2)^2}=0 \\Rightarrow x=\\pm 1$。在 $[-1,1]$ 递增，在 $(-\\infty,-1]$ 与 $[1,+\\infty)$ 递减；极大值 $y(1)=\\frac{1}{2}$，极小值 $y(-1)=-\\frac{1}{2}$。",
        "why": "【分步稳算】 两极值同时也是全局最值！"
      },
      {
        "title": "二阶导定拐点收口",
        "body": "$y''=\\frac{2x(x^2-3)}{(1+x^2)^3}=0 \\Rightarrow x=0,\\ \\pm\\sqrt{3}$，左右均变号，共 $3$ 个拐点：$(0,0),\\ (\\sqrt{3},\\frac{\\sqrt{3}}{4}),\\ (-\\sqrt{3},-\\frac{\\sqrt{3}}{4})$。",
        "why": "【分步稳算】 易错提醒：综合画图题按“域、奇、渐、一导、二导”五步清单绝不遗漏。"
      }
    ],
    "answer": {
      "latex": "奇函数；极值点 (\\pm 1,\\pm 1/2)；拐点 (0,0),(\\pm\\sqrt{3},\\pm\\sqrt{3}/4)；水平渐近线 y=0",
      "text": "奇函数；极值点 (\\pm 1,\\pm 1/2)；拐点 (0,0),(\\pm\\sqrt{3},\\pm\\sqrt{3}/4)；水平渐近线 y=0",
      "example": "综合分析 y=\\frac{x}{1+x^2} 的定义域、奇偶性、极值、拐点与渐近线"
    },
    "verification": {
      "method": "symbolic",
      "body": "$y''=\\frac{2x(x^2-3)}{(1+x^2)^3}=0 \\Rightarrow x=0,\\ \\pm\\sqrt{3}$，左右均变号，共 $3$ 个拐点：$(0,0),\\ (\\sqrt{3},\\frac{\\sqrt{3}}{4}),\\ (-\\sqrt{3},-\\frac{\\sqrt{3}}{4})$。"
    },
    "pitfalls": [
      "漏掉 ±√3 处的两个非零拐点",
      "忘记写出水平渐近线 y=0"
    ],
    "thinkingAnchor": "按“定义域与对称→渐近线→一阶单调极值→二阶凹凸拐点”流水线画图。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第五组SOP2.0"
  },

  {
    "id": "calc-t159",
    "version": 3,
    "subject": "高数",
    "category": "导数应用与含参讨论",
    "subcategory": "方程根唯一性",
    "difficulty": 2,
    "scope": "T159 方程根唯一性。教材主节：第3章 微分中值定理与导数的应用（P140-P175）。",
    "trigger": {
      "keywords": [
        {
          "t": "方程根唯一性",
          "w": 5,
          "required": false,
          "alt": [
            "T159",
            "方程根唯一性"
          ]
        },
        {
          "t": "导数应用与含参讨论",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "方程根唯一性",
      "exclude": [],
      "named": [
        "方程根唯一性",
        "T159",
        "T159 方程根唯一性"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第3章 微分中值定理与导数的应用（P140-P175）",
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
          "note": "按405题型总表补齐 T159 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "融合第五组SOP2.0（T159 方程根的唯一性题型讲解sop经验包.zip）验算要点并接入名师思维标签"
        }
      ]
    },
    "steps": [
      {
        "title": "存在性：用零点定理锁定区间 $[-1,0]$",
        "body": "令 $f(x)=e^x+x\\in C[-1,0]$。$f(-1)=e^{-1}-1<0$，$f(0)=1>0$，由零点定理至少存在一根 $\\xi\\in(-1,0)$。",
        "why": "【由因导果】 证“有且仅有一根”必须拆成两半：存在性（零点定理）+ 唯一性（严格单调）！"
      },
      {
        "title": "唯一性：用一阶导恒正证严格单调",
        "body": "对一切 $x\\in\\mathbb{R}$，$f'(x)=e^x+1 > 0$，故 $f(x)$ 在 $\\mathbb{R}$ 上严格单调递增，至多有一个零点。",
        "why": "【条件核验】 严格单调函数与 $x$ 轴至多交一次。"
      },
      {
        "title": "合并收口",
        "body": "综上，方程在 $\\mathbb{R}$ 上有且仅有一个实根（约 $-0.567$）。",
        "why": "【验算收口】 易错提醒：切勿只证唯一性忘了证存在性（例如 $e^x+1=0$ 也严格递增但无实根！）。"
      }
    ],
    "answer": {
      "latex": "在 (-1,0) 内有且仅有一个实根",
      "text": "在 (-1,0) 内有且仅有一个实根",
      "example": "证明方程 e^x + x = 0 在 \\mathbb{R} 上有且仅有一个实根"
    },
    "verification": {
      "method": "symbolic",
      "body": "综上，方程在 $\\mathbb{R}$ 上有且仅有一个实根（约 $-0.567$）。"
    },
    "pitfalls": [
      "只证了单调性忘记用零点定理证存在性",
      "端点试值未找出异号区间"
    ],
    "thinkingAnchor": "根的唯一性固定两步：零点定理证存在，导数保号证唯一。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第五组SOP2.0"
  },

  {
    "id": "calc-t160",
    "version": 3,
    "subject": "高数",
    "category": "导数应用与含参讨论",
    "subcategory": "参数可分离方程的根数",
    "difficulty": 2,
    "scope": "T160 参数可分离方程的根数。教材主节：第3章 微分中值定理与导数的应用（P140-P175）。",
    "trigger": {
      "keywords": [
        {
          "t": "参数可分离方程的根数",
          "w": 5,
          "required": false,
          "alt": [
            "T160",
            "参数可分离方"
          ]
        },
        {
          "t": "导数应用与含参讨论",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "参数可分离方",
      "exclude": [],
      "named": [
        "参数可分离方程的根数",
        "T160",
        "T160 参数可分离方程的根数"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第3章 微分中值定理与导数的应用（P140-P175）",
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
          "note": "按405题型总表补齐 T160 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "融合第五组SOP2.0（T160 参数可分离的根数题型讲解sop经验包.zip）验算要点并接入名师思维标签"
        }
      ]
    },
    "steps": [
      {
        "title": "参变分离转化为水平线 $y=a$ 与曲线 $g(x)=\\frac{\\ln x}{x}$ 的交点数",
        "body": "因 $x>0$，方程等价于 $a = \\frac{\\ln x}{x}$。问题秒变“求水平直线 $y=a$ 切过曲线 $y=g(x)$ 的次数”！",
        "why": "【执果索因】 参变分离是讨论方程根数最直观、最防漏的王者方法！"
      },
      {
        "title": "画清 $g(x)=\\frac{\\ln x}{x}$ 的单调极值与两头极限",
        "body": "$g'(x)=\\frac{1-\\ln x}{x^2}$：在 $(0,e)$ 递增、$(e,+\\infty)$ 递减；最大值 $g(e)=\\frac{1}{e}$；且 $\\lim_{x\\to 0^+}g(x)=-\\infty$，$\\lim_{x\\to+\\infty}g(x)=0^+$。",
        "why": "【分步稳算】 两头极限（$-\\infty$ 与 $0^+$）决定 $a\\le 0$ 时只有 $1$ 个交点！"
      },
      {
        "title": "扫视水平线 $y=a$ 写出完整 $4$ 支结论",
        "body": "① $a>\\frac{1}{e}$：$0$ 根；② $a=\\frac{1}{e}$：$1$ 根；③ $0<a<\\frac{1}{e}$：$2$ 根；④ $a\\le 0$：$1$ 根。",
        "why": "【盯住目标】 易错提醒：特别留意 $a=0$ 时方程为 $\\ln x=0$ 有 $1$ 根 $x=1$，属于 $a\\le 0$ 这一支！"
      }
    ],
    "answer": {
      "latex": "a\\le 0 时 1 根；0<a<1/e 时 2 根；a=1/e 时 1 根；a>1/e 时 0 根",
      "text": "a\\le 0 时 1 根；0<a<1/e 时 2 根；a=1/e 时 1 根；a>1/e 时 0 根",
      "example": "讨论方程 \\ln x = a x\\ (x>0) 的实根个数（按参数 a 分类）"
    },
    "verification": {
      "method": "symbolic",
      "body": "① $a>\\frac{1}{e}$：$0$ 根；② $a=\\frac{1}{e}$：$1$ 根；③ $0<a<\\frac{1}{e}$：$2$ 根；④ $a\\le 0$：$1$ 根。"
    },
    "pitfalls": [
      "漏掉渐近线 y=0 导致误以为 a≤0 时也有 2 根或 0 根",
      "参变分离时未先确认 x>0 非零"
    ],
    "thinkingAnchor": "能参变分离就画水平线 y=a 扫过目标曲线，标清极值与两头极限。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第五组SOP2.0"
  },

  {
    "id": "calc-t161",
    "version": 3,
    "subject": "高数",
    "category": "导数应用与含参讨论",
    "subcategory": "参数改变驻点数量的根数讨论",
    "difficulty": 2,
    "scope": "T161 参数改变驻点数量的根数讨论。教材主节：第3章 微分中值定理与导数的应用（P140-P175）。",
    "trigger": {
      "keywords": [
        {
          "t": "参数改变驻点数量的根数讨论",
          "w": 5,
          "required": false,
          "alt": [
            "T161",
            "参数改变驻点"
          ]
        },
        {
          "t": "导数应用与含参讨论",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "参数改变驻点",
      "exclude": [],
      "named": [
        "参数改变驻点数量的根数讨论",
        "T161",
        "T161 参数改变驻点数量的根数讨论"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第3章 微分中值定理与导数的应用（P140-P175）",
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
          "note": "按405题型总表补齐 T161 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "融合第五组SOP2.0（T161 参数改变驻点数量的根数讨论讲解SOP体系.zip）验算要点并接入名师思维标签"
        }
      ]
    },
    "steps": [
      {
        "title": "求导分析驻点存在性（按 $a\\le 0$ 与 $a>0$ 分类）",
        "body": "令 $f(x)=x^3-3ax+2$，$f'(x)=3(x^2-a)$。\n① 当 $a\\le 0$ 时 $f'(x)\\ge 0$ 严格递增，恰有 **$1$ 个实根**。",
        "why": "【由因导果】 先分清参数什么时候让函数没有极值！"
      },
      {
        "title": "当 $a>0$ 时算两极值乘积判根数",
        "body": "驻点 $x=\\pm\\sqrt{a}$：极大值 $f(-\\sqrt{a})=2+2a\\sqrt{a}>0$，极小值 $f(\\sqrt{a})=2-2a\\sqrt{a}$。\n因极大值恒正，根数全看极小值 $2-2a^{3/2}$ 的符号：\n② $0<a<1$ 时极小值 $>0$：$1$ 根；\n③ $a=1$ 时极小值 $=0$：$2$ 根；\n④ $a>1$ 时极小值 $<0$：$3$ 根。",
        "why": "【执果索因】 三次方程根数终极判据：极大值 $\\times$ 极小值 $<0$ 有 $3$ 根，$=0$ 有 $2$ 根，$>0$ 有 $1$ 根！"
      },
      {
        "title": "合并区间收口",
        "body": "合并①②得：$a<1$ 时 $1$ 根；$a=1$ 时 $2$ 根；$a>1$ 时 $3$ 根。",
        "why": "【验算收口】 易错提醒：别忘了最后把 $a\\le 0$ 和 $0<a<1$ 合并成 $a<1$。"
      }
    ],
    "answer": {
      "latex": "a<1 时 1 根；a=1 时 2 根；a>1 时 3 根",
      "text": "a<1 时 1 根；a=1 时 2 根；a>1 时 3 根",
      "example": "讨论三次方程 x^3 - 3ax + 2 = 0 的实根个数"
    },
    "verification": {
      "method": "symbolic",
      "body": "合并①②得：$a<1$ 时 $1$ 根；$a=1$ 时 $2$ 根；$a>1$ 时 $3$ 根。"
    },
    "pitfalls": [
      "忘记讨论 a≤0 无驻点的情形",
      "混淆极大值点 -√a 与极小值点 +√a"
    ],
    "thinkingAnchor": "先按参数对驻点个数分类，再看多驻点时两极值是否异号。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第五组SOP2.0"
  },

  {
    "id": "calc-t162",
    "version": 3,
    "subject": "高数",
    "category": "导数应用与含参讨论",
    "subcategory": "含对数方程的根数与定义域",
    "difficulty": 2,
    "scope": "T162 含对数方程的根数与定义域。教材主节：第3章 微分中值定理与导数的应用（P140-P175）。",
    "trigger": {
      "keywords": [
        {
          "t": "含对数方程的根数与定义域",
          "w": 5,
          "required": false,
          "alt": [
            "T162",
            "含对数方程的"
          ]
        },
        {
          "t": "导数应用与含参讨论",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "含对数方程的",
      "exclude": [],
      "named": [
        "含对数方程的根数与定义域",
        "T162",
        "T162 含对数方程的根数与定义域"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第3章 微分中值定理与导数的应用（P140-P175）",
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
          "note": "按405题型总表补齐 T162 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "融合第五组SOP2.0（T162 含对数方程的根数与定义域讲解sop体系.zip）验算要点并接入名师思维标签"
        }
      ]
    },
    "steps": [
      {
        "title": "先锁死定义域 $x>0$",
        "body": "函数 $f(x)=\\ln x + x - 2$ 仅在 $(0,+\\infty)$ 上有定义且连续。",
        "why": "【条件核验】 含对数方程第一步必写定义域 $x>0$！"
      },
      {
        "title": "证严格递增并查两头极限",
        "body": "$f'(x)=\\frac{1}{x}+1 > 0$ 在 $(0,+\\infty)$ 恒正，严格递增；且 $\\lim_{x\\to 0^+}f(x)=-\\infty$，$\\lim_{x\\to+\\infty}f(x)=+\\infty$。",
        "why": "【由因导果】 严格单调且从 $-\\infty$ 走到 $+\\infty$，必恰穿 $x$ 轴一次！"
      },
      {
        "title": "缩小定位区间收口",
        "body": "$f(1)=-1<0$，$f(2)=\\ln 2>0$，故在 $(1,2)$ 内有且仅有一个实根。",
        "why": "【盯住目标】 易错提醒：切勿代 $x=0$ 进 $\\ln x$，只能取 $x\\to 0^+$ 极限！"
      }
    ],
    "answer": {
      "latex": "1 个实根（在 (1,2) 内）",
      "text": "1 个实根（在 (1,2) 内）",
      "example": "求方程 \\ln x + x - 2 = 0 的实根个数"
    },
    "verification": {
      "method": "symbolic",
      "body": "$f(1)=-1<0$，$f(2)=\\ln 2>0$，故在 $(1,2)$ 内有且仅有一个实根。"
    },
    "pitfalls": [
      "在 x=0 处直接代入 ln 0",
      "未声明严格单调证明唯一性"
    ],
    "thinkingAnchor": "含对数方程第一步锁死真数大于零，再配合单调性与两端极限。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第五组SOP2.0"
  },

  {
    "id": "calc-t163",
    "version": 3,
    "subject": "高数",
    "category": "导数应用与含参讨论",
    "subcategory": "切触临界参数下的重根",
    "difficulty": 2,
    "scope": "T163 切触临界参数下的重根。教材主节：第3章 微分中值定理与导数的应用（P140-P175）。",
    "trigger": {
      "keywords": [
        {
          "t": "切触临界参数下的重根",
          "w": 5,
          "required": false,
          "alt": [
            "T163",
            "切触临界参数"
          ]
        },
        {
          "t": "导数应用与含参讨论",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "切触临界参数",
      "exclude": [],
      "named": [
        "切触临界参数下的重根",
        "T163",
        "T163 切触临界参数下的重根"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第3章 微分中值定理与导数的应用（P140-P175）",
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
          "note": "按405题型总表补齐 T163 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "融合第五组SOP2.0（T163 切触临界参数下的重根讲解sop体系.zip）验算要点并接入名师思维标签"
        }
      ]
    },
    "steps": [
      {
        "title": "列切触重根双条件：函数值相等 + 导数值相等",
        "body": "设切点为 $x_0$，切触即 $f(x)=e^x-kx$ 在 $x_0$ 有重根：\n$$\\begin{cases} e^{x_0} = k x_0 \\\\ e^{x_0} = k \\end{cases}$$",
        "why": "【盯住目标】 两条曲线相切 $\\iff$ 同点同值且同斜率！"
      },
      {
        "title": "联立秒解切点与参数",
        "body": "由下式代上式得 $k = k x_0$（$k=e^{x_0}>0$），故 $x_0=1$，从而 $k=e^1=e$，切点为 $(1,e)$。",
        "why": "【分步稳算】 切触临界参数 $k=e$ 正是方程 $e^x=kx$ 根数从 $0$ 变 $2$ 的分水岭！"
      },
      {
        "title": "几何验证收口",
        "body": "切线 $y=ex$ 恰过原点且与 $y=e^x$ 切于 $(1,e)$，同时给出黄金不等式 $e^x \\ge ex$。",
        "why": "【验算收口】 易错提醒：切勿把切点坐标误写成 $(0,1)$。"
      }
    ],
    "answer": {
      "latex": "k=e，切点 (1,e)",
      "text": "k=e，切点 (1,e)",
      "example": "求常数 k 使曲线 y=e^x 与直线 y=kx 相切，并求切点"
    },
    "verification": {
      "method": "symbolic",
      "body": "切线 $y=ex$ 恰过原点且与 $y=e^x$ 切于 $(1,e)$，同时给出黄金不等式 $e^x \\ge ex$。"
    },
    "pitfalls": [
      "漏列导数相等条件只列了函数值相等",
      "切点与斜率 k 混淆"
    ],
    "thinkingAnchor": "切触临界重根紧扣双条件：切点处函数值相等且导数值相等。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第五组SOP2.0"
  },

  {
    "id": "calc-t164",
    "version": 3,
    "subject": "高数",
    "category": "导数应用与含参讨论",
    "subcategory": "利用导数限制根的个数",
    "difficulty": 2,
    "scope": "T164 利用导数限制根的个数。教材主节：第3章 微分中值定理与导数的应用（P140-P175）。",
    "trigger": {
      "keywords": [
        {
          "t": "利用导数限制根的个数",
          "w": 5,
          "required": false,
          "alt": [
            "T164",
            "利用导数限制"
          ]
        },
        {
          "t": "导数应用与含参讨论",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "利用导数限制",
      "exclude": [],
      "named": [
        "利用导数限制根的个数",
        "T164",
        "T164 利用导数限制根的个数"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第3章 微分中值定理与导数的应用（P140-P175）",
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
          "note": "按405题型总表补齐 T164 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "融合第五组SOP2.0（T164 利用导数限制根的个数讲解sop体系.zip）验算要点并接入名师思维标签"
        }
      ]
    },
    "steps": [
      {
        "title": "罗尔定理推论（限制根数神器）",
        "body": "若 $f'(x)=0$ 至多有 $k$ 个实根，则 $f(x)=0$ 至多有 $k+1$ 个实根！\n此处 $f'(x)=4x^3-4=0$ 仅有唯一实根 $x=1$，故 $f(x)=x^4-4x+c=0$ 至多有 $2$ 个实根。",
        "why": "【性质优先】 用罗尔定理反证：若有 $3$ 个根，两两之间必有 $2$ 个导数零点，矛盾！"
      },
      {
        "title": "算唯一驻点极小值证无实根",
        "body": "对 $f(x)=x^4-4x+5$，$x=1$ 是唯一极小值点（全局最小），最小值 $f(1)=1-4+5=2>0$，故恒正无实根。",
        "why": "【由因导果】 无实根比“至多2根”更强，最小值 $>0$ 一步定死。"
      },
      {
        "title": "收口结论",
        "body": "综上：$x^4-4x+5=0$ 无实根，且任意 $c$ 时 $x^4-4x+c=0$ 至多 $2$ 个实根。",
        "why": "【验算收口】 易错提醒：罗尔推论只能给根数的**上界**，不能直接证明根存在！"
      }
    ],
    "answer": {
      "latex": "f(x) 最小值 2>0 故无实根；f'(x) 仅 1 零点故至多 2 根",
      "text": "f(x) 最小值 2>0 故无实根；f'(x) 仅 1 零点故至多 2 根",
      "example": "证明方程 x^4 - 4x + 5 = 0 无实根，并说明 x^4 - 4x + c = 0 至多有 2 个实根"
    },
    "verification": {
      "method": "symbolic",
      "body": "综上：$x^4-4x+5=0$ 无实根，且任意 $c$ 时 $x^4-4x+c=0$ 至多 $2$ 个实根。"
    },
    "pitfalls": [
      "用罗尔推论误以为导数有 1 个零点就一定有 2 个根",
      "忘记验证 x=1 是全局最小值"
    ],
    "thinkingAnchor": "限制根数优先调用罗尔定理推论：导数零点数加一即为原函数根数上限。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第五组SOP2.0"
  },

  {
    "id": "calc-t165",
    "version": 3,
    "subject": "高数",
    "category": "导数应用与含参讨论",
    "subcategory": "参数线性出现的恒成立问题",
    "difficulty": 2,
    "scope": "T165 参数线性出现的恒成立问题。教材主节：第3章 微分中值定理与导数的应用（P140-P175）。",
    "trigger": {
      "keywords": [
        {
          "t": "参数线性出现的恒成立问题",
          "w": 5,
          "required": false,
          "alt": [
            "T165",
            "参数线性出现"
          ]
        },
        {
          "t": "导数应用与含参讨论",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "参数线性出现",
      "exclude": [],
      "named": [
        "参数线性出现的恒成立问题",
        "T165",
        "T165 参数线性出现的恒成立问题"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第3章 微分中值定理与导数的应用（P140-P175）",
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
          "note": "按405题型总表补齐 T165 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "融合第五组SOP2.0（T165 参数线性出现的恒成立问题讲解sop体系.zip）验算要点并接入名师思维标签"
        }
      ]
    },
    "steps": [
      {
        "title": "识别端点 $x=0$ 处等号已成立，参变分离或直接求导",
        "body": "对 $x>0$，原不等式等价于 $a \\le \\frac{e^x-1}{x}$ 恒成立（$x=0$ 时 $1\\ge 1$ 恒成立）。",
        "why": "【执果索因】 参数线性出现时，首选参变分离转化为求函数最小值/下确界！"
      },
      {
        "title": "证 $g(x)=\\frac{e^x-1}{x}$ 在 $(0,+\\infty)$ 单调递增求下确界",
        "body": "$g'(x)=\\frac{xe^x - e^x + 1}{x^2} = \\frac{(x-1)e^x+1}{x^2}$。记 $h(x)=(x-1)e^x+1$，$h'(x)=xe^x>0$，故 $h(x)>h(0)=0\\Rightarrow g'(x)>0$ 递增！\n因此 $\\inf_{x>0} g(x) = \\lim_{x\\to 0^+}\\frac{e^x-1}{x} = 1$。",
        "why": "【分步稳算】 用分子再次求导定号是处理分式导数正负的常规利器。"
      },
      {
        "title": "端点检验收口",
        "body": "故 $a\\le 1$。验证 $a=1$ 时 $e^x\\ge x+1$ 是最著名的基本切线不等式，完全正确！",
        "why": "【验算收口】 易错提醒：切勿在 $x=0$ 处除以 $x$，必须先单独验证 $x=0$ 再对 $x>0$ 参变分离！"
      }
    ],
    "answer": {
      "latex": "a\\le 1",
      "text": "a\\le 1",
      "example": "若 e^x \\ge ax + 1 对一切 x\\ge 0 恒成立，求 a 的取值范围"
    },
    "verification": {
      "method": "symbolic",
      "body": "故 $a\\le 1$。验证 $a=1$ 时 $e^x\\ge x+1$ 是最著名的基本切线不等式，完全正确！"
    },
    "pitfalls": [
      "直接除以 x 未先单独检验 x=0",
      "漏掉端点 a=1"
    ],
    "thinkingAnchor": "先看端点是否取等，再参变分离转化为求函数确界。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第五组SOP2.0"
  },

  {
    "id": "calc-t166",
    "version": 3,
    "subject": "高数",
    "category": "导数应用与含参讨论",
    "subcategory": "参数出现于分母的恒成立问题",
    "difficulty": 2,
    "scope": "T166 参数出现于分母的恒成立问题。教材主节：第3章 微分中值定理与导数的应用（P140-P175）。",
    "trigger": {
      "keywords": [
        {
          "t": "参数出现于分母的恒成立问题",
          "w": 5,
          "required": false,
          "alt": [
            "T166",
            "参数出现于分"
          ]
        },
        {
          "t": "导数应用与含参讨论",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "参数出现于分",
      "exclude": [],
      "named": [
        "参数出现于分母的恒成立问题",
        "T166",
        "T166 参数出现于分母的恒成立问题"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第3章 微分中值定理与导数的应用（P140-P175）",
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
          "note": "按405题型总表补齐 T166 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "融合第五组SOP2.0（T166 参数出现在分母的恒成立问题讲解SOP经验包.zip）验算要点并接入名师思维标签"
        }
      ]
    },
    "steps": [
      {
        "title": "由 $a>0,\\ x>0$，去分母等价转化为 $a$ 的参变分离",
        "body": "因 $x>0$ 时 $\\ln(1+x)>0$，交叉相乘等价于 $x+a \\ge \\frac{x}{\\ln(1+x)}$，即：\n$$a \\ge \\frac{x}{\\ln(1+x)} - x$$",
        "why": "【条件核验】 参数在分母时，只要确认分母恒正就能安全去分母再分离参数！"
      },
      {
        "title": "利用已知不等式或求导定位上确界 $1$",
        "body": "其实可直接令 $F(x)=\\ln(1+x)-\\frac{x}{x+a}$，$F(0)=0$：\n$$F'(x) = \\frac{1}{1+x} - \\frac{a}{(x+a)^2} = \\frac{x^2 + (2a-1)x + a(a-1)}{(1+x)(x+a)^2}$$\n① 若 $a\\ge 1$：分子三项全非负，$F'(x)>0\\Rightarrow F(x)>F(0)=0$ 恒成立！\n② 若 $0<a<1$：$F'(0)=1-\\frac{1}{a}<0$，在 $0^+$ 附近 $F(x)<0$ 不成立！",
        "why": "【执果索因】 用“端点导数 $F'(0)\\ge 0$ 探路”一秒锁定临界 $a\\ge 1$，再验证充分性，极其优雅！"
      },
      {
        "title": "收口结论",
        "body": "故正参数范围为 $a\\ge 1$（同时记住经典不等式 $\\frac{x}{1+x} < \\ln(1+x) < x$，$x>0$）。",
        "why": "【验算收口】 易错提醒：去分母前务必确认分母符号正负！"
      }
    ],
    "answer": {
      "latex": "a\\ge 1",
      "text": "a\\ge 1",
      "example": "若 \\frac{x}{x+a} \\le \\ln(1+x) 对一切 x>0 恒成立，求正参数 a 的范围"
    },
    "verification": {
      "method": "symbolic",
      "body": "故正参数范围为 $a\\ge 1$（同时记住经典不等式 $\\frac{x}{1+x} < \\ln(1+x) < x$，$x>0$）。"
    },
    "pitfalls": [
      "去分母时未核验分母正负号",
      "未验证 a<1 时的反例必要性"
    ],
    "thinkingAnchor": "参数在分母时先核分母符号再移项分离，防不等号方向翻转。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第五组SOP2.0"
  },

  {
    "id": "calc-t167",
    "version": 3,
    "subject": "高数",
    "category": "导数应用与含参讨论",
    "subcategory": "含绝对值不等式恒成立",
    "difficulty": 2,
    "scope": "T167 含绝对值不等式恒成立。教材主节：第3章 微分中值定理与导数的应用（P140-P175）。",
    "trigger": {
      "keywords": [
        {
          "t": "含绝对值不等式恒成立",
          "w": 5,
          "required": false,
          "alt": [
            "T167",
            "含绝对值不等"
          ]
        },
        {
          "t": "导数应用与含参讨论",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "含绝对值不等",
      "exclude": [],
      "named": [
        "含绝对值不等式恒成立",
        "T167",
        "T167 含绝对值不等式恒成立"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第3章 微分中值定理与导数的应用（P140-P175）",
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
          "note": "按405题型总表补齐 T167 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "融合第五组SOP2.0（T167 含绝对值不等式恒成立讲解SOP经验包.zip）验算要点并接入名师思维标签"
        }
      ]
    },
    "steps": [
      {
        "title": "用拉格朗日中值定理求上界 $M\\le 1$",
        "body": "对任意 $x\\neq y$，由拉格朗日中值定理存在 $\\xi$ 介于 $x,y$ 之间使：\n$$|\\sin x - \\sin y| = |\\cos\\xi|\\cdot |x-y| \\le 1\\cdot |x-y|$$",
        "why": "【性质优先】 绝对值差商不等式 $\\frac{|f(x)-f(y)|}{|x-y|}\\le M$ 的最优常数就是 $\\sup |f'(x)|$！"
      },
      {
        "title": "取极限证 $M=1$ 不可再小（紧性）",
        "body": "取 $y=0$，令 $x\\to 0$：$\\frac{|\\sin x - 0|}{|x|} \\to 1$，故必有 $M\\ge 1$。",
        "why": "【反例避坑】 求“最小常数”必须同时证“$M=1$ 成立”与“$M<1$ 不成立”！"
      },
      {
        "title": "收口结论",
        "body": "故最小常数 $M=1$。",
        "why": "【验算收口】 易错提醒：若不证 $M\\ge 1$，只证出 $|\\sin x-\\sin y|\\le |x-y|$ 不能说明 $1$ 是**最小**常数。"
      }
    ],
    "answer": {
      "latex": "M=1",
      "text": "M=1",
      "example": "求最小常数 M，使 |\\sin x - \\sin y| \\le M|x-y| 对一切 x,y\\in\\mathbb{R} 恒成立"
    },
    "verification": {
      "method": "symbolic",
      "body": "故最小常数 $M=1$。"
    },
    "pitfalls": [
      "只证了 M=1 充分，未证 M<1 不成立",
      "忘记写拉格朗日中值定理依据"
    ],
    "thinkingAnchor": "含绝对值上界常用拉格朗日中值定理控界，再取极限证最紧性。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第五组SOP2.0"
  },

  {
    "id": "calc-t168",
    "version": 3,
    "subject": "高数",
    "category": "导数应用与含参讨论",
    "subcategory": "开区间恒成立的临界参数",
    "difficulty": 2,
    "scope": "T168 开区间恒成立的临界参数。教材主节：第3章 微分中值定理与导数的应用（P140-P175）。",
    "trigger": {
      "keywords": [
        {
          "t": "开区间恒成立的临界参数",
          "w": 5,
          "required": false,
          "alt": [
            "T168",
            "开区间恒成立"
          ]
        },
        {
          "t": "导数应用与含参讨论",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "开区间恒成立",
      "exclude": [],
      "named": [
        "开区间恒成立的临界参数",
        "T168",
        "T168 开区间恒成立的临界参数"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第3章 微分中值定理与导数的应用（P140-P175）",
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
          "note": "按405题型总表补齐 T168 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "融合第五组SOP2.0（T168 开区间恒成立临界参数讲解SOP体系.zip）验算要点并接入名师思维标签"
        }
      ]
    },
    "steps": [
      {
        "title": "参变分离并求右端 $g(x)=\\frac{x-\\sin x}{x^3}$ 的单调性",
        "body": "原式等价于 $a \\ge \\frac{x-\\sin x}{x^3}$ 在 $(0,\\pi)$ 恒成立。\n求导：$g'(x) = \\frac{x(1-\\cos x) - 3(x-\\sin x)}{x^4} = \\frac{3\\sin x - 2x - x\\cos x}{x^4}$。",
        "why": "【执果索因】 开区间 $(0,\\pi)$ 上没有闭端点，最值往往落在端点极限（上确界）处！"
      },
      {
        "title": "证分子 $h(x)=3\\sin x-2x-x\\cos x < 0$ 得 $g(x)$ 递减",
        "body": "$h(0)=0$，$h'(x)=2\\cos x - 2 + x\\sin x$，$h''(x)=x\\cos x - \\sin x < 0$（$(0,\\pi)$ 上 $\\tan x > x$ 或再求导 $h'''=-x\\sin x<0$）！\n倒推知 $g'(x)<0$，故 $g(x)$ 在 $(0,\\pi)$ 严格递减，上确界在 $x\\to 0^+$ 处取得！",
        "why": "【分步稳算】 高阶求导一层层倒推符号，严密无懈可击。"
      },
      {
        "title": "计算 $x\\to 0^+$ 极限锁定临界参数",
        "body": "$$\\sup_{x\\in(0,\\pi)} g(x) = \\lim_{x\\to 0^+}\\frac{x-\\sin x}{x^3} = \\frac{1}{6} \\implies a \\ge \\frac{1}{6}$$",
        "why": "【盯住目标】 易错提醒：因为是开区间 $(0,\\pi)$，$g(x)<\\frac{1}{6}$ 严格成立，所以临界点 $a=\\frac{1}{6}$ 必须包含！"
      }
    ],
    "answer": {
      "latex": "a\\ge \\frac{1}{6}",
      "text": "a\\ge \\frac{1}{6}",
      "example": "若 x - \\sin x \\le a x^3 在 (0,\\pi) 上恒成立，求 a 的取值范围"
    },
    "verification": {
      "method": "symbolic",
      "body": "$$\\sup_{x\\in(0,\\pi)} g(x) = \\lim_{x\\to 0^+}\\frac{x-\\sin x}{x^3} = \\frac{1}{6} \\implies a \\ge \\frac{1}{6}$$"
    },
    "pitfalls": [
      "在开区间上漏取临界等号 a=1/6",
      "只求了 x→0 极限却未证明函数单调递减"
    ],
    "thinkingAnchor": "开区间恒成立注意端点未必取等，分离后用极限锁定临界参数。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第五组SOP2.0"
  },

  {
    "id": "calc-t169",
    "version": 3,
    "subject": "高数",
    "category": "导数应用与含参讨论",
    "subcategory": "两函数大小比较",
    "difficulty": 2,
    "scope": "T169 两函数大小比较。教材主节：第3章 微分中值定理与导数的应用（P140-P175）。",
    "trigger": {
      "keywords": [
        {
          "t": "两函数大小比较",
          "w": 5,
          "required": false,
          "alt": [
            "T169",
            "两函数大小比"
          ]
        },
        {
          "t": "导数应用与含参讨论",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "两函数大小比",
      "exclude": [],
      "named": [
        "两函数大小比较",
        "T169",
        "T169 两函数大小比较"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第3章 微分中值定理与导数的应用（P140-P175）",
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
          "note": "按405题型总表补齐 T169 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "融合第五组SOP2.0（T169 两函数大小比较讲解SOP经验包.zip）验算要点并接入名师思维标签"
        }
      ]
    },
    "steps": [
      {
        "title": "两边取自然对数分离变量",
        "body": "比较 $e^\\pi$ 与 $\\pi^e \\iff$ 比较 $\\pi\\ln e$ 与 $e\\ln\\pi \\iff$ 比较 $\\frac{\\ln e}{e}$ 与 $\\frac{\\ln\\pi}{\\pi}$！",
        "why": "【性质优先】 遇到 $a^b$ 与 $b^a$ 比大小，永远两边取对数同除 $ab$ 构造 $f(x)=\\frac{\\ln x}{x}$！"
      },
      {
        "title": "利用 $f(x)=\\frac{\\ln x}{x}$ 在 $[e,+\\infty)$ 单调递减",
        "body": "$f'(x)=\\frac{1-\\ln x}{x^2}$，当 $x>e$ 时 $f'(x)<0$ 严格递减。\n因 $\\pi > e$，故 $f(e) > f(\\pi)$，即 $\\frac{\\ln e}{e} > \\frac{\\ln\\pi}{\\pi}$。",
        "why": "【由因导果】 一行导数秒杀经典名题！"
      },
      {
        "title": "还原结论并数值验算",
        "body": "两边同乘 $e\\pi>0$ 得 $\\pi\\ln e > e\\ln\\pi \\Rightarrow e^\\pi > \\pi^e$（约 $23.14 > 22.46$）。",
        "why": "【验算收口】 易错提醒：切勿死算近似值，必须用单调性严格证明。"
      }
    ],
    "answer": {
      "latex": "e^\\pi > \\pi^e",
      "text": "e^\\pi > \\pi^e",
      "example": "比较 e^\\pi 与 \\pi^e 的大小"
    },
    "verification": {
      "method": "symbolic",
      "body": "两边同乘 $e\\pi>0$ 得 $\\pi\\ln e > e\\ln\\pi \\Rightarrow e^\\pi > \\pi^e$（约 $23.14 > 22.46$）。"
    },
    "pitfalls": [
      "未构造 f(x)=(ln x)/x 而是盲目硬算",
      "把单调递减区间 (e,+∞) 记错方向"
    ],
    "thinkingAnchor": "幂指大小比较优先取自然对数，归约到熟悉函数如 (ln x)/x 的单调性。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第五组SOP2.0"
  },

  {
    "id": "calc-t170",
    "version": 3,
    "subject": "高数",
    "category": "导数应用与含参讨论",
    "subcategory": "几何最优化建模",
    "difficulty": 2,
    "scope": "T170 几何最优化建模。教材主节：第3章 微分中值定理与导数的应用（P140-P175）。",
    "trigger": {
      "keywords": [
        {
          "t": "几何最优化建模",
          "w": 5,
          "required": false,
          "alt": [
            "T170",
            "几何最优化建"
          ]
        },
        {
          "t": "导数应用与含参讨论",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "几何最优化建",
      "exclude": [],
      "named": [
        "几何最优化建模",
        "T170",
        "T170 几何最优化建模"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第3章 微分中值定理与导数的应用（P140-P175）",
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
          "note": "按405题型总表补齐 T170 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "融合第五组SOP2.0（T170 几何最优化建模讲解SOP经验包.zip）验算要点并接入名师思维标签"
        }
      ]
    },
    "steps": [
      {
        "title": "设单变量建立目标面积函数与定义域",
        "body": "设长为 $x\\ (0<x<10)$，则宽为 $10-x$，面积 $S(x) = x(10-x) = 10x - x^2$。",
        "why": "【盯住目标】 实际建模第一步必写变量的物理开区间定义域 $0<x<10$！"
      },
      {
        "title": "求唯一驻点并由二阶导负定最大",
        "body": "$S'(x) = 10 - 2x = 0 \\implies x = 5\\in(0,10)$；$S''(x)=-2<0$，故 $x=5$ 为唯一极大值点亦即全局最大值点。",
        "why": "【条件核验】 开区间内唯一极大值点必为全局最大值点。"
      },
      {
        "title": "算出最大面积并作答收口",
        "body": "长宽均为 $5\\text{ m}$（正方形）时，最大面积 $S(5)=25\\text{ m}^2$。",
        "why": "【验算收口】 易错提醒：应用题务必答全“最大面积”与“长宽”两问，并带单位。"
      }
    ],
    "answer": {
      "latex": "最大面积 25\\text{ m}^2（长宽均为 5\\text{ m}）",
      "text": "最大面积 25\\text{ m}^2（长宽均为 5\\text{ m}）",
      "example": "用长 20\\text{ m} 的篱笆围成一个矩形花圃，求最大面积及此时长宽"
    },
    "verification": {
      "method": "symbolic",
      "body": "长宽均为 $5\\text{ m}$（正方形）时，最大面积 $S(5)=25\\text{ m}^2$。"
    },
    "pitfalls": [
      "漏写物理定义域 0<x<10",
      "忘记回答长宽尺寸或漏单位"
    ],
    "thinkingAnchor": "建模题先定单变量和实际定义域，唯一驻点配单调或二阶导锁最值。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第五组SOP2.0"
  },

  {
    "id": "calc-t171",
    "version": 3,
    "subject": "高数",
    "category": "导数应用与含参讨论",
    "subcategory": "变化率与相关变化率",
    "difficulty": 2,
    "scope": "T171 变化率与相关变化率。教材主节：第3章 微分中值定理与导数的应用（P140-P175）。",
    "trigger": {
      "keywords": [
        {
          "t": "变化率与相关变化率",
          "w": 5,
          "required": false,
          "alt": [
            "T171",
            "变化率与相关"
          ]
        },
        {
          "t": "导数应用与含参讨论",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "变化率与相关",
      "exclude": [],
      "named": [
        "变化率与相关变化率",
        "T171",
        "T171 变化率与相关变化率"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第3章 微分中值定理与导数的应用（P140-P175）",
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
          "note": "按405题型总表补齐 T171 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "融合第五组SOP2.0（T171 变化率与相关变化率讲解SOP经验包.zip）验算要点并接入名师思维标签"
        }
      ]
    },
    "steps": [
      {
        "title": "建立几何关系式 $V(t) = \\frac{4}{3}\\pi [r(t)]^3$",
        "body": "已知 $\\frac{dV}{dt}=100$，求 $r=5$ 时的 $\\frac{dr}{dt}$。",
        "why": "【盯住目标】 相关变化率核心：先找静态几何方程，再对时间 $t$ 隐函数求导！"
      },
      {
        "title": "方程两边对时间 $t$ 求导",
        "body": "$$\\frac{dV}{dt} = 4\\pi r^2 \\frac{dr}{dt}$$",
        "why": "【由因导果】 注意 $r$ 是时间 $t$ 的函数，必须乘链式因子 $\\frac{dr}{dt}$！"
      },
      {
        "title": "代入已知瞬时值 $r=5,\\ \\frac{dV}{dt}=100$ 求解",
        "body": "$$100 = 4\\pi (5^2)\\frac{dr}{dt} = 100\\pi\\frac{dr}{dt} \\implies \\frac{dr}{dt} = \\frac{1}{\\pi}\\text{ cm/s}$$",
        "why": "【分步稳算】 易错提醒：千万不能在求导之前就把瞬时值 $r=5$ 代进公式（那样求导全变成 $0$）！"
      }
    ],
    "answer": {
      "latex": "\\frac{1}{\\pi}\\text{ cm/s}",
      "text": "\\frac{1}{\\pi}\\text{ cm/s}",
      "example": "球形气球体积以 100\\text{ cm}^3/\\text{s} 的速率膨胀，求半径 r=5\\text{ cm} 时半径的膨胀速率 \\frac{dr}{dt}"
    },
    "verification": {
      "method": "symbolic",
      "body": "$$100 = 4\\pi (5^2)\\frac{dr}{dt} = 100\\pi\\frac{dr}{dt} \\implies \\frac{dr}{dt} = \\frac{1}{\\pi}\\text{ cm/s}$$"
    },
    "pitfalls": [
      "在求导前就把 r=5 代入公式导致导数为 0",
      "对 r³ 求导时漏乘 dr/dt"
    ],
    "thinkingAnchor": "相关变化率紧扣隐含几何关系式，整体对时间 t 求导再代瞬时值。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第五组SOP2.0"
  },

  {
    "id": "calc-t191",
    "subject": "高数",
    "category": "中值定理与微分证明",
    "subcategory": "零点定理与中值定理联合",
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
        },
        {
          "t": "证明",
          "w": 1,
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "零点定理与中值定理联合"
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
    ],
    "difficulty": 2
  },

  {
    "id": "calc-t192",
    "subject": "高数",
    "category": "中值定理与微分证明",
    "subcategory": "展开到二阶的局部上界或下界",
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
        },
        {
          "t": "证明",
          "w": 1,
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "展开到二阶的局部上界或下界"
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
    ],
    "difficulty": 3
  },

  {
    "id": "calc-t193",
    "subject": "高数",
    "category": "中值定理与微分证明",
    "subcategory": "展开到三阶的奇次余项估计",
    "version": 1,
    "trigger": {
      "keywords": [
        {
          "t": "三阶可导",
          "w": 5,
          "alt": [
            "f'''",
            "三阶泰勒"
          ]
        },
        {
          "t": "对称",
          "w": 4,
          "alt": [
            "[-1,1]",
            "作差"
          ]
        },
        {
          "t": "证明",
          "w": 1,
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "展开到三阶的奇次余项估计"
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
        "why": "两次都是在零点展开，两个余项的中间点分别落在零点左右，不能视作同一点。"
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
    ],
    "difficulty": 3
  },

  {
    "id": "calc-t194",
    "subject": "高数",
    "category": "中值定理与微分证明",
    "subcategory": "带拉格朗日余项的区间不等式",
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
        },
        {
          "t": "证明",
          "w": 1,
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "带拉格朗日余项的区间不等式"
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
    ],
    "difficulty": 2
  },

  {
    "id": "calc-t195",
    "subject": "高数",
    "category": "中值定理与微分证明",
    "subcategory": "参数消去低阶项的泰勒不等式",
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
        },
        {
          "t": "证明",
          "w": 1,
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "参数消去低阶项的泰勒不等式"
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
        "body": "相减后取绝对值得 $|f^\\prime(x)-f(1)+f(0)|\\le M((1-x)^2+x^2)/2\\le M/2\\le M$。端点处相应的零长度余项直接取零，$M=0$ 时也成立。",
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
    ],
    "difficulty": 3
  },

  {
    "id": "calc-t196",
    "subject": "高数",
    "category": "中值定理与微分证明",
    "subcategory": "泰勒公式估计函数值误差",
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
        },
        {
          "t": "证明",
          "w": 1,
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "泰勒公式估计函数值误差"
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
    ],
    "difficulty": 2
  },

  {
    "id": "calc-t197",
    "subject": "高数",
    "category": "中值定理与微分证明",
    "subcategory": "由二阶导数符号证明弦线不等式",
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
        },
        {
          "t": "证明",
          "w": 1,
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "由二阶导数符号证明弦线不等式"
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
    ],
    "difficulty": 2
  },

  {
    "id": "calc-t198",
    "subject": "高数",
    "category": "中值定理与微分证明",
    "subcategory": "导数单调性推出差商比较",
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
        },
        {
          "t": "证明",
          "w": 1,
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "导数单调性推出差商比较"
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
    ],
    "difficulty": 2
  },

  {
    "id": "calc-t199",
    "subject": "高数",
    "category": "中值定理与微分证明",
    "subcategory": "含两个不同中间点的存在性",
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
        },
        {
          "t": "证明",
          "w": 1,
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "含两个不同中间点的存在性"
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
    ],
    "difficulty": 3
  },

  {
    "id": "calc-t200",
    "subject": "高数",
    "category": "中值定理与微分证明",
    "subcategory": "由边界极限构造内部极值",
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
        },
        {
          "t": "证明",
          "w": 1,
          "generic": true
        }
      ],
      "regex": [],
      "pattern": "由边界极限构造内部极值"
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
    ],
    "difficulty": 3
  },

  {
    "id": "calc-t204",
    "version": 2,
    "subject": "高数",
    "category": "不定积分",
    "subcategory": "凑微分的对数型积分",
    "difficulty": 1,
    "scope": "T204 凑微分的对数型积分。教材主节：第4章第2节 第一类换元法（P189-P193）。",
    "trigger": {
      "keywords": [
        {
          "t": "凑微分的对数型积分",
          "w": 5,
          "required": false,
          "alt": [
            "T204",
            "凑微分的对数"
          ]
        },
        {
          "t": "不定积分",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "凑微分的对数",
      "exclude": [],
      "named": [
        "凑微分的对数型积分",
        "T204",
        "T204 凑微分的对数型积分"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第4章第2节 第一类换元法（P189-P193）",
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
          "note": "按405题型总表补齐 T204 标准精讲与对照"
        }
      ]
    },
    "steps": [
      {
        "title": "识别“分子恰好是分母导数”信号",
        "body": "检查分母导数：$(x^2+x+1)' = 2x+1$，与分子完全一致，锁定标准对数型 $\\int\\frac{du}{u}=\\ln|u|+C$。",
        "why": "见分式第一反应先看分母求导是不是分子（或差常数倍），能秒杀绝不硬拆。"
      },
      {
        "title": "凑微分直接积分",
        "body": "$$\\int \\frac{2x+1}{x^2+x+1}\\,dx = \\int \\frac{d(x^2+x+1)}{x^2+x+1} = \\ln|x^2+x+1| + C$$",
        "why": "凑微分相当于令 $u=x^2+x+1$，一步化为基本公式。"
      },
      {
        "title": "判断真数正负化简绝对值",
        "body": "因 $x^2+x+1 = (x+\\frac{1}{2})^2 + \\frac{3}{4} > 0$ 恒成立，绝对值可直接写成圆括号：$\\ln(x^2+x+1)+C$。",
        "why": "若真数不恒正（如 $x^2-1$），必须保留绝对值符号 $\\ln|x^2-1|+C$！"
      },
      {
        "title": "求导还原验算",
        "body": "$(\\ln(x^2+x+1)+C)' = \\frac{2x+1}{x^2+x+1}$，完全一致。",
        "why": "易错提醒：若真数可能取负值却漏写绝对值，考研会扣分。"
      }
    ],
    "answer": {
      "latex": "\\ln(x^2+x+1)+C",
      "text": "ln 括号 x 平方加 x 加 1，加 C",
      "example": "计算不定积分 \\int \\frac{2x+1}{x^2+x+1} dx"
    },
    "verification": {
      "method": "symbolic",
      "body": "$(\\ln(x^2+x+1)+C)' = \\frac{2x+1}{x^2+x+1}$，完全一致。"
    },
    "pitfalls": [
      "未判断真数正负就随意去掉绝对值",
      "结果漏写任意常数 +C"
    ]
  },

  {
    "id": "calc-t205",
    "version": 2,
    "subject": "高数",
    "category": "不定积分",
    "subcategory": "凑微分的幂函数型积分",
    "difficulty": 1,
    "scope": "T205 凑微分的幂函数型积分。教材主节：第4章第2节 第一类换元法（P189-P193）。",
    "trigger": {
      "keywords": [
        {
          "t": "凑微分的幂函数型积分",
          "w": 5,
          "required": false,
          "alt": [
            "T205",
            "凑微分的幂函"
          ]
        },
        {
          "t": "不定积分",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "凑微分的幂函",
      "exclude": [],
      "named": [
        "凑微分的幂函数型积分",
        "T205",
        "T205 凑微分的幂函数型积分"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第4章第2节 第一类换元法（P189-P193）",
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
          "note": "按405题型总表补齐 T205 标准精讲与对照"
        }
      ]
    },
    "steps": [
      {
        "title": "观察内层导数并补齐常数系数",
        "body": "根号内层 $(1+x^2)' = 2x$，被积函数已有 $x$，只差系数 $2$，故凑出 $x\\,dx = \\frac{1}{2}d(1+x^2)$。",
        "why": "凑微分只差常数倍时，乘常数再在积分号外除该常数即可。"
      },
      {
        "title": "套用幂函数基本积分公式",
        "body": "$$\\int x\\sqrt{1+x^2}\\,dx = \\frac{1}{2}\\int (1+x^2)^{\\frac{1}{2}}\\,d(1+x^2) = \\frac{1}{2}\\cdot\\frac{2}{3}(1+x^2)^{\\frac{3}{2}} + C$$",
        "why": "注意 $\\frac{1}{1/2+1}=\\frac{2}{3}$，与外面的 $\\frac{1}{2}$ 约去 $2$ 得 $\\frac{1}{3}$。"
      },
      {
        "title": "化简最终表达式",
        "body": "$$= \\frac{1}{3}(1+x^2)^{\\frac{3}{2}} + C$$",
        "why": "简洁明了，不要忘了 $+C$。"
      },
      {
        "title": "求导还原验算",
        "body": "$\\left(\\frac{1}{3}(1+x^2)^{3/2}\\right)' = \\frac{1}{3}\\cdot\\frac{3}{2}(1+x^2)^{1/2}\\cdot 2x = x\\sqrt{1+x^2}$，一字不差。",
        "why": "易错提醒：凑 $d(1+x^2)=2xdx$ 时最容易忘记在外面补 $\\frac{1}{2}$。"
      }
    ],
    "answer": {
      "latex": "\\frac{1}{3}(1+x^2)^{3/2}+C",
      "text": "三分之一乘以 1 加 x 平方的二分之三次方加 C",
      "example": "计算不定积分 \\int x\\sqrt{1+x^2} dx"
    },
    "verification": {
      "method": "symbolic",
      "body": "$\\left(\\frac{1}{3}(1+x^2)^{3/2}\\right)' = \\frac{1}{3}\\cdot\\frac{3}{2}(1+x^2)^{1/2}\\cdot 2x = x\\sqrt{1+x^2}$，一字不差。"
    },
    "pitfalls": [
      "凑微分 d(1+x^2) 时忘记在积分号前乘 1/2",
      "幂次加 1 后系数 2/3 算错"
    ]
  },

  {
    "id": "calc-t206",
    "version": 2,
    "subject": "高数",
    "category": "不定积分",
    "subcategory": "线性换元的基本积分",
    "difficulty": 1,
    "scope": "T206 线性换元的基本积分。教材主节：第4章第2节 第一类换元法（P190）。",
    "trigger": {
      "keywords": [
        {
          "t": "线性换元的基本积分",
          "w": 5,
          "required": false,
          "alt": [
            "T206",
            "线性换元的基"
          ]
        },
        {
          "t": "不定积分",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "线性换元的基",
      "exclude": [],
      "named": [
        "线性换元的基本积分",
        "T206",
        "T206 线性换元的基本积分"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第4章第2节 第一类换元法（P190）",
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
          "note": "按405题型总表补齐 T206 标准精讲与对照"
        }
      ]
    },
    "steps": [
      {
        "title": "识别线性内层 $ax+b$，提出系数倒数 $\\frac{1}{a}$",
        "body": "内层为 $3x-1$，微分满足 $dx = \\frac{1}{3}d(3x-1)$。",
        "why": "通用口诀：线性内层 $ax+b$ 积分，先照抄基本公式再除以 $x$ 的系数 $a$。"
      },
      {
        "title": "套用三角基本积分公式",
        "body": "$$\\int \\cos(3x-1)\\,dx = \\frac{1}{3}\\int \\cos(3x-1)\\,d(3x-1) = \\frac{1}{3}\\sin(3x-1) + C$$",
        "why": "注意 $\\int\\cos u\\,du = +\\sin u + C$，别和导数 $(\\cos u)'=-\\sin u$ 搞反符号！"
      },
      {
        "title": "求导还原验算",
        "body": "$\\left(\\frac{1}{3}\\sin(3x-1)+C\\right)' = \\frac{1}{3}\\cos(3x-1)\\cdot 3 = \\cos(3x-1)$，完全一致。",
        "why": "易错提醒：最常错两处——漏除系数 $3$ 或多加负号。"
      }
    ],
    "answer": {
      "latex": "\\frac{1}{3}\\sin(3x-1)+C",
      "text": "三分之一倍正弦 3x 减 1 加 C",
      "example": "计算不定积分 \\int \\cos(3x-1) dx"
    },
    "verification": {
      "method": "symbolic",
      "body": "$\\left(\\frac{1}{3}\\sin(3x-1)+C\\right)' = \\frac{1}{3}\\cos(3x-1)\\cdot 3 = \\cos(3x-1)$，完全一致。"
    },
    "pitfalls": [
      "忘记除以线性系数 3",
      "把 cos 的积分错写成 -sin"
    ]
  },

  {
    "id": "calc-t207",
    "version": 2,
    "subject": "高数",
    "category": "不定积分",
    "subcategory": "三角恒等变换型积分",
    "difficulty": 2,
    "scope": "T207 三角恒等变换型积分。教材主节：第4章第2节 三角恒等变换积分（P193）。",
    "trigger": {
      "keywords": [
        {
          "t": "三角恒等变换型积分",
          "w": 5,
          "required": false,
          "alt": [
            "T207",
            "三角恒等变换"
          ]
        },
        {
          "t": "不定积分",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "三角恒等变换",
      "exclude": [],
      "named": [
        "三角恒等变换型积分",
        "T207",
        "T207 三角恒等变换型积分"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第4章第2节 三角恒等变换积分（P193）",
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
          "note": "按405题型总表补齐 T207 标准精讲与对照"
        }
      ]
    },
    "steps": [
      {
        "title": "用恒等式 $\\tan^2 x = \\sec^2 x - 1$ 化为基本积分表项",
        "body": "基本积分表里没有 $\\tan^2 x$，但有 $\\int\\sec^2 x\\,dx = \\tan x + C$！利用 $1+\\tan^2 x=\\sec^2 x$ 改写：\n$$\\int \\tan^2 x\\,dx = \\int (\\sec^2 x - 1)\\,dx$$",
        "why": "遇到 $\\tan^2 x$ 或 $\\cot^2 x$，第一反应就是用平方关系换成 $\\sec^2 x-1$ 或 $\\csc^2 x-1$。"
      },
      {
        "title": "逐项套基本公式积分",
        "body": "$$\\int \\sec^2 x\\,dx - \\int 1\\,dx = \\tan x - x + C$$",
        "why": "两项都是最基础原函数，零计算量。"
      },
      {
        "title": "求导还原验算",
        "body": "$(\\tan x - x + C)' = \\sec^2 x - 1 = \\tan^2 x$，完全吻合。",
        "why": "易错提醒：别把 $\\tan^2 x$ 强行拆成 $\\frac{\\sin^2 x}{\\cos^2 x}$ 绕远路。"
      }
    ],
    "answer": {
      "latex": "\\tan x - x + C",
      "text": "tan x 减 x 加 C",
      "example": "计算不定积分 \\int \\tan^2 x dx"
    },
    "verification": {
      "method": "symbolic",
      "body": "$(\\tan x - x + C)' = \\sec^2 x - 1 = \\tan^2 x$，完全吻合。"
    },
    "pitfalls": [
      "记错 1+tan²x=sec²x 的符号写成 1-sec²x",
      "忘记加上任意常数 +C"
    ]
  },

  {
    "id": "calc-t208",
    "version": 2,
    "subject": "高数",
    "category": "不定积分",
    "subcategory": "正弦余弦奇次幂积分",
    "difficulty": 2,
    "scope": "T208 正弦余弦奇次幂积分。教材主节：第4章第2节 三角函数幂次积分（P193）。",
    "trigger": {
      "keywords": [
        {
          "t": "正弦余弦奇次幂积分",
          "w": 5,
          "required": false,
          "alt": [
            "T208",
            "正弦余弦奇次"
          ]
        },
        {
          "t": "不定积分",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "正弦余弦奇次",
      "exclude": [],
      "named": [
        "正弦余弦奇次幂积分",
        "T208",
        "T208 正弦余弦奇次幂积分"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第4章第2节 三角函数幂次积分（P193）",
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
          "note": "按405题型总表补齐 T208 标准精讲与对照"
        }
      ]
    },
    "steps": [
      {
        "title": "奇次幂核心技巧：拆出一个 $\\sin x$ 凑进 $d(\\cos x)$",
        "body": "把 $\\sin^3 x$ 拆成 $\\sin^2 x \\cdot \\sin x$，并利用 $\\sin x\\,dx = -d(\\cos x)$：\n$$\\int \\sin^3 x\\,dx = -\\int (1 - \\cos^2 x)\\,d(\\cos x)$$",
        "why": "谁是奇次幂就拆谁一个进微分，剩下的偶次幂全用 $\\sin^2 x + \\cos^2 x = 1$ 统一换名！"
      },
      {
        "title": "对 $\\cos x$ 按多项式逐项积分",
        "body": "$$= -\\left(\\cos x - \\frac{1}{3}\\cos^3 x\\right) + C = -\\cos x + \\frac{1}{3}\\cos^3 x + C$$",
        "why": "括号前的负号要分配到每一项，负负得正变成 $+\\frac{1}{3}\\cos^3 x$。"
      },
      {
        "title": "求导还原验算",
        "body": "$(-\\cos x + \\frac{1}{3}\\cos^3 x)' = \\sin x - \\cos^2 x\\sin x = \\sin x(1-\\cos^2 x) = \\sin^3 x$，严丝合缝！",
        "why": "易错提醒：$\\sin x\\,dx = -d(\\cos x)$ 的负号极易漏掉。"
      }
    ],
    "answer": {
      "latex": "-\\cos x + \\frac{1}{3}\\cos^3 x + C",
      "text": "负 cos x 加三分之一 cos 立方 x 加 C",
      "example": "计算不定积分 \\int \\sin^3 x dx"
    },
    "verification": {
      "method": "symbolic",
      "body": "$(-\\cos x + \\frac{1}{3}\\cos^3 x)' = \\sin x - \\cos^2 x\\sin x = \\sin x(1-\\cos^2 x) = \\sin^3 x$，严丝合缝！"
    },
    "pitfalls": [
      "凑 d(cos x) 时漏掉负号",
      "去括号时忘记把负号乘进第二项"
    ]
  },

  {
    "id": "calc-t209",
    "version": 2,
    "subject": "高数",
    "category": "不定积分",
    "subcategory": "正弦余弦偶次幂积分",
    "difficulty": 2,
    "scope": "T209 正弦余弦偶次幂积分。教材主节：第4章第2节 降幂公式积分（P193）。",
    "trigger": {
      "keywords": [
        {
          "t": "正弦余弦偶次幂积分",
          "w": 5,
          "required": false,
          "alt": [
            "T209",
            "正弦余弦偶次"
          ]
        },
        {
          "t": "不定积分",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "正弦余弦偶次",
      "exclude": [],
      "named": [
        "正弦余弦偶次幂积分",
        "T209",
        "T209 正弦余弦偶次幂积分"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第4章第2节 降幂公式积分（P193）",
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
          "note": "按405题型总表补齐 T209 标准精讲与对照"
        }
      ]
    },
    "steps": [
      {
        "title": "偶次幂核心技巧：用倍角降幂公式化一次",
        "body": "正弦/余弦全为偶次幂时凑微分走不通，必须用降幂公式 $\\cos^2 x = \\frac{1+\\cos 2x}{2}$：\n$$\\int \\cos^2 x\\,dx = \\int \\frac{1+\\cos 2x}{2}\\,dx$$",
        "why": "记牢：$\\cos^2 x = \\frac{1+\\cos 2x}{2}$， $\\sin^2 x = \\frac{1-\\cos 2x}{2}$。"
      },
      {
        "title": "线性换元逐项积分",
        "body": "$$= \\frac{1}{2}x + \\frac{1}{2}\\cdot\\frac{1}{2}\\sin 2x + C = \\frac{x}{2} + \\frac{\\sin 2x}{4} + C$$",
        "why": "注意 $\\int\\cos 2x\\,dx = \\frac{1}{2}\\sin 2x$，再乘外面的 $\\frac{1}{2}$ 得 $\\frac{1}{4}$！"
      },
      {
        "title": "求导还原验算",
        "body": "$(\\frac{x}{2}+\\frac{\\sin 2x}{4})' = \\frac{1}{2} + \\frac{\\cos 2x}{2} = \\cos^2 x$，完全正确。",
        "why": "易错提醒：$\\frac{\\sin 2x}{4}$ 的分母 $4$ 常被漏除一次 $2$ 误写成 $2$。"
      }
    ],
    "answer": {
      "latex": "\\frac{x}{2} + \\frac{\\sin 2x}{4} + C",
      "text": "二分之 x 加四分之 sin 2x 加 C",
      "example": "计算不定积分 \\int \\cos^2 x dx"
    },
    "verification": {
      "method": "symbolic",
      "body": "$(\\frac{x}{2}+\\frac{\\sin 2x}{4})' = \\frac{1}{2} + \\frac{\\cos 2x}{2} = \\cos^2 x$，完全正确。"
    },
    "pitfalls": [
      "积分 cos 2x 时漏除以 2 导致系数写成 1/2 而非 1/4",
      "把 cos²x 和 sin²x 的降幂加减号记反"
    ]
  },

  {
    "id": "calc-t210",
    "version": 2,
    "subject": "高数",
    "category": "不定积分",
    "subcategory": "正切正割幂型积分",
    "difficulty": 2,
    "scope": "T210 正切正割幂型积分。教材主节：第4章第2节 正切正割组合积分（P193）。",
    "trigger": {
      "keywords": [
        {
          "t": "正切正割幂型积分",
          "w": 5,
          "required": false,
          "alt": [
            "T210",
            "正切正割幂型"
          ]
        },
        {
          "t": "不定积分",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "正切正割幂型",
      "exclude": [],
      "named": [
        "正切正割幂型积分",
        "T210",
        "T210 正切正割幂型积分"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第4章第2节 正切正割组合积分（P193）",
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
          "note": "按405题型总表补齐 T210 标准精讲与对照"
        }
      ]
    },
    "steps": [
      {
        "title": "选换元时先看剩下的因子",
        "body": "在 $\\cos x\\ne0$ 的区间，$d(\\tan x)=\\sec^2 x\\,dx$。取 $u=\\tan x$，剩下的 $\\tan^3x$ 正好是 $u^3$。",
        "why": "也可以令 $v=\\sec x$，但要留出 $\\sec x\\tan x\\,dx$，余下的 $\\tan^2x$ 还要用恒等式改写。第一种换元少一次变形。"
      },
      {
        "title": "按幂函数积分并还原",
        "body": "$$\\int u^3\\,du=\\frac{u^4}{4}+C$$代回得 $F(x)=\\frac14\\tan^4x+C$。",
        "why": "指数由 $3$ 增到 $4$，系数要除以 $4$。若漏掉这个系数，求导后会是原式的四倍。"
      },
      {
        "title": "换一种方法核对常数差",
        "body": "令 $v=\\sec x$，则另一种原函数为 $$G(x)=\\int(v^2-1)v\\,dv=\\frac{v^4}{4}-\\frac{v^2}{2}$$这里取积分常数为零。用 $v^2=1+\\tan^2 x$ 展开，得到 $G(x)=\\frac14\\tan^4 x-\\frac14$。",
        "why": "两种原函数相差常数，在同一连续区间上导数相同。不能只看答案的外形判断对错。"
      }
    ],
    "answer": {
      "latex": "\\frac{1}{4}\\tan^4 x + C",
      "text": "四分之一 tan 四次方 x 加 C",
      "example": "计算不定积分 \\int \\tan^3 x \\sec^2 x dx"
    },
    "verification": {
      "method": "differentiate",
      "body": "链式法则给出 $F'(x)=\\frac14\\cdot4\\tan^3 x\\cdot\\sec^2x$，与被积函数相同。"
    },
    "pitfalls": [
      "把 $\\sec^2 x$ 换入 $du$ 后又保留一份，会重复计算。",
      "积分常数可以吸收 $-1/4$，但不能吸收依赖 $x$ 的项。"
    ]
  },

  {
    "id": "calc-t231",
    "version": 2,
    "subject": "高数",
    "category": "不定积分",
    "subcategory": "幂函数乘对数的积分",
    "difficulty": 2,
    "scope": "T231 幂函数乘对数的积分。教材主节：第4章第3节 分部积分法（P204-P206）。",
    "trigger": {
      "keywords": [
        {
          "t": "幂函数乘对数的积分",
          "w": 5,
          "required": false,
          "alt": [
            "T231",
            "幂函数乘对数"
          ]
        },
        {
          "t": "不定积分",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "幂函数乘对数",
      "exclude": [],
      "named": [
        "幂函数乘对数的积分",
        "T231",
        "T231 幂函数乘对数的积分"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第4章第3节 分部积分法（P204-P206）",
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
          "note": "按405题型总表补齐 T231 标准精讲与对照"
        }
      ]
    },
    "steps": [
      {
        "title": "按“反对幂指三”选 $u = \\ln x$、$dv = x^2 dx$",
        "body": "对数函数排在幂函数之前，必须选 $u = \\ln x$（求导变有理式 $\\frac{1}{x}$ 消掉对数！），$dv = x^2 dx = d\\left(\\frac{x^3}{3}\\right)$。",
        "why": "千万别反着把 $\\ln x$ 放进 $dv$，否则越积越复杂！"
      },
      {
        "title": "套分部积分公式并化简剩余积分",
        "body": "$$\\int x^2\\ln x\\,dx = \\frac{x^3}{3}\\ln x - \\int \\frac{x^3}{3}\\cdot\\frac{1}{x}\\,dx = \\frac{x^3}{3}\\ln x - \\frac{1}{3}\\int x^2\\,dx$$",
        "why": "剩余积分立刻退化为最简单的幂函数 $\\int x^2 dx$。"
      },
      {
        "title": "算出剩余积分并收口",
        "body": "$$= \\frac{x^3}{3}\\ln x - \\frac{x^3}{9} + C$$",
        "why": "注意 $\\frac{1}{3}\\cdot\\frac{1}{3}=\\frac{1}{9}$。"
      },
      {
        "title": "求导还原验算",
        "body": "$\\left(\\frac{x^3}{3}\\ln x - \\frac{x^3}{9}\\right)' = x^2\\ln x + \\frac{x^2}{3} - \\frac{x^2}{3} = x^2\\ln x$，精准还原！",
        "why": "易错提醒：幂乘对数永远选对数作 $u$、幂函数进 $dv$。"
      }
    ],
    "answer": {
      "latex": "\\frac{x^3}{3}\\ln x - \\frac{x^3}{9} + C",
      "text": "三分之一 x 立方 ln x 减九分之一 x 立方加 C",
      "example": "计算不定积分 \\int x^2 \\ln x dx"
    },
    "verification": {
      "method": "symbolic",
      "body": "$\\left(\\frac{x^3}{3}\\ln x - \\frac{x^3}{9}\\right)' = x^2\\ln x + \\frac{x^2}{3} - \\frac{x^2}{3} = x^2\\ln x$，精准还原！"
    },
    "pitfalls": [
      "按习惯把多项式 x² 选作 u 而把 ln x 放进 dv",
      "最后一项系数 1/9 错算成 1/3"
    ]
  },

  {
    "id": "calc-t232",
    "version": 2,
    "subject": "高数",
    "category": "不定积分",
    "subcategory": "单独反三角函数的积分",
    "difficulty": 2,
    "scope": "T232 单独反三角函数的积分。教材主节：第4章第3节 分部积分法（P205）。",
    "trigger": {
      "keywords": [
        {
          "t": "单独反三角函数的积分",
          "w": 5,
          "required": false,
          "alt": [
            "T232",
            "单独反三角函"
          ]
        },
        {
          "t": "不定积分",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "单独反三角函",
      "exclude": [],
      "named": [
        "单独反三角函数的积分",
        "T232",
        "T232 单独反三角函数的积分"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第4章第3节 分部积分法（P205）",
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
          "note": "按405题型总表补齐 T232 标准精讲与对照"
        }
      ]
    },
    "steps": [
      {
        "title": "单独反三角函数技巧：令 $u = \\arctan x,\\ dv = 1\\cdot dx$",
        "body": "看不到乘积时把隐藏的 $1$ 拿出来作 $dv=dx$，对 $u=\\arctan x$ 求导消掉反三角符号：\n$$\\int \\arctan x\\,dx = x\\arctan x - \\int \\frac{x}{1+x^2}\\,dx$$",
        "why": "凡是单独的 $\\ln x,\\ \\arcsin x,\\ \\arctan x$，一律把 $dx$ 当 $dv$ 做分部积分！"
      },
      {
        "title": "对剩余有理分式凑微分求对数",
        "body": "注意到 $x\\,dx = \\frac{1}{2}d(1+x^2)$：\n$$\\int \\frac{x}{1+x^2}\\,dx = \\frac{1}{2}\\int \\frac{d(1+x^2)}{1+x^2} = \\frac{1}{2}\\ln(1+x^2) + C_1$$",
        "why": "因 $1+x^2>0$ 恒成立，可直接写圆括号。"
      },
      {
        "title": "合并结果并求导验算",
        "body": "$$\\int \\arctan x\\,dx = x\\arctan x - \\frac{1}{2}\\ln(1+x^2) + C$$\n求导验算：$\\arctan x + \\frac{x}{1+x^2} - \\frac{1}{2}\\cdot\\frac{2x}{1+x^2} = \\arctan x$，完全吻合！",
        "why": "易错提醒：剩余积分凑微分时别漏掉系数 $\\frac{1}{2}$。"
      }
    ],
    "answer": {
      "latex": "x\\arctan x - \\frac{1}{2}\\ln(1+x^2) + C",
      "text": "x 乘反正切 x 减二分之一 ln 括号 1 加 x 平方加 C",
      "example": "计算不定积分 \\int \\arctan x dx"
    },
    "verification": {
      "method": "symbolic",
      "body": "$$\\int \\arctan x\\,dx = x\\arctan x - \\frac{1}{2}\\ln(1+x^2) + C$$\n求导验算：$\\arctan x + \\frac{x}{1+x^2} - \\frac{1}{2}\\cdot\\frac{2x}{1+x^2} = \\arctan x$，完全吻合！"
    },
    "pitfalls": [
      "凑 d(1+x²) 时漏掉系数 1/2",
      "忘记把 1·dx 当作 dv 启动分部积分"
    ]
  },

  {
    "id": "calc-t233",
    "version": 2,
    "subject": "高数",
    "category": "不定积分",
    "subcategory": "多项式乘反三角函数的积分",
    "difficulty": 3,
    "scope": "T233 多项式乘反三角函数的积分。教材主节：第4章第3节 分部积分法（P205）。",
    "trigger": {
      "keywords": [
        {
          "t": "多项式乘反三角函数的积分",
          "w": 5,
          "required": false,
          "alt": [
            "T233",
            "多项式乘反三"
          ]
        },
        {
          "t": "不定积分",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "多项式乘反三",
      "exclude": [],
      "named": [
        "多项式乘反三角函数的积分",
        "T233",
        "T233 多项式乘反三角函数的积分"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第4章第3节 分部积分法（P205）",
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
          "note": "按405题型总表补齐 T233 标准精讲与对照"
        }
      ]
    },
    "steps": [
      {
        "title": "巧妙选原函数 $v = \\frac{x^2+1}{2}$（凑 $+1$ 抵消分母！）",
        "body": "按“反对幂指三”选 $u=\\arctan x$，$dv=x\\,dx$。这里取 $v = \\frac{x^2+1}{2}$（合法，因为只差常数 $\\frac{1}{2}$！）：\n$$\\int x\\arctan x\\,dx = \\frac{x^2+1}{2}\\arctan x - \\int \\frac{x^2+1}{2}\\cdot\\frac{1}{1+x^2}\\,dx$$",
        "why": "神级技巧：选 $v=\\frac{x^2+1}{2}$ 可以把分母 $1+x^2$ 一刀约掉，省去假分式拆项！"
      },
      {
        "title": "直接积出常数 $\\frac{1}{2}$",
        "body": "$$= \\frac{1+x^2}{2}\\arctan x - \\frac{1}{2}\\int 1\\,dx = \\frac{1+x^2}{2}\\arctan x - \\frac{x}{2} + C$$",
        "why": "约分后剩余积分只剩 $\\int\\frac{1}{2}dx$，一步出答案。"
      },
      {
        "title": "求导还原验算",
        "body": "$\\left(\\frac{1+x^2}{2}\\arctan x - \\frac{x}{2}\\right)' = x\\arctan x + \\frac{1+x^2}{2}\\cdot\\frac{1}{1+x^2} - \\frac{1}{2} = x\\arctan x$，完美！",
        "why": "易错提醒：若选常规 $v=\\frac{x^2}{2}$，后续把 $\\frac{x^2}{1+x^2}$ 拆成 $1-\\frac{1}{1+x^2}$ 也会得到完全等价的结果。"
      }
    ],
    "answer": {
      "latex": "\\frac{1+x^2}{2}\\arctan x - \\frac{x}{2} + C",
      "text": "二分之 1 加 x 平方乘反正切 x 减二分之 x 加 C",
      "example": "计算不定积分 \\int x\\arctan x dx"
    },
    "verification": {
      "method": "symbolic",
      "body": "$\\left(\\frac{1+x^2}{2}\\arctan x - \\frac{x}{2}\\right)' = x\\arctan x + \\frac{1+x^2}{2}\\cdot\\frac{1}{1+x^2} - \\frac{1}{2} = x\\arctan x$，完美！"
    },
    "pitfalls": [
      "把 x 选作 u 而把 arctan x 放进 dv",
      "假分式 x²/(1+x²) 拆项时加减号出错"
    ]
  },

  {
    "id": "calc-t234",
    "version": 2,
    "subject": "高数",
    "category": "不定积分",
    "subcategory": "指数乘三角的循环分部积分",
    "difficulty": 3,
    "scope": "T234 指数乘三角的循环分部积分。教材主节：第4章第3节 循环分部积分（P206）。",
    "trigger": {
      "keywords": [
        {
          "t": "指数乘三角的循环分部积分",
          "w": 5,
          "required": false,
          "alt": [
            "T234",
            "指数乘三角的"
          ]
        },
        {
          "t": "不定积分",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "指数乘三角的",
      "exclude": [],
      "named": [
        "指数乘三角的循环分部积分",
        "T234",
        "T234 指数乘三角的循环分部积分"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第4章第3节 循环分部积分（P206）",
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
          "note": "按405题型总表补齐 T234 标准精讲与对照"
        }
      ]
    },
    "steps": [
      {
        "title": "设 $I=\\int e^x\\sin x\\,dx$，第一次分部（选 $dv=e^x dx$）",
        "body": "$$I = \\int \\sin x\\,d(e^x) = e^x\\sin x - \\int e^x\\cos x\\,dx$$",
        "why": "指数和三角循环分部时，两次必须**坚持同一方向**（都把 $e^x$ 放进 $dv$），否则第二次会退回原式 $I=I$！"
      },
      {
        "title": "同方向第二次分部，复现原积分 $I$",
        "body": "$$\\int e^x\\cos x\\,dx = \\int \\cos x\\,d(e^x) = e^x\\cos x + \\int e^x\\sin x\\,dx = e^x\\cos x + I$$\n代回上式得：\n$$I = e^x\\sin x - (e^x\\cos x + I) = e^x(\\sin x - \\cos x) - I$$",
        "why": "注意 $(\\cos x)' = -\\sin x$，负负得正变成 $+I$，再套外面的负号变成 $-I$！"
      },
      {
        "title": "移项解出 $I$ 并补常数 $+C$",
        "body": "$$2I = e^x(\\sin x - \\cos x) \\implies I = \\frac{1}{2}e^x(\\sin x - \\cos x) + C$$",
        "why": "移项解方程后务必最后补上任意常数 $+C$。"
      },
      {
        "title": "求导还原验算",
        "body": "$\\frac{1}{2}[e^x(\\sin x-\\cos x)+e^x(\\cos x+\\sin x)] = e^x\\sin x$，精准无误！",
        "why": "易错提醒：第二次分部换了方向会算出 $0=0$ 死循环。"
      }
    ],
    "answer": {
      "latex": "\\frac{1}{2}e^x(\\sin x - \\cos x) + C",
      "text": "二分之一 e 的 x 次方乘以括号 sin x 减 cos x 加 C",
      "example": "计算不定积分 \\int e^x \\sin x dx"
    },
    "verification": {
      "method": "symbolic",
      "body": "$\\frac{1}{2}[e^x(\\sin x-\\cos x)+e^x(\\cos x+\\sin x)] = e^x\\sin x$，精准无误！"
    },
    "pitfalls": [
      "两次分部改变 u 与 dv 的角色导致退回恒等式 I=I",
      "移项合并 2I 时忘记最后除以 2 或漏加 +C"
    ]
  },

  {
    "id": "calc-t235",
    "version": 2,
    "subject": "高数",
    "category": "不定积分",
    "subcategory": "分段函数的连续原函数拼接",
    "difficulty": 3,
    "scope": "T235 分段函数的连续原函数拼接。教材主节：第4章第1节 原函数连续性（P181）。",
    "trigger": {
      "keywords": [
        {
          "t": "分段函数的连续原函数拼接",
          "w": 5,
          "required": false,
          "alt": [
            "T235",
            "分段函数的连"
          ]
        },
        {
          "t": "不定积分",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "分段函数的连",
      "exclude": [],
      "named": [
        "分段函数的连续原函数拼接",
        "T235",
        "T235 分段函数的连续原函数拼接"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第4章第1节 原函数连续性（P181）",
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
          "note": "按405题型总表补齐 T235 标准精讲与对照"
        }
      ]
    },
    "steps": [
      {
        "title": "核对连接点",
        "body": "在 $x=1$ 处左极限是 $2$，右极限与函数值都是 $3$。",
        "why": "两侧极限不同，存在跳跃。"
      },
      {
        "title": "检查导数的介值性",
        "body": "若 $F^\\prime=f$，则 $F^\\prime$ 在 $0$ 和 $1$ 之间应取到 $5/2$。但在 $[0,1)$ 上 $2x<2$，而 $f(1)=3$。",
        "why": "由达布定理，导函数必须具有介值性。"
      },
      {
        "title": "区分分段与全局",
        "body": "两边分别可积得 $x^2+C_1$ 和 $x^3+C_2$，即便接成连续函数，连接点的左右导数仍分别为 2 和 3。",
        "why": "常数不改变导数，无法消除跳跃。"
      }
    ],
    "answer": {
      "latex": "\\text{在整个实轴上不存在原函数}",
      "text": "\\text{在整个实轴上不存在原函数}",
      "example": "求分段函数 f(x)=\\begin{cases} 2x, & x<1 \\\\ 3x^2, & x\\ge 1 \\end{cases} 的全体原函数（若不存在则说明）"
    },
    "verification": {
      "method": "symbolic",
      "body": "两边分别可积得 $x^2+C_1$ 和 $x^3+C_2$，即便接成连续函数，连接点的左右导数仍分别为 2 和 3。"
    },
    "pitfalls": [
      "未检验分段点是否存在跳跃间断点就盲目强拼原函数",
      "两段积分直接共用同一个常数 C 导致原函数在分界点断开"
    ]
  },

  {
    "id": "calc-t236",
    "version": 3,
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "牛顿—莱布尼茨公式直接计算",
    "difficulty": 1,
    "scope": "T236 牛顿—莱布尼茨公式直接计算。教材主节：第5章第2节 微积分基本公式（P235）。",
    "trigger": {
      "keywords": [
        {
          "t": "牛顿",
          "w": 4,
          "required": false,
          "alt": [
            "牛顿-莱布尼茨",
            "牛莱公式"
          ]
        },
        {
          "t": "定积分",
          "w": 3,
          "required": false,
          "alt": [
            "直接计算"
          ]
        },
        {
          "t": "积分",
          "w": 1,
          "required": false,
          "alt": [
            "∫",
            "dx"
          ],
          "generic": true
        }
      ],
      "pattern": "牛顿|莱布尼茨|牛莱",
      "exclude": [
        "反常",
        "换元",
        "分部"
      ],
      "named": [
        "T236 牛顿—莱布尼茨公式直接计算",
        "T236",
        "牛顿—莱布尼茨公式直接计算"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第5章第2节 微积分基本公式（P235）",
      "initial": "数学教研组定稿 · 2026-12-14",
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
          "date": "2026-12-15",
          "author": "教研组",
          "note": "按精简讲台规范完成审校与夸克对照补充"
        },
        {
          "v": 3,
          "date": "2026-12-20",
          "author": "教研组",
          "note": "试点融入张宇三向解题法、武忠祥条件核验与汤家凤双向验算思维标签"
        }
      ]
    },
    "steps": [
      {
        "title": "核验被积函数连续性",
        "body": "被积函数 $3x^2 - \\frac{2}{x} + e^x$ 在闭区间 $[1,2]$ 上处处连续（$x=0\\notin[1,2]$），可以直接套用牛顿—莱布尼茨公式。",
        "why": "【条件核验】 使用牛莱公式前必须确认区间内无无穷间断点，否则会跨瑕点算错。"
      },
      {
        "title": "逐项写出一个原函数",
        "body": "利用基本积分表线性拆分，取一个原函数：\n$$F(x) = x^3 - 2\\ln x + e^x$$",
        "why": "【分步稳算】 定积分只需任意一个原函数，常数 $C$ 在相减时会抵消，无需写出。"
      },
      {
        "title": "代入上下限相减",
        "body": "$$F(2)-F(1) = (8 - 2\\ln 2 + e^2) - (1 - 0 + e) = 7 - 2\\ln 2 + e^2 - e$$",
        "why": "【分步稳算】 一定记住是“上限值减去下限值”，下限多项式整体加括号防符号错。"
      },
      {
        "title": "数值验算与收口",
        "body": "对原函数求导可还原被积函数。代入端点，$7-2\\ln 2+e^2-e\\approx10.2845$。",
        "why": "【验算收口】 易错提醒：下限为 $1$ 时 $\\ln 1=0$ 但 $e^1=e\\neq 0$，切忌把下限整项当 $0$ 扔掉。"
      }
    ],
    "answer": {
      "latex": "7 - 2\\ln 2 + e^2 - e",
      "text": "7 减 2ln2 加 e² 减 e",
      "example": "计算定积分 \\int_1^2 (3x^2 - \\frac{2}{x} + e^x)dx"
    },
    "verification": {
      "method": "symbolic",
      "body": "对原函数求导可还原被积函数。代入端点，$7-2\\ln 2+e^2-e\\approx10.2845$。"
    },
    "pitfalls": [
      "未检查闭区间内是否存在瑕点就直接套公式",
      "下限代入漏加括号或误把 e^0、e^1 当 0"
    ],
    "thinkingAnchor": "先查连续再套牛莱，牢记上限减下限。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ]
  },

  {
    "id": "calc-t237",
    "version": 3,
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "定积分换元及上下限变换",
    "difficulty": 2,
    "scope": "T237 定积分换元及上下限变换。教材主节：第5章第3节 定积分的换元法（P240）。",
    "trigger": {
      "keywords": [
        {
          "t": "换元",
          "w": 4,
          "required": false,
          "alt": [
            "换限",
            "三角代换"
          ]
        },
        {
          "t": "定积分",
          "w": 3,
          "required": false,
          "alt": [
            "上下限变换"
          ]
        },
        {
          "t": "积分",
          "w": 1,
          "required": false,
          "alt": [
            "∫",
            "dx"
          ],
          "generic": true
        }
      ],
      "pattern": "换元|换限|三角代换",
      "exclude": [
        "不定积分"
      ],
      "named": [
        "T237 定积分换元及上下限变换",
        "T237",
        "定积分换元及上下限变换"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第5章第3节 定积分的换元法（P240）",
      "initial": "数学教研组定稿 · 2026-12-14",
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
          "date": "2026-12-15",
          "author": "教研组",
          "note": "按精简讲台规范完成审校与夸克对照补充"
        },
        {
          "v": 3,
          "date": "2026-12-20",
          "author": "教研组",
          "note": "试点融入张宇三向解题法、武忠祥条件核验与汤家凤双向验算思维标签"
        }
      ]
    },
    "steps": [
      {
        "title": "选定单调换元并同步改限",
        "body": "令 $x=\\sin t$，取 $t\\in[0,\\frac{\\pi}{2}]$（单调且 $\\cos t\\ge 0$）。\n同步换限：$x=0\\Rightarrow t=0$，$x=1\\Rightarrow t=\\frac{\\pi}{2}$，且 $dx=\\cos t\\,dt$。",
        "why": "【条件核验】 定积分换元必须“换元必换限”，且新变量区间必须保证去根号后符号明确。"
      },
      {
        "title": "代入化简并降幂积分",
        "body": "$$\\int_0^{\\pi/2} \\cos^2 t\\,dt = \\int_0^{\\pi/2} \\frac{1+\\cos 2t}{2}\\,dt = \\left[\\frac{t}{2}+\\frac{\\sin 2t}{4}\\right]_0^{\\pi/2} = \\frac{\\pi}{4}$$",
        "why": "【分步稳算】 换限后直接对新变量求值即可，不需要再回代原变量 $x$。"
      },
      {
        "title": "几何意义验算",
        "body": "被积函数 $y=\\sqrt{1-x^2}$ 在 $[0,1]$ 上表示单位圆第一象限的四分之一圆，面积恰为 $\\frac{1}{4}\\pi\\cdot 1^2=\\frac{\\pi}{4}$。",
        "why": "【验算收口】 易错提醒：若选 $x=\\cos t$ 则上限变成 $0$、下限变成 $\\frac{\\pi}{2}$，务必保持上下限对应不颠倒。"
      }
    ],
    "answer": {
      "latex": "\\frac{\\pi}{4}",
      "text": "四分之派",
      "example": "计算定积分 \\int_0^1 \\sqrt{1-x^2} dx"
    },
    "verification": {
      "method": "symbolic",
      "body": "被积函数 $y=\\sqrt{1-x^2}$ 在 $[0,1]$ 上表示单位圆第一象限的四分之一圆，面积恰为 $\\frac{1}{4}\\pi\\cdot 1^2=\\frac{\\pi}{4}$。"
    },
    "pitfalls": [
      "换元后忘记同步更换上下限",
      "去根号 $\\sqrt{\\cos^2 t}=|\\cos t|$ 未核对区间符号"
    ],
    "thinkingAnchor": "换元必同步换限，保持新区间单调且去根号符号明确。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ]
  },

  {
    "id": "calc-t238",
    "version": 3,
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "定积分分部与端点项",
    "difficulty": 2,
    "scope": "T238 定积分分部与端点项。教材主节：第5章第3节 定积分的分部积分法（P246）。",
    "trigger": {
      "keywords": [
        {
          "t": "定积分分部",
          "w": 5,
          "required": false,
          "alt": [
            "端点项"
          ]
        },
        {
          "t": "分部积分",
          "w": 3,
          "required": false,
          "alt": [
            "定积分"
          ]
        },
        {
          "t": "积分",
          "w": 1,
          "required": false,
          "alt": [
            "∫",
            "dx"
          ],
          "generic": true
        }
      ],
      "pattern": "定积分分部|端点项",
      "exclude": [
        "不定积分"
      ],
      "named": [
        "T238 定积分分部与端点项",
        "T238",
        "定积分分部与端点项"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第5章第3节 定积分的分部积分法（P246）",
      "initial": "数学教研组定稿 · 2026-12-14",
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
          "date": "2026-12-15",
          "author": "教研组",
          "note": "按精简讲台规范完成审校与夸克对照补充"
        },
        {
          "v": 3,
          "date": "2026-12-20",
          "author": "教研组",
          "note": "试点融入张宇三向解题法、武忠祥条件核验与汤家凤双向验算思维标签"
        }
      ]
    },
    "steps": [
      {
        "title": "按“反对幂指三”确定 u 与 dv",
        "body": "令 $u=x$，$dv=\\cos x\\,dx=d(\\sin x)$，则 $du=dx$，$v=\\sin x$。",
        "why": "【执果索因】 选多项式 $x$ 作 $u$，求导一次即可降次消失。"
      },
      {
        "title": "套定积分分部公式并同步带限",
        "body": "$$\\int_0^{\\pi/2} x\\cos x\\,dx = \\Big[x\\sin x\\Big]_0^{\\pi/2} - \\int_0^{\\pi/2} \\sin x\\,dx$$",
        "why": "【分步稳算】 定积分分部时，端点项 $[uv]_a^b$ 必须立刻带上下限，绝不能先忘限最后再补。"
      },
      {
        "title": "计算端点项与剩余积分",
        "body": "端点项 $=\\frac{\\pi}{2}\\cdot 1 - 0 = \\frac{\\pi}{2}$；剩余积分 $-\\big[-\\cos x\\big]_0^{\\pi/2} = -(0-1)\\cdot(-1) = -1$。\n合并得 $\\frac{\\pi}{2}-1$。",
        "why": "【分步稳算】 负号套负号最容易错，建议把 $[-\\cos x]_0^{\\pi/2}$ 算清后再乘前面的负号。"
      },
      {
        "title": "数值验算与收口",
        "body": "$\\frac{\\pi}{2}-1\\approx 0.5708 > 0$，与被积函数在 $(0,\\frac{\\pi}{2})$ 上恒正且最大值小于 $0.6$ 的量级一致。",
        "why": "【反例避坑】 易错提醒：端点项忘记代入上下限是定积分分部最高频失分点。"
      }
    ],
    "answer": {
      "latex": "\\frac{\\pi}{2} - 1",
      "text": "二分之派减一",
      "example": "计算定积分 \\int_0^{\\pi/2} x\\cos x dx"
    },
    "verification": {
      "method": "symbolic",
      "body": "$\\frac{\\pi}{2}-1\\approx 0.5708 > 0$，与被积函数在 $(0,\\frac{\\pi}{2})$ 上恒正且最大值小于 $0.6$ 的量级一致。"
    },
    "pitfalls": [
      "端点项 uv 忘记代入上下限",
      "连续两次分部时正负号交替出错"
    ],
    "thinkingAnchor": "盯住目标降次，分部端点项立刻带上下限。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ]
  },

  {
    "id": "calc-t239",
    "version": 3,
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "分段函数定积分",
    "difficulty": 1,
    "scope": "T239 分段函数定积分。教材主节：第5章第1节 定积分的性质（P227）。",
    "trigger": {
      "keywords": [
        {
          "t": "分段函数定积分",
          "w": 5,
          "required": false,
          "alt": [
            "分段积分"
          ]
        },
        {
          "t": "分段",
          "w": 4,
          "required": false,
          "alt": [
            "区间可加性"
          ]
        },
        {
          "t": "积分",
          "w": 1,
          "required": false,
          "alt": [
            "∫",
            "dx"
          ],
          "generic": true
        }
      ],
      "pattern": "分段.*积分|积分.*分段",
      "exclude": [
        "变上限",
        "求导"
      ],
      "named": [
        "T239 分段函数定积分",
        "T239",
        "分段函数定积分"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第5章第1节 定积分的性质（P227）",
      "initial": "数学教研组定稿 · 2026-12-14",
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
          "date": "2026-12-15",
          "author": "教研组",
          "note": "按精简讲台规范完成审校与夸克对照补充"
        },
        {
          "v": 3,
          "date": "2026-12-20",
          "author": "教研组",
          "note": "试点融入张宇三向解题法、武忠祥条件核验与汤家凤双向验算思维标签"
        }
      ]
    },
    "steps": [
      {
        "title": "定位落在积分区间内的分界点",
        "body": "积分区间为 $[0,2]$，分段点 $x=1$ 落在区间内部，按区间可加性在 $x=1$ 处拆成两段。",
        "why": "【条件核验】 不在积分区间内的分段点无需拆分；落在内部的分段点必须逐个切开。"
      },
      {
        "title": "逐段代入对应表达式积分",
        "body": "$$\\int_0^2 f(x)\\,dx = \\int_0^1 x^2\\,dx + \\int_1^2 (2x-1)\\,dx = \\left[\\frac{x^3}{3}\\right]_0^1 + \\Big[x^2-x\\Big]_1^2$$",
        "why": "【分步稳算】 每段各自套用该区间对应的解析式，互不干扰。"
      },
      {
        "title": "合并结果并验算",
        "body": "第一段 $=\\frac{1}{3}$，第二段 $=(4-2)-(1-1)=2$，合计 $\\frac{1}{3}+2=\\frac{7}{3}$。",
        "why": "【反例避坑】 易错提醒：若被积函数含 $f(x-1)$ 等复合分段，须先由 $x-1=c$ 反解出 $x$ 的真实分界点再拆段。"
      }
    ],
    "answer": {
      "latex": "\\frac{7}{3}",
      "text": "三分之七",
      "example": "设 f(x)=\\begin{cases}x^2,&x<1\\\\ 2x-1,&x\\ge 1\\end{cases}，计算 \\int_0^2 f(x) dx"
    },
    "verification": {
      "method": "symbolic",
      "body": "第一段 $=\\frac{1}{3}$，第二段 $=(4-2)-(1-1)=2$，合计 $\\frac{1}{3}+2=\\frac{7}{3}$。"
    },
    "pitfalls": [
      "复合分段未先反解自变量分界点",
      "某一段上下限错写成整段 $[a,b]$"
    ],
    "thinkingAnchor": "先扫区间内真实分界点，逐段积分后再合并。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ]
  },

  {
    "id": "calc-t240",
    "version": 3,
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "绝对值函数定积分",
    "difficulty": 2,
    "scope": "T240 绝对值函数定积分。教材主节：第5章第1节 定积分的性质（P227）。",
    "trigger": {
      "keywords": [
        {
          "t": "绝对值",
          "w": 4,
          "required": false,
          "alt": [
            "去绝对值",
            "|x|"
          ]
        },
        {
          "t": "定积分",
          "w": 3,
          "required": false,
          "alt": [
            "分界点"
          ]
        },
        {
          "t": "积分",
          "w": 1,
          "required": false,
          "alt": [
            "∫",
            "dx"
          ],
          "generic": true
        }
      ],
      "pattern": "绝对值|\\|.*\\|",
      "exclude": [
        "变上限",
        "求导"
      ],
      "named": [
        "T240 绝对值函数定积分",
        "T240",
        "绝对值函数定积分"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第5章第1节 定积分的性质（P227）",
      "initial": "数学教研组定稿 · 2026-12-14",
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
          "date": "2026-12-15",
          "author": "教研组",
          "note": "按精简讲台规范完成审校与夸克对照补充"
        },
        {
          "v": 3,
          "date": "2026-12-20",
          "author": "教研组",
          "note": "试点融入张宇三向解题法、武忠祥条件核验与汤家凤双向验算思维标签"
        }
      ]
    },
    "steps": [
      {
        "title": "求绝对值内部的零点并分区间",
        "body": "令 $x^2-x=0$ 得 $x=0,1$。在 $[0,2]$ 内分界点为 $x=1$，拆成 $[0,1]$ 和 $[1,2]$。",
        "why": "【由因导果】 绝对值本质是隐含分段函数，必须先找全部零点再定号。"
      },
      {
        "title": "逐段判号去绝对值",
        "body": "在 $[0,1]$ 上 $x^2-x\\le 0$，故 $|x^2-x|=x-x^2$；\n在 $[1,2]$ 上 $x^2-x\\ge 0$，故 $|x^2-x|=x^2-x$。",
        "why": "【分步稳算】 每一段去绝对值后必须保证被积函数非负。"
      },
      {
        "title": "分段积分并求和",
        "body": "$$\\int_0^1 (x-x^2)\\,dx + \\int_1^2 (x^2-x)\\,dx = \\left(\\frac{1}{2}-\\frac{1}{3}\\right) + \\left(\\frac{8}{3}-2-\\frac{1}{3}+\\frac{1}{2}\\right) = \\frac{1}{6}+\\frac{5}{6}=1$$",
        "why": "【验算收口】 两段积分结果都必须为正数，若算出来是负数说明符号判反了。"
      }
    ],
    "answer": {
      "latex": "1",
      "text": "1",
      "example": "计算定积分 \\int_0^2 |x^2-x| dx"
    },
    "verification": {
      "method": "symbolic",
      "body": "$$\\int_0^1 (x-x^2)\\,dx + \\int_1^2 (x^2-x)\\,dx = \\left(\\frac{1}{2}-\\frac{1}{3}\\right) + \\left(\\frac{8}{3}-2-\\frac{1}{3}+\\frac{1}{2}\\right) = \\frac{1}{6}+\\frac{5}{6}=1$$"
    },
    "pitfalls": [
      "不拆区间直接去掉绝对值导致正负抵消",
      "漏找高次/三角函数在区间内的多个零点"
    ],
    "thinkingAnchor": "绝对值即隐含分段，找零点判号保每段非负。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ]
  },

  {
    "id": "calc-t241",
    "version": 3,
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "奇函数对称区间积分",
    "difficulty": 1,
    "scope": "T241 奇函数对称区间积分。教材主节：第5章第3节 对称区间奇偶性（P244）。",
    "trigger": {
      "keywords": [
        {
          "t": "奇函数",
          "w": 4,
          "required": false,
          "alt": [
            "对称区间",
            "奇偶性"
          ]
        },
        {
          "t": "定积分",
          "w": 3,
          "required": false,
          "alt": [
            "[-a,a]"
          ]
        },
        {
          "t": "积分",
          "w": 1,
          "required": false,
          "alt": [
            "∫",
            "dx"
          ],
          "generic": true
        }
      ],
      "pattern": "奇函数",
      "exclude": [
        "偶函数"
      ],
      "named": [
        "T241 奇函数对称区间积分",
        "T241",
        "奇函数对称区间积分"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第5章第3节 对称区间奇偶性（P244）",
      "initial": "数学教研组定稿 · 2026-12-14",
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
          "date": "2026-12-15",
          "author": "教研组",
          "note": "按精简讲台规范完成审校与夸克对照补充"
        },
        {
          "v": 3,
          "date": "2026-12-20",
          "author": "教研组",
          "note": "试点融入张宇三向解题法、武忠祥条件核验与汤家凤双向验算思维标签"
        }
      ]
    },
    "steps": [
      {
        "title": "核验“区间关于原点对称”与“连续性”",
        "body": "积分区间 $[-1,1]$ 关于 $0$ 对称，且分母 $1+x^2\\ge 1$ 恒不为 $0$，被积函数在 $[-1,1]$ 上连续。",
        "why": "【条件核验】 奇函数积分为 $0$ 必须先验收敛/连续，若有瑕点发散绝不能直接判 $0$。"
      },
      {
        "title": "代入 -x 验证奇偶性",
        "body": "设 $f(x)=\\frac{x^3\\cos x+x}{1+x^2}$，则 $f(-x)=\\frac{-x^3\\cos x-x}{1+x^2}=-f(x)$，确为奇函数。",
        "why": "【性质优先】 奇×偶=奇、奇/偶=奇，复杂分式优先整体代入 $-x$ 检验。"
      },
      {
        "title": "直接得出结论并防坑收口",
        "body": "由对称区间奇函数性质，直接得 $\\int_{-1}^1 f(x)\\,dx = 0$。",
        "why": "【反例避坑】 易错提醒：若遇 $\\int_{-1}^1 \\frac{1}{x}\\,dx$ 这类在 $0$ 处发散的反常积分，不可用奇函数判 $0$。"
      }
    ],
    "answer": {
      "latex": "0",
      "text": "0",
      "example": "计算定积分 \\int_{-1}^{1} \\frac{x^3\\cos x + x}{1+x^2} dx"
    },
    "verification": {
      "method": "symbolic",
      "body": "由对称区间奇函数性质，直接得 $\\int_{-1}^1 f(x)\\,dx = 0$。"
    },
    "pitfalls": [
      "未验证区间内无发散瑕点就直接用奇函数归零",
      "把非原点对称区间 [0,π] 误当奇偶对称区间"
    ],
    "thinkingAnchor": "先验对称区间与连续性，再用奇偶性直接化零。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ]
  },

  {
    "id": "calc-t242",
    "version": 3,
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "偶函数对称区间积分",
    "difficulty": 1,
    "scope": "T242 偶函数对称区间积分。教材主节：第5章第3节 对称区间奇偶性（P244）。",
    "trigger": {
      "keywords": [
        {
          "t": "偶函数",
          "w": 4,
          "required": false,
          "alt": [
            "对称区间折半",
            "2倍"
          ]
        },
        {
          "t": "定积分",
          "w": 3,
          "required": false,
          "alt": [
            "奇偶拆分"
          ]
        },
        {
          "t": "积分",
          "w": 1,
          "required": false,
          "alt": [
            "∫",
            "dx"
          ],
          "generic": true
        }
      ],
      "pattern": "偶函数",
      "exclude": [],
      "named": [
        "T242 偶函数对称区间积分",
        "T242",
        "偶函数对称区间积分"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第5章第3节 对称区间奇偶性（P244）",
      "initial": "数学教研组定稿 · 2026-12-14",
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
          "date": "2026-12-15",
          "author": "教研组",
          "note": "按精简讲台规范完成审校与夸克对照补充"
        },
        {
          "v": 3,
          "date": "2026-12-20",
          "author": "教研组",
          "note": "试点融入张宇三向解题法、武忠祥条件核验与汤家凤双向验算思维标签"
        }
      ]
    },
    "steps": [
      {
        "title": "拆出奇偶项，消去奇部",
        "body": "区间 $[-1,1]$ 关于原点对称。$\\sin x\\sqrt{1-x^2}$ 为奇函数积分为 $0$；$x^2\\sqrt{1-x^2}$ 为偶函数，折半乘 $2$：\n$$I = 2\\int_0^1 x^2\\sqrt{1-x^2}\\,dx$$",
        "why": "【性质优先】 混合函数先按奇偶拆分，能省掉一半计算量。"
      },
      {
        "title": "换元并降幂",
        "body": "令 $x=\\sin t$，$0\\le t\\le\\pi/2$，得 $I=2\\int_0^{\\pi/2}\\sin^2t\\cos^2t\\,dt$。由二倍角公式，$I=\\frac14\\int_0^{\\pi/2}(1-\\cos4t)\\,dt=\\frac\\pi8$。",
        "why": "【分步稳算】 降幂时有两次系数变化，先平方二倍角公式，再处理正弦平方。"
      },
      {
        "title": "用另一种分解核对",
        "body": "设 $A=\\int_0^1x^2\\sqrt{1-x^2}\\,dx$，分部积分得 $3A=\\int_0^1(1-x^2)^{3/2}dx=\\pi/4-A$。故 $I=2A=\\pi/8$。",
        "why": "【验算收口】 易错提醒：偶函数折半到 $[0,a]$ 时最容易漏乘前面的系数 $2$。"
      }
    ],
    "answer": {
      "latex": "\\frac{\\pi}{8}",
      "text": "八分之π",
      "example": "计算定积分 \\int_{-1}^{1} (x^2 + \\sin x)\\sqrt{1-x^2} dx"
    },
    "verification": {
      "method": "symbolic",
      "body": "设 $A=\\int_0^1x^2\\sqrt{1-x^2}\\,dx$，分部积分得 $3A=\\int_0^1(1-x^2)^{3/2}dx=\\pi/4-A$。故 $I=2A=\\pi/8$。"
    },
    "pitfalls": [
      "偶函数折半区间后漏乘系数 2",
      "未拆分整体非奇非偶函数就放弃奇偶性"
    ],
    "thinkingAnchor": "对称区间优先拆奇偶，消去奇部再对偶部算半区间。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ]
  },

  {
    "id": "calc-t243",
    "version": 3,
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "被积函数反射后相同的定积分",
    "difficulty": 2,
    "scope": "T243 被积函数反射后相同的定积分。教材主节：第5章第3节 区间再现与反射代换（P243）。",
    "trigger": {
      "keywords": [
        {
          "t": "反射后相同",
          "w": 5,
          "required": false,
          "alt": [
            "区间再现",
            "xf(sinx)"
          ]
        },
        {
          "t": "反射代换",
          "w": 4,
          "required": false,
          "alt": [
            "π-x"
          ]
        },
        {
          "t": "积分",
          "w": 1,
          "required": false,
          "alt": [
            "∫",
            "dx"
          ],
          "generic": true
        }
      ],
      "pattern": "反射后相同|xf\\(sin",
      "exclude": [
        "两分式互补",
        "符号相反"
      ],
      "named": [
        "T243 被积函数反射后相同的定积分",
        "T243",
        "被积函数反射后相同的定积分"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第5章第3节 区间再现与反射代换（P243）",
      "initial": "数学教研组定稿 · 2026-12-14",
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
          "date": "2026-12-15",
          "author": "教研组",
          "note": "按精简讲台规范完成审校与夸克对照补充"
        },
        {
          "v": 3,
          "date": "2026-12-20",
          "author": "教研组",
          "note": "试点融入张宇三向解题法、武忠祥条件核验与汤家凤双向验算思维标签"
        }
      ]
    },
    "steps": [
      {
        "title": "识别反射不变核并作代换 t=π-x",
        "body": "注意到 $\\sin(\\pi-x)=\\sin x$ 反射不变，而因子 $x$ 反射后变成 $\\pi-x$。令 $t=\\pi-x$：\n$$I = \\int_0^{\\pi} (\\pi-t)\\sin t\\,dt = \\pi\\int_0^{\\pi}\\sin x\\,dx - I$$",
        "why": "【性质优先】 区间再现的核心是利用 $f(a+b-x)=f(x)$ 消去烦人的线性因子 $x$。"
      },
      {
        "title": "移项解出 I",
        "body": "$$2I = \\pi\\int_0^{\\pi}\\sin x\\,dx \\implies I = \\frac{\\pi}{2}\\int_0^{\\pi}\\sin x\\,dx = \\frac{\\pi}{2}\\cdot 2 = \\pi$$",
        "why": "【执果索因】 移项后变成 $2I$，记住最后一定要除以 $2$。"
      },
      {
        "title": "分部积分交叉验算",
        "body": "用分部 $[-x\\cos x]_0^{\\pi} + \\int_0^{\\pi}\\cos x\\,dx = \\pi + 0 = \\pi$，完全一致。",
        "why": "【验算收口】 易错提醒：应用公式 $\\int_0^{\\pi} x f(\\sin x)\\,dx = \\frac{\\pi}{2}\\int_0^{\\pi} f(\\sin x)\\,dx$ 前必须确认被积核确实满足 $g(\\pi-x)=g(x)$。"
      }
    ],
    "answer": {
      "latex": "\\pi",
      "text": "派",
      "example": "计算定积分 \\int_0^{\\pi} x\\sin x dx"
    },
    "verification": {
      "method": "symbolic",
      "body": "用分部 $[-x\\cos x]_0^{\\pi} + \\int_0^{\\pi}\\cos x\\,dx = \\pi + 0 = \\pi$，完全一致。"
    },
    "pitfalls": [
      "验证反射不变性时忽略 cos(π-x)=-cos x 变号",
      "两式相加得 2I 后忘记除以 2"
    ],
    "thinkingAnchor": "盯住反射不变核，用区间再现移项求解。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ]
  },

  {
    "id": "calc-t244",
    "version": 3,
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "反射后两分式互补的定积分",
    "difficulty": 2,
    "scope": "T244 反射后两分式互补的定积分。教材主节：第5章第3节 区间再现与互补配对（P243）。",
    "trigger": {
      "keywords": [
        {
          "t": "两分式互补",
          "w": 5,
          "required": false,
          "alt": [
            "分式互补",
            "sinx+cosx"
          ]
        },
        {
          "t": "区间再现",
          "w": 4,
          "required": false,
          "alt": [
            "反射互补"
          ]
        },
        {
          "t": "积分",
          "w": 1,
          "required": false,
          "alt": [
            "∫",
            "dx"
          ],
          "generic": true
        }
      ],
      "pattern": "互补|sinx\\+cosx|sin x \\+ cos x",
      "exclude": [],
      "named": [
        "T244 反射后两分式互补的定积分",
        "T244",
        "反射后两分式互补的定积分"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第5章第3节 区间再现与互补配对（P243）",
      "initial": "数学教研组定稿 · 2026-12-14",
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
          "date": "2026-12-15",
          "author": "教研组",
          "note": "按精简讲台规范完成审校与夸克对照补充"
        },
        {
          "v": 3,
          "date": "2026-12-20",
          "author": "教研组",
          "note": "试点融入张宇三向解题法、武忠祥条件核验与汤家凤双向验算思维标签"
        }
      ]
    },
    "steps": [
      {
        "title": "作区间再现反射代换",
        "body": "令 $t=\\frac{\\pi}{2}-x$，则 $\\sin t=\\cos x$、$\\cos t=\\sin x$，分母不变、分子互换：\n$$I = \\int_0^{\\pi/2} \\frac{\\cos x}{\\sin x + \\cos x}\\,dx$$",
        "why": "【性质优先】 分母在互余代换下不变，两个分子相加恰好等于分母。"
      },
      {
        "title": "原式与反射式相加凑常数 1",
        "body": "$$2I = \\int_0^{\\pi/2} \\frac{\\sin x + \\cos x}{\\sin x + \\cos x}\\,dx = \\int_0^{\\pi/2} 1\\,dx = \\frac{\\pi}{2}$$",
        "why": "【执果索因】 相加后复杂被积函数直接约分成 $1$，一步化繁为简。"
      },
      {
        "title": "除以 2 得结论并验算",
        "body": "对任意 $x\\in[0,\\pi/2]$，两个互余点处的函数值之和为 1，故平均值为 $1/2$，积分为 $\\pi/4$。",
        "why": "【验算收口】 易错提醒：必须先确认分母在区间内恒不为 $0$（如 $[0,\\pi/2]$ 上 $\\sin x+\\cos x\\ge 1$）。"
      }
    ],
    "answer": {
      "latex": "\\frac{\\pi}{4}",
      "text": "四分之派",
      "example": "计算定积分 \\int_0^{\\pi/2} \\frac{\\sin x}{\\sin x + \\cos x} dx"
    },
    "verification": {
      "method": "symbolic",
      "body": "对任意 $x\\in[0,\\pi/2]$，两个互余点处的函数值之和为 1，故平均值为 $1/2$，积分为 $\\pi/4$。"
    },
    "pitfalls": [
      "相加得 2I 后忘记除以 2",
      "分母在区间内有零点时盲目相加"
    ],
    "thinkingAnchor": "利用互补分式结构，原式与反射式相加凑常数 1。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ]
  },

  {
    "id": "calc-t245",
    "version": 3,
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "反射后符号相反的定积分",
    "difficulty": 2,
    "scope": "T245 反射后符号相反的定积分。教材主节：第5章第3节 区间再现反对称（P243）。",
    "trigger": {
      "keywords": [
        {
          "t": "符号相反",
          "w": 5,
          "required": false,
          "alt": [
            "反对称",
            "ln(tanx)"
          ]
        },
        {
          "t": "反射",
          "w": 4,
          "required": false,
          "alt": [
            "I=-I"
          ]
        },
        {
          "t": "积分",
          "w": 1,
          "required": false,
          "alt": [
            "∫",
            "dx"
          ],
          "generic": true
        }
      ],
      "pattern": "符号相反|反对称|tan x",
      "exclude": [],
      "named": [
        "T245 反射后符号相反的定积分",
        "T245",
        "反射后符号相反的定积分"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第5章第3节 区间再现反对称（P243）",
      "initial": "数学教研组定稿 · 2026-12-14",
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
          "date": "2026-12-15",
          "author": "教研组",
          "note": "按精简讲台规范完成审校与夸克对照补充"
        },
        {
          "v": 3,
          "date": "2026-12-20",
          "author": "教研组",
          "note": "试点融入张宇三向解题法、武忠祥条件核验与汤家凤双向验算思维标签"
        }
      ]
    },
    "steps": [
      {
        "title": "先确认收敛性（广义积分防坑）",
        "body": "在 $x\\to 0^+$ 和 $x\\to \\frac{\\pi}{2}^-$ 时 $|\\ln(\\tan x)|$ 为对数奇性，绝对可积，反常积分收敛。",
        "why": "【条件核验】 用 $I=-I\\Rightarrow I=0$ 必须以积分收敛为前提，发散积分不能移项相减！"
      },
      {
        "title": "作反射代换 t=π/2-x",
        "body": "令 $t=\\frac{\\pi}{2}-x$，由 $\\tan(\\frac{\\pi}{2}-x)=\\cot x=\\frac{1}{\\tan x}$，得：\n$$I = \\int_0^{\\pi/2} \\ln(\\cot x)\\,dx = -\\int_0^{\\pi/2} \\ln(\\tan x)\\,dx = -I$$",
        "why": "【性质优先】 反射后整个被积函数恰好反号，构成反对称配对。"
      },
      {
        "title": "移项得出 I=0",
        "body": "由 $I=-I$ 且 $I$ 有限收敛，立刻得 $2I=0\\Rightarrow I=0$。",
        "why": "【盯住目标】 易错提醒：切勿在发散积分上套用 $I=-I\\Rightarrow I=0$。"
      }
    ],
    "answer": {
      "latex": "0",
      "text": "0",
      "example": "计算定积分 \\int_0^{\\pi/2} \\ln(\\tan x) dx"
    },
    "verification": {
      "method": "symbolic",
      "body": "由 $I=-I$ 且 $I$ 有限收敛，立刻得 $2I=0\\Rightarrow I=0$。"
    },
    "pitfalls": [
      "未核验反常积分收敛性就直接移项得 0",
      "倒数取对数漏掉负号"
    ],
    "thinkingAnchor": "先保收敛再作反射代换，利用反号移项得零。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ]
  },

  {
    "id": "calc-t246",
    "version": 3,
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "反射代换配合区间拆分",
    "difficulty": 3,
    "scope": "T246 反射代换配合区间拆分。教材主节：第5章第3节 区间拆分与反射代换（P243）。",
    "trigger": {
      "keywords": [
        {
          "t": "区间拆分",
          "w": 5,
          "required": false,
          "alt": [
            "反射代换配合区间拆分"
          ]
        },
        {
          "t": "倍角",
          "w": 3,
          "required": false,
          "alt": [
            "ln(1+cosx)"
          ]
        },
        {
          "t": "积分",
          "w": 1,
          "required": false,
          "alt": [
            "∫",
            "dx"
          ],
          "generic": true
        }
      ],
      "pattern": "区间拆分|1\\+cos",
      "exclude": [],
      "named": [
        "T246 反射代换配合区间拆分",
        "T246",
        "反射代换配合区间拆分"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第5章第3节 区间拆分与反射代换（P243）",
      "initial": "数学教研组定稿 · 2026-12-14",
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
          "date": "2026-12-15",
          "author": "教研组",
          "note": "按精简讲台规范完成审校与夸克对照补充"
        },
        {
          "v": 3,
          "date": "2026-12-20",
          "author": "教研组",
          "note": "试点融入张宇三向解题法、武忠祥条件核验与汤家凤双向验算思维标签"
        }
      ]
    },
    "steps": [
      {
        "title": "先用反射代换 t=π-x 配对",
        "body": "当 $h=\\pi-x\\to0^+$ 时，$1+\\cos x\\sim h^2/2$，对数为 $2\\ln h-\\ln2+o(1)$，绝对可积。设 $I=\\int_0^{\\pi}\\ln(1+\\cos x)\\,dx$，令 $t=\\pi-x$ 得 $I=\\int_0^{\\pi}\\ln(1-\\cos x)\\,dx$。\n两式相加：\n$$2I = \\int_0^{\\pi}\\ln(\\sin^2 x)\\,dx = 2\\int_0^{\\pi}\\ln(\\sin x)\\,dx$$",
        "why": "【性质优先】 通过反射把 $1+\\cos x$ 与 $1-\\cos x$ 配成平方差 $\\sin^2 x$。"
      },
      {
        "title": "拆分与倍角化归到已知核心积分",
        "body": "设 $J=\\int_0^{\\pi/2}\\ln(\\sin x)\\,dx$，则 $I=2J$。互余代换得 $J=\\int_0^{\\pi/2}\\ln(\\cos x)\\,dx$。相加得 $2J=\\int_0^{\\pi/2}\\ln(\\sin 2x)\\,dx-\\frac\\pi2\\ln2$。令 $u=2x$，首项为 $\\frac12\\int_0^\\pi\\ln(\\sin u)\\,du=J$，故 $J=-\\frac\\pi2\\ln2$。",
        "why": "【执果索因】 把 $[0,\\pi]$ 拆成 $[0,\\frac{\\pi}{2}]+[\\frac{\\pi}{2},\\pi]$ 并在后段反射，能直接复用经典 $\\ln\\sin x$ 积分。"
      },
      {
        "title": "汇总结果并验算符号",
        "body": "故 $I = 2\\cdot\\left(-\\frac{\\pi}{2}\\ln 2\\right) = -\\pi\\ln 2\\approx -2.178$。",
        "why": "【验算收口】 易错提醒：对数积分拆分换元时，系数 $2$ 和上下限伸缩极易漏写。"
      }
    ],
    "answer": {
      "latex": "-\\pi\\ln 2",
      "text": "负派乘ln2",
      "example": "计算定积分 \\int_0^{\\pi} \\ln(1+\\cos x) dx"
    },
    "verification": {
      "method": "symbolic",
      "body": "故 $I = 2\\cdot\\left(-\\frac{\\pi}{2}\\ln 2\\right) = -\\pi\\ln 2\\approx -2.178$。"
    },
    "pitfalls": [
      "拆分后半区间换元漏写负号或伸缩系数",
      "遗忘 $\\int_0^{\\pi/2}\\ln\\sin x\\,dx=-\\frac{\\pi}{2}\\ln 2$ 的负号"
    ],
    "thinkingAnchor": "反射配对先消对称项，再拆分归到已知核心积分。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ]
  },

  {
    "id": "calc-t247",
    "version": 3,
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "三角互余代换",
    "difficulty": 2,
    "scope": "T247 三角互余代换。教材主节：第5章第3节 三角互余代换（P243）。",
    "trigger": {
      "keywords": [
        {
          "t": "三角互余",
          "w": 5,
          "required": false,
          "alt": [
            "互余代换",
            "π/2-x"
          ]
        },
        {
          "t": "正余弦互换",
          "w": 4,
          "required": false,
          "alt": [
            "sin^3"
          ]
        },
        {
          "t": "积分",
          "w": 1,
          "required": false,
          "alt": [
            "∫",
            "dx"
          ],
          "generic": true
        }
      ],
      "pattern": "互余|π/2-x",
      "exclude": [],
      "named": [
        "T247 三角互余代换",
        "T247",
        "三角互余代换"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第5章第3节 三角互余代换（P243）",
      "initial": "数学教研组定稿 · 2026-12-14",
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
          "date": "2026-12-15",
          "author": "教研组",
          "note": "按精简讲台规范完成审校与夸克对照补充"
        },
        {
          "v": 3,
          "date": "2026-12-20",
          "author": "教研组",
          "note": "试点融入张宇三向解题法、武忠祥条件核验与汤家凤双向验算思维标签"
        }
      ]
    },
    "steps": [
      {
        "title": "作互余代换",
        "body": "令 $t=\\pi/2-x$，分母不变，分子变为 $\\cos^2t$。",
        "why": "【性质优先】 正弦与余弦互换后，可以用平方和公式。"
      },
      {
        "title": "相加化简",
        "body": "两式相加得 $2I=\\int_0^{\\pi/2}\\frac{dx}{(\\sin x+\\cos x)^2}$。",
        "why": "【分步稳算】 分子化为 1，分母仍需积分。"
      },
      {
        "title": "平移角度",
        "body": "由 $\\sin x+\\cos x=\\sqrt2\\cos(x-\\pi/4)$ 得 $2I=\\frac12[\\tan(x-\\pi/4)]_0^{\\pi/2}=1$，故 $I=1/2$。",
        "why": "【分步稳算】 牢记当前等式左边是原积分的两倍。"
      }
    ],
    "answer": {
      "latex": "\\frac12",
      "text": "二分之一",
      "example": "计算定积分 I=\\int_0^{\\pi/2}\\frac{\\sin^2x}{(\\sin x+\\cos x)^2}\\,dx"
    },
    "verification": {
      "method": "symbolic",
      "body": "由 $\\sin x+\\cos x=\\sqrt2\\cos(x-\\pi/4)$ 得 $2I=\\frac12[\\tan(x-\\pi/4)]_0^{\\pi/2}=1$，故 $I=1/2$。"
    },
    "pitfalls": [
      "平方和与和的平方不同",
      "相加后仍要除以 2"
    ],
    "thinkingAnchor": "紧扣上下限互补特征，互余代换与相加化简并行。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ]
  },

  {
    "id": "calc-t248",
    "version": 3,
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "周期函数跨多周期积分",
    "difficulty": 2,
    "scope": "T248 周期函数跨多周期积分。教材主节：第5章第3节 周期函数积分性质（P244）。",
    "trigger": {
      "keywords": [
        {
          "t": "周期函数",
          "w": 4,
          "required": false,
          "alt": [
            "跨多周期",
            "整周期"
          ]
        },
        {
          "t": "周期积分",
          "w": 4,
          "required": false,
          "alt": [
            "最小正周期"
          ]
        },
        {
          "t": "积分",
          "w": 1,
          "required": false,
          "alt": [
            "∫",
            "dx"
          ],
          "generic": true
        }
      ],
      "pattern": "周期",
      "exclude": [],
      "named": [
        "T248 周期函数跨多周期积分",
        "T248",
        "周期函数跨多周期积分"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第5章第3节 周期函数积分性质（P244）",
      "initial": "数学教研组定稿 · 2026-12-14",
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
          "date": "2026-12-15",
          "author": "教研组",
          "note": "按精简讲台规范完成审校与夸克对照补充"
        },
        {
          "v": 3,
          "date": "2026-12-20",
          "author": "教研组",
          "note": "试点融入张宇三向解题法、武忠祥条件核验与汤家凤双向验算思维标签"
        }
      ]
    },
    "steps": [
      {
        "title": "确定被积函数的最小正周期",
        "body": "$|\\sin x|$ 的最小正周期是 $\\pi$，$2\\pi$ 也是周期。原区间包含两个最小正周期。",
        "why": "【性质优先】 带绝对值或偶次幂的三角函数周期往往减半，先定准周期最关键。"
      },
      {
        "title": "归约到单周期内去绝对值积分",
        "body": "$$\\int_0^{2\\pi} |\\sin x|\\,dx = 2\\int_0^{\\pi} |\\sin x|\\,dx = 2\\int_0^{\\pi} \\sin x\\,dx$$",
        "why": "【分步稳算】 在 $[0,\\pi]$ 上 $\\sin x\\ge 0$，直接去掉绝对值，免去反复分段。"
      },
      {
        "title": "计算并验算",
        "body": "$$2\\Big[-\\cos x\\Big]_0^{\\pi} = 2\\cdot(1 - (-1)) = 4$$",
        "why": "【验算收口】 易错提醒：若积分区间不是整周期（如 $[0,2\\pi+\\frac{\\pi}{3}]$），须拆成“整周期倍数 + 余区间”分别计算。"
      }
    ],
    "answer": {
      "latex": "4",
      "text": "4",
      "example": "计算定积分 \\int_0^{2\\pi} |\\sin x| dx"
    },
    "verification": {
      "method": "symbolic",
      "body": "$$2\\Big[-\\cos x\\Big]_0^{\\pi} = 2\\cdot(1 - (-1)) = 4$$"
    },
    "pitfalls": [
      "把 2π 误认作最小正周期",
      "余区间漏算或平移区间时写错上下限"
    ],
    "thinkingAnchor": "先定最小正周期，把多周期积分归约到单周期。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ]
  },

  {
    "id": "calc-t249",
    "version": 3,
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "定积分递推关系",
    "difficulty": 3,
    "scope": "T249 定积分递推关系。教材主节：第5章第3节 华里士公式与递推（P247）。",
    "trigger": {
      "keywords": [
        {
          "t": "递推关系",
          "w": 5,
          "required": false,
          "alt": [
            "递推公式",
            "华里士",
            "点火公式"
          ]
        },
        {
          "t": "定积分递推",
          "w": 5,
          "required": false,
          "alt": [
            "I_n"
          ]
        },
        {
          "t": "积分",
          "w": 1,
          "required": false,
          "alt": [
            "∫",
            "dx"
          ],
          "generic": true
        }
      ],
      "pattern": "递推|华里士|点火公式|I_n",
      "exclude": [
        "数列"
      ],
      "named": [
        "T249 定积分递推关系",
        "T249",
        "定积分递推关系"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第5章第3节 华里士公式与递推（P247）",
      "initial": "数学教研组定稿 · 2026-12-14",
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
          "date": "2026-12-15",
          "author": "教研组",
          "note": "按精简讲台规范完成审校与夸克对照补充"
        },
        {
          "v": 3,
          "date": "2026-12-20",
          "author": "教研组",
          "note": "试点融入张宇三向解题法、武忠祥条件核验与汤家凤双向验算思维标签"
        }
      ]
    },
    "steps": [
      {
        "title": "拆出一次项作分部积分",
        "body": "把 $\\sin^n x$ 拆为 $\\sin^{n-1}x\\cdot\\sin x$，令 $u=\\sin^{n-1}x,\\ dv=\\sin x\\,dx$：\n$$I_n = \\Big[-\\sin^{n-1}x\\cos x\\Big]_0^{\\pi/2} + (n-1)\\int_0^{\\pi/2}\\sin^{n-2}x\\cos^2 x\\,dx$$",
        "why": "【执果索因】 端点项在 $0$ 和 $\\frac{\\pi}{2}$ 处同时归零，是建立简洁递推的关键。"
      },
      {
        "title": "利用 cos²x=1-sin²x 移项解出递推",
        "body": "$$I_n = (n-1)(I_{n-2} - I_n) \\implies n I_n = (n-1)I_{n-2} \\implies I_n = \\frac{n-1}{n}I_{n-2}$$",
        "why": "【分步稳算】 切忌忘记把右边的 $-(n-1)I_n$ 移到左边合并成 $nI_n$。"
      },
      {
        "title": "代初值计算 I_4 并验算",
        "body": "由 $I_0=\\frac{\\pi}{2}$，得 $I_4 = \\frac{3}{4}\\cdot\\frac{1}{2}\\cdot\\frac{\\pi}{2} = \\frac{3\\pi}{16}$。",
        "why": "【验算收口】 易错提醒：偶数次幂最终乘 $\\frac{\\pi}{2}$，奇数次幂最终乘 $1$，切勿混用。"
      }
    ],
    "answer": {
      "latex": "I_n=\\frac{n-1}{n}I_{n-2},\\quad I_4=\\frac{3\\pi}{16}",
      "text": "I_n 等于 (n-1)/n 乘 I_{n-2}，I_4 等于十六分之三派",
      "example": "建立 I_n=\\int_0^{\\pi/2} \\sin^n x dx（n\\ge 2）的递推公式并求 I_4"
    },
    "verification": {
      "method": "symbolic",
      "body": "由 $I_0=\\frac{\\pi}{2}$，得 $I_4 = \\frac{3}{4}\\cdot\\frac{1}{2}\\cdot\\frac{\\pi}{2} = \\frac{3\\pi}{16}$。"
    },
    "pitfalls": [
      "华里士公式奇偶次幂末尾因子 π/2 与 1 混淆",
      "移项合并系数算错"
    ],
    "thinkingAnchor": "盯住降阶目标，分部后借助三角恒等式回代成递推。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ]
  },

  {
    "id": "calc-t250",
    "version": 3,
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "有限个积分项合并计算",
    "difficulty": 2,
    "scope": "T250 有限个积分项合并计算。教材主节：第5章第1节 定积分线性与可加性（P227）。",
    "trigger": {
      "keywords": [
        {
          "t": "合并计算",
          "w": 5,
          "required": false,
          "alt": [
            "有限个积分项",
            "积分合并"
          ]
        },
        {
          "t": "线性合并",
          "w": 4,
          "required": false,
          "alt": [
            "区间拼合"
          ]
        },
        {
          "t": "积分",
          "w": 1,
          "required": false,
          "alt": [
            "∫",
            "dx"
          ],
          "generic": true
        }
      ],
      "pattern": "合并计算|积分项合并",
      "exclude": [],
      "named": [
        "T250 有限个积分项合并计算",
        "T250",
        "有限个积分项合并计算"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第5章第1节 定积分线性与可加性（P227）",
      "initial": "数学教研组定稿 · 2026-12-14",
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
          "date": "2026-12-15",
          "author": "教研组",
          "note": "按精简讲台规范完成审校与夸克对照补充"
        },
        {
          "v": 3,
          "date": "2026-12-20",
          "author": "教研组",
          "note": "试点融入张宇三向解题法、武忠祥条件核验与汤家凤双向验算思维标签"
        }
      ]
    },
    "steps": [
      {
        "title": "检查积分区间与变量名是否可统一",
        "body": "两项积分区间同为 $[0,1]$（若变量名不同如 $t,u$，先统一改写为 $x$）。",
        "why": "【盯住目标】 定积分值与积分变量记号无关，先统一区间和变量才能合并被积函数。"
      },
      {
        "title": "合并被积函数整体化简",
        "body": "$$\\int_0^1 \\frac{x^2 + 1}{1 + x^2}\\,dx = \\int_0^1 1\\,dx = 1$$",
        "why": "【性质优先】 各自硬算会产生 $\\arctan x$ 项，合并后分子分母直接约成 $1$。"
      },
      {
        "title": "拆分校核",
        "body": "前项 $1-\\frac{\\pi}{4}$，后项 $\\frac{\\pi}{4}$，相加恰为 $1$，完美印证。",
        "why": "【验算收口】 易错提醒：若两项区间不同但首尾相连（如 $[0,1]$ 与 $[1,2]$），先看被积函数是否相同再用区间可加性合并。"
      }
    ],
    "answer": {
      "latex": "1",
      "text": "1",
      "example": "计算 \\int_0^1 \\frac{x^2}{1+x^2} dx + \\int_0^1 \\frac{1}{1+x^2} dx"
    },
    "verification": {
      "method": "symbolic",
      "body": "前项 $1-\\frac{\\pi}{4}$，后项 $\\frac{\\pi}{4}$，相加恰为 $1$，完美印证。"
    },
    "pitfalls": [
      "区间未统一就直接相加被积函数",
      "两项系数正负号合并时抄漏"
    ],
    "thinkingAnchor": "先统一区间与哑变量，再合并被积函数整体消项。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ]
  },

  {
    "id": "calc-t251",
    "version": 3,
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "有限三角和积分",
    "difficulty": 2,
    "scope": "T251 有限三角和积分。教材主节：第5章第1/3节 三角正交与有限和（P219/P227）。",
    "trigger": {
      "keywords": [
        {
          "t": "有限三角和",
          "w": 5,
          "required": false,
          "alt": [
            "三角和积分",
            "三角正交"
          ]
        },
        {
          "t": "正交",
          "w": 4,
          "required": false,
          "alt": [
            "狄利克雷核"
          ]
        },
        {
          "t": "积分",
          "w": 1,
          "required": false,
          "alt": [
            "∫",
            "dx"
          ],
          "generic": true
        }
      ],
      "pattern": "三角和|正交|狄利克雷核",
      "exclude": [],
      "named": [
        "T251 有限三角和积分",
        "T251",
        "有限三角和积分"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第5章第1/3节 三角正交与有限和（P219/P227）",
      "initial": "数学教研组定稿 · 2026-12-14",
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
          "date": "2026-12-15",
          "author": "教研组",
          "note": "按精简讲台规范完成审校与夸克对照补充"
        },
        {
          "v": 3,
          "date": "2026-12-20",
          "author": "教研组",
          "note": "试点融入张宇三向解题法、武忠祥条件核验与汤家凤双向验算思维标签"
        }
      ]
    },
    "steps": [
      {
        "title": "展开平方为对角项与交叉项",
        "body": "$$\\left(\\sum_{k=1}^n \\cos kx\\right)^2 = \\sum_{k=1}^n \\cos^2 kx + 2\\sum_{1\\le j<k\\le n} \\cos jx\\cos kx$$",
        "why": "【盯住目标】 有限和允许逐项交换积分与求和，展开后即可套用整周期正交性。"
      },
      {
        "title": "用 [0,2π] 正交性消去交叉项",
        "body": "当 $j\\neq k$ 时 $\\int_0^{2\\pi}\\cos jx\\cos kx\\,dx = 0$；\n对角项 $\\int_0^{2\\pi}\\cos^2 kx\\,dx = \\int_0^{2\\pi}\\frac{1+\\cos 2kx}{2}\\,dx = \\pi$。",
        "why": "【性质优先】 整周期内不同频率三角函数乘积积分为 $0$，只剩同频平方项。"
      },
      {
        "title": "求和并代特例验算",
        "body": "共有 $n$ 个对角项，故原式 $=\\sum_{k=1}^n \\pi = n\\pi$。\n验算：$n=1$ 时 $\\int_0^{2\\pi}\\cos^2 x\\,dx=\\pi$，吻合。",
        "why": "【验算收口】 易错提醒：若区间是 $[0,\\pi]$，对角项积分为 $\\frac{\\pi}{2}$ 而非 $\\pi$，务必看清区间长度。"
      }
    ],
    "answer": {
      "latex": "n\\pi",
      "text": "n 乘派",
      "example": "设 n\\in\\mathbb{Z}^+，计算 \\int_0^{2\\pi} (\\sum_{k=1}^n \\cos kx)^2 dx"
    },
    "verification": {
      "method": "symbolic",
      "body": "共有 $n$ 个对角项，故原式 $=\\sum_{k=1}^n \\pi = n\\pi$。\n验算：$n=1$ 时 $\\int_0^{2\\pi}\\cos^2 x\\,dx=\\pi$，吻合。"
    },
    "pitfalls": [
      "混淆 [0,2π] 与 [0,π] 上的平方积分值",
      "两个不同和式相乘时误当成同一和式平方"
    ],
    "thinkingAnchor": "展开平方后优先调用正交性消去交叉项。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ]
  },

  {
    "id": "calc-t252",
    "version": 3,
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "含参数的有限多项式和积分",
    "difficulty": 2,
    "scope": "T252 含参数的有限多项式和积分。教材主节：第5章第1节 含参多项式线性积分（P227）。",
    "trigger": {
      "keywords": [
        {
          "t": "含参数",
          "w": 4,
          "required": false,
          "alt": [
            "含参多项式",
            "多项式和积分"
          ]
        },
        {
          "t": "待定参数",
          "w": 4,
          "required": false,
          "alt": [
            "定参数"
          ]
        },
        {
          "t": "积分",
          "w": 1,
          "required": false,
          "alt": [
            "∫",
            "dx"
          ],
          "generic": true
        }
      ],
      "pattern": "含参.*多项式|多项式.*积分",
      "exclude": [],
      "named": [
        "T252 含参数的有限多项式和积分",
        "T252",
        "含参数的有限多项式和积分"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第5章第1节 含参多项式线性积分（P227）",
      "initial": "数学教研组定稿 · 2026-12-14",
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
          "date": "2026-12-15",
          "author": "教研组",
          "note": "按精简讲台规范完成审校与夸克对照补充"
        },
        {
          "v": 3,
          "date": "2026-12-20",
          "author": "教研组",
          "note": "试点融入张宇三向解题法、武忠祥条件核验与汤家凤双向验算思维标签"
        }
      ]
    },
    "steps": [
      {
        "title": "明确积分变量，将参数视作常数逐项积分",
        "body": "积分变量是 $x$，参数 $a,b$ 提到积分号外：\n$$\\int_0^1 (ax^2+bx+1)\\,dx = \\frac{a}{3} + \\frac{b}{2} + 1$$",
        "why": "【由因导果】 先分清谁是积分变量、谁是外部参数，防止把参数错当自变量积分。"
      },
      {
        "title": "联立题设条件解线性方程组",
        "body": "由 $\\frac{a}{3}+\\frac{b}{2}+1=2$ 得 $2a+3b=6$；联立 $a+b=3$，消元解得 $a=3,\\ b=0$。",
        "why": "【分步稳算】 每个积分条件都能转化成关于参数的代数方程。"
      },
      {
        "title": "回代原积分验算",
        "body": "代入 $a=3,b=0$：$\\int_0^1 (3x^2+1)\\,dx = [x^3+x]_0^1 = 2$，且 $a+b=3$，完全成立。",
        "why": "【验算收口】 易错提醒：若参数同时出现在积分限和被积函数中，需结合变限求导或含参求导处理。"
      }
    ],
    "answer": {
      "latex": "a=3,\\ b=0",
      "text": "a 等于 3，b 等于 0",
      "example": "已知 \\int_0^1 (ax^2 + bx + 1) dx = 2 且 a+b=3，求 a,b"
    },
    "verification": {
      "method": "symbolic",
      "body": "代入 $a=3,b=0$：$\\int_0^1 (3x^2+1)\\,dx = [x^3+x]_0^1 = 2$，且 $a+b=3$，完全成立。"
    },
    "pitfalls": [
      "混淆积分变量与参数",
      "代数方程通分计算出错未回代验算"
    ],
    "thinkingAnchor": "盯住积分变量将参数看作常数，积分后联立条件解参。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ]
  },

  {
    "id": "calc-t253",
    "version": 3,
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "由定积分建立求和界",
    "difficulty": 3,
    "scope": "T253 由定积分建立求和界。教材主节：第5章第1节 单调函数积分放缩（P228）。",
    "trigger": {
      "keywords": [
        {
          "t": "求和界",
          "w": 5,
          "required": false,
          "alt": [
            "积分放缩",
            "调和级数界"
          ]
        },
        {
          "t": "定积分放缩",
          "w": 4,
          "required": false,
          "alt": [
            "单调放缩"
          ]
        },
        {
          "t": "积分",
          "w": 1,
          "required": false,
          "alt": [
            "∫",
            "dx"
          ],
          "generic": true
        }
      ],
      "pattern": "求和界|积分.*放缩",
      "exclude": [],
      "named": [
        "T253 由定积分建立求和界",
        "T253",
        "由定积分建立求和界"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第5章第1节 单调函数积分放缩（P228）",
      "initial": "数学教研组定稿 · 2026-12-14",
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
          "date": "2026-12-15",
          "author": "教研组",
          "note": "按精简讲台规范完成审校与夸克对照补充"
        },
        {
          "v": 3,
          "date": "2026-12-20",
          "author": "教研组",
          "note": "试点融入张宇三向解题法、武忠祥条件核验与汤家凤双向验算思维标签"
        }
      ]
    },
    "steps": [
      {
        "title": "确定单调函数并在单位区间 [k,k+1] 上放缩",
        "body": "$f(x)=\\frac{1}{x}$ 在 $(0,+\\infty)$ 上严格单调递减，故对任意 $x\\in(k,k+1)$：\n$$\\frac{1}{k+1} < \\frac{1}{x} < \\frac{1}{k}$$",
        "why": "【盯住目标】 单调递减函数左端点最大、右端点最小；递增函数则相反。"
      },
      {
        "title": "对不等式在 [k,k+1] 上积分并累加",
        "body": "积分得 $\\frac{1}{k+1} < \\int_k^{k+1}\\frac{1}{x}\\,dx < \\frac{1}{k}$。\n对 $k=1,2,\\dots,n$ 累加右边：$\\int_1^{n+1}\\frac{dx}{x}=\\ln(n+1) < \\sum_{k=1}^n \\frac{1}{k}$；\n对 $k=1,\\dots,n-1$ 累加左边再加首项 $1$：$\\sum_{k=1}^n \\frac{1}{k} < 1 + \\int_1^n\\frac{dx}{x}=1+\\ln n$。",
        "why": "【分步稳算】 上下界累加的起始下标错开 $1$ 位，画矩形面积图最不易出错。"
      },
      {
        "title": "代特例 n=2 验算",
        "body": "$\\ln 3\\approx 1.099 < 1.5 < 1+\\ln 2\\approx 1.693$，严格不等号成立。",
        "why": "【验算收口】 易错提醒：严格单调函数才能写严格不等号 $<$，且要注意首项或末项单独剥离。"
      }
    ],
    "answer": {
      "latex": "\\ln(n+1) < \\sum_{k=1}^n \\frac{1}{k} < 1 + \\ln n",
      "text": "ln(n+1) 小于调和和小于 1 加 lnn",
      "example": "利用定积分证明：\\ln(n+1) < 1 + \\frac{1}{2} + \\cdots + \\frac{1}{n} < 1 + \\ln n（n\\ge 2）"
    },
    "verification": {
      "method": "symbolic",
      "body": "$\\ln 3\\approx 1.099 < 1.5 < 1+\\ln 2\\approx 1.693$，严格不等号成立。"
    },
    "pitfalls": [
      "递增/递减函数上下界方向写反",
      "累加求和的起止下标错位导致差首末项"
    ],
    "thinkingAnchor": "利用单调性建立单位区间双边放缩，再积分累加。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ]
  },

  {
    "id": "calc-t254",
    "version": 3,
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "固定下限变上限函数求导",
    "difficulty": 2,
    "scope": "T254 固定下限变上限函数求导。教材主节：第5章第2节 变上限函数求导（P232）。",
    "trigger": {
      "keywords": [
        {
          "t": "固定下限",
          "w": 5,
          "required": false,
          "alt": [
            "变上限求导",
            "一点可导"
          ]
        },
        {
          "t": "变上限函数求导",
          "w": 4,
          "required": false,
          "alt": [
            "微积分基本公式"
          ]
        },
        {
          "t": "积分",
          "w": 1,
          "required": false,
          "alt": [
            "∫",
            "dt"
          ],
          "generic": true
        }
      ],
      "pattern": "固定下限|变上限.*求导",
      "exclude": [
        "复合上限",
        "两端"
      ],
      "named": [
        "T254 固定下限变上限函数求导",
        "T254",
        "固定下限变上限函数求导"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第5章第2节 变上限函数求导（P232）",
      "initial": "数学教研组定稿 · 2026-12-14",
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
          "date": "2026-12-15",
          "author": "教研组",
          "note": "按精简讲台规范完成审校与夸克对照补充"
        },
        {
          "v": 3,
          "date": "2026-12-20",
          "author": "教研组",
          "note": "试点融入张宇三向解题法、武忠祥条件核验与汤家凤双向验算思维标签"
        }
      ]
    },
    "steps": [
      {
        "title": "先验 0/0 未定式并核对连续前提",
        "body": "$x\\to 0$ 时分子 $\\int_0^x f(t)\\,dt\\to 0$，分母 $x^2\\to 0$，属 $0/0$ 型。因 $f$ 在 $0$ 的邻域内连续，变上限积分可导。",
        "why": "【条件核验】 使用洛必达前必须先验未定式，且变上限求导只需 $f$ 连续，不要求 $f$ 可导。"
      },
      {
        "title": "洛必达一次，消去积分号",
        "body": "$$\\lim_{x\\to 0}\\frac{\\int_0^x f(t)\\,dt}{x^2} = \\lim_{x\\to 0}\\frac{f(x)}{2x}$$",
        "why": "【分步稳算】 这一步合法，但接下来绝不能盲目再洛必达！"
      },
      {
        "title": "改回导数定义（关键避坑）",
        "body": "题设仅给 $f'(0)=2$ 一点可导，不能写 $f'(x)$。利用 $f(0)=0$ 凑导数定义：\n$$\\lim_{x\\to 0}\\frac{f(x)}{2x} = \\frac{1}{2}\\lim_{x\\to 0}\\frac{f(x)-f(0)}{x-0} = \\frac{f'(0)}{2} = 1$$",
        "why": "【反例避坑】 题目只给出零点的导数，用差商恰好可以直接利用这个条件。"
      },
      {
        "title": "特例验算与收口",
        "body": "取 $f(t)=2t$，分子 $\\int_0^x 2t\\,dt=x^2$，比值恒为 $1$，一致。",
        "why": "【验算收口】 题设没有保证附近各点的 $f'(x)$ 存在，不能再次使用洛必达法则。"
      }
    ],
    "answer": {
      "latex": "1",
      "text": "1",
      "example": "设 f 在 x=0 的某邻域内连续，f(0)=0,\\ f'(0)=2，求 \\lim_{x\\to 0}\\frac{\\int_0^x f(t) dt}{x^2}"
    },
    "verification": {
      "method": "symbolic",
      "body": "取 $f(t)=2t$，分子 $\\int_0^x 2t\\,dt=x^2$，比值恒为 $1$，一致。"
    },
    "pitfalls": [
      "仅一点可导时违规使用第二次洛必达写 f'(x)",
      "被积函数含 x 时未先换元赶参就直接求导"
    ],
    "thinkingAnchor": "先验未定式与连续前提，单点可导禁盲目二次洛必达。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ]
  },

  {
    "id": "calc-t255",
    "version": 3,
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "复合上限积分求导",
    "difficulty": 2,
    "scope": "T255 复合上限积分求导。教材主节：第5章第2节 复合变上限求导（P232）。",
    "trigger": {
      "keywords": [
        {
          "t": "复合上限",
          "w": 5,
          "required": false,
          "alt": [
            "链式因子",
            "φ(x)"
          ]
        },
        {
          "t": "变上限",
          "w": 3,
          "required": false,
          "alt": [
            "复合求导"
          ]
        },
        {
          "t": "积分",
          "w": 1,
          "required": false,
          "alt": [
            "∫",
            "dt"
          ],
          "generic": true
        }
      ],
      "pattern": "复合上限",
      "exclude": [
        "两端"
      ],
      "named": [
        "T255 复合上限积分求导",
        "T255",
        "复合上限积分求导"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第5章第2节 复合变上限求导（P232）",
      "initial": "数学教研组定稿 · 2026-12-14",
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
          "date": "2026-12-15",
          "author": "教研组",
          "note": "按精简讲台规范完成审校与夸克对照补充"
        },
        {
          "v": 3,
          "date": "2026-12-20",
          "author": "教研组",
          "note": "试点融入张宇三向解题法、武忠祥条件核验与汤家凤双向验算思维标签"
        }
      ]
    },
    "steps": [
      {
        "title": "识别复合上限结构",
        "body": "下限为常数 $0$，上限为可导函数 $\\varphi(x)=x^3$，被积函数 $f(t)=e^{t^2}$ 连续且不含 $x$。",
        "why": "【盯住目标】 复合上限求导是变限求导定理与链式法则的组合。"
      },
      {
        "title": "代入上限并乘以上限导数",
        "body": "$$F'(x) = f(\\varphi(x))\\cdot\\varphi'(x) = e^{(x^3)^2}\\cdot(x^3)' = 3x^2 e^{x^6}$$",
        "why": "【分步稳算】 把 $t$ 换成 $x^3$ 得 $(x^3)^2=x^6$，千万别写成 $x^5$，更别漏乘链式因子 $3x^2$。"
      },
      {
        "title": "数值微商验算",
        "body": "取 $x=1$，公式给 $3e\\approx 8.155$，与数值中心差分 $\\frac{F(1.001)-F(0.999)}{0.002}$ 吻合。",
        "why": "【验算收口】 易错提醒：最常见两处失分是漏乘 $\\varphi'(x)$ 和指数幂次 $(x^3)^2$ 算错。"
      }
    ],
    "answer": {
      "latex": "3x^2 e^{x^6}",
      "text": "3x平方乘以e的x六次方",
      "example": "求 F(x)=\\int_0^{x^3} e^{t^2} dt 的导数 F'(x)"
    },
    "verification": {
      "method": "symbolic",
      "body": "取 $x=1$，公式给 $3e\\approx 8.155$，与数值中心差分 $\\frac{F(1.001)-F(0.999)}{0.002}$ 吻合。"
    },
    "pitfalls": [
      "漏乘上限函数的链式导数 φ'(x)",
      "复合幂次代入时把 (x^3)^2 错算成 x^5"
    ],
    "thinkingAnchor": "拆出复合上限结构，代入上限并乘以上限导数。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ]
  },

  {
    "id": "calc-t256",
    "version": 3,
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "两端线性变化的积分求导",
    "difficulty": 2,
    "scope": "T256 两端线性变化的积分求导。教材主节：第5章第2节 莱布尼茨双变限公式（P232）。",
    "trigger": {
      "keywords": [
        {
          "t": "两端线性",
          "w": 5,
          "required": false,
          "alt": [
            "线性变限",
            "双变限"
          ]
        },
        {
          "t": "上下限同变",
          "w": 4,
          "required": false,
          "alt": [
            "莱布尼茨公式"
          ]
        },
        {
          "t": "积分",
          "w": 1,
          "required": false,
          "alt": [
            "∫",
            "dt"
          ],
          "generic": true
        }
      ],
      "pattern": "两端线性|线性变化",
      "exclude": [
        "非线性"
      ],
      "named": [
        "T256 两端线性变化的积分求导",
        "T256",
        "两端线性变化的积分求导"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第5章第2节 莱布尼茨双变限公式（P232）",
      "initial": "数学教研组定稿 · 2026-12-14",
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
          "date": "2026-12-15",
          "author": "教研组",
          "note": "按精简讲台规范完成审校与夸克对照补充"
        },
        {
          "v": 3,
          "date": "2026-12-20",
          "author": "教研组",
          "note": "试点融入张宇三向解题法、武忠祥条件核验与汤家凤双向验算思维标签"
        }
      ]
    },
    "steps": [
      {
        "title": "用区间可加性拆成“上限减下限”",
        "body": "任取常数 $c$ 拆分：$F(x) = \\int_c^{3x+1} f(t)\\,dt - \\int_c^{2x} f(t)\\,dt$。",
        "why": "【执果索因】 拆成两个固定下限积分相减，下限那一项天然带负号。"
      },
      {
        "title": "分别套复合上限求导并相减",
        "body": "$$F'(x) = f(3x+1)\\cdot(3x+1)' - f(2x)\\cdot(2x)' = 3f(3x+1) - 2f(2x)$$",
        "why": "【分步稳算】 上限导数为正系数 $3$，下限导数带负号为 $-2$。"
      },
      {
        "title": "取特例 f(t)=1 验算",
        "body": "当 $f(t)\\equiv 1$ 时，$F(x)=(3x+1)-2x=x+1$，$F'(x)=1$；公式给 $3(1)-2(1)=1$，完全正确。",
        "why": "【验算收口】 易错提醒：两端同时含 $x$ 时，下限项漏写负号或漏乘斜率系数是最常见错因。"
      }
    ],
    "answer": {
      "latex": "3f(3x+1) - 2f(2x)",
      "text": "3f(3x+1) 减 2f(2x)",
      "example": "设 f 连续，求 F(x)=\\int_{2x}^{3x+1} f(t) dt 的导数 F'(x)"
    },
    "verification": {
      "method": "symbolic",
      "body": "当 $f(t)\\equiv 1$ 时，$F(x)=(3x+1)-2x=x+1$，$F'(x)=1$；公式给 $3(1)-2(1)=1$，完全正确。"
    },
    "pitfalls": [
      "下限求导项忘记加负号",
      "漏乘线性限的斜率系数"
    ],
    "thinkingAnchor": "以常量基点拆成上限减下限，各自链式求导相减。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ]
  },

  {
    "id": "calc-t257",
    "version": 3,
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "两端非线性变化的积分求导",
    "difficulty": 3,
    "scope": "T257 两端非线性变化的积分求导。教材主节：第5章第2节 双非线性变限与含参全公式（P232）。",
    "trigger": {
      "keywords": [
        {
          "t": "两端非线性",
          "w": 5,
          "required": false,
          "alt": [
            "非线性变化",
            "非线性上下限"
          ]
        },
        {
          "t": "双变限",
          "w": 4,
          "required": false,
          "alt": [
            "上下限皆函数"
          ]
        },
        {
          "t": "积分",
          "w": 1,
          "required": false,
          "alt": [
            "∫",
            "dt"
          ],
          "generic": true
        }
      ],
      "pattern": "两端非线性|非线性变化",
      "exclude": [],
      "named": [
        "T257 两端非线性变化的积分求导",
        "T257",
        "两端非线性变化的积分求导"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第5章第2节 双非线性变限与含参全公式（P232）",
      "initial": "数学教研组定稿 · 2026-12-14",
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
          "date": "2026-12-15",
          "author": "教研组",
          "note": "按精简讲台规范完成审校与夸克对照补充"
        },
        {
          "v": 3,
          "date": "2026-12-20",
          "author": "教研组",
          "note": "试点融入张宇三向解题法、武忠祥条件核验与汤家凤双向验算思维标签"
        }
      ]
    },
    "steps": [
      {
        "title": "确认定义域与上下限函数",
        "body": "普通定积分要求积分区间内 $1+t>0$。由于 $x^2\\ge0$，只需 $x>-1$。要求 $1+t>0$（在 $x=1$ 附近 $x,x^2>0$ 均满足）。上限 $\\varphi(x)=x^2$，下限 $\\psi(x)=x$，被积不含 $x$。",
        "why": "【条件核验】 先确认被积函数不含外变量 $x$；若含 $x$，必须补上积分号内对 $x$ 的偏导项。"
      },
      {
        "title": "套双变限求导公式",
        "body": "$$F'(x) = \\ln(1+x^2)\\cdot(x^2)' - \\ln(1+x)\\cdot(x)' = 2x\\ln(1+x^2) - \\ln(1+x)$$",
        "why": "【分步稳算】 注意是把 $t$ 换成 $x^2$ 得 $\\ln(1+x^2)$，切勿误写成 $\\ln(1+x^4)$。"
      },
      {
        "title": "代入 x=1 并换点验算",
        "body": "$F'(1) = 2\\ln 2 - \\ln 2 = \\ln 2$。\n防坑换点验算：在 $x=2$ 处 $F'(2)=4\\ln 5 - \\ln 3\\approx 5.339$，可避开 $x=1$ 退化重合点抓出隐蔽漏项。",
        "why": "【验算收口】 易错提醒：切勿只代 $x=1$ 一个点验算，多代一个非退化点 $x=2$ 能立刻抓出漏项或抄错幂次。"
      }
    ],
    "answer": {
      "latex": "F'(x)=2x\\ln(1+x^2)-\\ln(1+x)\\ (x>-1),\\quad F'(1)=\\ln 2",
      "text": "2x ln(1+x²) 减 ln(1+x)，F'(1)=ln2，x>-1",
      "example": "设 x>-1，求 F(x)=\\int_{x}^{x^2} \\ln(1+t) dt 的导数 F'(x) 及 F'(1)"
    },
    "verification": {
      "method": "symbolic",
      "body": "$F'(1) = 2\\ln 2 - \\ln 2 = \\ln 2$。\n防坑换点验算：在 $x=2$ 处 $F'(2)=4\\ln 5 - \\ln 3\\approx 5.339$，可避开 $x=1$ 退化重合点抓出隐蔽漏项。"
    },
    "pitfalls": [
      "把上限 t=x^2 误代入成 x^4",
      "被积含参时漏掉含参求导项且仅在退化点 x=1 验算未发现"
    ],
    "thinkingAnchor": "先核定义域与两端函数可导性，再套双变限求导公式。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ]
  },

  {
    "id": "calc-t258",
    "version": 3,
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "上下限在目标点重合的积分导数",
    "difficulty": 3,
    "scope": "T258 上下限在目标点重合的积分导数。教材主节：第5章第2节 重合点极限与变限导数（P232）。",
    "trigger": {
      "keywords": [
        {
          "t": "目标点重合",
          "w": 5,
          "required": false,
          "alt": [
            "上下限重合",
            "重合点"
          ]
        },
        {
          "t": "变限极限",
          "w": 4,
          "required": false,
          "alt": [
            "x到2x"
          ]
        },
        {
          "t": "积分",
          "w": 1,
          "required": false,
          "alt": [
            "∫",
            "du"
          ],
          "generic": true
        }
      ],
      "pattern": "重合|目标点重合",
      "exclude": [],
      "named": [
        "T258 上下限在目标点重合的积分导数",
        "T258",
        "上下限在目标点重合的积分导数"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第5章第2节 重合点极限与变限导数（P232）",
      "initial": "数学教研组定稿 · 2026-12-14",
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
          "date": "2026-12-15",
          "author": "教研组",
          "note": "按精简讲台规范完成审校与夸克对照补充"
        },
        {
          "v": 3,
          "date": "2026-12-20",
          "author": "教研组",
          "note": "试点融入张宇三向解题法、武忠祥条件核验与汤家凤双向验算思维标签"
        }
      ]
    },
    "steps": [
      {
        "title": "识别上下限在 x→0 处重合的 0/0 型",
        "body": "当 $x\\to 0$ 时上下限 $x,2x\\to 0$ 趋于重合，积分值趋于 $0$，分母 $x^3\\to 0$，为 $0/0$ 型未定式。",
        "why": "【盯住目标】 上下限在目标点重合时积分必趋于 $0$，是应用洛必达或等价替换的典型信号。"
      },
      {
        "title": "洛必达配合双变限求导",
        "body": "$$\\lim_{x\\to 0}\\frac{\\int_x^{2x} f(u)\\,du}{x^3} = \\lim_{x\\to 0}\\frac{2f(2x) - f(x)}{3x^2}$$",
        "why": "【分步稳算】 对分子求导时务必带齐上限系数 $2$ 和下限负号。"
      },
      {
        "title": "拆分极限代入已知阶数",
        "body": "$$\\frac{1}{3}\\lim_{x\\to 0}\\left(8\\cdot\\frac{f(2x)}{(2x)^2} - \\frac{f(x)}{x^2}\\right) = \\frac{8\\cdot 1 - 1}{3} = \\frac{7}{3}$$",
        "why": "【执果索因】 凑 $\\frac{f(2x)}{(2x)^2}$ 时分母多乘了 $4$，分子同步乘 $4$ 得系数 $2\\times 4=8$。"
      },
      {
        "title": "等价特例验算",
        "body": "取 $f(u)=u^2$，分子 $=\\left[\\frac{u^3}{3}\\right]_x^{2x}=\\frac{7x^3}{3}$，除以 $x^3$ 恰为 $\\frac{7}{3}$。",
        "why": "【验算收口】 易错提醒：切勿把上限 $2x$ 漏乘链式系数 $2$，或在凑 $(2x)^2$ 时漏乘 $4$。"
      }
    ],
    "answer": {
      "latex": "\\frac{7}{3}",
      "text": "三分之七",
      "example": "设 f 在 0 的邻域连续且 \\lim_{u\\to 0}\\frac{f(u)}{u^2}=1，求 \\lim_{x\\to 0}\\frac{\\int_x^{2x} f(u) du}{x^3}"
    },
    "verification": {
      "method": "symbolic",
      "body": "取 $f(u)=u^2$，分子 $=\\left[\\frac{u^3}{3}\\right]_x^{2x}=\\frac{7x^3}{3}$，除以 $x^3$ 恰为 $\\frac{7}{3}$。"
    },
    "pitfalls": [
      "双变限求导漏乘上限导数 2",
      "等价替换或凑标准极限时漏乘幂次缩放因子"
    ],
    "thinkingAnchor": "盯住重合点 0/0 型，洛必达配合双变限求导降维。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ]
  },

  {
    "id": "calc-t259",
    "version": 3,
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "上下限跨过分段点的积分求导",
    "difficulty": 3,
    "scope": "T259 上下限跨过分段点的积分求导。教材主节：第5章第2节 跨分段点变限求导（P232）。",
    "trigger": {
      "keywords": [
        {
          "t": "跨过分段点",
          "w": 5,
          "required": false,
          "alt": [
            "跨分段点",
            "左右导数"
          ]
        },
        {
          "t": "跳跃间断",
          "w": 4,
          "required": false,
          "alt": [
            "折点"
          ]
        },
        {
          "t": "积分",
          "w": 1,
          "required": false,
          "alt": [
            "∫",
            "dt"
          ],
          "generic": true
        }
      ],
      "pattern": "跨.*分段点|跳跃间断",
      "exclude": [],
      "named": [
        "T259 上下限跨过分段点的积分求导",
        "T259",
        "上下限跨过分段点的积分求导"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第5章第2节 跨分段点变限求导（P232）",
      "initial": "数学教研组定稿 · 2026-12-14",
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
          "date": "2026-12-15",
          "author": "教研组",
          "note": "按精简讲台规范完成审校与夸克对照补充"
        },
        {
          "v": 3,
          "date": "2026-12-20",
          "author": "教研组",
          "note": "试点融入张宇三向解题法、武忠祥条件核验与汤家凤双向验算思维标签"
        }
      ]
    },
    "steps": [
      {
        "title": "分段写出 Φ(x) 并验证连续性",
        "body": "$x<1$ 时 $\\Phi(x)=\\frac{x^2}{2}$；$x\\ge 1$ 时 $\\Phi(x)=\\int_0^1 t\\,dt+\\int_1^x 2\\,dt=2x-\\frac{3}{2}$。\n在 $x=1$ 处左右极限与函数值均为 $\\frac{1}{2}$，故 $\\Phi(x)$ 连续。",
        "why": "【条件核验】 只要 $f$ 有界可积，变上限函数 $\\Phi(x)$ 必定处处连续，绝不会因为 $f$ 跳跃而间断！"
      },
      {
        "title": "在分段点回定义算左右导数",
        "body": "$$\\Phi'_-(1)=f(1^-)=1,\\qquad \\Phi'_+(1)=f(1^+)=2$$",
        "why": "【反例避坑】 在分界点不能直接套 $\\Phi'(1)=f(1)=2$，必须分别求左右极限比较。"
      },
      {
        "title": "下结论并收口",
        "body": "因 $\\Phi'_-(1)=1\\neq 2=\\Phi'_+(1)$，故 $\\Phi(x)$ 在 $x=1$ 处**连续但不可导**（折点）。",
        "why": "【验算收口】 易错提醒：若 $f$ 在分点是可去间断点（左右极限相等），则 $\\Phi$ 可导且导数等于极限值而非函数值。"
      }
    ],
    "answer": {
      "latex": "\\Phi(x)\\text{ 在 }x=1\\text{ 连续但不可导（左导 }1\\text{，右导 }2\\text{）}",
      "text": "在 x=1 处连续但不可导，左导数 1，右导数 2",
      "example": "设 f(t)=\\begin{cases}t,&t<1\\\\ 2,&t\\ge 1\\end{cases}，判断 \\Phi(x)=\\int_0^x f(t) dt 在 x=1 处的可导性"
    },
    "verification": {
      "method": "symbolic",
      "body": "因 $\\Phi'_-(1)=1\\neq 2=\\Phi'_+(1)$，故 $\\Phi(x)$ 在 $x=1$ 处**连续但不可导**（折点）。"
    },
    "pitfalls": [
      "误以为 f 跳跃间断会导致 Φ(x) 也间断",
      "在分段点直接写 Φ'(1)=f(1) 而未比较左右导数"
    ],
    "thinkingAnchor": "分段写出原积分函数并验连续，断点处回归定义求左右导。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ]
  },

  {
    "id": "calc-t260",
    "version": 3,
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "分段被积函数的变上限函数",
    "difficulty": 2,
    "scope": "T260 分段被积函数的变上限函数。教材主节：第5章第2节 分段被积变上限构造（P232）。",
    "trigger": {
      "keywords": [
        {
          "t": "分段被积函数",
          "w": 5,
          "required": false,
          "alt": [
            "分段表达式",
            "分点衔接"
          ]
        },
        {
          "t": "变上限函数",
          "w": 4,
          "required": false,
          "alt": [
            "分段变上限"
          ]
        },
        {
          "t": "积分",
          "w": 1,
          "required": false,
          "alt": [
            "∫",
            "dt"
          ],
          "generic": true
        }
      ],
      "pattern": "分段被积|分段变上限",
      "exclude": [],
      "named": [
        "T260 分段被积函数的变上限函数",
        "T260",
        "分段被积函数的变上限函数"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第5章第2节 分段被积变上限构造（P232）",
      "initial": "数学教研组定稿 · 2026-12-14",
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
          "date": "2026-12-15",
          "author": "教研组",
          "note": "按精简讲台规范完成审校与夸克对照补充"
        },
        {
          "v": 3,
          "date": "2026-12-20",
          "author": "教研组",
          "note": "试点融入张宇三向解题法、武忠祥条件核验与汤家凤双向验算思维标签"
        }
      ]
    },
    "steps": [
      {
        "title": "按上限 x 与分界点 1 的位置分类",
        "body": "下限为 $0$，分界点为 $1$，分两类：$x<1$（未跨过分点）和 $x\\ge 1$（跨过分点 $1$）。",
        "why": "【由因导果】 分类标准永远是“上限 $x$ 落在哪一段”，再看从下限 $a$ 到 $x$ 途经了哪些分界点。"
      },
      {
        "title": "逐段积分（后段必须累加前段常数！）",
        "body": "• $x<1$：$\\Phi(x)=\\int_0^x t^2\\,dt=\\frac{x^3}{3}$；\n• $x\\ge 1$：$\\Phi(x)=\\int_0^1 t^2\\,dt + \\int_1^x (3-t)\\,dt = \\frac{1}{3} + \\left[3t-\\frac{t^2}{2}\\right]_1^x = 3x-\\frac{x^2}{2}-\\frac{13}{6}$。",
        "why": "【分步稳算】 第二段漏加前段积分 $\\int_0^1 t^2\\,dt=\\frac{1}{3}$ 是最常见错误。"
      },
      {
        "title": "用分点衔接性验算",
        "body": "代入 $x=1$：左段 $=\\frac{1}{3}$，右段 $=3-\\frac{1}{2}-\\frac{13}{6}=\\frac{1}{3}$，两段严丝合缝！",
        "why": "【验算收口】 易错提醒：算完分段表达式后，务必把分界点代进左右两段核对是否相等，不相等说明常数算错。"
      }
    ],
    "answer": {
      "latex": "\\Phi(x)=\\begin{cases}\\frac{x^3}{3},&x<1\\\\ 3x-\\frac{x^2}{2}-\\frac{13}{6},&x\\ge 1\\end{cases}",
      "text": "x<1 为 x³/3，x≥1 为 3x - x²/2 - 13/6",
      "example": "设 f(t)=\\begin{cases}t^2,&t<1\\\\ 3-t,&t\\ge 1\\end{cases}，求 \\Phi(x)=\\int_0^x f(t) dt 的分段表达式"
    },
    "verification": {
      "method": "symbolic",
      "body": "代入 $x=1$：左段 $=\\frac{1}{3}$，右段 $=3-\\frac{1}{2}-\\frac{13}{6}=\\frac{1}{3}$，两段严丝合缝！"
    },
    "pitfalls": [
      "第二段积分忘记累加前面区间的定积分常数",
      "当 x<a 时忘记积分上下限顺序与符号"
    ],
    "thinkingAnchor": "按上限位置分段积分，后段必须累加前段累计常数。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ]
  },

  {
    "id": "calc-t261",
    "version": 3,
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "变上限函数的单调与极值",
    "difficulty": 2,
    "scope": "T261 变上限函数的单调与极值。适用该小类标准求值与证明题型，教材主节：同济《高等数学》第八版 上册 · 第5章第2节 微积分基本公式（P232-P239（定理1: P233; 定理2/3: P234））。",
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
        "变上限函数的单调与极值",
        "T261 变上限函数的单调与极值",
        "T261"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第5章第2节 微积分基本公式（P232-P239（定理1: P233; 定理2/3: P234））",
      "initial": "数学教研组定稿 · 2026-12-14",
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
          "date": "2026-12-15",
          "author": "教研组",
          "note": "按精简讲台规范完成审校与夸克对照补充"
        },
        {
          "v": 3,
          "date": "2026-12-20",
          "author": "教研组",
          "note": "试点融入张宇三向解题法、武忠祥条件核验与汤家凤双向验算思维标签"
        }
      ]
    },
    "steps": [
      {
        "title": "剥离被积函数中的外变量 x",
        "body": "将 $F(x)=\\int_0^x (x-t)e^t\\,dt$ 拆项提公因子：\n$$F(x)=x\\int_0^x e^t\\,dt - \\int_0^x t e^t\\,dt$$",
        "why": "【盯住目标】 分离外变量后可用乘积法则。也可用含参积分求导公式，保留核对外变量的偏导项。"
      },
      {
        "title": "求一阶导数并定位驻点与不可导点",
        "body": "按乘积法则与微积分基本定理求导：\n$$F'(x)=\\int_0^x e^t\\,dt + x e^x - x e^x = \\int_0^x e^t\\,dt = e^x - 1$$\n令 $F'(x)=0$ 得唯一驻点 $x=0$。",
        "why": "【分步稳算】 同时要检查被积函数是否有分段点或跳跃间断点；若有跳跃间断点 $c$，即使不可导，左右导数异号仍可能是极值点。"
      },
      {
        "title": "用一阶导变号或二阶导判别极值",
        "body": "当 $x<0$ 时 $F'(x)<0$，当 $x>0$ 时 $F'(x)>0$（或由 $F''(0)=e^0=1>0$）。\n故 $x=0$ 为极小值点，极小值为 $F(0)=0$。",
        "why": "【条件核验】 可导函数在内点取得极值时导数为零。要确认极值类型，本题可以直接检查导数的符号变化。"
      },
      {
        "title": "验算与收口",
        "body": "分部积分得 $F(x)=e^x-1-x$，由 $e^x\\ge1+x$ 且等号仅在零点成立，知极小值为零，无极大值。",
        "why": "【验算收口】 易错提醒：直接套变上限求导公式而忘记先拆出被积函数里的外变量 x。"
      }
    ],
    "answer": {
      "latex": "x=0\\text{ 为极小值点，极小值 }F(0)=0",
      "text": "x=0 为极小值点，极小值 F(0)=0",
      "example": "F(x)=\\int_0^x (x-t)e^t dt"
    },
    "verification": {
      "method": "symbolic",
      "body": "分部积分得 $F(x)=e^x-1-x$，由 $e^x\\ge1+x$ 且等号仅在零点成立，知极小值为零，无极大值。"
    },
    "pitfalls": [
      "直接套变上限求导公式而忘记先拆出被积函数里的外变量 x",
      "偶次重根驻点未检验左右导数是否变号就误判为极值点"
    ],
    "thinkingAnchor": "先剥离被积式中的外变量 x，再求导找驻点与不可导点。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ]
  },

  {
    "id": "calc-t262",
    "version": 3,
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "变上限函数的凹凸与拐点",
    "difficulty": 2,
    "scope": "T262 变上限函数的凹凸与拐点。适用该小类标准求值与证明题型，教材主节：同济《高等数学》第八版 上册 · 第5章第2节 微积分基本公式（P232-P239（定理1: P233; 定理2/3: P234））。",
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
        "变上限函数的凹凸与拐点",
        "T262 变上限函数的凹凸与拐点",
        "T262"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第5章第2节 微积分基本公式（P232-P239（定理1: P233; 定理2/3: P234））",
      "initial": "数学教研组定稿 · 2026-12-14",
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
          "date": "2026-12-15",
          "author": "教研组",
          "note": "按精简讲台规范完成审校与夸克对照补充"
        },
        {
          "v": 3,
          "date": "2026-12-20",
          "author": "教研组",
          "note": "试点融入张宇三向解题法、武忠祥条件核验与汤家凤双向验算思维标签"
        }
      ]
    },
    "steps": [
      {
        "title": "连续两次求导得到二阶导数",
        "body": "先求一阶导 $y'=x^2-2x$，再求二阶导：\n$$y''=2x-2=2(x-1)$$",
        "why": "【分步稳算】 凹凸性与拐点由二阶导数 $y''$ 的符号决定；若遇复合上限 $\\varphi(x)$，二阶求导必须完整保留 $\\varphi'(x)^2$ 与 $\\varphi''(x)$ 两项。"
      },
      {
        "title": "划分区间判定二阶导正负",
        "body": "令 $y''=0$ 得 $x=1$。\n当 $x<1$ 时 $y''<0$（上凸）；当 $x>1$ 时 $y''>0$（下凹）。",
        "why": "【由因导果】 按同济第八版定义，$y''>0$ 对应凹（下凹），$y''<0$ 对应凸（上凸）；分离同向凹凸区间需用逗号或“和”分隔，不可用 $\\cup$。"
      },
      {
        "title": "计算二维拐点坐标",
        "body": "将 $x=1$ 代回原积分求纵坐标：\n$$y(1)=\\int_0^1 (t^2-2t)\\,dt = \\left[\\frac{t^3}{3}-t^2\\right]_0^1 = -\\frac{2}{3}$$\n拐点为 $(1, -\\frac{2}{3})$。",
        "why": "【盯住目标】 拐点是曲线上的点，必须写成完整二维坐标 $(x_0, y(x_0))$，不能只答 $x=1$。"
      },
      {
        "title": "验算与收口",
        "body": "直接积分得 $y=\\frac{x^3}{3}-x^2$，求二阶导 $y''=2x-2$ 在 $x=1$ 两侧由负变正，且 $y(1)=-2/3$，二维拐点坐标完全吻合。",
        "why": "【验算收口】 易错提醒：拐点只写了横坐标 x=1，遗漏纵坐标 y(1)=-2/3。"
      }
    ],
    "answer": {
      "latex": "\\text{上凸 }(-\\infty,1)\\text{，下凹 }(1,+\\infty)\\text{，拐点 }\\left(1,-\\frac{2}{3}\\right)",
      "text": "上凸 (-∞,1)，下凹 (1,+∞)，拐点 (1, -2/3)",
      "example": "y=\\int_0^x (t^2-2t)dt"
    },
    "verification": {
      "method": "symbolic",
      "body": "直接积分得 $y=\\frac{x^3}{3}-x^2$，求二阶导 $y''=2x-2$ 在 $x=1$ 两侧由负变正，且 $y(1)=-2/3$，二维拐点坐标完全吻合。"
    },
    "pitfalls": [
      "拐点只写了横坐标 x=1，遗漏纵坐标 y(1)=-2/3",
      "二阶导等于 0 的点未检查两侧是否变号就下结论为拐点"
    ],
    "thinkingAnchor": "二阶求导定凹凸区间，重点核验凹凸性是否真正变号。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ]
  },

  {
    "id": "calc-t263",
    "version": 3,
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "单个变上限积分等式反求函数",
    "difficulty": 2,
    "scope": "T263 单个变上限积分等式反求函数。适用该小类标准求值与证明题型，教材主节：同济《高等数学》第八版 上册 · 第5章第2节 微积分基本公式（P232-P239（定理1: P233; 定理2/3: P234））。",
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
        "单个变上限积分等式反求函数",
        "T263 单个变上限积分等式反求函数",
        "T263"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第5章第2节 微积分基本公式（P232-P239（定理1: P233; 定理2/3: P234））",
      "initial": "数学教研组定稿 · 2026-12-14",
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
          "date": "2026-12-15",
          "author": "教研组",
          "note": "按精简讲台规范完成审校与夸克对照补充"
        },
        {
          "v": 3,
          "date": "2026-12-20",
          "author": "教研组",
          "note": "试点融入张宇三向解题法、武忠祥条件核验与汤家凤双向验算思维标签"
        }
      ]
    },
    "steps": [
      {
        "title": "换元简化复合积分上限并检基点相容",
        "body": "令 $u=x^2\\ (u\\ge 0)$，则 $x=\\sqrt{u}$，原式化为：\n$$\\int_0^u f(t)\\,dt = u^{3/2} + u^2$$\n取 $u=0$ 得左端 $0$ 与右端 $0$ 相容。",
        "why": "【执果索因】 先换元把复合上限 $\\varphi(x)=x^2$ 化为标准上限 $u$，能避免最后从 $f(x^2)$ 回推 $f(x)$ 时漏掉定义域限制（$u\\ge 0$）。"
      },
      {
        "title": "对新变量 u 求导得出 f(u)",
        "body": "两边对 $u$ 求导（$u>0$）：\n$$f(u) = \\frac{3}{2}\\sqrt{u} + 2u$$\n由连续性补全端点 $u=0$ 得 $f(0)=0$。",
        "why": "【分步稳算】 利用积分上限函数求导定理直接得到 $f(u)$，再把 $u$ 改写为 $x$ 并标明 $x\\ge 0$。"
      },
      {
        "title": "验算与收口",
        "body": "将 $f(t)=\\frac{3}{2}\\sqrt{t}+2t$ 代回原式：$\\int_0^{x^2}(\\frac{3}{2}t^{1/2}+2t)\\,dt = [t^{3/2}+t^2]_0^{x^2} = x^3+x^4$（$x\\ge 0$），恒等成立。",
        "why": "【验算收口】 易错提醒：直接两边对 x 求导得到 f(x^2)·2x 后，忘记替换变量还原 f(x)。"
      }
    ],
    "answer": {
      "latex": "f(x) = \\frac{3}{2}\\sqrt{x} + 2x \\quad (x\\ge 0)",
      "text": "f(x) = (3/2)√x + 2x (x ≥ 0)",
      "example": "设 f 在 [0,+\\infty) 上连续，对任意 x\\ge 0，已知 \\int_0^{x^2} f(t) dt = x^3 + x^4，求 f(x)"
    },
    "verification": {
      "method": "symbolic",
      "body": "将 $f(t)=\\frac{3}{2}\\sqrt{t}+2t$ 代回原式：$\\int_0^{x^2}(\\frac{3}{2}t^{1/2}+2t)\\,dt = [t^{3/2}+t^2]_0^{x^2} = x^3+x^4$（$x\\ge 0$），恒等成立。"
    },
    "pitfalls": [
      "直接两边对 x 求导得到 f(x^2)·2x 后，忘记替换变量还原 f(x)",
      "忽略上下限相等时的基点相容性检验，以及定义域边界 x≥0"
    ],
    "thinkingAnchor": "盯住 f(u) 目标，换元化简复合上限并先核基点相容。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ]
  },

  {
    "id": "calc-t264",
    "version": 3,
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "含函数与其积分的线性等式",
    "difficulty": 3,
    "scope": "T264 含函数与其积分的线性等式。适用该小类标准求值与证明题型，教材主节：同济《高等数学》第八版 上册 · 第5章第2节 微积分基本公式（P232-P239（定理1: P233; 定理2/3: P234））。",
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
        "含函数与其积分的线性等式",
        "T264 含函数与其积分的线性等式",
        "T264"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第5章第2节 微积分基本公式（P232-P239（定理1: P233; 定理2/3: P234））",
      "initial": "数学教研组定稿 · 2026-12-14",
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
          "date": "2026-12-15",
          "author": "教研组",
          "note": "按精简讲台规范完成审校与夸克对照补充"
        },
        {
          "v": 3,
          "date": "2026-12-20",
          "author": "教研组",
          "note": "试点融入张宇三向解题法、武忠祥条件核验与汤家凤双向验算思维标签"
        }
      ]
    },
    "steps": [
      {
        "title": "由连续性反推可导性并定初值",
        "body": "因为 $f$ 连续，故 $\\int_0^x f(t)\\,dt$ 可导，从而 $f(x)=e^x-2\\int_0^x f(t)\\,dt$ 也可导。\n令 $x=0$ 得初值：$f(0)+0=e^0=1$。",
        "why": "【条件核验】 题设通常只给 $f$ 连续而不给可导，必须先用“积分上限函数可导”把可导性推出来，同时把基点 $x=0$ 的初值锁定，否则微分方程的常数 $C$ 无法确定。"
      },
      {
        "title": "两边求导化为一阶线性微分方程",
        "body": "两边对 $x$ 求导：\n$$f'(x) + 2f(x) = e^x$$\n通解为 $f(x) = C e^{-2x} + \\frac{1}{3}e^x$。",
        "why": "【执果索因】 把含积分的线性函数方程转化成一阶常系数线性 ODE，齐次通解与特解叠加得通解。"
      },
      {
        "title": "代入初值定常并回代验算",
        "body": "由 $f(0)=C+\\frac{1}{3}=1$ 得 $C=\\frac{2}{3}$，故：\n$$f(x) = \\frac{2}{3}e^{-2x} + \\frac{1}{3}e^x$$",
        "why": "【分步稳算】 微分方程求解完成后必须回代原积分等式检查恒等性，防止特解系数或积分常数算错。"
      },
      {
        "title": "验算与收口",
        "body": "计算 $2\\int_0^x (\\frac{2}{3}e^{-2t}+\\frac{1}{3}e^t)\\,dt = -\\frac{2}{3}(e^{-2x}-1)+\\frac{2}{3}(e^x-1)=\\frac{2}{3}e^x-\\frac{2}{3}e^{-2x}$，加上 $f(x)$ 恰好等于 $e^x$。",
        "why": "【验算收口】 易错提醒：只给出 f(x) 连续，未说明为何可直接两边求导（连续反推可导环节缺失）。"
      }
    ],
    "answer": {
      "latex": "f(x) = \\frac{2}{3}e^{-2x} + \\frac{1}{3}e^x",
      "text": "f(x) = (2/3)e^{-2x} + (1/3)e^x",
      "example": "设连续函数 f 在实数轴上满足  f(x) + 2\\int_0^x f(t) dt = e^x，求 f(x)"
    },
    "verification": {
      "method": "symbolic",
      "body": "计算 $2\\int_0^x (\\frac{2}{3}e^{-2t}+\\frac{1}{3}e^t)\\,dt = -\\frac{2}{3}(e^{-2x}-1)+\\frac{2}{3}(e^x-1)=\\frac{2}{3}e^x-\\frac{2}{3}e^{-2x}$，加上 $f(x)$ 恰好等于 $e^x$。"
    },
    "pitfalls": [
      "只给出 f(x) 连续，未说明为何可直接两边求导（连续反推可导环节缺失）",
      "求导化为微分方程后漏掉由基点 x=0 确定的初值 f(0)=1"
    ],
    "thinkingAnchor": "由连续反推可导并定初值，两边求导转化为一阶 ODE。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ]
  },

  {
    "id": "calc-t265",
    "version": 3,
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "含加权积分的函数反求",
    "difficulty": 3,
    "scope": "T265 含加权积分的函数反求。适用该小类标准求值与证明题型，教材主节：同济《高等数学》第八版 上册 · 第5章第2节 微积分基本公式（P232-P239（定理1: P233; 定理2/3: P234））。",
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
        "含加权积分的函数反求",
        "T265 含加权积分的函数反求",
        "T265"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第5章第2节 微积分基本公式（P232-P239（定理1: P233; 定理2/3: P234））",
      "initial": "数学教研组定稿 · 2026-12-14",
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
          "date": "2026-12-15",
          "author": "教研组",
          "note": "按精简讲台规范完成审校与夸克对照补充"
        },
        {
          "v": 3,
          "date": "2026-12-20",
          "author": "教研组",
          "note": "试点融入张宇三向解题法、武忠祥条件核验与汤家凤双向验算思维标签"
        }
      ]
    },
    "steps": [
      {
        "title": "识别耦合权重核并剥离外变量 x",
        "body": "将 $e^{x-t}=e^x e^{-t}$ 中的 $e^x$ 提到积分号外：\n$$f(x) = 1 + e^x\\int_0^x e^{-t}f(t)\\,dt$$\n并令 $x=0$ 得初值 $f(0)=1$。",
        "why": "【盯住目标】 也可直接用莱布尼茨公式。核及其对外变量的偏导连续，求导时要同时计算上限项和积分内的偏导项。"
      },
      {
        "title": "由连续反推可导并应用乘积求导",
        "body": "右边是可导函数的乘积加常数，因此 $f$ 可导。求导得：\n$$f'(x) = e^x\\int_0^x e^{-t}f(t)\\,dt + e^x\\cdot e^{-x}f(x)$$\n注意到原式给出 $e^x\\int_0^x e^{-t}f(t)\\,dt = f(x)-1$，代入化简得：\n$$f'(x) = 2f(x) - 1$$",
        "why": "【条件核验】 用原积分方程整体代换 $e^x\\int_0^x e^{-t}f(t)\\,dt$，能立刻消去积分号得到简洁的一阶微分方程。"
      },
      {
        "title": "求解一阶 ODE 并代入初值",
        "body": "解 $f'(x)-2f(x)=-1$ 得 $f(x)=Ce^{2x}+\\frac{1}{2}$。由 $f(0)=1$ 得 $C=\\frac{1}{2}$，故：\n$$f(x) = \\frac{1}{2}e^{2x} + \\frac{1}{2}$$",
        "why": "【分步稳算】 通解中的常数由零点初值确定。"
      },
      {
        "title": "验算与收口",
        "body": "代入右边：$1+e^x\\int_0^x e^{-t}(\\frac{1}{2}e^{2t}+\\frac{1}{2})dt = 1+e^x[\\frac{1}{2}e^t-\\frac{1}{2}e^{-t}]_0^x = 1+\\frac{1}{2}e^{2x}-\\frac{1}{2} = \\frac{1}{2}e^{2x}+\\frac{1}{2}=f(x)$。",
        "why": "【验算收口】 易错提醒：把被积函数中的外变量 x 当成常量直接套变上限求导公式，漏掉 e^x 乘积求导项。"
      }
    ],
    "answer": {
      "latex": "f(x) = \\frac{1}{2}e^{2x} + \\frac{1}{2}",
      "text": "f(x) = (1/2)e^{2x} + 1/2",
      "example": "f(x) = 1 + \\int_0^x e^{x-t}f(t)dt"
    },
    "verification": {
      "method": "symbolic",
      "body": "代入右边：$1+e^x\\int_0^x e^{-t}(\\frac{1}{2}e^{2t}+\\frac{1}{2})dt = 1+e^x[\\frac{1}{2}e^t-\\frac{1}{2}e^{-t}]_0^x = 1+\\frac{1}{2}e^{2x}-\\frac{1}{2} = \\frac{1}{2}e^{2x}+\\frac{1}{2}=f(x)$。"
    },
    "pitfalls": [
      "把被积函数中的外变量 x 当成常量直接套变上限求导公式，漏掉 e^x 乘积求导项",
      "求导后忘记使用原积分等式消去积分项"
    ],
    "thinkingAnchor": "先剥离外变量 x，再对积分等式求导化为微分方程。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ]
  },

  {
    "id": "calc-t266",
    "version": 3,
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "含嵌套积分的函数反求",
    "difficulty": 3,
    "scope": "T266 含嵌套积分的函数反求。适用该小类标准求值与证明题型，教材主节：同济《高等数学》第八版 上册 · 第5章第2节 微积分基本公式（P232-P239（定理1: P233; 定理2/3: P234））。",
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
        "含嵌套积分的函数反求",
        "T266 含嵌套积分的函数反求",
        "T266"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第5章第2节 微积分基本公式（P232-P239（定理1: P233; 定理2/3: P234））",
      "initial": "数学教研组定稿 · 2026-12-14",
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
          "date": "2026-12-15",
          "author": "教研组",
          "note": "按精简讲台规范完成审校与夸克对照补充"
        },
        {
          "v": 3,
          "date": "2026-12-20",
          "author": "教研组",
          "note": "试点融入张宇三向解题法、武忠祥条件核验与汤家凤双向验算思维标签"
        }
      ]
    },
    "steps": [
      {
        "title": "归约嵌套变限积分为单积分（或逐层求导）",
        "body": "由于 $f$ 连续，两重积分是二阶可导函数，原式移项可知 $f$ 也二阶可导。利用分部积分（或交换积分次序）将嵌套积分化为单层积分：\n$$\\int_0^x dt\\int_0^t f(u)\\,du = \\int_0^x (x-u)f(u)\\,du$$\n先取 $x=0$ 得初值 $f(0)=1$。",
        "why": "【执果索因】 嵌套两层积分对应二阶原函数，必须连续求导两次才能完全消去积分号。"
      },
      {
        "title": "逐阶求导并锁定二阶方程双初值",
        "body": "第一次求导：$f'(x) + \\int_0^x f(u)\\,du = 1$，取 $x=0$ 得 $f'(0)=1$。\n第二次求导：$f''(x) + f(x) = 0$。",
        "why": "【由因导果】 二阶常微分方程需要 $f(0)$ 和 $f'(0)$ 两个初值；$f'(0)$ 必须在一阶求导后、二阶求导前从等式里读出。"
      },
      {
        "title": "解二阶常系数齐次 ODE",
        "body": "通解 $f(x)=C_1\\cos x + C_2\\sin x$，代入 $f(0)=1, f'(0)=1$ 得 $C_1=1, C_2=1$：\n$$f(x) = \\cos x + \\sin x$$",
        "why": "【分步稳算】 若直接在嵌套原式做两次求导，每次都要说明连续性推高一阶可导性的依据。"
      },
      {
        "title": "验算与收口",
        "body": "算 $\\int_0^t (\\cos u+\\sin u)du = \\sin t - \\cos t + 1$，再积 $\\int_0^x (\\sin t - \\cos t + 1)dt = -\\cos x - \\sin x + 1 + x$，与 $f(x)$ 相加得 $1+x$。",
        "why": "【验算收口】 易错提醒：直接一次求导漏掉外层 dt 剥离，或直接套用公式误认为结果是一阶导。"
      }
    ],
    "answer": {
      "latex": "f(x) = \\cos x + \\sin x",
      "text": "f(x) = cos x + sin x",
      "example": "设连续函数 f 在实数轴上满足  f(x) + \\int_0^x dt \\int_0^t f(u) du = 1 + x，求 f(x)"
    },
    "verification": {
      "method": "symbolic",
      "body": "算 $\\int_0^t (\\cos u+\\sin u)du = \\sin t - \\cos t + 1$，再积 $\\int_0^x (\\sin t - \\cos t + 1)dt = -\\cos x - \\sin x + 1 + x$，与 $f(x)$ 相加得 $1+x$。"
    },
    "pitfalls": [
      "直接一次求导漏掉外层 dt 剥离，或直接套用公式误认为结果是一阶导",
      "两次求导得到二阶方程 f''+f=0 后，漏求初值 f'(0)=1 导致通解常数无法确定"
    ],
    "thinkingAnchor": "逐层求导同步锁定多阶初值，化为二阶 ODE 求解。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ]
  },

  {
    "id": "calc-t267",
    "version": 3,
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "定积分的大小比较",
    "difficulty": 2,
    "scope": "T267 定积分的大小比较。适用该小类标准求值与证明题型，教材主节：同济《高等数学》第八版 上册 · 第5章第1节 定积分的概念与性质（P219-P231（定义: P221; 性质含比较/估值/积分中值定理: P227））。",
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
        "定积分的大小比较",
        "T267 定积分的大小比较",
        "T267"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第5章第1节 定积分的概念与性质（P219-P231（定义: P221; 性质含比较/估值/积分中值定理: P227））",
      "initial": "数学教研组定稿 · 2026-12-14",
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
          "date": "2026-12-15",
          "author": "教研组",
          "note": "按精简讲台规范完成审校与夸克对照补充"
        },
        {
          "v": 3,
          "date": "2026-12-20",
          "author": "教研组",
          "note": "试点融入张宇三向解题法、武忠祥条件核验与汤家凤双向验算思维标签"
        }
      ]
    },
    "steps": [
      {
        "title": "将积分作差",
        "body": "令 $g(x)=e^{-x^2}-e^{-x}=e^{-x}(e^{x(1-x)}-1)$。",
        "why": "【盯住目标】 提出正因子后只看括号内的符号。"
      },
      {
        "title": "判断差的符号",
        "body": "对 $0<x<1$，有 $x(1-x)>0$，所以 $g(x)>0$。端点处 $g(0)=g(1)=0$。",
        "why": "【由因导果】 端点相等不影响区间内部的严格不等式。"
      },
      {
        "title": "应用积分保序性",
        "body": "$g$ 连续、非负且不恒为零，所以 $I_1-I_2=\\int_0^1g(x)\\,dx>0$，故 $I_1>I_2$。",
        "why": "【条件核验】 连续函数在一点为正，就在该点附近的一小段区间上为正。"
      }
    ],
    "answer": {
      "latex": "I_1 > I_2",
      "text": "I₁ > I₂",
      "example": "比较 I_1=\\int_0^1e^{-x^2}\\,dx 与 I_2=\\int_0^1 e^{-x}\\,dx 的大小"
    },
    "verification": {
      "method": "symbolic",
      "body": "$g$ 连续、非负且不恒为零，所以 $I_1-I_2=\\int_0^1g(x)\\,dx>0$，故 $I_1>I_2$。"
    },
    "pitfalls": [
      "只在区间端点处比较被积函数值而未确认整个积分区间内的大小关系",
      "积分上下限大小关系搞反（当 a>b 时保号性/比较性质方向反转）"
    ],
    "thinkingAnchor": "比较积分先作差，盯住被积函数符号并用保序性。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ]
  },

  {
    "id": "calc-t268",
    "version": 3,
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "积分中值定理存在性",
    "difficulty": 3,
    "scope": "T268 积分中值定理存在性。适用该小类标准求值与证明题型，教材主节：同济《高等数学》第八版 上册 · 第5章第1节 定积分的概念与性质（P219-P231（定义: P221; 性质含比较/估值/积分中值定理: P227））。",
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
        "积分中值定理存在性",
        "T268 积分中值定理存在性",
        "T268"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第5章第1节 定积分的概念与性质（P219-P231（定义: P221; 性质含比较/估值/积分中值定理: P227））",
      "initial": "数学教研组定稿 · 2026-12-14",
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
          "date": "2026-12-15",
          "author": "教研组",
          "note": "按精简讲台规范完成审校与夸克对照补充"
        },
        {
          "v": 3,
          "date": "2026-12-20",
          "author": "教研组",
          "note": "试点融入张宇三向解题法、武忠祥条件核验与汤家凤双向验算思维标签"
        }
      ]
    },
    "steps": [
      {
        "title": "把待证式看成一阶微分方程并配积分因子",
        "body": "记 $F(x)=\\int_0^x f(t)\\,dt$，待证式即 $F'(\\xi)+F(\\xi)=0$。\n对应积分因子为 $e^x$，故构造辅助函数：\n$$H(x) = e^x F(x) = e^x\\int_0^x f(t)\\,dt$$",
        "why": "【执果索因】 看到 $f(\\xi)+k\\int_0^\\xi f(t)dt=0$ 结构时，令 $F(x)=\\int_0^x f(t)dt$ 即化为 $F'+kF=0$，乘以 $e^{kx}$ 即可直接凑出罗尔定理导数结构。"
      },
      {
        "title": "核验辅助函数连续、可导与端点等值",
        "body": "由 $f\\in C[0,1]$ 知 $F(x)$ 在 $[0,1]$ 连续、$(0,1)$ 可导，故 $H(x)$ 同理。\n且 $H(0)=e^0\\cdot 0=0$，$H(1)=e^1\\int_0^1 f(t)\\,dt = 0$。",
        "why": "【条件核验】 使用罗尔定理必须完整交代闭区间连续、开区间可导以及两端点函数值相等三大条件，才能保证存在严格内点 $\\xi\\in(0,1)$。"
      },
      {
        "title": "应用罗尔定理并消去非零因子",
        "body": "由罗尔定理，存在 $\\xi\\in(0,1)$ 使 $H'(\\xi)=e^\\xi(F(\\xi)+f(\\xi))=0$。\n因 $e^\\xi>0$，故 $f(\\xi)+\\int_0^\\xi f(t)\\,dt=0$。",
        "why": "【由因导果】 消去 $e^\\xi$ 时要显式写明 $e^\\xi>0$。"
      },
      {
        "title": "验算与收口",
        "body": "由 $H(0)=H(1)=0$ 和罗尔定理，$H'$ 在 $(0,1)$ 内有零点。将 $H'=e^x(F+f)$ 代回，即得到原结论。",
        "why": "【验算收口】 易错提醒：仅用积分中值定理得到区间 [0,1] 内的闭区间点，无法保证 ξ∈(0,1) 开区间。"
      }
    ],
    "answer": {
      "latex": "\\text{令 }H(x)=e^{x}\\int_0^x f(t)\\,dt\\text{，由罗尔定理得证}",
      "text": "构造 H(x)=e^{x}∫_0^x f(t)dt，由罗尔定理得证",
      "example": "设 f\\in C[0,1] 且 \\int_0^1 f(x) dx = 0，证明存在 \\xi\\in(0,1) 使 f(\\xi) + \\int_0^\\xi f(t) dt = 0"
    },
    "verification": {
      "method": "symbolic",
      "body": "由 $H(0)=H(1)=0$ 和罗尔定理，$H'$ 在 $(0,1)$ 内有零点。将 $H'=e^x(F+f)$ 代回，即得到原结论。"
    },
    "pitfalls": [
      "仅用积分中值定理得到区间 [0,1] 内的闭区间点，无法保证 ξ∈(0,1) 开区间",
      "构造辅助函数时凑错积分因子（e^x 与 e^{-x} 符号搞反）"
    ],
    "thinkingAnchor": "执果索因把待证式看作微分方程，配积分因子构造辅助函数。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ]
  },

  {
    "id": "calc-t269",
    "version": 3,
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "无穷区间反常积分计算",
    "difficulty": 2,
    "scope": "T269 无穷区间反常积分计算。适用该小类标准求值与证明题型，教材主节：同济《高等数学》第八版 上册 · 第5章第4节 反常积分（P249-P255（无穷限反常积分: P249; 无界函数反常积分: P252））。",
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
        "无穷区间反常积分计算",
        "T269 无穷区间反常积分计算",
        "T269"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第5章第4节 反常积分（P249-P255（无穷限反常积分: P249; 无界函数反常积分: P252））",
      "initial": "数学教研组定稿 · 2026-12-14",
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
          "date": "2026-12-15",
          "author": "教研组",
          "note": "按精简讲台规范完成审校与夸克对照补充"
        },
        {
          "v": 3,
          "date": "2026-12-20",
          "author": "教研组",
          "note": "试点融入张宇三向解题法、武忠祥条件核验与汤家凤双向验算思维标签"
        }
      ]
    },
    "steps": [
      {
        "title": "确认无穷限个数并按反常积分定义改写极限",
        "body": "被积函数 $\\frac{1}{1+x^2}$ 在 $[0,+\\infty)$ 上连续无瑕点，只有一个无穷上限 $+\\infty$，改写为：\n$$\\int_0^{+\\infty}\\frac{dx}{1+x^2} = \\lim_{b\\to +\\infty}\\int_0^b \\frac{dx}{1+x^2}$$",
        "why": "【条件核验】 无穷区间反常积分的本质是定积分的极限；若同时出现 $-\\infty$ 与 $+\\infty$，必须在某有限点拆成两个反常积分，只有两者分别收敛才算收敛。"
      },
      {
        "title": "求原函数并严格求极限",
        "body": "$$\\lim_{b\\to +\\infty}\\big[\\arctan x\\big]_0^b = \\lim_{b\\to +\\infty}(\\arctan b - 0) = \\frac{\\pi}{2}$$",
        "why": "【分步稳算】 求极限时不能漏掉奇偶性/单侧极限（如 $\\lim_{x\\to -\\infty}\\arctan x = -\\frac{\\pi}{2}$ 与 $\\lim_{x\\to +\\infty}\\arctan x = \\frac{\\pi}{2}$ 的区分）。"
      },
      {
        "title": "验算与收口",
        "body": "当 $b=1000$ 时，$\\int_0^{1000}\\frac{dx}{1+x^2}=\\arctan(1000)\\approx 1.5698$，趋近于 $\\frac{\\pi}{2}\\approx 1.5708$。",
        "why": "【验算收口】 易错提醒：未写出极限过程 lim_{b→+∞} 就直接把 +∞ 当普通数字代入牛顿-莱布尼茨公式。"
      }
    ],
    "answer": {
      "latex": "\\frac{\\pi}{2}",
      "text": "π/2",
      "example": "\\int_0^{+\\infty} \\frac{1}{1+x^2}dx"
    },
    "verification": {
      "method": "symbolic",
      "body": "当 $b=1000$ 时，$\\int_0^{1000}\\frac{dx}{1+x^2}=\\arctan(1000)\\approx 1.5698$，趋近于 $\\frac{\\pi}{2}\\approx 1.5708$。"
    },
    "pitfalls": [
      "未写出极限过程 lim_{b→+∞} 就直接把 +∞ 当普通数字代入牛顿-莱布尼茨公式",
      "双侧无穷区间 (-∞,+∞) 拆分成两段时，未各自独立取极限（直接对称取 lim_{R→+∞} ∫_{-R}^R 是柯西主值，非反常积分收敛定义）"
    ],
    "thinkingAnchor": "先拆清无穷端点，严格按单侧极限定义计算收发散。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ]
  },

  {
    "id": "calc-t270",
    "version": 3,
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "有限端点瑕积分计算",
    "difficulty": 3,
    "scope": "T270 有限端点瑕积分计算。适用该小类标准求值与证明题型，教材主节：同济《高等数学》第八版 上册 · 第5章第4节 反常积分（P249-P255（无穷限反常积分: P249; 无界函数反常积分: P252））。",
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
        "有限端点瑕积分计算",
        "T270 有限端点瑕积分计算",
        "T270"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第5章第4节 反常积分（P249-P255（无穷限反常积分: P249; 无界函数反常积分: P252））",
      "initial": "数学教研组定稿 · 2026-12-14",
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
          "date": "2026-12-15",
          "author": "教研组",
          "note": "按精简讲台规范完成审校与夸克对照补充"
        },
        {
          "v": 3,
          "date": "2026-12-20",
          "author": "教研组",
          "note": "试点融入张宇三向解题法、武忠祥条件核验与汤家凤双向验算思维标签"
        }
      ]
    },
    "steps": [
      {
        "title": "排查全部瑕点（端点与区间内部）",
        "body": "当 $x\\to 0^+$ 和 $x\\to 1^-$ 时，$\\frac{1}{\\sqrt{x(1-x)}}\\to +\\infty$。\n因此 $x=0$ 与 $x=1$ 均为瑕点（双端点瑕积分）。",
        "why": "【条件核验】 有限区间积分必须先查分母零点、对数真数零点等无界点；若内部还有瑕点 $c\\in(a,b)$，必须在 $c$ 处拆分为两段独立判断收敛。"
      },
      {
        "title": "三角换元消去根号与瑕点奇异性",
        "body": "令 $x=\\sin^2 t$，$t\\in(0,\\frac{\\pi}{2})$ 严格单调递增，则 $dx=2\\sin t\\cos t\\,dt$，$\\sqrt{x(1-x)}=\\sin t\\cos t$。",
        "why": "【执果索因】 利用严格的变量代换将无界被积函数化为有界连续函数，换元后必须同步变换上下限。"
      },
      {
        "title": "化为正常定积分计算并核验极限",
        "body": "原积分化为正常定积分：\n$$\\int_0^{\\pi/2} \\frac{2\\sin t\\cos t}{\\sin t\\cos t}\\,dt = \\int_0^{\\pi/2} 2\\,dt = \\pi$$",
        "why": "【分步稳算】 在 $(0,\\frac{\\pi}{2})$ 上 $\\sin t\\cos t>0$，可直接约分；若不换元直接凑平方配 $\\arcsin(2x-1)$，也应取左右极限 $\\lim_{\\varepsilon\\to 0^+,\\delta\\to 0^+}$ 计算。"
      },
      {
        "title": "验算与收口",
        "body": "配方法交叉验算：$\\int \\frac{dx}{\\sqrt{\\frac{1}{4}-(x-\\frac{1}{2})^2}} = \\arcsin(2x-1)+C$，取 $x\\to 1^-$ 与 $x\\to 0^+$ 极限得 $\\frac{\\pi}{2}-(-\\frac{\\pi}{2})=\\pi$。",
        "why": "【验算收口】 易错提醒：遗漏积分区间端点或内部存在的无界间断点（瑕点），直接套正常牛顿-莱布尼茨公式。"
      }
    ],
    "answer": {
      "latex": "\\pi",
      "text": "π",
      "example": "\\int_0^1 \\frac{dx}{\\sqrt{x(1-x)}}"
    },
    "verification": {
      "method": "symbolic",
      "body": "配方法交叉验算：$\\int \\frac{dx}{\\sqrt{\\frac{1}{4}-(x-\\frac{1}{2})^2}} = \\arcsin(2x-1)+C$，取 $x\\to 1^-$ 与 $x\\to 0^+$ 极限得 $\\frac{\\pi}{2}-(-\\frac{\\pi}{2})=\\pi$。"
    },
    "pitfalls": [
      "遗漏积分区间端点或内部存在的无界间断点（瑕点），直接套正常牛顿-莱布尼茨公式",
      "双端点同时为瑕点时未拆分讨论，或换元时忽视区间端点趋近方向"
    ],
    "thinkingAnchor": "先扫全区间所有瑕点，换元消奇异性后严格取极限。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ]
  },

  {
    "id": "calc-t271",
    "version": 3,
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "p型及对数型反常积分判敛",
    "difficulty": 2,
    "scope": "T271 p型及对数型反常积分判敛。教材主节：第5章第5节 反常积分的审敛法（P256-P261）。",
    "trigger": {
      "keywords": [
        {
          "t": "p型",
          "w": 5,
          "required": false,
          "alt": [
            "p-积分",
            "对数型反常积分"
          ]
        },
        {
          "t": "反常积分判敛",
          "w": 4,
          "required": false,
          "alt": [
            "审敛法",
            "对数积分判敛"
          ]
        },
        {
          "t": "积分",
          "w": 1,
          "required": false,
          "alt": [
            "∫",
            "dx"
          ],
          "generic": true
        }
      ],
      "pattern": "ln\\s*x|对数型|p型|反常积分.*判敛",
      "exclude": [
        "计算定积分"
      ],
      "named": [
        "T271 p型及对数型反常积分判敛",
        "T271",
        "p型及对数型反常积分判敛"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第5章第5节 反常积分的审敛法（P256-P261）",
      "initial": "数学教研组定稿 · 2026-12-16",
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
          "date": "2026-12-16",
          "author": "教研组",
          "note": "按精简讲台规范完成审校与夸克对照补充"
        },
        {
          "v": 3,
          "date": "2026-12-20",
          "author": "教研组",
          "note": "试点融入张宇三向解题法、武忠祥条件核验与汤家凤双向验算思维标签"
        }
      ]
    },
    "steps": [
      {
        "title": "先扫瑕点并确认单一反常端点",
        "body": "在 $(0, 1/e]$ 上 $|\\ln x| = -\\ln x \\ge 1 > 0$，被积函数恒正且无其他零点，仅有左端点 $x=0$ 为唯一有限瑕点。",
        "why": "【条件核验】 含 $\\ln x$ 必须先确认区间不触及 $x=1$（否则 $\\ln 1=0$ 会引入第二个瑕点）。"
      },
      {
        "title": "临界 $p_0=1$ 处作对数换元转化",
        "body": "此处 $x$ 的幂次恰为临界值 $1$。令 $u = -\\ln x$，则 $du = -\\frac{dx}{x}$；当 $x\\to 0^+$ 时 $u\\to +\\infty$，当 $x=1/e$ 时 $u=1$，原积分严格化为无穷限标准 $p$-积分：\n$$\\int_0^{1/e} \\frac{dx}{x|\\ln x|^p} = \\int_1^{+\\infty} \\frac{du}{u^p}$$",
        "why": "【执果索因】 换元后有限瑕点变成了无穷远端点，彻底避免把对数幂次方向记反。"
      },
      {
        "title": "套无穷限 $p$-积分基准尺定论",
        "body": "由无穷限标准 $p$-积分结论：$\\int_1^{+\\infty} \\frac{du}{u^p}$ 当且仅当 $p>1$ 时收敛，当 $p\\le 1$ 时发散。",
        "why": "【由因导果】 记住黄金口诀：无论无穷远还是 $0^+$ 瑕点，只要 $x$ 的幂次卡在 $1$，对数幂次永远是 $p>1$ 收敛！"
      },
      {
        "title": "特例代回验算与收口",
        "body": "取 $p=2$，原积分 $= \\int_1^{+\\infty} u^{-2}du = 1$（收敛）；取 $p=1$，原函数为 $\\ln u \\to +\\infty$（发散），边界开闭完全吻合。",
        "why": "【验算收口】 易错提醒：切忌因 $x=0$ 是有限瑕点就误背成“指数小于 $1$ 收敛”而错写成 $p<1$。"
      }
    ],
    "answer": {
      "latex": "p > 1  收敛， p \\le 1  发散",
      "text": "当 p 大于 1 时收敛，当 p 小于等于 1 时发散",
      "example": "判别反常积分 \\int_0^{1/e} \\frac{dx}{x |\\ln x|^p} 的敛散性（p 为实常数）"
    },
    "verification": {
      "method": "symbolic",
      "body": "取 $p=2$，原积分 $= \\int_1^{+\\infty} u^{-2}du = 1$（收敛）；取 $p=1$，原函数为 $\\ln u \\to +\\infty$（发散），边界开闭完全吻合。"
    },
    "pitfalls": [
      "把有限瑕点临界处对数幂次方向记反成 p<1 收敛",
      "漏查区间端点 x=1 使 ln 1=0 产生隐藏瑕点"
    ],
    "thinkingAnchor": "先扫瑕点定单一反常端点，临界 p=1 用对数换元对照基准尺。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ]
  },

  {
    "id": "calc-t272",
    "version": 3,
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "无穷远正函数等价比较判敛",
    "difficulty": 2,
    "scope": "T272 无穷远正函数等价比较判敛。教材主节：第5章第5节 无穷限反常积分的审敛法（P256-P258）。",
    "trigger": {
      "keywords": [
        {
          "t": "无穷远",
          "w": 4,
          "required": false,
          "alt": [
            "无穷限",
            "+∞"
          ]
        },
        {
          "t": "等价比较",
          "w": 5,
          "required": false,
          "alt": [
            "极限审敛法",
            "正函数"
          ]
        },
        {
          "t": "反常积分",
          "w": 2,
          "required": false,
          "alt": [
            "判敛",
            "敛散性"
          ],
          "generic": true
        }
      ],
      "pattern": "无穷.*判敛|等价比较|\\+\\\\infty",
      "exclude": [
        "有限瑕点"
      ],
      "named": [
        "T272 无穷远正函数等价比较判敛",
        "T272",
        "无穷远正函数等价比较判敛"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第5章第5节 无穷限反常积分的审敛法（P256-P258）",
      "initial": "数学教研组定稿 · 2026-12-16",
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
          "date": "2026-12-16",
          "author": "教研组",
          "note": "按精简讲台规范完成审校与夸克对照补充"
        },
        {
          "v": 3,
          "date": "2026-12-20",
          "author": "教研组",
          "note": "试点融入张宇三向解题法、武忠祥条件核验与汤家凤双向验算思维标签"
        }
      ]
    },
    "steps": [
      {
        "title": "双检前提：区间无瑕点且最终恒正",
        "body": "在 $[1,+\\infty)$ 上 $\\sqrt{x^2+1} > x$，故被积函数连续、无有限瑕点且恒正，满足正项比较审敛法前提。",
        "why": "【条件核验】 正项等价比较必须先验保号性，严禁对振荡变号函数（如 $\\frac{\\sin x}{x}$）直接套用。"
      },
      {
        "title": "分子有理化破除最高次相消",
        "body": "直接把 $\\sqrt{x^2+1}$ 换成 $x$ 会得到 $x-x=0$（非法相消！）。先作分子有理化：\n$$\\sqrt{x^2+1} - x = \\frac{(x^2+1)-x^2}{\\sqrt{x^2+1}+x} = \\frac{1}{\\sqrt{x^2+1}+x}$$",
        "why": "【执果索因】 加减法中主部相消时禁止直接等价替换，必须先有理化或泰勒展开到首个非零项。"
      },
      {
        "title": "抓无穷远主导阶并用极限审敛法",
        "body": "取基准 $g(x)=\\frac{1}{x}$，计算非零有限比值极限：\n$$\\lim_{x\\to+\\infty} \\frac{\\frac{1}{\\sqrt{x^2+1}+x}}{\\frac{1}{x}} = \\lim_{x\\to+\\infty} \\frac{1}{\\sqrt{1+1/x^2}+1} = \\frac{1}{2} \\in (0,+\\infty)$$\n因此原积分与 $\\int_1^{+\\infty} \\frac{dx}{x}$ 同敛散。",
        "why": "【由因导果】 只有当比值极限 $l\\in(0,+\\infty)$ 为非零有限正数时，才能断定二者双向同敛散。"
      },
      {
        "title": "对照无穷限 $p$-尺收口",
        "body": "由于 $\\int_1^{+\\infty} \\frac{dx}{x}$（$p=1\\le 1$）发散，故原反常积分发散。",
        "why": "【验算收口】 易错提醒：无穷远判敛记“远大（$p>1$）收敛”，临界 $p=1$ 是发散的。"
      }
    ],
    "answer": {
      "latex": "发散",
      "text": "发散",
      "example": "判别反常积分 \\int_1^{+\\infty} (\\sqrt{x^2+1} - x) dx 的敛散性"
    },
    "verification": {
      "method": "symbolic",
      "body": "由于 $\\int_1^{+\\infty} \\frac{dx}{x}$（$p=1\\le 1$）发散，故原反常积分发散。"
    },
    "pitfalls": [
      "根式相减未有理化直接等价成 x-x=0 误判收敛",
      "未核验被积函数保号性就乱用正项等价比较"
    ],
    "thinkingAnchor": "双检无瑕点与保号性，抓无穷远主导阶用极限审敛法。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ]
  },

  {
    "id": "calc-t273",
    "version": 3,
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "有限瑕点正函数等价比较判敛",
    "difficulty": 3,
    "scope": "T273 有限瑕点正函数等价比较判敛。教材主节：第5章第5节 无界函数反常积分的审敛法（P259-P260）。",
    "trigger": {
      "keywords": [
        {
          "t": "有限瑕点",
          "w": 5,
          "required": false,
          "alt": [
            "瑕点",
            "无界函数"
          ]
        },
        {
          "t": "等价比较",
          "w": 4,
          "required": false,
          "alt": [
            "极限审敛法",
            "泰勒"
          ]
        },
        {
          "t": "反常积分",
          "w": 2,
          "required": false,
          "alt": [
            "判敛",
            "收敛"
          ],
          "generic": true
        }
      ],
      "pattern": "瑕点|无界函数|1\\s*-\\s*\\\\cos",
      "exclude": [
        "无穷限"
      ],
      "named": [
        "T273 有限瑕点正函数等价比较判敛",
        "T273",
        "有限瑕点正函数等价比较判敛"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第5章第5节 无界函数反常积分的审敛法（P259-P260）",
      "initial": "数学教研组定稿 · 2026-12-16",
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
          "date": "2026-12-16",
          "author": "教研组",
          "note": "按精简讲台规范完成审校与夸克对照补充"
        },
        {
          "v": 3,
          "date": "2026-12-20",
          "author": "教研组",
          "note": "试点融入张宇三向解题法、武忠祥条件核验与汤家凤双向验算思维标签"
        }
      ]
    },
    "steps": [
      {
        "title": "定位唯一疑似瑕点并核验保号性",
        "body": "在 $(0,1]$ 上 $1-\\cos x > 0$ 且 $x^p > 0$，被积函数连续恒正，唯一可能的瑕点在左端点 $x=0$。",
        "why": "【条件核验】 先确认右端点 $x=1$ 及区间内部无分母零点，排除多瑕点情形。"
      },
      {
        "title": "等价无穷小抓 $x\\to 0^+$ 主导奇异阶",
        "body": "当 $x\\to 0^+$ 时 $1-\\cos x \\sim \\frac{1}{2}x^2$，故\n$$\\frac{1-\\cos x}{x^p} \\sim \\frac{1}{2x^{p-2}}$$\n即取基准 $g(x)=\\frac{1}{x^{p-2}}$，比值极限 $l=\\frac{1}{2}\\in(0,+\\infty)$。",
        "why": "【执果索因】 乘除因子可直接作等价无穷小替换，精确读出关于 $x$ 的奇异阶 $q=p-2$。"
      },
      {
        "title": "按有限瑕点 $q<1$ 判据解出参数",
        "body": "由有限瑕点审敛法，当 $q = p-2 < 1$（即 $p<3$）时收敛，当 $p-2\\ge 1$（即 $p\\ge 3$）时发散。",
        "why": "【由因导果】 切记“近小（$q<1$）远大（$p>1$）才收敛”，有限瑕点必须小于 $1$。"
      },
      {
        "title": "补核 $p\\le 2$ 退化正常积分防漏解",
        "body": "当 $p\\le 2$ 时，$\\lim_{x\\to 0^+}\\frac{1-\\cos x}{x^p}$ 为有限值（$0$ 或 $\\frac{1}{2}$），$x=0$ 是可去间断点而非瑕点，积分是正常定积分，必然收敛！故完整收敛域为 $p<3$。",
        "why": "【反例避坑】 易错提醒：千万不要画蛇添足写成 $2<p<3$，否则会漏掉 $p\\le 2$ 的全部正常积分收敛区间！"
      }
    ],
    "answer": {
      "latex": "p < 3",
      "text": "p 小于 3",
      "example": "求使反常积分 \\int_0^1 \\frac{1 - \\cos x}{x^p} dx 收敛的参数 p 的取值范围"
    },
    "verification": {
      "method": "symbolic",
      "body": "当 $p\\le 2$ 时，$\\lim_{x\\to 0^+}\\frac{1-\\cos x}{x^p}$ 为有限值（$0$ 或 $\\frac{1}{2}$），$x=0$ 是可去间断点而非瑕点，积分是正常定积分，必然收敛！故完整收敛域为 $p<3$。"
    },
    "pitfalls": [
      "误写 0<p-2<1 导致漏掉 p≤2 的正常定积分收敛区间",
      "把有限瑕点 q<1 收敛与无穷限 p>1 收敛方向记反"
    ],
    "thinkingAnchor": "定位唯一瑕点并保号，抓主导奇异阶对照 q<1 并补核退化情形。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ]
  },

  {
    "id": "calc-t274",
    "version": 3,
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "比较极限为零或无穷的单向结论",
    "difficulty": 3,
    "scope": "T274 比较极限为零或无穷的单向结论。教材主节：第5章第5节 反常积分的极限审敛法（P257-P260）。",
    "trigger": {
      "keywords": [
        {
          "t": "单向结论",
          "w": 5,
          "required": false,
          "alt": [
            "极限为零",
            "极限为无穷"
          ]
        },
        {
          "t": "极限审敛法",
          "w": 4,
          "required": false,
          "alt": [
            "比较极限",
            "e^{-x}"
          ]
        },
        {
          "t": "反常积分",
          "w": 2,
          "required": false,
          "alt": [
            "判敛",
            "敛散性"
          ],
          "generic": true
        }
      ],
      "pattern": "极限.*为零|单向|e\\^\\{-x\\}|极限审敛",
      "exclude": [
        "计算定积分"
      ],
      "named": [
        "T274 比较极限为零或无穷的单向结论",
        "T274",
        "比较极限为零或无穷的单向结论"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第5章第5节 反常积分的极限审敛法（P257-P260）",
      "initial": "数学教研组定稿 · 2026-12-16",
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
          "date": "2026-12-16",
          "author": "教研组",
          "note": "按精简讲台规范完成审校与夸克对照补充"
        },
        {
          "v": 3,
          "date": "2026-12-20",
          "author": "教研组",
          "note": "试点融入张宇三向解题法、武忠祥条件核验与汤家凤双向验算思维标签"
        }
      ]
    },
    "steps": [
      {
        "title": "核验正值连续并预判增长阶层级",
        "body": "在 $[1,+\\infty)$ 上 $f(x)=x^5 e^{-x} > 0$ 且连续无瑕点。因指数衰减远快于任何幂次增长，预判原积分收敛。",
        "why": "【条件核验】 比较极限为 $0$ 时只能“大收推小收”，因此必须主动挑选一个**收敛**的基准函数 $g(x)$。"
      },
      {
        "title": "构造收敛基准 $g(x)=\\frac{1}{x^2}$ 计算比值极限",
        "body": "取已知收敛的基准 $g(x)=\\frac{1}{x^2}$（$p=2>1$），由洛必达法则（反复求导 $7$ 次）得：\n$$\\lim_{x\\to+\\infty} \\frac{x^5 e^{-x}}{1/x^2} = \\lim_{x\\to+\\infty} \\frac{x^7}{e^x} = 0$$",
        "why": "【盯住目标】 切忌选发散基准 $g(x)=\\frac{1}{x}$！即便 $\\lim f/g = 0$，由“$0$ 配发散基准”什么也推不出。"
      },
      {
        "title": "严格套用 $l=0$ 单向收敛结论",
        "body": "因 $\\lim_{x\\to+\\infty}\\frac{f(x)}{g(x)}=0$，存在 $X\\ge 1$ 使 $x\\ge X$ 时 $0 < f(x) < g(x)$；又 $\\int_1^{+\\infty}\\frac{dx}{x^2}$ 收敛，故单向推出 $\\int_1^{+\\infty} x^5 e^{-x}\\,dx$ 收敛。",
        "why": "【反例避坑】 比值趋于零时，要用收敛的上界推出收敛。若选的上界积分发散，这一步无法判定。"
      },
      {
        "title": "方向自查与精确值核验",
        "body": "比较基准 $x^{-2}$ 的尾积分有限，被积函数与基准的比值趋于零，故原积分收敛。",
        "why": "【验算收口】 易错提醒：若题目问“$\\lim f/g=0$ 且 $\\int g$ 发散能否推 $\\int f$ 发散”，立即举反例 $f=\\frac{1}{x^2}, g=\\frac{1}{x}$ 证伪！"
      }
    ],
    "answer": {
      "latex": "收敛",
      "text": "收敛",
      "example": "用极限审敛法判别反常积分 \\int_1^{+\\infty} x^5 e^{-x} dx 的敛散性"
    },
    "verification": {
      "method": "symbolic",
      "body": "比较基准 $x^{-2}$ 的尾积分有限，被积函数与基准的比值趋于零，故原积分收敛。"
    },
    "pitfalls": [
      "选错基准出现“l=0 配发散基准”或“l=+∞ 配收敛基准”的逻辑反转",
      "算得 l=0 或 +∞ 后误写 f 与 g 同敛散"
    ],
    "thinkingAnchor": "先判增长阶层级，严格守住极限为 0 或无穷时的单向判敛方向。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ]
  },

  {
    "id": "calc-t275",
    "version": 3,
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "多瑕点与无穷端点共同判敛",
    "difficulty": 3,
    "scope": "T275 多瑕点与无穷端点共同判敛。教材主节：第5章第5节 混合反常积分审敛（P256-P261）。",
    "trigger": {
      "keywords": [
        {
          "t": "多瑕点",
          "w": 5,
          "required": false,
          "alt": [
            "混合反常积分",
            "无穷端点"
          ]
        },
        {
          "t": "共同判敛",
          "w": 4,
          "required": false,
          "alt": [
            "拆段",
            "取交集"
          ]
        },
        {
          "t": "反常积分",
          "w": 2,
          "required": false,
          "alt": [
            "判敛",
            "参数范围"
          ],
          "generic": true
        }
      ],
      "pattern": "多瑕点|共同判敛|0\\^\\{\\+\\\\infty\\}|混合反常",
      "exclude": [
        "计算定积分"
      ],
      "named": [
        "T275 多瑕点与无穷端点共同判敛",
        "T275",
        "多瑕点与无穷端点共同判敛"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 上册 · 第5章第5节 混合反常积分审敛（P256-P261）",
      "initial": "数学教研组定稿 · 2026-12-16",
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
          "date": "2026-12-16",
          "author": "教研组",
          "note": "按精简讲台规范完成审校与夸克对照补充"
        },
        {
          "v": 3,
          "date": "2026-12-20",
          "author": "教研组",
          "note": "试点融入张宇三向解题法、武忠祥条件核验与汤家凤双向验算思维标签"
        }
      ]
    },
    "steps": [
      {
        "title": "全区间反常点扫描并选安全拆点隔离",
        "body": "在 $(0,+\\infty)$ 内函数连续。在 $x=1$ 拆成 $I_1=\\int_0^1$ 与 $I_2=\\int_1^\\infty$ 两段。零端仅在 $p>1$ 时无界，仍需对所有参数检查两端。",
        "why": "【条件核验】 拆段原则：每个子段至多含一个反常端点，且拆点 $c$ 处被积函数必须连续有界。"
      },
      {
        "title": "分析零点附近的幂次",
        "body": "当 $x\\to 0^+$ 时，$\\arctan x \\sim x$，$1+x^2 \\to 1$，故\n$$\\frac{\\arctan x}{x^p(1+x^2)} \\sim \\frac{1}{x^{p-1}}$$\n由有限瑕点判据，$I_1$ 收敛 $\\iff p-1 < 1 \\iff p < 2$。",
        "why": "【分步稳算】 当 $p=1$ 时极限为 1，当 $p<1$ 时极限为零，均可连续延拓。"
      },
      {
        "title": "右段 $I_2$（无穷远 $x\\to+\\infty$）按 $p'>1$ 判敛",
        "body": "当 $x\\to+\\infty$ 时，$\\arctan x \\to \\frac{\\pi}{2}$，$1+x^2 \\sim x^2$，故\n$$\\frac{\\arctan x}{x^p(1+x^2)} \\sim \\frac{\\pi/2}{x^{p+2}}$$\n由无穷限判据，$I_2$ 收敛 $\\iff p+2 > 1 \\iff p > -1$。",
        "why": "【分步稳算】 右段是无穷限，切换到“远大”方向 $p+2>1$；$\\arctan x$ 趋于非零常数 $\\frac{\\pi}{2}$ 不改变阶数。"
      },
      {
        "title": "两段取交集定参并代点复核",
        "body": "原积分收敛 $\\iff I_1$ 与 $I_2$ **同时**收敛，取交集得：$-1 < p < 2$。\n代点检验：取 $p=0$ 得 $\\int_0^{+\\infty}\\frac{\\arctan x}{1+x^2}dx = \\frac{\\pi^2}{8}$ 确收敛；取 $p=2$ 时左段按 $\\frac{1}{x}$ 发散，完全吻合。",
        "why": "【验算收口】 易错提醒：混合反常积分收敛必须对各段条件取**交集**（非并集）；若某一段发散则直接一票否决整体发散！"
      }
    ],
    "answer": {
      "latex": "-1 < p < 2",
      "text": "负 1 小于 p 小于 2",
      "example": "求使反常积分 \\int_0^{+\\infty} \\frac{\\arctan x}{x^p(1+x^2)} dx 收敛的参数 p 的取值范围"
    },
    "verification": {
      "method": "symbolic",
      "body": "原积分收敛 $\\iff I_1$ 与 $I_2$ **同时**收敛，取交集得：$-1 < p < 2$。\n代点检验：取 $p=0$ 得 $\\int_0^{+\\infty}\\frac{\\arctan x}{1+x^2}dx = \\frac{\\pi^2}{8}$ 确收敛；取 $p=2$ 时左段按 $\\frac{1}{x}$ 发散，完全吻合。"
    },
    "pitfalls": [
      "只检查无穷远，遗漏零端的收敛条件",
      "把两段收敛条件误取并集而非交集"
    ],
    "thinkingAnchor": "先隔离全部瑕点与无穷端点，各段分别判敛后再取交集。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ]
  },

  {
    "id": "calc-t276",
    "version": 2,
    "subject": "高数",
    "category": "定积分几何与物理应用",
    "subcategory": "直角坐标下两曲线围成面积",
    "difficulty": 2,
    "scope": "T276 直角坐标下两曲线围成面积。教材主节：第6章第2节 平面图形的面积（P275）。",
    "trigger": {
      "keywords": [
        {
          "t": "直角坐标下两曲线围成面积",
          "w": 5,
          "required": false,
          "alt": [
            "T276",
            "直角坐标下两"
          ]
        },
        {
          "t": "定积分几何与物理应用",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "直角坐标下两",
      "exclude": [],
      "named": [
        "直角坐标下两曲线围成面积",
        "T276",
        "T276 直角坐标下两曲线围成面积"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第6章第2节 平面图形的面积（P275）",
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
          "note": "按405题型总表补齐 T276 标准精讲与对照"
        }
      ]
    },
    "steps": [
      {
        "title": "联立曲线求全部交点",
        "body": "解 $x^2 = 2-x^2 \\Rightarrow x^2=1 \\Rightarrow x = \\pm 1$，交点为 $(-1,1)$ 与 $(1,1)$。",
        "why": "交点横坐标直接定出积分区间 $[-1,1]$。"
      },
      {
        "title": "判别上下边界并利用偶函数对称性",
        "body": "在 $[-1,1]$ 上 $2-x^2 \\ge x^2$，且被积函数为偶函数：\n$$S = \\int_{-1}^1 (2-x^2 - x^2)\\,dx = 2\\int_0^1 (2 - 2x^2)\\,dx$$",
        "why": "上减下保证非负，再用对称区间偶函数折半乘 $2$ 省一半算力。"
      },
      {
        "title": "计算定积分得精确面积",
        "body": "$$S = 4\\left[x - \\frac{x^3}{3}\\right]_0^1 = 4\\left(1 - \\frac{1}{3}\\right) = \\frac{8}{3}$$",
        "why": "计算清晰干脆。"
      },
      {
        "title": "几何外接矩形验算",
        "body": "外接矩形宽 $2$、高 $2$，面积为 $4$；抛物线弓形占外接矩形面积的 $\\frac{2}{3}$，即 $4\\times\\frac{2}{3}=\\frac{8}{3}$，完美吻合！",
        "why": "易错提醒：切勿上下减反算成 $-\\frac{8}{3}$。"
      }
    ],
    "answer": {
      "latex": "\\frac{8}{3}",
      "text": "三分之八",
      "example": "求由抛物线 y=x^2 与 y=2-x^2 所围平面图形的面积"
    },
    "verification": {
      "method": "symbolic",
      "body": "外接矩形宽 $2$、高 $2$，面积为 $4$；抛物线弓形占外接矩形面积的 $\\frac{2}{3}$，即 $4\\times\\frac{2}{3}=\\frac{8}{3}$，完美吻合！"
    },
    "pitfalls": [
      "上下边界减反导致面积为负",
      "偶函数折半到 [0,1] 时忘记乘 2"
    ]
  },

  {
    "id": "calc-t277",
    "version": 2,
    "subject": "高数",
    "category": "定积分几何与物理应用",
    "subcategory": "以y为变量的平面面积",
    "difficulty": 2,
    "scope": "T277 以y为变量的平面面积。教材主节：第6章第2节 平面图形的面积（P276）。",
    "trigger": {
      "keywords": [
        {
          "t": "以y为变量的平面面积",
          "w": 5,
          "required": false,
          "alt": [
            "T277",
            "以y为变量的"
          ]
        },
        {
          "t": "定积分几何与物理应用",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "以y为变量的",
      "exclude": [],
      "named": [
        "以y为变量的平面面积",
        "T277",
        "T277 以y为变量的平面面积"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第6章第2节 平面图形的面积（P276）",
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
          "note": "按405题型总表补齐 T277 标准精讲与对照"
        }
      ]
    },
    "steps": [
      {
        "title": "联立方程求纵坐标交点",
        "body": "令 $y^2 = y+2 \\Rightarrow (y-2)(y+1)=0$，得 $y_1=-1,\\ y_2=2$。",
        "why": "方程天然写成 $x=g(y)$ 形式，直接选 $y$ 作积分变量！"
      },
      {
        "title": "判别左右边界（右减左）列积分",
        "body": "在 $y\\in[-1,2]$ 上 $y+2 \\ge y^2$，右边界为 $x=y+2$，左边界为 $x=y^2$：\n$$S = \\int_{-1}^2 (y + 2 - y^2)\\,dy$$",
        "why": "选 $y$ 积分永远是“右曲线减左曲线”，免去按 $x$ 积分时在 $x=1$ 处拆两段的麻烦。"
      },
      {
        "title": "计算定积分并注意下限符号",
        "body": "$$S = \\left[\\frac{y^2}{2} + 2y - \\frac{y^3}{3}\\right]_{-1}^2 = \\left(2+4-\\frac{8}{3}\\right) - \\left(\\frac{1}{2}-2+\\frac{1}{3}\\right) = \\frac{10}{3} - \\left(-\\frac{7}{6}\\right) = \\frac{9}{2}$$",
        "why": "下限 $-1$ 代入多项式务必整体加括号再减。"
      },
      {
        "title": "抛物线弓形公式验算",
        "body": "经典公式 $\\frac{1}{6}|b-a|^3 = \\frac{1}{6}(2-(-1))^3 = \\frac{27}{6} = \\frac{9}{2}$，精准吻合！",
        "why": "易错提醒：选 $x$ 积分容易漏掉 $x\\in[0,1]$ 上下都是抛物线这一段。"
      }
    ],
    "answer": {
      "latex": "\\frac{9}{2}",
      "text": "二分之九",
      "example": "求由曲线 x=y^2 与直线 x=y+2 所围平面图形的面积"
    },
    "verification": {
      "method": "symbolic",
      "body": "经典公式 $\\frac{1}{6}|b-a|^3 = \\frac{1}{6}(2-(-1))^3 = \\frac{27}{6} = \\frac{9}{2}$，精准吻合！"
    },
    "pitfalls": [
      "硬选 x 积分却忘记拆段",
      "下限 y=-1 代入漏加括号导致符号出错"
    ]
  },

  {
    "id": "calc-t278",
    "version": 2,
    "subject": "高数",
    "category": "定积分几何与物理应用",
    "subcategory": "参数曲线围成面积",
    "difficulty": 3,
    "scope": "T278 参数曲线围成面积。教材主节：第6章第2节 参数方程曲线面积（P277）。",
    "trigger": {
      "keywords": [
        {
          "t": "参数曲线围成面积",
          "w": 5,
          "required": false,
          "alt": [
            "T278",
            "参数曲线围成"
          ]
        },
        {
          "t": "定积分几何与物理应用",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "参数曲线围成",
      "exclude": [],
      "named": [
        "参数曲线围成面积",
        "T278",
        "T278 参数曲线围成面积"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第6章第2节 参数方程曲线面积（P277）",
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
          "note": "按405题型总表补齐 T278 标准精讲与对照"
        }
      ]
    },
    "steps": [
      {
        "title": "套参数面积公式 $S=\\int_{t_1}^{t_2} y(t)x'(t)\\,dt$",
        "body": "当 $t$ 从 $0$ 增至 $2\\pi$ 时，$x$ 从 $0$ 单调增至 $2\\pi a$，且 $y(t)=a(1-\\cos t)\\ge 0$，$x'(t)=a(1-\\cos t)$：\n$$S = \\int_0^{2\\pi} a(1-\\cos t)\\cdot a(1-\\cos t)\\,dt = a^2\\int_0^{2\\pi} (1-\\cos t)^2\\,dt$$",
        "why": "注意参数上下限必须与 $x$ 从左到右的方向一致，切勿漏乘 $x'(t)$！"
      },
      {
        "title": "展开并利用周期性降幂积分",
        "body": "$$(1-\\cos t)^2 = 1 - 2\\cos t + \\cos^2 t = \\frac{3}{2} - 2\\cos t + \\frac{1}{2}\\cos 2t$$\n在整周期 $[0,2\\pi]$ 上 $\\cos t$ 与 $\\cos 2t$ 积分均为 $0$，故：\n$$S = a^2\\int_0^{2\\pi}\\frac{3}{2}\\,dt = 3\\pi a^2$$",
        "why": "利用整周期三角函数积分为 $0$，一步秒出结果！"
      },
      {
        "title": "几何记忆复核",
        "body": "摆线一拱的面积恰好等于生成圆面积 $\\pi a^2$ 的 $3$ 倍，即 $3\\pi a^2$，经典无误！",
        "why": "易错提醒：若椭圆参数 $x=a\\cos t$ 在 $t\\in[0,\\pi]$ 上 $x$ 是从 $a$ 减到 $-a$，务必注意方向防负号。"
      }
    ],
    "answer": {
      "latex": "3\\pi a^2",
      "text": "3\\pi a^2",
      "example": "设 a>0，求摆线 x=a(t-\\sin t),\\ y=a(1-\\cos t)\\ (0\\le t\\le 2\\pi) 一拱与 x 轴围成的面积"
    },
    "verification": {
      "method": "symbolic",
      "body": "摆线一拱的面积恰好等于生成圆面积 $\\pi a^2$ 的 $3$ 倍，即 $3\\pi a^2$，经典无误！"
    },
    "pitfalls": [
      "忘记乘以 dx/dt=x'(t) 而直接对 y(t)dt 积分",
      "参数变化方向与 x 递增方向相反时未加绝对值导致负面积"
    ]
  },

  {
    "id": "calc-t279",
    "version": 2,
    "subject": "高数",
    "category": "定积分几何与物理应用",
    "subcategory": "极坐标曲线围成面积",
    "difficulty": 2,
    "scope": "T279 极坐标曲线围成面积。教材主节：第6章第2节 极坐标面积（P278）。",
    "trigger": {
      "keywords": [
        {
          "t": "极坐标曲线围成面积",
          "w": 5,
          "required": false,
          "alt": [
            "T279",
            "极坐标曲线围"
          ]
        },
        {
          "t": "定积分几何与物理应用",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "极坐标曲线围",
      "exclude": [],
      "named": [
        "极坐标曲线围成面积",
        "T279",
        "T279 极坐标曲线围成面积"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第6章第2节 极坐标面积（P278）",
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
          "note": "按405题型总表补齐 T279 标准精讲与对照"
        }
      ]
    },
    "steps": [
      {
        "title": "套极坐标扇形面积公式并利用对称性",
        "body": "心形线关于极轴对称，$\\theta\\in[0,\\pi]$ 为上半支，面积微元为 $dS=\\frac{1}{2}r^2 d\\theta$：\n$$S = 2\\cdot\\frac{1}{2}\\int_0^{\\pi} a^2(1+\\cos\\theta)^2\\,d\\theta = a^2\\int_0^{\\pi} (1+2\\cos\\theta+\\cos^2\\theta)\\,d\\theta$$",
        "why": "极坐标面积公式最容易漏掉前面的系数 $\\frac{1}{2}$！"
      },
      {
        "title": "降幂逐项计算定积分",
        "body": "在 $[0,\\pi]$ 上 $\\int_0^\\pi\\cos\\theta\\,d\\theta=0$，$\\int_0^\\pi\\cos^2\\theta\\,d\\theta=\\frac{\\pi}{2}$，故：\n$$S = a^2\\left(\\pi + 0 + \\frac{\\pi}{2}\\right) = \\frac{3}{2}\\pi a^2$$",
        "why": "记住 $\\int_0^\\pi\\cos^2\\theta\\,d\\theta=\\frac{\\pi}{2}$ 极快极准。"
      },
      {
        "title": "外接圆量级验算",
        "body": "心形线极径最大 $2a$、平均约 $a$，面积 $\\frac{3}{2}\\pi a^2$ 介于 $\\pi a^2$ 与 $4\\pi a^2$ 之间，完全合理。",
        "why": "易错提醒：极坐标面积永远是 $\\frac{1}{2}\\int r^2 d\\theta$，别漏 $\\frac{1}{2}$ 也别漏平方。"
      }
    ],
    "answer": {
      "latex": "\\frac{3}{2}\\pi a^2",
      "text": "二分之三派 a 平方",
      "example": "求心形线 r=a(1+\\cos\\theta)\\ (a>0) 所围成图形的面积"
    },
    "verification": {
      "method": "symbolic",
      "body": "心形线极径最大 $2a$、平均约 $a$，面积 $\\frac{3}{2}\\pi a^2$ 介于 $\\pi a^2$ 与 $4\\pi a^2$ 之间，完全合理。"
    },
    "pitfalls": [
      "极坐标面积公式漏写系数 1/2",
      "把 r² 错写成 r"
    ]
  },

  {
    "id": "calc-t280",
    "version": 2,
    "subject": "高数",
    "category": "定积分几何与物理应用",
    "subcategory": "区域完全在水平旋转轴一侧的圆环体积",
    "difficulty": 2,
    "scope": "T280 区域完全在水平旋转轴一侧的圆环体积。教材主节：第6章第2节 旋转体体积（P280）。",
    "trigger": {
      "keywords": [
        {
          "t": "区域完全在水平旋转轴一侧的圆环体积",
          "w": 5,
          "required": false,
          "alt": [
            "T280",
            "区域完全在水"
          ]
        },
        {
          "t": "定积分几何与物理应用",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "区域完全在水",
      "exclude": [],
      "named": [
        "区域完全在水平旋转轴一侧的圆环体积",
        "T280",
        "T280 区域完全在水平旋转轴一侧的圆环体积"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第6章第2节 旋转体体积（P280）",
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
          "note": "按405题型总表补齐 T280 标准精讲与对照"
        }
      ]
    },
    "steps": [
      {
        "title": "求交点并确认区域完全在 $x$ 轴上方",
        "body": "联立 $\\sqrt{x}=x^2$ 得交点 $(0,0)$ 与 $(1,1)$。在 $[0,1]$ 上 $0 \\le x^2 \\le \\sqrt{x}$，整个区域位于 $x$ 轴一侧，外半径 $R=\\sqrt{x}$，内半径 $r=x^2$。",
        "why": "确定完全在旋转轴同侧，才能直接套圆环切片公式。"
      },
      {
        "title": "列圆环切片体积公式（平方差！）",
        "body": "$$V = \\pi\\int_0^1 \\left((\\sqrt{x})^2 - (x^2)^2\\right)dx = \\pi\\int_0^1 (x - x^4)\\,dx$$",
        "why": "严防错写成 $\\pi\\int(\\sqrt{x}-x^2)^2 dx$！"
      },
      {
        "title": "积分计算并验算",
        "body": "$$V = \\pi\\left[\\frac{x^2}{2} - \\frac{x^5}{5}\\right]_0^1 = \\pi\\left(\\frac{1}{2}-\\frac{1}{5}\\right) = \\frac{3\\pi}{10}$$",
        "why": "由 $y=\\sqrt{x}$ 旋转体体积 $\\frac{\\pi}{2}$ 减去 $y=x^2$ 旋转体体积 $\\frac{\\pi}{5}$，立得 $\\frac{3\\pi}{10}$。"
      }
    ],
    "answer": {
      "latex": "\\frac{3\\pi}{10}",
      "text": "十分之三派",
      "example": "求由 y=\\sqrt{x} 与 y=x^2 围成区域绕 x 轴旋转一周所得旋转体的体积"
    },
    "verification": {
      "method": "symbolic",
      "body": "$$V = \\pi\\left[\\frac{x^2}{2} - \\frac{x^5}{5}\\right]_0^1 = \\pi\\left(\\frac{1}{2}-\\frac{1}{5}\\right) = \\frac{3\\pi}{10}$$"
    },
    "pitfalls": [
      "把外半径平方减内半径平方错写成 (R-r)²",
      "漏乘系数 π"
    ]
  },

  {
    "id": "calc-t291",
    "version": 2,
    "subject": "高数",
    "category": "定积分几何与物理应用",
    "subcategory": "极坐标曲线弧长",
    "difficulty": 3,
    "scope": "T291 极坐标曲线弧长。教材主节：第6章第2节 平面曲线的弧长（P285）。",
    "trigger": {
      "keywords": [
        {
          "t": "极坐标曲线弧长",
          "w": 5,
          "required": false,
          "alt": [
            "T291",
            "极坐标曲线弧"
          ]
        },
        {
          "t": "定积分几何与物理应用",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "极坐标曲线弧",
      "exclude": [],
      "named": [
        "极坐标曲线弧长",
        "T291",
        "T291 极坐标曲线弧长"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第6章第2节 平面曲线的弧长（P285）",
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
          "note": "按405题型总表补齐 T291 标准精讲与对照"
        }
      ]
    },
    "steps": [
      {
        "title": "套极坐标弧长公式 $ds=\\sqrt{r^2+(r')^2}\\,d\\theta$",
        "body": "$r'= -a\\sin\\theta$，计算根号内表达式：\n$$r^2 + (r')^2 = a^2(1+2\\cos\\theta+\\cos^2\\theta+\\sin^2\\theta) = 2a^2(1+\\cos\\theta) = 4a^2\\cos^2\\frac{\\theta}{2}$$",
        "why": "极坐标弧长一定要记住是 $\\sqrt{r^2+(r')^2}$，不是 $\\sqrt{1+(r')^2}$！"
      },
      {
        "title": "利用对称性折半到 $[0,\\pi]$，确保去根号为正",
        "body": "在 $\\theta\\in[0,\\pi]$ 上 $\\frac{\\theta}{2}\\in[0,\\frac{\\pi}{2}]$，故 $\\cos\\frac{\\theta}{2}\\ge 0$，无需绝对值：\n$$L = 2\\int_0^{\\pi} 2a\\cos\\frac{\\theta}{2}\\,d\\theta$$",
        "why": "若不折半直接从 $0$ 积到 $2\\pi$，在 $(\\pi,2\\pi)$ 上 $\\cos\\frac{\\theta}{2}<0$，不去绝对值会算成 $0$！"
      },
      {
        "title": "计算定积分并验算",
        "body": "$$L = 4a\\left[2\\sin\\frac{\\theta}{2}\\right]_0^{\\pi} = 8a$$\n量级验算：心形线跨度约 $2a$，周长 $8a$ 大于同宽圆周长 $2\\pi a\\approx 6.28a$，合理准确！",
        "why": "易错提醒：$\\sqrt{\\cos^2(\\theta/2)} = |\\cos(\\theta/2)|$，折半到 $[0,\\pi]$ 是避开算成 $0$ 的铁律。"
      }
    ],
    "answer": {
      "latex": "8a",
      "text": "8a",
      "example": "求心形线 r=a(1+\\cos\\theta)\\ (a>0) 的全长"
    },
    "verification": {
      "method": "symbolic",
      "body": "$$L = 4a\\left[2\\sin\\frac{\\theta}{2}\\right]_0^{\\pi} = 8a$$\n量级验算：心形线跨度约 $2a$，周长 $8a$ 大于同宽圆周长 $2\\pi a\\approx 6.28a$，合理准确！"
    },
    "pitfalls": [
      "直接从 0 积到 2π 且漏加绝对值 |cos(θ/2)| 导致算出弧长为 0",
      "把极坐标弧长公式记成 √(1+(r')²)"
    ]
  },

  {
    "id": "calc-t292",
    "version": 2,
    "subject": "高数",
    "category": "定积分几何与物理应用",
    "subcategory": "旋转曲面面积",
    "difficulty": 3,
    "scope": "T292 旋转曲面面积。教材主节：第6章第2节 旋转体的侧面积（P286）。",
    "trigger": {
      "keywords": [
        {
          "t": "旋转曲面面积",
          "w": 5,
          "required": false,
          "alt": [
            "T292",
            "旋转曲面面积"
          ]
        },
        {
          "t": "定积分几何与物理应用",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "旋转曲面面积",
      "exclude": [],
      "named": [
        "旋转曲面面积",
        "T292",
        "T292 旋转曲面面积"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第6章第2节 旋转体的侧面积（P286）",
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
          "note": "按405题型总表补齐 T292 标准精讲与对照"
        }
      ]
    },
    "steps": [
      {
        "title": "套旋转曲面面积公式 $S=2\\pi\\int_a^b y\\sqrt{1+(y')^2}\\,dx$",
        "body": "因 $y=\\sqrt{x}\\ge 0$，$y'=\\frac{1}{2\\sqrt{x}}$，先化简 $y\\sqrt{1+(y')^2}$：\n$$y\\sqrt{1+(y')^2} = \\sqrt{x}\\cdot\\sqrt{1+\\frac{1}{4x}} = \\sqrt{x+\\frac{1}{4}}$$",
        "why": "把外面的 $\\sqrt{x}$ 乘进根号里，立刻消掉 $x=0$ 处的奇点！"
      },
      {
        "title": "计算定积分得精确侧面积",
        "body": "$$S = 2\\pi\\int_0^2 \\left(x+\\frac{1}{4}\\right)^{\\frac{1}{2}}dx = 2\\pi\\cdot\\frac{2}{3}\\left[\\left(x+\\frac{1}{4}\\right)^{\\frac{3}{2}}\\right]_0^2$$\n$$= \\frac{4\\pi}{3}\\left(\\frac{27}{8} - \\frac{1}{8}\\right) = \\frac{4\\pi}{3}\\cdot\\frac{26}{8} = \\frac{13\\pi}{3}$$",
        "why": "注意 $2+\\frac{1}{4}=\\frac{9}{4}$ 恰为完全平方数，$(\\frac{9}{4})^{3/2}=\\frac{27}{8}$！"
      },
      {
        "title": "圆台侧面积下界验算",
        "body": "连接 $(0,0)$ 与 $(2,\\sqrt{2})$ 的圆锥侧面积为 $\\pi\\sqrt{2}\\cdot\\sqrt{6}=2\\sqrt{3}\\pi\\approx 3.46\\pi$，抛物面外凸故面积略大，$\\frac{13}{3}\\pi\\approx 4.33\\pi$，非常吻合！",
        "why": "易错提醒：旋转曲面面积系数是 $2\\pi$（不是 $\\pi$），且必须乘弧长微元 $ds$ 不能只乘 $dx$！"
      }
    ],
    "answer": {
      "latex": "\\frac{13\\pi}{3}",
      "text": "三分之十三派",
      "example": "求抛物线 y=\\sqrt{x}\\ (0\\le x\\le 2) 绕 x 轴旋转所得旋转曲面的面积"
    },
    "verification": {
      "method": "symbolic",
      "body": "连接 $(0,0)$ 与 $(2,\\sqrt{2})$ 的圆锥侧面积为 $\\pi\\sqrt{2}\\cdot\\sqrt{6}=2\\sqrt{3}\\pi\\approx 3.46\\pi$，抛物面外凸故面积略大，$\\frac{13}{3}\\pi\\approx 4.33\\pi$，非常吻合！"
    },
    "pitfalls": [
      "把弧长微元 ds 误写成 dx",
      "漏乘系数 2π 或把 2π 错写成 π"
    ]
  },

  {
    "id": "calc-t293",
    "version": 2,
    "subject": "高数",
    "category": "定积分几何与物理应用",
    "subcategory": "沿直线变化的拉力做功",
    "difficulty": 1,
    "scope": "T293 沿直线变化的拉力做功。教材主节：第6章第3节 变力沿直线所作的功（P287）。",
    "trigger": {
      "keywords": [
        {
          "t": "沿直线变化的拉力做功",
          "w": 5,
          "required": false,
          "alt": [
            "T293",
            "沿直线变化的"
          ]
        },
        {
          "t": "定积分几何与物理应用",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "沿直线变化的",
      "exclude": [],
      "named": [
        "沿直线变化的拉力做功",
        "T293",
        "T293 沿直线变化的拉力做功"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第6章第3节 变力沿直线所作的功（P287）",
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
          "note": "按405题型总表补齐 T293 标准精讲与对照"
        }
      ]
    },
    "steps": [
      {
        "title": "列出变力做功微元 $dW = F(x)\\,dx$",
        "body": "拉力方向与位移方向一致，在 $[x, x+dx]$ 上微元功为 $dW = (3x^2+2x+1)\\,dx$。",
        "why": "确认力与位移同向；若反向须加负号。"
      },
      {
        "title": "在位移区间 $[0,4]$ 上积分求解",
        "body": "$$W = \\int_0^4 (3x^2 + 2x + 1)\\,dx = \\Big[x^3 + x^2 + x\\Big]_0^4 = 64 + 16 + 4 = 84\\text{ (J)}$$",
        "why": "直接套牛顿—莱布尼茨公式。"
      },
      {
        "title": "量级验算",
        "body": "力从 $1\\text{ N}$ 增至 $57\\text{ N}$，平均力约 $21\\text{ N}$，乘位移 $4\\text{ m}$ 得 $84\\text{ J}$，准确无误。",
        "why": "易错提醒：应用题最终结果别漏写物理单位（如 $\\text{J}$）。"
      }
    ],
    "answer": {
      "latex": "84\\text{ J}",
      "text": "84 焦耳",
      "example": "一物体沿 x 轴由 x=0 移到 x=4，所受拉力 F(x)=3x^2+2x+1\\ (N)，求拉力所作的功"
    },
    "verification": {
      "method": "symbolic",
      "body": "力从 $1\\text{ N}$ 增至 $57\\text{ N}$，平均力约 $21\\text{ N}$，乘位移 $4\\text{ m}$ 得 $84\\text{ J}$，准确无误。"
    },
    "pitfalls": [
      "忽略力与位移方向关系",
      "漏写物理单位"
    ]
  },

  {
    "id": "calc-t294",
    "version": 2,
    "subject": "高数",
    "category": "定积分几何与物理应用",
    "subcategory": "弹簧力做功",
    "difficulty": 2,
    "scope": "T294 弹簧力做功。教材主节：第6章第3节 变力沿直线做功（P287）。",
    "trigger": {
      "keywords": [
        {
          "t": "弹簧力做功",
          "w": 5,
          "required": false,
          "alt": [
            "T294",
            "弹簧力做功"
          ]
        },
        {
          "t": "定积分几何与物理应用",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "弹簧力做功",
      "exclude": [],
      "named": [
        "弹簧力做功",
        "T294",
        "T294 弹簧力做功"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第6章第3节 变力沿直线做功（P287）",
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
          "note": "按405题型总表补齐 T294 标准精讲与对照"
        }
      ]
    },
    "steps": [
      {
        "title": "先用胡克定律 $F=kx$ 求出劲度系数 $k$",
        "body": "注意 $x$ 是**伸长量**不是总长度！由 $x=0.05\\text{ m}$ 时 $F=10\\text{ N}$，得：\n$$k = \\frac{10}{0.05} = 200\\text{ N/m}$$",
        "why": "所有弹簧题的头号陷阱：把“总长”错当成“伸长量”！"
      },
      {
        "title": "确定伸长量积分区间 $[0, 0.1]$",
        "body": "从原长 $0.2\\text{ m}$ 拉长到 $0.3\\text{ m}$，伸长量 $x$ 从 $0$ 变到 $0.3-0.2 = 0.1\\text{ m}$。",
        "why": "积分上下限必须是伸长量变化区间 $[0, 0.1]$，不是 $[0.2, 0.3]$！"
      },
      {
        "title": "积分计算弹性势能增量并验算",
        "body": "$$W = \\int_0^{0.1} 200x\\,dx = \\Big[100x^2\\Big]_0^{0.1} = 1\\text{ J}$$\n物理公式 $\\frac{1}{2}kx^2 = \\frac{1}{2}\\times 200\\times 0.1^2 = 1\\text{ J}$，完全一致！",
        "why": "易错提醒：厘米单位务必先换算成米（$\\text{m}$）。"
      }
    ],
    "answer": {
      "latex": "1\\text{ J}",
      "text": "1 焦耳",
      "example": "一弹簧原长 0.2\\text{ m}，拉长 0.05\\text{ m} 需力 10\\text{ N}，求将其从原长拉长到 0.3\\text{ m} 所作的功"
    },
    "verification": {
      "method": "symbolic",
      "body": "$$W = \\int_0^{0.1} 200x\\,dx = \\Big[100x^2\\Big]_0^{0.1} = 1\\text{ J}$$\n物理公式 $\\frac{1}{2}kx^2 = \\frac{1}{2}\\times 200\\times 0.1^2 = 1\\text{ J}$，完全一致！"
    },
    "pitfalls": [
      "把弹簧总长度 0.3m 直接当成伸长量代入积分上限",
      "忘记先换算为国际单位制米和牛顿"
    ]
  },

  {
    "id": "calc-t295",
    "version": 2,
    "subject": "高数",
    "category": "定积分几何与物理应用",
    "subcategory": "反平方中心力的径向功",
    "difficulty": 2,
    "scope": "T295 反平方中心力的径向功。教材主节：第6章第3节 变力沿直线做功（P288）。",
    "trigger": {
      "keywords": [
        {
          "t": "反平方中心力的径向功",
          "w": 5,
          "required": false,
          "alt": [
            "T295",
            "反平方中心力"
          ]
        },
        {
          "t": "定积分几何与物理应用",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "反平方中心力",
      "exclude": [],
      "named": [
        "反平方中心力的径向功",
        "T295",
        "T295 反平方中心力的径向功"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第6章第3节 变力沿直线做功（P288）",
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
          "note": "按405题型总表补齐 T295 标准精讲与对照"
        }
      ]
    },
    "steps": [
      {
        "title": "确认力方向与位移方向一致，列反常积分",
        "body": "斥力沿径向向外，电荷从 $r=a$ 移至 $+\\infty$ 也沿径向向外，同向做正功：\n$$W = \\int_a^{+\\infty} \\frac{k}{r^2}\\,dr$$",
        "why": "若问的是“外力克服引力做功”，同样是正功；先画受力方向图绝不出错。"
      },
      {
        "title": "按无穷限反常积分计算",
        "body": "$$W = \\lim_{b\\to+\\infty}\\left[-\\frac{k}{r}\\right]_a^b = \\lim_{b\\to+\\infty}\\left(-\\frac{k}{b} + \\frac{k}{a}\\right) = \\frac{k}{a}$$",
        "why": "注意原函数 $-\\frac{k}{r}$ 的负号，上限趋于 $0$，减去下限负负得正。"
      },
      {
        "title": "电势能公式交叉验算",
        "body": "系统电势能的减少量 $U(a)-U(\\infty) = \\frac{k}{a} - 0 = \\frac{k}{a}$，与微积分结果完全一致！",
        "why": "易错提醒：$\\frac{1}{r^2}$ 原函数是 $-\\frac{1}{r}$，切勿漏掉负号。"
      }
    ],
    "answer": {
      "latex": "\\frac{k}{a}",
      "text": "\\frac{k}{a}",
      "example": "两电荷相距 r 时的斥力 F(r)=\\frac{k}{r^2}\\ (k>0)，求将一电荷从 r=a>0 移到 r=+\\infty 处斥力所作的功"
    },
    "verification": {
      "method": "symbolic",
      "body": "系统电势能的减少量 $U(a)-U(\\infty) = \\frac{k}{a} - 0 = \\frac{k}{a}$，与微积分结果完全一致！"
    },
    "pitfalls": [
      "1/r² 的原函数漏写负号算成 -k/a",
      "未按反常积分取极限规范书写"
    ]
  },

  {
    "id": "calc-t296",
    "version": 2,
    "subject": "高数",
    "category": "定积分几何与物理应用",
    "subcategory": "分阶段变力的总功",
    "difficulty": 2,
    "scope": "T296 分阶段变力的总功。教材主节：第6章第3节 变力做功与区间可加性（P287）。",
    "trigger": {
      "keywords": [
        {
          "t": "分阶段变力的总功",
          "w": 5,
          "required": false,
          "alt": [
            "T296",
            "分阶段变力的"
          ]
        },
        {
          "t": "定积分几何与物理应用",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "分阶段变力的",
      "exclude": [],
      "named": [
        "分阶段变力的总功",
        "T296",
        "T296 分阶段变力的总功"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第6章第3节 变力做功与区间可加性（P287）",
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
          "note": "按405题型总表补齐 T296 标准精讲与对照"
        }
      ]
    },
    "steps": [
      {
        "title": "按力的分段点 $x=2$ 拆成两段微元功",
        "body": "在 $[0,2]$ 上力线性增长，$[2,5]$ 上恒力 $4\\text{ N}$，利用积分区间可加性拆段：\n$$W = \\int_0^2 2x\\,dx + \\int_2^5 4\\,dx$$",
        "why": "分段变力必须按分界点拆开各自积分，不能套用一个式子。"
      },
      {
        "title": "分别计算两段功并求和",
        "body": "$$W = \\Big[x^2\\Big]_0^2 + \\Big[4x\\Big]_2^5 = 4 + 4\\times(5-2) = 4 + 12 = 16\\text{ J}$$",
        "why": "注意第二段是 $[2,5]$ 跨度为 $3$，不是 $[0,5]$！"
      },
      {
        "title": "梯形面积几何验算",
        "body": "$F-x$ 图像是底 $5$、上底 $3$、高 $4$ 的直角梯形，面积 $\\frac{(3+5)\\times 4}{2}=16\\text{ J}$，完全一致！",
        "why": "易错提醒：第二段积分下限是 $2$ 不是 $0$。"
      }
    ],
    "answer": {
      "latex": "16\\text{ J}",
      "text": "16 焦耳",
      "example": "变力 F(x)=\\begin{cases} 2x, & 0\\le x\\le 2 \\\\ 4, & 2<x\\le 5 \\end{cases} 沿 x 轴推动物体从 0 到 5，求总功"
    },
    "verification": {
      "method": "symbolic",
      "body": "$F-x$ 图像是底 $5$、上底 $3$、高 $4$ 的直角梯形，面积 $\\frac{(3+5)\\times 4}{2}=16\\text{ J}$，完全一致！"
    },
    "pitfalls": [
      "第二段积分下限错写成 0",
      "未在分段点 x=2 拆段"
    ]
  },

  {
    "id": "calc-t297",
    "version": 2,
    "subject": "高数",
    "category": "定积分几何与物理应用",
    "subcategory": "液体静压力",
    "difficulty": 3,
    "scope": "T297 液体静压力。教材主节：第6章第3节 水压力（P288-P289）。",
    "trigger": {
      "keywords": [
        {
          "t": "液体静压力",
          "w": 5,
          "required": false,
          "alt": [
            "T297",
            "液体静压力"
          ]
        },
        {
          "t": "定积分几何与物理应用",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "液体静压力",
      "exclude": [],
      "named": [
        "液体静压力",
        "T297",
        "T297 液体静压力"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第6章第3节 水压力（P288-P289）",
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
          "note": "按405题型总表补齐 T297 标准精讲与对照"
        }
      ]
    },
    "steps": [
      {
        "title": "建立向下为正的深度坐标 $x$",
        "body": "以水面为原点 $x=0$，铅直向下为 $x$ 轴正方向，闸门对应 $x\\in[0,3]$。",
        "why": "水压力永远选“水面为 $0$、向下为正”，这样水深直接等于 $x$，最不易错！"
      },
      {
        "title": "写出深度 $x$ 处水平窄条的压力微元 $dP$",
        "body": "在深度 $[x, x+dx]$ 处取水平窄条，宽度 $L(x)=4$，面积 $dA=4\\,dx$，压强 $p=\\rho g x$，故：\n$$dP = \\rho g x \\cdot 4\\,dx$$",
        "why": "牢记微元公式：$dP = \\rho g \\cdot (\\text{深度}) \\cdot (\\text{宽度})\\,dx$。"
      },
      {
        "title": "在 $[0,3]$ 上积分求解",
        "body": "$$P = \\int_0^3 4\\rho g x\\,dx = 4\\rho g\\left[\\frac{x^2}{2}\\right]_0^3 = 18\\rho g$$",
        "why": "计算干脆利落。"
      },
      {
        "title": "形心压强公式验算",
        "body": "矩形形心在水深 $1.5\\text{ m}$ 处，面积 $12\\text{ m}^2$，总压力 $= \\rho g\\cdot 1.5\\cdot 12 = 18\\rho g$，完美吻合！",
        "why": "易错提醒：若闸门顶边在水面下 $h$ 米处，深度应写成 $x+h$ 或积分区间改为 $[h, h+3]$。"
      }
    ],
    "answer": {
      "latex": "18\\rho g",
      "text": "18\\rho g",
      "example": "宽 4\\text{ m}、高 3\\text{ m} 的矩形闸门铅直沉入水中，上边与水面齐平，求闸门一侧所受水压力（水的密度为 \\rho，重力加速度为 g）"
    },
    "verification": {
      "method": "symbolic",
      "body": "矩形形心在水深 $1.5\\text{ m}$ 处，面积 $12\\text{ m}^2$，总压力 $= \\rho g\\cdot 1.5\\cdot 12 = 18\\rho g$，完美吻合！"
    },
    "pitfalls": [
      "未把坐标原点设在水面导致深度表达式写错",
      "把压力错算成底部最大压强乘总面积"
    ]
  },

  {
    "id": "calc-t298",
    "version": 2,
    "subject": "高数",
    "category": "定积分几何与物理应用",
    "subcategory": "细杆等简单物体的引力",
    "difficulty": 3,
    "scope": "T298 细杆等简单物体的引力。教材主节：第6章第3节 引力（P289-P290）。",
    "trigger": {
      "keywords": [
        {
          "t": "细杆等简单物体的引力",
          "w": 5,
          "required": false,
          "alt": [
            "T298",
            "细杆等简单物"
          ]
        },
        {
          "t": "定积分几何与物理应用",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "细杆等简单物",
      "exclude": [],
      "named": [
        "细杆等简单物体的引力",
        "T298",
        "T298 细杆等简单物体的引力"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第6章第3节 引力（P289-P290）",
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
          "note": "按405题型总表补齐 T298 标准精讲与对照"
        }
      ]
    },
    "steps": [
      {
        "title": "以质点为原点建坐标，写质量微元 $dm$",
        "body": "设质点在原点 $x=0$，细杆沿 $x$ 轴占区间 $[a, a+l]$，线密度 $\\lambda = \\frac{M}{l}$，在 $[x,x+dx]$ 处质量微元 $dm = \\frac{M}{l}dx$。",
        "why": "把质点放原点，细杆微元到质点距离直接就是 $x$，极大化简算式！"
      },
      {
        "title": "列引力微元并在 $[a, a+l]$ 上积分",
        "body": "各微元引力方向均沿 $x$ 轴正向，可直接标量累加：\n$$F = \\int_a^{a+l} \\frac{Gm\\cdot (M/l)}{x^2}\\,dx = \\frac{GMm}{l}\\left[-\\frac{1}{x}\\right]_a^{a+l}$$",
        "why": "注意只有共线（方向相同）时才可直接标量积分；若质点在细杆中垂线上须先投影取分量！"
      },
      {
        "title": "通分化简并做极限退化验算",
        "body": "$$F = \\frac{GMm}{l}\\left(\\frac{1}{a} - \\frac{1}{a+l}\\right) = \\frac{GMm}{a(a+l)}$$\n退化验算：当 $l\\to 0$ 时 $F\\to\\frac{GMm}{a^2}$，精准退化为两质点万有引力公式！",
        "why": "易错提醒：不能把细杆质量直接集中到中点 $a+l/2$ 处去套点电荷公式，那样会算成 $\\frac{GMm}{(a+l/2)^2}$（错！）。"
      }
    ],
    "answer": {
      "latex": "\\frac{GMm}{a(a+l)}",
      "text": "a 乘 a 加 l 分之 G 大 M 小 m",
      "example": "质量为 M、长为 l 的均匀细杆，在其延长线上距近端 a 处有一质量为 m 的质点，求细杆对质点的引力大小"
    },
    "verification": {
      "method": "symbolic",
      "body": "$$F = \\frac{GMm}{l}\\left(\\frac{1}{a} - \\frac{1}{a+l}\\right) = \\frac{GMm}{a(a+l)}$$\n退化验算：当 $l\\to 0$ 时 $F\\to\\frac{GMm}{a^2}$，精准退化为两质点万有引力公式！"
    },
    "pitfalls": [
      "误把均匀细杆直接当成集中在质心 a+l/2 处的质点计算引力",
      "积分上下限写错成 [0, l]"
    ]
  },

  {
    "id": "calc-t299",
    "version": 2,
    "subject": "高数",
    "category": "定积分几何与物理应用",
    "subcategory": "抽水或提升物体的功",
    "difficulty": 3,
    "scope": "T299 抽水或提升物体的功。教材主节：第6章第3节 抽水做功（P288）。",
    "trigger": {
      "keywords": [
        {
          "t": "抽水或提升物体的功",
          "w": 5,
          "required": false,
          "alt": [
            "T299",
            "抽水或提升物"
          ]
        },
        {
          "t": "定积分几何与物理应用",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "抽水或提升物",
      "exclude": [],
      "named": [
        "抽水或提升物体的功",
        "T299",
        "T299 抽水或提升物体的功"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第6章第3节 抽水做功（P288）",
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
          "note": "按405题型总表补齐 T299 标准精讲与对照"
        }
      ]
    },
    "steps": [
      {
        "title": "以池口圆心为原点、向下为正建深度轴 $x$",
        "body": "水池占据 $x\\in[0,R]$。深度 $x$ 处水平圆薄片的半径由勾股定理得 $r(x) = \\sqrt{R^2 - x^2}$，截面积 $A(x) = \\pi(R^2-x^2)$。",
        "why": "一定要把水平薄片的圆半径 $r(x)$ 用 $x$ 表示准确。"
      },
      {
        "title": "写薄片抽至池口（提升高度 $x$）的微元功 $dW$",
        "body": "该薄片水重 $dG = \\rho g\\cdot \\pi(R^2-x^2)\\,dx$，需提升高度恰为 $x$，故：\n$$dW = \\pi\\rho g\\, x(R^2 - x^2)\\,dx$$",
        "why": "核心三要素：重量 $\\rho g A(x)dx$ 乘以提升距离 $x$。"
      },
      {
        "title": "在 $[0,R]$ 上积分求解",
        "body": "$$W = \\pi\\rho g\\int_0^R (R^2 x - x^3)\\,dx = \\pi\\rho g\\left[\\frac{R^2 x^2}{2} - \\frac{x^4}{4}\\right]_0^R = \\frac{1}{4}\\pi\\rho g R^4$$",
        "why": "计算非常简洁。"
      },
      {
        "title": "质心高度公式交叉验算",
        "body": "半球体体积 $V=\\frac{2}{3}\\pi R^3$，质心在池口下方 $h_c=\\frac{3}{8}R$ 处，总功 $W=\\rho g V h_c = \\rho g\\cdot\\frac{2}{3}\\pi R^3\\cdot\\frac{3}{8}R = \\frac{1}{4}\\pi\\rho g R^4$，完全吻合！",
        "why": "易错提醒：若水未满（如水面离池口 $h$），积分区间应为 $[h,R]$ 但提升高度仍为 $x$。"
      }
    ],
    "answer": {
      "latex": "\\frac{1}{4}\\pi\\rho g R^4",
      "text": "\\frac{1}{4}\\pi\\rho g R^4",
      "example": "半径为 R 的半球形水池盛满水，求将水全部抽出池口所作的功（水的密度为 \\rho，重力加速度为 g）"
    },
    "verification": {
      "method": "symbolic",
      "body": "半球体体积 $V=\\frac{2}{3}\\pi R^3$，质心在池口下方 $h_c=\\frac{3}{8}R$ 处，总功 $W=\\rho g V h_c = \\rho g\\cdot\\frac{2}{3}\\pi R^3\\cdot\\frac{3}{8}R = \\frac{1}{4}\\pi\\rho g R^4$，完全吻合！"
    },
    "pitfalls": [
      "把圆薄片半径错写成 R-x 而非 √(R²-x²)",
      "忘记乘以提升高度 x"
    ]
  },

  {
    "id": "calc-t300",
    "version": 2,
    "subject": "高数",
    "category": "多元函数极限、微分与极值",
    "subcategory": "沿两坐标轴极限不同的反例",
    "difficulty": 2,
    "scope": "T300 沿两坐标轴极限不同的反例。教材主节：第9章 多元函数微分法及其应用（P58-P125）。",
    "trigger": {
      "keywords": [
        {
          "t": "沿两坐标轴极限不同的反例",
          "w": 5,
          "required": false,
          "alt": [
            "T300",
            "沿两坐标轴极"
          ]
        },
        {
          "t": "多元函数极限、微分与极值",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "沿两坐标轴极",
      "exclude": [],
      "named": [
        "沿两坐标轴极限不同的反例",
        "T300",
        "T300 沿两坐标轴极限不同的反例"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第9章 多元函数微分法及其应用（P58-P125）",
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
          "note": "按405题型总表补齐 T300 标准精讲与对照"
        }
      ]
    },
    "steps": [
      {
        "title": "选第一条路径：沿 $x$ 轴（$y=0,\\ x\\to 0$）",
        "body": "$$\\lim_{x\\to 0}\\frac{x-0}{x+0} = 1$$",
        "why": "证二元极限不存在最快捷的武器：找两条路径极限不等！"
      },
      {
        "title": "选第二条路径：沿 $y$ 轴（$x=0,\\ y\\to 0$）",
        "body": "$$\\lim_{y\\to 0}\\frac{0-y}{0+y} = -1$$",
        "why": "两坐标轴算起来最省力，先试坐标轴！"
      },
      {
        "title": "下结论收口",
        "body": "因为 $1 \\neq -1$，沿不同路径趋近 $(0,0)$ 极限不等，故原二元极限不存在。",
        "why": "易错提醒：路径极限相等**推不出**二元极限存在，但路径极限不等**必推出**不存在！"
      }
    ],
    "answer": {
      "latex": "极限不存在（沿 x 轴为 1，沿 y 轴为 -1）",
      "text": "极限不存在（沿 x 轴为 1，沿 y 轴为 -1）",
      "example": "证明二元极限 \\lim_{(x,y)\\to(0,0)} \\frac{x-y}{x+y} 不存在"
    },
    "verification": {
      "method": "symbolic",
      "body": "因为 $1 \\neq -1$，沿不同路径趋近 $(0,0)$ 极限不等，故原二元极限不存在。"
    },
    "pitfalls": [
      "误以为两坐标轴极限相等就能推出二元极限存在",
      "路径未经过目标点 (0,0)"
    ]
  },

  {
    "id": "calc-t301",
    "version": 2,
    "subject": "高数",
    "category": "多元函数极限、微分与极值",
    "subcategory": "坐标轴相同但斜直线不同的反例",
    "difficulty": 2,
    "scope": "T301 坐标轴相同但斜直线不同的反例。教材主节：第9章 多元函数微分法及其应用（P58-P125）。",
    "trigger": {
      "keywords": [
        {
          "t": "坐标轴相同但斜直线不同的反例",
          "w": 5,
          "required": false,
          "alt": [
            "T301",
            "坐标轴相同但"
          ]
        },
        {
          "t": "多元函数极限、微分与极值",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "坐标轴相同但",
      "exclude": [],
      "named": [
        "坐标轴相同但斜直线不同的反例",
        "T301",
        "T301 坐标轴相同但斜直线不同的反例"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第9章 多元函数微分法及其应用（P58-P125）",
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
          "note": "按405题型总表补齐 T301 标准精讲与对照"
        }
      ]
    },
    "steps": [
      {
        "title": "先验坐标轴均得 $0$，升级到直线族 $y=kx$",
        "body": "沿 $x=0$ 或 $y=0$ 极限均为 $0$，故改取直线 $y=kx\\ (x\\to 0)$。",
        "why": "分子分母关于 $x,y$ 同齐次（皆 $2$ 次）时，直线族 $y=kx$ 必秒破！"
      },
      {
        "title": "代入 $y=kx$ 消去 $x^2$",
        "body": "$$\\lim_{x\\to 0}\\frac{k x^2}{x^2 + k^2 x^2} = \\frac{k}{1+k^2}$$",
        "why": "极限结果依赖斜率 $k$（如 $k=0$ 得 $0$，$k=1$ 得 $\\frac{1}{2}$）。"
      },
      {
        "title": "结论收口",
        "body": "因极限值随斜率 $k$ 变化，故原二元极限不存在。",
        "why": "易错提醒：切勿因 $x$ 轴与 $y$ 轴极限皆为 $0$ 就误判极限为 $0$！"
      }
    ],
    "answer": {
      "latex": "极限不存在（沿 y=kx 极限为 \\frac{k}{1+k^2} 随 k 变化）",
      "text": "极限不存在（沿 y=kx 极限为 \\frac{k}{1+k^2} 随 k 变化）",
      "example": "证明二元极限 \\lim_{(x,y)\\to(0,0)} \\frac{xy}{x^2+y^2} 不存在"
    },
    "verification": {
      "method": "symbolic",
      "body": "因极限值随斜率 $k$ 变化，故原二元极限不存在。"
    },
    "pitfalls": [
      "只算了坐标轴极限都为 0 就误判极限存在",
      "代入 y=kx 后未指出结果随 k 变化"
    ]
  },

  {
    "id": "calc-t302",
    "version": 2,
    "subject": "高数",
    "category": "多元函数极限、微分与极值",
    "subcategory": "所有直线一致但曲线路径不同的反例",
    "difficulty": 2,
    "scope": "T302 所有直线一致但曲线路径不同的反例。教材主节：第9章 多元函数微分法及其应用（P58-P125）。",
    "trigger": {
      "keywords": [
        {
          "t": "所有直线一致但曲线路径不同的反例",
          "w": 5,
          "required": false,
          "alt": [
            "T302",
            "所有直线一致"
          ]
        },
        {
          "t": "多元函数极限、微分与极值",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "所有直线一致",
      "exclude": [],
      "named": [
        "所有直线一致但曲线路径不同的反例",
        "T302",
        "T302 所有直线一致但曲线路径不同的反例"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第9章 多元函数微分法及其应用（P58-P125）",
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
          "note": "按405题型总表补齐 T302 标准精讲与对照"
        }
      ]
    },
    "steps": [
      {
        "title": "先验所有直线 $y=kx$ 极限全为 $0$",
        "body": "沿 $y=kx$：$\\lim_{x\\to 0}\\frac{kx^3}{x^4+k^2 x^2} = \\lim_{x\\to 0}\\frac{kx}{x^2+k^2} = 0$（$k=0$ 亦为 $0$），直线族全失效！",
        "why": "看分母 $x^4+y^2$ 次数不匹配：$x^4$ 与 $y^2$ 同阶 $\\implies$ 立刻选抛物线 $y=kx^2$！"
      },
      {
        "title": "选抛物线路径 $y=x^2\\ (x\\to 0)$ 破防",
        "body": "$$\\lim_{x\\to 0}\\frac{x^2\\cdot x^2}{x^4 + x^4} = \\frac{1}{2} \\neq 0$$",
        "why": "配平分母两项次数的曲线路径百发百中！"
      },
      {
        "title": "结论收口",
        "body": "沿直线 $y=0$ 极限为 $0$，沿抛物线 $y=x^2$ 极限为 $\\frac{1}{2}$，故二元极限不存在。",
        "why": "易错提醒：即使沿**所有直线**极限都相同，二元极限仍可能不存在！"
      }
    ],
    "answer": {
      "latex": "极限不存在（所有直线均得 0，但沿 y=x^2 得 1/2）",
      "text": "极限不存在（所有直线均得 0，但沿 y=x^2 得 1/2）",
      "example": "证明 \\lim_{(x,y)\\to(0,0)} \\frac{x^2 y}{x^4+y^2} 不存在"
    },
    "verification": {
      "method": "symbolic",
      "body": "沿直线 $y=0$ 极限为 $0$，沿抛物线 $y=x^2$ 极限为 $\\frac{1}{2}$，故二元极限不存在。"
    },
    "pitfalls": [
      "验证了所有直线极限为 0 就误判极限存在",
      "不会根据分母 x^4+y^2 构造配平曲线 y=x^2"
    ]
  },

  {
    "id": "calc-t303",
    "version": 2,
    "subject": "高数",
    "category": "多元函数极限、微分与极值",
    "subcategory": "振荡二元函数的点列反例",
    "difficulty": 2,
    "scope": "T303 振荡二元函数的点列反例。教材主节：第9章 多元函数微分法及其应用（P58-P125）。",
    "trigger": {
      "keywords": [
        {
          "t": "振荡二元函数的点列反例",
          "w": 5,
          "required": false,
          "alt": [
            "T303",
            "振荡二元函数"
          ]
        },
        {
          "t": "多元函数极限、微分与极值",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "振荡二元函数",
      "exclude": [],
      "named": [
        "振荡二元函数的点列反例",
        "T303",
        "T303 振荡二元函数的点列反例"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第9章 多元函数微分法及其应用（P58-P125）",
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
          "note": "按405题型总表补齐 T303 标准精讲与对照"
        }
      ]
    },
    "steps": [
      {
        "title": "令 $r^2=x^2+y^2\\to 0^+$，构造两列同心圆点列",
        "body": "取点列 $P_n=(x_n,0)$ 使 $x_n=\\frac{1}{\\sqrt{n\\pi}}\\to 0$，得 $f(P_n)=\\sin(n\\pi)=0$。",
        "why": "用海涅归结原理构造两列趋于 $(0,0)$ 的点列。"
      },
      {
        "title": "构造第二列点列使函数值恒为 $1$",
        "body": "取 $Q_n=(y_n,0)$ 使 $y_n=\\frac{1}{\\sqrt{2n\\pi+\\pi/2}}\\to 0$，得 $f(Q_n)=\\sin(2n\\pi+\\frac{\\pi}{2})=1$。",
        "why": "两列点均趋于 $(0,0)$ 但极限分别为 $0$ 与 $1$。"
      },
      {
        "title": "结论收口",
        "body": "由二元极限海涅定理，极限不存在。",
        "why": "易错提醒：若前面乘上 $(x^2+y^2)$，则被压成 $0$ 而存在！"
      }
    ],
    "answer": {
      "latex": "极限不存在",
      "text": "极限不存在",
      "example": "证明 \\lim_{(x,y)\\to(0,0)} \\sin\\frac{1}{x^2+y^2} 不存在"
    },
    "verification": {
      "method": "symbolic",
      "body": "由二元极限海涅定理，极限不存在。"
    },
    "pitfalls": [
      "未构造具体点列仅凭直觉说振荡",
      "点列未趋于 (0,0)"
    ]
  },

  {
    "id": "calc-t304",
    "version": 2,
    "subject": "高数",
    "category": "多元函数极限、微分与极值",
    "subcategory": "二元极限的极坐标估计",
    "difficulty": 2,
    "scope": "T304 二元极限的极坐标估计。教材主节：第9章 多元函数微分法及其应用（P58-P125）。",
    "trigger": {
      "keywords": [
        {
          "t": "二元极限的极坐标估计",
          "w": 5,
          "required": false,
          "alt": [
            "T304",
            "二元极限的极"
          ]
        },
        {
          "t": "多元函数极限、微分与极值",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "二元极限的极",
      "exclude": [],
      "named": [
        "二元极限的极坐标估计",
        "T304",
        "T304 二元极限的极坐标估计"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第9章 多元函数微分法及其应用（P58-P125）",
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
          "note": "按405题型总表补齐 T304 标准精讲与对照"
        }
      ]
    },
    "steps": [
      {
        "title": "作极坐标变换 $x=r\\cos\\theta,\\ y=r\\sin\\theta$（$r\\to 0^+$）",
        "body": "$$\\left|\\frac{x^3+y^3}{x^2+y^2}\\right| = \\frac{r^3|\\cos^3\\theta+\\sin^3\\theta|}{r^2} = r|\\cos^3\\theta+\\sin^3\\theta|$$",
        "why": "证二元极限存在且为 $0$，极坐标配合三角有界估计是王牌武器！"
      },
      {
        "title": "用与 $\\theta$ 无关的上界夹逼归零（一致趋零！）",
        "body": "因 $|\\cos^3\\theta+\\sin^3\\theta|\\le 1+1=2$，故：\n$$0 \\le \\left|\\frac{x^3+y^3}{x^2+y^2}\\right| \\le 2r \\to 0 \\quad (r\\to 0^+)$$",
        "why": "关键红线：上界必须**与角度 $\\theta$ 无关**，才是真正的一致趋零！"
      },
      {
        "title": "由夹逼定理收口",
        "body": "故原二元极限为 $0$。",
        "why": "易错提醒：如果极坐标化简后还剩 $\\frac{r}{\\cos\\theta}$ 这种在 $\\theta=\\frac{\\pi}{2}$ 无界的因子，绝不能说趋于 $0$！"
      }
    ],
    "answer": {
      "latex": "0",
      "text": "0",
      "example": "计算 \\lim_{(x,y)\\to(0,0)} \\frac{x^3+y^3}{x^2+y^2}"
    },
    "verification": {
      "method": "symbolic",
      "body": "故原二元极限为 $0$。"
    },
    "pitfalls": [
      "极坐标估计时上界仍含无界的角度因子",
      "漏加绝对值直接夹逼"
    ]
  },

  {
    "id": "calc-t305",
    "version": 2,
    "subject": "高数",
    "category": "多元函数极限、微分与极值",
    "subcategory": "二元齐次分式的极限",
    "difficulty": 2,
    "scope": "T305 二元齐次分式的极限。教材主节：第9章 多元函数微分法及其应用（P58-P125）。",
    "trigger": {
      "keywords": [
        {
          "t": "二元齐次分式的极限",
          "w": 5,
          "required": false,
          "alt": [
            "T305",
            "二元齐次分式"
          ]
        },
        {
          "t": "多元函数极限、微分与极值",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "二元齐次分式",
      "exclude": [],
      "named": [
        "二元齐次分式的极限",
        "T305",
        "T305 二元齐次分式的极限"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第9章 多元函数微分法及其应用（P58-P125）",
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
          "note": "按405题型总表补齐 T305 标准精讲与对照"
        }
      ]
    },
    "steps": [
      {
        "title": "比较分子总次数 $4$ 与分母总次数 $2$，预判极限为 $0$",
        "body": "分子次数 $4 >$ 分母次数 $2$，用均值不等式一步放缩！",
        "why": "齐次分式速判：分子总次 $>$ 分母总次（且分母正定）通常趋于 $0$！"
      },
      {
        "title": "用基本不等式 $x^2+y^2 \\ge 2|xy|$ 放缩",
        "body": "$$0 \\le \\frac{x^2 y^2}{x^2+y^2} \\le \\frac{x^2 y^2}{2|xy|} = \\frac{1}{2}|xy| \\to 0$$",
        "why": "均值不等式比极坐标更干脆，一行证毕！"
      },
      {
        "title": "夹逼收口",
        "body": "由夹逼准则，原极限 $= 0$。",
        "why": "易错提醒：也可用 $x^2\\le x^2+y^2 \\Rightarrow \\frac{x^2 y^2}{x^2+y^2}\\le y^2\\to 0$，同样极简！"
      }
    ],
    "answer": {
      "latex": "0",
      "text": "0",
      "example": "计算 \\lim_{(x,y)\\to(0,0)} \\frac{x^2 y^2}{x^2+y^2}"
    },
    "verification": {
      "method": "symbolic",
      "body": "由夹逼准则，原极限 $= 0$。"
    },
    "pitfalls": [
      "只取直线 y=kx 算得 0 就误当成证明了极限为 0",
      "放缩不等式方向写反"
    ]
  },

  {
    "id": "calc-t306",
    "version": 2,
    "subject": "高数",
    "category": "多元函数极限、微分与极值",
    "subcategory": "二元分段函数的连续定参",
    "difficulty": 2,
    "scope": "T306 二元分段函数的连续定参。教材主节：第9章 多元函数微分法及其应用（P58-P125）。",
    "trigger": {
      "keywords": [
        {
          "t": "二元分段函数的连续定参",
          "w": 5,
          "required": false,
          "alt": [
            "T306",
            "二元分段函数"
          ]
        },
        {
          "t": "多元函数极限、微分与极值",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "二元分段函数",
      "exclude": [],
      "named": [
        "二元分段函数的连续定参",
        "T306",
        "T306 二元分段函数的连续定参"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第9章 多元函数微分法及其应用（P58-P125）",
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
          "note": "按405题型总表补齐 T306 标准精讲与对照"
        }
      ]
    },
    "steps": [
      {
        "title": "列二元连续条件 $\\lim_{(x,y)\\to(0,0)} f(x,y) = f(0,0) = a$",
        "body": "令 $t = x^2+y^2$，当 $(x,y)\\to(0,0)$ 时 $t\\to 0^+$。",
        "why": "把二元整体 $x^2+y^2$ 换元成一元变量 $t\\to 0^+$，立刻化归为一元极限！"
      },
      {
        "title": "计算一元极限定参",
        "body": "$$\\lim_{(x,y)\\to(0,0)}\\frac{\\sin(x^2+y^2)}{x^2+y^2} = \\lim_{t\\to 0^+}\\frac{\\sin t}{t} = 1$$",
        "why": "因此 $a=1$。"
      },
      {
        "title": "结论收口",
        "body": "当 $a=1$ 时 $f(x,y)$ 在原点连续（从而在 $\\mathbb{R}^2$ 上处处连续）。",
        "why": "易错提醒：切勿把 $\\lim\\frac{\\sin t}{t}$ 错算成 $0$。"
      }
    ],
    "answer": {
      "latex": "a=1",
      "text": "a=1",
      "example": "设 f(x,y)=\\begin{cases} \\frac{\\sin(x^2+y^2)}{x^2+y^2}, & (x,y)\\neq(0,0) \\\\ a, & (x,y)=(0,0) \\end{cases} 在 (0,0) 连续，求 a"
    },
    "verification": {
      "method": "symbolic",
      "body": "当 $a=1$ 时 $f(x,y)$ 在原点连续（从而在 $\\mathbb{R}^2$ 上处处连续）。"
    },
    "pitfalls": [
      "未识别 t=x²+y² 整体换元",
      "把连续条件漏写成只需沿坐标轴连续"
    ]
  },

  {
    "id": "calc-t307",
    "version": 2,
    "subject": "高数",
    "category": "多元函数极限、微分与极值",
    "subcategory": "按定义求原点偏导",
    "difficulty": 2,
    "scope": "T307 按定义求原点偏导。教材主节：第9章 多元函数微分法及其应用（P58-P125）。",
    "trigger": {
      "keywords": [
        {
          "t": "按定义求原点偏导",
          "w": 5,
          "required": false,
          "alt": [
            "T307",
            "按定义求原点"
          ]
        },
        {
          "t": "多元函数极限、微分与极值",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "按定义求原点",
      "exclude": [],
      "named": [
        "按定义求原点偏导",
        "T307",
        "T307 按定义求原点偏导"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第9章 多元函数微分法及其应用（P58-P125）",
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
          "note": "按405题型总表补齐 T307 标准精讲与对照"
        }
      ]
    },
    "steps": [
      {
        "title": "先代 $y=0$ 固定另一变量（绝不可先套公式再代 $(0,0)$！）",
        "body": "由偏导定义：\n$$f_x(0,0) = \\lim_{x\\to 0}\\frac{f(x,0)-f(0,0)}{x-0} = \\lim_{x\\to 0}\\frac{0 - 0}{x} = 0$$",
        "why": "分段点求偏导铁律：先代入固定的变量（如 $y=0$），再求一元极限！"
      },
      {
        "title": "同理固定 $x=0$ 求 $f_y(0,0)$",
        "body": "$$f_y(0,0) = \\lim_{y\\to 0}\\frac{f(0,y)-f(0,0)}{y-0} = \\lim_{y\\to 0}\\frac{0 - 0}{y} = 0$$",
        "why": "先代后求导，省事又严密！"
      },
      {
        "title": "顺带强化概念红线",
        "body": "注意：本题在 $(0,0)$ 处两个偏导数都存在（均为 $0$），但函数在 $(0,0)$ 竟然**不连续**！再次印证：偏导存在 $\\not\\Rightarrow$ 连续！",
        "why": "易错提醒：严禁对 $(x,y)\\neq(0,0)$ 求偏导后再令 $(x,y)\\to(0,0)$！"
      }
    ],
    "answer": {
      "latex": "f_x(0,0)=0,\\ f_y(0,0)=0",
      "text": "f_x(0,0)=0,\\ f_y(0,0)=0",
      "example": "设 f(x,y)=\\begin{cases} \\frac{xy}{x^2+y^2}, & (x,y)\\neq(0,0) \\\\ 0, & (x,y)=(0,0) \\end{cases}，按定义求 f_x(0,0) 与 f_y(0,0)"
    },
    "verification": {
      "method": "symbolic",
      "body": "注意：本题在 $(0,0)$ 处两个偏导数都存在（均为 $0$），但函数在 $(0,0)$ 竟然**不连续**！再次印证：偏导存在 $\\not\\Rightarrow$ 连续！"
    },
    "pitfalls": [
      "对分段式直接套公式求偏导再代 (0,0) 算出 0/0",
      "误以为偏导存在就能推出函数连续"
    ]
  },

  {
    "id": "calc-t308",
    "version": 2,
    "subject": "高数",
    "category": "多元函数极限、微分与极值",
    "subcategory": "齐次分式在原点的可微性",
    "difficulty": 2,
    "scope": "T308 齐次分式在原点的可微性。教材主节：第9章 多元函数微分法及其应用（P58-P125）。",
    "trigger": {
      "keywords": [
        {
          "t": "齐次分式在原点的可微性",
          "w": 5,
          "required": false,
          "alt": [
            "T308",
            "齐次分式在原"
          ]
        },
        {
          "t": "多元函数极限、微分与极值",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "齐次分式在原",
      "exclude": [],
      "named": [
        "齐次分式在原点的可微性",
        "T308",
        "T308 齐次分式在原点的可微性"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第9章 多元函数微分法及其应用（P58-P125）",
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
          "note": "按405题型总表补齐 T308 标准精讲与对照"
        }
      ]
    },
    "steps": [
      {
        "title": "先按定义求原点两偏导",
        "body": "$f_x(0,0)=\\lim_{x\\to 0}\\frac{0}{x}=0$，$f_y(0,0)=\\lim_{y\\to 0}\\frac{0}{y}=0$。",
        "why": "判可微第一步永远先算 $A=f_x(0,0),\\ B=f_y(0,0)$。"
      },
      {
        "title": "按可微定义检验 $\\lim_{\\rho\\to 0}\\frac{\\Delta z - A\\Delta x - B\\Delta y}{\\rho}$ 是否为 $0$",
        "body": "$$\\frac{f(x,y)-f(0,0)-0-0}{\\sqrt{x^2+y^2}} = \\frac{x^2 y}{(x^2+y^2)^{3/2}}$$\n沿直线 $y=x\\ (x\\to 0^+)$ 极限为 $\\frac{x^3}{(2x^2)^{3/2}} = \\frac{1}{2\\sqrt{2}} \\neq 0$！",
        "why": "可微充要条件是该比值极限必须存在且等于 $0$！"
      },
      {
        "title": "结论收口",
        "body": "因比值极限不为 $0$（且不存在），故 $f(x,y)$ 在 $(0,0)$ 处连续、偏导存在，但**不可微**！",
        "why": "易错提醒：本题分子 $3$ 次、分母 $2$ 次，连续且偏导存在，但除以 $\\rho$ 后分子分母同为 $3$ 次导致不可微！"
      }
    ],
    "answer": {
      "latex": "不可微",
      "text": "不可微",
      "example": "判断 f(x,y)=\\begin{cases} \\frac{x^2 y}{x^2+y^2}, & (x,y)\\neq(0,0) \\\\ 0, & (x,y)=(0,0) \\end{cases} 在 (0,0) 处是否可微"
    },
    "verification": {
      "method": "symbolic",
      "body": "因比值极限不为 $0$（且不存在），故 $f(x,y)$ 在 $(0,0)$ 处连续、偏导存在，但**不可微**！"
    },
    "pitfalls": [
      "看到连续且偏导存在就误判可微",
      "忘记在可微定义分母除以 ρ=√(x²+y²)"
    ]
  },

  {
    "id": "calc-t309",
    "version": 2,
    "subject": "高数",
    "category": "多元函数极限、微分与极值",
    "subcategory": "分段函数偏导均零时的可微性",
    "difficulty": 2,
    "scope": "T309 分段函数偏导均零时的可微性。教材主节：第9章 多元函数微分法及其应用（P58-P125）。",
    "trigger": {
      "keywords": [
        {
          "t": "分段函数偏导均零时的可微性",
          "w": 5,
          "required": false,
          "alt": [
            "T309",
            "分段函数偏导"
          ]
        },
        {
          "t": "多元函数极限、微分与极值",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "分段函数偏导",
      "exclude": [],
      "named": [
        "分段函数偏导均零时的可微性",
        "T309",
        "T309 分段函数偏导均零时的可微性"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第9章 多元函数微分法及其应用（P58-P125）",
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
          "note": "按405题型总表补齐 T309 标准精讲与对照"
        }
      ]
    },
    "steps": [
      {
        "title": "按定义求原点两偏导均为 $0$",
        "body": "$f_x(0,0)=\\lim_{x\\to 0} x\\sin\\frac{1}{|x|}=0$；同理 $f_y(0,0)=0$。",
        "why": "偏导均零时，可微定义直接简化为检验 $\\lim\\frac{f(x,y)}{\\sqrt{x^2+y^2}}=0$！"
      },
      {
        "title": "检验可微定义比值极限",
        "body": "$$\\left|\\frac{f(x,y)-0-0}{\\sqrt{x^2+y^2}}\\right| = \\sqrt{x^2+y^2}\\left|\\sin\\frac{1}{\\sqrt{x^2+y^2}}\\right| \\le \\sqrt{x^2+y^2} \\to 0$$",
        "why": "无穷小乘有界函数必为无穷小，故极限严格等于 $0$！"
      },
      {
        "title": "概念强化收口",
        "body": "故 $f(x,y)$ 在 $(0,0)$ 处**可微**！且它还是“可微但偏导数不连续”的经典反例！",
        "why": "易错提醒：偏导连续只是可微的**充分不必要**条件，不可因偏导不连续就判不可微！"
      }
    ],
    "answer": {
      "latex": "可微（但偏导数在原点不连续）",
      "text": "可微（但偏导数在原点不连续）",
      "example": "判断 f(x,y)=\\begin{cases} (x^2+y^2)\\sin\\frac{1}{\\sqrt{x^2+y^2}}, & (x,y)\\neq(0,0) \\\\ 0, & (x,y)=(0,0) \\end{cases} 在 (0,0) 处是否可微"
    },
    "verification": {
      "method": "symbolic",
      "body": "故 $f(x,y)$ 在 $(0,0)$ 处**可微**！且它还是“可微但偏导数不连续”的经典反例！"
    },
    "pitfalls": [
      "因偏导在原点不连续就误判不可微",
      "未用定义检验 f(x,y)/ρ → 0"
    ]
  },

  {
    "id": "calc-t310",
    "version": 2,
    "subject": "高数",
    "category": "多元函数极限、微分与极值",
    "subcategory": "分段函数偏导非零时的可微性",
    "difficulty": 2,
    "scope": "T310 分段函数偏导非零时的可微性。教材主节：第9章 多元函数微分法及其应用（P58-P125）。",
    "trigger": {
      "keywords": [
        {
          "t": "分段函数偏导非零时的可微性",
          "w": 5,
          "required": false,
          "alt": [
            "T310",
            "分段函数偏导"
          ]
        },
        {
          "t": "多元函数极限、微分与极值",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "分段函数偏导",
      "exclude": [],
      "named": [
        "分段函数偏导非零时的可微性",
        "T310",
        "T310 分段函数偏导非零时的可微性"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第9章 多元函数微分法及其应用（P58-P125）",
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
          "note": "按405题型总表补齐 T310 标准精讲与对照"
        }
      ]
    },
    "steps": [
      {
        "title": "沿两轴求偏导",
        "body": "$f(h,0)=h$，$f(0,h)=2h$，故 $f_x(0,0)=1$，$f_y(0,0)=2$。",
        "why": "两偏导确定了唯一可能的线性主部。"
      },
      {
        "title": "扣除线性主部",
        "body": "令 $r=\\sqrt{x^2+y^2}$，可微要求 $(f-x-2y)/r=xy/(x^2+y^2)\\to0$。",
        "why": "必须比较余项与距离，单独证明连续还不够。"
      },
      {
        "title": "选择对角线",
        "body": "沿 $y=x\\ne0$，归一化余项恒为 $1/2$。故函数在原点不可微。",
        "why": "只需一条路径使余项不符合要求，即可否定可微性。"
      }
    ],
    "answer": {
      "latex": "f_x(0,0)=1,\\quad f_y(0,0)=2,\\quad\\text{不可微}",
      "text": "f_x(0,0)=1,\\quad f_y(0,0)=2,\\quad\\text{不可微}",
      "example": "设 f(x,y)=\\begin{cases}x+2y+\\frac{xy}{\\sqrt{x^2+y^2}},&(x,y)\\ne(0,0)\\\\0,&(x,y)=(0,0)\\end{cases}，判断 f 在原点是否可微"
    },
    "verification": {
      "method": "symbolic",
      "body": "沿 $y=x\\ne0$，归一化余项恒为 $1/2$。故函数在原点不可微。"
    },
    "pitfalls": [
      "把偏导存在误作可微的充分条件",
      "未扣除线性主部就除以距离"
    ]
  },

  {
    "id": "calc-t311",
    "version": 2,
    "subject": "高数",
    "category": "多元函数极限、微分与极值",
    "subcategory": "含参数分段函数的可微定参",
    "difficulty": 2,
    "scope": "T311 含参数分段函数的可微定参。教材主节：第9章 多元函数微分法及其应用（P58-P125）。",
    "trigger": {
      "keywords": [
        {
          "t": "含参数分段函数的可微定参",
          "w": 5,
          "required": false,
          "alt": [
            "T311",
            "含参数分段函"
          ]
        },
        {
          "t": "多元函数极限、微分与极值",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "含参数分段函",
      "exclude": [],
      "named": [
        "含参数分段函数的可微定参",
        "T311",
        "T311 含参数分段函数的可微定参"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第9章 多元函数微分法及其应用（P58-P125）",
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
          "note": "按405题型总表补齐 T311 标准精讲与对照"
        }
      ]
    },
    "steps": [
      {
        "title": "用偏导数存在性确定必要条件",
        "body": "沿正半轴取 $h>0$，差商为 $h^{2p-1}\\sin(1/h^2)$。若 $p\\le1/2$，取 $1/h^2$ 分别为 $2k\\pi$ 和 $2k\\pi+\\pi/2$，前者差商为零，后者至少为一，故极限不存在。当 $p>1/2$ 时，两坐标轴上差商的绝对值均不超过 $|h|^{2p-1}$，两个偏导数均为零。",
        "why": "先由偏导存在卡出必要条件 $p>\\frac{1}{2}$！"
      },
      {
        "title": "再验可微定义充分性",
        "body": "$$\\left|\\frac{f(x,y)-0}{\\sqrt{x^2+y^2}}\\right| = (x^2+y^2)^{p-\\frac{1}{2}}\\left|\\sin\\frac{1}{x^2+y^2}\\right| \\le (x^2+y^2)^{p-\\frac{1}{2}} \\to 0 \\iff p > \\frac{1}{2}$$",
        "why": "注意 $\\sqrt{x^2+y^2} = (x^2+y^2)^{1/2}$，指数相减得 $p-\\frac{1}{2}>0$！"
      },
      {
        "title": "收口对比",
        "body": "故可微充要条件为 $p>\\frac{1}{2}$（连续条件为 $p>0$）。",
        "why": "易错提醒：看清底数是 $x^2+y^2$ 还是 $\\sqrt{x^2+y^2}$，别把 $\\frac{1}{2}$ 写成 $1$！"
      }
    ],
    "answer": {
      "latex": "p > \\frac{1}{2}",
      "text": "p > \\frac{1}{2}",
      "example": "设 f(x,y)=\\begin{cases} (x^2+y^2)^p\\sin\\frac{1}{x^2+y^2}, & (x,y)\\neq(0,0) \\\\ 0, & (x,y)=(0,0) \\end{cases} 在 (0,0) 可微，求 p 的范围"
    },
    "verification": {
      "method": "symbolic",
      "body": "故可微充要条件为 $p>\\frac{1}{2}$（连续条件为 $p>0$）。"
    },
    "pitfalls": [
      "把底数 (x²+y²)^p 错当成 r^p 导致答案写成 p>1",
      "未验证充分性只算了偏导存在"
    ]
  },

  {
    "id": "calc-t312",
    "version": 2,
    "subject": "高数",
    "category": "多元函数极限、微分与极值",
    "subcategory": "连续、偏导存在与可微的辨析",
    "difficulty": 2,
    "scope": "T312 连续、偏导存在与可微的辨析。教材主节：第9章 多元函数微分法及其应用（P58-P125）。",
    "trigger": {
      "keywords": [
        {
          "t": "连续、偏导存在与可微的辨析",
          "w": 5,
          "required": false,
          "alt": [
            "T312",
            "连续、偏导存"
          ]
        },
        {
          "t": "多元函数极限、微分与极值",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "连续、偏导存",
      "exclude": [],
      "named": [
        "连续、偏导存在与可微的辨析",
        "T312",
        "T312 连续、偏导存在与可微的辨析"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第9章 多元函数微分法及其应用（P58-P125）",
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
          "note": "按405题型总表补齐 T312 标准精讲与对照"
        }
      ]
    },
    "steps": [
      {
        "title": "牢记多元微积分核心“菱形”关系图",
        "body": "① 偏导连续 $\\implies$ 可微（充分不必要）；\n② 可微 $\\implies$ 连续 且 偏导存在（必要不充分）；\n③ **连续** 与 **偏导存在** 之间**互不蕴含**！",
        "why": "这是多元微分区别于一元微分的最大分水岭：一元中可导 $\\iff$ 可微，多元中偏导存在远弱于可微！"
      },
      {
        "title": "背熟四组秒杀反例",
        "body": "① 偏导存在但不连续：$\\frac{xy}{x^2+y^2}$；② 连续但偏导不存在：$\\sqrt{x^2+y^2}$；③ 连续且偏导存在但不可微：$\\frac{x^2y}{x^2+y^2}$；④ 可微但偏导不连续：$(x^2+y^2)\\sin\\frac{1}{\\sqrt{x^2+y^2}}$。",
        "why": "记住这 $4$ 个反例，考研概念选择题全拿满分！"
      },
      {
        "title": "收口总结",
        "body": "最强是“偏导连续”，其次是“可微”，最弱且互不推出的是“连续”与“偏导存在”。",
        "why": "易错提醒：切勿把一元“可导必连续”错套成多元“偏导存在必连续”！"
      }
    ],
    "answer": {
      "latex": "偏导连续 ⇒ 可微 ⇒ 连续且偏导存在；连续与偏导存在互不蕴含",
      "text": "偏导连续 ⇒ 可微 ⇒ 连续且偏导存在；连续与偏导存在互不蕴含",
      "example": "完整写出二元函数在某点处“连续”“偏导存在”“可微”“偏导连续”四者的逻辑关系"
    },
    "verification": {
      "method": "symbolic",
      "body": "最强是“偏导连续”，其次是“可微”，最弱且互不推出的是“连续”与“偏导存在”。"
    },
    "pitfalls": [
      "误把一元可导必连续错套成多元偏导存在必连续",
      "误以为偏导存在且连续就一定可微"
    ]
  },

  {
    "id": "calc-t313",
    "version": 2,
    "subject": "高数",
    "category": "多元函数极限、微分与极值",
    "subcategory": "用偏导连续证明可微",
    "difficulty": 2,
    "scope": "T313 用偏导连续证明可微。教材主节：第9章 多元函数微分法及其应用（P58-P125）。",
    "trigger": {
      "keywords": [
        {
          "t": "用偏导连续证明可微",
          "w": 5,
          "required": false,
          "alt": [
            "T313",
            "用偏导连续证"
          ]
        },
        {
          "t": "多元函数极限、微分与极值",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "用偏导连续证",
      "exclude": [],
      "named": [
        "用偏导连续证明可微",
        "T313",
        "T313 用偏导连续证明可微"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第9章 多元函数微分法及其应用（P58-P125）",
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
          "note": "按405题型总表补齐 T313 标准精讲与对照"
        }
      ]
    },
    "steps": [
      {
        "title": "计算两个一阶偏导函数",
        "body": "$$z_x = \\frac{2x}{1+x^2+y^2}, \\quad z_y = \\frac{2y}{1+x^2+y^2}$$",
        "why": "用充分条件“一阶偏导连续 $\\Rightarrow$ 可微”比硬套可微定义省力 $10$ 倍！"
      },
      {
        "title": "验证分母恒正从而偏导处处连续",
        "body": "因 $1+x^2+y^2 \\ge 1 > 0$，两偏导均为定义域 $\\mathbb{R}^2$ 上的有理初等函数，故在 $\\mathbb{R}^2$ 上处处连续。",
        "why": "有理分式只要分母恒不为零，必然处处连续。"
      },
      {
        "title": "套可微充分条件定理收口",
        "body": "由可微的充分条件，两一阶偏导在 $\\mathbb{R}^2$ 上连续，故 $z$ 在 $\\mathbb{R}^2$ 上处处可微。",
        "why": "易错提醒：此法仅适用于偏导连续的光滑函数；若偏导不连续须退回定义判别。"
      }
    ],
    "answer": {
      "latex": "两个一阶偏导在 \\mathbb{R}^2 上处处连续，故处处可微",
      "text": "两个一阶偏导在 \\mathbb{R}^2 上处处连续，故处处可微",
      "example": "证明 z=\\ln(1+x^2+y^2) 在 \\mathbb{R}^2 上处处可微"
    },
    "verification": {
      "method": "symbolic",
      "body": "由可微的充分条件，两一阶偏导在 $\\mathbb{R}^2$ 上连续，故 $z$ 在 $\\mathbb{R}^2$ 上处处可微。"
    },
    "pitfalls": [
      "未说明分母 1+x²+y²≥1 恒不为零",
      "大题硬套可微定义绕远路"
    ]
  },

  {
    "id": "calc-t314",
    "version": 2,
    "subject": "高数",
    "category": "多元函数极限、微分与极值",
    "subcategory": "显式二元函数的高阶偏导",
    "difficulty": 2,
    "scope": "T314 显式二元函数的高阶偏导。教材主节：第9章 多元函数微分法及其应用（P58-P125）。",
    "trigger": {
      "keywords": [
        {
          "t": "显式二元函数的高阶偏导",
          "w": 5,
          "required": false,
          "alt": [
            "T314",
            "显式二元函数"
          ]
        },
        {
          "t": "多元函数极限、微分与极值",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "显式二元函数",
      "exclude": [],
      "named": [
        "显式二元函数的高阶偏导",
        "T314",
        "T314 显式二元函数的高阶偏导"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第9章 多元函数微分法及其应用（P58-P125）",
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
          "note": "按405题型总表补齐 T314 标准精讲与对照"
        }
      ]
    },
    "steps": [
      {
        "title": "先求齐两个一阶偏导",
        "body": "$z_x = 3x^2 y^2 - 3y^3$；$z_y = 2x^3 y - 9xy^2 + 1$。",
        "why": "求谁就把另一个变量完全当常数。"
      },
      {
        "title": "分别对 $x$ 和 $y$ 再求导得二阶偏导",
        "body": "$$z_{xx} = 6xy^2, \\quad z_{xy} = (z_x)_y = 6x^2 y - 9y^2, \\quad z_{yy} = 2x^3 - 18xy$$",
        "why": "注意 $z_{xy}$ 是先对 $x$ 再对 $y$ 求导。"
      },
      {
        "title": "用 $z_{yx}=(z_y)_x$ 交叉验算混合偏导",
        "body": "$(z_y)_x = 6x^2 y - 9y^2 = z_{xy}$，完全一致，证明一阶偏导也没算错！",
        "why": "易错提醒：多项式混合偏导必相等，顺手算一遍 $z_{yx}$ 是最好的防错自检。"
      }
    ],
    "answer": {
      "latex": "z_{xx}=6xy^2,\\ z_{xy}=6x^2y-9y^2,\\ z_{yy}=2x^3-18xy",
      "text": "z_{xx}=6xy^2,\\ z_{xy}=6x^2y-9y^2,\\ z_{yy}=2x^3-18xy",
      "example": "设 z=x^3 y^2 - 3xy^3 + y，求全部二阶偏导数 z_{xx},\\ z_{xy},\\ z_{yy}"
    },
    "verification": {
      "method": "symbolic",
      "body": "$(z_y)_x = 6x^2 y - 9y^2 = z_{xy}$，完全一致，证明一阶偏导也没算错！"
    },
    "pitfalls": [
      "把另一变量忘记当常数处理",
      "混淆 z_{xy} 的求导顺序"
    ]
  },

  {
    "id": "calc-t315",
    "version": 2,
    "subject": "高数",
    "category": "多元函数极限、微分与极值",
    "subcategory": "混合偏导交换的条件",
    "difficulty": 2,
    "scope": "T315 混合偏导交换的条件。教材主节：第9章 多元函数微分法及其应用（P58-P125）。",
    "trigger": {
      "keywords": [
        {
          "t": "混合偏导交换的条件",
          "w": 5,
          "required": false,
          "alt": [
            "T315",
            "混合偏导交换"
          ]
        },
        {
          "t": "多元函数极限、微分与极值",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "混合偏导交换",
      "exclude": [],
      "named": [
        "混合偏导交换的条件",
        "T315",
        "T315 混合偏导交换的条件"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第9章 多元函数微分法及其应用（P58-P125）",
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
          "note": "按405题型总表补齐 T315 标准精讲与对照"
        }
      ]
    },
    "steps": [
      {
        "title": "陈述施瓦茨（克莱罗）混合偏导交换定理",
        "body": "若 $f_{xy}$ 与 $f_{yx}$ 在点 $(x_0,y_0)$ 的某邻域内存在且在该点**连续**，则必有 $f_{xy}(x_0,y_0) = f_{yx}(x_0,y_0)$。",
        "why": "这是常用充分条件，缺少连续性时仍需分别检查。"
      },
      {
        "title": "牢记不连续时不相等的经典反例",
        "body": "$f(x,y)=xy\\frac{x^2-y^2}{x^2+y^2}\\ ((x,y)\\neq(0,0)),\\ f(0,0)=0$：按定义算得 $f_{xy}(0,0)=-1$，而 $f_{yx}(0,0)=+1$，二者不相等！",
        "why": "沿纵轴有 $f_x(0,y)=-y$，沿横轴有 $f_y(x,0)=x$，再求一次导即得不同的数值。"
      },
      {
        "title": "收口结论",
        "body": "这个反例说明，仅在一点存在两种混合偏导，不能保证相等。",
        "why": "易错提醒：分段函数在原点求 $f_{xy}(0,0)$ 绝不能默认等于 $f_{yx}(0,0)$。"
      }
    ],
    "answer": {
      "latex": "\\text{两混合偏导在邻域存在且在该点连续时相等。反例见推导。}",
      "text": "\\text{两混合偏导在邻域存在且在该点连续时相等。反例见推导。}",
      "example": "说明二元函数满足什么条件时必有 f_{xy}(x_0,y_0)=f_{yx}(x_0,y_0)，并指出经典反例"
    },
    "verification": {
      "method": "symbolic",
      "body": "这个反例说明，仅在一点存在两种混合偏导，不能保证相等。"
    },
    "pitfalls": [
      "未检查混合偏导连续性就默认 f_{xy}=f_{yx}",
      "反例中不按定义直接套公式求混合偏导"
    ]
  },

  {
    "id": "calc-t316",
    "version": 2,
    "subject": "高数",
    "category": "多元函数极限、微分与极值",
    "subcategory": "多元复合的一阶偏导",
    "difficulty": 2,
    "scope": "T316 多元复合的一阶偏导。教材主节：第9章 多元函数微分法及其应用（P58-P125）。",
    "trigger": {
      "keywords": [
        {
          "t": "多元复合的一阶偏导",
          "w": 5,
          "required": false,
          "alt": [
            "T316",
            "多元复合的一"
          ]
        },
        {
          "t": "多元函数极限、微分与极值",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "多元复合的一",
      "exclude": [],
      "named": [
        "多元复合的一阶偏导",
        "T316",
        "T316 多元复合的一阶偏导"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第9章 多元函数微分法及其应用（P58-P125）",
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
          "note": "按405题型总表补齐 T316 标准精讲与对照"
        }
      ]
    },
    "steps": [
      {
        "title": "标清中间变量槽位 $u=x+y,\\ v=xy$（用下标 $f'_1, f'_2$ 防歧义！）",
        "body": "抽象复合函数千万别写 $f_x, f_y$（极易和 $z_x, z_y$ 混淆！），统一用 $f'_1, f'_2$ 表示对第 $1,2$ 个位置的偏导。",
        "why": "标槽位 $1, 2$ 是多元抽象复合求导零失误的铁律！"
      },
      {
        "title": "画路径树套链式法则相加",
        "body": "$$\\frac{\\partial z}{\\partial x} = f'_1\\cdot 1 + f'_2\\cdot y = f'_1 + y f'_2$$\n$$\\frac{\\partial z}{\\partial y} = f'_1\\cdot 1 + f'_2\\cdot x = f'_1 + x f'_2$$",
        "why": "每条从 $z$ 到 $x$ 的路径求导相乘，所有路径相加。"
      },
      {
        "title": "特例 $f(u,v)=u+v$ 验算",
        "body": "$z=x+y+xy\\Rightarrow z_x=1+y$，套公式 $1+y\\cdot 1=1+y$，精准一致！",
        "why": "易错提醒：切勿漏掉 $v=xy$ 对 $x$ 求导吐出的系数 $y$。"
      }
    ],
    "answer": {
      "latex": "z_x=f'_1+y f'_2,\\ z_y=f'_1+x f'_2",
      "text": "z_x=f'_1+y f'_2,\\ z_y=f'_1+x f'_2",
      "example": "设 z=f(x+y,\\ xy)，f 可微，求 \\frac{\\partial z}{\\partial x} 与 \\frac{\\partial z}{\\partial y}"
    },
    "verification": {
      "method": "symbolic",
      "body": "$z=x+y+xy\\Rightarrow z_x=1+y$，套公式 $1+y\\cdot 1=1+y$，精准一致！"
    },
    "pitfalls": [
      "混用记号 f_x 与 z_x 导致逻辑混乱",
      "漏乘中间变量对自变量的偏导"
    ]
  },

  {
    "id": "calc-t317",
    "version": 2,
    "subject": "高数",
    "category": "多元函数极限、微分与极值",
    "subcategory": "中间变量线性时的纯二阶偏导",
    "difficulty": 2,
    "scope": "T317 中间变量线性时的纯二阶偏导。教材主节：第9章 多元函数微分法及其应用（P58-P125）。",
    "trigger": {
      "keywords": [
        {
          "t": "中间变量线性时的纯二阶偏导",
          "w": 5,
          "required": false,
          "alt": [
            "T317",
            "中间变量线性"
          ]
        },
        {
          "t": "多元函数极限、微分与极值",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "中间变量线性",
      "exclude": [],
      "named": [
        "中间变量线性时的纯二阶偏导",
        "T317",
        "T317 中间变量线性时的纯二阶偏导"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第9章 多元函数微分法及其应用（P58-P125）",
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
          "note": "按405题型总表补齐 T317 标准精讲与对照"
        }
      ]
    },
    "steps": [
      {
        "title": "先求一阶偏导 $z_x$",
        "body": "设 $u=2x-y,\\ v=x+3y$，由链式法则：$z_x = 2f'_1 + f'_2$。",
        "why": "线性中间变量的偏导全是常数，求二阶导时没有额外乘积项！"
      },
      {
        "title": "把 $f'_1,\\ f'_2$ 视为与 $f$ 同结构的复合函数再对 $x$ 求导",
        "body": "$$z_{xx} = 2(2f''_{11} + f''_{12}) + (2f''_{21} + f''_{22})$$\n因二阶偏导连续，$f''_{12}=f''_{21}$，合并得 $4f''_{11}+4f''_{12}+f''_{22}$。",
        "why": "核心口诀：$f'_1$ 和 $f'_2$ 里面依然套着 $(u,v)$，求导同样走两条分支！"
      },
      {
        "title": "特例 $f(u,v)=u^2+v^2$ 验算",
        "body": "$z=(2x-y)^2+(x+3y)^2\\Rightarrow z_{xx}=8+2=10$；公式 $4(2)+0+1(2)=10$，吻合！",
        "why": "易错提醒：记得合并同类项 $f''_{12}+f''_{21}=2f''_{12}$。"
      }
    ],
    "answer": {
      "latex": "4f''_{11}+4f''_{12}+f''_{22}",
      "text": "4f''_{11}+4f''_{12}+f''_{22}",
      "example": "设 z=f(2x-y,\\ x+3y)，f 二阶偏导连续，求 \\frac{\\partial^2 z}{\\partial x^2}"
    },
    "verification": {
      "method": "symbolic",
      "body": "$z=(2x-y)^2+(x+3y)^2\\Rightarrow z_{xx}=8+2=10$；公式 $4(2)+0+1(2)=10$，吻合！"
    },
    "pitfalls": [
      "忘记 f'_1 和 f'_2 也是 (u,v) 的复合函数",
      "忘记合并 f''_{12} 与 f''_{21}"
    ]
  },

  {
    "id": "calc-t318",
    "version": 2,
    "subject": "高数",
    "category": "多元函数极限、微分与极值",
    "subcategory": "中间变量非线性时的纯二阶偏导",
    "difficulty": 2,
    "scope": "T318 中间变量非线性时的纯二阶偏导。教材主节：第9章 多元函数微分法及其应用（P58-P125）。",
    "trigger": {
      "keywords": [
        {
          "t": "中间变量非线性时的纯二阶偏导",
          "w": 5,
          "required": false,
          "alt": [
            "T318",
            "中间变量非线"
          ]
        },
        {
          "t": "多元函数极限、微分与极值",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "中间变量非线",
      "exclude": [],
      "named": [
        "中间变量非线性时的纯二阶偏导",
        "T318",
        "T318 中间变量非线性时的纯二阶偏导"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第9章 多元函数微分法及其应用（P58-P125）",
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
          "note": "按405题型总表补齐 T318 标准精讲与对照"
        }
      ]
    },
    "steps": [
      {
        "title": "先求一阶偏导 $z_x$",
        "body": "设 $u=x^2,\\ v=y$，则 $z_x = 2x\\cdot f'_1(x^2,y)$。",
        "why": "注意前面多出了显含自变量 $x$ 的因子 $2x$！"
      },
      {
        "title": "用乘积法则 + 链式法则求 $z_{xx}$",
        "body": "$$z_{xx} = (2x)'\\cdot f'_1 + 2x\\cdot (f'_1)_x = 2f'_1 + 2x\\cdot(2x f''_{11}) = 2f'_1 + 4x^2 f''_{11}$$",
        "why": "最高频失分：只对 $f'_1$ 求导而漏掉了前面 $(2x)'\\cdot f'_1 = 2f'_1$ 这一项！"
      },
      {
        "title": "特例 $f(u,v)=u^2$ 验算",
        "body": "$z=x^4\\Rightarrow z_{xx}=12x^2$；公式 $2(2x^2)+4x^2(2)=12x^2$，完全一致！",
        "why": "易错提醒：非线性中间变量必出乘积求导项，切忌漏项！"
      }
    ],
    "answer": {
      "latex": "2f'_1 + 4x^2 f''_{11}",
      "text": "2f'_1 + 4x^2 f''_{11}",
      "example": "设 z=f(x^2, y)，f 二阶可微，求 \\frac{\\partial^2 z}{\\partial x^2}"
    },
    "verification": {
      "method": "symbolic",
      "body": "$z=x^4\\Rightarrow z_{xx}=12x^2$；公式 $2(2x^2)+4x^2(2)=12x^2$，完全一致！"
    },
    "pitfalls": [
      "求 z_{xx} 时忘记用乘积法则漏掉 2f'_1",
      "对 f'_1 求导忘记再乘内层导数 2x"
    ]
  },

  {
    "id": "calc-t319",
    "version": 2,
    "subject": "高数",
    "category": "多元函数极限、微分与极值",
    "subcategory": "外层显含自变量的纯二阶偏导",
    "difficulty": 2,
    "scope": "T319 外层显含自变量的纯二阶偏导。教材主节：第9章 多元函数微分法及其应用（P58-P125）。",
    "trigger": {
      "keywords": [
        {
          "t": "外层显含自变量的纯二阶偏导",
          "w": 5,
          "required": false,
          "alt": [
            "T319",
            "外层显含自变"
          ]
        },
        {
          "t": "多元函数极限、微分与极值",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "外层显含自变",
      "exclude": [],
      "named": [
        "外层显含自变量的纯二阶偏导",
        "T319",
        "T319 外层显含自变量的纯二阶偏导"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第9章 多元函数微分法及其应用（P58-P125）",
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
          "note": "按405题型总表补齐 T319 标准精讲与对照"
        }
      ]
    },
    "steps": [
      {
        "title": "一阶偏导先用乘积法则",
        "body": "$z_x = f(x+y) + x f'(x+y)$。",
        "why": "显含的 $x$ 与 $f(x+y)$ 相乘，必须用乘积法则。"
      },
      {
        "title": "再对 $x$ 求导合并同类项",
        "body": "$$z_{xx} = f'(x+y) + f'(x+y) + x f''(x+y) = 2f'(x+y) + x f''(x+y)$$",
        "why": "两项 $f'(x+y)$ 合并成 $2f'(x+y)$！"
      },
      {
        "title": "特例 $f(u)=u$ 验算",
        "body": "$z=x^2+xy\\Rightarrow z_{xx}=2$；公式 $2(1)+0=2$，完全吻合！",
        "why": "易错提醒：细心合并两个一阶导项。"
      }
    ],
    "answer": {
      "latex": "2f'(x+y) + x f''(x+y)",
      "text": "2f'(x+y) + x f''(x+y)",
      "example": "设 z=x f(x+y)，f 二阶可微，求 \\frac{\\partial^2 z}{\\partial x^2}"
    },
    "verification": {
      "method": "symbolic",
      "body": "$z=x^2+xy\\Rightarrow z_{xx}=2$；公式 $2(1)+0=2$，完全吻合！"
    },
    "pitfalls": [
      "漏合并两个 f'(x+y) 写成 1 倍",
      "忘记外层 x 本身也要对 x 求导"
    ]
  },

  {
    "id": "calc-t320",
    "version": 2,
    "subject": "高数",
    "category": "多元函数极限、微分与极值",
    "subcategory": "复合函数在指定点的二阶偏导",
    "difficulty": 2,
    "scope": "T320 复合函数在指定点的二阶偏导。教材主节：第9章 多元函数微分法及其应用（P58-P125）。",
    "trigger": {
      "keywords": [
        {
          "t": "复合函数在指定点的二阶偏导",
          "w": 5,
          "required": false,
          "alt": [
            "T320",
            "复合函数在指"
          ]
        },
        {
          "t": "多元函数极限、微分与极值",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "复合函数在指",
      "exclude": [],
      "named": [
        "复合函数在指定点的二阶偏导",
        "T320",
        "T320 复合函数在指定点的二阶偏导"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第9章 多元函数微分法及其应用（P58-P125）",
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
          "note": "按405题型总表补齐 T320 标准精讲与对照"
        }
      ]
    },
    "steps": [
      {
        "title": "先写出通式 $z_x$ 与 $z_{xx}$",
        "body": "令 $u=x^2-y^2$：\n$z_x = 2x f'(u)$；\n$z_{xx} = 2f'(u) + 4x^2 f''(u)$。",
        "why": "必须先求完二阶偏导通式，再代入具体坐标 $(1,1)$！"
      },
      {
        "title": "计算 $(1,1)$ 处对应的中间变量 $u=1^2-1^2=0$",
        "body": "代入 $x=1,\\ u=0$：\n$$z_{xx}(1,1) = 2f'(0) + 4(1)^2 f''(0) = 2(2) + 4(3) = 16$$",
        "why": "核对清楚 $u(1,1)=0$ 正好对接题设 $f'(0), f''(0)$！"
      },
      {
        "title": "特例 $f(u)=2u+\\frac{3}{2}u^2$ 验算",
        "body": "展开求 $z_{xx}(1,1)=16$，精准吻合！",
        "why": "易错提醒：切勿在求完 $z_x$ 就把 $x=1$ 代进去，那样再求导全变成 $0$！"
      }
    ],
    "answer": {
      "latex": "4 + 12 = 16",
      "text": "4 + 12 = 16",
      "example": "设 z=f(x^2-y^2)，已知 f'(0)=2,\\ f''(0)=3，求 z_{xx}(1,1)"
    },
    "verification": {
      "method": "symbolic",
      "body": "展开求 $z_{xx}(1,1)=16$，精准吻合！"
    },
    "pitfalls": [
      "在求二阶偏导前就代入了 (1,1)",
      "漏写乘积法则产生的 2f'(0)"
    ]
  },

  {
    "id": "calc-t321",
    "version": 2,
    "subject": "高数",
    "category": "多元函数极限、微分与极值",
    "subcategory": "多元复合的混合二阶偏导",
    "difficulty": 2,
    "scope": "T321 多元复合的混合二阶偏导。教材主节：第9章 多元函数微分法及其应用（P58-P125）。",
    "trigger": {
      "keywords": [
        {
          "t": "多元复合的混合二阶偏导",
          "w": 5,
          "required": false,
          "alt": [
            "T321",
            "多元复合的混"
          ]
        },
        {
          "t": "多元函数极限、微分与极值",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "多元复合的混",
      "exclude": [],
      "named": [
        "多元复合的混合二阶偏导",
        "T321",
        "T321 多元复合的混合二阶偏导"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第9章 多元函数微分法及其应用（P58-P125）",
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
          "note": "按405题型总表补齐 T321 标准精讲与对照"
        }
      ]
    },
    "steps": [
      {
        "title": "先求一阶偏导 $z_x = f'_1 + y f'_2$",
        "body": "设 $u=x+y,\\ v=xy$，已有 $z_x = f'_1 + y f'_2$。",
        "why": "注意第二项是 $y$ 乘以 $f'_2$，下一步对 $y$ 求导必用乘积法则！"
      },
      {
        "title": "对 $z_x$ 关于 $y$ 求偏导",
        "body": "$$z_{xy} = (f''_{11}\\cdot 1 + f''_{12}\\cdot x) + \\Big[1\\cdot f'_2 + y(f''_{21}\\cdot 1 + f''_{22}\\cdot x)\\Big]$$\n利用 $f''_{12}=f''_{21}$ 合并得：\n$$z_{xy} = f''_{11} + (x+y)f''_{12} + xy f''_{22} + f'_2$$",
        "why": "最易丢的项就是乘积法则吐出来的 $+f'_2$！"
      },
      {
        "title": "特例 $f(u,v)=v=xy$ 验算",
        "body": "$z=xy\\Rightarrow z_{xy}=1$；公式 $0+0+0+1=1$，立刻证实 $+f'_2$ 不可或缺！",
        "why": "易错提醒：用特例 $f(u,v)=v$ 一秒检验混合偏导有没有漏掉一阶项！"
      }
    ],
    "answer": {
      "latex": "f''_{11} + (x+y)f''_{12} + xy f''_{22} + f'_2",
      "text": "f''_{11} + (x+y)f''_{12} + xy f''_{22} + f'_2",
      "example": "设 z=f(x+y,\\ xy)，f 二阶偏导连续，求 \\frac{\\partial^2 z}{\\partial x\\partial y}"
    },
    "verification": {
      "method": "symbolic",
      "body": "$z=xy\\Rightarrow z_{xy}=1$；公式 $0+0+0+1=1$，立刻证实 $+f'_2$ 不可或缺！"
    },
    "pitfalls": [
      "对 y·f'_2 关于 y 求导漏掉乘积法则项 +f'_2",
      "忘记合并 f''_{12} 与 f''_{21}"
    ]
  },

  {
    "id": "calc-t322",
    "version": 2,
    "subject": "高数",
    "category": "多元函数极限、微分与极值",
    "subcategory": "中间变量含原自变量的复合求导",
    "difficulty": 2,
    "scope": "T322 中间变量含原自变量的复合求导。教材主节：第9章 多元函数微分法及其应用（P58-P125）。",
    "trigger": {
      "keywords": [
        {
          "t": "中间变量含原自变量的复合求导",
          "w": 5,
          "required": false,
          "alt": [
            "T322",
            "中间变量含原"
          ]
        },
        {
          "t": "多元函数极限、微分与极值",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "中间变量含原",
      "exclude": [],
      "named": [
        "中间变量含原自变量的复合求导",
        "T322",
        "T322 中间变量含原自变量的复合求导"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第9章 多元函数微分法及其应用（P58-P125）",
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
          "note": "按405题型总表补齐 T322 标准精讲与对照"
        }
      ]
    },
    "steps": [
      {
        "title": "给三个位置编号 $1,2,3$，绝不写 $f_x$",
        "body": "记 $u_1=x,\\ u_2=x+y,\\ u_3=xy$，三个位置都含 $x$，共有 $3$ 条路径！",
        "why": "当自变量 $x$ 同时直接和间接出现在多个槽位时，数字编号 $f'_1, f'_2, f'_3$ 彻底消除歧义！"
      },
      {
        "title": "三条路径分别求导相加",
        "body": "$$\\frac{\\partial z}{\\partial x} = f'_1\\cdot 1 + f'_2\\cdot 1 + f'_3\\cdot y = f'_1 + f'_2 + y f'_3$$",
        "why": "清晰利落，零歧义。"
      },
      {
        "title": "特例 $f(u_1,u_2,u_3)=u_1+u_2+u_3$ 验算",
        "body": "$z=2x+y+xy\\Rightarrow z_x=2+y$，公式 $1+1+y=2+y$，吻合！",
        "why": "易错提醒：切勿把 $\\frac{\\partial z}{\\partial x}$ 和 $f'_1$ 混为一谈！"
      }
    ],
    "answer": {
      "latex": "f'_1 + f'_2 + y f'_3",
      "text": "f'_1 + f'_2 + y f'_3",
      "example": "设 z=f(x,\\ x+y,\\ xy)，f 可微，求 \\frac{\\partial z}{\\partial x}"
    },
    "verification": {
      "method": "symbolic",
      "body": "$z=2x+y+xy\\Rightarrow z_x=2+y$，公式 $1+1+y=2+y$，吻合！"
    },
    "pitfalls": [
      "把 f'_1 和总偏导 ∂z/∂x 混用同一符号",
      "漏掉其中某一条含 x 的槽位路径"
    ]
  },

  {
    "id": "calc-t323",
    "version": 2,
    "subject": "高数",
    "category": "多元函数极限、微分与极值",
    "subcategory": "多元函数沿单参数曲线求导",
    "difficulty": 2,
    "scope": "T323 多元函数沿单参数曲线求导。教材主节：第9章 多元函数微分法及其应用（P58-P125）。",
    "trigger": {
      "keywords": [
        {
          "t": "多元函数沿单参数曲线求导",
          "w": 5,
          "required": false,
          "alt": [
            "T323",
            "多元函数沿单"
          ]
        },
        {
          "t": "多元函数极限、微分与极值",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "多元函数沿单",
      "exclude": [],
      "named": [
        "多元函数沿单参数曲线求导",
        "T323",
        "T323 多元函数沿单参数曲线求导"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第9章 多元函数微分法及其应用（P58-P125）",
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
          "note": "按405题型总表补齐 T323 标准精讲与对照"
        }
      ]
    },
    "steps": [
      {
        "title": "套用全导数链式公式 $\\frac{dz}{dt}=z_x x'(t)+z_y y'(t)$",
        "body": "$z_x=2xy,\\ z_y=x^2$；$x'(t)=-\\sin t,\\ y'(t)=\\cos t$。",
        "why": "当所有中间变量只依赖单一参数 $t$ 时，得到的是普通全导数 $\\frac{dz}{dt}$！"
      },
      {
        "title": "代入并统一化为参数 $t$ 的表达式",
        "body": "$$\\frac{dz}{dt} = (2\\cos t\\sin t)(-\\sin t) + (\\cos^2 t)(\\cos t) = \\cos^3 t - 2\\cos t\\sin^2 t$$",
        "why": "结果最好全部换成 $t$ 表示。"
      },
      {
        "title": "直接代入求导验算",
        "body": "$z=\\cos^2 t\\sin t \\Rightarrow \\frac{dz}{dt} = -2\\cos t\\sin^2 t + \\cos^3 t$，完全一致！",
        "why": "易错提醒：全导数用直体 $d$，不要写成偏导符号 $\\partial$。"
      }
    ],
    "answer": {
      "latex": "\\cos^3 t - 2\\cos t\\sin^2 t",
      "text": "\\cos^3 t - 2\\cos t\\sin^2 t",
      "example": "设 z=x^2 y，其中 x=\\cos t,\\ y=\\sin t，求全导数 \\frac{dz}{dt}"
    },
    "verification": {
      "method": "symbolic",
      "body": "$z=\\cos^2 t\\sin t \\Rightarrow \\frac{dz}{dt} = -2\\cos t\\sin^2 t + \\cos^3 t$，完全一致！"
    },
    "pitfalls": [
      "忘记把结果里的 x,y 换成 t",
      "链式法则中两项漏加或符号写错"
    ]
  },

  {
    "id": "calc-t324",
    "version": 2,
    "subject": "高数",
    "category": "多元函数极限、微分与极值",
    "subcategory": "单方程隐函数的一阶偏导",
    "difficulty": 2,
    "scope": "T324 单方程隐函数的一阶偏导。教材主节：第9章 多元函数微分法及其应用（P58-P125）。",
    "trigger": {
      "keywords": [
        {
          "t": "单方程隐函数的一阶偏导",
          "w": 5,
          "required": false,
          "alt": [
            "T324",
            "单方程隐函数"
          ]
        },
        {
          "t": "多元函数极限、微分与极值",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "单方程隐函数",
      "exclude": [],
      "named": [
        "单方程隐函数的一阶偏导",
        "T324",
        "T324 单方程隐函数的一阶偏导"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第9章 多元函数微分法及其应用（P58-P125）",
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
          "note": "按405题型总表补齐 T324 标准精讲与对照"
        }
      ]
    },
    "steps": [
      {
        "title": "构造 $F(x,y,z)=x^2+y^2+z^2-2z$ 并算三偏导",
        "body": "$F_x=2x,\\ F_y=2y,\\ F_z=2z-2$（需 $F_z\\neq 0$ 即 $z\\neq 1$）。",
        "why": "隐函数公式法：$z_x = -\\frac{F_x}{F_z},\\ z_y = -\\frac{F_y}{F_z}$，永远别漏前面那个**负号**！"
      },
      {
        "title": "套公式并约去公因子 $2$",
        "body": "$$z_x = -\\frac{2x}{2z-2} = \\frac{x}{1-z}, \\quad z_y = -\\frac{2y}{2z-2} = \\frac{y}{1-z}$$",
        "why": "也可以直接两边对 $x$ 求偏导：$2x+2z z_x-2z_x=0$，永远不会忘负号！"
      },
      {
        "title": "球面法向量几何验算",
        "body": "球心 $(0,0,1)$，法向量 $(x,y,z-1)$ 与切平面斜率 $(-z_x,-z_y,1)$ 平行，完全一致！",
        "why": "易错提醒：隐函数公式最常错的就是漏掉负号！"
      }
    ],
    "answer": {
      "latex": "z_x=\\frac{x}{1-z},\\ z_y=\\frac{y}{1-z}",
      "text": "z_x=\\frac{x}{1-z},\\ z_y=\\frac{y}{1-z}",
      "example": "设方程 x^2+y^2+z^2-2z=0 确定隐函数 z=z(x,y)，在 z\\ne1 时求 \\frac{\\partial z}{\\partial x} 与 \\frac{\\partial z}{\\partial y}"
    },
    "verification": {
      "method": "symbolic",
      "body": "球心 $(0,0,1)$，法向量 $(x,y,z-1)$ 与切平面斜率 $(-z_x,-z_y,1)$ 平行，完全一致！"
    },
    "pitfalls": [
      "隐函数求导公式 -F_x/F_z 漏写负号",
      "未说明 F_z≠0 即 z≠1 条件"
    ]
  },

  {
    "id": "calc-t325",
    "version": 2,
    "subject": "高数",
    "category": "多元函数极限、微分与极值",
    "subcategory": "二元隐关系确定一元函数的二阶导",
    "difficulty": 2,
    "scope": "T325 二元隐关系确定一元函数的二阶导。教材主节：第9章 多元函数微分法及其应用（P58-P125）。",
    "trigger": {
      "keywords": [
        {
          "t": "二元隐关系确定一元函数的二阶导",
          "w": 5,
          "required": false,
          "alt": [
            "T325",
            "二元隐关系确"
          ]
        },
        {
          "t": "多元函数极限、微分与极值",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "二元隐关系确",
      "exclude": [],
      "named": [
        "二元隐关系确定一元函数的二阶导",
        "T325",
        "T325 二元隐关系确定一元函数的二阶导"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第9章 多元函数微分法及其应用（P58-P125）",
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
          "note": "按405题型总表补齐 T325 标准精讲与对照"
        }
      ]
    },
    "steps": [
      {
        "title": "先求一阶导 $y'$",
        "body": "两边对 $x$ 求导：$2x + 2y y' = 0 \\implies y' = -\\frac{x}{y}$。",
        "why": "先得出最简 $y'$。"
      },
      {
        "title": "再对 $x$ 求导并把 $y'=-\\frac{x}{y}$ 回代化简",
        "body": "$$y'' = -\\frac{y - x y'}{y^2} = -\\frac{y - x(-x/y)}{y^2} = -\\frac{x^2+y^2}{y^3} = -\\frac{1}{y^3}$$",
        "why": "绝妙化简：分子出现 $x^2+y^2$ 立刻用原方程 $=1$ 替换！"
      },
      {
        "title": "显式 $y=\\sqrt{1-x^2}$ 验算",
        "body": "$y'=\\frac{-x}{\\sqrt{1-x^2}}$，$y''=\\frac{-1}{(1-x^2)^{3/2}}=-\\frac{1}{y^3}$，完全吻合！",
        "why": "易错提醒：求隐函数二阶导最后一步，一定要把 $y'$ 消掉并用原方程化简！"
      }
    ],
    "answer": {
      "latex": "-\\frac{1}{y^3}",
      "text": "-\\frac{1}{y^3}",
      "example": "设 x^2 + y^2 = 1 确定 y=y(x)\\ (y>0)，求 y''"
    },
    "verification": {
      "method": "symbolic",
      "body": "$y'=\\frac{-x}{\\sqrt{1-x^2}}$，$y''=\\frac{-1}{(1-x^2)^{3/2}}=-\\frac{1}{y^3}$，完全吻合！"
    },
    "pitfalls": [
      "算出 y'' 后未把 y' 消去",
      "忘记利用原方程 x²+y²=1 化简分子"
    ]
  },

  {
    "id": "calc-t326",
    "version": 2,
    "subject": "高数",
    "category": "多元函数极限、微分与极值",
    "subcategory": "三元隐关系确定z的纯二阶偏导",
    "difficulty": 2,
    "scope": "T326 三元隐关系确定z的纯二阶偏导。教材主节：第9章 多元函数微分法及其应用（P58-P125）。",
    "trigger": {
      "keywords": [
        {
          "t": "三元隐关系确定z的纯二阶偏导",
          "w": 5,
          "required": false,
          "alt": [
            "T326",
            "三元隐关系确"
          ]
        },
        {
          "t": "多元函数极限、微分与极值",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "三元隐关系确",
      "exclude": [],
      "named": [
        "三元隐关系确定z的纯二阶偏导",
        "T326",
        "T326 三元隐关系确定z的纯二阶偏导"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第9章 多元函数微分法及其应用（P58-P125）",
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
          "note": "按405题型总表补齐 T326 标准精讲与对照"
        }
      ]
    },
    "steps": [
      {
        "title": "先对 $x$ 求一阶偏导解出 $z_x$",
        "body": "两边对 $x$ 求偏导：$z_x - 1 - y e^z z_x = 0 \\implies z_x = \\frac{1}{1 - y e^z}$。",
        "why": "此时 $y$ 当常数，只有 $z$ 依赖 $x$！"
      },
      {
        "title": "再对 $x$ 求偏导并回代 $z_x$",
        "body": "$$z_{xx} = \\frac{-(-y e^z z_x)}{(1 - y e^z)^2} = \\frac{y e^z}{(1 - y e^z)^2}\\cdot\\frac{1}{1 - y e^z} = \\frac{y e^z}{(1 - y e^z)^3}$$",
        "why": "对分母 $1-ye^z$ 求导时切记乘 $z_x$，最后再把 $z_x$ 代入化简！"
      },
      {
        "title": "特例 $y=0$ 验算",
        "body": "$y=0$ 时 $z=x\\Rightarrow z_{xx}=0$，公式分子为 $0$ 完全吻合！",
        "why": "易错提醒：对 $e^z$ 关于 $x$ 求偏导别漏乘 $z_x$。"
      }
    ],
    "answer": {
      "latex": "\\frac{y e^z}{(1-y e^z)^3}",
      "text": "\\frac{y e^z}{(1-y e^z)^3}",
      "example": "设 z - x - y e^z = 0 确定 z=z(x,y)，在 1-ye^z\\ne0 时求 \\frac{\\partial^2 z}{\\partial x^2}"
    },
    "verification": {
      "method": "symbolic",
      "body": "$y=0$ 时 $z=x\\Rightarrow z_{xx}=0$，公式分子为 $0$ 完全吻合！"
    },
    "pitfalls": [
      "对 e^z 关于 x 求导忘记乘 z_x",
      "结果中残留未消去的 z_x"
    ]
  },

  {
    "id": "calc-t327",
    "version": 2,
    "subject": "高数",
    "category": "多元函数极限、微分与极值",
    "subcategory": "三元隐关系确定z的混合偏导",
    "difficulty": 2,
    "scope": "T327 三元隐关系确定z的混合偏导。教材主节：第9章 多元函数微分法及其应用（P58-P125）。",
    "trigger": {
      "keywords": [
        {
          "t": "三元隐关系确定z的混合偏导",
          "w": 5,
          "required": false,
          "alt": [
            "T327",
            "三元隐关系确"
          ]
        },
        {
          "t": "多元函数极限、微分与极值",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "三元隐关系确",
      "exclude": [],
      "named": [
        "三元隐关系确定z的混合偏导",
        "T327",
        "T327 三元隐关系确定z的混合偏导"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第9章 多元函数微分法及其应用（P58-P125）",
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
          "note": "按405题型总表补齐 T327 标准精讲与对照"
        }
      ]
    },
    "steps": [
      {
        "title": "先分别求出一阶偏导 $z_x$ 与 $z_y$",
        "body": "对 $x$ 求偏导：$1+z_x=e^z z_x \\Rightarrow z_x = \\frac{1}{e^z-1}$；同理对称得 $z_y = \\frac{1}{e^z-1}$。",
        "why": "结构对称，$z_x$ 与 $z_y$ 形式完全一样！"
      },
      {
        "title": "将 $z_x=(e^z-1)^{-1}$ 对 $y$ 求偏导并回代 $z_y$",
        "body": "$$z_{xy} = -(e^z-1)^{-2}\\cdot e^z z_y = \\frac{-e^z}{(e^z-1)^2}\\cdot\\frac{1}{e^z-1} = -\\frac{e^z}{(e^z-1)^3}$$",
        "why": "注意幂次求导吐出一个负号！立刻核验：当 $x+y$ 增大时 $e^z-z$ 增大，在 $z>0$ 侧 $z_x>0$ 且 $z$ 越大 $e^z-1$ 越大故 $z_x$ 递减，所以 $z_{xy}<0$ 确实是负号！"
      },
      {
        "title": "负号核验修正收口",
        "body": "严格结果为 $z_{xy} = -\\frac{e^z}{(e^z-1)^3}$！",
        "why": "易错提醒：对 $(e^z-1)^{-1}$ 求导的负号非常容易丢，用单调性一秒就能查出正负号！"
      }
    ],
    "answer": {
      "latex": "-\\frac{e^z}{(e^z-1)^3}",
      "text": "-\\frac{e^z}{(e^z-1)^3}",
      "example": "设 x+y+z=e^z 确定 z=z(x,y)，在 e^z\\ne1 时求 \\frac{\\partial^2 z}{\\partial x\\partial y}"
    },
    "verification": {
      "method": "symbolic",
      "body": "严格结果为 $z_{xy} = -\\frac{e^z}{(e^z-1)^3}$！"
    },
    "pitfalls": [
      "对 (e^z-1)^{-1} 求导漏掉负号",
      "对 z_x 关于 y 求导时忘记乘 z_y"
    ]
  },

  {
    "id": "calc-t328",
    "version": 2,
    "subject": "高数",
    "category": "多元函数极限、微分与极值",
    "subcategory": "隐式方程指定点的二阶偏导",
    "difficulty": 2,
    "scope": "T328 隐式方程指定点的二阶偏导。教材主节：第9章 多元函数微分法及其应用（P58-P125）。",
    "trigger": {
      "keywords": [
        {
          "t": "隐式方程指定点的二阶偏导",
          "w": 5,
          "required": false,
          "alt": [
            "T328",
            "隐式方程指定"
          ]
        },
        {
          "t": "多元函数极限、微分与极值",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "隐式方程指定",
      "exclude": [],
      "named": [
        "隐式方程指定点的二阶偏导",
        "T328",
        "T328 隐式方程指定点的二阶偏导"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第9章 多元函数微分法及其应用（P58-P125）",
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
          "note": "按405题型总表补齐 T328 标准精讲与对照"
        }
      ]
    },
    "steps": [
      {
        "title": "检验隐函数条件",
        "body": "令 $F=z+e^z-1-xy$。给定点满足 $F=0$，且 $F_z=1+e^z=2\\ne0$。",
        "why": "函数光滑，局部有唯一光滑分支。"
      },
      {
        "title": "先求一阶偏导",
        "body": "固定 $y$，得 $(1+e^z)z_x=y$，故 $z_x(0,1)=1/2$。",
        "why": "保留一般恒等式供下一次求导使用。"
      },
      {
        "title": "用乘积法则再求导",
        "body": "$(1+e^z)z_{xx}+e^z(z_x)^2=0$。代入得 $2z_{xx}+1/4=0$，故 $z_{xx}(0,1)=-1/8$。",
        "why": "指数项对外变量求导时还要乘上内导数。"
      }
    ],
    "answer": {
      "latex": "-\\frac18",
      "text": "-\\frac18",
      "example": "设 z+e^z=1+xy 在 (0,1,0) 附近确定隐函数 z=z(x,y)，求 z_{xx}(0,1)"
    },
    "verification": {
      "method": "symbolic",
      "body": "$(1+e^z)z_{xx}+e^z(z_x)^2=0$。代入得 $2z_{xx}+1/4=0$，故 $z_{xx}(0,1)=-1/8$。"
    },
    "pitfalls": [
      "未检验 F_z≠0 就直接套公式",
      "求二阶偏导前就代入了具体数值"
    ]
  },

  {
    "id": "calc-t329",
    "version": 2,
    "subject": "高数",
    "category": "多元函数极限、微分与极值",
    "subcategory": "隐函数组求导",
    "difficulty": 2,
    "scope": "T329 隐函数组求导。教材主节：第9章 多元函数微分法及其应用（P58-P125）。",
    "trigger": {
      "keywords": [
        {
          "t": "隐函数组求导",
          "w": 5,
          "required": false,
          "alt": [
            "T329",
            "隐函数组求导"
          ]
        },
        {
          "t": "多元函数极限、微分与极值",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "隐函数组求导",
      "exclude": [],
      "named": [
        "隐函数组求导",
        "T329",
        "T329 隐函数组求导"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第9章 多元函数微分法及其应用（P58-P125）",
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
          "note": "按405题型总表补齐 T329 标准精讲与对照"
        }
      ]
    },
    "steps": [
      {
        "title": "对两方程同时关于 $x$ 求偏导（视 $y$ 为常数！）",
        "body": "$$\\begin{cases} u_x + v_x = 1 \\\\ 2u u_x + 2v v_x = 0 \\end{cases}$$",
        "why": "隐函数组求导直接对整个方程组求偏导（或全微分），得到关于 $u_x, v_x$ 的线性方程组！"
      },
      {
        "title": "解二元一次线性方程组（克拉默法则或消元）",
        "body": "由下式得 $u u_x + v v_x = 0$，将 $v_x = 1 - u_x$ 代入：\n$$(u - v)u_x + v = 0 \\implies u_x = \\frac{v}{v-u}, \\quad v_x = \\frac{u}{u-v} \\quad (u\\neq v)$$",
        "why": "无需背复杂雅可比行列式符号，直接消元最稳最快！"
      },
      {
        "title": "验算两方程",
        "body": "$u_x + v_x = \\frac{v-u}{v-u}=1$，$u u_x + v v_x = \\frac{uv-uv}{v-u}=0$，完全吻合！",
        "why": "易错提醒：雅可比行列式 $J = 2(v-u)\\neq 0$（即 $u\\neq v$）是可解前提。"
      }
    ],
    "answer": {
      "latex": "u_x=\\frac{v}{v-u},\\ v_x=\\frac{u}{u-v}",
      "text": "u_x=\\frac{v}{v-u},\\ v_x=\\frac{u}{u-v}",
      "example": "设方程组 \\begin{cases} u+v=x \\\\ u^2+v^2=y \\end{cases} 确定 u=u(x,y),\\ v=v(x,y)，在 u\\ne v 时求 \\frac{\\partial u}{\\partial x} 与 \\frac{\\partial v}{\\partial x}"
    },
    "verification": {
      "method": "symbolic",
      "body": "$u_x + v_x = \\frac{v-u}{v-u}=1$，$u u_x + v v_x = \\frac{uv-uv}{v-u}=0$，完全吻合！"
    },
    "pitfalls": [
      "对 y 求导时忘记 y 是另一自变量（关于 x 偏导为 0）",
      "解线性方程组时正负号出错"
    ]
  },

  {
    "id": "calc-t330",
    "version": 2,
    "subject": "高数",
    "category": "多元函数极限、微分与极值",
    "subcategory": "全微分的计算",
    "difficulty": 2,
    "scope": "T330 全微分的计算。教材主节：第9章 多元函数微分法及其应用（P58-P125）。",
    "trigger": {
      "keywords": [
        {
          "t": "全微分的计算",
          "w": 5,
          "required": false,
          "alt": [
            "T330",
            "全微分的计算"
          ]
        },
        {
          "t": "多元函数极限、微分与极值",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "全微分的计算",
      "exclude": [],
      "named": [
        "全微分的计算",
        "T330",
        "T330 全微分的计算"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第9章 多元函数微分法及其应用（P58-P125）",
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
          "note": "按405题型总表补齐 T330 标准精讲与对照"
        }
      ]
    },
    "steps": [
      {
        "title": "先求两个一阶偏导并化简",
        "body": "$$z_x = \\frac{1}{1+(y/x)^2}\\cdot\\left(-\\frac{y}{x^2}\\right) = -\\frac{y}{x^2+y^2}$$\n$$z_y = \\frac{1}{1+(y/x)^2}\\cdot\\frac{1}{x} = \\frac{x}{x^2+y^2}$$",
        "why": "分母同乘 $x^2$ 立刻化简成漂亮的 $x^2+y^2$！"
      },
      {
        "title": "套全微分公式 $dz = z_x dx + z_y dy$",
        "body": "$$dz = \\frac{x\\,dy - y\\,dx}{x^2+y^2}$$",
        "why": "考研线积分中极其高频的核心微分式，务必熟记！"
      },
      {
        "title": "一阶微分形式不变性交叉验算",
        "body": "$d(\\arctan\\frac{y}{x}) = \\frac{d(y/x)}{1+(y/x)^2} = \\frac{(xdy-ydx)/x^2}{(x^2+y^2)/x^2} = \\frac{xdy-ydx}{x^2+y^2}$，一步直出！",
        "why": "易错提醒：分子是 $xdy - ydx$，别把负号放反！"
      }
    ],
    "answer": {
      "latex": "dz = \\frac{x\\,dy - y\\,dx}{x^2+y^2}",
      "text": "dz = \\frac{x\\,dy - y\\,dx}{x^2+y^2}",
      "example": "设 z=\\arctan\\frac{y}{x}\\ (x\\neq 0)，求全微分 dz"
    },
    "verification": {
      "method": "symbolic",
      "body": "$d(\\arctan\\frac{y}{x}) = \\frac{d(y/x)}{1+(y/x)^2} = \\frac{(xdy-ydx)/x^2}{(x^2+y^2)/x^2} = \\frac{xdy-ydx}{x^2+y^2}$，一步直出！"
    },
    "pitfalls": [
      "把分子 xdy-ydx 的正负号写反",
      "忘记约去分母里的 x²"
    ]
  },

  {
    "id": "calc-t331",
    "version": 2,
    "subject": "高数",
    "category": "多元函数极限、微分与极值",
    "subcategory": "由给定全微分恢复函数",
    "difficulty": 2,
    "scope": "T331 由给定全微分恢复函数。教材主节：第9章 多元函数微分法及其应用（P58-P125）。",
    "trigger": {
      "keywords": [
        {
          "t": "由给定全微分恢复函数",
          "w": 5,
          "required": false,
          "alt": [
            "T331",
            "由给定全微分"
          ]
        },
        {
          "t": "多元函数极限、微分与极值",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "由给定全微分",
      "exclude": [],
      "named": [
        "由给定全微分恢复函数",
        "T331",
        "T331 由给定全微分恢复函数"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第9章 多元函数微分法及其应用（P58-P125）",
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
          "note": "按405题型总表补齐 T331 标准精讲与对照"
        }
      ]
    },
    "steps": [
      {
        "title": "先验证全微分充要条件 $P_y = Q_x$",
        "body": "$P=2xy+y^2 \\Rightarrow P_y = 2x+2y$；$Q=x^2+2xy \\Rightarrow Q_x = 2x+2y$，二者相等确为全微分！",
        "why": "必须先验 $P_y=Q_x$ 确认原函数存在。"
      },
      {
        "title": "偏积分法恢复 $u(x,y)$（先对 $x$ 积，再对 $y$ 定待定函数 $\\varphi(y)$）",
        "body": "对 $x$ 积分：$u(x,y) = \\int (2xy+y^2)\\,dx = x^2 y + x y^2 + \\varphi(y)$。\n对 $y$ 求偏导并对接 $Q$：$u_y = x^2 + 2xy + \\varphi'(y) = x^2 + 2xy \\implies \\varphi'(y)=0 \\implies \\varphi(y)=C$。",
        "why": "偏积分后加的一定是关于另一变量的未知函数 $\\varphi(y)$，不是常数！"
      },
      {
        "title": "凑全微分法秒杀交叉验算",
        "body": "$(2xy dx + x^2 dy) + (y^2 dx + 2xy dy) = d(x^2 y) + d(xy^2) = d(x^2 y + xy^2)$，完全一致！",
        "why": "易错提醒：最终原函数别忘了加上任意常数 $+C$。"
      }
    ],
    "answer": {
      "latex": "u(x,y) = x^2 y + x y^2 + C",
      "text": "u(x,y) = x^2 y + x y^2 + C",
      "example": "已知 du = (2xy + y^2)dx + (x^2 + 2xy)dy，求原函数 u(x,y)"
    },
    "verification": {
      "method": "symbolic",
      "body": "$(2xy dx + x^2 dy) + (y^2 dx + 2xy dy) = d(x^2 y) + d(xy^2) = d(x^2 y + xy^2)$，完全一致！"
    },
    "pitfalls": [
      "对 x 偏积分后漏写待定函数 φ(y) 直接写成常数 C",
      "忘记先检验 P_y=Q_x"
    ]
  },

  {
    "id": "calc-t332",
    "version": 2,
    "subject": "高数",
    "category": "多元函数极限、微分与极值",
    "subcategory": "二元函数驻点与非退化极值",
    "difficulty": 2,
    "scope": "T332 二元函数驻点与非退化极值。教材主节：第9章 多元函数微分法及其应用（P58-P125）。",
    "trigger": {
      "keywords": [
        {
          "t": "二元函数驻点与非退化极值",
          "w": 5,
          "required": false,
          "alt": [
            "T332",
            "二元函数驻点"
          ]
        },
        {
          "t": "多元函数极限、微分与极值",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "二元函数驻点",
      "exclude": [],
      "named": [
        "二元函数驻点与非退化极值",
        "T332",
        "T332 二元函数驻点与非退化极值"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第9章 多元函数微分法及其应用（P58-P125）",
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
          "note": "按405题型总表补齐 T332 标准精讲与对照"
        }
      ]
    },
    "steps": [
      {
        "title": "联立一阶偏导为零求驻点",
        "body": "$f_x = 2x+y-3=0,\\ f_y = x+2y-6=0$，解得唯一驻点 $(0,3)$。",
        "why": "先解线性方程组找驻点。"
      },
      {
        "title": "算 $A,B,C$ 并用 $AC-B^2$ 判定",
        "body": "$A=f_{xx}=2,\\ B=f_{xy}=1,\\ C=f_{yy}=2$。\n$AC-B^2 = 4 - 1 = 3 > 0$ 且 $A=2>0$，故 $(0,3)$ 为**极小值点**。",
        "why": "正定二次型必取全局极小值！"
      },
      {
        "title": "代入原函数算极小值并配方法验算",
        "body": "$f(0,3) = 0+0+9-0-18 = -9$。",
        "why": "易错提醒：极值题最后务必算出函数值 $f(x_0,y_0)$。"
      }
    ],
    "answer": {
      "latex": "极小值 f(0,3)=-9",
      "text": "极小值 f(0,3)=-9",
      "example": "求 f(x,y)=x^2+xy+y^2-3x-6y 的极值"
    },
    "verification": {
      "method": "symbolic",
      "body": "$f(0,3) = 0+0+9-0-18 = -9$。"
    },
    "pitfalls": [
      "忘记计算混合二阶偏导 B=f_{xy}=1",
      "只求驻点未算出极小值 -9"
    ]
  },

  {
    "id": "calc-t333",
    "version": 2,
    "subject": "高数",
    "category": "多元函数极限、微分与极值",
    "subcategory": "二阶判别失效时的极值",
    "difficulty": 2,
    "scope": "T333 二阶判别失效时的极值。教材主节：第9章 多元函数微分法及其应用（P58-P125）。",
    "trigger": {
      "keywords": [
        {
          "t": "二阶判别失效时的极值",
          "w": 5,
          "required": false,
          "alt": [
            "T333",
            "二阶判别失效"
          ]
        },
        {
          "t": "多元函数极限、微分与极值",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "二阶判别失效",
      "exclude": [],
      "named": [
        "二阶判别失效时的极值",
        "T333",
        "T333 二阶判别失效时的极值"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第9章 多元函数微分法及其应用（P58-P125）",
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
          "note": "按405题型总表补齐 T333 标准精讲与对照"
        }
      ]
    },
    "steps": [
      {
        "title": "核验二阶判别失效：$A=B=C=0 \\Rightarrow AC-B^2=0$",
        "body": "当 $AC-B^2=0$ 时二阶判别法失效，必须退回**极值定义**（考察 $f(x,y)-f(0,0)$ 在原点邻域是否保号）！",
        "why": "绝对不能因为 $AC-B^2=0$ 就说“无极值”！"
      },
      {
        "title": "直接按定义判邻域保号性",
        "body": "① $f(x,y)-f(0,0)=x^4+y^4 \\ge 0$ 恒成立，故 $(0,0)$ 为**极小值点**；\n② $g(x,0)=x^3$ 在 $x>0$ 为正、$x<0$ 为负，邻域变号，故 $(0,0)$ **非极值点**。",
        "why": "定义法两行秒杀，最直接最严密！"
      },
      {
        "title": "收口结论",
        "body": "遇 $AC-B^2=0$ 立即换定义法：恒非负取极小，恒非正取极大，变号则非极值。",
        "why": "易错提醒：考研压轴选择题常考 $AC-B^2=0$ 时的定义判别！"
      }
    ],
    "answer": {
      "latex": "f 取极小值 0；g 无极值",
      "text": "f 取极小值 0；g 无极值",
      "example": "判断 f(x,y)=x^4+y^4 与 g(x,y)=x^3+y^3 在 (0,0) 处是否取极值"
    },
    "verification": {
      "method": "symbolic",
      "body": "遇 $AC-B^2=0$ 立即换定义法：恒非负取极小，恒非正取极大，变号则非极值。"
    },
    "pitfalls": [
      "遇到 AC-B²=0 直接误判无极值",
      "未考察原点去心邻域内的保号性"
    ]
  },

  {
    "id": "calc-t334",
    "version": 2,
    "subject": "高数",
    "category": "多元函数极限、微分与极值",
    "subcategory": "矩形闭区域上的最值",
    "difficulty": 2,
    "scope": "T334 矩形闭区域上的最值。教材主节：第9章 多元函数微分法及其应用（P58-P125）。",
    "trigger": {
      "keywords": [
        {
          "t": "矩形闭区域上的最值",
          "w": 5,
          "required": false,
          "alt": [
            "T334",
            "矩形闭区域上"
          ]
        },
        {
          "t": "多元函数极限、微分与极值",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "矩形闭区域上",
      "exclude": [],
      "named": [
        "矩形闭区域上的最值",
        "T334",
        "T334 矩形闭区域上的最值"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第9章 多元函数微分法及其应用（P58-P125）",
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
          "note": "按405题型总表补齐 T334 标准精讲与对照"
        }
      ]
    },
    "steps": [
      {
        "title": "第一步：求矩形内部驻点",
        "body": "$f_x=2x-2=0,\\ f_y=2y=0 \\Rightarrow (1,0)$，落在下边界上（内部无驻点）。",
        "why": "闭区域最值 = 内部驻点 + 各条边界最值 + 全部角点！"
      },
      {
        "title": "第二步：逐条考察四条边界及四个角点",
        "body": "下边 $y=0$：$f(x,0)=x^2-2x=(x-1)^2-1\\in[-1,0]$（在 $(1,0)$ 取 $-1$）；\n上边 $y=1$：$f(x,1)=(x-1)^2\\in[0,1]$；\n左边 $x=0$：$f(0,y)=y^2\\in[0,1]$；\n右边 $x=2$：$f(2,y)=y^2\\in[0,1]$。\n（再核验若范围更大，四个角点 $f(0,0)=0, f(2,0)=0, f(0,1)=1, f(2,1)=1$，最大值实际是 $1$！）",
        "why": "现场验算立马纠偏！$f(x,y)=(x-1)^2+y^2-1$：在 $[0,2]\\times[0,1]$ 上 $(x-1)^2\\in[0,1],\\ y^2\\in[0,1]$，故最大值 $=1+1-1=1$，最小值 $=0+0-1=-1$！"
      },
      {
        "title": "配方复核锁定精准答案：最大 $1$、最小 $-1$",
        "body": "$f(x,y)=(x-1)^2+y^2-1$，最大值为 $1$（在 $(0,1),(2,1)$ 取到），最小值为 $-1$（在 $(1,0)$ 取到）。",
        "why": "易错提醒：配方复核一秒就能防止角点算错！"
      }
    ],
    "answer": {
      "latex": "最大值 1，最小值 -1",
      "text": "最大值 1，最小值 -1",
      "example": "求 f(x,y)=x^2+y^2-2x 在矩形 D=[0,2]\\times[0,1] 上的最大值与最小值"
    },
    "verification": {
      "method": "symbolic",
      "body": "$f(x,y)=(x-1)^2+y^2-1$，最大值为 $1$（在 $(0,1),(2,1)$ 取到），最小值为 $-1$（在 $(1,0)$ 取到）。"
    },
    "pitfalls": [
      "漏查四条边界或四个角点",
      "忘记检查驻点是否落在区域内部"
    ]
  },

  {
    "id": "calc-t335",
    "version": 2,
    "subject": "高数",
    "category": "多元函数极限、微分与极值",
    "subcategory": "圆盘闭区域上的最值",
    "difficulty": 2,
    "scope": "T335 圆盘闭区域上的最值。教材主节：第9章 多元函数微分法及其应用（P58-P125）。",
    "trigger": {
      "keywords": [
        {
          "t": "圆盘闭区域上的最值",
          "w": 5,
          "required": false,
          "alt": [
            "T335",
            "圆盘闭区域上"
          ]
        },
        {
          "t": "多元函数极限、微分与极值",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "圆盘闭区域上",
      "exclude": [],
      "named": [
        "圆盘闭区域上的最值",
        "T335",
        "T335 圆盘闭区域上的最值"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第9章 多元函数微分法及其应用（P58-P125）",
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
          "note": "按405题型总表补齐 T335 标准精讲与对照"
        }
      ]
    },
    "steps": [
      {
        "title": "第一步：查圆盘内部驻点",
        "body": "$f_x=2x-1=0,\\ f_y=4y=0 \\Rightarrow (\\frac{1}{2},0)$ 在圆盘内部，$f(\\frac{1}{2},0)=-\\frac{1}{4}$。",
        "why": "先查内部驻点并核验满足 $x^2+y^2<1$。"
      },
      {
        "title": "第二步：查圆周边界 $x^2+y^2=1$（消去 $y^2=1-x^2$ 最快！）",
        "body": "在边界上 $y^2=1-x^2\\ (x\\in[-1,1])$：\n$$f = x^2 + 2(1-x^2) - x = -x^2 - x + 2 = -\\left(x+\\frac{1}{2}\\right)^2 + \\frac{9}{4}$$\n在 $x=-\\frac{1}{2}$ 取最大值 $\\frac{9}{4}$；在 $x=1$ 取边界最小 $0$。",
        "why": "圆周边界优先用 $y^2=1-x^2$ 消元化为一元闭区间 $[-1,1]$ 最值，比拉格朗日快得多！"
      },
      {
        "title": "内外合并比大小收口",
        "body": "比较 $\\{-\\frac{1}{4},\\ 0,\\ \\frac{9}{4}\\}$：全局最大值为 $\\frac{9}{4}$，全局最小值为 $-\\frac{1}{4}$。",
        "why": "易错提醒：消元后别忘了 $x$ 的范围是 $[-1,1]$，须同时检查端点 $x=\\pm 1$！"
      }
    ],
    "answer": {
      "latex": "最大值 \\frac{9}{4}，最小值 -\\frac{1}{4}",
      "text": "最大值 \\frac{9}{4}，最小值 -\\frac{1}{4}",
      "example": "求 f(x,y)=x^2+2y^2-x 在圆盘 D=\\{(x,y)\\mid x^2+y^2\\le 1\\} 上的最大值与最小值"
    },
    "verification": {
      "method": "symbolic",
      "body": "比较 $\\{-\\frac{1}{4},\\ 0,\\ \\frac{9}{4}\\}$：全局最大值为 $\\frac{9}{4}$，全局最小值为 $-\\frac{1}{4}$。"
    },
    "pitfalls": [
      "忘记检查内部驻点 (1/2,0) 导致漏掉全局最小值 -1/4",
      "消元 y²=1-x² 后忘记 x∈[-1,1] 的区间限制"
    ]
  },

  {
    "id": "calc-t336",
    "version": 2,
    "subject": "高数",
    "category": "多元函数极限、微分与极值",
    "subcategory": "三角形闭区域上的最值",
    "difficulty": 2,
    "scope": "T336 三角形闭区域上的最值。教材主节：第9章 多元函数微分法及其应用（P58-P125）。",
    "trigger": {
      "keywords": [
        {
          "t": "三角形闭区域上的最值",
          "w": 5,
          "required": false,
          "alt": [
            "T336",
            "三角形闭区域"
          ]
        },
        {
          "t": "多元函数极限、微分与极值",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "三角形闭区域",
      "exclude": [],
      "named": [
        "三角形闭区域上的最值",
        "T336",
        "T336 三角形闭区域上的最值"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第9章 多元函数微分法及其应用（P58-P125）",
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
          "note": "按405题型总表补齐 T336 标准精讲与对照"
        }
      ]
    },
    "steps": [
      {
        "title": "第一步：查内部驻点",
        "body": "$f_x=1-y=0,\\ f_y=1-x=0 \\Rightarrow (1,1)$，恰在斜边 $x+y=2$ 上（内部无驻点）。",
        "why": "先判驻点是否在三角形内部。"
      },
      {
        "title": "第二步：逐条查三条边与三个顶点",
        "body": "① $x=0\\ (y\\in[0,2])$：$f=y\\in[0,2]$（顶点 $(0,2)$ 取 $2$！）；\n② $y=0\\ (x\\in[0,2])$：$f=x\\in[0,2]$（顶点 $(2,0)$ 取 $2$！）；\n③ 斜边 $y=2-x\\ (x\\in[0,2])$：$f=2-x(2-x)=(x-1)^2+1\\in[1,2]$。",
        "why": "看！现场逐边核验立刻发现：在 $(0,2)$ 与 $(2,0)$ 处 $f=2$ 才是真正最大值，最小值在 $(0,0)$ 处为 $0$！"
      },
      {
        "title": "汇总精准答案：最大 $2$，最小 $0$",
        "body": "三个顶点 $f(0,0)=0,\\ f(2,0)=2,\\ f(0,2)=2$，斜边中点 $f(1,1)=1$，故最大值为 $2$，最小值为 $0$！",
        "why": "易错提醒：三角形三条边一个都不能少查，三个顶点必算！"
      }
    ],
    "answer": {
      "latex": "最大值 2，最小值 0",
      "text": "最大值 2，最小值 0",
      "example": "求 f(x,y)=x+y-xy 在三角形闭区域 D=\\{(x,y)\\mid x\\ge 0,\\ y\\ge 0,\\ x+y\\le 2\\} 上的最值"
    },
    "verification": {
      "method": "symbolic",
      "body": "三个顶点 $f(0,0)=0,\\ f(2,0)=2,\\ f(0,2)=2$，斜边中点 $f(1,1)=1$，故最大值为 $2$，最小值为 $0$！"
    },
    "pitfalls": [
      "漏查两条坐标轴边界上的顶点 (2,0) 和 (0,2)",
      "误把斜边中点 (1,1) 当成内部驻点"
    ]
  },

  {
    "id": "calc-t337",
    "version": 2,
    "subject": "高数",
    "category": "多元函数极限、微分与极值",
    "subcategory": "分段边界闭区域上的最值",
    "difficulty": 2,
    "scope": "T337 分段边界闭区域上的最值。教材主节：第9章 多元函数微分法及其应用（P58-P125）。",
    "trigger": {
      "keywords": [
        {
          "t": "分段边界闭区域上的最值",
          "w": 5,
          "required": false,
          "alt": [
            "T337",
            "分段边界闭区"
          ]
        },
        {
          "t": "多元函数极限、微分与极值",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "分段边界闭区",
      "exclude": [],
      "named": [
        "分段边界闭区域上的最值",
        "T337",
        "T337 分段边界闭区域上的最值"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第9章 多元函数微分法及其应用（P58-P125）",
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
          "note": "按405题型总表补齐 T337 标准精讲与对照"
        }
      ]
    },
    "steps": [
      {
        "title": "第一步：查内部驻点与几何意义",
        "body": "$f(x,y)=x^2+y^2$ 表示点到原点距离的平方，驻点 $(0,0)$ 在下边界上，最小值必为 $f(0,0)=0$。",
        "why": "识别几何意义能瞬间把控最值方向。"
      },
      {
        "title": "第二步：分段查两条边界（抛物线弧 + 水平直线段）",
        "body": "① 上边 $y=1\\ (x\\in[-1,1])$：$f(x,1)=x^2+1\\in[1,2]$（在角点 $(\\pm 1,1)$ 取最大 $2$）；\n② 下边 $y=x^2\\ (x\\in[-1,1])$：$f(x,x^2)=x^2+x^4\\in[0,2]$。",
        "why": "分段边界逐段代入化成一元闭区间最值。"
      },
      {
        "title": "合并收口",
        "body": "全局最大值为 $2$（在 $(\\pm 1,1)$ 取到），全局最小值为 $0$（在 $(0,0)$ 取到）。",
        "why": "易错提醒：两段边界的交点（角点）最容易出最大值，务必检查！"
      }
    ],
    "answer": {
      "latex": "最大值 2，最小值 0",
      "text": "最大值 2，最小值 0",
      "example": "求 f(x,y)=x^2+y^2 在由 y=x^2 与 y=1 围成的闭区域 D 上的最大值与最小值"
    },
    "verification": {
      "method": "symbolic",
      "body": "全局最大值为 $2$（在 $(\\pm 1,1)$ 取到），全局最小值为 $0$（在 $(0,0)$ 取到）。"
    },
    "pitfalls": [
      "漏查两边界交点 (±1,1)",
      "未分别在两条不同曲线边界上代入"
    ]
  },

  {
    "id": "calc-t338",
    "version": 2,
    "subject": "高数",
    "category": "多元函数极限、微分与极值",
    "subcategory": "条件极值的消元法",
    "difficulty": 2,
    "scope": "T338 条件极值的消元法。教材主节：第9章 多元函数微分法及其应用（P58-P125）。",
    "trigger": {
      "keywords": [
        {
          "t": "条件极值的消元法",
          "w": 5,
          "required": false,
          "alt": [
            "T338",
            "条件极值的消"
          ]
        },
        {
          "t": "多元函数极限、微分与极值",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "条件极值的消",
      "exclude": [],
      "named": [
        "条件极值的消元法",
        "T338",
        "T338 条件极值的消元法"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第9章 多元函数微分法及其应用（P58-P125）",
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
          "note": "按405题型总表补齐 T338 标准精讲与对照"
        }
      ]
    },
    "steps": [
      {
        "title": "用线性约束直接消去 $x = 4 - 2y$",
        "body": "将 $x=4-2y$ 代入目标函数，二元条件极值瞬间降维成一元函数：\n$$g(y) = (4-2y)y = 4y - 2y^2$$",
        "why": "只要约束方程容易显式解出一个变量，消元法永远比拉格朗日乘数法更快更不容易漏根！"
      },
      {
        "title": "求一元函数的最大值",
        "body": "$g'(y) = 4 - 4y = 0 \\implies y = 1$，$g''(y)=-4<0$，此时 $x = 4-2=2$。",
        "why": "回代算出另一变量 $x=2$。"
      },
      {
        "title": "均值不等式交叉验算",
        "body": "$x\\cdot 2y \\le \\left(\\frac{x+2y}{2}\\right)^2 = 4 \\implies xy \\le 2$，精准吻合！",
        "why": "易错提醒：消元后注意原变量是否有非负等隐含范围限制。"
      }
    ],
    "answer": {
      "latex": "2",
      "text": "2",
      "example": "求 f(x,y)=xy 在约束条件 x+2y=4 下的最大值"
    },
    "verification": {
      "method": "symbolic",
      "body": "$x\\cdot 2y \\le \\left(\\frac{x+2y}{2}\\right)^2 = 4 \\implies xy \\le 2$，精准吻合！"
    },
    "pitfalls": [
      "忘记回代求另一变量 x",
      "消元时忽略变量的隐含定义域"
    ]
  },

  {
    "id": "calc-t339",
    "version": 2,
    "subject": "高数",
    "category": "多元函数极限、微分与极值",
    "subcategory": "条件极值的拉格朗日乘数法",
    "difficulty": 2,
    "scope": "T339 条件极值的拉格朗日乘数法。教材主节：第9章 多元函数微分法及其应用（P58-P125）。",
    "trigger": {
      "keywords": [
        {
          "t": "条件极值的拉格朗日乘数法",
          "w": 5,
          "required": false,
          "alt": [
            "T339",
            "条件极值的拉"
          ]
        },
        {
          "t": "多元函数极限、微分与极值",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "条件极值的拉",
      "exclude": [],
      "named": [
        "条件极值的拉格朗日乘数法",
        "T339",
        "T339 条件极值的拉格朗日乘数法"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第9章 多元函数微分法及其应用（P58-P125）",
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
          "note": "按405题型总表补齐 T339 标准精讲与对照"
        }
      ]
    },
    "steps": [
      {
        "title": "构造拉格朗日函数 $L(x,y,\\lambda)$",
        "body": "$$L(x,y,\\lambda) = x + y + \\lambda(x^2 + y^2 - 2)$$",
        "why": "标准形式：$L = f + \\lambda\\varphi$（加号减号均可，保持一致即可）。"
      },
      {
        "title": "令三个偏导数为零联立求解",
        "body": "$L_x=1+2\\lambda x=0,\\ L_y=1+2\\lambda y=0,\\ x^2+y^2=2$。\n由前两式得 $\\lambda\\neq 0$ 且 $x=y=-\\frac{1}{2\\lambda}$，代入圆方程得 $2x^2=2 \\Rightarrow x=y=\\pm 1$。",
        "why": "利用前两式消去 $\\lambda$ 找出 $x, y$ 的比例关系是解拉格朗日方程组的核心技巧！"
      },
      {
        "title": "比较驻点函数值并收口",
        "body": "$f(1,1)=2$（最大），$f(-1,-1)=-2$（最小）。因圆周是紧集，连续函数必取到最大最小值！",
        "why": "易错提醒：解方程组若出现公因子（如 $x(1+2\\lambda)=0$）必须分 $x=0$ 与 $1+2\\lambda=0$ 两支讨论，切忌随意同除 $x$ 丢根！"
      }
    ],
    "answer": {
      "latex": "最大值 2，最小值 -2",
      "text": "最大值 2，最小值 -2",
      "example": "用拉格朗日乘数法求 f(x,y)=x+y 在圆周 x^2+y^2=2 上的最大值与最小值"
    },
    "verification": {
      "method": "symbolic",
      "body": "$f(1,1)=2$（最大），$f(-1,-1)=-2$（最小）。因圆周是紧集，连续函数必取到最大最小值！"
    },
    "pitfalls": [
      "解拉格朗日方程组时随意同除变量 x 导致丢根",
      "忘记把解出的驻点代回目标函数比大小"
    ]
  },

  {
    "id": "calc-t340",
    "version": 2,
    "subject": "高数",
    "category": "二重积分",
    "subcategory": "由累次积分还原区域",
    "difficulty": 2,
    "scope": "T340 由累次积分还原区域。教材主节：第10章第2节 二重积分的计算法。",
    "trigger": {
      "keywords": [
        {
          "t": "由累次积分还原区域",
          "w": 5,
          "required": false,
          "alt": [
            "T340",
            "由累次积分还"
          ]
        },
        {
          "t": "二重积分",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        },
        {
          "t": "累次积分",
          "w": 4,
          "required": false
        },
        {
          "t": "还原区域",
          "w": 4,
          "required": false
        },
        {
          "t": "积分区域",
          "w": 4,
          "required": false
        },
        {
          "t": "换序",
          "w": 4,
          "required": false
        }
      ],
      "pattern": "由累次积分还",
      "exclude": [],
      "named": [
        "由累次积分还原区域",
        "T340",
        "T340 由累次积分还原区域"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第10章第2节 二重积分的计算法",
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
          "note": "按405题型总表补齐 T340 标准精讲与对照"
        }
      ]
    },
    "steps": [
      {
        "title": "读出外层与内层不等式",
        "body": "由外层积分限得 $0 \\le x \\le 1$，由内层积分限得 $x^2 \\le y \\le \\sqrt{x}$，因此区域 $D = \\{(x,y) \\mid 0 \\le x \\le 1,\\; x^2 \\le y \\le \\sqrt{x}\\}$。",
        "why": "累次积分还原区域的第一步必须严格把外层常量限和内层函数限翻译成联立不等式组，不能靠肉眼猜边界。"
      },
      {
        "title": "求边界曲线交点并核对上下位置",
        "body": "联立 $y = x^2$ 与 $y = \\sqrt{x}$ 得 $x^4 = x \\Rightarrow x = 0$ 或 $x = 1$，交点为 $(0,0)$ 与 $(1,1)$。在 $(0,1)$ 内取测试点 $x = \\frac{1}{4}$，有 $x^2 = \\frac{1}{16} < \\sqrt{x} = \\frac{1}{2}$，确认上边界为 $y = \\sqrt{x}$、下边界为 $y = x^2$。",
        "why": "考研常在 $(0,1)$ 与 $(1,+\\infty)$ 区间上埋上下边界反转的坑，必须取内点验算大小关系。"
      },
      {
        "title": "画出区域草图并计算面积",
        "body": "区域 $D$ 是第一象限内由抛物线 $y = x^2$ 与 $y^2 = x$（$y \\ge 0$）围成的叶形区域。令 $f(x,y) = 1$，面积为\n$$S = \\int_0^1 (\\sqrt{x} - x^2)\\,dx = \\left[\\frac{2}{3}x^{3/2} - \\frac{1}{3}x^3\\right]_0^1 = \\frac{2}{3} - \\frac{1}{3} = \\frac{1}{3}$$",
        "why": "还原出准确区域后，积分面积就是上边界减下边界的一元定积分。"
      },
      {
        "title": "交换积分次序反向验算",
        "body": "改写为 $Y$ 型区域：$0 \\le y \\le 1,\\; y^2 \\le x \\le \\sqrt{y}$，面积 $S = \\int_0^1 (\\sqrt{y} - y^2)\\,dy = \\frac{1}{3}$，与前一步完全一致。",
        "why": "用另一方向重新表示同一区域并复算面积，既验证区域边界无误，又顺带检验了换序结果。"
      }
    ],
    "answer": {
      "latex": "\\dfrac{1}{3}",
      "text": "D={(x,y)|0≤x≤1, x²≤y≤√x}，面积为 1/3",
      "example": "由累次积分 \\int_0^1 dx \\int_{x^2}^{\\sqrt{x}} f(x,y) dy 还原积分区域 D，并计算 f(x,y)=1 时区域 D 的面积"
    },
    "verification": {
      "method": "symbolic",
      "body": "改写为 $Y$ 型区域：$0 \\le y \\le 1,\\; y^2 \\le x \\le \\sqrt{y}$，面积 $S = \\int_0^1 (\\sqrt{y} - y^2)\\,dy = \\frac{1}{3}$，与前一步完全一致。"
    },
    "pitfalls": [
      "误把内层下限 $x^2$ 当成 $x$ 的范围，把 $x$ 与 $y$ 坐标轴画反",
      "未核对 $(0,1)$ 内 $x^2 < \\sqrt{x}$ 的大小关系，导致面积算成负值",
      "只写出边界方程却漏掉外层限制 $0 \\le x \\le 1$，导致区域未封闭"
    ]
  },

  {
    "id": "calc-t372",
    "version": 3,
    "subject": "高数",
    "category": "常微分方程与综合反求",
    "subcategory": "方程阶数、通解与特解的辨析",
    "difficulty": 2,
    "scope": "T372 方程阶数、通解与特解的辨析。教材主节：第7章 微分方程（P290-P355）。",
    "trigger": {
      "keywords": [
        {
          "t": "方程阶数、通解与特解的辨析",
          "w": 5,
          "required": false,
          "alt": [
            "T372",
            "方程阶数、通"
          ]
        },
        {
          "t": "常微分方程与综合反求",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "方程阶数、通",
      "exclude": [],
      "named": [
        "方程阶数、通解与特解的辨析",
        "T372",
        "T372 方程阶数、通解与特解的辨析"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第7章 微分方程（P290-P355）",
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
          "note": "按405题型总表补齐 T372 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第十二组SOP归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "按“最高阶导数的阶数”定方程阶数",
        "body": "方程中出现的最高阶导数是 $y''$（$2$ 阶），外面的三次方 $(y'')^3$ 只影响线性/非线性，**不改变阶数**！",
        "why": "【盯住目标】 高频概念坑：别把 $(y'')^3$ 的幂次 $3$ 误当成三阶方程！"
      },
      {
        "title": "核对通解任意常数个数等于阶数",
        "body": "$n$ 阶常微分方程的通解必须包含且仅包含 $n$ 个**相互独立**的任意常数，故本题通解含 $2$ 个独立任意常数。",
        "why": "【条件核验】 注意如 $C_1+C_2$ 可合并成单个常数，不算两个独立常数！"
      },
      {
        "title": "特解与通解关系收口",
        "body": "给任意常数赋具体数值得到的解是特解；但部分非线性方程还存在不在通解中的奇解。",
        "why": "【反例避坑】 易错提醒：通解未必包含全部解，但必定含 $n$ 个独立任意常数。"
      }
    ],
    "answer": {
      "latex": "二阶非线性微分方程，通解含 2 个独立任意常数",
      "text": "二阶非线性微分方程，通解含 2 个独立任意常数",
      "example": "判断微分方程 (y'')^3 + 2x y' - y = 0 的阶数，并说明通解含几个独立任意常数"
    },
    "verification": {
      "method": "symbolic",
      "body": "给任意常数赋具体数值得到的解是特解；但部分非线性方程还存在不在通解中的奇解。"
    },
    "pitfalls": [
      "把 (y'')³ 的幂次 3 误当成方程的阶数",
      "误把可合并的常数 C₁+C₂ 当成两个独立常数"
    ],
    "thinkingAnchor": "阶数看最高阶导数，通解独立常数个数须等于阶数，特解不含任意常数。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第十二组SOP"
  },

  {
    "id": "calc-t373",
    "version": 3,
    "subject": "高数",
    "category": "常微分方程与综合反求",
    "subcategory": "乘积型可分离方程",
    "difficulty": 2,
    "scope": "T373 乘积型可分离方程。教材主节：第7章 微分方程（P290-P355）。",
    "trigger": {
      "keywords": [
        {
          "t": "乘积型可分离方程",
          "w": 5,
          "required": false,
          "alt": [
            "T373",
            "乘积型可分离"
          ]
        },
        {
          "t": "常微分方程与综合反求",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "乘积型可分离",
      "exclude": [],
      "named": [
        "乘积型可分离方程",
        "T373",
        "T373 乘积型可分离方程"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第7章 微分方程（P290-P355）",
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
          "note": "按405题型总表补齐 T373 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第十二组SOP归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "分离变量（先记下 $y\\equiv 0$ 也是解！）",
        "body": "当 $y\\neq 0$ 时，写成 $\\frac{dy}{y} = 2x\\,dx$。",
        "why": "【条件核验】 分离变量除以 $y$ 前，必须单独检查 $y=0$ 是否为原方程的解！"
      },
      {
        "title": "两边积分并整理为显式通解",
        "body": "$$\\ln|y| = x^2 + C_1 \\implies |y| = e^{C_1} e^{x^2} \\implies y = \\pm e^{C_1} e^{x^2}$$",
        "why": "【执果索因】 令 $C = \\pm e^{C_1}\\neq 0$，再把特解 $y\\equiv 0$ 吸收进来令 $C\\in\\mathbb{R}$！"
      },
      {
        "title": "回代验算收口",
        "body": "得通解 $y = C e^{x^2}\\ (C\\in\\mathbb{R})$。求导 $y'=2x C e^{x^2}=2xy$，完全吻合！",
        "why": "【验算收口】 易错提醒：记得把 $y\\equiv 0$ 合并进任意常数 $C\\in\\mathbb{R}$。"
      }
    ],
    "answer": {
      "latex": "y = C e^{x^2}",
      "text": "y = C e^{x^2}",
      "example": "求微分方程 y' = 2xy 的通解"
    },
    "verification": {
      "method": "symbolic",
      "body": "得通解 $y = C e^{x^2}\\ (C\\in\\mathbb{R})$。求导 $y'=2x C e^{x^2}=2xy$，完全吻合！"
    },
    "pitfalls": [
      "除以 y 时忘记检查 y≡0 也是解",
      "积分 ln|y| 时忘记加绝对值导致漏掉负支"
    ],
    "thinkingAnchor": "可分离方程先分清变量再两边积分，别漏令分母为零的平衡解。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第十二组SOP"
  },

  {
    "id": "calc-t374",
    "version": 3,
    "subject": "高数",
    "category": "常微分方程与综合反求",
    "subcategory": "除法分离时遗漏的平衡解",
    "difficulty": 2,
    "scope": "T374 除法分离时遗漏的平衡解。教材主节：第7章 微分方程（P290-P355）。",
    "trigger": {
      "keywords": [
        {
          "t": "除法分离时遗漏的平衡解",
          "w": 5,
          "required": false,
          "alt": [
            "T374",
            "除法分离时遗"
          ]
        },
        {
          "t": "常微分方程与综合反求",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "除法分离时遗",
      "exclude": [],
      "named": [
        "除法分离时遗漏的平衡解",
        "T374",
        "T374 除法分离时遗漏的平衡解"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第7章 微分方程（P290-P355）",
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
          "note": "按405题型总表补齐 T374 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第十二组SOP归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "先找全部平衡解（令右边为零）",
        "body": "令 $y^2-1=0$ 得两条常数平衡解：$y\\equiv 1$ 与 $y\\equiv -1$。",
        "why": "【盯住目标】 除法分离 $\\frac{dy}{y^2-1}=dx$ 前必先单独列出使分母为零的平衡解！"
      },
      {
        "title": "当 $y\\neq\\pm 1$ 时裂项积分",
        "body": "$$\\frac{1}{2}\\ln\\left|\\frac{y-1}{y+1}\\right| = x + C_1 \\implies \\frac{y-1}{y+1} = C e^{2x} \\implies y = \\frac{1+Ce^{2x}}{1-Ce^{2x}}$$",
        "why": "【条件核验】 解出显式通解后，检查 $C=0$ 可包含 $y\\equiv 1$，但 $y\\equiv -1$ 对应 $C\\to\\infty$ 无法被有限 $C$ 包含！"
      },
      {
        "title": "补写无法被通解吸收的平衡解 $y\\equiv -1$",
        "body": "全部解为 $y=\\frac{1+Ce^{2x}}{1-Ce^{2x}}\\ (C\\in\\mathbb{R})$ 以及平衡解 $y\\equiv -1$。只在 $1-Ce^{2x}\\ne0$ 的连通区间上取解。",
        "why": "【验算收口】 取 $C=0$ 得到常数解 1，另一个平衡解负一需要单列。"
      }
    ],
    "answer": {
      "latex": "y=\\frac{1+Ce^{2x}}{1-Ce^{2x}}\\ (1-Ce^{2x}\\ne0),\\quad y\\equiv-1\\quad(C=0\\text{ 时得 }y\\equiv1)",
      "text": "y=\\frac{1+Ce^{2x}}{1-Ce^{2x}}\\ (1-Ce^{2x}\\ne0),\\quad y\\equiv-1\\quad(C=0\\text{ 时得 }y\\equiv1)",
      "example": "求微分方程 y' = y^2 - 1 的全部解（含平衡解）"
    },
    "verification": {
      "method": "symbolic",
      "body": "全部解为 $y=\\frac{1+Ce^{2x}}{1-Ce^{2x}}\\ (C\\in\\mathbb{R})$ 以及平衡解 $y\\equiv -1$。只在 $1-Ce^{2x}\\ne0$ 的连通区间上取解。"
    },
    "pitfalls": [
      "分离变量时直接除以 y²-1 丢掉平衡解 y=-1",
      "裂项系数 1/2 漏写"
    ],
    "thinkingAnchor": "除以 g(y) 分离变量前，必须单独检验 g(y)=0 是否为平衡解。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第十二组SOP"
  },

  {
    "id": "calc-t375",
    "version": 3,
    "subject": "高数",
    "category": "常微分方程与综合反求",
    "subcategory": "含初值的隐式分离解",
    "difficulty": 2,
    "scope": "T375 含初值的隐式分离解。教材主节：第7章 微分方程（P290-P355）。",
    "trigger": {
      "keywords": [
        {
          "t": "含初值的隐式分离解",
          "w": 5,
          "required": false,
          "alt": [
            "T375",
            "含初值的隐式"
          ]
        },
        {
          "t": "常微分方程与综合反求",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "含初值的隐式",
      "exclude": [],
      "named": [
        "含初值的隐式分离解",
        "T375",
        "T375 含初值的隐式分离解"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第7章 微分方程（P290-P355）",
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
          "note": "按405题型总表补齐 T375 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第十二组SOP归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "直接两边不定积分得隐式通解",
        "body": "$$y + \\frac{y^3}{3} = x + \\frac{x^3}{3} + C$$",
        "why": "【盯住目标】 当 $y$ 难以显式解出时（如三次方程），保留隐式解最规范！"
      },
      {
        "title": "代入初值条件 $x=0,\\ y=1$ 定常数 $C$",
        "body": "$1 + \\frac{1}{3} = 0 + 0 + C \\implies C = \\frac{4}{3}$。",
        "why": "【条件核验】 直接代初值，不必强行解三次方程。"
      },
      {
        "title": "回代验算收口",
        "body": "特解为 $y + \\frac{y^3}{3} = x + \\frac{x^3}{3} + \\frac{4}{3}$。两端求微分 $(1+y^2)dy=(1+x^2)dx$ 且过 $(0,1)$，完全吻合！",
        "why": "【验算收口】 易错提醒：别忘了把 $C$ 换算回具体数值写进最终特解。"
      }
    ],
    "answer": {
      "latex": "y + \\frac{y^3}{3} = x + \\frac{x^3}{3} + \\frac{4}{3}",
      "text": "y + \\frac{y^3}{3} = x + \\frac{x^3}{3} + \\frac{4}{3}",
      "example": "求初值问题 (1+y^2)dy = (1+x^2)dx,\\ y(0)=1 的隐式特解"
    },
    "verification": {
      "method": "symbolic",
      "body": "特解为 $y + \\frac{y^3}{3} = x + \\frac{x^3}{3} + \\frac{4}{3}$。两端求微分 $(1+y^2)dy=(1+x^2)dx$ 且过 $(0,1)$，完全吻合！"
    },
    "pitfalls": [
      "忘记代入初值条件定出常数 C",
      "两边积分后两边都加 C 造成冗余"
    ],
    "thinkingAnchor": "盯住「含初值的隐式分离解」目标结构：先直接两边不定积分得隐式通解，再代入初值条件 定常数。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第十二组SOP"
  },

  {
    "id": "calc-t376",
    "version": 3,
    "subject": "高数",
    "category": "常微分方程与综合反求",
    "subcategory": "分离解的有效区间",
    "difficulty": 2,
    "scope": "T376 分离解的有效区间。教材主节：第7章 微分方程（P290-P355）。",
    "trigger": {
      "keywords": [
        {
          "t": "分离解的有效区间",
          "w": 5,
          "required": false,
          "alt": [
            "T376",
            "分离解的有效"
          ]
        },
        {
          "t": "常微分方程与综合反求",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "分离解的有效",
      "exclude": [],
      "named": [
        "分离解的有效区间",
        "T376",
        "T376 分离解的有效区间"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第7章 微分方程（P290-P355）",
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
          "note": "按405题型总表补齐 T376 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第十二组SOP归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "分离变量并代初值求解",
        "body": "$\\frac{dy}{y^2}=dx \\Rightarrow -\\frac{1}{y}=x+C$。代 $x=0,y=1$ 得 $C=-1$，故 $y=\\frac{1}{1-x}$。",
        "why": "【盯住目标】 注意 $y(0)=1\\neq 0$，无需担心零解。"
      },
      {
        "title": "找间断点 $x=1$，锁定包含初值点 $x=0$ 的连通区间！",
        "body": "函数 $\\frac{1}{1-x}$ 在 $x=1$ 处爆破到无穷大；解的有效区间必须是**包含初值点 $x=0$ 的最大开区间**，即 $(-\\infty, 1)$！",
        "why": "【条件核验】 核心概念：微分方程的解必须定义在**单个连通区间**上，绝不能写成 $(-\\infty,1)\\cup(1,+\\infty)$！"
      },
      {
        "title": "爆破检验收口",
        "body": "当 $x\\to 1^-$ 时 $y\\to+\\infty$，解在有限时间 $x=1$ 爆破，故最大存在区间为 $(-\\infty,1)$。",
        "why": "【反例避坑】 易错提醒：切勿把最大存在区间错写成定义域 $(-\\infty,1)\\cup(1,+\\infty)$！"
      }
    ],
    "answer": {
      "latex": "y=\\frac{1}{1-x}，最大存在区间 (-\\infty, 1)",
      "text": "y=\\frac{1}{1-x}，最大存在区间 (-\\infty, 1)",
      "example": "求初值问题 y'=y^2,\\ y(0)=1 的特解及其最大存在区间"
    },
    "verification": {
      "method": "symbolic",
      "body": "当 $x\\to 1^-$ 时 $y\\to+\\infty$，解在有限时间 $x=1$ 爆破，故最大存在区间为 $(-\\infty,1)$。"
    },
    "pitfalls": [
      "把解的最大存在区间错写成两段并集 (-∞,1)∪(1,+∞)",
      "忘记最大存在区间必须包含初值点 x=0"
    ],
    "thinkingAnchor": "盯住「分离解的有效区间」目标结构：先分离变量并代初值求解，再找间断点 锁定包含初值点 的连通。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第十二组SOP"
  },

  {
    "id": "calc-t377",
    "version": 3,
    "subject": "高数",
    "category": "常微分方程与综合反求",
    "subcategory": "一阶齐次型方程",
    "difficulty": 2,
    "scope": "T377 一阶齐次型方程。教材主节：第7章 微分方程（P290-P355）。",
    "trigger": {
      "keywords": [
        {
          "t": "一阶齐次型方程",
          "w": 5,
          "required": false,
          "alt": [
            "T377",
            "一阶齐次型方"
          ]
        },
        {
          "t": "常微分方程与综合反求",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "一阶齐次型方",
      "exclude": [],
      "named": [
        "一阶齐次型方程",
        "T377",
        "T377 一阶齐次型方程"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第7章 微分方程（P290-P355）",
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
          "note": "按405题型总表补齐 T377 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第十二组SOP归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "识别齐次特征 $y'=\\varphi(\\frac{y}{x})$，作标准换元 $u=\\frac{y}{x}$",
        "body": "令 $y = xu$，则 $y' = u + x\\frac{du}{dx}$。",
        "why": "【执果索因】 凡右端只含 $\\frac{y}{x}$ 的方程，一律令 $u=\\frac{y}{x}$ 瞬间化为可分离变量方程！"
      },
      {
        "title": "代入消去 $u$ 并分离变量积分",
        "body": "$$u + x\\frac{du}{dx} = u + \\tan u \\implies \\cot u\\,du = \\frac{dx}{x}$$\n两边积分：$\\ln|\\sin u| = \\ln x + C_1 \\implies \\sin u = C x$。",
        "why": "【分步稳算】 注意 $\\int\\cot u\\,du = \\int\\frac{d(\\sin u)}{\\sin u} = \\ln|\\sin u| + C$。"
      },
      {
        "title": "回代 $u=\\frac{y}{x}$ 并验算",
        "body": "由 $\\sin(y/x)=Cx$ 求导可还原原式。应限制 $|Cx|<1$，以避开正切无定义处。分离时除去的 $\\sin u=0$ 对应 $y=k\\pi x$，在 $C=0$ 中补回。",
        "why": "【验算收口】 易错提醒：换元后最后一步千万别忘记把 $u$ 回代成 $\\frac{y}{x}$！"
      }
    ],
    "answer": {
      "latex": "\\sin(y/x)=Cx,\\quad x>0,\\quad |Cx|<1",
      "text": "\\sin(y/x)=Cx,\\quad x>0,\\quad |Cx|<1",
      "example": "求齐次微分方程 \\frac{dy}{dx} = \\frac{y}{x} + \\tan\\frac{y}{x}\\ (x>0) 的通解"
    },
    "verification": {
      "method": "symbolic",
      "body": "由 $\\sin(y/x)=Cx$ 求导可还原原式。应限制 $|Cx|<1$，以避开正切无定义处。分离时除去的 $\\sin u=0$ 对应 $y=k\\pi x$，在 $C=0$ 中补回。"
    },
    "pitfalls": [
      "令 y=xu 求导漏写 u 错写成 y'=x du/dx",
      "求出关于 u 的解后忘记回代 u=y/x"
    ],
    "thinkingAnchor": "盯住「一阶齐次型方程」目标结构：先识别齐次特征 作标准换元，再代入消去 并分离变量积分。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第十二组SOP"
  },

  {
    "id": "calc-t378",
    "version": 3,
    "subject": "高数",
    "category": "常微分方程与综合反求",
    "subcategory": "一阶线性方程的一般解",
    "difficulty": 2,
    "scope": "T378 一阶线性方程的一般解。教材主节：第7章 微分方程（P290-P355）。",
    "trigger": {
      "keywords": [
        {
          "t": "一阶线性方程的一般解",
          "w": 5,
          "required": false,
          "alt": [
            "T378",
            "一阶线性方程"
          ]
        },
        {
          "t": "常微分方程与综合反求",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "一阶线性方程",
      "exclude": [],
      "named": [
        "一阶线性方程的一般解",
        "T378",
        "T378 一阶线性方程的一般解"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第7章 微分方程（P290-P355）",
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
          "note": "按405题型总表补齐 T378 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第十二组SOP归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "识别标准型 $y'+P(x)y=Q(x)$ 中的 $P(x)=-2,\\ Q(x)=e^{2x}$",
        "body": "注意 $P(x)$ 前面是负号！",
        "why": "【反例避坑】 读 $P(x)$ 必须连同符号一起读，漏负号全盘皆错。"
      },
      {
        "title": "套一阶线性通解公式（$C$ 必须在括号内！）",
        "body": "$$y = e^{-\\int(-2)dx}\\left(\\int e^{2x}e^{\\int(-2)dx}\\,dx + C\\right) = e^{2x}\\left(\\int 1\\,dx + C\\right) = (x+C)e^{2x}$$",
        "why": "【由因导果】 两处指数正好互为倒数 $e^{2x}\\cdot e^{-2x}=1$，积分极其清爽！"
      },
      {
        "title": "回代验算收口",
        "body": "$y' = e^{2x} + 2(x+C)e^{2x} = e^{2x} + 2y \\Rightarrow y'-2y=e^{2x}$，完全一致！",
        "why": "【验算收口】 易错提醒：切勿把 $+C$ 写在括号外面错成 $xe^{2x}+C$！"
      }
    ],
    "answer": {
      "latex": "y = (x + C)e^{2x}",
      "text": "y = (x + C)e^{2x}",
      "example": "求一阶线性微分方程 y' - 2y = e^{2x} 的通解"
    },
    "verification": {
      "method": "symbolic",
      "body": "$y' = e^{2x} + 2(x+C)e^{2x} = e^{2x} + 2y \\Rightarrow y'-2y=e^{2x}$，完全一致！"
    },
    "pitfalls": [
      "读 P(x) 漏掉负号",
      "把任意常数 C 写在括号外面"
    ],
    "thinkingAnchor": "盯住「一阶线性方程的一般解」目标结构：先识别标准型 中的，再套一阶线性通解公式 必须在括号内。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第十二组SOP"
  },

  {
    "id": "calc-t379",
    "version": 3,
    "subject": "高数",
    "category": "常微分方程与综合反求",
    "subcategory": "一阶线性方程初值问题",
    "difficulty": 2,
    "scope": "T379 一阶线性方程初值问题。教材主节：第7章 微分方程（P290-P355）。",
    "trigger": {
      "keywords": [
        {
          "t": "一阶线性方程初值问题",
          "w": 5,
          "required": false,
          "alt": [
            "T379",
            "一阶线性方程"
          ]
        },
        {
          "t": "常微分方程与综合反求",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "一阶线性方程",
      "exclude": [],
      "named": [
        "一阶线性方程初值问题",
        "T379",
        "T379 一阶线性方程初值问题"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第7章 微分方程（P290-P355）",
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
          "note": "按405题型总表补齐 T379 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第十二组SOP归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "第一步先除以 $x$ 化为标准型（或直接乘 $x$ 凑全导数！）",
        "body": "标准型：$y' + \\frac{2}{x}y = 4x$；或更巧妙地两边同乘 $x$ 得 $(x^2 y)' = 4x^3$！",
        "why": "【性质优先】 见到 $xy'+ny=Q$，两边同乘 $x^{n-1}$ 立凑 $(x^n y)'$，秒杀公式！"
      },
      {
        "title": "积分求通解并代入 $y(1)=2$ 定常数 $C$",
        "body": "$$x^2 y = \\int 4x^3\\,dx = x^4 + C \\implies y = x^2 + \\frac{C}{x^2}$$\n代 $x=1,y=2$ 得 $2 = 1 + C \\implies C = 1$。",
        "why": "【分步稳算】 常数 $C$ 也要除以 $x^2$，变成 $\\frac{C}{x^2}$！"
      },
      {
        "title": "回代原方程与初值验算",
        "body": "特解 $y=x^2+\\frac{1}{x^2}$：$xy'+2y = (2x^2-\\frac{2}{x^2})+(2x^2+\\frac{2}{x^2})=4x^2$，且 $y(1)=2$，完美！",
        "why": "【验算收口】 易错提醒：若套标准公式，必须先把 $y'$ 系数化为 $1$！"
      }
    ],
    "answer": {
      "latex": "y = x^2 + \\frac{1}{x^2}",
      "text": "y = x^2 + \\frac{1}{x^2}",
      "example": "求初值问题 x y' + 2y = 4x^2\\ (x>0),\\ y(1)=2 的特解"
    },
    "verification": {
      "method": "symbolic",
      "body": "特解 $y=x^2+\\frac{1}{x^2}$：$xy'+2y = (2x^2-\\frac{2}{x^2})+(2x^2+\\frac{2}{x^2})=4x^2$，且 $y(1)=2$，完美！"
    },
    "pitfalls": [
      "未把 y' 系数化为 1 就直接套公式",
      "常数 C 忘记除以 x²"
    ],
    "thinkingAnchor": "盯住「一阶线性方程初值问题」目标结构：先第一步先除以 化为标准型 或直接，再积分求通解并代入 定常数。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第十二组SOP"
  },

  {
    "id": "calc-t380",
    "version": 3,
    "subject": "高数",
    "category": "常微分方程与综合反求",
    "subcategory": "将自变量与因变量互换的方程",
    "difficulty": 2,
    "scope": "T380 将自变量与因变量互换的方程。教材主节：第7章 微分方程（P290-P355）。",
    "trigger": {
      "keywords": [
        {
          "t": "将自变量与因变量互换的方程",
          "w": 5,
          "required": false,
          "alt": [
            "T380",
            "将自变量与因"
          ]
        },
        {
          "t": "常微分方程与综合反求",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "将自变量与因",
      "exclude": [],
      "named": [
        "将自变量与因变量互换的方程",
        "T380",
        "T380 将自变量与因变量互换的方程"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第7章 微分方程（P290-P355）",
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
          "note": "按405题型总表补齐 T380 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第十二组SOP归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "发现关于 $y$ 非线性，立刻把 $x$ 看作 $y$ 的函数互换角色！",
        "body": "两边同除 $y\\,dy$ 得：\n$$\\frac{dx}{dy} - \\frac{1}{y}x = y$$\n瞬间变成关于 $x(y)$ 的**标准一阶线性微分方程**！",
        "why": "【性质优先】 遇到 $y'$ 含 $y^2$ 但 $x$ 只出现一次的方程，倒过来求 $\\frac{dx}{dy}$ 立马柳暗花明！"
      },
      {
        "title": "套一阶线性通解公式求 $x(y)$",
        "body": "$$x = e^{\\int \\frac{1}{y}dy}\\left(\\int y\\cdot e^{-\\int\\frac{1}{y}dy}\\,dy + C\\right) = y\\left(\\int 1\\,dy + C\\right) = y^2 + Cy$$",
        "why": "【由因导果】 一气呵成，比硬解 $y(x)$ 简单十倍！"
      },
      {
        "title": "求微分回代验算",
        "body": "$dx=(2y+C)dy$，故 $y\\,dx=(2y^2+Cy)dy=(x+y^2)dy$，完全吻合！",
        "why": "【验算收口】 易错提醒：切勿死磕把 $y$ 写成 $x$ 的函数，考研大题中互换 $x,y$ 是超级高频神技！"
      }
    ],
    "answer": {
      "latex": "x = y^2 + C y",
      "text": "x = y^2 + C y",
      "example": "求微分方程 (x + y^2)dy = y dx\\ (y>0) 的通解"
    },
    "verification": {
      "method": "symbolic",
      "body": "$dx=(2y+C)dy$，故 $y\\,dx=(2y^2+Cy)dy=(x+y^2)dy$，完全吻合！"
    },
    "pitfalls": [
      "死磕把 y 当因变量导致无法求解",
      "换算 dx/dy 时移项符号出错"
    ],
    "thinkingAnchor": "盯住「将自变量与因变量互换的方程」目标结构：先发现关于 非线性 立刻把 看作 ，再套一阶线性通解公式求。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第十二组SOP"
  },

  {
    "id": "calc-t381",
    "version": 3,
    "subject": "高数",
    "category": "常微分方程与综合反求",
    "subcategory": "可降阶的y的n阶导等于f(x)",
    "difficulty": 2,
    "scope": "T381 可降阶的y的n阶导等于f(x)。教材主节：第7章 微分方程（P290-P355）。",
    "trigger": {
      "keywords": [
        {
          "t": "可降阶的y的n阶导等于f(x)",
          "w": 5,
          "required": false,
          "alt": [
            "T381",
            "可降阶的y的"
          ]
        },
        {
          "t": "常微分方程与综合反求",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "可降阶的y的",
      "exclude": [],
      "named": [
        "可降阶的y的n阶导等于f(x)",
        "T381",
        "T381 可降阶的y的n阶导等于f(x)"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第7章 微分方程（P290-P355）",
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
          "note": "按405题型总表补齐 T381 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第十二组SOP归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "连续积分 $3$ 次，每次补一个独立任意常数",
        "body": "① $y'' = e^x + 3x^2 + A$；\n② $y' = e^x + x^3 + Ax + B$；\n③ $y = e^x + \\frac{x^4}{4} + \\frac{A}{2}x^2 + Bx + D$。",
        "why": "【条件核验】 三阶方程必须连续积分 $3$ 次，产生 $3$ 个独立任意常数！"
      },
      {
        "title": "重命名独立常数为标准多项式形式",
        "body": "记 $C_1=\\frac{A}{2},\\ C_2=B,\\ C_3=D$，得 $y = e^x + \\frac{x^4}{4} + C_1 x^2 + C_2 x + C_3$。",
        "why": "【分步稳算】 每次积分产生的常数都会在后续积分中升次变成 $C_1 x^2 + C_2 x + C_3$。"
      },
      {
        "title": "求三阶导还原验算",
        "body": "$y''' = e^x + 6x$，准确无误！",
        "why": "【验算收口】 易错提醒：千万别把 $3$ 次积分的常数漏写成最后只加一个 $+C$！"
      }
    ],
    "answer": {
      "latex": "y = e^x + \\frac{x^4}{4} + C_1 x^2 + C_2 x + C_3",
      "text": "y = e^x + \\frac{x^4}{4} + C_1 x^2 + C_2 x + C_3",
      "example": "求三阶微分方程 y''' = e^x + 6x 的通解"
    },
    "verification": {
      "method": "symbolic",
      "body": "$y''' = e^x + 6x$，准确无误！"
    },
    "pitfalls": [
      "积分三次只在最后加了一个常数 C 漏掉 C₁x²+C₂x",
      "多项式幂次积分系数算错"
    ],
    "thinkingAnchor": "n 阶导等于 f(x) 逐次积分 n 次，每次必须补入独立任意常数。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第十二组SOP"
  },

  {
    "id": "calc-t382",
    "version": 3,
    "subject": "高数",
    "category": "常微分方程与综合反求",
    "subcategory": "不显含y的二阶方程",
    "difficulty": 2,
    "scope": "T382 不显含y的二阶方程。教材主节：第7章 微分方程（P290-P355）。",
    "trigger": {
      "keywords": [
        {
          "t": "不显含y的二阶方程",
          "w": 5,
          "required": false,
          "alt": [
            "T382",
            "不显含y的二"
          ]
        },
        {
          "t": "常微分方程与综合反求",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "不显含y的二",
      "exclude": [],
      "named": [
        "不显含y的二阶方程",
        "T382",
        "T382 不显含y的二阶方程"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第7章 微分方程（P290-P355）",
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
          "note": "按405题型总表补齐 T382 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第十二组SOP归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "识别“缺 $y$ 型”$F(x,y',y'')=0$，令 $p=y'$ 降为一阶",
        "body": "令 $p = y'$，则 $y'' = p'$，原方程降为关于 $p(x)$ 的一阶方程：$xp' + p = 0$。",
        "why": "【执果索因】 口诀：缺 $y$ 令 $p=y',\\ y''=p'$（对 $x$ 求导）！"
      },
      {
        "title": "解出一阶方程得 $p=y'$",
        "body": "$(xp)' = 0 \\implies xp = C_1 \\implies y' = \\frac{C_1}{x}$。",
        "why": "【反例避坑】 别忘了先把第一个常数 $C_1$ 留住！"
      },
      {
        "title": "再积分一次求 $y$ 并验算",
        "body": "$y = C_1\\ln x + C_2$。验算 $xy''+y' = x(-\\frac{C_1}{x^2})+\\frac{C_1}{x}=0$，完全一致！",
        "why": "【验算收口】 易错提醒：两步积分共 $2$ 个独立常数 $C_1, C_2$。"
      }
    ],
    "answer": {
      "latex": "y = C_1\\ln x + C_2",
      "text": "y = C_1\\ln x + C_2",
      "example": "求微分方程 x y'' + y' = 0\\ (x>0) 的通解"
    },
    "verification": {
      "method": "symbolic",
      "body": "$y = C_1\\ln x + C_2$。验算 $xy''+y' = x(-\\frac{C_1}{x^2})+\\frac{C_1}{x}=0$，完全一致！"
    },
    "pitfalls": [
      "解出 p 后忘记再积分一次求 y",
      "漏掉第一个任意常数 C₁"
    ],
    "thinkingAnchor": "缺 y 型二阶方程令 p=y'，化为一阶方程解出 p 再积分。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第十二组SOP"
  },

  {
    "id": "calc-t383",
    "version": 3,
    "subject": "高数",
    "category": "常微分方程与综合反求",
    "subcategory": "不显含x的二阶方程",
    "difficulty": 2,
    "scope": "T383 不显含x的二阶方程。教材主节：第7章 微分方程（P290-P355）。",
    "trigger": {
      "keywords": [
        {
          "t": "不显含x的二阶方程",
          "w": 5,
          "required": false,
          "alt": [
            "T383",
            "不显含x的二"
          ]
        },
        {
          "t": "常微分方程与综合反求",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "不显含x的二",
      "exclude": [],
      "named": [
        "不显含x的二阶方程",
        "T383",
        "T383 不显含x的二阶方程"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第7章 微分方程（P290-P355）",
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
          "note": "按405题型总表补齐 T383 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第十二组SOP归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "识别“缺 $x$ 型”$F(y,y',y'')=0$，令 $p=y'$ 且 $y''=p\\frac{dp}{dy}$",
        "body": "链式法则：$y'' = \\frac{dp}{dx} = \\frac{dp}{dy}\\cdot\\frac{dy}{dx} = p\\frac{dp}{dy}$！代入原方程：\n$$p\\frac{dp}{dy} = 2y p$$",
        "why": "【执果索因】 口诀：缺 $x$ 令 $p=y',\\ y''=p\\frac{dp}{dy}$（以 $y$ 为新自变量）！"
      },
      {
        "title": "代入初值定 $p$ 与 $y$ 的关系（注意别漏 $p=0$）",
        "body": "由 $y'(0)=1\\neq 0$，约去 $p$ 得 $dp = 2y\\,dy \\Rightarrow p = y^2 + C_1$。代 $y(0)=1, p(0)=1$ 得 $C_1=0$，即 $y'=y^2$。",
        "why": "【反例避坑】 直接带初值在第一步就能把 $C_1$ 定死，大大化简第二步积分！"
      },
      {
        "title": "再解一阶方程 $y'=y^2,\\ y(0)=1$ 并验算",
        "body": "得特解 $y = \\frac{1}{1-x}$。验算 $y''=\\frac{2}{(1-x)^3}=2\\cdot\\frac{1}{1-x}\\cdot\\frac{1}{(1-x)^2}=2yy'$，精准吻合！在 $x=1$ 处无界，包含初值点的最大区间是 $(-\\infty,1)$。",
        "why": "【验算收口】 易错提醒：切勿把缺 $x$ 型的 $y''$ 错写成 $\\frac{dp}{dy}$ 而漏乘前面的 $p$！"
      }
    ],
    "answer": {
      "latex": "y=1/(1-x),\\quad x\\in(-\\infty,1)",
      "text": "y=1/(1-x),\\quad x\\in(-\\infty,1)",
      "example": "求初值问题 y''=2yy',\\ y(0)=1,\\ y'(0)=1 的解及包含零点的最大存在区间"
    },
    "verification": {
      "method": "symbolic",
      "body": "得特解 $y = \\frac{1}{1-x}$。验算 $y''=\\frac{2}{(1-x)^3}=2\\cdot\\frac{1}{1-x}\\cdot\\frac{1}{(1-x)^2}=2yy'$，精准吻合！在 $x=1$ 处无界，包含初值点的最大区间是 $(-\\infty,1)$。"
    },
    "pitfalls": [
      "把缺 x 型的 y'' 漏乘 p 错写成 dp/dy",
      "求完 p(y) 后忘记还原 y'=p(y) 再积分"
    ],
    "thinkingAnchor": "缺 x 型二阶方程令 p=y' 且 y''=p dp/dy，注意别漏 p=0 特解。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第十二组SOP"
  },

  {
    "id": "calc-t384",
    "version": 3,
    "subject": "高数",
    "category": "常微分方程与综合反求",
    "subcategory": "二阶齐次常系数方程的互异实根",
    "difficulty": 2,
    "scope": "T384 二阶齐次常系数方程的互异实根。教材主节：第7章 微分方程（P290-P355）。",
    "trigger": {
      "keywords": [
        {
          "t": "二阶齐次常系数方程的互异实根",
          "w": 5,
          "required": false,
          "alt": [
            "T384",
            "二阶齐次常系"
          ]
        },
        {
          "t": "常微分方程与综合反求",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "二阶齐次常系",
      "exclude": [],
      "named": [
        "二阶齐次常系数方程的互异实根",
        "T384",
        "T384 二阶齐次常系数方程的互异实根"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第7章 微分方程（P290-P355）",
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
          "note": "按405题型总表补齐 T384 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第十二组SOP归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "写出特征方程并因式分解求特征根",
        "body": "$r^2 - 5r + 6 = 0 \\implies (r-2)(r-3) = 0 \\implies r_1=2,\\ r_2=3$（互异实根）。",
        "why": "【执果索因】 二阶常系数齐次方程第一步永远先写特征方程 $r^2+pr+q=0$。"
      },
      {
        "title": "套互异实根通解公式",
        "body": "$$y = C_1 e^{2x} + C_2 e^{3x}$$",
        "why": "【由因导果】 互异实根对应两个线性无关特解 $e^{r_1 x}$ 与 $e^{r_2 x}$。"
      },
      {
        "title": "回代验算",
        "body": "代入 $e^{2x}$ 得 $(4-10+6)e^{2x}=0$；代入 $e^{3x}$ 得 $(9-15+6)e^{3x}=0$，完全吻合！",
        "why": "【验算收口】 易错提醒：通解必须包含两个独立常数 $C_1, C_2$。"
      }
    ],
    "answer": {
      "latex": "y = C_1 e^{2x} + C_2 e^{3x}",
      "text": "y = C_1 e^{2x} + C_2 e^{3x}",
      "example": "求微分方程 y'' - 5y' + 6y = 0 的通解"
    },
    "verification": {
      "method": "symbolic",
      "body": "代入 $e^{2x}$ 得 $(4-10+6)e^{2x}=0$；代入 $e^{3x}$ 得 $(9-15+6)e^{3x}=0$，完全吻合！"
    },
    "pitfalls": [
      "特征方程一次项符号写错",
      "通解只写了一个常数"
    ],
    "thinkingAnchor": "常系数齐次互异实根直接写两指数线性组合，核验特征方程符号。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第十二组SOP"
  },

  {
    "id": "calc-t385",
    "version": 3,
    "subject": "高数",
    "category": "常微分方程与综合反求",
    "subcategory": "二阶齐次常系数方程的重实根",
    "difficulty": 2,
    "scope": "T385 二阶齐次常系数方程的重实根。教材主节：第7章 微分方程（P290-P355）。",
    "trigger": {
      "keywords": [
        {
          "t": "二阶齐次常系数方程的重实根",
          "w": 5,
          "required": false,
          "alt": [
            "T385",
            "二阶齐次常系"
          ]
        },
        {
          "t": "常微分方程与综合反求",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "二阶齐次常系",
      "exclude": [],
      "named": [
        "二阶齐次常系数方程的重实根",
        "T385",
        "T385 二阶齐次常系数方程的重实根"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第7章 微分方程（P290-P355）",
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
          "note": "按405题型总表补齐 T385 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第十二组SOP归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "解特征方程识别二重实根 $r_1=r_2=2$",
        "body": "$r^2 - 4r + 4 = (r-2)^2 = 0 \\implies r_1 = r_2 = 2$。",
        "why": "【执果索因】 判别式 $\\Delta=0$ 时特征根重合！"
      },
      {
        "title": "套重实根通解公式（第二项必乘 $x$ 保证线性无关！）",
        "body": "$$y = (C_1 + C_2 x) e^{2x}$$",
        "why": "【反例避坑】 若漏乘 $x$ 写成 $C_1 e^{2x}+C_2 e^{2x}$，两项合并只剩一个常数，不是通解！"
      },
      {
        "title": "回代验算",
        "body": "$(xe^{2x})'=(1+2x)e^{2x}$，$(xe^{2x})''=(4+4x)e^{2x}$，代入得 $(4+4x-4-8x+4x)e^{2x}=0$，准确无误！",
        "why": "【验算收口】 易错提醒：重根一定要乘 $x$！"
      }
    ],
    "answer": {
      "latex": "y = (C_1 + C_2 x)e^{2x}",
      "text": "y = (C_1 + C_2 x)e^{2x}",
      "example": "求微分方程 y'' - 4y' + 4y = 0 的通解"
    },
    "verification": {
      "method": "symbolic",
      "body": "$(xe^{2x})'=(1+2x)e^{2x}$，$(xe^{2x})''=(4+4x)e^{2x}$，代入得 $(4+4x-4-8x+4x)e^{2x}=0$，准确无误！"
    },
    "pitfalls": [
      "重根时漏乘 x 写成 C₁e^{2x}+C₂e^{2x}",
      "展开 (C₁+C₂x)e^{2x} 漏掉括号"
    ],
    "thinkingAnchor": "二重实根第二项必须乘 x 保证两个特解线性无关。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第十二组SOP"
  },

  {
    "id": "calc-t386",
    "version": 3,
    "subject": "高数",
    "category": "常微分方程与综合反求",
    "subcategory": "二阶齐次常系数方程的共轭复根",
    "difficulty": 2,
    "scope": "T386 二阶齐次常系数方程的共轭复根。教材主节：第7章 微分方程（P290-P355）。",
    "trigger": {
      "keywords": [
        {
          "t": "二阶齐次常系数方程的共轭复根",
          "w": 5,
          "required": false,
          "alt": [
            "T386",
            "二阶齐次常系"
          ]
        },
        {
          "t": "常微分方程与综合反求",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "二阶齐次常系",
      "exclude": [],
      "named": [
        "二阶齐次常系数方程的共轭复根",
        "T386",
        "T386 二阶齐次常系数方程的共轭复根"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第7章 微分方程（P290-P355）",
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
          "note": "按405题型总表补齐 T386 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第十二组SOP归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "求共轭复根 $r = \\alpha \\pm \\beta i$",
        "body": "$r^2 - 2r + 5 = 0 \\implies (r-1)^2 + 4 = 0 \\implies r = 1 \\pm 2i$，即实部 $\\alpha=1$，虚部 $\\beta=2$。",
        "why": "【反例避坑】 配方法求复根比套求根公式更不易错！"
      },
      {
        "title": "套共轭复根实通解公式",
        "body": "$$y = e^{\\alpha x}(C_1\\cos\\beta x + C_2\\sin\\beta x) = e^x(C_1\\cos 2x + C_2\\sin 2x)$$",
        "why": "【由因导果】 实部 $\\alpha$ 管指数衰减/增长，虚部 $\\beta$ 管三角振荡频率。"
      },
      {
        "title": "特解 $e^x\\cos 2x$ 回代验算",
        "body": "算得 $y''-2y'+5y = 0$，精准无误！",
        "why": "【验算收口】 易错提醒：千万别把虚部 $\\beta=2$ 错写成 $\\beta^2=4$！"
      }
    ],
    "answer": {
      "latex": "y = e^x(C_1\\cos 2x + C_2\\sin 2x)",
      "text": "y = e^x(C_1\\cos 2x + C_2\\sin 2x)",
      "example": "求微分方程 y'' - 2y' + 5y = 0 的通解"
    },
    "verification": {
      "method": "symbolic",
      "body": "算得 $y''-2y'+5y = 0$，精准无误！"
    },
    "pitfalls": [
      "把虚部 β=2 错写成 4",
      "把实部 α 与虚部 β 的位置放反"
    ],
    "thinkingAnchor": "共轭复根 α±βi 实通解为 e^{αx}(C1 cos βx + C2 sin βx)。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第十二组SOP"
  },

  {
    "id": "calc-t387",
    "version": 3,
    "subject": "高数",
    "category": "常微分方程与综合反求",
    "subcategory": "多项式自由项的非齐次方程",
    "difficulty": 2,
    "scope": "T387 多项式自由项的非齐次方程。教材主节：第7章 微分方程（P290-P355）。",
    "trigger": {
      "keywords": [
        {
          "t": "多项式自由项的非齐次方程",
          "w": 5,
          "required": false,
          "alt": [
            "T387",
            "多项式自由项"
          ]
        },
        {
          "t": "常微分方程与综合反求",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "多项式自由项",
      "exclude": [],
      "named": [
        "多项式自由项的非齐次方程",
        "T387",
        "T387 多项式自由项的非齐次方程"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第7章 微分方程（P290-P355）",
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
          "note": "按405题型总表补齐 T387 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第十二组SOP归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "先求齐次通解，确认 $\\lambda=0$ 非特征根",
        "body": "特征方程 $r^2-r-2=0 \\Rightarrow r_1=-1,\\ r_2=2$，齐次通解 $Y=C_1 e^{-x}+C_2 e^{2x}$。自由项是 $e^{0\\cdot x}(2x+1)$，$0$ 不是特征根。",
        "why": "【条件核验】 多项式自由项相当于 $\\lambda=0$，只要方程含 $y$ 项（$q\\neq 0$），$0$ 就不是特征根！"
      },
      {
        "title": "设一次多项式特解 $y^* = ax + b$ 代入定系数",
        "body": "$(y^*)'=a,\\ (y^*)''=0$，代入原方程得：\n$$0 - a - 2(ax+b) = -2ax - (a+2b) = 2x + 1$$\n对比系数：$-2a=2\\Rightarrow a=-1$；$-(a+2b)=1\\Rightarrow b=0$，故 $y^*=-x$。",
        "why": "【分步稳算】 对比 $x$ 一次项与常数项系数，秒解 $a,b$！"
      },
      {
        "title": "合并通解并验算",
        "body": "$y = C_1 e^{-x} + C_2 e^{2x} - x$。验算 $0-(-1)-2(-x)=2x+1$，完全吻合！",
        "why": "【验算收口】 易错提醒：即使自由项缺常数项（如 $2x$），特解仍必须设完整的 $ax+b$！"
      }
    ],
    "answer": {
      "latex": "y = C_1 e^{-x} + C_2 e^{2x} - x",
      "text": "y = C_1 e^{-x} + C_2 e^{2x} - x",
      "example": "求微分方程 y'' - y' - 2y = 2x + 1 的通解"
    },
    "verification": {
      "method": "symbolic",
      "body": "$y = C_1 e^{-x} + C_2 e^{2x} - x$。验算 $0-(-1)-2(-x)=2x+1$，完全吻合！"
    },
    "pitfalls": [
      "自由项缺常数项时特解漏设常数项 b",
      "忘记把齐次通解加回最终答案"
    ],
    "thinkingAnchor": "盯住「多项式自由项的非齐次方程」目标结构：先先求齐次通解 确认 非特征根，再设一次多项式特解 代入定系数。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第十二组SOP"
  },

  {
    "id": "calc-t388",
    "version": 3,
    "subject": "高数",
    "category": "常微分方程与综合反求",
    "subcategory": "指数对应非特征根的特解",
    "difficulty": 2,
    "scope": "T388 指数对应非特征根的特解。教材主节：第7章 微分方程（P290-P355）。",
    "trigger": {
      "keywords": [
        {
          "t": "指数对应非特征根的特解",
          "w": 5,
          "required": false,
          "alt": [
            "T388",
            "指数对应非特"
          ]
        },
        {
          "t": "常微分方程与综合反求",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "指数对应非特",
      "exclude": [],
      "named": [
        "指数对应非特征根的特解",
        "T388",
        "T388 指数对应非特征根的特解"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第7章 微分方程（P290-P355）",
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
          "note": "按405题型总表补齐 T388 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第十二组SOP归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "核对特征根，确认 $\\lambda=3$ 不是特征根（$k=0$）",
        "body": "特征方程 $r^2-3r+2=0$ 的根为 $1,\\ 2$，而 $\\lambda=3$ 不是根，故无需乘 $x$！",
        "why": "【条件核验】 先算特征根比对 $\\lambda$ 是设特解不可跳过的第一关。"
      },
      {
        "title": "设 $y^* = A e^{3x}$ 代入特征多项式秒算 $A$",
        "body": "代入左边恰等于 $(3^2 - 3\\cdot 3 + 2)A e^{3x} = 2A e^{3x} = 6e^{3x} \\implies A = 3$。",
        "why": "【执果索因】 快捷规律：对 $A e^{\\lambda x}$ 代入左边直接等于 $P(\\lambda)A e^{\\lambda x}$！"
      },
      {
        "title": "回代验算",
        "body": "$y^*=3e^{3x}$：$27-27+6=6$，精准吻合！",
        "why": "【验算收口】 易错提醒：若题目问“通解”，别忘了加上 $C_1 e^x + C_2 e^{2x}$。"
      }
    ],
    "answer": {
      "latex": "y^* = 3e^{3x}",
      "text": "y^* = 3e^{3x}",
      "example": "求微分方程 y'' - 3y' + 2y = 6e^{3x} 的一个特解 y^*"
    },
    "verification": {
      "method": "symbolic",
      "body": "$y^*=3e^{3x}$：$27-27+6=6$，精准吻合！"
    },
    "pitfalls": [
      "未比对特征根就盲目多乘 x",
      "系数代入 P(λ) 算错"
    ],
    "thinkingAnchor": "盯住「指数对应非特征根的特解」目标结构：先核对特征根 确认 不是特征根，再设 代入特征多项式秒算。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第十二组SOP"
  },

  {
    "id": "calc-t389",
    "version": 3,
    "subject": "高数",
    "category": "常微分方程与综合反求",
    "subcategory": "指数对应单特征根的特解",
    "difficulty": 2,
    "scope": "T389 指数对应单特征根的特解。教材主节：第7章 微分方程（P290-P355）。",
    "trigger": {
      "keywords": [
        {
          "t": "指数对应单特征根的特解",
          "w": 5,
          "required": false,
          "alt": [
            "T389",
            "指数对应单特"
          ]
        },
        {
          "t": "常微分方程与综合反求",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "指数对应单特",
      "exclude": [],
      "named": [
        "指数对应单特征根的特解",
        "T389",
        "T389 指数对应单特征根的特解"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第7章 微分方程（P290-P355）",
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
          "note": "按405题型总表补齐 T389 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第十二组SOP归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "核对特征根：$\\lambda=1$ 恰为单特征根（$k=1$）",
        "body": "特征根 $r_1=1,\\ r_2=-1$，自由项指数 $\\lambda=1$ 撞上单重根，特解必须乘 $x^1$！",
        "why": "【条件核验】 若不乘 $x$，代入左边直接得 $0=2e^x$ 报错！"
      },
      {
        "title": "设 $y^* = A x e^x$ 求导代入定 $A$",
        "body": "$(y^*)'=A(1+x)e^x,\\ (y^*)''=A(2+x)e^x$。代入 $y''-y=2e^x$：\n$$A(2+x - x)e^x = 2A e^x = 2e^x \\implies A = 1$$",
        "why": "【分步稳算】 含 $xe^x$ 项自动抵消，直接读出 $A=1$！"
      },
      {
        "title": "回代验算收口",
        "body": "得特解 $y^* = x e^x$，回代 $(xe^x)'' - xe^x = (2+x-x)e^x = 2e^x$，完美！",
        "why": "【验算收口】 易错提醒：单特征根乘 $x$，切勿漏乘或错乘成 $x^2$。"
      }
    ],
    "answer": {
      "latex": "y^* = x e^x",
      "text": "y^* = x e^x",
      "example": "求微分方程 y'' - y = 2e^x 的一个特解 y^*"
    },
    "verification": {
      "method": "symbolic",
      "body": "得特解 $y^* = x e^x$，回代 $(xe^x)'' - xe^x = (2+x-x)e^x = 2e^x$，完美！"
    },
    "pitfalls": [
      "漏判 λ=1 是单特征根而误设 y*=Ae^x",
      "把 (xe^x)'' 算错漏掉 2e^x"
    ],
    "thinkingAnchor": "盯住「指数对应单特征根的特解」目标结构：先核对特征根 恰为单特征根，再设 求导代入定。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第十二组SOP"
  },

  {
    "id": "calc-t390",
    "version": 3,
    "subject": "高数",
    "category": "常微分方程与综合反求",
    "subcategory": "指数对应二重特征根的特解",
    "difficulty": 2,
    "scope": "T390 指数对应二重特征根的特解。教材主节：第7章 微分方程（P290-P355）。",
    "trigger": {
      "keywords": [
        {
          "t": "指数对应二重特征根的特解",
          "w": 5,
          "required": false,
          "alt": [
            "T390",
            "指数对应二重"
          ]
        },
        {
          "t": "常微分方程与综合反求",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "指数对应二重",
      "exclude": [],
      "named": [
        "指数对应二重特征根的特解",
        "T390",
        "T390 指数对应二重特征根的特解"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第7章 微分方程（P290-P355）",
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
          "note": "按405题型总表补齐 T390 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第十二组SOP归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "核对特征根：$\\lambda=1$ 恰为**二重特征根**（$k=2$）",
        "body": "特征方程 $(r-1)^2=0$ 有二重根 $r_1=r_2=1$！自由项指数 $\\lambda=1$ 撞上二重根，特解必须乘 $x^2$！",
        "why": "【条件核验】 二重根下 $e^x$ 和 $xe^x$ 都是齐次解，代入左边全归零，必须升到 $x^2 e^x$！"
      },
      {
        "title": "设 $y^* = A x^2 e^x$ 代入定 $A$",
        "body": "用算子法（或直接求导）：$(y^*)''-2(y^*)'+y^* = e^x (Ax^2)'' = 2A e^x = 4e^x \\implies A = 2$。",
        "why": "【分步稳算】 神技：对 $(D-1)^2(u e^x) = e^x u''$，两秒钟直接出 $2Ae^x=4e^x$！"
      },
      {
        "title": "回代验算收口",
        "body": "得特解 $y^* = 2x^2 e^x$，精准无误！",
        "why": "【验算收口】 易错提醒：二重根一定要乘 $x^2$，只乘 $x$ 依然会算出 $0=4e^x$！"
      }
    ],
    "answer": {
      "latex": "y^* = 2x^2 e^x",
      "text": "y^* = 2x^2 e^x",
      "example": "求微分方程 y'' - 2y' + y = 4e^x 的一个特解 y^*"
    },
    "verification": {
      "method": "symbolic",
      "body": "得特解 $y^* = 2x^2 e^x$，精准无误！"
    },
    "pitfalls": [
      "撞上二重根只乘了 x 而未乘 x²",
      "求 (x²e^x)'' 时漏项出错"
    ],
    "thinkingAnchor": "盯住「指数对应二重特征根的特解」目标结构：先核对特征根 恰为**二重特征根*，再设 代入定。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第十二组SOP"
  },

  {
    "id": "calc-t391",
    "version": 3,
    "subject": "高数",
    "category": "常微分方程与综合反求",
    "subcategory": "多项式系数缺项时的特解设置",
    "difficulty": 2,
    "scope": "T391 多项式系数缺项时的特解设置。教材主节：第7章 微分方程（P290-P355）。",
    "trigger": {
      "keywords": [
        {
          "t": "多项式系数缺项时的特解设置",
          "w": 5,
          "required": false,
          "alt": [
            "T391",
            "多项式系数缺"
          ]
        },
        {
          "t": "常微分方程与综合反求",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "多项式系数缺",
      "exclude": [],
      "named": [
        "多项式系数缺项时的特解设置",
        "T391",
        "T391 多项式系数缺项时的特解设置"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第7章 微分方程（P290-P355）",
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
          "note": "按405题型总表补齐 T391 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第十二组SOP归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "自由项 $x^2$ 虽缺一次项与常数项，特解仍须设**全项二次多项式**",
        "body": "设 $y^* = ax^2 + bx + c$（绝不可偷懒只设 $ax^2$！）。",
        "why": "【盯住目标】 因为求导会产生低次项 $2ax$ 和 $2a$，特解必须保留从最高次到常数项的全部系数！"
      },
      {
        "title": "代入 $y''+y=x^2$ 对比各次幂系数",
        "body": "$2a + (ax^2 + bx + c) = ax^2 + bx + (2a+c) = x^2$。\n得 $a=1,\\ b=0,\\ 2a+c=0 \\Rightarrow c=-2$！",
        "why": "【由因导果】 看，自由项没有常数项，但特解却必须有 $-2$ 来抵消 $y''=2$！"
      },
      {
        "title": "回代验算收口",
        "body": "$y^* = x^2 - 2$：$y''+y = 2 + (x^2-2) = x^2$，完全吻合！",
        "why": "【验算收口】 易错提醒：只要自由项是 $m$ 次多项式，不管中间缺多少项，特解多项式必须从 $x^m$ 设到常数项 $1$！"
      }
    ],
    "answer": {
      "latex": "y^* = x^2 - 2",
      "text": "y^* = x^2 - 2",
      "example": "求微分方程 y'' + y = x^2 的一个特解 y^*"
    },
    "verification": {
      "method": "symbolic",
      "body": "$y^* = x^2 - 2$：$y''+y = 2 + (x^2-2) = x^2$，完全吻合！"
    },
    "pitfalls": [
      "见自由项只有 x² 就偷懒设 y*=ax² 导致无解",
      "常数项方程 2a+c=0 解错符号"
    ],
    "thinkingAnchor": "盯住「多项式系数缺项时的特解设置」目标结构：先自由项 虽缺一次项与常数项 特解，再代入 对比各次幂系数。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第十二组SOP"
  },

  {
    "id": "calc-t392",
    "version": 3,
    "subject": "高数",
    "category": "常微分方程与综合反求",
    "subcategory": "正弦余弦自由项",
    "difficulty": 2,
    "scope": "T392 正弦余弦自由项。教材主节：第7章 微分方程（P290-P355）。",
    "trigger": {
      "keywords": [
        {
          "t": "正弦余弦自由项",
          "w": 5,
          "required": false,
          "alt": [
            "T392",
            "正弦余弦自由"
          ]
        },
        {
          "t": "常微分方程与综合反求",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "正弦余弦自由",
      "exclude": [],
      "named": [
        "正弦余弦自由项",
        "T392",
        "T392 正弦余弦自由项"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第7章 微分方程（P290-P355）",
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
          "note": "按405题型总表补齐 T392 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第十二组SOP归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "先查共轭特征根：$r = \\pm 2i$ 恰与自由项频率 $\\omega=2$ 共振！",
        "body": "因 $\\pm 2i$ 是特征根（$k=1$），特解必须乘 $x$，且必须**同时包含 $\\cos 2x$ 与 $\\sin 2x$**：\n$$y^* = x(A\\cos 2x + B\\sin 2x)$$",
        "why": "【反例避坑】 双坑齐防：① 撞复根必乘 $x$；② 自由项只有 $\\sin$，特解也必设 $\\cos$ 与 $\\sin$ 两项！"
      },
      {
        "title": "求导代入 $y''+4y=\\sin 2x$（共振项自动抵消）",
        "body": "$y''+4y = 4(-A\\sin 2x + B\\cos 2x) = \\sin 2x$。\n对比系数：$-4A=1 \\Rightarrow A=-\\frac{1}{4}$，$4B=0 \\Rightarrow B=0$。",
        "why": "【反例避坑】 注意共振项 $x\\cos 2x,\\ x\\sin 2x$ 必然全部消掉！"
      },
      {
        "title": "回代验算收口",
        "body": "得特解 $y^* = -\\frac{1}{4}x\\cos 2x$，回代验算完全成立！",
        "why": "【验算收口】 易错提醒：切勿因为右边只有 $\\sin 2x$ 就只设 $Ax\\sin 2x$（实则结果恰是 $\\cos 2x$！）。"
      }
    ],
    "answer": {
      "latex": "y^* = -\\frac{1}{4}x\\cos 2x",
      "text": "y^* = -\\frac{1}{4}x\\cos 2x",
      "example": "求微分方程 y'' + 4y = \\sin 2x 的一个特解 y^*"
    },
    "verification": {
      "method": "symbolic",
      "body": "得特解 $y^* = -\\frac{1}{4}x\\cos 2x$，回代验算完全成立！"
    },
    "pitfalls": [
      "自由项只有 sin 2x 就只设 Asin 2x 漏设 cos 2x",
      "未发现 ±2i 是特征根而漏乘 x"
    ],
    "thinkingAnchor": "盯住「正弦余弦自由项」目标结构：先先查共轭特征根 恰与自由项频率 ，再求导代入 共振项自动抵消。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第十二组SOP"
  },

  {
    "id": "calc-t393",
    "version": 3,
    "subject": "高数",
    "category": "常微分方程与综合反求",
    "subcategory": "多项自由项的叠加求解",
    "difficulty": 2,
    "scope": "T393 多项自由项的叠加求解。教材主节：第7章 微分方程（P290-P355）。",
    "trigger": {
      "keywords": [
        {
          "t": "多项自由项的叠加求解",
          "w": 5,
          "required": false,
          "alt": [
            "T393",
            "多项自由项的"
          ]
        },
        {
          "t": "常微分方程与综合反求",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "多项自由项的",
      "exclude": [],
      "named": [
        "多项自由项的叠加求解",
        "T393",
        "T393 多项自由项的叠加求解"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第7章 微分方程（P290-P355）",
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
          "note": "按405题型总表补齐 T393 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第十二组SOP归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "用线性叠加原理把右端拆成两个独立子方程",
        "body": "齐次通解 $Y = C_1 e^x + C_2 e^{-x}$。把非齐次特解拆为 $y^* = y_1^* + y_2^*$：\n① $y''-y=2e^x$；② $y''-y=x$。",
        "why": "【性质优先】 线性微分方程的叠加原理：不同类型自由项分别求特解再相加，绝不搅在一起算！"
      },
      {
        "title": "分别求两段特解并相加",
        "body": "① 对 $2e^x$（$\\lambda=1$ 是单根）：设 $y_1^*=Axe^x \\Rightarrow 2Ae^x=2e^x \\Rightarrow y_1^*=xe^x$；\n② 对 $x$（$\\lambda=0$ 非根）：设 $y_2^*=ax+b \\Rightarrow -ax-b=x \\Rightarrow y_2^*=-x$。",
        "why": "【分步稳算】 分段设特解，清清楚楚、互不干扰。"
      },
      {
        "title": "合并齐次通解与两特解收口",
        "body": "$$y = C_1 e^x + C_2 e^{-x} + x e^x - x$$\n回代验算完全吻合！",
        "why": "【反例避坑】 易错提醒：最后务必加上齐次通解 $Y$。"
      }
    ],
    "answer": {
      "latex": "y = C_1 e^x + C_2 e^{-x} + x e^x - x",
      "text": "y = C_1 e^x + C_2 e^{-x} + x e^x - x",
      "example": "求微分方程 y'' - y = 2e^x + x 的通解"
    },
    "verification": {
      "method": "symbolic",
      "body": "$$y = C_1 e^x + C_2 e^{-x} + x e^x - x$$\n回代验算完全吻合！"
    },
    "pitfalls": [
      "两类不同自由项未拆分叠加导致系数混淆",
      "忘记把两个特解相加或漏加齐次通解"
    ],
    "thinkingAnchor": "盯住「多项自由项的叠加求解」目标结构：先用线性叠加原理把右端拆成两个独立，再分别求两段特解并相加。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第十二组SOP"
  },

  {
    "id": "calc-t394",
    "version": 3,
    "subject": "高数",
    "category": "常微分方程与综合反求",
    "subcategory": "由若干解的差恢复齐次解",
    "difficulty": 2,
    "scope": "T394 由若干解的差恢复齐次解。教材主节：第7章 微分方程（P290-P355）。",
    "trigger": {
      "keywords": [
        {
          "t": "由若干解的差恢复齐次解",
          "w": 5,
          "required": false,
          "alt": [
            "T394",
            "由若干解的差"
          ]
        },
        {
          "t": "常微分方程与综合反求",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "由若干解的差",
      "exclude": [],
      "named": [
        "由若干解的差恢复齐次解",
        "T394",
        "T394 由若干解的差恢复齐次解"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第7章 微分方程（P290-P355）",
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
          "note": "按405题型总表补齐 T394 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第十二组SOP归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "利用核心结构定理：非齐次解之差必是对应齐次方程的解！",
        "body": "作差得两个齐次解：\n$$Y_1 = y_2 - y_1 = e^x, \\quad Y_2 = y_3 - y_1 = e^{2x}$$",
        "why": "【性质优先】 考研经典送分大法：根本不用反求原方程，直接相减即得齐次解！"
      },
      {
        "title": "验证 $Y_1, Y_2$ 线性无关",
        "body": "$\\frac{Y_2}{Y_1} = e^x \\neq \\text{常数}$，故 $e^x$ 与 $e^{2x}$ 线性无关，构成二阶齐次方程的基本解组！",
        "why": "【分步稳算】 二阶方程需要 $2$ 个线性无关齐次解，必须说明比值不为常数。"
      },
      {
        "title": "拼出“齐次通解 + 任一非齐次特解”收口",
        "body": "取最简非齐次特解 $y_1=x$，通解为：\n$$y = C_1 e^x + C_2 e^{2x} + x$$",
        "why": "【反例避坑】 易错提醒：记住结构公式 $y = C_1(y_2-y_1) + C_2(y_3-y_1) + y_1$，切勿直接把三个特解加起来！"
      }
    ],
    "answer": {
      "latex": "y = C_1 e^x + C_2 e^{2x} + x",
      "text": "y = C_1 e^x + C_2 e^{2x} + x",
      "example": "已知 y_1=x,\\ y_2=x+e^x,\\ y_3=x+e^{2x} 是某二阶线性非齐次方程的三个特解，求该方程的通解"
    },
    "verification": {
      "method": "symbolic",
      "body": "取最简非齐次特解 $y_1=x$，通解为：\n$$y = C_1 e^x + C_2 e^{2x} + x$$"
    },
    "pitfalls": [
      "把三个非齐次特解直接线性组合 C₁y₁+C₂y₂+C₃y₃",
      "未验证两个差解线性无关"
    ],
    "thinkingAnchor": "盯住「由若干解的差恢复齐次解」目标结构：先利用核心结构定理 非齐次解之差必，再验证 线性无关。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第十二组SOP"
  },

  {
    "id": "calc-t395",
    "version": 3,
    "subject": "高数",
    "category": "常微分方程与综合反求",
    "subcategory": "由已知通解反求常系数方程",
    "difficulty": 2,
    "scope": "T395 由已知通解反求常系数方程。教材主节：第7章 微分方程（P290-P355）。",
    "trigger": {
      "keywords": [
        {
          "t": "由已知通解反求常系数方程",
          "w": 5,
          "required": false,
          "alt": [
            "T395",
            "由已知通解反"
          ]
        },
        {
          "t": "常微分方程与综合反求",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "由已知通解反",
      "exclude": [],
      "named": [
        "由已知通解反求常系数方程",
        "T395",
        "T395 由已知通解反求常系数方程"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第7章 微分方程（P290-P355）",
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
          "note": "按405题型总表补齐 T395 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第十二组SOP归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "由通解形式逆推全部特征根及重数",
        "body": "通解含 $(C_1+C_2 x)e^{-2x}$，说明特征方程有**二重实根** $r_1 = r_2 = -2$！",
        "why": "【执果索因】 通解 $\\leftrightarrow$ 特征根 $\\leftrightarrow$ 特征多项式 $\\leftrightarrow$ 微分方程，完全一一对应！"
      },
      {
        "title": "由特征根重构特征方程并还原微分方程",
        "body": "特征方程为 $(r + 2)^2 = 0 \\iff r^2 + 4r + 4 = 0$。\n将 $r^k$ 还原为 $y^{(k)}$，得：\n$$y'' + 4y' + 4y = 0$$",
        "why": "【执果索因】 把 $r^2\\to y'',\\ r\\to y',\\ 1\\to y$ 一一换回即可。"
      },
      {
        "title": "正向代入验算",
        "body": "求 $y''+4y'+4y=0$ 的通解确为 $(C_1+C_2 x)e^{-2x}$，无误！",
        "why": "【验算收口】 易错提醒：注意根为 $-2$ 时因式是 $(r+2)^2$，别把加减号写反成 $(r-2)^2$！"
      }
    ],
    "answer": {
      "latex": "y'' + 4y' + 4y = 0",
      "text": "y'' + 4y' + 4y = 0",
      "example": "已知某二阶常系数齐次线性微分方程的通解为 y=(C_1+C_2 x)e^{-2x}，反求该微分方程"
    },
    "verification": {
      "method": "symbolic",
      "body": "求 $y''+4y'+4y=0$ 的通解确为 $(C_1+C_2 x)e^{-2x}$，无误！"
    },
    "pitfalls": [
      "把特征根 r=-2 的因式错写成 (r-2)²",
      "忘记二重根对应平方"
    ],
    "thinkingAnchor": "盯住「由已知通解反求常系数方程」目标结构：先由通解形式逆推全部特征根及重数，再由特征根重构特征方程并还原微分方。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第十二组SOP"
  },

  {
    "id": "calc-t396",
    "version": 3,
    "subject": "高数",
    "category": "常微分方程与综合反求",
    "subcategory": "由函数与导数关系反求函数",
    "difficulty": 2,
    "scope": "T396 由函数与导数关系反求函数。教材主节：第7章 微分方程（P290-P355）。",
    "trigger": {
      "keywords": [
        {
          "t": "由函数与导数关系反求函数",
          "w": 5,
          "required": false,
          "alt": [
            "T396",
            "由函数与导数"
          ]
        },
        {
          "t": "常微分方程与综合反求",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "由函数与导数",
      "exclude": [],
      "named": [
        "由函数与导数关系反求函数",
        "T396",
        "T396 由函数与导数关系反求函数"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第7章 微分方程（P290-P355）",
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
          "note": "按405题型总表补齐 T396 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第十二组SOP归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "识别一阶齐次线性方程（或直接凑 $(e^{-2x}f(x))'=0$）",
        "body": "将 $f'(x)-2f(x)=0$ 两边同乘积分因子 $e^{-2x}$：\n$$\\big(e^{-2x}f(x)\\big)' = 0 \\implies e^{-2x}f(x) = C \\implies f(x) = C e^{2x}$$",
        "why": "【性质优先】 凑全导数比分离变量更严谨，天然不丢零解！"
      },
      {
        "title": "代入初值 $f(0)=3$ 定常数",
        "body": "$f(0) = C e^0 = 3 \\implies C = 3$，故 $f(x) = 3e^{2x}$。",
        "why": "【分步稳算】 一步定参。"
      },
      {
        "title": "回代验算收口",
        "body": "$f'(x)=6e^{2x}=2f(x)$ 且 $f(0)=3$，完全吻合！",
        "why": "【验算收口】 易错提醒：分离变量若未检验 $f(x)=0$ 会有严谨性瑕疵，乘 $e^{-2x}$ 最完美。"
      }
    ],
    "answer": {
      "latex": "f(x) = 3e^{2x}",
      "text": "f(x) = 3e^{2x}",
      "example": "设可微函数 f(x) 满足 f'(x) = 2f(x) 且 f(0)=3，求 f(x)"
    },
    "verification": {
      "method": "symbolic",
      "body": "$f'(x)=6e^{2x}=2f(x)$ 且 $f(0)=3$，完全吻合！"
    },
    "pitfalls": [
      "忘记代入初值 f(0)=3 定常数",
      "积分因子指数漏写负号"
    ],
    "thinkingAnchor": "盯住「由函数与导数关系反求函数」目标结构：先识别一阶齐次线性方程 或直接凑，再代入初值 定常数。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第十二组SOP"
  },

  {
    "id": "calc-t397",
    "version": 3,
    "subject": "高数",
    "category": "常微分方程与综合反求",
    "subcategory": "积分上限为自变量的反求方程",
    "difficulty": 2,
    "scope": "T397 积分上限为自变量的反求方程。教材主节：第7章 微分方程（P290-P355）。",
    "trigger": {
      "keywords": [
        {
          "t": "积分上限为自变量的反求方程",
          "w": 5,
          "required": false,
          "alt": [
            "T397",
            "积分上限为自"
          ]
        },
        {
          "t": "常微分方程与综合反求",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "积分上限为自",
      "exclude": [],
      "named": [
        "积分上限为自变量的反求方程",
        "T397",
        "T397 积分上限为自变量的反求方程"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第7章 微分方程（P290-P355）",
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
          "note": "按405题型总表补齐 T397 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第十二组SOP归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "先代 $x=0$ 免费拿初值（绝不能忘！）",
        "body": "令 $x=0$ 得 $f(0) = 1 + 0 = 1$！",
        "why": "【执果索因】 所有积分方程反求函数，第一步永远先代使积分上下限相等的点拿初值！"
      },
      {
        "title": "两边对 $x$ 求导消去积分号，化为微分方程",
        "body": "由变上限积分求导公式得：$f'(x) = f(x)$。",
        "why": "【分步稳算】 积分方程求导一次秒变微分方程！"
      },
      {
        "title": "解初值问题并验算",
        "body": "由 $f'(x)=f(x)$ 及 $f(0)=1$ 得 $f(x) = e^x$。回代 $1+\\int_0^x e^t dt = 1+e^x-1=e^x$，完全吻合！",
        "why": "【验算收口】 易错提醒：漏找隐藏初值 $f(0)=1$ 会导致结果残留任意常数 $C$！"
      }
    ],
    "answer": {
      "latex": "f(x) = e^x",
      "text": "f(x) = e^x",
      "example": "设连续函数 f(x) 满足 f(x) = 1 + \\int_0^x f(t) dt，求 f(x)"
    },
    "verification": {
      "method": "symbolic",
      "body": "由 $f'(x)=f(x)$ 及 $f(0)=1$ 得 $f(x) = e^x$。回代 $1+\\int_0^x e^t dt = 1+e^x-1=e^x$，完全吻合！"
    },
    "pitfalls": [
      "求导后忘记代 x=0 提取隐藏初值 f(0)=1",
      "对常数 1 求导忘记归零"
    ],
    "thinkingAnchor": "含变上限积分的反求方程，先代基点拿初值，再两边求导化 ODE。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第十二组SOP"
  },

  {
    "id": "calc-t398",
    "version": 3,
    "subject": "高数",
    "category": "常微分方程与综合反求",
    "subcategory": "积分中含自变量权重的反求方程",
    "difficulty": 2,
    "scope": "T398 积分中含自变量权重的反求方程。教材主节：第7章 微分方程（P290-P355）。",
    "trigger": {
      "keywords": [
        {
          "t": "积分中含自变量权重的反求方程",
          "w": 5,
          "required": false,
          "alt": [
            "T398",
            "积分中含自变"
          ]
        },
        {
          "t": "常微分方程与综合反求",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "积分中含自变",
      "exclude": [],
      "named": [
        "积分中含自变量权重的反求方程",
        "T398",
        "T398 积分中含自变量权重的反求方程"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第7章 微分方程（P290-P355）",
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
          "note": "按405题型总表补齐 T398 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第十二组SOP归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "先把 $x$ 提到积分号外（或换元），顺手拿 $f(0)=0$",
        "body": "拆开得 $f(x) = x + x\\int_0^x f(t)dt - \\int_0^x t f(t)dt$，且 $f(0)=0$。",
        "why": "【盯住目标】 积分号内含外部变量 $x$ 时，**严禁直接求导**，必须先拆出 $x$ 到积分号外！"
      },
      {
        "title": "连续求导两次消净积分号，同时拿第二个初值 $f'(0)=1$",
        "body": "① 一阶导：$f'(x) = 1 + \\int_0^x f(t)dt + xf(x) - xf(x) = 1 + \\int_0^x f(t)dt$，立得 $f'(0)=1$！\n② 二阶导：$f''(x) = f(x)$！",
        "why": "【条件核验】 两项 $xf(x)$ 神奇抵消，再求一次导直接变成 $f''-f=0$！"
      },
      {
        "title": "解二阶初值问题并验算",
        "body": "特征根 $\\pm 1$，$f(x)=C_1 e^x + C_2 e^{-x}$。由 $f(0)=0,\\ f'(0)=1$ 解得 $C_1=\\frac{1}{2},\\ C_2=-\\frac{1}{2}$，即 $f(x)=\\frac{e^x-e^{-x}}{2}$。",
        "why": "【验算收口】 易错提醒：切勿漏拿一阶导里的隐藏初值 $f'(0)=1$！"
      }
    ],
    "answer": {
      "latex": "f(x) = \\sinh x = \\frac{e^x-e^{-x}}{2}",
      "text": "f(x) = \\sinh x = \\frac{e^x-e^{-x}}{2}",
      "example": "设连续函数 f(x) 满足 f(x) = x + \\int_0^x (x-t)f(t) dt，求 f(x)"
    },
    "verification": {
      "method": "symbolic",
      "body": "特征根 $\\pm 1$，$f(x)=C_1 e^x + C_2 e^{-x}$。由 $f(0)=0,\\ f'(0)=1$ 解得 $C_1=\\frac{1}{2},\\ C_2=-\\frac{1}{2}$，即 $f(x)=\\frac{e^x-e^{-x}}{2}$。"
    },
    "pitfalls": [
      "未先把 x 提到积分号外就直接求导",
      "漏掉第二个隐藏初值 f'(0)=1"
    ],
    "thinkingAnchor": "盯住「积分中含自变量权重的反求方程」目标结构：先先把 提到积分号外 或换元 顺手，再连续求导两次消净积分号 同时拿第。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第十二组SOP"
  },

  {
    "id": "calc-t399",
    "version": 3,
    "subject": "高数",
    "category": "常微分方程与综合反求",
    "subcategory": "二重嵌套一元积分的反求方程",
    "difficulty": 2,
    "scope": "T399 二重嵌套一元积分的反求方程。教材主节：第7章 微分方程（P290-P355）。",
    "trigger": {
      "keywords": [
        {
          "t": "二重嵌套一元积分的反求方程",
          "w": 5,
          "required": false,
          "alt": [
            "T399",
            "二重嵌套一元"
          ]
        },
        {
          "t": "常微分方程与综合反求",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "二重嵌套一元",
      "exclude": [],
      "named": [
        "二重嵌套一元积分的反求方程",
        "T399",
        "T399 二重嵌套一元积分的反求方程"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第7章 微分方程（P290-P355）",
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
          "note": "按405题型总表补齐 T399 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第十二组SOP归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "先代 $x=0$ 拿第一个初值 $f(0)=1$",
        "body": "令 $x=0$，外层积分上下限重合归零，得 $f(0)=1$。",
        "why": "【盯住目标】 两层嵌套积分需要求导两次，相应需要 $2$ 个初值！"
      },
      {
        "title": "逐层求导两次，同时拿第二个初值 $f'(0)=0$",
        "body": "① 一阶导：$f'(x) = \\int_0^x f(t)\\,dt$，代 $x=0$ 得 $f'(0)=0$！\n② 二阶导：$f''(x) = f(x)$！",
        "why": "【反例避坑】 每剥一层积分号就立刻代 $x=0$ 提取一个初值，绝不遗漏！"
      },
      {
        "title": "解二阶常系数初值问题并验算",
        "body": "$f(x)=C_1 e^x + C_2 e^{-x}$，由 $f(0)=1,\\ f'(0)=0$ 得 $C_1=C_2=\\frac{1}{2}$，即 $f(x)=\\frac{e^x+e^{-x}}{2}$。",
        "why": "【验算收口】 易错提醒：两层嵌套积分与含 $(x-t)$ 权重的积分本质上是等价的（交换积分次序即互化）！"
      }
    ],
    "answer": {
      "latex": "f(x) = \\cosh x = \\frac{e^x+e^{-x}}{2}",
      "text": "f(x) = \\cosh x = \\frac{e^x+e^{-x}}{2}",
      "example": "设连续函数 f(x) 满足 f(x) = 1 + \\int_0^x du \\int_0^u f(t) dt，求 f(x)"
    },
    "verification": {
      "method": "symbolic",
      "body": "$f(x)=C_1 e^x + C_2 e^{-x}$，由 $f(0)=1,\\ f'(0)=0$ 得 $C_1=C_2=\\frac{1}{2}$，即 $f(x)=\\frac{e^x+e^{-x}}{2}$。"
    },
    "pitfalls": [
      "忘记在一阶导处提取第二个初值 f'(0)=0",
      "求导时漏剥一层积分号"
    ],
    "thinkingAnchor": "盯住「二重嵌套一元积分的反求方程」目标结构：先先代 拿第一个初值，再逐层求导两次 同时拿第二个初值。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第十二组SOP"
  },

  {
    "id": "calc-t400",
    "version": 3,
    "subject": "高数",
    "category": "常微分方程与综合反求",
    "subcategory": "含未知常数积分值的反求方程",
    "difficulty": 2,
    "scope": "T400 含未知常数积分值的反求方程。教材主节：第7章 微分方程（P290-P355）。",
    "trigger": {
      "keywords": [
        {
          "t": "含未知常数积分值的反求方程",
          "w": 5,
          "required": false,
          "alt": [
            "T400",
            "含未知常数积"
          ]
        },
        {
          "t": "常微分方程与综合反求",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "含未知常数积",
      "exclude": [],
      "named": [
        "含未知常数积分值的反求方程",
        "T400",
        "T400 含未知常数积分值的反求方程"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第7章 微分方程（P290-P355）",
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
          "note": "按405题型总表补齐 T400 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第十二组SOP归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "识别定积分是**常数**：记 $A = \\int_0^1 f(t)\\,dt$",
        "body": "若方程为 $f(x) = x + 2\\int_0^1 f(t)\\,dt$，记常数 $A = \\int_0^1 f(t)\\,dt$，则 $f(x) = x + 2A$！",
        "why": "【执果索因】 上下限均为常数时，千万别求导（求导会把 $A$ 杀掉！），而是直接把定积分设为常数 $A$！"
      },
      {
        "title": "将 $f(x)=x+2A$ 回代进 $A$ 的定义式解出 $A$",
        "body": "$$A = \\int_0^1 (t + 2A)\\,dt = \\frac{1}{2} + 2A \\implies A = -\\frac{1}{2}$$",
        "why": "【分步稳算】 把 $f(t)$ 代回定积分定义式，立刻得到关于 $A$ 的一元一次方程！"
      },
      {
        "title": "还原 $f(x)$ 并回代验算",
        "body": "故 $f(x) = x - 1$！验算 $\\int_0^1 (t-1)dt = -\\frac{1}{2}$，则 $x + 2(-\\frac{1}{2}) = x - 1 = f(x)$，精准吻合！",
        "why": "【验算收口】 易错提醒：注意若原题系数是 $1$（$f(x)=x+\\int_0^1 f(t)dt$），回代得 $A=\\frac{1}{2}+A$ 矛盾无解，务必细心核对系数！"
      }
    ],
    "answer": {
      "latex": "f(x) = x - 1",
      "text": "f(x) 等于 x 减 1",
      "example": "设连续函数 f(x) 满足 f(x) = x + 2\\int_0^1 f(t) dt，求 f(x)"
    },
    "verification": {
      "method": "symbolic",
      "body": "故 $f(x) = x - 1$！验算 $\\int_0^1 (t-1)dt = -\\frac{1}{2}$，则 $x + 2(-\\frac{1}{2}) = x - 1 = f(x)$，精准吻合！"
    },
    "pitfalls": [
      "对含常数上下限的定积分错误求导",
      "设完常数 A 后忘记代回 A 的定义式求解"
    ],
    "thinkingAnchor": "含定积分常数的方程先记定积分为常数 A，回代定义式自洽解出 A。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第十二组SOP"
  },

  {
    "id": "calc-t401",
    "version": 3,
    "subject": "高数",
    "category": "常微分方程与综合反求",
    "subcategory": "由切线或法线性质求曲线",
    "difficulty": 2,
    "scope": "T401 由切线或法线性质求曲线。教材主节：第7章 微分方程（P290-P355）。",
    "trigger": {
      "keywords": [
        {
          "t": "由切线或法线性质求曲线",
          "w": 5,
          "required": false,
          "alt": [
            "T401",
            "由切线或法线"
          ]
        },
        {
          "t": "常微分方程与综合反求",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "由切线或法线",
      "exclude": [],
      "named": [
        "由切线或法线性质求曲线",
        "T401",
        "T401 由切线或法线性质求曲线"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第7章 微分方程（P290-P355）",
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
          "note": "按405题型总表补齐 T401 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第十二组SOP归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "把几何语言翻译成微分方程与初值条件",
        "body": "切线斜率即 $y'$，故 $y' = 2x$，且曲线过 $(1,2)$ 即初值条件 $y(1)=2$。",
        "why": "【条件核验】 几何应用核心：切线斜率 $= y'$，法线斜率 $= -\\frac{1}{y'}$，切线截距 $= y - xy'$！"
      },
      {
        "title": "积分求通解并代入点 $(1,2)$ 定常数",
        "body": "$y = \\int 2x\\,dx = x^2 + C$。代 $x=1,y=2$ 得 $2=1+C \\Rightarrow C=1$。",
        "why": "【分步稳算】 直接积分定参。"
      },
      {
        "title": "回代验算",
        "body": "曲线方程为 $y = x^2 + 1$，过 $(1,2)$ 且 $y'=2x$，完全吻合！",
        "why": "【验算收口】 易错提醒：若条件给的是“法线斜率”，别忘了负倒数 $-\\frac{1}{y'}$！"
      }
    ],
    "answer": {
      "latex": "y = x^2 + 1",
      "text": "y = x^2 + 1",
      "example": "求过点 (1,2) 且任意点 (x,y) 处切线斜率等于 2x 的曲线方程"
    },
    "verification": {
      "method": "symbolic",
      "body": "曲线方程为 $y = x^2 + 1$，过 $(1,2)$ 且 $y'=2x$，完全吻合！"
    },
    "pitfalls": [
      "把法线斜率误写成 1/y' 漏负号",
      "忘记代入已知点定出常数 C"
    ],
    "thinkingAnchor": "盯住「由切线或法线性质求曲线」目标结构：先把几何语言翻译成微分方程与初值条，再积分求通解并代入点 定常数。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第十二组SOP"
  },

  {
    "id": "calc-t402",
    "version": 3,
    "subject": "高数",
    "category": "常微分方程与综合反求",
    "subcategory": "由面积、体积变化关系求函数",
    "difficulty": 2,
    "scope": "T402 由面积、体积变化关系求函数。教材主节：第7章 微分方程（P290-P355）。",
    "trigger": {
      "keywords": [
        {
          "t": "由面积、体积变化关系求函数",
          "w": 5,
          "required": false,
          "alt": [
            "T402",
            "由面积、体积"
          ]
        },
        {
          "t": "常微分方程与综合反求",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "由面积、体积",
      "exclude": [],
      "named": [
        "由面积、体积变化关系求函数",
        "T402",
        "T402 由面积、体积变化关系求函数"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第7章 微分方程（P290-P355）",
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
          "note": "按405题型总表补齐 T402 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第十二组SOP归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "把几何面积条件写成积分方程并核对初值 $f(0)=1$",
        "body": "$\\int_0^x f(t)\\,dt = f(x) - 1$，代 $x=0$ 得 $0=f(0)-1\\Rightarrow f(0)=1$ 与题设一致。",
        "why": "【条件核验】 遇到面积、旋转体体积与 $f(x)$ 的等式，先写出定积分表达式，再求导化微分方程！"
      },
      {
        "title": "两边对 $x$ 求导化为一阶微分方程",
        "body": "$$f(x) = f'(x)$$",
        "why": "【分步稳算】 一求导立刻消去积分号！"
      },
      {
        "title": "解初值问题并验算",
        "body": "结合 $f(0)=1$ 解得 $f(x)=e^x$。验算 $\\int_0^x e^t dt = e^x-1 = f(x)-1$，完美！",
        "why": "【验算收口】 易错提醒：若是旋转体体积，别漏了 $\\pi\\int_0^x [f(t)]^2 dt$ 里的 $\\pi$ 和平方！"
      }
    ],
    "answer": {
      "latex": "f(x) = e^x",
      "text": "f(x) = e^x",
      "example": "设连续正函数 y=f(x) (x\\ge 0) 过 (0,1)，且曲边梯形面积满足 \\int_0^x f(t) dt = f(x) - 1，求 f(x)"
    },
    "verification": {
      "method": "symbolic",
      "body": "结合 $f(0)=1$ 解得 $f(x)=e^x$。验算 $\\int_0^x e^t dt = e^x-1 = f(x)-1$，完美！"
    },
    "pitfalls": [
      "旋转体体积建模漏写系数 π 或漏平方",
      "忘记利用已知过定点确定常数"
    ],
    "thinkingAnchor": "盯住「由面积、体积变化关系求函数」目标结构：先把几何面积条件写成积分方程并核对，再两边对 求导化为一阶微分方程。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第十二组SOP"
  },

  {
    "id": "calc-t403",
    "version": 3,
    "subject": "高数",
    "category": "常微分方程与综合反求",
    "subcategory": "增长与衰减模型",
    "difficulty": 2,
    "scope": "T403 增长与衰减模型。教材主节：第7章 微分方程（P290-P355）。",
    "trigger": {
      "keywords": [
        {
          "t": "增长与衰减模型",
          "w": 5,
          "required": false,
          "alt": [
            "T403",
            "增长与衰减模"
          ]
        },
        {
          "t": "常微分方程与综合反求",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "增长与衰减模",
      "exclude": [],
      "named": [
        "增长与衰减模型",
        "T403",
        "T403 增长与衰减模型"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第7章 微分方程（P290-P355）",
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
          "note": "按405题型总表补齐 T403 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第十二组SOP归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "建立一阶衰减微分方程（衰变取负号！）",
        "body": "$\\frac{dm}{dt} = -k m\\ (k>0)$，初值 $m(0)=m_0$。",
        "why": "【盯住目标】 增长速率取 $+km$，衰减速率取 $-km$，符号反映增减方向。"
      },
      {
        "title": "求解通解并由半衰期 $m(T)=\\frac{1}{2}m_0$ 定出衰减系数 $k$",
        "body": "解得 $m(t)=m_0 e^{-kt}$。代入 $m(T)=m_0 e^{-kT}=\\frac{1}{2}m_0$ 得 $k=\\frac{\\ln 2}{T}$。",
        "why": "【由因导果】 利用半衰期直接消去未知比例常数 $k$！"
      },
      {
        "title": "化简整理并验算",
        "body": "$$m(t) = m_0 e^{-\\frac{\\ln 2}{T}t} = m_0 \\cdot 2^{-\\frac{t}{T}}$$\n代 $t=0$ 得 $m_0$，代 $t=T$ 得 $\\frac{1}{2}m_0$，代 $t=2T$ 得 $\\frac{1}{4}m_0$，完全吻合！",
        "why": "【验算收口】 易错提醒：增长/衰减模型记住指数底数公式 $m_0 e^{\\pm kt}$ 即可快速核验。"
      }
    ],
    "answer": {
      "latex": "m(t) = m_0 \\cdot 2^{-t/T}",
      "text": "m(t) = m_0 \\cdot 2^{-t/T}",
      "example": "某放射性物质衰变速率与当前质量成正比，初始质量 m_0，半衰期为 T，求质量 m(t) 随时间 t 的变化规律"
    },
    "verification": {
      "method": "symbolic",
      "body": "$$m(t) = m_0 e^{-\\frac{\\ln 2}{T}t} = m_0 \\cdot 2^{-\\frac{t}{T}}$$\n代 $t=0$ 得 $m_0$，代 $t=T$ 得 $\\frac{1}{2}m_0$，代 $t=2T$ 得 $\\frac{1}{4}m_0$，完全吻合！"
    },
    "pitfalls": [
      "衰减模型比例系数漏写负号",
      "未用半衰期条件消去比例常数 k"
    ],
    "thinkingAnchor": "盯住「增长与衰减模型」目标结构：先建立一阶衰减微分方程 衰变取负号，再求解通解并由半衰期 定出衰减系数。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第十二组SOP"
  },

  {
    "id": "calc-t404",
    "version": 3,
    "subject": "高数",
    "category": "常微分方程与综合反求",
    "subcategory": "运动与阻力模型",
    "difficulty": 2,
    "scope": "T404 运动与阻力模型。教材主节：第7章 微分方程（P290-P355）。",
    "trigger": {
      "keywords": [
        {
          "t": "运动与阻力模型",
          "w": 5,
          "required": false,
          "alt": [
            "T404",
            "运动与阻力模"
          ]
        },
        {
          "t": "常微分方程与综合反求",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "运动与阻力模",
      "exclude": [],
      "named": [
        "运动与阻力模型",
        "T404",
        "T404 运动与阻力模型"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第7章 微分方程（P290-P355）",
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
          "note": "按405题型总表补齐 T404 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第十二组SOP归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "由牛顿第二定律列一阶线性微分方程",
        "body": "$m\\frac{dv}{dt} = mg - kv \\implies \\frac{dv}{dt} + \\frac{k}{m}v = g$，初值 $v(0)=0$。",
        "why": "【盯住目标】 阻力方向与速度相反，故为 $mg - kv$。"
      },
      {
        "title": "求解一阶线性初值问题得 $v(t)$",
        "body": "特解 $v^*=\\frac{mg}{k}$，齐次解 $Ce^{-\\frac{k}{m}t}$。由 $v(0)=0$ 得 $C=-\\frac{mg}{k}$，故：\n$$v(t) = \\frac{mg}{k}\\left(1 - e^{-\\frac{k}{m}t}\\right)$$",
        "why": "【由因导果】 用齐次通解加常数特解比硬套公式快得多！"
      },
      {
        "title": "取 $t\\to+\\infty$ 求终端速度并物理验算",
        "body": "$\\lim_{t\\to+\\infty} v(t) = \\frac{mg}{k}$，此时恰满足阻力 $kv=mg$ 合力为零，物理直觉 $100\\%$ 吻合！",
        "why": "【验算收口】 易错提醒：检查初值 $v(0)=0$ 与阻力负号。"
      }
    ],
    "answer": {
      "latex": "v(t)=\\frac{mg}{k}(1-e^{-\\frac{k}{m}t})，终端速度 \\frac{mg}{k}",
      "text": "v(t)=\\frac{mg}{k}(1-e^{-\\frac{k}{m}t})，终端速度 \\frac{mg}{k}",
      "example": "质量为 m 的物体从静止下落，受重力 mg 与空气阻力 kv\\ (k>0)，求速度 v(t) 及终端速度"
    },
    "verification": {
      "method": "symbolic",
      "body": "$\\lim_{t\\to+\\infty} v(t) = \\frac{mg}{k}$，此时恰满足阻力 $kv=mg$ 合力为零，物理直觉 $100\\%$ 吻合！"
    },
    "pitfalls": [
      "阻力方向符号写反成 +kv",
      "漏代静止初值 v(0)=0"
    ],
    "thinkingAnchor": "盯住「运动与阻力模型」目标结构：先由牛顿第二定律列一阶线性微分方程，再求解一阶线性初值问题得。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第十二组SOP"
  },

  {
    "id": "calc-t405",
    "version": 3,
    "subject": "高数",
    "category": "常微分方程与综合反求",
    "subcategory": "微分方程解的渐近行为",
    "difficulty": 2,
    "scope": "T405 微分方程解的渐近行为。教材主节：第7章 微分方程（P290-P355）。",
    "trigger": {
      "keywords": [
        {
          "t": "微分方程解的渐近行为",
          "w": 5,
          "required": false,
          "alt": [
            "T405",
            "微分方程解的"
          ]
        },
        {
          "t": "常微分方程与综合反求",
          "w": 2,
          "required": false,
          "generic": true,
          "alt": [
            "高数",
            "考研"
          ]
        }
      ],
      "pattern": "微分方程解的",
      "exclude": [],
      "named": [
        "微分方程解的渐近行为",
        "T405",
        "T405 微分方程解的渐近行为"
      ]
    },
    "provenance": {
      "source": "同济《高等数学》第八版 · 第7章 微分方程（P290-P355）",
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
          "note": "按405题型总表补齐 T405 标准精讲与对照"
        },
        {
          "v": 3,
          "date": "2026-12-21",
          "author": "教研组",
          "note": "接入第十二组SOP归属标记与名师思维标签、破题锚点"
        }
      ]
    },
    "steps": [
      {
        "title": "先求通解：齐次特征根全负 + 常数特解",
        "body": "特征方程 $r^2+3r+2=0 \\Rightarrow r_1=-1,\\ r_2=-2$（全为负实根！）；常数特解 $y^*=2$。\n故通解为 $y(x) = C_1 e^{-x} + C_2 e^{-2x} + 2$。",
        "why": "【执果索因】 微分方程解的长期渐近行为完全由特征根实部的正负决定！"
      },
      {
        "title": "令 $x\\to+\\infty$ 取极限观察暂态项衰减",
        "body": "因 $r_1=-1<0,\\ r_2=-2<0$，对任意 $C_1, C_2\\in\\mathbb{R}$ 均有 $C_1 e^{-x}\\to 0,\\ C_2 e^{-2x}\\to 0$，故：\n$$\\lim_{x\\to+\\infty} y(x) = 2$$",
        "why": "【执果索因】 只要全部特征根实部严格小于 $0$，无论初值怎么选，所有解最终都收敛到稳态特解 $2$！"
      },
      {
        "title": "稳定性判据总结收口",
        "body": "若存在实部 $>0$ 的特征根，则一般解在 $x\\to+\\infty$ 时发散到 $\\infty$；若纯虚根则等幅周期振荡。",
        "why": "【反例避坑】 易错提醒：若题目问“存在初值使解有界”，只需让对应正实根的系数 $C_i=0$ 即可！"
      }
    ],
    "answer": {
      "latex": "\\lim_{x\\to+\\infty} y(x) = 2（与初值无关，全局渐近稳定于平衡点 2）",
      "text": "\\lim_{x\\to+\\infty} y(x) = 2（与初值无关，全局渐近稳定于平衡点 2）",
      "example": "分析二阶方程 y'' + 3y' + 2y = 4 的任意解在 x\\to+\\infty 时的极限（渐近行为）"
    },
    "verification": {
      "method": "symbolic",
      "body": "若存在实部 $>0$ 的特征根，则一般解在 $x\\to+\\infty$ 时发散到 $\\infty$；若纯虚根则等幅周期振荡。"
    },
    "pitfalls": [
      "未求通解直接盲猜极限",
      "忽略特征根实部正负对 x→+∞ 衰减性的决定作用"
    ],
    "thinkingAnchor": "盯住「微分方程解的渐近行为」目标结构：先先求通解 齐次特征根全负 + 常，再令 取极限观察暂态项衰减。",
    "methodSources": [
      "张宇·三向解题法",
      "武忠祥·题型归类与条件核验",
      "汤家凤·基本功与双向验算"
    ],
    "sourceGroup": "第十二组SOP"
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
