/**
 * 预生成 AI 讲解
 *
 * 用法：node scripts/gen-explanations.mjs        （生成缺失的）
 *       node scripts/gen-explanations.mjs --force （全部重生成）
 *
 * 为什么要预生成：
 *   模型讲一道题固定要 25–35 秒（推理模型的思考时间压不下去）。
 *   但"这道题 + 这位老师"的讲解是固定的，提前算好就能秒开。
 *   9 道经典题 × 2 位老师 = 18 条，跑一次十分钟，之后学生全是秒开。
 *
 * 需要服务在跑（走 /api/explain，保证和线上同一套提示词）。
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const BASE = process.env.BASE || 'http://127.0.0.1:3000';
const FORCE = process.argv.includes('--force');

import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const { TEACHERS } = require(path.join(ROOT, 'js/teachers.js'));

function listSops() {
  const dir = path.join(ROOT, 'data/sops');
  return fs.readdirSync(dir)
    .filter(f => f.endsWith('.json'))
    .map(f => {
      try { return JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')); }
      catch (_) { return null; }
    })
    .filter(Boolean);
}

function hasCache(teacherId, sopId) {
  const p = path.join(ROOT, 'data/explanations',
    teacherId.replace(/[^a-z0-9-]/gi, '') + '__' + sopId.replace(/[^a-z0-9-]/gi, '') + '.json');
  if (!fs.existsSync(p)) return false;
  try {
    const j = JSON.parse(fs.readFileSync(p, 'utf8'));
    return typeof j.text === 'string' && j.text.trim().length > 100;
  } catch (_) { return false; }
}

async function gen(teacherId, sop) {
  const t0 = Date.now();
  const res = await fetch(BASE + '/api/explain', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      teacherId,
      sopId: sop.id,
      question: sop.subcategory,
    }),
  });
  const j = await res.json();
  const sec = ((Date.now() - t0) / 1000).toFixed(0);
  if (!j.ok) return { ok: false, sec, err: j.error };
  return { ok: true, sec, len: (j.explain || '').length, cached: !!j.cached };
}

(async () => {
  let sops;
  try {
    sops = listSops();
  } catch (e) {
    console.error('读不到 data/sops：' + e.message);
    process.exit(1);
  }

  // 先确认服务活着
  try {
    const r = await fetch(BASE + '/api/status');
    if (!r.ok) throw new Error('status ' + r.status);
  } catch (e) {
    console.error(`服务没起（${BASE}）。先运行 node server.js`);
    process.exit(1);
  }

  const jobs = [];
  for (const sop of sops) {
    for (const t of TEACHERS) {
      if (!FORCE && hasCache(t.id, sop.id)) continue;
      jobs.push({ teacher: t, sop });
    }
  }

  console.log(`共 ${sops.length} 条 SOP × ${TEACHERS.length} 位老师 = ${sops.length * TEACHERS.length} 条`);
  console.log(`需要生成 ${jobs.length} 条${FORCE ? '（--force 全量重生成）' : ''}\n`);

  if (!jobs.length) {
    console.log('全部已缓存，无需生成。');
    return;
  }

  let ok = 0, fail = 0;
  const failures = [];

  for (let i = 0; i < jobs.length; i++) {
    const { teacher, sop } = jobs[i];
    const label = `[${i + 1}/${jobs.length}] ${teacher.name} × ${sop.id}`;
    process.stdout.write(label + ' … ');
    try {
      const r = await gen(teacher.id, sop);
      if (r.ok) {
        ok++;
        console.log(`✓ ${r.len} 字 / ${r.sec}s${r.cached ? '（已有缓存）' : ''}`);
      } else {
        fail++;
        failures.push({ teacher: teacher.id, sop: sop.id, err: r.err });
        console.log(`✗ ${r.err}`);
      }
    } catch (e) {
      fail++;
      failures.push({ teacher: teacher.id, sop: sop.id, err: e.message });
      console.log(`✗ ${e.message}`);
    }
  }

  console.log(`\n完成：成功 ${ok}，失败 ${fail}`);
  if (failures.length) {
    console.log('\n失败明细：');
    failures.forEach(f => console.log(`  ${f.teacher} × ${f.sop}: ${f.err}`));
    process.exit(1);
  }
})();
