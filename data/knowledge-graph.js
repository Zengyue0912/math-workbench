/**
 * 精题研习 · 考研数学 3D 知识星图数据（方案 C：母题依赖骨架 + 模块全套高频公式）
 *
 * 结构：
 *   - 3 个学科主星核（高数 / 线性代数 / 概率论）
 *   - 9 个考研核心模块枢纽
 *   - 11 个已审校母题 SOP 亮星（直连 sopId，实时联动错题本与变式掌握度）
 *   - 16 个考纲高频延伸考点节点（含全套必背公式 + 一键带题进 SymPy 试算）
 *   - 3 类语义边：hierarchy（所属星轨）/ prereq（前置依赖）/ cross（同题互换或跨学科桥梁）
 */
(function () {
  const GRAPH_SUBJECTS = {
    calc: { id: 'subj-calc', name: '高等数学', color: '#3B82F6', glow: 'rgba(59,130,246,0.45)', soft: '#DBEAFE' },
    linalg: { id: 'subj-linalg', name: '线性代数', color: '#FF6B00', glow: 'rgba(255,107,0,0.45)', soft: '#FFEDD5' },
    prob: { id: 'subj-prob', name: '概率论', color: '#10B981', glow: 'rgba(16,185,129,0.45)', soft: '#D1FAE5' },
  };

  const GRAPH_NODES = [
    /* ══════════ 1. 三大学科主星核（呈 120° 空间布局） ══════════ */
    {
      id: 'subj-calc', label: '高等数学', subject: 'calc', tier: 'subject',
      pos: [-135, 35, 45], pos2d: [0.26, 0.44],
      summary: '考研数学占分最高（数一/数三约 56%，数二约 78%），以「极限—微分—积分—级数/微分方程」为主轴。',
      formulas: [
        { name: '第一重要极限', latex: '\\lim_{x\\to 0}\\frac{\\sin x}{x} = 1', tip: '前提：$x\\to 0$ 且分子分母同阶趋于 $0$。' },
        { name: '第二重要极限', latex: '\\lim_{x\\to 0}(1+x)^{\\frac{1}{x}} = e', tip: '所有 $1^\\infty$ 型幂指极限的核心原型。' },
        { name: '牛顿-莱布尼茨公式', latex: '\\int_a^b f(x)\\,dx = F(b) - F(a)', tip: '连通微分与定积分的桥梁，要求 $f(x)$ 在 $[a,b]$ 连续。' },
      ],
      pitfall: '高数丢分 70% 来自“条件没验就套公式”（如非 $0/0$ 用洛必达、加减法乱用一阶等价无穷小）。',
    },
    {
      id: 'subj-linalg', label: '线性代数', subject: 'linalg', tier: 'subject',
      pos: [145, 70, -40], pos2d: [0.76, 0.28],
      summary: '前后高度耦合的网状学科：行列式、矩阵秩、向量相关性、方程组解空间与特征值彼此等价互推。',
      formulas: [
        { name: '伴随矩阵恒等式', latex: 'AA^* = A^*A = |A|E', tip: '逆矩阵、伴随秩与特征值证明的高频万能钥匙。' },
        { name: '秩的维度定理', latex: 'r(A) + \\dim(\\ker A) = n', tip: '齐次方程组 $Ax=0$ 基础解系所含向量个数 $= n - r(A)$。' },
        { name: '特征值迹与行列式', latex: '\\sum_{i=1}^n \\lambda_i = \\operatorname{tr}(A),\\quad \\prod_{i=1}^n \\lambda_i = |A|', tip: '线代大题 5 秒验算铁律。' },
      ],
      pitfall: '线代最怕死记孤立结论，一定要把“可逆 $\\Leftrightarrow |A|\\ne 0 \\Leftrightarrow r(A)=n \\Leftrightarrow 0$ 不是特征值”串成一张网。',
    },
    {
      id: 'subj-prob', label: '概率论与数理统计', subject: 'prob', tier: 'subject',
      pos: [10, -145, -25], pos2d: [0.70, 0.78],
      summary: '以高数微积分为计算底座，围绕「事件概率 → 随机变量分布 → 数字特征 → 大数与统计推断」展开。',
      formulas: [
        { name: '全概率公式', latex: 'P(B) = \\sum_{i=1}^n P(A_i)P(B|A_i)', tip: '必须先确认 $\\{A_i\\}$ 构成样本空间的完备划分。' },
        { name: '方差计算公式', latex: 'D(X) = E(X^2) - [E(X)]^2', tip: '几乎所有考研方差计算题都走这条捷径。' },
        { name: '正态标准化', latex: 'Z = \\frac{X - \\mu}{\\sigma} \\sim N(0,1)', tip: '查分布值与求概率的必经一步。' },
      ],
      pitfall: '概率大题常在“连续型求期望漏掉积分限”或“把 $D(2X)$ 错算成 $2D(X)$”上痛失计算分。',
    },

    /* ══════════ 2. 九大核心模块枢纽 ══════════ */
    {
      id: 'mod-limit', label: '函数极限与展开', subject: 'calc', tier: 'module',
      pos: [-195, 110, 95], pos2d: [0.16, 0.22],
      summary: '高数第一关，决定整张卷子的计算手感：核心手段是等价无穷小、洛必达法则与泰勒局部展开。',
      formulas: [
        { name: '常用等价无穷小（x→0）', latex: '\\sin x \\sim \\tan x \\sim \\arcsin x \\sim \\ln(1+x) \\sim e^x-1 \\sim x', tip: '乘除因子可直接换；加减项慎用！' },
        { name: '二阶经典等价', latex: '1 - \\cos x \\sim \\frac{1}{2}x^2,\\quad (1+x)^\\alpha - 1 \\sim \\alpha x', tip: '注意系数 $\\frac{1}{2}$ 与指数 $\\alpha$。' },
        { name: '三阶常用等价', latex: '\\tan x - \\sin x \\sim \\frac{1}{2}x^3,\\quad x - \\sin x \\sim \\frac{1}{6}x^3', tip: '考研选填秒杀利器，大题建议写出泰勒过程。' },
      ],
      pitfall: '加减项一旦抵消到 0，立刻停用一阶等价，升级到泰勒展开！',
    },
    {
      id: 'mod-deriv', label: '导数、微分与中值', subject: 'calc', tier: 'module',
      pos: [-235, 10, -25], pos2d: [0.12, 0.50],
      summary: '涵盖隐函数/参数方程求导、高阶导数及罗尔/拉格朗日/柯西中值定理证明。',
      formulas: [
        { name: '莱布尼茨高阶导数', latex: '(uv)^{(n)} = \\sum_{k=0}^n C_n^k u^{(n-k)} v^{(k)}', tip: '多项式乘以 $e^x/\\sin x$ 求高阶导数专用。' },
        { name: '拉格朗日中值定理', latex: 'f(b)-f(a) = f\'(\\xi)(b-a),\\ \\xi\\in(a,b)', tip: '看到函数值作差 $f(b)-f(a)$ 第一反应就是它。' },
        { name: '参数方程二阶导', latex: '\\frac{d^2y}{dx^2} = \\frac{d}{dt}\\left(\\frac{y\'(t)}{x\'(t)}\\right)\\cdot\\frac{1}{x\'(t)}', tip: '极易漏乘末尾的 $\\frac{1}{x\'(t)}$！' },
      ],
      pitfall: '隐函数求导别忘 $y$ 是 $x$ 的函数，遇到 $y$ 就必须链式乘 $y\'$。',
    },
    {
      id: 'mod-integral', label: '一元与多元积分', subject: 'calc', tier: 'module',
      pos: [-125, -60, 115], pos2d: [0.28, 0.72],
      summary: '涵盖换元积分、分部积分、反常积分敛散性、定积分应用与二重积分换序/极坐标。',
      formulas: [
        { name: '分部积分公式', latex: '\\int u\\,dv = uv - \\int v\\,du', tip: '选 $u$ 牢记口诀「反对幂指三」（LIATE）。' },
        { name: '点火公式（Wallis）', latex: '\\int_0^{\\pi/2}\\sin^n x\\,dx = \\frac{n-1}{n}\\cdot\\frac{n-3}{n-2}\\cdots', tip: '偶次末尾乘 $\\frac{\\pi}{2}$，奇次末尾乘 $1$。' },
        { name: '变限积分求导', latex: '\\frac{d}{dx}\\int_{\\varphi(x)}^{\\psi(x)} f(t)\\,dt = f(\\psi(x))\\psi\'(x) - f(\\varphi(x))\\varphi\'(x)', tip: '被积函数里若含 $x$ 必须先换元提出来！' },
      ],
      pitfall: '不定积分最后必须写 $+C$，定积分换元必须同步换上下限。',
    },
    {
      id: 'mod-seq', label: '数列、方程与级数', subject: 'calc', tier: 'module',
      pos: [-165, -110, -55], pos2d: [0.16, 0.84],
      summary: '单调有界递推数列、微分方程求解、常数项/幂级数收敛域与展开。',
      formulas: [
        { name: '一阶线性微分方程通解', latex: 'y = e^{-\\int P(x)dx}\\left(\\int Q(x)e^{\\int P(x)dx}\\,dx + C\\right)', tip: '背熟正负号位置，先写标准型 $y\'+P(x)y=Q(x)$。' },
        { name: 'p-级数判别基准', latex: '\\sum_{n=1}^\\infty \\frac{1}{n^p}\\ \\text{收敛} \\iff p > 1', tip: '比较判别法的黄金标尺。' },
        { name: '常见幂级数展开', latex: '\\frac{1}{1-x} = \\sum_{n=0}^\\infty x^n,\\quad |x|<1', tip: '求导或逐项积分能衍生出 $\\ln(1+x)$ 与 $\\arctan x$。' },
      ],
      pitfall: '递推数列必须先证明极限存在（单调+有界），再解不动点方程！',
    },
    {
      id: 'mod-matrix', label: '行列式与矩阵变换', subject: 'linalg', tier: 'module',
      pos: [120, 140, 20], pos2d: [0.64, 0.14],
      summary: '初等行变换是线代第一引擎：求秩、求逆、解方程组全靠行最简形。',
      formulas: [
        { name: '分块矩阵求逆', latex: '\\begin{pmatrix}A & O \\\\ O & B\\end{pmatrix}^{-1} = \\begin{pmatrix}A^{-1} & O \\\\ O & B^{-1}\\end{pmatrix}', tip: '副对角分块求逆要调换 $A^{-1}$ 与 $B^{-1}$ 位置！' },
        { name: '克拉默法则', latex: 'x_j = \\frac{D_j}{D}\\quad (D = |A| \\neq 0)', tip: '适合理论判断唯一解，高阶数值计算仍用行变换。' },
        { name: '秩的乘法不等式', latex: 'r(AB) \\le \\min(r(A), r(B))', tip: '“越乘秩越小”，乘以可逆矩阵秩不变。' },
      ],
      pitfall: '用 $[A\\mid E]\\to[E\\mid A^{-1}]$ 求逆时只能做行变换，严禁混用列变换。',
    },
    {
      id: 'mod-vec-eq', label: '向量组与线性方程组', subject: 'linalg', tier: 'module',
      pos: [220, 65, 30], pos2d: [0.88, 0.26],
      summary: '线性相关性、极大无关组、基础解系与非齐次方程组通解结构。',
      formulas: [
        { name: '非齐次通解结构', latex: 'x = \\eta^* + k_1\\xi_1 + \\cdots + k_{n-r}\\xi_{n-r}', tip: '特解 + 对应齐次方程组的基础解系。' },
        { name: '解的存在性判定', latex: 'Ax=b\\ \\text{有解} \\iff r(A) = r(A\\mid b)', tip: '唯一解要求 $r(A)=r(A\\mid b)=n$。' },
      ],
      pitfall: '记住：非齐次方程组两个解的差，一定是对应齐次方程组的解。',
    },
    {
      id: 'mod-eigen', label: '特征值、相似与二次型', subject: 'linalg', tier: 'module',
      pos: [185, -15, -95], pos2d: [0.82, 0.46],
      summary: '考研线代压轴大题核心区：特征值/特征向量、相似对角化、实对称阵正交变换化标准形。',
      formulas: [
        { name: '特征方程', latex: '|\\lambda E - A| = 0', tip: '优先提取公因式化简行列式，不要硬展开成三次多项式。' },
        { name: '实对称阵正交对角化', latex: 'Q^T A Q = Q^{-1} A Q = \\Lambda', tip: '不同特征值的特征向量天然正交，重特征值需施密特正交化并单位化。' },
        { name: '正定二次型充要条件', latex: 'A\\ \\text{正定} \\iff \\text{全部特征值 } \\lambda_i > 0 \\iff \\text{各阶顺序主子式 } \\Delta_k > 0', tip: '选择填空和证明题双高频考点。' },
      ],
      pitfall: '用正交矩阵 $Q$ 化标准形时，最后一步最常漏掉“单位化”！',
    },
    {
      id: 'mod-prob-base', label: '随机事件与概率分布', subject: 'prob', tier: 'module',
      pos: [-55, -185, 35], pos2d: [0.54, 0.86],
      summary: '古典概型、条件概率、全概率/贝叶斯公式以及离散/连续常见分布族。',
      formulas: [
        { name: '贝叶斯公式', latex: 'P(A_i|B) = \\frac{P(A_i)P(B|A_i)}{\\sum_j P(A_j)P(B|A_j)}', tip: '由果推因，先验概率与似然相乘再归一化。' },
        { name: '泊松分布', latex: 'P(X=k) = \\frac{\\lambda^k}{k!}e^{-\\lambda},\\quad E(X)=D(X)=\\lambda', tip: '稀有事件计数模型，期望与方差相等。' },
        { name: '指数分布无记忆性', latex: 'P(X > s+t \\mid X > s) = P(X > t)', tip: '密度 $f(x)=\\lambda e^{-\\lambda x}\\ (x>0)$，$E(X)=1/\\lambda$。' },
      ],
      pitfall: '区分独立（$P(AB)=P(A)P(B)$）与互斥（$P(AB)=0$）：两个正概率事件互斥一定不独立！',
    },
    {
      id: 'mod-prob-stat', label: '数字特征与极限定理', subject: 'prob', tier: 'module',
      pos: [105, -175, -55], pos2d: [0.84, 0.84],
      summary: '期望、方差、协方差、相关系数、切比雪夫不等式、大数定律、中心极限定理与参数估计。',
      formulas: [
        { name: '协方差与相关系数', latex: '\\operatorname{Cov}(X,Y)=E(XY)-E(X)E(Y),\\quad \\rho_{XY}=\\frac{\\operatorname{Cov}(X,Y)}{\\sqrt{D(X)}\\sqrt{D(Y)}}', tip: '独立必不相关（$\\rho=0$），反之一般不成立（二维正态除外）。' },
        { name: '切比雪夫不等式', latex: 'P(|X-E(X)|\\ge \\varepsilon) \\le \\frac{D(X)}{\\varepsilon^2}', tip: '不知道具体分布只知道期望方差时的保底估计。' },
        { name: '中心极限定理', latex: '\\frac{\\sum_{i=1}^n X_i - n\\mu}{\\sqrt{n}\\sigma} \\xrightarrow{d} N(0,1)', tip: '大量独立同分布之和近似服从正态分布。' },
      ],
      pitfall: '记清 $D(X\\pm Y) = D(X) + D(Y) \\pm 2\\operatorname{Cov}(X,Y)$，减号时方差仍相加！',
    },

    /* ══════════ 3. 11 个教授审校母题 SOP 亮星（直连 sopId） ══════════ */
    {
      id: 'sop-calc-lim-taylor', sopId: 'calc-lim-taylor', label: '泰勒展开求极限', subject: 'calc', tier: 'sop',
      pos: [-160, 175, 130], pos2d: [0.10, 0.08],
      summary: '加减抵消型 $0/0$ 极限的终极解法：按分母阶数精准展至同阶 + 皮亚诺余项。',
      formulas: [
        { name: 'sin x 三阶麦克劳林', latex: '\\sin x = x - \\frac{x^3}{6} + o(x^3)', tip: '遇到 $\\sin x - x$ 必展至 3 阶。' },
        { name: 'cos x 二/四阶展开', latex: '\\cos x = 1 - \\frac{x^2}{2!} + \\frac{x^4}{4!} + o(x^4)', tip: '按分母次数决定展到第几项。' },
        { name: 'e^x 与 ln(1+x) 展开', latex: 'e^x = 1+x+\\frac{x^2}{2!}+\\frac{x^3}{3!}+o(x^3),\\quad \\ln(1+x)=x-\\frac{x^2}{2}+\\frac{x^3}{3}+o(x^3)', tip: '背熟这 4 条展开式可覆盖 90% 极限压轴题。' },
      ],
      pitfall: '上下同阶原则：分母是 $x^3$ 就展到 $o(x^3)$，展低了归零报错，展高了白算。',
    },
    {
      id: 'sop-calc-1inf-power', sopId: 'calc-1inf-power', label: '1 的无穷次方型', subject: 'calc', tier: 'sop',
      pos: [-250, 150, 110], pos2d: [0.05, 0.16],
      summary: '幂指函数 $u(x)^{v(x)}$ 遇到 $1^\\infty$ 未定式：先取对数化乘积，算完务必指数还原 $e^A$。',
      formulas: [
        { name: '幂指对数恒等变形', latex: 'u(x)^{v(x)} = e^{v(x)\\ln u(x)}', tip: '把 $1^\\infty$ 统一转化为 $0\\cdot\\infty$ 或 $0/0$ 型。' },
        { name: '三步速算公式', latex: '\\lim u(x)^{v(x)} = e^{\\lim [u(x)-1]\\cdot v(x)}', tip: '仅在 $u(x)\\to 1$ 且 $v(x)\\to\\infty$ 时成立，大题建议写取对数完整过程。' },
      ],
      pitfall: '最常见丢分：算出 $\\ln y\\to 2$ 就交卷，忘了最后写 $e^2$。',
    },
    {
      id: 'sop-calc-equiv-tan-sin', sopId: 'calc-equiv-tan-sin', label: 'tan 减 sin 型极限', subject: 'calc', tier: 'sop',
      pos: [-215, 165, 35], pos2d: [0.22, 0.08],
      summary: '切忌加减直接替换！先拆 $\\tan x = \\frac{\\sin x}{\\cos x}$ 提取公因式化成乘积再等价。',
      formulas: [
        { name: '提公因式恒等变形', latex: '\\tan x - \\sin x = \\frac{\\sin x(1-\\cos x)}{\\cos x}', tip: '加减变乘除，就能安全使用等价无穷小。' },
        { name: '核心等价结果', latex: '\\tan x - \\sin x \\sim \\frac{1}{2}x^3\\quad (x\\to 0)', tip: '若内层是 $2x$，别忘三次方系数 $(2x)^3=8x^3$。' },
      ],
      pitfall: '绝对不能把分子写成 $\\tan x - \\sin x \\sim x - x = 0$。',
    },
    {
      id: 'sop-calc-lim-lhopital', sopId: 'calc-lim-lhopital', label: '洛必达法则求极限', subject: 'calc', tier: 'sop',
      pos: [-130, 125, 155], pos2d: [0.28, 0.22],
      summary: '先验 $0/0$ 或 $\\infty/\\infty$ 未定式，再分子分母各自求导，每步化简非零因子。',
      formulas: [
        { name: '洛必达核心公式', latex: '\\lim \\frac{f(x)}{g(x)} = \\lim \\frac{f\'(x)}{g\'(x)}', tip: '要求右侧极限存在（或为 $\\infty$），否则不能反推原极限不存在。' },
      ],
      pitfall: '非未定式强用洛必达必然算错；能先约分或提非零极限因子就先提出来。',
    },
    {
      id: 'sop-calc-implicit-diff', sopId: 'calc-implicit-diff', label: '隐函数求导', subject: 'calc', tier: 'sop',
      pos: [-285, 55, -5], pos2d: [0.05, 0.42],
      summary: '把 $y$ 明确视作 $y(x)$，方程两边同时对 $x$ 求导，再解出 $\\frac{dy}{dx}$。',
      formulas: [
        { name: '偏导公式法（二元）', latex: 'F(x,y)=0 \\implies \\frac{dy}{dx} = -\\frac{F_x}{F_y}\\quad (F_y\\neq 0)', tip: '别忘了公式最前面的负号！' },
        { name: '典型圆切线斜率', latex: 'x^2+y^2=R^2 \\implies \\frac{dy}{dx} = -\\frac{x}{y}', tip: '几何验证：切线与半径向量 $(x,y)$ 垂直。' },
      ],
      pitfall: '对 $xy$ 求导必须用乘法法则 $y + x y\'$，绝不能把 $y$ 当常数。',
    },
    {
      id: 'sop-calc-parts', sopId: 'calc-parts', label: '分部积分法', subject: 'calc', tier: 'sop',
      pos: [-120, -25, 175], pos2d: [0.22, 0.64],
      summary: '用 LIATE 优先级精准选定 $u$ 与 $dv$，让新积分比原积分严格更简单，最后求导回代验算。',
      formulas: [
        { name: '表格法分部积分', latex: '\\int u v^{(n)}dx = uv^{(n-1)} - u\'v^{(n-2)} + \\cdots', tip: '多项式乘 $e^x/\\sin x/\\cos x$ 时用表格法快一倍且不易错号。' },
        { name: '经典对数分部', latex: '\\int x\\ln x\\,dx = \\frac{x^2}{2}\\ln x - \\frac{x^2}{4} + C', tip: '求导验算是最稳的兜底习惯。' },
      ],
      pitfall: '选反 $u$ 和 $dv$ 会让积分次数越积越高；套公式漏减号是第二大丢分点。',
    },
    {
      id: 'sop-calc-seq-monotone', sopId: 'calc-seq-monotone', label: '单调有界求递推极限', subject: 'calc', tier: 'sop',
      pos: [-215, -135, -20], pos2d: [0.07, 0.80],
      summary: '“草稿先猜极限 → 归纳证有界 → 作差/作商证单调 → 下结论求解”标准四步证明模板。',
      formulas: [
        { name: '单调有界准则', latex: 'x_n \\le x_{n+1} \\le M \\implies \\lim_{n\\to\\infty} x_n = A\\ \\text{存在}', tip: '单调递增有上界，或单调递减有下界。' },
        { name: '递推不动点方程', latex: 'x_{n+1}=f(x_n)\\ \\text{且 } f \\text{ 连续} \\implies A = f(A)', tip: '解出多个根时必须按数列符号/范围舍去伪根。' },
      ],
      pitfall: '考场大题不证收敛直接令两边趋于 $A$ 会被扣掉一半以上步骤分。',
    },
    {
      id: 'sop-linalg-inverse', sopId: 'linalg-inverse', label: '初等变换求逆', subject: 'linalg', tier: 'sop',
      pos: [85, 195, 55], pos2d: [0.56, 0.06],
      summary: '构造增广阵 $[A\\mid E]$，纯初等行变换化为 $[E\\mid A^{-1}]$，最后回乘验证 $AA^{-1}=E$。',
      formulas: [
        { name: '增广行变换法', latex: '[A \\mid E] \\xrightarrow{\\text{初等行变换}} [E \\mid A^{-1}]', tip: '若左半边出现全零行，说明 $A$ 不可逆。' },
        { name: '二阶速算公式', latex: '\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}^{-1}=\\frac{1}{ad-bc}\\begin{pmatrix}d&-b\\\\-c&a\\end{pmatrix}', tip: '口诀：主对角互换，副对角变号，再除以行列式。' },
      ],
      pitfall: '严禁行变换与列变换混用！',
    },
    {
      id: 'sop-linalg-eigen', sopId: 'linalg-eigen', label: '特征值计算', subject: 'linalg', tier: 'sop',
      pos: [240, -5, -135], pos2d: [0.90, 0.42],
      summary: '解 $|\\lambda E-A|=0$ 得特征值，代入 $(\\lambda_i E-A)x=0$ 求基础解系，并用迹与行列式双重校验。',
      formulas: [
        { name: '定义式', latex: 'A\\xi = \\lambda\\xi\\quad (\\xi\\neq 0)', tip: '特征向量必须是非零向量！' },
        { name: '相似矩阵不变量', latex: 'A\\sim B \\implies |A|=|B|,\\ \\operatorname{tr}(A)=\\operatorname{tr}(B),\\ \\lambda(A)=\\lambda(B)', tip: '选填题快速排除选项的利器。' },
      ],
      pitfall: '非对角矩阵不能直接把主对角线元素当特征值（只有三角阵/对角阵可以）。',
    },
    {
      id: 'sop-prob-bayes', sopId: 'prob-bayes', label: '全概率与贝叶斯', subject: 'prob', tier: 'sop',
      pos: [-105, -205, 75], pos2d: [0.46, 0.92],
      summary: '先找完备划分事件，用全概率算总发生率（分母），再用贝叶斯倒推后验原因概率。',
      formulas: [
        { name: '乘法公式', latex: 'P(AB) = P(A)P(B|A) = P(B)P(A|B)', tip: '条件概率与联立事件转化的基本桥梁。' },
        { name: '贝叶斯逆概率', latex: 'P(A|B) = \\frac{P(A)P(B|A)}{P(A)P(B|A) + P(\\bar A)P(B|\\bar A)}', tip: '警惕基础率谬误：先验极低时，阳性也未必高概率患病。' },
      ],
      pitfall: '切勿把 $P(B|A)$ 与 $P(A|B)$ 搞混，也不要漏掉分母里的假阳性分支。',
    },
    {
      id: 'sop-prob-expectation', sopId: 'prob-expectation', label: '期望与方差', subject: 'prob', tier: 'sop',
      pos: [70, -215, -15], pos2d: [0.76, 0.92],
      summary: '先分清离散（求和）与连续（积分），算 $E(X)$ 和 $E(X^2)$，再由 $D(X)=E(X^2)-[E(X)]^2$ 得出方差并查非负性。',
      formulas: [
        { name: '连续型期望与二阶矩', latex: 'E(X)=\\int_{-\\infty}^{+\\infty} x f(x)\\,dx,\\quad E(X^2)=\\int_{-\\infty}^{+\\infty} x^2 f(x)\\,dx', tip: '代入密度非零区间计算，本质是高数定积分。' },
        { name: '线性变换性质', latex: 'E(aX+b)=aE(X)+b,\\quad D(aX+b)=a^2 D(X)', tip: '常数提进方差必须平方！' },
      ],
      pitfall: '算出 $D(X)<0$ 立刻复查——方差永远非负，这是最直接的报错警报。',
    },

    /* ══════════ 4. 16 个考纲高频延伸考点节点（含一键 SymPy 试算题） ══════════ */
    {
      id: 'ext-mvt', label: '中值定理证明', subject: 'calc', tier: 'topic',
      pos: [-295, -20, -65], pos2d: [0.04, 0.56],
      summary: '罗尔、拉格朗日、柯西与泰勒中值定理的辅助函数构造套路。',
      sampleSolve: 'lim(x→0) (e^(2x) - 1 - 2x)/x^2',
      formulas: [
        { name: '罗尔辅助函数还原法', latex: 'f\'(x)+g\'(x)f(x)=0 \\implies F(x)=f(x)e^{g(x)}', tip: '微分方程积分因子法秒构辅助函数。' },
        { name: '柯西中值定理', latex: '\\frac{f(b)-f(a)}{g(b)-g(a)} = \\frac{f\'(\\xi)}{g\'(\\xi)}', tip: '看到两个函数同时出现且无特定端点关联时优先想柯西。' },
      ],
      pitfall: '闭区间连续、开区间可导的前提条件在大题开头必须写全。',
    },
    {
      id: 'ext-extrema', label: '单调性、极值与拐点', subject: 'calc', tier: 'topic',
      pos: [-270, 50, -90], pos2d: [0.16, 0.42],
      summary: '一阶导判单调极值，二阶导判凹凸拐点，渐近线（水平/铅直/斜渐近线）完整作图。',
      sampleSolve: '求 x^3 - 3x^2 的导数',
      formulas: [
        { name: '斜渐近线公式', latex: 'k = \\lim_{x\\to\\infty}\\frac{f(x)}{x},\\quad b = \\lim_{x\\to\\infty}[f(x)-kx]', tip: '需分别考察 $x\\to +\\infty$ 与 $x\\to -\\infty$。' },
        { name: '极值第二充分条件', latex: 'f\'(x_0)=0,\\ f\'\'(x_0)>0 \\implies x_0\\ \\text{为极小值点}', tip: '若 $f\'\'(x_0)=0$ 则失效，改用第一充分条件或高阶导。' },
      ],
      pitfall: '驻点不一定是极值点（如 $y=x^3$ 在 $x=0$）；不可导点也可能是极值点（如 $y=|x|$）。',
    },
    {
      id: 'ext-improper', label: '反常积分与敛散性', subject: 'calc', tier: 'topic',
      pos: [-165, -90, 165], pos2d: [0.34, 0.78],
      summary: '无穷区间反常积分与无界函数瑕积分的计算和比较判别法。',
      sampleSolve: '∫_0^1 x^2 dx',
      formulas: [
        { name: '无穷区间 p-积分', latex: '\\int_1^{+\\infty}\\frac{1}{x^p}\\,dx\\ \\text{收敛} \\iff p > 1', tip: '大指数收敛（尾巴压得够快）。' },
        { name: '瑕积分 p-准则', latex: '\\int_0^1\\frac{1}{x^p}\\,dx\\ \\text{收敛} \\iff p < 1', tip: '小指数收敛（奇点爆得够慢），与无穷区间正好相反！' },
      ],
      pitfall: '被积函数在积分区间内部有瑕点（如 $\\int_{-1}^1 \\frac{1}{x^2}dx$）绝不能直接套牛顿-莱布尼茨！',
    },
    {
      id: 'ext-double-int', label: '二重积分与极坐标', subject: 'calc', tier: 'topic',
      pos: [-65, -95, 145], pos2d: [0.36, 0.66],
      summary: '直角坐标交换积分次序、轮换对称性、奇偶对称性与极坐标面积元 $r\\,dr\\,d\\theta$。',
      sampleSolve: '∫_0^1 2*x^2 dx',
      formulas: [
        { name: '极坐标变换', latex: '\\iint_D f(x,y)\\,dxdy = \\iint_D f(r\\cos\\theta, r\\sin\\theta)\\,r\\,dr\\,d\\theta', tip: '看到 $x^2+y^2$ 或圆域/扇形域立刻切极坐标，千万别漏雅可比因子 $r$！' },
        { name: '轮换对称性', latex: 'D\\ \\text{关于 } y=x \\text{ 对称} \\implies \\iint_D f(x,y)\\,d\\sigma = \\iint_D f(y,x)\\,d\\sigma', tip: '配合两式相加常常瞬间化简被积函数。' },
      ],
      pitfall: '极坐标面积元漏乘 $r$ 是多元积分头号杀手。',
    },
    {
      id: 'ext-ode', label: '常微分方程', subject: 'calc', tier: 'topic',
      pos: [-130, -155, -95], pos2d: [0.24, 0.90],
      summary: '可分离变量、齐次方程、一阶线性、二阶常系数齐次与非齐次特解设法。',
      sampleSolve: '求 e^(2x)*sin(x) 的导数',
      formulas: [
        { name: '二阶常系数特征方程', latex: 'r^2 + pr + q = 0', tip: '两实根 $C_1e^{r_1x}+C_2e^{r_2x}$；重根 $(C_1+C_2x)e^{rx}$；共轭复根 $e^{\\alpha x}(C_1\\cos\\beta x+C_2\\sin\\beta x)$。' },
        { name: '非齐次特解待定', latex: 'y^* = x^k Q_m(x) e^{\\lambda x}', tip: '$k$ 为 $\\lambda$ 作为特征根的重数（0、1 或 2）。' },
      ],
      pitfall: '设非齐次特解时忘记检查 $\\lambda$ 是否是特征根，导致漏乘 $x^k$。',
    },
    {
      id: 'ext-series', label: '无穷级数与幂级数', subject: 'calc', tier: 'topic',
      pos: [-225, -155, -105], pos2d: [0.12, 0.92],
      summary: '正项级数比值/根值法、交错莱布尼茨、幂级数收敛半径及和函数求法（数一/数三重点）。',
      sampleSolve: 'lim(x→0) (ln(1+x)-x)/x^2',
      formulas: [
        { name: '收敛半径公式', latex: 'R = \\lim_{n\\to\\infty}\\left|\\frac{a_n}{a_{n+1}}\\right|', tip: '端点 $x=\\pm R$ 必须单独代入判别敛散性！' },
        { name: '阿贝尔与逐项求导/积分', latex: 'S(x)=\\sum a_n x^n \\implies S\'(x)=\\sum n a_n x^{n-1}', tip: '求幂级数和函数常用「先导后积」或「先积后导」。' },
      ],
      pitfall: '求收敛域时漏查两个端点的敛散性，必扣 2~3 分。',
    },
    {
      id: 'ext-det', label: '行列式计算技巧', subject: 'linalg', tier: 'topic',
      pos: [145, 200, -15], pos2d: [0.72, 0.06],
      summary: '爪形、三对角、范德蒙德行列式以及按行按列展开与加边法。',
      sampleSolve: '求矩阵 [[2,1],[1,2]] 特征值',
      formulas: [
        { name: '范德蒙德行列式', latex: 'V(x_1,\\dots,x_n) = \\prod_{1\\le i < j \\le n}(x_j - x_i)', tip: '注意下标是大减小的所有两两之差连乘。' },
        { name: '拉普拉斯分块展开', latex: '\\begin{vmatrix}A & C \\\\ O & B\\end{vmatrix} = |A|\\cdot|B|,\\quad \\begin{vmatrix}O & A_m \\\\ B_n & C\\end{vmatrix} = (-1)^{mn}|A|\\cdot|B|', tip: '副对角分块行列式别忘符号 $(-1)^{mn}$！' },
      ],
      pitfall: '提取矩阵公因子 $k$ 出行列式时是 $k^n |A|$（$n$ 为阶数），不是 $k|A|$！',
    },
    {
      id: 'ext-rank', label: '矩阵秩与初等矩阵', subject: 'linalg', tier: 'topic',
      pos: [170, 145, 75], pos2d: [0.76, 0.16],
      summary: '“左行右列”初等矩阵规律、秩的四大核心不等式与等价标准形。',
      sampleSolve: '求矩阵 [[1,2],[3,4]] 逆矩阵',
      formulas: [
        { name: '西尔维斯特秩不等式', latex: 'r(A)+r(B)-n \\le r(AB) \\le \\min(r(A),r(B))', tip: '当 $AB=O$ 时立刻推得 $r(A)+r(B)\\le n$，证明题高频！' },
        { name: '伴随矩阵的秩', latex: 'r(A^*)=\\begin{cases}n,&r(A)=n\\\\1,&r(A)=n-1\\\\0,&r(A)<n-1\\end{cases}', tip: '选填必考的阶梯跳跃规律。' },
      ],
      pitfall: '牢记“左行右列”：对 $A$ 左乘初等阵 = 行变换，右乘初等阵 = 列变换。',
    },
    {
      id: 'ext-vec-indep', label: '向量线性相关性', subject: 'linalg', tier: 'topic',
      pos: [275, 115, 50], pos2d: [0.94, 0.18],
      summary: '线性无关/相关判定、向量组等价与矩阵秩的转化。',
      sampleSolve: '求矩阵 [[1,2,0],[0,1,3],[0,0,1]] 逆矩阵',
      formulas: [
        { name: '相关性与秩等价', latex: '\\alpha_1,\\dots,\\alpha_s\\ \\text{线性无关} \\iff r(\\alpha_1,\\dots,\\alpha_s) = s', tip: '个多于维（$s>n$）必线性相关。' },
        { name: '向量组等价条件', latex: '(\\text{I})\\cong(\\text{II}) \\iff r(\\text{I})=r(\\text{II})=r(\\text{I},\\text{II})', tip: '仅秩相等不足以推导出向量组等价！' },
      ],
      pitfall: '“整体无关推部分无关，部分相关推整体相关”——别把因果方向记反了。',
    },
    {
      id: 'ext-lin-sys', label: '方程组通解与同解', subject: 'linalg', tier: 'topic',
      pos: [280, 30, 65], pos2d: [0.94, 0.34],
      summary: '含参线性方程组分类讨论、公共解与同解判定。',
      sampleSolve: '求矩阵 [[2,1],[1,2]] 特征值',
      formulas: [
        { name: '同解充要条件', latex: 'Ax=0 \\text{ 与 } Bx=0 \\text{ 同解} \\iff r(A)=r(B)=r\\begin{pmatrix}A\\\\B\\end{pmatrix}', tip: '求公共解直接联立 $\\begin{pmatrix}A\\\\B\\end{pmatrix}x=0$。' },
      ],
      pitfall: '含参方程组化阶梯形时，除以含参数的项之前必须先分类讨论它是否为 0！',
    },
    {
      id: 'ext-diag', label: '相似对角化判定', subject: 'linalg', tier: 'topic',
      pos: [245, -75, -70], pos2d: [0.92, 0.56],
      summary: '判定矩阵能否相似对角化、求可逆阵 $P$ 使 $P^{-1}AP=\\Lambda$ 及高次幂 $A^n$ 计算。',
      sampleSolve: '求矩阵 [[2,0,0],[0,3,1],[0,1,3]] 特征值',
      formulas: [
        { name: '相似对角化充要条件', latex: 'A\\sim\\Lambda \\iff \\text{每个 } k \\text{ 重特征值恰有 } k \\text{ 个无关特征向量}', tip: '即对每个 $\\lambda_i$ 都有 $n - r(\\lambda_i E - A) = k_i$。' },
        { name: '矩阵高次幂计算', latex: 'A = P\\Lambda P^{-1} \\implies A^n = P\\Lambda^n P^{-1}', tip: '计算 $A^{100}$ 的标准杀手锏。' },
      ],
      pitfall: '实对称阵一定可以相似对角化，但普通矩阵有重特征值时必须检查几何重数！',
    },
    {
      id: 'ext-quad', label: '实对称阵与二次型', subject: 'linalg', tier: 'topic',
      pos: [175, -80, -145], pos2d: [0.80, 0.60],
      summary: '正交变换与配方法化二次型为标准形、惯性定理、合同判定与正定性。',
      sampleSolve: '求矩阵 [[2,1],[1,2]] 特征值',
      formulas: [
        { name: '合同与惯性指数', latex: 'A \\simeq B \\iff \\text{正负惯性指数 } (p,q) \\text{ 完全相同}', tip: '相似必合同（对实对称阵），合同未必相似。' },
        { name: '正交变换化标准形', latex: 'x = Qy \\implies f = \\lambda_1 y_1^2 + \\cdots + \\lambda_n y_n^2', tip: '标准形系数就是矩阵 $A$ 的全部特征值。' },
      ],
      pitfall: '把二次型写成矩阵 $A$ 时，交叉项 $2a_{ij}x_ix_j$ 的系数必须除以 2 放到对称位置！',
    },
    {
      id: 'ext-dist', label: '常见概率分布族', subject: 'prob', tier: 'topic',
      pos: [-55, -235, -20], pos2d: [0.58, 0.94],
      summary: '0-1、二项、泊松、几何、均匀、指数、正态分布的密度/分布律与期望方差速查。',
      sampleSolve: '∫_0^1 2*x^2 dx',
      formulas: [
        { name: '二项分布 B(n,p)', latex: 'E(X)=np,\\quad D(X)=np(1-p)', tip: '$n$ 次独立伯努利试验成功次数。' },
        { name: '均匀分布 U(a,b)', latex: 'E(X)=\\frac{a+b}{2},\\quad D(X)=\\frac{(b-a)^2}{12}', tip: '牢记分母是 12！' },
        { name: '正态分布 N(μ,σ²)', latex: 'f(x)=\\frac{1}{\\sqrt{2\\pi}\\sigma}e^{-\\frac{(x-\\mu)^2}{2\\sigma^2}}', tip: '注意记号 $N(\\mu,\\sigma^2)$ 里第二个参数是方差 $\\sigma^2$ 不是标准差。' },
      ],
      pitfall: '做正态题务必看清题目给的是 $\\sigma$ 还是 $\\sigma^2$！',
    },
    {
      id: 'ext-2d-rv', label: '二维随机变量分布', subject: 'prob', tier: 'topic',
      pos: [-15, -165, 95], pos2d: [0.46, 0.78],
      summary: '联合密度、边缘密度、条件密度、独立性判断以及 $Z=X+Y$ 卷积公式。',
      sampleSolve: '∫_0^1 x*(1-x) dx',
      formulas: [
        { name: '边缘概率密度', latex: 'f_X(x)=\\int_{-\\infty}^{+\\infty} f(x,y)\\,dy', tip: '求 $X$ 的边缘密度就把 $y$ 积掉，注意画图定积分上下限。' },
        { name: '和的分布卷积公式', latex: 'f_{X+Y}(z)=\\int_{-\\infty}^{+\\infty} f(x, z-x)\\,dx', tip: '若独立且正态，$X+Y\\sim N(\\mu_1+\\mu_2, \\sigma_1^2+\\sigma_2^2)$。' },
      ],
      pitfall: '二维均匀分布的边缘分布不一定还是均匀分布（要看区域边界是不是矩形）。',
    },
    {
      id: 'ext-cov', label: '协方差与相关系数', subject: 'prob', tier: 'topic',
      pos: [155, -205, -20], pos2d: [0.88, 0.92],
      summary: '刻画两个随机变量的线性关联程度，与独立性辨析及方差展开核心应用。',
      sampleSolve: '∫_0^1 x^2*2*x dx',
      formulas: [
        { name: '协方差双线性性质', latex: '\\operatorname{Cov}(aX+b, cY+d) = ac\\operatorname{Cov}(X,Y)', tip: '平移常数对协方差无任何影响。' },
        { name: '相关系数界', latex: '|\\rho_{XY}|\\le 1,\\quad |\\rho_{XY}|=1 \\iff P(Y=aX+b)=1', tip: '仅衡量“线性”相关，二次关系 $Y=X^2$ 可能相关系数为 0。' },
      ],
      pitfall: '不相关（$\\rho=0$）一般推不出独立！只有二维正态分布时两者等价。',
    },
    {
      id: 'ext-stat', label: '大数定律与点估计', subject: 'prob', tier: 'topic',
      pos: [160, -150, -110], pos2d: [0.94, 0.76],
      summary: '三大抽样分布（$\\chi^2, t, F$）、矩估计、最大似然估计（MLE）与无偏性评估。',
      sampleSolve: '求 ln(x) - x 的导数',
      formulas: [
        { name: '样本方差自由度', latex: 'S^2 = \\frac{1}{n-1}\\sum_{i=1}^n (X_i - \\bar X)^2,\\quad E(S^2)=\\sigma^2', tip: '分母是 $n-1$ 才满足无偏性；$\\frac{(n-1)S^2}{\\sigma^2}\\sim\\chi^2(n-1)$。' },
        { name: '最大似然估计三步', latex: 'L(\\theta)=\\prod f(x_i;\\theta) \\to \\ln L(\\theta) \\to \\frac{d\\ln L}{d\\theta}=0', tip: '若导数恒不为 0（如均匀分布边界），直接在端点取最值！' },
      ],
      pitfall: '正态总体抽样分布中，未知 $\\sigma^2$ 时用 $S$ 替代得到 $t(n-1)$ 分布而非标准正态。',
    },
  ];

  /**
   * 3 类教研语义连线：
   *   - hierarchy：学科 → 模块 → 考点/母题所属星轨
   *   - prereq：前置知识依赖（实线箭头逻辑：通了 from 才稳过 to）
   *   - cross：同题多解交叉验证 / 跨学科知识桥梁（亮色虚线弧）
   */
  const GRAPH_EDGES = [
    // ── 学科 → 模块 ──
    { from: 'subj-calc', to: 'mod-limit', kind: 'hierarchy' },
    { from: 'subj-calc', to: 'mod-deriv', kind: 'hierarchy' },
    { from: 'subj-calc', to: 'mod-integral', kind: 'hierarchy' },
    { from: 'subj-calc', to: 'mod-seq', kind: 'hierarchy' },
    { from: 'subj-linalg', to: 'mod-matrix', kind: 'hierarchy' },
    { from: 'subj-linalg', to: 'mod-vec-eq', kind: 'hierarchy' },
    { from: 'subj-linalg', to: 'mod-eigen', kind: 'hierarchy' },
    { from: 'subj-prob', to: 'mod-prob-base', kind: 'hierarchy' },
    { from: 'subj-prob', to: 'mod-prob-stat', kind: 'hierarchy' },

    // ── 模块 → 11 条审校母题 SOP ──
    { from: 'mod-limit', to: 'sop-calc-lim-taylor', kind: 'hierarchy' },
    { from: 'mod-limit', to: 'sop-calc-1inf-power', kind: 'hierarchy' },
    { from: 'mod-limit', to: 'sop-calc-equiv-tan-sin', kind: 'hierarchy' },
    { from: 'mod-limit', to: 'sop-calc-lim-lhopital', kind: 'hierarchy' },
    { from: 'mod-deriv', to: 'sop-calc-implicit-diff', kind: 'hierarchy' },
    { from: 'mod-integral', to: 'sop-calc-parts', kind: 'hierarchy' },
    { from: 'mod-seq', to: 'sop-calc-seq-monotone', kind: 'hierarchy' },
    { from: 'mod-matrix', to: 'sop-linalg-inverse', kind: 'hierarchy' },
    { from: 'mod-eigen', to: 'sop-linalg-eigen', kind: 'hierarchy' },
    { from: 'mod-prob-base', to: 'sop-prob-bayes', kind: 'hierarchy' },
    { from: 'mod-prob-stat', to: 'sop-prob-expectation', kind: 'hierarchy' },

    // ── 模块 → 16 个高频延伸节点 ──
    { from: 'mod-deriv', to: 'ext-mvt', kind: 'hierarchy' },
    { from: 'mod-deriv', to: 'ext-extrema', kind: 'hierarchy' },
    { from: 'mod-integral', to: 'ext-improper', kind: 'hierarchy' },
    { from: 'mod-integral', to: 'ext-double-int', kind: 'hierarchy' },
    { from: 'mod-seq', to: 'ext-ode', kind: 'hierarchy' },
    { from: 'mod-seq', to: 'ext-series', kind: 'hierarchy' },
    { from: 'mod-matrix', to: 'ext-det', kind: 'hierarchy' },
    { from: 'mod-matrix', to: 'ext-rank', kind: 'hierarchy' },
    { from: 'mod-vec-eq', to: 'ext-vec-indep', kind: 'hierarchy' },
    { from: 'mod-vec-eq', to: 'ext-lin-sys', kind: 'hierarchy' },
    { from: 'mod-eigen', to: 'ext-diag', kind: 'hierarchy' },
    { from: 'mod-eigen', to: 'ext-quad', kind: 'hierarchy' },
    { from: 'mod-prob-base', to: 'ext-dist', kind: 'hierarchy' },
    { from: 'mod-prob-base', to: 'ext-2d-rv', kind: 'hierarchy' },
    { from: 'mod-prob-stat', to: 'ext-cov', kind: 'hierarchy' },
    { from: 'mod-prob-stat', to: 'ext-stat', kind: 'hierarchy' },

    // ── 前置依赖线（prereq） ──
    { from: 'sop-calc-equiv-tan-sin', to: 'sop-calc-lim-taylor', kind: 'prereq', note: '一阶等价抵消后升级泰勒展开' },
    { from: 'sop-calc-lim-lhopital', to: 'ext-mvt', kind: 'prereq', note: '洛必达底层源自柯西中值定理' },
    { from: 'sop-calc-lim-taylor', to: 'ext-series', kind: 'prereq', note: '局部泰勒展开推广为全局幂级数' },
    { from: 'sop-calc-parts', to: 'ext-ode', kind: 'prereq', note: '一阶线性微分方程求解依赖积分技巧' },
    { from: 'sop-calc-parts', to: 'ext-improper', kind: 'prereq', note: '反常积分求值常配合分部积分' },
    { from: 'ext-det', to: 'sop-linalg-inverse', kind: 'prereq', note: '可逆前提 |A|≠0' },
    { from: 'ext-rank', to: 'ext-vec-indep', kind: 'prereq', note: '秩是线性相关性与方程组的统一枢纽' },
    { from: 'ext-rank', to: 'ext-lin-sys', kind: 'prereq', note: 'r(A)=r(A|b) 决定解的存在性' },
    { from: 'sop-linalg-inverse', to: 'sop-linalg-eigen', kind: 'prereq', note: '矩阵变换与可逆性支撑特征系统' },
    { from: 'sop-linalg-eigen', to: 'ext-diag', kind: 'prereq', note: '先求特征值向量再判相似对角化' },
    { from: 'ext-diag', to: 'ext-quad', kind: 'prereq', note: '实对称阵正交对角化即二次型标准形' },
    { from: 'ext-dist', to: 'sop-prob-expectation', kind: 'prereq', note: '密度与分布律是计算期望方差的前提' },
    { from: 'sop-prob-expectation', to: 'ext-cov', kind: 'prereq', note: '由一维期望方差推广至二维协方差' },
    { from: 'ext-cov', to: 'ext-stat', kind: 'prereq', note: '数字特征支撑大数定律与统计估计' },

    // ── 同题交叉验证 & 跨学科桥梁线（cross） ──
    { from: 'sop-calc-1inf-power', to: 'sop-calc-lim-lhopital', kind: 'cross', note: '取对数后可用洛必达交叉验算' },
    { from: 'sop-calc-lim-taylor', to: 'sop-calc-lim-lhopital', kind: 'cross', note: '0/0 型双路线对比：泰勒更稳、洛必达直观' },
    { from: 'sop-calc-parts', to: 'sop-prob-expectation', kind: 'cross', note: '跨学科桥梁：连续型期望与二阶矩本质是定积分/分部积分' },
    { from: 'ext-double-int', to: 'ext-2d-rv', kind: 'cross', note: '跨学科桥梁：二维概率与边缘密度直接调用二重积分' },
    { from: 'sop-calc-seq-monotone', to: 'ext-series', kind: 'cross', note: '级数收敛本质是部分和数列收敛' },
    { from: 'ext-quad', to: 'ext-2d-rv', kind: 'cross', note: '跨学科桥梁：多维正态密度指数项即正定二次型' },
  ];

  window.KNOWLEDGE_GRAPH = {
    subjects: GRAPH_SUBJECTS,
    nodes: GRAPH_NODES,
    edges: GRAPH_EDGES,
  };
})();
