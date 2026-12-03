/**
 * 经典题 · 目录与署名
 *
 * ⚠ 构建产物，请勿直接编辑。
 *   数据源：data/problems/*.json
 *   重建：node scripts/build-sops.mjs
 *
 * 生成时间：2026-12-02T12:34:20.172Z
 * 条目数：9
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
