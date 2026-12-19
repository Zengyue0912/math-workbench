/**
 * 经典题 · 目录与署名
 *
 * ⚠ 构建产物，请勿直接编辑。
 *   数据源：data/problems/*.json
 *   重建：node scripts/build-sops.mjs
 *
 * 生成时间：2026-12-19T09:32:29.000Z
 * 条目数：186
 *
 * 署名说明：姓名为演示用示例数据，接入真实教研团队时替换即可。
 */

const CLASSIC_PROBLEMS = [

  {
    "id": "p-1inf-power",
    "sopId": "calc-1inf-power",
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "1 的无穷次方型",
    "question": "\\lim_{x\\to 0}(1+2x)^{\\frac{1}{x}}",
    "answer": "e^{2}",
    "source": "同济《高等数学》第八版 上册 · 习题 1-6 第 2(2) 题",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "taught": "2026-11-28",
    "bareGaps": [
      "换元 t=2x 很漂亮，但没解释为什么想到换元",
      "做了取对数验证（这点做得对），但没有易错点",
      "没提醒漏乘指数上的 2 是最常见的错"
    ],
    "bare": null
  },

  {
    "id": "p-area-plane",
    "sopId": "calc-area-plane",
    "subject": "高数",
    "category": "定积分几何与物理应用",
    "subcategory": "平面图形面积",
    "question": "求由抛物线 y^2=2x 与直线 y=x-4 所围成的平面图形的面积",
    "answer": "18",
    "source": "同济《高等数学》第八版 · 第6章第2节 平面图形的面积（P275-P279） · 平面图形面积校准母题",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 2,
    "taught": "2026-12-19",
    "finalized": "2026-12-19",
    "finalizedAt": "2026-12-19",
    "title": "平面图形面积 · 典型母题",
    "bareGaps": [
      "硬选 x 作积分变量忘记在 x=2 处拆段导致少算左侧半圆弓形",
      "左边界减右边界算反得出负面积"
    ],
    "bare": {
      "content": "**【解析】**\n\n联立得交点 $y=-2, 4$，积分计算面积：\n\n$$S = \\int_{-2}^4 \\left(y+4-\\frac{y^2}{2}\\right)dy = 18$$\n\n**【答案】**\n\n$18$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "硬选 x 作积分变量忘记在 x=2 处拆段导致少算左侧半圆弓形",
        "左边界减右边界算反得出负面积"
      ]
    }
  },

  {
    "id": "p-cont-prop",
    "sopId": "calc-cont-prop",
    "subject": "高数",
    "category": "函数、连续与间断",
    "subcategory": "连续函数的性质",
    "question": "设 f(x) 在 [0,1] 上连续，且 f(0)=0,\\ f(1)=1，证明存在 \\xi\\in(0,1) 使 f(\\xi)=1-\\xi",
    "answer": "存在 \\xi\\in(0,1) 使 f(\\xi)=1-\\xi",
    "source": "同济《高等数学》第八版 · 第1章第10节 闭区间上连续函数的性质（P64-P67） · 连续函数的性质校准母题",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 2,
    "taught": "2026-12-19",
    "finalized": "2026-12-19",
    "finalizedAt": "2026-12-19",
    "title": "连续函数的性质 · 典型母题",
    "bareGaps": [
      "未声明辅助函数在闭区间 [0,1] 上连续就直接套零点定理",
      "漏检端点函数值严格异号，或错写成开区间连续"
    ],
    "bare": {
      "content": "**【解析】**\n\n构造 $F(x)=f(x)+x-1$。\n\n因为 $F(0)=-1<0$，$F(1)=1>0$，由零点定理知存在 $\\xi\\in(0,1)$ 使 $F(\\xi)=0$，即 $f(\\xi)=1-\\xi$。\n\n**【答案】**\n\n证毕",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "未声明辅助函数在闭区间 [0,1] 上连续就直接套零点定理",
        "漏检端点函数值严格异号，或错写成开区间连续"
      ]
    }
  },

  {
    "id": "p-deriv-chain",
    "sopId": "calc-deriv-chain",
    "subject": "高数",
    "category": "一元导数、微分与高阶求导",
    "subcategory": "复合函数求导",
    "question": "设 y=\\ln(x+\\sqrt{1+x^2})，求 y'",
    "answer": "\\frac{1}{\\sqrt{1+x^2}}",
    "source": "同济《高等数学》第八版 · 第2章第2节 复合函数的求导法则（P87-P90） · 复合函数求导校准母题",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 2,
    "taught": "2026-12-19",
    "finalized": "2026-12-19",
    "finalizedAt": "2026-12-19",
    "title": "复合函数求导 · 典型母题",
    "bareGaps": [
      "对根号内层 1+x^2 忘记乘以内层导数 2x",
      "未通分约简，留下冗长繁分式"
    ],
    "bare": {
      "content": "**【解析】**\n\n利用链式法则：\n\n$$y' = \\frac{1}{x+\\sqrt{1+x^2}}\\left(1+\\frac{x}{\\sqrt{1+x^2}}\\right) = \\frac{1}{\\sqrt{1+x^2}}$$\n\n**【答案】**\n\n$\\frac{1}{\\sqrt{1+x^2}}$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "对根号内层 1+x^2 忘记乘以内层导数 2x",
        "未通分约简，留下冗长繁分式"
      ]
    }
  },

  {
    "id": "p-deriv-higher",
    "sopId": "calc-deriv-higher",
    "subject": "高数",
    "category": "一元导数、微分与高阶求导",
    "subcategory": "高阶导数",
    "question": "设 y=x^2 e^{2x}，求 n 阶导数 y^{(n)}",
    "answer": "2^{n-2}e^{2x}[4x^2+4nx+n(n-1)]",
    "source": "同济《高等数学》第八版 · 第2章第3节 高阶导数与莱布尼茨公式（P94-P97） · 高阶导数校准母题",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 2,
    "taught": "2026-12-19",
    "finalized": "2026-12-19",
    "finalizedAt": "2026-12-19",
    "title": "高阶导数 · 典型母题",
    "bareGaps": [
      "把多项式与指数函数顺序设反导致展开无法截断",
      "漏写组合数系数 C_n^1、C_n^2 或漏乘 (e^{2x})^{(k)} 的 2^k"
    ],
    "bare": {
      "content": "**【解析】**\n\n由莱布尼茨公式：\n\n$$y^{(n)} = 2^n x^2 e^{2x} + 2n\\cdot 2^{n-1} x e^{2x} + n(n-1)2^{n-2} e^{2x}$$\n\n**【答案】**\n\n$2^{n-2}e^{2x}(4x^2+4nx+n(n-1))$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "把多项式与指数函数顺序设反导致展开无法截断",
        "漏写组合数系数 C_n^1、C_n^2 或漏乘 (e^{2x})^{(k)} 的 2^k"
      ]
    }
  },

  {
    "id": "p-discont-type",
    "sopId": "calc-discont-type",
    "subject": "高数",
    "category": "函数、连续与间断",
    "subcategory": "间断点的分类",
    "question": "求函数 f(x)=\\frac{e^{\\frac{1}{x-1}}\\ln|1+x|}{(e^x-1)(x-2)} 的间断点并判定其类型",
    "answer": "x=0 为可去间断点；x=-1,\\ 1,\\ 2 为无穷间断点",
    "source": "同济《高等数学》第八版 · 第1章第8节 函数的连续性与间断点（P54-P58） · 间断点的分类校准母题",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 2,
    "taught": "2026-12-19",
    "finalized": "2026-12-19",
    "finalizedAt": "2026-12-19",
    "title": "间断点的分类 · 典型母题",
    "bareGaps": [
      "漏找对数真数为 0 的点 x=-1 或指数分母零点 x=1",
      "把单侧极限为 ∞、另一侧为 0 的 x=1 误判为跳跃间断点"
    ],
    "bare": {
      "content": "**【解析】**\n\n由分母为零得间断点 $x=0, 1, 2$。\n\n$x\\to 0$ 时极限为 $-\\frac{1}{2e}$，为可去间断点；$x=1, 2$ 时极限为无穷，为无穷间断点。\n\n**【答案】**\n\n$x=0$ 可去，$x=1, 2$ 无穷间断点",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "漏找对数真数为 0 的点 x=-1 或指数分母零点 x=1",
        "把单侧极限为 ∞、另一侧为 0 的 x=1 误判为跳跃间断点"
      ]
    }
  },

  {
    "id": "p-double-polar",
    "sopId": "calc-double-polar",
    "subject": "高数",
    "category": "二重积分",
    "subcategory": "极坐标计算",
    "question": "计算二重积分 \\iint_D e^{-(x^2+y^2)}\\,dxdy，其中 D=\\{(x,y)\\mid x^2+y^2\\le R^2\\}",
    "answer": "\\pi(1-e^{-R^2})",
    "source": "同济《高等数学》第八版 · 第10章第2节 利用极坐标计算二重积分（P148-P153） · 极坐标计算校准母题",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 2,
    "taught": "2026-12-19",
    "finalized": "2026-12-19",
    "finalizedAt": "2026-12-19",
    "title": "极坐标计算 · 典型母题",
    "bareGaps": [
      "极坐标变换时漏乘雅可比面积微元因子 r",
      "凑微分 -1/2 d(e^{-r^2}) 时丢失负号导致算成 π(e^{-R^2}-1)<0"
    ],
    "bare": {
      "content": "**【解析】**\n\n化为极坐标：\n\n$$\\int_0^{2\\pi} d\\theta \\int_0^R e^{-r^2} r\\,dr = 2\\pi\\left[-\\frac{1}{2}e^{-r^2}\\right]_0^R = \\pi(1-e^{-R^2})$$\n\n**【答案】**\n\n$\\pi(1-e^{-R^2})$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "极坐标变换时漏乘雅可比面积微元因子 r",
        "凑微分 -1/2 d(e^{-r^2}) 时丢失负号导致算成 π(e^{-R^2}-1)<0"
      ]
    }
  },

  {
    "id": "p-double-rect",
    "sopId": "calc-double-rect",
    "subject": "高数",
    "category": "二重积分",
    "subcategory": "直角坐标计算",
    "question": "计算二重积分 \\iint_D xy\\,dxdy，其中 D 由抛物线 y=x^2 与直线 y=x 围成",
    "answer": "\\frac{1}{24}",
    "source": "同济《高等数学》第八版 · 第10章第2节 二重积分的计算法（P141-P147） · 直角坐标计算校准母题",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 2,
    "taught": "2026-12-19",
    "finalized": "2026-12-19",
    "finalizedAt": "2026-12-19",
    "title": "直角坐标计算 · 典型母题",
    "bareGaps": [
      "在 (0,1) 上误把 y=x^2 当上界、y=x 当下界导致算成负值",
      "外层积分限错误写成含变量的函数而非常数"
    ],
    "bare": {
      "content": "**【解析】**\n\n交点为 $(0,0)$ 和 $(1,1)$，化为累次积分：\n\n$$\\int_0^1 dx\\int_{x^2}^x xy\\,dy = \\frac{1}{2}\\int_0^1 (x^3-x^5)\\,dx = \\frac{1}{24}$$\n\n**【答案】**\n\n$\\frac{1}{24}$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "在 (0,1) 上误把 y=x^2 当上界、y=x 当下界导致算成负值",
        "外层积分限错误写成含变量的函数而非常数"
      ]
    }
  },

  {
    "id": "p-equiv-infinitesimal",
    "sopId": "calc-equiv-infinitesimal",
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "等价无穷小替换",
    "question": "\\lim_{x\\to 0}\\frac{(e^{x^2}-1)\\sin 2x}{\\ln(1+x^3)}",
    "answer": "2",
    "source": "同济《高等数学》第八版 · 第1章第7节 无穷小的比较（P50-P53） · 等价无穷小替换校准母题",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 2,
    "taught": "2026-12-19",
    "finalized": "2026-12-19",
    "finalizedAt": "2026-12-19",
    "title": "等价无穷小替换 · 典型母题",
    "bareGaps": [
      "在加减相消项中盲目使用一阶等价无穷小替换",
      "忘记核对内层变量确实趋于 0（如 x→1 时误用 sin x ~ x）"
    ],
    "bare": {
      "content": "**【解析】**\n\n因为 $e^{x^2}-1\\sim x^2$，$\\sin 2x\\sim 2x$，$\\ln(1+x^3)\\sim x^3$，所以：\n\n$$\\lim_{x\\to 0}\\frac{x^2\\cdot 2x}{x^3} = 2$$\n\n**【答案】**\n\n$2$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "在加减相消项中盲目使用一阶等价无穷小替换",
        "忘记核对内层变量确实趋于 0（如 x→1 时误用 sin x ~ x）"
      ]
    }
  },

  {
    "id": "p-global-maxmin",
    "sopId": "calc-global-maxmin",
    "subject": "高数",
    "category": "导数应用与含参讨论",
    "subcategory": "最值问题",
    "question": "求函数 f(x)=x^3-3x^2+1 在闭区间 [-1,4] 上的最大值与最小值",
    "answer": "最大值 17，最小值 -3",
    "source": "同济《高等数学》第八版 · 第3章第5节 函数的最大值最小值（P152-P156） · 最值问题校准母题",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 2,
    "taught": "2026-12-19",
    "finalized": "2026-12-19",
    "finalizedAt": "2026-12-19",
    "title": "最值问题 · 典型母题",
    "bareGaps": [
      "把局部极大值 f(0)=1 误当成最大值，漏算闭区间端点 f(4)=17",
      "漏写最小值同时在 x=-1 和 x=2 两处取到"
    ],
    "bare": {
      "content": "**【解析】**\n\n令 $f'(x)=3x^2-6x=0$ 得 $x=0, 2$。\n\n$f(0)=1$，$f(2)=-3$，所以最大值为 $1$，最小值为 $-3$。\n\n**【答案】**\n\n最大值 $1$，最小值 $-3$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "把局部极大值 f(0)=1 误当成最大值，漏算闭区间端点 f(4)=17",
        "漏写最小值同时在 x=-1 和 x=2 两处取到"
      ]
    }
  },

  {
    "id": "p-imp-g11-108",
    "sopId": "calc-imp-g11-108",
    "subject": "高数",
    "category": "二重积分",
    "subcategory": "圆域积分",
    "question": "计算二重积分 $\\iint\\limits_D \\sqrt{x^2+y^2}\\,d\\sigma$，其中 $D=\\{(x,y)\\mid x^2+y^2\\le 4\\}$",
    "answer": "\\dfrac{16\\pi}{3}",
    "source": "同济高数精调题库 · 圆域积分",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "圆域积分 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g11-109",
    "sopId": "calc-imp-g11-109",
    "subject": "高数",
    "category": "二重积分",
    "subcategory": "扇形与花瓣",
    "question": "计算二重积分 $\\iint\\limits_D (x^2+y^2)\\,d\\sigma$，其中 $D$ 由极坐标 $0\\le r\\le 2\\cos\\theta,\\,-\\dfrac{\\pi}{4}\\le\\theta\\le\\dfrac{\\pi}{4}$ 围成",
    "answer": "\\dfrac{3\\pi}{4}+2",
    "source": "同济高数精调题库 · 扇形与花瓣",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "扇形与花瓣 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g11-110",
    "sopId": "calc-imp-g11-110",
    "subject": "高数",
    "category": "二重积分",
    "subcategory": "直线与圆共同围域",
    "question": "计算二重积分 $\\iint\\limits_D x\\,d\\sigma$，其中 $D$ 由圆 $x^2+y^2=2x$ 与直线 $y=x$ 在第一象限围成（$y\\le x$ 部分）",
    "answer": "\\dfrac{\\pi}{4}+\\dfrac{2}{3}",
    "source": "同济高数精调题库 · 直线与圆共同围域",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "直线与圆共同围域 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g11-111",
    "sopId": "calc-imp-g11-111",
    "subject": "高数",
    "category": "二重积分",
    "subcategory": "直角与极坐标累次式互化",
    "question": "将直角坐标累次积分 $\\int_0^1 dx\\int_0^{\\sqrt{1-x^2}}f(x^2+y^2)\\,dy$ 化为极坐标累次积分",
    "answer": "\\int_0^{\\frac{\\pi}{2}}d\\theta\\int_0^1 f(r^2)\\,r\\,dr",
    "source": "同济高数精调题库 · 直角与极坐标累次式互化",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "直角与极坐标累次式互化 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g11-112",
    "sopId": "calc-imp-g11-112",
    "subject": "高数",
    "category": "二重积分",
    "subcategory": "简单平面换元",
    "question": "计算二重积分 $\\iint\\limits_D (x+y)\\,d\\sigma$，其中 $D$ 由直线 $x+y=1,\\,x+y=2,\\,x-y=0,\\,x-y=1$ 围成",
    "answer": "\\dfrac{3}{4}",
    "source": "同济高数精调题库 · 简单平面换元",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "简单平面换元 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g11-113",
    "sopId": "calc-imp-g11-113",
    "subject": "高数",
    "category": "二重积分",
    "subcategory": "重积分的估值与大小排序",
    "question": "比较 $I_1=\\iint\\limits_D (x+y)\\,d\\sigma$ 与 $I_2=\\iint\\limits_D (x+y)^2\\,d\\sigma$ 的大小，其中 $D=\\{(x,y)\\mid 0\\le x\\le \\frac{1}{2},\\,0\\le y\\le \\frac{1}{2}\\}$",
    "answer": "I_1 > I_2",
    "source": "同济高数精调题库 · 重积分的估值与大小排序",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "重积分的估值与大小排序 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g11-114",
    "sopId": "calc-imp-g11-114",
    "subject": "高数",
    "category": "二重积分",
    "subcategory": "二重积分定义求极限",
    "question": "利用二重积分定义求极限 $\\lim\\limits_{n\\to\\infty}\\dfrac{1}{n^2}\\sum\\limits_{i=1}^{n}\\sum\\limits_{j=1}^{n}\\dfrac{i+j}{n}$",
    "answer": "1",
    "source": "同济高数精调题库 · 二重积分定义求极限",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "二重积分定义求极限 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g11-115",
    "sopId": "calc-imp-g11-115",
    "subject": "高数",
    "category": "二重积分",
    "subcategory": "参数改变两边界交点",
    "question": "设 $a>0$，计算 $I(a)=\\iint\\limits_D 1\\,d\\sigma$，其中 $D$ 由 $y=x^2$ 与 $y=ax$ 围成",
    "answer": "\\dfrac{a^3}{6}",
    "source": "同济高数精调题库 · 参数改变两边界交点",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "参数改变两边界交点 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g11-116",
    "sopId": "calc-imp-g11-116",
    "subject": "高数",
    "category": "二重积分",
    "subcategory": "参数决定区域是否为空的积分",
    "question": "设 $D_a=\\{(x,y)\\mid x^2+y^2\\le 1,\\,x+y\\ge a\\}$，确定使 $D_a$ 非空（面积大于 $0$）的参数 $a$ 的范围",
    "answer": "a<\\sqrt{2}",
    "source": "同济高数精调题库 · 参数决定区域是否为空的积分",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "参数决定区域是否为空的积分 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g11-117",
    "sopId": "calc-imp-g11-117",
    "subject": "高数",
    "category": "二重积分",
    "subcategory": "参数改变绝对值零线位置的积分",
    "question": "设 $0<a<1$，计算 $\\iint\\limits_{[0,1]^2}|x-a|\\,dx\\,dy$",
    "answer": "a^2-a+\\dfrac{1}{2}",
    "source": "同济高数精调题库 · 参数改变绝对值零线位置的积分",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "参数改变绝对值零线位置的积分 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g11-118",
    "sopId": "calc-imp-g11-118",
    "subject": "高数",
    "category": "二重积分",
    "subcategory": "含绝对值的二重积分",
    "question": "计算二重积分 $\\iint\\limits_D |x-y|\\,dx\\,dy$，其中 $D=[0,1]\\times[0,1]$",
    "answer": "\\dfrac{1}{3}",
    "source": "同济高数精调题库 · 含绝对值的二重积分",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "含绝对值的二重积分 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g11-119",
    "sopId": "calc-imp-g11-119",
    "subject": "高数",
    "category": "二重积分",
    "subcategory": "关于x轴对称且对y为奇的积分",
    "question": "计算二重积分 $\\iint\\limits_D (x^2+y\\sin x)\\,dx\\,dy$，其中 $D=\\{(x,y)\\mid x^2+y^2\\le 1\\}$",
    "answer": "\\dfrac{\\pi}{4}",
    "source": "同济高数精调题库 · 关于x轴对称且对y为奇的积分",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "关于x轴对称且对y为奇的积分 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g11-120",
    "sopId": "calc-imp-g11-120",
    "subject": "高数",
    "category": "二重积分",
    "subcategory": "关于y轴对称且对x为奇的积分",
    "question": "计算二重积分 $\\iint\\limits_D (x^3\\cos y+2)\\,dx\\,dy$，其中 $D=\\{(x,y)\\mid -1\\le x\\le 1,\\,0\\le y\\le 2\\}$",
    "answer": "8",
    "source": "同济高数精调题库 · 关于y轴对称且对x为奇的积分",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "关于y轴对称且对x为奇的积分 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g11-121",
    "sopId": "calc-imp-g11-121",
    "subject": "高数",
    "category": "二重积分",
    "subcategory": "双轴对称区域中奇偶项拆分",
    "question": "计算二重积分 $\\iint\\limits_D (x+y+x^2)\\,dx\\,dy$，其中 $D=\\{(x,y)\\mid |x|+|y|\\le 1\\}$",
    "answer": "\\dfrac{1}{3}",
    "source": "同济高数精调题库 · 双轴对称区域中奇偶项拆分",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "双轴对称区域中奇偶项拆分 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g11-122",
    "sopId": "calc-imp-g11-122",
    "subject": "高数",
    "category": "二重积分",
    "subcategory": "半圆或半椭圆的单轴对称简化",
    "question": "计算二重积分 $\\iint\\limits_D (x^2+xy+1)\\,dx\\,dy$，其中 $D=\\{(x,y)\\mid x^2+y^2\\le 1,\\,y\\ge 0\\}$",
    "answer": "\\dfrac{5\\pi}{8}",
    "source": "同济高数精调题库 · 半圆或半椭圆的单轴对称简化",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "半圆或半椭圆的单轴对称简化 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g11-123",
    "sopId": "calc-imp-g11-123",
    "subject": "高数",
    "category": "二重积分",
    "subcategory": "关于y=x对称的二重积分",
    "question": "计算二重积分 $\\iint\\limits_D \\dfrac{x^2}{x^2+y^2}\\,dx\\,dy$，其中 $D=\\{(x,y)\\mid 1\\le x^2+y^2\\le 4\\}$",
    "answer": "\\dfrac{3\\pi}{2}",
    "source": "同济高数精调题库 · 关于y=x对称的二重积分",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "关于y=x对称的二重积分 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g11-124",
    "sopId": "calc-imp-g11-124",
    "subject": "高数",
    "category": "二重积分",
    "subcategory": "圆心在原点的整圆盘积分",
    "question": "计算二重积分 $\\iint\\limits_D e^{-(x^2+y^2)}\\,dx\\,dy$，其中 $D=\\{(x,y)\\mid x^2+y^2\\le R^2\\}$",
    "answer": "\\pi(1-e^{-R^2})",
    "source": "同济高数精调题库 · 圆心在原点的整圆盘积分",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "圆心在原点的整圆盘积分 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g11-125",
    "sopId": "calc-imp-g11-125",
    "subject": "高数",
    "category": "二重积分",
    "subcategory": "同心圆环积分",
    "question": "计算二重积分 $\\iint\\limits_D \\dfrac{1}{x^2+y^2}\\,dx\\,dy$，其中 $D=\\{(x,y)\\mid 1\\le x^2+y^2\\le e^2\\}$",
    "answer": "2\\pi",
    "source": "同济高数精调题库 · 同心圆环积分",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "同心圆环积分 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g11-126",
    "sopId": "calc-imp-g11-126",
    "subject": "高数",
    "category": "二重积分",
    "subcategory": "圆盘与象限共同限制的积分",
    "question": "计算二重积分 $\\iint\\limits_D xy\\,dx\\,dy$，其中 $D=\\{(x,y)\\mid x^2+y^2\\le 1,\\,x\\ge 0,\\,y\\ge 0\\}$",
    "answer": "\\dfrac{1}{8}",
    "source": "同济高数精调题库 · 圆盘与象限共同限制的积分",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "圆盘与象限共同限制的积分 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g11-127",
    "sopId": "calc-imp-g11-127",
    "subject": "高数",
    "category": "二重积分",
    "subcategory": "径向被积函数的圆域积分",
    "question": "计算二重积分 $\\iint\\limits_D \\ln(1+x^2+y^2)\\,dx\\,dy$，其中 $D=\\{(x,y)\\mid x^2+y^2\\le 1\\}$",
    "answer": "\\pi(2\\ln 2-1)",
    "source": "同济高数精调题库 · 径向被积函数的圆域积分",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "径向被积函数的圆域积分 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g11-128",
    "sopId": "calc-imp-g11-128",
    "subject": "高数",
    "category": "二重积分",
    "subcategory": "参数改变内外圆相对位置的积分",
    "question": "设 $0<a<1$，计算 $\\iint\\limits_D \\dfrac{1}{\\sqrt{x^2+y^2}}\\,d\\sigma$，其中 $D=\\{(x,y)\\mid a^2\\le x^2+y^2\\le 1\\}$",
    "answer": "2\\pi(1-a)",
    "source": "同济高数精调题库 · 参数改变内外圆相对位置的积分",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "参数改变内外圆相对位置的积分 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g11-129",
    "sopId": "calc-imp-g11-129",
    "subject": "高数",
    "category": "二重积分",
    "subcategory": "X型区域列二重积分",
    "question": "计算二重积分 $\\iint\\limits_D xy\\,dx\\,dy$，其中 $D$ 由抛物线 $y=x^2$ 与直线 $y=x$ 围成",
    "answer": "\\dfrac{1}{24}",
    "source": "同济高数精调题库 · X型区域列二重积分",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "X型区域列二重积分 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g11-130",
    "sopId": "calc-imp-g11-130",
    "subject": "高数",
    "category": "二重积分",
    "subcategory": "Y型区域列二重积分",
    "question": "计算二重积分 $\\iint\\limits_D x\\,dx\\,dy$，其中 $D$ 由抛物线 $y^2=x$ 与直线 $x=y+2$ 围成",
    "answer": "\\dfrac{36}{5}",
    "source": "同济高数精调题库 · Y型区域列二重积分",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "Y型区域列二重积分 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g11-131",
    "sopId": "calc-imp-g11-131",
    "subject": "高数",
    "category": "二重积分",
    "subcategory": "三角形区域换序",
    "question": "交换累次积分 $\\int_0^1 dx\\int_x^1 f(x,y)\\,dy$ 的积分次序",
    "answer": "\\int_0^1 dy\\int_0^y f(x,y)\\,dx",
    "source": "同济高数精调题库 · 三角形区域换序",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "三角形区域换序 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g11-132",
    "sopId": "calc-imp-g11-132",
    "subject": "高数",
    "category": "二重积分",
    "subcategory": "内层无初等原函数二重积分",
    "question": "计算累次积分 $\\int_0^1 dy\\int_y^1 e^{x^2}\\,dx$",
    "answer": "\\dfrac{e-1}{2}",
    "source": "同济高数精调题库 · 内层无初等原函数二重积分",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "内层无初等原函数二重积分 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g11-133",
    "sopId": "calc-imp-g11-133",
    "subject": "高数",
    "category": "二重积分",
    "subcategory": "分段被积函数的二重积分",
    "question": "计算二重积分 $\\iint\\limits_D \\max(x,y)\\,dx\\,dy$，其中 $D=[0,1]\\times[0,1]$",
    "answer": "\\dfrac{2}{3}",
    "source": "同济高数精调题库 · 分段被积函数的二重积分",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "分段被积函数的二重积分 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g11-134",
    "sopId": "calc-imp-g11-134",
    "subject": "高数",
    "category": "二重积分",
    "subcategory": "圆弧围域换序",
    "question": "交换累次积分 $\\int_0^1 dx\\int_0^{\\sqrt{1-x^2}} f(x,y)\\,dy$ 的积分次序",
    "answer": "\\int_0^1 dy\\int_0^{\\sqrt{1-y^2}} f(x,y)\\,dx",
    "source": "同济高数精调题库 · 圆弧围域换序",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "圆弧围域换序 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g11-135",
    "sopId": "calc-imp-g11-135",
    "subject": "高数",
    "category": "二重积分",
    "subcategory": "多块累次积分合并与换序",
    "question": "合并累次积分 $\\int_0^1 dx\\int_0^x f(x,y)\\,dy+\\int_1^2 dx\\int_0^{2-x} f(x,y)\\,dy$ 为一个累次积分",
    "answer": "\\int_0^1 dy\\int_y^{2-y} f(x,y)\\,dx",
    "source": "同济高数精调题库 · 多块累次积分合并与换序",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "多块累次积分合并与换序 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g11-136",
    "sopId": "calc-imp-g11-136",
    "subject": "高数",
    "category": "二重积分",
    "subcategory": "抛物线与直线围域换序",
    "question": "交换累次积分 $\\int_0^1 dx\\int_{x^2}^{x} f(x,y)\\,dy$ 的积分次序",
    "answer": "\\int_0^1 dy\\int_y^{\\sqrt{y}} f(x,y)\\,dx",
    "source": "同济高数精调题库 · 抛物线与直线围域换序",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "抛物线与直线围域换序 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g11-137",
    "sopId": "calc-imp-g11-137",
    "subject": "高数",
    "category": "二重积分",
    "subcategory": "指数或对数曲线围域换序",
    "question": "交换累次积分 $\\int_0^1 dx\\int_1^{e^x} f(x,y)\\,dy$ 的积分次序",
    "answer": "\\int_1^e dy\\int_{\\ln y}^{1} f(x,y)\\,dx",
    "source": "同济高数精调题库 · 指数或对数曲线围域换序",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "指数或对数曲线围域换序 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g11-138",
    "sopId": "calc-imp-g11-138",
    "subject": "高数",
    "category": "二重积分",
    "subcategory": "矩形区域可分离乘积积分",
    "question": "计算二重积分 $\\iint\\limits_D x\\sin y\\,dx\\,dy$，其中 $D=[0,2]\\times\\left[0,\\dfrac{\\pi}{2}\\right]$",
    "answer": "2",
    "source": "同济高数精调题库 · 矩形区域可分离乘积积分",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "矩形区域可分离乘积积分 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g2-046",
    "sopId": "calc-imp-g2-046",
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "多项式比值在无穷远的极限",
    "question": "求极限 $\\lim\\limits_{x\\to\\infty}\\dfrac{2x^3-5x+1}{4x^3+x^2-7}$",
    "answer": "\\dfrac{1}{2}",
    "source": "同济高数精调题库 · 多项式比值在无穷远的极限",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "多项式比值在无穷远的极限 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g2-047",
    "sopId": "calc-imp-g2-047",
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "两个平方根相减的极限",
    "question": "求极限 $\\lim\\limits_{x\\to+\\infty}\\left(\\sqrt{x^2+4x}-\\sqrt{x^2-x}\\right)$",
    "answer": "\\dfrac{5}{2}",
    "source": "同济高数精调题库 · 两个平方根相减的极限",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "两个平方根相减的极限 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g2-048",
    "sopId": "calc-imp-g2-048",
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "三个以上根式组合抵消的极限",
    "question": "求极限 $\\lim\\limits_{x\\to+\\infty}\\left(\\sqrt{x^2+x}+\\sqrt{x^2-x}-2x\\right)$",
    "answer": "0",
    "source": "同济高数精调题库 · 三个以上根式组合抵消的极限",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "三个以上根式组合抵消的极限 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g2-049",
    "sopId": "calc-imp-g2-049",
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "高次根差的极限",
    "question": "求极限 $\\lim\\limits_{x\\to+\\infty}\\left(\\sqrt[3]{x^3+x^2+x+1}-x\\right)$",
    "answer": "\\dfrac{1}{3}",
    "source": "同济高数精调题库 · 高次根差的极限",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "高次根差的极限 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g2-050",
    "sopId": "calc-imp-g2-050",
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "无穷远根式与线性项相减的极限",
    "question": "求极限 $\\lim\\limits_{x\\to+\\infty}\\left(\\sqrt{x^2+x+1}-x\\right)$",
    "answer": "\\dfrac{1}{2}",
    "source": "同济高数精调题库 · 无穷远根式与线性项相减的极限",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "无穷远根式与线性项相减的极限 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g2-051",
    "sopId": "calc-imp-g2-051",
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "三角基本极限",
    "question": "求极限 $\\lim\\limits_{x\\to 0}\\dfrac{\\sin 3x}{\\tan 5x}$",
    "answer": "\\dfrac{3}{5}",
    "source": "同济高数精调题库 · 三角基本极限",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "三角基本极限 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g2-052",
    "sopId": "calc-imp-g2-052",
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "指数对数基本极限",
    "question": "求极限 $\\lim\\limits_{x\\to 0}\\dfrac{e^{2x}-1}{\\ln(1+3x)}$",
    "answer": "\\dfrac{2}{3}",
    "source": "同济高数精调题库 · 指数对数基本极限",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "指数对数基本极限 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g2-053",
    "sopId": "calc-imp-g2-053",
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "乘除结构的等价无穷小替换",
    "question": "求极限 $\\lim\\limits_{x\\to 0}\\dfrac{\\sin(x^2)\\cdot\\ln(1+2x)}{x(e^{3x}-1)\\tan x}$",
    "answer": "\\dfrac{2}{3}",
    "source": "同济高数精调题库 · 乘除结构的等价无穷小替换",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "乘除结构的等价无穷小替换 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g2-054",
    "sopId": "calc-imp-g2-054",
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "一阶项抵消需二阶展开的极限",
    "question": "求极限 $\\lim\\limits_{x\\to 0}\\dfrac{e^x-1-x}{x^2}$",
    "answer": "\\dfrac{1}{2}",
    "source": "同济高数精调题库 · 一阶项抵消需二阶展开的极限",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "一阶项抵消需二阶展开的极限 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g2-055",
    "sopId": "calc-imp-g2-055",
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "奇函数组合需三阶展开的极限",
    "question": "求极限 $\\lim\\limits_{x\\to 0}\\dfrac{\\sin x-x}{x^3}$",
    "answer": "-\\dfrac{1}{6}",
    "source": "同济高数精调题库 · 奇函数组合需三阶展开的极限",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "奇函数组合需三阶展开的极限 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g2-056",
    "sopId": "calc-imp-g2-056",
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "偶函数组合需四阶展开的极限",
    "question": "求极限 $\\lim\\limits_{x\\to 0}\\dfrac{\\cos x-1+\\frac{1}{2}x^2}{x^4}$",
    "answer": "\\dfrac{1}{24}",
    "source": "同济高数精调题库 · 偶函数组合需四阶展开的极限",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "偶函数组合需四阶展开的极限 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g2-057",
    "sopId": "calc-imp-g2-057",
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "嵌套初等函数抵消的极限",
    "question": "求极限 $\\lim\\limits_{x\\to 0}\\dfrac{e^{\\sin x}-e^x}{x^3}$",
    "answer": "-\\dfrac{1}{6}",
    "source": "同济高数精调题库 · 嵌套初等函数抵消的极限",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "嵌套初等函数抵消的极限 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g2-058",
    "sopId": "calc-imp-g2-058",
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "0比0型的洛必达计算",
    "question": "求极限 $\\lim\\limits_{x\\to 0}\\dfrac{x-\\ln(1+x)}{x^2}$",
    "answer": "\\dfrac{1}{2}",
    "source": "同济高数精调题库 · 0比0型的洛必达计算",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "0比0型的洛必达计算 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g2-059",
    "sopId": "calc-imp-g2-059",
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "无穷比无穷型的洛必达计算",
    "question": "求极限 $\\lim\\limits_{x\\to+\\infty}\\dfrac{\\ln x}{x^2}$",
    "answer": "0",
    "source": "同济高数精调题库 · 无穷比无穷型的洛必达计算",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "无穷比无穷型的洛必达计算 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g2-060",
    "sopId": "calc-imp-g2-060",
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "0乘无穷型极限",
    "question": "求极限 $\\lim\\limits_{x\\to 0^+}x^2\\ln x$",
    "answer": "0",
    "source": "同济高数精调题库 · 0乘无穷型极限",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "0乘无穷型极限 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g2-061",
    "sopId": "calc-imp-g2-061",
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "无穷减无穷型函数极限",
    "question": "求极限 $\\lim\\limits_{x\\to 0}\\left(\\dfrac{1}{x}-\\dfrac{1}{\\sin x}\\right)$",
    "answer": "0",
    "source": "同济高数精调题库 · 无穷减无穷型函数极限",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "无穷减无穷型函数极限 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g2-062",
    "sopId": "calc-imp-g2-062",
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "底数线性趋1的幂极限",
    "question": "求极限 $\\lim\\limits_{x\\to\\infty}\\left(1+\\dfrac{3}{x}\\right)^{2x}$",
    "answer": "e^6",
    "source": "同济高数精调题库 · 底数线性趋1的幂极限",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "底数线性趋1的幂极限 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g2-063",
    "sopId": "calc-imp-g2-063",
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "底数一阶抵消后趋1的幂",
    "question": "求极限 $\\lim\\limits_{x\\to 0}\\left(\\dfrac{\\sin x}{x}\\right)^{\\frac{1}{x^2}}$",
    "answer": "e^{-\\frac{1}{6}}",
    "source": "同济高数精调题库 · 底数一阶抵消后趋1的幂",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "底数一阶抵消后趋1的幂 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g2-064",
    "sopId": "calc-imp-g2-064",
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "变指数含对数因子的幂极限",
    "question": "求极限 $\\lim\\limits_{x\\to 0^+}(1+2x)^{\\frac{1}{\\ln(1+x)}}$",
    "answer": "e^2",
    "source": "同济高数精调题库 · 变指数含对数因子的幂极限",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "变指数含对数因子的幂极限 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g2-065",
    "sopId": "calc-imp-g2-065",
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "含参底数幂极限定参",
    "question": "已知 $\\lim\\limits_{x\\to\\infty}\\left(\\dfrac{x+a}{x-a}\\right)^x=e^4$，求常数 $a$ 的值",
    "answer": "a=2",
    "source": "同济高数精调题库 · 含参底数幂极限定参",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "含参底数幂极限定参 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g2-066",
    "sopId": "calc-imp-g2-066",
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "0⁰与∞⁰型极限",
    "question": "求极限 $\\lim\\limits_{x\\to 0^+}x^x$",
    "answer": "1",
    "source": "同济高数精调题库 · 0⁰与∞⁰型极限",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "0⁰与∞⁰型极限 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g2-067",
    "sopId": "calc-imp-g2-067",
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "含绝对值双侧极限",
    "question": "讨论极限 $\\lim\\limits_{x\\to 0}\\dfrac{|x|}{x}$ 是否存在",
    "answer": "\\text{极限不存在（左极限为 } -1 \\text{，右极限为 } 1 \\text{）}",
    "source": "同济高数精调题库 · 含绝对值双侧极限",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "含绝对值双侧极限 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g2-068",
    "sopId": "calc-imp-g2-068",
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "小量乘正弦倒数极限",
    "question": "求极限 $\\lim\\limits_{x\\to 0}x\\sin\\dfrac{1}{x}$",
    "answer": "0",
    "source": "同济高数精调题库 · 小量乘正弦倒数极限",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "小量乘正弦倒数极限 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g2-069",
    "sopId": "calc-imp-g2-069",
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "无衰减振幅振荡极限",
    "question": "证明极限 $\\lim\\limits_{x\\to 0}\\sin\\dfrac{1}{x}$ 不存在",
    "answer": "\\text{极限不存在}",
    "source": "同济高数精调题库 · 无衰减振幅振荡极限",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "无衰减振幅振荡极限 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g2-070",
    "sopId": "calc-imp-g2-070",
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "奇异三角分母导致的极限失效不存在",
    "question": "讨论极限 $\\lim\\limits_{x\\to 0}\\dfrac{x}{\\sin(1/x)}$ 是否存在",
    "answer": "\\text{极限不存在}",
    "source": "同济高数精调题库 · 奇异三角分母导致的极限失效不存在",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "奇异三角分母导致的极限失效不存在 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g2-071",
    "sopId": "calc-imp-g2-071",
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "单侧指数衰减压制振荡的极限",
    "question": "求单侧极限 $\\lim\\limits_{x\\to 0^+}e^{-\\frac{1}{x}}\\cos\\dfrac{1}{x}$",
    "answer": "0",
    "source": "同济高数精调题库 · 单侧指数衰减压制振荡的极限",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "单侧指数衰减压制振荡的极限 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g2-072",
    "sopId": "calc-imp-g2-072",
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "含变上限积分的局部极限",
    "question": "求极限 $\\lim\\limits_{x\\to 0}\\dfrac{\\int_0^x \\sin(t^2)\\,dt}{x^3}$",
    "answer": "\\dfrac{1}{3}",
    "source": "同济高数精调题库 · 含变上限积分的局部极限",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "含变上限积分的局部极限 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g2-073",
    "sopId": "calc-imp-g2-073",
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "含抽象可导函数的差商极限",
    "question": "设 $f(x)$ 在 $x_0$ 处可导，求极限 $\\lim\\limits_{h\\to 0}\\dfrac{f(x_0+2h)-f(x_0-h)}{h}$",
    "answer": "3f'(x_0)",
    "source": "同济高数精调题库 · 含抽象可导函数的差商极限",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "含抽象可导函数的差商极限 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g2-074",
    "sopId": "calc-imp-g2-074",
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "函数值差与自变量差的复合极限",
    "question": "设 $f(x)$ 在 $x=0$ 处可导且 $f(0)=0$，$f'(0)=2$，求 $\\lim\\limits_{x\\to 0}\\dfrac{f(\\sin 3x)}{x}$",
    "answer": "6",
    "source": "同济高数精调题库 · 函数值差与自变量差的复合极限",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "函数值差与自变量差的复合极限 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g2-075",
    "sopId": "calc-imp-g2-075",
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "有限点处的泰勒展开极限",
    "question": "求极限 $\\lim\\limits_{x\\to 1}\\dfrac{\\ln x-(x-1)}{(x-1)^2}$",
    "answer": "-\\dfrac{1}{2}",
    "source": "同济高数精调题库 · 有限点处的泰勒展开极限",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "有限点处的泰勒展开极限 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g2-076",
    "sopId": "calc-imp-g2-076",
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "无穷远极限的倒数换元",
    "question": "求极限 $\\lim\\limits_{x\\to+\\infty}x^2\\left(\\arctan\\dfrac{1}{x}-\\sin\\dfrac{1}{x}\\right)$",
    "answer": "0",
    "source": "同济高数精调题库 · 无穷远极限的倒数换元",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "无穷远极限的倒数换元 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g2-077",
    "sopId": "calc-imp-g2-077",
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "分母一次趋零的有限极限定参",
    "question": "已知 $\\lim\\limits_{x\\to 1}\\dfrac{x^2+ax+b}{x-1}=3$，求常数 $a,b$ 的值",
    "answer": "a=1,\\,b=-2",
    "source": "同济高数精调题库 · 分母一次趋零的有限极限定参",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "分母一次趋零的有限极限定参 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g2-078",
    "sopId": "calc-imp-g2-078",
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "分母二次趋零的有限极限定参",
    "question": "已知 $\\lim\\limits_{x\\to 0}\\dfrac{e^{ax}+b\\cos x+c}{x^2}=2$，求常数 $a,b,c$",
    "answer": "a=0,\\,b=-4,\\,c=3",
    "source": "同济高数精调题库 · 分母二次趋零的有限极限定参",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "分母二次趋零的有限极限定参 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g2-079",
    "sopId": "calc-imp-g2-079",
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "分母高次趋零的多参数匹配",
    "question": "已知 $\\lim\\limits_{x\\to 0}\\dfrac{\\sin 2x+ax+bx^3}{x^3}=0$，求常数 $a,b$",
    "answer": "a=-2,\\,b=\\dfrac{4}{3}",
    "source": "同济高数精调题库 · 分母高次趋零的多参数匹配",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "分母高次趋零的多参数匹配 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g2-080",
    "sopId": "calc-imp-g2-080",
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "左右表达式不同的含参双侧极限",
    "question": "设 $f(x)=\\begin{cases}\\dfrac{\\sin(ax)}{x},&x<0\\\\ b+x,&x\\ge 0\\end{cases}$ 在 $x=0$ 处极限存在，求 $a,b$ 满足的关系",
    "answer": "a=b",
    "source": "同济高数精调题库 · 左右表达式不同的含参双侧极限",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "左右表达式不同的含参双侧极限 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g2-081",
    "sopId": "calc-imp-g2-081",
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "利用极限条件反求展开系数",
    "question": "设 $f(x)$ 在 $x=0$ 处二阶可导且 $\\lim\\limits_{x\\to 0}\\dfrac{f(x)-1-2x}{x^2}=3$，求 $f(0),f'(0),f''(0)$",
    "answer": "f(0)=1,\\,f'(0)=2,\\,f''(0)=6",
    "source": "同济高数精调题库 · 利用极限条件反求展开系数",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "利用极限条件反求展开系数 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g2-082",
    "sopId": "calc-imp-g2-082",
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "无穷小阶数与等价关系判定",
    "question": "当 $x\\to 0$ 时，确定 $\\tan x-\\sin x$ 是 $x$ 的几阶无穷小，并写出其主部",
    "answer": "3 \\text{ 阶无穷小，主部为 } \\dfrac{1}{2}x^3",
    "source": "同济高数精调题库 · 无穷小阶数与等价关系判定",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "无穷小阶数与等价关系判定 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g2-083",
    "sopId": "calc-imp-g2-083",
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "由高阶无穷小条件求多项式参数",
    "question": "当 $x\\to 0$ 时，若 $e^x-(1+ax+bx^2)=o(x^2)$，求常数 $a,b$",
    "answer": "a=1,\\,b=\\dfrac{1}{2}",
    "source": "同济高数精调题库 · 由高阶无穷小条件求多项式参数",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "由高阶无穷小条件求多项式参数 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g2-084",
    "sopId": "calc-imp-g2-084",
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "局部保号性与局部不等式",
    "question": "设 $\\lim\\limits_{x\\to 0}\\dfrac{f(x)}{x^2}=1$ 且 $f(0)=0$，判断 $x=0$ 是否为 $f(x)$ 的极小值点",
    "answer": "\\text{是严格极小值点}",
    "source": "同济高数精调题库 · 局部保号性与局部不等式",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "局部保号性与局部不等式 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g2-085",
    "sopId": "calc-imp-g2-085",
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "复合极限失效条件辨析",
    "question": "设 $f(u)=\\begin{cases}0,&u=0\\\\ 1,&u\\neq 0\\end{cases}$，$g(x)=x\\sin\\dfrac{1}{x}$，讨论 $\\lim\\limits_{x\\to 0}f(g(x))$ 是否存在",
    "answer": "\\text{极限不存在（复合极限运算法则失效）}",
    "source": "同济高数精调题库 · 复合极限失效条件辨析",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "复合极限失效条件辨析 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g3-021",
    "sopId": "calc-imp-g3-021",
    "subject": "高数",
    "category": "数列极限",
    "subcategory": "有理分式裂项求和极限",
    "question": "求数列极限 $\\lim\\limits_{n\\to\\infty}\\sum\\limits_{k=1}^{n}\\dfrac{1}{k(k+1)}$",
    "answer": "1",
    "source": "同济高数精调题库 · 有理分式裂项求和极限",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "有理分式裂项求和极限 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g3-022",
    "sopId": "calc-imp-g3-022",
    "subject": "高数",
    "category": "数列极限",
    "subcategory": "非等距积分和极限",
    "question": "求数列极限 $\\lim\\limits_{n\\to\\infty}\\sum\\limits_{k=1}^{n}\\dfrac{1}{\\sqrt{n^2+k}}$",
    "answer": "1",
    "source": "同济高数精调题库 · 非等距积分和极限",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "非等距积分和极限 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g3-023",
    "sopId": "calc-imp-g3-023",
    "subject": "高数",
    "category": "数列极限",
    "subcategory": "根式差望远镜求和极限",
    "question": "求数列极限 $\\lim\\limits_{n\\to\\infty}\\dfrac{1}{\\sqrt{n}}\\sum\\limits_{k=1}^{n}\\left(\\sqrt{k+1}-\\sqrt{k}\\right)$",
    "answer": "1",
    "source": "同济高数精调题库 · 根式差望远镜求和极限",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "根式差望远镜求和极限 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g3-024",
    "sopId": "calc-imp-g3-024",
    "subject": "高数",
    "category": "数列极限",
    "subcategory": "对数有限和极限",
    "question": "求数列极限 $\\lim\\limits_{n\\to\\infty}\\sum\\limits_{k=1}^{n}\\ln\\left(1+\\dfrac{1}{n+k}\\right)$",
    "answer": "\\ln 2",
    "source": "同济高数精调题库 · 对数有限和极限",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "对数有限和极限 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g3-025",
    "sopId": "calc-imp-g3-025",
    "subject": "高数",
    "category": "数列极限",
    "subcategory": "错位相减型加权有限和极限",
    "question": "求数列极限 $\\lim\\limits_{n\\to\\infty}\\sum\\limits_{k=1}^{n}\\dfrac{k}{2^k}$",
    "answer": "2",
    "source": "同济高数精调题库 · 错位相减型加权有限和极限",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "错位相减型加权有限和极限 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g3-026",
    "sopId": "calc-imp-g3-026",
    "subject": "高数",
    "category": "数列极限",
    "subcategory": "有限乘积极限",
    "question": "求数列极限 $\\lim\\limits_{n\\to\\infty}\\prod\\limits_{k=2}^{n}\\left(1-\\dfrac{1}{k^2}\\right)$",
    "answer": "\\dfrac{1}{2}",
    "source": "同济高数精调题库 · 有限乘积极限",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "有限乘积极限 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g3-027",
    "sopId": "calc-imp-g3-027",
    "subject": "高数",
    "category": "数列极限",
    "subcategory": "标准等距右端点黎曼和",
    "question": "求数列极限 $\\lim\\limits_{n\\to\\infty}\\dfrac{1}{n}\\sum\\limits_{k=1}^{n}\\dfrac{1}{1+\\left(\\frac{k}{n}\\right)^2}$",
    "answer": "\\dfrac{\\pi}{4}",
    "source": "同济高数精调题库 · 标准等距右端点黎曼和",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "标准等距右端点黎曼和 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g3-028",
    "sopId": "calc-imp-g3-028",
    "subject": "高数",
    "category": "数列极限",
    "subcategory": "左端点或中点采样的和极限",
    "question": "求数列极限 $\\lim\\limits_{n\\to\\infty}\\dfrac{1}{n}\\sum\\limits_{k=1}^{n}\\sqrt{1-\\left(\\dfrac{2k-1}{2n}\\right)^2}$",
    "answer": "\\dfrac{\\pi}{4}",
    "source": "同济高数精调题库 · 左端点或中点采样的和极限",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "左端点或中点采样的和极限 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g3-029",
    "sopId": "calc-imp-g3-029",
    "subject": "高数",
    "category": "数列极限",
    "subcategory": "平移缩放区间黎曼和极限",
    "question": "求数列极限 $\\lim\\limits_{n\\to\\infty}\\dfrac{2}{n}\\sum\\limits_{k=1}^{n}e^{1+\\frac{2k}{n}}$",
    "answer": "e^3-e",
    "source": "同济高数精调题库 · 平移缩放区间黎曼和极限",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "平移缩放区间黎曼和极限 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g3-030",
    "sopId": "calc-imp-g3-030",
    "subject": "高数",
    "category": "数列极限",
    "subcategory": "带多项式权重黎曼和极限",
    "question": "求数列极限 $\\lim\\limits_{n\\to\\infty}\\dfrac{1}{n^2}\\sum\\limits_{k=1}^{n}k e^{\\frac{k}{n}}$",
    "answer": "1",
    "source": "同济高数精调题库 · 带多项式权重黎曼和极限",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "带多项式权重黎曼和极限 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g3-031",
    "sopId": "calc-imp-g3-031",
    "subject": "高数",
    "category": "数列极限",
    "subcategory": "含n次根的数列极限",
    "question": "求数列极限 $\\lim\\limits_{n\\to\\infty}\\sqrt[n]{1+2^n+3^n}$",
    "answer": "3",
    "source": "同济高数精调题库 · 含n次根的数列极限",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "含n次根的数列极限 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g3-032",
    "sopId": "calc-imp-g3-032",
    "subject": "高数",
    "category": "数列极限",
    "subcategory": "含交错因子的数列极限",
    "question": "求数列极限 $\\lim\\limits_{n\\to\\infty}\\dfrac{(-1)^n\\sin n}{n}$",
    "answer": "0",
    "source": "同济高数精调题库 · 含交错因子的数列极限",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "含交错因子的数列极限 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g3-033",
    "sopId": "calc-imp-g3-033",
    "subject": "高数",
    "category": "数列极限",
    "subcategory": "幂指数数列极限",
    "question": "求数列极限 $\\lim\\limits_{n\\to\\infty}\\left(\\dfrac{n+2}{n-1}\\right)^n$",
    "answer": "e^3",
    "source": "同济高数精调题库 · 幂指数数列极限",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "幂指数数列极限 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g3-034",
    "sopId": "calc-imp-g3-034",
    "subject": "高数",
    "category": "数列极限",
    "subcategory": "数列中的指数与幂增长比较",
    "question": "求数列极限 $\\lim\\limits_{n\\to\\infty}\\dfrac{n^3}{2^n}$",
    "answer": "0",
    "source": "同济高数精调题库 · 数列中的指数与幂增长比较",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "数列中的指数与幂增长比较 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g3-035",
    "sopId": "calc-imp-g3-035",
    "subject": "高数",
    "category": "数列极限",
    "subcategory": "有理式数列极限",
    "question": "求数列极限 $\\lim\\limits_{n\\to\\infty}\\dfrac{3n^2-n+5}{2n^2+7n-1}$",
    "answer": "\\dfrac{3}{2}",
    "source": "同济高数精调题库 · 有理式数列极限",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "有理式数列极限 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g6-086",
    "sopId": "calc-imp-g6-086",
    "subject": "高数",
    "category": "中值定理与微分证明",
    "subcategory": "恒等差函数",
    "question": "设 $f(x)$ 在 $[0,1]$ 上连续，在 $(0,1)$ 内可导，且 $f(0)=0,\\,f(1)=1$，证明存在 $\\xi\\in(0,1)$ 使得 $f'(\\xi)=1$",
    "answer": "\\text{构造恒等差函数 } F(x)=f(x)-x \\text{，由罗尔定理即证}",
    "source": "同济高数精调题库 · 恒等差函数",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "恒等差函数 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g6-087",
    "sopId": "calc-imp-g6-087",
    "subject": "高数",
    "category": "中值定理与微分证明",
    "subcategory": "含参辅助函数",
    "question": "设 $f(x)$ 在 $[0,1]$ 上连续、$(0,1)$ 内可导，且 $f(0)=0,\\,f(1)=1$，证明存在 $\\xi\\in(0,1)$ 使得 $f'(\\xi)=2\\xi$",
    "answer": "\\text{构造含参辅助函数 } F(x)=f(x)-x^2 \\text{，由罗尔定理得证}",
    "source": "同济高数精调题库 · 含参辅助函数",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "含参辅助函数 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g6-088",
    "sopId": "calc-imp-g6-088",
    "subject": "高数",
    "category": "中值定理与微分证明",
    "subcategory": "反证证导数取值",
    "question": "设 $f(x)$ 在 $[0,1]$ 上可导，$f(0)=0,\\,f(1)=1$，且对一切 $x\\in(0,1)$ 有 $f'(x)\\neq 0$，证明 $f'(x)>0$ 恒成立",
    "answer": "\\text{反证法结合导数介值定理（达布定理）得证}",
    "source": "同济高数精调题库 · 反证证导数取值",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "反证证导数取值 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g6-089",
    "sopId": "calc-imp-g6-089",
    "subject": "高数",
    "category": "中值定理与微分证明",
    "subcategory": "罗尔定理直接证明导数为零",
    "question": "设 $f(x)=x(x-1)(x-2)$，证明 $f'(x)=0$ 在 $(0,2)$ 内至少有两个不同实根",
    "answer": "\\text{在 } [0,1] \\text{ 与 } [1,2] \\text{ 上分别用罗尔定理得两根 } \\xi_1\\in(0,1),\\,\\xi_2\\in(1,2)",
    "source": "同济高数精调题库 · 罗尔定理直接证明导数为零",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "罗尔定理直接证明导数为零 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g6-090",
    "sopId": "calc-imp-g6-090",
    "subject": "高数",
    "category": "中值定理与微分证明",
    "subcategory": "减去割线构造辅助函数",
    "question": "设 $f(x)$ 在 $[a,b]$ 连续、$(a,b)$ 可导，利用罗尔定理证明存在 $\\xi\\in(a,b)$ 使 $f'(\\xi)=\\dfrac{f(b)-f(a)}{b-a}$",
    "answer": "\\text{减去过端点的割线构造 } F(x)=f(x)-f(a)-\\dfrac{f(b)-f(a)}{b-a}(x-a)",
    "source": "同济高数精调题库 · 减去割线构造辅助函数",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "减去割线构造辅助函数 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g6-091",
    "sopId": "calc-imp-g6-091",
    "subject": "高数",
    "category": "中值定理与微分证明",
    "subcategory": "目标为f+af零点的存在性",
    "question": "设 $f(x)$ 在 $[a,b]$ 连续、$(a,b)$ 可导且 $f(a)=f(b)=0$，证明对任意常数 $\\lambda$ 存在 $\\xi\\in(a,b)$ 使 $f'(\\xi)+\\lambda f(\\xi)=0$",
    "answer": "\\text{构造 } F(x)=e^{\\lambda x}f(x) \\text{，由罗尔定理得证}",
    "source": "同济高数精调题库 · 目标为f+af零点的存在性",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "目标为f+af零点的存在性 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g6-092",
    "sopId": "calc-imp-g6-092",
    "subject": "高数",
    "category": "中值定理与微分证明",
    "subcategory": "变系数f+p(x)f的存在性",
    "question": "设 $f(x)$ 在 $[a,b]$ 连续、$(a,b)$ 可导，$p(x)$ 连续且 $f(a)=f(b)=0$，证明存在 $\\xi\\in(a,b)$ 使 $f'(\\xi)+p(\\xi)f(\\xi)=0$",
    "answer": "\\text{构造 } F(x)=e^{\\int_a^x p(t)\\,dt}f(x) \\text{，由罗尔定理得证}",
    "source": "同济高数精调题库 · 变系数f+p(x)f的存在性",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "变系数f+p(x)f的存在性 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g6-093",
    "sopId": "calc-imp-g6-093",
    "subject": "高数",
    "category": "中值定理与微分证明",
    "subcategory": "指数因子配合导数不等式",
    "question": "设 $f(x)$ 在 $[0,+\\infty)$ 可导，$f(0)=0$ 且 $f'(x)+f(x)>0$，证明对一切 $x>0$ 有 $f(x)>0$",
    "answer": "\\text{构造 } F(x)=e^x f(x) \\text{，由单调递增性得证}",
    "source": "同济高数精调题库 · 指数因子配合导数不等式",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "指数因子配合导数不等式 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g6-094",
    "sopId": "calc-imp-g6-094",
    "subject": "高数",
    "category": "中值定理与微分证明",
    "subcategory": "指数因子下端点不等值的证明",
    "question": "设 $f(x)$ 在 $[0,1]$ 连续、$(0,1)$ 可导，且 $f(0)=1,\\,f(1)=e^{-1}$，证明存在 $\\xi\\in(0,1)$ 使 $f'(\\xi)+f(\\xi)=0$",
    "answer": "\\text{构造 } F(x)=e^x f(x) \\text{，验证 } F(0)=F(1)=1 \\text{ 后用罗尔定理}",
    "source": "同济高数精调题库 · 指数因子下端点不等值的证明",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "指数因子下端点不等值的证明 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g6-095",
    "sopId": "calc-imp-g6-095",
    "subject": "高数",
    "category": "中值定理与微分证明",
    "subcategory": "幂因子构造辅助函数",
    "question": "设 $f(x)$ 在 $[0,1]$ 连续、$(0,1)$ 可导且 $f(1)=0$，证明存在 $\\xi\\in(0,1)$ 使 $\\xi f'(\\xi)+2f(\\xi)=0$",
    "answer": "\\text{构造幂因子辅助函数 } F(x)=x^2 f(x) \\text{，由罗尔定理得证}",
    "source": "同济高数精调题库 · 幂因子构造辅助函数",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "幂因子构造辅助函数 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g6-096",
    "sopId": "calc-imp-g6-096",
    "subject": "高数",
    "category": "中值定理与微分证明",
    "subcategory": "商函数构造辅助函数",
    "question": "设 $f(x),g(x)$ 在 $[a,b]$ 连续、$(a,b)$ 可导，$g(x)\\neq 0$ 且 $\\dfrac{f(a)}{g(a)}=\\dfrac{f(b)}{g(b)}$，证明存在 $\\xi\\in(a,b)$ 使 $f'(\\xi)g(\\xi)-f(\\xi)g'(\\xi)=0$",
    "answer": "\\text{构造商函数 } F(x)=\\dfrac{f(x)}{g(x)} \\text{，由罗尔定理得证}",
    "source": "同济高数精调题库 · 商函数构造辅助函数",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "商函数构造辅助函数 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g6-097",
    "sopId": "calc-imp-g6-097",
    "subject": "高数",
    "category": "中值定理与微分证明",
    "subcategory": "柯西中值定理证明导数比关系",
    "question": "设 $f(x)$ 在 $[a,b]$（$0<a<b$）上连续、$(a,b)$ 内可导，证明存在 $\\xi\\in(a,b)$ 使 $\\dfrac{f(b)-f(a)}{\\ln b-\\ln a}=\\xi f'(\\xi)$",
    "answer": "\\text{对 } f(x) \\text{ 与 } g(x)=\\ln x \\text{ 应用柯西中值定理}",
    "source": "同济高数精调题库 · 柯西中值定理证明导数比关系",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "柯西中值定理证明导数比关系 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g6-098",
    "sopId": "calc-imp-g6-098",
    "subject": "高数",
    "category": "中值定理与微分证明",
    "subcategory": "三个函数零点推出二阶导零点",
    "question": "设 $f(x)$ 在 $[0,2]$ 上二阶可导，且 $f(0)=f(1)=f(2)=0$，证明存在 $\\eta\\in(0,2)$ 使 $f''(\\eta)=0$",
    "answer": "\\text{连续两次使用罗尔定理得证}",
    "source": "同济高数精调题库 · 三个函数零点推出二阶导零点",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "三个函数零点推出二阶导零点 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g6-099",
    "sopId": "calc-imp-g6-099",
    "subject": "高数",
    "category": "中值定理与微分证明",
    "subcategory": "函数零点配合端点导数条件",
    "question": "设 $f(x)$ 在 $[0,1]$ 上二阶可导，$f(0)=f(1)=0$ 且 $f'(0)=0$，证明存在 $\\eta\\in(0,1)$ 使 $f''(\\eta)=0$",
    "answer": "\\text{先对 } f \\text{ 用罗尔定理得 } f'(\\xi)=0 \\text{，再结合 } f'(0)=0 \\text{ 对 } f' \\text{ 用罗尔定理}",
    "source": "同济高数精调题库 · 函数零点配合端点导数条件",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "函数零点配合端点导数条件 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g6-100",
    "sopId": "calc-imp-g6-100",
    "subject": "高数",
    "category": "中值定理与微分证明",
    "subcategory": "四个零点推出三阶导零点",
    "question": "设 $f(x)$ 在 $[a,b]$ 上三阶可导，且在 $[a,b]$ 上有 $4$ 个互异零点，证明存在 $\\zeta\\in(a,b)$ 使 $f'''(\\zeta)=0$",
    "answer": "\\text{按 } 4\\to 3\\to 2\\to 1 \\text{ 连续三次应用罗尔定理得证}",
    "source": "同济高数精调题库 · 四个零点推出三阶导零点",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "四个零点推出三阶导零点 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g6-101",
    "sopId": "calc-imp-g6-101",
    "subject": "高数",
    "category": "中值定理与微分证明",
    "subcategory": "目标含f'与低阶项的高阶辅助构造",
    "question": "设 $f(x)$ 在 $[0,1]$ 上二阶可导，$f(0)=f(1)=0$，证明存在 $\\xi\\in(0,1)$ 使 $f''(\\xi)+2f'(\\xi)=0$（已知 $f'(0)=f'(1)=0$）",
    "answer": "\\text{构造 } F(x)=e^{2x}f'(x) \\text{，由罗尔定理得证}",
    "source": "同济高数精调题库 · 目标含f'与低阶项的高阶辅助构造",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "目标含f'与低阶项的高阶辅助构造 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g6-102",
    "sopId": "calc-imp-g6-102",
    "subject": "高数",
    "category": "中值定理与微分证明",
    "subcategory": "多点零值与高阶导数",
    "question": "设 $f(x)$ 在 $[0,1]$ 上二阶可导，$f(0)=0,\\,f(1)=1,\\,f'(0)=0$，证明存在 $\\eta\\in(0,1)$ 使 $f''(\\eta)>0$",
    "answer": "\\text{由拉格朗日中值定理得 } f'(\\xi)=1 \\text{，再在 } [0,\\xi] \\text{ 上对 } f' \\text{ 用拉格朗日中值定理得 } f''(\\eta)=\\dfrac{1}{\\xi}>0",
    "source": "同济高数精调题库 · 多点零值与高阶导数",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "多点零值与高阶导数 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g6-103",
    "sopId": "calc-imp-g6-103",
    "subject": "高数",
    "category": "中值定理与微分证明",
    "subcategory": "导数有上下界的双边增量估计",
    "question": "证明当 $x>0$ 时，有不等式 $\\dfrac{x}{1+x}<\\ln(1+x)<x$",
    "answer": "\\text{在 } [0,x] \\text{ 上对 } f(t)=\\ln(1+t) \\text{ 应用拉格朗日中值定理得证}",
    "source": "同济高数精调题库 · 导数有上下界的双边增量估计",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "导数有上下界的双边增量估计 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g6-104",
    "sopId": "calc-imp-g6-104",
    "subject": "高数",
    "category": "中值定理与微分证明",
    "subcategory": "导数绝对值有界的差值估计",
    "question": "证明对任意实数 $x,y$，恒有 $|\\sin x-\\sin y|\\le |x-y|$",
    "answer": "\\text{对 } \\sin t \\text{ 应用拉格朗日中值定理并结合 } |\\cos\\xi|\\le 1",
    "source": "同济高数精调题库 · 导数绝对值有界的差值估计",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "导数绝对值有界的差值估计 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g6-105",
    "sopId": "calc-imp-g6-105",
    "subject": "高数",
    "category": "中值定理与微分证明",
    "subcategory": "导数无界但局部可估的差值",
    "question": "设 $f(x)=\\sqrt{x}$，在 $[1,4]$ 上利用拉格朗日中值定理估计 $|\\sqrt{x_1}-\\sqrt{x_2}|$ 的上界",
    "answer": "|\\sqrt{x_1}-\\sqrt{x_2}|\\le\\dfrac{1}{2}|x_1-x_2|",
    "source": "同济高数精调题库 · 导数无界但局部可估的差值",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "导数无界但局部可估的差值 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g6-106",
    "sopId": "calc-imp-g6-106",
    "subject": "高数",
    "category": "中值定理与微分证明",
    "subcategory": "利用差商比较证明对数型不等式",
    "question": "设 $0<a<b$，证明 $\\dfrac{b-a}{b}<\\ln\\dfrac{b}{a}<\\dfrac{b-a}{a}$",
    "answer": "\\text{对 } f(x)=\\ln x \\text{ 在 } [a,b] \\text{ 上应用拉格朗日中值定理}",
    "source": "同济高数精调题库 · 利用差商比较证明对数型不等式",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "利用差商比较证明对数型不等式 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g6-107",
    "sopId": "calc-imp-g6-107",
    "subject": "高数",
    "category": "中值定理与微分证明",
    "subcategory": "由导数界证明唯一根",
    "question": "证明方程 $x^3+3x-1=0$ 在区间 $(0,1)$ 内有且仅有一个实根",
    "answer": "\\text{零点定理证存在性 + } f'(x)=3x^2+3>0 \\text{ 证唯一性}",
    "source": "同济高数精调题库 · 由导数界证明唯一根",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "由导数界证明唯一根 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g7-001",
    "sopId": "calc-imp-g7-001",
    "subject": "高数",
    "category": "不定积分",
    "subcategory": "sin与cos混合有理式的半角代换",
    "question": "求不定积分 $\\int \\dfrac{1}{1+\\sin x+\\cos x}\\,dx$",
    "answer": "\\ln|1+\\tan\\frac{x}{2}|+C",
    "source": "同济高数精调题库 · sin与cos混合有理式的半角代换",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "sin与cos混合有理式的半角代换 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g7-002",
    "sopId": "calc-imp-g7-002",
    "subject": "高数",
    "category": "不定积分",
    "subcategory": "只对sin呈特定对称的三角有理式",
    "question": "求不定积分 $\\int \\dfrac{\\sin^3 x}{1+\\cos^2 x}\\,dx$",
    "answer": "\\cos x-2\\arctan(\\cos x)+C",
    "source": "同济高数精调题库 · 只对sin呈特定对称的三角有理式",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "只对sin呈特定对称的三角有理式 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g7-003",
    "sopId": "calc-imp-g7-003",
    "subject": "高数",
    "category": "不定积分",
    "subcategory": "只对cos呈特定对称的三角有理式",
    "question": "求不定积分 $\\int \\dfrac{\\cos^3 x}{\\sin^2 x}\\,dx$",
    "answer": "-\\dfrac{1}{\\sin x}-\\sin x+C",
    "source": "同济高数精调题库 · 只对cos呈特定对称的三角有理式",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "只对cos呈特定对称的三角有理式 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g7-004",
    "sopId": "calc-imp-g7-004",
    "subject": "高数",
    "category": "不定积分",
    "subcategory": "三角商满足齐次结构的代换",
    "question": "求不定积分 $\\int \\dfrac{1}{\\sin^2 x+2\\cos^2 x}\\,dx$",
    "answer": "\\dfrac{1}{\\sqrt{2}}\\arctan\\left(\\dfrac{\\tan x}{\\sqrt{2}}\\right)+C",
    "source": "同济高数精调题库 · 三角商满足齐次结构的代换",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "三角商满足齐次结构的代换 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g7-005",
    "sopId": "calc-imp-g7-005",
    "subject": "高数",
    "category": "不定积分",
    "subcategory": "根号a平方减x平方型积分",
    "question": "求不定积分 $\\int \\sqrt{a^2-x^2}\\,dx$（$a>0$）",
    "answer": "\\dfrac{x}{2}\\sqrt{a^2-x^2}+\\dfrac{a^2}{2}\\arcsin\\dfrac{x}{a}+C",
    "source": "同济高数精调题库 · 根号a平方减x平方型积分",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "根号a平方减x平方型积分 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g7-006",
    "sopId": "calc-imp-g7-006",
    "subject": "高数",
    "category": "不定积分",
    "subcategory": "根号x平方加减a平方型积分",
    "question": "求不定积分 $\\int \\dfrac{1}{\\sqrt{x^2+a^2}}\\,dx$（$a>0$）",
    "answer": "\\ln\\left(x+\\sqrt{x^2+a^2}\\right)+C",
    "source": "同济高数精调题库 · 根号x平方加减a平方型积分",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "根号x平方加减a平方型积分 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g7-007",
    "sopId": "calc-imp-g7-007",
    "subject": "高数",
    "category": "不定积分",
    "subcategory": "一次式分式根号的有理化",
    "question": "求不定积分 $\\int \\dfrac{1}{1+\\sqrt{x+1}}\\,dx$",
    "answer": "2\\sqrt{x+1}-2\\ln(1+\\sqrt{x+1})+C",
    "source": "同济高数精调题库 · 一次式分式根号的有理化",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "一次式分式根号的有理化 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g7-008",
    "sopId": "calc-imp-g7-008",
    "subject": "高数",
    "category": "不定积分",
    "subcategory": "分数幂混合积分",
    "question": "求不定积分 $\\int \\dfrac{1}{\\sqrt{x}+\\sqrt[3]{x}}\\,dx$",
    "answer": "2\\sqrt{x}-3\\sqrt[3]{x}+6\\sqrt[6]{x}-6\\ln(1+\\sqrt[6]{x})+C",
    "source": "同济高数精调题库 · 分数幂混合积分",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "分数幂混合积分 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g7-009",
    "sopId": "calc-imp-g7-009",
    "subject": "高数",
    "category": "不定积分",
    "subcategory": "有理假分式积分",
    "question": "求不定积分 $\\int \\dfrac{x^3}{x^2+1}\\,dx$",
    "answer": "\\dfrac{1}{2}x^2-\\dfrac{1}{2}\\ln(x^2+1)+C",
    "source": "同济高数精调题库 · 有理假分式积分",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "有理假分式积分 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g7-010",
    "sopId": "calc-imp-g7-010",
    "subject": "高数",
    "category": "不定积分",
    "subcategory": "含互异一次因子的有理积分",
    "question": "求不定积分 $\\int \\dfrac{1}{x^2-4}\\,dx$",
    "answer": "\\dfrac{1}{4}\\ln\\left|\\dfrac{x-2}{x+2}\\right|+C",
    "source": "同济高数精调题库 · 含互异一次因子的有理积分",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "含互异一次因子的有理积分 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g7-011",
    "sopId": "calc-imp-g7-011",
    "subject": "高数",
    "category": "不定积分",
    "subcategory": "一次分子配二次分母积分",
    "question": "求不定积分 $\\int \\dfrac{2x+3}{x^2+2x+5}\\,dx$",
    "answer": "\\ln(x^2+2x+5)+\\dfrac{1}{2}\\arctan\\dfrac{x+1}{2}+C",
    "source": "同济高数精调题库 · 一次分子配二次分母积分",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "一次分子配二次分母积分 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g7-012",
    "sopId": "calc-imp-g7-012",
    "subject": "高数",
    "category": "不定积分",
    "subcategory": "一次因子与二次因子混合分解",
    "question": "求不定积分 $\\int \\dfrac{1}{x(x^2+1)}\\,dx$",
    "answer": "\\ln|x|-\\dfrac{1}{2}\\ln(x^2+1)+C",
    "source": "同济高数精调题库 · 一次因子与二次因子混合分解",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "一次因子与二次因子混合分解 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g7-013",
    "sopId": "calc-imp-g7-013",
    "subject": "高数",
    "category": "不定积分",
    "subcategory": "不可约二次分母的高次幂积分",
    "question": "求不定积分 $\\int \\dfrac{1}{(x^2+1)^2}\\,dx$",
    "answer": "\\dfrac{x}{2(x^2+1)}+\\dfrac{1}{2}\\arctan x+C",
    "source": "同济高数精调题库 · 不可约二次分母的高次幂积分",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "不可约二次分母的高次幂积分 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g7-014",
    "sopId": "calc-imp-g7-014",
    "subject": "高数",
    "category": "不定积分",
    "subcategory": "二次分母配方反正切积分题型",
    "question": "求不定积分 $\\int \\dfrac{1}{x^2+4x+8}\\,dx$",
    "answer": "\\dfrac{1}{2}\\arctan\\dfrac{x+2}{2}+C",
    "source": "同济高数精调题库 · 二次分母配方反正切积分题型",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "二次分母配方反正切积分题型 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g7-015",
    "sopId": "calc-imp-g7-015",
    "subject": "高数",
    "category": "不定积分",
    "subcategory": "单独对数函数的积分",
    "question": "求不定积分 $\\int \\ln x\\,dx$",
    "answer": "x\\ln x-x+C",
    "source": "同济高数精调题库 · 单独对数函数的积分",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "单独对数函数的积分 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g7-016",
    "sopId": "calc-imp-g7-016",
    "subject": "高数",
    "category": "不定积分",
    "subcategory": "含重一次因子有理积分",
    "question": "求不定积分 $\\int \\dfrac{2x+1}{(x-1)^2}\\,dx$",
    "answer": "2\\ln|x-1|-\\dfrac{3}{x-1}+C",
    "source": "同济高数精调题库 · 含重一次因子有理积分",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "含重一次因子有理积分 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g7-017",
    "sopId": "calc-imp-g7-017",
    "subject": "高数",
    "category": "不定积分",
    "subcategory": "多项式乘复合指数的凑微分",
    "question": "求不定积分 $\\int x e^{x^2}\\,dx$",
    "answer": "\\dfrac{1}{2}e^{x^2}+C",
    "source": "同济高数精调题库 · 多项式乘复合指数的凑微分",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "多项式乘复合指数的凑微分 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g7-018",
    "sopId": "calc-imp-g7-018",
    "subject": "高数",
    "category": "不定积分",
    "subcategory": "多项式乘指数的积分",
    "question": "求不定积分 $\\int x e^x\\,dx$",
    "answer": "(x-1)e^x+C",
    "source": "同济高数精调题库 · 多项式乘指数的积分",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "多项式乘指数的积分 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g7-019",
    "sopId": "calc-imp-g7-019",
    "subject": "高数",
    "category": "不定积分",
    "subcategory": "多项式指数定积分的端点简化",
    "question": "计算定积分 $\\int_0^1 x e^{-x}\\,dx$",
    "answer": "1-\\dfrac{2}{e}",
    "source": "同济高数精调题库 · 多项式指数定积分的端点简化",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "多项式指数定积分的端点简化 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g7-020",
    "sopId": "calc-imp-g7-020",
    "subject": "高数",
    "category": "不定积分",
    "subcategory": "高次多项式乘指数的反复分部",
    "question": "求不定积分 $\\int x^2 e^x\\,dx$",
    "answer": "(x^2-2x+2)e^x+C",
    "source": "同济高数精调题库 · 高次多项式乘指数的反复分部",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "高次多项式乘指数的反复分部 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g9-036",
    "sopId": "calc-imp-g9-036",
    "subject": "高数",
    "category": "定积分几何与物理应用",
    "subcategory": "以水平薄条作柱壳的体积",
    "question": "求由 $y=x^2$、$y=1$ 与 $x=0$（$x\\ge 0$）围成的平面图形绕 $x$ 轴旋转一周所得旋转体体积（用水平薄条柱壳法）",
    "answer": "\\dfrac{4\\pi}{5}",
    "source": "同济高数精调题库 · 以水平薄条作柱壳的体积",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "以水平薄条作柱壳的体积 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g9-037",
    "sopId": "calc-imp-g9-037",
    "subject": "高数",
    "category": "定积分几何与物理应用",
    "subcategory": "分段光滑曲线的弧长",
    "question": "求分段光滑曲线 $y=|x-1|$ 在区间 $[0,3]$ 上的弧长",
    "answer": "3\\sqrt{2}",
    "source": "同济高数精调题库 · 分段光滑曲线的弧长",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "分段光滑曲线的弧长 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g9-038",
    "sopId": "calc-imp-g9-038",
    "subject": "高数",
    "category": "定积分几何与物理应用",
    "subcategory": "区域跨越水平旋转轴的体积",
    "question": "求由曲线 $y=x$、$y=-x$ 与直线 $x=1$ 围成的区域绕 $x$ 轴旋转一周所得旋转体体积",
    "answer": "\\dfrac{\\pi}{3}",
    "source": "同济高数精调题库 · 区域跨越水平旋转轴的体积",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "区域跨越水平旋转轴的体积 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g9-039",
    "sopId": "calc-imp-g9-039",
    "subject": "高数",
    "category": "定积分几何与物理应用",
    "subcategory": "参数曲线弧长",
    "question": "求摆线 $x=a(t-\\sin t),\\,y=a(1-\\cos t)$（$a>0,\\,0\\le t\\le 2\\pi$）一拱的弧长",
    "answer": "8a",
    "source": "同济高数精调题库 · 参数曲线弧长",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "参数曲线弧长 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g9-040",
    "sopId": "calc-imp-g9-040",
    "subject": "高数",
    "category": "定积分几何与物理应用",
    "subcategory": "含参曲线弧长条件反求参数",
    "question": "已知曲线 $y=a x^{3/2}$（$a>0$）在 $x\\in[0,1]$ 上的弧长为 $\\dfrac{14}{9}$，求正数 $a$ 的值",
    "answer": "a=\\dfrac{2\\sqrt{3}}{3}",
    "source": "同济高数精调题库 · 含参曲线弧长条件反求参数",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "含参曲线弧长条件反求参数 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g9-041",
    "sopId": "calc-imp-g9-041",
    "subject": "高数",
    "category": "定积分几何与物理应用",
    "subcategory": "已知平行截面面积的体积",
    "question": "一立体底面为圆 $x^2+y^2\\le R^2$，垂直于 $x$ 轴的任意截面均为正方形，求该立体的体积",
    "answer": "\\dfrac{16}{3}R^3",
    "source": "同济高数精调题库 · 已知平行截面面积的体积",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "已知平行截面面积的体积 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g9-042",
    "sopId": "calc-imp-g9-042",
    "subject": "高数",
    "category": "定积分几何与物理应用",
    "subcategory": "显式x关于y的曲线弧长",
    "question": "求曲线 $x=\\dfrac{2}{3}y^{3/2}$ 在 $y\\in[0,3]$ 上的一段弧长",
    "answer": "\\dfrac{14}{3}",
    "source": "同济高数精调题库 · 显式x关于y的曲线弧长",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "显式x关于y的曲线弧长 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g9-043",
    "sopId": "calc-imp-g9-043",
    "subject": "高数",
    "category": "定积分几何与物理应用",
    "subcategory": "显式y关于x的曲线弧长",
    "question": "求曲线 $y=\\ln(\\cos x)$ 在 $x\\in\\left[0,\\dfrac{\\pi}{4}\\right]$ 上的弧长",
    "answer": "\\ln(\\sqrt{2}+1)",
    "source": "同济高数精调题库 · 显式y关于x的曲线弧长",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "显式y关于x的曲线弧长 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g9-044",
    "sopId": "calc-imp-g9-044",
    "subject": "高数",
    "category": "定积分几何与物理应用",
    "subcategory": "绕平移水平轴的旋转体积",
    "question": "求由 $y=x^2$ 与 $y=1$ 围成的平面图形绕直线 $y=1$ 旋转一周所得旋转体的体积",
    "answer": "\\dfrac{16\\pi}{15}",
    "source": "同济高数精调题库 · 绕平移水平轴的旋转体积",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "绕平移水平轴的旋转体积 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-imp-g9-045",
    "sopId": "calc-imp-g9-045",
    "subject": "高数",
    "category": "定积分几何与物理应用",
    "subcategory": "绕竖直轴的旋转体积",
    "question": "求由 $y=\\sin x$（$0\\le x\\le\\pi$）与 $x$ 轴围成的图形绕 $y$ 轴旋转一周所得旋转体的体积",
    "answer": "2\\pi^2",
    "source": "同济高数精调题库 · 绕竖直轴的旋转体积",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "finalized": "2026-12-17",
    "finalizedAt": "2026-12-17",
    "title": "绕竖直轴的旋转体积 · 典型母题",
    "taught": "2026-12-17"
  },

  {
    "id": "p-indef-subst",
    "sopId": "calc-indef-subst",
    "subject": "高数",
    "category": "不定积分",
    "subcategory": "换元积分法",
    "question": "计算不定积分 \\int \\frac{dx}{x\\sqrt{1+\\ln x}}",
    "answer": "2\\sqrt{1+\\ln x}+C",
    "source": "同济《高等数学》第八版 · 第4章第2节 换元积分法（P189-P203） · 换元积分法校准母题",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 2,
    "taught": "2026-12-19",
    "finalized": "2026-12-19",
    "finalizedAt": "2026-12-19",
    "title": "换元积分法 · 典型母题",
    "bareGaps": [
      "换元算出 2√u + C 后忘记回代原变量 x",
      "不定积分结果漏写任意常数 +C 或系数 2 错算成 1/2"
    ],
    "bare": {
      "content": "**【解析】**\n\n令 $u=1+\\ln x$，则 $du=\\frac{dx}{x}$，所以原积分等于：\n\n$$\\int u^{-1/2}du = 2\\sqrt{u} = 2\\sqrt{1+\\ln x}$$\n\n**【答案】**\n\n$2\\sqrt{1+\\ln x}$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "换元算出 2√u + C 后忘记回代原变量 x",
        "不定积分结果漏写任意常数 +C 或系数 2 错算成 1/2"
      ]
    }
  },

  {
    "id": "p-lhopital-lnx",
    "sopId": "calc-lim-lhopital",
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "洛必达法则求极限",
    "question": "\\lim_{x\\to 1}\\frac{\\ln x}{x-1}",
    "answer": "1",
    "source": "同济《高等数学》第八版 上册 · 习题 1-8",
    "mentor": {
      "name": "张启明",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 2,
    "taught": "2026-11-10",
    "bareGaps": [
      "全文只有 218 字，除「0/0 型」外没有任何解释",
      "没提洛必达的适用前提（去心邻域内可导）",
      "没有验算",
      "没有易错点"
    ],
    "bare": null
  },

  {
    "id": "p-linalg-eigen",
    "sopId": "linalg-eigen",
    "subject": "线性代数",
    "category": "特征值与特征向量",
    "subcategory": "特征值计算",
    "question": "A=\\begin{pmatrix}2&1\\\\1&2\\end{pmatrix}\\text{，求 }A\\text{ 的全部特征值}",
    "answer": "\\lambda_1=3,\\ \\lambda_2=1",
    "answerSource": "derived",
    "source": "教研自拟例题（已用迹与行列式双重验算）",
    "mentor": {
      "name": "王砚秋",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "林可",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 2,
    "taught": "2026-11-28",
    "bareGaps": [
      "没有用「λ₁+λ₂=迹、λ₁λ₂=行列式」复核 —— 这两个条件能立刻发现算错",
      "没有易错点（特征多项式展开时符号写反是最常见的错）"
    ],
    "bare": null
  },

  {
    "id": "p-linalg-inverse",
    "sopId": "linalg-inverse",
    "subject": "线性代数",
    "category": "矩阵求逆与秩",
    "subcategory": "初等变换求逆",
    "question": "A=\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}\\text{，求 }A^{-1}",
    "answer": "\\begin{pmatrix}-2&1\\\\ \\tfrac{3}{2}&-\\tfrac{1}{2}\\end{pmatrix}",
    "answerSource": "derived",
    "source": "教研自拟例题（已用 AA⁻¹=E 验算）",
    "mentor": {
      "name": "王砚秋",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "林可",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 2,
    "taught": "2026-11-28",
    "bareGaps": [
      "用了伴随矩阵公式，没走初等变换 —— 三阶以上这个公式就不适用了",
      "没有验算 AA⁻¹ = E（这是能立刻发现算错的唯一办法）",
      "没提 det A = 0 时逆矩阵不存在这个前置判断"
    ],
    "bare": null
  },

  {
    "id": "p-mono-extrema",
    "sopId": "calc-mono-extrema",
    "subject": "高数",
    "category": "导数应用与含参讨论",
    "subcategory": "单调性与极值",
    "question": "求函数 f(x)=(x-1)^2(x+2) 的单调区间与极值",
    "answer": "增区间 (-\\infty,-1],[1,+\\infty)；减区间 [-1,1]；极大值 f(-1)=4，极小值 f(1)=0",
    "source": "同济《高等数学》第八版 · 第3章第4-5节 函数的单调性与极值（P140-P152） · 单调性与极值校准母题",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 2,
    "taught": "2026-12-19",
    "finalized": "2026-12-19",
    "finalizedAt": "2026-12-19",
    "title": "单调性与极值 · 典型母题",
    "bareGaps": [
      "把两个分开的单调递增区间用并集符号 ∪ 连起来写",
      "只求出驻点就当成极值点，未检验一阶导左右变号或二阶导符号"
    ],
    "bare": {
      "content": "**【解析】**\n\n求导 $f'(x)=3(x-1)(x+1)=0$，得 $x=-1, 1$。\n\n增区间为 $(-\\infty,-1)\\cup(1,+\\infty)$，减区间为 $(-1,1)$。极大值 $4$，极小值 $0$。\n\n**【答案】**\n\n极大值 $4$，极小值 $0$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "把两个分开的单调递增区间用并集符号 ∪ 连起来写",
        "只求出驻点就当成极值点，未检验一阶导左右变号或二阶导符号"
      ]
    }
  },

  {
    "id": "p-multi-extrema",
    "sopId": "calc-multi-extrema",
    "subject": "高数",
    "category": "多元函数极限、微分与极值",
    "subcategory": "多元极值",
    "question": "求二元函数 f(x,y)=x^3-y^3+3x^2+3y^2-9x 的极值",
    "answer": "极大值 f(-3,2)=31，极小值 f(1,0)=-5",
    "source": "同济《高等数学》第八版 · 第9章第8节 多元函数的极值（P111-P116） · 多元极值校准母题",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 2,
    "taught": "2026-12-19",
    "finalized": "2026-12-19",
    "finalizedAt": "2026-12-19",
    "title": "多元极值 · 典型母题",
    "bareGaps": [
      "解出 x 两根和 y 两根后只配对出 2 个驻点，漏掉其余 2 个交叉组合",
      "把 AC-B^2>0 时 A>0 极小、A<0 极大记反"
    ],
    "bare": {
      "content": "**【解析】**\n\n令 $f_x=3x^2+6x-9=0$ 得 $x=1,-3$；令 $f_y=-3y^2+6y=0$ 得 $y=0,2$。\n\n算出 $A=6x+6, B=0, C=-6y+6$，判定得极大值 $f(-3,2)=31$，极小值 $f(1,0)=-5$。\n\n**【答案】**\n\n极大值 $31$，极小值 $-5$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "解出 x 两根和 y 两根后只配对出 2 个驻点，漏掉其余 2 个交叉组合",
        "把 AC-B^2>0 时 A>0 极小、A<0 极大记反"
      ]
    }
  },

  {
    "id": "p-multi-partial",
    "sopId": "calc-multi-partial",
    "subject": "高数",
    "category": "多元函数极限、微分与极值",
    "subcategory": "偏导数计算",
    "question": "设 z=x^y\\ (x>0)，求偏导数 \\frac{\\partial z}{\\partial x} 与 \\frac{\\partial z}{\\partial y}",
    "answer": "\\frac{\\partial z}{\\partial x}=yx^{y-1},\\ \\frac{\\partial z}{\\partial y}=x^y\\ln x",
    "source": "同济《高等数学》第八版 · 第9章第2节 偏导数（P65-P71） · 偏导数计算校准母题",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 2,
    "taught": "2026-12-19",
    "finalized": "2026-12-19",
    "finalizedAt": "2026-12-19",
    "title": "偏导数计算 · 典型母题",
    "bareGaps": [
      "求 ∂z/∂y 时误套幂函数法则写成 y x^{y-1}",
      "混淆偏导数与一元幂指函数全导数"
    ],
    "bare": {
      "content": "**【解析】**\n\n将 $y$ 看作常数得 $\\frac{\\partial z}{\\partial x} = yx^{y-1}$；将 $x$ 看作常数得 $\\frac{\\partial z}{\\partial y} = x^y\\ln x$。\n\n**【答案】**\n\n$z_x=yx^{y-1},\\ z_y=x^y\\ln x$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "求 ∂z/∂y 时误套幂函数法则写成 y x^{y-1}",
        "混淆偏导数与一元幂指函数全导数"
      ]
    }
  },

  {
    "id": "p-multi-total-diff",
    "sopId": "calc-multi-total-diff",
    "subject": "高数",
    "category": "多元函数极限、微分与极值",
    "subcategory": "全微分",
    "question": "设 z=e^{xy}\\sin(x+y)，求全微分 dz 及在点 (0,\\frac{\\pi}{2}) 处的全微分",
    "answer": "dz|_{(0,\\pi/2)}=\\frac{\\pi}{2}dx",
    "source": "同济《高等数学》第八版 · 第9章第3节 全微分（P72-P77） · 全微分校准母题",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 2,
    "taught": "2026-12-19",
    "finalized": "2026-12-19",
    "finalizedAt": "2026-12-19",
    "title": "全微分 · 典型母题",
    "bareGaps": [
      "未说明偏导连续保证可微就直接套公式",
      "代入具体点后忘记保留微分符号 dx，把全微分写成了纯数字"
    ],
    "bare": {
      "content": "**【解析】**\n\n$z_x = e^{xy}(y\\sin(x+y)+\\cos(x+y))$，$z_y = e^{xy}(x\\sin(x+y)+\\cos(x+y))$。\n\n代入 $(0,\\frac{\\pi}{2})$ 得 $z_x=\\frac{\\pi}{2},\\ z_y=0$，故 $dz = \\frac{\\pi}{2}dx$。\n\n**【答案】**\n\n$\\frac{\\pi}{2}dx$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "未说明偏导连续保证可微就直接套公式",
        "代入具体点后忘记保留微分符号 dx，把全微分写成了纯数字"
      ]
    }
  },

  {
    "id": "p-ode-first-linear",
    "sopId": "calc-ode-first-linear",
    "subject": "高数",
    "category": "常微分方程与综合反求",
    "subcategory": "一阶线性微分方程",
    "question": "求微分方程 y'+\\frac{1}{x}y=\\frac{\\sin x}{x}\\ (x>0) 满足初值条件 y(\\pi)=1 的特解",
    "answer": "y=\\frac{\\pi - 1 - \\cos x}{x}",
    "source": "同济《高等数学》第八版 · 第7章第4节 一阶线性微分方程（P307-P312） · 一阶线性微分方程校准母题",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 2,
    "taught": "2026-12-19",
    "finalized": "2026-12-19",
    "finalizedAt": "2026-12-19",
    "title": "一阶线性微分方程 · 典型母题",
    "bareGaps": [
      "套通解公式时把常数 C 写在 e^{-∫Pdx} 括号外面",
      "代初值 x=π 时算错 cos π = -1 的符号"
    ],
    "bare": {
      "content": "**【解析】**\n\n套用一阶线性微分方程公式，得通解 $y = \\frac{-\\cos x}{x} + C$。\n\n代入 $y(\\pi)=1$ 得 $C = 1 - \\frac{1}{\\pi}$，故 $y = -\\frac{\\cos x}{x} + 1 - \\frac{1}{\\pi}$。\n\n**【答案】**\n\n$y = -\\frac{\\cos x}{x} + 1 - \\frac{1}{\\pi}$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "套通解公式时把常数 C 写在 e^{-∫Pdx} 括号外面",
        "代初值 x=π 时算错 cos π = -1 的符号"
      ]
    }
  },

  {
    "id": "p-ode-second-const",
    "sopId": "calc-ode-second-const",
    "subject": "高数",
    "category": "常微分方程与综合反求",
    "subcategory": "二阶常系数线性方程",
    "question": "求二阶常系数线性微分方程 y''-3y'+2y=e^x 的通解",
    "answer": "y=C_1 e^x + C_2 e^{2x} - x e^x",
    "source": "同济《高等数学》第八版 · 第7章第7-8节 常系数线性微分方程（P330-P346） · 二阶常系数线性方程校准母题",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 2,
    "taught": "2026-12-19",
    "finalized": "2026-12-19",
    "finalizedAt": "2026-12-19",
    "title": "二阶常系数线性方程 · 典型母题",
    "bareGaps": [
      "未比对 λ=1 是特征根而误设特解 y*=Ae^x 导致无解",
      "只求出特解 y*=-xe^x 而忘记加上齐次通解 C_1 e^x + C_2 e^{2x}"
    ],
    "bare": {
      "content": "**【解析】**\n\n特征根 $r_1=1, r_2=2$，齐次通解 $Y=C_1 e^x + C_2 e^{2x}$。\n\n设特解 $y^* = A e^x$，代入得 $(A-3A+2A)e^x = e^x$，无解；改设 $y^*=Axe^x$ 解得 $A=-1$。\n\n**【答案】**\n\n$y = C_1 e^x + C_2 e^{2x} - xe^x$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "未比对 λ=1 是特征根而误设特解 y*=Ae^x 导致无解",
        "只求出特解 y*=-xe^x 而忘记加上齐次通解 C_1 e^x + C_2 e^{2x}"
      ]
    }
  },

  {
    "id": "p-prob-bayes",
    "sopId": "prob-bayes",
    "subject": "概率论",
    "category": "条件概率与全概率公式",
    "subcategory": "全概率与贝叶斯",
    "question": "\\text{某病患病率 }0.1\\%\\text{，检测真阳性率 }99\\%\\text{，假阳性率 }5\\%\\text{。}\\text{某人检出阳性，求他实际患病的概率。}",
    "answer": "P(A|B)=\\frac{0.99\\times0.001}{0.99\\times0.001+0.05\\times0.999}\\approx1.94\\%",
    "answerSource": "derived",
    "source": "教研自拟例题（基础率谬误经典设定）",
    "mentor": {
      "name": "陈允之",
      "title": "教授",
      "school": "同济大学",
      "dept": "统计系"
    },
    "student": {
      "name": "苏芮",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 3,
    "taught": "2026-11-28",
    "bareGaps": [
      "推导很完整，但没有易错点（把 P(D|+) 和 P(+|D) 搞反是这一章最高频的错）",
      "没说明「为什么先验概率这么低」这类可迁移的判断依据"
    ],
    "bare": null
  },

  {
    "id": "p-prob-expectation",
    "sopId": "prob-expectation",
    "subject": "概率论",
    "category": "期望、方差与协方差",
    "subcategory": "期望与方差",
    "question": "X\\sim B\\left(3,\\tfrac{1}{2}\\right)\\text{，求 }E(X)\\text{ 与 }D(X)",
    "answer": "E(X)=\\tfrac{3}{2},\\ D(X)=\\tfrac{3}{4}",
    "answerSource": "derived",
    "source": "教研自拟例题（已按定义逐项求和验算）",
    "mentor": {
      "name": "陈允之",
      "title": "教授",
      "school": "同济大学",
      "dept": "统计系"
    },
    "student": {
      "name": "苏芮",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 2,
    "taught": "2026-11-28",
    "bareGaps": [
      "直接套 E=np、D=np(1−p)，没说明这两个公式从哪来 —— 换个分布就不会了",
      "没有验算（按定义逐项求和可以核对）",
      "没有易错点（把 D(X) 写成 np 是常见错误）"
    ],
    "bare": null
  },

  {
    "id": "p-seq-monotone-bound",
    "sopId": "calc-seq-monotone-bound",
    "subject": "高数",
    "category": "数列极限",
    "subcategory": "单调有界原理",
    "question": "设 x_1=\\sqrt{2},\\ x_{n+1}=\\sqrt{2+x_n}\\ (n=1,2,\\cdots)，证明 \\{x_n\\} 收敛并求 \\lim_{n\\to\\infty}x_n",
    "answer": "2",
    "source": "同济《高等数学》第八版 · 第1章第6节 极限存在准则（P45-P47） · 单调有界原理校准母题",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 2,
    "taught": "2026-12-19",
    "finalized": "2026-12-19",
    "finalizedAt": "2026-12-19",
    "title": "单调有界原理 · 典型母题",
    "bareGaps": [
      "未先证明数列收敛就直接对递推式两边取极限（循环论证）",
      "解出 A=2 和 A=-1 后未用保号性说明舍去负根"
    ],
    "bare": {
      "content": "**【解析】**\n\n设 $\\lim_{n\\to\\infty} x_n = A$，对递推式两边取极限得 $A = \\sqrt{2+A}$。\n\n平方得 $A^2 - A - 2 = 0$，解得 $A = 2$（舍去负根）。\n\n**【答案】**\n\n$2$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "未先证明数列收敛就直接对递推式两边取极限（循环论证）",
        "解出 A=2 和 A=-1 后未用保号性说明舍去负根"
      ]
    }
  },

  {
    "id": "p-seq-monotone",
    "sopId": "calc-seq-monotone",
    "subject": "高数",
    "category": "数列极限",
    "subcategory": "单调有界求递推极限",
    "question": "x_{1}=\\sqrt{2},\\ x_{n+1}=\\sqrt{2+x_{n}}\\ (n\\ge 1)\\text{，证明}\\lim_{n\\to\\infty}x_{n}\\text{存在并求其值}",
    "answer": "2",
    "source": "同济《高等数学》第八版 上册 · 习题 1-6 第 5 题",
    "mentor": {
      "name": "王振华",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "taught": "2026-11-28",
    "bareGaps": [
      "结构完整，但没有验算（没代几个 n 值确认真的收敛到 2）",
      "没说清「为什么必须先猜极限再证」，学生容易直接解方程就算完",
      "没有易错点（上界取错会导致单调性证不出来）"
    ],
    "bare": null
  },

  {
    "id": "p-seq-squeeze",
    "sopId": "calc-seq-squeeze",
    "subject": "高数",
    "category": "数列极限",
    "subcategory": "夹逼定理",
    "question": "\\lim_{n\\to\\infty}(\\frac{1}{\\sqrt{n^2+1}}+\\frac{1}{\\sqrt{n^2+2}}+\\cdots+\\frac{1}{\\sqrt{n^2+n}})",
    "answer": "1",
    "source": "同济《高等数学》第八版 · 第1章第6节 极限存在准则（P43-P45） · 夹逼定理校准母题",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 2,
    "taught": "2026-12-19",
    "finalized": "2026-12-19",
    "finalizedAt": "2026-12-19",
    "title": "夹逼定理 · 典型母题",
    "bareGaps": [
      "对无穷多项和错误使用有限加法法则逐项取极限得 0",
      "放缩过宽导致左右两头极限不相等却强行下结论"
    ],
    "bare": {
      "content": "**【解析】**\n\n放缩得 $\\frac{n}{\\sqrt{n^2+n}} \\le S_n \\le \\frac{n}{\\sqrt{n^2+1}}$，两端极限都是 $1$，故原极限为 $1$。\n\n**【答案】**\n\n$1$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "对无穷多项和错误使用有限加法法则逐项取极限得 0",
        "放缩过宽导致左右两头极限不相等却强行下结论"
      ]
    }
  },

  {
    "id": "p-t191",
    "subject": "高数",
    "category": "中值定理与微分证明",
    "subcategory": "罗尔定理应用",
    "sopId": "calc-t191",
    "question": "设 f(x) 在 [0,1] 上连续，在 (0,1) 内可导，且 f(0)=0，f(1)=1，证明存在 \\xi\\in(0,1) 使 f'(\\xi)=2\\xi",
    "answer": "\\text{令 }g(x)=f(x)-x^2\\text{，由罗尔定理得证}",
    "answerSource": "derived",
    "source": "同济《高等数学》第八版 上册 · 第3章第1节 微分中值定理（P128-P134） · T191 校准母题",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "taught": "2026-12-10",
    "bareGaps": [
      "辅助函数漏减 $x^2$ 导致端点值不相等",
      "未交代闭区间连续与开区间可导条件直接套用罗尔定理"
    ]
  },

  {
    "id": "p-t192",
    "subject": "高数",
    "category": "中值定理与微分证明",
    "subcategory": "拉格朗日中值定理",
    "sopId": "calc-t192",
    "question": "设 f(x) 在 [0,1] 上二阶可导，f(0)=f(1)=0 且 \\min_{x\\in[0,1]} f(x)=-1，证明存在 \\xi\\in(0,1) 使 f''(\\xi)\\ge 8",
    "answer": "\\text{在最小值点 }c\\text{ 处二阶泰勒展开，得 }f''(\\xi)\\ge 8",
    "answerSource": "derived",
    "source": "同济《高等数学》第八版 上册 · 第3章第3节 泰勒公式（P138-P143） · T192 校准母题",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "taught": "2026-12-10",
    "bareGaps": [
      "在端点 $0$ 或 $1$ 处展开，导致无法消去未知的 $f'(0)$",
      "忽略 $\\max(c,1-c)\\ge 1/2$ 的最坏情况分析，只得到 $f''(\\xi)\\ge 2$"
    ]
  },

  {
    "id": "p-t193",
    "subject": "高数",
    "category": "中值定理与微分证明",
    "subcategory": "拉格朗日中值定理",
    "sopId": "calc-t193",
    "question": "设 f(x) 在 [-1,1] 上三阶可导，f(-1)=0, f(1)=2, f'(0)=0，证明存在 \\xi\\in(-1,1) 使 f'''(\\xi)\\ge 3",
    "answer": "\\text{在 }x=0\\text{ 处三阶泰勒展开作差消偶次项，得 }f'''(\\xi)\\ge 3",
    "answerSource": "derived",
    "source": "同济《高等数学》第八版 上册 · 第3章第3节 泰勒公式（P140-P144） · T193 校准母题",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "taught": "2026-12-10",
    "bareGaps": [
      "误把 $\\xi_1$ 和 $\\xi_2$ 当成同一个点 $\\xi$ 合并",
      "忘记把两个端点代入后再作差消去 $f(0)$ 和 $f''(0)$"
    ]
  },

  {
    "id": "p-t194",
    "subject": "高数",
    "category": "中值定理与微分证明",
    "subcategory": "拉格朗日中值定理",
    "sopId": "calc-t194",
    "question": "证明：当 x>0 时，x-\\frac{x^2}{2} < \\ln(1+x) < x",
    "answer": "\\text{由拉格朗日余项符号直接放缩得 }x-\\frac{x^2}{2}<\\ln(1+x)<x",
    "answerSource": "derived",
    "source": "同济《高等数学》第八版 上册 · 第3章第3节 泰勒公式（P141） · T194 校准母题",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "taught": "2026-12-10",
    "bareGaps": [
      "忽略 $x>0$ 时 $\\xi\\in(0,x)$ 严格大于 $0$ 导致的放缩方向出错",
      "把带佩亚诺余项的局部展开直接当成全局不等式使用"
    ]
  },

  {
    "id": "p-t195",
    "subject": "高数",
    "category": "中值定理与微分证明",
    "subcategory": "拉格朗日中值定理",
    "sopId": "calc-t195",
    "question": "设 f(x) 在 [0,1] 上二阶可导且 |f''(x)|\\le M，证明 \\left|f'(x)-f(1)+f(0)\\right|\\le M",
    "answer": "\\text{在 }x\\text{ 处展开 }f(1),f(0)\\text{ 并消去 }f(x)\\text{ 后放缩得 }\\le M",
    "answerSource": "derived",
    "source": "同济《高等数学》第八版 上册 · 第3章第3节 泰勒公式（P142） · T195 校准母题",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "taught": "2026-12-10",
    "bareGaps": [
      "展开点选在 $0$ 或 $1$ 而非 $x$，导致凑不出 $f'(x)$",
      "忘记绝对值三角不等式 $|a-b|\\le |a|+|b|$"
    ]
  },

  {
    "id": "p-t196",
    "subject": "高数",
    "category": "中值定理与微分证明",
    "subcategory": "拉格朗日中值定理",
    "sopId": "calc-t196",
    "question": "用三阶泰勒公式近似计算 \\sin 18^\\circ，并估计其截断误差",
    "answer": "\\sin 18^\\circ \\approx \\frac{\\pi}{10}-\\frac{\\pi^3}{6000}\\approx 0.3090,\\ |R_3|\\le \\frac{(\\pi/10)^5}{120}<2.6\\times 10^{-5}",
    "answerSource": "derived",
    "source": "同济《高等数学》第八版 上册 · 第3章第3节 泰勒公式（P140-P143） · T196 校准母题",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "taught": "2026-12-10",
    "bareGaps": [
      "忘记将角度 $18^\\circ$ 转换为弧度 $\\pi/10$ 直接代入",
      "误把四阶余项系数当成 $4!=24$，未利用正弦奇函数特性升阶到 $5!=120$"
    ]
  },

  {
    "id": "p-t197",
    "subject": "高数",
    "category": "中值定理与微分证明",
    "subcategory": "拉格朗日中值定理",
    "sopId": "calc-t197",
    "question": "设 f(x) 在 (a,b) 内满足 f''(x)>0，证明对任意 x_1,x_2\\in(a,b) 有 f\\left(\\frac{x_1+x_2}{2}\\right) \\le \\frac{f(x_1)+f(x_2)}{2}",
    "answer": "\\text{在中点 }c=\\frac{x_1+x_2}{2}\\text{ 处二阶展开相加即得}",
    "answerSource": "derived",
    "source": "同济《高等数学》第八版 上册 · 第3章第4节 函数的单调性与曲线的凹凸性（P146-P148） · T197 校准母题",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "taught": "2026-12-10",
    "bareGaps": [
      "试图用单调性直接推凹凸性而跳过泰勒展开或拉格朗日中值作差",
      "漏写 $x_1=x_2$ 时的退化取等说明"
    ]
  },

  {
    "id": "p-t198",
    "subject": "高数",
    "category": "中值定理与微分证明",
    "subcategory": "拉格朗日中值定理",
    "sopId": "calc-t198",
    "question": "设 f(x) 在 [0,+\\infty) 上二阶可导，f(0)=0 且 f''(x)>0，证明对任意 0<a<b 有 \\frac{f(a)}{a} < \\frac{f(b)}{b}",
    "answer": "\\text{由拉格朗日中值定理与 }f'(x)\\text{ 单调递增直接比较差商}",
    "answerSource": "derived",
    "source": "同济《高等数学》第八版 上册 · 第3章第4节（P146-P148） · T198 校准母题",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "taught": "2026-12-10",
    "bareGaps": [
      "把 $f'(x)>0$ 与 $f''(x)>0$ 混淆，误以为 $f(x)$ 本身单调增就能推出 $f(x)/x$ 增",
      "忘记利用 $f(0)=0$ 将 $f(x)$ 写成 $f(x)-f(0)$"
    ]
  },

  {
    "id": "p-t199",
    "subject": "高数",
    "category": "中值定理与微分证明",
    "subcategory": "柯西中值定理",
    "sopId": "calc-t199",
    "question": "设 f(x) 在 [0,1] 上连续、(0,1) 内可导，f(0)=0, f(1)=1，证明存在不同的 \\xi,\\eta\\in(0,1) 使 \\frac{1}{f'(\\xi)}+\\frac{1}{f'(\\eta)}=2",
    "answer": "\\text{先由连续性定 }f(c)=\\frac{1}{2}\\text{，再分段用拉格朗日或柯西中值定理得证}",
    "answerSource": "derived",
    "source": "同济《高等数学》第八版 上册 · 第3章第1节 微分中值定理（P131-P134） · T199 校准母题",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "taught": "2026-12-10",
    "bareGaps": [
      "直接在 $[0,1]$ 上用两次定理，无法证明 $\\xi\\neq\\eta$",
      "把分点 $c$ 选成固定中点 $1/2$ 而非函数值 $f(c)=1/2$，导致倒数无法消去 $f(1/2)$"
    ]
  },

  {
    "id": "p-t200",
    "subject": "高数",
    "category": "中值定理与微分证明",
    "subcategory": "罗尔定理应用",
    "sopId": "calc-t200",
    "question": "设 f(x) 在 (a,b) 内可导，且 \\lim_{x\\to a^+}f(x)=\\lim_{x\\to b^-}f(x)=+\\infty，证明存在 \\xi\\in(a,b) 使 f'(\\xi)=0",
    "answer": "\\text{由极限保号性截取闭子区间 }[a_1,b_1]\\text{ 取最小值，再由费马引理得 }f'(\\xi)=0",
    "answerSource": "derived",
    "source": "同济《高等数学》第八版 上册 · 第1章第10节 & 第3章第1节 · T200 校准母题",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "taught": "2026-12-10",
    "bareGaps": [
      "直接在开区间 $(a,b)$ 上套用闭区间最值定理",
      "未排除最小值出现在截断端点 $a_1,b_1$ 的情况"
    ]
  },

  {
    "id": "p-t261",
    "sopId": "calc-t261",
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "变上限积分求导",
    "question": "求 F(x) = \\int_0^x (x-t)e^t\\,dt 的极值",
    "answer": "x=0\\text{ 为极小值点，极小值 }F(0)=0",
    "source": "同济《高等数学》第八版 上册 · 第5章第2节 微积分基本公式 · T261 校准母题",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "taught": "2026-12-07",
    "bareGaps": [
      "直接套变上限求导公式而忘记先拆出被积函数里的外变量 x",
      "偶次重根驻点未检验左右导数是否变号就误判为极值点",
      "多个分离单调区间使用并集符号 ∪ 连接"
    ],
    "bare": null
  },

  {
    "id": "p-t262",
    "sopId": "calc-t262",
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "变上限积分求导",
    "question": "求 y = \\int_0^x (t^2 - 2t)\\,dt 的凹凸区间与拐点",
    "answer": "\\text{上凸 }(-\\infty,1)\\text{，下凹 }(1,+\\infty)\\text{，拐点 }\\left(1,-\\frac{2}{3}\\right)",
    "source": "同济《高等数学》第八版 上册 · 第5章第2节 微积分基本公式 · T262 校准母题",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "taught": "2026-12-07",
    "bareGaps": [
      "拐点只写了横坐标 x=1，遗漏纵坐标 y(1)=-2/3",
      "二阶导等于 0 的点未检查两侧是否变号就下结论为拐点",
      "凹凸符号说明与同济教材定义混淆且未写出区间分隔"
    ],
    "bare": null
  },

  {
    "id": "p-t263",
    "sopId": "calc-t263",
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "变上限积分求导",
    "question": "对 x\\ge 0，已知 \\int_0^{x^2} f(t)\\,dt = x^3 + x^4，求 f(x)",
    "answer": "f(x) = \\frac{3}{2}\\sqrt{x} + 2x \\quad (x\\ge 0)",
    "source": "同济《高等数学》第八版 上册 · 第5章第2节 微积分基本公式 · T263 校准母题",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "taught": "2026-12-07",
    "bareGaps": [
      "直接两边对 x 求导得到 f(x^2)·2x 后，忘记替换变量还原 f(x)",
      "忽略上下限相等时的基点相容性检验，以及定义域边界 x≥0"
    ],
    "bare": null
  },

  {
    "id": "p-t264",
    "sopId": "calc-t264",
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "变上限积分求导",
    "question": "已知 f(x) + 2\\int_0^x f(t)\\,dt = e^x，求 f(x)",
    "answer": "f(x) = \\frac{2}{3}e^{-2x} + \\frac{1}{3}e^x",
    "source": "同济《高等数学》第八版 上册 · 第5章第2节 微积分基本公式 · T264 校准母题",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "taught": "2026-12-07",
    "bareGaps": [
      "只给出 f(x) 连续，未说明为何可直接两边求导（连续反推可导环节缺失）",
      "求导化为微分方程后漏掉由基点 x=0 确定的初值 f(0)=1"
    ],
    "bare": null
  },

  {
    "id": "p-t265",
    "sopId": "calc-t265",
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "变上限积分求导",
    "question": "已知连续函数 f(x) 满足 f(x) = 1 + \\int_0^x e^{x-t} f(t)\\,dt，求 f(x)",
    "answer": "f(x) = \\frac{1}{2}e^{2x} + \\frac{1}{2}",
    "source": "同济《高等数学》第八版 上册 · 第5章第2节 微积分基本公式 · T265 校准母题",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "taught": "2026-12-07",
    "bareGaps": [
      "把被积函数中的外变量 x 当成常量直接套变上限求导公式，漏掉 e^x 乘积求导项",
      "遇到 f(xt) 缩放核时未声明 x≠0 就除零，或跨奇异点未分 C_+、C_- 讨论"
    ],
    "bare": null
  },

  {
    "id": "p-t266",
    "sopId": "calc-t266",
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "变上限积分求导",
    "question": "已知 f(x) + \\int_0^x dt \\int_0^t f(u)\\,du = 1 + x，求 f(x)",
    "answer": "f(x) = \\cos x + \\sin x",
    "source": "同济《高等数学》第八版 上册 · 第5章第2节 微积分基本公式 · T266 校准母题",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "taught": "2026-12-07",
    "bareGaps": [
      "直接一次求导漏掉外层 dt 剥离，或直接套用公式误认为结果是一阶导",
      "两次求导得到二阶方程 f''+f=0 后，漏求初值 f'(0)=1 导致通解常数无法确定"
    ],
    "bare": null
  },

  {
    "id": "p-t267",
    "sopId": "calc-t267",
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "牛顿-莱布尼茨公式",
    "question": "比较定积分 I_1 = \\int_0^1 x^2\\,dx 与 I_2 = \\int_0^1 x^3\\,dx 的大小",
    "answer": "I_1 > I_2",
    "source": "同济《高等数学》第八版 上册 · 第5章第1节 定积分的概念与性质 · T267 校准母题",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "taught": "2026-12-07",
    "bareGaps": [
      "只在区间端点处比较被积函数值而未确认整个积分区间内的大小关系",
      "积分上下限大小关系搞反（当 a>b 时保号性/比较性质方向反转）"
    ],
    "bare": null
  },

  {
    "id": "p-t268",
    "sopId": "calc-t268",
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "牛顿-莱布尼茨公式",
    "question": "设 f\\in C[0,1] 且 \\int_0^1 f(x)\\,dx = 0，证明存在 \\xi\\in(0,1) 使 f(\\xi) + \\int_0^\\xi f(t)\\,dt = 0",
    "answer": "\\text{令 }H(x)=e^{x-1}\\int_0^x f(t)\\,dt\\text{，由罗尔定理得证}",
    "source": "同济《高等数学》第八版 上册 · 第5章第1节 定积分的概念与性质 · T268 校准母题",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "taught": "2026-12-07",
    "bareGaps": [
      "仅用积分中值定理得到区间 [0,1] 内的闭区间点，无法保证 ξ∈(0,1) 开区间",
      "构造辅助函数时凑错积分因子（e^x 与 e^{-x} 符号搞反）"
    ],
    "bare": null
  },

  {
    "id": "p-t269",
    "sopId": "calc-t269",
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "反常积分",
    "question": "计算无穷区间反常积分 \\int_0^{+\\infty} \\frac{dx}{1+x^2}",
    "answer": "\\frac{\\pi}{2}",
    "source": "同济《高等数学》第八版 上册 · 第5章第4节 反常积分 · T269 校准母题",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "taught": "2026-12-07",
    "bareGaps": [
      "未写出极限过程 lim_{b→+∞} 就直接把 +∞ 当普通数字代入牛顿-莱布尼茨公式",
      "双侧无穷区间 (-∞,+∞) 拆分成两段时，未各自独立取极限（直接对称取 lim_{R→+∞} ∫_{-R}^R 是柯西主值，非反常积分收敛定义）"
    ],
    "bare": null
  },

  {
    "id": "p-t270",
    "sopId": "calc-t270",
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "反常积分",
    "question": "计算有限端点瑕积分 \\int_0^1 \\frac{dx}{\\sqrt{x(1-x)}}",
    "answer": "\\pi",
    "source": "同济《高等数学》第八版 上册 · 第5章第4节 反常积分 · T270 校准母题",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "taught": "2026-12-07",
    "bareGaps": [
      "遗漏积分区间端点或内部存在的无界间断点（瑕点），直接套正常牛顿-莱布尼茨公式",
      "双端点同时为瑕点时未拆分讨论，或换元时忽视区间端点趋近方向"
    ],
    "bare": null
  },

  {
    "id": "p-tan-sin",
    "sopId": "calc-equiv-tan-sin",
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "tan 减 sin 型极限",
    "question": "\\lim_{x\\to 0}\\frac{\\tan x-\\sin x}{\\sin^{3}x}",
    "answer": "\\dfrac{1}{2}",
    "source": "同济《高等数学》第八版 上册 · 习题 1-7 第 5(3) 题",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "陈默",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 1,
    "taught": "2026-11-28",
    "bareGaps": [
      "变形很巧，但没解释「为什么想到先提 sin 公因式」",
      "没有验算",
      "没有易错点（tan x − sin x 不能各自替换成 x − x 这一点没提）"
    ],
    "bare": null
  },

  {
    "id": "p-taylor-sinx",
    "sopId": "calc-lim-taylor",
    "subject": "高数",
    "category": "函数极限与局部展开",
    "subcategory": "泰勒展开求极限",
    "question": "\\lim_{x\\to 0}\\frac{\\sin x-x}{x^{3}}",
    "answer": "-\\dfrac{1}{6}",
    "source": "同济《高等数学》第八版 上册 · 习题 1-7",
    "mentor": {
      "name": "张启明",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "陈默",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 3,
    "taught": "2026-11-12",
    "bareGaps": [
      "直接套泰勒公式，没说为什么不用等价无穷小或洛必达",
      "没判断展开的前提（sin x 在 x=0 邻域内是否可展）",
      "没说为什么展开到 3 阶 —— 换个分母就无从下手",
      "没有验算，答案对不对仅凭它自己说"
    ],
    "bare": null
  },

  {
    "id": "p-vol-revolution",
    "sopId": "calc-vol-revolution",
    "subject": "高数",
    "category": "定积分几何与物理应用",
    "subcategory": "旋转体体积",
    "question": "求由曲线 y=x^2 与直线 y=x 所围图形绕 x 轴旋转一周所得旋转体的体积",
    "answer": "\\frac{2\\pi}{15}",
    "source": "同济《高等数学》第八版 · 第6章第2节 旋转体的体积（P280-P283） · 旋转体体积校准母题",
    "mentor": {
      "name": "李文渊",
      "title": "教授",
      "school": "同济大学",
      "dept": "数学系"
    },
    "student": {
      "name": "周航",
      "role": "硕士研究生",
      "school": "同济大学"
    },
    "rounds": 2,
    "taught": "2026-12-19",
    "finalized": "2026-12-19",
    "finalizedAt": "2026-12-19",
    "title": "旋转体体积 · 典型母题",
    "bareGaps": [
      "把圆环面积 π(R²-r²) 误写成 π(R-r)²（直接算成 π/30 错答案）",
      "旋转体体积公式漏乘常数 π"
    ],
    "bare": {
      "content": "**【解析】**\n\n交点为 $x=0, 1$，由旋转体体积公式：\n\n$$V = \\pi\\int_0^1 (x - x^2)^2\\,dx = \\pi\\left[\\frac{x^3}{3}-\\frac{x^4}{2}+\\frac{x^5}{5}\\right]_0^1 = \\frac{\\pi}{30}$$\n\n**【答案】**\n\n$\\frac{\\pi}{30}$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "把圆环面积 π(R²-r²) 误写成 π(R-r)²（直接算成 π/30 错答案）",
        "旋转体体积公式漏乘常数 π"
      ]
    }
  },

];

/** 按小类取题（学科页 → 小类 → 题列表） */
function problemsOfSub(subName) {
  return CLASSIC_PROBLEMS.filter(p => p.subcategory === subName);
}

/** 按大类取题数 */
function countProblemsOfCategory(subjectName, categoryName) {
  return CLASSIC_PROBLEMS.filter(
    p => p.subject === subjectName && p.category === categoryName
  ).length;
}

/** 按学科取题数 */
function countProblemsOfSubject(subjectName) {
  return CLASSIC_PROBLEMS.filter(p => p.subject === subjectName).length;
}

if (typeof window !== 'undefined') {
  window.CLASSIC_PROBLEMS = CLASSIC_PROBLEMS;
  window.problemsOfSub = problemsOfSub;
  window.countProblemsOfCategory = countProblemsOfCategory;
  window.countProblemsOfSubject = countProblemsOfSubject;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { CLASSIC_PROBLEMS, problemsOfSub, countProblemsOfCategory, countProblemsOfSubject };
}
