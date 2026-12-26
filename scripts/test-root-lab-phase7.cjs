// Run with Node and Playwright installed. No server or network required.
const assert=require("node:assert/strict");
const {pathToFileURL}=require("node:url");
const {chromium}=require("playwright");
const url=pathToFileURL(require.resolve("../apps/square-root-lab/index.html")).href;
(async()=>{
 const browser=await chromium.launch();
 try{
  const p=await browser.newPage({viewport:{width:375,height:667},hasTouch:true});
  p.setDefaultTimeout(2000);
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  await p.goto(url);
  const click=s=>p.locator(s).click();
  const keys=async(...ks)=>{for(const k of ks)await click('[data-key="'+k+'"]')};
  const check=async(ok=true)=>{
   await click('#submit');
   assert.equal(await p.isEnabled('#next'),ok);
  };
  await click('#homeInput');
  await keys('2','√','3');await check();
  await click('#next');await click('#signPractice');
  await keys('3');await check(false);await keys('±');await check();
  await click('#next');await keys('±','3');await check(false);await keys('±');await check();
  await click('#next');await keys('±','√','3');await check();
  await click('#next');await keys('±','0');await check(false);await keys('±');await check();
  assert.equal(await p.evaluate(()=>practice.snapshot().problems),0);
  await click('#quizMenu');await p.selectOption('#kind','sum');
  await keys('2','√','3','−','√','5','＋','4');
  assert.deepEqual(await p.evaluate(()=>availableSlots().map(id=>$(id).value)),['2','3','−','5','4','']);
  await click('#removeTerm');
  assert.equal(await p.locator('#sumRows input').count(),4);
  await p.evaluate(()=>{inputIndex=8;startStage('input','normal')});
  await keys('−','2','√','5','分数','3');await check();
  await p.evaluate(()=>{startStage('simplify','normal');q={kind:'simplify',left:{k:1,n:72},answer:[6,2,1]};$('question').innerHTML=math(question(q));});
  await keys('√','7','2');await check(false);
  assert.match(await p.innerText('#feedback'),/同じ値/);
  assert.equal(await p.isVisible('#pairs'),false);
  await click('#skip');
  assert.equal(await p.isVisible('#pairs'),true);
  await click('#pairNext');await click('#pairNext');
  assert.equal(await p.isDisabled('#pairNext'),true);
  assert.equal(await p.locator('#pairMath').textContent(),'72=62');
  assert.equal(await p.locator('#pairMath .rl-root').last().textContent(),'2');
  await click('#pairPrev');await click('#next');
  assert.equal(await p.isVisible('#pairs'),false);
  for(const [width,height] of [[320,568],[375,667],[390,844],[844,390],[1366,768]]){
   await p.setViewportSize({width,height});
   for(const k of ['input','simplify','compare','add','subtract','multiply','rationalize','divide','sum']){
    const result=await p.evaluate(k=>{
     startStage(k,'normal');
     if(k==='rationalize')setFraction(true);
     if(k==='sum')addSumRow();
     fitMath();
     const b=$(k==='compare'?'compare':'submit').getBoundingClientRect();
     return [document.documentElement.scrollWidth,Math.ceil(b.bottom+scrollY),b.height];
    },k);
    assert.ok(result[0]<=width&&result[1]<=height&&result[2]>0,JSON.stringify({width,height,k,result}));
   }
  }
  assert.deepEqual(errors,[]);
  await p.close();
  console.log('ROOT LAB browser checks passed',url);
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
