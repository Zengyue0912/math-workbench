/**
 * 页面截图 / DOM 探针（可复用工具）
 *
 * 用法：
 *   node tools/shot.js <页面> <输出png> [宽] [高] [执行JS] [full]
 *   node tools/probe.js <页面> [执行JS文件]
 *
 * 为什么不用 `chrome --headless --screenshot`：
 *   本机直接调 chrome 截图会 SIGTERM / 无输出，且拿不到 DOM 数据。
 *   走 CDP 能同时拿到像素和 DOM，定位"没渲染"和"渲染错"是两类问题。
 *
 * 注意：
 *   · Chrome 不读 shell 的 http_proxy，必须显式传 --proxy-server
 *   · --user-data-dir 每次新建，否则读到上次缓存
 *   · captureBeyondViewport=true 会把 sticky 导航拼在页面中间，那是伪影不是 bug
 */
const http = require('http');
const path = require('path');
const fs = require('fs');
const { spawn } = require('child_process');

const CHROME_CANDIDATES = [
  'C:/Users/Administrator/.agent-browser/browsers/chrome-154.0.8037.57/chrome.exe',
];

function findChrome() {
  for (const c of CHROME_CANDIDATES) if (fs.existsSync(c)) return c;
  // 兜底：扫一遍 browsers 目录取最新
  const base = 'C:/Users/Administrator/.agent-browser/browsers';
  if (fs.existsSync(base)) {
    const dirs = fs.readdirSync(base).filter(d => d.startsWith('chrome-')).sort().reverse();
    for (const d of dirs) {
      const p = path.join(base, d, 'chrome.exe');
      if (fs.existsSync(p)) return p;
    }
  }
  return null;
}

function proxyPort() {
  const p = process.env.HTTP_PROXY || process.env.http_proxy || '';
  const m = p.match(/:(\d+)/);
  return m ? m[1] : null;
}

function getJSON(port, p) {
  return new Promise((res, rej) => {
    http.get({ host: '127.0.0.1', port, path: p }, r => {
      let b = '';
      r.on('data', c => b += c);
      r.on('end', () => { try { res(JSON.parse(b)); } catch (e) { rej(e); } });
    }).on('error', rej);
  });
}

async function connect(chrome, port) {
  const ud = path.join(require('os').tmpdir(), '_cdp_' + Date.now() + '_' + Math.random().toString(36).slice(2));
  const pp = proxyPort();
  const args = [
    '--headless=new', '--disable-gpu', '--no-sandbox', '--hide-scrollbars',
    '--enable-unsafe-swiftshader', '--use-gl=angle', '--use-angle=swiftshader',
    '--remote-debugging-port=' + port,
    '--user-data-dir=' + ud,
    '--proxy-bypass-list=127.0.0.1;localhost',
    '--window-size=1440,1000',
  ];
  if (pp) args.push('--proxy-server=http://127.0.0.1:' + pp);
  args.push('about:blank');

  const proc = spawn(chrome, args, { stdio: ['ignore', 'ignore', 'pipe'] });
  let stderr = '';
  proc.stderr.on('data', d => stderr += d.toString());

  let ver;
  for (let i = 0; i < 80; i++) {
    try { ver = await getJSON(port, '/json/version'); break; }
    catch (e) { await new Promise(r => setTimeout(r, 250)); }
  }
  if (!ver) { proc.kill(); throw new Error('DevTools 未启动\n' + stderr); }

  const tabs = await getJSON(port, '/json/list');
  const page = tabs.find(t => t.type === 'page');
  const ws = new WebSocket(page.webSocketDebuggerUrl);
  let id = 0;
  const pending = new Map();
  const logs = [];

  ws.onmessage = ev => {
    const m = JSON.parse(ev.data);
    if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
    else if (m.method) logs.push(m);
  };
  const send = (method, params) => new Promise(res => {
    const mid = ++id; pending.set(mid, res);
    ws.send(JSON.stringify({ id: mid, method, params: params || {} }));
  });

  await new Promise(r => ws.onopen = r);
  await send('Page.enable');
  await send('Runtime.enable');
  await send('Log.enable');

  return { send, logs, close: () => { try { ws.close(); } catch (e) {} proc.kill(); } };
}

function urlOf(p) {
  // 传 http(s):// 就直接用（测后端功能时需要走 http，file:// 下 fetch 不可用）
  if (/^https?:\/\//i.test(p)) return p;
  return 'file:///' + path.resolve(p).replace(/\\/g, '/');
}

async function shot(pagePath, outPath, W, H, actions, full) {
  const chrome = findChrome();
  if (!chrome) throw new Error('找不到 chrome.exe');
  const c = await connect(chrome, 9300 + Math.floor(Math.random() * 400));
  try {
    await c.send('Emulation.setDeviceMetricsOverride', {
      width: W, height: H, deviceScaleFactor: 2, mobile: W < 500
    });
    await c.send('Page.navigate', { url: urlOf(pagePath) });
    await new Promise(r => setTimeout(r, 3500));
    if (actions) {
      const r = await c.send('Runtime.evaluate', { expression: actions, awaitPromise: true, returnByValue: true });
      if (r.result && r.result.exceptionDetails) {
        console.log('ACTION THREW:', r.result.exceptionDetails.text);
      }
      await new Promise(r => setTimeout(r, 1200));
    }
    const s = await c.send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: !!full });
    if (!s.result || !s.result.data) throw new Error('截图失败');
    fs.writeFileSync(outPath, Buffer.from(s.result.data, 'base64'));
    console.log('OK', outPath, fs.statSync(outPath).size + 'B');

    const errs = c.logs.filter(e => e.method === 'Runtime.exceptionThrown');
    errs.forEach(e => console.log('EXC:', e.params.exceptionDetails.text,
      (e.params.exceptionDetails.exception || {}).description || ''));
  } finally { c.close(); }
}

async function probe(pagePath, jsFile, W, H) {
  const chrome = findChrome();
  if (!chrome) throw new Error('找不到 chrome.exe');
  const script = fs.readFileSync(jsFile, 'utf8');
  const c = await connect(chrome, 9700 + Math.floor(Math.random() * 200));
  try {
    // 必须设视口！否则媒体查询不生效，测出来的"移动端体检"其实是桌面布局。
    // （踩过：探针报"触摸目标偏小 19 个"，实际那是 1440px 下的尺寸）
    if (W) {
      await c.send('Emulation.setDeviceMetricsOverride', {
        width: W, height: H || 900, deviceScaleFactor: 2, mobile: W < 500,
      });
    }
    await c.send('Page.navigate', { url: urlOf(pagePath) });
    await new Promise(r => setTimeout(r, 3500));
    const r = await c.send('Runtime.evaluate', {
      expression: `(function(){ try { return (${script}); } catch(e){ return 'EVALERR: '+e.message; } })()`,
      returnByValue: true, awaitPromise: true
    });
    console.log(r.result.result.value);
    const errs = c.logs.filter(e => e.method === 'Runtime.exceptionThrown');
    errs.forEach(e => console.log('EXC:', e.params.exceptionDetails.text));
  } finally { c.close(); }
}

if (require.main === module) {
  const [mode, a, b, w, h, act, full] = process.argv.slice(2);
  const run = mode === 'probe'
    ? probe(a, b, +(w || 0), +(h || 0))
    : shot(a, b, +(w || 1440), +(h || 1200), act || '', full === 'full');
  run.then(() => process.exit(0)).catch(e => { console.error(e.message); process.exit(1); });
}

module.exports = { shot, probe, findChrome };
