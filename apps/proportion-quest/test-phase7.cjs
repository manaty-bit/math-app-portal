// Run from repository root with node apps/proportion-quest/test-phase7.cjs
const fs = require('node:fs'), vm = require('node:vm'), assert = require('node:assert/strict');
const html = fs.readFileSync(__dirname+'/index.html','utf8');
const src = html.slice(html.indexOf('function mathCore()'),html.indexOf('})());</script>')+1);
let seed = 127701;
const random = () => ((seed = (Math.imul(seed,1664525)+1013904223) >>> 0) / 4294967296);
const M = vm.runInNewContext('('+src+')()', { Math:Object.assign(Object.create(Math),{random}) });
let checked=0;
for(let s=0;s<12;s++)for(let d=0;d<3;d++)for(let i=0;i<350;i++){
 const q=M.make(s,d), a=q.answer;
 assert.equal(q.s,s);
 assert.ok(q.prompt.length===3 && q.prompt.every(t=>t.trim().length));
 assert.ok(M.score(q,a));
 if(q.kind==='number'){
   const [n,b]=a;
   assert.ok(b>0 && M.score(q,[-2*n,-2*b]));
   assert.ok(!M.score(q,[n,0])&&!M.score(q,[n+1,b]));
 }
 if(q.kind==='choice'){
   assert.equal(q.choices.filter(c=>M.score(q,c.id)).length,1);
   for(const l of [0,1,2])assert.equal(new Set(q.choices.map(c=>c.e?JSON.stringify(c.e):c.t[l])).size,q.choices.length);
 }
 if(q.kind==='plot'){
   assert.ok(M.score(q,[...a].reverse())&&!M.score(q,a.slice(1)));
   for(const [x,y] of a){
     assert.ok([x,y].every(v=>Number.isInteger(v)&&Math.abs(v)<=6));
     if(s===5)assert.equal(y*q.e.a[1],x*q.e.a[0]||0);
     if(s===8)assert.equal(x*y*q.e.a[1],q.e.a[0]);
   }
 }
 if(s===3){
   const {xs,ys}=q.table,values=ys.map(([n,b])=>n/b);
   const equal=v=>v.every(n=>Math.abs(n-v[0])<1e-9);
   assert.equal(a,equal(xs.map((x,i)=>values[i]/x))?'p':equal(xs.map((x,i)=>values[i]*x))?'i':'n');
 }
 if(s===4||s===7){
   const x=q.table?q.table.xs[q.table.ys.indexOf(null)]:Number(q.prompt[0].match(/x=(-?\d+)/)[1]);
   const [n,b]=q.e.a;
   if(s===7)assert.notEqual(x,0);
   assert.ok(s===4?a[0]*b===a[1]*n*x:a[0]*b*x===a[1]*n);
 }
 if(s===11){
   if(q.kind==='coord')assert.ok(a[0]>0&&a[1]===a[0]*q.graph.a[0]&&a[0]*a[1]===q.graph2.a[0]);
   else assert.equal(2*a[0],Math.abs(q.points[0].p[0]*q.points[0].p[1])*a[1]);
 }
 checked++;
}
console.log('PROPORTION QUEST',checked,'cases passed, seed 127701');
