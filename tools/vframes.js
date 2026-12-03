/**
 * 从视频里按时间点抽帧
 *
 * 用法：node tools/vframes.js <视频路径> <输出目录> <秒1,秒2,...>
 *
 * 为什么用 Chrome 而不是 ffmpeg：
 *   这台机器没装 ffmpeg，pip 装 imageio-ffmpeg 又超时。
 *   Chrome 本身能解码 mp4，用 <video> + currentTime seek + Page.captureScreenshot
 *   就能拿到任意时刻的帧，不用装任何东西。
 */

const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

function findChrome() {
  const cands = [
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
    process.env.LOCALAPPDATA + '/Google/Chrome/Application/chrome.exe',
  ];
  for (const c of cands) if (c && fs.existsSync(c)) return c;
  const base = 'C:/Users/Administrator/.agent-browser/browsers';
  if (fs.existsSync(base)) {
    for (const d of fs.readdirSync(base)) {
      const p = path.join(base, d, 'chrome.exe');
      if (fs.existsSync(p)) return p;
    }
  }
  throw new Error('找不到 chrome.exe');
}

const sleep = ms => new Promise(r => setTimeout(r, ms));

function connect(chrome, port) {
  return new Promise(async (resolve, reject) => {
    const userDir = path.join(require('os').tmpdir(), 'vframe-' + Date.now());
    const proc = spawn(chrome, [
      '--headless=new', '--disable-gpu', '--no-sandbox', '--mute-audio',
      '--remote-debugging-port=' + port,
      '--user-data-dir=' + userDir,
      '--autoplay-policy=no-user-gesture-required',
      'about:blank',
    ], { stdio: 'ignore' });

    let target;
    for (let i = 0; i < 40; i++) {
      await sleep(250);
      try {
        const list = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
        target = list.find(t => t.type === 'page');
        if (target && target.webSocketDebuggerUrl) break;
      } catch (e) { /* not ready */ }
    }
    if (!target) { proc.kill(); return reject(new Error('Chrome 未就绪')); }

    const ws = new WebSocket(target.webSocketDebuggerUrl);
    let id = 0;
    const pending = new Map();

    ws.addEventListener('message', ev => {
      const msg = JSON.parse(ev.data);
      if (msg.id && pending.has(msg.id)) {
        const { resolve: rs, reject: rj } = pending.get(msg.id);
        pending.delete(msg.id);
        msg.error ? rj(new Error(msg.error.message)) : rs(msg.result);
      }
    });

    ws.addEventListener('open', () => resolve({
      send(method, params) {
        return new Promise((rs, rj) => {
          const mid = ++id;
          pending.set(mid, { resolve: rs, reject: rj });
          ws.send(JSON.stringify({ id: mid, method, params }));
        });
      },
      close() { try { ws.close(); } catch (e) {} proc.kill(); },
    }));
    ws.addEventListener('error', reject);
  });
}

(async () => {
  const [video, outDir, secsArg] = process.argv.slice(2);
  if (!video || !outDir) {
    console.error('用法: node tools/vframes.js <视频> <输出目录> <秒,...>');
    process.exit(1);
  }
  fs.mkdirSync(outDir, { recursive: true });

  const c = await connect(findChrome(), 9600 + Math.floor(Math.random() * 200));
  try {
    await c.send('Emulation.setDeviceMetricsOverride', {
      width: 1280, height: 740, deviceScaleFactor: 1, mobile: false,
    });
    const html = 'file:///' + path.resolve('.shots/vframe.html').replace(/\\/g, '/');
    await c.send('Page.navigate', { url: html });
    await sleep(1200);

    const url = 'file:///' + path.resolve(video).replace(/\\/g, '/');
    // 先读时长
    const meta = await c.send('Runtime.evaluate', {
      expression: `(async()=>{ await window.__load(${JSON.stringify(url)}, 0); return document.getElementById('t').textContent; })()`,
      awaitPromise: true, returnByValue: true,
    });
    console.log('视频信息：' + meta.result.value);

    const dur = parseFloat((meta.result.value.match(/dur=([\d.]+)/) || [])[1] || 0);
    const secs = secsArg
      ? secsArg.split(',').map(Number)
      : Array.from({ length: 8 }, (_, i) => +(dur * (i + 1) / 9).toFixed(1));

    for (const s of secs) {
      await c.send('Runtime.evaluate', {
        expression: `window.__load(${JSON.stringify(url)}, ${s})`,
        awaitPromise: true, returnByValue: true,
      });
      await sleep(300);
      const shot = await c.send('Page.captureScreenshot', { format: 'png' });
      const f = path.join(outDir, `f-${String(s).replace('.', '_')}s.png`);
      fs.writeFileSync(f, Buffer.from(shot.data, 'base64'));
      console.log('  已存 ' + f);
    }
  } finally {
    c.close();
  }
})();
