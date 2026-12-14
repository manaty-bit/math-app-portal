const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');const src=fs.readFileSync('apps/sequence-suite/shared.js','utf8');const c=vm.createContext({});vm.runInContext(src.slice(0,src.indexOf('\n(function runtime')),c);for(const id of ["sequence-lab","recursion-lab","probability-flow","induction-lab"]){let n=0;for(const f of [...c.bank(id),...c.extraBank(id)]){for(let i=0;i<200;i++){const q=f.gen();assert.ok(q.prompt&&q.formula&&q.answer&&q.explain);assert.equal(new Set([q.answer,...q.wrong]).size,4);n++}}console.log(id,n)}

for(const id of ["sequence-lab","recursion-lab","probability-flow","induction-lab"])for(const f of [...c.bank(id),...c.extraBank(id)])for(let i=0;i<100;i++){let q=f.gen(),s=c.inputSpec(q,f.name);if(!s)continue;assert.ok(c.exactInput(s.slots,s).ok);assert.equal(c.exactInput(s.slots.map(()=>''),s).valid,false);if(s.kind==='fraction'){assert.ok(c.exactInput(s.slots.map(x=>String(BigInt(x)*2n)),s).ok);assert.equal(c.exactInput([s.slots[0],'0'],s).valid,false)}}

for(const id of ["sequence-lab","recursion-lab","probability-flow","induction-lab"])for(const f of [...c.bank(id),...c.extraBank(id)])for(let i=0;i<20;i++){const s=c.inputSpec(f.gen(),f.name);if(s?.unordered)assert.ok(c.exactInput([...s.slots].reverse(),s).ok)}
assert.equal(c.proofVariants().length,4);

// Independent boundary examples. Fix the random draws so each given value is reproducible.
function fixture(id, stage, draws){
  const random=vm.createContext({});
  vm.runInContext(src.slice(0,src.indexOf('\n(function runtime')),random);
  random.draws=[...draws];
  vm.runInContext('Math.random=()=>draws.shift()??0',random);
  const stageData=[...random.bank(id),...random.extraBank(id)].find(s=>s.name===stage);
  assert.ok(stageData,stage);
  return stageData.gen();
}
const peak=fixture('sequence-lab','等差数列の和の最大',[0,0]);
const sums=Array.from({length:7},(_,i)=>Array.from({length:i+1},(_,j)=>6-2*j).reduce((a,b)=>a+b));
const maxima=sums.flatMap((s,i)=>s===Math.max(...sums)?[String(i+1)]:[]);
assert.deepEqual(peak.answer.split('，'),maxima);
const peakSpec=c.inputSpec(peak,'等差数列の和の最大');
assert.ok(c.exactInput(maxima.reverse(),peakSpec).ok);
const recursion=fixture('recursion-lab','漸化式の逐次計算',[0,0]);
assert.equal(Number(recursion.answer),[1,2].reduce(value=>2*value+1,1));
const flow=fixture('probability-flow','二状態・逐次計算',[0.25,0.5,0.34]);
assert.equal(Number(flow.answer),100*(0.4*0.8+0.6*0.3));
const induction=fixture('induction-lab','最初の場合',[0]);
assert.equal(induction.answer,'2');
console.log('Independent fixtures PASS: ties, recursion, probability, induction');
