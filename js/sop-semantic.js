/**
 * 双重机制：规则引擎 + AI 语义识别
 *
 * ═══════════════════════════════════════════════════════════
 *   为什么要双重
 * ═══════════════════════════════════════════════════════════
 *
 * 规则引擎的强项：可解释、零成本、离线、结果稳定。
 * 规则引擎的死穴：用户换个说法就匹配不上。
 *   "lim(x→0)(tan x - sin x)/sin³x"  → 能命中（含 tan、lim 这些符号）
 *   "分子是正切减正弦，分母是正弦的立方" → 一个符号都没有，规则必死
 *
 * AI 的强项：泛化，能读懂描述性语言。
 * AI 的死穴：会瞎编，且每次结果可能不同。
 *
 * 所以顺序必须是「规则优先、AI 兜底」，而不是反过来：
 *   · 规则高置信时不调 AI —— 省钱、可解释、结果稳定
 *   · 规则判不准时才调 AI —— 只在规则给出的候选集里选，不许凭空造
 *
 * ═══════════════════════════════════════════════════════════
 *   三档路由
 * ═══════════════════════════════════════════════════════════
 *
 *   score >= 0.85        规则直出，不调 AI
 *   0.40 <= score < 0.85 交 AI 在候选集里判（这是规则的真实短板区）
 *   score < 0.40         交 AI 做"缺口分析"，只回答"像哪一类"，不答题
 *
 * 阈值为什么这么定：
 *   0.85 —— 42 条回归用例里，≥0.85 的判定没有出现过错误
 *   0.40 —— 低于这个分，规则给出的候选已经基本是噪音，让它自己判反而误导
 */

/* ═══════════════════════════════════════════
   候选集构造：给 AI 看什么
   ═══════════════════════════════════════════ */

/**
 * 把一条 SOP 压缩成 AI 能判断的最小信息包。
 *
 * 关键取舍：只给 subcategory + scope + 前两步标题，不把整个 SOP 塞进去。
 *   · 给太多 → token 成本高，且 AI 会被细节带偏
 *   · 给太少 → AI 无法判断"这题是不是这一类的"
 * 判断"是不是这一类"只需要：这个 SOP 管什么题 + 它怎么开头。
 */
function digestSop(sop) {
  return {
    id: sop.id,
    subcategory: sop.subcategory,
    category: sop.category,
    scope: sop.scope || '',
    firstSteps: (sop.steps || []).slice(0, 2).map(s => s.title),
  };
}

/* ═══════════════════════════════════════════
   AI 判定器的两种实现
   ═══════════════════════════════════════════ */

/**
 * 远程判定器：调用 OpenAI 兼容接口。
 *
 * 契约（任何实现都必须满足）：
 *   judge(question, candidates) -> { sopId: string|null, confidence: 0~1, reason: string }
 *
 * 硬约束：
 *   · sopId 必须是 candidates 里存在的 id，或者是 null
 *   · 返回不存在的 id = 幻觉，调用方会丢弃并降级为"未收录"
 *
 * ═══════════════════════════════════════════════════════════
 *   prompt 的措辞是这里最关键的部分（实测踩出来的）
 * ═══════════════════════════════════════════════════════════
 *
 * 任务必须定义为「这道题是否**就是**该 SOP 的例题」，而不是「这个方法能不能用」。
 *
 *   定成"方法是否相通"：模型会说"洛必达也能解 tan3x/2x"，然后把洛必达 SOP 套上去，
 *                      但那条例题的答案是 lnx/(x-1) 的 1，不是 3/2。9 条用例错了 3 条。
 *   定成"答案是否相同"：模型自己就会拒绝。同一批用例 9/9 全对。
 *
 * 另一个坑：MiniMax-M3 这类 reasoning 模型会先输出一大段 <think>，
 * max_tokens 给 800 时 JSON 会被挤掉（截断成 Unterminated string）。给 2500 才稳。
 */
function createRemoteJudge(opts) {
  const { endpoint, apiKey, model = 'MiniMax-M3', timeout = 20000, maxTokens = 2500 } = opts || {};

  const SYS = [
    '你是数学解题系统的题目标识器。',
    '任务：判断用户这道题是否就是某个候选 SOP 演示的那道例题。',
    '规则：',
    '1. 只输出 JSON，不要任何解释性文字。',
    '2. sopId 必须是候选列表里的 id，或 null。',
    '3. 判定标准是「答案是否相同」，不是「方法是否相通」。',
    '   同一方法能解无数道题，但本系统每条例题只对它自己那道负责。',
    '   如果答案会不同（哪怕方法一样），必须回答 null。',
    '4. 形式相似但数值不同的题一律 null。例如候选例题是 sin x - x，',
    '   那么 (1-cos2x)/(x sinx) 也必须 null（答案 2，不是 -1/6）。',
    '5. 宁可回答 null，也不要勉强选一个。选错比不选危害大得多。',
    '输出格式：{"sopId": "...", "confidence": 0.0~1.0, "reason": "一句话理由"}',
  ].join('\n');

  return async function judge(question, candidates) {
    if (!endpoint) throw new Error('未配置 endpoint');

    const user = [
      '题目：' + question,
      '',
      '候选：',
      ...candidates.map((c, i) =>
        `${i + 1}. id=${c.id}｜小类=${c.subcategory}｜所属=${c.category}` +
        (c.scope ? `｜适用范围=${c.scope}` : '') +
        (c.firstSteps.length ? `｜开头两步=${c.firstSteps.join(' / ')}` : '')
      ),
    ].join('\n');

    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), timeout);

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(apiKey ? { Authorization: 'Bearer ' + apiKey } : {}),
        },
        body: JSON.stringify({
          model,
          temperature: 0,
          max_tokens: maxTokens,
          messages: [
            { role: 'system', content: SYS },
            { role: 'user', content: user },
          ],
        }),
        signal: ctrl.signal,
      });
      if (!res.ok) throw new Error('HTTP ' + res.status);

      const data = await res.json();
      const raw = (data.choices && data.choices[0] && data.choices[0].message.content) || '';

      // reasoning 模型会输出 <think>…</think>，必须先剥掉再找 JSON，
      // 否则正则可能匹配到推理过程里的花括号。
      const cleaned = raw.replace(/<think>[\s\S]*?<\/think>/gi, '').trim();
      const m = cleaned.match(/\{[\s\S]*\}/);
      if (!m) throw new Error('返回内容里找不到 JSON');
      const parsed = JSON.parse(m[0]);

      return {
        sopId: parsed.sopId === undefined ? null : parsed.sopId,
        confidence: typeof parsed.confidence === 'number' ? parsed.confidence : 0.5,
        reason: parsed.reason || '',
      };
    } finally {
      clearTimeout(timer);
    }
  };
}

/**
 * 本地判定器：无网络时的降级实现。
 *
 * 它不是"假装有 AI"，而是一个明确的近似：
 *   把用户的口语说法按同义词表还原成符号，再看能命中哪个候选。
 *
 * 能覆盖的：正切→tan、正弦→sin、x趋近于0→x→0、根号→sqrt、立方→^3
 * 覆盖不了的：真正需要"理解题意"的题
 *
 * 保留它是因为：① 离线演示需要 ② 它是 AI 不可用时的兜底 ③ 它的行为可预期，便于测试
 */
const SYNONYMS = [
  [/正切|tg\b/gi, 'tan'],
  [/余切|ctg\b/gi, 'cot'],
  [/正弦/gi, 'sin'],
  [/余弦/gi, 'cos'],
  [/自然对数/gi, 'ln'],
  [/根号|开根|平方根/g, '√'],
  [/立方|三次方/g, '^3'],
  [/平方|二次方/g, '^2'],
  [/趋近|趋于|趋向/g, '→'],
  [/无穷大|无穷/g, '∞'],
  [/x分之一次方|分之一次方|的x分之1/g, '^(1/x)'],
  [/分之一的/g, '^(-1)'],
  [/次方|次幂/g, '^'],
  [/求极限|极限是多少|极限值/g, '极限'],
  [/证明极限存在|证明收敛/g, '极限存在'],
];

/**
 * LaTeX 归一化。
 *
 * 本地判定器的第一个大坑：题目里写 "√2"，SOP 里写 "\sqrt2"，
 * 字符串层面毫无重叠，于是明明是同一条也被判成不相关。
 * 必须先统一成同一种写法再比。
 */
function normalizeForSemantic(s) {
  return String(s)
    .replace(/\\sqrt\s*\[?[^\]]*\]?\s*\{?([^{}]*)\}?/g, '√$1')
    .replace(/\\frac\s*\{([^{}]*)\}\s*\{([^{}]*)\}/g, '($1)/($2)')
    .replace(/\\[dt]?frac\s*\{([^{}]*)\}\s*\{([^{}]*)\}/g, '($1)/($2)')
    .replace(/[_^]\s*\{([^{}]*)\}/g, '$1')
    .replace(/[_^]\s*([A-Za-z0-9])/g, '$1')
    .replace(/\\[a-zA-Z]+/g, '')
    .replace(/[\s${}\\]/g, '')
    .toLowerCase();
}

function bigrams(t) {
  const s = new Set();
  for (let i = 0; i < t.length - 1; i++) s.add(t.slice(i, i + 2));
  return s;
}

function createLocalJudge() {
  return function judge(question, candidates) {
    // ① 口语 → 符号
    let q = ' ' + question + ' ';
    for (const [re, to] of SYNONYMS) q = q.replace(re, to);
    // ② LaTeX 统一写法
    q = normalizeForSemantic(q);

    const qg = bigrams(q);

    const isLimit = /lim|趋于|→|极限/.test(q);

    const scored = candidates.filter(c => {
      if (isLimit && /积分/.test(c.category) && !/积分|∫|\\int|判敛|敛散/.test(question)) return false;
      return true;
    }).map(c => {
      // 只用 subcategory + 前两步标题。scope 太长，会把分母撑爆导致短题永远低分。
      const text = normalizeForSemantic([c.subcategory, ...c.firstSteps].join('|'));
      const tg = bigrams(text);

      let hit = 0;
      for (const g of tg) {
        // 括号、标点、变量与 0 拼成的片段以及泛化动作词不提供独立题型证据。
        if (/^[\dxyz()=→,，+\-\/]+$/.test(g) || g === '求导') continue;
        if (q.includes(g)) hit++;
      }

      // 两个方向都要看：
      //   covT —— SOP 的描述被题目覆盖了多少（长题、专业题占优）
      //   covQ —— 题目有多少能被这条 SOP 解释（口语短题占优）
      // 只取 covT 会让短题永远吃亏，这是第一版的错误。
      const covT = tg.size ? hit / tg.size : 0;
      const covQ = qg.size ? hit / qg.size : 0;

      const score = Math.max(covT, covQ * 0.9);

      // 小类名整体出现，是强信号
      const bare = normalizeForSemantic(c.subcategory).replace(/[·\s]/g, '');
      const bonus = bare && q.includes(bare) ? 0.35 : 0;

      return { id: c.id, score: score + bonus, subcategory: c.subcategory };
    }).sort((a, b) => b.score - a.score);

    const top = scored[0];
    // 保守阈值：宁可说不知道，也不选错
    if (!top || top.score < 0.14) {
      return { sopId: null, confidence: 0, reason: '本地判定：候选描述与题目没有足够重叠' };
    }
    return {
      sopId: top.id,
      confidence: Math.min(0.9, 0.42 + top.score),
      reason: '本地判定：与「' + top.subcategory + '」的描述重叠最高（相似度 ' + Math.round(top.score * 100) + '%）',
    };
  };
}

/* ═══════════════════════════════════════════
   核心：三档路由
   ═══════════════════════════════════════════ */

const TIER = {
  RULE_STRONG: 'rule-strong',   // 规则直出
  AI_CONFIRMED: 'ai-confirmed', // 规则模糊，AI 确认
  AI_REJECTED: 'ai-rejected',   // 规则给了候选，AI 否掉
  NONE: 'none',                 // 都不匹配
};

const THRESHOLD = {
  DIRECT: 0.85,
  AI_ZONE: 0.40,
  AI_ACCEPT: 0.55,   // AI 判定的接受阈值：低于此视为"没把握"
};

/**
 * 双重机制求解。
 *
 * @param {string} input      用户原始输入
 * @param {Array}  sopList    SOP 库
 * @param {Object} opts
 *   opts.judge     AI 判定器（不传则纯规则模式）
 *   opts.matchSop  规则匹配函数（默认用全局 matchSop）
 *   opts.topN      送进 AI 的候选数量，默认 3
 *
 * @returns {
 *   tier, sop, score, ai, candidates, trace
 * }
 *   trace 是「依据链」，逐步记录每个阶段做了什么判断。
 *   这是和黑盒搜题工具的根本区别：用户能看到为什么选了这一条。
 */
function normalizeExactQuestionKey(raw) {
  return String(raw || '')
    .toLowerCase()
    .replace(/\$\$/g, '')
    .replace(/\$/g, '')
    .replace(/\\(?:left|right|limits|displaystyle|textstyle|quad|qquad|allowbreak|big|Big|bigg|Bigg)\b/g, '')
    .replace(/\\[,;:!]/g, '')
    .replace(/[−–—]/g, '-')
    .replace(/≤/g, '\\le')
    .replace(/≥/g, '\\ge')
    .replace(/≠/g, '\\ne')
    .replace(/∞/g, '\\infty')
    .replace(/→/g, '\\to')
    .replace(/[\s\u00a0\u3000，。；：、,.?;:!！（）()]/g, '');
}

function findExactLibraryMatch(input, sopList) {
  const key = normalizeExactQuestionKey(input);
  if (!key || key.length < 4) return null;
  const byId = new Map((sopList || []).map(s => [s.id, s]));

  // 1) 优先匹配 CLASSIC_PROBLEMS 原题，确保 410 道经典题 100% 精确回查到绑定 SOP
  const probs = (typeof window !== 'undefined' && Array.isArray(window.CLASSIC_PROBLEMS))
    ? window.CLASSIC_PROBLEMS
    : [];
  for (const p of probs) {
    if (!p || !p.question || !p.sopId) continue;
    if (normalizeExactQuestionKey(p.question) === key) {
      const sop = byId.get(p.sopId);
      if (sop) return { sop, source: 'classic', problemId: p.id };
    }
  }

  // 2) 其次匹配 SOP 自带的 examples / sample
  for (const s of (sopList || [])) {
    const cands = [];
    if (Array.isArray(s.examples)) cands.push(...s.examples);
    if (s.sample) cands.push(s.sample);
    for (const ex of cands) {
      if (normalizeExactQuestionKey(ex) === key) {
        return { sop: s, source: 'example', problemId: null };
      }
    }
  }
  return null;
}

async function resolve(input, sopList, opts) {
  opts = opts || {};
  const topN = opts.topN || 3;
  const judge = opts.judge || null;
  const ruleMatch = opts.matchSop || (typeof matchSop === 'function' ? matchSop : window.matchSop);

  const trace = [];
  const exact = findExactLibraryMatch(input, sopList);
  if (exact) {
    trace.push({
      stage: '规则打分',
      detail: `精确命中题库原题（${exact.sop.subcategory}）`,
      score: 1,
    });
    trace.push({
      stage: '路由',
      detail: '已按规范化原题索引确认，讲法一致',
    });
    return {
      tier: TIER.RULE_STRONG,
      sop: exact.sop,
      score: 1,
      exactMatch: true,
      exactSource: exact.source,
      problemId: exact.problemId,
      ai: null,
      candidates: [digestSop(exact.sop)],
      trace,
    };
  }

  const rule = ruleMatch(input, sopList);
  const best = rule.best;
  const score = best ? best.score : 0;

  trace.push({
    stage: '规则打分',
    detail: best
      ? `最高分 ${Math.round(score * 100)}%（${best.sop.subcategory}）`
      : '无候选',
    score,
  });

  // ── 档位一：规则高置信，直接出 ──
  if (best && score >= THRESHOLD.DIRECT) {
    trace.push({
      stage: '路由',
      detail: '已按规则确认，讲法一致',
    });
    return {
      tier: TIER.RULE_STRONG,
      sop: best.sop,
      score,
      ai: null,
      candidates: rule.candidates.slice(0, topN),
      trace,
    };
  }

  // ── 档位二：模糊区，交 AI ──
  if (best && score >= THRESHOLD.AI_ZONE) {
    trace.push({
      stage: '路由',
      detail: `落在 0.40~0.85 模糊区，交 AI 在候选集里判定`,
    });

    if (!judge) {
      trace.push({ stage: 'AI', detail: '未配置判定器，降级为规则结果' });
      return {
        tier: TIER.AI_CONFIRMED,
        sop: best.sop,
        score,
        ai: null,
        candidates: rule.candidates.slice(0, topN),
        trace,
      };
    }

    const candidates = rule.candidates.slice(0, topN).map(c => digestSop(c.sop));

    let verdict;
    try {
      verdict = await judge(input, candidates);
      trace.push({
        stage: 'AI 语义',
        detail: verdict.sopId
          ? `判为「${(candidates.find(c => c.id === verdict.sopId) || {}).subcategory || verdict.sopId}」，置信 ${Math.round((verdict.confidence || 0) * 100)}%：${verdict.reason}`
          : `语义核对未定案：${verdict.reason}`,
      });
    } catch (e) {
      trace.push({ stage: 'AI', detail: '调用失败（' + e.message + '），降级为规则结果' });
      return {
        tier: TIER.AI_CONFIRMED,
        sop: best.sop,
        score,
        ai: null,
        degraded: true,
        candidates: rule.candidates.slice(0, topN),
        trace,
      };
    }

    // 防幻觉：AI 只能选候选集里存在的 id
    const legal = verdict.sopId && candidates.some(c => c.id === verdict.sopId);

    if (!legal) {
      // 关键区分：「AI 明确否定」和「AI 只是没把握」是两件事。
      //   返回 null + 低置信  → 它没找到，不代表规则错了 → 规则分够高就保留规则结果
      //   返回 null + 高置信  → 它确信都不像 → 采纳否决
      // 不做这个区分，弱 AI 会把规则明明判对的题一起否掉（实测踩过）。
      const confidentReject = verdict.sopId || (verdict.confidence || 0) >= 0.5;
      if (!confidentReject && score >= 0.65) {
        trace.push({
          stage: '校验',
          detail: `AI 未给出匹配但置信不足，规则分 ${Math.round(score * 100)}% 已过线 → 采信规则结果`,
        });
        return {
          tier: TIER.AI_CONFIRMED,
          sop: best.sop,
          score,
          ai: verdict,
          candidates: rule.candidates.slice(0, topN),
          trace,
        };
      }

      trace.push({
        stage: '校验',
        detail: verdict.sopId
          ? `AI 返回了候选集外的 id（${verdict.sopId}），判定无效 → 转为未收录`
          : `AI 明确认为不匹配 → 未收录`,
      });
      return {
        tier: TIER.AI_REJECTED,
        sop: null,
        score,
        ai: verdict,
        candidates: rule.candidates.slice(0, topN),
        trace,
      };
    }

    // 置信度不足也视为没把握
    if ((verdict.confidence || 0) < THRESHOLD.AI_ACCEPT) {
      trace.push({
        stage: '校验',
        detail: `AI 置信度 ${Math.round(verdict.confidence * 100)}% 低于 ${THRESHOLD.AI_ACCEPT * 100}%，按没把握处理`,
      });
      return {
        tier: TIER.AI_REJECTED,
        sop: null,
        score,
        ai: verdict,
        candidates: rule.candidates.slice(0, topN),
        trace,
      };
    }

    const chosen = rule.candidates.find(c => c.sop.id === verdict.sopId).sop;
    trace.push({ stage: '定案', detail: `双重机制一致：${chosen.subcategory}` });
    return {
      tier: TIER.AI_CONFIRMED,
      sop: chosen,
      score,
      ai: verdict,
      candidates: rule.candidates.slice(0, topN),
      trace,
    };
  }

  // ── 档位三：规则全拒 ──
  // 这里有个容易被做错的设计：既然规则全拒，是不是就该直接答"未收录"？
  //
  // 不是。规则全拒恰恰说明**用户没用符号说话**（比如"分子是正切减正弦"），
  // 而这正是 AI 唯一能补的短板。规则在这里给的信息量为零，不能作为放弃的理由。
  // 所以候选集从 top3 扩大到全库，让 AI 从头找一遍。
  //
  // 成本控制：全库 11 条时可以整库送去；SOP 上百条后应先用向量检索预筛 top20，
  //          否则单次调用 token 会失控。接口不变，只需换 candidates 的来源。
  if (judge) {
    trace.push({
      stage: '路由',
      detail: `全部低于 0.40，规则无法判断 → 扩大候选到全库（${sopList.length} 条）交 AI`,
    });

    const allCandidates = sopList.map(digestSop);
    let verdict;
    try {
      verdict = await judge(input, allCandidates);
      trace.push({
        stage: 'AI 语义',
        detail: verdict.sopId
          ? `判为「${(allCandidates.find(c => c.id === verdict.sopId) || {}).subcategory || verdict.sopId}」，置信 ${Math.round((verdict.confidence || 0) * 100)}%：${verdict.reason}`
          : `语义核对未定案：${verdict.reason}`,
      });
    } catch (e) {
      trace.push({ stage: 'AI', detail: '调用失败（' + e.message + '），维持未收录' });
      return {
        tier: TIER.NONE, sop: null, score, ai: null,
        candidates: rule.candidates.filter(c => c.score > 0).slice(0, topN),
        trace,
      };
    }

    const legal = verdict.sopId && allCandidates.some(c => c.id === verdict.sopId);

    // 规则分越低，对 AI 的確信度要求越高。
    // 理由：规则 0 分意味着「没有任何符号证据」，此时全靠 AI 一句话定案，
    //      风险最大 —— 弱 AI 会把「lnx除以x求导」硬塞给「隐函数求导」（实测踩过）。
    //      而规则 30%+ 时至少还有一点结构证据，标准可以回到常规值。
    const minConf = score < 0.30 ? 0.72 : THRESHOLD.AI_ACCEPT;

    if (legal && (verdict.confidence || 0) >= minConf) {
      const chosen = sopList.find(s => s.id === verdict.sopId);
      trace.push({ stage: '定案', detail: `规则失手，AI 从全库捞回：${chosen.subcategory}` });
      return {
        tier: TIER.AI_CONFIRMED, sop: chosen, score, ai: verdict,
        candidates: [{ ...digestSop(chosen) }],
        trace,
      };
    }

    trace.push({
      stage: '校验',
      detail: legal
        ? `AI 置信 ${Math.round((verdict.confidence || 0) * 100)}% 不足 ${Math.round(minConf * 100)}%（规则分低故要求更高），按没把握处理`
        : 'AI 也没找到匹配的小类 → 未收录',
    });
    return {
      tier: TIER.AI_REJECTED, sop: null, score, ai: verdict,
      candidates: rule.candidates.filter(c => c.score > 0).slice(0, topN),
      trace,
    };
  }

  trace.push({
    stage: '路由',
    detail: `全部低于 0.40，规则判为未收录（未配置 AI 判定器）`,
  });

  return {
    tier: TIER.NONE,
    sop: null,
    score,
    ai: null,
    candidates: rule.candidates.filter(c => c.score > 0).slice(0, topN),
    trace,
  };
}

/* ═══════════════════════════════════════════
   导出
   ═══════════════════════════════════════════ */

if (typeof window !== 'undefined') {
  window.SOPResolve = {
    resolve,
    createRemoteJudge,
    createLocalJudge,
    digestSop,
    TIER,
    THRESHOLD,
  };
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    resolve,
    createRemoteJudge,
    createLocalJudge,
    digestSop,
    TIER,
    THRESHOLD,
  };
}
