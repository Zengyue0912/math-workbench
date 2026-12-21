/* Geometry and reading controls shared by the catalogue and the comparison view. */
window.ReadingUI = (() => {
  const prompts = {
    'calc-t001': ['根式和分母各有什么限制？','为什么要取交集？','端点和分母零点能取吗？'],
    'calc-1inf-power': ['为什么不能直接代入？','取对数后，指数去了哪里？','对数的首个非零项是什么？','对数极限如何还原？'],
    'calc-imp-g11-108': ['为什么要先限制极角？','面积元里为什么多了一个 r？','怎样利用区域的对称性？'],
    'calc-t340': ['怎样从积分限读出区域？','两条曲线在哪里相交？','为什么用上边界减下边界？','换成横切后面积是否相同？'],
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

  function mountSlice(panel) {
    panel.innerHTML = `
      <div class="cut-switch" role="group" aria-label="积分次序">
        <button type="button" data-cut="x">竖切 · 先积 y</button>
        <button type="button" data-cut="y">横切 · 先积 x</button>
      </div>
      <svg class="cut-plot" viewBox="0 0 410 310" role="img" aria-label="两曲线交于原点和 (1,1)，金色线段为当前截面">
        <path d="M45 270H375 M84 290V12" stroke="#6b827c" stroke-width="1.4" fill="none"/>
        <path d="M368 266L377 270L368 274 M80 20L84 11L88 20" fill="#6b827c"/>
        <path d="M84 40H314V270" fill="none" stroke="#9eafa8" stroke-dasharray="4 5"/>
        <path d="M84 270 Q84 155 314 40 Q199 270 84 270" fill="#cfe7de"/>
        <path d="M84 270 Q84 155 314 40" stroke="#176390" stroke-width="3" fill="none"/>
        <path d="M84 270 Q199 270 314 40" stroke="#bb462e" stroke-width="3" fill="none"/>
        <g font-family="Georgia,serif" font-size="17" fill="#314b45">
          <text x="68" y="289">0</text><text x="310" y="290">1</text>
          <text x="65" y="45">1</text><text x="381" y="276">x</text><text x="64" y="17">y</text>
          <text x="324" y="41">(1, 1)</text><text x="105" y="91" fill="#176390">y = √x</text>
          <text x="280" y="177" fill="#bb462e">y = x²</text>
          <text x="151" y="190" font-size="25" font-style="italic">D</text>
        </g>
        <circle cx="314" cy="40" r="4" fill="#1b3934"/>
        <path class="slice-guide" stroke="#91713c" stroke-dasharray="4 4" fill="none"/>
        <path class="slice-line" stroke="#ce880f" stroke-width="5" stroke-linecap="round"/>
        <g class="slice-points" fill="white" stroke="#9b660e" stroke-width="2"><circle r="4"/><circle r="4"/></g>
      </svg>
      <label class="slice-control">移动截面<input type="range" min="0" max="100" value="50"><output></output></label>
      <div class="slice-data"></div><div class="slice-limits"></div><div class="slice-formula"></div>
      <div class="slice-note"></div>`;
    const get = selector => panel.querySelector(selector);
    const slider = get('input');
    let horizontal = false;
    function draw() {
      const t = Number(slider.value) / 100;
      const low = t*t;
      const high = Math.sqrt(t);
      const point = z => [84+230*(horizontal ? z : t),270-230*(horizontal ? t : z)];
      get('.slice-guide').setAttribute('d', `M${point(0)}L${point(low)}`);
      get('.slice-line').setAttribute('d', `M${point(low)}L${point(high)}`);
      get('.slice-points').querySelectorAll('circle').forEach((dot,i)=>{
        const [x,y] = point(i ? high : low);
        dot.setAttribute('cx', x);
        dot.setAttribute('cy', y);
      });
      const a = horizontal ? 'y' : 'x';
      const [loName,hiName] = horizontal ? ['左界','右界'] : ['下界','上界'];
      get('output').textContent = `${a} = ${t.toFixed(2)}`;
      const readout = `${loName} ${low.toFixed(3)}　${hiName} ${high.toFixed(3)}　长度 ${(high-low).toFixed(3)}`;
      get('.slice-data').textContent = readout;
      slider.setAttribute('aria-valuetext', get('output').textContent + ' ' + readout);
    }
    function select(axis) {
      horizontal = axis === 'y';
      panel.querySelectorAll('[data-cut]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.cut===axis)));
      get('.slice-limits').textContent = horizontal ? '0 ≤ y ≤ 1， y² ≤ x ≤ √y' : '0 ≤ x ≤ 1， x² ≤ y ≤ √x';
      const inner = horizontal ? 'x' : 'y';
      const tex = `\\int_0^1\\!\\mathrm{d}${axis}\\int_{${axis}^2}^{\\sqrt{${axis}}} f(x,y)\\,\\mathrm{d}${inner}`;
      get('.slice-formula').innerHTML = md('$\\displaystyle ' + tex + '$');
      get('.slice-note').textContent = horizontal
        ? '固定 y，从蓝线 x = y² 到红线 x = √y。横切后面积仍为 1/3。'
        : '固定 x，从红线 y = x² 到蓝线 y = √x。拖动滑块观察截面长度。';
      draw();
    }
    panel.querySelectorAll('[data-cut]').forEach(b=>b.onclick = ()=>select(b.dataset.cut));
    slider.oninput = draw;
    const plot = get('.cut-plot');
    const drag = event => {
      const local = new DOMPoint(event.clientX,event.clientY).matrixTransform(plot.getScreenCTM().inverse());
      const fraction = (horizontal ? 270-local.y : local.x-84) / 230;
      slider.value = Math.round(100*Math.max(0, Math.min(1, fraction)));
      draw();
    };
    plot.onpointerdown = event => {
      if (event.button !== 0) return;
      plot.setPointerCapture(event.pointerId);
      drag(event);
    };
    plot.onpointermove = event => {
      if (plot.hasPointerCapture(event.pointerId)) drag(event);
    };
    select('x');
  }

  function setupComparison(root, problem, guide) {
    root.classList.remove('has-figure','figure-mode');
    const figure = root.querySelector('.sop-diagram-card');
    if (!figure || !guide) return;
    root.classList.add('has-figure');
    const controls = document.createElement('div');
    controls.className = 'reading-switch';
    controls.innerHTML = `<button data-mode="figure">图解学习</button><button data-mode="compare">解法对照</button>`;
    root.prepend(controls);
    const grid = root.querySelector('.cmp-grid');
    const left = document.createElement('aside');
    left.className = 'figure-pane';
    const interactive = guide.id === 'calc-t340' && sliceExample(problem);
    left.innerHTML = `<h2>${interactive ? '积分区域 D' : '几何图解'}</h2>`;
    if (interactive) mountSlice(figure);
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

  return {problemText, topicFigure, setupComparison, stepQuestion:(id,index)=>prompts[id]?.[index]};
})();

