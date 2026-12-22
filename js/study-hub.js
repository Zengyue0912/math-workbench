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

  function recordVariantAttempt(sopId, isCorrect, retry = false, cause = '') {
    if (!sopId) return;
    const stats = readStats();
    const cur = stats[sopId] || { visits: 1, right: 0, wrong: 0, lastAt: '' };
    if (retry) {
      cur.retries = (cur.retries || 0) + 1;
      if (isCorrect) cur.passed = (cur.passed || 0) + 1;
    }
    if (!isCorrect && cause) cur.lastCause = cause;
    cur.lastAttempt = new Date().toISOString();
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
      variantId: variantId || '',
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
    const safeQ = encodeURIComponent(question || '').replace(/'/g, '%27');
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
      showToast(res.added ? '已收录到「我的错题本」，可在顶栏随时复盘。' : '该题已在错题本中，已置为待复习。');
    }
  }

  /* ── 1. 同源母题变式检测区 ── */
  function renderVariantDrillInto(hostId, sopId, parentQuestion) {
    const host = document.getElementById(hostId);
    const variants = (window.SOP_VARIANTS && window.SOP_VARIANTS[sopId]) || [];
    if (!host || !variants.length) return;

    host.innerHTML = `
      <section class="vd-card" id="vdSection" aria-label="同类变式练习">
        <div class="vd-head">
          <div>
            <div class="vd-kicker">随堂练习</div>
            <div class="vd-title">同类变式练习（${variants.length} 题）</div>
          </div>
          <span class="vd-sub">答错后可查看解析并收录错题</span>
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
      b.disabled = true;
      b.classList.remove('is-selected', 'is-right', 'is-wrong');
      if (v.options[i].correct) b.classList.add('is-right');
    });
    if (btnEl) {
      btnEl.classList.add('is-selected', chosen.correct ? 'is-right' : 'is-wrong');
    }

    recordVariantAttempt(sopId, !!chosen.correct, false, chosen.causeTag);
    fb.style.display = 'block';

    if (chosen.correct) {
      fb.className = 'vd-feedback is-ok';
      fb.innerHTML = `
        <div class="vd-fb-title">✓ 回答正确！这道同源变式已稳稳拿下</div>
        <div class="vd-fb-body">${renderMath(v.explanation)}</div>`;
    } else {
      const safeQ = encodeURIComponent(v.question).replace(/'/g, '%27');
      const safeNote = encodeURIComponent(chosen.pitfall || v.explanation).replace(/'/g, '%27');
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

  const studyLevels = ['尚未练习','需要复习','正在巩固','基本掌握','多次正确'];

  function computeSopMasteryList() {
    const stats = readStats();
    const notebook = readNotebook();
    return (window.SOP_LIBRARY || []).map(sop => {
      const st = stats[sop.id] || {};
      const right = st.right || 0, wrong = st.wrong || 0;
      const attempts = right + wrong;
      const entries = notebook.filter(x => x.sopId === sop.id);
      const pending = entries.find(x => x.status !== 'mastered');
      let state = 0;
      if (pending || wrong > right) state = 1;
      else if (attempts) {
        if (right >= 3 && right / attempts >= .8) state = 4;
        else if (right >= 2 && right / attempts >= .65) state = 3;
        else state = 2;
      }
      return {sop,st,state,right,wrong,attempts,entry:pending || entries[0]};
    });
  }

  function renderHeatmapSection(items) {
    const order = typeof SUBJECTS === 'undefined' ? [] : SUBJECTS.find(s=>s.name==='高数')?.categories || [];
    const groups = new Map(order.map(category => [category.name, []]));
    for (const item of items) {
      const label = item.sop.subject === '高数' ? item.sop.category : item.sop.subject;
      if (!groups.has(label)) groups.set(label, []);
      groups.get(label).push(item);
    }
    for (const [name,group] of groups) {
      if (!group.length) groups.delete(name);
      const chapter = order.find(c=>c.name===name);
      if (chapter) group.sort((a,b)=>chapter.subs.indexOf(a.sop.subcategory)-chapter.subs.indexOf(b.sop.subcategory));
    }
    const totals = items.reduce((r,it) => {
      r.right += it.right;
      r.attempts += it.attempts;
      r.passed += it.st.passed || 0;
      r.retries += it.st.retries || 0;
      return r;
    }, {right:0,attempts:0,passed:0,retries:0});
    const studied = items.filter(x=>x.attempts).length;
    return `<section class="knowledge-sheet">
      <div class="sheet-heading"><h2>知识掌握情况</h2>
        <span class="matrix-count"><progress aria-label="知识点练习进度" value="${studied}" max="${items.length}"></progress>已练 ${studied} / ${items.length} 个知识点</span>
      </div>
      ${totals.attempts ? `<p>已作答 ${totals.attempts} 次　·　正确 ${totals.right} 次　·　正确率 ${Math.round(100*totals.right/totals.attempts)}%${totals.retries ? `　·　重练通过率 ${Math.round(100*totals.passed/totals.retries)}%（${totals.passed}/${totals.retries}）` : ''}</p>` :
        '<p>完成练习后，这里会显示你的作答次数和正确率。</p>'}
      <div class="matrix-legend">${studyLevels.map((label,i)=>`<span><i class="level-${i}"></i>${label}</span>`).join('')}</div>
      <div class="matrix-layout"><div>
      ${[...groups].map(([name,group])=> {
        const tried = group.reduce((n,x)=>n+x.attempts,0);
        const correct = group.reduce((n,x)=>n+x.right,0);
        return `<div class="matrix-line">
          <span class="matrix-title">${esc(name)}<small>${tried ? Math.round(correct*100/tried)+'%' : '—'}</small>${tried ? `<progress value="${correct}" max="${tried}" aria-label="${esc(name)}作答正确率"></progress>` : ''}</span>
          <div class="matrix-dots">${group.map(item=>`<button type="button" class="matrix-point level-${item.state}" data-point="${items.indexOf(item)}" aria-label="${esc(item.sop.subcategory)} · ${studyLevels[item.state]}" aria-pressed="false"></button>`).join('')}</div>
        </div>`;
      }).join('')}
      </div><aside id="pointInfo" aria-live="polite"></aside></div>
      <details class="level-help"><summary>如何计算掌握情况？</summary>各章百分比为实际作答正确率。待复习或错误多于正确时显示“需要复习”。其余已练项目中，答对至少 3 次且正确率达 80% 显示“多次正确”，答对至少 2 次且正确率达 65% 显示“基本掌握”，其余显示“正在巩固”。重练通过率从本版开始记录。</details>
    </section>`;
  }

  function bindMatrix(host,items) {
    const buttons = [...host.querySelectorAll('.matrix-point')];
    const info = host.querySelector('#pointInfo');
    let current;
    let pinned = false;
    function inspect(button) {
      if (!button || current === button) return;
      current?.setAttribute('aria-pressed','false');
      current = button;
      button.setAttribute('aria-pressed','true');
      const item = items[Number(button.dataset.point)];
      const {sop,st,entry,attempts,right,wrong,state} = item;
      const at = st.lastAttempt || st.lastAt;
      const cause = entry?.cause || st.lastCause;
      const exam = (window.REAL_EXAMS || []).find(q => q.sopId === sop.id);
      const savedQuestion = entry && resolvePractice(entry);
      info.innerHTML = `<small>${esc(sop.subject)}　/　${studyLevels[state]}</small>
        <h3>${esc(sop.subcategory)}</h3>
        <p>${attempts ? `作答 ${attempts} 次　·　错误 ${wrong} 次<br>正确率 ${Math.round(right*100/attempts)}%` : '暂无作答记录'}</p>
        ${at ? `<p>${st.lastAttempt ? '最近练习' : '最近学习'}　${esc(at.slice(0,10))}</p>` : ''}
        ${cause ? `<p>错因　${esc(cause)}</p>` : ''}
        ${savedQuestion || exam ? `<button class="desk-main">${savedQuestion ? '重新练习' : '练一道真题'}</button>` : ''}
        <button class="desk-link">查看讲解 →</button>`;
      info.querySelector('.desk-link').onclick = () => solveFromSop(sop.id);
      const retry = info.querySelector('.desk-main');
      if (retry) retry.onclick = () => savedQuestion ? startNotebookRedrill(entry.id) : window.openExamPractice(exam.id);
    }
    buttons.forEach((button,index)=>{
      button.tabIndex = index ? -1 : 0;
      button.onkeydown = event => {
        const delta = {ArrowLeft:-1,ArrowUp:-1,ArrowRight:1,ArrowDown:1}[event.key];
        if (!delta) return;
        event.preventDefault();
        buttons[index+delta]?.focus();
      };
      button.onclick = () => {
        pinned = true;
        inspect(button);
        if (matchMedia('(max-width: 900px)').matches) info.scrollIntoView({block:'nearest'});
      };
      button.onpointerenter = event => { if (!pinned && event.pointerType === 'mouse') inspect(button); };
      button.onfocus = () => {
        if (current) current.tabIndex = -1;
        buttons.find(b=>b.tabIndex === 0)?.setAttribute('tabindex','-1');
        button.tabIndex = 0;
        inspect(button);
      };
    });
    host.querySelector('.matrix-layout').onpointerleave = () => { pinned = false; };
    inspect(buttons.find(b=>b.classList.contains('level-1')) || buttons[0]);
  }

  function resolvePractice(item) {
    const id = item.variantId || (item.id.startsWith('var:') ? item.id.slice(4) : '');
    const variants = window.SOP_VARIANTS?.[item.sopId] || [];
    const exams = (window.REAL_EXAMS || []).filter(x=>x.sopId===item.sopId);
    return [...variants,...exams].find(q => id ? q.id === id : q.question === item.question);
  }

  function startNotebookRedrill(id) {
    const questions = [];
    for (const item of readNotebook()) {
      if (id ? item.id !== id : item.status === 'mastered') continue;
      const q = resolvePractice(item);
      if (q) questions.push({nbId:item.id,sopId:item.sopId,q});
    }
    if (!questions.length) return;
    nbRedrillState = {questions,idx:0,picked:null,solved:0};
    renderNotebookView();
  }

  function answerNotebookRedrill(optIdx) {
    if (!nbRedrillState) return;
    const cur = nbRedrillState.questions[nbRedrillState.idx];
    const opt = cur.q.options[optIdx];
    nbRedrillState.picked = optIdx;
    const ok = !!(opt && opt.correct);
    recordVariantAttempt(cur.sopId, ok, true, opt?.causeTag);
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

  function renderNotebookView() {
    const host = document.getElementById('notebookRoot');
    if (!host) return;
    const all = readNotebook();
    const items = computeSopMasteryList();
    const now = new Date();
    const weekStart = new Date(now.getFullYear(),now.getMonth(),now.getDate() - (now.getDay()+6)%7);
    const weekCount = all.filter(x=>new Date(x.createdAt) >= weekStart).length;
    const practiceCount = all.filter(x=>x.status !== 'mastered' && resolvePractice(x)).length;
    all.sort((a,b)=>Number(a.status === 'mastered') - Number(b.status === 'mastered')
      || String(b.updatedAt).localeCompare(String(a.updatedAt)));
    if (!all.some(x=>x.cause === nbFilterCause)) nbFilterCause = '全部';
    if (!all.length) {
      nbFilterStatus = 'all';
      nbFilterSubject = '全部';
    }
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
              <span class="vd-kicker">答对后自动标为已掌握</span>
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
              <div class="vd-fb-title">${chosen.correct ? '✓ 重刷通过！已自动从待复习移至「已掌握」' : '请核对下方解析'}</div>
              ${!chosen.correct && chosen.pitfall ? `<div class="vd-fb-pit"><b>踩坑点：</b>${renderMath(chosen.pitfall)}</div>` : ''}
              <div class="vd-fb-body">${renderMath(q.explanation)}</div>
              <div class="vd-fb-actions">
                <button type="button" class="vd-fb-btn is-primary" onclick="nextNotebookRedrill()">
                  ${nbRedrillState.idx < nbRedrillState.questions.length - 1 ? '下一道错题 →' : '完成本次专练 ✓'}
                </button>
                <button type="button" class="vd-fb-btn" onclick="solveFromSop('${esc(cur.sopId)}')">查看讲解 →</button>
              </div>
            </div>` : ''}
        </section>`;
    })() : '';

    host.innerHTML = `
      <div class="nb-wrap">
        <header class="desk-head">
          <div>
            <h1 class="study-title">错题<em>本</em><i lang="en">Review</i></h1>
            <div class="review-stats">
              <button aria-pressed="${nbFilterStatus === 'review'}" onclick="setNotebookFilter('quick','review')"><b>${pendingCount}</b>待复习</button>
              <button aria-pressed="${nbFilterStatus === 'mastered'}" onclick="setNotebookFilter('quick','mastered')"><b>${masteredCount}</b>已掌握</button>
              <span><b>${weekCount}</b>本周新增</span>
            </div>
          </div>
          <div class="review-actions">
            ${all.length ? `<button class="desk-link" onclick="printNotebookSheet()">${ICO.printer} 打印</button>
              <button class="desk-link" onclick="exportNotebookMarkdown()">${ICO.download} 导出</button>` : ''}
            ${practiceCount ? `<button class="desk-main" onclick="startNotebookRedrill()">开始复习 · ${practiceCount} 题 →</button>` :
              `<button class="desk-main" onclick="go('exam')">${items.some(x=>x.attempts) ? '继续练习' : '去做真题'} →</button>`}
          </div>
        </header>
        ${redrillHtml}
        <section class="review-stack">
        <div class="sheet-heading"><h2>错题记录${all.length ? ` <small aria-live="polite">${filtered.length} 题</small>` : ''}</h2><button class="desk-link" onclick="document.querySelector('.knowledge-sheet').scrollIntoView()">查看知识矩阵 ↓</button></div>
        ${pendingCount > practiceCount ? `<p class="desk-muted">其中 ${pendingCount-practiceCount} 道自选题，可回看讲解并手动标记掌握。</p>` : ''}
        ${all.length ? `
        ${causeEntries.length ? `
          <div class="nb-cause-bar">
            <span class="nb-cause-label">按错因筛选：</span>
            <button type="button" class="nb-chip ${nbFilterCause === '全部' ? 'on' : ''}" onclick="setNotebookFilter('cause', '全部')">全部错因</button>
            ${causeEntries.map(([c, cnt]) => `
              <button type="button" class="nb-chip ${nbFilterCause === c ? 'on' : ''}" data-cause="${esc(c)}" onclick="setNotebookFilter('cause', this.dataset.cause)">${esc(c)} (${cnt})</button>`).join('')}
          </div>` : ''}

        <div class="nb-toolbar">
          <div class="nb-filter-group" role="group" aria-label="按学科筛选">
            ${['全部', '高数', '线性代数', '概率论'].map(sub => `
              <button type="button" class="nb-chip ${nbFilterSubject === sub ? 'on' : ''}"
                      onclick="setNotebookFilter('subject', '${sub}')">${sub}</button>`).join('')}
          </div>
          <div class="nb-filter-group" role="group" aria-label="按状态筛选">
            <button type="button" class="nb-chip ${nbFilterStatus === 'all' ? 'on' : ''}" onclick="setNotebookFilter('status', 'all')">全部状态</button>
            <button type="button" class="nb-chip ${nbFilterStatus === 'review' ? 'on' : ''}" onclick="setNotebookFilter('status', 'review')">待复习 (${pendingCount})</button>
            <button type="button" class="nb-chip ${nbFilterStatus === 'mastered' ? 'on' : ''}" onclick="setNotebookFilter('status', 'mastered')">已掌握 (${masteredCount})</button>
          </div>
        </div>

        ` : ''}
        ${filtered.length ? `
          <div class="nb-list">
            ${filtered.map(item => `
              <article class="nb-item ${item.status === 'mastered' ? 'is-mastered' : ''}">
                <div class="nb-item-top">
                  <span class="nb-tag-sub">${esc(item.subject)}</span>
                  <span class="nb-tag-sop">${esc(item.subcategory)}</span>
                  <select class="nb-cause-select" aria-label="错因归类" data-item="${esc(item.id)}" onchange="updateNotebookCause(this.dataset.item, this.value)">
                    ${[...new Set([item.cause,...CAUSE_TAGS])].filter(Boolean).map(c => `<option value="${esc(c)}" ${item.cause === c ? 'selected' : ''}>错因：${esc(c)}</option>`).join('')}
                  </select>
                  <span class="entry-status">${item.status === 'mastered' ? '✓ 已掌握' : '待复习'}</span>
                  <span class="nb-item-date">${esc((item.updatedAt || '').slice(0, 10))}</span>
                </div>
                <div class="nb-item-q">${renderMath(item.question)}</div>
                <div class="nb-item-note-row">
                  <details class="review-note">
                    <summary>复盘笔记</summary>
                    <textarea class="nb-note-input" rows="3" aria-label="复盘笔记"
                              placeholder="记一句下次做题时要注意的地方"
                              data-item="${esc(item.id)}">${esc(item.note || '')}</textarea>
                  </details>
                  <div class="note-preview">${renderMath(item.note || '')}</div>
                </div>
                <div class="nb-item-actions">
                  ${resolvePractice(item) ? `<button class="desk-main" data-retry="${esc(item.id)}" onclick="startNotebookRedrill(this.dataset.retry)">重新练习</button>` : ''}
                  ${item.sopId ? `<button type="button" class="nb-act-primary" onclick="solveFromSop('${esc(item.sopId)}')">回看讲解 →</button>` : ''}
                  <button type="button" class="nb-act-btn" data-item="${esc(item.id)}" onclick="toggleNotebookMastered(this.dataset.item)">
                    ${item.status === 'mastered' ? '↺ 标回待复习' : '✓ 标记已掌握'}
                  </button>
                  <button type="button" class="nb-act-del" data-item="${esc(item.id)}" onclick="removeNotebookItem(this.dataset.item)">移除</button>
                </div>
              </article>`).join('')}
          </div>` : `
          <div class="nb-empty">
            <div class="empty-notes" aria-hidden="true">
              <svg viewBox="0 0 118 88" width="118" height="88" fill="none" stroke-linecap="round" stroke-linejoin="round">
                <g transform="rotate(-8 58 44)">
                  <rect x="24" y="10" width="65" height="74" rx="4" fill="#f5ce4c" stroke="#b6942b"/>
                  <path d="M85 21h11v12H85" fill="#d65b48"/>
                  <path d="M85 37h11v12H85" fill="#5373ca"/>
                  <rect x="24" y="6" width="63" height="74" rx="4" fill="#fffef9" stroke="#bcb6a6"/>
                  <path d="M35 7v72" stroke="#e0ac9b"/>
                  <path d="M19 16h9m-9 13h9m-9 13h9m-9 13h9m-9 13h9" stroke="#353c39" stroke-width="3"/>
                  <path d="M41 19h36M41 32h36M41 45h36M41 58h36M41 71h36" stroke="#d3dce0"/>
                  <path d="M45 42q6 3 11 13 6-14 23-29" stroke="#cf3b2a" stroke-width="4"/>
                </g>
                <path d="M99 16l6-9m-3 16 10-2" stroke="#2447c9" stroke-width="2.5"/>
              </svg>
            </div>
            <div><div class="nb-empty-title">${all.length ? '当前筛选下没有错题' : '还没有收录错题'}</div>
            <p class="nb-empty-desc">${all.length ? '切换筛选条件，查看其他题目。' : '在讲解、练习或模考报告中收录错题，就能在这里复习。'}</p>
            ${all.length ? `<button class="desk-link" onclick="setNotebookFilter('quick','all')">清除筛选</button>` : ''}
            </div>
          </div>`}
        </section>
        ${renderHeatmapSection(items)}
      </div>`;
    host.querySelectorAll('.review-note').forEach(note => {
      const field = note.querySelector('textarea');
      const preview = note.nextElementSibling;
      note.ontoggle = () => {
        if (note.open) field.focus({ preventScroll: true });
        else fitFormulasSoon(preview);
      };
      field.onchange = () => {
        updateNotebookNote(field.dataset.item, field.value);
        preview.innerHTML = renderMath(field.value);
      };
    });
    bindMatrix(host, items);
    host.querySelector('#nbRedrillCard')?.scrollIntoView({block:'nearest'});
    if (typeof fitFormulasSoon === 'function') fitFormulasSoon(host);
  }

  function setNotebookFilter(kind, val) {
    if (kind === 'quick') {
      nbFilterSubject = '全部';
      nbFilterCause = '全部';
      nbFilterStatus = nbFilterStatus === val ? 'all' : val;
    }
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
    renderNotebookView();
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
      lines.push(`## ${idx + 1}. [${it.subject} · ${it.subcategory}] ${it.status === 'mastered' ? '（已掌握）' : '（待复习）'}`);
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
      ? corpus
          .filter(item => tokens.every(tk => item.blob.includes(tk)))
          .sort((a, b) => {
            const aTitle = tokens.every(tk => (a.title || '').toLowerCase().includes(tk)) ? 2 : (tokens.some(tk => (a.title || '').toLowerCase().includes(tk)) ? 1 : 0);
            const bTitle = tokens.every(tk => (b.title || '').toLowerCase().includes(tk)) ? 2 : (tokens.some(tk => (b.title || '').toLowerCase().includes(tk)) ? 1 : 0);
            return bTitle - aTitle;
          })
          .slice(0, 12)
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
    const masteredSops = mastery.filter(m => m.state >= 3).length;
    const touchedSops = mastery.filter(m => m.state || m.st.visits).length;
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
