/**
 * SOP 结构完整性检查
 *
 * 跑法：node tests/schema.test.js
 *
 * 存在理由：
 *   编辑 SOP 时很容易漏字段（本人在同一次会话里就误删过两次 verification）。
 *   单元测试只验匹配和答案，验不到"字段还在不在"。这份检查专门干这个。
 */

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.resolve(__dirname, '..');
const sb = { window: {}, console };
sb.window.window = sb.window;
vm.createContext(sb);
for (const f of ['js/subjects.js', 'js/sop-library.js', 'data/classic-problems.js']) {
  vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), sb, { filename: f });
}

const { SOP_LIBRARY, SUBJECTS, CLASSIC_PROBLEMS } = sb.window;
const errs = [];

const REQUIRED_TOP = ['id', 'version', 'subject', 'category', 'subcategory', 'difficulty', 'trigger', 'steps', 'answer', 'verification', 'pitfalls', 'provenance'];
const VALID_SUBJECTS = ['高数', '线性代数', '概率论'];

const seenIds = new Set();

SOP_LIBRARY.forEach((s, i) => {
  const tag = s.id || ('#' + i);

  for (const k of REQUIRED_TOP) {
    if (s[k] === undefined || s[k] === null) errs.push(`${tag}: 缺少字段 ${k}`);
  }

  if (s.id) {
    if (seenIds.has(s.id)) errs.push(`${tag}: id 重复`);
    seenIds.add(s.id);
  }

  if (s.subject && !VALID_SUBJECTS.includes(s.subject)) {
    errs.push(`${tag}: subject「${s.subject}」不在学科表里（会导致学科页统计为 0）`);
  }

  const tr = s.trigger || {};
  if (!Array.isArray(tr.keywords) || tr.keywords.length === 0) {
    errs.push(`${tag}: trigger.keywords 为空`);
  } else {
    // 有 required 说明"没这个词就一定不归我管"；
    // 没有 required 也行，但必须有 w>=4 的决定性特征来定案。
    // 两者都没有 = 这条 SOP 凭什么都能沾一点边，必然误命中。
    const hasRequired = tr.keywords.some(k => k.required);
    const hasDecisive = tr.keywords.some(k => k.w >= 4);

    if (!hasRequired && !hasDecisive) {
      errs.push(`${tag}: 既没有 required 关键词，也没有 w>=4 的决定性特征 —— 必然误命中`);
    }

    // generic 是"未收录"机制的支点：只命中通用词时分数封顶 0.45。
    // 有 required 时它还能兜一层（缺 required 直接 0 分）；
    // 没有 required 时它就是唯一防线，所以这种情况必须强制要求。
    if (!tr.keywords.some(k => k.generic) && !hasRequired) {
      errs.push(`${tag}: 没有 required 也没有 generic 通用词，「未收录」机制在这条上完全失灵`);
    }
    tr.keywords.forEach((k, j) => {
      if (typeof k.w !== 'number') errs.push(`${tag}: keywords[${j}] 缺少数值权重 w`);
      if (!k.t) errs.push(`${tag}: keywords[${j}] 缺少匹配词 t`);
    });
  }

  if (!Array.isArray(s.steps) || s.steps.length === 0) {
    errs.push(`${tag}: steps 为空`);
  } else {
    s.steps.forEach((st, j) => {
      if (!st.title) errs.push(`${tag}: steps[${j}] 缺 title`);
      if (!st.body) errs.push(`${tag}: steps[${j}] 缺 body`);
      if (!st.why) errs.push(`${tag}: steps[${j}] 缺 why（这是本产品的核心卖点，不能省）`);
    });
  }

  if (!s.answer || !s.answer.latex) errs.push(`${tag}: answer.latex 缺失`);

  if (!s.verification || !s.verification.method || !s.verification.body) {
    errs.push(`${tag}: verification 不完整（method + body 都必须有）`);
  }

  if (!Array.isArray(s.pitfalls) || s.pitfalls.length === 0) {
    errs.push(`${tag}: pitfalls 为空`);
  }

  const pv = s.provenance || {};
  if (!pv.source) errs.push(`${tag}: provenance.source 缺失`);
  if (!Array.isArray(pv.reviewers) || pv.reviewers.length === 0) errs.push(`${tag}: provenance.reviewers 为空`);
  if (!Array.isArray(pv.revisions)) errs.push(`${tag}: provenance.revisions 不是数组`);

  // 方法型 SOP（答案有 example）必须写 scope，否则用户会套错题
  if (s.answer && s.answer.example && !s.scope) {
    errs.push(`${tag}: 声明了 answer.example 却没有 scope，用户不知道答案对应哪道题`);
  }

  // 每条 SOP 的 subcategory 必须能在学科地图里找到。
  // 否则它会出现在「N 个 SOP」的统计里，但用户从学科地图永远点不到它 ——
  // 这种"统计里有、导航里没有"的错位很难靠肉眼发现。
  if (SUBJECTS && s.subject && s.subcategory) {
    const subj = SUBJECTS.find(x => x.name === s.subject);
    if (!subj) {
      errs.push(`${tag}: 学科「${s.subject}」在 SUBJECTS 里不存在，学科页统计会漏掉它`);
    } else {
      const inMap = subj.categories.some(c => c.subs.indexOf(s.subcategory) !== -1);
      if (!inMap) {
        errs.push(`${tag}: 小类「${s.subcategory}」不在「${s.subject}」的学科地图里 —— 统计有它，导航没它`);
      }
    }
  }
});

console.log(`共 ${SOP_LIBRARY.length} 条 SOP`);
const bySubject = {};
SOP_LIBRARY.forEach(s => { bySubject[s.subject] = (bySubject[s.subject] || 0) + 1; });
console.log('分布：' + Object.entries(bySubject).map(([k, v]) => `${k} ${v}`).join('  '));

/* ═══════════════════════════════════════════
   经典题：必须能对上 SOP，且署名不能打架
   ═══════════════════════════════════════════ */

const sopIds = new Set(SOP_LIBRARY.map(s => s.id));
const problemErrs = [];

(CLASSIC_PROBLEMS || []).forEach(p => {
  const tag = p.id || '(无 id)';

  if (!p.sopId || !sopIds.has(p.sopId)) {
    problemErrs.push(`${tag}: sopId「${p.sopId}」在 SOP 库里不存在 —— 对照页右栏会是空的`);
    return;
  }
  const sop = SOP_LIBRARY.find(s => s.id === p.sopId);

  // 同一道题不能有两个署名：页面顶部显示 mentor，右栏 SOP 显示 reviewers。
  // 这两处不一致时，用户会看到"张启明教授"和"苏晚棠审校"并存。
  const mentorName = p.mentor && p.mentor.name;
  const reviewerNames = ((sop.provenance && sop.provenance.reviewers) || []).map(r => r.name);
  if (mentorName && !reviewerNames.includes(mentorName)) {
    problemErrs.push(`${tag}: 题目的教授「${mentorName}」不在该 SOP 的审校人 [${reviewerNames.join(', ')}] 里 —— 同一道题出现两个署名`);
  }

  if (!p.question) problemErrs.push(`${tag}: 缺 question`);
  if (!p.answer) problemErrs.push(`${tag}: 缺 answer`);
  if (!p.mentor || !p.mentor.name) problemErrs.push(`${tag}: 缺 mentor`);
  if (!p.student || !p.student.name) problemErrs.push(`${tag}: 缺 student（用户要看到"研究生执行"这一环）`);
  if (p.bareGaps && p.bareGaps.length === 0) {
    problemErrs.push(`${tag}: bareGaps 是空数组，对照页会缺"它没做到的事"`);
  }

  // 小类必须在学科地图里，否则从导航点不进来
  const subj = (SUBJECTS || []).find(x => x.name === p.subject);
  if (!subj) {
    problemErrs.push(`${tag}: 学科「${p.subject}」不存在`);
  } else if (!subj.categories.some(c => c.subs.includes(p.subcategory))) {
    problemErrs.push(`${tag}: 小类「${p.subcategory}」不在学科地图里`);
  }
});

if (problemErrs.length) {
  console.log('');
  console.log(`✗ 经典题有 ${problemErrs.length} 个问题：`);
  problemErrs.forEach(e => console.log('  ' + e));
}

console.log(`经典题 ${(CLASSIC_PROBLEMS || []).length} 道`);

const allErrs = errs.concat(problemErrs);

if (allErrs.length) {
  console.log('');
  console.log(`✗ 共 ${allErrs.length} 个问题：`);
  allErrs.forEach(e => console.log('  ' + e));
  process.exit(1);
}
console.log('✓ 结构完整');
