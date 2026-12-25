'use strict';
// Execute with Node.js in this folder. Uses the same parser as the app.
const path = require('node:path');
const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const read = name => fs.readFileSync(path.join(__dirname, name), 'utf8');
const shared = read("trainer.js").split("$('cfg').textContent")[0];
assert.ok(shared.includes('trig(p,v,'), 'missing trig hook');
const scope = { document: { getElementById: () => ({}), body: { dataset: { course: '0' } } } };
const api = vm.runInNewContext(shared + '\n' + read('diff-judge.js') + '\n' + [
  '({ diffJudge, judge, poolFor(isIII) {advanced=isIII;return pool()},',
  'seriesFor(isIII,b) {advanced=isIII;generated=true;cycleB=b;',
  'activeNumbers=Array.from({length:20},(_,i)=>i+1);return makeSeries()} })'
].join(''), scope);

const { diffJudge } = api;
const tests = [
  ['2\\sin x\\cos x', '\\sin 2x', 1],
  ['2\\sin x\\cos x', 'sin(2x)', 1],
  ['-2\\sin x\\cos x', '-\\sin(2x)', 1],
  ['2\\sin x\\cos x', '-\\sin 2x', -1],
  ['2\\sin x\\cos x', '\\sin^2 x', -1],
  ['2\\sin x\\cos x', '\\sin x', -1],
  ['2\\sin x\\cos x', '\\sin 2t', -1],
  ['2\\sin x\\cos x', '2\\sin 2x', -1],
  ['2\\sin x\\cos x', '\\sin 2x+x', -1],
  ['2\\sin x\\cos x', '\\sin(2x+1)', -1],
  ['\\sin(2x)', '2\\sin x\\cos x', 1],
  ['\\cos(2x)', '1-2\\sin^2x', 1],
  ['\\cos(2x)', '2\\cos^{2} x-1', 1],
  ['\\cos(2x)', '\\cos^{2} x-\\sin^{2} x', 1],
  ['\\cos x', '\\cos\\left(-x\\right)', 1],
  ['\\cos x', '\\cos(-x)^2', -1],
  ['\\sin x', '\\sin(-x)', -1],
  ['\\sin x', '-\\sin(-x)', 1],
  ['\\tan x', '-\\tan(-x)', 1],
  ['\\sin x', '\\sin(2x)/2', -1],
  ['\\cos x', '\\sin x', -1],
  ['\\cos x', '\\cos(1-x)', -1],
  ['\\cos(x+2)', '\\cos(-x-2)', 1],
  ['\\cos(x+2)', '\\cos(-x+2)', -1],
  ['\\frac{1}{\\cos^{2} x}', '1+\\tan^2 x', 1],
  ['-\\frac{\\cos t}{\\sin t}', '-1/\\tan t', 1],
  ['-\\frac{\\cos t}{\\sin t}', '1/\\tan t', -1],
  ['\\frac{\\sin t}{1-\\cos t}', '1/\\tan(\\frac{t}{2})', 1],
  ['\\frac{1-\\log x}{x^2}', '\\frac{1}{x^2}-\\frac{\\log x}{x^2}', 1],
  ['\\frac{1-\\log x}{x^2}', '\\frac{1+\\log x}{x^2}', -1],
  ['-4\\cos(2x+1)\\sin(2x+1)', '-2\\sin(4x+2)', 1],
  ['-4\\cos(2x+1)\\sin(2x+1)', '-2\\sin(4x+1)', -1],
  ['\\cos x', '', 0],
  ['\\cos x', '\\cos(', 0],
  ['\\cos x', '\\frac{1}{}', 0],
  ['\\cos x', '\\frac{1}{\\placeholder{}}', 0],
  ['\\cos x', '2+', 0],
  ['\\cos x', '0/0', 0],
  ['\\cos x', '\\cos x+\\frac{0}{\\sin^2 x+\\cos^2 x-1}', 0],
  ['\\sin x', '\\frac{\\sin x}{\\sin 0}', 0],
  ['0', '\\sin^2x+\\cos^2x-1', 1],
  ['1', '\\sin^2x+\\cos^2x+1', -1],
];
for (const [ans, raw, want] of tests) {
  const [got, note] = diffJudge(raw, { ans, m: 0, alt: [] });
  assert.equal(got, want, JSON.stringify({ ans, raw, want, got, note }));
}
let nLessons = 0, nSeries = 0, nAlt = 0, nWrong = 0;
function verify(row) {
  const check = (raw, want) => {
    const [got, note] = diffJudge(raw, row);
    assert.equal(got, want, JSON.stringify({ q: row.q, ans: row.ans, raw, want, got, note }));
  };
  check(row.ans, 1);
  for (const alt of row.alt) { check(alt, 1); nAlt++; }
  for (const wrong of row.wrong) { check(wrong, -1); nWrong++; }
}
for (const isIII of [false, true]) {
  for (const row of api.poolFor(isIII)) { verify(row); nLessons++; }
  for (let b = 1; b <= 8; b++) {
    const categories = api.seriesFor(isIII, b);
    assert.equal(categories.length, isIII ? 40 : 10);
    for (const { rows } of categories) {
      for (const row of rows) { verify(row); nSeries++; }
    }
  }
}
assert.equal(nLessons, 310);
assert.equal(nSeries, 8000);
console.log('DIFF DRILL exact grading PASS', { examples: tests.length, nLessons, nSeries, nAlt, nWrong });
