'use strict';
const fs = require('node:fs');
const assert = require('node:assert/strict');
const katex = require('./katex.js');
const document = {getElementById(){return {}},body:{dataset:{course:'0'}}};
const root = __dirname + '/';
const base = fs.readFileSync(root+'trainer.js','utf8').split("$('cfg').textContent")[0];
const [exams, sources, grade] = eval([base,fs.readFileSync(root+'diff-judge.js','utf8'),fs.readFileSync(root+'diff-exams.js','utf8'),'\n;[diffExams,corpus,diffJudge]'].join('\n'));
assert.equal(exams.length, 30);
assert.equal(new Set(exams.map(r=>r.key)).size,30);
assert.equal(new Set(exams.map(r=>r.q)).size,30);
assert.equal(new Set(exams.map(r=>r.group)).size,8);
for(const r of exams){
  assert.ok(r.name && r.q && r.ans && r.hint && r.rule);
  assert.equal(r.wrong.length,3);
  assert.ok(r.refs.length && r.refs.every(i=>sources[i] && sources[i][1].startsWith('https://')));
  const opts=[r.ans,...r.wrong];
  for (const tex of [r.q, r.rule,...opts,...r.alt]) katex.renderToString(tex,{throwOnError:true});
  for(const answer of [r.ans,...r.alt]) assert.equal(grade(answer,r)[0],1,r.name+' '+answer);
  for(const e of r.wrong) assert.equal(grade(e,r)[0],-1,r.name+' '+e);
  for (let i=1;i<opts.length;i++) for(const e of opts.slice(i+1))assert.notEqual(grade(e,{...r,ans:opts[i],alt:[]})[0],1,r.name+' '+e);
}
console.log('PASS: 30 individual questions, 8 groups, 90 distractors, '+exams.flatMap(r=>r.alt).length+' alternative answers. References = '+new Set(exams.flatMap(r=>r.refs)).size);

// Independent expressions after product/quotient differentiation and before cancellation.
const expected = String.raw`
(1/x*x-\log x)/x^2
(3x/(3x-1)-\log(3x-1))/x^2
(2\log x-(\log x)^2)/x^2
\cos(3x-2)*3
e^{1-4x}*(-4)
\frac{1}{2\sqrt{5x+1}}*5
2\cos(2x+1)*(-\sin(2x+1))*2
-3\sin(3x-1)/\cos(3x-1)
-\frac{2e^{-2x}}{2\sqrt{1+e^{-2x}}}
2xe^{-x}-x^2e^{-x}
2e^{2x}\sin x+e^{2x}\cos x
e^{-2x^2}+xe^{-2x^2}*(-4x)
2x/(1+x^2)
(\sqrt{4+x^2}-x*x/\sqrt{4+x^2})/(4+x^2)
(1+x/\sqrt{x^2+4})/(x+\sqrt{x^2+4})
1/(1+x)+1/(1-x)
x^x(\log x+x/x)
(x+1)^x\log(x+1)+(x+1)^x*x/(x+1)
(\sin x)^x\log(\sin x)+(\sin x)^x*x*\cos x/\sin x
3t^2/(2t)
2\cos t/(-\sin t)
\sin t/(1-\cos t)
(e^t\sin t+e^t\cos t)/(e^t\cos t-e^t\sin t)
-2x/(2y)
(-2x-y)/(x+2y)
(3y-3x^2)/(3y^2-3x)
(-y+x*(-x/y))/y^2
(4y-4x*x/(4y))/(16y^2)
\sin((2x)^2)*2
2x/(1+(x^2)^2)-1/(1+x^2)
`.trim().split('\n');
assert.equal(expected.length, 30);
for(const [i,raw] of expected.entries())assert.equal(grade(raw,exams[i])[0],1,exams[i].name+' '+raw);
console.log('PASS: 30 independently evaluated derivative forms.');

