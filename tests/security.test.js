/**
 * 安全性测试
 *
 * 跑法：
 *   node server.js &
 *   node tests/security.test.js
 *
 * 这份测试是**对着真实攻击面写的**，不是走过场。
 * 下面每一组都对应一次实际发现的问题（见每组开头的注释）。
 */

const fs = require('fs');
const path = require('path');
const { createZip } = require('../lib/zip');

const BASE = process.env.BASE || 'http://127.0.0.1:3000';
const ROOT = path.resolve(__dirname, '..');

let pass = 0, fail = 0;
const results = [];

function ok(name, cond, detail) {
  if (cond) { pass++; console.log('  ✓ ' + name); }
  else { fail++; console.log('  ✗ ' + name + (detail ? '  → ' + detail : '')); }
}

async function code(p) {
  try { const r = await fetch(BASE + p); return r.status; }
  catch (e) { return 'ERR ' + e.message; }
}

(async () => {
  // 清场：本测试会真的导入 demo-pack（用 skip 策略避免重复），
  // 但首次运行会写入，所以开头和结尾都要清，保证不污染库。
  const cleanupProbes = () => {
    const dir = path.join(ROOT, 'data/sops');
    let n = 0;
    for (const f of fs.readdirSync(dir)) {
      if (/^(fixture-probe|depth-probe|big-probe|xss-probe)\.json$/.test(f)) {
        fs.unlinkSync(path.join(dir, f));
        n++;
      }
    }
    if (n) require('../lib/build').build();
    return n;
  };
  cleanupProbes();

  // 确认服务在线
  let up = false;
  try {
    const r = await fetch(BASE + '/api/status');
    up = r.ok;
  } catch (_) {}
  if (!up) { console.error('服务没起，先 node server.js'); process.exit(1); }

  /* ══════════════════════════════════════════
     [1] 静态文件白名单
     发现过：server.js / package.json / tests/ / tools/ 全部 200 泄漏。
     根因是用黑名单列举"不该给什么"，必然遗漏。
     ══════════════════════════════════════════ */
  console.log('\n[1] 静态文件白名单');

  const mustBlock = [
    '/server.js',
    '/package.json',
    '/package-lock.json',
    '/tests/schema.test.js',
    '/tests/import.test.js',
    '/tools/shot.js',
    '/lib/zip.js',
    '/lib/validate.js',
    '/scripts/build-sops.mjs',
    '/data/sops/calc-lim-taylor.json',
    '/data/problems/p-taylor-sinx.json',
    '/data/backups/',
    '/.workbuddy/memory/2026-11-29.md',
    '/.gitignore',
  ];
  for (const p of mustBlock) {
    ok('拒绝 ' + p, (await code(p)) === 403, 'got ' + (await code(p)));
  }

  const mustAllow = [
    ['/index.html', 200],
    ['/js/sop-library.js', 200],
    ['/js/sop-semantic.js', 200],
    ['/data/classic-problems.js', 200],
    ['/data/bare-answers.js', 200],
    ['/vendor/katex/katex.min.css', 200],
    ['/config/llm.config.js', 200],   // 页面要靠它初始化 AI 判定器
  ];
  for (const [p, want] of mustAllow) {
    ok(`放行 ${p}`, (await code(p)) === want, 'got ' + (await code(p)));
  }

  /* ══════════════════════════════════════════
     [2] 目录穿越
     ══════════════════════════════════════════ */
  console.log('\n[2] 目录穿越');
  const traversal = [
    '/%2e%2e/%2e%2e/windows/win.ini',
    '/..%5c..%5cwindows%5cwin.ini',
    '/%2e%2e%2f%2e%2e%2fpackage.json',
    '/js/../../server.js',
    '/js/%2e%2e/%2e%2e/server.js',
    '/....//server.js',
  ];
  for (const p of traversal) {
    const c = await code(p);
    ok('拦截 ' + p, c === 403 || c === 404, 'got ' + c);
  }

  /* ══════════════════════════════════════════
     [3] CSRF
     发现过：Content-Type: text/plain 能成功导入 —— 任意网页都能
     让访客浏览器往 localhost:3000 塞一个包。
     ══════════════════════════════════════════ */
  console.log('\n[3] CSRF 防护');

  const zip = fs.readFileSync(path.join(ROOT, 'tests/fixtures/demo-pack.zip'));

  const badTypes = ['text/plain', 'application/x-www-form-urlencoded', 'multipart/form-data', ''];
  for (const t of badTypes) {
    const headers = t ? { 'Content-Type': t } : {};
    const r = await fetch(BASE + '/api/import', { method: 'POST', headers, body: zip });
    ok(`拒绝 Content-Type「${t || '(空)'}」`, r.status === 415, 'got ' + r.status);
  }

  const evil = await fetch(BASE + '/api/import', {
    method: 'POST',
    headers: { 'Content-Type': 'application/zip', Origin: 'http://evil.example' },
    body: zip,
  });
  ok('拒绝跨站 Origin', evil.status === 403, 'got ' + evil.status);

  const evilNull = await fetch(BASE + '/api/import', {
    method: 'POST',
    headers: { 'Content-Type': 'application/zip', Origin: 'null' },
    body: zip,
  });
  ok('拒绝 Origin: null', evilNull.status === 403, 'got ' + evilNull.status);

  // 正常的本机请求应当放行（用 skip 避免真的写入）
  const good = await fetch(BASE + '/api/import?onConflict=skip', {
    method: 'POST',
    headers: { 'Content-Type': 'application/zip', Origin: BASE },
    body: zip,
  });
  ok('放行本机同源请求', good.status === 200, 'got ' + good.status);

  const opt = await fetch(BASE + '/api/import', { method: 'OPTIONS' });
  ok('不响应 OPTIONS（预检失败即阻止跨站）', opt.status === 405, 'got ' + opt.status);

  /* ══════════════════════════════════════════
     [4] 请求体上限
     ══════════════════════════════════════════ */
  console.log('\n[4] 请求体上限');
  const huge = Buffer.alloc(6 * 1024 * 1024, 0x41);
  let hugeStatus;
  try {
    const r = await fetch(BASE + '/api/import', {
      method: 'POST', headers: { 'Content-Type': 'application/zip' }, body: huge,
    });
    hugeStatus = r.status;
  } catch (e) { hugeStatus = 'connection-reset'; }
  ok('6MB 请求被拒', hugeStatus === 413 || hugeStatus === 'connection-reset', 'got ' + hugeStatus);

  /* ══════════════════════════════════════════
     [5] 畸形输入
     ══════════════════════════════════════════ */
  console.log('\n[5] 畸形输入');
  const malformed = [
    ['空 body', Buffer.alloc(0)],
    ['随机字节', Buffer.from('definitely not a zip file'.repeat(50))],
    ['ZIP 魔数但截断', Buffer.from([0x50, 0x4b, 0x03, 0x04, 0, 0, 0, 0])],
    ['只有 EOCD', (() => { const b = Buffer.alloc(22); b.writeUInt32LE(0x06054b50, 0); return b; })()],
  ];
  for (const [name, body] of malformed) {
    const r = await fetch(BASE + '/api/import', {
      method: 'POST', headers: { 'Content-Type': 'application/zip' }, body,
    });
    ok(name + ' 被拒', r.status === 400, 'got ' + r.status);
  }

  /* ══════════════════════════════════════════
     [6] 资源耗尽攻击
     发现过：352KB / 60000 层的 JSON 让服务卡 9.6 秒（JSON.stringify 爆栈），
     回滚虽然成功，但同步阻塞近 10 秒 —— 反复发就能拖垮服务。
     ══════════════════════════════════════════ */
  console.log('\n[6] 资源耗尽');

  const mkSop = (id, extra) => Object.assign({
    id, version: 1, subject: '高数', category: '数列极限',
    subcategory: '夹逼定理', difficulty: 2,
    trigger: {
      keywords: [
        { t: 'lim', w: 2, required: true, generic: true, alt: ['极限'] },
        { t: '夹逼', w: 4 },
      ],
      pattern: 'lim|极限', exclude: [], named: ['夹逼'],
    },
    steps: [{ title: 'a', body: 'b', why: 'c' }],
    answer: { latex: '0', text: '0' },
    verification: { method: 'numerical', body: 'x' },
    pitfalls: ['p'],
    provenance: {
      source: 'x', initial: 'x',
      reviewers: [{ role: '审校', name: '测试', dept: '数学系', date: '2026-11-29' }],
      revisions: [],
    },
  }, extra || {});

  // 深嵌套
  const deep = '{"a":'.repeat(60000) + '1' + '}'.repeat(60000);
  const deepJson = JSON.stringify(mkSop('depth-probe')).replace('"source":"x"', '"source":' + deep);
  if (!deepJson.includes('{"a":{"a"')) {
    ok('深嵌套载荷构造正确', false, '替换未生效，测试无效');
  } else {
    const t0 = Date.now();
    const r = await fetch(BASE + '/api/import', {
      method: 'POST', headers: { 'Content-Type': 'application/zip' },
      body: createZip([{ name: 'sops/depth-probe.json', data: deepJson }]),
    });
    const ms = Date.now() - t0;
    ok('深嵌套 JSON 被拒', r.status === 400, 'got ' + r.status);
    ok('且是快速拒绝（<2000ms，不是跑完才回滚）', ms < 2000, ms + 'ms');
  }

  // 超大单文件
  const big = mkSop('big-probe', { 'provenance': { source: 'x'.repeat(600 * 1024), initial: 'x', reviewers: [{ role: '审校', name: '测试', dept: 'x', date: 'x' }], revisions: [] } });
  const rBig = await fetch(BASE + '/api/import', {
    method: 'POST', headers: { 'Content-Type': 'application/zip' },
    body: createZip([{ name: 'sops/big-probe.json', data: JSON.stringify(big) }]),
  });
  ok('超大单文件被拒', rBig.status === 400, 'got ' + rBig.status);

  // 拒绝之后服务必须还活着
  const alive = await fetch(BASE + '/api/status').then(r => r.json()).catch(() => null);
  ok('攻击后服务存活', alive && alive.ok === true);

  /* ══════════════════════════════════════════
     [7] 无鉴权现状（记录，不是通过项）
     ══════════════════════════════════════════ */
  console.log('\n[7] 鉴权现状（已知缺口）');
  const st = await fetch(BASE + '/api/status');
  const stJson = await st.json();
  ok('任意本机请求可读状态（无鉴权，符合当前"本地工具"定位）', stJson.ok === true);
  const exp = await fetch(BASE + '/api/export');
  ok('任意本机请求可导出全部数据（同上）', exp.status === 200);

  /* ══════════════════════════════════════════
     汇总
     ══════════════════════════════════════════ */
  const cleaned = cleanupProbes();
  if (cleaned) console.log(`\n已清理 ${cleaned} 个测试残留文件`);

  console.log('\n' + '─'.repeat(54));
  console.log(`通过 ${pass} / ${pass + fail}`);
  if (fail) {
    console.log('\n未通过项需要修复，不要带着它们上线。');
  }
  process.exit(fail ? 1 : 0);
})();
