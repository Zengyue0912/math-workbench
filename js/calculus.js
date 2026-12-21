/* 高数页沿用学科页的数据、检索和例题渲染。这里处理高数特有的页眉与目录。 */
const CalculusPage = (() => {
  const icon = (paths, size = 18) => `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none"
    stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"
    aria-hidden="true"><path d="${paths}"/></svg>`;
  const book = icon('M12 6Q8 3 2 5V19Q8 17 12 20Q16 17 22 19V5Q16 3 12 6V20', 20);
  const school = icon('M2 9L12 4L22 9L12 14Z M6 11V17Q12 21 18 17V11 M22 9V16');
  const speaker = icon('M3 9H7L12 5V19L7 15H3Z M16 9Q19 12 16 15 M19 6Q25 12 19 18', 15);

  function renderHead(host, subject, total, problems, students, schools) {
    host.innerHTML = `
      <div class="calc-intro">
        <div class="calc-intro-nav">
          <button type="button" class="calc-back" onclick="document.getElementById('nav-home').click()">${icon('M20 12H4M10 6L4 12L10 18',16)}返回学科广场</button>
          <button type="button" class="calc-demo" aria-controls="calcPlot" aria-expanded="false">
            ${icon('M3 4V20H22 M4 15Q9 3 14 11T22 8',16)}积分演示${icon('M6 9L12 15L18 9',14)}
          </button>
        </div>
        <h1>高等<span>数学</span><i lang="en">Calculus</i></h1>
        <div class="calc-stats">
          <span><b>${subject.categories.length}</b>知识大类</span>
          <span><b>${total}</b>题型</span>
          <span><b>${problems}</b>经典例题</span>
        </div>
        <p>${school}${escapeHtml(schools)} · ${subject.professors} 位教授审校${students ? ` · ${students} 位研究生精调` : ''}</p>
      </div>
      <figure id="calcPlot" class="calc-plot"></figure>
      <section class="calc-tutors" aria-label="选择讲解老师">
        <img src="assets/notebook/paperclip.webp" class="calc-clip" alt="">
        <div class="calc-tutor-top">
          <h2>讲解老师</h2>
          <button type="button" class="calc-solve" onclick="openTeacherSolver()">去解题 ${icon('M4 12H20M14 6L20 12L14 18',16)}</button>
        </div>
        <div class="calc-teachers" id="teacherRow"></div>
      </section>`;
    const plot = host.querySelector('.calc-plot');
    host.querySelector('.calc-demo').addEventListener('click', event => {
      event.currentTarget.setAttribute('aria-expanded', String(plot.classList.toggle('is-open')));
    });
    drawIntegral(plot);
  }

  function teacher(t, selected, avatar) {
    const on = selected === t.id;
    return `<div class="calc-choice ${on ? 'is-current' : ''}" style="--tint:${t.accentSoft};--accent:${t.accent}">
      <button type="button" class="calc-choose" data-teacher-id="${t.id}" aria-pressed="${on}"
        onclick="toggleSubscribeTeacher('${t.id}')" title="${escapeHtml(t.desc)}">
        <span class="mascot-wrap" aria-hidden="true">${avatar}</span>
        <span class="calc-name">${escapeHtml(t.name)}</span>
        <span class="calc-style">${escapeHtml(t.school.split(' · ')[0])}</span>
        <span class="calc-tick" aria-hidden="true">${icon('M5 12L10 17L20 6',14)}</span>
      </button>
      <button type="button" class="calc-listen" title="试听 ${escapeHtml(t.name)}" aria-label="试听 ${escapeHtml(t.name)}"
        onclick="playTeacherGreeting('${t.id}')">${speaker}</button>
    </div>`;
  }

  // t ∈ [0, π]，横纵轴等比例。拖动积分上限时，面积为 1 − cos(x)。
  function drawIntegral(figure) {
    const scale = 80, left = 39, bottom = 119;
    const x = t => left + scale * t, y = t => bottom - scale * Math.sin(t);
    const curve = Array.from({length:201}, (_,i) => {
      const t = -.25 + i * (Math.PI + .55) / 200;
      return (i ? 'L' : 'M') + x(t).toFixed(2) + ' ' + y(t).toFixed(2);
    }).join('');
    const formula = typeof katex === 'undefined' ? '∫₀ˣ sin t dt' :
      katex.renderToString('\\int_0^x \\sin t\\,\\mathrm{d}t', {throwOnError:false});
    figure.innerHTML = `
      <svg viewBox="0 0 344 166" fill="none" aria-hidden="true">
        <defs>
          <pattern id="calcLines" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(26)">
            <rect width="7" height="7" fill="#ffdf51" opacity=".36"/>
            <path d="M1 0V7" stroke="#dc9f12" stroke-opacity=".68" stroke-width="1.3"/>
          </pattern>
          <clipPath id="calcArea"><rect x="39" width="0" height="119"/></clipPath>
        </defs>
        <path d="${curve}V119H39Z" clip-path="url(#calcArea)" fill="url(#calcLines)"/>
        <g stroke="#4e5359" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round">
          <path d="M6 119H335l-8-4m8 4-8 4M39 151V9l-4 8m4-8 4 8"/>
          <path d="M35 39h8 M${x(Math.PI)} 119v5"/>
        </g>
        <path d="${curve}" stroke="var(--pen-blue)" stroke-width="2.8" stroke-linecap="round"/>
        <g class="calc-labels">
          <text x="22" y="44">1</text><text x="47" y="140">0</text>
          <text x="49" y="19">y</text><text x="326" y="139">t</text>
          <text x="${x(Math.PI)-5}" y="141">π</text>
          <text class="calc-sin" x="231" y="37">y = sin t</text>
        </g>
        <g class="calc-hint" fill="var(--pen-red)">
          <text x="114" y="23" transform="rotate(-5 114 23)">拖动红点</text>
          <path d="M184 15q21 0 22 22l-6-6m6 6 4-8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
        </g>
        <g class="calc-point">
          <path stroke="var(--pen-red)" stroke-width="1.8" stroke-dasharray="4 3"/>
          <circle r="10" fill="var(--pen-red)" opacity=".15"/>
          <circle r="5.8" fill="var(--pen-red)" stroke="#fffdf8" stroke-width="2"/>
          <text y="141" fill="var(--pen-red)" text-anchor="middle">x</text>
        </g>
      </svg>
      <input type="range" min="0" max="180" value="120" aria-label="拖动积分上限 x" title="拖动红点，观察阴影面积">
      <figcaption>${formula}<span>≈</span><b></b></figcaption>`;
    const slider = figure.querySelector('input');
    const point = figure.querySelector('.calc-point');
    function update() {
      const t = Number(slider.value) * Math.PI / 180;
      const area = (1 - Math.cos(t)).toFixed(2);
      point.setAttribute('transform', `translate(${x(t)} 0)`);
      point.querySelector('path').setAttribute('d', `M0 ${y(t)}V119`);
      point.querySelectorAll('circle').forEach(c => c.setAttribute('cy', y(t)));
      point.querySelector('text').style.display = t < .32 || t > Math.PI - .16 ? 'none' : '';
      figure.querySelector('#calcArea rect').setAttribute('width', scale * t);
      figure.querySelector('b').textContent = area;
      slider.setAttribute('aria-valuetext', `上限 ${t.toFixed(2)} 弧度，积分约为 ${area}`);
    }
    slider.addEventListener('input', () => {
      figure.querySelector('.calc-hint')?.remove();
      update();
    });
    update();
  }


  const mobile = matchMedia('(max-width: 650px)');
  const tablet = matchMedia('(max-width: 1120px)');
  const pageSize = () => mobile.matches ? 5 : tablet.matches ? 8 : 12;

  function suggestions() {
    return `<div class="calc-suggestions" aria-label="快捷搜索">
      ${['泰勒展开', '洛必达', '分部积分'].map(q =>
        `<button type="button" onclick="setSubjectSearch(this.textContent)">${q}</button>`).join('')}
    </div>`;
  }

  function contentsTitle(s) {
    return `<strong>${book}章节目录</strong><span>共 ${s.categories.length} 章</span>`;
  }

  function chapterPicker(s, state) {
    return `<label class="calc-picker"><span>切换章节</span>
      <select aria-label="选择高数章节" onchange="selectSubjectCat(Number(this.value))">
        ${state.query.trim() ? '<option selected disabled>搜索全部章节</option>' : ''}
        ${s.categories.map((c,i) =>
          `<option value="${i}" ${!state.query.trim() && i===state.activeCatIdx ? 'selected' : ''}>${String(i+1).padStart(2,'0')}　${escapeHtml(c.name)}</option>`).join('')}
      </select>${icon('M6 9L12 15L18 9',16)}</label>`;
  }

  function controls(count) {
    return `<div class="calc-tools">
      <span role="status">${count} 个题型</span>
      <div class="calc-pages" hidden>
        <button type="button" aria-label="上一页题型" aria-controls="topicGrid" onclick="CalculusPage.syncPage(-1)">${icon('M15 6L9 12L15 18',16)}</button>
        <span aria-live="polite"></span>
        <button type="button" aria-label="下一页题型" aria-controls="topicGrid" onclick="CalculusPage.syncPage(1)">${icon('M9 6L15 12L9 18',16)}</button>
      </div>
      <button type="button" class="calc-expand" aria-controls="topicGrid" onclick="toggleTopics(this)" hidden></button>
    </div>`;
  }

  // 只替换可见的题型，翻页保留当前例题。选题、切章或跨断点时回到选中项所在页。
  function syncPage(delta = 0) {
    const state = window.__subjUiState;
    const grid = document.getElementById('topicGrid');
    if (state?.key !== 'calculus' || !grid) return;
    const size = pageSize();
    const count = Math.ceil(grid.children.length / size);
    const pages = document.querySelector('#catList .calc-pages');
    const expand = document.querySelector('#catList .calc-expand');
    const index = Array.from(grid.children).findIndex(b => b.classList.contains('is-selected'));
    const page = delta ? Math.max(0, Math.min(count - 1, Number(grid.dataset.page) + delta))
                       : Math.floor(Math.max(0,index) / size);
    const all = state.expanded && count > 1;
    grid.dataset.page = page;
    grid.classList.toggle('is-expanded', all);
    Array.from(grid.children).forEach((el,i) => { el.hidden = !all && Math.floor(i / size) !== page; });
    pages.hidden = count <= 1 || all;
    pages.querySelector('span').textContent = `${page+1} / ${count}`;
    const [prev,next] = pages.querySelectorAll('button');
    prev.disabled = page === 0;
    next.disabled = page === count - 1;
    expand.hidden = count <= 1;
    expand.setAttribute('aria-expanded', String(all));
    expand.innerHTML = (all ? '收起' : '展开全部') + icon('M6 9L12 15L18 9', 15);
  }

  function focusChapter() {
    const main = document.querySelector('#catList .subj-main-card');
    const active = document.querySelector('#catList .subj-cat-btn.active');
    const picker = document.querySelector('#catList select');
    if (picker.offsetWidth) picker.focus({preventScroll:true});
    else if (active) {
      active.focus({preventScroll:true});
      const list = active.parentElement;
      const y = active.getBoundingClientRect().top - list.getBoundingClientRect().top;
      if (y < 0 || y + active.offsetHeight > list.clientHeight) list.scrollTop += y - 60;
    }
    if (main.getBoundingClientRect().top < 62) main.scrollIntoView({block:'start'});
  }
  [mobile, tablet].forEach(query => query.addEventListener('change', () => syncPage()));
  return {renderHead, teacher, suggestions, contentsTitle, chapterPicker, controls, syncPage, focusChapter};
})();
