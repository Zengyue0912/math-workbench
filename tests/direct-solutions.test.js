// Run with node tests/direct-solutions.test.js
const assert = require('node:assert/strict');
const katex = require('../vendor/katex/katex.min.js');
global.window = {};
require('../data/classic-problems.js');
require('../data/direct-solutions.js');
require('../data/practice-pairs.js');
const { CLASSIC_PROBLEMS, DIRECT_SOLUTIONS, PRACTICE_PAIRS } = window;
const ids = new Set(CLASSIC_PROBLEMS.map(p => p.id));
assert.deepEqual(new Set(Object.keys(DIRECT_SOLUTIONS)), ids);
const questions = new Set();
function check(text, id) {
  assert.ok(typeof text === 'string' && text.trim(), id);
  const rest = text.replace(/\$\$([^$]+)\$\$|\$([^$]+)\$/g, (_, block, inline) => {
    katex.renderToString(block || inline, { throwOnError: true, strict: 'ignore' });
    return '';
  });
  assert.ok(!rest.includes('$'), id);
}
for (const [id, rows] of Object.entries(DIRECT_SOLUTIONS)) {
  assert.ok(rows.length >= 4, id);
  rows.forEach(row => check(row, id));
}
assert.equal(Object.keys(PRACTICE_PAIRS).length, 405);
for (const [id, pairs] of Object.entries(PRACTICE_PAIRS)) {
  assert.ok(ids.has(id), id);
  assert.equal(pairs.length, 2, id);
  for (const [q, a] of pairs) {
    check(q, id);
    check(a, id);
    assert.ok(!questions.has(q.trim()), id);
    questions.add(q.trim());
  }
}
console.log(ids.size, 'solutions,', questions.size, 'practice questions verified');
