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

}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
