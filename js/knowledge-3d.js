/**
 * 精题研习 · 3D 考研数学知识星图引擎（纯原生 Canvas 3D + 2D 平面切换 + 高清公式抽屉）
 *
 * 特点：
 *   - 零外部库、离线秒开、高分屏 DPR 抗锯齿、60fps 惯性拖拽旋转
 *   - 实时读取错题本与变式小测记录（localStorage），自动点亮「已攻克 / 薄弱预警 / 待刷」状态
 *   - 支持 3D 星图 ⇄ 2D 平面防晕眩一键切换、学科星系筛选、公式关键词定位、点击直达双师精讲或 SymPy 试算
 */
(function () {
  const NB_KEY = 'jtyx_notebook_v1';
  const STATS_KEY = 'jtyx_study_stats_v1';

  let mounted = false;
  let canvas = null;
  let ctx = null;
  let rafId = null;

  // 相机与交互状态
  let mode = '3d'; // '3d' | '2d'
  let autoOrbit = true;
  let yaw = 0.42;
  let pitch = 0.24;
  let targetYaw = null;
  let targetPitch = null;
  let velYaw = 0;
  let velPitch = 0;
  let zoom = 1.0;
  let dragging = false;
  let movedDuringDrag = false;
  let lastX = 0;
  let lastY = 0;

  let filterMode = 'all'; // 'all' | 'calc' | 'linalg' | 'prob' | 'sop' | 'weak'
  let searchQuery = '';
  let hoveredId = null;
  let selectedId = 'sop-calc-lim-taylor';
  let projectedCache = [];

  // 固定种子背景星尘（不闪烁）
  const BG_STARS = Array.from({ length: 75 }, (_, i) => ({
    x: ((i * 73 + 19) % 100) / 100,
    y: ((i * 41 + 37) % 100) / 100,
    r: 0.7 + ((i * 17) % 10) * 0.12,
    a: 0.14 + ((i * 29) % 10) * 0.035,
  }));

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

  function getGraph() {
    return window.KNOWLEDGE_GRAPH || { subjects: {}, nodes: [], edges: [] };
  }

  function readStudyMaps() {
    let nb = [], stats = {};
    try { nb = JSON.parse(localStorage.getItem(NB_KEY) || '[]') || []; } catch (_) {}
    try { stats = JSON.parse(localStorage.getItem(STATS_KEY) || '{}') || {}; } catch (_) {}
    return { nb: Array.isArray(nb) ? nb : [], stats };
  }

  /* 判断单个 SOP 节点的实时学情状态：weak | mastered | ready | topic */
  function getNodeMastery(node, study) {
    if (!node.sopId) return node.tier;
    const hasPendingErr = study.nb.some(x => x.sopId === node.sopId && x.status !== 'mastered');
    const st = study.stats[node.sopId];
    if (hasPendingErr) return 'weak';
    if (st && st.wrong > st.right && st.wrong > 0) return 'weak';
    if (st && st.right >= 1 && !hasPendingErr) return 'mastered';
    return 'ready';
  }

  function nodeMatchesQuery(node, q) {
    if (!q) return true;
    const tokens = q.toLowerCase().trim().split(/\s+/).filter(Boolean);
    if (!tokens.length) return true;
    const blob = [
      node.label,
      node.summary,
      node.pitfall,
      (node.formulas || []).map(f => f.name + ' ' + f.latex + ' ' + (f.tip || '')).join(' '),
    ].join(' ').toLowerCase();
    return tokens.every(t => blob.includes(t));
  }

  function nodeVisibleInFilter(node, study) {
    if (filterMode === 'all') return true;
    if (filterMode === 'calc' || filterMode === 'linalg' || filterMode === 'prob') {
      return node.subject === filterMode;
    }
    if (filterMode === 'sop') return node.tier === 'sop' || node.tier === 'subject';
    if (filterMode === 'weak') {
      const m = getNodeMastery(node, study);
      return m === 'weak' || node.tier === 'subject';
    }
    return true;
  }

  function getNeighbors(nodeId) {
    const g = getGraph();
    const prereqs = [];
    const nexts = [];
    const crosses = [];
    const parents = [];
    const children = [];
    const byId = new Map(g.nodes.map(n => [n.id, n]));

    g.edges.forEach(e => {
      if (e.kind === 'prereq') {
        if (e.to === nodeId && byId.has(e.from)) prereqs.push({ node: byId.get(e.from), note: e.note });
        if (e.from === nodeId && byId.has(e.to)) nexts.push({ node: byId.get(e.to), note: e.note });
      } else if (e.kind === 'cross') {
        if (e.from === nodeId && byId.has(e.to)) crosses.push({ node: byId.get(e.to), note: e.note });
        else if (e.to === nodeId && byId.has(e.from)) crosses.push({ node: byId.get(e.from), note: e.note });
      } else if (e.kind === 'hierarchy') {
        if (e.to === nodeId && byId.has(e.from)) parents.push(byId.get(e.from));
        if (e.from === nodeId && byId.has(e.to)) children.push(byId.get(e.to));
      }
    });
    return { prereqs, nexts, crosses, parents, children };
  }

  /* ── 构建完整视图骨架 ── */
  function renderGraphView() {
    const root = document.getElementById('graphRoot');
    if (!root) return;

    const g = getGraph();
    const study = readStudyMaps();
    const weakCount = g.nodes.filter(n => getNodeMastery(n, study) === 'weak').length;
    const masteredCount = g.nodes.filter(n => getNodeMastery(n, study) === 'mastered').length;
    const formulaCount = g.nodes.reduce((sum, n) => sum + ((n.formulas && n.formulas.length) || 0), 0);

    if (!mounted || !document.getElementById('kgCanvas')) {
      root.innerHTML = `
        <div class="kg-shell">
          <div class="kg-top">
            <div>
              <div class="kg-kicker">3D 知识星图 · 母题依赖网 & 全套必背公式</div>
              <h1 class="kg-h1">考研数学三维知识图谱</h1>
            </div>
            <div class="kg-kpi-row">
              <span class="kg-kpi"><b>${g.nodes.length}</b> 核心节点</span>
              <span class="kg-kpi"><b>${formulaCount}+</b> 高频公式</span>
              <span class="kg-kpi is-ok"><b>${masteredCount}</b> 已攻克</span>
              <span class="kg-kpi is-warn"><b>${weakCount}</b> 薄弱预警</span>
            </div>
          </div>

          <div class="kg-controls">
            <div class="kg-filter-pills" role="group" aria-label="按学科或学情筛选星图">
              <button type="button" class="kg-pill ${filterMode === 'all' ? 'on' : ''}" onclick="setGraphFilter('all', this)">全部星系</button>
              <button type="button" class="kg-pill ${filterMode === 'calc' ? 'on' : ''}" onclick="setGraphFilter('calc', this)">高等数学</button>
              <button type="button" class="kg-pill ${filterMode === 'linalg' ? 'on' : ''}" onclick="setGraphFilter('linalg', this)">线性代数</button>
              <button type="button" class="kg-pill ${filterMode === 'prob' ? 'on' : ''}" onclick="setGraphFilter('prob', this)">概率论</button>
              <button type="button" class="kg-pill ${filterMode === 'sop' ? 'on' : ''}" onclick="setGraphFilter('sop', this)">11 条审校母题</button>
              <button type="button" class="kg-pill ${filterMode === 'weak' ? 'on' : ''}" onclick="setGraphFilter('weak', this)">薄弱预警 (${weakCount})</button>
            </div>
            <div class="kg-tools-right">
              <input type="search" id="kgSearchInput" class="kg-search" value="${esc(searchQuery)}"
                     placeholder="搜考点或公式（如：泰勒、二次型、极坐标、方差）…"
                     oninput="onGraphSearch(this.value)" />
              <div class="kg-mode-seg" role="group" aria-label="切换 3D 或 2D 视图">
                <button type="button" class="kg-seg-btn ${mode === '3d' ? 'on' : ''}" id="kgMode3d" onclick="setGraphMode('3d')">3D 星图</button>
                <button type="button" class="kg-seg-btn ${mode === '2d' ? 'on' : ''}" id="kgMode2d" onclick="setGraphMode('2d')">2D 平面</button>
              </div>
            </div>
          </div>

          <div class="kg-main">
            <div class="kg-stage-wrap">
              <canvas id="kgCanvas" class="kg-canvas" aria-label="考研数学 3D 交互知识图谱画布"></canvas>
              <div class="kg-canvas-hud">
                <span class="kg-hud-tip">拖拽旋转 · 滚轮缩放 · 点击星体查全套公式与依赖</span>
                <div class="kg-hud-btns">
                  <button type="button" class="kg-hud-btn" id="kgOrbitBtn" onclick="toggleGraphOrbit()">${autoOrbit ? '⏸ 暂停巡航' : '▶ 自动巡航'}</button>
                  <button type="button" class="kg-hud-btn" onclick="zoomGraph(1.18)" aria-label="放大">＋</button>
                  <button type="button" class="kg-hud-btn" onclick="zoomGraph(0.84)" aria-label="缩小">－</button>
                  <button type="button" class="kg-hud-btn" onclick="resetGraphCamera()">重置视角</button>
                </div>
              </div>
              <div class="kg-legend">
                <span><i class="kg-lg-dot" style="background:#3B82F6"></i>高数</span>
                <span><i class="kg-lg-dot" style="background:#FF6B00"></i>线代</span>
                <span><i class="kg-lg-dot" style="background:#10B981"></i>概率</span>
                <span><i class="kg-lg-ring is-weak"></i>错题薄弱</span>
                <span><i class="kg-lg-ring is-ok"></i>已攻克</span>
                <span><i class="kg-lg-line is-cross"></i>跨科/互换桥</span>
              </div>
            </div>

            <aside class="kg-drawer" id="kgDrawer" aria-label="节点高清公式与学习抽屉"></aside>
          </div>
        </div>`;

      canvas = document.getElementById('kgCanvas');
      ctx = canvas ? canvas.getContext('2d') : null;
      bindCanvasEvents();
      mounted = true;
    } else {
      // 更新动态统计角标
      const weakBtn = root.querySelector('.kg-pill:last-child');
      if (weakBtn) weakBtn.textContent = `薄弱预警 (${weakCount})`;
    }

    resizeCanvas();
    renderDrawer(selectedId);
    startLoop();
  }

  function resizeCanvas() {
    if (!canvas) return;
    const rect = canvas.parentElement.getBoundingClientRect();
    const w = Math.max(300, Math.floor(rect.width));
    const h = Math.max(420, Math.floor(rect.height || 580));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
    }
    if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function projectNode(node, W, H) {
    if (mode === '2d') {
      const padX = 48, padY = 48;
      const cx = W / 2, cy = H / 2;
      const rawX = padX + (node.pos2d[0] || 0.5) * (W - padX * 2);
      const rawY = padY + (node.pos2d[1] || 0.5) * (H - padY * 2);
      return {
        x: cx + (rawX - cx) * zoom,
        y: cy + (rawY - cy) * zoom,
        z: 0,
        scale: 0.95 * zoom,
      };
    }

    const [px, py, pz] = node.pos;
    // 绕 Y 轴旋转 yaw
    const cosY = Math.cos(yaw), sinY = Math.sin(yaw);
    const x1 = px * cosY - pz * sinY;
    const z1 = px * sinY + pz * cosY;
    // 绕 X 轴旋转 pitch
    const cosX = Math.cos(pitch), sinX = Math.sin(pitch);
    const y2 = py * cosX - z1 * sinX;
    const z2 = py * sinX + z1 * cosX;

    const camDist = 660;
    const persp = (540 * zoom) / Math.max(140, camDist - z2);
    return {
      x: W / 2 + x1 * persp,
      y: H / 2 - y2 * persp,
      z: z2,
      scale: persp,
    };
  }

  function drawFrame(now) {
    if (!canvas || !ctx) return;
    const viewEl = document.getElementById('view-graph');
    if (!viewEl || !viewEl.classList.contains('active')) {
      stopLoop();
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = canvas.width / dpr;
    const H = canvas.height / dpr;
    if (W < 10 || H < 10) return;

    // 相机平滑追踪或惯性巡航
    if (mode === '3d') {
      if (targetYaw !== null && targetPitch !== null) {
        yaw += (targetYaw - yaw) * 0.1;
        pitch += (targetPitch - pitch) * 0.1;
        if (Math.abs(targetYaw - yaw) < 0.005 && Math.abs(targetPitch - pitch) < 0.005) {
          targetYaw = null;
          targetPitch = null;
        }
      } else if (!dragging) {
        yaw += velYaw;
        pitch = Math.max(-1.15, Math.min(1.15, pitch + velPitch));
        velYaw *= 0.92;
        velPitch *= 0.92;
        if (autoOrbit && Math.abs(velYaw) < 0.0008) {
          yaw += 0.0022;
        }
      }
    }

    // 1. 深海蓝星图夜空背景
    const bgGrad = ctx.createRadialGradient(W * 0.45, H * 0.38, 20, W * 0.5, H * 0.5, Math.max(W, H) * 0.78);
    bgGrad.addColorStop(0, '#142B55');
    bgGrad.addColorStop(0.55, '#0D1C38');
    bgGrad.addColorStop(1, '#071022');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    // 2. 背景微弱星尘
    for (const s of BG_STARS) {
      ctx.fillStyle = `rgba(186, 214, 255, ${s.a})`;
      ctx.beginPath();
      ctx.arc(s.x * W, s.y * H, s.r, 0, Math.PI * 2);
      ctx.fill();
    }

    const g = getGraph();
    const study = readStudyMaps();
    const focusId = hoveredId || selectedId;

    // 投影全部节点
    const byId = new Map();
    const items = g.nodes.map(n => {
      const p = projectNode(n, W, H);
      const visible = nodeVisibleInFilter(n, study);
      const qHit = nodeMatchesQuery(n, searchQuery);
      const mastery = getNodeMastery(n, study);
      const item = { node: n, ...p, visible, qHit, mastery };
      byId.set(n.id, item);
      return item;
    });

    // 聚焦邻接集合
    const linkedSet = new Set();
    if (focusId) {
      linkedSet.add(focusId);
      g.edges.forEach(e => {
        if (e.from === focusId) linkedSet.add(e.to);
        if (e.to === focusId) linkedSet.add(e.from);
      });
    }

    // 3. 绘制语义连线
    for (const e of g.edges) {
      const a = byId.get(e.from);
      const b = byId.get(e.to);
      if (!a || !b) continue;
      const bothVisible = a.visible && b.visible;
      const isFocusEdge = focusId && (e.from === focusId || e.to === focusId);

      ctx.save();
      if (e.kind === 'cross') {
        ctx.setLineDash([5, 4]);
        ctx.strokeStyle = isFocusEdge
          ? 'rgba(253, 186, 116, 0.92)'
          : (bothVisible ? 'rgba(251, 191, 36, 0.34)' : 'rgba(251, 191, 36, 0.08)');
        ctx.lineWidth = isFocusEdge ? 2.1 : 1.15;
      } else if (e.kind === 'prereq') {
        ctx.strokeStyle = isFocusEdge
          ? 'rgba(147, 197, 253, 0.92)'
          : (bothVisible ? 'rgba(148, 184, 255, 0.36)' : 'rgba(148, 163, 184, 0.07)');
        ctx.lineWidth = isFocusEdge ? 1.9 : 1.0;
      } else {
        ctx.strokeStyle = isFocusEdge
          ? 'rgba(255, 255, 255, 0.52)'
          : (bothVisible ? 'rgba(148, 163, 184, 0.19)' : 'rgba(148, 163, 184, 0.05)');
        ctx.lineWidth = isFocusEdge ? 1.4 : 0.85;
      }

      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      if (e.kind === 'cross') {
        const mx = (a.x + b.x) / 2;
        const my = (a.y + b.y) / 2 - 22;
        ctx.quadraticCurveTo(mx, my, b.x, b.y);
      } else {
        ctx.lineTo(b.x, b.y);
      }
      ctx.stroke();
      ctx.restore();
    }

    // 4. 按 Z 轴远近排序绘制星体与文字标签
    items.sort((a, b) => a.z - b.z);
    projectedCache = items;
    const pulse = 0.5 + 0.5 * Math.sin((now || 0) * 0.0045);

    for (const it of items) {
      const { node, x, y, scale, visible, qHit, mastery } = it;
      const subj = g.subjects[node.subject] || g.subjects.calc;
      const isSelected = node.id === selectedId;
      const isHover = node.id === hoveredId;
      const isLinked = linkedSet.has(node.id);
      const dimmed = !visible || (searchQuery.trim() && !qHit) || (hoveredId && !isLinked);

      const baseR = node.tier === 'subject' ? 14 : (node.tier === 'module' ? 8.5 : (node.tier === 'sop' ? 7.5 : 5.2));
      const r = Math.max(3.6, baseR * Math.min(1.4, Math.max(0.62, scale)));
      const alpha = dimmed ? 0.18 : Math.min(1, Math.max(0.45, 0.55 + (scale - 0.55) * 0.7));

      ctx.save();
      ctx.globalAlpha = alpha;

      // 薄弱错题脉动橙环 / 已攻克翠绿环 / 选中亮环
      if (mastery === 'weak') {
        ctx.beginPath();
        ctx.arc(x, y, r + 5 + pulse * 4.5, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255, 107, 0, ${0.42 + pulse * 0.45})`;
        ctx.lineWidth = 2.2;
        ctx.stroke();
      } else if (mastery === 'mastered') {
        ctx.beginPath();
        ctx.arc(x, y, r + 4.5, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(16, 185, 129, 0.85)';
        ctx.lineWidth = 2;
        ctx.stroke();
      }

      if (isSelected || isHover) {
        ctx.beginPath();
        ctx.arc(x, y, r + 7, 0, Math.PI * 2);
        ctx.strokeStyle = isSelected ? '#FFFFFF' : 'rgba(255,255,255,0.7)';
        ctx.lineWidth = isSelected ? 2.2 : 1.5;
        ctx.stroke();
      }

      // 外光晕
      if (node.tier === 'subject' || node.tier === 'sop' || isSelected || isHover) {
        const halo = ctx.createRadialGradient(x, y, r * 0.2, x, y, r * 3.1);
        const haloColor = mastery === 'weak' ? 'rgba(255,107,0,0.52)' : (mastery === 'mastered' ? 'rgba(16,185,129,0.48)' : subj.glow);
        halo.addColorStop(0, haloColor);
        halo.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(x, y, r * 3.1, 0, Math.PI * 2);
        ctx.fill();
      }

      // 星体核
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fillStyle = mastery === 'weak'
        ? '#FF6B00'
        : (mastery === 'mastered' ? '#10B981' : (node.tier === 'topic' ? '#CBD5E1' : subj.color));
      ctx.fill();

      // 审校母题白色高光内核
      if (node.tier === 'sop' || node.tier === 'subject') {
        ctx.beginPath();
        ctx.arc(x - r * 0.25, y - r * 0.25, r * 0.34, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255,255,255,0.75)';
        ctx.fill();
      }

      // 文字标签（分层清晰显示，避免过度拥挤）
      const showLabel = isSelected || isHover || (searchQuery.trim() && qHit)
        || node.tier === 'subject'
        || node.tier === 'sop'
        || (node.tier === 'module' && scale > 0.72)
        || (mode === '2d' && visible)
        || (isLinked && hoveredId);

      if (showLabel && !dimmed) {
        const fontSize = node.tier === 'subject' ? 13 : (isSelected || isHover ? 12.5 : (node.tier === 'sop' ? 11.5 : 10.5));
        ctx.font = `${node.tier === 'subject' || isSelected ? 700 : 600} ${fontSize}px -apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        const ty = y + r + 5;
        const tw = ctx.measureText(node.label).width;
        ctx.fillStyle = isSelected ? 'rgba(255, 107, 0, 0.92)' : 'rgba(7, 16, 34, 0.72)';
        const px = x - tw / 2 - 5;
        const py = ty - 2;
        const pw = tw + 10;
        const ph = fontSize + 5;
        ctx.beginPath();
        ctx.roundRect ? ctx.roundRect(px, py, pw, ph, 5) : ctx.rect(px, py, pw, ph);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.fillText(node.label, x, ty + 0.5);
      }

      ctx.restore();
    }
  }

  function startLoop() {
    if (rafId) return;
    const tick = now => {
      drawFrame(now);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
  }

  function stopLoop() {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  function hitTest(clientX, clientY) {
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    const mx = clientX - rect.left;
    const my = clientY - rect.top;
    // 从最前景（数组末尾）开始检测命中
    for (let i = projectedCache.length - 1; i >= 0; i--) {
      const it = projectedCache[i];
      if (!it.visible) continue;
      const hitR = it.node.tier === 'subject' ? 22 : (it.node.tier === 'sop' ? 16 : 13);
      const dx = mx - it.x;
      const dy = my - it.y;
      if (dx * dx + dy * dy <= hitR * hitR) return it.node.id;
    }
    return null;
  }

  function bindCanvasEvents() {
    if (!canvas) return;
    canvas.addEventListener('pointerdown', e => {
      dragging = true;
      movedDuringDrag = false;
      targetYaw = null;
      targetPitch = null;
      lastX = e.clientX;
      lastY = e.clientY;
      try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
    });

    canvas.addEventListener('pointermove', e => {
      if (dragging && mode === '3d') {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        if (Math.abs(dx) + Math.abs(dy) > 3) movedDuringDrag = true;
        velYaw = dx * 0.0075;
        velPitch = dy * 0.006;
        yaw += velYaw;
        pitch = Math.max(-1.15, Math.min(1.15, pitch + velPitch));
        lastX = e.clientX;
        lastY = e.clientY;
        canvas.style.cursor = 'grabbing';
        return;
      }
      const hit = hitTest(e.clientX, e.clientY);
      hoveredId = hit;
      canvas.style.cursor = hit ? 'pointer' : (mode === '3d' ? 'grab' : 'default');
    });

    const endDrag = e => {
      if (!dragging) return;
      dragging = false;
      if (!movedDuringDrag) {
        const hit = hitTest(e.clientX, e.clientY);
        if (hit) focusGraphNode(hit);
      }
      canvas.style.cursor = hoveredId ? 'pointer' : (mode === '3d' ? 'grab' : 'default');
    };
    canvas.addEventListener('pointerup', endDrag);
    canvas.addEventListener('pointercancel', endDrag);

    canvas.addEventListener('wheel', e => {
      e.preventDefault();
      const factor = e.deltaY < 0 ? 1.08 : 0.92;
      zoom = Math.max(0.62, Math.min(1.85, zoom * factor));
    }, { passive: false });

    window.addEventListener('resize', () => {
      const viewEl = document.getElementById('view-graph');
      if (viewEl && viewEl.classList.contains('active')) resizeCanvas();
    });
  }

  /* ── 聚焦指定节点并更新右侧 2D 高清公式抽屉 ── */
  function focusGraphNode(nodeId) {
    const g = getGraph();
    const node = g.nodes.find(n => n.id === nodeId);
    if (!node) return;
    selectedId = node.id;
    if (mode === '3d') {
      const [px, py, pz] = node.pos;
      targetYaw = Math.atan2(px, Math.max(20, Math.hypot(px, pz) > 1 ? pz : 120));
      // 柔和旋转角度使节点朝前居中
      targetYaw = -Math.atan2(px, pz || 1) * 0.65;
      targetPitch = Math.max(-0.7, Math.min(0.7, Math.atan2(py, 260) * 0.6));
      autoOrbit = false;
      const orbBtn = document.getElementById('kgOrbitBtn');
      if (orbBtn) orbBtn.textContent = '▶ 自动巡航';
    }
    renderDrawer(node.id);
  }

  function renderDrawer(nodeId) {
    const drawer = document.getElementById('kgDrawer');
    const g = getGraph();
    const node = g.nodes.find(n => n.id === nodeId) || g.nodes[0];
    if (!drawer || !node) return;

    const study = readStudyMaps();
    const subj = g.subjects[node.subject] || g.subjects.calc;
    const mastery = getNodeMastery(node, study);
    const nb = getNeighbors(node.id);

    const statusBadge = mastery === 'weak'
      ? '<span class="kg-st-badge is-weak">🟠 错题本薄弱预警 · 建议重刷</span>'
      : (mastery === 'mastered'
        ? '<span class="kg-st-badge is-ok">🟢 变式检测已攻克</span>'
        : (node.tier === 'sop'
          ? '<span class="kg-st-badge is-ready">🔵 教授审校母题 · 可双师精讲</span>'
          : `<span class="kg-st-badge is-topic">${node.tier === 'subject' ? '学科星核' : (node.tier === 'module' ? '核心模块枢纽' : '考纲高频考点')}</span>`));

    const formulasHtml = (node.formulas || []).map(f => `
      <div class="kg-f-card">
        <div class="kg-f-name">${esc(f.name)}</div>
        <div class="kg-f-math">${renderMath('$$' + f.latex + '$$')}</div>
        ${f.tip ? `<div class="kg-f-tip">${renderMath(f.tip)}</div>` : ''}
      </div>`).join('');

    const linkChip = (target, prefix) => `
      <button type="button" class="kg-rel-chip" onclick="focusGraphNode('${esc(target.id)}')">
        ${prefix ? `<span class="kg-rel-pre">${esc(prefix)}</span>` : ''}${esc(target.label)}
      </button>`;

    const relSections = [];
    if (nb.prereqs.length) {
      relSections.push(`<div class="kg-rel-row"><span class="kg-rel-k">前置基础</span><div class="kg-rel-chips">${nb.prereqs.map(x => linkChip(x.node, '←')).join('')}</div></div>`);
    }
    if (nb.nexts.length) {
      relSections.push(`<div class="kg-rel-row"><span class="kg-rel-k">进阶延伸</span><div class="kg-rel-chips">${nb.nexts.map(x => linkChip(x.node, '→')).join('')}</div></div>`);
    }
    if (nb.crosses.length) {
      relSections.push(`<div class="kg-rel-row"><span class="kg-rel-k">跨科 / 互换桥</span><div class="kg-rel-chips">${nb.crosses.map(x => linkChip(x.node, '⇄')).join('')}</div></div>`);
    }
    if (nb.children.length) {
      relSections.push(`<div class="kg-rel-row"><span class="kg-rel-k">下辖子节点</span><div class="kg-rel-chips">${nb.children.map(c => linkChip(c, '•')).join('')}</div></div>`);
    }

    const ctaHtml = node.sopId
      ? `
        <div class="kg-cta-row">
          <button type="button" class="kg-cta-primary" onclick="solveFromSop('${esc(node.sopId)}')">▶ 进双师工作台听精讲</button>
          <button type="button" class="kg-cta-ghost" onclick="openSop('${esc(node.sopId)}')">完整 SOP 档案</button>
        </div>`
      : (node.sampleSolve
        ? `
          <div class="kg-cta-row">
            <button type="button" class="kg-cta-primary" onclick="solveGraphSample('${encodeURIComponent(node.sampleSolve)}')">⚡ 带典型题进 SymPy 试算</button>
            <button type="button" class="kg-cta-ghost" onclick="go('solver')">去自由输题</button>
          </div>`
        : `
          <div class="kg-cta-row">
            <button type="button" class="kg-cta-primary" onclick="go('solver')">去拍照 / 输题精讲 →</button>
          </div>`);

    drawer.innerHTML = `
      <div class="kg-drawer-head">
        <div class="kg-drawer-tags">
          <span class="kg-subj-tag" style="background:${subj.soft};color:${subj.color}">${esc(subj.name)}</span>
          ${statusBadge}
        </div>
        <h2 class="kg-drawer-title">${esc(node.label)}</h2>
        <p class="kg-drawer-summary">${renderMath(node.summary || '')}</p>
      </div>

      ${ctaHtml}

      <div class="kg-sec-title">考研必背高频公式（KaTeX 高清速查）</div>
      <div class="kg-f-list">${formulasHtml}</div>

      ${node.pitfall ? `
        <div class="kg-pit-box">
          <div class="kg-pit-k">⚠ 考场高频防坑提醒</div>
          <div class="kg-pit-v">${renderMath(node.pitfall)}</div>
        </div>` : ''}

      ${relSections.length ? `
        <div class="kg-sec-title" style="margin-top:14px;">知识星图关联跳转</div>
        <div class="kg-rel-box">${relSections.join('')}</div>` : ''}`;

    if (typeof fitFormulasSoon === 'function') fitFormulasSoon(drawer);
  }

  /* ── 工具栏控制函数 ── */
  function setGraphFilter(next, btnEl) {
    filterMode = next;
    document.querySelectorAll('.kg-pill').forEach(b => b.classList.remove('on'));
    if (btnEl) btnEl.classList.add('on');
    if (next === 'calc') { targetYaw = 0.72; targetPitch = 0.16; }
    else if (next === 'linalg') { targetYaw = -0.82; targetPitch = 0.12; }
    else if (next === 'prob') { targetYaw = 0.12; targetPitch = -0.58; }
    else { targetYaw = 0.42; targetPitch = 0.24; }
  }

  function setGraphMode(next) {
    mode = next === '2d' ? '2d' : '3d';
    const b3 = document.getElementById('kgMode3d');
    const b2 = document.getElementById('kgMode2d');
    if (b3) b3.classList.toggle('on', mode === '3d');
    if (b2) b2.classList.toggle('on', mode === '2d');
  }

  function onGraphSearch(val) {
    searchQuery = String(val || '');
    const q = searchQuery.trim();
    if (!q) return;
    const g = getGraph();
    const hit = g.nodes.find(n => nodeMatchesQuery(n, q));
    if (hit) focusGraphNode(hit.id);
  }

  function toggleGraphOrbit() {
    autoOrbit = !autoOrbit;
    const btn = document.getElementById('kgOrbitBtn');
    if (btn) btn.textContent = autoOrbit ? '⏸ 暂停巡航' : '▶ 自动巡航';
  }

  function zoomGraph(factor) {
    zoom = Math.max(0.62, Math.min(1.85, zoom * factor));
  }

  function resetGraphCamera() {
    yaw = 0.42;
    pitch = 0.24;
    targetYaw = null;
    targetPitch = null;
    zoom = 1.0;
    autoOrbit = true;
    const btn = document.getElementById('kgOrbitBtn');
    if (btn) btn.textContent = '⏸ 暂停巡航';
  }

  function solveGraphSample(encodedQ) {
    const q = decodeURIComponent(encodedQ || '');
    if (!q) { go('solver'); return; }
    go('solver');
    const inp = document.getElementById('problemInput');
    if (inp) {
      inp.value = q;
      if (typeof renderPreview === 'function') renderPreview(q);
    }
    if (typeof solve === 'function') solve();
  }

  /* ── 首页轻量化 3D 星图动态缩略预览（零卡顿） ── */
  function initHomeGraphMini(canvasId) {
    const c = document.getElementById(canvasId);
    if (!c) return;
    const gCtx = c.getContext('2d');
    if (!gCtx) return;
    const g = getGraph();
    let ang = 0.4;

    function paintMini() {
      const homeView = document.getElementById('view-home');
      if (homeView && homeView.classList.contains('active')) {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const W = c.clientWidth || 320;
        const H = c.clientHeight || 190;
        if (c.width !== Math.floor(W * dpr) || c.height !== Math.floor(H * dpr)) {
          c.width = Math.floor(W * dpr);
          c.height = Math.floor(H * dpr);
        }
        gCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        gCtx.clearRect(0, 0, W, H);
        ang += 0.006;
        const cosY = Math.cos(ang), sinY = Math.sin(ang);
        const map = new Map();
        const pts = g.nodes.map(n => {
          const [px, py, pz] = n.pos;
          const x1 = px * cosY - pz * sinY;
          const z1 = px * sinY + pz * cosY;
          const s = 230 / Math.max(150, 560 - z1);
          const o = { n, x: W / 2 + x1 * s, y: H / 2 - py * s * 0.65, z: z1, s };
          map.set(n.id, o);
          return o;
        });

        gCtx.lineWidth = 0.85;
        for (const e of g.edges) {
          const a = map.get(e.from), b = map.get(e.to);
          if (!a || !b) continue;
          gCtx.strokeStyle = e.kind === 'cross' ? 'rgba(253,186,116,0.42)' : 'rgba(147,197,253,0.22)';
          gCtx.beginPath();
          gCtx.moveTo(a.x, a.y);
          gCtx.lineTo(b.x, b.y);
          gCtx.stroke();
        }

        pts.sort((a, b) => a.z - b.z);
        for (const p of pts) {
          const subj = g.subjects[p.n.subject] || g.subjects.calc;
          const r = p.n.tier === 'subject' ? 6.5 : (p.n.tier === 'sop' ? 4 : 2.5);
          gCtx.fillStyle = p.n.tier === 'topic' ? 'rgba(226,232,240,0.72)' : subj.color;
          gCtx.beginPath();
          gCtx.arc(p.x, p.y, r * Math.max(0.7, p.s * 1.4), 0, Math.PI * 2);
          gCtx.fill();
        }
      }
      requestAnimationFrame(paintMini);
    }
    requestAnimationFrame(paintMini);
  }

  /* ── 暴露全局接口 ── */
  window.renderGraphView = renderGraphView;
  window.focusGraphNode = focusGraphNode;
  window.setGraphFilter = setGraphFilter;
  window.setGraphMode = setGraphMode;
  window.onGraphSearch = onGraphSearch;
  window.toggleGraphOrbit = toggleGraphOrbit;
  window.zoomGraph = zoomGraph;
  window.resetGraphCamera = resetGraphCamera;
  window.solveGraphSample = solveGraphSample;
  window.initHomeGraphMini = initHomeGraphMini;
})();
