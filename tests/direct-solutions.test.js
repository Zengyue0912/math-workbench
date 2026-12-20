// Run with node tests/direct-solutions.test.js
const assert = require('node:assert/strict');
const katex = require('../vendor/katex/katex.min.js');
global.window = {};
require('../data/classic-problems.js');
require('../data/direct-solutions.js');
const { CLASSIC_PROBLEMS, DIRECT_SOLUTIONS } = window;
const ids = new Set(CLASSIC_PROBLEMS.map(p => p.id));
assert.deepEqual(new Set(Object.keys(DIRECT_SOLUTIONS)), ids);

function check(text, id) {
  assert.ok(typeof text === 'string' && text.trim(), id);
  const rest = text.replace(/\$\$([^$]+)\$\$|\$([^$]+)\$/g, (_, block, inline) => {
    katex.renderToString(block || inline, { throwOnError: true, strict: 'ignore' });
    return '';
  });
  assert.ok(!rest.includes('$'), id);
}
for (const [id, rows] of Object.entries(DIRECT_SOLUTIONS)) {
  assert.ok(rows.length >= 5, id);
  rows.forEach(row => check(row, id));
}
const html = require('node:fs').readFileSync(require('node:path').join(__dirname, '../index.html'), 'utf8');
assert.ok(!/practice-pairs|PRACTICE_PAIRS|pair-set/.test(html));
assert.ok(ids.size >= 414);
console.log(ids.size, 'solutions verified');
