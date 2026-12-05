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
  const explainTextCache = {};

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
        ? '<span class="te-voice-ico">■</span><span>停止语音</span>'
        : `<span class="te-voice-ico">▶</span><span>听 ${escapeHtml(shortName)} 讲这题</span>`;
      btn.setAttribute('aria-pressed', playing ? 'true' : 'false');
    }
    if (st && statusText !== undefined) st.textContent = statusText;
  }

  function stopExplainSpeech() {
    explainSpeechSession++;
    if (explainAudioEl) {
      try { explainAudioEl.pause(); explainAudioEl.currentTime = 0; } catch (_) {}
      explainAudioEl = null;
    }
    try { window.speechSynthesis?.cancel(); } catch (_) {}
    if (explainSpeechBarId) {
      updateVoiceBarUI(explainSpeechBarId, false, '语音已就绪，点一下就能听。');
      explainSpeechBarId = null;
    }
  }

  function fmtSec(sec) {
    if (!Number.isFinite(sec) || sec < 0) return '00:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function toggleExplainSpeech(barId, teacherId) {
    if (explainSpeechBarId === barId) {
      stopExplainSpeech();
      return;
    }
    const rawText = explainTextCache[barId];
    const t = getTeacher(teacherId);
    if (!rawText || !t) return;

    stopTeacherGreeting();
    stopExplainSpeech();

    const mySession = ++explainSpeechSession;
    explainSpeechBarId = barId;

    // 优先播放预生成的真人级神经语音 MP3（assets/audio/explain/{teacherId}__{sopId}.mp3）
    const sopId = window.__lastSolved?.sop?.id || '';
    const mapped = window.EXPLAIN_AUDIO_MAP && window.EXPLAIN_AUDIO_MAP[`${teacherId}__${sopId}`];
    const audioUrl = mapped || (sopId ? `assets/audio/explain/${teacherId}__${sopId}.mp3` : '');
    if (audioUrl && typeof Audio !== 'undefined') {
      updateVoiceBarUI(barId, true, '正在加载老师语音…');
      const a = new Audio(audioUrl);
      explainAudioEl = a;
      a.ontimeupdate = () => {
        if (mySession !== explainSpeechSession) return;
        const dur = a.duration ? ` / ${fmtSec(a.duration)}` : '';
        updateVoiceBarUI(barId, true, `正在语音讲解 · ${fmtSec(a.currentTime)}${dur}`);
      };
      a.onended = () => { if (mySession === explainSpeechSession) stopExplainSpeech(); };
      a.onerror = () => {
        if (mySession === explainSpeechSession) {
          explainAudioEl = null;
          speakExplainText(barId, t, rawText, mySession);
        }
      };
      a.play().catch(() => {
        if (mySession === explainSpeechSession) {
          explainAudioEl = null;
          speakExplainText(barId, t, rawText, mySession);
        }
      });
      return;
    }

    speakExplainText(barId, t, rawText, mySession);
  }

  function speakExplainText(barId, t, rawText, mySession) {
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
    try { window.speechSynthesis.cancel(); } catch (_) {}

    let idx = 0;
    function nextSeg() {
      if (mySession !== explainSpeechSession) return;
      if (idx >= segments.length) {
        stopExplainSpeech();
        return;
      }
      const seg = segments[idx++];
      updateVoiceBarUI(barId, true, `正在语音讲解 · 第 ${idx} / ${segments.length} 句`);
      const u = new SpeechSynthesisUtterance(seg);
      u.lang = 'zh-CN';
      if (chosenVoice) u.voice = chosenVoice;
      const isQ = /[？?]$/.test(seg);
      u.rate = Math.min(1.35, Math.max(0.8, baseRate));
      u.pitch = Math.min(1.4, Math.max(0.75, basePitch + (isQ ? 0.06 : 0)));
      u.onend = () => { if (mySession === explainSpeechSession) setTimeout(nextSeg, 110); };
      u.onerror = () => { if (mySession === explainSpeechSession) stopExplainSpeech(); };
      try { window.speechSynthesis.speak(u); } catch (_) { stopExplainSpeech(); }
    }
    nextSeg();
  }

  function renderVoiceBar(barId, t) {
    if (!t) return '';
    const shortName = (t.name || '老师').replace(/^AI\s+/i, '');
    return `
      <div class="te-voice-bar is-disabled" id="${barId}" data-teacher-name="${escapeHtml(t.name)}">
        <button type="button" class="te-voice-btn" disabled aria-pressed="false"
                onclick="toggleExplainSpeech('${barId}', '${t.id}')">
          <span class="te-voice-ico">▶</span><span>听 ${escapeHtml(shortName)} 讲这题</span>
        </button>
        <span class="te-voice-wave" aria-hidden="true"><i></i><i></i><i></i></span>
        <span class="te-voice-status">正在组织讲法…</span>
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
      const el = document.querySelector(`.teacher-card[data-teacher-id="${id}"] .mascot-wrap`);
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

    host.innerHTML = list.map(t => {
      const on = t.id === current?.id;
      return `
      <button type="button" class="teacher-card ${on ? 'on' : ''}"
              style="--tc-accent:${t.accent};--tc-soft:${t.accentSoft}"
              data-teacher-id="${t.id}" onclick="toggleSubscribeTeacher('${t.id}')"
              role="checkbox" aria-checked="${on}">
        <span class="teacher-badge"><span aria-hidden="true">${on ? '☑' : '☐'}</span> ${on ? '已订阅 ✓' : '点击订阅'}</span>
        <div class="teacher-card-top">
          <div class="teacher-avatar">${renderAvatarContent(t, true)}</div>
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
    actions.querySelector('[role="status"]').textContent = `当前已订阅：${current?.name ?? '未订阅'}`;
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
    host.innerHTML = `
      <div class="solver-tutor-grid" role="radiogroup" aria-label="选择讲解老师">
        ${TEACHERS.map(t => {
          const on = t.id === activeId;
          return `
            <button type="button" class="solver-tutor-card ${on ? 'on' : ''}"
                    data-teacher-id="${t.id}" role="radio" aria-checked="${on}"
                    onclick="setActiveTeacher('${t.id}')">
              <span class="solver-tutor-ava">${renderAvatarContent(t, false)}</span>
              <span class="solver-tutor-info">
                <span class="solver-tutor-name">${escapeHtml(t.name)}</span>
                <span class="solver-tutor-tag">${escapeHtml(t.tagline)}</span>
              </span>
              <span class="solver-tutor-state">${on ? '正在讲' : '让 ' + escapeHtml((t.name || '').replace(/^AI\s+/i, '')) + ' 讲'}</span>
            </button>`;
        }).join('')}
      </div>`;
    restoreTeacherFocus(host, focusedId);
    if (typeof window.syncSolverTeacherHint === 'function') {
      window.syncSolverTeacherHint(activeId);
    }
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
              ${renderVoiceBar('dualVoice-' + t.id, t)}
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

  function renderTeacherExplain(ctx, mountId) {
    // ctx: { sop, question, res }
    const host = mountId
      ? document.getElementById(mountId)
      : (document.getElementById('teacherExplainHost') || document.getElementById('resultShell'));
    if (!host) return;
    dualCompareMode = false;
    abortDualExplain();
    const shell = document.getElementById('resultShell');
    if (shell) shell.classList.remove('is-dual-wide');
    if (explanation) explanation.controller.abort();
    explanation = null;
    if (!ctx || !ctx.sop) { host.innerHTML = ''; return; }

    const cur = getActiveTeacher();
    const focusedId = focusedTeacherId(host);

    host.style.setProperty('--tc-accent', cur ? cur.accent : '#2563EB');
    host.style.setProperty('--tc-soft', cur ? cur.accentSoft : '#EFF4FF');

    host.innerHTML = `
      <div class="te-card">
        ${renderTeHead(cur)}
        ${renderVoiceBar('singleVoiceBar', cur)}
        <div class="te-body" id="teBody">
          ${cur
            ? `<div class="te-loading"><span class="te-dot"></span><span class="te-dot"></span><span class="te-dot"></span> <span class="te-loading-msg">正在读题…</span></div>`
            : `<div class="te-empty">
                 <div class="te-empty-title">选一位老师，马上开始讲</div>
               </div>`}
        </div>
        ${renderStuckHelper(ctx, cur)}
        ${renderSopMeta(ctx)}
      </div>`;

    restoreTeacherFocus(host, focusedId);
    const body = host.querySelector('.te-body');
    const controller = new AbortController();
    explanation = { ctx, mountId, body, teacherId: cur?.id ?? null, controller };
    const loadingStages = ['正在读题…', '正在定位母题…', '正在组织讲法…'];
    let stageIdx = 0;
    const stageTimer = setInterval(() => {
      const msgEl = body.querySelector('.te-loading-msg');
      if (!msgEl || signal.aborted) { clearInterval(stageTimer); return; }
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
          <span class="te-stuck-title">卡住了？点一下那一步。</span>
          <span class="te-stuck-sub">点一步，换个说法再讲一遍。</span>
        </div>
        <div class="te-stuck-btns">
          ${whySteps.slice(0, 4).map(({ st, idx }) => `
            <button type="button" class="te-stuck-btn" onclick="askStuckStep(${idx}, this)">第 ${idx + 1} 步 · ${escapeHtml(st.title)}</button>
          `).join('')}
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
    document.querySelectorAll('.te-stuck-btn').forEach(b => b.classList.remove('active'));
    if (btnEl) btnEl.classList.add('active');
    const content = st.why || st.body || '卡住的地方，往往就是关键处。这一步紧承上一步条件展开即可。';
    box.style.display = 'block';
    box.innerHTML = `
      <div class="te-stuck-ans-title">一句话说清 · 第 ${stepIdx + 1} 步</div>
      <div class="te-stuck-ans-body">${typeof md === 'function' ? md(content) : escapeHtml(content)}</div>`;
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
                    <span class="te-src-step-title">${escapeHtml(st.title)}</span>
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

  function renderTeHead(t) {
    return `
      <div class="te-head">
        <div class="te-avatar">${renderAvatarContent(t, true)}</div>
        <div>
          <div class="te-name">${t ? escapeHtml(t.name) : '未订阅老师'}</div>
          <div class="te-meta">${t ? escapeHtml(t.tagline) : '选择后自动订阅'}</div>
        </div>
        <div class="te-switch" role="group" aria-label="换一位老师讲">
          ${renderTeacherSwitch(t?.id, 'switchExplainTeacher')}
          <button type="button" class="te-dual-btn" onclick="toggleDualExplain(true)" title="同一道题，两种讲法">⇄ 同一道题，两种讲法</button>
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

    let res;
    try {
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
      setVoiceBarError('讲解加载中断 · 请点击重试');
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

    if (!stillMine()) {
      if (res.body && !signal.aborted) await res.body.cancel().catch(() => {});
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
    body.innerHTML = md(acc);
    if (voiceBarId) {
      explainTextCache[voiceBarId] = acc;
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
  }

  /* ── 暴露 ── */
  window.toggleExplainSpeech = toggleExplainSpeech;
  window.stopExplainSpeech = stopExplainSpeech;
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
