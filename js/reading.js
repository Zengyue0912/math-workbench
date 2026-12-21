/* Geometry and reading controls shared by the catalogue and the comparison view. */
window.ReadingUI = (() => {
  const prompts = {
    'calc-t001': ['根式和分母各有什么限制？','为什么要取交集？','端点和分母零点能取吗？'],
    'calc-1inf-power': ['为什么不能直接代入？','取对数后，指数去了哪里？','对数的首个非零项是什么？','对数极限如何还原？'],
    'calc-imp-g11-108': ['为什么要先限制极角？','面积元里为什么多了一个 r？','怎样利用区域的对称性？'],
    'calc-t340': ['怎样从积分限读出区域？','两条曲线在哪里相交？','为什么用上边界减下边界？','换成横切后面积是否相同？'],
    'calc-imp-g11-131': ['竖切时 y 的上下界分别是多少？','三角形顶点都在哪里？','横切后 x 的左右界怎样变化？'],
    'calc-imp-g11-134': ['积分区域对应哪个象限的圆弧？','为什么交换次序后积分限形式完全对称？'],
    'calc-imp-g11-136': ['哪条曲线在上面？','抛物线与直线在哪里相交？','反解 x 后哪个是右边界？'],
    'calc-imp-g11-137': ['y=e^x 在 x∈[0,1] 上的值域是多少？','横切后为什么 x 的下界变成 ln y？'],
    'calc-t191': ['为什么要减去 x²？','罗尔定理需要哪些条件？','为什么比较两个端点？','怎样从导数为零得到结论？']
  };

  function sliceExample(problem) {
    return problem.id === 'p-t340' && problem.question === String.raw`由累次积分 \int_0^1 dx \int_{x^2}^{\sqrt{x}} f(x,y) dy 还原积分区域 D，并计算 f(x,y)=1 时区域 D 的面积`;
  }

  function problemText(problem) {
    const text = problem.question || '';
    if (sliceExample(problem)) {
      return md('由下列累次积分还原积分区域 $D$，并计算 $f(x,y)=1$ 时区域的面积。')
        + '<div class="topic-integral">' + md('$\\displaystyle\\int_0^1 \\,\\mathrm{d}x\\int_{x^2}^{\\sqrt{x}} f(x,y)\\,\\mathrm{d}y$') + '</div>';
    }
    return md(text.includes('$') || !/[\\^_]/.test(text) ? text : '$' + text + '$');
  }

  function topicFigure(id) {
    const figure = window.SOP_DIAGRAMS?.[id];
    return figure ? `<div class="topic-sketch" aria-hidden="true">${figure.svg}</div>` : '';
  }

  // 构建 6 道可拖拽交互切片配置（笛卡尔竖切/横切 + 极坐标射线扫描）
  function buildPath(pts) {
    return pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ');
  }

  function samplePoints(fn, t0, t1, n, mapXY) {
    const out = [];
    for (let i = 0; i <= n; i++) {
      const t = t0 + (t1 - t0) * i / n;
      out.push(mapXY(t, fn(t)));
    }
    return out;
  }

  const CARTESIAN_SPECS = {
    'calc-t340': {
      title: '积分区域 D · 竖切 / 横切',
      aria: '两曲线 y=x² 与 y=√x 交于原点和 (1,1)，金色线段为当前截面',
      xRange: [0, 1], yRange: [0, 1],
      xTicks: [[0,'0'], [1,'1']], yTicks: [[1,'1']],
      cornerPt: [1, 1, '(1, 1)'],
      regionPath: map => {
        const up = samplePoints(x => Math.sqrt(x), 0, 1, 60, map);
        const lo = samplePoints(x => x * x, 1, 0, 60, map);
        return buildPath([...up, ...lo]) + ' Z';
      },
      curves: map => [
        { d: buildPath(samplePoints(x => Math.sqrt(x), 0, 1, 60, map)), color: '#176390', label: 'y = √x', lx: 0.12, ly: 0.78 },
        { d: buildPath(samplePoints(x => x * x, 0, 1, 60, map)), color: '#bb462e', label: 'y = x²', lx: 0.72, ly: 0.34 }
      ],
      dLabel: [0.36, 0.44],
      slice: {
        x: { range: [0, 1], lo: t => t * t, hi: t => Math.sqrt(t), limits: '0 ≤ x ≤ 1， x² ≤ y ≤ √x', tex: '\\int_0^1\\!\\mathrm{d}x\\int_{x^2}^{\\sqrt{x}} f(x,y)\\,\\mathrm{d}y', note: '固定 x，从红线 y = x² 到蓝线 y = √x。拖动滑块观察截面长度。' },
        y: { range: [0, 1], lo: t => t * t, hi: t => Math.sqrt(t), limits: '0 ≤ y ≤ 1， y² ≤ x ≤ √y', tex: '\\int_0^1\\!\\mathrm{d}y\\int_{y^2}^{\\sqrt{y}} f(x,y)\\,\\mathrm{d}x', note: '固定 y，从蓝线 x = y² 到红线 x = √y。横切后面积仍为 1/3。' }
      }
    },
    'calc-imp-g11-131': {
      title: '三角形区域换序 · 交互截面',
      aria: '直线 y=x、y=1 与 y 轴围成的三角形区域',
      xRange: [0, 1], yRange: [0, 1],
      xTicks: [[0,'0'], [1,'1']], yTicks: [[1,'1']],
      cornerPt: [1, 1, '(1, 1)'],
      regionPath: map => buildPath([map(0,0), map(0,1), map(1,1)]) + ' Z',
      curves: map => [
        { d: buildPath([map(0,1), map(1,1)]), color: '#176390', label: 'y = 1', lx: 0.42, ly: 1.07 },
        { d: buildPath([map(0,0), map(1,1)]), color: '#bb462e', label: 'y = x', lx: 0.62, ly: 0.48 }
      ],
      dLabel: [0.30, 0.72],
      slice: {
        x: { range: [0, 1], lo: t => t, hi: () => 1, limits: '0 ≤ x ≤ 1， x ≤ y ≤ 1', tex: '\\int_0^1\\!\\mathrm{d}x\\int_{x}^{1} f(x,y)\\,\\mathrm{d}y', note: '竖切（先积 y）：下界 y = x，上界 y = 1。' },
        y: { range: [0, 1], lo: () => 0, hi: t => t, limits: '0 ≤ y ≤ 1， 0 ≤ x ≤ y', tex: '\\int_0^1\\!\\mathrm{d}y\\int_{0}^{y} f(x,y)\\,\\mathrm{d}x', note: '横切（先积 x）：左界 x = 0，右界 x = y。' }
      }
    },
    'calc-imp-g11-136': {
      title: '抛物线与直线围域 · 交互截面',
      aria: '直线 y=x 与抛物线 y=x² 围成的月牙区域',
      xRange: [0, 1], yRange: [0, 1],
      xTicks: [[0,'0'], [1,'1']], yTicks: [[1,'1']],
      cornerPt: [1, 1, '(1, 1)'],
      regionPath: map => {
        const up = samplePoints(x => x, 0, 1, 50, map);
        const lo = samplePoints(x => x * x, 1, 0, 50, map);
        return buildPath([...up, ...lo]) + ' Z';
      },
      curves: map => [
        { d: buildPath([map(0,0), map(1,1)]), color: '#176390', label: 'y = x', lx: 0.25, ly: 0.56 },
        { d: buildPath(samplePoints(x => x * x, 0, 1, 60, map)), color: '#bb462e', label: 'y = x²', lx: 0.72, ly: 0.36 }
      ],
      dLabel: [0.46, 0.39],
      slice: {
        x: { range: [0, 1], lo: t => t * t, hi: t => t, limits: '0 ≤ x ≤ 1， x² ≤ y ≤ x', tex: '\\int_0^1\\!\\mathrm{d}x\\int_{x^2}^{x} f(x,y)\\,\\mathrm{d}y', note: '竖切（先积 y）：下界抛物线 y = x²，上界直线 y = x。' },
        y: { range: [0, 1], lo: t => t, hi: t => Math.sqrt(t), limits: '0 ≤ y ≤ 1， y ≤ x ≤ √y', tex: '\\int_0^1\\!\\mathrm{d}y\\int_{y}^{\\sqrt{y}} f(x,y)\\,\\mathrm{d}x', note: '横切（先积 x）：左界直线 x = y，右界抛物线 x = √y。' }
      }
    },
    'calc-imp-g11-134': {
      title: '第一象限圆弧围域 · 交互截面',
      aria: '单位圆第一象限四分之一圆域',
      xRange: [0, 1], yRange: [0, 1],
      xTicks: [[0,'0'], [1,'1']], yTicks: [[1,'1']],
      cornerPt: [0.707, 0.707, ''],
      regionPath: map => {
        const arc = samplePoints(x => Math.sqrt(Math.max(0, 1 - x * x)), 0, 1, 70, map);
        return buildPath([map(0,0), ...arc, map(1,0)]) + ' Z';
      },
      curves: map => [
        { d: buildPath(samplePoints(x => Math.sqrt(Math.max(0, 1 - x * x)), 0, 1, 70, map)), color: '#176390', label: 'x² + y² = 1', lx: 0.62, ly: 0.88 }
      ],
      dLabel: [0.35, 0.35],
      slice: {
        x: { range: [0, 1], lo: () => 0, hi: t => Math.sqrt(Math.max(0, 1 - t * t)), limits: '0 ≤ x ≤ 1， 0 ≤ y ≤ √(1−x²)', tex: '\\int_0^1\\!\\mathrm{d}x\\int_{0}^{\\sqrt{1-x^2}} f(x,y)\\,\\mathrm{d}y', note: '竖切（先积 y）：下界 x 轴，上界圆弧 y = √(1−x²)。' },
        y: { range: [0, 1], lo: () => 0, hi: t => Math.sqrt(Math.max(0, 1 - t * t)), limits: '0 ≤ y ≤ 1， 0 ≤ x ≤ √(1−y²)', tex: '\\int_0^1\\!\\mathrm{d}y\\int_{0}^{\\sqrt{1-y^2}} f(x,y)\\,\\mathrm{d}x', note: '横切（先积 x）：区域关于 y = x 对称，积分限形式完全相同。' }
      }
    },
    'calc-imp-g11-137': {
      title: '指数曲线围域 · 交互截面',
      aria: '曲线 y=e^x、直线 y=1 与 x=1 围成的区域',
      xRange: [0, 1], yRange: [0, Math.E],
      xTicks: [[0,'0'], [1,'1']], yTicks: [[1,'1'], [Math.E,'e']],
      cornerPt: [1, Math.E, '(1, e)'],
      regionPath: map => {
        const up = samplePoints(x => Math.exp(x), 0, 1, 60, map);
        return buildPath([map(0,1), ...up, map(1,1)]) + ' Z';
      },
      curves: map => [
        { d: buildPath(samplePoints(x => Math.exp(x), 0, 1, 60, map)), color: '#176390', label: 'y = eˣ', lx: 0.42, ly: 2.02 },
        { d: buildPath([map(0,1), map(1,1)]), color: '#bb462e', label: 'y = 1', lx: 0.45, ly: 0.72 }
      ],
      dLabel: [0.68, 1.38],
      slice: {
        x: { range: [0, 1], lo: () => 1, hi: t => Math.exp(t), limits: '0 ≤ x ≤ 1， 1 ≤ y ≤ eˣ', tex: '\\int_0^1\\!\\mathrm{d}x\\int_{1}^{e^x} f(x,y)\\,\\mathrm{d}y', note: '竖切（先积 y）：下界 y = 1，上界指数曲线 y = eˣ。' },
        y: { range: [1, Math.E], lo: t => Math.log(t), hi: () => 1, limits: '1 ≤ y ≤ e， ln y ≤ x ≤ 1', tex: '\\int_1^e\\!\\mathrm{d}y\\int_{\\ln y}^{1} f(x,y)\\,\\mathrm{d}x', note: '横切（先积 x）：左界反函数 x = ln y，右界竖线 x = 1。' }
      }
    }
  };

  function mountCartesian(panel, spec) {
    const [x0, x1] = spec.xRange;
    const [y0, y1] = spec.yRange;
    const px = x => 72 + (x - x0) / (x1 - x0) * 246;
    const py = y => 266 - (y - y0) / (y1 - y0) * 218;
    const map = (x, y) => [px(x), py(y)];

    const yTickSvg = spec.yTicks.map(([val, lbl]) => {
      const yy = py(val);
      return `<path d="M72 ${yy}H318" fill="none" stroke="#b9c3bd" stroke-dasharray="4 5"/>
              <text x="54" y="${yy + 5}" text-anchor="end">${lbl}</text>`;
    }).join('');
    const xTickSvg = spec.xTicks.map(([val, lbl]) => {
      const xx = px(val);
      return `<path d="M${xx} 48V266" fill="none" stroke="#d5ddd8" stroke-dasharray="4 5"/>
              <text x="${xx}" y="286" text-anchor="middle">${lbl}</text>`;
    }).join('');
    const curveSvg = spec.curves(map).map(c =>
      `<path d="${c.d}" stroke="${c.color}" stroke-width="2.8" fill="none"/>
       <text x="${px(c.lx)}" y="${py(c.ly)}" fill="${c.color}" font-size="15.5" font-weight="600">${c.label}</text>`
    ).join('');
    const cornerSvg = spec.cornerPt[2]
      ? `<circle cx="${px(spec.cornerPt[0])}" cy="${py(spec.cornerPt[1])}" r="4" fill="#184239"/>
         <text x="${px(spec.cornerPt[0]) + 8}" y="${py(spec.cornerPt[1]) + 4}" font-size="15">${spec.cornerPt[2]}</text>`
      : '';

    panel.innerHTML = `
      <div class="cut-switch" role="group" aria-label="积分次序">
        <button type="button" data-cut="x">竖切 · 先积 y</button>
        <button type="button" data-cut="y">横切 · 先积 x</button>
      </div>
      <svg class="cut-plot" viewBox="0 0 410 306" role="img" aria-label="${spec.aria}">
        <path d="M48 266H376 M72 284V16" stroke="#6b827c" stroke-width="1.4" fill="none"/>
        <path d="M369 262L378 266L369 270 M68 23L72 14L76 23" fill="#6b827c"/>
        <g font-family="Georgia,serif" font-size="15" fill="#314b45">
          ${xTickSvg}${yTickSvg}
          <text x="383" y="272">x</text><text x="56" y="22">y</text>
        </g>
        <path d="${spec.regionPath(map)}" fill="#cfe5dc"/>
        ${curveSvg}
        <text x="${px(spec.dLabel[0])}" y="${py(spec.dLabel[1])}" font-family="Georgia,serif" font-size="24" font-style="italic" fill="#184239">D</text>
        ${cornerSvg}
        <path class="slice-guide" stroke="#91713c" stroke-dasharray="4 4" fill="none"/>
        <path class="slice-line" stroke="#ce880f" stroke-width="5" stroke-linecap="round"/>
        <g class="slice-points" fill="#fffdf7" stroke="#9b660e" stroke-width="2"><circle r="4"/><circle r="4"/></g>
      </svg>
      <label class="slice-control">移动截面<input type="range" min="0" max="100" value="50"><output></output></label>
      <div class="slice-data"></div><div class="slice-limits"></div><div class="slice-formula"></div>
      <div class="slice-note"></div>`;

    const get = s => panel.querySelector(s);
    const slider = get('input');
    let axis = 'x';
    function draw() {
      const cfg = spec.slice[axis];
      const frac = Number(slider.value) / 100;
      const t = cfg.range[0] + (cfg.range[1] - cfg.range[0]) * frac;
      const low = cfg.lo(t);
      const high = cfg.hi(t);
      const pt = z => axis === 'y' ? map(z, t) : map(t, z);
      const guideStart = axis === 'y' ? map(x0, t) : map(t, y0);
      get('.slice-guide').setAttribute('d', `M${guideStart[0]} ${guideStart[1]} L${pt(low)[0]} ${pt(low)[1]}`);
      get('.slice-line').setAttribute('d', `M${pt(low)[0]} ${pt(low)[1]} L${pt(high)[0]} ${pt(high)[1]}`);
      get('.slice-points').querySelectorAll('circle').forEach((dot, i) => {
        const [cx, cy] = pt(i ? high : low);
        dot.setAttribute('cx', cx);
        dot.setAttribute('cy', cy);
      });
      const [loName, hiName] = axis === 'y' ? ['左界','右界'] : ['下界','上界'];
      get('output').textContent = `${axis} = ${t.toFixed(2)}`;
      const readout = `${loName} ${low.toFixed(3)}　${hiName} ${high.toFixed(3)}　长度 ${(high - low).toFixed(3)}`;
      get('.slice-data').textContent = readout;
      slider.setAttribute('aria-valuetext', `${get('output').textContent} ${readout}`);
    }
    function select(nextAxis) {
      axis = nextAxis;
      const cfg = spec.slice[axis];
      panel.querySelectorAll('[data-cut]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.cut === axis)));
      get('.slice-limits').textContent = cfg.limits;
      get('.slice-formula').innerHTML = md('$\\displaystyle ' + cfg.tex + '$');
      get('.slice-note').textContent = cfg.note;
      draw();
    }
    panel.querySelectorAll('[data-cut]').forEach(b => b.onclick = () => select(b.dataset.cut));
    slider.oninput = draw;
    const plot = get('.cut-plot');
    const drag = ev => {
      const local = new DOMPoint(ev.clientX, ev.clientY).matrixTransform(plot.getScreenCTM().inverse());
      const frac = axis === 'y' ? (266 - local.y) / 218 : (local.x - 72) / 246;
      slider.value = Math.round(100 * Math.max(0, Math.min(1, frac)));
      draw();
    };
    plot.onpointerdown = ev => {
      if (ev.button !== 0) return;
      plot.setPointerCapture(ev.pointerId);
      drag(ev);
    };
    plot.onpointermove = ev => {
      if (plot.hasPointerCapture(ev.pointerId)) drag(ev);
    };
    select('x');
  }

  // 极坐标偏心圆交互图（calc-imp-g11-108: (x-1)² + y² ≤ 1, r ≤ 2cosθ）
  function mountPolarCircle(panel) {
    const ox = 86, oy = 154, scale = 112;
    const map = (x, y) => [ox + x * scale, oy - y * scale];
    panel.innerHTML = `
      <svg class="cut-plot" viewBox="0 0 410 306" role="img" aria-label="偏心圆 (x-1)²+y²≤1 的极坐标射线扫描">
        <path d="M36 ${oy}H368 M${ox} 288V20" stroke="#6b827c" stroke-width="1.4" fill="none"/>
        <path d="M361 ${oy-4}L370 ${oy}L361 ${oy+4} M${ox-4} 27L${ox} 18L${ox+4} 27" fill="#6b827c"/>
        <circle cx="${ox + scale}" cy="${oy}" r="${scale}" fill="#cfe5dc" stroke="#176390" stroke-width="2.8"/>
        <circle cx="${ox + scale}" cy="${oy}" r="3.5" fill="#184239"/>
        <text x="${ox + scale + 6}" y="${oy + 18}" font-family="Georgia,serif" font-size="14" fill="#314b45">(1, 0)</text>
        <text x="${ox + 2 * scale + 6}" y="${oy + 18}" font-family="Georgia,serif" font-size="14" fill="#314b45">2</text>
        <text x="${ox - 14}" y="${oy + 18}" font-family="Georgia,serif" font-size="14" fill="#314b45">0</text>
        <text x="374" y="${oy + 5}" font-family="Georgia,serif" font-size="15" fill="#314b45">x</text>
        <text x="${ox - 16}" y="25" font-family="Georgia,serif" font-size="15" fill="#314b45">y</text>
        <text x="${ox + scale - 10}" y="${oy - 32}" font-family="Georgia,serif" font-size="22" font-style="italic" fill="#184239">D</text>
        <path class="polar-wedge" fill="rgba(206,136,15,0.22)" stroke="none"/>
        <path class="slice-line" stroke="#ce880f" stroke-width="4.5" stroke-linecap="round"/>
        <circle class="polar-dot" r="4.5" fill="#fffdf7" stroke="#9b660e" stroke-width="2"/>
      </svg>
      <label class="slice-control">转动极角 θ<input type="range" min="-85" max="85" value="30"><output></output></label>
      <div class="slice-data"></div>
      <div class="slice-limits">−π/2 ≤ θ ≤ π/2， 0 ≤ r ≤ 2cosθ</div>
      <div class="slice-formula"></div>
      <div class="slice-note">圆过原点且圆心在 (1,0)，从原点出发的射线穿过圆周时极径为 r(θ) = 2cosθ。</div>`;

    const get = s => panel.querySelector(s);
    const slider = get('input');
    get('.slice-formula').innerHTML = md('$\\displaystyle \\int_{-\\pi/2}^{\\pi/2}\\!\\mathrm{d}\\theta\\int_{0}^{2\\cos\\theta} r^2\\,\\mathrm{d}r$');
    function draw() {
      const deg = Number(slider.value);
      const rad = deg * Math.PI / 180;
      const r = 2 * Math.cos(rad);
      const [ex, ey] = map(r * Math.cos(rad), r * Math.sin(rad));
      get('.slice-line').setAttribute('d', `M${ox} ${oy} L${ex.toFixed(1)} ${ey.toFixed(1)}`);
      get('.polar-dot').setAttribute('cx', ex.toFixed(1));
      get('.polar-dot').setAttribute('cy', ey.toFixed(1));
      get('output').textContent = `θ = ${deg}°`;
      get('.slice-data').textContent = `极径 r(θ) = 2cos(${deg}°) = ${r.toFixed(3)}　终点 (${(r*Math.cos(rad)).toFixed(2)}, ${(r*Math.sin(rad)).toFixed(2)})`;
      // Wedge from 0 to current angle
      const steps = 24;
      const pts = [[ox, oy]];
      for (let i = 0; i <= steps; i++) {
        const a = rad * i / steps;
        const rr = 2 * Math.cos(a);
        pts.push(map(rr * Math.cos(a), rr * Math.sin(a)));
      }
      get('.polar-wedge').setAttribute('d', buildPath(pts) + ' Z');
    }
    slider.oninput = draw;
    draw();
  }

  function hasInteractive(id) {
    return id in CARTESIAN_SPECS || id === 'calc-imp-g11-108';
  }

  function setupComparison(root, problem, guide) {
    root.classList.remove('has-figure','figure-mode');
    if (!guide) return;
    let figure = root.querySelector('.sop-diagram-card');
    const interactive = hasInteractive(guide.id);
    if (!figure && !interactive) return;
    if (!figure) {
      figure = document.createElement('div');
      figure.className = 'sop-diagram-card';
    }
    root.classList.add('has-figure');
    const controls = document.createElement('div');
    controls.className = 'reading-switch';
    controls.innerHTML = `<button data-mode="figure">图解学习</button><button data-mode="compare">解法对照</button>`;
    root.prepend(controls);
    const grid = root.querySelector('.cmp-grid');
    const left = document.createElement('aside');
    left.className = 'figure-pane';

    const spec = CARTESIAN_SPECS[guide.id];
    if (spec) {
      left.innerHTML = `<h2>${spec.title}</h2>`;
      mountCartesian(figure, spec);
    } else if (guide.id === 'calc-imp-g11-108') {
      left.innerHTML = `<h2>偏心圆极坐标 · 极角扫描</h2>`;
      mountPolarCircle(figure);
    } else {
      left.innerHTML = `<h2>几何图解</h2>`;
    }
    left.append(figure);
    grid.prepend(left);
    const toggle = mode => {
      root.classList.toggle('figure-mode', mode === 'figure');
      controls.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed', String(mode===b.dataset.mode)));
      if (document.getElementById('view-compare').offsetWidth) fitFormulasSoon(root);
    };
    controls.querySelectorAll('button').forEach(b=>b.onclick = ()=>toggle(b.dataset.mode));
    toggle('figure');
  }

  return {problemText, topicFigure, setupComparison, hasInteractive, stepQuestion:(id,index)=>prompts[id]?.[index]};
})();
