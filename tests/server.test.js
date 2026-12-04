const assert = require('node:assert/strict');
const { once } = require('node:events');
const fs = require('node:fs');
const http = require('node:http');
const os = require('node:os');
const path = require('node:path');
const test = require('node:test');

const ROOT = path.resolve(__dirname, '..');
const SOP_ID = 'calc-lim-taylor';
const UNCACHED_SOP_ID = 'calc-lim-lhopital';
const TEACHER_IDS = ['songhao', 'kira'];
const SVG = '<svg xmlns="http://www.w3.org/2000/svg" width="1" height="1"></svg>';
const WAV = Buffer.from(
  '524946462600000057415645666d74201000000001000100401f0000803e00000200100064617461020000000000',
  'hex',
);

// 原样发送路径，让服务端来判断点段和编码。URL 客户端会提前规范化路径。
function getStatic(port, requestPath) {
  return new Promise((resolve, reject) => {
    const req = http.get({ hostname: '127.0.0.1', port, path: requestPath }, async res => {
      try {
        const chunks = [];
        for await (const chunk of res) chunks.push(chunk);
        resolve({ status: res.statusCode, headers: res.headers, body: Buffer.concat(chunks) });
      } catch (error) { reject(error); }
    });
    req.setTimeout(5000, () => req.destroy(new Error('静态文件请求超时')));
    req.on('error', reject);
  });
}

test('讲解与静态资源 HTTP 回归', async t => {
  const temp = path.resolve(os.tmpdir());
  const fixture = fs.mkdtempSync(path.join(temp, 'sop-http-test-'));
  let server;

  try {
    const repoFixtures = [
      'server.js',
      ...fs.readdirSync(path.join(ROOT, 'lib')).filter(name => name.endsWith('.js')).map(name => `lib/${name}`),
      'js/teachers.js',
      `data/sops/${SOP_ID}.json`,
      `data/sops/${UNCACHED_SOP_ID}.json`,
      ...TEACHER_IDS.map(id => `data/explanations/${id}__${SOP_ID}.json`),
    ];
    for (const rel of repoFixtures) {
      const target = path.join(fixture, rel);
      fs.mkdirSync(path.dirname(target), { recursive: true });
      fs.copyFileSync(path.join(ROOT, rel), target);
    }

    const files = {
      'assets/avatars/teacher.svg': SVG,
      'assets/audio/greeting.wav': WAV,
      'assets/audio/notes.txt': '非公开测试文件',
      'assets/other.svg': SVG,
      'private.svg': SVG,
    };
    for (const [rel, content] of Object.entries(files)) {
      const target = path.join(fixture, rel);
      fs.mkdirSync(path.dirname(target), { recursive: true });
      fs.writeFileSync(target, content);
    }

    // 临时站点没有模型配置，且忽略测试机已有的环境变量。
    const savedKey = process.env.MM_KEY;
    delete process.env.MM_KEY;
    t.after(() => {
      if (savedKey !== undefined) process.env.MM_KEY = savedKey;
    });

    server = require(path.join(fixture, 'server.js'));
    server.listen(0, '127.0.0.1');
    await once(server, 'listening');
    const { port } = server.address();
    const explain = (route, teacherId, sopId) => fetch(`http://127.0.0.1:${port}${route}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: AbortSignal.timeout(5000),
      body: JSON.stringify({ teacherId, sopId, question: 'lim(x→0)(sin x - x)/x³' }),
    });

    await t.test('无模型配置时，两位老师都返回各自的 SSE 分块和 JSON 讲解', async () => {
      const texts = await Promise.all(TEACHER_IDS.map(async teacherId => {
        const file = path.join(fixture, 'data/explanations', `${teacherId}__${SOP_ID}.json`);
        const expected = JSON.parse(fs.readFileSync(file, 'utf8')).text;
        const stream = await explain('/api/explain/stream', teacherId, SOP_ID);
        assert.equal(stream.status, 200);
        assert.match(stream.headers.get('content-type'), /^text\/event-stream/);

        const events = (await stream.text()).trimEnd().split('\n\n').map(frame => {
          assert.match(frame, /^data: /);
          return JSON.parse(frame.slice(6));
        });
        const done = events.pop();
        assert.equal(done.done, true);
        assert.equal(done.cached, true);
        assert.equal(done.teacher.id, teacherId);
        assert.ok(events.length > 1);
        assert.ok(events.every(event => typeof event.d === 'string' && event.d.length > 0));
        assert.equal(events.map(event => event.d).join(''), expected);

        const response = await explain('/api/explain', teacherId, SOP_ID);
        assert.equal(response.status, 200);
        const json = await response.json();
        assert.equal(json.cached, true);
        assert.equal(json.teacher.id, teacherId);
        assert.equal(json.sopId, SOP_ID);
        assert.equal(json.explain, expected);
        return expected;
      }));
      assert.notEqual(...texts);
    });

    await t.test('无模型且无缓存时，两个接口均返回 503', async () => {
      for (const route of ['/api/explain/stream', '/api/explain']) {
        const response = await explain(route, 'songhao', UNCACHED_SOP_ID);
        assert.equal(response.status, 503);
        assert.equal((await response.json()).ok, false);
      }
    });

    await t.test('头像和音频白名单放行并返回正确 MIME 类型', async () => {
      for (const [url, mime, body] of [
        ['/assets/avatars/teacher.svg', 'image/svg+xml', Buffer.from(SVG)],
        ['/assets/audio/greeting.wav', 'audio/wav', WAV],
      ]) {
        const response = await getStatic(port, url);
        assert.equal(response.status, 200);
        assert.equal(response.headers['content-type'], mime);
        assert.equal(response.headers['x-content-type-options'], 'nosniff');
        assert.deepEqual(response.body, body);
      }
      assert.equal((await getStatic(port, '/assets/avatars/missing.svg')).status, 404);
      assert.equal((await getStatic(port, '/assets/audio/notes.txt')).status, 403);
      assert.equal((await getStatic(port, '/assets/other.svg')).status, 403);
    });

    await t.test('头像和音频路径拒绝目录穿越', async () => {
      for (const url of [
        '/assets/avatars/../audio/greeting.wav',
        '/assets/audio/../avatars/teacher.svg',
        '/assets/avatars/%2e%2e%2f%2e%2e%2fprivate.svg',
        '/assets/audio/%2e%2e%5cavatars%5cteacher.svg',
      ]) {
        const response = await getStatic(port, url);
        assert.equal(response.status, 403);
        assert.equal(response.body.toString(), 'Forbidden');
      }
      assert.equal((await getStatic(port, '/assets/audio/%ZZ.wav')).status, 400);
    });
  } finally {
    if (server?.listening) {
      await new Promise(resolve => {
        server.close(resolve);
        server.closeAllConnections?.();
      });
    }
    if (path.dirname(path.resolve(fixture)) === temp && path.basename(fixture).startsWith('sop-http-test-')) {
      fs.rmSync(fixture, { recursive: true, force: true });
    }
  }
});
