/**
 * 测试专用的 zip 构造器
 *
 * 和 lib/zip.js 的 createZip 的区别：
 *   createZip 会拒绝不安全路径（正确行为——我们不该生成恶意包）；
 *   但测试恰恰要造出 `../evil.json` 这种东西来验证解析器拦不拦得住。
 *
 * 所以这里不做任何校验，纯拼字节。
 */

function makeZip(files) {
  // files: [{ name, data: Buffer|string, fakeComp?, fakeUncomp? }]
  const chunks = [];
  const central = [];
  let offset = 0;

  for (const f of files) {
    const nameBuf = Buffer.from(f.name, 'utf8');
    const data = Buffer.isBuffer(f.data) ? f.data : Buffer.from(String(f.data || ''), 'utf8');
    const compSize = f.fakeComp !== undefined ? f.fakeComp : data.length;
    const uncompSize = f.fakeUncomp !== undefined ? f.fakeUncomp : data.length;

    const local = Buffer.alloc(30);
    local.writeUInt32LE(0x04034b50, 0);
    local.writeUInt16LE(20, 4);
    local.writeUInt16LE(0, 6);        // flags
    local.writeUInt16LE(0, 8);        // method = store
    local.writeUInt32LE(0, 14);       // crc（解析器不校验）
    local.writeUInt32LE(compSize, 18);
    local.writeUInt32LE(uncompSize, 22);
    local.writeUInt16LE(nameBuf.length, 26);
    local.writeUInt16LE(0, 28);

    chunks.push(local, nameBuf, data);

    const cen = Buffer.alloc(46);
    cen.writeUInt32LE(0x02014b50, 0);
    cen.writeUInt16LE(20, 4);
    cen.writeUInt16LE(20, 6);
    cen.writeUInt16LE(0, 8);
    cen.writeUInt16LE(0, 10);         // method = store
    cen.writeUInt32LE(0, 16);         // crc
    cen.writeUInt32LE(compSize, 20);
    cen.writeUInt32LE(uncompSize, 24);
    cen.writeUInt16LE(nameBuf.length, 28);
    cen.writeUInt32LE(offset, 42);

    central.push(Buffer.concat([cen, nameBuf]));
    offset += 30 + nameBuf.length + data.length;
  }

  const cd = Buffer.concat(central);
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0);
  eocd.writeUInt16LE(files.length, 8);
  eocd.writeUInt16LE(files.length, 10);
  eocd.writeUInt32LE(cd.length, 12);
  eocd.writeUInt32LE(offset, 16);

  return Buffer.concat([...chunks, cd, eocd]);
}

module.exports = { makeZip };
