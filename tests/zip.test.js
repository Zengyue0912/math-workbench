/**
 * ZIP 解析器测试 —— 重点不是"能解压"，而是"该拒绝的都拒绝"
 *
 * 跑法：node tests/zip.test.js
 *
 * 这里手写了一个最小 zip 构造器，因为要造出正常工具不让造的东西：
 *   ../etc/passwd 这样的路径、声明大小造假的条目、超高压缩比的炸弹。
 * 用 Compress-Archive 造不出来这些。
 */

const { readZip, isSafeEntryName, ZipError } = require('../lib/zip');

/* ══════════════════════════════════════════
   最小 zip 构造器（仅 store，不压缩）
   ══════════════════════════════════════════ */

const { makeZip } = require('./_makezip');

/* ══════════════════════════════════════════
   用例
   ══════════════════════════════════════════ */

let pass = 0, fail = 0;

function ok(name, cond, detail) {
  if (cond) { pass++; console.log('  ✓ ' + name); }
  else { fail++; console.log('  ✗ ' + name + (detail ? '  → ' + detail : '')); }
}

function expectThrow(name, fn, expectCode) {
  try {
    fn();
    fail++;
    console.log(`  ✗ ${name}  → 没有抛错（本该拒绝）`);
  } catch (e) {
    const hit = e instanceof ZipError && (!expectCode || e.code === expectCode);
    if (hit) { pass++; console.log(`  ✓ ${name}（${e.code}）`); }
    else { fail++; console.log(`  ✗ ${name}  → 抛了 ${e.code || e.name}: ${e.message}`); }
  }
}

console.log('\n[1] 路径安全判断');
[
  ['sops/a.json', true],
  ['manifest.json', true],
  ['a/../../etc/passwd', false],
  ['../evil.json', false],
  ['/etc/passwd', false],
  ['C:/Windows/x.json', false],
  ['a\\b.json', false],
  ['a\0b.json', false],
].forEach(([n, want]) => ok(`"${n}" → ${want ? '允许' : '拒绝'}`, isSafeEntryName(n) === want));

console.log('\n[2] 正常包');
const good = makeZip([
  { name: 'manifest.json', data: Buffer.from('{"format":"sop-pack/v1"}') },
  { name: 'sops/a.json', data: Buffer.from('{"id":"a"}') },
]);
try {
  const r = readZip(good);
  ok('能解出 2 个文件', r.files.size === 2, 'got ' + r.files.size);
  ok('内容正确', r.files.get('sops/a.json').toString() === '{"id":"a"}');
  const expectTotal = Buffer.byteLength('{"format":"sop-pack/v1"}') + Buffer.byteLength('{"id":"a"}');
  ok('总量统计正确', r.totalBytes === expectTotal, `got ${r.totalBytes}, want ${expectTotal}`);
} catch (e) {
  fail++; console.log('  ✗ 正常包解压失败：' + e.message);
}

console.log('\n[3] zip slip');
expectThrow('拒绝 ../evil.json', () => {
  readZip(makeZip([{ name: '../evil.json', data: Buffer.from('x') }]));
}, 'UNSAFE_PATH');

expectThrow('拒绝嵌套上跳 a/../../x', () => {
  readZip(makeZip([{ name: 'a/../../x.json', data: Buffer.from('x') }]));
}, 'UNSAFE_PATH');

console.log('\n[4] zip bomb');
// 声明解压后 2MB —— 单文件上限 1MB
expectThrow('单文件声明 2MB', () => {
  readZip(makeZip([{ name: 'big.json', data: Buffer.from('x'), fakeComp: 1, fakeUncomp: 2 * 1024 * 1024 }]));
}, 'FILE_TOO_LARGE');

// 压缩比 100000:1
expectThrow('压缩比异常 100000:1', () => {
  readZip(makeZip([{ name: 'bomb.json', data: Buffer.from('x'), fakeComp: 10, fakeUncomp: 1000000 }]));
}, 'SUSPICIOUS_RATIO');

console.log('\n[5] 条目数与总量');
expectThrow('条目数超限', () => {
  const many = Array.from({ length: 600 }, (_, i) => ({ name: `f${i}.json`, data: Buffer.from('x') }));
  readZip(makeZip(many));
}, 'TOO_MANY_ENTRIES');

console.log('\n[6] 畸形输入');
expectThrow('空 Buffer', () => readZip(Buffer.alloc(0)), 'BAD_ZIP');
expectThrow('随机字节', () => readZip(Buffer.from('这不是一个 zip 文件，只是一段文字'.repeat(10))), 'BAD_ZIP');

console.log('\n' + '─'.repeat(50));
console.log(`通过 ${pass} / ${pass + fail}`);
process.exit(fail ? 1 : 0);
