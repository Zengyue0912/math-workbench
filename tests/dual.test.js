/**
 * 双重机制测试（规则引擎 + AI 语义识别）
 *
 * 跑法：
 *   node tests/dual.test.js
 *
 * 测试要验两件事，缺一不可：
 *   ① 匹配对不对 —— 该命中的命中，该拒绝的拒绝
 *   ② 答案对不对 —— SOP 给的答案要和教材官方答案一致
 *
 * 为什么 ② 同样重要：
 *   匹配再准，答案错了危害更大。"答得准但答错了"比"明说不会"糟糕得多。
 *   教材答案（GAOSHU_BANK.answerText）就是独立校验源。
 */

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.resolve(__dirname, '..');
const sandbox = { window: {}, console, fetch: global.fetch, AbortController: global.AbortController, setTimeout, clearTimeout };
sandbox.window.window = sandbox.window;
vm.createContext(sandbox);

for (const f of ['js/sop-engine.js', 'js/sop-library.js', 'js/sop-semantic.js', 'data/gaoshu-bank.js']) {
  vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), sandbox, { filename: f });
}

const { SOP_LIBRARY, matchSop, SOPResolve, GAOSHU_BANK } = sandbox.window;

/* ═══════════════════════════════════════════
   答案比对：把 LaTeX 归一化后比
   ═══════════════════════════════════════════ */

function normAnswer(s) {
  if (s === null || s === undefined) return '';
  return String(s)
    .replace(/\\[dt]?frac\{([^{}]*)\}\{([^{}]*)\}/g, '($1)/($2)')
    .replace(/\\dfrac|\\tfrac|\\frac/g, '/')
    .replace(/\\left|\\right|\\,|\\;|\\!|\\ /g, '')
    .replace(/[\s${}]/g, '')
    .replace(/²/g, '^2')
    .replace(/³/g, '^3')
    .toLowerCase();
}

function answerEq(a, b) {
  const x = normAnswer(a), y = normAnswer(b);
  if (!x || !y) return null;
  if (x === y) return true;
  // 1/2 与 (1)/(2) 这类括号差异
  const strip = t => t.replace(/[()]/g, '');
  return strip(x) === strip(y);
}

/* ═══════════════════════════════════════════
   测试用例
   ═══════════════════════════════════════════ */

const CASES = [
  // ── 现有 SOP 覆盖：应走规则直出（分高）──
  { q: 'lim(x→0)(sin x - x)/x³', expect: 'calc-lim-taylor', bank: 'gs-lim-taylor' },
  { q: 'lim(x→1) lnx/(x-1)', expect: 'calc-lim-lhopital', bank: 'gs-lim-lhopital' },

  // ── 新 SOP 覆盖：教材原题写法（规则应能命中）──
  { q: 'lim(x→0) (tan x - sin x)/sin³x', expect: 'calc-equiv-tan-sin', bank: 'gs-1-7-5-3' },
  { q: 'lim(x→0) (1+2x)^(1/x)', expect: 'calc-1inf-power', bank: 'gs-1-6-2-2' },
  { q: 'x1=√2, x(n+1)=√(2+xn), 证明极限存在并求', expect: 'calc-seq-monotone', bank: 'gs-1-6-5' },

  // ── 口语化说法：规则的真实短板，交给 AI ──
  { q: 'tanx减sinx除以sin三次方，x趋近于0的极限', expect: 'calc-equiv-tan-sin', bank: 'gs-1-7-5-3', note: '口语' },
  { q: '分子是正切减正弦，分母是正弦的立方，求极限', expect: 'calc-equiv-tan-sin', bank: 'gs-1-7-5-3', note: '纯描述，无符号' },
  { q: '1加2x的x分之一次方，x趋于0', expect: 'calc-1inf-power', bank: 'gs-1-6-2-2', note: '口语' },
  { q: '递推数列 a1等于根号2，后一项是2加前一项开根号', expect: 'calc-seq-monotone', bank: 'gs-1-6-5', note: '口语' },

  // ── 未收录：库里没有对应 SOP（导数题）──
  { q: 'y = sinx·cosx, 求导', expect: null, bank: 'gs-2-2-2-4', note: '缺口' },
  { q: 'lnx除以x求导', expect: null, bank: 'gs-2-2-2-7', note: '缺口' },

  // ── 变体陷阱：结构近似但答案不同，必须拒绝 ──
  { q: 'lim(x→0) tan3x/(2x)', expect: null, bank: 'gs-1-7-5-1', note: '只有tan没有sin，不该进tan-sin型' },
  { q: 'lim(x→0) (1-cos2x)/(x sinx)', expect: null, bank: 'gs-1-6-1-5', note: '是无穷小替换，不是1^∞' },
  { q: 'x1∈(0,π), x(n+1)=sin(xn), 证明极限存在并求', expect: null, bank: 'gs-1-6-6', note: '递推含sin，结论不同，已被exclude' },

  // ── 无关输入 ──
  { q: '今天天气怎么样', expect: null, bank: null },
];

/* ═══════════════════════════════════════════
   判定器：本地 ／ 真 LLM
   ═══════════════════════════════════════════ */

const USE_REMOTE = process.argv.includes('--remote');

function pickJudge() {
  if (!USE_REMOTE) return { judge: SOPResolve.createLocalJudge(), label: '本地判定器' };

  const key = process.env.MM_KEY || SOPResolve.__cfg && SOPResolve.__cfg.apiKey;
  if (!key) {
    console.error('--remote 需要设置 MM_KEY 环境变量');
    process.exit(1);
  }
  return {
    judge: SOPResolve.createRemoteJudge({
      endpoint: process.env.MM_ENDPOINT || 'https://api.minimax.cn/v1/chat/completions',
      apiKey: key,
      model: process.env.MM_MODEL || 'MiniMax-M3',
    }),
    label: '真 LLM（' + (process.env.MM_MODEL || 'MiniMax-M3') + '）',
  };
}

/* ═══════════════════════════════════════════
   跑
   ═══════════════════════════════════════════ */

async function run() {
  const { judge: localJudge, label } = pickJudge();
  console.log('判定器：' + label + (USE_REMOTE ? '  （每题会真的调用一次模型，较慢）' : ''));
  const rows = [];
  let hitOk = 0, hitBad = 0, missOk = 0, missBad = 0;
  let answerOk = 0, answerBad = 0;
  const failures = [];

  for (const c of CASES) {
    const r = await SOPResolve.resolve(c.q, SOP_LIBRARY, { judge: localJudge });
    const got = r.sop ? r.sop.id : null;
    const matchOk = got === c.expect;

    let answerCheck = null;
    let sopAns = null, bankAns = null;
    if (got && c.bank) {
      const b = GAOSHU_BANK.find(x => x.id === c.bank);
      if (b) {
        sopAns = r.sop.answer.latex;
        bankAns = b.answer;
        answerCheck = answerEq(sopAns, bankAns);
        if (answerCheck === true) answerOk++;
        else if (answerCheck === false) answerBad++;
      }
    }

    if (c.expect === null) {
      if (matchOk) missOk++; else missBad++;
    } else {
      if (matchOk) hitOk++; else hitBad++;
    }

    rows.push({
      q: c.q.length > 40 ? c.q.slice(0, 38) + '…' : c.q,
      note: c.note || '',
      tier: r.tier,
      score: Math.round((r.score || 0) * 100),
      got: got || '—',
      expect: c.expect || '—',
      matchOk,
      answerCheck,
      sopAns,
      bankAns,
      trace: r.trace,
    });

    if (!matchOk) {
      failures.push(`  期望 ${c.expect || '未收录'}，实际 ${got || '未收录'}  「${c.q}」`);
    }
  }

  /* ── 输出明细 ── */
  console.log('');
  console.log('输入'.padEnd(42) + '档位'.padEnd(16) + '规则分  命中 / 期望'.padEnd(40) + '答案');
  console.log('─'.repeat(120));
  for (const r of rows) {
    const tierLabel = {
      'rule-strong': '规则直出',
      'ai-confirmed': 'AI 确认',
      'ai-rejected': 'AI 否决',
      'none': '未收录',
    }[r.tier] || r.tier;

    let ans = '—';
    if (r.answerCheck === true) ans = '✓ 一致';
    else if (r.answerCheck === false) ans = '✗ 不一致';

    const mark = r.matchOk ? ' ' : '✗';
    console.log(
      mark + ' ' + r.q.padEnd(40) +
      tierLabel.padEnd(14) +
      String(r.score).padStart(4) + '%  ' +
      (r.got.padEnd(22) + ' / ' + r.expect).padEnd(38) +
      ans
    );
  }

  /* ── 汇总 ── */
  console.log('');
  console.log('─'.repeat(120));
  console.log(`应命中：${hitOk}/${hitOk + hitBad}   应拒绝：${missOk}/${missOk + missBad}   答案与教材一致：${answerOk}/${answerOk + answerBad}`);

  if (failures.length) {
    console.log('');
    console.log('失败项：');
    console.log(failures.join('\n'));
  }

  /* ── 依据链示例 ── */
  const demo = rows.find(r => r.tier === 'ai-confirmed');
  if (demo) {
    console.log('');
    console.log('依据链示例（AI 确认档）：');
    console.log('  题目：' + demo.q);
    demo.trace.forEach(t => console.log(`  · ${t.stage}：${t.detail}`));
  }

  const rejected = rows.find(r => r.tier === 'ai-rejected');
  if (rejected) {
    console.log('');
    console.log('依据链示例（AI 否决档 —— 这是防误答的关键）：');
    console.log('  题目：' + rejected.q);
    rejected.trace.forEach(t => console.log(`  · ${t.stage}：${t.detail}`));
  }

  console.log('');
  const total = CASES.length;
  const pass = hitOk + missOk;
  console.log(`总通过 ${pass}/${total}（${Math.round(pass / total * 100)}%）`);
  return pass === total && answerBad === 0;
}

run().then(ok => process.exit(ok ? 0 : 1)).catch(e => {
  console.error('测试异常：', e);
  process.exit(1);
});
