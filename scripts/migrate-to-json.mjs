/**
 * 一次性迁移：把 js/sop-library.js 里的硬编码数组拆成 data/sops/*.json
 *
 * 用法：node scripts/migrate-to-json.mjs
 *
 * 为什么要拆：
 *   导入 SOP 包需要能"增删单条"。硬编码在一个 920 行的 JS 数组里没法安全地增删，
 *   正则改源码又太脆。改成一条一个 JSON 文件后，增删就是写文件。
 *
 * 拆完之后 js/sop-library.js 变成**构建产物**（由 scripts/build-sops.mjs 生成），
 * 页面照旧 <script src> 加载，file:// 离线打开不受影响。
 */

import fs from 'fs';
import path from 'path';
import vm from 'vm';
import { fileURLToPath } from 'url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const sb = { window: {}, console };
sb.window.window = sb.window;
vm.createContext(sb);
vm.runInContext(
  fs.readFileSync(path.join(root, 'js/sop-library.js'), 'utf8'),
  sb,
  { filename: 'sop-library.js' }
);

const { SOP_LIBRARY } = sb.window;
if (!Array.isArray(SOP_LIBRARY)) throw new Error('读不到 SOP_LIBRARY');

const outDir = path.join(root, 'data/sops');
fs.mkdirSync(outDir, { recursive: true });

let n = 0;
for (const sop of SOP_LIBRARY) {
  // JSON 存不了 undefined，先扫一遍
  const bad = [];
  (function walk(v, p) {
    if (v === undefined) bad.push(p);
    else if (v && typeof v === 'object') {
      for (const k of Object.keys(v)) walk(v[k], p ? p + '.' + k : k);
    }
  })(sop, '');
  if (bad.length) {
    console.warn(`⚠ ${sop.id} 含有 undefined 字段（JSON 会丢）：${bad.join(', ')}`);
  }

  fs.writeFileSync(
    path.join(outDir, sop.id + '.json'),
    JSON.stringify(sop, null, 2) + '\n',
    'utf8'
  );
  n++;
}

// 经典题也拆出来
const cpb = { window: {}, console };
cpb.window.window = cpb.window;
vm.createContext(cpb);
vm.runInContext(
  fs.readFileSync(path.join(root, 'data/classic-problems.js'), 'utf8'),
  cpb,
  { filename: 'classic-problems.js' }
);
const probs = cpb.window.CLASSIC_PROBLEMS || [];
const probDir = path.join(root, 'data/problems');
fs.mkdirSync(probDir, { recursive: true });
for (const p of probs) {
  fs.writeFileSync(
    path.join(probDir, p.id + '.json'),
    JSON.stringify(p, null, 2) + '\n',
    'utf8'
  );
}

console.log(`已写出 ${n} 条 SOP → data/sops/`);
console.log(`已写出 ${probs.length} 道经典题 → data/problems/`);
