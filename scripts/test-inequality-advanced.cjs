const assert=require('node:assert/strict');
const E=require('../apps/inequality-lab/advanced-engine.js');
let count=0;
for(const [type] of E.topics)for(let k=0;k<350;k++){
 const q=E.make(type);
 assert.equal(new Set(q.options.map(x=>x.text)).size,4);
 assert.ok(q.options.some(x=>x.text===q.answer.text));
 if(q.predicate){const ends=q.answer.ranges.flatMap(s=>[s.l,s.u]).filter(Boolean);
 for(const x of [-20,-5.123,-1.111,0.123,2.234,9.876,20,...ends.flatMap(e=>[e.v-.001,e.v+.001])].filter(x=>ends.every(e=>Math.abs(x-e.v)>1e-9)))assert.equal(E.contains(q.answer.ranges,x),q.predicate(x),JSON.stringify({type,x,p:q.prompt,a:q.answer}));}
 if(type!=='radical')assert.ok(!JSON.stringify(q).includes('\\sqrt'));
 if(type==='property')assert.ok(!JSON.stringify(q.prompt).includes('frbc'));
 count++;
}
console.log('Generated questions checked:',count);