// Serve the repository root at http://127.0.0.1:8767 before running.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
(async()=>{
const browser=await chromium.launch();
try{
const base='http://127.0.0.1:8767/previews/inequality-lab-v1-rc2/';
for(const [width,height] of [[375,667],[320,568],[844,390],[390,844],[820,900],[1366,768]]){
const t=await browser.newPage({viewport:{width,height},hasTouch:true,reducedMotion:width===320?'reduce':'no-preference'}),errors=[],urls=[];
t.on('pageerror',e=>{console.log(e.message);errors.push(e.message)});
t.on('request',r=>{if(r.url().startsWith('http')&&!r.url().startsWith(base.split('/previews')[0]))urls.push(r.url())});
t.setDefaultTimeout(2400);
const c=s=>t.click(s),go=async page=>{await t.goto(base+page);await t.evaluate(()=>document.fonts.ready)};
const fit=async()=>{assert.ok(await t.evaluate(()=>document.documentElement.scrollWidth<=innerWidth&&[...document.querySelectorAll('dialog[open]')].every(d=>d.scrollWidth<=d.clientWidth+1)))};
await go('index.html');
if(width===375||width===844){await c('#preferences');await c('[data-pref=dark][value=true]');await c('dialog[open] button')}
await c('#choices button:first-child');await c('#next');await c('#replayFlip');await c('#choices button:last-child');
await fit();await c('#end');await t.waitForSelector('#inqReport');assert.match(await t.innerText('#inqReport'),/100%/);await c('#inqReport button');await c('#choose');await c('#s3');
for(const s of ['[data-op="÷"]','[data-key=sign]','[data-key="3"]','#applyNumber','[data-inline-rel="<"]','[data-inline-rel=">"]'])await c(s);
await fit();
await c('.why-reverse');await c('#inqFlip .primary');await c('#inqFlip .primary');await t.waitForFunction(()=>document.querySelector('.inq-formula').innerText.includes('>'));
await fit();
await c('#inqFlip .inq-head button');await c('#end');await fit();
assert.match(await t.innerText('#inqReport'),/再挑戦で正解\s*1問/);
await go('advanced.html');await c('#begin');await c('#end');await t.waitForSelector('#inqReport');await fit();
await go('explore.html');await c('#choose');await c('[data-mode=integer]');await c('#finish');await t.waitForSelector('#inqReport');await fit();
assert.deepEqual(errors,[]);assert.deepEqual(urls,[]);console.log('PASS',width,height);await t.close()
}
const page=await browser.newPage();
await page.route('**/index.html',async route=>{
  const response=await route.fetch();
  const body=(await response.text()).replace('buildCalcControls();buildRandom();start(0);','window.testCalc=makeCalc;buildCalcControls();buildRandom();start(0);');
  await route.fulfill({response,body});
});
await page.goto(base+'index.html');
assert.equal(await page.evaluate(()=>{
  let seed=71,total=0;
  Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const compare=(v,r)=>({'<':v<0n,'>':v>0n,'≦':v<=0n,'≧':v>=0n})[r];
  for(let s=2;s<=9;s++)for(const mode of ['int','frac'])for(let i=0;i<250;i++){
    const q=window.testCalc(s,false,mode),{a,b,c,d,r}=q.state,e=q.ends[0],{n,d:k}=q.bound;
    if((k===1n)!==(mode==='int')||e.n!==Number(n)/Number(k)) throw Error(q.answer);
    for(const delta of [-1n,0n,1n]){
      const x=n+delta*k;
      const diff=(a.n*c.d-c.n*a.d)*x*b.d*d.d+(b.n*d.d-d.n*b.d)*k*a.d*c.d;
      const onLine=delta===0n?e.closed:delta>0n?e.right:!e.right;
      if((diff===0n)!==(delta===0n)||compare(diff,r)!==compare(delta,q.finalR)||compare(diff,r)!==onLine)throw Error(q.original+' '+q.answer);
    }
    total++;
  }
  return total;
}),4000);
await page.close();
console.log('PASS 4000 inequalities');

{
 const p=await browser.newPage({viewport:{width:375,height:667},reducedMotion:'reduce'}),errors=[];
 p.setDefaultTimeout(3500);
 p.on('pageerror',e=>{console.log(e.message);errors.push(e.message)});
 p.on('request',r=>{if(/^http/.test(r.url())&&(!r.url().startsWith('http://127.0.0.1:8767/')))errors.push(r.url())});
 await p.goto(base+'index.html');
 const f=p,c=s=>f.click(s),state=()=>f.evaluate(()=>JSON.parse(localStorage.getItem(Object.keys(localStorage).find(k=>k.endsWith('.certificates.v1')))||'[]'));
 const play=async(n,hint=false,misses=0)=>{
   if(hint)await c('#hint');
   for(let j=0;j<n;j++){
     const [a,b]=(await f.textContent('#question')).replaceAll('−','-').split('□').map(Number);
     assert.ok(Number.isFinite(a+b));
     const choose=first=>c('#choices button:'+(first?'first':'last')+'-child');
     if(j<misses)await choose(a>b);await choose(a<b);await c('#next');await choose(a>b);
     if(j<n-1)await c('#next');
   }
   await c('#end');await f.waitForSelector('#inqReport');
 };
 const show=async()=>{
   await f.fill('#certName','TEST Learner');await c('#certMake');
   await f.waitForFunction(()=>document.querySelector('#certImage').naturalWidth===2400||document.querySelector('#certStatus').textContent.length>18);
   assert.equal(await f.textContent('#certStatus'),'');
   assert.equal(await f.evaluate(()=>document.querySelector('#certImage').naturalHeight),1600);
   assert.ok(!(await f.evaluate(()=>JSON.stringify(localStorage))).includes('TEST Learner'));
   await c('#certClose');await f.waitForFunction(()=>document.querySelector('#certName').value==='');
 };
 await c('#preferences');await c('[data-lang=en]');await c('.lab-menu[open] button');
 
 await play(5);
 
 await c('#openCert');await show();await c('#inqReport button');
 const [r]=await state();assert.equal(r.tier,'GOLD');
 await c('#preferences');await c('[data-lang="zh-CN"]');await c('#history');await c('#records button');await show();
 assert.deepEqual((await state())[0],r);
 await c('.lab-menu[open] button');await c('#end');await play(5,true);await c('#openCert');await show();
 assert.equal((await state())[0].tier,'SILVER');
 await c('#inqReport button');await c('#end');await play(4);
 assert.equal((await state()).length,2);
 await c('#inqReport button');await c('#end');await play(10,false,1);await f.waitForSelector('#openCert');
 assert.equal((await state())[0].tier,'SILVER');
 await c('#inqReport button');await c('#end');await play(10,false,2);
 assert.equal((await state()).length,3);
 await c('#inqReport button');await c('#preferences');await c('[data-lang=ja]');await c('#history');
 p.once('dialog',d=>d.accept());await c('#records button:last-child');
 assert.equal((await state()).length,0);
 assert.deepEqual(errors,[]);console.log('PASS certificate');await p.close();
}
{
 const p=await browser.newPage({viewport:{width:320,height:568}});
 p.setDefaultTimeout(3000);
 const errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 const click=s=>p.locator(s).first().click();
 const check=async(lang,k)=>{
   const txt=await p.innerText('body');
   assert.doesNotMatch(txt,lang==='en'?/[ぁ-んァ-ヶ一-龥]/u:/[ぁ-んァ-ヶ]/u,k+' '+txt);
   assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),k);
 };
 // Expose the answer in the test response only.
 await p.route('**/advanced.html',async route=>{
   const response=await route.fetch();
   await route.fulfill({response,body:(await response.text()).replace('b.onclick=()=>answer(a,b);','b.dataset.test=String(a.text===q.answer.text);b.onclick=()=>answer(a,b);')});
 });
 for(const lang of ['en','zh-CN']){
   await p.goto(base+'index.html');
   await click('#preferences');await click('[data-lang="'+lang+'"]');await click('.lab-menu[open] button');
   for(let i=0;i<=10;i++){
     await click('#choose');await click('#s'+i);if(i!==10)await click('#hint');await check(lang,'stage '+i);
   }
   await p.goto(base+'advanced.html');await click('#high');await click('#toggleAll');
   for(const k of await p.locator('#topics input').evaluateAll(nodes=>nodes.map(n=>n.value))){
     const selector='#topics input[value="'+k+'"]';
     await click(selector);await click('#begin');await click('#hint');await check(lang,k);
     await click('[data-test=true]');await check(lang,k);await click('#settingsBack');await click(selector);
   }
   await click('#topics input[value=absEq]');await click('#begin');
   for(let i=0;i<5;i++){if(i)await click('#next');await click('[data-test=true]')}
   await click('#end');await click('#openCert');await click('#certClose');
   await p.goto(base+'explore.html');
   for(const k of ['transform','logic','meaning','reverse','integer','create','error','word']){
     await click('#choose');await click('[data-mode='+k+']');if(await p.isVisible('#hint'))await click('#hint');await check(lang,k);
   }
   for(let i=0;i<5;i++){
     if(i)await click('#next');
     const text=await p.innerText('.statement');
     const op=/At least|至少/.test(text)?'≧':/At most|不超过/.test(text)?'≦':/Less than|小于/.test(text)?'<':'>';
     await p.locator('[data-answer]').getByText(op,{exact:true}).first().click();
   }
   await click('#finish');await click('#openCert');await click('#certClose');
   console.log('PASS all topics and certificates',lang);
 }
 assert.deepEqual(errors,[]);await p.close();
}
}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
