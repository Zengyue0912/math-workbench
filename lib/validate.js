/**
 * 导入校验
 *
 * 和 tests/schema.test.js 同源规则，但这里返回结构化错误而不是打印，
 * 因为导入需要告诉用户"第几个文件的哪个字段错了"。
 *
 * 原则：**任何一条不过，整个包拒绝导入。**
 * 半套数据比没有数据更糟 —— 用户会以为导入成功了。
 */

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..');
const VALID_SUBJECTS = ['高数', '线性代数', '概率论'];
const ID_RE = /^[a-z0-9][a-z0-9-]{1,63}$/;   // 小写字母数字连字符，用作文件名

let SUBJECTS_CACHE = null;
function loadSubjects() {
  if (SUBJECTS_CACHE) return SUBJECTS_CACHE;
  const sb = { window: {}, console };
  sb.window.window = sb.window;
  vm.createContext(sb);
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'js/subjects.js'), 'utf8'), sb, { filename: 'subjects.js' });
  SUBJECTS_CACHE = sb.window.SUBJECTS || [];
  return SUBJECTS_CACHE;
}

function subcategoryInMap(subject, subcategory) {
  const subjects = loadSubjects();
  const s = subjects.find(x => x.name === subject);
  if (!s) return { ok: false, reason: `学科「${subject}」不存在` };
  const hit = s.categories.some(c => c.subs.includes(subcategory));
  return hit ? { ok: true } : { ok: false, reason: `小类「${subcategory}」不在「${subject}」的学科地图里` };
}

/**
 * 校验单条 SOP。
 * @returns {string[]} 错误列表（空数组 = 通过）
 */
function validateSop(sop, ctx = {}) {
  const errs = [];
  const E = m => errs.push(m);

  if (!sop || typeof sop !== 'object' || Array.isArray(sop)) return ['不是一个对象'];

  // ── 身份 ──
  if (!sop.id) E('缺少 id');
  else if (!ID_RE.test(sop.id)) E(`id「${sop.id}」不合法（只允许小写字母、数字、连字符，2~64 位，用作文件名）`);

  if (!sop.version) E('缺少 version');
  if (!VALID_SUBJECTS.includes(sop.subject)) E(`subject「${sop.subject}」不在学科表里（应为 ${VALID_SUBJECTS.join(' / ')}）`);

  const mapCheck = subcategoryInMap(sop.subject, sop.subcategory);
  if (!mapCheck.ok) E(mapCheck.reason);

  if (typeof sop.difficulty !== 'number') E('difficulty 必须是数字');

  // ── 触发条件 ──
  const tr = sop.trigger;
  if (!tr || typeof tr !== 'object') {
    E('缺少 trigger');
  } else {
    const kws = tr.keywords;
    if (!Array.isArray(kws) || !kws.length) {
      E('trigger.keywords 为空');
    } else {
      const hasRequired = kws.some(k => k.required);
      const hasDecisive = kws.some(k => typeof k.w === 'number' && k.w >= 4);
      if (!hasRequired && !hasDecisive) {
        E('keywords 既没有 required 也没有 w>=4 的决定性特征，会误命中');
      }
      if (!kws.some(k => k.generic) && !hasRequired) {
        E('没有 required 也没有 generic 通用词，「未收录」机制会在这条上失灵');
      }
      kws.forEach((k, i) => {
        if (!k.t) E(`keywords[${i}] 缺少 t`);
        if (typeof k.w !== 'number') E(`keywords[${i}] 缺少数值 w`);
      });
    }
    if (!tr.pattern) E('缺少 trigger.pattern');
  }

  // ── 解题过程 ──
  if (!Array.isArray(sop.steps) || !sop.steps.length) {
    E('steps 为空');
  } else {
    sop.steps.forEach((st, i) => {
      if (!st.title) E(`steps[${i}] 缺 title`);
      if (!st.body) E(`steps[${i}] 缺 body`);
      if (!st.why) E(`steps[${i}] 缺 why（这是本产品的核心，不能省）`);
    });
  }

  if (!sop.answer || !sop.answer.latex) E('缺少 answer.latex');

  if (!sop.verification || !sop.verification.method || !sop.verification.body) {
    E('verification 不完整（method + body 都必须有）');
  }

  if (!Array.isArray(sop.pitfalls) || !sop.pitfalls.length) E('pitfalls 为空');

  const pv = sop.provenance || {};
  if (!pv.source) E('provenance.source 缺失');
  if (!Array.isArray(pv.reviewers) || !pv.reviewers.length) E('provenance.reviewers 为空');
  if (!Array.isArray(pv.revisions)) E('provenance.revisions 不是数组');

  // 方法型 SOP 必须声明例题，否则用户会套错题
  if (sop.answer && sop.answer.example && !sop.scope) {
    E('声明了 answer.example 却没有 scope，用户不知道答案对应哪道题');
  }

  // ── 与现有库冲突 ──
  if (ctx.existingIds && ctx.existingIds.has(sop.id) && ctx.onConflict === 'error') {
    E(`id「${sop.id}」已存在（如要覆盖请用 onConflict=overwrite）`);
  }

  return errs;
}

/**
 * 校验单道经典题。
 * ctx.sopIds 是「本次导入完成后」的全部 SOP id，这样包内互相引用也能过。
 */
function validateProblem(p, ctx = {}) {
  const errs = [];
  const E = m => errs.push(m);

  if (!p || typeof p !== 'object' || Array.isArray(p)) return ['不是一个对象'];

  if (!p.id) E('缺少 id');
  else if (!ID_RE.test(p.id)) E(`id「${p.id}」不合法`);

  if (!VALID_SUBJECTS.includes(p.subject)) E(`subject「${p.subject}」不合法`);

  const mapCheck = subcategoryInMap(p.subject, p.subcategory);
  if (!mapCheck.ok) E(mapCheck.reason);

  if (!p.question) E('缺少 question（题面）');
  if (!p.answer) E('缺少 answer（答案）');

  if (!p.sopId) {
    E('缺少 sopId');
  } else if (ctx.sopIds && !ctx.sopIds.has(p.sopId)) {
    E(`sopId「${p.sopId}」在这个包里和现有库中都找不到`);
  }

  if (!p.mentor || !p.mentor.name) E('缺少 mentor（教授署名）');
  if (!p.student || !p.student.name) E('缺少 student（研究生署名）');

  if (Array.isArray(p.bareGaps) && p.bareGaps.length === 0) {
    E('bareGaps 是空数组，对照页会缺「它没做到的事」');
  }

  // 署名一致性：题目上的教授必须在对应 SOP 的审校人里，否则页面会出现两个署名
  if (p.mentor && p.mentor.name && ctx.sopById && p.sopId) {
    const sop = ctx.sopById.get(p.sopId);
    if (sop) {
      const names = ((sop.provenance && sop.provenance.reviewers) || []).map(r => r.name);
      if (names.length && !names.includes(p.mentor.name)) {
        E(`题目的教授「${p.mentor.name}」不在 SOP 的审校人 [${names.join(', ')}] 里 —— 同一道题会出现两个署名`);
      }
    }
  }

  return errs;
}

module.exports = { validateSop, validateProblem, loadSubjects, ID_RE, VALID_SUBJECTS };
