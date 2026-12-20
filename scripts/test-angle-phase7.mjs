import {chromium} from 'playwright';
import assert from 'node:assert/strict';
const browser=await chromium.launch();
try{
for(const [width,height] of [[320,568],[375,667],[390,844],[844,390],[1366,768]]){
 const p=await browser.newPage({viewport:{width,height},reducedMotion:width===390?'no-preference':'reduce'});
 p.setDefaultTimeout(4200);
 const errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 await p.goto((process.argv[2]||'http://127.0.0.1:8783/apps/angle-lab/')+'?stage=7');
 const click=s=>p.locator(s).click(), fits=async()=>assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),String(width));
 await fits();
 await click('#appearance');await click('#fun');
 assert(await p.evaluate(()=>document.body.classList.contains('fun')&&document.documentElement.hasAttribute('data-night')));
 await click('#explore');
 assert.equal(await p.inputValue('#relation'),'平行な2直線の錯角');
 for(const index of [0,1,2]){
  await p.selectOption('#relation',{index});
  for(const a of [42,85]){
   await p.locator('#slope').fill(String(a));
   await click('#moveAngle');
   await p.waitForFunction(()=>!document.querySelector('#moveAngle').disabled);
   assert(await p.evaluate(()=>{
    const [ghost,blue,orange]=document.querySelectorAll('#sample path[fill-opacity],#sample path[opacity]');
    for(const fraction of [0,.25,.5,.75,1]){
     const pos=e=>e.getPointAtLength(e.getTotalLength()*fraction).matrixTransform(e.getCTM());
     const a=pos(blue),b=pos(orange);
     if(Math.hypot(a.x-b.x,a.y-b.y)>.05)return false;
    }
    const box=document.querySelector('dialog');
    return box.scrollWidth<=box.clientWidth+1;
   }));
   await click('#restoreAngle');
  }
 }
 await click('#labClose');
 await p.evaluate(()=>{for(const b of document.querySelectorAll('[data-stage]')){
  b.click();
  if(!document.querySelector('#diagram .geo')||document.documentElement.scrollWidth>innerWidth)throw Error(b.innerText);
 }});
 await click('#proofTab');await click('#proofNext');await fits();
 await click('[data-mode=practice]');
 await p.evaluate(()=>document.querySelector('[data-stage="4"]').click());
 await click('#full');
 const answer=async value=>{await p.fill('#answer',value);await click('#submit')};
 const n=await p.locator('#diagram text').evaluateAll(es=>parseInt(es.find(e=>e.textContent.includes('°')).textContent));
 assert(n>=30&&n<=75);
 const record=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('angle-lab-v2'))[4]);
 await answer('999');await answer(String(n));assert.deepEqual(await record(),{n:0,c:0,u:1});
 await answer(n+'°');assert.deepEqual(await record(),{n:1,c:1,u:1});
 await fits();
 const bottom=await p.locator('#nextQuestion').evaluate(e=>e.getBoundingClientRect().bottom);console.log(width,bottom);assert(bottom<=height);
 await click('#nextQuestion');await click('#full');await click('#hint');await click('#showSolution');await click('#stepNext');await fits();
 await click('[data-mode=results]');await fits();
 await p.reload();assert(await p.evaluate(()=>document.documentElement.hasAttribute('data-night')));
 await click('#appearance');assert.deepEqual(errors,[]);await p.close();
}
}finally{await browser.close()}
