/* ══════════════════════════════════════════════════════════════════════
   精题研习 · 首页「活体数学仪器」（notebook-lab.js）

   - 首屏演算纸：y = sin x 与三阶泰勒多项式手绘上墙，鼠标跟踪读数
   - 极限显微镜：拖动 x 逼近极限点，机械滚轮读数逐位收敛（对应 SOP「数值验算」）
   - 黑板：随泰勒公式标签切换的粉笔逼近图
   - 学科实验卡：黎曼和 / 矩阵变换与特征向量 / 高尔顿板
   - 老师工作证：指针跟随的全息膜与轻微倾斜

   只依赖页面里已有的全局对象（katex、CLASSIC_PROBLEMS、SOP_LIBRARY、solveFromProblem），
   全部动画在不可见时暂停，并尊重 prefers-reduced-motion。
   ══════════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var REDUCE = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var FINE_POINTER = window.matchMedia && window.matchMedia('(pointer: fine)').matches;

  var C = {
    ink: '#17191E', ink2: '#464A53', ink3: '#7A7D84',
    blue: '#2447C9', red: '#D23A2A', green: '#138A5E', orange: '#DA6A14',
    chalk: '#F3F0E7', chalkY: '#F4E38C', chalkP: '#F5AFAF', chalkB: '#A3D1F0'
  };
  var TEX_FONT = '"KaTeX_Main", "Times New Roman", serif';
  var TEX_IT = 'italic 16px "KaTeX_Math", "KaTeX_Main", "Times New Roman", serif';
  var TYPE_FONT = '"KaTeX_Typewriter", Menlo, Consolas, monospace';
  var KAI_FONT = '"Kaiti SC", "STKaiti", "KaiTi", serif';

  /* ───────── 工具 ───────── */
  function $(id) { return document.getElementById(id); }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function ease(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function texInto(el, tex, display) {
    if (!el) return;
    if (window.katex) {
      try { window.katex.render(tex, el, { throwOnError: false, displayMode: !!display }); return; } catch (e) { /* 回退纯文本 */ }
    }
    el.textContent = tex;
  }
  function fitCanvas(cv) {
    var r = cv.getBoundingClientRect();
    var d = Math.min(2, window.devicePixelRatio || 1);
    var w = Math.max(1, Math.round(r.width * d));
    var h = Math.max(1, Math.round(r.height * d));
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
    var ctx = cv.getContext('2d');
    ctx.setTransform(d, 0, 0, d, 0, 0);
    return { ctx: ctx, w: r.width, h: r.height };
  }
  function sup(n) {
    var map = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' };
    return String(n).split('').map(function (c) { return map[c] || c; }).join('');
  }
  function sci(v) {
    if (!isFinite(v)) return '—';
    if (v === 0) return '0';
    var e = Math.floor(Math.log10(Math.abs(v)));
    if (e >= -3) return v.toFixed(4);
    var m = v / Math.pow(10, e);
    return m.toFixed(1) + ' × 10' + sup(e);
  }
  function problemById(id) {
    return (window.CLASSIC_PROBLEMS || []).find(function (p) { return p.id === id; }) || null;
  }

  /* ───────── 可见性与动画循环 ───────── */
  var loops = [];
  var rafId = 0;
  function tick(now) {
    rafId = 0;
    if (document.hidden) return;
    var any = false;
    loops.forEach(function (L) {
      if (L.visible) { any = true; L.step(now); }
    });
    if (any) rafId = requestAnimationFrame(tick);
  }
  function kick() { if (!rafId && !REDUCE) rafId = requestAnimationFrame(tick); }
  var visIO = 'IntersectionObserver' in window ? new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      loops.forEach(function (L) { if (L.el === en.target) L.visible = en.isIntersecting; });
    });
    kick();
  }, { rootMargin: '80px' }) : null;
  function addLoop(el, step, staticDraw) {
    var L = { el: el, step: step, visible: !visIO };
    loops.push(L);
    if (REDUCE) { if (staticDraw) staticDraw(); return L; }
    if (visIO) visIO.observe(el); else kick();
    return L;
  }
  document.addEventListener('visibilitychange', kick);

  /* 进入视口时加 .is-inview（荧光笔、红笔、淡入） */
  var revealIO = 'IntersectionObserver' in window ? new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add('is-inview'); revealIO.unobserve(en.target); }
    });
  }, { threshold: 0.18 }) : null;
  function watchReveal(root) {
    (root || document).querySelectorAll('[data-inview], .lab-reveal').forEach(function (el) {
      if (el.classList.contains('is-inview')) return;
      if (revealIO && !REDUCE) revealIO.observe(el); else el.classList.add('is-inview');
    });
  }

  /* ═════════════ 1. 首屏演算纸：函数曲线 + 读数 ═════════════ */
  function initHeroPlot() {
    var hero = $('labHero');
    var cv = $('labHeroPlot');
    var tag = $('labHeroCoord');
    if (!hero || !cv) return;
    var start = 0;
    var pointer = null;
    var geom = null;

    function layout() {
      var f = fitCanvas(cv);
      var top = hero.getBoundingClientRect().top + window.scrollY;
      var unit = f.w < 700 ? 60 : 80;
      var ox = Math.round((f.w * (f.w < 980 ? 0.5 : 0.47)) / 20) * 20;
      var oy = Math.round((top + f.h - (f.w < 700 ? 90 : 150)) / 20) * 20 - top + 1;
      geom = { ctx: f.ctx, w: f.w, h: f.h, ox: ox, oy: oy, u: unit };
    }
    function X(x) { return geom.ox + x * geom.u; }
    function Y(y) { return geom.oy - y * geom.u; }

    function curve(fn, x0, x1, color, width, dash, alpha) {
      var g = geom.ctx;
      g.save();
      g.strokeStyle = color; g.lineWidth = width; g.globalAlpha = alpha;
      g.setLineDash(dash || []);
      g.lineCap = 'round'; g.lineJoin = 'round';
      g.beginPath();
      var started = false;
      for (var px = X(x0); px <= X(x1); px += 2) {
        var x = (px - geom.ox) / geom.u;
        var py = Y(fn(x));
        if (py < -40 || py > geom.h + 40) { started = false; continue; }
        if (!started) { g.moveTo(px, py); started = true; } else g.lineTo(px, py);
      }
      g.stroke();
      g.restore();
    }

    function draw(now) {
      if (!geom) layout();
      var g = geom.ctx;
      g.clearRect(0, 0, geom.w, geom.h);
      var p = REDUCE ? 1 : clamp((now - start) / 2200, 0, 1);
      var ep = ease(p);
      var xMin = (0 - geom.ox) / geom.u, xMax = (geom.w - geom.ox) / geom.u;

      // 坐标轴（铅笔灰）
      g.save();
      g.strokeStyle = 'rgba(23,25,30,.34)'; g.lineWidth = 1.2;
      g.beginPath(); g.moveTo(0, geom.oy); g.lineTo(geom.w - 14, geom.oy); g.stroke();
      g.beginPath(); g.moveTo(geom.w - 14, geom.oy - 5); g.lineTo(geom.w - 4, geom.oy); g.lineTo(geom.w - 14, geom.oy + 5); g.stroke();
      g.beginPath(); g.moveTo(geom.ox, geom.oy + 1.6 * geom.u); g.lineTo(geom.ox, geom.oy - 1.9 * geom.u); g.stroke();
      g.beginPath(); g.moveTo(geom.ox - 5, geom.oy - 1.9 * geom.u + 10); g.lineTo(geom.ox, geom.oy - 1.9 * geom.u); g.lineTo(geom.ox + 5, geom.oy - 1.9 * geom.u + 10); g.stroke();
      g.fillStyle = 'rgba(23,25,30,.45)';
      g.font = '13px ' + TEX_FONT; g.textAlign = 'center';
      for (var k = Math.ceil(xMin); k <= Math.floor(xMax) - 1; k++) {
        if (k === 0) continue;
        g.beginPath(); g.moveTo(X(k), geom.oy - 4); g.lineTo(X(k), geom.oy + 4); g.stroke();
        g.fillText(String(k).replace('-', '−'), X(k), geom.oy + 19);
      }
      g.textAlign = 'right';
      g.fillText('O', geom.ox - 6, geom.oy + 17);
      g.font = TEX_IT; g.textAlign = 'left';
      g.fillText('x', geom.w - 18, geom.oy - 10);
      g.fillText('y', geom.ox + 9, geom.oy - 1.9 * geom.u + 12);
      g.restore();

      // 曲线逐笔画出
      var reach = xMin + (xMax - xMin) * ep;
      curve(Math.sin, xMin, reach, C.blue, 2.2, null, 0.55);
      var p2 = REDUCE ? 1 : clamp((now - start - 900) / 1600, 0, 1);
      if (p2 > 0) {
        var span = 3.4 * ease(p2);
        curve(function (x) { return x - x * x * x / 6; }, -span, span, C.red, 2, [7, 6], 0.55);
      }
      if (ep > 0.55) {
        g.save();
        g.globalAlpha = clamp((ep - 0.55) * 3, 0, 1) * 0.75;
        g.font = TEX_IT; g.fillStyle = C.blue;
        var lx = Math.PI * 1.5 + 2 * Math.PI;
        if (X(lx) > geom.w - 120) lx = Math.PI * 1.5;
        g.fillText('y = sin x', X(lx) - 30, Y(-1) + 26);
        if (p2 > 0.8) {
          g.fillStyle = C.red;
          g.fillText('y = x − x³/6', X(2.25) + 10, Y(2.25 - Math.pow(2.25, 3) / 6) + 4);
        }
        g.restore();
      }

      // 指针跟踪：曲线上的点 + 读数标签
      if (pointer && tag) {
        var x = (pointer.x - geom.ox) / geom.u;
        var y1 = Math.sin(x), y2 = x - x * x * x / 6;
        g.save();
        g.strokeStyle = 'rgba(36,71,201,.45)'; g.setLineDash([3, 4]); g.lineWidth = 1;
        g.beginPath(); g.moveTo(X(x), geom.oy); g.lineTo(X(x), Y(y1)); g.stroke();
        g.setLineDash([]);
        g.fillStyle = C.blue; g.beginPath(); g.arc(X(x), Y(y1), 4.5, 0, Math.PI * 2); g.fill();
        if (Math.abs(Y(y2) - geom.oy) < geom.h) {
          g.strokeStyle = C.red; g.lineWidth = 1.6; g.beginPath(); g.arc(X(x), Y(y2), 4.5, 0, Math.PI * 2); g.stroke();
        }
        g.restore();
        tag.textContent = 'x = ' + x.toFixed(2) + '   sin x = ' + y1.toFixed(4) + '   x − x³/6 = ' + y2.toFixed(4);
        tag.style.left = clamp(X(x) + 14, 8, geom.w - 330) + 'px';
        tag.style.top = clamp(Y(y1) - 34, 8, geom.h - 30) + 'px';
      }
      return p < 1;
    }

    var animating = false;
    function frame(now) {
      if (!animating) return;
      if (draw(now)) requestAnimationFrame(frame); else animating = false;
    }
    function begin() {
      layout();
      start = performance.now();
      if (REDUCE) { draw(start); return; }
      animating = true; requestAnimationFrame(frame);
    }
    if (FINE_POINTER) {
      hero.addEventListener('pointermove', function (e) {
        if (!geom) return;
        if (e.target.closest && e.target.closest('#heroTryCard, button, input, a')) {
          pointer = null; if (tag) tag.classList.remove('on');
        } else {
          var r = cv.getBoundingClientRect();
          pointer = { x: e.clientX - r.left, y: e.clientY - r.top };
          if (tag) tag.classList.add('on');
        }
        if (!animating) draw(performance.now());
      });
      hero.addEventListener('pointerleave', function () {
        pointer = null; if (tag) tag.classList.remove('on');
        if (!animating) draw(performance.now());
      });
    }
    window.addEventListener('resize', function () { layout(); if (!animating) draw(performance.now() + 1e9); });
    begin();
  }

  /* ═════════════ 2. 极限显微镜 ═════════════ */
  var LIMITS = [
    {
      key: 'taylor', prob: 'p-taylor-sinx', tab: '\\frac{\\sin x-x}{x^3}',
      tex: '\\lim_{x\\to 0}\\frac{\\sin x-x}{x^{3}}=-\\frac{1}{6}', ltex: '-\\tfrac{1}{6}',
      a: 0, L: -1 / 6, f: function (x) {
        if (Math.abs(x) < 1e-3) { var x2 = x * x; return -1 / 6 + x2 / 120 - (x2 * x2) / 5040; }
        return (Math.sin(x) - x) / (x * x * x);
      },
      xr: [-6.4, 6.4], yr: [-0.215, 0.06], hmax: 3.2, dec: 4.6,
      note: '分母是 x³，分子就得展开到三阶：sin x − x ≈ −x³/6。'
    },
    {
      key: 'tansin', prob: 'p-tan-sin', tab: '\\frac{\\tan x-\\sin x}{\\sin^3 x}',
      tex: '\\lim_{x\\to 0}\\frac{\\tan x-\\sin x}{\\sin^{3}x}=\\frac{1}{2}', ltex: '\\tfrac{1}{2}',
      a: 0, L: 0.5, f: function (x) {
        var c = Math.cos(x);
        return 1 / (c * (1 + c));
      },
      xr: [-1.32, 1.32], yr: [0, 3.6], hmax: 1.1, dec: 4.6,
      note: '先提 tan x 再用 1 − cos x ~ x²/2，别对着差直接做等价替换。'
    },
    {
      key: 'oneinf', prob: 'p-1inf-power', tab: '(1+2x)^{1/x}',
      tex: '\\lim_{x\\to 0}(1+2x)^{\\frac{1}{x}}=e^{2}', ltex: 'e^{2}',
      a: 0, L: Math.exp(2), f: function (x) {
        if (Math.abs(x) < 1e-6) return Math.exp(2 - 2 * x + (8 * x * x) / 3);
        return Math.exp(Math.log1p(2 * x) / x);
      },
      xr: [-0.22, 1.25], yr: [0, 14.5], hmax: 0.2, dec: 7.2,
      note: '1^∞ 型统一写成 e^{lim u·v}，最容易漏乘的是指数上的 2。'
    },
    {
      key: 'lnx', prob: 'p-lhopital-lnx', tab: '\\frac{\\ln x}{x-1}',
      tex: '\\lim_{x\\to 1}\\frac{\\ln x}{x-1}=1', ltex: '1',
      a: 1, L: 1, f: function (x) {
        var d = x - 1;
        if (Math.abs(d) < 1e-6) return 1 - d / 2 + (d * d) / 3;
        return Math.log1p(d) / d;
      },
      xr: [0.12, 3.2], yr: [0, 2.5], hmax: 0.85, dec: 6.6,
      note: '0/0 型，先验证洛必达的前提，再对分子分母分别求导。'
    },
    {
      key: 'seq', prob: 'p-seq-monotone', tab: 'x_{n+1}=\\sqrt{2+x_n}', seq: true,
      tex: 'x_{1}=\\sqrt{2},\\ x_{n+1}=\\sqrt{2+x_{n}}\\ \\Rightarrow\\ \\lim_{n\\to\\infty}x_{n}=2', ltex: '2',
      L: 2, g: function (x) { return Math.sqrt(2 + x); }, x1: Math.SQRT2, nmax: 16,
      xr: [0, 2.7], yr: [0, 2.35],
      note: '单调有界必收敛：先证有界与单调，再对递推式两边取极限解方程。'
    }
  ];

  function initScope() {
    var host = $('labScope');
    if (!host) return;
    var tabs = $('labScopeTabs');
    var stage = $('labScopeStage');
    var cv = $('labScopeCanvas');
    var range = $('labScopeRange');
    var odo = $('labScopeOdo');
    var xOut = $('labScopeX');
    var verdict = $('labScopeVerdict');
    var errOut = $('labScopeErr');
    var zoomOut = $('labScopeZoom');
    var formula = $('labScopeFormula');
    var noteOut = $('labScopeNote');
    var sideBox = $('labScopeSide');
    var cta = $('labScopeGo');
    var labelX = $('labScopeXLabel');
    if (!tabs || !cv || !range) return;

    var idx = 0, t = 0, side = 1, autoplay = null, played = false;

    tabs.innerHTML = LIMITS.map(function (l, i) {
      var p = problemById(l.prob);
      var name = p ? p.subcategory : '';
      return '<button type="button" class="lab-scope-tab' + (i === 0 ? ' active' : '') + '" role="tab" aria-selected="' + (i === 0) + '" data-i="' + i + '" aria-label="' + name + '"><span data-tex="' + l.tab.replace(/"/g, '&quot;') + '"></span></button>';
    }).join('');
    tabs.querySelectorAll('[data-tex]').forEach(function (el) { texInto(el, el.getAttribute('data-tex'), false); });

    /* 滚轮读数：符号 + 两位整数 + 小数点 + 8 位小数 */
    var CELLS = 12;
    odo.innerHTML = '';
    var cells = [];
    for (var i = 0; i < CELLS; i++) {
      var cell = document.createElement('span');
      cell.className = 'lab-odo-cell' + (i === 0 ? ' is-sign' : (i === 3 ? ' is-sep' : ''));
      if (i === 0 || i === 3) {
        cell.innerHTML = '<span></span>';
      } else {
        var strip = document.createElement('span');
        strip.className = 'lab-odo-strip';
        strip.innerHTML = '<span>&nbsp;</span>' + '0123456789'.split('').map(function (d) { return '<span>' + d + '</span>'; }).join('');
        cell.appendChild(strip);
      }
      odo.appendChild(cell);
      cells.push(cell);
    }
    function fmt(v) {
      if (!isFinite(v)) return null;
      var sign = v < 0 ? '−' : ' ';
      var s = Math.abs(v).toFixed(8);
      var parts = s.split('.');
      var ip = parts[0];
      if (ip.length > 2) ip = '99';
      while (ip.length < 2) ip = ' ' + ip;
      return [sign, ip[0], ip[1], '.'].concat(parts[1].split(''));
    }
    function setOdo(v, L) {
      var a = fmt(v), b = fmt(L);
      if (!a) return;
      var match = true;
      for (var i = 0; i < CELLS; i++) {
        var ch = a[i];
        if (match && b && a[i] !== b[i]) match = false;
        var cell = cells[i];
        if (i === 0 || i === 3) { cell.firstChild.textContent = ch; continue; }
        var n = ch === ' ' ? 0 : (+ch + 1);
        cell.firstChild.style.transform = 'translateY(' + (-n * 1.18) + 'em)';
        cell.classList.toggle('is-hot', match && i > 0 && ch !== ' ');
      }
    }

    function cur() { return LIMITS[idx]; }
    function hOf(l) { return l.hmax * Math.pow(10, -l.dec * t); }
    function nOf(l) { return 1 + Math.round(t * (l.nmax - 1)); }
    function seqAt(l, n) { var x = l.x1; for (var k = 1; k < n; k++) x = l.g(x); return x; }

    function setLimit(i) {
      idx = i;
      var l = cur();
      tabs.querySelectorAll('.lab-scope-tab').forEach(function (b, k) {
        b.classList.toggle('active', k === i);
        b.setAttribute('aria-selected', k === i);
      });
      texInto(formula, l.tex, false);
      if (noteOut) noteOut.textContent = l.note;
      if (sideBox) sideBox.style.visibility = l.seq ? 'hidden' : '';
      if (labelX) labelX.textContent = l.seq ? '项数 n' : '自变量 x';
      cta.onclick = function () { if (typeof window.solveFromProblem === 'function') window.solveFromProblem(l.prob); };
      update();
    }

    function update() {
      var l = cur();
      var val, err, xTxt;
      if (l.seq) {
        var n = nOf(l);
        val = seqAt(l, n);
        xTxt = '<i>n</i> = ' + n;
        if (zoomOut) zoomOut.textContent = '迭代第 ' + n + ' 步';
      } else {
        var h = hOf(l);
        var x = l.a + side * h;
        val = l.f(x);
        // 离极限点很近时写成 a ± h，避免 toFixed 把 1 − 2×10⁻⁷ 显示成 1.000000
        var xs = h >= 1e-3 ? x.toFixed(6).replace('-', '−')
          : (l.a === 0 ? (side < 0 ? '−' : '') + sci(h) : l.a + (side < 0 ? ' − ' : ' + ') + sci(h));
        xTxt = '<i>x</i> = ' + xs;
        if (zoomOut) zoomOut.textContent = '镜头放大 ×' + Math.max(1, Math.round(l.hmax / h)).toLocaleString('en-US');
      }
      err = Math.abs(val - l.L);
      xOut.innerHTML = xTxt;
      setOdo(val, l.L);
      errOut.textContent = sci(err);
      verdict.classList.toggle('is-hit', err < 1e-6);
      range.setAttribute('aria-valuetext', (l.seq ? 'n=' : 'x=') + xTxt.replace(/<[^>]+>/g, '') + '，值约 ' + val.toFixed(6));
      draw();
    }

    var geom = null;
    function draw() {
      var f = fitCanvas(cv);
      var g = f.ctx, W = f.w, H = f.h;
      var l = cur();
      var pad = { l: 46, r: 18, t: 24, b: 34 };
      var x0 = l.xr[0], x1 = l.xr[1], y0 = l.yr[0], y1 = l.yr[1];
      function X(x) { return pad.l + (x - x0) / (x1 - x0) * (W - pad.l - pad.r); }
      function Y(y) { return H - pad.b - (y - y0) / (y1 - y0) * (H - pad.t - pad.b); }
      geom = { X: X, x0: x0, x1: x1, W: W, pad: pad };
      g.clearRect(0, 0, W, H);

      // 坐标轴
      g.save();
      g.strokeStyle = 'rgba(23,25,30,.55)'; g.lineWidth = 1.2;
      var ay = Y(clamp(0, y0, y1)), ax = X(clamp(0, x0, x1));
      g.beginPath(); g.moveTo(pad.l - 8, ay); g.lineTo(W - 8, ay); g.stroke();
      g.beginPath(); g.moveTo(ax, H - pad.b + 8); g.lineTo(ax, 10); g.stroke();
      g.fillStyle = C.ink3; g.font = '12px ' + TEX_FONT; g.textAlign = 'center';
      var stepX = niceStep((x1 - x0) / 6);
      for (var k = Math.ceil(x0 / stepX) * stepX; k <= x1; k += stepX) {
        if (Math.abs(k) < 1e-9) continue;
        g.beginPath(); g.moveTo(X(k), ay - 3); g.lineTo(X(k), ay + 3); g.stroke();
        g.fillText(fmtTick(k), X(k), ay + 16);
      }
      g.textAlign = 'right';
      var stepY = niceStep((y1 - y0) / 5);
      for (var m = Math.ceil(y0 / stepY) * stepY; m <= y1; m += stepY) {
        if (Math.abs(m) < 1e-9) continue;
        g.beginPath(); g.moveTo(ax - 3, Y(m)); g.lineTo(ax + 3, Y(m)); g.stroke();
        g.fillText(fmtTick(m), ax - 6, Y(m) + 4);
      }
      g.restore();

      // 极限值红色虚线
      g.save();
      g.strokeStyle = C.red; g.setLineDash([6, 5]); g.lineWidth = 1.3; g.globalAlpha = 0.85;
      g.beginPath(); g.moveTo(pad.l, Y(l.L)); g.lineTo(W - pad.r, Y(l.L)); g.stroke();
      g.setLineDash([]);
      g.fillStyle = C.red; g.font = 'italic 15px ' + TEX_FONT; g.textAlign = 'right';
      g.fillText('L = ' + ({ taylor: '−1/6', tansin: '1/2', oneinf: 'e²', lnx: '1', seq: '2' }[l.key]), W - pad.r - 4, Y(l.L) - 8);
      g.restore();

      if (l.seq) { drawCobweb(g, l, X, Y); return; }

      // 函数曲线（极限点处断开）
      g.save();
      g.strokeStyle = C.blue; g.lineWidth = 2.4; g.lineJoin = 'round';
      g.beginPath();
      var started = false;
      for (var px = X(x0); px <= X(x1); px += 1.5) {
        var x = x0 + (px - pad.l) / (W - pad.l - pad.r) * (x1 - x0);
        var y = l.f(x);
        if (!isFinite(y) || Math.abs(x - l.a) < 1e-9) { started = false; continue; }
        var py = Y(y);
        if (py < -50 || py > H + 50) { started = false; continue; }
        if (!started) { g.moveTo(px, py); started = true; } else g.lineTo(px, py);
      }
      g.stroke();
      g.restore();

      // 空心点：极限点本身无定义
      g.save();
      g.fillStyle = '#FFFEFA'; g.strokeStyle = C.blue; g.lineWidth = 2;
      g.beginPath(); g.arc(X(l.a), Y(l.L), 5.5, 0, Math.PI * 2); g.fill(); g.stroke();
      g.restore();

      // 当前点 P
      var h = hOf(l), xp = l.a + side * h, yp = l.f(xp);
      g.save();
      g.strokeStyle = 'rgba(210,58,42,.6)'; g.setLineDash([2, 4]); g.lineWidth = 1;
      g.beginPath(); g.moveTo(X(xp), ay); g.lineTo(X(xp), Y(yp)); g.lineTo(ax, Y(yp)); g.stroke();
      g.setLineDash([]);
      g.fillStyle = C.red; g.beginPath(); g.arc(X(xp), Y(yp), 6, 0, Math.PI * 2); g.fill();
      g.strokeStyle = '#FFF'; g.lineWidth = 2; g.stroke();
      g.restore();

      // 放大镜：以极限点为中心，跟着 h 一起缩小视野
      var R = Math.min(92, W * 0.16);
      var cx = W - pad.r - R - 10, cy = pad.t + R + 8;
      if (Math.abs(Y(l.L) - cy) < R + 30 && Math.abs(X(l.a) - cx) < R + 30) cy = H - pad.b - R - 10;
      var wz = 2.4 * h;
      var spanY = 0;
      [-1, -0.5, 0.5, 1].forEach(function (s) {
        var v = l.f(l.a + s * wz);
        if (isFinite(v)) spanY = Math.max(spanY, Math.abs(v - l.L));
      });
      // 纵向量程设下限：x 很小时 sin x − x 这类相减会丢有效数字，
      // 不设下限就会把浮点舍入噪声放大成锯齿；设了下限，曲线在极近处被“压平”成过空心点的直线。
      spanY = Math.max(spanY * 1.5, Math.max(Math.abs(l.L), 1) * 2e-5);
      function lx(x) { return cx + (x - l.a) / wz * R; }
      function ly(y) { return cy - (y - l.L) / spanY * R * 0.8; }
      // 取景框与连线
      var bw = Math.max(5, (X(l.a + wz) - X(l.a - wz)) / 2);
      g.save();
      g.strokeStyle = 'rgba(23,25,30,.4)'; g.lineWidth = 1;
      g.strokeRect(X(l.a) - bw, Y(l.L) - bw, bw * 2, bw * 2);
      g.beginPath(); g.moveTo(X(l.a), Y(l.L) - bw); g.lineTo(cx, cy - R); g.moveTo(X(l.a), Y(l.L) + bw); g.lineTo(cx, cy + R); g.stroke();
      g.restore();
      g.save();
      g.beginPath(); g.arc(cx, cy, R, 0, Math.PI * 2);
      g.fillStyle = '#FFFEFA'; g.fill();
      g.clip();
      g.strokeStyle = 'rgba(58,104,160,.16)'; g.lineWidth = 1;
      for (var gx = -R; gx <= R; gx += 14) { g.beginPath(); g.moveTo(cx + gx, cy - R); g.lineTo(cx + gx, cy + R); g.stroke(); g.beginPath(); g.moveTo(cx - R, cy + gx); g.lineTo(cx + R, cy + gx); g.stroke(); }
      g.strokeStyle = C.red; g.setLineDash([5, 4]); g.lineWidth = 1.2;
      g.beginPath(); g.moveTo(cx - R, ly(l.L)); g.lineTo(cx + R, ly(l.L)); g.stroke();
      g.setLineDash([]);
      g.strokeStyle = C.blue; g.lineWidth = 2.4; g.beginPath();
      var st = false;
      for (var q = -R; q <= R; q += 1.5) {
        var xx = l.a + q / R * wz;
        if (Math.abs(xx - l.a) < wz * 1e-3) { st = false; continue; }
        var yy = l.f(xx);
        if (!isFinite(yy)) { st = false; continue; }
        if (!st) { g.moveTo(cx + q, ly(yy)); st = true; } else g.lineTo(cx + q, ly(yy));
      }
      g.stroke();
      g.fillStyle = '#FFFEFA'; g.strokeStyle = C.blue; g.lineWidth = 2;
      g.beginPath(); g.arc(cx, ly(l.L), 6, 0, Math.PI * 2); g.fill(); g.stroke();
      g.fillStyle = C.red; g.beginPath(); g.arc(lx(xp), ly(yp), 6.5, 0, Math.PI * 2); g.fill();
      g.strokeStyle = '#FFF'; g.lineWidth = 2; g.stroke();
      g.restore();
      g.save();
      g.strokeStyle = C.ink; g.lineWidth = 3;
      g.beginPath(); g.arc(cx, cy, R, 0, Math.PI * 2); g.stroke();
      g.lineWidth = 7; g.lineCap = 'round'; g.strokeStyle = C.ink;
      g.beginPath(); g.moveTo(cx - R * 0.72, cy + R * 0.72); g.lineTo(cx - R * 0.98, cy + R * 0.98); g.stroke();
      g.fillStyle = C.ink2; g.font = '11px ' + TYPE_FONT; g.textAlign = 'center';
      g.fillText('±' + sci(wz).replace(' × ', '×'), cx, cy + R + 16);
      g.restore();
    }

    function drawCobweb(g, l, X, Y) {
      g.save();
      g.strokeStyle = 'rgba(23,25,30,.5)'; g.setLineDash([4, 4]); g.lineWidth = 1.2;
      g.beginPath(); g.moveTo(X(0), Y(0)); g.lineTo(X(l.xr[1]), Y(l.xr[1])); g.stroke();
      g.setLineDash([]);
      g.font = 'italic 14px ' + TEX_FONT; g.fillStyle = C.ink2; g.fillText('y = x', X(2.32), Y(2.32) - 16);
      g.strokeStyle = C.blue; g.lineWidth = 2.4; g.beginPath();
      for (var x = 0; x <= l.xr[1]; x += 0.01) { var y = l.g(x); if (x === 0) g.moveTo(X(x), Y(y)); else g.lineTo(X(x), Y(y)); }
      g.stroke();
      g.fillStyle = C.blue; g.fillText('y = √(2 + x)', X(0.15), Y(l.g(0.15)) - 12);
      var n = nOf(l);
      var xk = l.x1;
      g.strokeStyle = C.red; g.lineWidth = 1.6;
      g.beginPath(); g.moveTo(X(xk), Y(0)); g.lineTo(X(xk), Y(l.g(xk)));
      for (var k = 1; k < n; k++) {
        var yk = l.g(xk);
        g.lineTo(X(yk), Y(yk));
        xk = yk;
        g.lineTo(X(xk), Y(l.g(xk)));
      }
      g.stroke();
      g.fillStyle = C.red;
      g.beginPath(); g.arc(X(xk), Y(l.g(xk)), 5.5, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#FFFEFA'; g.strokeStyle = C.blue; g.lineWidth = 2;
      g.beginPath(); g.arc(X(2), Y(2), 5, 0, Math.PI * 2); g.fill(); g.stroke();
      g.fillStyle = C.ink2; g.font = '12px ' + TEX_FONT; g.textAlign = 'center';
      g.fillText('x₁ = √2', X(l.x1), Y(0) + 30);
      g.restore();
    }

    function niceStep(raw) {
      var p = Math.pow(10, Math.floor(Math.log10(raw)));
      var m = raw / p;
      return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p;
    }
    function fmtTick(v) {
      var s = Math.abs(v) < 1 ? String(+v.toFixed(2)) : String(+v.toFixed(1));
      return s.replace('-', '−');
    }

    // 交互：标签切换
    tabs.addEventListener('click', function (e) {
      var b = e.target.closest('.lab-scope-tab');
      if (!b) return;
      stopAuto();
      setLimit(+b.getAttribute('data-i'));
    });
    tabs.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      var n = (idx + (e.key === 'ArrowRight' ? 1 : LIMITS.length - 1)) % LIMITS.length;
      stopAuto(); setLimit(n);
      var b = tabs.querySelector('[data-i="' + n + '"]'); if (b) b.focus();
    });
    // 滑块：越往右离极限点越近（对数刻度）
    range.addEventListener('input', function () { stopAuto(); t = +range.value / 1000; update(); });
    // 左右逼近
    if (sideBox) sideBox.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-side]');
      if (!b) return;
      side = +b.getAttribute('data-side');
      sideBox.querySelectorAll('button').forEach(function (x) { x.classList.toggle('active', x === b); x.setAttribute('aria-pressed', x === b); });
      stopAuto(); update();
    });
    // 直接在图上拖动 P
    var dragging = false;
    function fromPointer(e) {
      var l = cur();
      if (!geom || l.seq) return;
      var r = cv.getBoundingClientRect();
      var px = e.clientX - r.left;
      var x = geom.x0 + (px - geom.pad.l) / (geom.W - geom.pad.l - geom.pad.r) * (geom.x1 - geom.x0);
      var d = x - l.a;
      if (d !== 0) {
        side = d > 0 ? 1 : -1;
        if (sideBox) sideBox.querySelectorAll('button').forEach(function (b) { var on = +b.getAttribute('data-side') === side; b.classList.toggle('active', on); b.setAttribute('aria-pressed', on); });
      }
      var h = clamp(Math.abs(d), l.hmax * Math.pow(10, -l.dec), l.hmax);
      t = Math.log10(l.hmax / h) / l.dec;
      range.value = Math.round(t * 1000);
      update();
    }
    stage.addEventListener('pointerdown', function (e) { dragging = true; stopAuto(); stage.setPointerCapture(e.pointerId); fromPointer(e); });
    stage.addEventListener('pointermove', function (e) { if (dragging) fromPointer(e); });
    stage.addEventListener('pointerup', function () { dragging = false; });
    stage.addEventListener('pointercancel', function () { dragging = false; });

    // 首次进入视口：自动把 x 推向极限点演示一遍
    function stopAuto() { if (autoplay) { cancelAnimationFrame(autoplay); autoplay = null; } played = true; }
    function play() {
      if (played) return;
      played = true;
      if (REDUCE) { t = 0.9; range.value = 900; update(); return; }
      var t0 = performance.now();
      (function step(now) {
        var p = clamp((now - t0) / 3600, 0, 1);
        t = 0.92 * ease(p);
        range.value = Math.round(t * 1000);
        update();
        if (p < 1) autoplay = requestAnimationFrame(step); else autoplay = null;
      })(t0);
    }
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (en) {
        if (en[0].isIntersecting) { play(); io.disconnect(); }
      }, { threshold: 0.45 });
      io.observe(stage);
    }
    window.addEventListener('resize', function () { draw(); });
    setLimit(0);
  }

  /* ═════════════ 3. 黑板：泰勒逼近粉笔图 ═════════════ */
  function initTaylorBoard() {
    var cv = $('labTaylorCanvas');
    var legend = $('labTaylorLegend');
    if (!cv) return;
    var frame = 0, frameStart = performance.now();

    function fact(n) { var r = 1; for (var i = 2; i <= n; i++) r *= i; return r; }
    function sinT(n) { return function (x) { var s = 0; for (var k = 0; 2 * k + 1 <= n; k++) s += Math.pow(-1, k) * Math.pow(x, 2 * k + 1) / fact(2 * k + 1); return s; }; }

    function chalkLine(g, pts, color, width, alpha) {
      for (var pass = 0; pass < 2; pass++) {
        g.save();
        g.strokeStyle = color; g.globalAlpha = alpha * (pass ? 0.35 : 0.9);
        g.lineWidth = width + (pass ? 2.2 : 0); g.lineCap = 'round'; g.lineJoin = 'round';
        g.beginPath();
        var st = false;
        for (var i = 0; i < pts.length; i++) {
          var p = pts[i];
          if (!p) { st = false; continue; }
          var jx = pass ? (Math.sin(i * 12.9898) * 0.6) : 0, jy = pass ? (Math.cos(i * 78.233) * 0.6) : 0;
          if (!st) { g.moveTo(p[0] + jx, p[1] + jy); st = true; } else g.lineTo(p[0] + jx, p[1] + jy);
        }
        g.stroke();
        g.restore();
      }
    }
    function sample(fn, X, Y, x0, x1, H, prog) {
      var out = [];
      var end = x0 + (x1 - x0) * (prog == null ? 1 : prog);
      var n = 260;
      for (var i = 0; i <= n; i++) {
        var x = x0 + (x1 - x0) * i / n;
        if (x > end) break;
        var y = fn(x);
        var py = Y(y);
        out.push(isFinite(py) && py > -60 && py < H + 60 ? [X(x), py] : null);
      }
      return out;
    }
    function setLegend(items) {
      if (!legend) return;
      legend.innerHTML = items.map(function (it) { return '<span style="color:' + it[1] + '">' + it[0] + '</span>'; }).join('');
    }

    function draw(now) {
      var f = fitCanvas(cv);
      var g = f.ctx, W = f.w, H = f.h;
      g.clearRect(0, 0, W, H);
      var e = now - frameStart;
      var prog = REDUCE ? 1 : clamp(e / 900, 0, 1);
      var view = frame === 3 ? { x0: -0.95, x1: 2.35, y0: -2.6, y1: 6 } : { x0: -2 * Math.PI, x1: 2 * Math.PI, y0: -1.75, y1: 1.75 };
      function X(x) { return (x - view.x0) / (view.x1 - view.x0) * W; }
      function Y(y) { return H - (y - view.y0) / (view.y1 - view.y0) * H; }

      // 粉笔坐标轴
      chalkLine(g, [[0, Y(0)], [W, Y(0)]], C.chalk, 1, 0.32);
      chalkLine(g, [[X(0), 0], [X(0), H]], C.chalk, 1, 0.32);

      if (frame === 0) {
        var orders = [1, 3, 5, 7, 9];
        var k = REDUCE ? 4 : Math.min(4, Math.floor(e / 850));
        var sub = REDUCE ? 1 : clamp((e - k * 850) / 700, 0, 1);
        chalkLine(g, sample(Math.sin, X, Y, view.x0, view.x1, H), C.chalk, 2.4, 0.95);
        var cols = [C.chalkP, C.chalkB, C.chalkY, C.chalkP, C.chalkB];
        for (var j = 0; j <= k; j++) {
          chalkLine(g, sample(sinT(orders[j]), X, Y, view.x0, view.x1, H, j === k ? sub : 1), cols[j], 1.8, j === k ? 0.95 : 0.28);
        }
        setLegend([['sin x', C.chalk], ['T' + sub2(orders[k]) + '(x)', cols[k]], ['阶数越高，贴得越远', 'rgba(243,240,231,.6)']]);
      } else if (frame === 1) {
        var x0 = REDUCE ? 0.9 : 1.9 * Math.sin(e / 1500);
        chalkLine(g, sample(Math.sin, X, Y, view.x0, view.x1, H, prog), C.chalk, 2.4, 0.95);
        var m = Math.cos(x0), b = Math.sin(x0);
        chalkLine(g, [[X(x0 - 2.6), Y(b - 2.6 * m)], [X(x0 + 2.6), Y(b + 2.6 * m)]], C.chalkY, 2, 0.9);
        g.save(); g.fillStyle = C.chalkP; g.beginPath(); g.arc(X(x0), Y(b), 5, 0, Math.PI * 2); g.fill(); g.restore();
        setLegend([['f(x) = sin x', C.chalk], ['切线 = 一阶近似', C.chalkY], ['x₀ = ' + x0.toFixed(2), C.chalkP]]);
      } else if (frame === 2) {
        var lim = 2.6;
        g.save();
        g.fillStyle = 'rgba(245,175,175,.22)';
        g.beginPath();
        for (var x = -lim; x <= lim; x += 0.02) g.lineTo(X(x), Y(Math.sin(x)));
        for (var x2 = lim; x2 >= -lim; x2 -= 0.02) g.lineTo(X(x2), Y(x2));
        g.closePath(); g.globalAlpha = prog; g.fill();
        g.restore();
        chalkLine(g, sample(function (x) { return x; }, X, Y, -2.2, 2.2, H), C.chalkB, 1.4, 0.55);
        chalkLine(g, sample(Math.sin, X, Y, view.x0, view.x1, H, prog), C.chalk, 2.4, 0.95);
        chalkLine(g, sample(sinT(3), X, Y, -3.2, 3.2, H, prog), C.chalkY, 2, 0.95);
        setLegend([['sin x', C.chalk], ['x − x³/6', C.chalkY], ['阴影 = sin x − x ≈ −x³/6', C.chalkP]]);
      } else {
        var ex3 = function (x) { return 1 + x + x * x / 2 + x * x * x / 6; };
        var ln3 = function (x) { return x - x * x / 2 + x * x * x / 3; };
        chalkLine(g, sample(Math.exp, X, Y, view.x0, view.x1, H, prog), C.chalk, 2.4, 0.95);
        chalkLine(g, sample(ex3, X, Y, view.x0, view.x1, H, prog), C.chalkY, 1.9, 0.9);
        chalkLine(g, sample(Math.log1p, X, Y, -0.94, view.x1, H, prog), C.chalkB, 2.4, 0.95);
        chalkLine(g, sample(ln3, X, Y, view.x0, view.x1, H, prog), C.chalkP, 1.9, 0.9);
        setLegend([['eˣ', C.chalk], ['1 + x + x²/2 + x³/6', C.chalkY], ['ln(1 + x)', C.chalkB], ['x − x²/2 + x³/3', C.chalkP]]);
      }
    }
    function sub2(n) { return String(n).split('').map(function (c) { return '₀₁₂₃₄₅₆₇₈₉'[+c]; }).join(''); }

    window.addEventListener('lab:taylor-frame', function (ev) {
      frame = (ev.detail && ev.detail.index) || 0;
      frameStart = performance.now();
      if (REDUCE) draw(performance.now());
      kick();
    });
    addLoop(cv, draw, function () { draw(performance.now()); });
    window.addEventListener('resize', function () { draw(performance.now()); });
  }

  /* ═════════════ 4. 学科实验卡 ═════════════ */
  var subjectLoops = [];
  function mountSubjectLabs() {
    subjectLoops.forEach(function (L) { L.dead = true; if (visIO) visIO.unobserve(L.el); });
    loops = loops.filter(function (L) { return !L.dead; });
    subjectLoops = [];
    document.querySelectorAll('#subjectCards canvas[data-lab]').forEach(function (cv) {
      var kind = cv.getAttribute('data-lab');
      var out = cv.parentNode.querySelector('.lab-subj-readout');
      var fn = kind === 'calculus' ? riemann : kind === 'linalg' ? matrixLab : kind === 'prob' ? galton : null;
      if (!fn) return;
      var inst = fn(cv, out);
      subjectLoops.push(addLoop(cv, inst.step, inst.still));
    });
    watchReveal(document.getElementById('subjectCards'));
  }

  function riemann(cv, out) {
    var f = function (x) { return 0.9 + 0.55 * Math.sin(1.6 * x) + 0.12 * x * x; };
    var a = 0.3, b = 3.7;
    var exact = (function () { var n = 2000, h = (b - a) / n, s = f(a) + f(b); for (var i = 1; i < n; i++) s += f(a + i * h) * (i % 2 ? 4 : 2); return s * h / 3; })();
    var NS = [4, 8, 16, 32, 64];
    function render(n, grow) {
      var fc = fitCanvas(cv), g = fc.ctx, W = fc.w, H = fc.h;
      var X = function (x) { return 26 + (x - 0) / 4 * (W - 44); };
      var Y = function (y) { return H - 26 - y / 3.4 * (H - 56); };
      g.clearRect(0, 0, W, H);
      var dx = (b - a) / n, sum = 0;
      for (var i = 0; i < n; i++) {
        var mid = a + (i + 0.5) * dx, hgt = f(mid);
        sum += hgt * dx;
        var gi = clamp(grow * n - i, 0, 1);
        g.fillStyle = 'rgba(36,71,201,.16)'; g.strokeStyle = 'rgba(36,71,201,.55)'; g.lineWidth = 1;
        var top = Y(0) - (Y(0) - Y(hgt)) * gi;
        g.fillRect(X(a + i * dx), top, X(a + (i + 1) * dx) - X(a + i * dx), Y(0) - top);
        if (n <= 32) g.strokeRect(X(a + i * dx), top, X(a + (i + 1) * dx) - X(a + i * dx), Y(0) - top);
      }
      g.strokeStyle = C.ink; g.lineWidth = 2.2; g.beginPath();
      for (var x = 0.05; x <= 3.95; x += 0.02) { if (x === 0.05) g.moveTo(X(x), Y(f(x))); else g.lineTo(X(x), Y(f(x))); }
      g.stroke();
      g.strokeStyle = 'rgba(23,25,30,.5)'; g.lineWidth = 1.2;
      g.beginPath(); g.moveTo(14, Y(0)); g.lineTo(W - 10, Y(0)); g.stroke();
      g.fillStyle = C.ink2; g.font = 'italic 13px ' + TEX_FONT; g.textAlign = 'center';
      g.fillText('a', X(a), Y(0) + 15); g.fillText('b', X(b), Y(0) + 15);
      if (out) out.textContent = 'n = ' + n + '   Σ ≈ ' + sum.toFixed(4) + '   ∫ = ' + exact.toFixed(4);
    }
    var t0 = performance.now();
    return {
      step: function (now) {
        var e = (now - t0) % (NS.length * 1700);
        var k = Math.floor(e / 1700);
        render(NS[k], clamp((e - k * 1700) / 650, 0, 1));
      },
      still: function () { render(32, 1); }
    };
  }

  function matrixLab(cv, out) {
    // A = [[1, 1], [0.5, 1.5]]，特征值 2 与 1/2，特征向量 (1,1) 与 (2,−1)
    var A = [[1, 1], [0.5, 1.5]];
    var V = [[1, 1], [2, -1]];
    function render(s) {
      var fc = fitCanvas(cv), g = fc.ctx, W = fc.w, H = fc.h;
      var u = 30, cx = W / 2 + 20, cy = H / 2 + 14;
      var M = [[1 + s * (A[0][0] - 1), s * A[0][1]], [s * A[1][0], 1 + s * (A[1][1] - 1)]];
      function T(x, y) { return [cx + u * (M[0][0] * x + M[0][1] * y), cy - u * (M[1][0] * x + M[1][1] * y)]; }
      g.clearRect(0, 0, W, H);
      // 变换后的网格（中心粗、外圈淡）
      for (var k = -7; k <= 7; k++) {
        g.strokeStyle = k === 0 ? 'rgba(19,138,94,.7)' : 'rgba(19,138,94,' + (0.34 - Math.abs(k) * 0.03).toFixed(2) + ')';
        g.lineWidth = k === 0 ? 1.6 : 1;
        var p = T(k, -7), q = T(k, 7); g.beginPath(); g.moveTo(p[0], p[1]); g.lineTo(q[0], q[1]); g.stroke();
        p = T(-7, k); q = T(7, k); g.beginPath(); g.moveTo(p[0], p[1]); g.lineTo(q[0], q[1]); g.stroke();
      }
      // 特征方向：变换前后都在这条直线上
      g.setLineDash([5, 5]); g.strokeStyle = 'rgba(218,106,20,.75)'; g.lineWidth = 1.4;
      V.forEach(function (v) { g.beginPath(); g.moveTo(cx - v[0] * u * 8, cy + v[1] * u * 8); g.lineTo(cx + v[0] * u * 8, cy - v[1] * u * 8); g.stroke(); });
      g.setLineDash([]);
      function arrow(x, y, color, w) {
        var p = T(x, y), ang = Math.atan2(p[1] - cy, p[0] - cx);
        g.strokeStyle = color; g.fillStyle = color; g.lineWidth = w;
        g.beginPath(); g.moveTo(cx, cy); g.lineTo(p[0], p[1]); g.stroke();
        g.beginPath(); g.moveTo(p[0], p[1]);
        g.lineTo(p[0] - 9 * Math.cos(ang - 0.4), p[1] - 9 * Math.sin(ang - 0.4));
        g.lineTo(p[0] - 9 * Math.cos(ang + 0.4), p[1] - 9 * Math.sin(ang + 0.4));
        g.closePath(); g.fill();
      }
      arrow(1, 0, 'rgba(23,25,30,.55)', 1.6);
      arrow(0, 1, 'rgba(23,25,30,.55)', 1.6);
      arrow(V[0][0], V[0][1], C.orange, 2.6);
      arrow(V[1][0] * 0.5, V[1][1] * 0.5, C.red, 2.6);
      var l1 = 1 + s * (2 - 1), l2 = 1 + s * (0.5 - 1);
      if (out) out.textContent = 'Av = λv   λ₁ → ' + l1.toFixed(2) + '   λ₂ → ' + l2.toFixed(2);
    }
    var t0 = performance.now();
    return {
      step: function (now) { var ph = ((now - t0) / 4200) % 1; render((1 - Math.cos(ph * Math.PI * 2)) / 2); },
      still: function () { render(1); }
    };
  }

  function galton(cv, out) {
    var ROWS = 8;
    var balls = [], bins = new Array(ROWS + 1).fill(0), total = 0, lastSpawn = 0;
    function binom(n, k) { var r = 1; for (var i = 1; i <= k; i++) r = r * (n - k + i) / i; return r; }
    function render(now) {
      var fc = fitCanvas(cv), g = fc.ctx, W = fc.w, H = fc.h;
      var sp = Math.min(22, (W - 40) / (ROWS + 2));
      var cx = W / 2, top = 34, rowH = 11;
      var binTop = top + ROWS * rowH + 14, binBottom = H - 14;
      g.clearRect(0, 0, W, H);
      // 钉子
      g.fillStyle = C.ink2;
      for (var r = 0; r < ROWS; r++) for (var k = 0; k <= r; k++) {
        g.beginPath(); g.arc(cx + (k - r / 2) * sp, top + r * rowH, 1.8, 0, Math.PI * 2); g.fill();
      }
      // 柱子
      var maxC = Math.max(6, Math.max.apply(null, bins));
      for (var i = 0; i <= ROWS; i++) {
        var x = cx + (i - ROWS / 2) * sp;
        var hh = (binBottom - binTop) * bins[i] / maxC;
        g.fillStyle = 'rgba(218,106,20,.3)'; g.strokeStyle = 'rgba(218,106,20,.85)'; g.lineWidth = 1;
        g.fillRect(x - sp / 2 + 2, binBottom - hh, sp - 4, hh);
        g.strokeRect(x - sp / 2 + 2, binBottom - hh, sp - 4, hh);
      }
      g.strokeStyle = 'rgba(23,25,30,.5)'; g.beginPath(); g.moveTo(cx - (ROWS / 2 + 1) * sp, binBottom); g.lineTo(cx + (ROWS / 2 + 1) * sp, binBottom); g.stroke();
      // 理论分布 B(8, 1/2) 包络
      if (total > 30) {
        g.strokeStyle = C.ink; g.lineWidth = 1.6; g.beginPath();
        var peak = binom(ROWS, ROWS / 2);
        for (var j = 0; j <= ROWS; j++) {
          var px = cx + (j - ROWS / 2) * sp;
          var py = binBottom - (binBottom - binTop) * (binom(ROWS, j) / peak) * (Math.max.apply(null, bins) / maxC);
          if (j === 0) g.moveTo(px, py); else g.lineTo(px, py);
        }
        g.stroke();
      }
      // 小球
      g.fillStyle = C.blue;
      balls.forEach(function (b) {
        var age = (now - b.t0) / 95;
        var r = Math.floor(age), fr = age - r;
        if (r >= ROWS) return;
        var rights = 0; for (var q = 0; q < r; q++) rights += b.path[q];
        var x0 = cx + (rights - r / 2) * sp;
        var x1 = cx + (rights + b.path[r] - (r + 1) / 2) * sp;
        var x = x0 + (x1 - x0) * fr;
        var y = top - 10 + (r + fr) * rowH - Math.sin(fr * Math.PI) * 4;
        g.beginPath(); g.arc(x, y, 3, 0, Math.PI * 2); g.fill();
      });
      if (out) out.textContent = 'n = ' + total + '   B(8, ½)';
    }
    function prefill() {
      for (var i = 0; i <= ROWS; i++) bins[i] = Math.round(binom(ROWS, i) * 0.9);
      total = bins.reduce(function (a, b) { return a + b; }, 0);
    }
    return {
      step: function (now) {
        if (now - lastSpawn > 130) {
          lastSpawn = now;
          var path = []; for (var r = 0; r < ROWS; r++) path.push(Math.random() < 0.5 ? 0 : 1);
          balls.push({ t0: now, path: path });
        }
        balls = balls.filter(function (b) {
          if ((now - b.t0) / 95 >= ROWS) {
            bins[b.path.reduce(function (a, c) { return a + c; }, 0)]++; total++;
            return false;
          }
          return true;
        });
        if (total >= 260) { bins.fill(0); total = 0; }
        render(now);
      },
      still: function () { prefill(); render(0); }
    };
  }

  /* ═════════════ 5. 老师工作证：全息膜 ═════════════ */
  function initBadges(root) {
    (root || document).querySelectorAll('.lab-badge').forEach(function (b) {
      if (b.__lab) return; b.__lab = true;
      if (!FINE_POINTER || REDUCE) return;
      b.addEventListener('pointermove', function (e) {
        var r = b.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        b.style.setProperty('--mx', (px * 100).toFixed(1) + '%');
        b.style.setProperty('--my', (py * 100).toFixed(1) + '%');
        b.style.setProperty('--ry', ((px - 0.5) * 10).toFixed(2) + 'deg');
        b.style.setProperty('--rx', ((0.5 - py) * 8).toFixed(2) + 'deg');
      });
      b.addEventListener('pointerleave', function () {
        b.style.setProperty('--rx', '0deg'); b.style.setProperty('--ry', '0deg');
      });
    });
  }

  /* ═════════════ 6. 演算纸页眉 ═════════════ */
  function initSheetMeta() {
    var d = new Date();
    var pad = function (n) { return n < 10 ? '0' + n : String(n); };
    var dateEl = $('labSheetDate');
    if (dateEl) dateEl.textContent = d.getFullYear() + '.' + pad(d.getMonth() + 1) + '.' + pad(d.getDate());
    var n = (window.SOP_LIBRARY || []).length;
    var noEl = $('labSheetNo');
    if (noEl && n) noEl.textContent = String(n).padStart(3, '0');
    var cnt = $('heroMetricSopCount');
    if (cnt && n) cnt.textContent = n + ' 套审校母题方案';
  }

  function boot() {
    initSheetMeta();
    watchReveal(document);
    initHeroPlot();
    initScope();
    initTaylorBoard();
    mountSubjectLabs();
    initBadges(document);
    // 首屏不等滚动，直接触发荧光笔和红笔
    var hero = $('labHero');
    if (hero) setTimeout(function () { hero.classList.add('is-inview'); }, 120);
  }

  window.NotebookLab = {
    mountSubjectLabs: mountSubjectLabs,
    initBadges: initBadges,
    watchReveal: watchReveal
  };

  if (document.readyState === 'complete') boot();
  else window.addEventListener('load', boot);
})();
