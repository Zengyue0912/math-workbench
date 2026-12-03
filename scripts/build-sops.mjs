/**
 * 构建：data/sops/*.json → js/sop-library.js
 *       data/problems/*.json → data/classic-problems.js
 *
 * 用法：node scripts/build-sops.mjs
 *
 * 实际逻辑在 lib/build.js（CJS），这样 server.js 可以直接 require 调用，
 * 不必 spawn 子进程 —— 在 Windows 上从 node spawn 同一个 exe 会报 EBUSY。
 */

import { createRequire } from 'module';
const require = createRequire(import.meta.url);

const { build } = require('../lib/build.js');

const r = build();

console.log(`✓ js/sop-library.js          ${r.sops} 条 SOP`);
r.sopIds.forEach(id => console.log(`    · ${id}`));
console.log(`✓ data/classic-problems.js   ${r.problems} 道经典题`);
