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
  }
};
