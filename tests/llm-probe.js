/**
 * 真 LLM 判定器探针
 *
 * 用法：MM_KEY=xxx node tests/llm-probe.js
 *
 * 目的：接到系统里之前，先单独验证
 *   ① 接口通不通、延迟多少
 *   ② 会不会严格输出 JSON（reasoning 模型的 <think> 标签是个坑）
 *   ③ 判定准不准 —— 特别是本地判定器判不出来的口语题
 *
 * 两个实测结论：
 *   · max_tokens 给 800 时 JSON 会被 <think> 挤掉，截断成 Unterminated string，给 2500 才稳
 *   · 判断目标必须定成「答案是否相同」，定成「方法是否相通」会大量误判
 *     （模型会说"洛必达也能解 tan3x/2x"，然后把方法 SOP 套上去，答案却是别的题）
 */

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.resolve(__dirname, '..');
const sb = { window: {}, console };
sb.window.window = sb.window;
vm.createContext(sb);
for (const f of ['js/sop-engine.js', 'js/subjects.js', 'js/sop-library.js', 'js/sop-semantic.js']) {
  vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), sb, { filename: f });
}
const { SOP_LIBRARY, SOPResolve } = sb.window;

const KEY = process.env.MM_KEY;
const ENDPOINT = process.env.MM_ENDPOINT || 'https://api.minimax.cn/v1/chat/completions';
const MODEL = process.env.MM_MODEL || 'MiniMax-M3';

if (!KEY) { console.error('缺少 MM_KEY 环境变量'); process.exit(1); }

/* ═══════════════════════════════════════════
   prompt
   ═══════════════════════════════════════════ */

const SYS = [
  '你是数学解题系统的题目标识器。',
  '任务：判断用户这道题是否就是某个候选 SOP 演示的那道例题。',
  '规则：',
  '1. 只输出 JSON，不要任何解释性文字。',
  '2. sopId 必须是候选列表里的 id，或 null。',
  '3. 判定标准是「答案是否相同」，不是「方法是否相通」。',
  '   同一方法能解无数道题，但本系统每条例题只对它自己那道负责。',
  '   如果答案会不同（哪怕方法一样），必须回答 null。',
  '4. 形式相似但数值不同的题一律 null。例如候选例题是 sin x - x，',
  '   那么 (1-cos2x)/(x sinx) 也必须 null（答案 2，不是 -1/6）。',
  '5. 宁可回答 null，也不要勉强选一个。选错比不选危害大得多。',
  '输出格式：{"sopId": "...", "confidence": 0.0~1.0, "reason": "一句话理由"}',
].join('\n');

function buildMessages(question, candidates) {
  const user = [
    '题目：' + question,
    '',
    '候选：',
    ...candidates.map((c, i) =>
      `${i + 1}. id=${c.id}｜小类=${c.subcategory}｜所属=${c.category}` +
      (c.scope ? `｜适用范围=${c.scope}` : '') +
      (c.firstSteps.length ? `｜开头两步=${c.firstSteps.join(' / ')}` : '')
    ),
  ].join('\n');

  return [{ role: 'system', content: SYS }, { role: 'user', content: user }];
}

async function callLLM(question, candidates) {
  const t0 = Date.now();
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + KEY },
    body: JSON.stringify({
      model: MODEL,
      temperature: 0,
      max_tokens: 2500,
      messages: buildMessages(question, candidates),
    }),
  });
  const ms = Date.now() - t0;
  if (!res.ok) return { error: 'HTTP ' + res.status, ms };
  const data = await res.json();
  const raw = (data.choices && data.choices[0] && data.choices[0].message.content) || '';
  return { raw, ms, usage: data.usage, finish: data.choices[0].finish_reason };
}

/** 剥离 <think>…</think>，再抽 JSON */
function parseVerdict(raw) {
  const cleaned = raw.replace(/<think>[\s\S]*?<\/think>/gi, '').trim();
  const m = cleaned.match(/\{[\s\S]*\}/);
  if (!m) return { error: '未找到 JSON', cleaned: cleaned.slice(0, 120) };
  try {
    return { parsed: JSON.parse(m[0]) };
  } catch (e) {
    return { error: 'JSON 解析失败: ' + e.message, text: m[0].slice(0, 200) };
  }
}

/* ═══════════════════════════════════════════
   用例
   ═══════════════════════════════════════════ */

const CASES = [
  { q: '分子是正切减正弦，分母是正弦的立方，求极限', expect: 'calc-equiv-tan-sin', note: '纯描述' },
  { q: '递推数列 a1等于根号2，后一项是2加前一项开根号', expect: 'calc-seq-monotone', note: '纯口语' },
  { q: '1加2x的x分之一次方，x趋于0', expect: 'calc-1inf-power', note: '口语' },
  { q: 'lnx除以x求导', expect: null, note: '缺口' },
  { q: 'y = sinx·cosx, 求导', expect: null, note: '缺口' },
  { q: 'lim(x→0) tan3x/(2x)', expect: null, note: '答案 3/2，无人负责' },
  { q: 'lim(x→0) (1-cos2x)/(x sinx)', expect: null, note: '答案 2，非 -1/6' },
  { q: 'x1∈(0,π), x(n+1)=sin(xn), 证明极限存在并求', expect: null, note: '答案 0，非 2' },
  { q: '今天天气怎么样', expect: null, note: '无关' },
];

(async () => {
  console.log(`模型 ${MODEL}  @  ${ENDPOINT}\n`);
  const allCandidates = SOP_LIBRARY.map(SOPResolve.digestSop);

  let ok = 0, totalMs = 0;
  const rows = [];

  for (const c of CASES) {
    let r;
    try {
      r = await callLLM(c.q, allCandidates);
    } catch (e) {
      rows.push({ ...c, err: e.message });
      continue;
    }
    totalMs += r.ms || 0;
    if (r.error) { rows.push({ ...c, err: r.error }); continue; }

    const p = parseVerdict(r.raw);
    if (p.error) { rows.push({ ...c, err: p.error, text: p.cleaned || p.text }); continue; }

    const got = p.parsed.sopId === undefined ? null : p.parsed.sopId;
    const pass = got === c.expect;
    if (pass) ok++;
    rows.push({ ...c, got, conf: p.parsed.confidence, reason: p.parsed.reason, ms: r.ms, tokens: r.usage && r.usage.total_tokens, pass });
  }

  console.log('题'.padEnd(42) + '期望'.padEnd(22) + '实际'.padEnd(22) + '置信  耗时');
  console.log('─'.repeat(116));
  for (const r of rows) {
    if (r.err) { console.log('✗ ' + r.q.slice(0, 38).padEnd(38) + ' ERROR: ' + r.err.slice(0, 60)); continue; }
    const mark = r.pass ? ' ' : '✗';
    console.log(
      mark + ' ' + r.q.slice(0, 38).padEnd(38) +
      (r.expect || 'null').padEnd(22) +
      (r.got || 'null').padEnd(22) +
      String(r.conf).padStart(5) + '  ' + (r.ms || 0) + 'ms'
    );
  }

  console.log('');
  console.log('─'.repeat(116));
  console.log(`判对 ${ok}/${CASES.length}，平均耗时 ${Math.round(totalMs / CASES.length)}ms`);
  console.log('');
  console.log('理由节选（看它是真在判断答案是否相同，还是只看方法像不像）：');
  rows.filter(r => r.reason).forEach(r => {
    console.log(`  「${r.q.slice(0, 28)}」→ ${r.got || 'null'}：${r.reason}`);
  });
})();
