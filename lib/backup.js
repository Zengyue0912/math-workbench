/**
 * 备份保留策略
 *
 * 抽成独立模块的原因：
 *   ① 只写在 server.js 里就没法单独测 —— 而它恰好出过"静默失败"的问题
 *   ② 它依赖文件系统，用临时目录测比启动整个服务干净
 *
 * ⚠️ 环境注意：某些环境（如带 safe-delete 钩子的沙箱）会拦截"一次删除超过 N 个文件"。
 *    这时 fs.rmSync 会抛 SAFE_DELETE_BULK_CONFIRM_REQUIRED。
 *    本模块**不吞异常**，调用方能看到删了几个、失败几个、失败原因是什么。
 */

const fs = require('fs');
const path = require('path');

/**
 * 裁掉最旧的备份，只保留 keep 个。
 *
 * 目录名约定为 ISO 时间戳开头（2026-11-29T11-48-32-778Z-before-import），
 * 所以字典序就是时间序。
 *
 * @returns {{total,keep,tried,deleted,errors:string[]}}
 */
function pruneBackups(backupDir, keep) {
  if (!fs.existsSync(backupDir)) {
    return { total: 0, keep, tried: 0, deleted: 0, errors: [], reason: 'no-dir' };
  }

  let dirs;
  try {
    dirs = fs.readdirSync(backupDir)
      .filter(d => {
        try { return fs.statSync(path.join(backupDir, d)).isDirectory(); }
        catch (_) { return false; }
      })
      .sort();
  } catch (e) {
    return { total: 0, keep, tried: 0, deleted: 0, errors: [e.code || e.message], reason: 'readdir-fail' };
  }

  const remove = dirs.slice(0, Math.max(0, dirs.length - keep));
  let deleted = 0;
  const errors = [];

  for (const d of remove) {
    try {
      fs.rmSync(path.join(backupDir, d), { recursive: true, force: true });
      deleted++;
    } catch (e) {
      errors.push(d + ':' + (e.code || e.message));
    }
  }

  return {
    total: dirs.length,
    keep,
    tried: remove.length,
    deleted,
    errors,
    ok: errors.length === 0,
  };
}

module.exports = { pruneBackups };
