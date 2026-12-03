/**
 * 拍照录入端到端测试
 *
 * 用法：MM_KEY=xxx node tests/ocr-e2e.test.js
 *
 * 验的是完整链路：
 *   图片 → 模型 OCR → LaTeX → 清洗 → 规则匹配 → 命中 SOP
 *
 * 为什么要单独测这一段：
 *   OCR 准确率再高，如果出来的 LaTeX 带着 $\displaystyle、题号、"第 1 题"
 *   这些杂质，匹配照样会挂。这两段之间的"清洗"是最容易漏的一环。
 */

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.resolve(__dirname, '..');
const sb = { window: {}, console };
sb.window.window = sb.window;
vm.createContext(sb);
for (const f of ['js/sop-engine.js', 'js/subjects.js', 'js/sop-library.js']) {
  vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), sb, { filename: f });
}
const { SOP_LIBRARY, matchSop } = sb.window;

const KEY = process.env.MM_KEY;
if (!KEY) { console.error('缺少 MM_KEY'); process.exit(1); }

const IMG = process.argv[2] || path.join(root, '.shots/q-shot.png');

/**
 * 清洗 OCR 输出。
 *
 * 这一步在真实产品里是必需的：模型的原始输出长这样
 *   "第 1 题 \quad $\displaystyle \lim_{x\to 0}\frac{\sin x-x}{x^3}$"
 * 带着题号、数学定界符、\displaystyle 这类排版指令。
 * 直接丢给 matchSop，规则引擎会被这些噪音干扰。
 */
function cleanOcrLine(s) {
  return s
    // 模型有时会把整段包进 ```latex ... ``` 代码块。实测同一张图，
    // 有时干净、有时带围栏 —— 输出格式并不稳定，必须先剥掉。
    .replace(/^\s*```[a-zA-Z]*\s*/g, '')
    .replace(/```\s*$/g, '')
    .replace(/```/g, '')
    // 模型常把题号包在 \text{} 里：\text{第 1 题}\quad ...
    .replace(/\\text\{\s*第\s*\d+\s*题\s*\}/g, '')
    .replace(/第\s*\d+\s*题/g, '')
    .replace(/\\quad|\\qquad|\\ /g, ' ')
    .replace(/\\displaystyle|\\limits/g, '')
    // 空的 \text{} 是上一步剥掉题号后留下的空壳
    .replace(/\\text\{\s*\}/g, '')
    // 数学定界符：$ $$ \( \) \[ \]
    .replace(/\\[()\[\]]/g, '')
    .replace(/\$+/g, '')
    .replace(/^[\s:：、,，.。]+|[\s:：、,，.。]+$/g, '')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

async function ocr(imagePath) {
  const b64 = fs.readFileSync(imagePath).toString('base64');
  const res = await fetch('https://api.minimax.cn/v1/chat/completions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + KEY },
    body: JSON.stringify({
      model: process.env.MM_MODEL || 'MiniMax-M3',
      temperature: 0,
      max_tokens: 3000,
      messages: [{
        role: 'user',
        content: [
          { type: 'text', text: '把图中每道题转写成一行 LaTeX，不要解答，不要解释。' },
          { type: 'image_url', image_url: { url: 'data:image/png;base64,' + b64 } },
        ],
      }],
    }),
  });
  const d = await res.json();
  return {
    raw: (d.choices[0].message.content || '').replace(/<think>[\s\S]*?<\/think>/g, '').trim(),
    tokens: d.usage.completion_tokens,
  };
}

(async () => {
  console.log('图片：' + path.basename(IMG) + '\n');
  const { raw, tokens } = await ocr(IMG);
  console.log('模型原始输出（' + tokens + ' tokens）：');
  raw.split('\n').filter(Boolean).forEach(l => console.log('  ' + l));

  // 先清洗再计数：代码块围栏、空行清洗后会变空，不能算进分母
  const lines = raw.split('\n').map(cleanOcrLine).filter(Boolean);
  console.log('\n逐行清洗后送进规则引擎（已剔空行与代码块标记）：');
  console.log('─'.repeat(78));
  console.log('题目'.padEnd(46) + '命中 SOP');
  console.log('─'.repeat(78));

  let hit = 0;
  for (const cleaned of lines) {
    const r = matchSop(cleaned, SOP_LIBRARY);
    const got = r.matched ? r.matched.id : '—';
    if (r.matched) hit++;
    const show = cleaned.length > 42 ? cleaned.slice(0, 40) + '…' : cleaned;
    console.log(show.padEnd(44) + got + '  [' + Math.round(r.best.score * 100) + '%]');
  }
  console.log('─'.repeat(78));
  console.log(`命中 ${hit}/${lines.length}`);

  // 对照：不清洗直接送，看噪音影响多大
  console.log('\n如果不做清洗（真实实现里最容易漏的一步）：');
  for (const l of lines) {
    const r = matchSop(l, SOP_LIBRARY);
    console.log('  ' + (r.matched ? 'HIT  ' + r.matched.id : 'MISS') + '  [' + Math.round(r.best.score * 100) + '%]');
  }
})();
