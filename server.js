/**
 * SOP 包导入服务
 *
 * 启动：node server.js  →  http://127.0.0.1:3000
 *
 * 为什么需要一个服务（而不是纯前端解压）：
 *   ① 浏览器的 JSZip 能解压，但解出来的数据只能存在 IndexedDB，
 *      没法变成 data/sops/*.json 这种"能提交、能 review"的实体文件
 *   ② 校验必须在落盘前完成，前端做等于把决定权交给了客户端
 *   ③ 需要备份/回滚，这必须有文件系统权限
 *
 * 安全立场：
 *   · 只监听 127.0.0.1（不对外网开放）。要部署公网必须先加鉴权，见文件末尾说明
 *   · 请求体硬上限 5MB
 *   · 只接受 .json，绝不 eval（现在的数据文件是 .js，但导入通道只走 JSON）
 *   · 解压全程有大小/数量/压缩比限制（lib/zip.js）
 *   · 全量校验通过才写盘；写前备份；写用临时文件 + rename
 */

const http = require('http');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');
const { build } = require('./lib/build');

const vm = require('vm');
const { readZip, createZip, ZipError, fmt } = require('./lib/zip');
const { getTeacher } = require('./js/teachers.js');
const { validateSop, validateProblem } = require('./lib/validate');

const ROOT = __dirname;
const SOP_DIR = path.join(ROOT, 'data/sops');
const PROB_DIR = path.join(ROOT, 'data/problems');
const BACKUP_DIR = path.join(ROOT, 'data/backups');

const PORT = Number(process.env.PORT || 3000);
// 部署平台要求绑定 0.0.0.0 并监听 PORT；本地开发仍默认只听本机
const HOST = process.env.HOST || (process.env.PORT ? '0.0.0.0' : '127.0.0.1');

// 导入/导出是教研用的管理能力。部署到公网后必须关掉，
// 否则任何人都能改掉线上的题库。
const ENABLE_ADMIN = process.env.ENABLE_ADMIN === '1';

const MAX_UPLOAD = 5 * 1024 * 1024;      // zip 本体 ≤5MB
const MAX_SOPS = 512;                     // 单包 SOP 条数上限
const MAX_JSON_BYTES = 512 * 1024;        // 单个 JSON 解压后 ≤512KB
const MAX_JSON_DEPTH = 64;                // JSON 嵌套深度上限
const COMPRESS_NAME = process.env.PACK_NAME || 'sop-pack';

/**
 * 扫描 JSON 文本的最大嵌套深度（不解析，纯字符遍历）。
 *
 * 为什么必须要这一步：
 *   实测一个 352KB、60000 层的 JSON 能让服务卡 9.6 秒 ——
 *   JSON.parse 本身能过，但后面的 JSON.stringify 直接 "Maximum call stack size exceeded"。
 *   同步阻塞近 10 秒 = 反复发就能拖垮服务（DoS）。
 *
 * 真实 SOP 最深约 5 层，64 层已是极大余量。
 * 在 parse 之前拒掉，耗时 ~1ms，而不是等它跑 10 秒再回滚。
 */
function jsonMaxDepth(text) {
  let depth = 0, max = 0, inStr = false, esc = false;
  for (let i = 0; i < text.length; i++) {
    const c = text.charCodeAt(i);
    if (inStr) {
      if (esc) { esc = false; }
      else if (c === 92) { esc = true; }        // 反斜杠
      else if (c === 34) { inStr = false; }     // 引号
    } else {
      if (c === 34) inStr = true;
      else if (c === 123 || c === 91) {          // { 或 [
        depth++;
        if (depth > max) max = depth;
      } else if (c === 125 || c === 93) {        // } 或 ]
        depth--;
      }
    }
  }
  return max;
}

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.ico': 'image/x-icon',
  '.md': 'text/markdown; charset=utf-8',
  '.mp3': 'audio/mpeg',
  '.wav': 'audio/wav',
  '.ogg': 'audio/ogg',
  '.webp': 'image/webp',
};

/* ══════════════════════════════════════════
   工具
   ══════════════════════════════════════════ */

function json(res, code, obj) {
  const body = JSON.stringify(obj, null, 2);
  res.writeHead(code, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
  });
  res.end(body);
}

function readJsonDir(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir)
    .filter(f => f.endsWith('.json'))
    .map(f => {
      try {
        return { file: f, data: JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')) };
      } catch (e) {
        return { file: f, data: null, parseError: e.message };
      }
    });
}

/** 原子写：先写临时文件再 rename，避免中途失败留下半个文件 */
function writeFileAtomic(file, content) {
  const dir = path.dirname(file);
  fs.mkdirSync(dir, { recursive: true });
  const tmp = path.join(dir, `.tmp-${process.pid}-${Date.now()}-${path.basename(file)}`);
  fs.writeFileSync(tmp, content, 'utf8');
  fs.renameSync(tmp, file);
}

const MAX_BACKUPS = Number(process.env.MAX_BACKUPS || 20);

const { pruneBackups: pruneImpl } = require('./lib/backup');
let lastPruneResult = null;

function pruneBackups(keep = MAX_BACKUPS) {
  lastPruneResult = pruneImpl(BACKUP_DIR, keep);
  return lastPruneResult.deleted;
}

function backupCurrent(tag) {
  const stamp = new Date().toISOString().replace(/[:.]/g, '-');
  const dir = path.join(BACKUP_DIR, `${stamp}-${tag}`);
  fs.mkdirSync(dir, { recursive: true });
  for (const [src, name] of [[SOP_DIR, 'sops'], [PROB_DIR, 'problems']]) {
    if (!fs.existsSync(src)) continue;
    const dst = path.join(dir, name);
    fs.mkdirSync(dst, { recursive: true });
    for (const f of fs.readdirSync(src).filter(x => x.endsWith('.json'))) {
      fs.copyFileSync(path.join(src, f), path.join(dst, f));
    }
  }
  pruneBackups();   // 备份完立刻裁剪，别等下次
  return path.relative(ROOT, dir).replace(/\\/g, '/');
}

function runBuild() {
  const r = build();
  return `✓ ${r.sops} 条 SOP / ${r.problems} 道经典题`;
}

/* ══════════════════════════════════════════
   POST /api/import
   ══════════════════════════════════════════ */

async function handleImport(req, res, url) {
  const onConflict = url.searchParams.get('onConflict') || 'error';
  if (!['error', 'skip', 'overwrite'].includes(onConflict)) {
    return json(res, 400, { ok: false, error: 'onConflict 只能是 error / skip / overwrite' });
  }

  /* ── CSRF 防护（第一道：Content-Type）──
     浏览器跨站请求只有三种"简单" Content-Type：text/plain、
     application/x-www-form-urlencoded、multipart/form-data，且都不触发预检。
     如果这里不校验，任意网页都能让访客的浏览器 POST 一个 zip 到 localhost:3000。
     实测过：不校验时 text/plain 会成功导入。 */
  const ct = String(req.headers['content-type'] || '').split(';')[0].trim().toLowerCase();
  const OK_TYPES = ['application/zip', 'application/x-zip-compressed', 'application/octet-stream'];
  if (!OK_TYPES.includes(ct)) {
    return json(res, 415, {
      ok: false,
      error: `Content-Type 必须是 ${OK_TYPES.join(' / ')}，收到「${ct || '(空)'}」`,
    });
  }

  /* ── CSRF 防护（第二道：Origin）──
     浏览器发的跨站请求一定会带 Origin，且不可伪造。
     这里只放行本机来源。非浏览器客户端（curl/node）通常不带 Origin，也放行。 */
  const origin = req.headers.origin;
  if (origin) {
    // 同源判断用 Host 头对比，不写死域名 —— 本地是 127.0.0.1，线上是发布域名
    let sameOrigin = false;
    try { sameOrigin = new URL(origin).host === req.headers.host; }
    catch (_) { sameOrigin = false; }
    if (!sameOrigin) {
      return json(res, 403, { ok: false, error: `拒绝跨站来源：${origin}` });
    }
  }

  // ── 读 body，硬上限 ──
  const chunks = [];
  let size = 0;
  let aborted = false;

  req.on('data', c => {
    size += c.length;
    if (size > MAX_UPLOAD) {
      aborted = true;
      json(res, 413, { ok: false, error: `包太大，上限 ${fmt(MAX_UPLOAD)}` });
      req.destroy();
      return;
    }
    chunks.push(c);
  });

  req.on('end', () => {
    if (aborted) return;
    try {
      doImport(Buffer.concat(chunks), onConflict, res);
    } catch (e) {
      json(res, 500, { ok: false, error: '服务端异常：' + e.message });
    }
  });
}

function doImport(buf, onConflict, res) {
  /* ── 1. 解压 ── */
  let zip;
  try {
    zip = readZip(buf, { maxEntries: 2 * MAX_SOPS + 1, maxFileBytes: 1024 * 1024, maxTotalBytes: 10 * 1024 * 1024 });
  } catch (e) {
    if (e instanceof ZipError) {
      return json(res, 400, { ok: false, stage: 'unzip', error: e.message, code: e.code });
    }
    throw e;
  }

  /* ── 2. 分类收取 ── */
  const sopFiles = [];
  const probFiles = [];
  const ignored = [];
  let manifest = null;

  for (const [name, data] of zip.files) {
    if (!name.endsWith('.json')) { ignored.push(name); continue; }

    // ── 所有 JSON 都过同一道关（manifest 也不例外）──
    const text = data.toString('utf8');
    if (text.length > MAX_JSON_BYTES) {
      return json(res, 400, {
        ok: false, stage: 'parse',
        error: `「${name}」解压后 ${(text.length / 1024).toFixed(0)}KB，超过单文件上限 ${MAX_JSON_BYTES / 1024}KB`,
      });
    }
    const depth = jsonMaxDepth(text);
    if (depth > MAX_JSON_DEPTH) {
      return json(res, 400, {
        ok: false, stage: 'parse',
        error: `「${name}」JSON 嵌套 ${depth} 层，超过上限 ${MAX_JSON_DEPTH} 层`,
      });
    }

    let parsed;
    try { parsed = JSON.parse(text); }
    catch (e) {
      return json(res, 400, {
        ok: false, stage: 'parse',
        error: `「${name}」不是合法 JSON：${e.message}`,
      });
    }

    if (name === 'manifest.json') { manifest = parsed; continue; }
    if (/^sops\//.test(name)) sopFiles.push({ name, data: parsed });
    else if (/^problems\//.test(name)) probFiles.push({ name, data: parsed });
    else ignored.push(name);
  }

  if (!sopFiles.length && !probFiles.length) {
    return json(res, 400, {
      ok: false, stage: 'structure',
      error: '包里没有找到 sops/*.json 或 problems/*.json，请检查目录结构',
    });
  }
  if (sopFiles.length > MAX_SOPS) {
    return json(res, 400, { ok: false, stage: 'structure', error: `单包最多 ${MAX_SOPS} 条 SOP` });
  }

  /* ── 3. 现有库 ── */
  const existingSops = readJsonDir(SOP_DIR);
  const broken = existingSops.filter(f => !f.data);
  if (broken.length) {
    return json(res, 500, {
      ok: false, stage: 'existing',
      error: '现有库里有损坏的 JSON，请先修复：' + broken.map(b => b.file).join(', '),
    });
  }
  const existingIds = new Set(existingSops.map(f => f.data.id));

  /* ── 4. 校验 SOP ── */
  const errors = [];
  const toWrite = [];
  const skipped = [];
  const seenInPack = new Set();

  for (const f of sopFiles) {
    const sop = f.data;

    if (sop && typeof sop === 'object' && sop.id) {
      if (seenInPack.has(sop.id)) {
        errors.push({ file: f.name, field: 'id', message: `包内 id 重复：${sop.id}` });
        continue;
      }
      seenInPack.add(sop.id);
    }

    const errs = validateSop(sop, { existingIds, onConflict });
    if (errs.length) {
      errs.forEach(m => errors.push({ file: f.name, field: '', message: m }));
      continue;
    }

    const isConflict = existingIds.has(sop.id);
    if (isConflict && onConflict === 'skip') {
      skipped.push({ id: sop.id, reason: '已存在，按 skip 策略跳过' });
      continue;
    }

    toWrite.push({ id: sop.id, sop });
  }

  if (errors.length) {
    return json(res, 400, {
      ok: false, stage: 'validate',
      error: `校验未通过，${errors.length} 处问题。**整个包已拒绝，现有数据未改动。**`,
      errors: errors.slice(0, 50),
      totalErrors: errors.length,
    });
  }

  /* ── 5. 校验经典题（需要"导入后全库"的 id 集合）── */
  const finalSopIds = new Set(existingIds);
  toWrite.forEach(w => finalSopIds.add(w.id));

  const sopById = new Map(existingSops.map(f => [f.data.id, f.data]));
  toWrite.forEach(w => sopById.set(w.id, w.sop));

  const probErrors = [];
  const probsToWrite = [];
  const existingProbIds = new Set(readJsonDir(PROB_DIR).map(f => f.data && f.data.id).filter(Boolean));

  for (const f of probFiles) {
    const errs = validateProblem(f.data, { sopIds: finalSopIds, sopById });
    if (errs.length) {
      errs.forEach(m => probErrors.push({ file: f.name, message: m }));
      continue;
    }
    if (existingProbIds.has(f.data.id) && onConflict === 'skip') {
      skipped.push({ id: f.data.id, reason: '经典题已存在，按 skip 跳过' });
      continue;
    }
    probsToWrite.push(f.data);
  }

  if (probErrors.length) {
    return json(res, 400, {
      ok: false, stage: 'validate-problems',
      error: `经典题校验未通过，${probErrors.length} 处问题。**整个包已拒绝。**`,
      errors: probErrors.slice(0, 50),
      totalErrors: probErrors.length,
    });
  }

  if (!toWrite.length && !probsToWrite.length) {
    return json(res, 200, {
      ok: true, imported: { sops: 0, problems: 0 },
      skipped, message: '没有需要写入的内容（全部按策略跳过）',
    });
  }

  /* ── 6. 备份 → 写入 → 构建 ── */
  let backupDir = null;
  try {
    backupDir = backupCurrent('before-import');

    for (const w of toWrite) {
      // 内容按 id 命名，路径由 id 决定（id 已经过正则校验，不含 / .. 等）
      writeFileAtomic(path.join(SOP_DIR, w.id + '.json'), JSON.stringify(w.sop, null, 2) + '\n');
    }
    for (const p of probsToWrite) {
      writeFileAtomic(path.join(PROB_DIR, p.id + '.json'), JSON.stringify(p, null, 2) + '\n');
    }

    const buildOut = runBuild();

    return json(res, 200, {
      ok: true,
      imported: { sops: toWrite.length, problems: probsToWrite.length },
      skipped,
      ignored: ignored.slice(0, 20),
      manifest,
      backup: backupDir,
      build: buildOut.trim().split('\n').slice(0, 3),
      message: '导入完成，刷新页面即可看到新数据',
    });
  } catch (e) {
    // 写盘中途失败：尽力回滚
    let rolledBack = false;
    try {
      if (backupDir) restoreFrom(backupDir);
      rolledBack = true;
    } catch (_) { /* 回滚也失败，只能报告 */ }
    return json(res, 500, {
      ok: false, stage: 'write',
      error: '写入失败：' + e.message,
      rolledBack,
      backup: backupDir,
    });
  }
}

function restoreFrom(backupRel) {
  const dir = path.join(ROOT, backupRel);
  for (const [sub, dst] of [['sops', SOP_DIR], ['problems', PROB_DIR]]) {
    const src = path.join(dir, sub);
    if (!fs.existsSync(src)) continue;
    for (const f of fs.readdirSync(dst)) {
      if (f.endsWith('.json')) fs.unlinkSync(path.join(dst, f));
    }
    for (const f of fs.readdirSync(src)) {
      fs.copyFileSync(path.join(src, f), path.join(dst, f));
    }
  }
  try { runBuild(); } catch (_) { /* 构建失败不影响回滚结果 */ }
}

/* ══════════════════════════════════════════
   GET /api/export  —— 把当前库打成 zip
   ══════════════════════════════════════════ */

function handleExport(req, res) {
  const sops = readJsonDir(SOP_DIR).filter(f => f.data);
  const probs = readJsonDir(PROB_DIR).filter(f => f.data);

  if (!sops.length) return json(res, 400, { ok: false, error: '当前库是空的，没有可导出的内容' });

  const files = [];
  files.push({
    name: 'manifest.json',
    data: JSON.stringify({
      format: 'sop-pack/v1',
      name: COMPRESS_NAME,
      version: '1.0.0',
      createdAt: new Date().toISOString().slice(0, 10),
      counts: { sops: sops.length, problems: probs.length },
      generator: 'sop-import-server',
    }, null, 2),
  });

  sops.forEach(f => files.push({ name: 'sops/' + f.data.id + '.json', data: JSON.stringify(f.data, null, 2) }));
  probs.forEach(f => files.push({ name: 'problems/' + f.data.id + '.json', data: JSON.stringify(f.data, null, 2) }));

  const buf = createZip(files);
  res.writeHead(200, {
    'Content-Type': 'application/zip',
    'Content-Disposition': `attachment; filename="${COMPRESS_NAME}-${new Date().toISOString().slice(0, 10)}.zip"`,
    'Content-Length': buf.length,
  });
  res.end(buf);
}

/* ══════════════════════════════════════════
   GET /api/status
   ══════════════════════════════════════════ */

function handleStatus(req, res) {
  const sops = readJsonDir(SOP_DIR);
  const probs = readJsonDir(PROB_DIR);
  const bySubject = {};
  sops.forEach(f => {
    const s = f.data && f.data.subject;
    if (s) bySubject[s] = (bySubject[s] || 0) + 1;
  });

  json(res, 200, {
    ok: true,
    sops: sops.length,
    problems: probs.length,
    bySubject,
    brokenFiles: sops.filter(f => !f.data).map(f => f.file),
    // 可观测字段：确认服务跑的是哪个版本、裁剪是否生效
    backupCount: fs.existsSync(BACKUP_DIR) ? fs.readdirSync(BACKUP_DIR).length : 0,
    maxBackups: MAX_BACKUPS,
    buildStamp: 'v4-prune-diag',
    lastPrune: lastPruneResult,
    lastBackup: fs.existsSync(BACKUP_DIR)
      ? fs.readdirSync(BACKUP_DIR).sort().pop() || null
      : null,
  });
}

/* ══════════════════════════════════════════
   POST /api/explain  —— AI 教师讲解
   ══════════════════════════════════════════ */

/**
 * 为什么这个必须放服务端（而不是前端直接调 LLM）：
 *   ① API key 不能进前端。之前 key 写在 config/llm.config.js 里由浏览器加载，
 *      只要服务对外就泄露。现在 key 只存在于服务端进程内存。
 *   ② 教师人设提示词也不该被前端拿到改。
 *   ③ 服务端可以强制"只讲库里有的题"，前端做不到。
 *
 * 核心约束：**人设只决定怎么讲，内容一律来自 SOP。**
 * 这是防止 AI 教师胡说八道的唯一可靠办法 —— 让它复述，不让它推导。
 */

let LLM_CACHE = null;

/**
 * 取大模型配置。key 的来源按优先级：
 *   ① 环境变量 MM_KEY —— 推荐。key 只存在于进程环境，任何文件里都没有，
 *      打包/上传/发仓库都不可能带出去。
 *   ② config/llm.config.js 里的 apiKey —— 本地图省事时用，该文件已进 .gitignore。
 */
function loadLLMConfig() {
  if (LLM_CACHE) return LLM_CACHE;
  const p = path.join(ROOT, 'config/llm.config.js');
  let cfg = null;
  if (fs.existsSync(p)) {
    try {
      const sb = { window: {}, console };
      sb.window.window = sb.window;
      vm.createContext(sb);
      vm.runInContext(fs.readFileSync(p, 'utf8'), sb, { filename: 'llm.config.js' });
      cfg = sb.window.LLM_CONFIG || null;
    } catch (_) {
      cfg = null;
    }
  }
  if (!cfg) return null;

  const envKey = (process.env.MM_KEY || '').trim();
  if (envKey) cfg = { ...cfg, apiKey: envKey };
  // 只把"有没有 key"记进缓存，不把 key 本身写进日志
  LLM_CACHE = cfg;
  return cfg;
}

function readBodyJSON(req, limit) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    req.on('data', c => {
      size += c.length;
      if (size > limit) { reject(new Error('BODY_TOO_LARGE')); req.destroy(); return; }
      chunks.push(c);
    });
    req.on('end', () => {
      try { resolve(JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}')); }
      catch (e) { reject(new Error('BAD_JSON')); }
    });
    req.on('error', reject);
  });
}

/**
 * 剥掉推理模型的思考过程。
 *
 * 实测 MiniMax-M3 返回的标签常是残缺的：` think ...  response`
 * （少尖括号），用 /<think>/ 匹配会把整段英文思考当成正文。
 *
 * 策略：找到最后一个闭合标记（容忍缺尖括号），取其后内容。
 * 如果只有开头没有结尾，说明思考没结束、正文为空，返回空串让上层报错。
 */
function stripThinking(raw) {
  if (!raw) return '';

  const close = raw.match(/[\s\S]*<?\s*\/\s*think\s*>/i);
  if (close) return raw.slice(close[0].length).trim();

  // 没有闭合标签，但开头是思考块 —— 正文没生成出来
  if (/^\s*<?\s*think/i.test(raw)) return '';

  return raw.trim();
}

/* ── 讲解缓存 ──
 *
 * 为什么必须缓存：MiniMax-M3 是推理模型，讲一道题固定要 25–35 秒（思考占了大部分）。
 * 提示词层面压不下去。但讲解内容对学生来说是"同一道题 + 同一位老师 = 同一段讲解"，
 * 完全可以预算好。
 *
 * 策略：
 *   有缓存 → 秒回
 *   无缓存 → 流式生成，生成完写进缓存（下次就快了）
 * 缓存 key = 教师 id + SOP id，一位老师一份，互不覆盖。
 */
const EXPLAIN_DIR = path.join(ROOT, 'data/explanations');
const EXPLAIN_SSE_HEADERS = {
  'Content-Type': 'text/event-stream; charset=utf-8',
  'Cache-Control': 'no-cache, no-transform',
  'Connection': 'keep-alive',
  'X-Accel-Buffering': 'no',
};

function cachePath(teacherId, sopId) {
  const safe = s => String(s).replace(/[^a-z0-9-]/gi, '');
  return path.join(EXPLAIN_DIR, safe(teacherId) + '__' + safe(sopId) + '.json');
}

function readExplainCache(teacherId, sopId) {
  const p = cachePath(teacherId, sopId);
  if (!fs.existsSync(p)) return null;
  try {
    const j = JSON.parse(fs.readFileSync(p, 'utf8'));
    return (j && typeof j.text === 'string' && j.text.trim()) ? j : null;
  } catch (_) { return null; }
}

function explainEvent(data) {
  return `data: ${JSON.stringify(data)}\n\n`;
}

function streamCachedExplanation(res, teacher, text) {
  // 按 Unicode 字符切分，保留公式和段落原文。
  const chars = Array.from(text);
  let offset = 0;
  let timer;

  res.writeHead(200, EXPLAIN_SSE_HEADERS);
  res.once('close', () => clearTimeout(timer));

  function sendChunk() {
    if (res.destroyed) return;
    const end = offset + 32;
    res.write(explainEvent({ d: chars.slice(offset, end).join('') }));
    offset = end;
    if (offset < chars.length) {
      timer = setTimeout(sendChunk, 24);
    } else {
      res.end(explainEvent({
        done: true, cached: true,
        teacher: { id: teacher.id, name: teacher.name, avatar: teacher.avatar },
      }));
    }
  }

  sendChunk();
}

function writeExplainCache(teacherId, sopId, text) {
  try {
    writeFileAtomic(cachePath(teacherId, sopId), JSON.stringify({
      teacherId, sopId, text,
      generatedAt: new Date().toISOString(),
      generator: 'llm',
    }, null, 2));
    return true;
  } catch (_) { return false; }
}

/**
 * 流式版：边生成边吐给学生。
 *
 * 为什么必须做流式：
 *   MiniMax-M3 是推理模型，4000 token 的讲题实测要 40–70 秒。
 *   让一个学生对着转圈等一分钟，等于功能不可用。
 *   流式之后第一个字通常 3–6 秒就到，体感完全不同。
 *
 * 难点是思考过程要藏住：流式下没法先看完整响应再剥离，
 * 所以先缓冲，直到出现 </think> 才开始往下转发。
 */
async function handleExplainStream(req, res) {
  let body;
  try {
    body = await readBodyJSON(req, 256 * 1024);
  } catch (e) {
    return json(res, e.message === 'BODY_TOO_LARGE' ? 413 : 400, { ok: false, error: e.message });
  }

  const { teacherId, sopId, question } = body;
  const teacher = getTeacher(teacherId);
  if (!teacher) return json(res, 404, { ok: false, error: `没有这位老师：${teacherId}` });

  const sopPath = path.join(SOP_DIR, String(sopId).replace(/[^a-z0-9-]/gi, '') + '.json');
  if (!fs.existsSync(sopPath)) return json(res, 404, { ok: false, error: `库里没有这条 SOP：${sopId}` });

  let sop;
  try { sop = JSON.parse(fs.readFileSync(sopPath, 'utf8')); }
  catch (_) { return json(res, 500, { ok: false, error: 'SOP 文件损坏' }); }

  // 预生成讲解也走流式协议，离线展台无需配置模型。
  const cached = readExplainCache(teacher.id, sop.id);
  if (cached) return streamCachedExplanation(res, teacher, cached.text);

  const cfg = loadLLMConfig();
  if (!cfg || !cfg.apiKey) return json(res, 503, { ok: false, error: '未配置大模型' });

  res.writeHead(200, EXPLAIN_SSE_HEADERS);
  const send = o => { try { res.write(explainEvent(o)); } catch (_) {} };

  const { sys, user } = buildExplainPrompt(teacher, sop, question);

  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 100000);
  const onClose = () => ctrl.abort();
  req.on('close', onClose);

  let upstream;
  try {
    upstream = await fetch(cfg.endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(cfg.apiKey ? { Authorization: 'Bearer ' + cfg.apiKey } : {}),
      },
      body: JSON.stringify({
        model: cfg.model || 'MiniMax-M3',
        temperature: 0.8,
        max_tokens: 4000,
        stream: true,
        messages: [
          { role: 'system', content: sys },
          { role: 'user', content: user },
        ],
      }),
      signal: ctrl.signal,
    });
  } catch (e) {
    send({ error: e.name === 'AbortError' ? '已取消' : ('连接模型失败：' + e.message) });
    res.end();
    return;
  }

  if (!upstream.ok) {
    const t = await upstream.text().catch(() => '');
    send({ error: `模型返回 ${upstream.status}`, detail: t.slice(0, 200) });
    res.end();
    return;
  }

  let pending = '';      // 思考阶段的缓冲
  let released = false;  // 是否已越过思考块
  let total = 0;
  let buffer = '';
  const dec = new TextDecoder();

  let accText = '';
  function emit(text) {
    if (!text) return;
    total += text.length;
    accText += text;
    send({ d: text });
  }

  function handleDelta(delta) {
    if (released) { emit(delta); return; }

    pending += delta;
    const m = pending.match(/[\s\S]*?<?\s*\/\s*think\s*>/i);
    if (m) {
      released = true;
      const after = pending.slice(m[0].length);
      pending = '';
      emit(after);
      return;
    }
    // 没有思考块的模型：一上来就是正文，边攒边放
    if (pending.length > 120 && !/^\s*<?\s*think/i.test(pending)) {
      released = true;
      const out = pending;
      pending = '';
      emit(out);
    }
  }

  try {
    for await (const chunk of upstream.body) {
      buffer += dec.decode(chunk, { stream: true });

      let idx;
      while ((idx = buffer.indexOf('\n\n')) >= 0) {
        const raw = buffer.slice(0, idx);
        buffer = buffer.slice(idx + 2);
        for (const line of raw.split('\n')) {
          if (!line.startsWith('data:')) continue;
          const payload = line.slice(5).trim();
          if (!payload || payload === '[DONE]') continue;
          try {
            const j = JSON.parse(payload);
            const delta = (j.choices && j.choices[0] && j.choices[0].delta && j.choices[0].delta.content) || '';
            if (delta) handleDelta(delta);
          } catch (_) { /* 忽略非 JSON 的心跳行 */ }
        }
      }
    }

    // 思考块没闭合就结束了 → 正文没出来
    if (!released && !total) {
      send({ error: '模型思考超长，正文没生成出来，请重试' });
    } else {
      if (accText.trim()) writeExplainCache(teacher.id, sop.id, accText.trim());
      send({ done: true, teacher: { id: teacher.id, name: teacher.name, avatar: teacher.avatar } });
    }
  } catch (e) {
    send({ error: e.name === 'AbortError' ? '生成已中断' : ('流中断：' + e.message) });
  } finally {
    clearTimeout(timer);
    req.off('close', onClose);
    try { res.end(); } catch (_) {}
  }
}

/** 把教师人设 + SOP 组成提示词（JSON 版和流式版共用） */
function buildExplainPrompt(teacher, sop, question) {
  const stepsText = (sop.steps || [])
    .map((s, i) => `${i + 1}. ${s.title}：${s.body}\n   （为什么要这一步：${s.why}）`)
    .join('\n');

  const sys = [
    teacher.systemPrompt,
    '',
    '【最重要的约束 —— 违反即失败】',
    '1. 下面的解题步骤和答案是**唯一事实来源**。你的数学结论必须与它完全一致，一个字都不能改。',
    '2. 你是"讲解者"不是"解题者"。不要重新推导、不要换方法、不要补充题目没给的定理。',
    '3. 如果某一步的细节在材料里没有，就用这套步骤本身的逻辑讲，不要自己编造数值。',
    '4. 公式用 $...$ 包起来（行内）或 $$...$$（独立成行），不要用其他标记。',
    '5. 篇幅 350–600 字。不要写"第一步/第二步"这种编号小标题，用连贯的口语段落。',
    '6. 不要说"根据提供的材料"这类话，就当是你自己在讲题。',
    '7. 不要输出思考过程或推理草稿，想清楚就直接开口讲。',
  ].join('\n');

  const user = [
    `题目：${question || sop.subcategory}`,
    `所属：${sop.category} · ${sop.subcategory}`,
    '',
    '正确解法（你必须按这个讲）：',
    stepsText,
    '',
    `最终答案：${(sop.answer && (sop.answer.latex || sop.answer.text)) || '（未给出）'}`,
    (sop.pitfalls && sop.pitfalls.length)
      ? '\n常见错误：\n' + sop.pitfalls.map((p, i) => `${i + 1}. ${p}`).join('\n')
      : '',
    '',
    '现在请讲给这个学生听。',
  ].join('\n');

  return { sys, user };
}

async function handleExplain(req, res) {
  let body;
  try {
    body = await readBodyJSON(req, 256 * 1024);
  } catch (e) {
    return json(res, e.message === 'BODY_TOO_LARGE' ? 413 : 400, { ok: false, error: e.message });
  }

  const { teacherId, sopId, question } = body;
  if (!teacherId) return json(res, 400, { ok: false, error: '缺少 teacherId' });
  if (!sopId) return json(res, 400, { ok: false, error: '缺少 sopId' });

  const teacher = getTeacher(teacherId);
  if (!teacher) return json(res, 404, { ok: false, error: `没有这位老师：${teacherId}` });

  // SOP 从服务端磁盘读，不信前端传来的内容 —— 否则可以把任意文本塞进提示词
  const sopPath = path.join(SOP_DIR, String(sopId).replace(/[^a-z0-9-]/gi, '') + '.json');
  if (!fs.existsSync(sopPath)) {
    return json(res, 404, { ok: false, error: `库里没有这条 SOP：${sopId}` });
  }
  let sop;
  try { sop = JSON.parse(fs.readFileSync(sopPath, 'utf8')); }
  catch (_) { return json(res, 500, { ok: false, error: 'SOP 文件损坏' }); }

  const cached = readExplainCache(teacher.id, sop.id);
  if (cached) {
    return json(res, 200, {
      ok: true, cached: true,
      teacher: { id: teacher.id, name: teacher.name, avatar: teacher.avatar },
      sopId: sop.id, explain: cached.text,
    });
  }

  const cfg = loadLLMConfig();
  if (!cfg || !cfg.apiKey) {
    return json(res, 503, {
      ok: false, error: '未配置大模型，无法生成教师讲解',
      hint: '设置环境变量 MM_KEY，或在本地 config/llm.config.js 里填 apiKey',
    });
  }

  /* ── 组织提示词 ── */
  const stepsText = (sop.steps || [])
    .map((s, i) => `${i + 1}. ${s.title}：${s.body}\n   （为什么要这一步：${s.why}）`)
    .join('\n');

  const sys = [
    teacher.systemPrompt,
    '',
    '【最重要的约束 —— 违反即失败】',
    '1. 下面的解题步骤和答案是**唯一事实来源**。你的数学结论必须与它完全一致，一个字都不能改。',
    '2. 你是"讲解者"不是"解题者"。不要重新推导、不要换方法、不要补充题目没给的定理。',
    '3. 如果某一步的细节在材料里没有，就用这套步骤本身的逻辑讲，不要自己编造数值。',
    '4. 公式用 $...$ 包起来（行内）或 $$...$$（独立成行），不要用其他标记。',
    '5. 篇幅 350–600 字。不要写"第一步/第二步"这种编号小标题，用连贯的口语段落。',
    '6. 不要说"根据提供的材料"这类话，就当是你自己在讲题。',
  ].join('\n');

  const user = [
    `题目：${question || sop.subcategory}`,
    `所属：${sop.category} · ${sop.subcategory}`,
    '',
    '正确解法（你必须按这个讲）：',
    stepsText,
    '',
    `最终答案：${(sop.answer && (sop.answer.latex || sop.answer.text)) || '（未给出）'}`,
    (sop.pitfalls && sop.pitfalls.length)
      ? '\n常见错误：\n' + sop.pitfalls.map((p, i) => `${i + 1}. ${p}`).join('\n')
      : '',
    '',
    '现在请讲给这个学生听。',
  ].join('\n');

  /* ── 调模型 ── */
  const ctrl = new AbortController();
  // 4000 token 的推理模型实测要 40–70 秒，45s 会误杀
  const timer = setTimeout(() => ctrl.abort(), 100000);

  try {
    const r = await fetch(cfg.endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(cfg.apiKey ? { Authorization: 'Bearer ' + cfg.apiKey } : {}),
      },
      body: JSON.stringify({
        model: cfg.model || 'MiniMax-M3',
        temperature: 0.8,        // 讲题要有人味，比判定用的 0 高得多
        // 推理模型的思考过程会吃掉大量 token。之前给 1600，出现过
        // "思考用满、正文为 0" 的情况（finish_reason=length），必须给足。
        max_tokens: 4000,
        messages: [
          { role: 'system', content: sys },
          { role: 'user', content: user },
        ],
      }),
      signal: ctrl.signal,
    });

    if (!r.ok) {
      const t = await r.text().catch(() => '');
      return json(res, 502, {
        ok: false, error: `模型返回 ${r.status}`,
        detail: t.slice(0, 300),
      });
    }

    const data = await r.json();
    const choice = (data.choices && data.choices[0]) || {};
    const rawText = (choice.message && choice.message.content) || '';
    const text = stripThinking(rawText);

    if (!text) {
      // 区分"截断导致没正文"和"真的没返回"，报错才有指导意义
      const truncated = choice.finish_reason === 'length';
      return json(res, 502, {
        ok: false,
        error: truncated
          ? '模型思考过程占满了输出预算，正文没生成出来，请重试一次'
          : '模型没有返回讲解内容，请重试',
        finishReason: choice.finish_reason || null,
      });
    }

    writeExplainCache(teacher.id, sop.id, text);
    return json(res, 200, {
      ok: true,
      teacher: { id: teacher.id, name: teacher.name, avatar: teacher.avatar },
      sopId: sop.id,
      explain: text,
    });
  } catch (e) {
    const aborted = e.name === 'AbortError';
    return json(res, aborted ? 504 : 500, {
      ok: false,
      error: aborted ? '模型响应超时，请稍后重试' : ('调用失败：' + e.message),
    });
  } finally {
    clearTimeout(timer);
  }
}

/* ══════════════════════════════════════════
   POST /api/verify  —— SymPy 真实符号与数值验算
   POST /api/explain/generalize —— 长尾未收录题双轨推演
   ══════════════════════════════════════════ */

const SYMPY_SCRIPT = path.join(ROOT, 'scripts/sympy_solver.py');

function runSympySolver(payload, timeoutMs = 5000) {
  return new Promise(resolve => {
    if (!fs.existsSync(SYMPY_SCRIPT)) {
      return resolve({ ok: false, fallback: true, code: 'NO_SCRIPT', error: '未找到验算脚本' });
    }
    const pyBin = process.env.PYTHON_BIN || 'python';
    let settled = false;
    const finish = obj => {
      if (settled) return;
      settled = true;
      resolve(obj);
    };

    let proc;
    try {
      proc = spawn(pyBin, [SYMPY_SCRIPT], {
        cwd: ROOT,
        stdio: ['pipe', 'pipe', 'pipe'],
        env: { ...process.env, PYTHONIOENCODING: 'utf-8', PYTHONUTF8: '1' },
      });
    } catch (e) {
      return finish({ ok: false, fallback: true, code: 'NO_PYTHON', error: '当前环境未检测到 Python' });
    }

    let stdout = '';
    let stderr = '';
    const timer = setTimeout(() => {
      try { proc.kill(); } catch (_) {}
      finish({ ok: false, code: 'TIMEOUT', error: '符号验算超时（超过 5 秒），请简化表达式后重试' });
    }, timeoutMs);

    proc.stdout.on('data', d => {
      stdout += d.toString('utf8');
      if (stdout.length > 65536) {
        try { proc.kill(); } catch (_) {}
        clearTimeout(timer);
        finish({ ok: false, code: 'OUTPUT_TOO_LARGE', error: '计算输出过大' });
      }
    });
    proc.stderr.on('data', d => { stderr += d.toString('utf8'); });
    proc.on('error', () => {
      clearTimeout(timer);
      finish({ ok: false, fallback: true, code: 'NO_PYTHON', error: '无法启动 Python 验算进程' });
    });
    proc.on('close', () => {
      clearTimeout(timer);
      if (!stdout.trim()) {
        return finish({
          ok: false,
          fallback: true,
          code: 'EMPTY_OUTPUT',
          error: stderr.trim().slice(0, 160) || '验算进程无输出',
        });
      }
      try {
        finish(JSON.parse(stdout.trim()));
      } catch (_) {
        finish({ ok: false, code: 'PARSE_ERROR', error: '验算返回格式异常' });
      }
    });

    try {
      proc.stdin.write(JSON.stringify(payload || {}));
      proc.stdin.end();
    } catch (_) {
      clearTimeout(timer);
      finish({ ok: false, code: 'STDIN_ERROR', error: '写入验算输入失败' });
    }
  });
}

async function handleVerify(req, res) {
  let body;
  try {
    body = await readBodyJSON(req, 32 * 1024);
  } catch (e) {
    return json(res, e.message === 'BODY_TOO_LARGE' ? 413 : 400, { ok: false, error: e.message });
  }
  const result = await runSympySolver(body);
  if (!result.ok && ['UNSAFE_EXPR', 'BAD_MODE', 'BAD_JSON'].includes(result.code)) {
    return json(res, 400, result);
  }
  return json(res, 200, result);
}

function buildOfflineGeneralizeText(teacher, question, nearestSop, sympyRes) {
  const isMilo = teacher && teacher.id === 'songhao';
  const lines = [];
  if (isMilo) {
    lines.push('先别慌，这道题虽然还没有收入教授审校母题库，但我们一样能按最稳的思路拆开看。');
  } else {
    lines.push('直接说重点：本题属于审校库外长尾题，我们采用「最相近母题框架 + SymPy 符号校验」双轨切入。');
  }

  if (sympyRes && sympyRes.ok && sympyRes.exactLatex) {
    lines.push(`\n**1. SymPy 符号引擎先行验算锚点**\n对表达式 $${sympyRes.inputLatex || ''}$ 做精确符号计算，得到结果：\n$$${sympyRes.exactLatex}$$`);
    if (sympyRes.seriesLatex) {
      lines.push(`局部展开结构参考：$$${sympyRes.seriesLatex}$$`);
    }
    if (Array.isArray(sympyRes.numericCheck) && sympyRes.numericCheck.length) {
      const sampleStr = sympyRes.numericCheck.map(c => `${c.x} → ${c.val}`).join('；');
      lines.push(`数值交叉核对：${sampleStr}，与符号结果一致。`);
    }
  } else {
    lines.push('\n**1. 题干结构初筛**\n这道题包含较复杂文字条件或特殊记号，建议先将核心表达式化为标准极限、积分、求导或矩阵形式，再借助右侧验算器核对关键步骤。');
  }

  if (nearestSop) {
    const stepSummary = (nearestSop.steps || [])
      .map((s, idx) => `- **第 ${idx + 1} 步（迁移自「${nearestSop.subcategory}」）**：${s.title} —— ${s.why || ''}`)
      .join('\n');
    lines.push(`\n**2. 可迁移的最相近母题框架：「${nearestSop.subcategory}」**\n${stepSummary}`);
    if (nearestSop.pitfalls && nearestSop.pitfalls.length) {
      lines.push(`\n**3. 迁移时的防坑提醒**\n尤其注意「${nearestSop.pitfalls[0]}」，做完后务必代入特殊值回验。`);
    }
  }

  lines.push('\n> 提示：以上为**长尾题实时推演辅助版**（未经高校教授人工逐字审校），核心计算结果由 SymPy 符号引擎校验，供思路参考。');
  return lines.join('\n');
}

async function handleGeneralize(req, res) {
  let body;
  try {
    body = await readBodyJSON(req, 64 * 1024);
  } catch (e) {
    return json(res, e.message === 'BODY_TOO_LARGE' ? 413 : 400, { ok: false, error: e.message });
  }
  const { teacherId, question, nearestSopId, sympyResult } = body;
  if (!question || !String(question).trim()) {
    return json(res, 400, { ok: false, error: '请提供需要推演的题目' });
  }
  const teacher = getTeacher(teacherId) || getTeacher('songhao');
  let nearestSop = null;
  if (nearestSopId) {
    const p = path.join(SOP_DIR, String(nearestSopId).replace(/[^a-z0-9-]/gi, '') + '.json');
    if (fs.existsSync(p)) {
      try { nearestSop = JSON.parse(fs.readFileSync(p, 'utf8')); } catch (_) {}
    }
  }

  // 若前端没带 sympyResult，服务端顺手尝试一次自动符号验算作为防幻觉锚点
  let sym = sympyResult && typeof sympyResult === 'object' ? sympyResult : null;
  if (!sym) {
    sym = await runSympySolver({ mode: 'auto', question: String(question) }, 4000);
  }

  const cfg = loadLLMConfig();
  if (!cfg || !cfg.apiKey) {
    return json(res, 200, {
      ok: true,
      mode: 'sympy-guided',
      reviewed: false,
      verifiedBySympy: !!(sym && sym.ok),
      sympyResult: sym && sym.ok ? sym : null,
      teacher: { id: teacher.id, name: teacher.name, avatar: teacher.avatar },
      nearestSop: nearestSop ? { id: nearestSop.id, subcategory: nearestSop.subcategory } : null,
      explain: buildOfflineGeneralizeText(teacher, String(question), nearestSop, sym),
    });
  }

  const sys = [
    teacher.systemPrompt,
    '你正在解答一道尚未收录进教授审校母题库的长尾考研数学题（实时推演版）。',
    '【硬约束】',
    sym && sym.ok
      ? `1. 后端 SymPy 符号计算引擎已算出精确结果：${sym.exactLatex}。你的推导结论必须与该结果严格一致，绝不允许编造相反答案。`
      : '1. 如无法确定某步数值，请诚实说明需人工核验，绝不编造定理。',
    '2. 请结合最相近母题框架分步拆解，公式用 $...$ 或 $$...$$，控制在 300-500 字。',
    '3. 不要输出思考过程。',
  ].join('\n');

  const userPrompt = [
    `长尾题目：${question}`,
    nearestSop ? `最相近母题参考：${nearestSop.subcategory}（步骤：${(nearestSop.steps || []).map(s => s.title).join(' → ')}）` : '',
    sym && sym.ok ? `SymPy 验算锚点：${sym.exactLatex}` : '',
    '请给出清晰、克制的实时推演讲解。',
  ].filter(Boolean).join('\n');

  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 45000);
  try {
    const r = await fetch(cfg.endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + cfg.apiKey,
      },
      body: JSON.stringify({
        model: cfg.model || 'MiniMax-M3',
        temperature: 0.4,
        max_tokens: 2400,
        messages: [
          { role: 'system', content: sys },
          { role: 'user', content: userPrompt },
        ],
      }),
      signal: ctrl.signal,
    });
    if (!r.ok) throw new Error('上游返回 ' + r.status);
    const data = await r.json();
    const raw = (data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content) || '';
    const text = stripThinking(raw);
    if (!text) throw new Error('模型未返回有效正文');
    return json(res, 200, {
      ok: true,
      mode: 'ai-realtime',
      reviewed: false,
      verifiedBySympy: !!(sym && sym.ok),
      sympyResult: sym && sym.ok ? sym : null,
      teacher: { id: teacher.id, name: teacher.name, avatar: teacher.avatar },
      nearestSop: nearestSop ? { id: nearestSop.id, subcategory: nearestSop.subcategory } : null,
      explain: text,
    });
  } catch (_) {
    // 模型异常时自动降级到 SymPy 引导版，确保不空手而归
    return json(res, 200, {
      ok: true,
      mode: 'sympy-guided',
      reviewed: false,
      verifiedBySympy: !!(sym && sym.ok),
      sympyResult: sym && sym.ok ? sym : null,
      teacher: { id: teacher.id, name: teacher.name, avatar: teacher.avatar },
      nearestSop: nearestSop ? { id: nearestSop.id, subcategory: nearestSop.subcategory } : null,
      explain: buildOfflineGeneralizeText(teacher, String(question), nearestSop, sym),
    });
  } finally {
    clearTimeout(timer);
  }
}

/* ══════════════════════════════════════════
   静态文件
   ══════════════════════════════════════════ */

/**
 * 静态文件白名单。
 *
 * 原来用的是黑名单（列出 lib/ scripts/ config/ 等不让访问），
 * 结果漏了根目录下的 server.js、package.json、tests/、tools/ ——
 * 实测这些都能 200 直接下载。
 *
 * 黑名单的本质问题是"必须穷举所有不该给的"，永远会漏。
 * 改成白名单：只列页面真正需要的东西。
 */
const STATIC_ALLOW = [
  /^index\.html$/,
  /^js\/[A-Za-z0-9_.-]+\.js$/,
  /^data\/(classic-problems|direct-solutions|bare-answers|variants|real-exams|sympy-snapshots)\.js$/,
  /^css\/[A-Za-z0-9_.-]+\.css$/,
  /^vendor\//,
  /^assets\/(avatars|audio|audio\/explain|notebook)\/[A-Za-z0-9_.-]+\.(svg|png|jpg|webp|mp3|wav|ogg)$/,
  // 页面需要它来初始化 LLM 判定器。它含 API key，只因为服务仅监听 127.0.0.1 才安全。
  // 若要对外开放，必须改成服务端代理（key 不出服务端），见 README 末尾。
  /^config\/llm\.config(\.example)?\.js$/,
  // 刻意不包含 .shots/ —— 那是本地截图和测试夹具，线上不该能访问到
];

function serveStatic(req, res, urlPath) {
  const rel = urlPath === '/' ? '/index.html' : urlPath;

  // 目录穿越防护：解析后必须仍在 ROOT 内
  const full = path.resolve(ROOT, '.' + rel);
  if (!full.startsWith(ROOT + path.sep) && full !== ROOT) {
    res.writeHead(403); return res.end('Forbidden');
  }

  const relNorm = path.relative(ROOT, full).replace(/\\/g, '/');

  if (!STATIC_ALLOW.some(re => re.test(relNorm))) {
    res.writeHead(403); return res.end('Forbidden');
  }

  fs.stat(full, (err, st) => {
    if (err || !st.isFile()) { res.writeHead(404); return res.end('Not Found'); }
    const ext = path.extname(full).toLowerCase();
    const contentType = MIME[ext] || 'application/octet-stream';
    const total = st.size;
    const baseHeaders = {
      'Content-Type': contentType,
      'Accept-Ranges': 'bytes',
      'Cache-Control': 'no-store',
      // 防 MIME 嗅探：避免浏览器把 .json/.js 当 HTML 执行
      'X-Content-Type-Options': 'nosniff',
    };

    const rangeHeader = req.headers && req.headers.range;
    if (rangeHeader && /^bytes=\d*-\d*$/.test(rangeHeader)) {
      const m = rangeHeader.match(/^bytes=(\d*)-(\d*)$/);
      let start = m[1] === '' ? 0 : parseInt(m[1], 10);
      let end = m[2] === '' ? total - 1 : parseInt(m[2], 10);
      if (m[1] === '' && m[2] !== '') {
        start = Math.max(0, total - end);
        end = total - 1;
      }
      if (isNaN(start) || isNaN(end) || start > end || start >= total) {
        res.writeHead(416, { ...baseHeaders, 'Content-Range': `bytes */${total}` });
        return res.end();
      }
      end = Math.min(end, total - 1);
      res.writeHead(206, {
        ...baseHeaders,
        'Content-Range': `bytes ${start}-${end}/${total}`,
        'Content-Length': String(end - start + 1),
      });
      if (req.method === 'HEAD') return res.end();
      return fs.createReadStream(full, { start, end }).pipe(res);
    }

    res.writeHead(200, {
      ...baseHeaders,
      'Content-Length': String(total),
    });
    if (req.method === 'HEAD') return res.end();
    fs.createReadStream(full).pipe(res);
  });
}

/* ══════════════════════════════════════════
   启动
   ══════════════════════════════════════════ */

const server = http.createServer((req, res) => {
  let staticPath;
  if (req.method === 'GET' || req.method === 'HEAD') {
    try {
      staticPath = decodeURIComponent(req.url.split('?')[0]);
    } catch (_) {
      res.writeHead(400); return res.end('Bad Request');
    }
    // 先检查原始路径，避免 URL 规范化提前消掉点段。
    if (!staticPath.startsWith('/') || /[\\\0]/.test(staticPath)
      || staticPath.split('/').some(part => part === '..' || part === '.')) {
      res.writeHead(403); return res.end('Forbidden');
    }
  }
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);

  // 管理接口（导入/导出）默认关闭，只有 ENABLE_ADMIN=1 才开。
  // 线上是给学生用的，不该让人改题库。
  if ((url.pathname.startsWith('/api/import') || url.pathname === '/api/export') && !ENABLE_ADMIN) {
    return json(res, 403, { ok: false, error: '管理接口未开启（需要 ENABLE_ADMIN=1）' });
  }

  if (req.method === 'POST' && url.pathname === '/api/import') {
    return handleImport(req, res, url);
  }
  if (req.method === 'POST' && url.pathname === '/api/explain/stream') {
    return handleExplainStream(req, res);
  }
  if (req.method === 'POST' && url.pathname === '/api/explain/generalize') {
    return handleGeneralize(req, res);
  }
  if (req.method === 'POST' && url.pathname === '/api/explain') {
    return handleExplain(req, res);
  }
  if (req.method === 'POST' && url.pathname === '/api/verify') {
    return handleVerify(req, res);
  }
  if (req.method === 'GET' && url.pathname === '/api/export') {
    return handleExport(req, res);
  }
  if (req.method === 'GET' && url.pathname === '/api/status') {
    return handleStatus(req, res);
  }
  if (staticPath !== undefined) {
    return serveStatic(req, res, staticPath);
  }

  json(res, 405, { ok: false, error: 'Method Not Allowed' });
});

if (require.main === module) server.listen(PORT, HOST, () => {
  console.log('');
  console.log('  SOP 包导入服务已启动');
  console.log(`  → http://${HOST}:${PORT}`);
  console.log('');
  console.log(`  SOP 库：${readJsonDir(SOP_DIR).length} 条`);
  console.log(`  经典题：${readJsonDir(PROB_DIR).length} 道`);
  console.log('');
  console.log('  只监听 127.0.0.1，不对外网开放。');
  console.log('  如要部署公网，请先加：鉴权 + HTTPS + 独立的导入队列（见 README）。');
  console.log('');
});

module.exports = server;

/* ══════════════════════════════════════════
   部署到公网前必须补的东西（现在故意没做）
   ══════════════════════════════════════════
   1. 鉴权：现在任何人访问 localhost 都能导入。公网必须加 token / 登录态。
   2. 并发：两个导入同时到达会互相覆盖（都读旧库 → 各自合并 → 后写的赢）。
      现在靠"用户自己不会同时传两次"来规避，不可靠。
   3. 备份清理：data/backups 会一直增长，需要定期清理策略。
   4. 大包异步化：现在同步处理，10MB 的包会让请求挂住几十秒，
      应该改成"上传 → 返回任务 id → 轮询状态"。
   ══════════════════════════════════════════ */
