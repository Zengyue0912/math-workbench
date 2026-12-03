/**
 * 生成「裸 AI 回答」—— 没有 SOP 时，模型会怎么答
 *
 * 用法：MM_KEY=xxx node tools/gen-bare.js
 *
 * 为什么必须真调模型：
 *   对照演示的全部说服力都在"这是真的模型输出"。
 *   如果是编的，稍有经验的老师一眼就能看出来，整个演示就废了。
 *   所以这个脚本的产物（data/bare-answers.js）是**证据**，不是文案。
 *
 * prompt 为什么这么朴素：
 *   只写"学生来问一道题，请帮他解答"，不加"请分步""请解释原因""请验算"。
 *   因为加了就等于给了 SOP 的一半，对照就不成立了。
 *   这就是学生真实提问时，AI 的本能回答。
 */

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.resolve(__dirname, '..');
const sb = { window: {}, console };
sb.window.window = sb.window;
vm.createContext(sb);
vm.runInContext(fs.readFileSync(path.join(root, 'data/classic-problems.js'), 'utf8'), sb, { filename: 'classic-problems.js' });
const { CLASSIC_PROBLEMS } = sb.window;

const KEY = process.env.MM_KEY;
const ENDPOINT = process.env.MM_ENDPOINT || 'https://api.minimax.cn/v1/chat/completions';
const MODEL = process.env.MM_MODEL || 'MiniMax-M3';

if (!KEY) { console.error('缺少 MM_KEY'); process.exit(1); }

/* 最朴素的学生提问 —— 一个字都不多加 */
const SYSTEM = '你是一位数学辅导老师。学生来问一道题，请帮他解答。';

async function ask(question) {
  const t0 = Date.now();
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + KEY },
    body: JSON.stringify({
      model: MODEL,
      temperature: 0.6,
      max_tokens: 2500,
      messages: [
        { role: 'system', content: SYSTEM },
        { role: 'user', content: '这道题怎么做：' + question },
      ],
    }),
  });
  if (!res.ok) throw new Error('HTTP ' + res.status);
  const data = await res.json();
  const raw = (data.choices && data.choices[0] && data.choices[0].message.content) || '';
  // 剥掉 reasoning 模型的思考过程，只留给学生看的部分
  const content = raw.replace(/<think>[\s\S]*?<\/think>/gi, '').trim();
  return { content, ms: Date.now() - t0, tokens: data.usage && data.usage.completion_tokens };
}

(async () => {
  // 已有内容默认跳过：temperature=0.6 有随机性，重跑会让已标注的 bareGaps 失准。
  // 想全部重生成就加 --force。
  const FORCE = process.argv.includes('--force');
  const outFile = path.join(root, 'data/bare-answers.js');
  let prev = {};
  if (!FORCE && fs.existsSync(outFile)) {
    const src = fs.readFileSync(outFile, 'utf8');
    try {
      const json = src.slice(src.indexOf('{'), src.lastIndexOf('}') + 1);
      prev = JSON.parse(json);
      console.log('已有 ' + Object.keys(prev).length + ' 条，默认跳过（--force 可全部重生成）\n');
    } catch (e) { /* 解析失败就当没有 */ }
  }

  const out = {};
  for (const p of CLASSIC_PROBLEMS) {
    if (prev[p.id] && prev[p.id].content && !FORCE) {
      out[p.id] = prev[p.id];
      console.log('跳过 ' + p.id + '（已有）');
      continue;
    }
    process.stdout.write('生成 ' + p.id + ' … ');
    try {
      const r = await ask(p.question);
      out[p.id] = {
        content: r.content,
        model: MODEL,
        at: new Date().toISOString().slice(0, 10),
        ms: r.ms,
        tokens: r.tokens,
        // gaps 由人工按实际输出标注 —— 不能自动猜，否则就是编
        gaps: [],
      };
      console.log(r.content.length + ' 字，' + r.ms + 'ms');
    } catch (e) {
      console.log('失败：' + e.message);
      out[p.id] = { content: '', error: e.message };
    }
  }

  const js = `/**
 * 裸 AI 回答（生成物，勿手改）
 *
 * 由 tools/gen-bare.js 于 ${new Date().toISOString()} 调用 ${MODEL} 真实生成。
 * 用途：作为「没有 SOP 的 AI 会怎么答」的对照证据。
 *
 * gaps 字段是人工按实际输出标注的"它缺了什么"，
 * 不是模板文案 —— 每题缺的都不一样，必须对照着写。
 */

window.BARE_ANSWERS = ${JSON.stringify(out, null, 2)};
`;
  fs.writeFileSync(outFile, js);
  console.log('\n已写入 data/bare-answers.js');
})();
