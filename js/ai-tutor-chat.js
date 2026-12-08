/**
 * 精题研习 · AI 名师实时互动陪练抽屉（AI Milo / AI Clara）
 *
 * 特点：
 *   1. 全站右下角常驻卡通老师悬浮入口，自动感知当前正在学习的母题 SOP / 经典题
 *   2. 支持双师即时切换（AI Milo 温和举例子 vs AI Clara 犀利直切题眼）
 *   3. 支持 4 大一键互动（第一步提示 / 随堂出变式考我 / 考场防坑速记 / 换个通俗讲法）+ 自由提问
 *   4. 内置苏格拉底启发式对话引擎 + 随堂互动选择题卡片，本地与 GitHub Pages 静态版均 100% 流畅可用
 */
(function () {
  let isOpen = false;
  let activeTeacherId = 'songhao'; // 'songhao' (AI Milo) | 'kira' (AI Clara)
  let messages = [];
  let msgSeq = 0;

  const PERSONAS = {
    songhao: {
      id: 'songhao',
      name: 'AI Milo',
      role: '温和循序型',
      accent: '#2563EB',
      soft: '#EFF6FF',
      avatar: 'assets/avatars/milo-cartoon.png',
      openLine: '同学你好！我是 AI Milo，卡在哪一步直接问我，或者点下方快捷按钮，我陪你一步步捋清楚。',
      prefix: '别急，咱们把这一步拆慢一点来看：',
      praise: '漂亮！思路完全对上了，这一类题你已经抓住门道了。',
      encourage: '没关系，踩坑反而是好事——现在踩过，考场就绝不会再丢这分！',
    },
    kira: {
      id: 'kira',
      name: 'AI Clara',
      role: '精准结构型',
      accent: '#7C3AED',
      soft: '#F5F3FF',
      avatar: 'assets/avatars/clara-cartoon.png',
      openLine: '嗨，我是 AI Clara。把卡壳点丢给我，我们直接抓题型结构、砍掉废话，三步拆透。',
      prefix: '直接看核心结构，抓住这一个点就够了：',
      praise: '干脆利落，完全命中题眼。下一题保持这个节奏。',
      encourage: '定位到漏点了！看清楚下面这个结构陷阱，下次一眼就能避开。',
    },
  };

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

  function getPersona() {
    if (typeof window.getActiveTeacher === 'function') {
      const t = window.getActiveTeacher();
      if (t && PERSONAS[t.id] && !messages.length) activeTeacherId = t.id;
    }
    return PERSONAS[activeTeacherId] || PERSONAS.songhao;
  }

  /* 实时感知当前正在浏览的上下文（优先当前对照页/SOP页/解题页，不再错位） */
  function getCurrentContext() {
    const activeView = document.querySelector('.view.active');
    const viewId = activeView ? activeView.id : '';
    if (viewId === 'view-solver' && window.__lastSolved && window.__lastSolved.sop) {
      return { sop: window.__lastSolved.sop, question: window.__lastSolved.question || window.__lastSolved.sop.subcategory };
    }
    if (window.__activeSopCtx && window.__activeSopCtx.sop) {
      return window.__activeSopCtx;
    }
    const solved = window.__lastSolved;
    if (solved && solved.sop) {
      return { sop: solved.sop, question: solved.question || solved.sop.subcategory };
    }
    const lib = window.SOP_LIBRARY || [];
    const fallbackSop = lib.find(s => s.id === 'calc-lim-taylor') || lib[0] || null;
    return { sop: fallbackSop, question: fallbackSop ? fallbackSop.subcategory : '考研数学母题' };
  }

  function syncTutorTeacher(id) {
    if (!PERSONAS[id] || activeTeacherId === id) return;
    activeTeacherId = id;
    renderTutorUI();
  }

  function syncTutorContext() {
    if (document.getElementById('tutorCtxBar')) renderTutorUI();
  }

  function findMentionedSop(text) {
    const q = String(text || '').toLowerCase();
    const lib = window.SOP_LIBRARY || [];
    if (!q) return null;
    for (const s of lib) {
      const keys = [s.subcategory, s.category, s.id, ...(s.trigger && s.trigger.keywords ? s.trigger.keywords.map(k => k.t) : [])];
      if (keys.some(k => k && q.includes(String(k).toLowerCase()))) return s;
    }
    return null;
  }

  function renderPersonaAvatar(id) {
    if (typeof window.renderMascotSvg === 'function' && typeof window.getTeacher === 'function') {
      const t = window.getTeacher(id);
      if (t) return window.renderMascotSvg(t);
    }
    return id === 'kira' ? 'C' : 'M';
  }

  function ensureShell() {
    if (document.getElementById('tutorFab')) return;

    const p = getPersona();
    const fab = document.createElement('button');
    fab.type = 'button';
    fab.id = 'tutorFab';
    fab.className = 'tutor-fab';
    fab.setAttribute('aria-label', '打开老师答疑');
    fab.onclick = toggleTutorChat;
    fab.innerHTML = `
      <span class="tutor-fab-ava">${renderPersonaAvatar(p.id)}</span>
      <span class="tutor-fab-txt"><b>问老师</b></span>
      <span class="tutor-fab-dot" aria-hidden="true"></span>`;
    document.body.appendChild(fab);

    const drawer = document.createElement('aside');
    drawer.id = 'tutorDrawer';
    drawer.className = 'tutor-drawer';
    drawer.setAttribute('role', 'dialog');
    drawer.setAttribute('aria-label', 'AI 老师互动陪练');
    drawer.innerHTML = `
      <div class="tutor-head" id="tutorHead"></div>
      <div class="tutor-ctx-bar" id="tutorCtxBar"></div>
      <div class="tutor-msgs" id="tutorMsgs"></div>
      <div class="tutor-quick" id="tutorQuick">
        <button type="button" class="tutor-qbtn" onclick="tutorQuickAction('hint')">第一步没思路，给个提示</button>
        <button type="button" class="tutor-qbtn" onclick="tutorQuickAction('quiz')">随堂考我一道变式题</button>
        <button type="button" class="tutor-qbtn" onclick="tutorQuickAction('pitfall')">总结 3 个考场防坑点</button>
        <button type="button" class="tutor-qbtn" onclick="tutorQuickAction('plain')">换个通俗讲法</button>
      </div>
      <form class="tutor-input-bar" onsubmit="event.preventDefault(); sendTutorUserMsg();">
        <input type="text" id="tutorInput" class="tutor-input" autocomplete="off"
               placeholder="问老师任意问题，如：为什么这里要展到3阶？" />
        <button type="submit" class="tutor-send">发送</button>
      </form>`;
    document.body.appendChild(drawer);

    if (!messages.length) {
      messages.push({ id: ++msgSeq, role: 'ai', teacherId: p.id, text: p.openLine });
    }
    renderTutorUI();
  }

  function toggleTutorChat(forceOpen) {
    ensureShell();
    isOpen = typeof forceOpen === 'boolean' ? forceOpen : !isOpen;
    const drawer = document.getElementById('tutorDrawer');
    const fab = document.getElementById('tutorFab');
    if (drawer) drawer.classList.toggle('open', isOpen);
    if (fab) fab.classList.toggle('is-open', isOpen);
    if (isOpen) {
      renderTutorUI();
      setTimeout(() => document.getElementById('tutorInput')?.focus(), 80);
    }
  }

  function switchTutorPersona(id) {
    if (!PERSONAS[id] || activeTeacherId === id) return;
    activeTeacherId = id;
    const p = PERSONAS[id];
    messages.push({
      id: ++msgSeq,
      role: 'ai',
      teacherId: p.id,
      text: `已切换为 **${p.name}（${p.role}）**。${id === 'kira' ? '直接说你卡在哪一步，我们抓最简结构。' : '接下来的问题交给我，咱们一步步慢慢讲透！'}`,
    });
    renderTutorUI();
  }

  function renderTutorUI() {
    const p = getPersona();
    const ctx = getCurrentContext();
    const fabAva = document.querySelector('#tutorFab .tutor-fab-ava');
    if (fabAva) fabAva.innerHTML = renderPersonaAvatar(p.id);

    const head = document.getElementById('tutorHead');
    if (head) {
      head.innerHTML = `
        <div class="tutor-head-left">
          <span class="tutor-head-ava">${renderPersonaAvatar(p.id)}</span>
          <div>
            <div class="tutor-head-name">${esc(p.name)} <span class="tutor-head-tag">${esc(p.role)}</span></div>
            <div class="tutor-head-sub">考研数学答疑</div>
          </div>
        </div>
        <div class="tutor-head-right">
          <div class="tutor-switch" role="group" aria-label="切换互动老师">
            <button type="button" class="tutor-sw-btn ${activeTeacherId === 'songhao' ? 'on' : ''}" onclick="switchTutorPersona('songhao')">Milo</button>
            <button type="button" class="tutor-sw-btn ${activeTeacherId === 'kira' ? 'on' : ''}" onclick="switchTutorPersona('kira')">Clara</button>
          </div>
          <button type="button" class="tutor-close" aria-label="关闭对话" onclick="toggleTutorChat(false)">×</button>
        </div>`;
    }

    const ctxBar = document.getElementById('tutorCtxBar');
    if (ctxBar) {
      ctxBar.innerHTML = ctx.sop
        ? `<span>当前关联母题：<b>${esc(ctx.sop.subject)} · ${esc(ctx.sop.subcategory)}</b></span>`
        : `<span>当前模式：考研数学通用答疑</span>`;
    }

    const box = document.getElementById('tutorMsgs');
    if (box) {
      box.innerHTML = messages.map(m => {
        if (m.role === 'user') {
          return `<div class="tmsg is-user"><div class="tmsg-bubble">${esc(m.text)}</div></div>`;
        }
        const mp = PERSONAS[m.teacherId] || p;
        const quizHtml = m.quiz ? renderInlineQuiz(m) : '';
        return `
          <div class="tmsg is-ai" style="--t-accent:${mp.accent};--t-soft:${mp.soft}">
            <span class="tmsg-ava">${renderPersonaAvatar(mp.id)}</span>
            <div class="tmsg-main">
              <div class="tmsg-name">${esc(mp.name)}</div>
              <div class="tmsg-bubble">${renderMath(m.text)}${quizHtml}</div>
            </div>
          </div>`;
      }).join('');
      if (typeof fitFormulasSoon === 'function') fitFormulasSoon(box);
      box.scrollTop = box.scrollHeight;
    }
  }

  function renderInlineQuiz(m) {
    const q = m.quiz;
    const picked = m.picked;
    const hasPicked = typeof picked === 'number';
    return `
      <div class="tquiz">
        <div class="tquiz-q">${renderMath(q.question)}</div>
        <div class="tquiz-opts">
          ${q.options.map((op, idx) => {
            let cls = 'tquiz-opt';
            if (hasPicked) {
              if (op.correct) cls += ' is-right';
              if (idx === picked && !op.correct) cls += ' is-wrong';
            }
            return `
              <button type="button" class="${cls}" ${hasPicked ? 'disabled' : ''}
                      onclick="answerTutorQuiz(${m.id}, ${idx})">
                <b>${esc(op.key)}</b><span>${renderMath('$' + op.latex + '$')}</span>
              </button>`;
          }).join('')}
        </div>
      </div>`;
  }

  function answerTutorQuiz(msgId, optIdx) {
    const m = messages.find(x => x.id === msgId);
    if (!m || !m.quiz || typeof m.picked === 'number') return;
    m.picked = optIdx;
    const opt = m.quiz.options[optIdx];
    const p = getPersona();
    const ok = !!(opt && opt.correct);
    if (typeof window.recordVariantAttempt === 'function' && m.sopId) {
      window.recordVariantAttempt(m.sopId, ok);
    }
    const reply = ok
      ? `${p.praise}\n\n**标准思路复盘**：${m.quiz.explanation}`
      : `${p.encourage}\n\n**你掉进的坑**：${opt.pitfall || '思路略有偏差'}\n\n**正确思路**：${m.quiz.explanation}`;
    messages.push({ id: ++msgSeq, role: 'ai', teacherId: p.id, text: reply });
    renderTutorUI();
  }

  function tutorQuickAction(kind) {
    const p = getPersona();
    const ctx = getCurrentContext();
    const sop = ctx.sop;
    const labels = {
      hint: '第一步没思路，给我个提示',
      quiz: '随堂考我一道同源变式题',
      pitfall: '总结这类题的考场防坑点',
      plain: '换个更通俗的讲法再讲一遍',
    };
    messages.push({ id: ++msgSeq, role: 'user', text: labels[kind] || '帮我讲讲' });

    if (kind === 'quiz') {
      const variants = (sop && window.SOP_VARIANTS && window.SOP_VARIANTS[sop.id]) || [];
      const exams = (window.REAL_EXAMS || []).filter(e => !sop || e.sopId === sop.id);
      const pool = [...variants, ...exams];
      const pick = pool[Math.floor(Math.random() * pool.length)] || (window.REAL_EXAMS && window.REAL_EXAMS[0]);
      if (pick) {
        messages.push({
          id: ++msgSeq,
          role: 'ai',
          teacherId: p.id,
          sopId: (sop && sop.id) || pick.sopId || '',
          text: activeTeacherId === 'kira'
            ? '来，直接用一道同源变式检验你有没有真抓住结构（点选项作答）：'
            : '好呀！我挑了一道特别经典的同源变式题，你先试试选哪一项：',
          quiz: pick,
        });
        renderTutorUI();
        return;
      }
    }

    let reply = '';
    if (kind === 'hint' && sop && sop.steps && sop.steps.length) {
      const s0 = sop.steps[0];
      reply = `${p.prefix}\n\n**第一步只做一件事——「${s0.title}」**：\n${s0.why || s0.body}\n\n你可以先顺着这个切入点写第一行，写完告诉我卡在哪儿，我再带你走第二步！`;
    } else if (kind === 'pitfall' && sop && sop.pitfalls && sop.pitfalls.length) {
      const list = sop.pitfalls.slice(0, 3).map((x, i) => `${i + 1}. ${x}`).join('\n');
      reply = `围绕「**${sop.subcategory}**」，考场最容易白白丢分的 3 个坑记死：\n\n${list}`;
    } else if (kind === 'plain' && sop) {
      const titles = (sop.steps || []).slice(0, 4).map((s, i) => `**第${i + 1}步**：${s.title}`).join(' → ');
      reply = activeTeacherId === 'kira'
        ? `用一句话压缩「**${sop.subcategory}**」的骨架：\n\n${titles}\n\n记住这个顺序，看到同类题直接照骨架填空，最后落到结论 $${sop.answer ? sop.answer.latex : ''}$。`
        : `咱们不用吓人的术语，把「**${sop.subcategory}**」当成闯关：\n\n${titles}\n\n每一步只要先问自己“前提满不满足”，就不会掉坑。你可以随时点右侧白板的「有点卡」让我单拆某一步。`;
    } else {
      reply = '你可以先在「拍照解题」或「学科广场」打开任意一道母题，我会自动读取那道题的 SOP 和防坑卡，陪你针对性演练！';
    }

    messages.push({ id: ++msgSeq, role: 'ai', teacherId: p.id, text: reply });
    renderTutorUI();
  }

  function generateSmartReply(userText) {
    const p = getPersona();
    const mentioned = findMentionedSop(userText);
    const ctx = getCurrentContext();
    const sop = mentioned || ctx.sop;
    const q = userText.toLowerCase();

    if (/出题|考我|变式|练一题|刷一题/.test(userText)) {
      return { action: 'quiz' };
    }
    if (/坑|易错|注意|丢分|错在哪/.test(userText) && sop && sop.pitfalls && sop.pitfalls.length) {
      return { text: `${p.prefix}\n\n「**${sop.subcategory}**」的高频防坑清单：\n` + sop.pitfalls.slice(0, 3).map((x, i) => `${i + 1}. ${x}`).join('\n') };
    }
    const stepNumMatch = userText.match(/第\s*([1-9一二三四五六])\s*步/);
    if (stepNumMatch && sop && sop.steps) {
      const zhMap = { '一': 1, '二': 2, '三': 3, '四': 4, '五': 5, '六': 6 };
      const idx = (zhMap[stepNumMatch[1]] || Number(stepNumMatch[1])) - 1;
      const st = sop.steps[idx];
      if (st) {
        if (typeof window.focusSopStepCard === 'function') window.focusSopStepCard(idx);
        return { text: `咱们聚焦**第 ${idx + 1} 步（${st.title}）**：\n\n${st.body}\n\n**关键思路**：${st.why || '这一步承上启下，确保推导链严密。'}` };
      }
    }
    if (/为什么|怎么想|思路|原理|看不懂|卡住/.test(userText) && sop && sop.steps) {
      const whyList = sop.steps.filter(s => s.why).slice(0, 3);
      if (whyList.length) {
        return {
          text: `${p.prefix}\n\n这道「**${sop.subcategory}**」最关键的思考逻辑是：\n` +
            whyList.map((s, i) => `- **${s.title}**：${s.why}`).join('\n'),
        };
      }
    }
    if (/答案|结论|结果|验算/.test(userText) && sop && sop.answer) {
      return {
        text: `「**${sop.subcategory}**」的标准结论是：\n\n$$${sop.answer.latex}$$\n\n${sop.verification && sop.verification.body ? '**反向验算**：' + sop.verification.body : '建议代入边界或用 SymPy 再核对一遍。'}`,
      };
    }
    if (sop) {
      const outline = (sop.steps || []).slice(0, 3).map((s, i) => `${i + 1}. **${s.title}**`).join('\n');
      return {
        text: `${p.prefix}\n\n围绕你提到的「**${sop.subcategory}**」，建议按这 3 步推进：\n${outline}\n\n你可以直接问我 **“第 2 步为什么这么做”**，或者点下面 **「随堂考我一道变式题」** 实战测一下！`,
      };
    }
    return { text: '收到！你可以告诉我具体哪类考点（如泰勒展开、变上限积分、罗尔定理、特征值、贝叶斯），我会结合教研 SOP 陪你一步步拆解。' };
  }

  function sendTutorUserMsg() {
    const inp = document.getElementById('tutorInput');
    if (!inp) return;
    const text = inp.value.trim();
    if (!text) return;
    inp.value = '';
    messages.push({ id: ++msgSeq, role: 'user', text });

    const res = generateSmartReply(text);
    if (res.action === 'quiz') {
      // 复用随堂出题
      const p = getPersona();
      const ctx = getCurrentContext();
      const sop = ctx.sop;
      const variants = (sop && window.SOP_VARIANTS && window.SOP_VARIANTS[sop.id]) || [];
      const pick = variants[0] || (window.REAL_EXAMS && window.REAL_EXAMS[0]);
      if (pick) {
        messages.push({
          id: ++msgSeq,
          role: 'ai',
          teacherId: p.id,
          sopId: (sop && sop.id) || pick.sopId || '',
          text: '来一道随堂小测，直接点选项我现场帮你判分：',
          quiz: pick,
        });
      }
    } else {
      const p = getPersona();
      messages.push({ id: ++msgSeq, role: 'ai', teacherId: p.id, text: res.text });
    }
    renderTutorUI();
  }

  document.addEventListener('DOMContentLoaded', ensureShell);

  window.toggleTutorChat = toggleTutorChat;
  window.switchTutorPersona = switchTutorPersona;
  window.tutorQuickAction = tutorQuickAction;
  window.sendTutorUserMsg = sendTutorUserMsg;
  window.answerTutorQuiz = answerTutorQuiz;
  window.syncTutorContext = syncTutorContext;
  window.syncTutorTeacher = syncTutorTeacher;
})();
