/**
 * 构建逻辑（CJS，供 server 和 CLI 共用）
 *
 * 为什么单独抽出来：
 *   原来 server.js 用 execFileSync(process.execPath, ['scripts/build-sops.mjs'])
 *   跑构建，在 Windows 上会报 `spawnSync node.exe EBUSY` ——
 *   从 node 进程再 spawn 同一个 exe 会撞上文件占用。
 *   构建本身只是读 JSON 写字符串，没必要开子进程。
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');

function readJsonDir(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir)
    .filter(f => f.endsWith('.json'))
    .sort()
    .map(f => {
      const p = path.join(dir, f);
      try {
        return { file: f, data: JSON.parse(fs.readFileSync(p, 'utf8')) };
      } catch (e) {
        throw new Error(`${f} 不是合法 JSON：${e.message}`);
      }
    });
}

function genArray(items) {
  return items.map(item => {
    const json = JSON.stringify(item, null, 2)
      .split('\n')
      .map((l, i) => (i === 0 ? l : '  ' + l))
      .join('\n');
    return `  ${json},`;
  }).join('\n\n');
}

function build() {
  const sopDir = path.join(ROOT, 'data/sops');
  const sops = readJsonDir(sopDir);

  if (!sops.length) throw new Error('data/sops 里没有 JSON，拒绝生成空库');

  const sopJs = `/**
 * SOP 解题包 · 内容库
 *
 * ⚠ 构建产物，请勿直接编辑。
 *   数据源：data/sops/*.json
 *   重建：node scripts/build-sops.mjs
 *   导入包：node server.js 后从页面导入
 *
 * 生成时间：${new Date().toISOString()}
 * 条目数：${sops.length}
 */

const SOP_LIBRARY = [

${genArray(sops.map(s => s.data))}

];

/* 供其它脚本使用
   注意：顶层 const 不会自动挂到 window，必须显式赋值 */
window.SOP_LIBRARY = SOP_LIBRARY;
window.SAMPLE_QUESTIONS = SOP_LIBRARY.map(s => s.subcategory);
`;

  fs.writeFileSync(path.join(ROOT, 'js/sop-library.js'), sopJs, 'utf8');

  const probDir = path.join(ROOT, 'data/problems');
  const probs = readJsonDir(probDir);

  const probJs = `/**
 * 经典题 · 目录与署名
 *
 * ⚠ 构建产物，请勿直接编辑。
 *   数据源：data/problems/*.json
 *   重建：node scripts/build-sops.mjs
 *
 * 生成时间：${new Date().toISOString()}
 * 条目数：${probs.length}
 *
 * 署名说明：姓名为演示用示例数据，接入真实教研团队时替换即可。
 */

const CLASSIC_PROBLEMS = [

${genArray(probs.map(p => p.data))}

];

/** 按小类取题（学科页 → 小类 → 题列表） */
function problemsOfSub(subName) {
  return CLASSIC_PROBLEMS.filter(p => p.subcategory === subName);
}

/** 按大类取题数 */
function countProblemsOfCategory(subjectName, categoryName) {
  return CLASSIC_PROBLEMS.filter(
    p => p.subject === subjectName && p.category === categoryName
  ).length;
}

/** 按学科取题数 */
function countProblemsOfSubject(subjectName) {
  return CLASSIC_PROBLEMS.filter(p => p.subject === subjectName).length;
}

if (typeof window !== 'undefined') {
  window.CLASSIC_PROBLEMS = CLASSIC_PROBLEMS;
  window.problemsOfSub = problemsOfSub;
  window.countProblemsOfCategory = countProblemsOfCategory;
  window.countProblemsOfSubject = countProblemsOfSubject;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { CLASSIC_PROBLEMS, problemsOfSub, countProblemsOfCategory, countProblemsOfSubject };
}
`;

  fs.writeFileSync(path.join(ROOT, 'data/classic-problems.js'), probJs, 'utf8');

  return { sops: sops.length, sopIds: sops.map(s => s.data.id), problems: probs.length };
}

module.exports = { build, readJsonDir, ROOT };
