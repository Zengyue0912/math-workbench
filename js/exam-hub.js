/**
 * 精题研习 · 历年真题精刷 & 限时微模考引擎
 *
 * 两大模式：
 *   1. 单题精刷模式（按学科 / 难度筛选，即时判分 + 错因定位 + 一键跳转 SOP 双师讲解）
 *   2. 限时微模考模式（深蓝吸顶倒计时、答题卡网格、交卷成绩诊断、一键批量归集错题本）
 */
(function () {
  const HISTORY_KEY = 'jtyx_exam_history_v1';

  let examMode = 'browse'; // 'browse' | 'mock' | 'report'
  let filterSubj = '全部学科';
  let filterPaper = '全部';
  let openExam = '';
  let filterDiff = '全部难度';
  const drillAnswers = {}; // 单题精刷已作答记录 { [examId]: optIdx }

  // 模考运行状态
  let mockState = null;
  let mockTimer = null;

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

  function readHistory() {
    try {
      const raw = localStorage.getItem(HISTORY_KEY);
      const arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch (_) { return []; }
  }

  function saveHistory(list) {
    try { localStorage.setItem(HISTORY_KEY, JSON.stringify(list.slice(0, 12))); } catch (_) {}
  }

  function getExamList() {
    return Array.isArray(window.REAL_EXAMS) ? window.REAL_EXAMS : [];
  }

  function getPaperList() {
    return Array.isArray(window.EXAM_PAPERS) ? window.EXAM_PAPERS : [];
  }

  function fmtTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
  }

  function stopMockTimer() {
    if (mockTimer) {
      clearInterval(mockTimer);
      mockTimer = null;
    }
  }

  const ICO = {
    clock: '<svg class="ui-ico" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
    award: '<svg class="ui-ico" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></svg>',
    play: '<svg class="ui-ico" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"/></svg>',
    check: '<svg class="ui-ico" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>',
    book: '<svg class="ui-ico" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
    star: '<svg class="ui-ico" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
  };

  /* ── 入口渲染 ── */
  function renderExamView() {
    const host = document.getElementById('examRoot');
    if (!host) return;
    if (examMode === 'mock' && mockState) {
      renderMockStage(host);
    } else if (examMode === 'report' && mockState) {
      renderMockReport(host);
    } else {
      examMode = 'browse';
      stopMockTimer();
      renderBrowseStage(host);
    }
    if (typeof fitFormulasSoon === 'function') fitFormulasSoon(host);
  }

  /* ── 模式 1：真题库浏览 & 模考发起大厅 ── */
  function renderBrowseStage(host) {
    const list = getExamList();
    const papers = getPaperList();
    const history = readHistory();
    const filtered = list.filter(item => {
      if (filterPaper !== '全部' && !item.year.includes(filterPaper)) return false;
      if (filterSubj !== '全部学科' && item.subject !== filterSubj) return false;
      if (filterDiff !== '全部难度' && item.difficulty !== filterDiff) return false;
      return true;
    });

    const latestRec = history[0];

    host.innerHTML = `
      <div class="ex-wrap">
        <header class="desk-head">
          <div><h1 class="study-title">真题<em>模考</em><i lang="en">Exam</i></h1>
            <p>${list.length} 道精选真题　·　${papers.length} 套限时训练卷</p>
          </div>
          ${latestRec ? `<span class="recent-grade">上次模考 <b>${latestRec.score}</b> / ${latestRec.totalScore} 分</span>` : ''}
        </header>
        <section class="paper-pair" aria-label="限时模考">
          ${papers.map((p,i)=>`<article>
            <span class="paper-cover" aria-hidden="true"><b>${String.fromCharCode(65 + i)}</b>
              <svg width="48" height="19" viewBox="0 0 48 19" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.6">
                <path d="M1 3h27M1 9h23M1 15h14" opacity=".42"/>
                <path d="M29 9l5 6L46 2" stroke-width="2.8"/>
              </svg>
            </span>
            <div><h2>${esc(['高频专项卷','综合训练卷'][i] || p.title)}</h2>
              <p>${ICO.clock} ${p.durationMin} 分钟　·　${p.questionIds.length} 题</p>
            </div>
            <button type="button" class="desk-main" onclick="startMockExam('${esc(p.id)}')">开始模考 →</button>
          </article>`).join('')}
        </section>

        ${history.length ? `
          <div class="ex-history-bar">
            <span class="ex-hist-label">${ICO.award}<span>近期模考记录：</span></span>
            <div class="ex-hist-chips">
              ${history.slice(0, 4).map(h => `
                <span class="ex-hist-chip">
                  <b>${esc(h.paperTitle.split('·')[1] || h.paperTitle)}</b>
                  <em>${h.score}/${h.totalScore} 分</em>
                  <i>用时 ${fmtTime(h.usedSec)}</i>
                </span>`).join('')}
            </div>
          </div>` : ''}

        <div class="ex-sec-head">
          <div>
            <h2 class="ex-sec-title">单题练习 <small aria-live="polite">${filtered.length} 题</small></h2>
          </div>
          <div class="ex-filters">
            <select aria-label="选择卷别" onchange="setExamFilter('paper',this.value)">
              ${['全部','数一','数二','数三'].map((v,i)=>`<option value="${v}" ${filterPaper === v ? 'selected' : ''}>${['全部卷别','数学一','数学二','数学三'][i]}</option>`).join('')}
            </select>
            <div class="ex-filter-group">
              ${['全部学科', '高数', '线性代数', '概率论'].map(s => `
                <button type="button" aria-pressed="${filterSubj === s}" class="nb-chip ${filterSubj === s ? 'on' : ''}" onclick="setExamFilter('subject', '${s}')">${s}</button>`).join('')}
            </div>
            <div class="ex-filter-group">
              ${['全部难度', '基础', '中档', '压轴'].map(d => `
                <button type="button" aria-pressed="${filterDiff === d}" class="nb-chip ${filterDiff === d ? 'on' : ''}" onclick="setExamFilter('diff', '${d}')">${d}</button>`).join('')}
            </div>
          </div>
        </div>

        <div class="ex-grid">
          ${filtered.length ? filtered.map(q => renderSingleExamCard(q)).join('') : '<div class="filter-empty">没有符合条件的题目。<button type="button" class="desk-link" onclick="setExamFilter(\'reset\')">清除筛选</button></div>'}
        </div>
      </div>`;
  }

  function renderSingleExamCard(q) {
    const picked = drillAnswers[q.id];
    const hasPicked = typeof picked === 'number';
    const chosenOpt = hasPicked ? q.options[picked] : null;
    const correctOpt = q.options.find(o => o.correct);

    return `
      <article class="ex-card" id="exCard-${esc(q.id)}">
        <div class="ex-card-top">
          <span class="ex-year">${esc(q.year)}</span>
          <span class="ex-subj">${esc(q.subject)}</span>
          ${hasPicked ? `<span class="drill-state ${chosenOpt.correct ? 'correct' : ''}">${chosenOpt.correct ? '✓ 答对' : '待订正'}</span>` : ''}
          <span class="ex-diff is-${q.difficulty === '压轴' ? 'hard' : (q.difficulty === '中档' ? 'mid' : 'easy')}">${esc(q.difficulty)}</span>
        </div>
        <div class="ex-q">${renderMath(q.question)}</div>
        <div class="drill-tools">
          <span>${(q.tags || []).map(t => esc(t).replace(/\^([^\s·]+)/g, '<sup>$1</sup>')).join('　·　')}</span>
          <button class="drill-toggle" aria-expanded="${openExam===q.id}" aria-controls="drill-${esc(q.id)}" onclick="toggleSingleExam('${esc(q.id)}')">${openExam===q.id ? '收起' : hasPicked ? '查看作答' : '开始作答 →'}</button>
        </div>
        <section class="drill-paper" id="drill-${esc(q.id)}" ${openExam===q.id ? '' : 'hidden'}>
        <div class="ex-opts">
          ${q.options.map((op, oi) => {
            let cls = 'ex-opt';
            if (hasPicked) {
              if (op.correct) cls += ' is-right';
              if (oi === picked && !op.correct) cls += ' is-wrong';
              if (oi === picked) cls += ' is-selected';
            }
            return `
              <button type="button" class="${cls}" ${hasPicked ? 'disabled' : ''} onclick="answerSingleExam('${esc(q.id)}', ${oi})">
                <span class="ex-opt-key">${esc(op.key)}</span>
                <span class="ex-opt-body">${renderMath('$' + op.latex + '$')}</span>
              </button>`;
          }).join('')}
        </div>
        ${hasPicked ? `
          <div class="ex-fb ${chosenOpt.correct ? 'is-ok' : 'is-err'}">
            <div class="ex-fb-head">
              ${chosenOpt.correct
                ? `<span>✓ 回答正确</span>`
                : `<span>✗ 答案应为 ${esc(correctOpt ? correctOpt.key : '')}</span><span class="ex-cause-pill">错因：${esc(chosenOpt.causeTag || '掉进易错坑')}</span>`}
            </div>
            ${!chosenOpt.correct && chosenOpt.pitfall ? `<div class="ex-fb-pit"><b>错因分析：</b>${renderMath(chosenOpt.pitfall)}</div>` : ''}
            <div class="ex-fb-exp"><b>标准解析：</b>${renderMath(q.explanation)}</div>
            <div class="ex-fb-actions">
              <button type="button" class="ex-act-primary" onclick="jumpToSopStep('${esc(q.sopId)}', ${typeof q.relatedStepIdx === 'number' ? q.relatedStepIdx : 0})">
                ${ICO.book}<span>查看母题讲解 →</span>
              </button>
              ${!chosenOpt.correct ? `
                <button type="button" class="ex-act-ghost" onclick="saveExamToNotebook('${esc(q.id)}', '${esc(chosenOpt.causeTag || '掉进易错坑')}', this)">
                  ${ICO.star}<span>记入错题本</span>
                </button>` : ''}
            </div>
          </div>` : `
          <div class="ex-card-foot">
            <button type="button" class="ex-link-sop" onclick="jumpToSopStep('${esc(q.sopId)}', ${typeof q.relatedStepIdx === 'number' ? q.relatedStepIdx : 0})">查看母题讲解 →</button>
          </div>`}
        ${hasPicked ? `<button class="drill-reset" onclick="resetSingleExam('${esc(q.id)}')">再练一次</button>` : ''}
        </section>
      </article>`;
  }

  window.openExamPractice = function(id) {
    if (examMode === 'mock') {
      go('exam');
      return;
    }
    filterPaper = '全部';
    filterSubj = '全部学科';
    filterDiff = '全部难度';
    examMode = 'browse';
    openExam = '';
    delete drillAnswers[id];
    go('exam');
    window.toggleSingleExam(id);
  };

  window.toggleSingleExam = function(id) {
    const old = document.getElementById('exCard-' + openExam);
    if (old) {
      old.querySelector('.drill-paper').hidden = true;
      old.querySelector('.drill-toggle').setAttribute('aria-expanded','false');
      old.querySelector('.drill-toggle').textContent = typeof drillAnswers[openExam] === 'number' ? '查看作答' : '开始作答 →';
    }
    openExam = openExam === id ? '' : id;
    if (!openExam) return;
    const card = document.getElementById('exCard-' + id);
    card.querySelector('.drill-paper').hidden = false;
    const toggle = card.querySelector('.drill-toggle');
    toggle.setAttribute('aria-expanded','true');
    toggle.textContent = '收起';
    if (typeof fitFormulasSoon === 'function') fitFormulasSoon(card);
    card.scrollIntoView({block:'nearest'});
  };

  window.resetSingleExam = function(id) {
    delete drillAnswers[id];
    const card = document.getElementById('exCard-' + id);
    card.outerHTML = renderSingleExamCard(getExamList().find(q=>q.id===id));
    const next = document.getElementById('exCard-' + id);
    if (typeof fitFormulasSoon === 'function') fitFormulasSoon(next);
    next.querySelector('.ex-opt').focus();
  };

  function setExamFilter(kind, val) {
    openExam = '';
    if (kind === 'reset') {
      filterPaper = '全部';
      filterSubj = '全部学科';
      filterDiff = '全部难度';
    }
    if (kind === 'paper') filterPaper = val;
    if (kind === 'subject') filterSubj = val;
    if (kind === 'diff') filterDiff = val;
    renderExamView();
  }

  function answerSingleExam(examId, optIdx) {
    const q = getExamList().find(x => x.id === examId);
    if (!q || typeof drillAnswers[examId] === 'number') return;
    drillAnswers[examId] = optIdx;
    const opt = q.options[optIdx];
    if (typeof window.recordVariantAttempt === 'function') {
      window.recordVariantAttempt(q.sopId, !!opt?.correct, false, opt?.causeTag);
    }
    const card = document.getElementById('exCard-' + examId);
    if (card) {
      card.outerHTML = renderSingleExamCard(q);
      const updated = document.getElementById('exCard-' + examId);
      updated?.querySelector('.ex-fb')?.scrollIntoView({block:'nearest'});
      if (updated && typeof fitFormulasSoon === 'function') fitFormulasSoon(updated);
    }
  }

  function saveExamToNotebook(examId, causeTag, btnEl) {
    const q = getExamList().find(x => x.id === examId);
    if (!q || typeof window.upsertNotebookItem !== 'function') return;
    const picked = drillAnswers[examId];
    const note = (typeof picked === 'number' && q.options[picked] && q.options[picked].pitfall)
      ? `[${q.year}] ${q.options[picked].pitfall}`
      : `[${q.year}] ${q.explanation}`;
    window.upsertNotebookItem({
      sopId: q.sopId,
      variantId: q.id,
      question: `【${q.year}】${q.question}`,
      cause: causeTag || '掉进易错坑',
      note,
    });
    if (btnEl) {
      btnEl.innerHTML = `${ICO.check}<span>已入错题本</span>`;
      btnEl.disabled = true;
    }
    if (typeof showToast === 'function') showToast('已按真题错因收录到「我的错题本」');
  }

  /* ── 模式 2：限时微模考考场 ── */
  function startMockExam(paperId) {
    const paper = getPaperList().find(p => p.id === paperId) || getPaperList()[0];
    if (!paper) return;
    const all = getExamList();
    const questions = paper.questionIds.map(id => all.find(q => q.id === id)).filter(Boolean);
    if (!questions.length) return;

    stopMockTimer();
    mockState = {
      paper,
      questions,
      answers: {}, // { [idx]: optIdx }
      flagged: {}, // { [idx]: true }
      curIdx: 0,
      totalSec: paper.durationMin * 60,
      remainSec: paper.durationMin * 60,
      paused: false,
      startedAt: Date.now(),
      submittedAt: null,
    };
    examMode = 'mock';
    startMockTick();
    renderExamView();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function startMockTick() {
    stopMockTimer();
    mockTimer = setInterval(() => {
      if (!mockState || examMode !== 'mock' || mockState.paused) return;
      mockState.remainSec -= 1;
      const el = document.getElementById('mockCountdownText');
      if (el) {
        el.textContent = fmtTime(mockState.remainSec);
        if (mockState.remainSec <= 180) el.classList.add('is-urgent');
      }
      if (mockState.remainSec <= 0) {
        submitMockExam(true);
      }
    }, 1000);
  }

  function renderMockStage(host) {
    const st = mockState;
    const q = st.questions[st.curIdx];
    const answeredCount = Object.keys(st.answers).length;
    const curPicked = st.answers[st.curIdx];

    host.innerHTML = `
      <div class="ex-mock-wrap">
        <div class="ex-mock-topbar">
          <div class="ex-mock-tb-left">
            <button type="button" class="ex-mock-exit" onclick="exitMockExam()">← 退出模考</button>
            <span class="ex-mock-title">${esc(st.paper.title)}</span>
          </div>
          <div class="ex-mock-tb-right">
            <span class="ex-mock-prog">已答 <b>${answeredCount}</b> / ${st.questions.length}</span>
            <span class="ex-mock-clock ${st.remainSec <= 180 ? 'is-urgent' : ''}" id="mockCountdownText">${fmtTime(st.remainSec)}</span>
            <button type="button" class="ex-mock-pause" onclick="toggleMockPause()">${st.paused ? '继续计时' : '暂停'}</button>
            <button type="button" class="ex-mock-submit" onclick="submitMockExam(false)">交卷判分</button>
          </div>
        </div>

        <div class="ex-mock-grid">
          <div class="ex-mock-main">
            <div class="ex-mock-qhead">
              <span class="ex-mock-qnum">第 ${st.curIdx + 1} 题 / 共 ${st.questions.length} 题</span>
              <span class="ex-year">${esc(q.year)}</span>
              <span class="ex-subj">${esc(q.subject)}</span>
              <button type="button" class="ex-flag-btn ${st.flagged[st.curIdx] ? 'on' : ''}" onclick="toggleMockFlag(${st.curIdx})">
                ${st.flagged[st.curIdx] ? '已标记存疑' : '标记存疑'}
              </button>
            </div>
            <div class="ex-mock-qbody">${renderMath(q.question)}</div>
            <div class="ex-mock-opts">
              ${q.options.map((op, oi) => `
                <button type="button" class="ex-opt ${curPicked === oi ? 'is-picked' : ''}" onclick="pickMockOption(${st.curIdx}, ${oi})">
                  <span class="ex-opt-key">${esc(op.key)}</span>
                  <span class="ex-opt-body">${renderMath('$' + op.latex + '$')}</span>
                </button>`).join('')}
            </div>
            <div class="ex-mock-nav">
              <button type="button" class="nb-btn-ghost" ${st.curIdx === 0 ? 'disabled' : ''} onclick="gotoMockQuestion(${st.curIdx - 1})">← 上一题</button>
              ${st.curIdx < st.questions.length - 1
                ? `<button type="button" class="nb-btn-primary" onclick="gotoMockQuestion(${st.curIdx + 1})">下一题 →</button>`
                : `<button type="button" class="nb-btn-primary" onclick="submitMockExam(false)">完成并交卷判分 →</button>`}
            </div>
          </div>

          <aside class="ex-mock-sheet" aria-label="模考答题卡">
            <div class="ex-sheet-title">答题卡</div>
            <progress class="paper-progress" aria-label="模考答题进度" value="${answeredCount}" max="${st.questions.length}"></progress>
            <div class="ex-sheet-grid">
              ${st.questions.map((_, i) => {
                const done = typeof st.answers[i] === 'number';
                const flg = !!st.flagged[i];
                const cur = i === st.curIdx;
                return `
                  <button type="button" class="ex-sheet-cell ${cur ? 'is-cur' : ''} ${done ? 'is-done' : ''} ${flg ? 'is-flag' : ''}"
                          onclick="gotoMockQuestion(${i})">${i + 1}</button>`;
              }).join('')}
            </div>
            <div class="ex-sheet-legend">
              <span><i class="is-done"></i>已答</span>
              <span><i class="is-flag"></i>存疑</span>
              <span><i></i>未答</span>
            </div>
          </aside>
        </div>
      </div>`;
  }

  function pickMockOption(qIdx, optIdx) {
    if (!mockState) return;
    mockState.answers[qIdx] = optIdx;
    renderExamView();
  }

  function gotoMockQuestion(idx) {
    if (!mockState) return;
    mockState.curIdx = Math.max(0, Math.min(mockState.questions.length - 1, idx));
    renderExamView();
  }

  function toggleMockFlag(idx) {
    if (!mockState) return;
    mockState.flagged[idx] = !mockState.flagged[idx];
    renderExamView();
  }

  function toggleMockPause() {
    if (!mockState) return;
    mockState.paused = !mockState.paused;
    renderExamView();
  }

  function exitMockExam() {
    stopMockTimer();
    examMode = 'browse';
    mockState = null;
    renderExamView();
  }

  function submitMockExam(isTimeout) {
    if (!mockState) return;
    stopMockTimer();
    const st = mockState;
    let rightCount = 0;
    let score = 0;
    let totalScore = 0;
    const subjMap = {};
    const wrongItems = [];

    st.questions.forEach((q, idx) => {
      const pts = q.score || 10;
      totalScore += pts;
      const picked = st.answers[idx];
      const chosenOpt = typeof picked === 'number' ? q.options[picked] : null;
      const ok = !!(chosenOpt && chosenOpt.correct);
      if (!subjMap[q.subject]) subjMap[q.subject] = { right: 0, total: 0 };
      subjMap[q.subject].total += 1;
      if (ok) {
        rightCount += 1;
        score += pts;
        subjMap[q.subject].right += 1;
      } else {
        wrongItems.push({ q, idx, chosenOpt });
      }
      if (typeof window.recordVariantAttempt === 'function') {
        if (chosenOpt) window.recordVariantAttempt(q.sopId, ok, false, chosenOpt.causeTag);
      }
    });

    const usedSec = Math.max(1, st.totalSec - st.remainSec);
    st.report = { rightCount, score, totalScore, usedSec, subjMap, wrongItems, isTimeout: !!isTimeout };
    examMode = 'report';

    const hist = readHistory();
    hist.unshift({
      paperId: st.paper.id,
      paperTitle: st.paper.title,
      score,
      totalScore,
      usedSec,
      at: new Date().toISOString(),
    });
    saveHistory(hist);
    renderExamView();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* ── 模式 3：模考诊断成绩单 ── */
  function renderMockReport(host) {
    const st = mockState;
    const rep = st.report;
    const acc = Math.round((rep.rightCount / st.questions.length) * 100);

    host.innerHTML = `
      <div class="ex-wrap">
        <div class="ex-report-hero">
          <div class="ex-rep-left">
            <span class="ex-kicker">${rep.isTimeout ? '时间到 · 自动交卷' : '模考完成 · 智能诊断'}</span>
            <h1 class="ex-h1">${esc(st.paper.title)}</h1>
            <p class="ex-sub">答对 ${rep.rightCount} / ${st.questions.length} 题，正确率 ${acc}%，用时 ${fmtTime(rep.usedSec)}。已作答题目计入知识矩阵。</p>
            <div class="ex-rep-actions">
              ${rep.wrongItems.length ? `
                <button type="button" class="nb-btn-primary" id="btnBatchSaveWrong" onclick="batchSaveMockWrongs(this)">
                  ${ICO.star}<span>一键将 ${rep.wrongItems.length} 道错题收入错题本</span>
                </button>` : ''}
              <button type="button" class="nb-btn-ghost" onclick="startMockExam('${esc(st.paper.id)}')">再刷一次本卷</button>
              <button type="button" class="nb-btn-ghost" onclick="exitMockExam()">返回真题大厅</button>
            </div>
          </div>
          <div class="ex-rep-score-card">
            <div class="ex-rep-score"><b>${rep.score}</b><span>/ ${rep.totalScore} 分</span></div>
            <div class="ex-rep-bars">
              ${Object.entries(rep.subjMap).map(([subj, d]) => {
                const pct = Math.round((d.right / d.total) * 100);
                return `
                  <div class="ex-rep-bar-row">
                    <span>${esc(subj)} (${d.right}/${d.total})</span>
                    <div class="ex-rep-track"><div class="ex-rep-fill" style="width:${pct}%"></div></div>
                    <b>${pct}%</b>
                  </div>`;
              }).join('')}
            </div>
          </div>
        </div>

        <h2 class="ex-sec-title" style="margin:24px 0 14px;">逐题解析与母题讲解</h2>
        <div class="ex-rep-list">
          ${st.questions.map((q, idx) => {
            const picked = st.answers[idx];
            const chosenOpt = typeof picked === 'number' ? q.options[picked] : null;
            const correctOpt = q.options.find(o => o.correct);
            const ok = !!(chosenOpt && chosenOpt.correct);
            return `
              <article class="ex-rep-item ${ok ? 'is-ok' : 'is-err'}">
                <div class="ex-card-top">
                  <span class="ex-rep-badge ${ok ? 'is-ok' : 'is-err'}">${ok ? '✓ 正确' : (chosenOpt ? '✗ 选了 ' + chosenOpt.key : '未作答')}</span>
                  <span class="ex-year">第 ${idx + 1} 题 · ${esc(q.year)}</span>
                  <span class="ex-subj">${esc(q.subject)}</span>
                  ${!ok && chosenOpt && chosenOpt.causeTag ? `<span class="ex-cause-pill">错因：${esc(chosenOpt.causeTag)}</span>` : ''}
                </div>
                <div class="ex-q">${renderMath(q.question)}</div>
                <div class="ex-fb-exp"><b>正确答案：${esc(correctOpt ? correctOpt.key : '')}</b>（${renderMath('$' + (correctOpt ? correctOpt.latex : '') + '$')}）· ${renderMath(q.explanation)}</div>
                ${!ok && chosenOpt && chosenOpt.pitfall ? `<div class="ex-fb-pit"><b>错因剖析：</b>${renderMath(chosenOpt.pitfall)}</div>` : ''}
                <div class="ex-fb-actions">
                  <button type="button" class="ex-act-primary" onclick="jumpToSopStep('${esc(q.sopId)}', ${typeof q.relatedStepIdx === 'number' ? q.relatedStepIdx : 0})">
                    ${ICO.book}<span>回对应 SOP 第 ${(q.relatedStepIdx || 0) + 1} 步听精讲 →</span>
                  </button>
                </div>
              </article>`;
          }).join('')}
        </div>
      </div>`;
  }

  function batchSaveMockWrongs(btnEl) {
    if (!mockState || !mockState.report || typeof window.upsertNotebookItem !== 'function') return;
    let count = 0;
    mockState.report.wrongItems.forEach(({ q, chosenOpt }) => {
      window.upsertNotebookItem({
        sopId: q.sopId,
        variantId: q.id,
        question: `【${q.year}】${q.question}`,
        cause: (chosenOpt && chosenOpt.causeTag) || '方法没想起',
        note: (chosenOpt && chosenOpt.pitfall) ? `[模考错因] ${chosenOpt.pitfall}` : `[模考未答] ${q.explanation}`,
      });
      count += 1;
    });
    if (btnEl) {
      btnEl.innerHTML = `${ICO.check}<span>已全部收录 ${count} 道错题</span>`;
      btnEl.disabled = true;
    }
    if (typeof showToast === 'function') showToast(`已将 ${count} 道模考错题批量收录至错题本！`);
  }

  /* ── 跨模块精准跳转：直达解题工作台并高亮对应 SOP 步骤 ── */
  function jumpToSopStep(sopId, stepIdx) {
    if (typeof window.solveFromSop === 'function') {
      window.solveFromSop(sopId);
      if (typeof stepIdx === 'number') {
        setTimeout(() => {
          if (typeof window.focusSopStepCard === 'function') {
            window.focusSopStepCard(stepIdx);
          } else if (typeof window.askStuckStep === 'function') {
            window.askStuckStep(stepIdx);
          }
        }, 420);
      }
    }
  }

  function getExamSummary() {
    const hist = readHistory();
    return {
      totalExams: getExamList().length,
      paperCount: getPaperList().length,
      attempts: hist.length,
      latest: hist[0] || null,
    };
  }

  window.renderExamView = renderExamView;
  window.setExamFilter = setExamFilter;
  window.answerSingleExam = answerSingleExam;
  window.saveExamToNotebook = saveExamToNotebook;
  window.startMockExam = startMockExam;
  window.pickMockOption = pickMockOption;
  window.gotoMockQuestion = gotoMockQuestion;
  window.toggleMockFlag = toggleMockFlag;
  window.toggleMockPause = toggleMockPause;
  window.exitMockExam = exitMockExam;
  window.submitMockExam = submitMockExam;
  window.batchSaveMockWrongs = batchSaveMockWrongs;
  window.jumpToSopStep = jumpToSopStep;
  window.getExamSummary = getExamSummary;
})();
