/**
 * SOP 解题包 · 数据结构与匹配引擎
 *
 * 设计原则：
 *   1. 一个 SOP 只解决"一种"问题。宁细不粗 —— 细了才能匹配准。
 *   2. 每一步都带「为什么」，不只是「做什么」。这是和生成式思维链的根本区别。
 *   3. 必须有验证步骤。没有验算的答案不算答案。
 *   4. 必须能说"不匹配"。硬答就是搜题工具。
 */

/* ═══════════════════════════════════════════
   匹配引擎
   ═══════════════════════════════════════════ */

/**
 * 对单个 SOP 打分。
 *
 * 设计要点（每条都是从失败测试里改出来的）：
 *   1. 短词必须按词边界匹配 —— "dx" 会在 "dy/dx" 里被误判成"方差"。
 *   2. 只命中通用词（lim / 积分）不给高分 —— 否则任何含 lim 的题都被硬塞给某个 SOP。
 *   3. 分数的含义是"这题属于这个 SOP 有多可信"，所以：
 *      · 命中一个高区分度特征（sin、分部、逆矩阵）就应当足够定案
 *      · 分母只算"该 SOP 的特征词"，不算通用词
 */
function scoreSop(sop, input) {
  const text = normalize(input);
  const raw = String(input);

  // ── 排除条件：命中就直接判 0，不给任何分 ──
  // 这是"这类题不该由我管"的硬规则。之前只在数据里写了 exclude，
  // 引擎却没实现，等于所有排除规则全部失效 —— 会导致结构相似但答案不同的题被硬答。
  if (Array.isArray(sop.trigger.exclude)) {
    for (const ex of sop.trigger.exclude) {
      const e = normalize(ex);
      if (e && text.indexOf(e) !== -1) {
        return { score: 0, hits: [], missed: [], reason: '命中排除条件：' + ex };
      }
    }
  }

  const hits = [];
  const missed = [];
  let genericW = 0;
  let specificW = 0;
  let maxSpecificW = 0;
  let topHitW = 0;      // 命中的最强特征权重

  for (const kw of sop.trigger.keywords) {
    const found = matchKeyword(kw, text, raw);

    // 分母 = 该 SOP 的"独立特征"总权重。
    // generic（通用词）和 variant（同一特征的另一种写法）都不计入分母，
    // 否则用户只是用了别的写法，覆盖率就被无端拉低。
    // —— 这个坑是加了 P(B|A) 这类符号变体之后踩出来的。
    if (!kw.generic && !kw.variant) maxSpecificW += kw.w;

    if (found) {
      hits.push(kw.t);
      if (kw.generic) {
        genericW += kw.w;
      } else {
        specificW += kw.w;
        if (kw.w > topHitW) topHitW = kw.w;
      }
    } else if (kw.required) {
      missed.push(kw.t);
    }
  }

  if (missed.length > 0) return { score: 0, hits, missed, reason: '缺少必需特征' };
  if (hits.length === 0) return { score: 0, hits, missed, reason: '无任何命中' };

  // ── 情形 A：只命中通用词 ──
  // 上限 0.45，永远低于 0.6 阈值。这就是"未收录"能真正生效的机制。
  if (specificW === 0) {
    return { score: Math.min(0.45, Math.round(genericW / 8 * 100) / 100), hits, missed, reason: '仅命中通用词' };
  }

  // ── 情形 B：有特征词命中 ──
  // 覆盖率：命中的特征权重占该 SOP 特征总权的比例
  const coverage = maxSpecificW > 0 ? specificW / maxSpecificW : 0;

  // 决定性证据：命中一个权重 >= 4 的特征（如 sin、dy/dx、逆矩阵）
  const decisive = topHitW >= 4;

  let score;
  if (decisive) {
    // 决定性特征：覆盖率给 0.6 底，最高 0.95
    score = 0.6 + 0.35 * coverage;
  } else if (topHitW >= 3) {
    // 较强特征：0.45 底，最高 0.8
    score = 0.45 + 0.35 * coverage;
  } else {
    // 只有弱特征：理论上不该单独定案
    score = 0.2 + 0.3 * coverage;
  }

  // 通用词同时命中，说明上下文吻合，小幅加分
  if (genericW > 0) score = Math.min(0.97, score + 0.06);

  // 正则结构不符 = "不是这类题"的信号，但只是辅助信号，不能一票否决。
  // 教训：这里原来是 *0.55，把「隐函数」(w=4) 这种决定性特征直接压到阈值以下
  //      —— 用户输入小类名本身反而匹配不上，这是明显的 bug。
  //      用户很少会把符号也打全，所以只做温和降权。
  if (sop.trigger.pattern) {
    try {
      if (!new RegExp(sop.trigger.pattern, 'i').test(raw)) score *= 0.8;
    } catch (e) { /* 正则写错就当通过 */ }
  }

  return { score: Math.round(Math.min(1, score) * 100) / 100, hits, missed };
}

/**
 * 关键词匹配。
 *
 * 难点：归一化会去掉空格，"sin x" 变成 "sinx"，此时 "sin" 后面紧跟字母，
 *       严格的词边界检查会失败。但数学函数名后面紧跟变量是常态，必须放过。
 *
 * 规则：
 *   · 中文/符号   → 直接子串匹配
 *   · 数学函数名   → 只要求"前面不是字母数字"（后面可以是变量）
 *   · 其他短 ASCII → 要求前后都不是字母数字（避免 dx 命中 dy/dx）
 *   · 长 ASCII 串  → 直接子串匹配
 */
const MATH_FUNCS = ['sin', 'cos', 'tan', 'ln', 'log', 'exp', 'lim', 'max', 'min', 'sup', 'inf', 'det', 'tr'];

function matchKeyword(kw, text, raw) {
  const candidates = [kw.t].concat(kw.alt || []);

  for (const c of candidates) {
    const cn = normalize(c);
    if (!cn) continue;

    // 中文或符号：直接找
    if (/[^\x00-\x7F]/.test(cn)) {
      if (text.indexOf(cn) !== -1) return true;
      continue;
    }

    // 结构片段（含运算符）：直接查，不做词边界检查。
    // 教训："1+" 后面必然紧跟变量（1+2x），要求后边界不是字母数字永远不成立，
    //       于是「lim(x→0)(1+2x)^(1/x)」明明含 1+ 却被判成「缺少必需特征」。
    // 运算符本身就是句子结构的一部分，不是单词，词边界对它没有意义。
    if (/[+\-*/^()=<>]/.test(cn)) {
      if (text.indexOf(cn) !== -1) return true;
      continue;
    }

    // 数学函数名：前面不能是字母数字即可（允许后面紧跟变量）
    if (MATH_FUNCS.indexOf(cn) !== -1) {
      let idx = text.indexOf(cn);
      while (idx !== -1) {
        const before = idx === 0 ? '' : text[idx - 1];
        if (!/[a-z0-9]/.test(before)) return true;
        idx = text.indexOf(cn, idx + 1);
      }
      continue;
    }

    // 其他短 ASCII 词：要求两边都不是字母数字
    if (cn.length <= 3) {
      if (hasWordBoundary(text, cn)) return true;
      continue;
    }

    // 长串（如 "dy/dx"）直接查
    if (text.indexOf(cn) !== -1) return true;
  }
  return false;
}

function hasWordBoundary(haystack, needle) {
  let idx = haystack.indexOf(needle);
  while (idx !== -1) {
    const before = idx === 0 ? '' : haystack[idx - 1];
    const after = idx + needle.length >= haystack.length ? '' : haystack[idx + needle.length];
    const okBefore = !/[a-z0-9]/.test(before);
    const okAfter = !/[a-z0-9]/.test(after);
    if (okBefore && okAfter) return true;
    idx = haystack.indexOf(needle, idx + 1);
  }
  return false;
}

function normalize(s) {
  return String(s)
    .toLowerCase()
    .replace(/\s+/g, '')
    .replace(/[，。？！、；：""''（）]/g, '');
}

/**
 * 在所有 SOP 中找最佳匹配。
 * @returns { matched: sop | null, score, candidates: 所有候选及得分 }
 */
function matchSop(input, sopList) {
  const text = normalize(input);

  const results = sopList.map(sop => {
    const r = scoreSop(sop, input);
    let score = r.score;

    // ── 用户点名：尊重用户指定的解法 ──
    // 同一道题往往有多条合法路径（sin x/x 既能用洛必达也能用等价无穷小）。
    // 用户写了"用洛必达"，就应该走洛必达，而不是按结构推荐泰勒。
    // 只对已经过阈值的候选加分，避免把本该拒绝的题硬拉进来。
    if (score >= 0.6 && Array.isArray(sop.trigger.named)) {
      if (sop.trigger.named.some(n => text.indexOf(normalize(n)) !== -1)) {
        score = Math.min(0.99, score + 0.12);
      }
    }

    return { sop, ...r, score, baseScore: r.score };
  }).sort((a, b) => b.score - a.score);

  const best = results[0];
  // 阈值 0.6：低于这个分数宁可不答
  const matched = best && best.score >= 0.6 ? best.sop : null;

  return { matched, best, candidates: results };
}

/* ═══════════════════════════════════════════
   SOP 数据结构示例（供后台编写时参照）
   ═══════════════════════════════════════════ */

const SOP_SCHEMA_EXAMPLE = {
  id: 'calc-lim-taylor',
  version: 3,

  // 归属：科目 / 大类 / 小类
  subject: '高数',
  category: '函数极限与局部展开',
  subcategory: '泰勒展开求极限',

  // 触发条件：什么样的问题归这个 SOP 管
  trigger: {
    // ── keywords：这一条最需要想清楚 ──
    //   t        要匹配的词（会做归一化：去空格、转小写、去标点）
    //   w        权重。1-2 弱特征，3 较强，4+ 决定性（能单独定案）
    //   required true = 没它就一定不归我管（直接 0 分）
    //   alt      同义词 / 变体写法
    //   generic  true = 通用词（lim/积分/矩阵）。只命中通用词时分数上限 0.45，
    //            这是"未收录"能真正生效的机制，任何 SOP 都应该有一个 required 的通用词
    //   variant  true = 同一特征的另一种写法（如 P(B|A) 之于"贝叶斯"）。
    //            命中算分，但不计入覆盖率分母，否则换个说法就把分数拉低了
    keywords: [
      { t: '极限', w: 2, required: true, generic: true },
      { t: 'lim', w: 2, required: false, generic: true },
      { t: 'sin', w: 4, required: false },
      { t: '泰勒', w: 3, required: false },
      { t: '展开', w: 2, required: false },
      { t: 'x→0', w: 1, required: false },
    ],
    // 可选：更精确的结构识别。不匹配只温和降权（×0.8），不作一票否决
    pattern: 'lim|极限',
    // 排除条件：命中就直接 0 分，不给任何分。
    // 用来挡住"结构相似但答案不同"的题 —— 宁可说未收录，也不能答错
    exclude: ['证明泰勒', '收敛半径'],
    // 用户点名的说法：写了这个就走这条路，即使结构上别的 SOP 更贴合。
    // 同一道题常有多条合法路径，用户的意图优先
    named: ['泰勒', '展开'],
  },

  // 命题出处与审校记录 —— 这是"教授调教"的落点
  provenance: {
    source: '同济《高等数学》第七版 上册 习题 1-7',
    initial: '研究生初稿 2026-10-03',
    reviewers: [
      { role: '审校', name: '张教授', dept: '数学系', date: '2026-11-12' },
    ],
    revisions: [
      { v: 1, date: '2026-10-03', author: '研究生', note: '按标准泰勒流程写出 4 步' },
      { v: 2, date: '2026-11-05', author: '张教授', note: '补上"为什么能展开"的前提判断，学生最容易漏这一步' },
      { v: 3, date: '2026-11-12', author: '张教授', note: '加入数值验算作为第 5 步' },
    ],
  },

  // 步骤序列：这是思维链的主体
  steps: [
    {
      title: '确认可展开',
      // 正文支持 LaTeX（$...$ 包裹）
      body: '检查 $f(x)=\sin x-x$ 在 $x=0$ 处是否无穷次可微。\n$\sin x$ 是初等函数，在 $\mathbb{R}$ 上无穷次可微，所以可以泰勒展开。',
      why: '这一步学生最常跳过。展开的前提不成立，后面全错。',
    },
    // ...
  ],

  // 答案（可能是公式，也可能是数值）
  answer: {
    latex: '-\\dfrac{1}{6}',
    text: '负六分之一',
  },

  // 验证规则：怎么确认答案是对的
  verification: {
    method: 'numerical',
    body: '取 $x=0.001$，代入原式得 $-0.166667$，与 $-\\dfrac{1}{6}$ 一致。',
  },

  // 易错点
  pitfalls: [
    '只展开到 $x^2$ 项，导致分子分母同阶抵消后无法定阶',
    '忘记判断 $x$ 的趋近方向',
  ],

  // 下一步建议
  next: [
    { sopId: 'calc-lim-lhopital', reason: '同类问题，另一条路径' },
  ],
};

/* ═══════════════════════════════════════════
   显式导出
   ═══════════════════════════════════════════ */
// 顶层 const/function 不会自动挂到 window 上。
// 页面里靠同一作用域能调到，但独立加载（测试、后续模块化）就会失败，
// 所以这里显式挂一遍。
window.matchSop = matchSop;
window.scoreSop = scoreSop;
window.normalize = normalize;
window.SOP_SCHEMA_EXAMPLE = SOP_SCHEMA_EXAMPLE;
