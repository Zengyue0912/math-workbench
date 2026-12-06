#!/usr/bin/env node
/**
 * 专项回归测试：
 *   1. SymPy 符号/数值验算引擎（POST /api/verify）及安全注入拦截
 *   2. 双轨长尾题目推演接口（POST /api/explain/generalize）
 *   3. 同源母题变式题库完整性（data/variants.js 覆盖全部 11 条 SOP）
 */
const assert = require('assert');
const fs = require('fs');
const http = require('http');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..');
const server = require(path.join(ROOT, 'server.js'));

let passed = 0;
let failed = 0;

async function test(name, fn) {
  try {
    await fn();
    passed++;
    console.log(`  ✓ ${name}`);
  } catch (e) {
    failed++;
    console.error(`  ✗ ${name}: ${e.message}`);
  }
}

function postJson(port, urlPath, body) {
  return new Promise((resolve, reject) => {
    const data = JSON.stringify(body || {});
    const req = http.request(
      {
        hostname: '127.0.0.1',
        port,
        path: urlPath,
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Content-Length': Buffer.byteLength(data),
        },
      },
      res => {
        const chunks = [];
        res.on('data', c => chunks.push(c));
        res.on('end', () => {
          const text = Buffer.concat(chunks).toString('utf8');
          let json = null;
          try { json = JSON.parse(text); } catch (_) {}
          resolve({ status: res.statusCode, json, text });
        });
      }
    );
    req.on('error', reject);
    req.write(data);
    req.end();
  });
}

(async () => {
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  const port = server.address().port;

  console.log('\n[verify.test.js] SymPy 验算引擎 + 长尾双轨 + 变式题库测试');

  await test('POST /api/verify: 泰勒经典极限 (sin x - x)/x^3 = -1/6', async () => {
    const r = await postJson(port, '/api/verify', {
      mode: 'limit', expr: '(sin(x)-x)/x^3', varName: 'x', point: '0',
    });
    assert.strictEqual(r.status, 200);
    assert.strictEqual(r.json.ok, true);
    assert.ok(r.json.exactLatex.includes('1') && r.json.exactLatex.includes('6') && r.json.exactLatex.includes('-'));
    assert.ok(Array.isArray(r.json.numericCheck) && r.json.numericCheck.length >= 2);
  });

  await test('POST /api/verify: 改参极限 (sin(2x)-2x)/x^3 = -4/3', async () => {
    const r = await postJson(port, '/api/verify', {
      mode: 'limit', expr: '(sin(2*x)-2*x)/x^3', varName: 'x', point: '0',
    });
    assert.strictEqual(r.status, 200);
    assert.strictEqual(r.json.ok, true);
    assert.ok(r.json.exactLatex.includes('4') && r.json.exactLatex.includes('3') && r.json.exactLatex.includes('-'));
  });

  await test('POST /api/verify: 1^∞ 幂指极限 (1+2x)^(1/x) = e^2', async () => {
    const r = await postJson(port, '/api/verify', {
      mode: 'limit', expr: '(1+2*x)**(1/x)', varName: 'x', point: '0',
    });
    assert.strictEqual(r.status, 200);
    assert.strictEqual(r.json.ok, true);
    assert.ok(r.json.exactLatex.includes('e^{2}'));
  });

  await test('POST /api/verify: 隐函数求导 x^2+4y^2=4', async () => {
    const r = await postJson(port, '/api/verify', {
      mode: 'implicit', expr: 'x**2 + 4*y**2 = 4',
    });
    assert.strictEqual(r.status, 200);
    assert.strictEqual(r.json.ok, true);
    assert.ok(r.json.exactLatex.includes('4') && r.json.exactLatex.includes('y'));
  });

  await test('POST /api/verify: 分部积分 ∫x ln x dx 并通过求导回代验算', async () => {
    const r = await postJson(port, '/api/verify', {
      mode: 'integrate', expr: 'x*ln(x)', varName: 'x',
    });
    assert.strictEqual(r.status, 200);
    assert.strictEqual(r.json.ok, true);
    assert.strictEqual(r.json.verified, true);
  });

  await test('POST /api/verify: 矩阵特征值与 A·A^-1=I 校验', async () => {
    const r = await postJson(port, '/api/verify', {
      mode: 'matrix', matrix: [[2, 1], [1, 2]], op: 'eigen',
    });
    assert.strictEqual(r.status, 200);
    assert.strictEqual(r.json.ok, true);
    assert.ok(r.json.exactLatex.includes('3') && r.json.exactLatex.includes('1'));
  });

  await test('POST /api/verify: 长尾自由输入 auto 自动计算 lim(x→0) (e^(3x)-1-3x)/x^2 = 9/2', async () => {
    const r = await postJson(port, '/api/verify', {
      mode: 'auto', question: 'lim(x→0) (e^(3x) - 1 - 3x)/x^2',
    });
    assert.strictEqual(r.status, 200);
    assert.strictEqual(r.json.ok, true);
    assert.ok(r.json.exactLatex.includes('9') && r.json.exactLatex.includes('2'));
  });

  await test('POST /api/verify 安全边界: 拒绝任意 Python 代码注入返回 HTTP 400', async () => {
    const payloads = [
      { mode: 'limit', expr: '__import__("os").system("echo pwn")', varName: 'x', point: '0' },
      { mode: 'limit', expr: 'open("/etc/passwd").read()', varName: 'x', point: '0' },
      { mode: 'limit', expr: '(lambda z: z)(x)', varName: 'x', point: '0' },
    ];
    for (const p of payloads) {
      const r = await postJson(port, '/api/verify', p);
      assert.strictEqual(r.status, 400, `期望 400 但收到 ${r.status}`);
      assert.strictEqual(r.json.ok, false);
      assert.strictEqual(r.json.code, 'UNSAFE_EXPR');
    }
  });

  await test('POST /api/explain/generalize: 长尾双轨推演返回明确非审校标识与 SymPy 锚点', async () => {
    const r = await postJson(port, '/api/explain/generalize', {
      teacherId: 'songhao',
      question: 'lim(x→0) (e^(3x) - 1 - 3x)/x^2',
      nearestSopId: 'calc-lim-taylor',
    });
    assert.strictEqual(r.status, 200);
    assert.strictEqual(r.json.ok, true);
    assert.strictEqual(r.json.reviewed, false);
    assert.strictEqual(r.json.verifiedBySympy, true);
    assert.ok(r.json.explain.includes('9') && r.json.explain.includes('2'));
  });

  await test('data/variants.js: 覆盖全部 11 条 SOP，每类至少 2 题且每题恰好 1 个正确项', async () => {
    const sb = { window: {} };
    vm.createContext(sb);
    vm.runInContext(fs.readFileSync(path.join(ROOT, 'data/variants.js'), 'utf8'), sb);
    const map = sb.window.SOP_VARIANTS;
    assert.ok(map && typeof map === 'object');
    const sopFiles = fs.readdirSync(path.join(ROOT, 'data/sops')).filter(f => f.endsWith('.json'));
    assert.strictEqual(sopFiles.length, 11);
    for (const f of sopFiles) {
      const id = f.replace(/\.json$/, '');
      const list = map[id];
      assert.ok(Array.isArray(list) && list.length >= 2, `${id} 缺少变式题`);
      for (const v of list) {
        assert.ok(v.id && v.question && v.explanation, `${id} 变式题字段不完整`);
        const correctCount = v.options.filter(o => o.correct).length;
        assert.strictEqual(correctCount, 1, `${v.id} 必须恰好有 1 个正确答案`);
      }
    }
  });

  await test('data/knowledge-graph.js: 3D 知识星图节点、11 条 SOP 绑定、语义边与公式库完整无坏引用', async () => {
    const sb = { window: {} };
    vm.createContext(sb);
    vm.runInContext(fs.readFileSync(path.join(ROOT, 'data/knowledge-graph.js'), 'utf8'), sb);
    const g = sb.window.KNOWLEDGE_GRAPH;
    assert.ok(g && Array.isArray(g.nodes) && Array.isArray(g.edges));
    assert.ok(g.nodes.length >= 35, `节点数量过少: ${g.nodes.length}`);

    const idSet = new Set();
    let formulaTotal = 0;
    const boundSops = new Set();
    for (const n of g.nodes) {
      assert.ok(n.id && !idSet.has(n.id), `节点 id 重复或为空: ${n.id}`);
      idSet.add(n.id);
      assert.ok(Array.isArray(n.pos) && n.pos.length === 3, `${n.id} 缺少 3D 坐标`);
      assert.ok(Array.isArray(n.pos2d) && n.pos2d.length === 2, `${n.id} 缺少 2D 坐标`);
      assert.ok(Array.isArray(n.formulas) && n.formulas.length >= 1, `${n.id} 缺少公式`);
      formulaTotal += n.formulas.length;
      if (n.sopId) boundSops.add(n.sopId);
    }
    assert.ok(formulaTotal >= 60, `高频公式总数偏少: ${formulaTotal}`);

    const sopFiles = fs.readdirSync(path.join(ROOT, 'data/sops')).filter(f => f.endsWith('.json'));
    for (const f of sopFiles) {
      const id = f.replace(/\.json$/, '');
      assert.ok(boundSops.has(id), `3D 知识星图未绑定母题 SOP: ${id}`);
    }

    for (const e of g.edges) {
      assert.ok(idSet.has(e.from) && idSet.has(e.to), `连线端点不存在: ${e.from} -> ${e.to}`);
    }
  });

  server.close();
  console.log(`\n结果：${passed} 通过，${failed} 失败\n`);
  process.exit(failed > 0 ? 1 : 0);
})();
