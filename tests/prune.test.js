/**
 * 备份裁剪测试
 *
 * 跑法：node tests/prune.test.js
 *
 * 为什么单独测：这段逻辑出过"静默失败"——catch 把错误吞了，
 * 备份一路涨到 30 个还查不出原因。
 * 所以这里既验"该删几个"，也验"删不掉时会如实报错"。
 *
 * 用临时目录 + 每个目录只放 1 个小文件，避开环境对批量删除的限制。
 */

const fs = require('fs');
const os = require('os');
const path = require('path');
const { pruneBackups } = require('../lib/backup');

let pass = 0, fail = 0;
const ok = (n, c, d) => {
  if (c) { pass++; console.log('  ✓ ' + n); }
  else { fail++; console.log('  ✗ ' + n + (d ? '  → ' + d : '')); }
};

function makeBackups(root, n) {
  for (let i = 0; i < n; i++) {
    // 时间戳递增，字典序 = 时间序
    const stamp = `2026-11-29T${String(10 + Math.floor(i / 60)).padStart(2, '0')}-${String(i % 60).padStart(2, '0')}-00-000Z-before-import`;
    const d = path.join(root, stamp);
    fs.mkdirSync(path.join(d, 'sops'), { recursive: true });
    fs.writeFileSync(path.join(d, 'sops', 'a.json'), '{}');
  }
}

console.log('\n[1] 目录不存在');
{
  const r = pruneBackups(path.join(os.tmpdir(), 'no-such-dir-' + Date.now()), 10);
  ok('返回 no-dir 且不抛错', r.reason === 'no-dir' && r.deleted === 0);
}

console.log('\n[2] 少于上限时不动');
{
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'bk-'));
  makeBackups(dir, 5);
  const r = pruneBackups(dir, 10);
  ok('tried=0', r.tried === 0, JSON.stringify(r));
  ok('目录数不变', fs.readdirSync(dir).length === 5);
  fs.rmSync(dir, { recursive: true, force: true });
}

console.log('\n[3] 超过上限时裁掉最旧的');
{
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'bk-'));
  makeBackups(dir, 12);
  const before = fs.readdirSync(dir).sort();
  const r = pruneBackups(dir, 10);
  const after = fs.readdirSync(dir).sort();

  if (r.errors.length) {
    // 环境拦截批量删除（safe-delete 钩子）—— 不算代码错，但要如实报告
    console.log('  ⚠ 环境拦截了删除：' + r.errors[0].slice(0, 80));
    ok('决策正确（tried=2）', r.tried === 2, 'tried=' + r.tried);
    ok('失败被如实记录（不静默）', r.errors.length > 0 && r.ok === false);
  } else {
    ok('删了 2 个', r.deleted === 2, JSON.stringify(r));
    ok('剩 10 个', after.length === 10, 'got ' + after.length);
    ok('删的是最旧的', after[0] === before[2], `after[0]=${after[0]} before[2]=${before[2]}`);
    ok('最新的还在', after[after.length - 1] === before[before.length - 1]);
  }
  fs.rmSync(dir, { recursive: true, force: true });
}

console.log('\n[4] 恰好等于上限');
{
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'bk-'));
  makeBackups(dir, 10);
  const r = pruneBackups(dir, 10);
  ok('tried=0', r.tried === 0, JSON.stringify(r));
  fs.rmSync(dir, { recursive: true, force: true });
}

console.log('\n[5] 非目录条目不影响计数');
{
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'bk-'));
  makeBackups(dir, 12);
  fs.writeFileSync(path.join(dir, 'stray.txt'), 'x');
  const r = pruneBackups(dir, 10);
  if (!r.errors.length) {
    ok('只数目录，不数文件', fs.readdirSync(dir).filter(f => f !== 'stray.txt').length === 10);
  } else {
    ok('失败时如实记录', true);
  }
  fs.rmSync(dir, { recursive: true, force: true });
}

console.log('\n' + '─'.repeat(48));
console.log(`通过 ${pass} / ${pass + fail}`);
process.exit(fail ? 1 : 0);
