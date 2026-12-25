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
const {diffTracks,diffFormulae,diffJudge} = vm.runInNewContext(
  [shared,read('diff-judge.js'),read('diff-lessons.js'),'({diffTracks,diffFormulae,diffJudge})'].join('\n'),scope);
const katex=require('./katex.js');
let checked=0;
function test(a) {
  const answers=[a.ans,...a.wrong];
  assert.equal(answers.length,4);
  for (const text of [a.q,...answers,...a.alt,a.rule,...a.blank]) if(text)katex.renderToString(text,{throwOnError:true});
  for(const text of [a.ans,...a.alt,a.blank.join(' ')])
    assert.equal(diffJudge(text,a)[0],1,JSON.stringify([a.q,text,a.ans]));
  assert.match(a.blank[1],/^-?\d+$/);
  for(const [i,text]of answers.entries()) {
    if(i)assert.equal(diffJudge(text,a)[0],-1,JSON.stringify([a.q,text,a.ans]));
    for(const other of answers.slice(i+1))assert.equal(diffJudge(text,{...a,ans:other,alt:[]})[0],-1,[text,other].join(' / '));
  }
  checked++;
}
for(const track of diffTracks){
  for(const step of track.steps)for(let n=2;n<=9;n++)test(step.make(n))
}
diffFormulae.forEach(test);
console.log({checked,tracks:diffTracks.length,steps:diffTracks.reduce((s,t)=>s+t.steps.length,0),formulae:diffFormulae.length});
