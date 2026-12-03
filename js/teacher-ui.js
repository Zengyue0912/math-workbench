/**
 * AI 教师选择 · 前端交互
 *
 * 三处用到：
 *   ① 学科页  —— 一排教师卡片，点一下订阅
 *   ② 解题区  —— 显示当前由谁负责讲这道题
 *   ③ 结果页  —— 让选中的老师把这道题讲一遍
 *
 * 订阅状态存 localStorage。不登录也能用，刷新不丢。
 * 实际生成讲解走服务端 /api/explain —— 提示词和 API key 都不下发到浏览器。
 */

(function () {
  const KEY = 'sop_subscribed_teacher';

  /* ── 订阅状态 ── */

  function currentTeacher() {
    try {
      return getTeacher(localStorage.getItem(KEY) || '');
    } catch (e) {
      return null;
    }
  }

  function setTeacher(id) {
    try {
      if (id) localStorage.setItem(KEY, id);
      else localStorage.removeItem(KEY);
    } catch (e) { /* 隐私模式下 localStorage 可能不可用 */ }
  }

  /* ── ① 学科页：教师卡片 ── */

  function renderTeacherRow(hostId, subjectName) {
    const host = document.getElementById(hostId);
    if (!host) return;

    const list = teachersOfSubject(subjectName);
    const cur = currentTeacher();

    host.innerHTML = list.map(t => {
      const on = cur && cur.id === t.id;
      return `
      <button class="teacher-card ${on ? 'on' : ''}"
              style="--tc-accent:${t.accent};--tc-soft:${t.accentSoft}"
              onclick="toggleTeacher('${t.id}')"
              aria-pressed="${on ? 'true' : 'false'}">
        ${on ? '<span class="teacher-badge">已订阅</span>' : ''}
        <div class="teacher-card-top">
          <div class="teacher-avatar">${escapeHtml(t.avatar)}</div>
          <div>
            <div class="teacher-name">${escapeHtml(t.name)}</div>
            <div class="teacher-school">${escapeHtml(t.school)}</div>
          </div>
        </div>
        <div class="teacher-tagline">${escapeHtml(t.desc)}</div>
        <div class="teacher-tags">
          ${t.tags.map(x => `<span class="teacher-tag">${escapeHtml(x)}</span>`).join('')}
        </div>
        <div class="teacher-sig">
          口头禅：<b>${escapeHtml(t.signature[0])}</b> · <b>${escapeHtml(t.signature[1])}</b>
        </div>
      </button>`;
    }).join('');
  }

  function toggleTeacher(id) {
    const cur = currentTeacher();
    // 单选语义：点已选中的那位 = 取消订阅
    setTeacher(cur && cur.id === id ? null : id);

    const s = (typeof SUBJECTS !== 'undefined' && typeof currentSubjectKey !== 'undefined')
      ? SUBJECTS.find(x => x.key === currentSubjectKey) : null;
    renderTeacherRow('teacherRow', s ? s.name : null);
    renderSolverTeacher();

    // 结果页正开着，同步刷新那里的讲解区
    if (typeof window.__lastSolved === 'object' && window.__lastSolved) {
      renderTeacherExplain(window.__lastSolved, window.__lastSolved.mountId);
    }
  }

  /* ── ② 解题区：当前由谁讲 ── */

  function renderSolverTeacher() {
    const host = document.getElementById('solverTeacher');
    if (!host) return;

    const t = currentTeacher();
    if (!t) {
      host.innerHTML = `
        <span>还没有选择讲解老师</span>
        <button class="st-pick" onclick="go('home');setTimeout(function(){document.getElementById('subjectMap').scrollIntoView({behavior:'smooth'})},80)">
          去选一位
        </button>`;
      host.style.removeProperty('--tc-accent');
      return;
    }

    host.style.setProperty('--tc-accent', t.accent);
    host.innerHTML = `
      <span class="st-avatar">${escapeHtml(t.avatar)}</span>
      <span>由 <b>${escapeHtml(t.name)}</b> 负责讲解 · ${escapeHtml(t.tagline)}</span>
      <button class="st-pick" onclick="clearTeacher()">换一位</button>`;
  }

  function clearTeacher() {
    setTeacher(null);
    renderSolverTeacher();
    go('home');
    setTimeout(() => {
      const el = document.getElementById('subjectMap');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 80);
  }

  /* ── ③ 结果页：教师讲解 ── */

  /**
   * 渲染主讲解卡 —— 这就是解题结果页的正文。
   *
   * 设计：结果页不再先甩一大段"识别结果 + 思维链"再补讲解，
   * 而是直接由选中的老师从头讲到尾。SOP 从"页面主体"降级为
   * 页面底部一行可展开的核验信息（见 renderSopMeta）。
   *
   * mountId：要把卡片塞进哪个容器（缺省 resultShell）。
   */
  function renderTeacherExplain(ctx, mountId) {
    // ctx: { sop, question, res }
    const host = mountId
      ? document.getElementById(mountId)
      : (document.getElementById('teacherExplainHost') || document.getElementById('resultShell'));
    if (!host) return;
    if (!ctx || !ctx.sop) { host.innerHTML = ''; return; }

    const cur = currentTeacher();
    if (cur) setTeacher(cur.id);

    host.style.setProperty('--tc-accent', cur ? cur.accent : '#2563EB');
    host.style.setProperty('--tc-soft', cur ? cur.accentSoft : '#EFF4FF');

    host.innerHTML = `
      <div class="te-card">
        ${renderTeHead(cur, null)}
        <div class="te-body" id="teBody">
          ${cur
            ? `<div class="te-loading"><span class="te-dot"></span><span class="te-dot"></span><span class="te-dot"></span> ${escapeHtml(cur.name)} 正在备课…</div>`
            : `<div class="te-empty">
                 <div class="te-empty-title">先选一位老师</div>
                 <p>同一道题，两位老师的讲法不一样。选一位，让他从头讲到尾。</p>
                 <div class="te-pick-row">
                   ${(typeof TEACHERS !== 'undefined' ? TEACHERS : []).map(t => `
                     <button class="te-pick-card" style="--tc-accent:${t.accent};--tc-soft:${t.accentSoft}"
                             onclick="switchExplainTeacher('${t.id}')">
                       <span class="te-pick-avatar">${escapeHtml(t.avatar)}</span>
                       <span class="te-pick-name">${escapeHtml(t.name)}</span>
                       <span class="te-pick-desc">${escapeHtml(t.desc)}</span>
                     </button>`).join('')}
                 </div>
               </div>`}
        </div>
        ${renderSopMeta(ctx)}
      </div>`;

    if (cur) requestExplain(cur, ctx);
    else if (typeof fitFormulasSoon === 'function') fitFormulasSoon(host);
  }

  /**
   * SOP 核验信息 —— 折叠着藏起来。
   *
   * 为什么保留：讲解是 AI 生成的口语，学生/家长需要一个能对账的锚。
   * 为什么不展开：一展开就把老师的节奏打断了，主次要分明。
   */
  function renderSopMeta(ctx) {
    const s = ctx.sop;
    const res = ctx.res || {};
    const tier = (typeof TIER_UI !== 'undefined' && TIER_UI[res.tier]) || null;
    const pct = Math.round((res.score || 0) * 100);

    return `
      <div class="te-src">
        <details>
          <summary>
            <span class="te-src-title">这道题的讲解取自哪条 SOP</span>
            <span class="te-src-hint">${escapeHtml(s.subcategory)} · v${s.version} · 共 ${s.steps.length} 步</span>
            <span class="te-src-caret">▼</span>
          </summary>
          <div class="te-src-body">
            <div class="te-src-tags">
              ${tier ? `<span class="tag ${tier.cls}">${tier.label}</span>` : ''}
              <span class="tag tag-info">${escapeHtml(s.subcategory)}</span>
              <span class="tag tag-ver">v${s.version}</span>
              ${pct ? `<span class="tag tag-ver">规则分 ${pct}%</span>` : ''}
            </div>
            <div class="te-src-steps">
              ${s.steps.map((st, i) => `
                <div class="te-src-step">
                  <span class="te-src-num">${i + 1}</span>
                  <span class="te-src-step-title">${escapeHtml(st.title)}</span>
                </div>`).join('')}
            </div>
            ${s.pitfalls && s.pitfalls.length ? `
              <div class="te-src-pit">
                <b>这题最容易错的地方</b>
                <ul>${s.pitfalls.map(p => `<li>${md(p)}</li>`).join('')}</ul>
              </div>` : ''}
            <div class="te-src-foot">
              出处：${escapeHtml(s.provenance.source)} ·
              ${s.provenance.reviewers.map(r => escapeHtml(r.name + ' ' + r.role)).join('、')} 审校
            </div>
          </div>
        </details>
      </div>`;
  }

  function renderTeHead(t, loadingId) {
    const list = (typeof TEACHERS !== 'undefined') ? TEACHERS : [];
    return `
      <div class="te-head">
        <div class="te-avatar">${t ? escapeHtml(t.avatar) : '?'}</div>
        <div>
          <div class="te-name">${t ? escapeHtml(t.name) : '未选择老师'}</div>
          <div class="te-meta">${t ? escapeHtml(t.tagline) : '选择一位老师开始'}</div>
        </div>
        <div class="te-switch">
          ${list.map(x => `
            <button class="${t && t.id === x.id ? 'on' : ''}"
                    style="--tc-accent:${x.accent}"
                    onclick="switchExplainTeacher('${x.id}')">${escapeHtml(x.name)}</button>
          `).join('')}
        </div>
      </div>`;
  }

  function switchExplainTeacher(id) {
    setTeacher(id);
    renderSolverTeacher();
    const ctx = window.__lastSolved;
    if (ctx && ctx.sop) {
      renderTeacherExplain(ctx, ctx.mountId);
      if (typeof fitFormulasSoon === 'function') fitFormulasSoon(document.getElementById(ctx.mountId || 'resultShell'));
    }
  }

  /**
   * 请求讲解 —— 走流式。
   *
   * 为什么不用普通请求：推理模型要 40–70 秒才返回整段，
   * 学生对着转圈等一分钟就跑了。流式后第一个字 3–6 秒就到。
   *
   * 流式期间刻意**不做 markdown/KaTeX 渲染**：
   *   每来一块就重新解析一遍，KaTeX 会被反复重建，卡且闪。
   *   这期间用纯文本（保留换行），结束后再一次性渲染。
   */
  async function requestExplain(t, ctx) {
    const body = document.getElementById('teBody');
    if (!body) return;

    body.innerHTML = `
      <div class="te-loading">
        <span class="te-dot"></span><span class="te-dot"></span><span class="te-dot"></span>
        ${escapeHtml(t.name)} 正在备课…
      </div>`;

    let acc = '';
    let stopped = false;

    const stillMine = () => {
      const cur = currentTeacher();
      return cur && cur.id === t.id;
    };

    let res;
    try {
      res = await apiFetch('api/explain/stream', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          teacherId: t.id,
          sopId: ctx.sop.id,
          question: ctx.question || ctx.sop.subcategory,
        }),
      });
    } catch (e) {
      // 拿不到接口地址 ≠ 请求失败。前者是"你还没起服务/链接不完整"，要说清怎么补救
      if (e.kind) {
        body.innerHTML = `
          <div class="te-err te-err-block">
            <b>${escapeHtml(e.title)}</b>
            <span>${e.html}</span>
          </div>`;
      } else {
        body.innerHTML = `
          <div class="te-err te-err-block">
            <b>请求没发出去</b>
            <span>${escapeHtml(e.message)}</span>
          </div>`;
      }
      return;
    }

    if (!res.ok || !res.body) {
      let msg = `HTTP ${res.status}`;
      // 403 基本都是分享链接参数缺失/失效，不是"服务器坏了"，要说人话
      if (res.status === 403) {
        msg = '访问链接不完整或已失效，请用完整的分享链接重新打开页面';
      } else if (res.status === 503) {
        msg = '讲解服务暂不可用（未配置模型），请稍后重试';
      } else {
        try { const j = await res.json(); if (j.error) msg = j.error; } catch (_) {}
      }
      body.innerHTML = `<div class="te-err">${escapeHtml(msg)}</div>`;
      return;
    }

    const reader = res.body.getReader();
    const dec = new TextDecoder();
    let buf = '';
    let error = null;
    let firstPaint = true;

    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        if (!stillMine()) { stopped = true; try { reader.cancel(); } catch (_) {} break; }

        buf += dec.decode(value, { stream: true });
        let idx;
        while ((idx = buf.indexOf('\n\n')) >= 0) {
          const raw = buf.slice(0, idx);
          buf = buf.slice(idx + 2);
          for (const line of raw.split('\n')) {
            if (!line.startsWith('data:')) continue;
            const p = line.slice(5).trim();
            if (!p) continue;
            let j;
            try { j = JSON.parse(p); } catch (_) { continue; }
            if (j.error) { error = j.error; }
            if (typeof j.d === 'string' && j.d) {
              if (firstPaint) { body.textContent = ''; firstPaint = false; }
              acc += j.d;
              body.textContent = acc;   // 纯文本，轻量
              body.classList.add('te-streaming');
            }
          }
        }
      }
    } catch (e) {
      error = error || ('读取中断：' + e.message);
    }

    if (stopped) return;

    body.classList.remove('te-streaming');

    if (error) {
      body.innerHTML = acc
        ? md(acc) + `<div class="te-err" style="margin-top:10px">${escapeHtml(error)}</div>`
        : `<div class="te-err">${escapeHtml(error)}</div>`;
      if (acc && typeof renderMathIn === 'function') renderMathIn(body);
      return;
    }

    if (!acc.trim()) {
      body.innerHTML = `<div class="te-err">这次没生成出内容，可以再试一次</div>`;
      return;
    }

    // 收尾：一次性渲染成完整的 markdown + 公式
    body.innerHTML = md(acc);
    if (typeof renderMathIn === 'function') renderMathIn(body);
    else if (window.renderMathInElement) renderMathInElement(body);
    if (typeof fitFormulas === 'function') requestAnimationFrame(() => fitFormulas(body));
  }

  /* ── 暴露 ── */
  window.getSubscribedTeacher = currentTeacher;
  window.subscribeTeacher = setTeacher;
  window.renderTeacherRow = renderTeacherRow;
  window.toggleTeacher = toggleTeacher;
  window.renderSolverTeacher = renderSolverTeacher;
  window.clearTeacher = clearTeacher;
  window.renderTeacherExplain = renderTeacherExplain;
  window.switchExplainTeacher = switchExplainTeacher;
})();
