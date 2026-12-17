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
const Input=require('../apps/inequality-lab/advanced-input.js');
for(const [a,b] of [['2/4','0.5'],['4/sqrt(2)','2sqrt(2)'],['(2+sqrt(3))/(2-sqrt(3))','7+4sqrt(3)'],['sqrt(8)','2sqrt(2)'],['\u005cfrac{2}{3}\u005csqrt{3}','2/sqrt(3)']])assert.ok(Input.equals(a,b),a);
for(const [a,b] of [['0.3333','1/3'],['1/0','1'],['sqrt(2)','1.414213562373095']])assert.equal(Input.equals(a,b),false);
assert.equal(Input.valid('sqrt(4)',false),false);
for(const [type] of E.topics)for(let k=0;k<350;k++){const q=E.make(type);if(!q.answer.ranges)continue;const s=Input.spec(q.answer.ranges),entries=s.ends.map(e=>({value:e.v.t,closed:e.closed}));assert.ok(Input.check(q.answer.ranges,s.kind,entries,type==='radical'),JSON.stringify(q));if(entries.length){const wrong=entries.map((e,i)=>i?e:{...e,value:'999999'});assert.equal(Input.check(q.answer.ranges,s.kind,wrong,type==='radical'),false);const bad=entries.map((e,i)=>i?e:{...e,closed:!e.closed});assert.equal(Input.check(q.answer.ranges,s.kind,bad,type==='radical'),false);}}
console.log('Exact input and range checks passed');
 // Fixed independent boundary cases, including distinct exact endpoints with identical Number coordinates.
 const ep=t=>({t,v:Number(t)});
 const interval=(l,u,lc,uc)=>({l:l===null?null:ep(l),u:u===null?null:ep(u),lc,uc});
 const cases=[
  [[], 'empty',[]],
  [[interval(null,null,false,false)], 'all',[]],
  [[interval('2','2',true,true)], 'point',[{value:'4/2',closed:true}]],
  [[interval('-2','-2',true,true),interval('2','2',true,true)], 'points',[{value:'2',closed:true},{value:'-2',closed:true}]],
  [[interval(null,'-1',false,false),interval('3',null,true,false)], 'outside',[{value:'-1',closed:false},{value:'3',closed:true}]],
  [[interval('1','1.00000000000001',false,true)], 'inside',[{value:'1',closed:false},{value:'1.00000000000001',closed:true}]],
  [[{l:{t:'1000000000000000',v:1000000000000000},u:{t:'1000000000000000+1/100',v:1000000000000000},lc:false,uc:true}], 'inside',[{value:'1000000000000000',closed:false},{value:'1000000000000000+1/100',closed:true}]]
 ];
 for(const [ranges,kind,entries] of cases){assert.equal(Input.spec(ranges).kind,kind);assert.equal(Input.check(ranges,kind,entries,false),true);if(entries.length)assert.equal(Input.check(ranges,kind,entries.map((e,i)=>i?e:{...e,closed:!e.closed}),false),false);}
 assert.equal(Input.valid('1/(2-2)',false),false);
 assert.equal(Input.equals('1','1.00000000000001'),false);
 console.log('Fixed boundary cases passed');
