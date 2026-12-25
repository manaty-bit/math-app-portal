const fs=require('node:fs'), vm=require('node:vm'), assert=require('node:assert/strict');
const read=name=>fs.readFileSync(__dirname+'/'+name,'utf8');
const ui=read('diff-ui.js');
const test=vm.runInNewContext(read('trainer.js').split("$('cfg').textContent")[0]+'\n'+read('diff-judge.js')+'\n'+ui.slice(ui.indexOf('function sprintBlank'),ui.indexOf('const sprintBestKey'))+
  '\n;({sprintBlank,diffJudge,all(g,b){advanced=g;generated=true;cycleB=b;activeNumbers=Array.from({length:20},(_,i)=>i+1);return makeSeries()}})',{document:{getElementById:()=>({}),body:{dataset:{course:0}}}});
let cases=0,count=0;
for(const g of [false,true]){
 const available=test.all(g,1).map(u=>u.rows.slice(0,3).every(test.sprintBlank));
 count+=available.filter(Boolean).length;
 for(let b=1;b<=8;b++)test.all(g,b).forEach((u,i)=>{
  if(!available[i])return;
  for(const r of u.rows){
    const a=test.sprintBlank(r);assert.ok(a,r.q+' '+r.ans);
    assert.equal(test.diffJudge(a.join(' '),r)[0],1,JSON.stringify([r.q,r.ans,a]));
    assert.equal(test.diffJudge([a[0],Number(a[1])+1,a[2]].join(' '),r)[0],-1,JSON.stringify([r.q,r.ans,a]));
    cases++;
  }
 });
}
console.log('PASS sprint blanks:',count,cases);
