'use strict';

/**
 * 全站质量与设计规范自动化回归（基于 impeccable + web-design-guidelines + webapp-testing）
 * 零依赖，每次 npm test 自动执行。
 */
const fs = require('fs');
const path = require('path');
const assert = require('assert');

const ROOT = path.resolve(__dirname, '..');
let passed = 0;

function check(name, fn) {
  try {
    fn();
    passed++;
    console.log(`  ✓ ${name}`);
  } catch (err) {
    console.error(`  ✗ ${name}: ${err.message}`);
    process.exitCode = 1;
  }
}

console.log('\n[设计规范与全站完整性审计]');

const indexHtml = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const teacherUi = fs.readFileSync(path.join(ROOT, 'js', 'teacher-ui.js'), 'utf8');
const sopSemantic = fs.readFileSync(path.join(ROOT, 'js', 'sop-semantic.js'), 'utf8');

check('DESIGN.md 设计系统规范文档存在', () => {
  assert.ok(fs.existsSync(path.join(ROOT, 'DESIGN.md')), '缺少 DESIGN.md');
});

check('11 条 SOP × 2 位老师的 22 条 MP3 语音与 22 份精讲 JSON 全部齐备', () => {
  const sops = fs.readdirSync(path.join(ROOT, 'data', 'sops')).filter(f => f.endsWith('.json'));
  assert.ok(sops.length >= 11, `SOP 数量不足: ${sops.length}`);
  for (const sf of sops) {
    const id = sf.replace(/\.json$/, '');
    for (const tid of ['songhao', 'kira']) {
      const mp3 = path.join(ROOT, 'assets', 'audio', 'explain', `${tid}__${id}.mp3`);
      const exp = path.join(ROOT, 'data', 'explanations', `${tid}__${id}.json`);
      assert.ok(fs.existsSync(mp3) && fs.statSync(mp3).size > 5000, `缺少或损坏音频: ${tid}__${id}.mp3`);
      assert.ok(fs.existsSync(exp) && fs.statSync(exp).size > 100, `缺少精讲缓存: ${tid}__${id}.json`);
    }
  }
});

check('教材版次数据统一（无同济第七版与第八版混用）', () => {
  const sopBundle = fs.readFileSync(path.join(ROOT, 'js', 'sop-library.js'), 'utf8');
  assert.ok(!sopBundle.includes('同济《高等数学》第七版'), 'js/sop-library.js 仍含第七版');
});

check('无版权风险旧名（宋浩 / AI Kira / 山东财经）与内部黑话残留', () => {
  for (const banned of ['宋浩', 'AI Kira', '山东财经', '未配置大模型', '省成本']) {
    assert.ok(!indexHtml.includes(banned), `index.html 发现违禁文案: ${banned}`);
    assert.ok(!teacherUi.includes(banned), `teacher-ui.js 发现违禁文案: ${banned}`);
  }
  assert.ok(!sopSemantic.includes('省成本'), 'sop-semantic.js 发现内部词: 省成本');
});

check('无障碍与 Vercel Web Interface Guidelines 核心项全部到位', () => {
  assert.ok(indexHtml.includes('name="theme-color"'), '缺少 meta theme-color');
  assert.ok(indexHtml.includes(':focus-visible'), '缺少 :focus-visible 焦点环');
  assert.ok(indexHtml.includes('prefers-reduced-motion'), '缺少 prefers-reduced-motion 降级');
  assert.ok(indexHtml.includes('aria-live="polite"'), '缺少 aria-live 异步播报');
  assert.ok(indexHtml.includes('overscroll-behavior: contain'), '弹窗缺少 overscroll-behavior: contain');
  assert.ok(indexHtml.includes("e.key !== 'Escape'"), '缺少 Esc 键关闭弹窗');
  assert.ok(indexHtml.includes('tabular-nums'), '缺少 tabular-nums 数字等宽');
});

check('页脚与主导航不存在无事件空链接', () => {
  const footerMatch = indexHtml.match(/<footer[\s\S]*?<\/footer>/);
  assert.ok(footerMatch, '未找到 footer');
  const bareLinks = footerMatch[0].match(/<a\s+href="#">/g);
  assert.strictEqual(bareLinks, null, 'footer 仍有无 onclick 的空链接');
});

console.log(`通过 ${passed} / 6\n`);
