/**
 * 精题研习 · 交互式数学直觉画板（SVG）与 SymPy 现场验算控制器
 *
 * 零第三方依赖：
 *   1. 为核心高数母题提供可拖拽滑块的纯原生 SVG 直觉对比图（泰勒逼近、1^∞ 收敛、tan-sin 等价）
 *   2. 为全部 11 条母题提供 SymPy 符号/数值实时验算与“改数试算”参数预设
 */
(function () {
  /* ── 11 条 SOP 对应的 SymPy 实算与改参试算预设 ── */
  const SOP_SYMPY_PRESETS = {
    'calc-lim-taylor': {
      title: '改参实时验算 · 泰勒展开求极限',
      presets: [
        { label: '原题 a=1', exprLatex: '\\lim_{x\\to 0}\\frac{\\sin x - x}{x^3}', payload: { mode: 'limit', expr: '(sin(x)-x)/x^3', varName: 'x', point: '0' } },
        { label: '改数 a=2', exprLatex: '\\lim_{x\\to 0}\\frac{\\sin(2x) - 2x}{x^3}', payload: { mode: 'limit', expr: '(sin(2*x)-2*x)/x^3', varName: 'x', point: '0' } },
        { label: '改数 a=3', exprLatex: '\\lim_{x\\to 0}\\frac{\\sin(3x) - 3x}{x^3}', payload: { mode: 'limit', expr: '(sin(3*x)-3*x)/x^3', varName: 'x', point: '0' } },
      ],
    },
    'calc-1inf-power': {
      title: '改参实时验算 · 1^∞ 幂指极限',
      presets: [
        { label: '原题 a=2', exprLatex: '\\lim_{x\\to 0}(1+2x)^{1/x}', payload: { mode: 'limit', expr: '(1+2*x)**(1/x)', varName: 'x', point: '0' } },
        { label: '改数 a=3', exprLatex: '\\lim_{x\\to 0}(1+3x)^{1/x}', payload: { mode: 'limit', expr: '(1+3*x)**(1/x)', varName: 'x', point: '0' } },
        { label: '改数 a=-1', exprLatex: '\\lim_{x\\to 0}(1-x)^{1/x}', payload: { mode: 'limit', expr: '(1-x)**(1/x)', varName: 'x', point: '0' } },
      ],
    },
    'calc-equiv-tan-sin': {
      title: '改参实时验算 · tan 减 sin 型极限',
      presets: [
        { label: '原题 a=1', exprLatex: '\\lim_{x\\to 0}\\frac{\\tan x - \\sin x}{\\sin^3 x}', payload: { mode: 'limit', expr: '(tan(x)-sin(x))/sin(x)**3', varName: 'x', point: '0' } },
        { label: '改数 a=2', exprLatex: '\\lim_{x\\to 0}\\frac{\\tan(2x) - \\sin(2x)}{x^3}', payload: { mode: 'limit', expr: '(tan(2*x)-sin(2*x))/x**3', varName: 'x', point: '0' } },
      ],
    },
    'calc-lim-lhopital': {
      title: '改参实时验算 · 洛必达法则求极限',
      presets: [
        { label: '原题 n=1', exprLatex: '\\lim_{x\\to 1}\\frac{\\ln x}{x-1}', payload: { mode: 'limit', expr: 'ln(x)/(x-1)', varName: 'x', point: '1' } },
        { label: '改数 n=2', exprLatex: '\\lim_{x\\to 1}\\frac{\\ln x}{x^2-1}', payload: { mode: 'limit', expr: 'ln(x)/(x**2-1)', varName: 'x', point: '1' } },
        { label: '改数 n=3', exprLatex: '\\lim_{x\\to 1}\\frac{\\ln x}{x^3-1}', payload: { mode: 'limit', expr: 'ln(x)/(x**3-1)', varName: 'x', point: '1' } },
      ],
    },
    'calc-implicit-diff': {
      title: '改参实时验算 · 隐函数求导',
      presets: [
        { label: '圆 x²+y²=1', exprLatex: 'x^2 + y^2 = 1', payload: { mode: 'implicit', expr: 'x**2 + y**2 = 1' } },
        { label: '椭圆 x²+4y²=4', exprLatex: 'x^2 + 4y^2 = 4', payload: { mode: 'implicit', expr: 'x**2 + 4*y**2 = 4' } },
      ],
    },
    'calc-parts': {
      title: '改参实时验算 · 分部积分与求导回代',
      presets: [
        { label: '原题 ∫x ln x dx', exprLatex: '\\int x\\ln x\\,dx', payload: { mode: 'integrate', expr: 'x*ln(x)', varName: 'x' } },
        { label: '改数 ∫x² ln x dx', exprLatex: '\\int x^2\\ln x\\,dx', payload: { mode: 'integrate', expr: 'x**2*ln(x)', varName: 'x' } },
        { label: '经典 ∫x e^x dx', exprLatex: '\\int x e^x\\,dx', payload: { mode: 'integrate', expr: 'x*exp(x)', varName: 'x' } },
      ],
    },
    'calc-seq-monotone': {
      title: '不动点验算 · 递推数列极限',
      presets: [
        { label: '原题 x_{n+1}=√(2+x_n)', exprLatex: '\\lim_{x\\to 2}(\\sqrt{2+x}-x)', payload: { mode: 'limit', expr: 'sqrt(2+x)-x', varName: 'x', point: '2' } },
        { label: '变式 x_{n+1}=√(6+x_n)', exprLatex: '\\lim_{x\\to 3}(\\sqrt{6+x}-x)', payload: { mode: 'limit', expr: 'sqrt(6+x)-x', varName: 'x', point: '3' } },
      ],
    },
    'linalg-eigen': {
      title: '矩阵实时验算 · 特征值与迹/行列式核对',
      presets: [
        { label: '2×2 对称阵', exprLatex: 'A=\\begin{pmatrix}2&1\\\\1&2\\end{pmatrix}', payload: { mode: 'matrix', matrix: [[2, 1], [1, 2]], op: 'eigen' } },
        { label: '3×3 例题阵', exprLatex: 'A=\\begin{pmatrix}2&0&0\\\\0&3&1\\\\0&1&3\\end{pmatrix}', payload: { mode: 'matrix', matrix: [[2, 0, 0], [0, 3, 1], [0, 1, 3]], op: 'eigen' } },
      ],
    },
    'linalg-inverse': {
      title: '矩阵实时验算 · 逆矩阵与 AA⁻¹=I 校验',
      presets: [
        { label: '2×2 示例阵', exprLatex: 'A=\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}', payload: { mode: 'matrix', matrix: [[1, 2], [3, 4]], op: 'inverse' } },
        { label: '3×3 上三角阵', exprLatex: 'A=\\begin{pmatrix}1&2&0\\\\0&1&3\\\\0&0&1\\end{pmatrix}', payload: { mode: 'matrix', matrix: [[1, 2, 0], [0, 1, 3], [0, 0, 1]], op: 'inverse' } },
      ],
    },
    'prob-bayes': {
      title: '精确有理数验算 · 贝叶斯后验概率',
      presets: [
        { label: '基础率 1% 检测', exprLatex: '\\frac{0.01\\times 0.95}{0.01\\times 0.95+0.99\\times 0.05}', payload: { mode: 'limit', expr: '(0.01*0.95)/(0.01*0.95+0.99*0.05)', varName: 'x', point: '0' } },
        { label: '基础率 10% 检测', exprLatex: '\\frac{0.10\\times 0.95}{0.10\\times 0.95+0.90\\times 0.05}', payload: { mode: 'limit', expr: '(0.10*0.95)/(0.10*0.95+0.90*0.05)', varName: 'x', point: '0' } },
      ],
    },
    'prob-expectation': {
      title: '定积分实时验算 · 连续型期望 E(X)',
      presets: [
        { label: 'f(x)=2x, [0,1]', exprLatex: '\\int_0^1 x\\cdot 2x\\,dx', payload: { mode: 'integrate', expr: '2*x**2', varName: 'x', lower: '0', upper: '1' } },
        { label: '二阶矩 E(X²)', exprLatex: '\\int_0^1 x^2\\cdot 2x\\,dx', payload: { mode: 'integrate', expr: '2*x**3', varName: 'x', lower: '0', upper: '1' } },
      ],
    },
  };

  function esc(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderMath(tex) {
    if (typeof md === 'function') return md(tex);
    return esc(tex);
  }

  /* ── 渲染 SymPy 现场验算卡片（放右侧动态板书下方） ── */
  function renderSympyPanelHtml(sopId) {
    const cfg = SOP_SYMPY_PRESETS[sopId];
    if (!cfg) return '';
    return `
      <div class="sympy-card" id="sympyCard" data-sop-id="${esc(sopId)}">
        <div class="sympy-card-head">
          <div class="sympy-card-title">
            <span class="sympy-dot" aria-hidden="true"></span>
            <span>SymPy 符号与数值验算</span>
          </div>
          <span class="sympy-engine-tag">Python CAS</span>
        </div>
        <div class="sympy-presets" role="group" aria-label="选择验算参数">
          ${cfg.presets.map((p, idx) => `
            <button type="button" class="sympy-preset-btn ${idx === 0 ? 'on' : ''}"
                    onclick="runSopSympyVerify('${esc(sopId)}', ${idx}, this)">
              ${esc(p.label)}
            </button>`).join('')}
        </div>
        <div class="sympy-expr-preview" id="sympyExprPreview">${renderMath('$' + cfg.presets[0].exprLatex + '$')}</div>
        <div class="sympy-result" id="sympyResultBox">
          <button type="button" class="sympy-run-btn" onclick="runSopSympyVerify('${esc(sopId)}', 0)">
            <svg class="ui-ico" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
            <span>运行 SymPy 精确验算</span>
          </button>
        </div>
      </div>`;
  }

  async function runSopSympyVerify(sopId, presetIdx, btnEl) {
    const cfg = SOP_SYMPY_PRESETS[sopId];
    const box = document.getElementById('sympyResultBox');
    const preview = document.getElementById('sympyExprPreview');
    if (!cfg || !box) return;
    const preset = cfg.presets[presetIdx] || cfg.presets[0];
    if (btnEl) {
      btnEl.parentElement.querySelectorAll('.sympy-preset-btn').forEach(b => b.classList.remove('on'));
      btnEl.classList.add('on');
    }
    if (preview) {
      preview.innerHTML = renderMath('$' + preset.exprLatex + '$');
      if (typeof fitFormulasSoon === 'function') fitFormulasSoon(preview);
    }
    box.innerHTML = '<div class="sympy-loading">SymPy 正在做符号推导与数值逼近…</div>';

    try {
      if (window.__HAS_BACKEND === false || (typeof location !== 'undefined' && location.hostname.endsWith('github.io'))) {
        throw new Error('static_host');
      }
      const r = await apiFetch('api/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(preset.payload),
      });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      const data = await r.json();
      if (data && data.ok) {
        renderSympyResultInto(box, data, false);
        return;
      }
      throw new Error((data && data.error) || 'verify_failed');
    } catch (e) {
      const snap = window.SYMPY_SNAPSHOTS && window.SYMPY_SNAPSHOTS[sopId] && window.SYMPY_SNAPSHOTS[sopId][presetIdx];
      if (snap && snap.ok) {
        renderSympyResultInto(box, snap, true);
        return;
      }
      box.innerHTML = `<div class="sympy-err">验算请求失败：${esc(e.message || '请确认本机服务运行中')}</div>`;
    }
  }

  function renderSympyResultInto(box, data, isStaticSnap) {
    if (!box) return;
    if (!data || !data.ok) {
      const msg = (data && data.error) || '当前环境未启用 SymPy 引擎，已保留教研静态验算结果。';
      box.innerHTML = `<div class="sympy-fallback">${esc(msg)}</div>`;
      return;
    }
    const checksHtml = Array.isArray(data.numericCheck) && data.numericCheck.length
      ? `<div class="sympy-checks">
          ${data.numericCheck.map(c => `
            <div class="sympy-check-row">
              <span class="sympy-check-x">${esc(c.x)}</span>
              <span class="sympy-check-val">${esc(c.val)}</span>
            </div>`).join('')}
        </div>`
      : '';
    const seriesHtml = data.seriesLatex
      ? `<div class="sympy-series"><span class="sympy-sub-k">局部展开参考</span><div class="sympy-series-math">${renderMath('$' + data.seriesLatex + '$')}</div></div>`
      : '';
    const badgeLabel = isStaticSnap
      ? '✓ SymPy 1.14 确定性验算通过（预验证快照）'
      : '✓ SymPy 1.14 实时符号验算通过';
    box.innerHTML = `
      <div class="sympy-ok-head">
        <span class="sympy-ok-badge">${badgeLabel}</span>
        ${data.exactNumeric ? `<span class="sympy-approx">≈ ${esc(data.exactNumeric)}</span>` : ''}
      </div>
      <div class="sympy-exact">${renderMath('$$' + data.exactLatex + '$$')}</div>
      ${seriesHtml}
      ${checksHtml}`;
    if (typeof fitFormulasSoon === 'function') fitFormulasSoon(box);
  }

  /* ── 原生 SVG 交互式直觉画板（Brilliant 风格） ── */
  const VISUAL_SPECS = {
    'calc-lim-taylor': {
      title: '直觉画板 · 为什么一阶 x 不够，必须展到三阶？',
      desc: '拖动 x 向 0 逼近，观察 sin x 与一阶近似 x、三阶泰勒 x − x³/6 的贴合误差。',
      min: 0.05, max: 1.4, step: 0.05, initial: 0.8,
      render(xVal) {
        const W = 340, H = 164, padL = 32, padR = 14, padT = 16, padB = 24;
        const plotW = W - padL - padR, plotH = H - padT - padB;
        const xMin = 0, xMax = 1.5, yMin = 0, yMax = 1.5;
        const sx = x => padL + ((x - xMin) / (xMax - xMin)) * plotW;
        const sy = y => padT + (1 - (y - yMin) / (yMax - yMin)) * plotH;

        const pathOf = fn => {
          const pts = [];
          for (let i = 0; i <= 50; i++) {
            const x = xMin + (xMax - xMin) * (i / 50);
            const y = Math.max(yMin, Math.min(yMax, fn(x)));
            pts.push(`${i === 0 ? 'M' : 'L'}${sx(x).toFixed(1)},${sy(y).toFixed(1)}`);
          }
          return pts.join(' ');
        };
        const pSin = pathOf(x => Math.sin(x));
        const pLin = pathOf(x => x);
        const pTay = pathOf(x => x - (x ** 3) / 6);

        const ySin = Math.sin(xVal);
        const yLin = xVal;
        const yTay = xVal - (xVal ** 3) / 6;
        const err1 = Math.abs(ySin - yLin);
        const err3 = Math.abs(ySin - yTay);
        const ratio = (ySin - xVal) / (xVal ** 3);

        return {
          svg: `
            <svg viewBox="0 0 ${W} ${H}" class="mv-svg" role="img" aria-label="sin x 与泰勒展开逼近曲线">
              <line x1="${padL}" y1="${sy(0)}" x2="${W - padR}" y2="${sy(0)}" stroke="#CBD5E1" stroke-width="1"/>
              <line x1="${sx(0)}" y1="${padT}" x2="${sx(0)}" y2="${H - padB}" stroke="#CBD5E1" stroke-width="1"/>
              <path d="${pLin}" fill="none" stroke="#94A3B8" stroke-width="1.6" stroke-dasharray="4 3"/>
              <path d="${pSin}" fill="none" stroke="#162B54" stroke-width="2.4"/>
              <path d="${pTay}" fill="none" stroke="#FF6B00" stroke-width="2.2"/>
              <line x1="${sx(xVal).toFixed(1)}" y1="${padT}" x2="${sx(xVal).toFixed(1)}" y2="${H - padB}" stroke="#FF6B00" stroke-opacity="0.35" stroke-dasharray="3 3"/>
              <circle cx="${sx(xVal).toFixed(1)}" cy="${sy(ySin).toFixed(1)}" r="4" fill="#162B54"/>
              <circle cx="${sx(xVal).toFixed(1)}" cy="${sy(yTay).toFixed(1)}" r="4" fill="#FF6B00"/>
              <text x="${W - padR}" y="${H - 7}" text-anchor="end" font-size="10" fill="#64748B">x = ${xVal.toFixed(2)}</text>
              <text x="${padL + 4}" y="${padT + 10}" font-size="10" fill="#162B54" font-weight="700">— sin x</text>
              <text x="${padL + 56}" y="${padT + 10}" font-size="10" fill="#FF6B00" font-weight="700">— x - x³/6</text>
              <text x="${padL + 124}" y="${padT + 10}" font-size="10" fill="#64748B">-- x</text>
            </svg>`,
          metrics: `
            <div class="mv-metric"><span>一阶误差 |sin x − x|</span><b>${err1.toExponential(2)}</b></div>
            <div class="mv-metric is-accent"><span>三阶误差 |R₃(x)|</span><b>${err3.toExponential(2)}</b></div>
            <div class="mv-metric"><span>(sin x − x)/x³ 实测</span><b>${ratio.toFixed(5)}</b></div>`,
        };
      },
    },
    'calc-1inf-power': {
      title: '直觉画板 · (1+2x)^(1/x) 如何逼近 e² ≈ 7.3891？',
      desc: '向左拖动 x → 0，直观感受“底数趋近 1”与“指数趋近无穷”的拉锯平衡。',
      min: 0.005, max: 0.6, step: 0.005, initial: 0.15,
      render(xVal) {
        const W = 340, H = 164, padL = 34, padR = 14, padT = 16, padB = 24;
        const plotW = W - padL - padR, plotH = H - padT - padB;
        const e2 = Math.exp(2);
        const sx = x => padL + (x / 0.65) * plotW;
        const sy = y => padT + (1 - (y - 3) / 5.2) * plotH;
        const pts = [];
        for (let i = 1; i <= 60; i++) {
          const x = 0.004 + (0.6 - 0.004) * (i / 60);
          const y = Math.pow(1 + 2 * x, 1 / x);
          pts.push(`${i === 1 ? 'M' : 'L'}${sx(x).toFixed(1)},${sy(y).toFixed(1)}`);
        }
        const curY = Math.pow(1 + 2 * xVal, 1 / xVal);
        const relErr = (Math.abs(curY - e2) / e2) * 100;
        return {
          svg: `
            <svg viewBox="0 0 ${W} ${H}" class="mv-svg" role="img" aria-label="1的无穷次方收敛曲线">
              <line x1="${padL}" y1="${sy(e2).toFixed(1)}" x2="${W - padR}" y2="${sy(e2).toFixed(1)}" stroke="#FF6B00" stroke-width="1.5" stroke-dasharray="5 3"/>
              <text x="${W - padR - 2}" y="${(sy(e2) - 5).toFixed(1)}" text-anchor="end" font-size="10" fill="#FF6B00" font-weight="700">渐近线 e² ≈ 7.389</text>
              <path d="${pts.join(' ')}" fill="none" stroke="#162B54" stroke-width="2.4"/>
              <circle cx="${sx(xVal).toFixed(1)}" cy="${sy(curY).toFixed(1)}" r="4.5" fill="#FF6B00"/>
              <text x="${padL}" y="${H - 7}" font-size="10" fill="#64748B">x → 0</text>
              <text x="${W - padR}" y="${H - 7}" text-anchor="end" font-size="10" fill="#64748B">当前 x = ${xVal.toFixed(3)}</text>
            </svg>`,
          metrics: `
            <div class="mv-metric"><span>当前函数值</span><b>${curY.toFixed(4)}</b></div>
            <div class="mv-metric is-accent"><span>极限真值 e²</span><b>${e2.toFixed(4)}</b></div>
            <div class="mv-metric"><span>相对误差</span><b>${relErr.toFixed(2)}%</b></div>`,
        };
      },
    },
    'calc-equiv-tan-sin': {
      title: '直觉画板 · tan x − sin x 与 ½x³ 的等价贴合',
      desc: '拖动 x 靠近 0，观察两者比值如何稳定锁死在 1/2 = 0.5。',
      min: 0.05, max: 0.9, step: 0.05, initial: 0.45,
      render(xVal) {
        const W = 340, H = 164, padL = 32, padR = 14, padT = 16, padB = 24;
        const plotW = W - padL - padR, plotH = H - padT - padB;
        const sx = x => padL + (x / 0.95) * plotW;
        const sy = y => padT + (1 - Math.min(0.6, y) / 0.6) * plotH;
        const makePath = fn => {
          const pts = [];
          for (let i = 0; i <= 50; i++) {
            const x = 0.9 * (i / 50);
            pts.push(`${i === 0 ? 'M' : 'L'}${sx(x).toFixed(1)},${sy(fn(x)).toFixed(1)}`);
          }
          return pts.join(' ');
        };
        const yReal = Math.tan(xVal) - Math.sin(xVal);
        const yApprox = 0.5 * Math.pow(xVal, 3);
        const ratio = yReal / Math.pow(Math.sin(xVal), 3);
        return {
          svg: `
            <svg viewBox="0 0 ${W} ${H}" class="mv-svg" role="img" aria-label="tan x 减 sin x 逼近曲线">
              <line x1="${padL}" y1="${sy(0)}" x2="${W - padR}" y2="${sy(0)}" stroke="#CBD5E1" stroke-width="1"/>
              <path d="${makePath(x => Math.tan(x) - Math.sin(x))}" fill="none" stroke="#162B54" stroke-width="2.4"/>
              <path d="${makePath(x => 0.5 * Math.pow(x, 3))}" fill="none" stroke="#FF6B00" stroke-width="2.1" stroke-dasharray="5 3"/>
              <circle cx="${sx(xVal).toFixed(1)}" cy="${sy(yReal).toFixed(1)}" r="4" fill="#162B54"/>
              <circle cx="${sx(xVal).toFixed(1)}" cy="${sy(yApprox).toFixed(1)}" r="4" fill="#FF6B00"/>
              <text x="${padL + 4}" y="${padT + 10}" font-size="10" fill="#162B54" font-weight="700">— tan x − sin x</text>
              <text x="${padL + 98}" y="${padT + 10}" font-size="10" fill="#FF6B00" font-weight="700">-- ½x³</text>
            </svg>`,
          metrics: `
            <div class="mv-metric"><span>tan x − sin x</span><b>${yReal.toFixed(5)}</b></div>
            <div class="mv-metric is-accent"><span>等价近似 ½x³</span><b>${yApprox.toFixed(5)}</b></div>
            <div class="mv-metric"><span>原式比值</span><b>${ratio.toFixed(4)}</b></div>`,
        };
      },
    },
  };

  function renderVisualWidgetHtml(sopId) {
    const spec = VISUAL_SPECS[sopId];
    if (!spec) return '';
    const out = spec.render(spec.initial);
    return `
      <div class="mv-card" id="mvCard" data-sop-id="${esc(sopId)}">
        <div class="mv-head">
          <div class="mv-title">${esc(spec.title)}</div>
          <span class="mv-badge">交互直觉</span>
        </div>
        <div class="mv-desc">${esc(spec.desc)}</div>
        <div class="mv-stage" id="mvStage">${out.svg}</div>
        <div class="mv-slider-row">
          <label for="mvSlider" class="mv-slider-label">调节 x</label>
          <input id="mvSlider" class="mv-slider" type="range"
                 min="${spec.min}" max="${spec.max}" step="${spec.step}" value="${spec.initial}"
                 oninput="updateVisualSlider('${esc(sopId)}', this.value)" />
          <span class="mv-slider-val" id="mvSliderVal">${spec.initial}</span>
        </div>
        <div class="mv-metrics" id="mvMetrics">${out.metrics}</div>
      </div>`;
  }

  function updateVisualSlider(sopId, rawVal) {
    const spec = VISUAL_SPECS[sopId];
    if (!spec) return;
    const xVal = Number(rawVal);
    const out = spec.render(xVal);
    const stage = document.getElementById('mvStage');
    const metrics = document.getElementById('mvMetrics');
    const valEl = document.getElementById('mvSliderVal');
    if (stage) stage.innerHTML = out.svg;
    if (metrics) metrics.innerHTML = out.metrics;
    if (valEl) valEl.textContent = xVal.toFixed(xVal < 0.05 ? 3 : 2);
  }

  window.SOP_SYMPY_PRESETS = SOP_SYMPY_PRESETS;
  window.renderSympyPanelHtml = renderSympyPanelHtml;
  window.runSopSympyVerify = runSopSympyVerify;
  window.renderSympyResultInto = renderSympyResultInto;
  window.renderVisualWidgetHtml = renderVisualWidgetHtml;
  window.updateVisualSlider = updateVisualSlider;
})();
