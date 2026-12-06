/**
 * 同源母题变式检测题库（共 11 类 SOP × 2 题 = 22 道）
 *
 * 编排原则（遵循变式阶梯）：
 *   第 1 题：改参/换壳基础变式，检验方法迁移；
 *   第 2 题：易错陷阱进阶变式，把最常见错因做成干扰项并给精准诊断。
 */
(function () {
  const SOP_VARIANTS = {
    'calc-lim-taylor': [
      {
        id: 'var-taylor-1',
        level: '改参变式',
        question: '求极限 $\\lim_{x\\to 0}\\dfrac{\\sin(2x)-2x}{x^3}$ 的值。',
        options: [
          { key: 'A', latex: '-\\dfrac{1}{6}', pitfall: '直接套了原题系数，漏了把 $(2x)^3 = 8x^3$ 乘进去。' },
          { key: 'B', latex: '-\\dfrac{1}{3}', pitfall: '只乘了一个系数 2，忘了三阶项里是 $(2x)^3$。' },
          { key: 'C', latex: '-\\dfrac{4}{3}', correct: true },
          { key: 'D', latex: '0', pitfall: '只展到一阶 $\\sin(2x)\\sim 2x$，把主部直接抵消成 0 了。' },
        ],
        explanation: '令 $u=2x\\to 0$，$\\sin(2x)=2x-\\dfrac{(2x)^3}{6}+o(x^3)=2x-\\dfrac{4}{3}x^3+o(x^3)$，减 $2x$ 后除以 $x^3$ 得 $-\\dfrac{4}{3}$。',
        relatedStepIdx: 2,
      },
      {
        id: 'var-taylor-2',
        level: '陷阱进阶',
        question: '求极限 $\\lim_{x\\to 0}\\dfrac{e^x - 1 - x}{x^2}$ 的值。',
        options: [
          { key: 'A', latex: '0', pitfall: '加减运算里误用一阶等价 $e^x-1\\sim x$，导致分子变成 $x-x=0$。' },
          { key: 'B', latex: '\\dfrac{1}{2}', correct: true },
          { key: 'C', latex: '1', pitfall: '忘了泰勒展开二阶项分母上有 $2! = 2$。' },
          { key: 'D', latex: '-\\dfrac{1}{2}', pitfall: '符号看反了，$e^x$ 展开各项全为正号。' },
        ],
        explanation: '分母是 $x^2$，分子需展至 2 阶：$e^x = 1 + x + \\dfrac{x^2}{2!} + o(x^2)$，故原式 $=\\dfrac{1}{2}$。',
        relatedStepIdx: 1,
      },
    ],
    'calc-1inf-power': [
      {
        id: 'var-1inf-1',
        level: '改参变式',
        question: '求极限 $\\lim_{x\\to 0}(1+3x)^{\\frac{1}{x}}$ 的值。',
        options: [
          { key: 'A', latex: '3', pitfall: '算出了 $\\ln y\\to 3$ 就交卷，忘了最后要做指数还原 $e^3$！' },
          { key: 'B', latex: 'e^3', correct: true },
          { key: 'C', latex: '1', pitfall: '误把 $1^\\infty$ 未定式直接当成 1 了。' },
          { key: 'D', latex: 'e^{1/3}', pitfall: '把系数 3 错放到分母去了。' },
        ],
        explanation: '取对数得 $\\dfrac{\\ln(1+3x)}{x}\\to 3$，最后务必指数还原得 $e^3$。',
        relatedStepIdx: 3,
      },
      {
        id: 'var-1inf-2',
        level: '陷阱进阶',
        question: '求极限 $\\lim_{x\\to \\infty}\\left(1-\\dfrac{2}{x}\\right)^{x}$ 的值。',
        options: [
          { key: 'A', latex: 'e^2', pitfall: '漏掉了底数里 $-\\dfrac{2}{x}$ 的负号！' },
          { key: 'B', latex: 'e^{-2}', correct: true },
          { key: 'C', latex: '-2', pitfall: '算完对数极限忘了还原成 $e^{-2}$。' },
          { key: 'D', latex: '1', pitfall: '$1^\\infty$ 是未定式，不能直接写 1。' },
        ],
        explanation: '改写为 $e^{\\lim x\\ln(1-2/x)}$，因 $u=-2/x\\to 0$，有 $\\ln(1-2/x)\\sim -2/x$，乘以 $x$ 得 $-2$，还原得 $e^{-2}$。',
        relatedStepIdx: 2,
      },
    ],
    'calc-equiv-tan-sin': [
      {
        id: 'var-tansin-1',
        level: '改参变式',
        question: '求极限 $\\lim_{x\\to 0}\\dfrac{\\tan x - \\sin x}{x^3}$ 的值。',
        options: [
          { key: 'A', latex: '0', pitfall: '把分子里的 $\\tan x$ 和 $\\sin x$ 各自替换成 $x$，加减法直接等价相消是高频大坑！' },
          { key: 'B', latex: '\\dfrac{1}{2}', correct: true },
          { key: 'C', latex: '1', pitfall: '忘了 $1-\\cos x \\sim \\dfrac{1}{2}x^2$ 前面的系数 $\\dfrac{1}{2}$。' },
          { key: 'D', latex: '-\\dfrac{1}{2}', pitfall: '$\\tan x > \\sin x$（在 $0^+$ 附近），极限应为正数。' },
        ],
        explanation: '提取公因式 $\\tan x - \\sin x = \\tan x(1-\\cos x) \\sim x\\cdot \\dfrac{1}{2}x^2 = \\dfrac{1}{2}x^3$，除以 $x^3$ 得 $\\dfrac{1}{2}$。',
        relatedStepIdx: 0,
      },
      {
        id: 'var-tansin-2',
        level: '陷阱进阶',
        question: '求极限 $\\lim_{x\\to 0}\\dfrac{\\tan(2x) - \\sin(2x)}{x^3}$ 的值。',
        options: [
          { key: 'A', latex: '4', correct: true },
          { key: 'B', latex: '1', pitfall: '只乘了一个 2，忘了是 $(2x)^3=8x^3$ 乘以 $\\dfrac{1}{2}$。' },
          { key: 'C', latex: '\\dfrac{1}{2}', pitfall: '漏了内层系数 $2$ 的三次方。' },
          { key: 'D', latex: '2', pitfall: '把 $(2x)^3$ 误算成 $4x^3$。' },
        ],
        explanation: '由 $\\tan u - \\sin u \\sim \\dfrac{1}{2}u^3$，代入 $u=2x$ 得 $\\dfrac{1}{2}(2x)^3 = 4x^3$，故极限为 $4$。',
        relatedStepIdx: 2,
      },
    ],
    'calc-lim-lhopital': [
      {
        id: 'var-lhop-1',
        level: '改参变式',
        question: '用洛必达法则求 $\\lim_{x\\to 1}\\dfrac{\\ln x}{x^2-1}$ 的值。',
        options: [
          { key: 'A', latex: '1', pitfall: '分母 $(x^2-1)\'=2x$，代入 $x=1$ 是 2 而不是 1。' },
          { key: 'B', latex: '\\dfrac{1}{2}', correct: true },
          { key: 'C', latex: '2', pitfall: '分子分母求导后颠倒了位置。' },
          { key: 'D', latex: '0', pitfall: '未定式 $\\frac{0}{0}$ 求导后分子是 $\\frac{1}{x}\\to 1$，不为 0。' },
        ],
        explanation: '先确认 $x\\to 1$ 为 $\\frac{0}{0}$ 型，分子分母分别求导得 $\\lim_{x\\to 1}\\dfrac{1/x}{2x} = \\dfrac{1}{2}$。',
        relatedStepIdx: 1,
      },
      {
        id: 'var-lhop-2',
        level: '陷阱进阶',
        question: '下列哪一个极限**不能**直接套用洛必达法则？',
        options: [
          { key: 'A', latex: '\\lim_{x\\to 0}\\dfrac{\\sin x}{x}', pitfall: '这是标准 $\\frac{0}{0}$ 型，满足洛必达条件。' },
          { key: 'B', latex: '\\lim_{x\\to 1}\\dfrac{\\ln x + 1}{x-1}', correct: true },
          { key: 'C', latex: '\\lim_{x\\to +\\infty}\\dfrac{\\ln x}{x}', pitfall: '这是标准 $\\frac{\\infty}{\\infty}$ 型，可以用洛必达。' },
          { key: 'D', latex: '\\lim_{x\\to 0}\\dfrac{e^x-1}{x}', pitfall: '这是标准 $\\frac{0}{0}$ 型，满足洛必达条件。' },
        ],
        explanation: '选项 B 当 $x\\to 1$ 时分子趋于 $1$、分母趋于 $0$，不是 $\\frac{0}{0}$ 或 $\\frac{\\infty}{\\infty}$ 未定式！直接洛必达会得出错误答案。',
        relatedStepIdx: 0,
      },
    ],
    'calc-implicit-diff': [
      {
        id: 'var-imp-1',
        level: '改参变式',
        question: '已知椭圆方程 $x^2 + 4y^2 = 4$，求隐函数导数 $\\dfrac{dy}{dx}$。',
        options: [
          { key: 'A', latex: '-\\dfrac{x}{y}', pitfall: '忘了 $4y^2$ 对 $x$ 求导还有系数 4！' },
          { key: 'B', latex: '-\\dfrac{x}{4y}', correct: true },
          { key: 'C', latex: '\\dfrac{x}{4y}', pitfall: '移项时漏了负号。' },
          { key: 'D', latex: '-\\dfrac{2x}{4y}', pitfall: '分子是 $2x$，分母是 $8y$，约分后是 $-\\dfrac{x}{4y}$。' },
        ],
        explanation: '两边对 $x$ 求导：$2x + 8y\\dfrac{dy}{dx} = 0$，解得 $\\dfrac{dy}{dx} = -\\dfrac{x}{4y}$。',
        relatedStepIdx: 1,
      },
      {
        id: 'var-imp-2',
        level: '陷阱进阶',
        question: '已知 $xy + y^2 = 1$，两边对 $x$ 求导时，$xy$ 这一项的导数应为？',
        options: [
          { key: 'A', latex: 'y', pitfall: '把 $y$ 当成了常数！$y$ 是 $x$ 的函数，必须用乘法求导法则。' },
          { key: 'B', latex: 'y + x\\dfrac{dy}{dx}', correct: true },
          { key: 'C', latex: 'x\\dfrac{dy}{dx}', pitfall: '漏了第一项 $x\'\\cdot y = y$。' },
          { key: 'D', latex: '1 + \\dfrac{dy}{dx}', pitfall: '把乘法求导错当成加法求导了。' },
        ],
        explanation: '切记 $y=y(x)$，对乘积 $x\\cdot y(x)$ 用莱布尼茨乘法法则：$(xy)\' = 1\\cdot y + x\\cdot y\'$。',
        relatedStepIdx: 0,
      },
    ],
    'calc-parts': [
      {
        id: 'var-parts-1',
        level: '改参变式',
        question: '用分部积分求 $\\int x e^x\\,dx$ 时，按 LIATE 优先级应选哪一组？',
        options: [
          { key: 'A', latex: 'u = x,\\ dv = e^x dx', correct: true },
          { key: 'B', latex: 'u = e^x,\\ dv = x dx', pitfall: '这样会让 $v=\\frac{1}{2}x^2$，新积分 $\\int \\frac{1}{2}x^2 e^x dx$ 反而越积越复杂！' },
          { key: 'C', latex: 'u = xe^x,\\ dv = dx', pitfall: '没有降阶效果，反而引入更复杂项。' },
          { key: 'D', latex: 'u = 1,\\ dv = xe^x dx', pitfall: '直接求 $\\int xe^x dx$ 就是原题本身。' },
        ],
        explanation: '代数函数 $A(x)$ 优先于指数函数 $E(e^x)$ 选作 $u$，求导一次 $du=dx$ 立刻降阶，结果得 $(x-1)e^x + C$。',
        relatedStepIdx: 0,
      },
      {
        id: 'var-parts-2',
        level: '陷阱进阶',
        question: '计算不定积分 $\\int \\ln x\\,dx$ 的正确结果是？',
        options: [
          { key: 'A', latex: '\\dfrac{1}{x} + C', pitfall: '那是 $\\ln x$ 的导数，不是积分！' },
          { key: 'B', latex: 'x\\ln x + x + C', pitfall: '套公式 $uv - \\int v\\,du$ 时漏了减号！' },
          { key: 'C', latex: 'x\\ln x - x + C', correct: true },
          { key: 'D', latex: 'x\\ln x - 1 + C', pitfall: '忘了对 $\\int 1\\,dx$ 积分得到 $x$，而且常数 $C$ 不能漏。' },
        ],
        explanation: '令 $u=\\ln x, dv=dx$，得 $x\\ln x - \\int x\\cdot \\frac{1}{x}dx = x\\ln x - x + C$，求导回代刚好等于 $\\ln x$。',
        relatedStepIdx: 4,
      },
    ],
    'calc-seq-monotone': [
      {
        id: 'var-seq-1',
        level: '改参变式',
        question: '递推数列 $x_1=\\sqrt{6},\\ x_{n+1}=\\sqrt{6+x_n}$，若已知其收敛，极限 $A$ 应为？',
        options: [
          { key: 'A', latex: '3', correct: true },
          { key: 'B', latex: '-2', pitfall: '虽然 $-2$ 满足 $A^2-A-6=0$，但数列每项均为正数，必须舍去负根！' },
          { key: 'C', latex: '\\sqrt{6}', pitfall: '首项不是极限，需解不动点方程 $A=\\sqrt{6+A}$。' },
          { key: 'D', latex: '6', pitfall: '忘了等号右边带根号，$A^2=6+A$ 的正解是 3。' },
        ],
        explanation: '解 $A=\\sqrt{6+A} \\Rightarrow A^2-A-6=0$，得 $A=3$ 或 $A=-2$；因 $x_n>0$，极限为 $3$。',
        relatedStepIdx: 0,
      },
      {
        id: 'var-seq-2',
        level: '陷阱进阶',
        question: '使用单调有界准则求递推数列极限时，以下哪一步**最容易在考研大题里被扣大半分**？',
        options: [
          { key: 'A', latex: '\\text{未先证明收敛就直接两边取极限 } A=\\sqrt{2+A}', correct: true },
          { key: 'B', latex: '\\text{先在草稿纸上猜出极限值 } 2 \\text{ 再证上界}', pitfall: '先猜后证是标准且高效的解题技巧，不会扣分。' },
          { key: 'C', latex: '\\text{用数学归纳法证明 } x_n < 2', pitfall: '归纳法证有界完全严谨。' },
          { key: 'D', latex: '\\text{作差 } x_{n+1}-x_n > 0 \\text{ 证单调递增}', pitfall: '作差判号证单调是得分标准步骤。' },
        ],
        explanation: '单调有界准则的核心是“先证存在（单调+有界），再求其值”。不证收敛直接两边取极限在证明题里会被扣掉主要步骤分。',
        relatedStepIdx: 3,
      },
    ],
    'linalg-eigen': [
      {
        id: 'var-eig-1',
        level: '改参变式',
        question: '矩阵 $A=\\begin{pmatrix}2 & 1 \\\\ 1 & 2\\end{pmatrix}$ 的全部特征值是？',
        options: [
          { key: 'A', latex: '\\lambda_1 = 1,\\ \\lambda_2 = 3', correct: true },
          { key: 'B', latex: '\\lambda_1 = 2,\\ \\lambda_2 = 2', pitfall: '非对角矩阵不能直接读主对角线元素当特征值！' },
          { key: 'C', latex: '\\lambda_1 = -1,\\ \\lambda_2 = 3', pitfall: '可用迹验算：$\\text{tr}(A)=2+2=4$，而 $-1+3=2\\neq 4$。' },
          { key: 'D', latex: '\\lambda_1 = 1,\\ \\lambda_2 = 2', pitfall: '迹之和 $1+2=3\\neq 4$，且行列式 $1\\times 2=2\\neq 3$。' },
        ],
        explanation: '$|\\lambda E-A|=(\\lambda-2)^2-1=0 \\Rightarrow \\lambda=1,3$。立刻用迹 $1+3=4$ 与行列式 $1\\times 3=3$ 双校验！',
        relatedStepIdx: 1,
      },
      {
        id: 'var-eig-2',
        level: '陷阱进阶',
        question: '已知 3 阶矩阵 $A$ 的特征值为 $1, 2, 3$，快速核对 $\\text{tr}(A)$ 与 $|A|$ 应分别为？',
        options: [
          { key: 'A', latex: '\\text{tr}(A)=6,\\ |A|=6', correct: true },
          { key: 'B', latex: '\\text{tr}(A)=6,\\ |A|=1', pitfall: '行列式等于特征值之积 $1\\times 2\\times 3=6$，不是 1。' },
          { key: 'C', latex: '\\text{tr}(A)=3,\\ |A|=6', pitfall: '迹等于特征值之和 $1+2+3=6$，不是阶数 3。' },
          { key: 'D', latex: '\\text{tr}(A)=5,\\ |A|=6', pitfall: '加法算错，$1+2+3=6$。' },
        ],
        explanation: '记住线代黄金验算公式：特征值之和 $= \\text{tr}(A)$，特征值之积 $= |A|$，考场 5 秒查出计算错。',
        relatedStepIdx: 3,
      },
    ],
    'linalg-inverse': [
      {
        id: 'var-inv-1',
        level: '改参变式',
        question: '二阶矩阵 $A=\\begin{pmatrix}1 & 2 \\\\ 3 & 4\\end{pmatrix}$ 的逆矩阵 $A^{-1}$ 是？',
        options: [
          { key: 'A', latex: '-\\dfrac{1}{2}\\begin{pmatrix}4 & -2 \\\\ -3 & 1\\end{pmatrix}', correct: true },
          { key: 'B', latex: '\\dfrac{1}{2}\\begin{pmatrix}4 & -2 \\\\ -3 & 1\\end{pmatrix}', pitfall: '行列式 $|A|=1\\times 4 - 2\\times 3 = -2$，漏了负号！' },
          { key: 'C', latex: '-\\dfrac{1}{2}\\begin{pmatrix}1 & -2 \\\\ -3 & 4\\end{pmatrix}', pitfall: '主对角线元素（1 和 4）忘了互换位置。' },
          { key: 'D', latex: '-\\dfrac{1}{2}\\begin{pmatrix}4 & 2 \\\\ 3 & 1\\end{pmatrix}', pitfall: '副对角线元素忘了变号。' },
        ],
        explanation: '二阶口诀“主换副变号，再除以行列式”：$|A|=-2$，乘回去验算 $A\\cdot A^{-1}=E$ 完全吻合。',
        relatedStepIdx: 3,
      },
      {
        id: 'var-inv-2',
        level: '陷阱进阶',
        question: '用初等变换 $[A\\mid E]\\to[E\\mid A^{-1}]$ 求逆矩阵时，操作过程中必须遵守？',
        options: [
          { key: 'A', latex: '\\text{全程只做初等行变换，绝不能混用列变换}', correct: true },
          { key: 'B', latex: '\\text{行变换和列变换可以交替使用，怎么快怎么来}', pitfall: '致命大坑！求逆增广阵 $[A\\mid E]$ 一旦混用列变换，结果立刻报废。' },
          { key: 'C', latex: '\\text{只需要把左边化成上三角阵即可读出逆矩阵}', pitfall: '必须化为最简单位阵 $E$ 才能在右侧读出 $A^{-1}$。' },
          { key: 'D', latex: '\\text{不用管 } |A| \\text{ 是否为 0，直接变换就行}', pitfall: '若左半边出现全零行，说明不可逆，无法求逆。' },
        ],
        explanation: '“行求逆、只用行”，每一步行变换等价于左乘初等矩阵 $P_k$，最终 $PA=E \\Rightarrow P=A^{-1}$。',
        relatedStepIdx: 2,
      },
    ],
    'prob-bayes': [
      {
        id: 'var-bayes-1',
        level: '改参变式',
        question: '某病患病率 $P(A)=0.1$，检出率 $P(B|A)=0.9$，误报率 $P(B|\\bar A)=0.1$，则全概率 $P(B)$ 为？',
        options: [
          { key: 'A', latex: '0.18', correct: true },
          { key: 'B', latex: '0.09', pitfall: '只算了真阳性 $P(A)P(B|A)=0.09$，漏了健康人群的假阳性 $0.9\\times 0.1=0.09$！' },
          { key: 'C', latex: '1.0', pitfall: '不能把条件概率直接相加 $0.9+0.1$，必须乘各自的先验权重。' },
          { key: 'D', latex: '0.5', pitfall: '忽略了先验患病率 $0.1$ 与 $0.9$ 的权重差。' },
        ],
        explanation: '全概率公式：$P(B)=0.1\\times 0.9 + 0.9\\times 0.1 = 0.09 + 0.09 = 0.18$，故后验 $P(A|B)=0.09/0.18=0.5$。',
        relatedStepIdx: 2,
      },
      {
        id: 'var-bayes-2',
        level: '陷阱进阶',
        question: '在极罕见病检测（基础率 $1\\%$，灵敏度 $95\\%$，误报率 $5\\%$）中，测出阳性后真正患病的概率约为？',
        options: [
          { key: 'A', latex: '95\\%', pitfall: '典型“基础率谬误”！把 $P(B|A)$ 错当成了 $P(A|B)$。' },
          { key: 'B', latex: '\\approx 16.1\\%', correct: true },
          { key: 'C', latex: '50\\%', pitfall: '健康基数太大（99%），假阳性人数是真阳性的 5 倍多。' },
          { key: 'D', latex: '1\\%', pitfall: '检测阳性确实大幅提升了后验概率，只是还没到 95%。' },
        ],
        explanation: '由贝叶斯公式：$\\dfrac{0.01\\times 0.95}{0.01\\times 0.95 + 0.99\\times 0.05} = \\dfrac{95}{590}\\approx 16.1\\%$，这正是右侧 SymPy 验算的结果。',
        relatedStepIdx: 4,
      },
    ],
    'prob-expectation': [
      {
        id: 'var-exp-1',
        level: '改参变式',
        question: '已知随机变量 $X$ 满足 $E(X)=2,\\ E(X^2)=7$，则方差 $D(X)$ 等于？',
        options: [
          { key: 'A', latex: '3', correct: true },
          { key: 'B', latex: '5', pitfall: '漏了给 $E(X)$ 平方！公式是 $E(X^2)-[E(X)]^2$，不是 $7-2$。' },
          { key: 'C', latex: '-3', pitfall: '方差必须非负 $D(X)\\ge 0$，一算成负数立刻警觉符号反了！' },
          { key: 'D', latex: '11', pitfall: '把减号写成了加号。' },
        ],
        explanation: '$D(X)=E(X^2)-[E(X)]^2 = 7 - 2^2 = 3 \\ge 0$。',
        relatedStepIdx: 2,
      },
      {
        id: 'var-exp-2',
        level: '陷阱进阶',
        question: '若 $D(X)=3$，则 $D(2X-5)$ 等于？',
        options: [
          { key: 'A', latex: '12', correct: true },
          { key: 'B', latex: '6', pitfall: '系数提取出方差要**平方**！$D(aX+b)=a^2 D(X)$，不是 $a D(X)$。' },
          { key: 'C', latex: '7', pitfall: '平移常数 $-5$ 不改变波动幅度，方差里直接消失。' },
          { key: 'D', latex: '1', pitfall: '既漏了平方又误减了常数 5。' },
        ],
        explanation: '方差性质：$D(aX+b)=a^2 D(X)$，所以 $D(2X-5)=2^2\\cdot 3 = 12$。',
        relatedStepIdx: 3,
      },
    ],
  };

  window.SOP_VARIANTS = SOP_VARIANTS;
})();
