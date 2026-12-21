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
  const SUBSCRIBED_KEY = 'sop_subscribed_teachers';

  function renderInlineTitle(raw) {
    const s = String(raw || '');
    if (!s.includes('$') && !s.includes('\\(')) return escapeHtml(s);
    if (typeof md !== 'function') return escapeHtml(s);
    return md(s).replace(/^<p>([\s\S]*)<\/p>\s*$/i, '$1');
  }
  const ACTIVE_KEY = 'sop_active_teacher';
  const LEGACY_KEY = 'sop_subscribed_teacher';
  let activeTeacherId = null;
  let storageUnavailable = false;
  let teacherRow = null;
  let explanation = null;
  let dualControllers = [];
  let dualCompareMode = false;
  let explainSpeechSession = 0;
  let explainSpeechBarId = null;
  let explainAudioEl = null;
  let explainPlaybackRate = 1.0;
  let explainPausedByUser = false;
  let lastSyncedStepKey = null;
  const explainTextCache = {};
  const pendingSeekRatio = {};

  /* ── LaTeX 公式 → 自然中文口语转译（绝不念出反斜杠和花括号） ── */
  function mathTextToSpeech(raw) {
    if (!raw) return '';
    let s = String(raw)
      .replace(/\*\*([^*]+)\*\*/g, '$1')
      .replace(/\$\$([\s\S]*?)\$\$/g, ' $1 ')
      .replace(/\\\[([\s\S]*?)\\\]/g, ' $1 ')
      .replace(/\\\(([\s\S]*?)\\\)/g, ' $1 ')
      .replace(/\$([^$\n]+)\$/g, ' $1 ')
      // 极限
      .replace(/\\lim_\{([^{}]+)\\to\s*([^{}]+)\}/g, '当 $1 趋近于 $2 时的极限')
      .replace(/\\lim\b/g, '极限')
      // 分式（最多处理两层）
      .replace(/\\d?frac\{([^{}]+)\}\{([^{}]+)\}/g, '$2 分之 $1')
      .replace(/\\d?frac\{([^{}]+)\}\{([^{}]+)\}/g, '$2 分之 $1')
      // 高阶无穷小
      .replace(/\bo\(\s*x\^\{?(\d+)\}?\s*\)/g, 'x 的 $1 次方的高阶无穷小')
      // 常见数学函数与符号
      .replace(/\\sqrt\{([^{}]+)\}/g, '根号下 $1')
      .replace(/\\int_\{?([^{}\s]+)\}?\^\{?([^{}\s]+)\}?/g, '从 $1 到 $2 的定积分')
      .replace(/\\int\b/g, '积分')
      .replace(/\\sum\b/g, '求和')
      .replace(/\\sin\b/g, '正弦')
      .replace(/\\cos\b/g, '余弦')
      .replace(/\\tan\b/g, '正切')
      .replace(/\\ln\b/g, '自然对数')
      .replace(/\\log\b/g, '对数')
      .replace(/\\det\b/g, '行列式')
      .replace(/\\to\b|→/g, '趋近于')
      .replace(/\\infty\b|∞/g, '无穷大')
      .replace(/\\pi\b|π/g, '派')
      .replace(/\\lambda\b|λ/g, '拉姆达')
      .replace(/\\cdot\b|·/g, '乘以')
      .replace(/\\times\b|×/g, '乘以')
      .replace(/\\neq\b|≠/g, '不等于')
      .replace(/\\leq\b|≤/g, '小于等于')
      .replace(/\\geq\b|≥/g, '大于等于')
      .replace(/\\approx\b|≈/g, '约等于')
      .replace(/\^\{\-1\}|\^-1/g, '的逆')
      .replace(/\^2|²/g, '的平方')
      .replace(/\^3|³/g, '的三次方')
      .replace(/\^\{?(\d+)\}?/g, '的 $1 次方')
      .replace(/(\d+)!/g, '$1 的阶乘')
      .replace(/\\text\{([^{}]*)\}/g, '$1')
      .replace(/\\[a-zA-Z]+/g, ' ')
      .replace(/[{}]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    return s;
  }

  function computeStepRanges(sop, duration) {
    if (!sop || !Array.isArray(sop.steps) || !sop.steps.length || !Number.isFinite(duration) || duration <= 0) {
      return { steps: [], pitfallStart: duration || 0 };
    }
    const n = sop.steps.length;
    if (Array.isArray(sop.audioCues) && sop.audioCues.length === n) {
      const steps = sop.audioCues.map((start, i) => ({
        idx: i,
        title: sop.steps[i].title,
        start: Number(start) || 0,
        end: i + 1 < n ? Number(sop.audioCues[i + 1]) : duration * 0.88,
      }));
      return { steps, pitfallStart: duration * 0.88 };
    }
    const weights = sop.steps.map(st =>
      32 + String(st.title || '').length * 1.4 + String(st.body || '').length * 0.45 + String(st.why || '').length * 0.35
    );
    const totalW = weights.reduce((a, b) => a + b, 0) || 1;
    const stepWindow = duration * 0.84;
    let cursor = 0;
    const steps = sop.steps.map((st, i) => {
      const span = (weights[i] / totalW) * stepWindow;
      const item = { idx: i, title: st.title, start: cursor, end: cursor + span };
      cursor += span;
      return item;
    });
    return { steps, pitfallStart: stepWindow };
  }

  function highlightBoardStep(stepIdx, isPitfall, scrollIntoView) {
    const key = isPitfall ? 'pitfall' : (stepIdx >= 0 ? 's-' + stepIdx : 'none');
    const changed = key !== lastSyncedStepKey;
    lastSyncedStepKey = key;

    document.querySelectorAll('.wb-step-card').forEach(card => {
      const idx = Number(card.dataset.stepIdx);
      const active = !isPitfall && idx === stepIdx;
      card.classList.toggle('is-speaking', active);
      if (active && changed && scrollIntoView) {
        try { card.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); } catch (_) {}
      }
    });

    const pitCard = document.getElementById('wbPitfallAlert');
    if (pitCard) {
      pitCard.classList.toggle('is-popped', !!isPitfall);
      if (isPitfall && changed && scrollIntoView) {
        try { pitCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); } catch (_) {}
      }
    }

    const pill = document.getElementById('teVoiceStepPill');
    if (pill) {
      const sop = window.__lastSolved && window.__lastSolved.sop;
      if (isPitfall) {
        pill.textContent = '防坑提醒 · 核对易错点';
        pill.className = 'te-voice-step-pill is-pitfall';
      } else if (stepIdx >= 0 && sop && sop.steps && sop.steps[stepIdx]) {
        pill.textContent = `同步板书 · 第 ${stepIdx + 1} 步 ${sop.steps[stepIdx].title}`;
        pill.className = 'te-voice-step-pill is-active';
      } else {
        pill.textContent = '同步板书 · 点击步骤可跳转';
        pill.className = 'te-voice-step-pill';
      }
    }
  }

  function syncBoardToTime(barId, currentTime, duration) {
    const bar = document.getElementById(barId);
    if (bar && Number.isFinite(duration) && duration > 0) {
      const slider = bar.querySelector('.te-voice-seek');
      if (slider && document.activeElement !== slider) {
        slider.value = String(Math.min(1000, Math.max(0, Math.round((currentTime / duration) * 1000))));
      }
    }
    if (barId !== 'singleVoiceBar') return;
    const sop = window.__lastSolved && window.__lastSolved.sop;
    if (!sop) return;
    const { steps, pitfallStart } = computeStepRanges(sop, duration);
    if (!steps.length) return;
    if (currentTime >= pitfallStart) {
      highlightBoardStep(-1, true, true);
      return;
    }
    const found = steps.find(s => currentTime >= s.start && currentTime < s.end) || steps[steps.length - 1];
    highlightBoardStep(found.idx, false, true);
  }

  function updateVoiceBarUI(barId, playing, statusText) {
    const bar = document.getElementById(barId);
    if (!bar) return;
    bar.classList.toggle('is-playing', !!playing);
    const btn = bar.querySelector('.te-voice-btn');
    const st = bar.querySelector('.te-voice-status');
    const name = bar.dataset.teacherName || '老师';
    const shortName = name.replace(/^AI\s+/i, '');
    if (btn) {
      btn.innerHTML = playing
        ? '<span class="te-voice-ico">❚❚</span><span>暂停语音</span>'
        : `<span class="te-voice-ico">▶</span><span>${explainPausedByUser && explainSpeechBarId === barId ? '继续播放' : '听 ' + escapeHtml(shortName) + ' 讲这题'}</span>`;
      btn.setAttribute('aria-pressed', playing ? 'true' : 'false');
    }
    if (st && statusText !== undefined) st.textContent = statusText;
  }

  function stopExplainSpeech() {
    explainSpeechSession++;
    explainPausedByUser = false;
    lastSyncedStepKey = null;
    if (explainAudioEl) {
      try { explainAudioEl.pause(); explainAudioEl.currentTime = 0; } catch (_) {}
      explainAudioEl = null;
    }
    try { window.speechSynthesis?.cancel(); } catch (_) {}
    if (explainSpeechBarId) {
      const prevBar = document.getElementById(explainSpeechBarId);
      const slider = prevBar && prevBar.querySelector('.te-voice-seek');
      if (slider) slider.value = '0';
      updateVoiceBarUI(explainSpeechBarId, false, '语音已就绪，点一下就能听。');
      explainSpeechBarId = null;
    }
    highlightBoardStep(-1, false, false);
  }

  function pauseExplainForFollowup(reasonText) {
    if (explainAudioEl && !explainAudioEl.paused && explainSpeechBarId) {
      try { explainAudioEl.pause(); } catch (_) {}
      explainPausedByUser = true;
      updateVoiceBarUI(explainSpeechBarId, false, reasonText || '已暂停语音，正在解答你的追问');
    }
  }

  function resumeExplainSpeech() {
    if (explainAudioEl && explainPausedByUser && explainSpeechBarId) {
      explainPausedByUser = false;
      explainAudioEl.playbackRate = explainPlaybackRate;
      explainAudioEl.play().catch(() => {});
      const dur = explainAudioEl.duration ? ` / ${fmtSec(explainAudioEl.duration)}` : '';
      updateVoiceBarUI(explainSpeechBarId, true, `合成语音讲解 · ${fmtSec(explainAudioEl.currentTime)}${dur}`);
    } else if (window.__lastSolved) {
      const cur = getActiveTeacher();
      if (cur) toggleExplainSpeech('singleVoiceBar', cur.id);
    }
  }

  function cycleExplainSpeed(barId) {
    const speeds = [1.0, 1.25, 0.85];
    const idx = speeds.indexOf(explainPlaybackRate);
    explainPlaybackRate = speeds[(idx + 1) % speeds.length];
    if (explainAudioEl) explainAudioEl.playbackRate = explainPlaybackRate;
    document.querySelectorAll('.te-voice-speed').forEach(b => {
      b.textContent = explainPlaybackRate.toFixed(explainPlaybackRate === 0.85 || explainPlaybackRate === 1.25 ? 2 : 1) + '×';
    });
  }

  function scrubExplainAudio(barId, valStr) {
    const ratio = Math.min(1, Math.max(0, Number(valStr) / 1000));
    const sop = window.__lastSolved && window.__lastSolved.sop;
    if (explainAudioEl && explainSpeechBarId === barId && Number.isFinite(explainAudioEl.duration) && explainAudioEl.duration > 0) {
      const targetSec = ratio * explainAudioEl.duration;
      explainAudioEl.currentTime = targetSec;
      delete pendingSeekRatio[barId];
      syncBoardToTime(barId, targetSec, explainAudioEl.duration);
      const dur = ` / ${fmtSec(explainAudioEl.duration)}`;
      updateVoiceBarUI(barId, !explainAudioEl.paused, `${explainAudioEl.paused ? '已定位' : '正在语音讲解'} · ${fmtSec(targetSec)}${dur}`);
      return;
    }
    // 音频尚未加载（或正在播放另一位老师）时，记住拖动位置，点播放后立即从此处开始
    pendingSeekRatio[barId] = ratio;
    const bar = document.getElementById(barId);
    if (bar) {
      const st = bar.querySelector('.te-voice-status');
      if (st) st.textContent = `已定位至 ${Math.round(ratio * 100)}%，点播放即从此处开始`;
    }
    // 音频未启动时拖动进度条，也同步高亮对应步骤
    if (barId === 'singleVoiceBar' && sop) {
      const { steps, pitfallStart } = computeStepRanges(sop, 1000);
      const pos = ratio * 1000;
      if (pos >= pitfallStart) highlightBoardStep(-1, true, false);
      else {
        const found = steps.find(s => pos >= s.start && pos < s.end) || steps[steps.length - 1];
        if (found) highlightBoardStep(found.idx, false, false);
      }
    }
  }

  function setVoiceSliderToStep(barId, sop, stepIdx) {
    const bar = document.getElementById(barId);
    if (!bar || !sop) return;
    const slider = bar.querySelector('.te-voice-seek');
    if (!slider) return;
    const { steps } = computeStepRanges(sop, 1000);
    const target = steps[stepIdx];
    if (target) {
      slider.value = String(Math.min(1000, Math.max(0, Math.round(target.start))));
    }
  }

  function seekExplainToStep(stepIdx) {
    const sop = window.__lastSolved && window.__lastSolved.sop;
    if (!sop || !sop.steps || !sop.steps[stepIdx]) return;
    highlightBoardStep(stepIdx, false, false);
    // 无论语音是否已加载，先立刻把进度条移动到该步骤对应位置
    setVoiceSliderToStep('singleVoiceBar', sop, stepIdx);
    if (explainAudioEl && explainSpeechBarId === 'singleVoiceBar' && Number.isFinite(explainAudioEl.duration) && explainAudioEl.duration > 0) {
      const { steps } = computeStepRanges(sop, explainAudioEl.duration);
      const target = steps[stepIdx];
      if (target) {
        explainAudioEl.currentTime = Math.max(0, target.start + 0.05);
        explainAudioEl.playbackRate = explainPlaybackRate;
        explainPausedByUser = false;
        explainAudioEl.play().catch(() => {});
        syncBoardToTime('singleVoiceBar', explainAudioEl.currentTime, explainAudioEl.duration);
        updateVoiceBarUI('singleVoiceBar', true, `已跳至第 ${stepIdx + 1} 步 · ${fmtSec(explainAudioEl.currentTime)} / ${fmtSec(explainAudioEl.duration)}`);
      }
      return;
    }
    const cur = getActiveTeacher();
    if (cur) toggleExplainSpeech('singleVoiceBar', cur.id, stepIdx);
  }

  function fmtSec(sec) {
    if (!Number.isFinite(sec) || sec < 0) return '00:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function toggleExplainSpeech(barId, teacherId, startAtStepIdx) {
    if (explainSpeechBarId === barId && startAtStepIdx === undefined) {
      if (explainAudioEl) {
        if (explainAudioEl.paused) {
          explainPausedByUser = false;
          explainAudioEl.playbackRate = explainPlaybackRate;
          explainAudioEl.play().catch(() => {});
          const dur = explainAudioEl.duration ? ` / ${fmtSec(explainAudioEl.duration)}` : '';
          updateVoiceBarUI(barId, true, `合成语音讲解 · ${fmtSec(explainAudioEl.currentTime)}${dur}`);
        } else {
          explainAudioEl.pause();
          explainPausedByUser = true;
          const dur = explainAudioEl.duration ? ` / ${fmtSec(explainAudioEl.duration)}` : '';
          updateVoiceBarUI(barId, false, `已暂停 · ${fmtSec(explainAudioEl.currentTime)}${dur}`);
        }
        return;
      }
      stopExplainSpeech();
      return;
    }
    let rawText = explainTextCache[barId];
    const t = getTeacher(teacherId);
    const sop = window.__lastSolved && window.__lastSolved.sop;
    if (!rawText && sop && Array.isArray(sop.steps)) {
      rawText = sop.steps.map((st, i) => `第${i + 1}步，${st.title}。${st.why || st.body || ''}`).join('\n');
    }
    if (!rawText || !t) return;

    stopTeacherGreeting();
    stopExplainSpeech();

    const mySession = ++explainSpeechSession;
    explainSpeechBarId = barId;

    // 优先使用与当前讲稿配套的音频，失败后回退到设备朗读。
    const sopId = sop?.id || '';
    const audioUrl = sopId ? 'assets/audio/explain/' + teacherId + '__' + sopId + '.mp3?v=20261220edge2' : '';
    if (audioUrl && typeof Audio !== 'undefined') {
      updateVoiceBarUI(barId, true, '正在加载合成讲解…');
      const a = new Audio(audioUrl);
      a.playbackRate = explainPlaybackRate;
      explainAudioEl = a;
      let fallbackTriggered = false;
      const triggerTtsFallback = () => {
        if (fallbackTriggered || mySession !== explainSpeechSession) return;
        fallbackTriggered = true;
        a.onerror = null;
        a.onended = null;
        a.ontimeupdate = null;
        if (explainAudioEl === a) explainAudioEl = null;
        speakExplainText(barId, t, rawText, mySession, startAtStepIdx);
      };
      a.onloadedmetadata = () => {
        if (mySession !== explainSpeechSession) return;
        if (Number.isFinite(a.duration) && a.duration > 0) {
          if (typeof pendingSeekRatio[barId] === 'number' && pendingSeekRatio[barId] > 0) {
            a.currentTime = Math.min(a.duration - 0.1, pendingSeekRatio[barId] * a.duration);
            delete pendingSeekRatio[barId];
            syncBoardToTime(barId, a.currentTime, a.duration);
          } else if (typeof startAtStepIdx === 'number' && sop) {
            const { steps } = computeStepRanges(sop, a.duration);
            if (steps[startAtStepIdx]) {
              a.currentTime = Math.max(0, steps[startAtStepIdx].start + 0.05);
              syncBoardToTime(barId, a.currentTime, a.duration);
            }
          }
        }
      };
      a.ontimeupdate = () => {
        if (mySession !== explainSpeechSession) return;
        const hasDur = Number.isFinite(a.duration) && a.duration > 0;
        const dur = hasDur ? ` / ${fmtSec(a.duration)}` : '';
        updateVoiceBarUI(barId, !a.paused, `合成语音讲解 · ${fmtSec(a.currentTime)}${dur}`);
        if (hasDur) syncBoardToTime(barId, a.currentTime, a.duration);
      };
      a.onended = () => { if (mySession === explainSpeechSession) stopExplainSpeech(); };
      a.onerror = triggerTtsFallback;
      a.play().catch(triggerTtsFallback);
      return;
    }

    speakExplainText(barId, t, rawText, mySession, startAtStepIdx);
  }

  function speakExplainText(barId, t, rawText, mySession, startAtStepIdx) {
    if (typeof window === 'undefined' || !('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') {
      updateVoiceBarUI(barId, false, '当前浏览器不支持语音朗读');
      explainSpeechBarId = null;
      return;
    }
    const spoken = mathTextToSpeech(rawText);
    const segments = spoken.split(/(?<=[。！？；\n])/u).map(x => x.trim()).filter(Boolean);
    if (!segments.length) { stopExplainSpeech(); return; }

    const chosenVoice = pickNaturalVoice(t);
    const baseRate = (t.voice && t.voice.rate) || 1.0;
    const basePitch = (t.voice && t.voice.pitch) || 1.0;
    const sop = window.__lastSolved && window.__lastSolved.sop;
    try { window.speechSynthesis.cancel(); } catch (_) {}

    let idx = 0;
    if (typeof startAtStepIdx === 'number' && sop && sop.steps && sop.steps.length) {
      idx = Math.min(segments.length - 1, Math.floor((startAtStepIdx / sop.steps.length) * segments.length));
    }

    function nextSeg() {
      if (mySession !== explainSpeechSession) return;
      if (idx >= segments.length) {
        stopExplainSpeech();
        return;
      }
      const curIdx = idx++;
      const seg = segments[curIdx];
      updateVoiceBarUI(barId, true, `合成语音讲解 · 第 ${curIdx + 1} / ${segments.length} 句`);
      syncBoardToTime(barId, curIdx + 0.5, segments.length);
      const u = new SpeechSynthesisUtterance(seg);
      u.lang = 'zh-CN';
      if (chosenVoice) u.voice = chosenVoice;
      const isQ = /[？?]$/.test(seg);
      u.rate = Math.min(1.5, Math.max(0.75, baseRate * explainPlaybackRate));
      u.pitch = Math.min(1.4, Math.max(0.75, basePitch + (isQ ? 0.06 : 0)));
      u.onend = () => { if (mySession === explainSpeechSession) setTimeout(nextSeg, 80); };
      u.onerror = ev => {
        if (ev && (ev.error === 'interrupted' || ev.error === 'canceled')) return;
        if (mySession === explainSpeechSession) stopExplainSpeech();
      };
      try { window.speechSynthesis.speak(u); } catch (_) { stopExplainSpeech(); }
    }
    setTimeout(nextSeg, 40);
  }

  function renderVoiceBar(barId, t, withTimeline) {
    if (!t) return '';
    const shortName = (t.name || '老师').replace(/^AI\s+/i, '');
    const speedLabel = explainPlaybackRate.toFixed(explainPlaybackRate === 0.85 || explainPlaybackRate === 1.25 ? 2 : 1) + '×';
    return `
      <div class="te-voice-bar is-disabled ${withTimeline ? 'has-timeline' : ''}" id="${barId}" data-teacher-name="${escapeHtml(t.name)}">
        <div class="te-voice-top">
          <button type="button" class="te-voice-btn" disabled aria-pressed="false"
                  onclick="toggleExplainSpeech('${barId}', '${t.id}')">
            <span class="te-voice-ico">▶</span><span>听 ${escapeHtml(shortName)} 讲这题</span>
          </button>
          <span class="te-voice-wave" aria-hidden="true"><i></i><i></i><i></i></span>
          <span class="te-voice-status">正在组织讲法…</span>
          ${withTimeline ? `
            <button type="button" class="te-voice-speed" onclick="cycleExplainSpeed('${barId}')" title="切换语速">${speedLabel}</button>` : ''}
        </div>
        ${withTimeline ? `
          <div class="te-voice-track">
            <input type="range" class="te-voice-seek" min="0" max="1000" value="0" aria-label="语音播放进度"
                   oninput="scrubExplainAudio('${barId}', this.value)" />
            ${barId === 'singleVoiceBar' ? `<span class="te-voice-step-pill" id="teVoiceStepPill">同步板书 · 点击步骤可跳转</span>` : ''}
          </div>` : ''}
      </div>`;
  }

  /* ── 订阅状态 ── */

  function readTeacherId() {
    if (storageUnavailable) return activeTeacherId;
    try {
      const stored = localStorage.getItem(SUBSCRIBED_KEY);
      if (stored === null) {
        const legacyId = localStorage.getItem(LEGACY_KEY);
        activeTeacherId = getTeacher(legacyId)?.id ?? null;
        if (legacyId !== null) saveTeacherId(activeTeacherId);
        return activeTeacherId;
      }

      let parsed;
      try { parsed = JSON.parse(stored); } catch (_) { parsed = []; }
      const ids = Array.isArray(parsed) ? parsed : [];
      const storedActive = localStorage.getItem(ACTIVE_KEY);
      // 旧版的多选名单优先保留当时负责讲解的老师。
      activeTeacherId = ids.includes(storedActive) && getTeacher(storedActive)
        ? storedActive : (ids.find(id => getTeacher(id)) ?? null);
      if (ids.length !== (activeTeacherId ? 1 : 0) || storedActive !== activeTeacherId) {
        saveTeacherId(activeTeacherId);
      }
    } catch (_) {
      storageUnavailable = true;
    }
    return activeTeacherId;
  }

  function saveTeacherId(id) {
    activeTeacherId = id;
    if (storageUnavailable) return;
    try {
      localStorage.setItem(SUBSCRIBED_KEY, JSON.stringify(id ? [id] : []));
      if (id) localStorage.setItem(ACTIVE_KEY, id);
      else localStorage.removeItem(ACTIVE_KEY);
      localStorage.removeItem(LEGACY_KEY);
    } catch (_) {
      storageUnavailable = true;
    }
  }

  // 查询返回教师对象；切换接口接收教师 id。
  function getSubscribedTeachers() {
    const teacher = getActiveTeacher();
    return teacher ? [teacher] : [];
  }

  function getActiveTeacher() {
    return getTeacher(readTeacherId());
  }

  /* ── Muse / Dot 风格动态卡通人物头像（常态呼吸、眨眼，点击 Q 弹 + 粒子 + 语气台词） ── */

  function renderMascotSvg(t) {
    if (!t) return '?';
    if (t.avatarImg) {
      const happySrc = t.avatarHappyImg || t.avatarImg;
      return `
        <span class="mascot-photo-stage">
          <img class="teacher-avatar-img mascot-img-normal" src="${escapeHtml(t.avatarImg)}" alt="${escapeHtml(t.name)}">
          <img class="teacher-avatar-img mascot-img-happy" src="${escapeHtml(happySrc)}" alt="" aria-hidden="true">
        </span>`;
    }
    if (t.id === 'songhao') {
      return `
      <svg class="mascot-svg mascot-sh" viewBox="0 0 160 160" aria-hidden="true">
        <defs>
          <linearGradient id="mbg-sh" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#FFF7EB"/>
            <stop offset="55%" stop-color="#FDE3BE"/>
            <stop offset="100%" stop-color="#F7C992"/>
          </linearGradient>
          <linearGradient id="mskin-sh" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#FFE6D0"/>
            <stop offset="100%" stop-color="#F7C7A3"/>
          </linearGradient>
          <linearGradient id="msw-sh" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#D97706"/>
            <stop offset="100%" stop-color="#9A3412"/>
          </linearGradient>
        </defs>
        <circle cx="80" cy="80" r="76" fill="url(#mbg-sh)"/>
        <circle cx="34" cy="36" r="14" fill="#FFFFFF" opacity="0.38"/>
        <g class="mascot-body">
          <path d="M26 164 C30 124, 52 114, 80 114 C108 114, 130 124, 134 164 Z" fill="url(#msw-sh)"/>
          <path d="M62 115 L80 144 L98 115 Z" fill="#FFFDF9"/>
          <circle cx="80" cy="148" r="2.8" fill="#FDE68A"/>
          <rect x="69" y="99" width="22" height="22" rx="10" fill="#ECC09C"/>
        </g>
        <g class="mascot-head">
          <circle cx="43" cy="76" r="9" fill="#F6C6A1"/>
          <circle cx="117" cy="76" r="9" fill="#F6C6A1"/>
          <rect x="46" y="38" width="68" height="72" rx="33" fill="url(#mskin-sh)"/>
          <ellipse cx="57" cy="84" rx="7.5" ry="4.5" fill="#F97316" opacity="0.22"/>
          <ellipse cx="103" cy="84" rx="7.5" ry="4.5" fill="#F97316" opacity="0.22"/>
          <path d="M44 69 C42 44, 58 29, 82 29 C105 29, 118 43, 116 69 C112 56, 104 49, 92 48 C80 47, 67 52, 57 50 C50 53, 47 60, 44 69 Z" fill="#3B281E"/>
          <path d="M56 64 Q64 60 72 63" fill="none" stroke="#3F2D22" stroke-width="2.6" stroke-linecap="round"/>
          <path d="M88 63 Q96 60 104 64" fill="none" stroke="#3F2D22" stroke-width="2.6" stroke-linecap="round"/>
          <!-- 常态眼睛（带眨眼动画） -->
          <g class="mascot-eyes">
            <circle cx="65" cy="75" r="4.2" fill="#2D1F17"/>
            <circle cx="95" cy="75" r="4.2" fill="#2D1F17"/>
            <circle cx="63.6" cy="73.5" r="1.5" fill="#FFFFFF"/>
            <circle cx="93.6" cy="73.5" r="1.5" fill="#FFFFFF"/>
          </g>
          <!-- 开心点击弯眼 -->
          <g class="mascot-eyes-happy">
            <path d="M59 76 Q65 69 71 76" fill="none" stroke="#2D1F17" stroke-width="3" stroke-linecap="round"/>
            <path d="M89 76 Q95 69 101 76" fill="none" stroke="#2D1F17" stroke-width="3" stroke-linecap="round"/>
          </g>
          <!-- 圆框眼镜 -->
          <circle cx="65" cy="75" r="11.5" fill="#FFFFFF" fill-opacity="0.24" stroke="#5C4033" stroke-width="2.2"/>
          <circle cx="95" cy="75" r="11.5" fill="#FFFFFF" fill-opacity="0.24" stroke="#5C4033" stroke-width="2.2"/>
          <path d="M76.5 75 Q80 73 83.5 75" fill="none" stroke="#5C4033" stroke-width="2.2" stroke-linecap="round"/>
          <path class="mascot-glint" d="M58 69 L63 67 M88 69 L93 67" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"/>
          <path class="mascot-mouth" d="M69 91 Q80 101 91 91" fill="none" stroke="#7C2D12" stroke-width="2.7" stroke-linecap="round"/>
        </g>
        <circle cx="80" cy="80" r="75" fill="none" stroke="#FFFFFF" stroke-opacity="0.88" stroke-width="2"/>
      </svg>`;
    }
    if (t.id === 'kira') {
      return `
      <svg class="mascot-svg mascot-kr" viewBox="0 0 160 160" aria-hidden="true">
        <defs>
          <linearGradient id="mbg-kr" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#F6F3FF"/>
            <stop offset="55%" stop-color="#E4DBFF"/>
            <stop offset="100%" stop-color="#C8BCFF"/>
          </linearGradient>
          <linearGradient id="mskin-kr" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#FFF0E5"/>
            <stop offset="100%" stop-color="#FCD5BE"/>
          </linearGradient>
          <linearGradient id="mtop-kr" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#8B5CF6"/>
            <stop offset="100%" stop-color="#5B21B6"/>
          </linearGradient>
        </defs>
        <circle cx="80" cy="80" r="76" fill="url(#mbg-kr)"/>
        <path class="mascot-glint" d="M30 42 L32 36 L34 42 L40 44 L34 46 L32 52 L30 46 L24 44 Z" fill="#7C3AED" opacity="0.45"/>
        <g class="mascot-body">
          <path d="M28 164 C32 126, 53 116, 80 116 C107 116, 128 126, 132 164 Z" fill="url(#mtop-kr)"/>
          <path d="M62 116 Q70 132 80 124 Q90 132 98 116 Q88 122 80 121 Q72 122 62 116 Z" fill="#FFFFFF"/>
          <rect x="70" y="99" width="20" height="22" rx="10" fill="#F7C7AB"/>
        </g>
        <g class="mascot-head">
          <path d="M36 72 C34 40, 54 24, 80 24 C106 24, 126 40, 124 72 C125 95, 120 112, 112 118 L48 118 C40 112, 35 95, 36 72 Z" fill="#2A1E47"/>
          <rect x="48" y="42" width="64" height="67" rx="31" fill="url(#mskin-kr)"/>
          <ellipse cx="58" cy="83" rx="7" ry="4" fill="#F472B6" opacity="0.28"/>
          <ellipse cx="102" cy="83" rx="7" ry="4" fill="#F472B6" opacity="0.28"/>
          <path d="M58 63 Q66 59 73 62" fill="none" stroke="#3B2A5A" stroke-width="2.2" stroke-linecap="round"/>
          <path d="M87 62 Q94 59 102 63" fill="none" stroke="#3B2A5A" stroke-width="2.2" stroke-linecap="round"/>
          <g class="mascot-eyes">
            <circle cx="66" cy="74" r="5.2" fill="#1F1636"/>
            <circle cx="94" cy="74" r="5.2" fill="#1F1636"/>
            <circle cx="64.3" cy="72.2" r="2" fill="#FFFFFF"/>
            <circle cx="92.3" cy="72.2" r="2" fill="#FFFFFF"/>
          </g>
          <g class="mascot-eyes-happy">
            <path d="M60 75 Q66 68 72 75" fill="none" stroke="#1F1636" stroke-width="3" stroke-linecap="round"/>
            <path d="M88 75 Q94 68 100 75" fill="none" stroke="#1F1636" stroke-width="3" stroke-linecap="round"/>
          </g>
          <path class="mascot-mouth" d="M71 89 Q80 97 89 89" fill="none" stroke="#9D174D" stroke-width="2.6" stroke-linecap="round"/>
          <path d="M44 65 C46 42, 62 30, 82 30 C102 30, 114 43, 116 65 C109 53, 98 48, 86 52 C81 47, 74 47, 68 53 C58 51, 50 56, 44 65 Z" fill="#2A1E47"/>
          <rect x="98" y="49" width="12" height="4" rx="2" transform="rotate(18 104 51)" fill="#FDE047"/>
        </g>
        <circle cx="80" cy="80" r="75" fill="none" stroke="#FFFFFF" stroke-opacity="0.88" stroke-width="2"/>
      </svg>`;
    }
    if (t.avatarImg) {
      return `<img class="teacher-avatar-img" src="${escapeHtml(t.avatarImg)}" alt="${escapeHtml(t.name)}">`;
    }
    return escapeHtml(t.avatar);
  }

  function renderAvatarContent(t, interactive) {
    if (!t) return '?';
    const svg = renderMascotSvg(t);
    if (!interactive) return svg;
    return `<span class="mascot-wrap" data-mascot-id="${t.id}" title="点我和 ${escapeHtml(t.name)} 互动" onclick="pokeTeacherMascot(event, '${t.id}', this)">${svg}</span>`;
  }

  /* ── Web Audio 卡通角色清脆提示音（Muse / Dot 风格马林巴和弦） ── */
  let audioCtx = null;
  function playTeacherChime(t) {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const notes = (t && t.chimeNotes) || [523.25, 659.25, 783.99];
      const now = audioCtx.currentTime;
      notes.forEach((freq, idx) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = t && t.id === 'songhao' ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.065);
        gain.gain.setValueAtTime(0.001, now + idx * 0.065);
        gain.gain.exponentialRampToValueAtTime(0.11, now + idx * 0.065 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0008, now + idx * 0.065 + 0.28);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + idx * 0.065);
        osc.stop(now + idx * 0.065 + 0.3);
      });
    } catch (_) {}
  }

  /* ── 点击动态头像的 Q 弹粒子反馈 + 随机语气台词 ── */
  const tapCursor = {};

  function triggerMascotPop(el, t) {
    if (!el) return;
    el.classList.remove('is-popping');
    void el.offsetWidth;
    el.classList.add('is-popping');
    setTimeout(() => el.classList.remove('is-popping'), 2200);

    const symbols = (t && t.particles) || ['✦', '★', 'π'];
    symbols.forEach((sym, i) => {
      const p = document.createElement('span');
      p.className = 'mascot-particle';
      p.textContent = sym;
      p.style.setProperty('--dx', ((i - 1.5) * 18 + (Math.random() * 10 - 5)).toFixed(1) + 'px');
      p.style.setProperty('--dy', (-32 - Math.random() * 20).toFixed(1) + 'px');
      p.style.setProperty('--tc-accent', (t && t.accent) || '#2563EB');
      el.appendChild(p);
      setTimeout(() => p.remove(), 820);
    });
  }

  function pokeTeacherMascot(ev, id, el) {
    if (ev) ev.stopPropagation();
    const t = getTeacher(id);
    if (!t) return;
    if (typeof window.syncTutorTeacher === 'function') window.syncTutorTeacher(id);
    triggerMascotPop(el, t);
    // 有真实配音 MP3 时直接播放真声并展示对应台词；无 MP3 时轮播口头禅
    if (t.greetingAudio) {
      playTeacherGreeting(t);
    } else {
      const lines = (t.tapLines && t.tapLines.length) ? t.tapLines : [t.greeting];
      const idx = tapCursor[id] || 0;
      tapCursor[id] = (idx + 1) % lines.length;
      playTeacherGreeting(t, lines[idx]);
    }
  }

  /* ── 拟人化语气语音问候（MP3 优先 → 神经男/女声分句自然停顿） ── */
  let greetAudio = null;
  let greetTimer = null;
  let speechSession = 0;

  function stopTeacherGreeting() {
    speechSession++;
    if (greetAudio) {
      try { greetAudio.pause(); greetAudio.currentTime = 0; } catch (_) {}
      greetAudio = null;
    }
    try { window.speechSynthesis?.cancel(); } catch (_) {}
    if (greetTimer) { clearTimeout(greetTimer); greetTimer = null; }
  }

  function showGreetingToast(t, speaking, customText) {
    const line = customText || t.greeting || ('你好~ 我是你的' + t.name + '~');
    let el = document.getElementById('teacherGreetToast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'teacherGreetToast';
      el.className = 'greet-toast';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      document.body.appendChild(el);
    }
    el.style.display = 'flex';
    el.style.setProperty('--tc-accent', t.accent);
    el.style.setProperty('--tc-soft', t.accentSoft);
    el.innerHTML = `
      <div class="greet-avatar">${renderAvatarContent(t, true)}</div>
      <div class="greet-main">
        <div class="greet-top">
          <span class="greet-name">${escapeHtml(t.name)}</span>
          <span class="greet-wave ${speaking ? 'on' : ''}" aria-hidden="true"><i></i><i></i><i></i></span>
        </div>
        <div class="greet-text">“${escapeHtml(line)}”</div>
      </div>
      <div class="greet-actions">
        <button type="button" class="greet-btn" title="再听一遍" onclick="playTeacherGreeting('${t.id}'${customText && customText !== t.greeting ? ', ' + JSON.stringify(customText).replace(/"/g, '&quot;') : ''})">↻</button>
        <button type="button" class="greet-btn" title="关闭" aria-label="关闭语音提示" onclick="dismissTeacherGreeting()">×</button>
      </div>`;
    requestAnimationFrame(() => {
      if (el.style.display !== 'none') el.classList.add('show');
    });
    if (greetTimer) clearTimeout(greetTimer);
    greetTimer = setTimeout(() => {
      dismissTeacherGreeting();
    }, 6800);
  }

  function dismissTeacherGreeting() {
    if (greetTimer) { clearTimeout(greetTimer); greetTimer = null; }
    stopTeacherGreeting();
    const el = document.getElementById('teacherGreetToast');
    if (el) {
      el.classList.remove('show');
      el.style.display = 'none';
    }
  }

  function pickNaturalVoice(t) {
    const voices = window.speechSynthesis?.getVoices ? window.speechSynthesis.getVoices() : [];
    const zhVoices = voices.filter(v => /zh|cmn|chinese/i.test(v.lang || '') || /Chinese|中文/i.test(v.name || ''));
    if (!zhVoices.length) return null;
    const prefs = (t.voice && t.voice.prefer) || [];
    // 优先选 Natural / Online 神经音色且匹配老师性别
    for (const kw of prefs) {
      const nat = zhVoices.find(v => v.name.includes(kw) && /Natural|Online/i.test(v.name));
      if (nat) return nat;
      const hit = zhVoices.find(v => v.name.includes(kw));
      if (hit) return hit;
    }
    const anyNat = zhVoices.find(v => /Natural|Online/i.test(v.name));
    return anyNat || zhVoices[0];
  }

  function speakFallback(t, customText) {
    if (typeof window === 'undefined' || !('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') {
      return;
    }
    const mySession = ++speechSession;
    const raw = customText || t.greeting || ('你好，我是你的' + t.name);
    // 按口语自然节奏分句，每句轻微变化语调与停顿，摆脱机械念经感
    const chunks = raw.split(/(?<=[，。！？~])/u).map(s => s.trim()).filter(Boolean);
    const chosenVoice = pickNaturalVoice(t);
    const baseRate = (t.voice && t.voice.rate) || 1.0;
    const basePitch = (t.voice && t.voice.pitch) || 1.0;

    try { window.speechSynthesis.cancel(); } catch (_) {}

    let idx = 0;
    function nextChunk() {
      if (mySession !== speechSession) return;
      if (idx >= chunks.length) {
        document.querySelector('#teacherGreetToast .greet-wave')?.classList.remove('on');
        return;
      }
      const seg = chunks[idx++];
      const u = new SpeechSynthesisUtterance(seg.replace(/~/g, ''));
      u.lang = 'zh-CN';
      if (chosenVoice) u.voice = chosenVoice;
      const isQuestion = /[？?]$/.test(seg);
      const isExclaim = /[！!~]$/.test(seg);
      u.rate = Math.min(1.4, Math.max(0.75, baseRate + (isExclaim ? 0.04 : 0)));
      u.pitch = Math.min(1.5, Math.max(0.7, basePitch + (isQuestion ? 0.08 : isExclaim ? 0.05 : 0)));
      u.onend = () => {
        if (mySession !== speechSession) return;
        setTimeout(nextChunk, 95);
      };
      u.onerror = () => {
        if (mySession !== speechSession) return;
        document.querySelector('#teacherGreetToast .greet-wave')?.classList.remove('on');
      };
      try { window.speechSynthesis.speak(u); } catch (_) {}
    }

    // 略微错开 140ms，让清脆卡通提示音先响起，再开口说话
    setTimeout(nextChunk, 140);
  }

  function playTeacherGreeting(teacherOrId, customText) {
    const t = typeof teacherOrId === 'string' ? getTeacher(teacherOrId) : teacherOrId;
    if (!t) return;
    stopTeacherGreeting();
    playTeacherChime(t);
    showGreetingToast(t, true, customText);

    const useAudioFile = (!customText || customText === t.greeting) && t.greetingAudio && typeof Audio !== 'undefined';
    if (useAudioFile) {
      try {
        const audio = new Audio(t.greetingAudio);
        greetAudio = audio;
        audio.onended = () => {
          document.querySelector('#teacherGreetToast .greet-wave')?.classList.remove('on');
        };
        audio.onerror = () => {
          if (greetAudio === audio) {
            greetAudio = null;
            speakFallback(t, customText);
          }
        };
        const p = audio.play();
        if (p && typeof p.catch === 'function') {
          p.catch(() => {
            if (greetAudio === audio) {
              greetAudio = null;
              speakFallback(t, customText);
            }
          });
        }
        return;
      } catch (_) {}
    }
    speakFallback(t, customText);
  }

  function toggleSubscribeTeacher(id) {
    const t = getTeacher(id);
    if (!t) return getSubscribedTeachers();

    if (readTeacherId() === id) {
      updateTeacherState(null);
      return [];
    }

    setActiveTeacher(id);
    requestAnimationFrame(() => {
      const el = document.querySelector(`:is(.teacher-card,.calc-choose)[data-teacher-id="${id}"] .mascot-wrap`);
      if (el) triggerMascotPop(el, t);
    });
    return [t];
  }

  function setActiveTeacher(id) {
    const teacher = getTeacher(id);
    if (!teacher) return getActiveTeacher();

    if (updateTeacherState(id)) playTeacherGreeting(teacher);
    return teacher;
  }

  function subscribeTeacher(id) {
    if (id == null || id === '') updateTeacherState(null);
    else setActiveTeacher(id);
  }

  function updateTeacherState(id) {
    if (readTeacherId() === id) return false;

    saveTeacherId(id);
    if (teacherRow) renderTeacherRow(teacherRow.hostId, teacherRow.subjectName);
    renderSolverTeacher();
    if (typeof window.renderNavTeacherPill === 'function') window.renderNavTeacherPill();
    if (id && typeof window.syncTutorTeacher === 'function') window.syncTutorTeacher(id);

    if (explanation) {
      if (!explanation.body.isConnected) {
        explanation.controller.abort();
        explanation = null;
      } else if (explanation.teacherId !== id) {
        renderTeacherExplain(explanation.ctx, explanation.mountId);
      }
    }
    return true;
  }

  function focusedTeacherId(host) {
    const active = document.activeElement;
    return host.contains(active) ? active.dataset.teacherId : null;
  }

  function restoreTeacherFocus(host, id) {
    if (id) host.querySelector(`[data-teacher-id="${id}"]`)?.focus({ preventScroll: true });
  }

  /* ── ① 学科页：教师卡片 ── */

  function renderTeacherRow(hostId, subjectName) {
    const host = document.getElementById(hostId);
    if (!host) return;

    teacherRow = { hostId, subjectName };
    const list = teachersOfSubject(subjectName);
    const current = getActiveTeacher();
    const focusedId = focusedTeacherId(host);
    if (host.classList.contains('calc-teachers')) {
      host.innerHTML = list.map(t => CalculusPage.teacher(t, current?.id, renderMascotSvg(t))).join('');
      restoreTeacherFocus(host, focusedId);
      return;
    }

    host.innerHTML = list.map(t => {
      const on = t.id === current?.id;
      return `
      <button type="button" class="teacher-card ${on ? 'on' : ''}"
              style="--tc-accent:${t.accent};--tc-soft:${t.accentSoft}"
              data-teacher-id="${t.id}" onclick="toggleSubscribeTeacher('${t.id}')"
              role="checkbox" aria-checked="${on}">
        <span class="teacher-badge"><span aria-hidden="true">${on ? '☑' : '☐'}</span> ${on ? '当前选择' : '选择'}</span>
        <div class="teacher-card-top">
          <div class="teacher-avatar">${renderAvatarContent(t, true)}</div>
          <div>
            <div class="teacher-name">${escapeHtml(t.name)}</div>
            <div class="teacher-school">${escapeHtml(t.school)}</div>
          </div>
        </div>
        <div class="teacher-tagline">${escapeHtml(t.desc)}</div>
      </button>`;
    }).join('');
    restoreTeacherFocus(host, focusedId);

    let actions = host.nextElementSibling;
    if (!actions?.classList.contains('teacher-row-actions')) {
      actions = document.createElement('div');
      actions.className = 'teacher-row-actions';
      actions.innerHTML = `
        <span role="status"></span>
        <button type="button" class="btn-solid teacher-go-solver" onclick="openTeacherSolver()">去解题 →</button>`;
      host.after(actions);
    }
    actions.querySelector('[role="status"]').textContent = `当前选择：${current?.name ?? '尚未选择'}`;
  }

  function openTeacherSolver() {
    if (document.getElementById('view-solver')) {
      go('solver');
    } else {
      go('home');
      document.getElementById('problemInput')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  function manageTeacherSubscriptions() {
    if (typeof currentSubjectKey !== 'undefined' && currentSubjectKey && typeof openSubject === 'function') {
      openSubject(currentSubjectKey);
    } else {
      go('home');
      document.getElementById('subjectMap')?.scrollIntoView({ behavior: 'smooth' });
    }
  }

  /* ── ② 解题区：当前由谁讲 ── */

  function renderSolverTeacher() {
    const host = document.getElementById('solverTeacher');
    if (!host) return;

    const activeId = readTeacherId();
    const focusedId = focusedTeacherId(host);
    host.innerHTML = TEACHERS.map(t => {
      const on = t.id === activeId;
      return `<div class="tutor-option" style="--accent:${t.accent};--tint:${t.accentSoft}">
        <button type="button" class="tutor-choice" aria-pressed="${on}" data-teacher-id="${t.id}"
                onclick="setActiveTeacher('${t.id}')" title="${escapeHtml(t.tagline)}">
          <span class="mascot-wrap" aria-hidden="true">${renderAvatarContent(t, false)}</span>
          <strong>${escapeHtml(t.name)}</strong>
          <small>${escapeHtml(t.school.split(' · ')[0])}</small>
          <span class="choice-check" aria-hidden="true">${on ? '✓' : ''}</span>
        </button>
        <button type="button" class="tutor-audio" title="试听 ${escapeHtml(t.name)}"
                aria-label="试听 ${escapeHtml(t.name)}" onclick="playTeacherGreeting('${t.id}')">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9H7L12 5V19L7 15H3Z M16 9Q19 12 16 15 M19 6Q25 12 19 18"/></svg>
        </button>
      </div>`;
    }).join('');
    restoreTeacherFocus(host, focusedId);
  }

  function clearTeacher() {
    subscribeTeacher(null);
    manageTeacherSubscriptions();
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
  function abortDualExplain() {
    stopExplainSpeech();
    dualControllers.forEach(c => { try { c.abort(); } catch (_) {} });
    dualControllers = [];
  }

  function renderDualExplain(ctx, mountId) {
    const host = mountId
      ? document.getElementById(mountId)
      : (document.getElementById('teacherExplainHost') || document.getElementById('resultShell'));
    if (!host) return;
    if (explanation) { explanation.controller.abort(); explanation = null; }
    abortDualExplain();
    if (!ctx || !ctx.sop) { host.innerHTML = ''; return; }

    dualCompareMode = true;
    const shell = document.getElementById('resultShell');
    if (shell) shell.classList.add('is-dual-wide');

    host.innerHTML = `
      <div class="dual-explain-wrap">
        <div class="dual-explain-bar">
          <div class="dual-bar-left">
            <span class="dual-bar-title">同一道题，两种讲法</span>
            <span class="dual-bar-sub">同一条思路，Milo 慢慢讲，Clara 直奔解法。</span>
          </div>
          <button type="button" class="dual-back-btn" onclick="toggleDualExplain(false)">← 返回一位老师讲</button>
        </div>
        <div class="dual-explain-grid">
          ${TEACHERS.map(t => `
            <div class="te-card dual-col-card" style="--tc-accent:${t.accent};--tc-soft:${t.accentSoft}">
              <div class="te-head">
                <div class="te-avatar">${renderAvatarContent(t, true)}</div>
                <div>
                  <div class="te-name">${escapeHtml(t.name)}</div>
                  <div class="te-meta">${escapeHtml(t.tagline)}</div>
                </div>
              </div>
              ${renderVoiceBar('dualVoice-' + t.id, t, true)}
              <div class="te-body" id="dualBody-${t.id}">
                <div class="te-loading"><span class="te-dot"></span><span class="te-dot"></span><span class="te-dot"></span> <span class="te-loading-msg">正在读题…</span></div>
              </div>
            </div>`).join('')}
        </div>
        <div class="te-card dual-sop-foot">
          ${renderSopMeta(ctx)}
        </div>
      </div>`;

    TEACHERS.forEach(t => {
      const body = document.getElementById('dualBody-' + t.id);
      if (!body) return;
      const controller = new AbortController();
      dualControllers.push(controller);
      requestExplain(t, ctx, body, controller.signal, 'dualVoice-' + t.id);
    });
  }

  function toggleDualExplain(force) {
    const ctx = window.__lastSolved;
    if (!ctx || !ctx.sop) return;
    const next = typeof force === 'boolean' ? force : !dualCompareMode;
    if (next) {
      renderDualExplain(ctx, ctx.mountId);
    } else {
      dualCompareMode = false;
      abortDualExplain();
      const shell = document.getElementById('resultShell');
      if (shell) shell.classList.remove('is-dual-wide');
      renderTeacherExplain(ctx, ctx.mountId);
    }
  }

  function renderDynamicBoard(ctx) {
    const s = ctx && ctx.sop;
    if (!s) return '';
    const reviewersText = (s.provenance.reviewers || []).map(r => {
      const role = String(r.role || '').trim();
      return escapeHtml(role && !role.includes('审校') ? `${r.name} ${role}审校` : `${r.name} ${role || '审校'}`);
    }).join('、');

    const sympyHtml = typeof window.renderSympyPanelHtml === 'function' ? window.renderSympyPanelHtml(s.id) : '';
    const visualHtml = typeof window.renderVisualWidgetHtml === 'function' ? window.renderVisualWidgetHtml(s.id) : '';
    const checkedSteps = readStepChecks(s.id);
    const checkedCount = s.steps.filter((_, i) => checkedSteps[i]).length;
    const pct = s.steps.length ? Math.round((checkedCount / s.steps.length) * 100) : 0;

    return `
      <aside class="wb-board" id="wbBoard" data-sop-id="${escapeHtml(s.id)}" aria-label="同步动态板书">
        <div class="wb-trust-banner">
          <span class="wb-trust-pill">
            <svg class="ui-ico" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>
            <span>解题依据 · 符号辅助验算</span>
          </span>
          <span class="wb-trust-meta">已审校</span>
        </div>
        ${window.__lastSolved && window.__lastSolved.isVariant ? `<div class="wb-variant-note" style="margin:0 0 12px;padding:9px 12px;border-radius:8px;background:#eef5fc;border:1px solid #c5dcf3;color:#1e4369;font-size:12.5px;line-height:1.55;"><b>同类母题示范：</b>下方板书按标准母题演示解题方法，你的题目系数或形式不同，最终答案请按原题重新计算。</div>` : ''}

        <div class="wb-board-head">
          <div>
            <div class="wb-board-kicker">分步板书 · 随语音高亮</div>
            <div class="wb-board-title">${escapeHtml(s.subcategory)} · 共 ${s.steps.length} 步</div>
          </div>
          <span class="wb-board-hint">点击步骤跳播</span>
        </div>

        <div class="wb-confirm-bar" id="wbConfirmBar">
          <div class="wb-confirm-row">
            <span class="wb-confirm-label">每步掌握确认</span>
            <span class="wb-confirm-stat" id="wbConfirmStat">已确认 <b>${checkedCount}</b> / ${s.steps.length} 步</span>
          </div>
          <div class="wb-confirm-track"><div class="wb-confirm-fill" id="wbConfirmFill" style="width:${pct}%"></div></div>
        </div>

        <div class="wb-steps-list">
          ${s.steps.map((st, i) => {
            const isOk = !!checkedSteps[i];
            return `
            <div class="wb-step-card ${isOk ? 'is-understood' : ''}" data-step-idx="${i}" onclick="seekExplainToStep(${i})">
              <div class="wb-step-top">
                <span class="wb-step-num">${i + 1}</span>
                <span class="wb-step-title">${renderInlineTitle(st.title)}${typeof window.renderStepKeyBadge === 'function' ? ' ' + window.renderStepKeyBadge(st) : ''}</span>
                <div class="wb-step-btns">
                  <button type="button" class="wb-step-ok ${isOk ? 'on' : ''}"
                          onclick="event.stopPropagation(); toggleStepUnderstood('${escapeHtml(s.id)}', ${i}, this)">
                    ${isOk ? '✓ 已懂' : '听懂了'}
                  </button>
                  <button type="button" class="wb-step-ask" onclick="event.stopPropagation(); askStuckStep(${i}, this)">有点卡</button>
                </div>
              </div>
              <div class="wb-step-body">${md(st.body)}</div>
              ${st.why ? `<div class="wb-step-why"><b>关键思路：</b>${md(st.why)}</div>` : ''}
            </div>`;
          }).join('')}
        </div>

        <div class="wb-answer-strip">
          <span class="wb-answer-k">最终结论</span>
          <span class="wb-answer-v">${md('$' + s.answer.latex + '$')}</span>
        </div>

        ${s.pitfalls && s.pitfalls.length ? `
          <div class="wb-pitfall-alert" id="wbPitfallAlert">
            <div class="wb-pitfall-head">
              <span class="wb-pitfall-badge">防坑警报</span>
              <span class="wb-pitfall-sub">讲到易错点时自动浮现提醒</span>
            </div>
            <ul class="wb-pitfall-list">
              ${s.pitfalls.map(p => `<li>${md(p)}</li>`).join('')}
            </ul>
          </div>` : ''}

        ${sympyHtml}
        ${visualHtml}

        <div class="wb-board-foot">
          <div class="wb-board-src">出处：${escapeHtml(s.provenance.source)} · ${reviewersText}</div>
          <button type="button" class="te-src-open-btn" onclick="openSop('${escapeHtml(s.id)}')">完整 SOP 档案 →</button>
        </div>
      </aside>`;
  }

  const STEP_CHECK_KEY = 'jtyx_step_checks_v1';

  function readAllStepChecks() {
    try {
      const raw = localStorage.getItem(STEP_CHECK_KEY);
      const obj = raw ? JSON.parse(raw) : {};
      return (obj && typeof obj === 'object') ? obj : {};
    } catch (_) { return {}; }
  }

  function readStepChecks(sopId) {
    const all = readAllStepChecks();
    return (all[sopId] && typeof all[sopId] === 'object') ? all[sopId] : {};
  }

  window.toggleStepUnderstood = function (sopId, stepIdx, btnEl) {
    const all = readAllStepChecks();
    if (!all[sopId] || typeof all[sopId] !== 'object') all[sopId] = {};
    const next = !all[sopId][stepIdx];
    if (next) all[sopId][stepIdx] = true;
    else delete all[sopId][stepIdx];
    try { localStorage.setItem(STEP_CHECK_KEY, JSON.stringify(all)); } catch (_) {}

    const card = btnEl ? btnEl.closest('.wb-step-card') : null;
    if (card) card.classList.toggle('is-understood', next);
    if (btnEl) {
      btnEl.classList.toggle('on', next);
      btnEl.textContent = next ? '✓ 已懂' : '听懂了';
    }

    const board = document.getElementById('wbBoard');
    if (board) {
      const cards = board.querySelectorAll('.wb-step-card');
      const total = cards.length;
      const done = board.querySelectorAll('.wb-step-card.is-understood').length;
      const stat = document.getElementById('wbConfirmStat');
      const fill = document.getElementById('wbConfirmFill');
      if (stat) stat.innerHTML = `已确认 <b>${done}</b> / ${total} 步`;
      if (fill) fill.style.width = `${total ? Math.round((done / total) * 100) : 0}%`;
    }
    if (next && typeof window.recordStudyTouch === 'function') {
      window.recordStudyTouch(sopId);
    }
  };

  window.focusSopStepCard = function (stepIdx) {
    const board = document.getElementById('wbBoard');
    if (board) {
      const card = board.querySelector(`.wb-step-card[data-step-idx="${stepIdx}"]`);
      if (card) {
        card.scrollIntoView({ behavior: 'smooth', block: 'center' });
        card.classList.remove('is-pulse');
        void card.offsetWidth;
        card.classList.add('is-pulse');
        setTimeout(() => card.classList.remove('is-pulse'), 2000);
      }
    }
    if (typeof window.askStuckStep === 'function') {
      window.askStuckStep(stepIdx);
    }
  };

  function renderTeacherExplain(ctx, mountId) {
    // ctx: { sop, question, res }
    const host = mountId
      ? document.getElementById(mountId)
      : (document.getElementById('teacherExplainHost') || document.getElementById('resultShell'));
    if (!host) return;
    dualCompareMode = false;
    abortDualExplain();
    const shell = document.getElementById('resultShell');
    if (shell) {
      shell.classList.remove('is-dual-wide');
      shell.classList.add('is-workbench-wide');
    }
    if (explanation) explanation.controller.abort();
    explanation = null;
    if (!ctx || !ctx.sop) { host.innerHTML = ''; return; }

    const cur = getActiveTeacher();
    const focusedId = focusedTeacherId(host);

    host.style.setProperty('--tc-accent', cur ? cur.accent : '#2563EB');
    host.style.setProperty('--tc-soft', cur ? cur.accentSoft : '#EFF4FF');

    const bookmarkBtnHtml = typeof window.renderNotebookActionBtn === 'function'
      ? window.renderNotebookActionBtn(ctx.sop.id, ctx.question)
      : '';

    host.innerHTML = `
      <div class="wb-workbench-grid">
        <div class="wb-podium-col">
          <div class="te-card">
            ${renderTeHead(cur, bookmarkBtnHtml)}
            ${renderVoiceBar('singleVoiceBar', cur, true)}
            <div class="te-body" id="teBody">
              ${cur
                ? `<div class="te-loading"><span class="te-dot"></span><span class="te-dot"></span><span class="te-dot"></span> <span class="te-loading-msg">正在读题…</span></div>`
                : `<div class="te-empty">
                     <div class="te-empty-title">选一位老师，马上开始讲</div>
                   </div>`}
            </div>
            ${renderStuckHelper(ctx, cur)}
          </div>
          <div id="variantDrillHost"></div>
        </div>
        ${renderDynamicBoard(ctx)}
      </div>`;

    restoreTeacherFocus(host, focusedId);
    if (typeof window.renderVariantDrillInto === 'function') {
      window.renderVariantDrillInto('variantDrillHost', ctx.sop.id, ctx.question);
    }
    if (typeof window.recordStudyTouch === 'function') {
      window.recordStudyTouch(ctx.sop.id);
    }
    if (typeof window.runSopSympyVerify === 'function') {
      const targetSopId = ctx.sop.id;
      setTimeout(() => {
        const card = document.getElementById('sympyCard');
        if (card && card.dataset.sopId === targetSopId) {
          window.runSopSympyVerify(targetSopId, 0);
        }
      }, 80);
    }
    if (typeof fitFormulasSoon === 'function') fitFormulasSoon(host);

    const body = host.querySelector('.te-body');
    const controller = new AbortController();
    explanation = { ctx, mountId, body, teacherId: cur?.id ?? null, controller };
    const loadingStages = ['正在读题…', '正在定位母题…', '正在组织讲法…'];
    let stageIdx = 0;
    const stageTimer = setInterval(() => {
      const msgEl = body.querySelector('.te-loading-msg');
      if (!msgEl || controller.signal.aborted) { clearInterval(stageTimer); return; }
      stageIdx = (stageIdx + 1) % loadingStages.length;
      msgEl.textContent = loadingStages[stageIdx];
    }, 900);
    if (cur) requestExplain(cur, ctx, body, controller.signal, 'singleVoiceBar').finally(() => clearInterval(stageTimer));
    else if (typeof fitFormulasSoon === 'function') fitFormulasSoon(host);
  }

  /**
   * SOP 核验信息 —— 折叠着藏起来。
   *
   * 为什么保留：讲解是 AI 生成的口语，学生/家长需要一个能对账的锚。
   * 为什么不展开：一展开就把老师的节奏打断了，主次要分明。
   */
  function renderStuckHelper(ctx, cur) {
    const s = ctx && ctx.sop;
    if (!s || !s.steps || !s.steps.length) return '';
    const whySteps = s.steps.map((st, idx) => ({ st, idx })).filter(x => x.st.why);
    if (!whySteps.length) return '';
    return `
      <div class="te-stuck" id="teStuckBox">
        <div class="te-stuck-head">
          <span class="te-stuck-title">听不懂随时打断追问</span>
          <span class="te-stuck-sub">点任意步骤或直接发问，语音会自动暂停并聚焦该步板书。</span>
        </div>
        <div class="te-stuck-btns">
          ${whySteps.slice(0, 5).map(({ st, idx }) => `
            <button type="button" class="te-stuck-btn" onclick="askStuckStep(${idx}, this)">第 ${idx + 1} 步 · ${renderInlineTitle(st.title)}</button>
          `).join('')}
        </div>
        <div class="te-followup-row">
          <input type="text" class="te-followup-input" id="teFollowupInput"
                 placeholder="直接打断发问，如：为什么这步不能直接用等价无穷小？"
                 onkeydown="if(event.key==='Enter'){event.preventDefault(); askCustomFollowup();}" />
          <button type="button" class="te-followup-send" onclick="askCustomFollowup()">打断追问</button>
        </div>
        <div class="te-stuck-answer" id="teStuckAnswer" style="display:none"></div>
      </div>`;
  }

  window.askStuckStep = function (stepIdx, btnEl) {
    const ctx = window.__lastSolved;
    const box = document.getElementById('teStuckAnswer');
    if (!ctx || !ctx.sop || !box) return;
    const st = ctx.sop.steps[stepIdx];
    if (!st) return;
    pauseExplainForFollowup(`已暂停语音 · 正在细讲第 ${stepIdx + 1} 步`);
    highlightBoardStep(stepIdx, false, true);
    setVoiceSliderToStep('singleVoiceBar', ctx.sop, stepIdx);
    document.querySelectorAll('.te-stuck-btn').forEach(b => b.classList.remove('active'));
    if (btnEl && btnEl.classList.contains('te-stuck-btn')) btnEl.classList.add('active');
    const pitHint = ctx.sop.pitfalls && ctx.sop.pitfalls[0]
      ? `\n\n**避坑提示**：${ctx.sop.pitfalls[Math.min(stepIdx, ctx.sop.pitfalls.length - 1)]}`
      : '';
    const content = (st.why || st.body || '这一步紧承上一步条件展开即可。') + pitHint;
    box.style.display = 'block';
    box.innerHTML = `
      <div class="te-stuck-ans-top">
        <span class="te-stuck-ans-title">打断细讲 · 第 ${stepIdx + 1} 步（${renderInlineTitle(st.title)}）</span>
        <button type="button" class="te-stuck-resume" onclick="resumeExplainSpeech()">▶ 继续听讲</button>
      </div>
      <div class="te-stuck-ans-body">${typeof md === 'function' ? md(content) : escapeHtml(content)}</div>`;
    if (typeof fitFormulasSoon === 'function') fitFormulasSoon(box);
  };

  window.askCustomFollowup = function () {
    const ctx = window.__lastSolved;
    const inp = document.getElementById('teFollowupInput');
    const box = document.getElementById('teStuckAnswer');
    if (!ctx || !ctx.sop || !inp || !box) return;
    const q = inp.value.trim();
    if (!q) { inp.focus(); return; }
    pauseExplainForFollowup('已暂停语音 · 正在回答你的追问');

    const s = ctx.sop;
    let matchedStepIdx = -1;
    const stepNumM = q.match(/第\s*([1-9])\s*步/);
    if (stepNumM) matchedStepIdx = Number(stepNumM[1]) - 1;
    if (matchedStepIdx < 0 || !s.steps[matchedStepIdx]) {
      let bestScore = -1;
      s.steps.forEach((st, idx) => {
        const blob = (st.title + ' ' + st.body + ' ' + (st.why || '')).toLowerCase();
        let sc = 0;
        for (const token of q.toLowerCase().split(/[\s，。？！,?!]+/).filter(x => x.length >= 2)) {
          if (blob.includes(token)) sc += 2;
        }
        if (sc > bestScore) { bestScore = sc; matchedStepIdx = idx; }
      });
      if (bestScore <= 0) matchedStepIdx = 0;
    }

    const st = s.steps[matchedStepIdx];
    const isPitfallQ = /错|坑|不能|等价|直接|为什么|漏/.test(q);
    highlightBoardStep(matchedStepIdx, isPitfallQ && /错|坑/.test(q), true);
    const cur = getActiveTeacher();
    const prefix = cur && cur.id === 'songhao'
      ? '好问题，我们先停一下，把你卡住的这个点单独拎出来讲透：'
      : '抓得很准，直击核心给你拆一下这个疑问：';
    const pieces = [
      prefix,
      `**对应步骤（第 ${matchedStepIdx + 1} 步 · ${st.title}）**：${st.why || st.body}`,
    ];
    if (isPitfallQ && s.pitfalls && s.pitfalls.length) {
      pieces.push(`**高频避坑对照**：${s.pitfalls.slice(0, 2).join('；')}`);
    }
    if (/验算|例子|数|试/.test(q) && s.verification && s.verification.body) {
      pieces.push(`**验算切入**：${s.verification.body}`);
    }
    box.style.display = 'block';
    box.innerHTML = `
      <div class="te-stuck-ans-top">
        <span class="te-stuck-ans-title">追问解答 · 「${escapeHtml(q)}」</span>
        <button type="button" class="te-stuck-resume" onclick="resumeExplainSpeech()">▶ 继续听讲</button>
      </div>
      <div class="te-stuck-ans-body">${typeof md === 'function' ? md(pieces.join('\n\n')) : escapeHtml(pieces.join('\n\n'))}</div>`;
    inp.value = '';
    if (typeof fitFormulasSoon === 'function') fitFormulasSoon(box);
  };

  function renderSopMeta(ctx) {
    const s = ctx.sop;
    const reviewersText = (s.provenance.reviewers || []).map(r => {
      const role = String(r.role || '').trim();
      return escapeHtml(role && !role.includes('审校') ? `${r.name} ${role}审校` : `${r.name} ${role || '审校'}`);
    }).join('、');

    return `
      <div class="te-src">
        <details>
          <summary>
            <span class="te-src-title">讲法来源 · ${escapeHtml(s.subcategory)} · v${s.version} · 共 ${s.steps.length} 步</span>
            <span class="te-src-hint">查看标准推导与验算</span>
            <span class="te-src-caret">▼</span>
          </summary>
          <div class="te-src-body">
            <div class="te-src-steps">
              ${s.steps.map((st, i) => `
                <div class="te-src-step-card">
                  <div class="te-src-step-head">
                    <span class="te-src-num">${i + 1}</span>
                    <span class="te-src-step-title">${renderInlineTitle(st.title)}${typeof window.renderStepKeyBadge === 'function' ? ' ' + window.renderStepKeyBadge(st) : ''}</span>
                  </div>
                  ${st.why ? `<div class="te-src-step-why"><b>为什么：</b>${md(st.why)}</div>` : ''}
                  ${st.body ? `
                    <details class="te-src-step-more">
                      <summary>展开标准推导</summary>
                      <div class="te-src-step-formula">${md(st.body)}</div>
                    </details>` : ''}
                </div>`).join('')}
            </div>

            ${s.verification && s.verification.body ? `
              <div class="te-src-verify">
                <b>必做验算 · ${escapeHtml(s.verification.method || '结果核对')}</b>
                <div class="te-src-verify-body">${md(s.verification.body)}</div>
              </div>` : ''}

            ${s.pitfalls && s.pitfalls.length ? `
              <div class="te-src-pit">
                <b>这题最容易错的地方</b>
                <ul>${s.pitfalls.map(p => `<li>${md(p)}</li>`).join('')}</ul>
              </div>` : ''}

            <div class="te-src-foot-row">
              <div class="te-src-foot">
                出处：${escapeHtml(s.provenance.source)} · ${reviewersText}
              </div>
              <button type="button" class="te-src-open-btn" onclick="openSop('${escapeHtml(s.id)}')">查看完整 SOP 档案 →</button>
            </div>
          </div>
        </details>
      </div>`;
  }

  function renderTeacherSwitch(activeId, onClick) {
    return TEACHERS.map(t => {
      const on = t.id === activeId;
      return `
        <button type="button" class="${on ? 'on' : ''}" aria-pressed="${on}"
                style="--tc-accent:${t.accent}" data-teacher-id="${t.id}" onclick="${onClick}('${t.id}')">
          <span class="te-sw-ava" aria-hidden="true">${renderAvatarContent(t)}</span>
          ${on ? '<span aria-hidden="true">✓</span> ' : ''}${escapeHtml(t.name)}
        </button>`;
    }).join('');
  }

  function renderTeHead(t, extraBtnHtml) {
    return `
      <div class="te-head">
        <div class="te-avatar">${renderAvatarContent(t, true)}</div>
        <div>
          <div class="te-name">${t ? escapeHtml(t.name) : '尚未选择老师'}</div>
          <div class="te-meta">${t ? escapeHtml(t.tagline) : '选择讲解老师'}</div>
        </div>
        <div class="te-switch" role="group" aria-label="换一位老师讲">
          ${renderTeacherSwitch(t?.id, 'switchExplainTeacher')}
          <button type="button" class="te-dual-btn" onclick="toggleDualExplain(true)" title="同一道题，两种讲法">⇄ 双师对照</button>
          ${extraBtnHtml || ''}
        </div>
      </div>`;
  }

  function switchExplainTeacher(id) {
    if (!getTeacher(id)) return;
    if (getActiveTeacher()?.id === id && explanation?.body.isConnected) {
      // 点击当前老师可重试本次讲解。
      renderTeacherExplain(explanation.ctx, explanation.mountId);
    } else {
      setActiveTeacher(id);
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
  async function requestExplain(t, ctx, body, signal, voiceBarId) {
    let acc = '';
    const stillMine = () => !signal.aborted && body.isConnected;

    const setVoiceBarError = msg => {
      if (!voiceBarId) return;
      const bar = document.getElementById(voiceBarId);
      if (!bar) return;
      const st = bar.querySelector('.te-voice-status');
      if (st) st.textContent = msg;
    };

    const buildStyledFallback = (teacher, sop) => {
      if (!sop || !Array.isArray(sop.steps) || !sop.steps.length) return '';
      const isMilo = teacher && teacher.id === 'songhao';
      const lines = [];
      if (isMilo) {
        // AI Milo：慢慢讲 · 理顺思路 + 完整依据 + 验算收口
        lines.push(`这道题我们不急着动笔，先把条件理顺，一步一步来。`);
        if (sop.thinkingAnchor && sop.thinkingAnchor.trim()) {
          lines.push(`**破题切入**：${sop.thinkingAnchor.trim()}`);
        }
        sop.steps.forEach((st, idx) => {
          const parts = [`**第 ${idx + 1} 步｜${st.title}**`, st.body];
          if (st.why && st.why.trim()) parts.push(`**为什么要这样做？** ${st.why.trim()}`);
          lines.push(parts.join('\n\n'));
        });
        if (Array.isArray(sop.pitfalls) && sop.pitfalls.length) {
          lines.push(`**容易踩坑的地方**\n\n` + sop.pitfalls.map(p => `• ${p}`).join('\n\n'));
        }
        if (sop.verification && sop.verification.body && sop.verification.body.trim()) {
          lines.push(`**再验算一遍**\n\n${sop.verification.body.trim()}`);
        }
        if (sop.answer && sop.answer.latex) {
          lines.push(`**最终答案**：$${sop.answer.latex}$`);
        }
      } else {
        // AI Clara：直奔解法 · 认准题型 + 核心步骤 + 一句避坑
        lines.push(`认准题型 **${sop.subcategory || ''}**，直接按主线拆到最简。`);
        sop.steps.forEach((st, idx) => {
          lines.push(`**${idx + 1}. ${st.title}**\n\n${st.body}`);
        });
        if (Array.isArray(sop.pitfalls) && sop.pitfalls.length) {
          lines.push(`**避坑一句话**：${sop.pitfalls[0]}`);
        }
        if (sop.answer && sop.answer.latex) {
          lines.push(`**最终答案**：$${sop.answer.latex}$`);
        }
      }
      return lines.join('\n\n');
    };

    const finalizeExplain = text => {
      if (!stillMine()) return;
      body.classList.remove('te-streaming');
      let rendered = md(text);
      // 避免 KaTeX 行内公式后的中文标点（如句号、逗号）孤零零掉到下一行
      rendered = rendered.replace(/(<\/span>)([。，、；：！？])/g, '<span style="white-space:nowrap">$1$2</span>');
      body.innerHTML = rendered;
      if (voiceBarId) {
        explainTextCache[voiceBarId] = text;
        const bar = document.getElementById(voiceBarId);
        if (bar) {
          bar.classList.remove('is-disabled');
          const btn = bar.querySelector('.te-voice-btn');
          if (btn) btn.disabled = false;
          const st = bar.querySelector('.te-voice-status');
          if (st) st.textContent = '语音已就绪，点一下就能听。';
        }
      }
      if (typeof renderMathIn === 'function') renderMathIn(body);
      else if (window.renderMathInElement) renderMathInElement(body);
      if (typeof fitFormulas === 'function') requestAnimationFrame(() => fitFormulas(body));
    };

    // 静态托管（如 GitHub Pages）无法响应 POST /api/explain/stream，自动回退读取预生成的精讲 JSON
    const tryStaticFallback = async () => {
      try {
        const staticUrl = `data/explanations/${encodeURIComponent(t.id)}__${encodeURIComponent(ctx.sop.id)}.json?v=20261219h`;
        const sr = await fetch(staticUrl, { signal });
        if (sr.ok) {
          const sj = await sr.json();
          if (sj && typeof sj.text === 'string' && sj.text.trim()) {
            // 双师对照模式下，若检测到两位老师预生成稿一模一样（212 对旧同稿），自动切换为真实风格差异讲法
            if (dualCompareMode && ctx.sop && Array.isArray(ctx.sop.steps) && ctx.sop.steps.length) {
              const otherId = t.id === 'songhao' ? 'kira' : 'songhao';
              try {
                const or = await fetch(`data/explanations/${encodeURIComponent(otherId)}__${encodeURIComponent(ctx.sop.id)}.json?v=20261219h`, { signal });
                if (or.ok) {
                  const oj = await or.json();
                  if (oj && typeof oj.text === 'string' && oj.text.trim() === sj.text.trim()) {
                    const styled = buildStyledFallback(t, ctx.sop);
                    if (styled) {
                      finalizeExplain(styled);
                      return true;
                    }
                  }
                }
              } catch (_) {}
            }
            finalizeExplain(sj.text);
            return true;
          }
        }
      } catch (_) {}
      // 兜底：新导入的 SOP 尚未预生成静态讲稿时，直接用精简步骤按老师风格生成讲台内容
      const styled = buildStyledFallback(t, ctx.sop);
      if (styled) {
        finalizeExplain(styled);
        return true;
      }
      return false;
    };

    let res;
    try {
      if (window.__HAS_BACKEND === false || (typeof location !== 'undefined' && location.hostname.endsWith('github.io'))) {
        if (await tryStaticFallback()) return;
      }
      res = await apiFetch('api/explain/stream', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal,
        body: JSON.stringify({
          teacherId: t.id,
          sopId: ctx.sop.id,
          question: ctx.question || ctx.sop.subcategory,
        }),
      });
    } catch (e) {
      if (!stillMine()) return;
      if (await tryStaticFallback()) return;
      if (!stillMine()) return;
      setVoiceBarError('讲解加载中断 · 请点击重试');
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

    if (!stillMine()) {
      if (res.body && !signal.aborted) await res.body.cancel().catch(() => {});
      return;
    }

    if (!res.ok || !res.body) {
      if (res.status === 404 || res.status === 405 || res.status === 501 || res.status === 503) {
        if (await tryStaticFallback()) return;
      }
      if (!stillMine()) return;
      let msg = `HTTP ${res.status}`;
      if (res.status === 403) {
        msg = '访问链接不完整或已失效，请用完整的分享链接重新打开页面';
      } else if (res.status === 503) {
        msg = '讲解服务暂不可用，请稍后重试';
      } else {
        try { const j = await res.json(); if (j.error) msg = j.error; } catch (_) {}
      }
      if (stillMine()) {
        setVoiceBarError('语音服务暂未就绪');
        body.innerHTML = `<div class="te-err">${escapeHtml(msg)}</div>`;
      }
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
        if (!stillMine()) {
          await reader.cancel().catch(() => {});
          return;
        }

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

    if (!stillMine()) return;

    body.classList.remove('te-streaming');

    if (error) {
      setVoiceBarError('讲解生成中断 · 请重试');
      body.innerHTML = acc
        ? md(acc) + `<div class="te-err" style="margin-top:10px">${escapeHtml(error)}</div>`
        : `<div class="te-err">${escapeHtml(error)}</div>`;
      if (acc && typeof renderMathIn === 'function') renderMathIn(body);
      return;
    }

    if (!acc.trim()) {
      setVoiceBarError('未收到讲解内容');
      body.innerHTML = `<div class="te-err">这次没生成出内容，可以再试一次</div>`;
      return;
    }

    // 收尾：一次性渲染成完整的 markdown + 公式，并激活语音讲解播放条
    finalizeExplain(acc);
  }

  /* ── 暴露 ── */
  window.toggleExplainSpeech = toggleExplainSpeech;
  window.stopExplainSpeech = stopExplainSpeech;
  window.pauseExplainForFollowup = pauseExplainForFollowup;
  window.resumeExplainSpeech = resumeExplainSpeech;
  window.cycleExplainSpeed = cycleExplainSpeed;
  window.scrubExplainAudio = scrubExplainAudio;
  window.seekExplainToStep = seekExplainToStep;
  window.highlightBoardStep = highlightBoardStep;
  window.toggleDualExplain = toggleDualExplain;
  window.pokeTeacherMascot = pokeTeacherMascot;
  window.renderMascotSvg = renderMascotSvg;
  window.playTeacherGreeting = playTeacherGreeting;
  window.dismissTeacherGreeting = dismissTeacherGreeting;
  window.getSubscribedTeachers = getSubscribedTeachers;
  window.getActiveTeacher = getActiveTeacher;
  window.toggleSubscribeTeacher = toggleSubscribeTeacher;
  window.setActiveTeacher = setActiveTeacher;
  window.getSubscribedTeacher = getActiveTeacher;
  window.subscribeTeacher = subscribeTeacher;
  window.renderTeacherRow = renderTeacherRow;
  window.toggleTeacher = toggleSubscribeTeacher;
  window.openTeacherSolver = openTeacherSolver;
  window.manageTeacherSubscriptions = manageTeacherSubscriptions;
  window.renderSolverTeacher = renderSolverTeacher;
  window.clearTeacher = clearTeacher;
  window.renderTeacherExplain = renderTeacherExplain;
  window.switchExplainTeacher = switchExplainTeacher;
})();
