/**
 * 精题研习 · 学情闭环与全站快搜模块
 *
 * 三大核心能力（全部基于 localStorage 持久化，刷新不丢）：
 *   1. 同源母题变式检测（1~2 题即时判分 + 错因诊断 + 一键收进错题本）
 *   2. 我的错题本 & 纯原生 SVG 考研薄弱 SOP 雷达图（支持筛选、复盘笔记、Markdown 导出、A4 打印重做卷）
 *   3. 全局母题快搜面板（Ctrl+K / Cmd+K / 顶栏搜索按钮，支持键盘上下选择与回车直达）
 */
(function () {
  const NB_KEY = 'jtyx_notebook_v1';
  const STATS_KEY = 'jtyx_study_stats_v1';

  const CAUSE_TAGS = ['展开阶数不足', '等价替换误用', '符号或系数失误', '公式条件记混', '方法没想起', '掉进易错坑'];

  function inferCauseTag(pitfallText) {
    const s = String(pitfallText || '');
    if (/阶|展开|主部/.test(s)) return '展开阶数不足';
    if (/等价|加减|相消/.test(s)) return '等价替换误用';
    if (/负号|符号|系数|乘|除|还原/.test(s)) return '符号或系数失误';
    if (/公式|条件|迹|行列式|伴随|未定式/.test(s)) return '公式条件记混';
    return '掉进易错坑';
  }

  function esc(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderMath(s) {
    if (typeof md === 'function') return md(s);
    return esc(s);
  }

  /* ── 存储读写 ── */
  function readNotebook() {
    try {
      const raw = localStorage.getItem(NB_KEY);
      const arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch (_) { return []; }
  }

  function saveNotebook(list) {
    try { localStorage.setItem(NB_KEY, JSON.stringify(list)); } catch (_) {}
    updateNotebookNavBadge();
  }

  function readStats() {
    try {
      const raw = localStorage.getItem(STATS_KEY);
      const obj = raw ? JSON.parse(raw) : {};
      return (obj && typeof obj === 'object') ? obj : {};
    } catch (_) { return {}; }
  }

  function saveStats(obj) {
    try { localStorage.setItem(STATS_KEY, JSON.stringify(obj)); } catch (_) {}
  }

  function findSop(sopId) {
    return (window.SOP_LIBRARY || []).find(s => s.id === sopId) || null;
  }

  function updateNotebookNavBadge() {
    const list = readNotebook();
    const pending = list.filter(x => x.status !== 'mastered').length;
    document.querySelectorAll('.nb-nav-count').forEach(el => {
      el.textContent = pending > 0 ? String(pending) : '';
      el.style.display = pending > 0 ? 'inline-flex' : 'none';
    });
  }

  /* 记录用户访问/学习某条 SOP */
  function recordStudyTouch(sopId) {
    if (!sopId) return;
    const stats = readStats();
    const cur = stats[sopId] || { visits: 0, right: 0, wrong: 0, lastAt: '' };
    cur.visits += 1;
    cur.lastAt = new Date().toISOString();
    stats[sopId] = cur;
    saveStats(stats);
  }

  function recordVariantAttempt(sopId, isCorrect) {
    if (!sopId) return;
    const stats = readStats();
    const cur = stats[sopId] || { visits: 1, right: 0, wrong: 0, lastAt: '' };
    if (isCorrect) cur.right += 1;
    else cur.wrong += 1;
    cur.lastAt = new Date().toISOString();
    stats[sopId] = cur;
    saveStats(stats);
  }

  /* ── 错题本增删改查 ── */
  function isSavedInNotebook(sopId, question) {
    const list = readNotebook();
    const qNorm = String(question || '').trim();
    return list.some(x => x.sopId === sopId && (!qNorm || x.question === qNorm || x.isSopDefault));
  }

  function upsertNotebookItem({ sopId, question, cause, note, variantId }) {
    const sop = findSop(sopId);
    const list = readNotebook();
    const qText = String(question || (sop ? sop.subcategory : '')).trim();
    const id = variantId ? `var:${variantId}` : `sop:${sopId}:${qText.slice(0, 32)}`;
    const existing = list.find(x => x.id === id);
    if (existing) {
      if (cause) existing.cause = cause;
      if (note) existing.note = note;
      existing.status = 'review';
      existing.updatedAt = new Date().toISOString();
      saveNotebook(list);
      return { added: false, item: existing };
    }
    const item = {
      id,
      sopId: sopId || '',
      subject: sop ? sop.subject : '高数',
      subcategory: sop ? sop.subcategory : '长尾自选题',
      question: qText,
      cause: cause || '方法没想起',
      note: note || '',
      status: 'review',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    list.unshift(item);
    saveNotebook(list);
    return { added: true, item };
  }

  const ICO = {
    star: '<svg class="ui-ico" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
    starFill: '<svg class="ui-ico" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
    printer: '<svg class="ui-ico" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>',
    download: '<svg class="ui-ico" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
    book: '<svg class="ui-ico" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#162B54" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
  };

  function renderNotebookActionBtn(sopId, question) {
    const saved = isSavedInNotebook(sopId, question);
    const safeSop = esc(sopId || '');
    const safeQ = encodeURIComponent(question || '');
    return `
      <button type="button" class="nb-save-btn ${saved ? 'is-saved' : ''}" id="nbQuickSaveBtn"
              onclick="toggleQuickNotebook('${safeSop}', decodeURIComponent('${safeQ}'), this)">
        ${saved ? ICO.starFill + '<span>已入错题本</span>' : ICO.star + '<span>收录错题本</span>'}
      </button>`;
  }

  function toggleQuickNotebook(sopId, question, btnEl) {
    const res = upsertNotebookItem({ sopId, question, cause: '方法没想起' });
    if (btnEl) {
      btnEl.classList.add('is-saved');
      btnEl.innerHTML = ICO.starFill + '<span>已入错题本</span>';
    }
    if (typeof showToast === 'function') {
      showToast(res.added ? '已收录到「我的错题本」，可在顶栏随时复盘。' : '该题已在错题本中，已置为待重刷。');
    }
  }

  /* ── 1. 同源母题变式检测区 ── */
  function renderVariantDrillInto(hostId, sopId, parentQuestion) {
    const host = document.getElementById(hostId);
    const variants = (window.SOP_VARIANTS && window.SOP_VARIANTS[sopId]) || [];
    if (!host || !variants.length) return;

    host.innerHTML = `
      <section class="vd-card" id="vdSection" aria-label="同源母题变式检测">
        <div class="vd-head">
          <div>
            <div class="vd-kicker">讲完即测 · 检验真学会</div>
            <div class="vd-title">同源母题变式小测（${variants.length} 题）</div>
          </div>
          <span class="vd-sub">做错自动标出踩坑点并可一键入错题本</span>
        </div>
        <div class="vd-list">
          ${variants.map((v, idx) => `
            <div class="vd-item" id="vdItem-${esc(v.id)}" data-sop-id="${esc(sopId)}" data-var-id="${esc(v.id)}">
              <div class="vd-item-head">
                <span class="vd-level">${esc(v.level)} · 第 ${idx + 1} 题</span>
              </div>
              <div class="vd-q">${renderMath(v.question)}</div>
              <div class="vd-opts">
                ${v.options.map((op, oi) => `
                  <button type="button" class="vd-opt"
                          onclick="answerVariant('${esc(sopId)}', '${esc(v.id)}', ${oi}, this)">
                    <span class="vd-opt-key">${esc(op.key)}</span>
                    <span class="vd-opt-body">${renderMath('$' + op.latex + '$')}</span>
                  </button>`).join('')}
              </div>
              <div class="vd-feedback" id="vdFb-${esc(v.id)}" style="display:none"></div>
            </div>`).join('')}
        </div>
      </section>`;
    if (typeof fitFormulasSoon === 'function') fitFormulasSoon(host);
  }

  function answerVariant(sopId, variantId, optIdx, btnEl) {
    const variants = (window.SOP_VARIANTS && window.SOP_VARIANTS[sopId]) || [];
    const v = variants.find(x => x.id === variantId);
    const fb = document.getElementById('vdFb-' + variantId);
    const itemEl = document.getElementById('vdItem-' + variantId);
    if (!v || !fb || !itemEl) return;

    const chosen = v.options[optIdx];
    const correctOpt = v.options.find(o => o.correct);
    const allBtns = itemEl.querySelectorAll('.vd-opt');
    allBtns.forEach((b, i) => {
      b.classList.remove('is-selected', 'is-right', 'is-wrong');
      if (v.options[i].correct) b.classList.add('is-right');
    });
    if (btnEl) {
      btnEl.classList.add('is-selected', chosen.correct ? 'is-right' : 'is-wrong');
    }

    recordVariantAttempt(sopId, !!chosen.correct);
    fb.style.display = 'block';

    if (chosen.correct) {
      fb.className = 'vd-feedback is-ok';
      fb.innerHTML = `
        <div class="vd-fb-title">✓ 回答正确！这道同源变式已稳稳拿下</div>
        <div class="vd-fb-body">${renderMath(v.explanation)}</div>`;
    } else {
      const safeQ = encodeURIComponent(v.question);
      const safeNote = encodeURIComponent(chosen.pitfall || v.explanation);
      const causeTag = chosen.causeTag || inferCauseTag(chosen.pitfall);
      fb.className = 'vd-feedback is-err';
      fb.innerHTML = `
        <div class="vd-fb-title">
          <span>✗ 掉进高频坑了 · 正确答案是 ${esc(correctOpt ? correctOpt.key : '')}</span>
          <span class="vd-cause-badge">错因归类：${esc(causeTag)}</span>
        </div>
        <div class="vd-fb-pit"><b>踩坑诊断：</b>${renderMath(chosen.pitfall || '思路略有偏差，请对照核心步骤核对。')}</div>
        <div class="vd-fb-body"><b>标准思路：</b>${renderMath(v.explanation)}</div>
        <div class="vd-fb-actions">
          <button type="button" class="vd-fb-btn is-primary"
                  onclick="saveVariantToNotebook('${esc(sopId)}', '${esc(v.id)}', decodeURIComponent('${safeQ}'), decodeURIComponent('${safeNote}'), this, '${esc(causeTag)}')">
            ${ICO.star}<span>记入错题本（${esc(causeTag)}）</span>
          </button>
          ${typeof v.relatedStepIdx === 'number' ? `
            <button type="button" class="vd-fb-btn is-locate" onclick="if(typeof focusSopStepCard==='function') focusSopStepCard(${v.relatedStepIdx}); else if(typeof askStuckStep==='function') askStuckStep(${v.relatedStepIdx});">
              定位回第 ${v.relatedStepIdx + 1} 步板书与防坑卡 →
            </button>` : ''}
        </div>`;
    }
    if (typeof fitFormulasSoon === 'function') fitFormulasSoon(fb);
  }

  function saveVariantToNotebook(sopId, variantId, question, note, btnEl, causeTag) {
    upsertNotebookItem({ sopId, variantId, question, cause: causeTag || '掉进易错坑', note });
    if (btnEl) {
      btnEl.innerHTML = ICO.starFill + '<span>已收入错题本</span>';
      btnEl.disabled = true;
    }
  }

  /* ── 2. 我的错题本 & 薄弱 SOP 雷达图 & 知识点掌握热力图 ── */
  let nbFilterSubject = '全部';
  let nbFilterStatus = 'all';
  let nbFilterCause = '全部';
  let nbRedrillState = null;

  function computeSopMasteryList() {
    const stats = readStats();
    const nb = readNotebook();
    let stepChecks = {};
    try { stepChecks = JSON.parse(localStorage.getItem('jtyx_step_checks_v1') || '{}') || {}; } catch (_) {}

    return (window.SOP_LIBRARY || []).map(s => {
      const st = stats[s.id] || { visits: 0, right: 0, wrong: 0 };
      const pendingErr = nb.filter(x => x.sopId === s.id && x.status !== 'mastered').length;
      const doneSteps = stepChecks[s.id] ? Object.keys(stepChecks[s.id]).length : 0;
      const stepBonus = s.steps && s.steps.length ? Math.round((doneSteps / s.steps.length) * 20) : 0;

      let score = 0;
      let level = 'lv0'; // 未涉足
      let label = '未开始';
      const touched = st.visits > 0 || st.right > 0 || st.wrong > 0 || pendingErr > 0 || doneSteps > 0;
      if (touched) {
        score = 44 + Math.min(18, st.visits * 6) + Math.min(30, st.right * 16) + stepBonus - Math.min(28, st.wrong * 12) - pendingErr * 14;
        score = Math.max(18, Math.min(99, score));
        if (score >= 78 && pendingErr === 0) { level = 'lv3'; label = '已掌握'; }
        else if (score >= 52) { level = 'lv2'; label = '巩固中'; }
        else { level = 'lv1'; label = '薄弱待补'; }
      }
      return { sop: s, score, level, label, pendingErr, st };
    });
  }

  function renderHeatmapSection() {
    const items = computeSopMasteryList();
    if (!items.length) return '';
    return `
      <section class="nb-heatmap-card" aria-label="${items.length} 条 SOP 掌握热力图">
        <div class="nb-hm-head">
          <div>
            <div class="nb-hm-title">${items.length} 条 SOP 掌握热力图</div>
          </div>
          <div class="nb-hm-legend">
            <span><i class="lv0"></i>未开始</span>
            <span><i class="lv1"></i>薄弱待补</span>
            <span><i class="lv2"></i>巩固中</span>
            <span><i class="lv3"></i>已掌握</span>
          </div>
        </div>
        <div class="nb-hm-grid">
          ${items.map(it => {
            const code = /-t(\d+)$/i.test(it.sop.id) ? it.sop.id.replace(/^.*-t(\d+)$/i, 'T$1') : it.sop.id.toUpperCase();
            return `
            <button type="button" class="nb-hm-cell is-${it.level}" onclick="solveFromSop('${esc(it.sop.id)}')"
                    title="${esc(it.sop.subject)} · ${esc(it.sop.subcategory)}（${esc(it.label)}）">
              <span class="nb-hm-subj">${esc(it.sop.subject)}</span>
              <span class="nb-hm-code">${esc(code)}</span>
              <span class="nb-hm-name">${esc(it.sop.subcategory)}</span>
              <span class="nb-hm-meta">${it.level === 'lv0' ? '点击首学' : `${it.score}分 · ${it.label}`}${it.pendingErr ? ` · ${it.pendingErr}错` : ''}</span>
            </button>`;
          }).join('')}
        </div>
      </section>`;
  }

  function startNotebookRedrill() {
    const pending = readNotebook().filter(x => x.status !== 'mastered');
    if (!pending.length) {
      if (typeof showToast === 'function') showToast('当前没有待重刷的错题，先去刷真题或变式吧！');
      return;
    }
    const questions = [];
    const seen = new Set();
    pending.forEach(item => {
      const variants = (window.SOP_VARIANTS && window.SOP_VARIANTS[item.sopId]) || [];
      const exams = (window.REAL_EXAMS || []).filter(e => e.sopId === item.sopId);
      const pool = [...variants, ...exams];
      const match = pool.find(q => q.id === item.variantId) || pool[0];
      if (match && !seen.has(match.id)) {
        seen.add(match.id);
        questions.push({ nbId: item.id, sopId: item.sopId, q: match });
      }
    });
    if (!questions.length) {
      if (typeof showToast === 'function') showToast('暂未匹配到可重刷变式题，请点击单条错题回工作台重听。');
      return;
    }
    nbRedrillState = { questions, idx: 0, picked: null, solved: 0 };
    renderNotebookView();
  }

  function answerNotebookRedrill(optIdx) {
    if (!nbRedrillState) return;
    const cur = nbRedrillState.questions[nbRedrillState.idx];
    const opt = cur.q.options[optIdx];
    nbRedrillState.picked = optIdx;
    const ok = !!(opt && opt.correct);
    recordVariantAttempt(cur.sopId, ok);
    if (ok) {
      nbRedrillState.solved += 1;
      const list = readNotebook();
      const it = list.find(x => x.id === cur.nbId);
      if (it) {
        it.status = 'mastered';
        it.updatedAt = new Date().toISOString();
        saveNotebook(list);
      }
    }
    renderNotebookView();
  }

  function nextNotebookRedrill() {
    if (!nbRedrillState) return;
    if (nbRedrillState.idx < nbRedrillState.questions.length - 1) {
      nbRedrillState.idx += 1;
      nbRedrillState.picked = null;
      renderNotebookView();
    } else {
      const solved = nbRedrillState.solved;
      nbRedrillState = null;
      if (typeof showToast === 'function') showToast(`错题专练完成！本次新攻克 ${solved} 题。`);
      renderNotebookView();
    }
  }

  function closeNotebookRedrill() {
    nbRedrillState = null;
    renderNotebookView();
  }

  function computeRadarDimensions() {
    const stats = readStats();
    const nb = readNotebook();
    const dims = [
      { label: '极限展开', sopIds: ['calc-lim-taylor', 'calc-1inf-power', 'calc-equiv-tan-sin', 'calc-lim-lhopital'] },
      { label: '微积分计算', sopIds: ['calc-implicit-diff', 'calc-parts'] },
      { label: '数列与证明', sopIds: ['calc-seq-monotone'] },
      { label: '线性代数', sopIds: ['linalg-eigen', 'linalg-inverse'] },
      { label: '概率统计', sopIds: ['prob-bayes', 'prob-expectation'] },
      { label: '防坑掌握度', sopIds: null },
    ];

    return dims.map(d => {
      if (d.sopIds === null) {
        let totalR = 0, totalW = 0;
        Object.values(stats).forEach(st => { totalR += (st.right || 0); totalW += (st.wrong || 0); });
        const pendingNb = nb.filter(x => x.status !== 'mastered').length;
        const score = totalR + totalW > 0
          ? Math.max(25, Math.min(100, Math.round((totalR / (totalR + totalW)) * 100) - pendingNb * 4))
          : Math.max(45, 72 - pendingNb * 8);
        return { label: d.label, score, focusSopId: (nb[0] && nb[0].sopId) || 'calc-lim-taylor' };
      }
      let scoreSum = 0;
      let weakestSop = d.sopIds[0];
      let weakestScore = 999;
      d.sopIds.forEach(id => {
        const st = stats[id] || { visits: 0, right: 0, wrong: 0 };
        const hasPendingErr = nb.some(x => x.sopId === id && x.status !== 'mastered');
        let s = 42; // 初始基线
        if (st.visits > 0) s += Math.min(20, st.visits * 8);
        if (st.right > 0) s += Math.min(35, st.right * 18);
        if (st.wrong > 0) s -= Math.min(24, st.wrong * 10);
        if (hasPendingErr) s -= 15;
        s = Math.max(20, Math.min(98, s));
        scoreSum += s;
        if (s < weakestScore) { weakestScore = s; weakestSop = id; }
      });
      return {
        label: d.label,
        score: Math.round(scoreSum / d.sopIds.length),
        focusSopId: weakestSop,
      };
    });
  }

  function renderRadarSvg(dims) {
    const cx = 140, cy = 122, R = 82;
    const n = dims.length;
    const pt = (i, r) => {
      const ang = -Math.PI / 2 + (2 * Math.PI * i) / n;
      return [cx + r * Math.cos(ang), cy + r * Math.sin(ang)];
    };
    const polyOf = ratio => dims.map((_, i) => pt(i, R * ratio).map(v => v.toFixed(1)).join(',')).join(' ');
    const dataPoly = dims.map((d, i) => pt(i, R * (d.score / 100)).map(v => v.toFixed(1)).join(',')).join(' ');

    return `
      <svg viewBox="0 0 280 244" class="nb-radar-svg" role="img" aria-label="考研数学六维掌握度雷达图">
        ${[0.33, 0.66, 1.0].map(r => `<polygon points="${polyOf(r)}" fill="none" stroke="#CBD5E1" stroke-width="1" stroke-dasharray="${r < 1 ? '3 3' : 'none'}"/>`).join('')}
        ${dims.map((_, i) => {
          const [x, y] = pt(i, R);
          return `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="#E2E8F0" stroke-width="1"/>`;
        }).join('')}
        <polygon points="${dataPoly}" fill="rgba(255,107,0,0.22)" stroke="#FF6B00" stroke-width="2.2"/>
        ${dims.map((d, i) => {
          const [dx, dy] = pt(i, R * (d.score / 100));
          const [lx, ly] = pt(i, R + 22);
          return `
            <circle cx="${dx.toFixed(1)}" cy="${dy.toFixed(1)}" r="3.6" fill="#FF6B00"/>
            <text x="${lx.toFixed(1)}" y="${(ly + 3).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="700" fill="#162B54">${esc(d.label)}</text>`;
        }).join('')}
      </svg>`;
  }

  function renderNotebookView() {
    const host = document.getElementById('notebookRoot');
    if (!host) return;
    const all = readNotebook();
    const dims = computeRadarDimensions();
    const weakest = dims.slice().sort((a, b) => a.score - b.score)[0];
    const weakSop = findSop(weakest.focusSopId);

    const filtered = all.filter(item => {
      if (nbFilterSubject !== '全部' && item.subject !== nbFilterSubject) return false;
      if (nbFilterStatus === 'review' && item.status === 'mastered') return false;
      if (nbFilterStatus === 'mastered' && item.status !== 'mastered') return false;
      if (nbFilterCause !== '全部' && item.cause !== nbFilterCause) return false;
      return true;
    });

    const pendingCount = all.filter(x => x.status !== 'mastered').length;
    const masteredCount = all.filter(x => x.status === 'mastered').length;

    // 错因分布统计
    const causeCounts = {};
    all.forEach(x => { causeCounts[x.cause || '掉进易错坑'] = (causeCounts[x.cause || '掉进易错坑'] || 0) + 1; });
    const causeEntries = Object.entries(causeCounts).sort((a, b) => b[1] - a[1]);

    const redrillHtml = nbRedrillState ? (() => {
      const cur = nbRedrillState.questions[nbRedrillState.idx];
      const q = cur.q;
      const hasPicked = typeof nbRedrillState.picked === 'number';
      const chosen = hasPicked ? q.options[nbRedrillState.picked] : null;
      return `
        <section class="nb-redrill-card" id="nbRedrillCard">
          <div class="nb-redrill-head">
            <div>
              <span class="vd-kicker">智能错题组卷再练 · 做对自动标为已攻克</span>
              <div class="nb-hm-title">错题专练第 ${nbRedrillState.idx + 1} / ${nbRedrillState.questions.length} 题</div>
            </div>
            <button type="button" class="nb-act-del" onclick="closeNotebookRedrill()">退出专练</button>
          </div>
          <div class="vd-q" style="margin:12px 0;">${renderMath(q.question)}</div>
          <div class="vd-opts">
            ${q.options.map((op, oi) => {
              let cls = 'vd-opt';
              if (hasPicked) {
                if (op.correct) cls += ' is-right';
                if (oi === nbRedrillState.picked && !op.correct) cls += ' is-wrong';
              }
              return `
                <button type="button" class="${cls}" ${hasPicked ? 'disabled' : ''} onclick="answerNotebookRedrill(${oi})">
                  <span class="vd-opt-key">${esc(op.key)}</span>
                  <span class="vd-opt-body">${renderMath('$' + op.latex + '$')}</span>
                </button>`;
            }).join('')}
          </div>
          ${hasPicked ? `
            <div class="vd-feedback ${chosen.correct ? 'is-ok' : 'is-err'}" style="margin-top:12px;">
              <div class="vd-fb-title">${chosen.correct ? '✓ 重刷通过！已自动从待重刷移至「已攻克」' : '✗ 还是有偏差，建议回看 SOP 再巩固'}</div>
              ${!chosen.correct && chosen.pitfall ? `<div class="vd-fb-pit"><b>踩坑点：</b>${renderMath(chosen.pitfall)}</div>` : ''}
              <div class="vd-fb-body">${renderMath(q.explanation)}</div>
              <div class="vd-fb-actions">
                <button type="button" class="vd-fb-btn is-primary" onclick="nextNotebookRedrill()">
                  ${nbRedrillState.idx < nbRedrillState.questions.length - 1 ? '下一道错题 →' : '完成本次专练 ✓'}
                </button>
                <button type="button" class="vd-fb-btn" onclick="solveFromSop('${esc(cur.sopId)}')">去听双师精讲 →</button>
              </div>
            </div>` : ''}
        </section>`;
    })() : '';

    host.innerHTML = `
      <div class="nb-wrap">
        <div class="nb-hero">
          <div class="nb-hero-left">
            <span class="nb-kicker">学情沉淀 · 错因归集 · 闭环再练</span>
            <h1 class="nb-h1" style="margin-bottom:16px;">我的考研数学错题本</h1>
            <div class="nb-stat-pills">
              <div class="nb-stat-pill"><b>${all.length}</b><span>累计收录</span></div>
              <div class="nb-stat-pill is-warn"><b>${pendingCount}</b><span>待重刷</span></div>
              <div class="nb-stat-pill is-ok"><b>${masteredCount}</b><span>已攻克</span></div>
            </div>
            <div class="nb-hero-actions">
              <button type="button" class="nb-btn-primary" onclick="startNotebookRedrill()">一键组卷再练 (${pendingCount}) →</button>
              <button type="button" class="nb-btn-ghost" onclick="printNotebookSheet()">${ICO.printer}<span>打印 A4 卷</span></button>
              <button type="button" class="nb-btn-ghost" onclick="exportNotebookMarkdown()">${ICO.download}<span>导出 MD</span></button>
              <button type="button" class="nb-btn-ghost" onclick="go('exam')">去刷真题模考 →</button>
            </div>
          </div>

          <div class="nb-radar-card">
            <div class="nb-radar-top">
              <span class="nb-radar-title">个人薄弱 SOP 六维雷达</span>
              <span class="nb-radar-hint">随刷题与模考实时更新</span>
            </div>
            ${renderRadarSvg(dims)}
            <div class="nb-weak-bar">
              <span>当前建议优先强化：<b>${esc(weakest.label)}</b>（${weakest.score}分）</span>
              ${weakSop ? `<button type="button" class="nb-weak-go" onclick="solveFromSop('${esc(weakSop.id)}')">练「${esc(weakSop.subcategory)}」→</button>` : ''}
            </div>
          </div>
        </div>

        ${redrillHtml}
        ${renderHeatmapSection()}

        ${causeEntries.length ? `
          <div class="nb-cause-bar">
            <span class="nb-cause-label">按错因筛选：</span>
            <button type="button" class="nb-chip ${nbFilterCause === '全部' ? 'on' : ''}" onclick="setNotebookFilter('cause', '全部')">全部错因</button>
            ${causeEntries.map(([c, cnt]) => `
              <button type="button" class="nb-chip ${nbFilterCause === c ? 'on' : ''}" onclick="setNotebookFilter('cause', '${esc(c)}')">${esc(c)} (${cnt})</button>`).join('')}
          </div>` : ''}

        <div class="nb-toolbar">
          <div class="nb-filter-group" role="group" aria-label="按学科筛选">
            ${['全部', '高数', '线性代数', '概率论'].map(sub => `
              <button type="button" class="nb-chip ${nbFilterSubject === sub ? 'on' : ''}"
                      onclick="setNotebookFilter('subject', '${sub}')">${sub}</button>`).join('')}
          </div>
          <div class="nb-filter-group" role="group" aria-label="按状态筛选">
            <button type="button" class="nb-chip ${nbFilterStatus === 'all' ? 'on' : ''}" onclick="setNotebookFilter('status', 'all')">全部状态</button>
            <button type="button" class="nb-chip ${nbFilterStatus === 'review' ? 'on' : ''}" onclick="setNotebookFilter('status', 'review')">待重刷 (${pendingCount})</button>
            <button type="button" class="nb-chip ${nbFilterStatus === 'mastered' ? 'on' : ''}" onclick="setNotebookFilter('status', 'mastered')">已攻克 (${masteredCount})</button>
          </div>
        </div>

        ${filtered.length ? `
          <div class="nb-list">
            ${filtered.map(item => `
              <article class="nb-item ${item.status === 'mastered' ? 'is-mastered' : ''}">
                <div class="nb-item-top">
                  <span class="nb-tag-sub">${esc(item.subject)}</span>
                  <span class="nb-tag-sop">${esc(item.subcategory)}</span>
                  <select class="nb-cause-select" aria-label="错因归类" onchange="updateNotebookCause('${esc(item.id)}', this.value)">
                    ${CAUSE_TAGS.map(c => `<option value="${esc(c)}" ${item.cause === c ? 'selected' : ''}>错因：${esc(c)}</option>`).join('')}
                  </select>
                  <span class="nb-item-date">${esc((item.updatedAt || '').slice(0, 10))}</span>
                </div>
                <div class="nb-item-q">${renderMath(item.question)}</div>
                <div class="nb-item-note-row">
                  <input type="text" class="nb-note-input" value="${esc(item.note || '')}"
                         placeholder="记一句复盘提醒（例如：分母是 x³，sin x 必须展到 3 阶）"
                         onchange="updateNotebookNote('${esc(item.id)}', this.value)" />
                </div>
                <div class="nb-item-actions">
                  ${item.sopId ? `<button type="button" class="nb-act-primary" onclick="solveFromSop('${esc(item.sopId)}')">回工作台重听讲解 →</button>` : ''}
                  <button type="button" class="nb-act-btn" onclick="toggleNotebookMastered('${esc(item.id)}')">
                    ${item.status === 'mastered' ? '↺ 标回待重刷' : '✓ 标记已攻克'}
                  </button>
                  <button type="button" class="nb-act-del" onclick="removeNotebookItem('${esc(item.id)}')">移除</button>
                </div>
              </article>`).join('')}
          </div>` : `
          <div class="nb-empty">
            <div class="nb-empty-ico">${ICO.book}</div>
            <div class="nb-empty-title">${all.length ? '当前筛选条件下没有错题' : '错题本还是空的'}</div>
            <p class="nb-empty-desc">在解题精讲页点击「收录错题本」，或在同源变式小测做错时一键加入，就会自动归档到这里。</p>
            <button type="button" class="nb-btn-primary" onclick="go('solver')">去刷一道母题试试 →</button>
          </div>`}
      </div>`;

    if (typeof fitFormulasSoon === 'function') fitFormulasSoon(host);
  }

  function setNotebookFilter(kind, val) {
    if (kind === 'subject') nbFilterSubject = val;
    if (kind === 'status') nbFilterStatus = val;
    if (kind === 'cause') nbFilterCause = val;
    renderNotebookView();
  }

  function updateNotebookCause(id, val) {
    const list = readNotebook();
    const it = list.find(x => x.id === id);
    if (!it) return;
    it.cause = val;
    it.updatedAt = new Date().toISOString();
    saveNotebook(list);
  }

  function updateNotebookNote(id, val) {
    const list = readNotebook();
    const it = list.find(x => x.id === id);
    if (!it) return;
    it.note = val;
    it.updatedAt = new Date().toISOString();
    saveNotebook(list);
  }

  function toggleNotebookMastered(id) {
    const list = readNotebook();
    const it = list.find(x => x.id === id);
    if (!it) return;
    it.status = it.status === 'mastered' ? 'review' : 'mastered';
    it.updatedAt = new Date().toISOString();
    saveNotebook(list);
    renderNotebookView();
  }

  function removeNotebookItem(id) {
    const list = readNotebook().filter(x => x.id !== id);
    saveNotebook(list);
    renderNotebookView();
  }

  function exportNotebookMarkdown() {
    const list = readNotebook();
    const lines = [
      '# 精题研习 · 考研数学错题本',
      '',
      `导出时间：${new Date().toLocaleString('zh-CN')} · 共 ${list.length} 题`,
      '',
    ];
    list.forEach((it, idx) => {
      lines.push(`## ${idx + 1}. [${it.subject} · ${it.subcategory}] ${it.status === 'mastered' ? '（已攻克）' : '（待重刷）'}`);
      lines.push(`- **题面**：${it.question}`);
      lines.push(`- **错因标签**：${it.cause}`);
      if (it.note) lines.push(`- **复盘笔记**：${it.note}`);
      lines.push('');
    });
    const blob = new Blob([lines.join('\n')], { type: 'text/markdown;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = '精题研习-考研数学错题本.md';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1500);
  }

  function printNotebookSheet() {
    window.print();
  }

  /* ── 3. 全局母题快搜面板（Ctrl+K / Cmd+K） ── */
  let qsIndex = 0;
  let qsMatches = [];

  function buildSearchCorpus() {
    const items = [];
    (window.SOP_LIBRARY || []).forEach(s => {
      items.push({
        kind: 'sop',
        badge: s.subject + ' · 母题 SOP',
        title: s.subcategory,
        sub: `${s.category} · ${(s.provenance && s.provenance.source) || ''}`,
        blob: [
          s.subject, s.category, s.subcategory, s.scope,
          s.provenance && s.provenance.source,
          (s.trigger && s.trigger.keywords || []).map(k => k.t + ' ' + (k.alt || []).join(' ')).join(' '),
          (s.pitfalls || []).join(' '),
        ].join(' ').toLowerCase(),
        action: () => { closeQuickSearch(); solveFromSop(s.id); },
      });
    });
    (window.CLASSIC_PROBLEMS || []).forEach(p => {
      items.push({
        kind: 'problem',
        badge: p.subject + ' · 经典题',
        title: p.question.replace(/\$/g, '').slice(0, 64),
        sub: `${p.subcategory} · 对照实测`,
        blob: [p.subject, p.subcategory, p.question, p.source].join(' ').toLowerCase(),
        action: () => { closeQuickSearch(); solveFromProblem(p.id); },
      });
    });
    (window.REAL_EXAMS || []).forEach(e => {
      items.push({
        kind: 'exam',
        badge: e.year,
        title: e.question.replace(/\$/g, '').slice(0, 64),
        sub: `${e.subject} · ${e.difficulty} · 历年真题`,
        blob: [e.year, e.subject, e.difficulty, e.question, (e.tags || []).join(' '), '真题', '模考'].join(' ').toLowerCase(),
        action: () => { closeQuickSearch(); go('exam'); },
      });
    });
    readNotebook().forEach(n => {
      items.push({
        kind: 'notebook',
        badge: '错题本 · ' + n.cause,
        title: n.question.replace(/\$/g, '').slice(0, 64),
        sub: `${n.subject} · ${n.subcategory}`,
        blob: [n.subject, n.subcategory, n.question, n.cause, n.note].join(' ').toLowerCase(),
        action: () => { closeQuickSearch(); go('notebook'); },
      });
    });
    return items;
  }

  function openQuickSearch() {
    const mask = document.getElementById('quickSearchMask');
    const inp = document.getElementById('quickSearchInput');
    if (!mask || !inp) return;
    mask.classList.add('open');
    inp.value = '';
    qsIndex = 0;
    renderQuickSearchResults('');
    setTimeout(() => inp.focus(), 30);
  }

  function closeQuickSearch() {
    const mask = document.getElementById('quickSearchMask');
    if (mask) mask.classList.remove('open');
  }

  function renderQuickSearchResults(query) {
    const box = document.getElementById('quickSearchList');
    if (!box) return;
    const corpus = buildSearchCorpus();
    const q = String(query || '').trim().toLowerCase();
    const tokens = q ? q.split(/\s+/).filter(Boolean) : [];
    qsMatches = tokens.length
      ? corpus.filter(item => tokens.every(tk => item.blob.includes(tk))).slice(0, 12)
      : corpus.slice(0, 8);
    qsIndex = Math.min(qsIndex, Math.max(0, qsMatches.length - 1));

    if (!qsMatches.length) {
      box.innerHTML = `<div class="qs-empty">没找到包含「${esc(query)}」的母题或错题，可以去拍照解题页直接输入由 SymPy 实时推演。</div>`;
      return;
    }

    box.innerHTML = qsMatches.map((m, idx) => `
      <button type="button" class="qs-item ${idx === qsIndex ? 'is-active' : ''}"
              onmouseenter="setQuickSearchIdx(${idx})"
              onclick="runQuickSearchIdx(${idx})">
        <span class="qs-badge qs-kind-${esc(m.kind)}">${esc(m.badge)}</span>
        <span class="qs-main">
          <span class="qs-title">${esc(m.title)}</span>
          <span class="qs-sub">${esc(m.sub)}</span>
        </span>
        <span class="qs-enter">↵</span>
      </button>`).join('');
  }

  function setQuickSearchIdx(idx) {
    qsIndex = idx;
    document.querySelectorAll('#quickSearchList .qs-item').forEach((el, i) => {
      el.classList.toggle('is-active', i === qsIndex);
    });
  }

  function runQuickSearchIdx(idx) {
    const item = qsMatches[idx];
    if (item && typeof item.action === 'function') item.action();
  }

  function handleQuickSearchKeydown(e) {
    const mask = document.getElementById('quickSearchMask');
    const isOpen = mask && mask.classList.contains('open');
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (isOpen) closeQuickSearch();
      else openQuickSearch();
      return;
    }
    if (!isOpen) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      closeQuickSearch();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (qsMatches.length) setQuickSearchIdx((qsIndex + 1) % qsMatches.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (qsMatches.length) setQuickSearchIdx((qsIndex - 1 + qsMatches.length) % qsMatches.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      runQuickSearchIdx(qsIndex);
    }
  }

  document.addEventListener('keydown', handleQuickSearchKeydown);
  document.addEventListener('DOMContentLoaded', updateNotebookNavBadge);

  function getStudyOverview() {
    const nb = readNotebook();
    const mastery = computeSopMasteryList();
    const masteredSops = mastery.filter(m => m.level === 'lv3').length;
    const touchedSops = mastery.filter(m => m.level !== 'lv0').length;
    return {
      notebookTotal: nb.length,
      notebookPending: nb.filter(x => x.status !== 'mastered').length,
      masteredSops,
      touchedSops,
      totalSops: mastery.length || 11,
    };
  }

  /* ── 暴露全局接口 ── */
  window.renderVariantDrillInto = renderVariantDrillInto;
  window.answerVariant = answerVariant;
  window.saveVariantToNotebook = saveVariantToNotebook;
  window.renderNotebookActionBtn = renderNotebookActionBtn;
  window.toggleQuickNotebook = toggleQuickNotebook;
  window.upsertNotebookItem = upsertNotebookItem;
  window.recordVariantAttempt = recordVariantAttempt;
  window.getStudyOverview = getStudyOverview;
  window.renderNotebookView = renderNotebookView;
  window.setNotebookFilter = setNotebookFilter;
  window.updateNotebookCause = updateNotebookCause;
  window.updateNotebookNote = updateNotebookNote;
  window.toggleNotebookMastered = toggleNotebookMastered;
  window.removeNotebookItem = removeNotebookItem;
  window.exportNotebookMarkdown = exportNotebookMarkdown;
  window.printNotebookSheet = printNotebookSheet;
  window.startNotebookRedrill = startNotebookRedrill;
  window.answerNotebookRedrill = answerNotebookRedrill;
  window.nextNotebookRedrill = nextNotebookRedrill;
  window.closeNotebookRedrill = closeNotebookRedrill;
  window.recordStudyTouch = recordStudyTouch;
  window.updateNotebookNavBadge = updateNotebookNavBadge;
  window.openQuickSearch = openQuickSearch;
  window.closeQuickSearch = closeQuickSearch;
  window.renderQuickSearchResults = renderQuickSearchResults;
  window.setQuickSearchIdx = setQuickSearchIdx;
  window.runQuickSearchIdx = runQuickSearchIdx;
})();
