/* 拍照解题。图片留在当前页面，传给讲解流程的只有用户确认的文字。 */
const SolverDesk = (() => {
  const byId = id => document.getElementById(id);
  const input = byId('problemInput');
  const editorHint = byId('editorHint');
  const photo = byId('photoImage');
  const picker = byId('fileInput');
  const dialog = byId('photoDialog');
  const enlarged = dialog.querySelector('img');
  const phone = byId('phoneBtn');
  const panel = byId('phonePanel');
  const zone = byId('dropzone');
  let photoUrl = '';
  let source = null;

  const compact = matchMedia('(max-width: 680px), (pointer: coarse)');
  function hint() {
    editorHint.textContent = photoUrl ? '请对照图片手动输入题目。' :
      compact.matches ? '点上方符号插入公式' : 'Enter 开始精讲，Shift + Enter 换行';
  }
  compact.addEventListener('change', hint);

  function refresh() {
    const value = input.value.trim();
    input.removeAttribute('aria-invalid');
    byId('eraseProblem').disabled = !input.value;
    byId('previewStrip').hidden = !value;
    byId('previewRender').innerHTML = value ? md(value) : '';
    hint();
  }

  function empty() {
    input.setAttribute('aria-invalid', 'true');
    editorHint.textContent = photoUrl ? '请先对照图片输入题目。' : '先发一道题，我再开始讲。';
    input.focus();
  }

  // 从例题、学科目录和错题本进入时，沿用该题的讲解，编辑后重新匹配。
  function setQuestion(text, sopId) {
    if (photoUrl) clearPhoto();
    input.value = text;
    source = sopId ? { text: input.value.trim(), sopId } : null;
    refresh();
  }
  function selectedSop() {
    return input.value.trim() === source?.text ? source.sopId : null;
  }
  input.addEventListener('input', refresh);
  input.addEventListener('keydown', event => {
    if (event.key === 'Enter' && !event.isComposing && event.keyCode !== 229 &&
        !event.shiftKey && !matchMedia('(pointer: coarse)').matches) {
      event.preventDefault();
      solve();
    }
  });
  byId('eraseProblem').onclick = () => {
    input.value = '';
    source = null;
    refresh();
    input.focus();
  };

  // 插入模板后选中可替换部分。已有选区时，用它替换模板的首个参数。
  const keys = [
    ['极限', '\\lim', '\\lim_{x\\to |0|} '],
    ['分式', '\\frac{a}{b}', '\\frac{|a|}{b}'],
    ['平方根', '\\sqrt{x}', '\\sqrt{|x|}'],
    ['幂', 'x^2', '{|x|}^{2}'],
    ['积分', '\\int', '\\int |f(x)|\\,dx'],
    ['求和', '\\sum', '\\sum_{k=1}^{n} |k|'],
    ['圆周率', '\\pi', '\\pi '],
    ['无穷大', '\\infty', '\\infty '],
  ];
  keys.forEach(([name, label, pattern]) => {
    const key = document.createElement('button');
    key.type = 'button';
    key.title = '插入' + name;
    key.setAttribute('aria-label', key.title);
    key.innerHTML = md('$' + label + '$');
    key.onclick = () => {
      const a = input.selectionStart, b = input.selectionEnd;
      const before = input.value.slice(0,a);
      const inMath = (before.match(/\$\$|\$/g) || []).length % 2 ||
        before.lastIndexOf('\\(') > before.lastIndexOf('\\)') ||
        before.lastIndexOf('\\[') > before.lastIndexOf('\\]');
      const selected = input.value.slice(a,b).replace(/^\$(.*)\$$/,'$1');
      const [prefix, arg, suffix] = pattern.split('|');
      const inner = arg ? prefix + (selected || arg) + suffix : prefix;
      const insert = inMath ? inner : '$' + inner + '$';
      input.setRangeText(insert, a, b, 'end');
      const offset = a + prefix.length + (inMath ? 0 : 1);
      input.focus();
      if (arg && !selected) input.setSelectionRange(offset, offset + arg.length);
      else {
        const end = a + insert.length - (inMath ? 0 : 1);
        input.setSelectionRange(end, end);
      }
      refresh();
    };
    byId('formulaKeys').append(key);
  });

  byId('paperFormula').innerHTML = md('$\\displaystyle\\lim_{x\\to 0}\\frac{\\sin x-x}{x^3}$');
  byId('photoPick').onclick = byId('photoChange').onclick = () => picker.click();
  picker.onchange = () => {
    if (picker.files.length) loadPhoto(picker.files[0]);
    picker.value = '';
  };
  function clearPhoto() {
    if (photoUrl) URL.revokeObjectURL(photoUrl);
    photoUrl = '';
    photo.removeAttribute('src');
    enlarged.removeAttribute('src');
    byId('photoLoaded').hidden = true;
    byId('photoPick').hidden = false;
    refresh();
  }
  byId('photoClear').onclick = () => { clearPhoto(); byId('photoPick').focus(); };
  function loadPhoto(file) {
    if (!file?.type.startsWith('image/')) return showAppToast('请选择题目图片');
    clearPhoto();
    photoUrl = URL.createObjectURL(file);
    photo.src = photoUrl;
    byId('photoLoaded').hidden = false;
    byId('photoPick').hidden = true;
    refresh();
  }
  photo.onerror = () => {
    if (!photoUrl) return;
    clearPhoto();
    showAppToast('图片无法显示，请换用 JPG 或 PNG 图片');
  };
  byId('photoZoom').onclick = () => {
    enlarged.src = photoUrl;
    enlarged.classList.remove('original-size');
    dialog.showModal();
  };
  enlarged.onclick = () => enlarged.classList.toggle('original-size');
  dialog.onclick = e => { if (e.target === dialog) dialog.close(); };

  document.addEventListener('paste', e => {
    if (!byId('view-solver').classList.contains('active') || dialog.open ||
        e.target.closest('.modal-mask, .tutor-panel')) return;
    const file = Array.from(e.clipboardData?.files || []).find(f => f.type.startsWith('image/'));
    if (file) { e.preventDefault(); loadPhoto(file); }
  });
  zone.ondragover = e => {
    if (!e.dataTransfer.types.includes('Files')) return;
    e.preventDefault();
    zone.classList.add('is-dragging');
  };
  zone.ondragleave = e => { if (!zone.contains(e.relatedTarget)) zone.classList.remove('is-dragging'); };
  zone.ondrop = e => {
    zone.classList.remove('is-dragging');
    if (!e.dataTransfer.files.length) return;
    e.preventDefault();
    loadPhoto(e.dataTransfer.files[0]);
  };

  function showPhone(show) {
    phone.setAttribute('aria-expanded', String(show));
    panel.hidden = !show;
    if (!show) return;
    const local = ['127.0.0.1', 'localhost', '[::1]'].includes(location.hostname) || location.protocol === 'file:';
    if (local) panel.querySelector('p').textContent = '手机将打开已发布的公开版。此电脑上的图片和本地改动不会同步。';
    byId('phoneUrl').value = local ? 'https://zengyue0912.github.io/math-workbench/#solver' :
      location.origin + location.pathname + '#solver';
    byId('phoneCopy').textContent = '复制链接';
  }
  phone.onclick = () => showPhone(panel.hidden);
  byId('phoneCopy').onclick = async () => {
    const field = byId('phoneUrl');
    try {
      await navigator.clipboard.writeText(field.value);
      byId('phoneCopy').textContent = '链接已复制';
    } catch {
      field.select();
      byId('phoneCopy').textContent = '已选中，请手动复制';
    }
  };
  document.addEventListener('click', e => {
    if (!panel.hidden && !phone.parentElement.contains(e.target)) showPhone(false);
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !panel.hidden) { showPhone(false); phone.focus(); }
  });

  // 例题使用题库的完整题干；卡面仅排关键算式。边界题保留自由匹配流程。
  const samples = {
    calc: [
      ['泰勒展开', '\\lim_{x\\to 0}\\frac{\\sin x-x}{x^3}', 'p-taylor-sinx'],
      ['等价无穷小', '\\lim_{x\\to 0}\\frac{\\tan x-\\sin x}{\\sin^3 x}', 'p-tan-sin'],
      ['幂极限', '\\lim_{x\\to 0}(1+2x)^{1/x}', 'p-1inf-power'],
      ['递推数列', 'x_1=\\sqrt2,\\ x_{n+1}=\\sqrt{2+x_n}', 'p-seq-monotone'],
      ['洛必达法则', '\\lim_{x\\to 1}\\frac{\\ln x}{x-1}', 'p-lhopital-lnx'],
      ['隐函数求导', 'x^2+y^2=1,\\ \\frac{dy}{dx}=?', null, '设 $x^2+y^2=1$，求 $\\frac{dy}{dx}$', 'calc-implicit-diff'],
      ['分部积分', '\\int x^2\\ln x\\,dx', 'p-t231'],
      ['函数定义域', 'f(x)=\\frac{\\sqrt{4-x^2}}{x-1}', 'p-t001'],
    ],
    other: [
      ['逆矩阵', 'A=\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}', 'p-linalg-inverse'],
      ['特征值', 'A=\\begin{pmatrix}2&1\\\\1&2\\end{pmatrix}', 'p-linalg-eigen'],
      ['贝叶斯公式', 'P(\\text{患病}\\mid\\text{阳性})', 'p-prob-bayes'],
      ['期望与方差', 'X\\sim B(3,\\tfrac12)', 'p-prob-expectation'],
    ],
    miss: [
      ['三角函数极限', '\\lim_{x\\to0}\\frac{\\tan 3x}{2x}', null, 'lim(x→0) tan3x/(2x)'],
      ['商的导数', '\\left(\\frac{\\ln x}{x}\\right)^{\\prime}', null, 'lnx除以x求导'],
    ],
  };
  const tabs = byId('sampleTabs');
  function renderSamples(group) {
    tabs.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.group === group)));
    const box = byId('sampleChips');
    box.replaceChildren();
    for (const [index, [name, formula, id, text, sopId]] of samples[group].entries()) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'chip';
      button.innerHTML = '<span class="example-name"><b>' + String(index+1).padStart(2,'0') +
        '</b>' + name + '<span aria-hidden="true">↗</span></span><span class="example-math">' +
        md('$\\displaystyle ' + formula + '$') + '</span>';
      button.onclick = () => {
        if (id) return solveFromProblem(id);
        setQuestion(text, sopId);
        solve();
      };
      box.append(button);
    }
  }
  tabs.onclick = event => {
    const btn = event.target.closest('button');
    if (btn) renderSamples(btn.dataset.group);
  };
  refresh();
  renderSamples('calc');
  return { setQuestion, selectedSop, empty };
})();
