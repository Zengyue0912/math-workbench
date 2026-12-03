/**
 * 匹配引擎回归测试
 *
 * 用法：
 *   node tests/match.test.js
 *
 * 为什么要有这个文件：
 *   匹配阈值是 0.6，改动 SOP 的 trigger 或引擎的打分逻辑，
 *   很容易一边修好一个用例、一边弄坏另外三个。
 *   这份用例覆盖三类：
 *     A. 应命中（完整题面 / 小类名 / 口语变体）
 *     B. 应拒绝（无关题 / 过泛的单词）
 *     C. 应拒绝（结构相似但答案不同的"变体陷阱"）—— 这类最重要
 */

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.resolve(__dirname, '..');
const sandbox = { window: {}, console };
sandbox.window.window = sandbox.window;
vm.createContext(sandbox);

for (const f of ['js/sop-engine.js', 'js/sop-library.js']) {
  vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), sandbox, { filename: f });
}

const { matchSop } = sandbox.window;
const { SOP_LIBRARY } = sandbox.window;

if (!matchSop || !SOP_LIBRARY) {
  console.error('引擎加载失败：matchSop / SOP_LIBRARY 未挂到 window 上');
  process.exit(1);
}

const CASES = [
  // ── A1. 完整题面 ──
  ['lim(x→0)(sin x - x)/x³', 1, 'calc-lim-taylor'],
  ['lim(x→1) lnx/(x-1)', 1, 'calc-lim-lhopital'],
  ['x²+y²=1，求 dy/dx', 1, 'calc-implicit-diff'],
  ['求矩阵的逆矩阵 A^-1', 1, 'linalg-inverse'],
  ['求 A 的特征值和特征向量', 1, 'linalg-eigen'],
  ['已知检出阳性，求实际患病的概率', 1, 'prob-bayes'],
  ['求 ∫x·lnx dx（分部积分）', 1, 'calc-parts'],
  ['求 E(X) 和 D(X)', 1, 'prob-expectation'],

  // ── A2. 小类名本身（用户按目录点进来，必须能命中） ──
  ['隐函数求导', 1, 'calc-implicit-diff'],
  ['泰勒展开求极限', 1, 'calc-lim-taylor'],
  ['洛必达法则求极限', 1, 'calc-lim-lhopital'],
  ['初等变换求逆', 1, 'linalg-inverse'],
  ['特征值计算', 1, 'linalg-eigen'],
  ['全概率与贝叶斯', 1, 'prob-bayes'],
  ['期望与方差', 1, 'prob-expectation'],
  ['分部积分法', 1, 'calc-parts'],

  // ── A3. 口语 / 符号变体 ──
  ['求 dy/dx，已知 x^2 + y^2 = 25', 1, 'calc-implicit-diff'],
  ['设 A = [[1,2],[3,4]]，求 A 的逆', 1, 'linalg-inverse'],
  ['已知 P(B|A)=0.9, P(A)=0.01，求 P(A|B)', 1, 'prob-bayes'],
  ['求矩阵 A 的特征值', 1, 'linalg-eigen'],
  ['用分部积分求 ∫ x cos x dx', 1, 'calc-parts'],
  ['求随机变量的数学期望和方差', 1, 'prob-expectation'],
  ['用洛必达求 lim(x→0) sin x / x', 1, 'calc-lim-lhopital'],
  ['sinx - x 除以 x 的三次方的极限', 1, 'calc-lim-taylor'],

  // ── A4. 教材原题（新增 1^∞ 型与 tan-sin 型后应能命中）──
  ['lim(x→∞)(1+1/x)^x', 1, 'calc-1inf-power'],
  ['lim(x→0) (1+2x)^(1/x)', 1, 'calc-1inf-power'],

  // ── B. 应拒绝：无关题 / 过泛单词 ──
  // 注意：lim(x→∞)(1+1/x)^x 原来在「应拒绝」里，因为库里没有 1^∞ 型 SOP。
  //      加入 calc-1inf-power 后它方法对得上，已移到 A 组。
  ['求三阶行列式的值', 0, null],
  ['求圆的面积', 0, null],
  ['计算球的体积', 0, null],
  ['今天天气怎么样', 0, null],
  ['求定积分 ∫₀¹ x² dx', 0, null],
  ['求 2 的 10 次方', 0, null],
  ['极限', 0, null],
  ['求极限', 0, null],
  ['积分', 0, null],
  ['矩阵', 0, null],
  ['概率', 0, null],
  ['导数', 0, null],
  ['', 0, null],
  ['asdfgh', 0, null],
  ['123456', 0, null],

  // ── C. 变体陷阱：结构几乎一样，但答案不同。必须拒绝，绝不能硬答 ──
  // tan x - x 的答案是 +1/3，不是 -1/6
  ['lim x→0 (tan x - x)/x^3', 0, null],
  // (e^x - 1 - x)/x² 的答案是 1/2
  ['求 lim(x→0) (e^x - 1 - x)/x^2', 0, null],
];

let pass = 0;
const fails = [];

for (const [input, expectHit, expectId] of CASES) {
  const r = matchSop(input, SOP_LIBRARY);
  const gotHit = r.matched ? 1 : 0;
  const pct = Math.round(r.best.score * 100);

  let ok = gotHit === expectHit;
  // 期望命中时，顺带校验是否命中了正确的那一条
  if (ok && expectHit && expectId) ok = r.matched.id === expectId;

  if (ok) {
    pass++;
  } else {
    const want = expectHit ? 'HIT ' + (expectId || '') : 'MISS';
    const got = r.matched ? 'HIT ' + r.matched.id : 'MISS';
    fails.push(`  「${input}」 want=${want} got=${got} [${pct}%]`);
  }
}

console.log(`PASS ${pass}/${CASES.length}`);
if (fails.length) {
  console.log('--- FAIL ---');
  console.log(fails.join('\n'));
  process.exit(1);
}
