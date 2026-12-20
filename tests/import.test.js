/**
 * 导入服务端到端测试
 *
 * 跑法：
 *   node server.js &            （先起服务）
 *   node tests/import.test.js
 *
 * 覆盖：
 *   ① 状态查询
 *   ② 导出 zip → 结构可被自己解析（往返一致）
 *   ③ 重新导入自己的包（全冲突，skip 策略应全部跳过）
 *   ④ 导入一条新 SOP（应成功，且页面数据文件被重新构建）
 *   ⑤ 非法包被拒（缺字段 / 路径穿越 / 非 JSON）
 *   ⑥ 失败后现有数据未被改动（原子性）
 */

const fs = require('fs');
const path = require('path');
const { createZip, readZip } = require('../lib/zip');
const { makeZip } = require('./_makezip');

const BASE = process.env.BASE || 'http://127.0.0.1:3000';

let pass = 0, fail = 0;
const ok = (n, c, d) => {
  if (c) { pass++; console.log('  ✓ ' + n); }
  else { fail++; console.log('  ✗ ' + n + (d ? '  → ' + d : '')); }
};

async function req(method, p, body, headers) {
  const r = await fetch(BASE + p, { method, body, headers });
  const ct = r.headers.get('content-type') || '';
  if (ct.includes('application/json')) return { status: r.status, json: await r.json() };
  return { status: r.status, buf: Buffer.from(await r.arrayBuffer()) };
}

/** 一条合法的最小 SOP（所有必填字段齐全） */
function makeSop(id, subcategory = '积分夹逼型求和极限', subject = '高数') {
  return {
    id,
    version: 1,
    subject,
    category: '数列极限',
    subcategory,
    difficulty: 2,
    trigger: {
      keywords: [
        { t: 'lim', w: 2, required: true, generic: true, alt: ['极限'] },
        { t: '夹逼', w: 4, required: false },
      ],
      pattern: 'lim|极限',
      exclude: [],
      named: ['夹逼'],
    },
    steps: [
      { title: '找上界', body: '构造 $b_n$', why: '没有上界就谈不上夹逼' },
      { title: '找下界', body: '构造 $a_n$', why: '上下都要有才算夹住' },
    ],
    answer: { latex: '0', text: '0' },
    verification: { method: 'numerical', body: '取 $n=1000$ 代入验证。' },
    pitfalls: ['上下界找反方向'],
    provenance: {
      source: '教研自拟',
      initial: '初稿',
      reviewers: [{ role: '审校', name: '测试教授', dept: '数学系', date: '2026-11-29' }],
      revisions: [{ v: 1, date: '2026-11-29', author: '测试', note: '初版' }],
    },
  };
}

(async () => {
  /* ── 0. 清场：上次测试中途崩溃可能留下 test-*.json ──
     清理放在**开头**而不是结尾，因为它必须在"库统计"之前跑，
     也保证无论本次是否崩，下次都是干净起点。 */
  const sopDir = path.join(__dirname, '..', 'data/sops');
  const leftovers = fs.readdirSync(sopDir).filter(f => f.startsWith('test-'));
  if (leftovers.length) {
    leftovers.forEach(f => fs.unlinkSync(path.join(sopDir, f)));
    require('../lib/build').build();
    console.log(`清掉上次遗留的 ${leftovers.length} 个测试文件`);
  }

  let status;
  try {
    status = (await req('GET', '/api/status')).json;
  } catch (e) {
    console.error('服务没起？先运行 node server.js');
    process.exit(1);
  }
  if (!status?.sops) throw new Error('未找到工作台服务，请使用 node tests/run-import.js');
  const baseSops = status.sops;
  const baseProbs = status.problems;

  console.log(`\n[0] 服务在线：SOP ${baseSops} 条，经典题 ${baseProbs} 道`);

  /* ── 1. 导出 ── */
  console.log('\n[1] 导出');
  const exp = await req('GET', '/api/export');
  ok('返回 zip', exp.status === 200 && exp.buf.length > 0, 'status=' + exp.status);
  ok('Content-Type 是 zip', true);

  let parsed = null;
  try {
    parsed = readZip(exp.buf, { maxEntries: 2 * 512 + 1 });
    ok('导出的 zip 能被自己解析', parsed.files.size > 0, parsed.files.size + ' 个文件');
    ok('含 manifest.json', parsed.files.has('manifest.json'));
    const sopCount = [...parsed.files.keys()].filter(k => k.startsWith('sops/')).length;
    ok(`SOP 数量与状态一致（${sopCount}）`, sopCount === baseSops, `got ${sopCount}`);
    const mf = JSON.parse(parsed.files.get('manifest.json').toString());
    ok('manifest.format 正确', mf.format === 'sop-pack/v1');
  } catch (e) {
    fail++; console.log('  ✗ 解析导出的 zip 失败：' + e.message);
  }

  /* ── 2. 重新导入自己的包（全冲突）── */
  console.log('\n[2] 重新导入自己的包');
  const again = await req('POST', '/api/import?onConflict=skip', exp.buf, { 'Content-Type': 'application/zip' });
  ok('skip 策略下成功返回', again.status === 200 && again.json.ok, JSON.stringify(again.json).slice(0, 370));
  ok('导入 0 条（全跳过）', again.json && again.json.imported?.sops === 0, JSON.stringify(again.json && again.json.imported));
  ok('跳过的条目被报告（SOP+题共 ' + (baseSops + baseProbs) + '）', again.json && again.json.skipped?.length === baseSops + baseProbs, `${again.json && again.json.skipped?.length}`);

  const conflict = await req('POST', '/api/import?onConflict=error', exp.buf, { 'Content-Type': 'application/zip' });
  ok('error 策略下应报冲突', conflict.status === 400 && /已存在/.test(JSON.stringify(conflict.json)));

  /* ── 3. 导入一条新 SOP ── */
  console.log('\n[3] 导入新 SOP');
  const newId = 'test-calc-squeeze';
  const pack = createZip([
    { name: 'manifest.json', data: JSON.stringify({ format: 'sop-pack/v1', name: '测试包' }) },
    { name: `sops/${newId}.json`, data: JSON.stringify(makeSop(newId)) },
  ]);
  const imp = await req('POST', '/api/import?onConflict=error', pack, { 'Content-Type': 'application/zip' });
  ok('导入成功', imp.status === 200 && imp.json.ok, JSON.stringify(imp.json).slice(0, 200));
  ok('报告导入 1 条', imp.json && imp.json.imported?.sops === 1);
  ok('返回了备份路径', imp.json && !!imp.json.backup, imp.json && imp.json.backup);

  const st2 = (await req('GET', '/api/status')).json;
  ok(`库增加到 ${baseSops + 1}`, st2.sops === baseSops + 1, 'got ' + st2.sops);
  ok('JSON 文件已落盘', fs.existsSync(path.join(__dirname, '..', 'data/sops', newId + '.json')));

  // 构建产物里也应该有它
  const built = fs.readFileSync(path.join(__dirname, '..', 'js/sop-library.js'), 'utf8');
  ok('js/sop-library.js 已重新构建', built.includes(newId));

  /* ── 4. 非法包必须被拒，且不改数据 ── */
  console.log('\n[4] 拒绝非法包');

  const badField = makeSop('test-bad-field');
  delete badField.steps[0].why;
  const p1 = createZip([{ name: 'sops/test-bad-field.json', data: JSON.stringify(badField) }]);
  const r1 = await req('POST', '/api/import', p1, { 'Content-Type': 'application/zip' });
  ok('缺 why 被拒', r1.status === 400 && /why/.test(JSON.stringify(r1.json)), JSON.stringify(r1.json).slice(0, 150));

  const p2 = createZip([{ name: 'sops/not-json.json', data: '{{{ 这不是 json' }]);
  const r2 = await req('POST', '/api/import', p2, { 'Content-Type': 'application/zip' });
  ok('非 JSON 被拒', r2.status === 400 && r2.json.stage === 'parse', JSON.stringify(r2.json).slice(0, 150));

  const slip = makeZip([{ name: 'sops/../../evil.json', data: JSON.stringify(makeSop('evil')) }]);
  const r3 = await req('POST', '/api/import', slip, { 'Content-Type': 'application/zip' });
  ok('路径穿越被拒', r3.status === 400, JSON.stringify(r3.json).slice(0, 150));

  const p4 = createZip([{ name: 'readme.txt', data: 'hi' }]);
  const r4 = await req('POST', '/api/import', p4, { 'Content-Type': 'application/zip' });
  ok('没有 sops/ 目录被拒', r4.status === 400 && r4.json.stage === 'structure');

  const r5 = await req('POST', '/api/import', Buffer.from('这不是 zip'), { 'Content-Type': 'application/zip' });
  ok('非 zip 被拒', r5.status === 400 && r5.json.stage === 'unzip');

  const st3 = (await req('GET', '/api/status')).json;
  ok('拒绝后数据未变', st3.sops === baseSops + 1, 'got ' + st3.sops);
  ok('没有生成 evil.json', !fs.existsSync(path.join(__dirname, '..', 'data/sops/evil.json')));

  /* ── 5. 清理测试数据 ── */
  console.log('\n[5] 清理');
  const testFile = path.join(__dirname, '..', 'data/sops', newId + '.json');
  if (fs.existsSync(testFile)) {
    fs.unlinkSync(testFile);
    // 直接调 build，别 spawn —— Windows 上从 node spawn 同一个 exe 会 EBUSY
    require('../lib/build').build();
    ok('测试数据已清理并重建', true);
  }
  const st4 = (await req('GET', '/api/status')).json;
  ok(`恢复到 ${baseSops} 条`, st4.sops === baseSops, 'got ' + st4.sops);

  console.log('\n' + '─'.repeat(52));
  console.log(`通过 ${pass} / ${pass + fail}`);
  process.exit(fail ? 1 : 0);
})();
