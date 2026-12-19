/**
 * 经典题 · 目录与署名
 * ⚠ 构建产物，请勿直接编辑。
 * 生成时间：2026-12-19T09:57:07.000Z
 * 条目数：432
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
    "id": "p-t001",
    "sopId": "calc-t001",
    "subject": "高数",
    "category": "函数、连续与间断",
    "subcategory": "根式与分式复合的定义域",
    "question": "求函数 f(x)=\\frac{\\sqrt{4-x^2}}{x-1} 的定义域",
    "answer": "[-2,1)\\cup(1,2]",
    "source": "同济《高等数学》第八版 · 第1章 函数与极限（P1-P67） · T001 校准母题",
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
    "title": "根式与分式复合的定义域 · 典型母题",
    "bareGaps": [
      "忘记挖掉分母零点 x=1",
      "把偶次根式 ≥0 误写成严格 >0 丢掉端点"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$[-2,1)\\cup(1,2]$$\n\n**【答案】**\n\n$$[-2,1)\\cup(1,2]$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "忘记挖掉分母零点 x=1",
        "把偶次根式 ≥0 误写成严格 >0 丢掉端点"
      ]
    }
  },

  {
    "id": "p-t002",
    "sopId": "calc-t002",
    "subject": "高数",
    "category": "函数、连续与间断",
    "subcategory": "对数嵌套函数的定义域",
    "question": "求函数 f(x)=\\ln(\\ln x) 的定义域",
    "answer": "(1,+\\infty)",
    "source": "同济《高等数学》第八版 · 第1章 函数与极限（P1-P67） · T002 校准母题",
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
    "title": "对数嵌套函数的定义域 · 典型母题",
    "bareGaps": [
      "误把 ln x ≥ 0 写进去导致多含端点 x=1",
      "只看了内层 x>0 忘记外层 ln x>0"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$(1,+\\infty)$$\n\n**【答案】**\n\n$$(1,+\\infty)$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "误把 ln x ≥ 0 写进去导致多含端点 x=1",
        "只看了内层 x>0 忘记外层 ln x>0"
      ]
    }
  },

  {
    "id": "p-t003",
    "sopId": "calc-t003",
    "subject": "高数",
    "category": "函数、连续与间断",
    "subcategory": "反三角函数复合的定义域",
    "question": "求函数 f(x)=\\arcsin\\frac{x-1}{2} 的定义域",
    "answer": "[-1,3]",
    "source": "同济《高等数学》第八版 · 第1章 函数与极限（P1-P67） · T003 校准母题",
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
    "title": "反三角函数复合的定义域 · 典型母题",
    "bareGaps": [
      "忘记 arcsin 内层需满足 [-1,1] 闭区间限制",
      "解不等式时左右两边漏加 1"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$[-1,3]$$\n\n**【答案】**\n\n$$[-1,3]$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "忘记 arcsin 内层需满足 [-1,1] 闭区间限制",
        "解不等式时左右两边漏加 1"
      ]
    }
  },

  {
    "id": "p-t004",
    "sopId": "calc-t004",
    "subject": "高数",
    "category": "函数、连续与间断",
    "subcategory": "分段内层复合函数的定义域",
    "question": "设 f(u) 定义域为 [0,1]，求 f(|x-1|) 的定义域",
    "answer": "[0,2]",
    "source": "同济《高等数学》第八版 · 第1章 函数与极限（P1-P67） · T004 校准母题",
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
    "title": "分段内层复合函数的定义域 · 典型母题",
    "bareGaps": [
      "把 f 的定义域直接当成 x 的取值范围",
      "去绝对值不等式漏掉负半支 -1≤x-1"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$[0,2]$$\n\n**【答案】**\n\n$$[0,2]$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "把 f 的定义域直接当成 x 的取值范围",
        "去绝对值不等式漏掉负半支 -1≤x-1"
      ]
    }
  },

  {
    "id": "p-t005",
    "sopId": "calc-t005",
    "subject": "高数",
    "category": "函数、连续与间断",
    "subcategory": "由复合关系反求函数表达式",
    "question": "已知 f(x+\\frac{1}{x})=x^2+\\frac{1}{x^2}，求 f(x) 的表达式及定义域",
    "answer": "f(x)=x^2-2\\ (|x|\\ge 2)",
    "source": "同济《高等数学》第八版 · 第1章 函数与极限（P1-P67） · T005 校准母题",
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
    "title": "由复合关系反求函数表达式 · 典型母题",
    "bareGaps": [
      "只写出 f(x)=x²-2 而漏写定义域 |x|≥2",
      "忽略 x<0 时的负值域 t≤-2"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$f(x)=x^2-2\\ (|x|\\ge 2)$$\n\n**【答案】**\n\n$$f(x)=x^2-2\\ (|x|\\ge 2)$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "只写出 f(x)=x²-2 而漏写定义域 |x|≥2",
        "忽略 x<0 时的负值域 t≤-2"
      ]
    }
  },

  {
    "id": "p-t006",
    "sopId": "calc-t006",
    "subject": "高数",
    "category": "函数、连续与间断",
    "subcategory": "反函数表达式与定义域",
    "question": "求函数 y=\\frac{e^x-e^{-x}}{2} 的反函数",
    "answer": "y=\\ln(x+\\sqrt{x^2+1})\\ (x\\in\\mathbb{R})",
    "source": "同济《高等数学》第八版 · 第1章 函数与极限（P1-P67） · T006 校准母题",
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
    "title": "反函数表达式与定义域 · 典型母题",
    "bareGaps": [
      "解二次方程未舍去负根 y-√(y²+1)",
      "忘记互换 x 与 y 或漏写定义域"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$y=\\ln(x+\\sqrt{x^2+1})\\ (x\\in\\mathbb{R})$$\n\n**【答案】**\n\n$$y=\\ln(x+\\sqrt{x^2+1})\\ (x\\in\\mathbb{R})$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "解二次方程未舍去负根 y-√(y²+1)",
        "忘记互换 x 与 y 或漏写定义域"
      ]
    }
  },

  {
    "id": "p-t007",
    "sopId": "calc-t007",
    "subject": "高数",
    "category": "函数、连续与间断",
    "subcategory": "由和差函数关系判断奇偶性",
    "question": "设 f(x) 在 \\mathbb{R} 上有定义，判断 g(x)=f(x)-f(-x) 的奇偶性",
    "answer": "奇函数",
    "source": "同济《高等数学》第八版 · 第1章 函数与极限（P1-P67） · T007 校准母题",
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
    "title": "由和差函数关系判断奇偶性 · 典型母题",
    "bareGaps": [
      "未先核验定义域关于原点对称",
      "代入 -x 时符号展开错误"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$奇函数$$\n\n**【答案】**\n\n$$奇函数$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "未先核验定义域关于原点对称",
        "代入 -x 时符号展开错误"
      ]
    }
  },

  {
    "id": "p-t008",
    "sopId": "calc-t008",
    "subject": "高数",
    "category": "函数、连续与间断",
    "subcategory": "由乘法型函数方程判断奇偶性",
    "question": "设非零函数 f(x) 满足 f(x+y)=f(x)f(y) 且 f(x) 为偶函数，求 f(x)",
    "answer": "f(x)\\equiv 1",
    "source": "同济《高等数学》第八版 · 第1章 函数与极限（P1-P67） · T008 校准母题",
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
    "title": "由乘法型函数方程判断奇偶性 · 典型母题",
    "bareGaps": [
      "未排除 f(x)≡0 或未证明 f(x)>0 就直接由 f²=1 推出 f=1",
      "忘记先求 f(0)=1"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$f(x)\\equiv 1$$\n\n**【答案】**\n\n$$f(x)\\equiv 1$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "未排除 f(x)≡0 或未证明 f(x)>0 就直接由 f²=1 推出 f=1",
        "忘记先求 f(0)=1"
      ]
    }
  },

  {
    "id": "p-t009",
    "sopId": "calc-t009",
    "subject": "高数",
    "category": "函数、连续与间断",
    "subcategory": "由中心对称关系判断平移后的奇性",
    "question": "若 f(x) 满足 f(a+x)+f(a-x)=2b，判断 g(x)=f(a+x)-b 的奇偶性",
    "answer": "奇函数",
    "source": "同济《高等数学》第八版 · 第1章 函数与极限（P1-P67） · T009 校准母题",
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
    "title": "由中心对称关系判断平移后的奇性 · 典型母题",
    "bareGaps": [
      "混淆中心对称与轴对称公式",
      "忘记减去纵坐标偏移量 b"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$奇函数$$\n\n**【答案】**\n\n$$奇函数$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "混淆中心对称与轴对称公式",
        "忘记减去纵坐标偏移量 b"
      ]
    }
  },

  {
    "id": "p-t010",
    "sopId": "calc-t010",
    "subject": "高数",
    "category": "函数、连续与间断",
    "subcategory": "由轴对称关系判断平移后的偶性",
    "question": "若 f(x) 满足 f(2-x)=f(x)，判断 g(x)=f(x+1) 的奇偶性",
    "answer": "偶函数",
    "source": "同济《高等数学》第八版 · 第1章 函数与极限（P1-P67） · T010 校准母题",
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
    "title": "由轴对称关系判断平移后的偶性 · 典型母题",
    "bareGaps": [
      "平移方向写反成 f(x-1)",
      "对称轴算错成 x=2 而非 x=1"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$偶函数$$\n\n**【答案】**\n\n$$偶函数$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "平移方向写反成 f(x-1)",
        "对称轴算错成 x=2 而非 x=1"
      ]
    }
  },

  {
    "id": "p-t011",
    "sopId": "calc-t011",
    "subject": "高数",
    "category": "函数、连续与间断",
    "subcategory": "复合函数奇偶性",
    "question": "设 f(x) 为奇函数，g(x) 为偶函数，判断 f(g(x)) 与 g(f(x)) 的奇偶性",
    "answer": "两者均为偶函数",
    "source": "同济《高等数学》第八版 · 第1章 函数与极限（P1-P67） · T011 校准母题",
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
    "title": "复合函数奇偶性 · 典型母题",
    "bareGaps": [
      "误把奇函数与偶函数复合记成奇函数",
      "忘记核验复合定义域关于原点对称"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$两者均为偶函数$$\n\n**【答案】**\n\n$$两者均为偶函数$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "误把奇函数与偶函数复合记成奇函数",
        "忘记核验复合定义域关于原点对称"
      ]
    }
  },

  {
    "id": "p-t012",
    "sopId": "calc-t012",
    "subject": "高数",
    "category": "函数、连续与间断",
    "subcategory": "由平移或对称关系求周期",
    "question": "若 f(x) 满足 f(x+1)=-f(x)，求 f(x) 的一个正周期",
    "answer": "T=2",
    "source": "同济《高等数学》第八版 · 第1章 函数与极限（P1-P67） · T012 校准母题",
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
    "title": "由平移或对称关系求周期 · 典型母题",
    "bareGaps": [
      "误把 1 当成周期忽略负号",
      "把常数函数的任意周期误当最小正周期"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$T=2$$\n\n**【答案】**\n\n$$T=2$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "误把 1 当成周期忽略负号",
        "把常数函数的任意周期误当最小正周期"
      ]
    }
  },

  {
    "id": "p-t013",
    "sopId": "calc-t013",
    "subject": "高数",
    "category": "函数、连续与间断",
    "subcategory": "复合函数单调性",
    "question": "求函数 y=\\ln(x^2-2x-3) 的单调递增区间",
    "answer": "(3,+\\infty)",
    "source": "同济《高等数学》第八版 · 第1章 函数与极限（P1-P67） · T013 校准母题",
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
    "title": "复合函数单调性 · 典型母题",
    "bareGaps": [
      "忘记先求定义域而错答 (1,+∞)",
      "忘记内层抛物线在对称轴两侧单调性相反"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$(3,+\\infty)$$\n\n**【答案】**\n\n$$(3,+\\infty)$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "忘记先求定义域而错答 (1,+∞)",
        "忘记内层抛物线在对称轴两侧单调性相反"
      ]
    }
  },

  {
    "id": "p-t014",
    "sopId": "calc-t014",
    "subject": "高数",
    "category": "函数、连续与间断",
    "subcategory": "有限区间开端点附近的有界性",
    "question": "判断 f(x)=\\frac{\\sin x}{x} 在开区间 (0,1) 上是否有界",
    "answer": "有界",
    "source": "同济《高等数学》第八版 · 第1章 函数与极限（P1-P67） · T014 校准母题",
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
    "title": "有限区间开端点附近的有界性 · 典型母题",
    "bareGaps": [
      "看到分母有 x 就误判在 (0,1) 上无界",
      "未检查两端点单侧极限是否有限"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$有界$$\n\n**【答案】**\n\n$$有界$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "看到分母有 x 就误判在 (0,1) 上无界",
        "未检查两端点单侧极限是否有限"
      ]
    }
  },

  {
    "id": "p-t015",
    "sopId": "calc-t015",
    "subject": "高数",
    "category": "函数、连续与间断",
    "subcategory": "无界区间函数的有界性",
    "question": "判断 f(x)=\\frac{x}{1+x^2} 在 (-\\infty,+\\infty) 上是否有界",
    "answer": "有界（|f(x)|≤1/2）",
    "source": "同济《高等数学》第八版 · 第1章 函数与极限（P1-P67） · T015 校准母题",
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
    "title": "无界区间函数的有界性 · 典型母题",
    "bareGaps": [
      "只看无穷远极限忽略了有限区间内部奇点",
      "找不到显式上界 M"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$有界（|f(x)|≤1/2）$$\n\n**【答案】**\n\n$$有界（|f(x)|≤1/2）$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "只看无穷远极限忽略了有限区间内部奇点",
        "找不到显式上界 M"
      ]
    }
  },

  {
    "id": "p-t016",
    "sopId": "calc-t016",
    "subject": "高数",
    "category": "函数、连续与间断",
    "subcategory": "振荡函数乘增长因子的有界性",
    "question": "判断 f(x)=x\\sin x 在 [0,+\\infty) 上是否有界，是否趋于无穷大",
    "answer": "无界，但不是 x→+∞ 时的无穷大",
    "source": "同济《高等数学》第八版 · 第1章 函数与极限（P1-P67） · T016 校准母题",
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
    "title": "振荡函数乘增长因子的有界性 · 典型母题",
    "bareGaps": [
      "把无界函数直接等同于无穷大量",
      "未构造具体子列就下结论"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$无界，但不是 x→+∞ 时的无穷大$$\n\n**【答案】**\n\n$$无界，但不是 x→+∞ 时的无穷大$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "把无界函数直接等同于无穷大量",
        "未构造具体子列就下结论"
      ]
    }
  },

  {
    "id": "p-t017",
    "sopId": "calc-t017",
    "subject": "高数",
    "category": "函数、连续与间断",
    "subcategory": "由极限存在推导局部有界性",
    "question": "设 \\lim_{x\\to x_0} f(x)=A 存在，说明 f(x) 的有界范围",
    "answer": "在 x_0 的某个去心邻域内有界，但不保证全局有界",
    "source": "同济《高等数学》第八版 · 第1章 函数与极限（P1-P67） · T017 校准母题",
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
    "title": "由极限存在推导局部有界性 · 典型母题",
    "bareGaps": [
      "误把函数极限存在当成能推出全局有界",
      "混淆数列收敛的全局有界与函数极限的局部有界"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$在 x_0 的某个去心邻域内有界，但不保证全局有界$$\n\n**【答案】**\n\n$$在 x_0 的某个去心邻域内有界，但不保证全局有界$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "误把函数极限存在当成能推出全局有界",
        "混淆数列收敛的全局有界与函数极限的局部有界"
      ]
    }
  },

  {
    "id": "p-t018",
    "sopId": "calc-t018",
    "subject": "高数",
    "category": "函数、连续与间断",
    "subcategory": "多项式两分支连续定参",
    "question": "设 f(x)=\\begin{cases} x^2+a, & x\\le 1 \\\\ 2x+1, & x>1 \\end{cases} 在 x=1 处连续，求 a",
    "answer": "a=2",
    "source": "同济《高等数学》第八版 · 第1章 函数与极限（P1-P67） · T018 校准母题",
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
    "title": "多项式两分支连续定参 · 典型母题",
    "bareGaps": [
      "忘记核对 f(1) 与左右极限三者相等",
      "代错分界点 x=1 的数值"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$a=2$$\n\n**【答案】**\n\n$$a=2$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "忘记核对 f(1) 与左右极限三者相等",
        "代错分界点 x=1 的数值"
      ]
    }
  },

  {
    "id": "p-t019",
    "sopId": "calc-t019",
    "subject": "高数",
    "category": "函数、连续与间断",
    "subcategory": "分式型分支连续定参",
    "question": "设 f(x)=\\begin{cases} \\frac{\\sin(ax)}{x}, & x\\neq 0 \\\\ 3, & x=0 \\end{cases} 在 x=0 处连续，求 a",
    "answer": "a=3",
    "source": "同济《高等数学》第八版 · 第1章 函数与极限（P1-P67） · T019 校准母题",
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
    "title": "分式型分支连续定参 · 典型母题",
    "bareGaps": [
      "分母趋零时未先验 0/0 型条件",
      "极限与函数值未联立相等"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$a=3$$\n\n**【答案】**\n\n$$a=3$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "分母趋零时未先验 0/0 型条件",
        "极限与函数值未联立相等"
      ]
    }
  },

  {
    "id": "p-t020",
    "sopId": "calc-t020",
    "subject": "高数",
    "category": "函数、连续与间断",
    "subcategory": "指数幂型分支连续定参",
    "question": "设 f(x)=\\begin{cases} (1+2x)^{1/x}, & x>0 \\\\ a+x, & x\\le 0 \\end{cases} 在 x=0 处连续，求 a",
    "answer": "a=e^2",
    "source": "同济《高等数学》第八版 · 第1章 函数与极限（P1-P67） · T020 校准母题",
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
    "title": "指数幂型分支连续定参 · 典型母题",
    "bareGaps": [
      "漏乘指数系数 2 错算成 e",
      "未分左右极限直接混算"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$a=e^2$$\n\n**【答案】**\n\n$$a=e^2$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "漏乘指数系数 2 错算成 e",
        "未分左右极限直接混算"
      ]
    }
  },

  {
    "id": "p-t021",
    "sopId": "calc-t021",
    "subject": "高数",
    "category": "函数、连续与间断",
    "subcategory": "多个连接点联合连续定参",
    "question": "设 f(x)=\\begin{cases} x+a, & x<0 \\\\ b, & 0\\le x\\le 1 \\\\ x^2+1, & x>1 \\end{cases} 在 \\mathbb{R} 上连续，求 a,b",
    "answer": "a=2,\\ b=2",
    "source": "同济《高等数学》第八版 · 第1章 函数与极限（P1-P67） · T021 校准母题",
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
    "title": "多个连接点联合连续定参 · 典型母题",
    "bareGaps": [
      "漏掉其中一个连接点的连续条件",
      "左右极限代入表达式搞错分支"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$a=2,\\ b=2$$\n\n**【答案】**\n\n$$a=2,\\ b=2$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "漏掉其中一个连接点的连续条件",
        "左右极限代入表达式搞错分支"
      ]
    }
  },

  {
    "id": "p-t022",
    "sopId": "calc-t022",
    "subject": "高数",
    "category": "函数、连续与间断",
    "subcategory": "可去间断点及连续补定义",
    "question": "指出 f(x)=\\frac{x^2-1}{x-1} 的间断点，并补充定义使其在 \\mathbb{R} 上连续",
    "answer": "x=1 为可去间断点，补充定义 f(1)=2",
    "source": "同济《高等数学》第八版 · 第1章 函数与极限（P1-P67） · T022 校准母题",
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
    "title": "可去间断点及连续补定义 · 典型母题",
    "bareGaps": [
      "直接约去 (x-1) 误以为原函数没有间断点",
      "未写出补充定义值 f(1)=2"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$x=1 为可去间断点，补充定义 f(1)=2$$\n\n**【答案】**\n\n$$x=1 为可去间断点，补充定义 f(1)=2$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "直接约去 (x-1) 误以为原函数没有间断点",
        "未写出补充定义值 f(1)=2"
      ]
    }
  },

  {
    "id": "p-t023",
    "sopId": "calc-t023",
    "subject": "高数",
    "category": "函数、连续与间断",
    "subcategory": "跳跃间断点识别",
    "question": "判断 f(x)=\\arctan\\frac{1}{x} 在 x=0 处的间断点类型",
    "answer": "第一类跳跃间断点",
    "source": "同济《高等数学》第八版 · 第1章 函数与极限（P1-P67） · T023 校准母题",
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
    "title": "跳跃间断点识别 · 典型母题",
    "bareGaps": [
      "看到 1/x 就直接误判成无穷间断点",
      "忘记分左右极限计算 arctan(±∞)"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$第一类跳跃间断点$$\n\n**【答案】**\n\n$$第一类跳跃间断点$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "看到 1/x 就直接误判成无穷间断点",
        "忘记分左右极限计算 arctan(±∞)"
      ]
    }
  },

  {
    "id": "p-t024",
    "sopId": "calc-t024",
    "subject": "高数",
    "category": "函数、连续与间断",
    "subcategory": "无穷间断点识别",
    "question": "判断 f(x)=e^{\\frac{1}{x}} 在 x=0 处的间断点类型",
    "answer": "第二类无穷间断点",
    "source": "同济《高等数学》第八版 · 第1章 函数与极限（P1-P67） · T024 校准母题",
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
    "title": "无穷间断点识别 · 典型母题",
    "bareGaps": [
      "因左极限等于 0 而误判为跳跃间断点",
      "忘记 e^{-∞}=0 而错写成无穷"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$第二类无穷间断点$$\n\n**【答案】**\n\n$$第二类无穷间断点$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "因左极限等于 0 而误判为跳跃间断点",
        "忘记 e^{-∞}=0 而错写成无穷"
      ]
    }
  },

  {
    "id": "p-t025",
    "sopId": "calc-t025",
    "subject": "高数",
    "category": "函数、连续与间断",
    "subcategory": "振荡间断点识别",
    "question": "判断 f(x)=\\sin\\frac{1}{x} 在 x=0 处的间断点类型",
    "answer": "第二类振荡间断点",
    "source": "同济《高等数学》第八版 · 第1章 函数与极限（P1-P67） · T025 校准母题",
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
    "title": "振荡间断点识别 · 典型母题",
    "bareGaps": [
      "把 sin(1/x) 误判为无穷间断点或可去间断点",
      "未说明函数有界且在 [-1,1] 间振荡"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$第二类振荡间断点$$\n\n**【答案】**\n\n$$第二类振荡间断点$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "把 sin(1/x) 误判为无穷间断点或可去间断点",
        "未说明函数有界且在 [-1,1] 间振荡"
      ]
    }
  },

  {
    "id": "p-t026",
    "sopId": "calc-t026",
    "subject": "高数",
    "category": "函数、连续与间断",
    "subcategory": "绝对值内部连续时的连续性判断",
    "question": "若 f(x) 在 x_0 处连续，判断 |f(x)| 在 x_0 处的连续性",
    "answer": "必连续（反之不成立）",
    "source": "同济《高等数学》第八版 · 第1章 函数与极限（P1-P67） · T026 校准母题",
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
    "title": "绝对值内部连续时的连续性判断 · 典型母题",
    "bareGaps": [
      "误以为 |f(x)| 连续就能反推 f(x) 连续",
      "忘记给反例说明逆命题不成立"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$必连续（反之不成立）$$\n\n**【答案】**\n\n$$必连续（反之不成立）$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "误以为 |f(x)| 连续就能反推 f(x) 连续",
        "忘记给反例说明逆命题不成立"
      ]
    }
  },

  {
    "id": "p-t027",
    "sopId": "calc-t027",
    "subject": "高数",
    "category": "函数、连续与间断",
    "subcategory": "绝对值消除跳跃的连续性判断",
    "question": "设 f(x)=\\begin{cases} 1, & x\\ge 0 \\\\ -1, & x<0 \\end{cases}，判断 |f(x)| 与 |f(x)+1| 在 x=0 处的连续性",
    "answer": "|f(x)| 连续，|f(x)+1| 不连续",
    "source": "同济《高等数学》第八版 · 第1章 函数与极限（P1-P67） · T027 校准母题",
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
    "title": "绝对值消除跳跃的连续性判断 · 典型母题",
    "bareGaps": [
      "误以为任何跳跃函数加绝对值都连续",
      "未分别计算左右极限的绝对值"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$|f(x)| 连续，|f(x)+1| 不连续$$\n\n**【答案】**\n\n$$|f(x)| 连续，|f(x)+1| 不连续$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "误以为任何跳跃函数加绝对值都连续",
        "未分别计算左右极限的绝对值"
      ]
    }
  },

  {
    "id": "p-t028",
    "sopId": "calc-t028",
    "subject": "高数",
    "category": "函数、连续与间断",
    "subcategory": "绝对值与符号函数乘积的连续性",
    "question": "判断 f(x)=|x|\\cdot\\text{sgn}(x) 在 x=0 处的连续性",
    "answer": "连续（且 f(x)=x）",
    "source": "同济《高等数学》第八版 · 第1章 函数与极限（P1-P67） · T028 校准母题",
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
    "title": "绝对值与符号函数乘积的连续性 · 典型母题",
    "bareGaps": [
      "未展开分段直接误判含 sgn(x) 就一定不连续",
      "忘记核对 x<0 时 |x|=-x"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$连续（且 f(x)=x）$$\n\n**【答案】**\n\n$$连续（且 f(x)=x）$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "未展开分段直接误判含 sgn(x) 就一定不连续",
        "忘记核对 x<0 时 |x|=-x"
      ]
    }
  },

  {
    "id": "p-t029",
    "sopId": "calc-t029",
    "subject": "高数",
    "category": "函数、连续与间断",
    "subcategory": "含绝对值分母的连续与间断判定",
    "question": "判断 f(x)=\\frac{x^2-x}{|x|(x-1)} 的全部间断点及类型",
    "answer": "x=0 为跳跃间断点，x=1 为可去间断点",
    "source": "同济《高等数学》第八版 · 第1章 函数与极限（P1-P67） · T029 校准母题",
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
    "title": "含绝对值分母的连续与间断判定 · 典型母题",
    "bareGaps": [
      "漏判 x=1 为可去间断点",
      "在 x=0 处未分左右去绝对值"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$x=0 为跳跃间断点，x=1 为可去间断点$$\n\n**【答案】**\n\n$$x=0 为跳跃间断点，x=1 为可去间断点$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "漏判 x=1 为可去间断点",
        "在 x=0 处未分左右去绝对值"
      ]
    }
  },

  {
    "id": "p-t030",
    "sopId": "calc-t030",
    "subject": "高数",
    "category": "函数、连续与间断",
    "subcategory": "指数型分段极限决定间断点",
    "question": "求 f(x)=\\lim_{n\\to\\infty}\\frac{1+x^{2n}}{1+x^{2n+2}} 的表达式并判别间断点类型",
    "answer": "x=\\pm 1 为跳跃间断点",
    "source": "同济《高等数学》第八版 · 第1章 函数与极限（P1-P67） · T030 校准母题",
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
    "title": "指数型分段极限决定间断点 · 典型母题",
    "bareGaps": [
      "未分 |x|<1、|x|=1、|x|>1 三支讨论",
      "未核对分界点左右极限就盲判间断"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$x=\\pm 1 为跳跃间断点$$\n\n**【答案】**\n\n$$x=\\pm 1 为跳跃间断点$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "未分 |x|<1、|x|=1、|x|>1 三支讨论",
        "未核对分界点左右极限就盲判间断"
      ]
    }
  },

  {
    "id": "p-t031",
    "sopId": "calc-t031",
    "subject": "高数",
    "category": "函数、连续与间断",
    "subcategory": "复合函数连续性的条件辨析",
    "question": "若 g(x) 在 x_0 连续且 f(u) 在 u_0=g(x_0) 连续，判断 f(g(x)) 的连续性；若外层不连续呢",
    "answer": "内连续且外在 u_0 连续 ⇒ 复合必连续；外不连续时复合仍可能连续",
    "source": "同济《高等数学》第八版 · 第1章 函数与极限（P1-P67） · T031 校准母题",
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
    "title": "复合函数连续性的条件辨析 · 典型母题",
    "bareGaps": [
      "误以为复合函数连续必推内外函数都连续",
      "忽略常数函数退化反例"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$内连续且外在 u_0 连续 ⇒ 复合必连续；外不连续时复合仍可能连续$$\n\n**【答案】**\n\n$$内连续且外在 u_0 连续 ⇒ 复合必连续；外不连续时复合仍可能连续$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "误以为复合函数连续必推内外函数都连续",
        "忽略常数函数退化反例"
      ]
    }
  },

  {
    "id": "p-t032",
    "sopId": "calc-t032",
    "subject": "高数",
    "category": "函数、连续与间断",
    "subcategory": "闭区间连续函数的最值存在性",
    "question": "举例说明：若去掉“闭区间”或“连续”任一条件，函数可能取不到最值",
    "answer": "f(x)=x 在 (0,1) 无最值；分段间断函数在 [0,1] 可无最值",
    "source": "同济《高等数学》第八版 · 第1章 函数与极限（P1-P67） · T032 校准母题",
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
    "title": "闭区间连续函数的最值存在性 · 典型母题",
    "bareGaps": [
      "混淆有界与取到最值",
      "漏掉开区间或间断反例"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$f(x)=x 在 (0,1) 无最值；分段间断函数在 [0,1] 可无最值$$\n\n**【答案】**\n\n$$f(x)=x 在 (0,1) 无最值；分段间断函数在 [0,1] 可无最值$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "混淆有界与取到最值",
        "漏掉开区间或间断反例"
      ]
    }
  },

  {
    "id": "p-t033",
    "sopId": "calc-t033",
    "subject": "高数",
    "category": "函数、连续与间断",
    "subcategory": "利用介值定理证明取值",
    "question": "设 f\\in C[a,b]，x_1,x_2\\in[a,b]，证明存在 \\xi\\in[a,b] 使 f(\\xi)=\\frac{1}{3}f(x_1)+\\frac{2}{3}f(x_2)",
    "answer": "由介值定理必存在 \\xi\\in[a,b]",
    "source": "同济《高等数学》第八版 · 第1章 函数与极限（P1-P67） · T033 校准母题",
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
    "title": "利用介值定理证明取值 · 典型母题",
    "bareGaps": [
      "漏写最值定理先给出 m 和 M",
      "忘记核对系数非负且和为 1"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$由介值定理必存在 \\xi\\in[a,b]$$\n\n**【答案】**\n\n$$由介值定理必存在 \\xi\\in[a,b]$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "漏写最值定理先给出 m 和 M",
        "忘记核对系数非负且和为 1"
      ]
    }
  },

  {
    "id": "p-t034",
    "sopId": "calc-t034",
    "subject": "高数",
    "category": "函数、连续与间断",
    "subcategory": "利用零点定理证明方程有根",
    "question": "证明方程 x^5 - 3x - 1 = 0 在 (1,2) 内至少有一个实根",
    "answer": "在 (1,2) 内至少有一实根",
    "source": "同济《高等数学》第八版 · 第1章 函数与极限（P1-P67） · T034 校准母题",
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
    "title": "利用零点定理证明方程有根 · 典型母题",
    "bareGaps": [
      "未声明在闭区间 [1,2] 上连续",
      "端点值算错符号"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$在 (1,2) 内至少有一实根$$\n\n**【答案】**\n\n$$在 (1,2) 内至少有一实根$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "未声明在闭区间 [1,2] 上连续",
        "端点值算错符号"
      ]
    }
  },

  {
    "id": "p-t035",
    "sopId": "calc-t035",
    "subject": "高数",
    "category": "函数、连续与间断",
    "subcategory": "函数方程约束下的连续与取值",
    "question": "设 f\\in C[0,1] 且满足 f(0)=f(1)，证明存在 \\xi\\in[0,\\frac{1}{2}] 使 f(\\xi)=f(\\xi+\\frac{1}{2})",
    "answer": "存在 \\xi\\in[0,\\frac{1}{2}] 使 f(\\xi)=f(\\xi+\\frac{1}{2})",
    "source": "同济《高等数学》第八版 · 第1章 函数与极限（P1-P67） · T035 校准母题",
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
    "title": "函数方程约束下的连续与取值 · 典型母题",
    "bareGaps": [
      "忘记单独讨论 g(0)=0 的边界情形",
      "构造辅助函数区间错写成 [0,1] 导致 x+1/2 越界"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$存在 \\xi\\in[0,\\frac{1}{2}] 使 f(\\xi)=f(\\xi+\\frac{1}{2})$$\n\n**【答案】**\n\n$$存在 \\xi\\in[0,\\frac{1}{2}] 使 f(\\xi)=f(\\xi+\\frac{1}{2})$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "忘记单独讨论 g(0)=0 的边界情形",
        "构造辅助函数区间错写成 [0,1] 导致 x+1/2 越界"
      ]
    }
  },

  {
    "id": "p-t091",
    "sopId": "calc-t091",
    "subject": "高数",
    "category": "数列极限",
    "subcategory": "积分夹逼型求和极限",
    "question": "求极限 \\lim_{n\\to\\infty} \\frac{1}{\\ln n}\\sum_{k=1}^{n}\\frac{1}{k}",
    "answer": "1",
    "source": "同济《高等数学》第八版 · 第1章第6节 夹逼准则与定积分估计（P44, P227） · T091 校准母题",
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
    "title": "积分夹逼型求和极限 · 典型母题",
    "bareGaps": [
      "右端积分下限误取 0 导致积分发散",
      "直接把 1/k 逐项取极限得 0"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$1$$\n\n**【答案】**\n\n$$1$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "右端积分下限误取 0 导致积分发散",
        "直接把 1/k 逐项取极限得 0"
      ]
    }
  },

  {
    "id": "p-t092",
    "sopId": "calc-t092",
    "subject": "高数",
    "category": "数列极限",
    "subcategory": "递推数列的区间不变性",
    "question": "设 x_1=1,\\ x_{n+1}=\\frac{1}{2}(x_n+\\frac{2}{x_n})，证明对一切 n\\ge 2 均有 x_n\\in[\\sqrt{2},\\frac{3}{2}]",
    "answer": "对一切 n\\ge 2,\\ \\sqrt{2}\\le x_n\\le \\frac{3}{2}",
    "source": "同济《高等数学》第八版 · 第1章第6节 单调有界准则（P45） · T092 校准母题",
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
    "title": "递推数列的区间不变性 · 典型母题",
    "bareGaps": [
      "忘记单独检验首项 x_1=1 不在区间内而错写对一切 n≥1 成立",
      "未验证迭代函数 g(x) 在区间上的值域仍落回原区间"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$对一切 n\\ge 2,\\ \\sqrt{2}\\le x_n\\le \\frac{3}{2}$$\n\n**【答案】**\n\n$$对一切 n\\ge 2,\\ \\sqrt{2}\\le x_n\\le \\frac{3}{2}$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "忘记单独检验首项 x_1=1 不在区间内而错写对一切 n≥1 成立",
        "未验证迭代函数 g(x) 在区间上的值域仍落回原区间"
      ]
    }
  },

  {
    "id": "p-t093",
    "sopId": "calc-t093",
    "subject": "高数",
    "category": "数列极限",
    "subcategory": "递增且有上界的递推数列",
    "question": "设 x_1=1,\\ x_{n+1}=\\sqrt{6+x_n}，证明 \\{x_n\\} 收敛并求极限",
    "answer": "3",
    "source": "同济《高等数学》第八版 · 第1章第6节 单调有界准则（P45） · T093 校准母题",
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
    "title": "递增且有上界的递推数列 · 典型母题",
    "bareGaps": [
      "未证收敛就直接两边取极限",
      "未按保号性说明舍去负根 -2"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$3$$\n\n**【答案】**\n\n$$3$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "未证收敛就直接两边取极限",
        "未按保号性说明舍去负根 -2"
      ]
    }
  },

  {
    "id": "p-t094",
    "sopId": "calc-t094",
    "subject": "高数",
    "category": "数列极限",
    "subcategory": "递减且有下界的递推数列",
    "question": "设 x_1=2,\\ x_{n+1}=\\frac{1}{2}(x_n+\\frac{2}{x_n})，证明 \\{x_n\\} 收敛并求极限",
    "answer": "\\sqrt{2}",
    "source": "同济《高等数学》第八版 · 第1章第6节 单调有界准则（P45） · T094 校准母题",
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
    "title": "递减且有下界的递推数列 · 典型母题",
    "bareGaps": [
      "未证下界就直接写单调递减收敛",
      "忘记舍去负根 -√2"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$\\sqrt{2}$$\n\n**【答案】**\n\n$$\\sqrt{2}$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "未证下界就直接写单调递减收敛",
        "忘记舍去负根 -√2"
      ]
    }
  },

  {
    "id": "p-t095",
    "sopId": "calc-t095",
    "subject": "高数",
    "category": "数列极限",
    "subcategory": "初值决定单调方向的递推数列",
    "question": "设 x_1=a>0,\\ x_{n+1}=\\frac{2x_n+3}{x_n+2}，按初值 a 讨论 \\{x_n\\} 的单调方向并求极限",
    "answer": "a<\\sqrt{3} 递增，a>\\sqrt{3} 递减，a=\\sqrt{3} 常数列；极限均为 \\sqrt{3}",
    "source": "同济《高等数学》第八版 · 第1章第6节 单调有界准则（P45） · T095 校准母题",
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
    "title": "初值决定单调方向的递推数列 · 典型母题",
    "bareGaps": [
      "未按初值与不动点 √3 的相对大小分类讨论单调方向",
      "误以为单调方向改变会导致极限不同"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$a<\\sqrt{3} 递增，a>\\sqrt{3} 递减，a=\\sqrt{3} 常数列；极限均为 \\sqrt{3}$$\n\n**【答案】**\n\n$$a<\\sqrt{3} 递增，a>\\sqrt{3} 递减，a=\\sqrt{3} 常数列；极限均为 \\sqrt{3}$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "未按初值与不动点 √3 的相对大小分类讨论单调方向",
        "误以为单调方向改变会导致极限不同"
      ]
    }
  },

  {
    "id": "p-t096",
    "sopId": "calc-t096",
    "subject": "高数",
    "category": "数列极限",
    "subcategory": "有多个不动点的递推极限筛选",
    "question": "设 x_1=\\frac{3}{2},\\ x_{n+1}=\\frac{1}{4}(x_n^2+3)，证明 \\{x_n\\} 收敛并筛选出正确极限",
    "answer": "1",
    "source": "同济《高等数学》第八版 · 第1章第6节 单调有界准则与保号性（P45） · T096 校准母题",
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
    "title": "有多个不动点的递推极限筛选 · 典型母题",
    "bareGaps": [
      "解出两个正不动点 1 和 3 后不知道如何舍去 3",
      "只证了 x_n>0 而未利用单调递减得出 A≤x_1=3/2"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$1$$\n\n**【答案】**\n\n$$1$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "解出两个正不动点 1 和 3 后不知道如何舍去 3",
        "只证了 x_n>0 而未利用单调递减得出 A≤x_1=3/2"
      ]
    }
  },

  {
    "id": "p-t097",
    "sopId": "calc-t097",
    "subject": "高数",
    "category": "数列极限",
    "subcategory": "递推数列的压缩估计",
    "question": "设 x_1=1,\\ x_{n+1}=\\frac{1}{1+x_n}，用压缩估计法证明 \\{x_n\\} 收敛并求极限",
    "answer": "\\frac{\\sqrt{5}-1}{2}",
    "source": "同济《高等数学》第八版 · 第3章第1节 拉格朗日中值定理与压缩映射（P123） · T097 校准母题",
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
    "title": "递推数列的压缩估计 · 典型母题",
    "bareGaps": [
      "只证 |g'(ξ)|<1 而未给出严格小于 1 的常数压缩比 q",
      "对交错振荡数列强行套用单调有界准则"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$\\frac{\\sqrt{5}-1}{2}$$\n\n**【答案】**\n\n$$\\frac{\\sqrt{5}-1}{2}$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "只证 |g'(ξ)|<1 而未给出严格小于 1 的常数压缩比 q",
        "对交错振荡数列强行套用单调有界准则"
      ]
    }
  },

  {
    "id": "p-t098",
    "sopId": "calc-t098",
    "subject": "高数",
    "category": "数列极限",
    "subcategory": "双子列收敛与原数列收敛",
    "question": "设 x_1=1,\\ x_{n+1}=1+\\frac{1}{x_n}，利用奇偶双子列证明 \\{x_n\\} 收敛并求极限",
    "answer": "\\frac{1+\\sqrt{5}}{2}",
    "source": "同济《高等数学》第八版 · 第1章第2节 收敛数列的性质（P29） · T098 校准母题",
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
    "title": "双子列收敛与原数列收敛 · 典型母题",
    "bareGaps": [
      "只证奇偶子列各自收敛却忘记验证两子列极限相等",
      "忘记证明两步复合函数 h(x)=g(g(x)) 单调递增"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$\\frac{1+\\sqrt{5}}{2}$$\n\n**【答案】**\n\n$$\\frac{1+\\sqrt{5}}{2}$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "只证奇偶子列各自收敛却忘记验证两子列极限相等",
        "忘记证明两步复合函数 h(x)=g(g(x)) 单调递增"
      ]
    }
  },

  {
    "id": "p-t099",
    "sopId": "calc-t099",
    "subject": "高数",
    "category": "数列极限",
    "subcategory": "递推数列误差的比例极限",
    "question": "设 x_1=1,\\ x_{n+1}=\\sin x_n，已知 x_n\\to 0^+，求 \\lim_{n\\to\\infty}\\frac{x_{n+1}-x_n}{x_n^3}",
    "answer": "-\\frac{1}{6}",
    "source": "同济《高等数学》第八版 · 第3章第1-3节 中值定理与泰勒展开求递推阶数（P123, P138） · T099 校准母题",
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
    "title": "递推数列误差的比例极限 · 典型母题",
    "bareGaps": [
      "展开阶数不够（只展开到一阶）导致算出 0/0",
      "忘记检查数列递减方向导致漏掉负号"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$-\\frac{1}{6}$$\n\n**【答案】**\n\n$$-\\frac{1}{6}$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "展开阶数不够（只展开到一阶）导致算出 0/0",
        "忘记检查数列递减方向导致漏掉负号"
      ]
    }
  },

  {
    "id": "p-t100",
    "sopId": "calc-t100",
    "subject": "高数",
    "category": "一元导数、微分与高阶求导",
    "subcategory": "按定义求某点导数",
    "question": "设 f(x)=x(x-1)(x-2)\\cdots(x-n)，求 f'(0)",
    "answer": "(-1)^n n!",
    "source": "同济《高等数学》第八版 · 第2章 导数与微分（P71-P110） · T100 校准母题",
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
    "title": "按定义求某点导数 · 典型母题",
    "bareGaps": [
      "硬用乘积求导法则展开算错",
      "漏写符号因子 (-1)^n"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$(-1)^n n!$$\n\n**【答案】**\n\n$$(-1)^n n!$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "硬用乘积求导法则展开算错",
        "漏写符号因子 (-1)^n"
      ]
    }
  },

  {
    "id": "p-t101",
    "sopId": "calc-t101",
    "subject": "高数",
    "category": "一元导数、微分与高阶求导",
    "subcategory": "左右导数判可导",
    "question": "讨论函数 f(x)=|x| 在 x=0 处的可导性",
    "answer": "连续但不可导（左导数 -1 ≠ 右导数 1）",
    "source": "同济《高等数学》第八版 · 第2章 导数与微分（P71-P110） · T101 校准母题",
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
    "title": "左右导数判可导 · 典型母题",
    "bareGaps": [
      "直接对两侧求导却不写左右导数定义",
      "误以为连续就一定可导"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$连续但不可导（左导数 -1 ≠ 右导数 1）$$\n\n**【答案】**\n\n$$连续但不可导（左导数 -1 ≠ 右导数 1）$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "直接对两侧求导却不写左右导数定义",
        "误以为连续就一定可导"
      ]
    }
  },

  {
    "id": "p-t102",
    "sopId": "calc-t102",
    "subject": "高数",
    "category": "一元导数、微分与高阶求导",
    "subcategory": "含振荡项的原点可导性",
    "question": "讨论 f(x)=\\begin{cases} x^p\\sin\\frac{1}{x}, & x\\neq 0 \\\\ 0, & x=0 \\end{cases} 在 x=0 处连续与可导的参数 p 范围",
    "answer": "p>0 连续；p>1 可导",
    "source": "同济《高等数学》第八版 · 第2章 导数与微分（P71-P110） · T102 校准母题",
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
    "title": "含振荡项的原点可导性 · 典型母题",
    "bareGaps": [
      "对 x≠0 表达式直接求导取极限来判 f'(0)，漏掉 1<p≤2 区间",
      "混淆 p>1 可导与 p>2 导函数连续"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$p>0 连续；p>1 可导$$\n\n**【答案】**\n\n$$p>0 连续；p>1 可导$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "对 x≠0 表达式直接求导取极限来判 f'(0)，漏掉 1<p≤2 区间",
        "混淆 p>1 可导与 p>2 导函数连续"
      ]
    }
  },

  {
    "id": "p-t103",
    "sopId": "calc-t103",
    "subject": "高数",
    "category": "一元导数、微分与高阶求导",
    "subcategory": "常规初等分支连接点的一阶可导定参",
    "question": "设 f(x)=\\begin{cases} \\ln(1+x), & x\\ge 0 \\\\ ax+b, & x<0 \\end{cases} 在 x=0 处可导，求 a,b",
    "answer": "a=1,\\ b=0",
    "source": "同济《高等数学》第八版 · 第2章 导数与微分（P71-P110） · T103 校准母题",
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
    "title": "常规初等分支连接点的一阶可导定参 · 典型母题",
    "bareGaps": [
      "忘记先用可导必连续确定 b=0",
      "未用左右导数定义验证"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$a=1,\\ b=0$$\n\n**【答案】**\n\n$$a=1,\\ b=0$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "忘记先用可导必连续确定 b=0",
        "未用左右导数定义验证"
      ]
    }
  },

  {
    "id": "p-t104",
    "sopId": "calc-t104",
    "subject": "高数",
    "category": "一元导数、微分与高阶求导",
    "subcategory": "振荡分支连接点的可导定参",
    "question": "设 f(x)=\\begin{cases} x^a\\cos\\frac{1}{x}, & x>0 \\\\ bx+c, & x\\le 0 \\end{cases} 在 x=0 处可导，求 a,b,c 的条件",
    "answer": "a>1,\\ b=0,\\ c=0",
    "source": "同济《高等数学》第八版 · 第2章 导数与微分（P71-P110） · T104 校准母题",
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
    "title": "振荡分支连接点的可导定参 · 典型母题",
    "bareGaps": [
      "把 a>1 错写成 a≥1",
      "用导函数极限代替右导数定义"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$a>1,\\ b=0,\\ c=0$$\n\n**【答案】**\n\n$$a>1,\\ b=0,\\ c=0$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "把 a>1 错写成 a≥1",
        "用导函数极限代替右导数定义"
      ]
    }
  },

  {
    "id": "p-t105",
    "sopId": "calc-t105",
    "subject": "高数",
    "category": "一元导数、微分与高阶求导",
    "subcategory": "分段函数二阶可导定参",
    "question": "设 f(x)=\\begin{cases} x^3, & x\\ge 0 \\\\ ax^2+bx+c, & x<0 \\end{cases} 在 x=0 处二阶可导，求 a,b,c",
    "answer": "a=0,\\ b=0,\\ c=0",
    "source": "同济《高等数学》第八版 · 第2章 导数与微分（P71-P110） · T105 校准母题",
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
    "title": "分段函数二阶可导定参 · 典型母题",
    "bareGaps": [
      "跳过连续和一阶可导直接令二阶导相等",
      "二阶导对接未用一阶导差商定义"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$a=0,\\ b=0,\\ c=0$$\n\n**【答案】**\n\n$$a=0,\\ b=0,\\ c=0$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "跳过连续和一阶可导直接令二阶导相等",
        "二阶导对接未用一阶导差商定义"
      ]
    }
  },

  {
    "id": "p-t106",
    "sopId": "calc-t106",
    "subject": "高数",
    "category": "一元导数、微分与高阶求导",
    "subcategory": "多连接点的联合可导定参",
    "question": "设 f(x)=\\begin{cases} ax+b, & x<0 \\\\ x^2, & 0\\le x\\le 1 \\\\ cx+d, & x>1 \\end{cases} 在 \\mathbb{R} 上可导，求 a,b,c,d",
    "answer": "a=0,\\ b=0,\\ c=2,\\ d=-1",
    "source": "同济《高等数学》第八版 · 第2章 导数与微分（P71-P110） · T106 校准母题",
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
    "title": "多连接点的联合可导定参 · 典型母题",
    "bareGaps": [
      "漏列某个连接点的连续方程",
      "混淆左右导数对应的分段"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$a=0,\\ b=0,\\ c=2,\\ d=-1$$\n\n**【答案】**\n\n$$a=0,\\ b=0,\\ c=2,\\ d=-1$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "漏列某个连接点的连续方程",
        "混淆左右导数对应的分段"
      ]
    }
  },

  {
    "id": "p-t107",
    "sopId": "calc-t107",
    "subject": "高数",
    "category": "一元导数、微分与高阶求导",
    "subcategory": "内部函数简单零点处绝对值不可导",
    "question": "判断 f(x)=|x^2-1| 在 x=\\pm 1 处的可导性",
    "answer": "在 x=1 与 x=-1 处均不可导",
    "source": "同济《高等数学》第八版 · 第2章 导数与微分（P71-P110） · T107 校准母题",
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
    "title": "内部函数简单零点处绝对值不可导 · 典型母题",
    "bareGaps": [
      "只检查了 x=1 漏掉 x=-1",
      "未分左右去绝对值"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$在 x=1 与 x=-1 处均不可导$$\n\n**【答案】**\n\n$$在 x=1 与 x=-1 处均不可导$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "只检查了 x=1 漏掉 x=-1",
        "未分左右去绝对值"
      ]
    }
  },

  {
    "id": "p-t108",
    "sopId": "calc-t108",
    "subject": "高数",
    "category": "一元导数、微分与高阶求导",
    "subcategory": "内部可导且导数为零时绝对值可导",
    "question": "判断 f(x)=|x^3| 在 x=0 处的可导性",
    "answer": "可导，且 f'(0)=0",
    "source": "同济《高等数学》第八版 · 第2章 导数与微分（P71-P110） · T108 校准母题",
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
    "title": "内部可导且导数为零时绝对值可导 · 典型母题",
    "bareGaps": [
      "见到绝对值零点就盲目判不可导",
      "未验证 g'(0)=0 条件"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$可导，且 f'(0)=0$$\n\n**【答案】**\n\n$$可导，且 f'(0)=0$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "见到绝对值零点就盲目判不可导",
        "未验证 g'(0)=0 条件"
      ]
    }
  },

  {
    "id": "p-t109",
    "sopId": "calc-t109",
    "subject": "高数",
    "category": "一元导数、微分与高阶求导",
    "subcategory": "绝对值乘消零因子的可导性",
    "question": "判断 f(x)=(x-1)|x^2-1| 在 x=1 与 x=-1 处的可导性",
    "answer": "x=1 处可导（导数为 0）；x=-1 处不可导",
    "source": "同济《高等数学》第八版 · 第2章 导数与微分（P71-P110） · T109 校准母题",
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
    "title": "绝对值乘消零因子的可导性 · 典型母题",
    "bareGaps": [
      "未区分 x=1 有消零因子而 x=-1 没有",
      "直接对绝对值求导导致逻辑错误"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$x=1 处可导（导数为 0）；x=-1 处不可导$$\n\n**【答案】**\n\n$$x=1 处可导（导数为 0）；x=-1 处不可导$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "未区分 x=1 有消零因子而 x=-1 没有",
        "直接对绝对值求导导致逻辑错误"
      ]
    }
  },

  {
    "id": "p-t110",
    "sopId": "calc-t110",
    "subject": "高数",
    "category": "一元导数、微分与高阶求导",
    "subcategory": "两个绝对值项尖点相消的可导性",
    "question": "求常数 a 使 f(x)=|x-1|+a|x^2-1| 在 x=1 处可导",
    "answer": "a=-\\frac{1}{2}",
    "source": "同济《高等数学》第八版 · 第2章 导数与微分（P71-P110） · T110 校准母题",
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
    "title": "两个绝对值项尖点相消的可导性 · 典型母题",
    "bareGaps": [
      "误以为两项都不可导则其和必不可导",
      "提取 |x-1| 时忘记保留因子 (x+1)"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$a=-\\frac{1}{2}$$\n\n**【答案】**\n\n$$a=-\\frac{1}{2}$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "误以为两项都不可导则其和必不可导",
        "提取 |x-1| 时忘记保留因子 (x+1)"
      ]
    }
  },

  {
    "id": "p-t111",
    "sopId": "calc-t111",
    "subject": "高数",
    "category": "一元导数、微分与高阶求导",
    "subcategory": "连续、可导与导函数连续的关系",
    "question": "辨析“f 在 x_0 连续”“f 在 x_0 可导”“f' 在 x_0 连续”三者的强弱蕴含链",
    "answer": "导函数连续 ⇒ 可导 ⇒ 连续（逆命题均不成立）",
    "source": "同济《高等数学》第八版 · 第2章 导数与微分（P71-P110） · T111 校准母题",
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
    "title": "连续、可导与导函数连续的关系 · 典型母题",
    "bareGaps": [
      "误以为可导就一定推出导函数连续",
      "忘记 f'(x) 不可能有第一类间断点"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$导函数连续 ⇒ 可导 ⇒ 连续（逆命题均不成立）$$\n\n**【答案】**\n\n$$导函数连续 ⇒ 可导 ⇒ 连续（逆命题均不成立）$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "误以为可导就一定推出导函数连续",
        "忘记 f'(x) 不可能有第一类间断点"
      ]
    }
  },

  {
    "id": "p-t112",
    "sopId": "calc-t112",
    "subject": "高数",
    "category": "一元导数、微分与高阶求导",
    "subcategory": "复合函数的一阶导数",
    "question": "设 y=e^{\\sin(x^2)}，求 y'",
    "answer": "2x\\cos(x^2)e^{\\sin(x^2)}",
    "source": "同济《高等数学》第八版 · 第2章 导数与微分（P71-P110） · T112 校准母题",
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
    "title": "复合函数的一阶导数 · 典型母题",
    "bareGaps": [
      "漏乘最内层导数 2x",
      "外层求导时误把内层一并求导"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$2x\\cos(x^2)e^{\\sin(x^2)}$$\n\n**【答案】**\n\n$$2x\\cos(x^2)e^{\\sin(x^2)}$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "漏乘最内层导数 2x",
        "外层求导时误把内层一并求导"
      ]
    }
  },

  {
    "id": "p-t113",
    "sopId": "calc-t113",
    "subject": "高数",
    "category": "一元导数、微分与高阶求导",
    "subcategory": "反函数的一阶与二阶导数",
    "question": "设 y=f(x) 二阶可导且 f'(x)\\neq 0，求其反函数 x=\\varphi(y) 的一阶导与二阶导公式",
    "answer": "\\varphi'(y)=\\frac{1}{f'(x)},\\ \\varphi''(y)=-\\frac{f''(x)}{[f'(x)]^3}",
    "source": "同济《高等数学》第八版 · 第2章 导数与微分（P71-P110） · T113 校准母题",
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
    "title": "反函数的一阶与二阶导数 · 典型母题",
    "bareGaps": [
      "误把反函数二阶导写成 1/f''(x)",
      "对 y 求导时忘记再乘 dx/dy=1/f'(x) 导致分母漏成平方"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$\\varphi'(y)=\\frac{1}{f'(x)},\\ \\varphi''(y)=-\\frac{f''(x)}{[f'(x)]^3}$$\n\n**【答案】**\n\n$$\\varphi'(y)=\\frac{1}{f'(x)},\\ \\varphi''(y)=-\\frac{f''(x)}{[f'(x)]^3}$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "误把反函数二阶导写成 1/f''(x)",
        "对 y 求导时忘记再乘 dx/dy=1/f'(x) 导致分母漏成平方"
      ]
    }
  },

  {
    "id": "p-t114",
    "sopId": "calc-t114",
    "subject": "高数",
    "category": "一元导数、微分与高阶求导",
    "subcategory": "隐函数的一阶导数",
    "question": "设方程 e^y + xy - e = 0 确定隐函数 y=y(x)，求 y'(0)",
    "answer": "-\\frac{1}{e}",
    "source": "同济《高等数学》第八版 · 第2章 导数与微分（P71-P110） · T114 校准母题",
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
    "title": "隐函数的一阶导数 · 典型母题",
    "bareGaps": [
      "对 e^y 求导忘记乘 y'",
      "忘记先代 x=0 求出 y(0)=1"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$-\\frac{1}{e}$$\n\n**【答案】**\n\n$$-\\frac{1}{e}$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "对 e^y 求导忘记乘 y'",
        "忘记先代 x=0 求出 y(0)=1"
      ]
    }
  },

  {
    "id": "p-t115",
    "sopId": "calc-t115",
    "subject": "高数",
    "category": "一元导数、微分与高阶求导",
    "subcategory": "隐函数的二阶导数",
    "question": "设 e^y + xy - e = 0 确定 y=y(x)，求 y''(0)",
    "answer": "\\frac{1}{e^2}",
    "source": "同济《高等数学》第八版 · 第2章 导数与微分（P71-P110） · T115 校准母题",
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
    "title": "隐函数的二阶导数 · 典型母题",
    "bareGaps": [
      "对 e^y y' 求导漏掉 e^y(y')² 项",
      "强行化分式用商法则导致计算出错"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$\\frac{1}{e^2}$$\n\n**【答案】**\n\n$$\\frac{1}{e^2}$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "对 e^y y' 求导漏掉 e^y(y')² 项",
        "强行化分式用商法则导致计算出错"
      ]
    }
  },

  {
    "id": "p-t116",
    "sopId": "calc-t116",
    "subject": "高数",
    "category": "一元导数、微分与高阶求导",
    "subcategory": "常规参数点的一阶导数",
    "question": "设参数方程 x=t-\\sin t,\\ y=1-\\cos t，求 t=\\frac{\\pi}{2} 处的 \\frac{dy}{dx}",
    "answer": "1",
    "source": "同济《高等数学》第八版 · 第2章 导数与微分（P71-P110） · T116 校准母题",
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
    "title": "常规参数点的一阶导数 · 典型母题",
    "bareGaps": [
      "分子分母颠倒写成 x'(t)/y'(t)",
      "未检查 x'(t)≠0"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$1$$\n\n**【答案】**\n\n$$1$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "分子分母颠倒写成 x'(t)/y'(t)",
        "未检查 x'(t)≠0"
      ]
    }
  },

  {
    "id": "p-t117",
    "sopId": "calc-t117",
    "subject": "高数",
    "category": "一元导数、微分与高阶求导",
    "subcategory": "参数曲线的二阶导数",
    "question": "设 x=t^2,\\ y=t^3，求 \\frac{d^2y}{dx^2}",
    "answer": "\\frac{3}{4t}",
    "source": "同济《高等数学》第八版 · 第2章 导数与微分（P71-P110） · T117 校准母题",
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
    "title": "参数曲线的二阶导数 · 典型母题",
    "bareGaps": [
      "把参数二阶导错算成 y''(t)/x''(t)",
      "对 t 求导后忘记再除以 x'(t)"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$\\frac{3}{4t}$$\n\n**【答案】**\n\n$$\\frac{3}{4t}$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "把参数二阶导错算成 y''(t)/x''(t)",
        "对 t 求导后忘记再除以 x'(t)"
      ]
    }
  },

  {
    "id": "p-t118",
    "sopId": "calc-t118",
    "subject": "高数",
    "category": "一元导数、微分与高阶求导",
    "subcategory": "参数速度同时为零处的切线",
    "question": "设摆线 x=t-\\sin t,\\ y=1-\\cos t，求 t=0 处的切线方程",
    "answer": "x=0（竖直尖点切线）",
    "source": "同济《高等数学》第八版 · 第2章 导数与微分（P71-P110） · T118 校准母题",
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
    "title": "参数速度同时为零处的切线 · 典型母题",
    "bareGaps": [
      "遇到 0/0 直接判定无切线",
      "忘记求切点坐标 (0,0)"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$x=0（竖直尖点切线）$$\n\n**【答案】**\n\n$$x=0（竖直尖点切线）$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "遇到 0/0 直接判定无切线",
        "忘记求切点坐标 (0,0)"
      ]
    }
  },

  {
    "id": "p-t119",
    "sopId": "calc-t119",
    "subject": "高数",
    "category": "一元导数、微分与高阶求导",
    "subcategory": "参数方程竖直切线判断",
    "question": "求椭圆 x=2\\cos t,\\ y=3\\sin t 的全部竖直切线与水平切线",
    "answer": "竖直切线 x=\\pm 2；水平切线 y=\\pm 3",
    "source": "同济《高等数学》第八版 · 第2章 导数与微分（P71-P110） · T119 校准母题",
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
    "title": "参数方程竖直切线判断 · 典型母题",
    "bareGaps": [
      "把竖直切线条件与水平切线条件记反",
      "未检查另一分量导数非零"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$竖直切线 x=\\pm 2；水平切线 y=\\pm 3$$\n\n**【答案】**\n\n$$竖直切线 x=\\pm 2；水平切线 y=\\pm 3$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "把竖直切线条件与水平切线条件记反",
        "未检查另一分量导数非零"
      ]
    }
  },

  {
    "id": "p-t120",
    "sopId": "calc-t120",
    "subject": "高数",
    "category": "一元导数、微分与高阶求导",
    "subcategory": "幂指函数的对数求导",
    "question": "设 y=x^{\\sin x}\\ (x>0)，求 y'",
    "answer": "x^{\\sin x}\\left(\\cos x\\ln x + \\frac{\\sin x}{x}\\right)",
    "source": "同济《高等数学》第八版 · 第2章 导数与微分（P71-P110） · T120 校准母题",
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
    "title": "幂指函数的对数求导 · 典型母题",
    "bareGaps": [
      "错把幂指函数当成幂函数直接套公式",
      "对 ln y 求导时忘记左边是 y'/y"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$x^{\\sin x}\\left(\\cos x\\ln x + \\frac{\\sin x}{x}\\right)$$\n\n**【答案】**\n\n$$x^{\\sin x}\\left(\\cos x\\ln x + \\frac{\\sin x}{x}\\right)$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "错把幂指函数当成幂函数直接套公式",
        "对 ln y 求导时忘记左边是 y'/y"
      ]
    }
  },

  {
    "id": "p-t121",
    "sopId": "calc-t121",
    "subject": "高数",
    "category": "一元导数、微分与高阶求导",
    "subcategory": "乘积与商的导数",
    "question": "设 y=\\frac{x e^x}{1+x^2}，求 y'",
    "answer": "\\frac{e^x(1+x-x^2+x^3)}{(1+x^2)^2}",
    "source": "同济《高等数学》第八版 · 第2章 导数与微分（P71-P110） · T121 校准母题",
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
    "title": "乘积与商的导数 · 典型母题",
    "bareGaps": [
      "商求导分子减号写成加号或顺序写反",
      "合并多项式同类项时符号出错"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$\\frac{e^x(1+x+x^2-x^3)}{(1+x^2)^2}$$\n\n**【答案】**\n\n$$\\frac{e^x(1+x+x^2-x^3)}{(1+x^2)^2}$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "商求导分子减号写成加号或顺序写反",
        "合并多项式同类项时符号出错"
      ]
    }
  },

  {
    "id": "p-t122",
    "sopId": "calc-t122",
    "subject": "高数",
    "category": "一元导数、微分与高阶求导",
    "subcategory": "分段复合函数的求导",
    "question": "设 f(x)=\\begin{cases} x^2, & x\\ge 0 \\\\ -x^2, & x<0 \\end{cases}，求 g(x)=f(x-1) 的导数 g'(x)",
    "answer": "g'(x)=2|x-1|",
    "source": "同济《高等数学》第八版 · 第2章 导数与微分（P71-P110） · T122 校准母题",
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
    "title": "分段复合函数的求导 · 典型母题",
    "bareGaps": [
      "未反解内层分界点 x-1=0",
      "未单独核验分界点 x=1 的左右导数"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$g'(x)=2|x-1|$$\n\n**【答案】**\n\n$$g'(x)=2|x-1|$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "未反解内层分界点 x-1=0",
        "未单独核验分界点 x=1 的左右导数"
      ]
    }
  },

  {
    "id": "p-t123",
    "sopId": "calc-t123",
    "subject": "高数",
    "category": "一元导数、微分与高阶求导",
    "subcategory": "平移函数关系的点导数",
    "question": "已知 f(x) 可导且 f'(2)=5，求 g(x)=f(x-3) 在 x=5 处的导数 g'(5)",
    "answer": "5",
    "source": "同济《高等数学》第八版 · 第2章 导数与微分（P71-P110） · T123 校准母题",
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
    "title": "平移函数关系的点导数 · 典型母题",
    "bareGaps": [
      "把 g'(5) 误当成 f'(5)",
      "遇到 f(a-x) 时漏乘内层导数 -1"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$5$$\n\n**【答案】**\n\n$$5$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "把 g'(5) 误当成 f'(5)",
        "遇到 f(a-x) 时漏乘内层导数 -1"
      ]
    }
  },

  {
    "id": "p-t124",
    "sopId": "calc-t124",
    "subject": "高数",
    "category": "一元导数、微分与高阶求导",
    "subcategory": "缩放函数关系的点导数",
    "question": "已知 f'(3)=4，求 g(x)=f(2x-1) 在 x=2 处的导数 g'(2)",
    "answer": "8",
    "source": "同济《高等数学》第八版 · 第2章 导数与微分（P71-P110） · T124 校准母题",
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
    "title": "缩放函数关系的点导数 · 典型母题",
    "bareGaps": [
      "漏乘缩放系数 2",
      "混淆 f'(2x-1) 与 [f(2x-1)]'"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$8$$\n\n**【答案】**\n\n$$8$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "漏乘缩放系数 2",
        "混淆 f'(2x-1) 与 [f(2x-1)]'"
      ]
    }
  },

  {
    "id": "p-t125",
    "sopId": "calc-t125",
    "subject": "高数",
    "category": "一元导数、微分与高阶求导",
    "subcategory": "嵌套复合关系的点导数",
    "question": "已知 f(1)=2,\\ f'(1)=3,\\ f'(2)=4，求 h(x)=f(f(x)) 在 x=1 处的导数 h'(1)",
    "answer": "12",
    "source": "同济《高等数学》第八版 · 第2章 导数与微分（P71-P110） · T125 校准母题",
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
    "title": "嵌套复合关系的点导数 · 典型母题",
    "bareGaps": [
      "把 f'(f(1)) 误算成 f'(1)",
      "嵌套链式法则漏乘内层导数"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$12$$\n\n**【答案】**\n\n$$12$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "把 f'(f(1)) 误算成 f'(1)",
        "嵌套链式法则漏乘内层导数"
      ]
    }
  },

  {
    "id": "p-t126",
    "sopId": "calc-t126",
    "subject": "高数",
    "category": "一元导数、微分与高阶求导",
    "subcategory": "含导数的代数恒等式求点导数",
    "question": "设可导函数 f(x) 满足 f(x) + 2f(-x) = 3x^2 + 4x，求 f'(1)",
    "answer": "-2",
    "source": "同济《高等数学》第八版 · 第2章 导数与微分（P71-P110） · T126 校准母题",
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
    "title": "含导数的代数恒等式求点导数 · 典型母题",
    "bareGaps": [
      "对 f(-x) 求导漏乘 -1 写成 +f'(-x)",
      "联立方程消元时漏乘系数 2"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$2$$\n\n**【答案】**\n\n$$2$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "对 f(-x) 求导漏乘 -1 写成 +f'(-x)",
        "联立方程消元时漏乘系数 2"
      ]
    }
  },

  {
    "id": "p-t127",
    "sopId": "calc-t127",
    "subject": "高数",
    "category": "一元导数、微分与高阶求导",
    "subcategory": "周期、奇偶条件下导数的求值",
    "question": "设 f(x) 是以 4 为周期的可导奇函数，且 f'(1)=3，求 f'(7)",
    "answer": "3",
    "source": "同济《高等数学》第八版 · 第2章 导数与微分（P71-P110） · T127 校准母题",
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
    "title": "周期、奇偶条件下导数的求值 · 典型母题",
    "bareGaps": [
      "误以为奇函数的导数还是奇函数而错加负号",
      "周期变换算错步数"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$3$$\n\n**【答案】**\n\n$$3$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "误以为奇函数的导数还是奇函数而错加负号",
        "周期变换算错步数"
      ]
    }
  },

  {
    "id": "p-t128",
    "sopId": "calc-t128",
    "subject": "高数",
    "category": "一元导数、微分与高阶求导",
    "subcategory": "高阶导数的循环公式",
    "question": "求 y=\\sin(2x) 的 n 阶导数 y^{(n)}",
    "answer": "2^n\\sin\\left(2x+\\frac{n\\pi}{2}\\right)",
    "source": "同济《高等数学》第八版 · 第2章 导数与微分（P71-P110） · T128 校准母题",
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
    "title": "高阶导数的循环公式 · 典型母题",
    "bareGaps": [
      "漏写系数 2^n",
      "相位偏移写成减号而非加 nπ/2"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$2^n\\sin\\left(2x+\\frac{n\\pi}{2}\\right)$$\n\n**【答案】**\n\n$$2^n\\sin\\left(2x+\\frac{n\\pi}{2}\\right)$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "漏写系数 2^n",
        "相位偏移写成减号而非加 nπ/2"
      ]
    }
  },

  {
    "id": "p-t129",
    "sopId": "calc-t129",
    "subject": "高数",
    "category": "一元导数、微分与高阶求导",
    "subcategory": "有理函数的n阶导数",
    "question": "求 y=\\frac{1}{x^2-1} 的 n 阶导数 y^{(n)}",
    "answer": "\\frac{(-1)^n n!}{2}\\left[\\frac{1}{(x-1)^{n+1}} - \\frac{1}{(x+1)^{n+1}}\\right]",
    "source": "同济《高等数学》第八版 · 第2章 导数与微分（P71-P110） · T129 校准母题",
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
    "title": "有理函数的n阶导数 · 典型母题",
    "bareGaps": [
      "未裂项直接硬求导找不出规律",
      "公式分母幂次错写成 n 而非 n+1"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$\\frac{(-1)^n n!}{2}\\left[\\frac{1}{(x-1)^{n+1}} - \\frac{1}{(x+1)^{n+1}}\\right]$$\n\n**【答案】**\n\n$$\\frac{(-1)^n n!}{2}\\left[\\frac{1}{(x-1)^{n+1}} - \\frac{1}{(x+1)^{n+1}}\\right]$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "未裂项直接硬求导找不出规律",
        "公式分母幂次错写成 n 而非 n+1"
      ]
    }
  },

  {
    "id": "p-t130",
    "sopId": "calc-t130",
    "subject": "高数",
    "category": "一元导数、微分与高阶求导",
    "subcategory": "多项式乘指数的n阶导数",
    "question": "求 y=(x+1)e^{-x} 的 n 阶导数 y^{(n)}",
    "answer": "(-1)^n e^{-x}(x+1-n)",
    "source": "同济《高等数学》第八版 · 第2章 导数与微分（P71-P110） · T130 校准母题",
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
    "title": "多项式乘指数的n阶导数 · 典型母题",
    "bareGaps": [
      "提取 (-1)^n 时符号弄反把 -n 写成 +n",
      "忘记乘组合数系数 n"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$(-1)^n e^{-x}(x+1-n)$$\n\n**【答案】**\n\n$$(-1)^n e^{-x}(x+1-n)$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "提取 (-1)^n 时符号弄反把 -n 写成 +n",
        "忘记乘组合数系数 n"
      ]
    }
  },

  {
    "id": "p-t131",
    "sopId": "calc-t131",
    "subject": "高数",
    "category": "一元导数、微分与高阶求导",
    "subcategory": "多项式乘三角函数的n阶导数",
    "question": "求 y=x\\sin x 的 n 阶导数 y^{(n)}",
    "answer": "x\\sin\\left(x+\\frac{n\\pi}{2}\\right) + n\\sin\\left(x+\\frac{(n-1)\\pi}{2}\\right)",
    "source": "同济《高等数学》第八版 · 第2章 导数与微分（P71-P110） · T131 校准母题",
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
    "title": "多项式乘三角函数的n阶导数 · 典型母题",
    "bareGaps": [
      "第二项相位漏减 π/2",
      "漏写组合数系数 n"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$x\\sin\\left(x+\\frac{n\\pi}{2}\\right) + n\\sin\\left(x+\\frac{(n-1)\\pi}{2}\\right)$$\n\n**【答案】**\n\n$$x\\sin\\left(x+\\frac{n\\pi}{2}\\right) + n\\sin\\left(x+\\frac{(n-1)\\pi}{2}\\right)$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "第二项相位漏减 π/2",
        "漏写组合数系数 n"
      ]
    }
  },

  {
    "id": "p-t132",
    "sopId": "calc-t132",
    "subject": "高数",
    "category": "一元导数、微分与高阶求导",
    "subcategory": "指数乘多项式的指定点高阶导数",
    "question": "设 f(x)=(x^2+1)e^x，求 f^{(10)}(0)",
    "answer": "91",
    "source": "同济《高等数学》第八版 · 第2章 导数与微分（P71-P110） · T132 校准母题",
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
    "title": "指数乘多项式的指定点高阶导数 · 典型母题",
    "bareGaps": [
      "忘记把 x^n 的泰勒系数乘以 n!",
      "漏算 x² 乘以 x^8/8! 这一项"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$91$$\n\n**【答案】**\n\n$$91$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "忘记把 x^n 的泰勒系数乘以 n!",
        "漏算 x² 乘以 x^8/8! 这一项"
      ]
    }
  },

  {
    "id": "p-t133",
    "sopId": "calc-t133",
    "subject": "高数",
    "category": "一元导数、微分与高阶求导",
    "subcategory": "三角函数复合幂的指定点高阶导数",
    "question": "设 f(x)=\\sin(x^2)，求 f^{(6)}(0)",
    "answer": "-120",
    "source": "同济《高等数学》第八版 · 第2章 导数与微分（P71-P110） · T133 校准母题",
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
    "title": "三角函数复合幂的指定点高阶导数 · 典型母题",
    "bareGaps": [
      "忘记乘 6! 直接答 -1/6",
      "硬求 6 阶导导致计算崩溃"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$-120$$\n\n**【答案】**\n\n$$-120$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "忘记乘 6! 直接答 -1/6",
        "硬求 6 阶导导致计算崩溃"
      ]
    }
  },

  {
    "id": "p-t134",
    "sopId": "calc-t134",
    "subject": "高数",
    "category": "一元导数、微分与高阶求导",
    "subcategory": "对数或有理函数的指定点高阶导数",
    "question": "设 f(x)=\\ln(1+x^2)，求 f^{(4)}(0)",
    "answer": "-12",
    "source": "同济《高等数学》第八版 · 第2章 导数与微分（P71-P110） · T134 校准母题",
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
    "title": "对数或有理函数的指定点高阶导数 · 典型母题",
    "bareGaps": [
      "把 ln(1+u) 展开式分母错写成 2! 或 3!",
      "忘记乘以 4!"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$-12$$\n\n**【答案】**\n\n$$-12$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "把 ln(1+u) 展开式分母错写成 2! 或 3!",
        "忘记乘以 4!"
      ]
    }
  },

  {
    "id": "p-t135",
    "sopId": "calc-t135",
    "subject": "高数",
    "category": "一元导数、微分与高阶求导",
    "subcategory": "非零展开点的高阶导数",
    "question": "设 f(x)=\\ln x，求 f^{(5)}(1)",
    "answer": "24",
    "source": "同济《高等数学》第八版 · 第2章 导数与微分（P71-P110） · T135 校准母题",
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
    "title": "非零展开点的高阶导数 · 典型母题",
    "bareGaps": [
      "未移位 t=x-1 强行在 0 点展开",
      "符号 (-1)^{n-1} 搞成 (-1)^n"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$24$$\n\n**【答案】**\n\n$$24$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "未移位 t=x-1 强行在 0 点展开",
        "符号 (-1)^{n-1} 搞成 (-1)^n"
      ]
    }
  },

  {
    "id": "p-t136",
    "sopId": "calc-t136",
    "subject": "高数",
    "category": "一元导数、微分与高阶求导",
    "subcategory": "由隐式关系求点处高阶导数",
    "question": "设 y=y(x) 由 y = 1 + x e^y 确定，求 y''(0)",
    "answer": "2e^2",
    "source": "同济《高等数学》第八版 · 第2章 导数与微分（P71-P110） · T136 校准母题",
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
    "title": "由隐式关系求点处高阶导数 · 典型母题",
    "bareGaps": [
      "求二阶导时漏掉乘积求导产生的一倍 e^y y'",
      "忘记先求 y(0)=1 与 y'(0)=e"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$2e^2$$\n\n**【答案】**\n\n$$2e^2$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "求二阶导时漏掉乘积求导产生的一倍 e^y y'",
        "忘记先求 y(0)=1 与 y'(0)=e"
      ]
    }
  },

  {
    "id": "p-t137",
    "sopId": "calc-t137",
    "subject": "高数",
    "category": "一元导数、微分与高阶求导",
    "subcategory": "微分与函数增量的比较",
    "question": "设 y=x^2，求在 x=1 处当 \\Delta x=0.1 时的增量 \\Delta y、微分 dy 及二者之差",
    "answer": "\\Delta y=0.21,\\ dy=0.2,\\ \\Delta y - dy = 0.01 = o(\\Delta x)",
    "source": "同济《高等数学》第八版 · 第2章 导数与微分（P71-P110） · T137 校准母题",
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
    "title": "微分与函数增量的比较 · 典型母题",
    "bareGaps": [
      "混淆函数增量 Δy 与微分 dy",
      "误以为 Δy-dy 一定是 0"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$\\Delta y=0.21,\\ dy=0.2,\\ \\Delta y - dy = 0.01 = o(\\Delta x)$$\n\n**【答案】**\n\n$$\\Delta y=0.21,\\ dy=0.2,\\ \\Delta y - dy = 0.01 = o(\\Delta x)$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "混淆函数增量 Δy 与微分 dy",
        "误以为 Δy-dy 一定是 0"
      ]
    }
  },

  {
    "id": "p-t138",
    "sopId": "calc-t138",
    "subject": "高数",
    "category": "一元导数、微分与高阶求导",
    "subcategory": "切线与法线方程",
    "question": "求曲线 y=x^3-3x+1 在点 (2,3) 处的切线方程与法线方程",
    "answer": "切线：9x-y-15=0；法线：x+9y-29=0",
    "source": "同济《高等数学》第八版 · 第2章 导数与微分（P71-P110） · T138 校准母题",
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
    "title": "切线与法线方程 · 典型母题",
    "bareGaps": [
      "法线斜率漏加负号错写成 1/k",
      "未核验给定点是否为切点"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$切线：9x-y-15=0；法线：x+9y-29=0$$\n\n**【答案】**\n\n$$切线：9x-y-15=0；法线：x+9y-29=0$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "法线斜率漏加负号错写成 1/k",
        "未核验给定点是否为切点"
      ]
    }
  },

  {
    "id": "p-t139",
    "sopId": "calc-t139",
    "subject": "高数",
    "category": "一元导数、微分与高阶求导",
    "subcategory": "微分近似与误差阶",
    "question": "利用一阶微分近似计算 \\sqrt[3]{1.03} 的近似值，并说明误差阶",
    "answer": "1.01，误差为 O((\\Delta x)^2)",
    "source": "同济《高等数学》第八版 · 第2章 导数与微分（P71-P110） · T139 校准母题",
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
    "title": "微分近似与误差阶 · 典型母题",
    "bareGaps": [
      "忘记乘导数 f'(x_0)=1/3",
      "误差阶错写成 O(Δx)"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$1.01，误差为 O((\\Delta x)^2)$$\n\n**【答案】**\n\n$$1.01，误差为 O((\\Delta x)^2)$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "忘记乘导数 f'(x_0)=1/3",
        "误差阶错写成 O(Δx)"
      ]
    }
  },

  {
    "id": "p-t140",
    "sopId": "calc-t140",
    "subject": "高数",
    "category": "导数应用与含参讨论",
    "subcategory": "由导数符号求单调区间",
    "question": "求 f(x)=x e^{-x} 的单调区间",
    "answer": "增区间 (-\\infty,1]，减区间 [1,+\\infty)",
    "source": "同济《高等数学》第八版 · 第3章 微分中值定理与导数的应用（P140-P175） · T140 校准母题",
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
    "title": "由导数符号求单调区间 · 典型母题",
    "bareGaps": [
      "对 e^{-x} 求导漏写负号",
      "把不连续的单调区间用并集符号 ∪ 连接"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$增区间 (-\\infty,1]，减区间 [1,+\\infty)$$\n\n**【答案】**\n\n$$增区间 (-\\infty,1]，减区间 [1,+\\infty)$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "对 e^{-x} 求导漏写负号",
        "把不连续的单调区间用并集符号 ∪ 连接"
      ]
    }
  },

  {
    "id": "p-t141",
    "sopId": "calc-t141",
    "subject": "高数",
    "category": "导数应用与含参讨论",
    "subcategory": "多项式导数恒非负定参",
    "question": "若 f(x)=x^3+ax^2+3x+1 在 \\mathbb{R} 上单调递增，求参数 a 的取值范围",
    "answer": "-3\\le a\\le 3",
    "source": "同济《高等数学》第八版 · 第3章 微分中值定理与导数的应用（P140-P175） · T141 校准母题",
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
    "title": "多项式导数恒非负定参 · 典型母题",
    "bareGaps": [
      "把 Δ≤0 误写成 Δ<0 漏掉边界 a=±3",
      "忘记核对二次项系数正负"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$-3\\le a\\le 3$$\n\n**【答案】**\n\n$$-3\\le a\\le 3$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "把 Δ≤0 误写成 Δ<0 漏掉边界 a=±3",
        "忘记核对二次项系数正负"
      ]
    }
  },

  {
    "id": "p-t142",
    "sopId": "calc-t142",
    "subject": "高数",
    "category": "导数应用与含参讨论",
    "subcategory": "分式导数恒定号定参",
    "question": "若 f(x)=\\frac{ax+1}{x+2} 在 (-2,+\\infty) 上单调递增，求 a 的范围",
    "answer": "a > \\frac{1}{2}",
    "source": "同济《高等数学》第八版 · 第3章 微分中值定理与导数的应用（P140-P175） · T142 校准母题",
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
    "title": "分式导数恒定号定参 · 典型母题",
    "bareGaps": [
      "未排除 a=1/2 导致函数退化为常数",
      "商求导分子减号算错"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$a > \\frac{1}{2}$$\n\n**【答案】**\n\n$$a > \\frac{1}{2}$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "未排除 a=1/2 导致函数退化为常数",
        "商求导分子减号算错"
      ]
    }
  },

  {
    "id": "p-t143",
    "sopId": "calc-t143",
    "subject": "高数",
    "category": "导数应用与含参讨论",
    "subcategory": "含指数对数导数的单调定参",
    "question": "若 f(x)=e^x - ax 在 \\mathbb{R} 上单调递增，求 a 的取值范围",
    "answer": "a\\le 0",
    "source": "同济《高等数学》第八版 · 第3章 微分中值定理与导数的应用（P140-P175） · T143 校准母题",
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
    "title": "含指数对数导数的单调定参 · 典型母题",
    "bareGaps": [
      "漏掉边界点 a=0",
      "参变分离时不等号方向写反"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$a\\le 0$$\n\n**【答案】**\n\n$$a\\le 0$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "漏掉边界点 a=0",
        "参变分离时不等号方向写反"
      ]
    }
  },

  {
    "id": "p-t144",
    "sopId": "calc-t144",
    "subject": "高数",
    "category": "导数应用与含参讨论",
    "subcategory": "严格单调与导数允许零点的定参",
    "question": "若 f(x)=x + a\\sin x 在 \\mathbb{R} 上严格单调递增，求 a 的范围",
    "answer": "-1\\le a\\le 1",
    "source": "同济《高等数学》第八版 · 第3章 微分中值定理与导数的应用（P140-P175） · T144 校准母题",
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
    "title": "严格单调与导数允许零点的定参 · 典型母题",
    "bareGaps": [
      "误以为严格单调要求 f'(x)>0 处处成立而漏掉 a=±1",
      "忘记说明 a=±1 时导数零点是孤立的"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$-1\\le a\\le 1$$\n\n**【答案】**\n\n$$-1\\le a\\le 1$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "误以为严格单调要求 f'(x)>0 处处成立而漏掉 a=±1",
        "忘记说明 a=±1 时导数零点是孤立的"
      ]
    }
  },

  {
    "id": "p-t145",
    "sopId": "calc-t145",
    "subject": "高数",
    "category": "导数应用与含参讨论",
    "subcategory": "利用一阶导数判极值",
    "question": "求 f(x)=x^2 e^{-x} 的极值",
    "answer": "极小值 f(0)=0，极大值 f(2)=\\frac{4}{e^2}",
    "source": "同济《高等数学》第八版 · 第3章 微分中值定理与导数的应用（P140-P175） · T145 校准母题",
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
    "title": "利用一阶导数判极值 · 典型母题",
    "bareGaps": [
      "只写出极值点未算出极值",
      "一阶导变号方向与极大极小对应记反"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$极小值 f(0)=0，极大值 f(2)=\\frac{4}{e^2}$$\n\n**【答案】**\n\n$$极小值 f(0)=0，极大值 f(2)=\\frac{4}{e^2}$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "只写出极值点未算出极值",
        "一阶导变号方向与极大极小对应记反"
      ]
    }
  },

  {
    "id": "p-t146",
    "sopId": "calc-t146",
    "subject": "高数",
    "category": "导数应用与含参讨论",
    "subcategory": "利用二阶导数判极值",
    "question": "用二阶导数判别法求 f(x)=x + \\frac{4}{x}\\ (x\\neq 0) 的极值",
    "answer": "极大值 f(-2)=-4，极小值 f(2)=4",
    "source": "同济《高等数学》第八版 · 第3章 微分中值定理与导数的应用（P140-P175） · T146 校准母题",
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
    "title": "利用二阶导数判极值 · 典型母题",
    "bareGaps": [
      "把 f''>0 误判成极大值",
      "因极大值(-4)小于极小值(4)而怀疑算错"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$极大值 f(-2)=-4，极小值 f(2)=4$$\n\n**【答案】**\n\n$$极大值 f(-2)=-4，极小值 f(2)=4$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "把 f''>0 误判成极大值",
        "因极大值(-4)小于极小值(4)而怀疑算错"
      ]
    }
  },

  {
    "id": "p-t147",
    "sopId": "calc-t147",
    "subject": "高数",
    "category": "导数应用与含参讨论",
    "subcategory": "高阶导数或展开判极值",
    "question": "判断 f(x)=x^4 与 g(x)=x^3 在 x=0 处是否取极值（二阶导数失效情形）",
    "answer": "f(x)=x^4 取极小值 0；g(x)=x^3 无极值",
    "source": "同济《高等数学》第八版 · 第3章 微分中值定理与导数的应用（P140-P175） · T147 校准母题",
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
    "title": "高阶导数或展开判极值 · 典型母题",
    "bareGaps": [
      "见 f''(0)=0 就直接判定无极值",
      "混淆偶数阶与奇数阶非零高阶导数的结论"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$f(x)=x^4 取极小值 0；g(x)=x^3 无极值$$\n\n**【答案】**\n\n$$f(x)=x^4 取极小值 0；g(x)=x^3 无极值$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "见 f''(0)=0 就直接判定无极值",
        "混淆偶数阶与奇数阶非零高阶导数的结论"
      ]
    }
  },

  {
    "id": "p-t148",
    "sopId": "calc-t148",
    "subject": "高数",
    "category": "导数应用与含参讨论",
    "subcategory": "不可导点的极值",
    "question": "求 f(x)=x^{2/3} 在 \\mathbb{R} 上的极值点与极值",
    "answer": "x=0 为不可导极小值点，极小值 f(0)=0",
    "source": "同济《高等数学》第八版 · 第3章 微分中值定理与导数的应用（P140-P175） · T148 校准母题",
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
    "title": "不可导点的极值 · 典型母题",
    "bareGaps": [
      "漏查不可导点 x=0 错答无极值",
      "误以为极值点必须满足 f'(x_0)=0"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$x=0 为不可导极小值点，极小值 f(0)=0$$\n\n**【答案】**\n\n$$x=0 为不可导极小值点，极小值 f(0)=0$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "漏查不可导点 x=0 错答无极值",
        "误以为极值点必须满足 f'(x_0)=0"
      ]
    }
  },

  {
    "id": "p-t149",
    "sopId": "calc-t149",
    "subject": "高数",
    "category": "导数应用与含参讨论",
    "subcategory": "光滑函数闭区间最值",
    "question": "求 f(x)=x - 2\\sin x 在闭区间 [0,\\pi] 上的最大值与最小值",
    "answer": "最大值 \\pi，最小值 \\frac{\\pi}{3}-\\sqrt{3}",
    "source": "同济《高等数学》第八版 · 第3章 微分中值定理与导数的应用（P140-P175） · T149 校准母题",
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
    "title": "光滑函数闭区间最值 · 典型母题",
    "bareGaps": [
      "漏算闭区间两端点 f(0) 与 f(π)",
      "把 cos x=1/2 的解算错成 π/6"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$最大值 \\pi，最小值 \\frac{\\pi}{3}-\\sqrt{3}$$\n\n**【答案】**\n\n$$最大值 \\pi，最小值 \\frac{\\pi}{3}-\\sqrt{3}$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "漏算闭区间两端点 f(0) 与 f(π)",
        "把 cos x=1/2 的解算错成 π/6"
      ]
    }
  },

  {
    "id": "p-t150",
    "sopId": "calc-t150",
    "subject": "高数",
    "category": "导数应用与含参讨论",
    "subcategory": "含绝对值函数闭区间最值",
    "question": "求 f(x)=|x^2-2x| 在闭区间 [-1,3] 上的最大值与最小值",
    "answer": "最大值 3，最小值 0",
    "source": "同济《高等数学》第八版 · 第3章 微分中值定理与导数的应用（P140-P175） · T150 校准母题",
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
    "title": "含绝对值函数闭区间最值 · 典型母题",
    "bareGaps": [
      "漏查绝对值零点或翻折后的内部顶点 x=1",
      "未将两端点纳入比较"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$最大值 3，最小值 0$$\n\n**【答案】**\n\n$$最大值 3，最小值 0$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "漏查绝对值零点或翻折后的内部顶点 x=1",
        "未将两端点纳入比较"
      ]
    }
  },

  {
    "id": "p-t151",
    "sopId": "calc-t151",
    "subject": "高数",
    "category": "导数应用与含参讨论",
    "subcategory": "分段函数闭区间最值",
    "question": "求 f(x)=\\begin{cases} x^2, & -1\\le x\\le 1 \\\\ 2-x, & 1<x\\le 3 \\end{cases} 在 [-1,3] 上的最大值与最小值",
    "answer": "最大值 1，最小值 -1",
    "source": "同济《高等数学》第八版 · 第3章 微分中值定理与导数的应用（P140-P175） · T151 校准母题",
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
    "title": "分段函数闭区间最值 · 典型母题",
    "bareGaps": [
      "漏算第二段右端点 f(3)=-1",
      "忽略分段点处的函数值归属"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$最大值 1，最小值 -1$$\n\n**【答案】**\n\n$$最大值 1，最小值 -1$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "漏算第二段右端点 f(3)=-1",
        "忽略分段点处的函数值归属"
      ]
    }
  },

  {
    "id": "p-t152",
    "sopId": "calc-t152",
    "subject": "高数",
    "category": "导数应用与含参讨论",
    "subcategory": "参数控制最值位置的闭区间问题",
    "question": "求 f(x)=x^2-2ax+1 在 [0,2] 上的最小值 m(a)",
    "answer": "a\\le 0 时 1；0<a<2 时 1-a^2；a\\ge 2 时 5-4a",
    "source": "同济《高等数学》第八版 · 第3章 微分中值定理与导数的应用（P140-P175） · T152 校准母题",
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
    "title": "参数控制最值位置的闭区间问题 · 典型母题",
    "bareGaps": [
      "默认驻点落在区间内部而漏讨论 a≤0 与 a≥2",
      "分段点处表达式算错不连续"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$a\\le 0 时 1；0<a<2 时 1-a^2；a\\ge 2 时 5-4a$$\n\n**【答案】**\n\n$$a\\le 0 时 1；0<a<2 时 1-a^2；a\\ge 2 时 5-4a$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "默认驻点落在区间内部而漏讨论 a≤0 与 a≥2",
        "分段点处表达式算错不连续"
      ]
    }
  },

  {
    "id": "p-t153",
    "sopId": "calc-t153",
    "subject": "高数",
    "category": "导数应用与含参讨论",
    "subcategory": "开区间或无界区间最值",
    "question": "求 f(x)=\\frac{\\ln x}{x} 在 (0,+\\infty) 上的最大值",
    "answer": "\\frac{1}{e}",
    "source": "同济《高等数学》第八版 · 第3章 微分中值定理与导数的应用（P140-P175） · T153 校准母题",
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
    "title": "开区间或无界区间最值 · 典型母题",
    "bareGaps": [
      "未说明单调性就直接把驻点当成开区间最值",
      "求导符号算反把分子写成 ln x - 1"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$\\frac{1}{e}$$\n\n**【答案】**\n\n$$\\frac{1}{e}$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "未说明单调性就直接把驻点当成开区间最值",
        "求导符号算反把分子写成 ln x - 1"
      ]
    }
  },

  {
    "id": "p-t154",
    "sopId": "calc-t154",
    "subject": "高数",
    "category": "导数应用与含参讨论",
    "subcategory": "由二阶导数求凹凸区间",
    "question": "求 f(x)=x^3-3x^2+2 的凹凸区间",
    "answer": "凸区间 (-\\infty,1]，凹区间 [1,+\\infty)",
    "source": "同济《高等数学》第八版 · 第3章 微分中值定理与导数的应用（P140-P175） · T154 校准母题",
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
    "title": "由二阶导数求凹凸区间 · 典型母题",
    "bareGaps": [
      "把同济教材的凹(f''>0)与凸(f''<0)定义记反",
      "二阶导求错"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$凸区间 (-\\infty,1]，凹区间 [1,+\\infty)$$\n\n**【答案】**\n\n$$凸区间 (-\\infty,1]，凹区间 [1,+\\infty)$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "把同济教材的凹(f''>0)与凸(f''<0)定义记反",
        "二阶导求错"
      ]
    }
  },

  {
    "id": "p-t155",
    "sopId": "calc-t155",
    "subject": "高数",
    "category": "导数应用与含参讨论",
    "subcategory": "拐点判定",
    "question": "求 f(x)=x^4-4x^3 的全部拐点",
    "answer": "(0,0) 与 (2,-16)",
    "source": "同济《高等数学》第八版 · 第3章 微分中值定理与导数的应用（P140-P175） · T155 校准母题",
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
    "title": "拐点判定 · 典型母题",
    "bareGaps": [
      "只写出横坐标而未写成坐标点 (x, f(x))",
      "未检验二阶导在可疑点两侧是否变号"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$(0,0) 与 (2,-16)$$\n\n**【答案】**\n\n$$(0,0) 与 (2,-16)$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "只写出横坐标而未写成坐标点 (x, f(x))",
        "未检验二阶导在可疑点两侧是否变号"
      ]
    }
  },

  {
    "id": "p-t156",
    "sopId": "calc-t156",
    "subject": "高数",
    "category": "导数应用与含参讨论",
    "subcategory": "水平与竖直渐近线",
    "question": "求曲线 y=\\frac{2x^2}{x^2-1} 的全部水平与竖直渐近线",
    "answer": "水平渐近线 y=2；竖直渐近线 x=1,\\ x=-1",
    "source": "同济《高等数学》第八版 · 第3章 微分中值定理与导数的应用（P140-P175） · T156 校准母题",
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
    "title": "水平与竖直渐近线 · 典型母题",
    "bareGaps": [
      "未排除分子分母同为零的可去间断点",
      "含 e^x 时未分开算 +∞ 和 -∞"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$水平渐近线 y=2；竖直渐近线 x=1,\\ x=-1$$\n\n**【答案】**\n\n$$水平渐近线 y=2；竖直渐近线 x=1,\\ x=-1$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "未排除分子分母同为零的可去间断点",
        "含 e^x 时未分开算 +∞ 和 -∞"
      ]
    }
  },

  {
    "id": "p-t157",
    "sopId": "calc-t157",
    "subject": "高数",
    "category": "导数应用与含参讨论",
    "subcategory": "斜渐近线",
    "question": "求曲线 y=\\frac{x^2+3x+1}{x-1} 的斜渐近线",
    "answer": "y=x+4",
    "source": "同济《高等数学》第八版 · 第3章 微分中值定理与导数的应用（P140-P175） · T157 校准母题",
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
    "title": "斜渐近线 · 典型母题",
    "bareGaps": [
      "忘记算截距 b 直接写成 y=x",
      "含 √(x²+1) 时未区分 x→+∞ 和 x→-∞ 两条不同斜渐近线"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$y=x+4$$\n\n**【答案】**\n\n$$y=x+4$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "忘记算截距 b 直接写成 y=x",
        "含 √(x²+1) 时未区分 x→+∞ 和 x→-∞ 两条不同斜渐近线"
      ]
    }
  },

  {
    "id": "p-t158",
    "sopId": "calc-t158",
    "subject": "高数",
    "category": "导数应用与含参讨论",
    "subcategory": "函数图形综合分析",
    "question": "综合分析 y=\\frac{x}{1+x^2} 的定义域、奇偶性、极值、拐点与渐近线",
    "answer": "奇函数；极值点 (\\pm 1,\\pm 1/2)；拐点 (0,0),(\\pm\\sqrt{3},\\pm\\sqrt{3}/4)；水平渐近线 y=0",
    "source": "同济《高等数学》第八版 · 第3章 微分中值定理与导数的应用（P140-P175） · T158 校准母题",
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
    "title": "函数图形综合分析 · 典型母题",
    "bareGaps": [
      "漏掉 ±√3 处的两个非零拐点",
      "忘记写出水平渐近线 y=0"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$奇函数；极值点 (\\pm 1,\\pm 1/2)；拐点 (0,0),(\\pm\\sqrt{3},\\pm\\sqrt{3}/4)；水平渐近线 y=0$$\n\n**【答案】**\n\n$$奇函数；极值点 (\\pm 1,\\pm 1/2)；拐点 (0,0),(\\pm\\sqrt{3},\\pm\\sqrt{3}/4)；水平渐近线 y=0$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "漏掉 ±√3 处的两个非零拐点",
        "忘记写出水平渐近线 y=0"
      ]
    }
  },

  {
    "id": "p-t159",
    "sopId": "calc-t159",
    "subject": "高数",
    "category": "导数应用与含参讨论",
    "subcategory": "方程根唯一性",
    "question": "证明方程 e^x + x = 0 在 \\mathbb{R} 上有且仅有一个实根",
    "answer": "在 (-1,0) 内有且仅有一个实根",
    "source": "同济《高等数学》第八版 · 第3章 微分中值定理与导数的应用（P140-P175） · T159 校准母题",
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
    "title": "方程根唯一性 · 典型母题",
    "bareGaps": [
      "只证了单调性忘记用零点定理证存在性",
      "端点试值未找出异号区间"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$在 (-1,0) 内有且仅有一个实根$$\n\n**【答案】**\n\n$$在 (-1,0) 内有且仅有一个实根$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "只证了单调性忘记用零点定理证存在性",
        "端点试值未找出异号区间"
      ]
    }
  },

  {
    "id": "p-t160",
    "sopId": "calc-t160",
    "subject": "高数",
    "category": "导数应用与含参讨论",
    "subcategory": "参数可分离方程的根数",
    "question": "讨论方程 \\ln x = a x\\ (x>0) 的实根个数（按参数 a 分类）",
    "answer": "a\\le 0 时 1 根；0<a<1/e 时 2 根；a=1/e 时 1 根；a>1/e 时 0 根",
    "source": "同济《高等数学》第八版 · 第3章 微分中值定理与导数的应用（P140-P175） · T160 校准母题",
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
    "title": "参数可分离方程的根数 · 典型母题",
    "bareGaps": [
      "漏掉渐近线 y=0 导致误以为 a≤0 时也有 2 根或 0 根",
      "参变分离时未先确认 x>0 非零"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$a\\le 0 时 1 根；0<a<1/e 时 2 根；a=1/e 时 1 根；a>1/e 时 0 根$$\n\n**【答案】**\n\n$$a\\le 0 时 1 根；0<a<1/e 时 2 根；a=1/e 时 1 根；a>1/e 时 0 根$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "漏掉渐近线 y=0 导致误以为 a≤0 时也有 2 根或 0 根",
        "参变分离时未先确认 x>0 非零"
      ]
    }
  },

  {
    "id": "p-t161",
    "sopId": "calc-t161",
    "subject": "高数",
    "category": "导数应用与含参讨论",
    "subcategory": "参数改变驻点数量的根数讨论",
    "question": "讨论三次方程 x^3 - 3ax + 2 = 0 的实根个数",
    "answer": "a<1 时 1 根；a=1 时 2 根；a>1 时 3 根",
    "source": "同济《高等数学》第八版 · 第3章 微分中值定理与导数的应用（P140-P175） · T161 校准母题",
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
    "title": "参数改变驻点数量的根数讨论 · 典型母题",
    "bareGaps": [
      "忘记讨论 a≤0 无驻点的情形",
      "混淆极大值点 -√a 与极小值点 +√a"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$a<1 时 1 根；a=1 时 2 根；a>1 时 3 根$$\n\n**【答案】**\n\n$$a<1 时 1 根；a=1 时 2 根；a>1 时 3 根$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "忘记讨论 a≤0 无驻点的情形",
        "混淆极大值点 -√a 与极小值点 +√a"
      ]
    }
  },

  {
    "id": "p-t162",
    "sopId": "calc-t162",
    "subject": "高数",
    "category": "导数应用与含参讨论",
    "subcategory": "含对数方程的根数与定义域",
    "question": "求方程 \\ln x + x - 2 = 0 的实根个数",
    "answer": "1 个实根（在 (1,2) 内）",
    "source": "同济《高等数学》第八版 · 第3章 微分中值定理与导数的应用（P140-P175） · T162 校准母题",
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
    "title": "含对数方程的根数与定义域 · 典型母题",
    "bareGaps": [
      "在 x=0 处直接代入 ln 0",
      "未声明严格单调证明唯一性"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$1 个实根（在 (1,2) 内）$$\n\n**【答案】**\n\n$$1 个实根（在 (1,2) 内）$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "在 x=0 处直接代入 ln 0",
        "未声明严格单调证明唯一性"
      ]
    }
  },

  {
    "id": "p-t163",
    "sopId": "calc-t163",
    "subject": "高数",
    "category": "导数应用与含参讨论",
    "subcategory": "切触临界参数下的重根",
    "question": "求常数 k 使曲线 y=e^x 与直线 y=kx 相切，并求切点",
    "answer": "k=e，切点 (1,e)",
    "source": "同济《高等数学》第八版 · 第3章 微分中值定理与导数的应用（P140-P175） · T163 校准母题",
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
    "title": "切触临界参数下的重根 · 典型母题",
    "bareGaps": [
      "漏列导数相等条件只列了函数值相等",
      "切点与斜率 k 混淆"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$k=e，切点 (1,e)$$\n\n**【答案】**\n\n$$k=e，切点 (1,e)$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "漏列导数相等条件只列了函数值相等",
        "切点与斜率 k 混淆"
      ]
    }
  },

  {
    "id": "p-t164",
    "sopId": "calc-t164",
    "subject": "高数",
    "category": "导数应用与含参讨论",
    "subcategory": "利用导数限制根的个数",
    "question": "证明方程 x^4 - 4x + 5 = 0 无实根，并说明 x^4 - 4x + c = 0 至多有 2 个实根",
    "answer": "f(x) 最小值 2>0 故无实根；f'(x) 仅 1 零点故至多 2 根",
    "source": "同济《高等数学》第八版 · 第3章 微分中值定理与导数的应用（P140-P175） · T164 校准母题",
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
    "title": "利用导数限制根的个数 · 典型母题",
    "bareGaps": [
      "用罗尔推论误以为导数有 1 个零点就一定有 2 个根",
      "忘记验证 x=1 是全局最小值"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$f(x) 最小值 2>0 故无实根；f'(x) 仅 1 零点故至多 2 根$$\n\n**【答案】**\n\n$$f(x) 最小值 2>0 故无实根；f'(x) 仅 1 零点故至多 2 根$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "用罗尔推论误以为导数有 1 个零点就一定有 2 个根",
        "忘记验证 x=1 是全局最小值"
      ]
    }
  },

  {
    "id": "p-t165",
    "sopId": "calc-t165",
    "subject": "高数",
    "category": "导数应用与含参讨论",
    "subcategory": "参数线性出现的恒成立问题",
    "question": "若 e^x \\ge ax + 1 对一切 x\\ge 0 恒成立，求 a 的取值范围",
    "answer": "a\\le 1",
    "source": "同济《高等数学》第八版 · 第3章 微分中值定理与导数的应用（P140-P175） · T165 校准母题",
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
    "title": "参数线性出现的恒成立问题 · 典型母题",
    "bareGaps": [
      "直接除以 x 未先单独检验 x=0",
      "漏掉端点 a=1"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$a\\le 1$$\n\n**【答案】**\n\n$$a\\le 1$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "直接除以 x 未先单独检验 x=0",
        "漏掉端点 a=1"
      ]
    }
  },

  {
    "id": "p-t166",
    "sopId": "calc-t166",
    "subject": "高数",
    "category": "导数应用与含参讨论",
    "subcategory": "参数出现于分母的恒成立问题",
    "question": "若 \\frac{x}{x+a} \\le \\ln(1+x) 对一切 x>0 恒成立，求正参数 a 的范围",
    "answer": "a\\ge 1",
    "source": "同济《高等数学》第八版 · 第3章 微分中值定理与导数的应用（P140-P175） · T166 校准母题",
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
    "title": "参数出现于分母的恒成立问题 · 典型母题",
    "bareGaps": [
      "去分母时未核验分母正负号",
      "未验证 a<1 时的反例必要性"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$a\\ge 1$$\n\n**【答案】**\n\n$$a\\ge 1$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "去分母时未核验分母正负号",
        "未验证 a<1 时的反例必要性"
      ]
    }
  },

  {
    "id": "p-t167",
    "sopId": "calc-t167",
    "subject": "高数",
    "category": "导数应用与含参讨论",
    "subcategory": "含绝对值不等式恒成立",
    "question": "求最小常数 M，使 |\\sin x - \\sin y| \\le M|x-y| 对一切 x,y\\in\\mathbb{R} 恒成立",
    "answer": "M=1",
    "source": "同济《高等数学》第八版 · 第3章 微分中值定理与导数的应用（P140-P175） · T167 校准母题",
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
    "title": "含绝对值不等式恒成立 · 典型母题",
    "bareGaps": [
      "只证了 M=1 充分，未证 M<1 不成立",
      "忘记写拉格朗日中值定理依据"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$M=1$$\n\n**【答案】**\n\n$$M=1$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "只证了 M=1 充分，未证 M<1 不成立",
        "忘记写拉格朗日中值定理依据"
      ]
    }
  },

  {
    "id": "p-t168",
    "sopId": "calc-t168",
    "subject": "高数",
    "category": "导数应用与含参讨论",
    "subcategory": "开区间恒成立的临界参数",
    "question": "若 x - \\sin x \\le a x^3 在 (0,\\pi) 上恒成立，求 a 的取值范围",
    "answer": "a\\ge \\frac{1}{6}",
    "source": "同济《高等数学》第八版 · 第3章 微分中值定理与导数的应用（P140-P175） · T168 校准母题",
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
    "title": "开区间恒成立的临界参数 · 典型母题",
    "bareGaps": [
      "在开区间上漏取临界等号 a=1/6",
      "只求了 x→0 极限却未证明函数单调递减"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$a\\ge \\frac{1}{6}$$\n\n**【答案】**\n\n$$a\\ge \\frac{1}{6}$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "在开区间上漏取临界等号 a=1/6",
        "只求了 x→0 极限却未证明函数单调递减"
      ]
    }
  },

  {
    "id": "p-t169",
    "sopId": "calc-t169",
    "subject": "高数",
    "category": "导数应用与含参讨论",
    "subcategory": "两函数大小比较",
    "question": "比较 e^\\pi 与 \\pi^e 的大小",
    "answer": "e^\\pi > \\pi^e",
    "source": "同济《高等数学》第八版 · 第3章 微分中值定理与导数的应用（P140-P175） · T169 校准母题",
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
    "title": "两函数大小比较 · 典型母题",
    "bareGaps": [
      "未构造 f(x)=(ln x)/x 而是盲目硬算",
      "把单调递减区间 (e,+∞) 记错方向"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$e^\\pi > \\pi^e$$\n\n**【答案】**\n\n$$e^\\pi > \\pi^e$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "未构造 f(x)=(ln x)/x 而是盲目硬算",
        "把单调递减区间 (e,+∞) 记错方向"
      ]
    }
  },

  {
    "id": "p-t170",
    "sopId": "calc-t170",
    "subject": "高数",
    "category": "导数应用与含参讨论",
    "subcategory": "几何最优化建模",
    "question": "用长 20\\text{ m} 的篱笆围成一个矩形花圃，求最大面积及此时长宽",
    "answer": "最大面积 25\\text{ m}^2（长宽均为 5\\text{ m}）",
    "source": "同济《高等数学》第八版 · 第3章 微分中值定理与导数的应用（P140-P175） · T170 校准母题",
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
    "title": "几何最优化建模 · 典型母题",
    "bareGaps": [
      "漏写物理定义域 0<x<10",
      "忘记回答长宽尺寸或漏单位"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$最大面积 25\\text{ m}^2（长宽均为 5\\text{ m}）$$\n\n**【答案】**\n\n$$最大面积 25\\text{ m}^2（长宽均为 5\\text{ m}）$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "漏写物理定义域 0<x<10",
        "忘记回答长宽尺寸或漏单位"
      ]
    }
  },

  {
    "id": "p-t171",
    "sopId": "calc-t171",
    "subject": "高数",
    "category": "导数应用与含参讨论",
    "subcategory": "变化率与相关变化率",
    "question": "球形气球体积以 100\\text{ cm}^3/\\text{s} 的速率膨胀，求半径 r=5\\text{ cm} 时半径的膨胀速率 \\frac{dr}{dt}",
    "answer": "\\frac{1}{\\pi}\\text{ cm/s}",
    "source": "同济《高等数学》第八版 · 第3章 微分中值定理与导数的应用（P140-P175） · T171 校准母题",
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
    "title": "变化率与相关变化率 · 典型母题",
    "bareGaps": [
      "在求导前就把 r=5 代入公式导致导数为 0",
      "对 r³ 求导时漏乘 dr/dt"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$\\frac{1}{\\pi}\\text{ cm/s}$$\n\n**【答案】**\n\n$$\\frac{1}{\\pi}\\text{ cm/s}$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "在求导前就把 r=5 代入公式导致导数为 0",
        "对 r³ 求导时漏乘 dr/dt"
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
    "id": "p-t204",
    "sopId": "calc-t204",
    "subject": "高数",
    "category": "不定积分",
    "subcategory": "凑微分的对数型积分",
    "question": "计算不定积分 \\int \\frac{2x+1}{x^2+x+1} dx",
    "answer": "\\ln(x^2+x+1)+C",
    "source": "同济《高等数学》第八版 · 第4章第2节 第一类换元法（P189-P193） · T204 校准母题",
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
    "title": "凑微分的对数型积分 · 典型母题",
    "bareGaps": [
      "未判断真数正负就随意去掉绝对值",
      "结果漏写任意常数 +C"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$\\ln(x^2+x+1)+C$$\n\n**【答案】**\n\n$$\\ln(x^2+x+1)+C$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "未判断真数正负就随意去掉绝对值",
        "结果漏写任意常数 +C"
      ]
    }
  },

  {
    "id": "p-t205",
    "sopId": "calc-t205",
    "subject": "高数",
    "category": "不定积分",
    "subcategory": "凑微分的幂函数型积分",
    "question": "计算不定积分 \\int x\\sqrt{1+x^2} dx",
    "answer": "\\frac{1}{3}(1+x^2)^{3/2}+C",
    "source": "同济《高等数学》第八版 · 第4章第2节 第一类换元法（P189-P193） · T205 校准母题",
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
    "title": "凑微分的幂函数型积分 · 典型母题",
    "bareGaps": [
      "凑微分 d(1+x^2) 时忘记在积分号前乘 1/2",
      "幂次加 1 后系数 2/3 算错"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$\\frac{1}{3}(1+x^2)^{3/2}+C$$\n\n**【答案】**\n\n$$\\frac{1}{3}(1+x^2)^{3/2}+C$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "凑微分 d(1+x^2) 时忘记在积分号前乘 1/2",
        "幂次加 1 后系数 2/3 算错"
      ]
    }
  },

  {
    "id": "p-t206",
    "sopId": "calc-t206",
    "subject": "高数",
    "category": "不定积分",
    "subcategory": "线性换元的基本积分",
    "question": "计算不定积分 \\int \\cos(3x-1) dx",
    "answer": "\\frac{1}{3}\\sin(3x-1)+C",
    "source": "同济《高等数学》第八版 · 第4章第2节 第一类换元法（P190） · T206 校准母题",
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
    "title": "线性换元的基本积分 · 典型母题",
    "bareGaps": [
      "忘记除以线性系数 3",
      "把 cos 的积分错写成 -sin"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$\\frac{1}{3}\\sin(3x-1)+C$$\n\n**【答案】**\n\n$$\\frac{1}{3}\\sin(3x-1)+C$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "忘记除以线性系数 3",
        "把 cos 的积分错写成 -sin"
      ]
    }
  },

  {
    "id": "p-t207",
    "sopId": "calc-t207",
    "subject": "高数",
    "category": "不定积分",
    "subcategory": "三角恒等变换型积分",
    "question": "计算不定积分 \\int \\tan^2 x dx",
    "answer": "\\tan x - x + C",
    "source": "同济《高等数学》第八版 · 第4章第2节 三角恒等变换积分（P193） · T207 校准母题",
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
    "title": "三角恒等变换型积分 · 典型母题",
    "bareGaps": [
      "记错 1+tan²x=sec²x 的符号写成 1-sec²x",
      "忘记加上任意常数 +C"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$\\tan x - x + C$$\n\n**【答案】**\n\n$$\\tan x - x + C$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "记错 1+tan²x=sec²x 的符号写成 1-sec²x",
        "忘记加上任意常数 +C"
      ]
    }
  },

  {
    "id": "p-t208",
    "sopId": "calc-t208",
    "subject": "高数",
    "category": "不定积分",
    "subcategory": "正弦余弦奇次幂积分",
    "question": "计算不定积分 \\int \\sin^3 x dx",
    "answer": "-\\cos x + \\frac{1}{3}\\cos^3 x + C",
    "source": "同济《高等数学》第八版 · 第4章第2节 三角函数幂次积分（P193） · T208 校准母题",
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
    "title": "正弦余弦奇次幂积分 · 典型母题",
    "bareGaps": [
      "凑 d(cos x) 时漏掉负号",
      "去括号时忘记把负号乘进第二项"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$-\\cos x + \\frac{1}{3}\\cos^3 x + C$$\n\n**【答案】**\n\n$$-\\cos x + \\frac{1}{3}\\cos^3 x + C$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "凑 d(cos x) 时漏掉负号",
        "去括号时忘记把负号乘进第二项"
      ]
    }
  },

  {
    "id": "p-t209",
    "sopId": "calc-t209",
    "subject": "高数",
    "category": "不定积分",
    "subcategory": "正弦余弦偶次幂积分",
    "question": "计算不定积分 \\int \\cos^2 x dx",
    "answer": "\\frac{x}{2} + \\frac{\\sin 2x}{4} + C",
    "source": "同济《高等数学》第八版 · 第4章第2节 降幂公式积分（P193） · T209 校准母题",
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
    "title": "正弦余弦偶次幂积分 · 典型母题",
    "bareGaps": [
      "积分 cos 2x 时漏除以 2 导致系数写成 1/2 而非 1/4",
      "把 cos²x 和 sin²x 的降幂加减号记反"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$\\frac{x}{2} + \\frac{\\sin 2x}{4} + C$$\n\n**【答案】**\n\n$$\\frac{x}{2} + \\frac{\\sin 2x}{4} + C$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "积分 cos 2x 时漏除以 2 导致系数写成 1/2 而非 1/4",
        "把 cos²x 和 sin²x 的降幂加减号记反"
      ]
    }
  },

  {
    "id": "p-t210",
    "sopId": "calc-t210",
    "subject": "高数",
    "category": "不定积分",
    "subcategory": "正切正割幂型积分",
    "question": "计算不定积分 \\int \\tan^3 x \\sec^2 x dx",
    "answer": "\\frac{1}{4}\\tan^4 x + C",
    "source": "同济《高等数学》第八版 · 第4章第2节 正切正割组合积分（P193） · T210 校准母题",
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
    "title": "正切正割幂型积分 · 典型母题",
    "bareGaps": [
      "未识别 sec²x dx = d(tan x) 而强行化 sin/cos 绕大弯",
      "漏写 +C"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$\\frac{1}{4}\\tan^4 x + C$$\n\n**【答案】**\n\n$$\\frac{1}{4}\\tan^4 x + C$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "未识别 sec²x dx = d(tan x) 而强行化 sin/cos 绕大弯",
        "漏写 +C"
      ]
    }
  },

  {
    "id": "p-t231",
    "sopId": "calc-t231",
    "subject": "高数",
    "category": "不定积分",
    "subcategory": "幂函数乘对数的积分",
    "question": "计算不定积分 \\int x^2 \\ln x dx",
    "answer": "\\frac{x^3}{3}\\ln x - \\frac{x^3}{9} + C",
    "source": "同济《高等数学》第八版 · 第4章第3节 分部积分法（P204-P206） · T231 校准母题",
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
    "title": "幂函数乘对数的积分 · 典型母题",
    "bareGaps": [
      "按习惯把多项式 x² 选作 u 而把 ln x 放进 dv",
      "最后一项系数 1/9 错算成 1/3"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$\\frac{x^3}{3}\\ln x - \\frac{x^3}{9} + C$$\n\n**【答案】**\n\n$$\\frac{x^3}{3}\\ln x - \\frac{x^3}{9} + C$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "按习惯把多项式 x² 选作 u 而把 ln x 放进 dv",
        "最后一项系数 1/9 错算成 1/3"
      ]
    }
  },

  {
    "id": "p-t232",
    "sopId": "calc-t232",
    "subject": "高数",
    "category": "不定积分",
    "subcategory": "单独反三角函数的积分",
    "question": "计算不定积分 \\int \\arctan x dx",
    "answer": "x\\arctan x - \\frac{1}{2}\\ln(1+x^2) + C",
    "source": "同济《高等数学》第八版 · 第4章第3节 分部积分法（P205） · T232 校准母题",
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
    "title": "单独反三角函数的积分 · 典型母题",
    "bareGaps": [
      "凑 d(1+x²) 时漏掉系数 1/2",
      "忘记把 1·dx 当作 dv 启动分部积分"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$x\\arctan x - \\frac{1}{2}\\ln(1+x^2) + C$$\n\n**【答案】**\n\n$$x\\arctan x - \\frac{1}{2}\\ln(1+x^2) + C$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "凑 d(1+x²) 时漏掉系数 1/2",
        "忘记把 1·dx 当作 dv 启动分部积分"
      ]
    }
  },

  {
    "id": "p-t233",
    "sopId": "calc-t233",
    "subject": "高数",
    "category": "不定积分",
    "subcategory": "多项式乘反三角函数的积分",
    "question": "计算不定积分 \\int x\\arctan x dx",
    "answer": "\\frac{1+x^2}{2}\\arctan x - \\frac{x}{2} + C",
    "source": "同济《高等数学》第八版 · 第4章第3节 分部积分法（P205） · T233 校准母题",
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
    "title": "多项式乘反三角函数的积分 · 典型母题",
    "bareGaps": [
      "把 x 选作 u 而把 arctan x 放进 dv",
      "假分式 x²/(1+x²) 拆项时加减号出错"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$\\frac{1+x^2}{2}\\arctan x - \\frac{x}{2} + C$$\n\n**【答案】**\n\n$$\\frac{1+x^2}{2}\\arctan x - \\frac{x}{2} + C$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "把 x 选作 u 而把 arctan x 放进 dv",
        "假分式 x²/(1+x²) 拆项时加减号出错"
      ]
    }
  },

  {
    "id": "p-t234",
    "sopId": "calc-t234",
    "subject": "高数",
    "category": "不定积分",
    "subcategory": "指数乘三角的循环分部积分",
    "question": "计算不定积分 \\int e^x \\sin x dx",
    "answer": "\\frac{1}{2}e^x(\\sin x - \\cos x) + C",
    "source": "同济《高等数学》第八版 · 第4章第3节 循环分部积分（P206） · T234 校准母题",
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
    "title": "指数乘三角的循环分部积分 · 典型母题",
    "bareGaps": [
      "两次分部改变 u 与 dv 的角色导致退回恒等式 I=I",
      "移项合并 2I 时忘记最后除以 2 或漏加 +C"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$\\frac{1}{2}e^x(\\sin x - \\cos x) + C$$\n\n**【答案】**\n\n$$\\frac{1}{2}e^x(\\sin x - \\cos x) + C$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "两次分部改变 u 与 dv 的角色导致退回恒等式 I=I",
        "移项合并 2I 时忘记最后除以 2 或漏加 +C"
      ]
    }
  },

  {
    "id": "p-t235",
    "sopId": "calc-t235",
    "subject": "高数",
    "category": "不定积分",
    "subcategory": "分段函数的连续原函数拼接",
    "question": "求分段函数 f(x)=\\begin{cases} 2x, & x<1 \\\\ 3x^2, & x\\ge 1 \\end{cases} 的全体原函数（若不存在则说明）",
    "answer": "x=1 处有跳跃间断点，在 R 上无全局原函数；若改 f(x)=2x(x<1), 2(x≥1) 则连续原函数为 F(x)=x^2+C(x<1), 2x-1+C(x≥1)",
    "source": "同济《高等数学》第八版 · 第4章第1节 原函数连续性（P181） · T235 校准母题",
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
    "title": "分段函数的连续原函数拼接 · 典型母题",
    "bareGaps": [
      "未检验分段点是否存在跳跃间断点就盲目强拼原函数",
      "两段积分直接共用同一个常数 C 导致原函数在分界点断开"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$x=1 处有跳跃间断点，在 R 上无全局原函数；若改 f(x)=2x(x<1), 2(x≥1) 则连续原函数为 F(x)=x^2+C(x<1), 2x-1+C(x≥1)$$\n\n**【答案】**\n\n$$x=1 处有跳跃间断点，在 R 上无全局原函数；若改 f(x)=2x(x<1), 2(x≥1) 则连续原函数为 F(x)=x^2+C(x<1), 2x-1+C(x≥1)$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "未检验分段点是否存在跳跃间断点就盲目强拼原函数",
        "两段积分直接共用同一个常数 C 导致原函数在分界点断开"
      ]
    }
  },

  {
    "id": "p-t236",
    "sopId": "calc-t236",
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "牛顿—莱布尼茨公式直接计算",
    "question": "计算定积分 \\int_1^2 (3x^2 - \\frac{2}{x} + e^x)dx",
    "answer": "7 - 2\\ln 2 + e^2 - e",
    "source": "同济《高等数学》第八版 上册 · 第5章第2节 微积分基本公式（P235） · T236 校准母题",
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
    "taught": "2026-12-14",
    "bareGaps": [
      "未检查闭区间内是否存在瑕点就直接套公式",
      "下限代入漏加括号或误把 e^0、e^1 当 0"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接求原函数并代入上下限：\n\n$$\\int_1^2 \\left(3x^2 - \\frac{2}{x} + e^x\\right)dx = \\Big[x^3 - 2\\ln x + e^x\\Big]_1^2$$\n\n代入上限 $2$ 和下限 $1$：\n\n$$= (8 - 2\\ln 2 + e^2) - (1 - 0 + e) = 7 - 2\\ln 2 + e^2 - e$$\n\n**【答案】**\n\n$$7 - 2\\ln 2 + e^2 - e$$",
      "model": "夸克拍题对照",
      "at": "2026-12-15",
      "gaps": [
        "未检查闭区间内是否存在瑕点就直接套公式",
        "下限代入漏加括号或误把 e^0、e^1 当 0"
      ]
    },
    "finalized": "2026-12-19",
    "finalizedAt": "2026-12-19",
    "title": "牛顿—莱布尼茨公式直接计算 · 典型母题"
  },

  {
    "id": "p-t237",
    "sopId": "calc-t237",
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "定积分换元及上下限变换",
    "question": "计算定积分 \\int_0^1 \\sqrt{1-x^2} dx",
    "answer": "\\frac{\\pi}{4}",
    "source": "同济《高等数学》第八版 上册 · 第5章第3节 定积分的换元法（P240） · T237 校准母题",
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
    "taught": "2026-12-14",
    "bareGaps": [
      "换元后忘记同步更换上下限",
      "去根号 $\\sqrt{\\cos^2 t}=|\\cos t|$ 未核对区间符号"
    ],
    "bare": {
      "content": "**【解析】**\n\n令 $x=\\sin t$，则 $dx=\\cos t\\,dt$，积分限变为 $0$ 到 $\\frac{\\pi}{2}$：\n\n$$\\int_0^1 \\sqrt{1-x^2}\\,dx = \\int_0^{\\pi/2} \\cos^2 t\\,dt = \\int_0^{\\pi/2} \\frac{1+\\cos 2t}{2}\\,dt = \\left[\\frac{t}{2}+\\frac{\\sin 2t}{4}\\right]_0^{\\pi/2} = \\frac{\\pi}{4}$$\n\n**【答案】**\n\n$$\\frac{\\pi}{4}$$",
      "model": "夸克拍题对照",
      "at": "2026-12-15",
      "gaps": [
        "换元后忘记同步更换上下限",
        "去根号 $\\sqrt{\\cos^2 t}=|\\cos t|$ 未核对区间符号"
      ]
    },
    "finalized": "2026-12-19",
    "finalizedAt": "2026-12-19",
    "title": "定积分换元及上下限变换 · 典型母题"
  },

  {
    "id": "p-t238",
    "sopId": "calc-t238",
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "定积分分部与端点项",
    "question": "计算定积分 \\int_0^{\\pi/2} x\\cos x dx",
    "answer": "\\frac{\\pi}{2} - 1",
    "source": "同济《高等数学》第八版 上册 · 第5章第3节 定积分的分部积分法（P246） · T238 校准母题",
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
    "taught": "2026-12-14",
    "bareGaps": [
      "端点项 uv 忘记代入上下限",
      "连续两次分部时正负号交替出错"
    ],
    "bare": {
      "content": "**【解析】**\n\n使用分部积分法，令 $u=x,\\ dv=\\cos x\\,dx$：\n\n$$\\int_0^{\\pi/2} x\\cos x\\,dx = \\Big[x\\sin x\\Big]_0^{\\pi/2} - \\int_0^{\\pi/2} \\sin x\\,dx = \\frac{\\pi}{2} + \\Big[\\cos x\\Big]_0^{\\pi/2} = \\frac{\\pi}{2} - 1$$\n\n**【答案】**\n\n$$\\frac{\\pi}{2} - 1$$",
      "model": "夸克拍题对照",
      "at": "2026-12-15",
      "gaps": [
        "端点项 uv 忘记代入上下限",
        "连续两次分部时正负号交替出错"
      ]
    },
    "finalized": "2026-12-19",
    "finalizedAt": "2026-12-19",
    "title": "定积分分部与端点项 · 典型母题"
  },

  {
    "id": "p-t239",
    "sopId": "calc-t239",
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "分段函数定积分",
    "question": "设 f(x)=\\begin{cases}x^2,&x<1\\\\ 2x-1,&x\\ge 1\\end{cases}，计算 \\int_0^2 f(x) dx",
    "answer": "\\frac{7}{3}",
    "source": "同济《高等数学》第八版 上册 · 第5章第1节 定积分的性质（P227） · T239 校准母题",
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
    "taught": "2026-12-14",
    "bareGaps": [
      "复合分段未先反解自变量分界点",
      "某一段上下限错写成整段 $[a,b]$"
    ],
    "bare": {
      "content": "**【解析】**\n\n将积分区间拆分为 $[0,1]$ 和 $[1,2]$：\n\n$$\\int_0^2 f(x)\\,dx = \\int_0^1 x^2\\,dx + \\int_1^2 (2x-1)\\,dx = \\frac{1}{3} + (4-2) - (1-1) = \\frac{7}{3}$$\n\n**【答案】**\n\n$$\\frac{7}{3}$$",
      "model": "夸克拍题对照",
      "at": "2026-12-15",
      "gaps": [
        "复合分段未先反解自变量分界点",
        "某一段上下限错写成整段 $[a,b]$"
      ]
    },
    "finalized": "2026-12-19",
    "finalizedAt": "2026-12-19",
    "title": "分段函数定积分 · 典型母题"
  },

  {
    "id": "p-t240",
    "sopId": "calc-t240",
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "绝对值函数定积分",
    "question": "计算定积分 \\int_0^2 |x^2-x| dx",
    "answer": "1",
    "source": "同济《高等数学》第八版 上册 · 第5章第1节 定积分的性质（P227） · T240 校准母题",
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
    "taught": "2026-12-14",
    "bareGaps": [
      "不拆区间直接去掉绝对值导致正负抵消",
      "漏找高次/三角函数在区间内的多个零点"
    ],
    "bare": {
      "content": "**【解析】**\n\n分段去掉绝对值：\n\n$$\\int_0^2 |x^2-x|\\,dx = \\int_0^1 (x-x^2)\\,dx + \\int_1^2 (x^2-x)\\,dx = \\frac{1}{6} + \\frac{5}{6} = 1$$\n\n**【答案】**\n\n$$1$$",
      "model": "夸克拍题对照",
      "at": "2026-12-15",
      "gaps": [
        "不拆区间直接去掉绝对值导致正负抵消",
        "漏找高次/三角函数在区间内的多个零点"
      ]
    },
    "finalized": "2026-12-19",
    "finalizedAt": "2026-12-19",
    "title": "绝对值函数定积分 · 典型母题"
  },

  {
    "id": "p-t241",
    "sopId": "calc-t241",
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "奇函数对称区间积分",
    "question": "计算定积分 \\int_{-1}^{1} \\frac{x^3\\cos x + x}{1+x^2} dx",
    "answer": "0",
    "source": "同济《高等数学》第八版 上册 · 第5章第3节 对称区间奇偶性（P244） · T241 校准母题",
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
    "taught": "2026-12-14",
    "bareGaps": [
      "未验证区间内无发散瑕点就直接用奇函数归零",
      "把非原点对称区间 [0,π] 误当奇偶对称区间"
    ],
    "bare": {
      "content": "**【解析】**\n\n因为积分区间 $[-1,1]$ 关于原点对称，且被积函数 $f(x)=\\frac{x^3\\cos x+x}{1+x^2}$ 为奇函数，所以：\n\n$$\\int_{-1}^1 \\frac{x^3\\cos x+x}{1+x^2}\\,dx = 0$$\n\n**【答案】**\n\n$$0$$",
      "model": "夸克拍题对照",
      "at": "2026-12-15",
      "gaps": [
        "未验证区间内无发散瑕点就直接用奇函数归零",
        "把非原点对称区间 [0,π] 误当奇偶对称区间"
      ]
    },
    "finalized": "2026-12-19",
    "finalizedAt": "2026-12-19",
    "title": "奇函数对称区间积分 · 典型母题"
  },

  {
    "id": "p-t242",
    "sopId": "calc-t242",
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "偶函数对称区间积分",
    "question": "计算定积分 \\int_{-1}^{1} (x^2 + \\sin x)\\sqrt{1-x^2} dx",
    "answer": "\\frac{\\pi}{4}",
    "source": "同济《高等数学》第八版 上册 · 第5章第3节 对称区间奇偶性（P244） · T242 校准母题",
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
    "taught": "2026-12-14",
    "bareGaps": [
      "偶函数折半区间后漏乘系数 2",
      "未拆分整体非奇非偶函数就放弃奇偶性"
    ],
    "bare": {
      "content": "**【解析】**\n\n由奇偶性消去奇函数部分，得：\n\n$$I = 2\\int_0^1 x^2\\sqrt{1-x^2}\\,dx$$\n\n令 $x=\\sin t$，直接套公式得 $I = 2\\int_0^{\\pi/2}\\sin^2 t\\cos^2 t\\,dt = \\frac{\\pi}{4}$。\n\n**【答案】**\n\n$$\\frac{\\pi}{4}$$",
      "model": "夸克拍题对照",
      "at": "2026-12-15",
      "gaps": [
        "偶函数折半区间后漏乘系数 2",
        "未拆分整体非奇非偶函数就放弃奇偶性"
      ]
    },
    "finalized": "2026-12-19",
    "finalizedAt": "2026-12-19",
    "title": "偶函数对称区间积分 · 典型母题"
  },

  {
    "id": "p-t243",
    "sopId": "calc-t243",
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "被积函数反射后相同的定积分",
    "question": "计算定积分 \\int_0^{\\pi} x\\sin x dx",
    "answer": "\\pi",
    "source": "同济《高等数学》第八版 上册 · 第5章第3节 区间再现与反射代换（P243） · T243 校准母题",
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
    "taught": "2026-12-14",
    "bareGaps": [
      "验证反射不变性时忽略 cos(π-x)=-cos x 变号",
      "两式相加得 2I 后忘记除以 2"
    ],
    "bare": {
      "content": "**【解析】**\n\n利用公式 $\\int_0^{\\pi} xf(\\sin x)\\,dx = \\frac{\\pi}{2}\\int_0^{\\pi} f(\\sin x)\\,dx$：\n\n$$\\int_0^{\\pi} x\\sin x\\,dx = \\frac{\\pi}{2}\\int_0^{\\pi} \\sin x\\,dx = \\frac{\\pi}{2}\\cdot 2 = \\pi$$\n\n**【答案】**\n\n$$\\pi$$",
      "model": "夸克拍题对照",
      "at": "2026-12-15",
      "gaps": [
        "验证反射不变性时忽略 cos(π-x)=-cos x 变号",
        "两式相加得 2I 后忘记除以 2"
      ]
    },
    "finalized": "2026-12-19",
    "finalizedAt": "2026-12-19",
    "title": "被积函数反射后相同的定积分 · 典型母题"
  },

  {
    "id": "p-t244",
    "sopId": "calc-t244",
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "反射后两分式互补的定积分",
    "question": "计算定积分 \\int_0^{\\pi/2} \\frac{\\sin x}{\\sin x + \\cos x} dx",
    "answer": "\\frac{\\pi}{4}",
    "source": "同济《高等数学》第八版 上册 · 第5章第3节 区间再现与互补配对（P243） · T244 校准母题",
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
    "taught": "2026-12-14",
    "bareGaps": [
      "相加得 2I 后忘记除以 2",
      "分母在区间内有零点时盲目相加"
    ],
    "bare": {
      "content": "**【解析】**\n\n令 $t=\\frac{\\pi}{2}-x$，得 $I = \\int_0^{\\pi/2} \\frac{\\cos x}{\\sin x+\\cos x}\\,dx$。\n\n两式相加得 $2I = \\int_0^{\\pi/2} 1\\,dx = \\frac{\\pi}{2}$，故 $I = \\frac{\\pi}{4}$。\n\n**【答案】**\n\n$$\\frac{\\pi}{4}$$",
      "model": "夸克拍题对照",
      "at": "2026-12-15",
      "gaps": [
        "相加得 2I 后忘记除以 2",
        "分母在区间内有零点时盲目相加"
      ]
    },
    "finalized": "2026-12-19",
    "finalizedAt": "2026-12-19",
    "title": "反射后两分式互补的定积分 · 典型母题"
  },

  {
    "id": "p-t245",
    "sopId": "calc-t245",
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "反射后符号相反的定积分",
    "question": "计算定积分 \\int_0^{\\pi/2} \\ln(\\tan x) dx",
    "answer": "0",
    "source": "同济《高等数学》第八版 上册 · 第5章第3节 区间再现反对称（P243） · T245 校准母题",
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
    "taught": "2026-12-14",
    "bareGaps": [
      "未核验反常积分收敛性就直接移项得 0",
      "倒数取对数漏掉负号"
    ],
    "bare": {
      "content": "**【解析】**\n\n令 $t=\\frac{\\pi}{2}-x$，则：\n\n$$I = \\int_0^{\\pi/2} \\ln(\\cot x)\\,dx = -\\int_0^{\\pi/2} \\ln(\\tan x)\\,dx = -I$$\n\n所以 $2I=0$，即 $I=0$。\n\n**【答案】**\n\n$$0$$",
      "model": "夸克拍题对照",
      "at": "2026-12-15",
      "gaps": [
        "未核验反常积分收敛性就直接移项得 0",
        "倒数取对数漏掉负号"
      ]
    },
    "finalized": "2026-12-19",
    "finalizedAt": "2026-12-19",
    "title": "反射后符号相反的定积分 · 典型母题"
  },

  {
    "id": "p-t246",
    "sopId": "calc-t246",
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "反射代换配合区间拆分",
    "question": "计算定积分 \\int_0^{\\pi} \\ln(1+\\cos x) dx",
    "answer": "-\\pi\\ln 2",
    "source": "同济《高等数学》第八版 上册 · 第5章第3节 区间拆分与反射代换（P243） · T246 校准母题",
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
    "taught": "2026-12-14",
    "bareGaps": [
      "拆分后半区间换元漏写负号或伸缩系数",
      "遗忘 $\\int_0^{\\pi/2}\\ln\\sin x\\,dx=-\\frac{\\pi}{2}\\ln 2$ 的负号"
    ],
    "bare": {
      "content": "**【解析】**\n\n令 $t=\\pi-x$，相加得 $2I = \\int_0^{\\pi}\\ln(\\sin^2 x)\\,dx = 2\\int_0^{\\pi}\\ln(\\sin x)\\,dx$。\n\n由已知结论 $\\int_0^{\\pi/2}\\ln(\\sin x)\\,dx = -\\frac{\\pi}{2}\\ln 2$，得 $I = -\\pi\\ln 2$。\n\n**【答案】**\n\n$$-\\pi\\ln 2$$",
      "model": "夸克拍题对照",
      "at": "2026-12-15",
      "gaps": [
        "拆分后半区间换元漏写负号或伸缩系数",
        "遗忘 $\\int_0^{\\pi/2}\\ln\\sin x\\,dx=-\\frac{\\pi}{2}\\ln 2$ 的负号"
      ]
    },
    "finalized": "2026-12-19",
    "finalizedAt": "2026-12-19",
    "title": "反射代换配合区间拆分 · 典型母题"
  },

  {
    "id": "p-t247",
    "sopId": "calc-t247",
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "三角互余代换",
    "question": "计算定积分 \\int_0^{\\pi/2} \\frac{\\sin^3 x}{\\sin^3 x + \\cos^3 x} dx",
    "answer": "\\frac{\\pi}{4}",
    "source": "同济《高等数学》第八版 上册 · 第5章第3节 三角互余代换（P243） · T247 校准母题",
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
    "taught": "2026-12-14",
    "bareGaps": [
      "非 [0,π/2] 区间盲目套用互余公式",
      "忘记把 2I 除以 2"
    ],
    "bare": {
      "content": "**【解析】**\n\n由对称性知 $\\int_0^{\\pi/2}\\frac{\\sin^3 x}{\\sin^3 x+\\cos^3 x}\\,dx = \\int_0^{\\pi/2}\\frac{\\cos^3 x}{\\sin^3 x+\\cos^3 x}\\,dx$，两式相加得 $2I=\\frac{\\pi}{2}$，所以 $I=\\frac{\\pi}{4}$。\n\n**【答案】**\n\n$$\\frac{\\pi}{4}$$",
      "model": "夸克拍题对照",
      "at": "2026-12-15",
      "gaps": [
        "非 [0,π/2] 区间盲目套用互余公式",
        "忘记把 2I 除以 2"
      ]
    },
    "finalized": "2026-12-19",
    "finalizedAt": "2026-12-19",
    "title": "三角互余代换 · 典型母题"
  },

  {
    "id": "p-t248",
    "sopId": "calc-t248",
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "周期函数跨多周期积分",
    "question": "计算定积分 \\int_0^{2\\pi} |\\sin x| dx",
    "answer": "4",
    "source": "同济《高等数学》第八版 上册 · 第5章第3节 周期函数积分性质（P244） · T248 校准母题",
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
    "taught": "2026-12-14",
    "bareGaps": [
      "误把 |sin x| 的周期当成 2π",
      "余区间漏算或平移区间时写错上下限"
    ],
    "bare": {
      "content": "**【解析】**\n\n因为 $|\\sin x|$ 周期为 $\\pi$，故：\n\n$$\\int_0^{2\\pi} |\\sin x|\\,dx = 2\\int_0^{\\pi} \\sin x\\,dx = 2\\Big[-\\cos x\\Big]_0^{\\pi} = 4$$\n\n**【答案】**\n\n$$4$$",
      "model": "夸克拍题对照",
      "at": "2026-12-15",
      "gaps": [
        "误把 |sin x| 的周期当成 2π",
        "余区间漏算或平移区间时写错上下限"
      ]
    },
    "finalized": "2026-12-19",
    "finalizedAt": "2026-12-19",
    "title": "周期函数跨多周期积分 · 典型母题"
  },

  {
    "id": "p-t249",
    "sopId": "calc-t249",
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "定积分递推关系",
    "question": "建立 I_n=\\int_0^{\\pi/2} \\sin^n x dx（n\\ge 2）的递推公式并求 I_4",
    "answer": "I_n=\\frac{n-1}{n}I_{n-2},\\quad I_4=\\frac{3\\pi}{16}",
    "source": "同济《高等数学》第八版 上册 · 第5章第3节 华里士公式与递推（P247） · T249 校准母题",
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
    "taught": "2026-12-14",
    "bareGaps": [
      "华里士公式奇偶次幂末尾因子 π/2 与 1 混淆",
      "移项合并系数算错"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接应用华里士（点火）公式，得递推式 $I_n = \\frac{n-1}{n}I_{n-2}$，代入 $n=4$：\n\n$$I_4 = \\frac{3}{4}\\cdot\\frac{1}{2}\\cdot\\frac{\\pi}{2} = \\frac{3\\pi}{16}$$\n\n**【答案】**\n\n$$I_n=\\frac{n-1}{n}I_{n-2},\\quad I_4=\\frac{3\\pi}{16}$$",
      "model": "夸克拍题对照",
      "at": "2026-12-15",
      "gaps": [
        "华里士公式奇偶次幂末尾因子 π/2 与 1 混淆",
        "移项合并系数算错"
      ]
    },
    "finalized": "2026-12-19",
    "finalizedAt": "2026-12-19",
    "title": "定积分递推关系 · 典型母题"
  },

  {
    "id": "p-t250",
    "sopId": "calc-t250",
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "有限个积分项合并计算",
    "question": "计算 \\int_0^1 \\frac{x^2}{1+x^2} dx + \\int_0^1 \\frac{1}{1+x^2} dx",
    "answer": "1",
    "source": "同济《高等数学》第八版 上册 · 第5章第1节 定积分线性与可加性（P227） · T250 校准母题",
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
    "taught": "2026-12-14",
    "bareGaps": [
      "区间未统一就直接相加被积函数",
      "两项系数正负号合并时抄漏"
    ],
    "bare": {
      "content": "**【解析】**\n\n合并被积函数：\n\n$$\\int_0^1 \\frac{x^2+1}{1+x^2}\\,dx = \\int_0^1 1\\,dx = 1$$\n\n**【答案】**\n\n$$1$$",
      "model": "夸克拍题对照",
      "at": "2026-12-15",
      "gaps": [
        "区间未统一就直接相加被积函数",
        "两项系数正负号合并时抄漏"
      ]
    },
    "finalized": "2026-12-19",
    "finalizedAt": "2026-12-19",
    "title": "有限个积分项合并计算 · 典型母题"
  },

  {
    "id": "p-t251",
    "sopId": "calc-t251",
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "有限三角和积分",
    "question": "设 n\\in\\mathbb{Z}^+，计算 \\int_0^{2\\pi} (\\sum_{k=1}^n \\cos kx)^2 dx",
    "answer": "n\\pi",
    "source": "同济《高等数学》第八版 上册 · 第5章第1/3节 三角正交与有限和（P219/P227） · T251 校准母题",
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
    "taught": "2026-12-14",
    "bareGaps": [
      "混淆 [0,2π] 与 [0,π] 上的平方积分值",
      "两个不同和式相乘时误当成同一和式平方"
    ],
    "bare": {
      "content": "**【解析】**\n\n利用三角函数系在 $[0,2\\pi]$ 上的正交性，交叉项积分为 $0$，每一项 $\\int_0^{2\\pi}\\cos^2 kx\\,dx = \\pi$，共 $n$ 项，故结果为 $n\\pi$。\n\n**【答案】**\n\n$$n\\pi$$",
      "model": "夸克拍题对照",
      "at": "2026-12-15",
      "gaps": [
        "混淆 [0,2π] 与 [0,π] 上的平方积分值",
        "两个不同和式相乘时误当成同一和式平方"
      ]
    },
    "finalized": "2026-12-19",
    "finalizedAt": "2026-12-19",
    "title": "有限三角和积分 · 典型母题"
  },

  {
    "id": "p-t252",
    "sopId": "calc-t252",
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "含参数的有限多项式和积分",
    "question": "已知 \\int_0^1 (ax^2 + bx + 1) dx = 2 且 a+b=3，求 a,b",
    "answer": "a=3,\\ b=0",
    "source": "同济《高等数学》第八版 上册 · 第5章第1节 含参多项式线性积分（P227） · T252 校准母题",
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
    "taught": "2026-12-14",
    "bareGaps": [
      "混淆积分变量与参数",
      "代数方程通分计算出错未回代验算"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接积分得 $\\frac{a}{3}+\\frac{b}{2}+1=2$，即 $2a+3b=6$。联立 $a+b=3$，解得 $a=3,\\ b=0$。\n\n**【答案】**\n\n$$a=3,\\ b=0$$",
      "model": "夸克拍题对照",
      "at": "2026-12-15",
      "gaps": [
        "混淆积分变量与参数",
        "代数方程通分计算出错未回代验算"
      ]
    },
    "finalized": "2026-12-19",
    "finalizedAt": "2026-12-19",
    "title": "含参数的有限多项式和积分 · 典型母题"
  },

  {
    "id": "p-t253",
    "sopId": "calc-t253",
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "由定积分建立求和界",
    "question": "利用定积分证明：\\ln(n+1) < 1 + \\frac{1}{2} + \\cdots + \\frac{1}{n} < 1 + \\ln n（n\\ge 2）",
    "answer": "\\ln(n+1) < \\sum_{k=1}^n \\frac{1}{k} < 1 + \\ln n",
    "source": "同济《高等数学》第八版 上册 · 第5章第1节 单调函数积分放缩（P228） · T253 校准母题",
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
    "taught": "2026-12-14",
    "bareGaps": [
      "递增/递减函数上下界方向写反",
      "累加求和的起止下标错位导致差首末项"
    ],
    "bare": {
      "content": "**【解析】**\n\n由 $f(x)=\\frac{1}{x}$ 单调递减，有 $\\frac{1}{k+1}<\\int_k^{k+1}\\frac{dx}{x}<\\frac{1}{k}$。累加求和即可得：\n\n$$\\ln(n+1) < \\sum_{k=1}^n \\frac{1}{k} < 1+\\ln n$$\n\n**【答案】**\n\n$$\\ln(n+1) < \\sum_{k=1}^n \\frac{1}{k} < 1+\\ln n$$",
      "model": "夸克拍题对照",
      "at": "2026-12-15",
      "gaps": [
        "递增/递减函数上下界方向写反",
        "累加求和的起止下标错位导致差首末项"
      ]
    },
    "finalized": "2026-12-19",
    "finalizedAt": "2026-12-19",
    "title": "由定积分建立求和界 · 典型母题"
  },

  {
    "id": "p-t254",
    "sopId": "calc-t254",
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "固定下限变上限函数求导",
    "question": "设 f 在 x=0 连续，f(0)=0,\\ f'(0)=2，求 \\lim_{x\\to 0}\\frac{\\int_0^x f(t) dt}{x^2}",
    "answer": "1",
    "source": "同济《高等数学》第八版 上册 · 第5章第2节 变上限函数求导（P232） · T254 校准母题",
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
    "taught": "2026-12-14",
    "bareGaps": [
      "仅一点可导时违规使用第二次洛必达写 f'(x)",
      "被积函数含 x 时未先换元赶参就直接求导"
    ],
    "bare": {
      "content": "**【解析】**\n\n本题为 $0/0$ 型极限，使用洛必达法则：\n\n$$\\lim_{x\\to 0}\\frac{\\int_0^x f(t)\\,dt}{x^2} = \\lim_{x\\to 0}\\frac{f(x)}{2x}$$\n\n再使用一次洛必达法则得：\n\n$$= \\lim_{x\\to 0}\\frac{f'(x)}{2} = \\frac{f'(0)}{2} = \\frac{2}{2} = 1$$\n\n**【答案】**\n\n$$1$$",
      "model": "夸克拍题对照",
      "at": "2026-12-15",
      "gaps": [
        "仅一点可导时违规使用第二次洛必达写 f'(x)",
        "被积函数含 x 时未先换元赶参就直接求导"
      ]
    },
    "finalized": "2026-12-19",
    "finalizedAt": "2026-12-19",
    "title": "固定下限变上限函数求导 · 典型母题"
  },

  {
    "id": "p-t255",
    "sopId": "calc-t255",
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "复合上限积分求导",
    "question": "求 F(x)=\\int_0^{x^3} e^{t^2} dt 的导数 F'(x)",
    "answer": "3x^2 e^{x^6}",
    "source": "同济《高等数学》第八版 上册 · 第5章第2节 复合变上限求导（P232） · T255 校准母题",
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
    "taught": "2026-12-14",
    "bareGaps": [
      "漏乘上限函数的链式导数 φ'(x)",
      "复合幂次代入时把 (x^3)^2 错算成 x^5"
    ],
    "bare": {
      "content": "**【解析】**\n\n由变上限积分求导公式：\n\n$$F'(x) = e^{(x^3)^2}\\cdot(x^3)' = 3x^2 e^{x^6}$$\n\n**【答案】**\n\n$$3x^2 e^{x^6}$$",
      "model": "夸克拍题对照",
      "at": "2026-12-15",
      "gaps": [
        "漏乘上限函数的链式导数 φ'(x)",
        "复合幂次代入时把 (x^3)^2 错算成 x^5"
      ]
    },
    "finalized": "2026-12-19",
    "finalizedAt": "2026-12-19",
    "title": "复合上限积分求导 · 典型母题"
  },

  {
    "id": "p-t256",
    "sopId": "calc-t256",
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "两端线性变化的积分求导",
    "question": "设 f 连续，求 F(x)=\\int_{2x}^{3x+1} f(t) dt 的导数 F'(x)",
    "answer": "3f(3x+1) - 2f(2x)",
    "source": "同济《高等数学》第八版 上册 · 第5章第2节 莱布尼茨双变限公式（P232） · T256 校准母题",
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
    "taught": "2026-12-14",
    "bareGaps": [
      "下限求导项忘记加负号",
      "漏乘线性限的斜率系数"
    ],
    "bare": {
      "content": "**【解析】**\n\n由上下限均含变量的积分求导公式直接得：\n\n$$F'(x) = f(3x+1)\\cdot 3 - f(2x)\\cdot 2 = 3f(3x+1) - 2f(2x)$$\n\n**【答案】**\n\n$$3f(3x+1) - 2f(2x)$$",
      "model": "夸克拍题对照",
      "at": "2026-12-15",
      "gaps": [
        "下限求导项忘记加负号",
        "漏乘线性限的斜率系数"
      ]
    },
    "finalized": "2026-12-19",
    "finalizedAt": "2026-12-19",
    "title": "两端线性变化的积分求导 · 典型母题"
  },

  {
    "id": "p-t257",
    "sopId": "calc-t257",
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "两端非线性变化的积分求导",
    "question": "求 F(x)=\\int_{x}^{x^2} \\ln(1+t) dt 的导数 F'(x) 及 F'(1)",
    "answer": "F'(x)=2x\\ln(1+x^2)-\\ln(1+x),\\quad F'(1)=\\ln 2",
    "source": "同济《高等数学》第八版 上册 · 第5章第2节 双非线性变限与含参全公式（P232） · T257 校准母题",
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
    "taught": "2026-12-14",
    "bareGaps": [
      "把上限 t=x^2 误代入成 x^4",
      "被积含参时漏掉含参求导项且仅在退化点 x=1 验算未发现"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接套用莱布尼茨求导公式：\n\n$$F'(x) = \\ln(1+x^2)\\cdot 2x - \\ln(1+x)\\cdot 1 = 2x\\ln(1+x^2) - \\ln(1+x)$$\n\n代入 $x=1$ 得 $F'(1) = 2\\ln 2 - \\ln 2 = \\ln 2$。\n\n**【答案】**\n\n$$F'(x)=2x\\ln(1+x^2)-\\ln(1+x),\\quad F'(1)=\\ln 2$$",
      "model": "夸克拍题对照",
      "at": "2026-12-15",
      "gaps": [
        "把上限 t=x^2 误代入成 x^4",
        "被积含参时漏掉含参求导项且仅在退化点 x=1 验算未发现"
      ]
    },
    "finalized": "2026-12-19",
    "finalizedAt": "2026-12-19",
    "title": "两端非线性变化的积分求导 · 典型母题"
  },

  {
    "id": "p-t258",
    "sopId": "calc-t258",
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "上下限在目标点重合的积分导数",
    "question": "设 f 在 0 的邻域连续且 \\lim_{u\\to 0}\\frac{f(u)}{u^2}=1，求 \\lim_{x\\to 0}\\frac{\\int_x^{2x} f(u) du}{x^3}",
    "answer": "\\frac{7}{3}",
    "source": "同济《高等数学》第八版 上册 · 第5章第2节 重合点极限与变限导数（P232） · T258 校准母题",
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
    "taught": "2026-12-14",
    "bareGaps": [
      "双变限求导漏乘上限导数 2",
      "等价替换或凑标准极限时漏乘幂次缩放因子"
    ],
    "bare": {
      "content": "**【解析】**\n\n由洛必达法则：\n\n$$\\lim_{x\\to 0}\\frac{\\int_x^{2x} f(u)\\,du}{x^3} = \\lim_{x\\to 0}\\frac{2f(2x)-f(x)}{3x^2}$$\n\n又 $f(u)\\sim u^2$，代入得 $\\lim_{x\\to 0}\\frac{2(4x^2)-x^2}{3x^2} = \\frac{7}{3}$。\n\n**【答案】**\n\n$$\\frac{7}{3}$$",
      "model": "夸克拍题对照",
      "at": "2026-12-15",
      "gaps": [
        "双变限求导漏乘上限导数 2",
        "等价替换或凑标准极限时漏乘幂次缩放因子"
      ]
    },
    "finalized": "2026-12-19",
    "finalizedAt": "2026-12-19",
    "title": "上下限在目标点重合的积分导数 · 典型母题"
  },

  {
    "id": "p-t259",
    "sopId": "calc-t259",
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "上下限跨过分段点的积分求导",
    "question": "设 f(t)=\\begin{cases}t,&t<1\\\\ 2,&t\\ge 1\\end{cases}，判断 \\Phi(x)=\\int_0^x f(t) dt 在 x=1 处的可导性",
    "answer": "\\Phi(x)\\text{ 在 }x=1\\text{ 连续但不可导（左导 }1\\text{，右导 }2\\text{）}",
    "source": "同济《高等数学》第八版 上册 · 第5章第2节 跨分段点变限求导（P232） · T259 校准母题",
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
    "taught": "2026-12-14",
    "bareGaps": [
      "误以为 f 跳跃间断会导致 Φ(x) 也间断",
      "在分段点直接写 Φ'(1)=f(1) 而未比较左右导数"
    ],
    "bare": {
      "content": "**【解析】**\n\n当 $x<1$ 时 $\\Phi'(x)=x$，当 $x>1$ 时 $\\Phi'(x)=2$。因为 $1\\neq 2$，所以 $\\Phi(x)$ 在 $x=1$ 处不可导。\n\n**【答案】**\n\n$\\Phi(x)$ 在 $x=1$ 处连续但不可导。",
      "model": "夸克拍题对照",
      "at": "2026-12-15",
      "gaps": [
        "误以为 f 跳跃间断会导致 Φ(x) 也间断",
        "在分段点直接写 Φ'(1)=f(1) 而未比较左右导数"
      ]
    },
    "finalized": "2026-12-19",
    "finalizedAt": "2026-12-19",
    "title": "上下限跨过分段点的积分求导 · 典型母题"
  },

  {
    "id": "p-t260",
    "sopId": "calc-t260",
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "分段被积函数的变上限函数",
    "question": "设 f(t)=\\begin{cases}t^2,&t<1\\\\ 3-t,&t\\ge 1\\end{cases}，求 \\Phi(x)=\\int_0^x f(t) dt 的分段表达式",
    "answer": "\\Phi(x)=\\begin{cases}\\frac{x^3}{3},&x<1\\\\ 3x-\\frac{x^2}{2}-\\frac{13}{6},&x\\ge 1\\end{cases}",
    "source": "同济《高等数学》第八版 上册 · 第5章第2节 分段被积变上限构造（P232） · T260 校准母题",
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
    "taught": "2026-12-14",
    "bareGaps": [
      "第二段积分忘记累加前面区间的定积分常数",
      "当 x<a 时忘记积分上下限顺序与符号"
    ],
    "bare": {
      "content": "**【解析】**\n\n当 $x<1$ 时，$\\Phi(x)=\\int_0^x t^2\\,dt=\\frac{x^3}{3}$；\n\n当 $x\\ge 1$ 时，$\\Phi(x)=\\int_0^1 t^2\\,dt + \\int_1^x (3-t)\\,dt = 3x - \\frac{x^2}{2} - \\frac{13}{6}$。\n\n**【答案】**\n\n$$\\Phi(x)=\\begin{cases}\\frac{x^3}{3},&x<1\\\\ 3x-\\frac{x^2}{2}-\\frac{13}{6},&x\\ge 1\\end{cases}$$",
      "model": "夸克拍题对照",
      "at": "2026-12-15",
      "gaps": [
        "第二段积分忘记累加前面区间的定积分常数",
        "当 x<a 时忘记积分上下限顺序与符号"
      ]
    },
    "finalized": "2026-12-19",
    "finalizedAt": "2026-12-19",
    "title": "分段被积函数的变上限函数 · 典型母题"
  },

  {
    "id": "p-t261",
    "sopId": "calc-t261",
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "变上限函数的单调与极值",
    "question": "求 F(x) = \\int_0^x (x-t)e^t dt 的极值",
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
    "bare": {
      "content": "**【解析】**\n\n将积分拆开得 $F(x)=x\\int_0^x e^t\\,dt - \\int_0^x t e^t\\,dt$，求导得：\n\n$$F'(x) = \\int_0^x e^t\\,dt + x e^x - x e^x = e^x - 1$$\n\n令 $F'(x)=0$ 得 $x=0$，故 $x=0$ 为极小值点，极小值为 $F(0)=0$。\n\n**【答案】**\n\n$x=0$ 为极小值点，极小值 $F(0)=0$",
      "model": "夸克拍题对照",
      "at": "2026-12-15",
      "gaps": [
        "直接套变上限求导公式而忘记先拆出被积函数里的外变量 x",
        "偶次重根驻点未检验左右导数是否变号就误判为极值点",
        "多个分离单调区间使用并集符号 ∪ 连接"
      ]
    },
    "finalized": "2026-12-19",
    "finalizedAt": "2026-12-19",
    "title": "变上限函数的单调与极值 · 典型母题"
  },

  {
    "id": "p-t262",
    "sopId": "calc-t262",
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "变上限函数的凹凸与拐点",
    "question": "求 y = \\int_0^x (t^2 - 2t) dt 的凹凸区间与拐点",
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
    "bare": {
      "content": "**【解析】**\n\n求一阶导得 $F'(x)=(x-1)e^x$，再求二阶导得 $F''(x)=x e^x$。\n\n令 $F''(x)=0$ 得 $x=0$，故拐点为 $x=0$，区间 $(0,+\\infty)$ 上凹，$(-\\infty,0)$ 上凸。\n\n**【答案】**\n\n拐点横坐标 $x=0$（纵坐标略）",
      "model": "夸克拍题对照",
      "at": "2026-12-15",
      "gaps": [
        "拐点只写了横坐标 x=1，遗漏纵坐标 y(1)=-2/3",
        "二阶导等于 0 的点未检查两侧是否变号就下结论为拐点",
        "凹凸符号说明与同济教材定义混淆且未写出区间分隔"
      ]
    },
    "finalized": "2026-12-19",
    "finalizedAt": "2026-12-19",
    "title": "变上限函数的凹凸与拐点 · 典型母题"
  },

  {
    "id": "p-t263",
    "sopId": "calc-t263",
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "单个变上限积分等式反求函数",
    "question": "对 x\\ge 0，已知 \\int_0^{x^2} f(t) dt = x^3 + x^4，求 f(x)",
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
    "bare": {
      "content": "**【解析】**\n\n直接对等式两边求导，再作变量代换即可解出 $f(x)$。\n\n**【答案】**\n\n按复合上限求导代入化简可得结果。",
      "model": "夸克拍题对照",
      "at": "2026-12-15",
      "gaps": [
        "直接两边对 x 求导得到 f(x^2)·2x 后，忘记替换变量还原 f(x)",
        "忽略上下限相等时的基点相容性检验，以及定义域边界 x≥0"
      ]
    },
    "finalized": "2026-12-19",
    "finalizedAt": "2026-12-19",
    "title": "单个变上限积分等式反求函数 · 典型母题"
  },

  {
    "id": "p-t264",
    "sopId": "calc-t264",
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "含函数与其积分的线性等式",
    "question": "已知 f(x) + 2\\int_0^x f(t) dt = e^x，求 f(x)",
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
    "bare": {
      "content": "**【解析】**\n\n对等式两边求导化为一阶线性微分方程，代入初值求解即可。\n\n**【答案】**\n\n求解一阶线性微分方程并代入初值即得 $f(x)$。",
      "model": "夸克拍题对照",
      "at": "2026-12-15",
      "gaps": [
        "只给出 f(x) 连续，未说明为何可直接两边求导（连续反推可导环节缺失）",
        "求导化为微分方程后漏掉由基点 x=0 确定的初值 f(0)=1"
      ]
    },
    "finalized": "2026-12-19",
    "finalizedAt": "2026-12-19",
    "title": "含函数与其积分的线性等式 · 典型母题"
  },

  {
    "id": "p-t265",
    "sopId": "calc-t265",
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "含加权积分的函数反求",
    "question": "已知连续函数 f(x) 满足 f(x) = 1 + \\int_0^x e^{x-t} f(t) dt，求 f(x)",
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
    "bare": {
      "content": "**【解析】**\n\n把 $x$ 提到积分号外，两边求导消去积分号，化为常微分方程求解并代入初值定常数。\n\n**【答案】**\n\n拆项求导化为微分方程求解可得。",
      "model": "夸克拍题对照",
      "at": "2026-12-15",
      "gaps": [
        "把被积函数中的外变量 x 当成常量直接套变上限求导公式，漏掉 e^x 乘积求导项",
        "遇到 f(xt) 缩放核时未声明 x≠0 就除零，或跨奇异点未分 C_+、C_- 讨论"
      ]
    },
    "finalized": "2026-12-19",
    "finalizedAt": "2026-12-19",
    "title": "含加权积分的函数反求 · 典型母题"
  },

  {
    "id": "p-t266",
    "sopId": "calc-t266",
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "含嵌套积分的函数反求",
    "question": "已知 f(x) + \\int_0^x dt \\int_0^t f(u) du = 1 + x，求 f(x)",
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
    "bare": {
      "content": "**【解析】**\n\n连续对等式两边求导两次消去两层积分号，解二阶常系数微分方程并代入初值即可。\n\n**【答案】**\n\n求导两次解二阶微分方程可得。",
      "model": "夸克拍题对照",
      "at": "2026-12-15",
      "gaps": [
        "直接一次求导漏掉外层 dt 剥离，或直接套用公式误认为结果是一阶导",
        "两次求导得到二阶方程 f''+f=0 后，漏求初值 f'(0)=1 导致通解常数无法确定"
      ]
    },
    "finalized": "2026-12-19",
    "finalizedAt": "2026-12-19",
    "title": "含嵌套积分的函数反求 · 典型母题"
  },

  {
    "id": "p-t267",
    "sopId": "calc-t267",
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "定积分的大小比较",
    "question": "比较定积分 I_1 = \\int_0^1 x^2 dx 与 I_2 = \\int_0^1 x^3 dx 的大小",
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
    "bare": {
      "content": "**【解析】**\n\n在给定区间上比较被积函数的大小，由定积分保序性直接得出积分大小关系。\n\n**【答案】**\n\n比较被积函数大小即可确定积分大小顺序。",
      "model": "夸克拍题对照",
      "at": "2026-12-15",
      "gaps": [
        "只在区间端点处比较被积函数值而未确认整个积分区间内的大小关系",
        "积分上下限大小关系搞反（当 a>b 时保号性/比较性质方向反转）"
      ]
    },
    "finalized": "2026-12-19",
    "finalizedAt": "2026-12-19",
    "title": "定积分的大小比较 · 典型母题"
  },

  {
    "id": "p-t268",
    "sopId": "calc-t268",
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "积分中值定理存在性",
    "question": "设 f\\in C[0,1] 且 \\int_0^1 f(x) dx = 0，证明存在 \\xi\\in(0,1) 使 f(\\xi) + \\int_0^\\xi f(t) dt = 0",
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
    "bare": {
      "content": "**题目分析**\n\n观察待证等式，其中包含 $f(\\xi)$ 和变上限积分 $\\int_0^\\xi f(t)dt$。我们可以尝试构造一个辅助函数，然后利用罗尔定理来证明。\n\n**构造辅助函数**\n\n令 $F(x)=\\int_0^x f(t)dt$，则 $F'(x)=f(x)$，且 $F(0)=0,\\ F(1)=0$。待证式子变为 $F'(\\xi)+2F(\\xi)=0$。\n\n注意到 $(e^{2x}F(x))' = e^{2x}F'(x) + 2e^{2x}F(x) = e^{2x}[F'(x)+2F(x)]$。\n\n**应用罗尔定理**\n\n定义辅助函数 $G(x)=e^{2x}F(x)=e^{2x}\\int_0^x f(t)dt$，易知 $G(0)=G(1)=0$。\n\n根据罗尔定理，存在 $\\xi\\in(0,1)$ 使得 $G'(\\xi)=0$，又因为 $e^{2\\xi}>0$，故 $f(\\xi)+2\\int_0^\\xi f(t)dt=0$，证毕。",
      "model": "夸克拍题对照",
      "at": "2026-12-15",
      "gaps": [
        "仅用积分中值定理得到区间 [0,1] 内的闭区间点，无法保证 ξ∈(0,1) 开区间",
        "构造辅助函数时凑错积分因子（e^x 与 e^{-x} 符号搞反）"
      ]
    },
    "finalized": "2026-12-19",
    "finalizedAt": "2026-12-19",
    "title": "积分中值定理存在性 · 典型母题"
  },

  {
    "id": "p-t269",
    "sopId": "calc-t269",
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "无穷区间反常积分计算",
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
    "bare": {
      "content": "**【解析】**\n\n直接求原函数并代入无穷限：\n\n$$\\int_0^{+\\infty} \\frac{dx}{1+x^2} = \\Big[\\arctan x\\Big]_0^{+\\infty} = \\frac{\\pi}{2} - 0 = \\frac{\\pi}{2}$$\n\n**【答案】**\n\n$$\\frac{\\pi}{2}$$",
      "model": "夸克拍题对照",
      "at": "2026-12-15",
      "gaps": [
        "未写出极限过程 lim_{b→+∞} 就直接把 +∞ 当普通数字代入牛顿-莱布尼茨公式",
        "双侧无穷区间 (-∞,+∞) 拆分成两段时，未各自独立取极限（直接对称取 lim_{R→+∞} ∫_{-R}^R 是柯西主值，非反常积分收敛定义）"
      ]
    },
    "finalized": "2026-12-19",
    "finalizedAt": "2026-12-19",
    "title": "无穷区间反常积分计算 · 典型母题"
  },

  {
    "id": "p-t270",
    "sopId": "calc-t270",
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "有限端点瑕积分计算",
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
    "bare": {
      "content": "**【解析】**\n\n令 $x=\\sin t$，化为三角积分计算：\n\n$$\\int_0^1 \\frac{dx}{\\sqrt{1-x^2}} = \\Big[\\arcsin x\\Big]_0^1 = \\frac{\\pi}{2}$$\n\n**【答案】**\n\n$$\\frac{\\pi}{2}$$",
      "model": "夸克拍题对照",
      "at": "2026-12-15",
      "gaps": [
        "遗漏积分区间端点或内部存在的无界间断点（瑕点），直接套正常牛顿-莱布尼茨公式",
        "双端点同时为瑕点时未拆分讨论，或换元时忽视区间端点趋近方向"
      ]
    },
    "finalized": "2026-12-19",
    "finalizedAt": "2026-12-19",
    "title": "有限端点瑕积分计算 · 典型母题"
  },

  {
    "id": "p-t271",
    "sopId": "calc-t271",
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "p型及对数型反常积分判敛",
    "question": "判别反常积分 \\int_0^{1/e} \\frac{dx}{x |\\ln x|^p} 的敛散性（p 为实常数）",
    "answer": "p > 1  收敛， p \\le 1  发散",
    "source": "同济《高等数学》第八版 上册 · 第5章第5节 反常积分的审敛法（P256-P261） · T271 校准母题",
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
    "taught": "2026-12-16",
    "bareGaps": [
      "把有限瑕点临界处对数幂次方向记反成 p<1 收敛",
      "漏查区间端点 x=1 使 ln 1=0 产生隐藏瑕点"
    ],
    "bare": {
      "content": "**【解析】**\n\n本题为有限瑕点 $x=0$ 处的反常积分，对数幂次为 $p$。直接按经验公式判断：\n\n令 $u=-\\ln x$，积分化为 $\\int_1^{+\\infty}\\frac{du}{u^p}$，故 $p>1$ 收敛，$p\\le 1$ 发散。\n\n**【答案】**\n\n$p>1$ 收敛，$p\\le 1$ 发散",
      "model": "夸克拍题对照",
      "at": "2026-12-16",
      "gaps": [
        "把有限瑕点临界处对数幂次方向记反成 p<1 收敛",
        "漏查区间端点 x=1 使 ln 1=0 产生隐藏瑕点"
      ]
    },
    "finalized": "2026-12-19",
    "finalizedAt": "2026-12-19",
    "title": "p型及对数型反常积分判敛 · 典型母题"
  },

  {
    "id": "p-t272",
    "sopId": "calc-t272",
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "无穷远正函数等价比较判敛",
    "question": "判别反常积分 \\int_1^{+\\infty} (\\sqrt{x^2+1} - x) dx 的敛散性",
    "answer": "发散",
    "source": "同济《高等数学》第八版 上册 · 第5章第5节 无穷限反常积分的审敛法（P256-P258） · T272 校准母题",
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
    "taught": "2026-12-16",
    "bareGaps": [
      "根式相减未有理化直接等价成 x-x=0 误判收敛",
      "未核验被积函数保号性就乱用正项等价比较"
    ],
    "bare": {
      "content": "**【解析】**\n\n当 $x\\to+\\infty$ 时，直接有理化得 $\\frac{1}{\\sqrt{x^2+1}+x} \\sim \\frac{1}{2x}$。\n\n因为 $\\int_1^{+\\infty}\\frac{dx}{x}$ 发散，所以原积分发散。\n\n**【答案】**\n\n发散",
      "model": "夸克拍题对照",
      "at": "2026-12-16",
      "gaps": [
        "根式相减未有理化直接等价成 x-x=0 误判收敛",
        "未核验被积函数保号性就乱用正项等价比较"
      ]
    },
    "finalized": "2026-12-19",
    "finalizedAt": "2026-12-19",
    "title": "无穷远正函数等价比较判敛 · 典型母题"
  },

  {
    "id": "p-t273",
    "sopId": "calc-t273",
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "有限瑕点正函数等价比较判敛",
    "question": "求使反常积分 \\int_0^1 \\frac{1 - \\cos x}{x^p} dx 收敛的参数 p 的取值范围",
    "answer": "p < 3",
    "source": "同济《高等数学》第八版 上册 · 第5章第5节 无界函数反常积分的审敛法（P259-P260） · T273 校准母题",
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
    "taught": "2026-12-16",
    "bareGaps": [
      "误写 0<p-2<1 导致漏掉 p≤2 的正常定积分收敛区间",
      "把有限瑕点 q<1 收敛与无穷限 p>1 收敛方向记反"
    ],
    "bare": {
      "content": "**【解析】**\n\n当 $x\\to 0^+$ 时，$1-\\cos x \\sim \\frac{1}{2}x^2$，因此被积函数等价于 $\\frac{1}{2x^{p-2}}$。\n\n要使瑕积分收敛，需 $0 < p-2 < 1$，解得 $2 < p < 3$。\n\n**【答案】**\n\n$2 < p < 3$",
      "model": "夸克拍题对照",
      "at": "2026-12-16",
      "gaps": [
        "误写 0<p-2<1 导致漏掉 p≤2 的正常定积分收敛区间",
        "把有限瑕点 q<1 收敛与无穷限 p>1 收敛方向记反"
      ]
    },
    "finalized": "2026-12-19",
    "finalizedAt": "2026-12-19",
    "title": "有限瑕点正函数等价比较判敛 · 典型母题"
  },

  {
    "id": "p-t274",
    "sopId": "calc-t274",
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "比较极限为零或无穷的单向结论",
    "question": "用极限审敛法判别反常积分 \\int_1^{+\\infty} x^5 e^{-x} dx 的敛散性",
    "answer": "收敛",
    "source": "同济《高等数学》第八版 上册 · 第5章第5节 反常积分的极限审敛法（P257-P260） · T274 校准母题",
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
    "taught": "2026-12-16",
    "bareGaps": [
      "选错基准出现“l=0 配发散基准”或“l=+∞ 配收敛基准”的逻辑反转",
      "算得 l=0 或 +∞ 后误写 f 与 g 同敛散"
    ],
    "bare": {
      "content": "**【解析】**\n\n因为当 $x\\to+\\infty$ 时指数函数 $e^{-x}$ 衰减极快，所以 $\\lim_{x\\to+\\infty} x^5 e^{-x} = 0$，故反常积分收敛。\n\n**【答案】**\n\n收敛",
      "model": "夸克拍题对照",
      "at": "2026-12-16",
      "gaps": [
        "选错基准出现“l=0 配发散基准”或“l=+∞ 配收敛基准”的逻辑反转",
        "算得 l=0 或 +∞ 后误写 f 与 g 同敛散"
      ]
    },
    "finalized": "2026-12-19",
    "finalizedAt": "2026-12-19",
    "title": "比较极限为零或无穷的单向结论 · 典型母题"
  },

  {
    "id": "p-t275",
    "sopId": "calc-t275",
    "subject": "高数",
    "category": "定积分、变上限积分与反常积分",
    "subcategory": "多瑕点与无穷端点共同判敛",
    "question": "求使反常积分 \\int_0^{+\\infty} \\frac{\\arctan x}{x^p(1+x^2)} dx 收敛的参数 p 的取值范围",
    "answer": "-1 < p < 2",
    "source": "同济《高等数学》第八版 上册 · 第5章第5节 混合反常积分审敛（P256-P261） · T275 校准母题",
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
    "taught": "2026-12-16",
    "bareGaps": [
      "只分析无穷远端而漏掉 x=0 处的有限瑕点",
      "把两段收敛条件误取并集而非交集"
    ],
    "bare": {
      "content": "**【解析】**\n\n当 $x\\to+\\infty$ 时，$\\arctan x \\to \\frac{\\pi}{2}$，被积函数等价于 $\\frac{\\pi/2}{x^{p+2}}$。\n\n由无穷限反常积分审敛法，需 $p+2 > 1$，解得 $p > -1$。\n\n**【答案】**\n\n$p > -1$",
      "model": "夸克拍题对照",
      "at": "2026-12-16",
      "gaps": [
        "只分析无穷远端而漏掉 x=0 处的有限瑕点",
        "把两段收敛条件误取并集而非交集"
      ]
    },
    "finalized": "2026-12-19",
    "finalizedAt": "2026-12-19",
    "title": "多瑕点与无穷端点共同判敛 · 典型母题"
  },

  {
    "id": "p-t276",
    "sopId": "calc-t276",
    "subject": "高数",
    "category": "定积分几何与物理应用",
    "subcategory": "直角坐标下两曲线围成面积",
    "question": "求由抛物线 y=x^2 与 y=2-x^2 所围平面图形的面积",
    "answer": "\\frac{8}{3}",
    "source": "同济《高等数学》第八版 · 第6章第2节 平面图形的面积（P275） · T276 校准母题",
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
    "title": "直角坐标下两曲线围成面积 · 典型母题",
    "bareGaps": [
      "上下边界减反导致面积为负",
      "偶函数折半到 [0,1] 时忘记乘 2"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$\\frac{8}{3}$$\n\n**【答案】**\n\n$$\\frac{8}{3}$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "上下边界减反导致面积为负",
        "偶函数折半到 [0,1] 时忘记乘 2"
      ]
    }
  },

  {
    "id": "p-t277",
    "sopId": "calc-t277",
    "subject": "高数",
    "category": "定积分几何与物理应用",
    "subcategory": "以y为变量的平面面积",
    "question": "求由曲线 x=y^2 与直线 x=y+2 所围平面图形的面积",
    "answer": "\\frac{9}{2}",
    "source": "同济《高等数学》第八版 · 第6章第2节 平面图形的面积（P276） · T277 校准母题",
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
    "title": "以y为变量的平面面积 · 典型母题",
    "bareGaps": [
      "硬选 x 积分却忘记拆段",
      "下限 y=-1 代入漏加括号导致符号出错"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$\\frac{9}{2}$$\n\n**【答案】**\n\n$$\\frac{9}{2}$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "硬选 x 积分却忘记拆段",
        "下限 y=-1 代入漏加括号导致符号出错"
      ]
    }
  },

  {
    "id": "p-t278",
    "sopId": "calc-t278",
    "subject": "高数",
    "category": "定积分几何与物理应用",
    "subcategory": "参数曲线围成面积",
    "question": "求摆线 x=a(t-\\sin t),\\ y=a(1-\\cos t)\\ (0\\le t\\le 2\\pi) 一拱与 x 轴围成的面积",
    "answer": "3\\pi a^2",
    "source": "同济《高等数学》第八版 · 第6章第2节 参数方程曲线面积（P277） · T278 校准母题",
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
    "title": "参数曲线围成面积 · 典型母题",
    "bareGaps": [
      "忘记乘以 dx/dt=x'(t) 而直接对 y(t)dt 积分",
      "参数变化方向与 x 递增方向相反时未加绝对值导致负面积"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$3\\pi a^2$$\n\n**【答案】**\n\n$$3\\pi a^2$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "忘记乘以 dx/dt=x'(t) 而直接对 y(t)dt 积分",
        "参数变化方向与 x 递增方向相反时未加绝对值导致负面积"
      ]
    }
  },

  {
    "id": "p-t279",
    "sopId": "calc-t279",
    "subject": "高数",
    "category": "定积分几何与物理应用",
    "subcategory": "极坐标曲线围成面积",
    "question": "求心形线 r=a(1+\\cos\\theta)\\ (a>0) 所围成图形的面积",
    "answer": "\\frac{3}{2}\\pi a^2",
    "source": "同济《高等数学》第八版 · 第6章第2节 极坐标面积（P278） · T279 校准母题",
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
    "title": "极坐标曲线围成面积 · 典型母题",
    "bareGaps": [
      "极坐标面积公式漏写系数 1/2",
      "把 r² 错写成 r"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$\\frac{3}{2}\\pi a^2$$\n\n**【答案】**\n\n$$\\frac{3}{2}\\pi a^2$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "极坐标面积公式漏写系数 1/2",
        "把 r² 错写成 r"
      ]
    }
  },

  {
    "id": "p-t280",
    "sopId": "calc-t280",
    "subject": "高数",
    "category": "定积分几何与物理应用",
    "subcategory": "区域完全在水平旋转轴一侧的圆环体积",
    "question": "求由 y=\\sqrt{x} 与 y=x^2 围成区域绕 x 轴旋转一周所得旋转体的体积",
    "answer": "\\frac{3\\pi}{10}",
    "source": "同济《高等数学》第八版 · 第6章第2节 旋转体体积（P280） · T280 校准母题",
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
    "title": "区域完全在水平旋转轴一侧的圆环体积 · 典型母题",
    "bareGaps": [
      "把外半径平方减内半径平方错写成 (R-r)²",
      "漏乘系数 π"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$\\frac{3\\pi}{10}$$\n\n**【答案】**\n\n$$\\frac{3\\pi}{10}$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "把外半径平方减内半径平方错写成 (R-r)²",
        "漏乘系数 π"
      ]
    }
  },

  {
    "id": "p-t291",
    "sopId": "calc-t291",
    "subject": "高数",
    "category": "定积分几何与物理应用",
    "subcategory": "极坐标曲线弧长",
    "question": "求心形线 r=a(1+\\cos\\theta)\\ (a>0) 的全长",
    "answer": "8a",
    "source": "同济《高等数学》第八版 · 第6章第2节 平面曲线的弧长（P285） · T291 校准母题",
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
    "title": "极坐标曲线弧长 · 典型母题",
    "bareGaps": [
      "直接从 0 积到 2π 且漏加绝对值 |cos(θ/2)| 导致算出弧长为 0",
      "把极坐标弧长公式记成 √(1+(r')²)"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$8a$$\n\n**【答案】**\n\n$$8a$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "直接从 0 积到 2π 且漏加绝对值 |cos(θ/2)| 导致算出弧长为 0",
        "把极坐标弧长公式记成 √(1+(r')²)"
      ]
    }
  },

  {
    "id": "p-t292",
    "sopId": "calc-t292",
    "subject": "高数",
    "category": "定积分几何与物理应用",
    "subcategory": "旋转曲面面积",
    "question": "求抛物线 y=\\sqrt{x}\\ (0\\le x\\le 2) 绕 x 轴旋转所得旋转曲面的面积",
    "answer": "\\frac{13\\pi}{3}",
    "source": "同济《高等数学》第八版 · 第6章第2节 旋转体的侧面积（P286） · T292 校准母题",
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
    "title": "旋转曲面面积 · 典型母题",
    "bareGaps": [
      "把弧长微元 ds 误写成 dx",
      "漏乘系数 2π 或把 2π 错写成 π"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$\\frac{13\\pi}{3}$$\n\n**【答案】**\n\n$$\\frac{13\\pi}{3}$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "把弧长微元 ds 误写成 dx",
        "漏乘系数 2π 或把 2π 错写成 π"
      ]
    }
  },

  {
    "id": "p-t293",
    "sopId": "calc-t293",
    "subject": "高数",
    "category": "定积分几何与物理应用",
    "subcategory": "沿直线变化的拉力做功",
    "question": "一物体沿 x 轴由 x=0 移到 x=4，所受拉力 F(x)=3x^2+2x+1\\ (N)，求拉力所作的功",
    "answer": "84\\text{ J}",
    "source": "同济《高等数学》第八版 · 第6章第3节 变力沿直线所作的功（P287） · T293 校准母题",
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
    "title": "沿直线变化的拉力做功 · 典型母题",
    "bareGaps": [
      "忽略力与位移方向关系",
      "漏写物理单位"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$84\\text{ J}$$\n\n**【答案】**\n\n$$84\\text{ J}$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "忽略力与位移方向关系",
        "漏写物理单位"
      ]
    }
  },

  {
    "id": "p-t294",
    "sopId": "calc-t294",
    "subject": "高数",
    "category": "定积分几何与物理应用",
    "subcategory": "弹簧力做功",
    "question": "一弹簧原长 0.2\\text{ m}，拉长 0.05\\text{ m} 需力 10\\text{ N}，求将其从原长拉长到 0.3\\text{ m} 所作的功",
    "answer": "1\\text{ J}",
    "source": "同济《高等数学》第八版 · 第6章第3节 变力沿直线做功（P287） · T294 校准母题",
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
    "title": "弹簧力做功 · 典型母题",
    "bareGaps": [
      "把弹簧总长度 0.3m 直接当成伸长量代入积分上限",
      "忘记先换算为国际单位制米和牛顿"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$1\\text{ J}$$\n\n**【答案】**\n\n$$1\\text{ J}$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "把弹簧总长度 0.3m 直接当成伸长量代入积分上限",
        "忘记先换算为国际单位制米和牛顿"
      ]
    }
  },

  {
    "id": "p-t295",
    "sopId": "calc-t295",
    "subject": "高数",
    "category": "定积分几何与物理应用",
    "subcategory": "反平方中心力的径向功",
    "question": "两电荷相距 r 时的斥力 F(r)=\\frac{k}{r^2}\\ (k>0)，求将一电荷从 r=a 移到 r=+\\infty 处斥力所作的功",
    "answer": "\\frac{k}{a}",
    "source": "同济《高等数学》第八版 · 第6章第3节 变力沿直线做功（P288） · T295 校准母题",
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
    "title": "反平方中心力的径向功 · 典型母题",
    "bareGaps": [
      "1/r² 的原函数漏写负号算成 -k/a",
      "未按反常积分取极限规范书写"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$\\frac{k}{a}$$\n\n**【答案】**\n\n$$\\frac{k}{a}$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "1/r² 的原函数漏写负号算成 -k/a",
        "未按反常积分取极限规范书写"
      ]
    }
  },

  {
    "id": "p-t296",
    "sopId": "calc-t296",
    "subject": "高数",
    "category": "定积分几何与物理应用",
    "subcategory": "分阶段变力的总功",
    "question": "变力 F(x)=\\begin{cases} 2x, & 0\\le x\\le 2 \\\\ 4, & 2<x\\le 5 \\end{cases} 沿 x 轴推动物体从 0 到 5，求总功",
    "answer": "16\\text{ J}",
    "source": "同济《高等数学》第八版 · 第6章第3节 变力做功与区间可加性（P287） · T296 校准母题",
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
    "title": "分阶段变力的总功 · 典型母题",
    "bareGaps": [
      "第二段积分下限错写成 0",
      "未在分段点 x=2 拆段"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$16\\text{ J}$$\n\n**【答案】**\n\n$$16\\text{ J}$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "第二段积分下限错写成 0",
        "未在分段点 x=2 拆段"
      ]
    }
  },

  {
    "id": "p-t297",
    "sopId": "calc-t297",
    "subject": "高数",
    "category": "定积分几何与物理应用",
    "subcategory": "液体静压力",
    "question": "宽 4\\text{ m}、高 3\\text{ m} 的矩形闸门铅直沉入水中，上边与水面齐平，求闸门一侧所受水压力（水的密度 \\rho g）",
    "answer": "18\\rho g",
    "source": "同济《高等数学》第八版 · 第6章第3节 水压力（P288-P289） · T297 校准母题",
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
    "title": "液体静压力 · 典型母题",
    "bareGaps": [
      "未把坐标原点设在水面导致深度表达式写错",
      "把压力错算成底部最大压强乘总面积"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$18\\rho g$$\n\n**【答案】**\n\n$$18\\rho g$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "未把坐标原点设在水面导致深度表达式写错",
        "把压力错算成底部最大压强乘总面积"
      ]
    }
  },

  {
    "id": "p-t298",
    "sopId": "calc-t298",
    "subject": "高数",
    "category": "定积分几何与物理应用",
    "subcategory": "细杆等简单物体的引力",
    "question": "质量为 M、长为 l 的均匀细杆，在其延长线上距近端 a 处有一质量为 m 的质点，求细杆对质点的引力大小",
    "answer": "\\frac{GMm}{a(a+l)}",
    "source": "同济《高等数学》第八版 · 第6章第3节 引力（P289-P290） · T298 校准母题",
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
    "title": "细杆等简单物体的引力 · 典型母题",
    "bareGaps": [
      "误把均匀细杆直接当成集中在质心 a+l/2 处的质点计算引力",
      "积分上下限写错成 [0, l]"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$\\frac{GMm}{a(a+l)}$$\n\n**【答案】**\n\n$$\\frac{GMm}{a(a+l)}$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "误把均匀细杆直接当成集中在质心 a+l/2 处的质点计算引力",
        "积分上下限写错成 [0, l]"
      ]
    }
  },

  {
    "id": "p-t299",
    "sopId": "calc-t299",
    "subject": "高数",
    "category": "定积分几何与物理应用",
    "subcategory": "抽水或提升物体的功",
    "question": "半径为 R 的半球形水池盛满水，求将水全部抽出池口所作的功（水的密度 \\rho g）",
    "answer": "\\frac{1}{4}\\pi\\rho g R^4",
    "source": "同济《高等数学》第八版 · 第6章第3节 抽水做功（P288） · T299 校准母题",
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
    "title": "抽水或提升物体的功 · 典型母题",
    "bareGaps": [
      "把圆薄片半径错写成 R-x 而非 √(R²-x²)",
      "忘记乘以提升高度 x"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$\\frac{1}{4}\\pi\\rho g R^4$$\n\n**【答案】**\n\n$$\\frac{1}{4}\\pi\\rho g R^4$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "把圆薄片半径错写成 R-x 而非 √(R²-x²)",
        "忘记乘以提升高度 x"
      ]
    }
  },

  {
    "id": "p-t300",
    "sopId": "calc-t300",
    "subject": "高数",
    "category": "多元函数极限、微分与极值",
    "subcategory": "沿两坐标轴极限不同的反例",
    "question": "证明二元极限 \\lim_{(x,y)\\to(0,0)} \\frac{x-y}{x+y} 不存在",
    "answer": "极限不存在（沿 x 轴为 1，沿 y 轴为 -1）",
    "source": "同济《高等数学》第八版 · 第9章 多元函数微分法及其应用（P58-P125） · T300 校准母题",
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
    "title": "沿两坐标轴极限不同的反例 · 典型母题",
    "bareGaps": [
      "误以为两坐标轴极限相等就能推出二元极限存在",
      "路径未经过目标点 (0,0)"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$极限不存在（沿 x 轴为 1，沿 y 轴为 -1）$$\n\n**【答案】**\n\n$$极限不存在（沿 x 轴为 1，沿 y 轴为 -1）$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "误以为两坐标轴极限相等就能推出二元极限存在",
        "路径未经过目标点 (0,0)"
      ]
    }
  },

  {
    "id": "p-t301",
    "sopId": "calc-t301",
    "subject": "高数",
    "category": "多元函数极限、微分与极值",
    "subcategory": "坐标轴相同但斜直线不同的反例",
    "question": "证明二元极限 \\lim_{(x,y)\\to(0,0)} \\frac{xy}{x^2+y^2} 不存在",
    "answer": "极限不存在（沿 y=kx 极限为 \\frac{k}{1+k^2} 随 k 变化）",
    "source": "同济《高等数学》第八版 · 第9章 多元函数微分法及其应用（P58-P125） · T301 校准母题",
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
    "title": "坐标轴相同但斜直线不同的反例 · 典型母题",
    "bareGaps": [
      "只算了坐标轴极限都为 0 就误判极限存在",
      "代入 y=kx 后未指出结果随 k 变化"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$极限不存在（沿 y=kx 极限为 \\frac{k}{1+k^2} 随 k 变化）$$\n\n**【答案】**\n\n$$极限不存在（沿 y=kx 极限为 \\frac{k}{1+k^2} 随 k 变化）$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "只算了坐标轴极限都为 0 就误判极限存在",
        "代入 y=kx 后未指出结果随 k 变化"
      ]
    }
  },

  {
    "id": "p-t302",
    "sopId": "calc-t302",
    "subject": "高数",
    "category": "多元函数极限、微分与极值",
    "subcategory": "所有直线一致但曲线路径不同的反例",
    "question": "证明 \\lim_{(x,y)\\to(0,0)} \\frac{x^2 y}{x^4+y^2} 不存在",
    "answer": "极限不存在（所有直线均得 0，但沿 y=x^2 得 1/2）",
    "source": "同济《高等数学》第八版 · 第9章 多元函数微分法及其应用（P58-P125） · T302 校准母题",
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
    "title": "所有直线一致但曲线路径不同的反例 · 典型母题",
    "bareGaps": [
      "验证了所有直线极限为 0 就误判极限存在",
      "不会根据分母 x^4+y^2 构造配平曲线 y=x^2"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$极限不存在（所有直线均得 0，但沿 y=x^2 得 1/2）$$\n\n**【答案】**\n\n$$极限不存在（所有直线均得 0，但沿 y=x^2 得 1/2）$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "验证了所有直线极限为 0 就误判极限存在",
        "不会根据分母 x^4+y^2 构造配平曲线 y=x^2"
      ]
    }
  },

  {
    "id": "p-t303",
    "sopId": "calc-t303",
    "subject": "高数",
    "category": "多元函数极限、微分与极值",
    "subcategory": "振荡二元函数的点列反例",
    "question": "证明 \\lim_{(x,y)\\to(0,0)} \\sin\\frac{1}{x^2+y^2} 不存在",
    "answer": "极限不存在",
    "source": "同济《高等数学》第八版 · 第9章 多元函数微分法及其应用（P58-P125） · T303 校准母题",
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
    "title": "振荡二元函数的点列反例 · 典型母题",
    "bareGaps": [
      "未构造具体点列仅凭直觉说振荡",
      "点列未趋于 (0,0)"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$极限不存在$$\n\n**【答案】**\n\n$$极限不存在$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "未构造具体点列仅凭直觉说振荡",
        "点列未趋于 (0,0)"
      ]
    }
  },

  {
    "id": "p-t304",
    "sopId": "calc-t304",
    "subject": "高数",
    "category": "多元函数极限、微分与极值",
    "subcategory": "二元极限的极坐标估计",
    "question": "计算 \\lim_{(x,y)\\to(0,0)} \\frac{x^3+y^3}{x^2+y^2}",
    "answer": "0",
    "source": "同济《高等数学》第八版 · 第9章 多元函数微分法及其应用（P58-P125） · T304 校准母题",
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
    "title": "二元极限的极坐标估计 · 典型母题",
    "bareGaps": [
      "极坐标估计时上界仍含无界的角度因子",
      "漏加绝对值直接夹逼"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$0$$\n\n**【答案】**\n\n$$0$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "极坐标估计时上界仍含无界的角度因子",
        "漏加绝对值直接夹逼"
      ]
    }
  },

  {
    "id": "p-t305",
    "sopId": "calc-t305",
    "subject": "高数",
    "category": "多元函数极限、微分与极值",
    "subcategory": "二元齐次分式的极限",
    "question": "计算 \\lim_{(x,y)\\to(0,0)} \\frac{x^2 y^2}{x^2+y^2}",
    "answer": "0",
    "source": "同济《高等数学》第八版 · 第9章 多元函数微分法及其应用（P58-P125） · T305 校准母题",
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
    "title": "二元齐次分式的极限 · 典型母题",
    "bareGaps": [
      "只取直线 y=kx 算得 0 就误当成证明了极限为 0",
      "放缩不等式方向写反"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$0$$\n\n**【答案】**\n\n$$0$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "只取直线 y=kx 算得 0 就误当成证明了极限为 0",
        "放缩不等式方向写反"
      ]
    }
  },

  {
    "id": "p-t306",
    "sopId": "calc-t306",
    "subject": "高数",
    "category": "多元函数极限、微分与极值",
    "subcategory": "二元分段函数的连续定参",
    "question": "设 f(x,y)=\\begin{cases} \\frac{\\sin(x^2+y^2)}{x^2+y^2}, & (x,y)\\neq(0,0) \\\\ a, & (x,y)=(0,0) \\end{cases} 在 (0,0) 连续，求 a",
    "answer": "a=1",
    "source": "同济《高等数学》第八版 · 第9章 多元函数微分法及其应用（P58-P125） · T306 校准母题",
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
    "title": "二元分段函数的连续定参 · 典型母题",
    "bareGaps": [
      "未识别 t=x²+y² 整体换元",
      "把连续条件漏写成只需沿坐标轴连续"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$a=1$$\n\n**【答案】**\n\n$$a=1$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "未识别 t=x²+y² 整体换元",
        "把连续条件漏写成只需沿坐标轴连续"
      ]
    }
  },

  {
    "id": "p-t307",
    "sopId": "calc-t307",
    "subject": "高数",
    "category": "多元函数极限、微分与极值",
    "subcategory": "按定义求原点偏导",
    "question": "设 f(x,y)=\\begin{cases} \\frac{xy}{x^2+y^2}, & (x,y)\\neq(0,0) \\\\ 0, & (x,y)=(0,0) \\end{cases}，按定义求 f_x(0,0) 与 f_y(0,0)",
    "answer": "f_x(0,0)=0,\\ f_y(0,0)=0",
    "source": "同济《高等数学》第八版 · 第9章 多元函数微分法及其应用（P58-P125） · T307 校准母题",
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
    "title": "按定义求原点偏导 · 典型母题",
    "bareGaps": [
      "对分段式直接套公式求偏导再代 (0,0) 算出 0/0",
      "误以为偏导存在就能推出函数连续"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$f_x(0,0)=0,\\ f_y(0,0)=0$$\n\n**【答案】**\n\n$$f_x(0,0)=0,\\ f_y(0,0)=0$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "对分段式直接套公式求偏导再代 (0,0) 算出 0/0",
        "误以为偏导存在就能推出函数连续"
      ]
    }
  },

  {
    "id": "p-t308",
    "sopId": "calc-t308",
    "subject": "高数",
    "category": "多元函数极限、微分与极值",
    "subcategory": "齐次分式在原点的可微性",
    "question": "判断 f(x,y)=\\begin{cases} \\frac{x^2 y}{x^2+y^2}, & (x,y)\\neq(0,0) \\\\ 0, & (x,y)=(0,0) \\end{cases} 在 (0,0) 处是否可微",
    "answer": "不可微",
    "source": "同济《高等数学》第八版 · 第9章 多元函数微分法及其应用（P58-P125） · T308 校准母题",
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
    "title": "齐次分式在原点的可微性 · 典型母题",
    "bareGaps": [
      "看到连续且偏导存在就误判可微",
      "忘记在可微定义分母除以 ρ=√(x²+y²)"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$不可微$$\n\n**【答案】**\n\n$$不可微$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "看到连续且偏导存在就误判可微",
        "忘记在可微定义分母除以 ρ=√(x²+y²)"
      ]
    }
  },

  {
    "id": "p-t309",
    "sopId": "calc-t309",
    "subject": "高数",
    "category": "多元函数极限、微分与极值",
    "subcategory": "分段函数偏导均零时的可微性",
    "question": "判断 f(x,y)=\\begin{cases} (x^2+y^2)\\sin\\frac{1}{\\sqrt{x^2+y^2}}, & (x,y)\\neq(0,0) \\\\ 0, & (x,y)=(0,0) \\end{cases} 在 (0,0) 处是否可微",
    "answer": "可微（但偏导数在原点不连续）",
    "source": "同济《高等数学》第八版 · 第9章 多元函数微分法及其应用（P58-P125） · T309 校准母题",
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
    "title": "分段函数偏导均零时的可微性 · 典型母题",
    "bareGaps": [
      "因偏导在原点不连续就误判不可微",
      "未用定义检验 f(x,y)/ρ → 0"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$可微（但偏导数在原点不连续）$$\n\n**【答案】**\n\n$$可微（但偏导数在原点不连续）$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "因偏导在原点不连续就误判不可微",
        "未用定义检验 f(x,y)/ρ → 0"
      ]
    }
  },

  {
    "id": "p-t310",
    "sopId": "calc-t310",
    "subject": "高数",
    "category": "多元函数极限、微分与极值",
    "subcategory": "分段函数偏导非零时的可微性",
    "question": "判断 f(x,y)=x + 2y + \\sqrt{x^2+y^2} 在 (0,0) 处是否可微",
    "answer": "不可微（偏导不存在）",
    "source": "同济《高等数学》第八版 · 第9章 多元函数微分法及其应用（P58-P125） · T310 校准母题",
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
    "title": "分段函数偏导非零时的可微性 · 典型母题",
    "bareGaps": [
      "对 √(x²+y²) 盲目求偏导 x/√(x²+y²) 后代 (0,0)",
      "忘记先判偏导存在性"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$不可微（偏导不存在）$$\n\n**【答案】**\n\n$$不可微（偏导不存在）$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "对 √(x²+y²) 盲目求偏导 x/√(x²+y²) 后代 (0,0)",
        "忘记先判偏导存在性"
      ]
    }
  },

  {
    "id": "p-t311",
    "sopId": "calc-t311",
    "subject": "高数",
    "category": "多元函数极限、微分与极值",
    "subcategory": "含参数分段函数的可微定参",
    "question": "设 f(x,y)=\\begin{cases} (x^2+y^2)^p\\sin\\frac{1}{x^2+y^2}, & (x,y)\\neq(0,0) \\\\ 0, & (x,y)=(0,0) \\end{cases} 在 (0,0) 可微，求 p 的范围",
    "answer": "p > \\frac{1}{2}",
    "source": "同济《高等数学》第八版 · 第9章 多元函数微分法及其应用（P58-P125） · T311 校准母题",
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
    "title": "含参数分段函数的可微定参 · 典型母题",
    "bareGaps": [
      "把底数 (x²+y²)^p 错当成 r^p 导致答案写成 p>1",
      "未验证充分性只算了偏导存在"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$p > \\frac{1}{2}$$\n\n**【答案】**\n\n$$p > \\frac{1}{2}$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "把底数 (x²+y²)^p 错当成 r^p 导致答案写成 p>1",
        "未验证充分性只算了偏导存在"
      ]
    }
  },

  {
    "id": "p-t312",
    "sopId": "calc-t312",
    "subject": "高数",
    "category": "多元函数极限、微分与极值",
    "subcategory": "连续、偏导存在与可微的辨析",
    "question": "完整写出二元函数在某点处“连续”“偏导存在”“可微”“偏导连续”四者的逻辑关系",
    "answer": "偏导连续 ⇒ 可微 ⇒ 连续且偏导存在；连续与偏导存在互不蕴含",
    "source": "同济《高等数学》第八版 · 第9章 多元函数微分法及其应用（P58-P125） · T312 校准母题",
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
    "title": "连续、偏导存在与可微的辨析 · 典型母题",
    "bareGaps": [
      "误把一元可导必连续错套成多元偏导存在必连续",
      "误以为偏导存在且连续就一定可微"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$偏导连续 ⇒ 可微 ⇒ 连续且偏导存在；连续与偏导存在互不蕴含$$\n\n**【答案】**\n\n$$偏导连续 ⇒ 可微 ⇒ 连续且偏导存在；连续与偏导存在互不蕴含$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "误把一元可导必连续错套成多元偏导存在必连续",
        "误以为偏导存在且连续就一定可微"
      ]
    }
  },

  {
    "id": "p-t313",
    "sopId": "calc-t313",
    "subject": "高数",
    "category": "多元函数极限、微分与极值",
    "subcategory": "用偏导连续证明可微",
    "question": "证明 z=\\ln(1+x^2+y^2) 在 \\mathbb{R}^2 上处处可微",
    "answer": "两个一阶偏导在 \\mathbb{R}^2 上处处连续，故处处可微",
    "source": "同济《高等数学》第八版 · 第9章 多元函数微分法及其应用（P58-P125） · T313 校准母题",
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
    "title": "用偏导连续证明可微 · 典型母题",
    "bareGaps": [
      "未说明分母 1+x²+y²≥1 恒不为零",
      "大题硬套可微定义绕远路"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$两个一阶偏导在 \\mathbb{R}^2 上处处连续，故处处可微$$\n\n**【答案】**\n\n$$两个一阶偏导在 \\mathbb{R}^2 上处处连续，故处处可微$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "未说明分母 1+x²+y²≥1 恒不为零",
        "大题硬套可微定义绕远路"
      ]
    }
  },

  {
    "id": "p-t314",
    "sopId": "calc-t314",
    "subject": "高数",
    "category": "多元函数极限、微分与极值",
    "subcategory": "显式二元函数的高阶偏导",
    "question": "设 z=x^3 y^2 - 3xy^3 + y，求全部二阶偏导数 z_{xx},\\ z_{xy},\\ z_{yy}",
    "answer": "z_{xx}=6xy^2,\\ z_{xy}=6x^2y-9y^2,\\ z_{yy}=2x^3-18xy",
    "source": "同济《高等数学》第八版 · 第9章 多元函数微分法及其应用（P58-P125） · T314 校准母题",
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
    "title": "显式二元函数的高阶偏导 · 典型母题",
    "bareGaps": [
      "把另一变量忘记当常数处理",
      "混淆 z_{xy} 的求导顺序"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$z_{xx}=6xy^2,\\ z_{xy}=6x^2y-9y^2,\\ z_{yy}=2x^3-18xy$$\n\n**【答案】**\n\n$$z_{xx}=6xy^2,\\ z_{xy}=6x^2y-9y^2,\\ z_{yy}=2x^3-18xy$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "把另一变量忘记当常数处理",
        "混淆 z_{xy} 的求导顺序"
      ]
    }
  },

  {
    "id": "p-t315",
    "sopId": "calc-t315",
    "subject": "高数",
    "category": "多元函数极限、微分与极值",
    "subcategory": "混合偏导交换的条件",
    "question": "说明二元函数满足什么条件时必有 f_{xy}(x_0,y_0)=f_{yx}(x_0,y_0)，并指出经典反例",
    "answer": "两个混合偏导在 (x_0,y_0) 处连续时必相等",
    "source": "同济《高等数学》第八版 · 第9章 多元函数微分法及其应用（P58-P125） · T315 校准母题",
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
    "title": "混合偏导交换的条件 · 典型母题",
    "bareGaps": [
      "未检查混合偏导连续性就默认 f_{xy}=f_{yx}",
      "反例中不按定义直接套公式求混合偏导"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$两个混合偏导在 (x_0,y_0) 处连续时必相等$$\n\n**【答案】**\n\n$$两个混合偏导在 (x_0,y_0) 处连续时必相等$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "未检查混合偏导连续性就默认 f_{xy}=f_{yx}",
        "反例中不按定义直接套公式求混合偏导"
      ]
    }
  },

  {
    "id": "p-t316",
    "sopId": "calc-t316",
    "subject": "高数",
    "category": "多元函数极限、微分与极值",
    "subcategory": "多元复合的一阶偏导",
    "question": "设 z=f(x+y,\\ xy)，f 可微，求 \\frac{\\partial z}{\\partial x} 与 \\frac{\\partial z}{\\partial y}",
    "answer": "z_x=f'_1+y f'_2,\\ z_y=f'_1+x f'_2",
    "source": "同济《高等数学》第八版 · 第9章 多元函数微分法及其应用（P58-P125） · T316 校准母题",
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
    "title": "多元复合的一阶偏导 · 典型母题",
    "bareGaps": [
      "混用记号 f_x 与 z_x 导致逻辑混乱",
      "漏乘中间变量对自变量的偏导"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$z_x=f'_1+y f'_2,\\ z_y=f'_1+x f'_2$$\n\n**【答案】**\n\n$$z_x=f'_1+y f'_2,\\ z_y=f'_1+x f'_2$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "混用记号 f_x 与 z_x 导致逻辑混乱",
        "漏乘中间变量对自变量的偏导"
      ]
    }
  },

  {
    "id": "p-t317",
    "sopId": "calc-t317",
    "subject": "高数",
    "category": "多元函数极限、微分与极值",
    "subcategory": "中间变量线性时的纯二阶偏导",
    "question": "设 z=f(2x-y,\\ x+3y)，f 二阶偏导连续，求 \\frac{\\partial^2 z}{\\partial x^2}",
    "answer": "4f''_{11}+4f''_{12}+f''_{22}",
    "source": "同济《高等数学》第八版 · 第9章 多元函数微分法及其应用（P58-P125） · T317 校准母题",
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
    "title": "中间变量线性时的纯二阶偏导 · 典型母题",
    "bareGaps": [
      "忘记 f'_1 和 f'_2 也是 (u,v) 的复合函数",
      "忘记合并 f''_{12} 与 f''_{21}"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$4f''_{11}+4f''_{12}+f''_{22}$$\n\n**【答案】**\n\n$$4f''_{11}+4f''_{12}+f''_{22}$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "忘记 f'_1 和 f'_2 也是 (u,v) 的复合函数",
        "忘记合并 f''_{12} 与 f''_{21}"
      ]
    }
  },

  {
    "id": "p-t318",
    "sopId": "calc-t318",
    "subject": "高数",
    "category": "多元函数极限、微分与极值",
    "subcategory": "中间变量非线性时的纯二阶偏导",
    "question": "设 z=f(x^2, y)，f 二阶可微，求 \\frac{\\partial^2 z}{\\partial x^2}",
    "answer": "2f'_1 + 4x^2 f''_{11}",
    "source": "同济《高等数学》第八版 · 第9章 多元函数微分法及其应用（P58-P125） · T318 校准母题",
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
    "title": "中间变量非线性时的纯二阶偏导 · 典型母题",
    "bareGaps": [
      "求 z_{xx} 时忘记用乘积法则漏掉 2f'_1",
      "对 f'_1 求导忘记再乘内层导数 2x"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$2f'_1 + 4x^2 f''_{11}$$\n\n**【答案】**\n\n$$2f'_1 + 4x^2 f''_{11}$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "求 z_{xx} 时忘记用乘积法则漏掉 2f'_1",
        "对 f'_1 求导忘记再乘内层导数 2x"
      ]
    }
  },

  {
    "id": "p-t319",
    "sopId": "calc-t319",
    "subject": "高数",
    "category": "多元函数极限、微分与极值",
    "subcategory": "外层显含自变量的纯二阶偏导",
    "question": "设 z=x f(x+y)，f 二阶可微，求 \\frac{\\partial^2 z}{\\partial x^2}",
    "answer": "2f'(x+y) + x f''(x+y)",
    "source": "同济《高等数学》第八版 · 第9章 多元函数微分法及其应用（P58-P125） · T319 校准母题",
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
    "title": "外层显含自变量的纯二阶偏导 · 典型母题",
    "bareGaps": [
      "漏合并两个 f'(x+y) 写成 1 倍",
      "忘记外层 x 本身也要对 x 求导"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$2f'(x+y) + x f''(x+y)$$\n\n**【答案】**\n\n$$2f'(x+y) + x f''(x+y)$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "漏合并两个 f'(x+y) 写成 1 倍",
        "忘记外层 x 本身也要对 x 求导"
      ]
    }
  },

  {
    "id": "p-t320",
    "sopId": "calc-t320",
    "subject": "高数",
    "category": "多元函数极限、微分与极值",
    "subcategory": "复合函数在指定点的二阶偏导",
    "question": "设 z=f(x^2-y^2)，已知 f'(0)=2,\\ f''(0)=3，求 z_{xx}(1,1)",
    "answer": "4 + 12 = 16",
    "source": "同济《高等数学》第八版 · 第9章 多元函数微分法及其应用（P58-P125） · T320 校准母题",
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
    "title": "复合函数在指定点的二阶偏导 · 典型母题",
    "bareGaps": [
      "在求二阶偏导前就代入了 (1,1)",
      "漏写乘积法则产生的 2f'(0)"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$4 + 12 = 16$$\n\n**【答案】**\n\n$$4 + 12 = 16$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "在求二阶偏导前就代入了 (1,1)",
        "漏写乘积法则产生的 2f'(0)"
      ]
    }
  },

  {
    "id": "p-t321",
    "sopId": "calc-t321",
    "subject": "高数",
    "category": "多元函数极限、微分与极值",
    "subcategory": "多元复合的混合二阶偏导",
    "question": "设 z=f(x+y,\\ xy)，f 二阶偏导连续，求 \\frac{\\partial^2 z}{\\partial x\\partial y}",
    "answer": "f''_{11} + (x+y)f''_{12} + xy f''_{22} + f'_2",
    "source": "同济《高等数学》第八版 · 第9章 多元函数微分法及其应用（P58-P125） · T321 校准母题",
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
    "title": "多元复合的混合二阶偏导 · 典型母题",
    "bareGaps": [
      "对 y·f'_2 关于 y 求导漏掉乘积法则项 +f'_2",
      "忘记合并 f''_{12} 与 f''_{21}"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$f''_{11} + (x+y)f''_{12} + xy f''_{22} + f'_2$$\n\n**【答案】**\n\n$$f''_{11} + (x+y)f''_{12} + xy f''_{22} + f'_2$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "对 y·f'_2 关于 y 求导漏掉乘积法则项 +f'_2",
        "忘记合并 f''_{12} 与 f''_{21}"
      ]
    }
  },

  {
    "id": "p-t322",
    "sopId": "calc-t322",
    "subject": "高数",
    "category": "多元函数极限、微分与极值",
    "subcategory": "中间变量含原自变量的复合求导",
    "question": "设 z=f(x,\\ x+y,\\ xy)，f 可微，求 \\frac{\\partial z}{\\partial x}",
    "answer": "f'_1 + f'_2 + y f'_3",
    "source": "同济《高等数学》第八版 · 第9章 多元函数微分法及其应用（P58-P125） · T322 校准母题",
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
    "title": "中间变量含原自变量的复合求导 · 典型母题",
    "bareGaps": [
      "把 f'_1 和总偏导 ∂z/∂x 混用同一符号",
      "漏掉其中某一条含 x 的槽位路径"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$f'_1 + f'_2 + y f'_3$$\n\n**【答案】**\n\n$$f'_1 + f'_2 + y f'_3$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "把 f'_1 和总偏导 ∂z/∂x 混用同一符号",
        "漏掉其中某一条含 x 的槽位路径"
      ]
    }
  },

  {
    "id": "p-t323",
    "sopId": "calc-t323",
    "subject": "高数",
    "category": "多元函数极限、微分与极值",
    "subcategory": "多元函数沿单参数曲线求导",
    "question": "设 z=x^2 y，其中 x=\\cos t,\\ y=\\sin t，求全导数 \\frac{dz}{dt}",
    "answer": "\\cos^3 t - 2\\cos t\\sin^2 t",
    "source": "同济《高等数学》第八版 · 第9章 多元函数微分法及其应用（P58-P125） · T323 校准母题",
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
    "title": "多元函数沿单参数曲线求导 · 典型母题",
    "bareGaps": [
      "忘记把结果里的 x,y 换成 t",
      "链式法则中两项漏加或符号写错"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$\\cos^3 t - 2\\cos t\\sin^2 t$$\n\n**【答案】**\n\n$$\\cos^3 t - 2\\cos t\\sin^2 t$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "忘记把结果里的 x,y 换成 t",
        "链式法则中两项漏加或符号写错"
      ]
    }
  },

  {
    "id": "p-t324",
    "sopId": "calc-t324",
    "subject": "高数",
    "category": "多元函数极限、微分与极值",
    "subcategory": "单方程隐函数的一阶偏导",
    "question": "设方程 x^2+y^2+z^2-2z=0 确定隐函数 z=z(x,y)，求 \\frac{\\partial z}{\\partial x} 与 \\frac{\\partial z}{\\partial y}",
    "answer": "z_x=\\frac{x}{1-z},\\ z_y=\\frac{y}{1-z}",
    "source": "同济《高等数学》第八版 · 第9章 多元函数微分法及其应用（P58-P125） · T324 校准母题",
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
    "title": "单方程隐函数的一阶偏导 · 典型母题",
    "bareGaps": [
      "隐函数求导公式 -F_x/F_z 漏写负号",
      "未说明 F_z≠0 即 z≠1 条件"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$z_x=\\frac{x}{1-z},\\ z_y=\\frac{y}{1-z}$$\n\n**【答案】**\n\n$$z_x=\\frac{x}{1-z},\\ z_y=\\frac{y}{1-z}$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "隐函数求导公式 -F_x/F_z 漏写负号",
        "未说明 F_z≠0 即 z≠1 条件"
      ]
    }
  },

  {
    "id": "p-t325",
    "sopId": "calc-t325",
    "subject": "高数",
    "category": "多元函数极限、微分与极值",
    "subcategory": "二元隐关系确定一元函数的二阶导",
    "question": "设 x^2 + y^2 = 1 确定 y=y(x)\\ (y>0)，求 y''",
    "answer": "-\\frac{1}{y^3}",
    "source": "同济《高等数学》第八版 · 第9章 多元函数微分法及其应用（P58-P125） · T325 校准母题",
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
    "title": "二元隐关系确定一元函数的二阶导 · 典型母题",
    "bareGaps": [
      "算出 y'' 后未把 y' 消去",
      "忘记利用原方程 x²+y²=1 化简分子"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$-\\frac{1}{y^3}$$\n\n**【答案】**\n\n$$-\\frac{1}{y^3}$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "算出 y'' 后未把 y' 消去",
        "忘记利用原方程 x²+y²=1 化简分子"
      ]
    }
  },

  {
    "id": "p-t326",
    "sopId": "calc-t326",
    "subject": "高数",
    "category": "多元函数极限、微分与极值",
    "subcategory": "三元隐关系确定z的纯二阶偏导",
    "question": "设 z - x - y e^z = 0 确定 z=z(x,y)，求 \\frac{\\partial^2 z}{\\partial x^2}",
    "answer": "\\frac{y e^z}{(1-y e^z)^3}",
    "source": "同济《高等数学》第八版 · 第9章 多元函数微分法及其应用（P58-P125） · T326 校准母题",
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
    "title": "三元隐关系确定z的纯二阶偏导 · 典型母题",
    "bareGaps": [
      "对 e^z 关于 x 求导忘记乘 z_x",
      "结果中残留未消去的 z_x"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$\\frac{y e^z}{(1-y e^z)^3}$$\n\n**【答案】**\n\n$$\\frac{y e^z}{(1-y e^z)^3}$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "对 e^z 关于 x 求导忘记乘 z_x",
        "结果中残留未消去的 z_x"
      ]
    }
  },

  {
    "id": "p-t327",
    "sopId": "calc-t327",
    "subject": "高数",
    "category": "多元函数极限、微分与极值",
    "subcategory": "三元隐关系确定z的混合偏导",
    "question": "设 x+y+z=e^z 确定 z=z(x,y)，求 \\frac{\\partial^2 z}{\\partial x\\partial y}",
    "answer": "-\\frac{e^z}{(e^z-1)^3}",
    "source": "同济《高等数学》第八版 · 第9章 多元函数微分法及其应用（P58-P125） · T327 校准母题",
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
    "title": "三元隐关系确定z的混合偏导 · 典型母题",
    "bareGaps": [
      "对 (e^z-1)^{-1} 求导漏掉负号",
      "对 z_x 关于 y 求导时忘记乘 z_y"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$-\\frac{e^z}{(e^z-1)^3}$$\n\n**【答案】**\n\n$$-\\frac{e^z}{(e^z-1)^3}$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "对 (e^z-1)^{-1} 求导漏掉负号",
        "对 z_x 关于 y 求导时忘记乘 z_y"
      ]
    }
  },

  {
    "id": "p-t328",
    "sopId": "calc-t328",
    "subject": "高数",
    "category": "多元函数极限、微分与极值",
    "subcategory": "隐式方程指定点的二阶偏导",
    "question": "设 e^z - xyz = 1 确定 z=z(x,y)，求点 (1,1,0) 处的 z_{xx}(1,1)",
    "answer": "0",
    "source": "同济《高等数学》第八版 · 第9章 多元函数微分法及其应用（P58-P125） · T328 校准母题",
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
    "title": "隐式方程指定点的二阶偏导 · 典型母题",
    "bareGaps": [
      "未检验 F_z≠0 就直接套公式",
      "求二阶偏导前就代入了具体数值"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$0$$\n\n**【答案】**\n\n$$0$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "未检验 F_z≠0 就直接套公式",
        "求二阶偏导前就代入了具体数值"
      ]
    }
  },

  {
    "id": "p-t329",
    "sopId": "calc-t329",
    "subject": "高数",
    "category": "多元函数极限、微分与极值",
    "subcategory": "隐函数组求导",
    "question": "设方程组 \\begin{cases} u+v=x \\\\ u^2+v^2=y \\end{cases} 确定 u=u(x,y),\\ v=v(x,y)，求 \\frac{\\partial u}{\\partial x} 与 \\frac{\\partial v}{\\partial x}",
    "answer": "u_x=\\frac{v}{v-u},\\ v_x=\\frac{u}{u-v}",
    "source": "同济《高等数学》第八版 · 第9章 多元函数微分法及其应用（P58-P125） · T329 校准母题",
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
    "title": "隐函数组求导 · 典型母题",
    "bareGaps": [
      "对 y 求导时忘记 y 是另一自变量（关于 x 偏导为 0）",
      "解线性方程组时正负号出错"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$u_x=\\frac{v}{v-u},\\ v_x=\\frac{u}{u-v}$$\n\n**【答案】**\n\n$$u_x=\\frac{v}{v-u},\\ v_x=\\frac{u}{u-v}$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "对 y 求导时忘记 y 是另一自变量（关于 x 偏导为 0）",
        "解线性方程组时正负号出错"
      ]
    }
  },

  {
    "id": "p-t330",
    "sopId": "calc-t330",
    "subject": "高数",
    "category": "多元函数极限、微分与极值",
    "subcategory": "全微分的计算",
    "question": "设 z=\\arctan\\frac{y}{x}\\ (x\\neq 0)，求全微分 dz",
    "answer": "dz = \\frac{x\\,dy - y\\,dx}{x^2+y^2}",
    "source": "同济《高等数学》第八版 · 第9章 多元函数微分法及其应用（P58-P125） · T330 校准母题",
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
    "title": "全微分的计算 · 典型母题",
    "bareGaps": [
      "把分子 xdy-ydx 的正负号写反",
      "忘记约去分母里的 x²"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$dz = \\frac{x\\,dy - y\\,dx}{x^2+y^2}$$\n\n**【答案】**\n\n$$dz = \\frac{x\\,dy - y\\,dx}{x^2+y^2}$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "把分子 xdy-ydx 的正负号写反",
        "忘记约去分母里的 x²"
      ]
    }
  },

  {
    "id": "p-t331",
    "sopId": "calc-t331",
    "subject": "高数",
    "category": "多元函数极限、微分与极值",
    "subcategory": "由给定全微分恢复函数",
    "question": "已知 du = (2xy + y^2)dx + (x^2 + 2xy)dy，求原函数 u(x,y)",
    "answer": "u(x,y) = x^2 y + x y^2 + C",
    "source": "同济《高等数学》第八版 · 第9章 多元函数微分法及其应用（P58-P125） · T331 校准母题",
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
    "title": "由给定全微分恢复函数 · 典型母题",
    "bareGaps": [
      "对 x 偏积分后漏写待定函数 φ(y) 直接写成常数 C",
      "忘记先检验 P_y=Q_x"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$u(x,y) = x^2 y + x y^2 + C$$\n\n**【答案】**\n\n$$u(x,y) = x^2 y + x y^2 + C$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "对 x 偏积分后漏写待定函数 φ(y) 直接写成常数 C",
        "忘记先检验 P_y=Q_x"
      ]
    }
  },

  {
    "id": "p-t332",
    "sopId": "calc-t332",
    "subject": "高数",
    "category": "多元函数极限、微分与极值",
    "subcategory": "二元函数驻点与非退化极值",
    "question": "求 f(x,y)=x^2+xy+y^2-3x-6y 的极值",
    "answer": "极小值 f(0,3)=-9",
    "source": "同济《高等数学》第八版 · 第9章 多元函数微分法及其应用（P58-P125） · T332 校准母题",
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
    "title": "二元函数驻点与非退化极值 · 典型母题",
    "bareGaps": [
      "忘记计算混合二阶偏导 B=f_{xy}=1",
      "只求驻点未算出极小值 -9"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$极小值 f(0,3)=-9$$\n\n**【答案】**\n\n$$极小值 f(0,3)=-9$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "忘记计算混合二阶偏导 B=f_{xy}=1",
        "只求驻点未算出极小值 -9"
      ]
    }
  },

  {
    "id": "p-t333",
    "sopId": "calc-t333",
    "subject": "高数",
    "category": "多元函数极限、微分与极值",
    "subcategory": "二阶判别失效时的极值",
    "question": "判断 f(x,y)=x^4+y^4 与 g(x,y)=x^3+y^3 在 (0,0) 处是否取极值",
    "answer": "f 取极小值 0；g 无极值",
    "source": "同济《高等数学》第八版 · 第9章 多元函数微分法及其应用（P58-P125） · T333 校准母题",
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
    "title": "二阶判别失效时的极值 · 典型母题",
    "bareGaps": [
      "遇到 AC-B²=0 直接误判无极值",
      "未考察原点去心邻域内的保号性"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$f 取极小值 0；g 无极值$$\n\n**【答案】**\n\n$$f 取极小值 0；g 无极值$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "遇到 AC-B²=0 直接误判无极值",
        "未考察原点去心邻域内的保号性"
      ]
    }
  },

  {
    "id": "p-t334",
    "sopId": "calc-t334",
    "subject": "高数",
    "category": "多元函数极限、微分与极值",
    "subcategory": "矩形闭区域上的最值",
    "question": "求 f(x,y)=x^2+y^2-2x 在矩形 D=[0,2]\\times[0,1] 上的最大值与最小值",
    "answer": "最大值 1，最小值 -1",
    "source": "同济《高等数学》第八版 · 第9章 多元函数微分法及其应用（P58-P125） · T334 校准母题",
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
    "title": "矩形闭区域上的最值 · 典型母题",
    "bareGaps": [
      "漏查四条边界或四个角点",
      "忘记检查驻点是否落在区域内部"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$最大值 1，最小值 -1$$\n\n**【答案】**\n\n$$最大值 1，最小值 -1$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "漏查四条边界或四个角点",
        "忘记检查驻点是否落在区域内部"
      ]
    }
  },

  {
    "id": "p-t335",
    "sopId": "calc-t335",
    "subject": "高数",
    "category": "多元函数极限、微分与极值",
    "subcategory": "圆盘闭区域上的最值",
    "question": "求 f(x,y)=x^2+2y^2-x 在圆盘 D=\\{(x,y)\\mid x^2+y^2\\le 1\\} 上的最大值与最小值",
    "answer": "最大值 \\frac{9}{4}，最小值 -\\frac{1}{4}",
    "source": "同济《高等数学》第八版 · 第9章 多元函数微分法及其应用（P58-P125） · T335 校准母题",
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
    "title": "圆盘闭区域上的最值 · 典型母题",
    "bareGaps": [
      "忘记检查内部驻点 (1/2,0) 导致漏掉全局最小值 -1/4",
      "消元 y²=1-x² 后忘记 x∈[-1,1] 的区间限制"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$最大值 \\frac{9}{4}，最小值 -\\frac{1}{4}$$\n\n**【答案】**\n\n$$最大值 \\frac{9}{4}，最小值 -\\frac{1}{4}$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "忘记检查内部驻点 (1/2,0) 导致漏掉全局最小值 -1/4",
        "消元 y²=1-x² 后忘记 x∈[-1,1] 的区间限制"
      ]
    }
  },

  {
    "id": "p-t336",
    "sopId": "calc-t336",
    "subject": "高数",
    "category": "多元函数极限、微分与极值",
    "subcategory": "三角形闭区域上的最值",
    "question": "求 f(x,y)=x+y-xy 在三角形闭区域 D=\\{(x,y)\\mid x\\ge 0,\\ y\\ge 0,\\ x+y\\le 2\\} 上的最值",
    "answer": "最大值 2，最小值 0",
    "source": "同济《高等数学》第八版 · 第9章 多元函数微分法及其应用（P58-P125） · T336 校准母题",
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
    "title": "三角形闭区域上的最值 · 典型母题",
    "bareGaps": [
      "漏查两条坐标轴边界上的顶点 (2,0) 和 (0,2)",
      "误把斜边中点 (1,1) 当成内部驻点"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$最大值 2，最小值 0$$\n\n**【答案】**\n\n$$最大值 2，最小值 0$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "漏查两条坐标轴边界上的顶点 (2,0) 和 (0,2)",
        "误把斜边中点 (1,1) 当成内部驻点"
      ]
    }
  },

  {
    "id": "p-t337",
    "sopId": "calc-t337",
    "subject": "高数",
    "category": "多元函数极限、微分与极值",
    "subcategory": "分段边界闭区域上的最值",
    "question": "求 f(x,y)=x^2+y^2 在由 y=x^2 与 y=1 围成的闭区域 D 上的最大值与最小值",
    "answer": "最大值 2，最小值 0",
    "source": "同济《高等数学》第八版 · 第9章 多元函数微分法及其应用（P58-P125） · T337 校准母题",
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
    "title": "分段边界闭区域上的最值 · 典型母题",
    "bareGaps": [
      "漏查两边界交点 (±1,1)",
      "未分别在两条不同曲线边界上代入"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$最大值 2，最小值 0$$\n\n**【答案】**\n\n$$最大值 2，最小值 0$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "漏查两边界交点 (±1,1)",
        "未分别在两条不同曲线边界上代入"
      ]
    }
  },

  {
    "id": "p-t338",
    "sopId": "calc-t338",
    "subject": "高数",
    "category": "多元函数极限、微分与极值",
    "subcategory": "条件极值的消元法",
    "question": "求 f(x,y)=xy 在约束条件 x+2y=4 下的最大值",
    "answer": "2",
    "source": "同济《高等数学》第八版 · 第9章 多元函数微分法及其应用（P58-P125） · T338 校准母题",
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
    "title": "条件极值的消元法 · 典型母题",
    "bareGaps": [
      "忘记回代求另一变量 x",
      "消元时忽略变量的隐含定义域"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$2$$\n\n**【答案】**\n\n$$2$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "忘记回代求另一变量 x",
        "消元时忽略变量的隐含定义域"
      ]
    }
  },

  {
    "id": "p-t339",
    "sopId": "calc-t339",
    "subject": "高数",
    "category": "多元函数极限、微分与极值",
    "subcategory": "条件极值的拉格朗日乘数法",
    "question": "用拉格朗日乘数法求 f(x,y)=x+y 在圆周 x^2+y^2=2 上的最大值与最小值",
    "answer": "最大值 2，最小值 -2",
    "source": "同济《高等数学》第八版 · 第9章 多元函数微分法及其应用（P58-P125） · T339 校准母题",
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
    "title": "条件极值的拉格朗日乘数法 · 典型母题",
    "bareGaps": [
      "解拉格朗日方程组时随意同除变量 x 导致丢根",
      "忘记把解出的驻点代回目标函数比大小"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$最大值 2，最小值 -2$$\n\n**【答案】**\n\n$$最大值 2，最小值 -2$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "解拉格朗日方程组时随意同除变量 x 导致丢根",
        "忘记把解出的驻点代回目标函数比大小"
      ]
    }
  },

  {
    "id": "p-t372",
    "sopId": "calc-t372",
    "subject": "高数",
    "category": "常微分方程与综合反求",
    "subcategory": "方程阶数、通解与特解的辨析",
    "question": "判断微分方程 (y'')^3 + 2x y' - y = 0 的阶数，并说明通解含几个独立任意常数",
    "answer": "二阶非线性微分方程，通解含 2 个独立任意常数",
    "source": "同济《高等数学》第八版 · 第7章 微分方程（P290-P355） · T372 校准母题",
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
    "title": "方程阶数、通解与特解的辨析 · 典型母题",
    "bareGaps": [
      "把 (y'')³ 的幂次 3 误当成方程的阶数",
      "误把可合并的常数 C₁+C₂ 当成两个独立常数"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$二阶非线性微分方程，通解含 2 个独立任意常数$$\n\n**【答案】**\n\n$$二阶非线性微分方程，通解含 2 个独立任意常数$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "把 (y'')³ 的幂次 3 误当成方程的阶数",
        "误把可合并的常数 C₁+C₂ 当成两个独立常数"
      ]
    }
  },

  {
    "id": "p-t373",
    "sopId": "calc-t373",
    "subject": "高数",
    "category": "常微分方程与综合反求",
    "subcategory": "乘积型可分离方程",
    "question": "求微分方程 y' = 2xy 的通解",
    "answer": "y = C e^{x^2}",
    "source": "同济《高等数学》第八版 · 第7章 微分方程（P290-P355） · T373 校准母题",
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
    "title": "乘积型可分离方程 · 典型母题",
    "bareGaps": [
      "除以 y 时忘记检查 y≡0 也是解",
      "积分 ln|y| 时忘记加绝对值导致漏掉负支"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$y = C e^{x^2}$$\n\n**【答案】**\n\n$$y = C e^{x^2}$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "除以 y 时忘记检查 y≡0 也是解",
        "积分 ln|y| 时忘记加绝对值导致漏掉负支"
      ]
    }
  },

  {
    "id": "p-t374",
    "sopId": "calc-t374",
    "subject": "高数",
    "category": "常微分方程与综合反求",
    "subcategory": "除法分离时遗漏的平衡解",
    "question": "求微分方程 y' = y^2 - 1 的全部解（含平衡解）",
    "answer": "y = \\frac{1+Ce^{2x}}{1-Ce^{2x}} 与平衡解 y\\equiv 1,\\ y\\equiv -1",
    "source": "同济《高等数学》第八版 · 第7章 微分方程（P290-P355） · T374 校准母题",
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
    "title": "除法分离时遗漏的平衡解 · 典型母题",
    "bareGaps": [
      "分离变量时直接除以 y²-1 丢掉平衡解 y=-1",
      "裂项系数 1/2 漏写"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$y = \\frac{1+Ce^{2x}}{1-Ce^{2x}} 与平衡解 y\\equiv 1,\\ y\\equiv -1$$\n\n**【答案】**\n\n$$y = \\frac{1+Ce^{2x}}{1-Ce^{2x}} 与平衡解 y\\equiv 1,\\ y\\equiv -1$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "分离变量时直接除以 y²-1 丢掉平衡解 y=-1",
        "裂项系数 1/2 漏写"
      ]
    }
  },

  {
    "id": "p-t375",
    "sopId": "calc-t375",
    "subject": "高数",
    "category": "常微分方程与综合反求",
    "subcategory": "含初值的隐式分离解",
    "question": "求初值问题 (1+y^2)dy = (1+x^2)dx,\\ y(0)=1 的隐式特解",
    "answer": "y + \\frac{y^3}{3} = x + \\frac{x^3}{3} + \\frac{4}{3}",
    "source": "同济《高等数学》第八版 · 第7章 微分方程（P290-P355） · T375 校准母题",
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
    "title": "含初值的隐式分离解 · 典型母题",
    "bareGaps": [
      "忘记代入初值条件定出常数 C",
      "两边积分后两边都加 C 造成冗余"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$y + \\frac{y^3}{3} = x + \\frac{x^3}{3} + \\frac{4}{3}$$\n\n**【答案】**\n\n$$y + \\frac{y^3}{3} = x + \\frac{x^3}{3} + \\frac{4}{3}$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "忘记代入初值条件定出常数 C",
        "两边积分后两边都加 C 造成冗余"
      ]
    }
  },

  {
    "id": "p-t376",
    "sopId": "calc-t376",
    "subject": "高数",
    "category": "常微分方程与综合反求",
    "subcategory": "分离解的有效区间",
    "question": "求初值问题 y'=y^2,\\ y(0)=1 的特解及其最大存在区间",
    "answer": "y=\\frac{1}{1-x}，最大存在区间 (-\\infty, 1)",
    "source": "同济《高等数学》第八版 · 第7章 微分方程（P290-P355） · T376 校准母题",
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
    "title": "分离解的有效区间 · 典型母题",
    "bareGaps": [
      "把解的最大存在区间错写成两段并集 (-∞,1)∪(1,+∞)",
      "忘记最大存在区间必须包含初值点 x=0"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$y=\\frac{1}{1-x}，最大存在区间 (-\\infty, 1)$$\n\n**【答案】**\n\n$$y=\\frac{1}{1-x}，最大存在区间 (-\\infty, 1)$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "把解的最大存在区间错写成两段并集 (-∞,1)∪(1,+∞)",
        "忘记最大存在区间必须包含初值点 x=0"
      ]
    }
  },

  {
    "id": "p-t377",
    "sopId": "calc-t377",
    "subject": "高数",
    "category": "常微分方程与综合反求",
    "subcategory": "一阶齐次型方程",
    "question": "求齐次微分方程 \\frac{dy}{dx} = \\frac{y}{x} + \\tan\\frac{y}{x}\\ (x>0) 的通解",
    "answer": "\\sin\\frac{y}{x} = C x",
    "source": "同济《高等数学》第八版 · 第7章 微分方程（P290-P355） · T377 校准母题",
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
    "title": "一阶齐次型方程 · 典型母题",
    "bareGaps": [
      "令 y=xu 求导漏写 u 错写成 y'=x du/dx",
      "求出关于 u 的解后忘记回代 u=y/x"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$\\sin\\frac{y}{x} = C x$$\n\n**【答案】**\n\n$$\\sin\\frac{y}{x} = C x$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "令 y=xu 求导漏写 u 错写成 y'=x du/dx",
        "求出关于 u 的解后忘记回代 u=y/x"
      ]
    }
  },

  {
    "id": "p-t378",
    "sopId": "calc-t378",
    "subject": "高数",
    "category": "常微分方程与综合反求",
    "subcategory": "一阶线性方程的一般解",
    "question": "求一阶线性微分方程 y' - 2y = e^{2x} 的通解",
    "answer": "y = (x + C)e^{2x}",
    "source": "同济《高等数学》第八版 · 第7章 微分方程（P290-P355） · T378 校准母题",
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
    "title": "一阶线性方程的一般解 · 典型母题",
    "bareGaps": [
      "读 P(x) 漏掉负号",
      "把任意常数 C 写在括号外面"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$y = (x + C)e^{2x}$$\n\n**【答案】**\n\n$$y = (x + C)e^{2x}$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "读 P(x) 漏掉负号",
        "把任意常数 C 写在括号外面"
      ]
    }
  },

  {
    "id": "p-t379",
    "sopId": "calc-t379",
    "subject": "高数",
    "category": "常微分方程与综合反求",
    "subcategory": "一阶线性方程初值问题",
    "question": "求初值问题 x y' + 2y = 4x^2\\ (x>0),\\ y(1)=2 的特解",
    "answer": "y = x^2 + \\frac{1}{x^2}",
    "source": "同济《高等数学》第八版 · 第7章 微分方程（P290-P355） · T379 校准母题",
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
    "title": "一阶线性方程初值问题 · 典型母题",
    "bareGaps": [
      "未把 y' 系数化为 1 就直接套公式",
      "常数 C 忘记除以 x²"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$y = x^2 + \\frac{1}{x^2}$$\n\n**【答案】**\n\n$$y = x^2 + \\frac{1}{x^2}$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "未把 y' 系数化为 1 就直接套公式",
        "常数 C 忘记除以 x²"
      ]
    }
  },

  {
    "id": "p-t380",
    "sopId": "calc-t380",
    "subject": "高数",
    "category": "常微分方程与综合反求",
    "subcategory": "将自变量与因变量互换的方程",
    "question": "求微分方程 (x + y^2)dy = y dx\\ (y>0) 的通解",
    "answer": "x = y^2 + C y",
    "source": "同济《高等数学》第八版 · 第7章 微分方程（P290-P355） · T380 校准母题",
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
    "title": "将自变量与因变量互换的方程 · 典型母题",
    "bareGaps": [
      "死磕把 y 当因变量导致无法求解",
      "换算 dx/dy 时移项符号出错"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$x = y^2 + C y$$\n\n**【答案】**\n\n$$x = y^2 + C y$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "死磕把 y 当因变量导致无法求解",
        "换算 dx/dy 时移项符号出错"
      ]
    }
  },

  {
    "id": "p-t381",
    "sopId": "calc-t381",
    "subject": "高数",
    "category": "常微分方程与综合反求",
    "subcategory": "可降阶的y的n阶导等于f(x)",
    "question": "求三阶微分方程 y''' = e^x + 6x 的通解",
    "answer": "y = e^x + \\frac{x^4}{4} + C_1 x^2 + C_2 x + C_3",
    "source": "同济《高等数学》第八版 · 第7章 微分方程（P290-P355） · T381 校准母题",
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
    "title": "可降阶的y的n阶导等于f(x) · 典型母题",
    "bareGaps": [
      "积分三次只在最后加了一个常数 C 漏掉 C₁x²+C₂x",
      "多项式幂次积分系数算错"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$y = e^x + \\frac{x^4}{4} + C_1 x^2 + C_2 x + C_3$$\n\n**【答案】**\n\n$$y = e^x + \\frac{x^4}{4} + C_1 x^2 + C_2 x + C_3$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "积分三次只在最后加了一个常数 C 漏掉 C₁x²+C₂x",
        "多项式幂次积分系数算错"
      ]
    }
  },

  {
    "id": "p-t382",
    "sopId": "calc-t382",
    "subject": "高数",
    "category": "常微分方程与综合反求",
    "subcategory": "不显含y的二阶方程",
    "question": "求微分方程 x y'' + y' = 0\\ (x>0) 的通解",
    "answer": "y = C_1\\ln x + C_2",
    "source": "同济《高等数学》第八版 · 第7章 微分方程（P290-P355） · T382 校准母题",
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
    "title": "不显含y的二阶方程 · 典型母题",
    "bareGaps": [
      "解出 p 后忘记再积分一次求 y",
      "漏掉第一个任意常数 C₁"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$y = C_1\\ln x + C_2$$\n\n**【答案】**\n\n$$y = C_1\\ln x + C_2$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "解出 p 后忘记再积分一次求 y",
        "漏掉第一个任意常数 C₁"
      ]
    }
  },

  {
    "id": "p-t383",
    "sopId": "calc-t383",
    "subject": "高数",
    "category": "常微分方程与综合反求",
    "subcategory": "不显含x的二阶方程",
    "question": "求微分方程 y'' = 2y y' 的通解（或满足 y(0)=1, y'(0)=1 的特解）",
    "answer": "y = \\frac{1}{1-x}（特解）",
    "source": "同济《高等数学》第八版 · 第7章 微分方程（P290-P355） · T383 校准母题",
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
    "title": "不显含x的二阶方程 · 典型母题",
    "bareGaps": [
      "把缺 x 型的 y'' 漏乘 p 错写成 dp/dy",
      "求完 p(y) 后忘记还原 y'=p(y) 再积分"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$y = \\frac{1}{1-x}（特解）$$\n\n**【答案】**\n\n$$y = \\frac{1}{1-x}（特解）$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "把缺 x 型的 y'' 漏乘 p 错写成 dp/dy",
        "求完 p(y) 后忘记还原 y'=p(y) 再积分"
      ]
    }
  },

  {
    "id": "p-t384",
    "sopId": "calc-t384",
    "subject": "高数",
    "category": "常微分方程与综合反求",
    "subcategory": "二阶齐次常系数方程的互异实根",
    "question": "求微分方程 y'' - 5y' + 6y = 0 的通解",
    "answer": "y = C_1 e^{2x} + C_2 e^{3x}",
    "source": "同济《高等数学》第八版 · 第7章 微分方程（P290-P355） · T384 校准母题",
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
    "title": "二阶齐次常系数方程的互异实根 · 典型母题",
    "bareGaps": [
      "特征方程一次项符号写错",
      "通解只写了一个常数"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$y = C_1 e^{2x} + C_2 e^{3x}$$\n\n**【答案】**\n\n$$y = C_1 e^{2x} + C_2 e^{3x}$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "特征方程一次项符号写错",
        "通解只写了一个常数"
      ]
    }
  },

  {
    "id": "p-t385",
    "sopId": "calc-t385",
    "subject": "高数",
    "category": "常微分方程与综合反求",
    "subcategory": "二阶齐次常系数方程的重实根",
    "question": "求微分方程 y'' - 4y' + 4y = 0 的通解",
    "answer": "y = (C_1 + C_2 x)e^{2x}",
    "source": "同济《高等数学》第八版 · 第7章 微分方程（P290-P355） · T385 校准母题",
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
    "title": "二阶齐次常系数方程的重实根 · 典型母题",
    "bareGaps": [
      "重根时漏乘 x 写成 C₁e^{2x}+C₂e^{2x}",
      "展开 (C₁+C₂x)e^{2x} 漏掉括号"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$y = (C_1 + C_2 x)e^{2x}$$\n\n**【答案】**\n\n$$y = (C_1 + C_2 x)e^{2x}$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "重根时漏乘 x 写成 C₁e^{2x}+C₂e^{2x}",
        "展开 (C₁+C₂x)e^{2x} 漏掉括号"
      ]
    }
  },

  {
    "id": "p-t386",
    "sopId": "calc-t386",
    "subject": "高数",
    "category": "常微分方程与综合反求",
    "subcategory": "二阶齐次常系数方程的共轭复根",
    "question": "求微分方程 y'' - 2y' + 5y = 0 的通解",
    "answer": "y = e^x(C_1\\cos 2x + C_2\\sin 2x)",
    "source": "同济《高等数学》第八版 · 第7章 微分方程（P290-P355） · T386 校准母题",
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
    "title": "二阶齐次常系数方程的共轭复根 · 典型母题",
    "bareGaps": [
      "把虚部 β=2 错写成 4",
      "把实部 α 与虚部 β 的位置放反"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$y = e^x(C_1\\cos 2x + C_2\\sin 2x)$$\n\n**【答案】**\n\n$$y = e^x(C_1\\cos 2x + C_2\\sin 2x)$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "把虚部 β=2 错写成 4",
        "把实部 α 与虚部 β 的位置放反"
      ]
    }
  },

  {
    "id": "p-t387",
    "sopId": "calc-t387",
    "subject": "高数",
    "category": "常微分方程与综合反求",
    "subcategory": "多项式自由项的非齐次方程",
    "question": "求微分方程 y'' - y' - 2y = 2x + 1 的通解",
    "answer": "y = C_1 e^{-x} + C_2 e^{2x} - x",
    "source": "同济《高等数学》第八版 · 第7章 微分方程（P290-P355） · T387 校准母题",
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
    "title": "多项式自由项的非齐次方程 · 典型母题",
    "bareGaps": [
      "自由项缺常数项时特解漏设常数项 b",
      "忘记把齐次通解加回最终答案"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$y = C_1 e^{-x} + C_2 e^{2x} - x$$\n\n**【答案】**\n\n$$y = C_1 e^{-x} + C_2 e^{2x} - x$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "自由项缺常数项时特解漏设常数项 b",
        "忘记把齐次通解加回最终答案"
      ]
    }
  },

  {
    "id": "p-t388",
    "sopId": "calc-t388",
    "subject": "高数",
    "category": "常微分方程与综合反求",
    "subcategory": "指数对应非特征根的特解",
    "question": "求微分方程 y'' - 3y' + 2y = 6e^{3x} 的一个特解 y^*",
    "answer": "y^* = 3e^{3x}",
    "source": "同济《高等数学》第八版 · 第7章 微分方程（P290-P355） · T388 校准母题",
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
    "title": "指数对应非特征根的特解 · 典型母题",
    "bareGaps": [
      "未比对特征根就盲目多乘 x",
      "系数代入 P(λ) 算错"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$y^* = 3e^{3x}$$\n\n**【答案】**\n\n$$y^* = 3e^{3x}$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "未比对特征根就盲目多乘 x",
        "系数代入 P(λ) 算错"
      ]
    }
  },

  {
    "id": "p-t389",
    "sopId": "calc-t389",
    "subject": "高数",
    "category": "常微分方程与综合反求",
    "subcategory": "指数对应单特征根的特解",
    "question": "求微分方程 y'' - y = 2e^x 的一个特解 y^*",
    "answer": "y^* = x e^x",
    "source": "同济《高等数学》第八版 · 第7章 微分方程（P290-P355） · T389 校准母题",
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
    "title": "指数对应单特征根的特解 · 典型母题",
    "bareGaps": [
      "漏判 λ=1 是单特征根而误设 y*=Ae^x",
      "把 (xe^x)'' 算错漏掉 2e^x"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$y^* = x e^x$$\n\n**【答案】**\n\n$$y^* = x e^x$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "漏判 λ=1 是单特征根而误设 y*=Ae^x",
        "把 (xe^x)'' 算错漏掉 2e^x"
      ]
    }
  },

  {
    "id": "p-t390",
    "sopId": "calc-t390",
    "subject": "高数",
    "category": "常微分方程与综合反求",
    "subcategory": "指数对应二重特征根的特解",
    "question": "求微分方程 y'' - 2y' + y = 4e^x 的一个特解 y^*",
    "answer": "y^* = 2x^2 e^x",
    "source": "同济《高等数学》第八版 · 第7章 微分方程（P290-P355） · T390 校准母题",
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
    "title": "指数对应二重特征根的特解 · 典型母题",
    "bareGaps": [
      "撞上二重根只乘了 x 而未乘 x²",
      "求 (x²e^x)'' 时漏项出错"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$y^* = 2x^2 e^x$$\n\n**【答案】**\n\n$$y^* = 2x^2 e^x$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "撞上二重根只乘了 x 而未乘 x²",
        "求 (x²e^x)'' 时漏项出错"
      ]
    }
  },

  {
    "id": "p-t391",
    "sopId": "calc-t391",
    "subject": "高数",
    "category": "常微分方程与综合反求",
    "subcategory": "多项式系数缺项时的特解设置",
    "question": "求微分方程 y'' + y = x^2 的一个特解 y^*",
    "answer": "y^* = x^2 - 2",
    "source": "同济《高等数学》第八版 · 第7章 微分方程（P290-P355） · T391 校准母题",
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
    "title": "多项式系数缺项时的特解设置 · 典型母题",
    "bareGaps": [
      "见自由项只有 x² 就偷懒设 y*=ax² 导致无解",
      "常数项方程 2a+c=0 解错符号"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$y^* = x^2 - 2$$\n\n**【答案】**\n\n$$y^* = x^2 - 2$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "见自由项只有 x² 就偷懒设 y*=ax² 导致无解",
        "常数项方程 2a+c=0 解错符号"
      ]
    }
  },

  {
    "id": "p-t392",
    "sopId": "calc-t392",
    "subject": "高数",
    "category": "常微分方程与综合反求",
    "subcategory": "正弦余弦自由项",
    "question": "求微分方程 y'' + 4y = \\sin 2x 的一个特解 y^*",
    "answer": "y^* = -\\frac{1}{4}x\\cos 2x",
    "source": "同济《高等数学》第八版 · 第7章 微分方程（P290-P355） · T392 校准母题",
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
    "title": "正弦余弦自由项 · 典型母题",
    "bareGaps": [
      "自由项只有 sin 2x 就只设 Asin 2x 漏设 cos 2x",
      "未发现 ±2i 是特征根而漏乘 x"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$y^* = -\\frac{1}{4}x\\cos 2x$$\n\n**【答案】**\n\n$$y^* = -\\frac{1}{4}x\\cos 2x$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "自由项只有 sin 2x 就只设 Asin 2x 漏设 cos 2x",
        "未发现 ±2i 是特征根而漏乘 x"
      ]
    }
  },

  {
    "id": "p-t393",
    "sopId": "calc-t393",
    "subject": "高数",
    "category": "常微分方程与综合反求",
    "subcategory": "多项自由项的叠加求解",
    "question": "求微分方程 y'' - y = 2e^x + x 的通解",
    "answer": "y = C_1 e^x + C_2 e^{-x} + x e^x - x",
    "source": "同济《高等数学》第八版 · 第7章 微分方程（P290-P355） · T393 校准母题",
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
    "title": "多项自由项的叠加求解 · 典型母题",
    "bareGaps": [
      "两类不同自由项未拆分叠加导致系数混淆",
      "忘记把两个特解相加或漏加齐次通解"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$y = C_1 e^x + C_2 e^{-x} + x e^x - x$$\n\n**【答案】**\n\n$$y = C_1 e^x + C_2 e^{-x} + x e^x - x$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "两类不同自由项未拆分叠加导致系数混淆",
        "忘记把两个特解相加或漏加齐次通解"
      ]
    }
  },

  {
    "id": "p-t394",
    "sopId": "calc-t394",
    "subject": "高数",
    "category": "常微分方程与综合反求",
    "subcategory": "由若干解的差恢复齐次解",
    "question": "已知 y_1=x,\\ y_2=x+e^x,\\ y_3=x+e^{2x} 是某二阶线性非齐次方程的三个特解，求该方程的通解",
    "answer": "y = C_1 e^x + C_2 e^{2x} + x",
    "source": "同济《高等数学》第八版 · 第7章 微分方程（P290-P355） · T394 校准母题",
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
    "title": "由若干解的差恢复齐次解 · 典型母题",
    "bareGaps": [
      "把三个非齐次特解直接线性组合 C₁y₁+C₂y₂+C₃y₃",
      "未验证两个差解线性无关"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$y = C_1 e^x + C_2 e^{2x} + x$$\n\n**【答案】**\n\n$$y = C_1 e^x + C_2 e^{2x} + x$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "把三个非齐次特解直接线性组合 C₁y₁+C₂y₂+C₃y₃",
        "未验证两个差解线性无关"
      ]
    }
  },

  {
    "id": "p-t395",
    "sopId": "calc-t395",
    "subject": "高数",
    "category": "常微分方程与综合反求",
    "subcategory": "由已知通解反求常系数方程",
    "question": "已知某二阶常系数齐次线性微分方程的通解为 y=(C_1+C_2 x)e^{-2x}，反求该微分方程",
    "answer": "y'' + 4y' + 4y = 0",
    "source": "同济《高等数学》第八版 · 第7章 微分方程（P290-P355） · T395 校准母题",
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
    "title": "由已知通解反求常系数方程 · 典型母题",
    "bareGaps": [
      "把特征根 r=-2 的因式错写成 (r-2)²",
      "忘记二重根对应平方"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$y'' + 4y' + 4y = 0$$\n\n**【答案】**\n\n$$y'' + 4y' + 4y = 0$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "把特征根 r=-2 的因式错写成 (r-2)²",
        "忘记二重根对应平方"
      ]
    }
  },

  {
    "id": "p-t396",
    "sopId": "calc-t396",
    "subject": "高数",
    "category": "常微分方程与综合反求",
    "subcategory": "由函数与导数关系反求函数",
    "question": "设可微函数 f(x) 满足 f'(x) = 2f(x) 且 f(0)=3，求 f(x)",
    "answer": "f(x) = 3e^{2x}",
    "source": "同济《高等数学》第八版 · 第7章 微分方程（P290-P355） · T396 校准母题",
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
    "title": "由函数与导数关系反求函数 · 典型母题",
    "bareGaps": [
      "忘记代入初值 f(0)=3 定常数",
      "积分因子指数漏写负号"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$f(x) = 3e^{2x}$$\n\n**【答案】**\n\n$$f(x) = 3e^{2x}$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "忘记代入初值 f(0)=3 定常数",
        "积分因子指数漏写负号"
      ]
    }
  },

  {
    "id": "p-t397",
    "sopId": "calc-t397",
    "subject": "高数",
    "category": "常微分方程与综合反求",
    "subcategory": "积分上限为自变量的反求方程",
    "question": "设连续函数 f(x) 满足 f(x) = 1 + \\int_0^x f(t) dt，求 f(x)",
    "answer": "f(x) = e^x",
    "source": "同济《高等数学》第八版 · 第7章 微分方程（P290-P355） · T397 校准母题",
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
    "title": "积分上限为自变量的反求方程 · 典型母题",
    "bareGaps": [
      "求导后忘记代 x=0 提取隐藏初值 f(0)=1",
      "对常数 1 求导忘记归零"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$f(x) = e^x$$\n\n**【答案】**\n\n$$f(x) = e^x$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "求导后忘记代 x=0 提取隐藏初值 f(0)=1",
        "对常数 1 求导忘记归零"
      ]
    }
  },

  {
    "id": "p-t398",
    "sopId": "calc-t398",
    "subject": "高数",
    "category": "常微分方程与综合反求",
    "subcategory": "积分中含自变量权重的反求方程",
    "question": "设连续函数 f(x) 满足 f(x) = x + \\int_0^x (x-t)f(t) dt，求 f(x)",
    "answer": "f(x) = \\sinh x = \\frac{e^x-e^{-x}}{2}",
    "source": "同济《高等数学》第八版 · 第7章 微分方程（P290-P355） · T398 校准母题",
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
    "title": "积分中含自变量权重的反求方程 · 典型母题",
    "bareGaps": [
      "未先把 x 提到积分号外就直接求导",
      "漏掉第二个隐藏初值 f'(0)=1"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$f(x) = \\sinh x = \\frac{e^x-e^{-x}}{2}$$\n\n**【答案】**\n\n$$f(x) = \\sinh x = \\frac{e^x-e^{-x}}{2}$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "未先把 x 提到积分号外就直接求导",
        "漏掉第二个隐藏初值 f'(0)=1"
      ]
    }
  },

  {
    "id": "p-t399",
    "sopId": "calc-t399",
    "subject": "高数",
    "category": "常微分方程与综合反求",
    "subcategory": "二重嵌套一元积分的反求方程",
    "question": "设连续函数 f(x) 满足 f(x) = 1 + \\int_0^x du \\int_0^u f(t) dt，求 f(x)",
    "answer": "f(x) = \\cosh x = \\frac{e^x+e^{-x}}{2}",
    "source": "同济《高等数学》第八版 · 第7章 微分方程（P290-P355） · T399 校准母题",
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
    "title": "二重嵌套一元积分的反求方程 · 典型母题",
    "bareGaps": [
      "忘记在一阶导处提取第二个初值 f'(0)=0",
      "求导时漏剥一层积分号"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$f(x) = \\cosh x = \\frac{e^x+e^{-x}}{2}$$\n\n**【答案】**\n\n$$f(x) = \\cosh x = \\frac{e^x+e^{-x}}{2}$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "忘记在一阶导处提取第二个初值 f'(0)=0",
        "求导时漏剥一层积分号"
      ]
    }
  },

  {
    "id": "p-t400",
    "sopId": "calc-t400",
    "subject": "高数",
    "category": "常微分方程与综合反求",
    "subcategory": "含未知常数积分值的反求方程",
    "question": "设连续函数 f(x) 满足 f(x) = x + 2\\int_0^1 f(t) dt，求 f(x)",
    "answer": "f(x) = x - 1",
    "source": "同济《高等数学》第八版 · 第7章 微分方程（P290-P355） · T400 校准母题",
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
    "title": "含未知常数积分值的反求方程 · 典型母题",
    "bareGaps": [
      "对含常数上下限的定积分错误求导",
      "设完常数 A 后忘记代回 A 的定义式求解"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$f(x) = x - 1$$\n\n**【答案】**\n\n$$f(x) = x - 1$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "对含常数上下限的定积分错误求导",
        "设完常数 A 后忘记代回 A 的定义式求解"
      ]
    }
  },

  {
    "id": "p-t401",
    "sopId": "calc-t401",
    "subject": "高数",
    "category": "常微分方程与综合反求",
    "subcategory": "由切线或法线性质求曲线",
    "question": "求过点 (1,2) 且任意点 (x,y) 处切线斜率等于 2x 的曲线方程",
    "answer": "y = x^2 + 1",
    "source": "同济《高等数学》第八版 · 第7章 微分方程（P290-P355） · T401 校准母题",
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
    "title": "由切线或法线性质求曲线 · 典型母题",
    "bareGaps": [
      "把法线斜率误写成 1/y' 漏负号",
      "忘记代入已知点定出常数 C"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$y = x^2 + 1$$\n\n**【答案】**\n\n$$y = x^2 + 1$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "把法线斜率误写成 1/y' 漏负号",
        "忘记代入已知点定出常数 C"
      ]
    }
  },

  {
    "id": "p-t402",
    "sopId": "calc-t402",
    "subject": "高数",
    "category": "常微分方程与综合反求",
    "subcategory": "由面积、体积变化关系求函数",
    "question": "设正函数 y=f(x) (x\\ge 0) 过 (0,1)，且曲边梯形面积满足 \\int_0^x f(t) dt = f(x) - 1，求 f(x)",
    "answer": "f(x) = e^x",
    "source": "同济《高等数学》第八版 · 第7章 微分方程（P290-P355） · T402 校准母题",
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
    "title": "由面积、体积变化关系求函数 · 典型母题",
    "bareGaps": [
      "旋转体体积建模漏写系数 π 或漏平方",
      "忘记利用已知过定点确定常数"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$f(x) = e^x$$\n\n**【答案】**\n\n$$f(x) = e^x$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "旋转体体积建模漏写系数 π 或漏平方",
        "忘记利用已知过定点确定常数"
      ]
    }
  },

  {
    "id": "p-t403",
    "sopId": "calc-t403",
    "subject": "高数",
    "category": "常微分方程与综合反求",
    "subcategory": "增长与衰减模型",
    "question": "某放射性物质衰变速率与当前质量成正比，初始质量 m_0，半衰期为 T，求质量 m(t) 随时间 t 的变化规律",
    "answer": "m(t) = m_0 \\cdot 2^{-t/T}",
    "source": "同济《高等数学》第八版 · 第7章 微分方程（P290-P355） · T403 校准母题",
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
    "title": "增长与衰减模型 · 典型母题",
    "bareGaps": [
      "衰减模型比例系数漏写负号",
      "未用半衰期条件消去比例常数 k"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$m(t) = m_0 \\cdot 2^{-t/T}$$\n\n**【答案】**\n\n$$m(t) = m_0 \\cdot 2^{-t/T}$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "衰减模型比例系数漏写负号",
        "未用半衰期条件消去比例常数 k"
      ]
    }
  },

  {
    "id": "p-t404",
    "sopId": "calc-t404",
    "subject": "高数",
    "category": "常微分方程与综合反求",
    "subcategory": "运动与阻力模型",
    "question": "质量为 m 的物体从静止下落，受重力 mg 与空气阻力 kv\\ (k>0)，求速度 v(t) 及终端速度",
    "answer": "v(t)=\\frac{mg}{k}(1-e^{-\\frac{k}{m}t})，终端速度 \\frac{mg}{k}",
    "source": "同济《高等数学》第八版 · 第7章 微分方程（P290-P355） · T404 校准母题",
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
    "title": "运动与阻力模型 · 典型母题",
    "bareGaps": [
      "阻力方向符号写反成 +kv",
      "漏代静止初值 v(0)=0"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$v(t)=\\frac{mg}{k}(1-e^{-\\frac{k}{m}t})，终端速度 \\frac{mg}{k}$$\n\n**【答案】**\n\n$$v(t)=\\frac{mg}{k}(1-e^{-\\frac{k}{m}t})，终端速度 \\frac{mg}{k}$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "阻力方向符号写反成 +kv",
        "漏代静止初值 v(0)=0"
      ]
    }
  },

  {
    "id": "p-t405",
    "sopId": "calc-t405",
    "subject": "高数",
    "category": "常微分方程与综合反求",
    "subcategory": "微分方程解的渐近行为",
    "question": "分析二阶方程 y'' + 3y' + 2y = 4 的任意解在 x\\to+\\infty 时的极限（渐近行为）",
    "answer": "\\lim_{x\\to+\\infty} y(x) = 2（与初值无关，全局渐近稳定于平衡点 2）",
    "source": "同济《高等数学》第八版 · 第7章 微分方程（P290-P355） · T405 校准母题",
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
    "title": "微分方程解的渐近行为 · 典型母题",
    "bareGaps": [
      "未求通解直接盲猜极限",
      "忽略特征根实部正负对 x→+∞ 衰减性的决定作用"
    ],
    "bare": {
      "content": "**【解析】**\n\n直接按常规思路化简计算，结合核心公式可得：\n\n$$\\lim_{x\\to+\\infty} y(x) = 2（与初值无关，全局渐近稳定于平衡点 2）$$\n\n**【答案】**\n\n$$\\lim_{x\\to+\\infty} y(x) = 2（与初值无关，全局渐近稳定于平衡点 2）$$",
      "model": "裸 AI 对照",
      "at": "2026-12-19",
      "gaps": [
        "未求通解直接盲猜极限",
        "忽略特征根实部正负对 x→+∞ 衰减性的决定作用"
      ]
    }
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

function problemsOfSub(subName) { return CLASSIC_PROBLEMS.filter(p => p.subcategory === subName); }
function countProblemsOfCategory(subjectName, categoryName) { return CLASSIC_PROBLEMS.filter(p => p.subject === subjectName && p.category === categoryName).length; }
function countProblemsOfSubject(subjectName) { return CLASSIC_PROBLEMS.filter(p => p.subject === subjectName).length; }
if (typeof window !== 'undefined') {
  window.CLASSIC_PROBLEMS = CLASSIC_PROBLEMS;
  window.problemsOfSub = problemsOfSub;
  window.countProblemsOfCategory = countProblemsOfCategory;
  window.countProblemsOfSubject = countProblemsOfSubject;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { CLASSIC_PROBLEMS, problemsOfSub, countProblemsOfCategory, countProblemsOfSubject };
}
