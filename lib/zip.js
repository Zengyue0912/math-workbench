/**
 * 最小只读 ZIP 解析器
 *
 * 为什么不用现成的库：
 *   ① 项目零外部依赖，装库会破坏"双击就能跑"
 *   ② 解压是最典型的攻击面，必须能逐条控制——
 *      路径白名单、单文件上限、压缩比检测都得自己说了算，
 *      用别人的库只能事后检查，拦不住解压过程本身
 *
 * 只做只读：不写 zip、不支持加密、不处理符号链接。
 * 支持压缩方法 0（store）和 8（deflate），覆盖 99% 的常规 zip。
 */

const zlib = require('zlib');

const SIG_EOCD = 0x06054b50;
const SIG_CENTRAL = 0x02014b50;
const SIG_LOCAL = 0x04034b50;

const DEFAULTS = {
  maxEntries: 500,          // 条目数上限
  maxFileBytes: 1 * 1024 * 1024,    // 单文件解压后 ≤1MB
  maxTotalBytes: 10 * 1024 * 1024,  // 全部解压后 ≤10MB
  maxRatio: 100,            // 压缩比上限，防 zip bomb
};

class ZipError extends Error {
  constructor(msg, code) {
    super(msg);
    this.code = code || 'ZIP_ERROR';
  }
}

/**
 * 路径是否安全。
 *
 * zip slip 的本质是：包里的文件名带 ../，解压时就把文件写到目标目录外面。
 * 所以不能只看"能不能解压"，必须逐条判断名字能不能用。
 */
function isSafeEntryName(name) {
  if (!name || typeof name !== 'string') return false;
  if (name.length > 200) return false;
  if (name.includes('\0')) return false;           // 空字节截断
  if (name.startsWith('/') || name.startsWith('\\')) return false;  // 绝对路径
  if (/^[a-zA-Z]:/.test(name)) return false;        // Windows 盘符 C:
  if (name.split(/[\\/]/).some(seg => seg === '..')) return false;  // 上跳
  if (name.includes('\\')) return false;            // 只认 / 分隔，避免 Windows 路径混淆
  return true;
}

/**
 * 解析 zip 结构，返回条目列表（不解压数据）。
 */
function listEntries(buf, limits = {}) {
  const L = { ...DEFAULTS, ...limits };

  if (!Buffer.isBuffer(buf) || buf.length < 22) {
    throw new ZipError('文件太小，不是有效的 zip', 'BAD_ZIP');
  }

  // 从文件尾向前找 EOCD（注释最长 65535 字节）
  let eocd = -1;
  const scanStart = Math.max(0, buf.length - 22 - 65535);
  for (let i = buf.length - 22; i >= scanStart; i--) {
    if (buf.readUInt32LE(i) === SIG_EOCD) { eocd = i; break; }
  }
  if (eocd < 0) throw new ZipError('找不到 zip 目录结构', 'BAD_ZIP');

  const count = buf.readUInt16LE(eocd + 10);
  const cdOffset = buf.readUInt32LE(eocd + 16);

  if (count === 0) throw new ZipError('zip 是空的', 'EMPTY');
  if (count > L.maxEntries) {
    throw new ZipError(`条目数 ${count} 超过上限 ${L.maxEntries}`, 'TOO_MANY_ENTRIES');
  }
  if (cdOffset >= buf.length) throw new ZipError('目录偏移越界', 'BAD_ZIP');

  const entries = [];
  let p = cdOffset;

  for (let i = 0; i < count; i++) {
    if (p + 46 > buf.length || buf.readUInt32LE(p) !== SIG_CENTRAL) {
      throw new ZipError(`第 ${i + 1} 个目录项损坏`, 'BAD_ZIP');
    }

    const flags = buf.readUInt16LE(p + 8);
    const method = buf.readUInt16LE(p + 10);
    const compSize = buf.readUInt32LE(p + 20);
    const uncompSize = buf.readUInt32LE(p + 24);
    const nameLen = buf.readUInt16LE(p + 28);
    const extraLen = buf.readUInt16LE(p + 30);
    const commentLen = buf.readUInt16LE(p + 32);
    const localOffset = buf.readUInt32LE(p + 42);

    if (p + 46 + nameLen > buf.length) throw new ZipError('文件名越界', 'BAD_ZIP');

    /*
     * 文件名编码：
     *   flags bit 11 (0x0800) = 文件名是 UTF-8
     *   否则按打包工具的本地编码，中文 Windows 下实际是 GBK
     * 不处理的话，GBK 包的中文文件名会变成一串乱码，
     * 后续按 sops/ 前缀分类就全部失效。
     */
    const nameBuf = buf.slice(p + 46, p + 46 + nameLen);
    let name;
    if (flags & 0x0800) {
      name = nameBuf.toString('utf8');
    } else {
      try {
        name = new TextDecoder('gbk').decode(nameBuf);
      } catch (_) {
        name = nameBuf.toString('latin1');
      }
    }

    // bit 0 = 加密
    if (flags & 0x1) {
      throw new ZipError(`「${name}」是加密文件，不支持`, 'ENCRYPTED');
    }

    entries.push({
      name, method, compSize, uncompSize, localOffset,
      isDir: name.endsWith('/'),
    });

    p += 46 + nameLen + extraLen + commentLen;
  }

  return entries;
}

/**
 * 解压单个条目。
 *
 * 三重防炸：
 *   ① 声明大小超限直接拒
 *   ② 声明压缩比异常直接拒
 *   ③ 真正解压时用 maxOutputLength 兜底 ——
 *      因为前面两个都基于"包里自称的大小"，是可以伪造的
 */
function extractEntry(buf, entry, limits = {}) {
  const L = { ...DEFAULTS, ...limits };

  if (entry.isDir) return Buffer.alloc(0);
  if (!isSafeEntryName(entry.name)) {
    throw new ZipError(`路径不安全：${entry.name}`, 'UNSAFE_PATH');
  }

  if (entry.uncompSize > L.maxFileBytes) {
    throw new ZipError(
      `「${entry.name}」解压后 ${fmt(entry.uncompSize)}，超过单文件上限 ${fmt(L.maxFileBytes)}`,
      'FILE_TOO_LARGE'
    );
  }

  if (entry.compSize > 0 && entry.uncompSize / entry.compSize > L.maxRatio) {
    throw new ZipError(
      `「${entry.name}」压缩比 ${Math.round(entry.uncompSize / entry.compSize)}:1，疑似 zip bomb`,
      'SUSPICIOUS_RATIO'
    );
  }

  const lo = entry.localOffset;
  if (lo + 30 > buf.length || buf.readUInt32LE(lo) !== SIG_LOCAL) {
    throw new ZipError(`「${entry.name}」本地头损坏`, 'BAD_ZIP');
  }

  const lnameLen = buf.readUInt16LE(lo + 26);
  const lextraLen = buf.readUInt16LE(lo + 28);
  const dataStart = lo + 30 + lnameLen + lextraLen;
  const dataEnd = dataStart + entry.compSize;
  if (dataEnd > buf.length) throw new ZipError(`「${entry.name}」数据越界`, 'BAD_ZIP');

  const raw = buf.slice(dataStart, dataEnd);

  if (entry.method === 0) return raw;

  if (entry.method === 8) {
    try {
      return zlib.inflateRawSync(raw, { maxOutputLength: L.maxFileBytes });
    } catch (e) {
      if (e.code === 'ERR_BUFFER_TOO_LARGE' || /maxOutputLength/i.test(e.message)) {
        throw new ZipError(`「${entry.name}」解压后体积超限（疑似 zip bomb）`, 'BOMB');
      }
      throw new ZipError(`「${entry.name}」解压失败：${e.message}`, 'INFLATE_FAIL');
    }
  }

  throw new ZipError(`「${entry.name}」用了不支持的压缩方法 ${entry.method}`, 'UNSUPPORTED_METHOD');
}

/**
 * 一次性读取整个包：列目录 + 逐个解压 + 总量控制。
 * 返回 { files: Map<name, Buffer>, totalBytes }
 */
function readZip(buf, limits = {}) {
  const L = { ...DEFAULTS, ...limits };
  const entries = listEntries(buf, L);

  const files = new Map();
  let total = 0;

  for (const e of entries) {
    if (e.isDir) continue;
    const data = extractEntry(buf, e, L);
    total += data.length;
    if (total > L.maxTotalBytes) {
      throw new ZipError(
        `解压总量超过 ${fmt(L.maxTotalBytes)}，拒绝继续`,
        'TOTAL_TOO_LARGE'
      );
    }
    files.set(e.name, data);
  }

  return { files, totalBytes: total, entries };
}

function fmt(n) {
  if (n < 1024) return n + 'B';
  if (n < 1024 * 1024) return (n / 1024).toFixed(1) + 'KB';
  return (n / 1024 / 1024).toFixed(1) + 'MB';
}

/* ══════════════════════════════════════════
   打包（导出用）
   ══════════════════════════════════════════ */

let CRC_TABLE = null;
function crc32(buf) {
  if (!CRC_TABLE) {
    CRC_TABLE = new Int32Array(256);
    for (let i = 0; i < 256; i++) {
      let c = i;
      for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1;
      CRC_TABLE[i] = c;
    }
  }
  let c = 0 ^ -1;
  for (const byte of buf) c = (c >>> 8) ^ CRC_TABLE[(c ^ byte) & 0xFF];
  return (c ^ -1) >>> 0;
}

/**
 * 生成 zip（仅 store 不压缩）。
 * 不压缩是有意的：包本来就小（几十 KB），省掉 deflate 就省掉一整类兼容问题。
 *
 * @param {Array<{name: string, data: Buffer|string}>} files
 */
function createZip(files) {
  const chunks = [];
  const central = [];
  let offset = 0;

  for (const f of files) {
    const name = f.name;
    if (!isSafeEntryName(name)) throw new ZipError(`打包路径不安全：${name}`, 'UNSAFE_PATH');

    const nameBuf = Buffer.from(name, 'utf8');
    const data = Buffer.isBuffer(f.data) ? f.data : Buffer.from(String(f.data), 'utf8');
    const sum = crc32(data);

    const local = Buffer.alloc(30);
    local.writeUInt32LE(SIG_LOCAL, 0);
    local.writeUInt16LE(20, 4);
    local.writeUInt16LE(0x0800, 6);          // bit 11：文件名是 UTF-8
    local.writeUInt16LE(0, 8);               // store
    local.writeUInt32LE(sum, 14);
    local.writeUInt32LE(data.length, 18);
    local.writeUInt32LE(data.length, 22);
    local.writeUInt16LE(nameBuf.length, 26);
    local.writeUInt16LE(0, 28);

    chunks.push(local, nameBuf, data);

    const cen = Buffer.alloc(46);
    cen.writeUInt32LE(SIG_CENTRAL, 0);
    cen.writeUInt16LE(20, 4);
    cen.writeUInt16LE(20, 6);
    cen.writeUInt16LE(0x0800, 8);
    cen.writeUInt16LE(0, 10);
    cen.writeUInt32LE(sum, 16);
    cen.writeUInt32LE(data.length, 20);
    cen.writeUInt32LE(data.length, 24);
    cen.writeUInt16LE(nameBuf.length, 28);
    cen.writeUInt32LE(offset, 42);

    central.push(Buffer.concat([cen, nameBuf]));
    offset += 30 + nameBuf.length + data.length;
  }

  const cd = Buffer.concat(central);
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(SIG_EOCD, 0);
  eocd.writeUInt16LE(files.length, 8);
  eocd.writeUInt16LE(files.length, 10);
  eocd.writeUInt32LE(cd.length, 12);
  eocd.writeUInt32LE(offset, 16);

  return Buffer.concat([...chunks, cd, eocd]);
}

module.exports = {
  readZip, listEntries, extractEntry, createZip, crc32,
  isSafeEntryName, ZipError, DEFAULTS, fmt,
};
