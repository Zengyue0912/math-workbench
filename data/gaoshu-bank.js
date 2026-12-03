/**
 * 高数真题库 · 取自《高等数学》第八版上册（同济）
 *
 * 每条包含：
 *   id        唯一编号（对应教材章节-习题号）
 *   src       出处，精确到「习题 1-7 第 5(3) 题」
 *   question  题干（LaTeX）
 *   answer    教材官方答案 —— 这是 SOP 答案的独立校验源
 *   asks      学生可能的提问方式（原题 / 口语 / 符号 / 描述）
 *             规则引擎吃「原题」和「符号」，AI 语义吃「口语」和「描述」
 *   domain    能力域，用来做缺口统计
 *
 * 为什么每题都要 answer：
 *   没有官方答案，SOP 的答案就只能靠模型自证 —— 那和搜题工具没区别。
 *   有答案，才能做到「SOP 写完 → 拿教材答案对一遍 → 对不上就退回重写」。
 */

const GAOSHU_BANK = [

  /* ══════════ 等价无穷小（习题 1-7） ══════════ */
  {
    id: 'gs-1-7-5-1',
    src: '习题 1-7 第 5(1) 题',
    question: '\\lim_{x\\to 0}\\frac{\\tan 3x}{2x}',
    answer: '\\dfrac{3}{2}',
    answerText: '3/2',
    domain: '等价无穷小',
    asks: [
      'lim(x→0) tan3x/(2x)',
      'x趋于0时 tan3x 除以 2x 的极限',
      'tan3x比2x当x趋近0',
    ],
  },
  {
    id: 'gs-1-7-5-2',
    src: '习题 1-7 第 5(2) 题',
    question: '\\lim_{x\\to 0}\\frac{\\sin(x^n)}{(\\sin x)^m}',
    answer: '\\begin{cases}0, & m<n\\\\ 1, & m=n\\\\ \\infty, & m>n\\end{cases}',
    answerText: 'm<n 时为 0；m=n 时为 1；m>n 时为 ∞',
    domain: '等价无穷小',
    asks: [
      'lim(x→0) sin(x^n)/(sin x)^m',
      'sin x 的 n 次方比 sin x 的 m 次方',
    ],
  },
  {
    id: 'gs-1-7-5-3',
    src: '习题 1-7 第 5(3) 题',
    question: '\\lim_{x\\to 0}\\frac{\\tan x-\\sin x}{\\sin^3 x}',
    answer: '\\dfrac{1}{2}',
    answerText: '1/2',
    domain: '等价无穷小',
    asks: [
      'lim(x→0) (tan x - sin x)/sin³x',
      'tanx减sinx除以sin三次方，x趋近于0的极限',
      '分子是正切减正弦，分母是正弦的立方，求极限',
      'lim(tanx-sinx)/sin^3x',
    ],
  },
  {
    id: 'gs-1-7-5-4',
    src: '习题 1-7 第 5(4) 题',
    question: '\\lim_{x\\to 0}\\frac{\\sin x-\\tan x}{(\\sqrt[3]{1+x^2}-1)(\\sqrt{1+\\sin x}-1)}',
    answer: '-3',
    answerText: '-3',
    domain: '等价无穷小',
    asks: [
      'lim(x→0) (sin x - tan x)/((∛(1+x²)-1)(√(1+sinx)-1))',
      '正弦减正切除以两个根式的差',
    ],
  },

  /* ══════════ 两个重要极限（习题 1-6） ══════════ */
  {
    id: 'gs-1-6-1-5',
    src: '习题 1-6 第 1(5) 题',
    question: '\\lim_{x\\to 0}\\frac{1-\\cos 2x}{x\\sin x}',
    answer: '2',
    answerText: '2',
    domain: '两个重要极限',
    asks: [
      'lim(x→0) (1-cos2x)/(x sinx)',
      'x趋于0，一减cos2x除以x乘sinx',
      '1-cos2x 比上 x sin x 的极限',
    ],
  },
  {
    id: 'gs-1-6-1-4',
    src: '习题 1-6 第 1(4) 题',
    question: '\\lim_{x\\to 0}x\\cot x',
    answer: '1',
    answerText: '1',
    domain: '两个重要极限',
    asks: [
      'lim(x→0) x cot x',
      'x乘以cotx当x趋于0',
      'x cot x 的极限',
    ],
  },
  {
    id: 'gs-1-6-2-2',
    src: '习题 1-6 第 2(2) 题',
    question: '\\lim_{x\\to 0}(1+2x)^{\\frac{1}{x}}',
    answer: 'e^2',
    answerText: 'e²',
    domain: '幂指型极限',
    asks: [
      'lim(x→0) (1+2x)^(1/x)',
      '1加2x的x分之一次方，x趋于0',
      '求 (1+2x) 的 1/x 次方的极限',
    ],
  },
  {
    id: 'gs-1-6-2-3',
    src: '习题 1-6 第 2(3) 题',
    question: '\\lim_{x\\to\\infty}\\left(\\frac{1+x}{x}\\right)^{2x}',
    answer: 'e^2',
    answerText: 'e²',
    domain: '幂指型极限',
    asks: [
      'lim(x→∞) ((1+x)/x)^(2x)',
      'x趋近无穷，1加x比x的2x次方',
      '幂指函数 (1+1/x)^2x 求极限',
    ],
  },

  /* ══════════ 数列极限（习题 1-6） ══════════ */
  {
    id: 'gs-1-6-5',
    src: '习题 1-6 第 5 题',
    question: 'x_1=\\sqrt2,\\ x_{n+1}=\\sqrt{2+x_n},\\ \\text{求}\\lim_{n\\to\\infty}x_n',
    answer: '2',
    answerText: '2',
    domain: '数列极限',
    asks: [
      'x1=√2, x(n+1)=√(2+xn), 证明极限存在并求',
      '递推数列 a1等于根号2，后一项是2加前一项开根号',
      '√2, √(2+√2), ... 这个数列的极限',
    ],
  },
  {
    id: 'gs-1-6-6',
    src: '习题 1-6 第 6 题',
    question: 'x_1\\in(0,\\pi),\\ x_{n+1}=\\sin x_n,\\ \\text{求}\\lim_{n\\to\\infty}x_n',
    answer: '0',
    answerText: '0',
    domain: '数列极限',
    asks: [
      'x1∈(0,π), x(n+1)=sin(xn), 证明极限存在并求',
      '递推数列 后一项是前一项的正弦',
      'xn+1=sinxn 的极限',
    ],
  },

  /* ══════════ 导数计算（习题 2-2）══════════ */
  {
    id: 'gs-2-2-2-4',
    src: '习题 2-2 第 2(4) 题',
    question: 'y=\\sin x\\cos x,\\ \\text{求}y\'',
    answer: '\\cos 2x',
    answerText: 'cos 2x',
    domain: '导数计算',
    asks: [
      'y = sinx·cosx, 求导',
      'sin x 乘 cos x 的导数',
      '求 y=sinxcosx 的导数',
    ],
  },
  {
    id: 'gs-2-2-2-5',
    src: '习题 2-2 第 2(5) 题',
    question: 'y=x^2\\ln x,\\ \\text{求}y\'',
    answer: 'x(2\\ln x+1)',
    answerText: 'x(2ln x + 1)',
    domain: '导数计算',
    asks: [
      'y = x^2 ln x, 求导',
      'x的平方乘lnx求导',
      '求 y=x²lnx 的导数',
    ],
  },
  {
    id: 'gs-2-2-2-7',
    src: '习题 2-2 第 2(7) 题',
    question: 'y=\\frac{\\ln x}{x},\\ \\text{求}y\'',
    answer: '\\frac{1-\\ln x}{x^2}',
    answerText: '(1 - ln x)/x²',
    domain: '导数计算',
    asks: [
      'y = lnx/x, 求导',
      'lnx除以x求导',
      '求 y=lnx/x 的导数',
    ],
  },

  /* ══════════ 现有 SOP 已覆盖（用于对照） ══════════ */
  {
    id: 'gs-lim-taylor',
    src: '习题 1-7 拓展（现有 SOP 覆盖）',
    question: '\\lim_{x\\to 0}\\frac{\\sin x-x}{x^3}',
    answer: '-\\dfrac{1}{6}',
    answerText: '-1/6',
    domain: '等价无穷小',
    coveredBy: 'calc-lim-taylor',
    asks: [
      'lim(x→0)(sin x - x)/x³',
      'sinx减x除以x三次方的极限',
    ],
  },
  {
    id: 'gs-lim-lhopital',
    src: '习题 1-8 拓展（现有 SOP 覆盖）',
    question: '\\lim_{x\\to 1}\\frac{\\ln x}{x-1}',
    answer: '1',
    answerText: '1',
    domain: '洛必达',
    coveredBy: 'calc-lim-lhopital',
    asks: [
      'lim(x→1) lnx/(x-1)',
      'lnx比x减1当x趋于1',
    ],
  },
];

if (typeof window !== 'undefined') {
  window.GAOSHU_BANK = GAOSHU_BANK;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { GAOSHU_BANK };
}
