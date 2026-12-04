/**
 * 学科结构（学科 → 大类 → 小类）
 *
 * 为什么单独成文件：
 *   它和 SOP 库一样是**数据**，不是视图逻辑。埋在 index.html 里会出两个问题：
 *     ① 测试脚本读不到它，无法自动检查「SOP 的 subcategory 是否都在地图里」
 *     ② 每加一条 SOP 都要回来改 HTML，很容易漏，导致 SOP 存在但地图上找不到
 *   抽出来之后，tests/schema.test.js 可以自动校验两边的对应关系。
 */
const SUBJECTS = [
  {
    key: 'calculus',
    name: '高数',
    desc: '从极限到积分，把"连续变化"讲透。先看清局部怎么变，再算整体有多少。',
    coverClass: 'cover-calc',
    coverTex: '\\displaystyle\\int_a^b f(x)\\,dx',
    professors: 4,
    categories: [
      { name: '函数、连续与间断', subs: ['连续函数的性质', '间断点的分类'] },
      { name: '函数极限与局部展开', subs: ['泰勒展开求极限', '洛必达法则求极限', '等价无穷小替换', 'tan 减 sin 型极限', '1 的无穷次方型'] },
      { name: '数列极限', subs: ['单调有界原理', '单调有界求递推极限', '夹逼定理'] },
      { name: '一元导数、微分与高阶求导', subs: ['复合函数求导', '隐函数求导', '高阶导数'] },
      { name: '导数应用与含参讨论', subs: ['单调性与极值', '最值问题'] },
      { name: '中值定理与微分证明', subs: ['罗尔定理应用', '拉格朗日中值定理', '柯西中值定理'] },
      { name: '不定积分', subs: ['换元积分法', '分部积分法'] },
      { name: '定积分、变上限积分与反常积分', subs: ['牛顿-莱布尼茨公式', '变上限积分求导', '反常积分'] },
      { name: '定积分几何与物理应用', subs: ['平面图形面积', '旋转体体积'] },
      { name: '多元函数极限、微分与极值', subs: ['偏导数计算', '全微分', '多元极值'] },
      { name: '二重积分', subs: ['直角坐标计算', '极坐标计算'] },
      { name: '常微分方程与综合反求', subs: ['一阶线性微分方程', '二阶常系数线性方程'] },
    ],
  },
  {
    key: 'linalg',
    name: '线性代数',
    desc: '从向量空间到特征值，理解高维数据长什么样。矩阵不是算术，是变换。',
    coverClass: 'cover-linalg',
    coverTex: '\\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix}',
    professors: 3,
    categories: [
      { name: '行列式计算', subs: ['二阶与三阶行列式', 'n 阶行列式'] },
      { name: '矩阵求逆与秩', subs: ['初等变换求逆', '伴随矩阵求逆', '矩阵秩的计算'] },
      { name: '高斯消元与解的结构', subs: ['线性方程组求解', '解的判定'] },
      { name: '特征值与特征向量', subs: ['特征值计算', '特征向量求解'] },
      { name: '相似对角化', subs: ['对角化条件', '实对称矩阵对角化'] },
      { name: '二次型', subs: ['标准形与规范形', '正定二次型'] },
      { name: '向量空间与线性变换', subs: ['基与维数', '线性变换的矩阵'] },
      { name: '正交性与最小二乘', subs: ['施密特正交化', '最小二乘法'] },
      { name: '综合应用', subs: ['矩阵证明题', '综合计算'] },
    ],
  },
  {
    key: 'prob',
    name: '概率论',
    desc: '从随机事件到分布，把"说不准"变成能算的东西。每个结论先问凭什么成立。',
    coverClass: 'cover-prob',
    coverTex: 'P(A \\mid B) = \\dfrac{P(AB)}{P(B)}',
    professors: 3,
    categories: [
      { name: '古典概型与几何概型', subs: ['排列组合', '几何概率'] },
      { name: '条件概率与全概率公式', subs: ['条件概率', '全概率与贝叶斯'] },
      { name: '离散型随机变量', subs: ['分布律', '常见分布'] },
      { name: '连续型随机变量', subs: ['密度函数', '常见连续分布'] },
      { name: '随机变量函数的分布', subs: ['离散型函数的分布', '连续型函数的分布'] },
      { name: '期望、方差与协方差', subs: ['期望与方差', '协方差与相关系数'] },
      { name: '大数定律与中心极限定理', subs: ['大数定律', '中心极限定理'] },
      { name: '数理统计基础', subs: ['抽样分布', '参数估计'] },
    ],
  },
];

const COMING_SOON_SUBJECTS = [
  {
    key: 'gaokao-math',
    name: '高考数学',
    desc: '梳理函数、数列与几何的核心题型，练习从条件中找到解题切入点。',
    coverClass: 'cover-gaokao',
    coverTex: "f'(x) = \\lim_{\\Delta x\\to 0}\\frac{f(x+\\Delta x)-f(x)}{\\Delta x}",
    comingSoon: true,
  },
  {
    key: 'physics',
    name: '物理',
    desc: '从受力和运动入手，练习把实际情境转化成可求解的物理模型。',
    coverClass: 'cover-physics',
    coverTex: 'F = m\\frac{dv}{dt}',
    comingSoon: true,
  },
  {
    key: 'chinese',
    name: '语文',
    desc: '从古诗文到现代文，练习梳理文意、提炼观点和组织表达。',
    coverClass: 'cover-chinese',
    coverText: '古今文脉',
    comingSoon: true,
  },
  {
    key: 'english',
    name: '英语',
    desc: '练习从上下文理解词句，追踪文章线索并判断段落之间的关系。',
    coverClass: 'cover-english',
    coverText: 'Reading & Logic',
    comingSoon: true,
  },
];

/* 顶层 const 不会自动挂到 window */
window.SUBJECTS = SUBJECTS;
window.COMING_SOON_SUBJECTS = COMING_SOON_SUBJECTS;
