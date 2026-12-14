'use strict';
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const {pathToFileURL}=require('node:url');
const path=require('node:path');

(async()=>{
 const browser=await chromium.launch();
 try{
 for(const [width,height] of [[390,844],[844,390],[1366,768]]){
  const page=await browser.newPage({viewport:{width,height},hasTouch:width<1000,isMobile:width<1000});
  const errors=[],external=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('request',r=>{if(/^https?:/.test(r.url()))external.push(r.url())});
  await page.addInitScript(()=>{
   localStorage.setItem('manaty-tashihiki-v1',JSON.stringify({records:{'direct:add:p0:5':5},sound:false}));
   let seed=8;Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/2**32);
  });
  await page.goto(pathToFileURL(path.resolve(__dirname,'../apps/tashihiki-dash/index.html')).href);
  const click=selector=>width<1000?page.locator(selector).tap():page.locator(selector).click();
  const assertFit=async()=>assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  const query=()=>page.evaluate(()=>state.practice.snapshot());
  const enter=async n=>{for(const d of String(n))await click('[data-digit="'+d+'"]');await click('#check')};
  assert.ok(await page.evaluate(()=>Object.values(POOLS).flat().every(q=>q.sign==='+'?q.c-q.a===q.b:q.a-q.c===q.b)));
  await click('[data-mode="direct"]');
  await click('[data-length="5"]');
  assert.equal(await page.locator('#stages [data-stage=p0] .best').textContent(),'★5');
  await click('#start');
  assert.ok(await page.locator('#check').isDisabled());
  await enter(await page.evaluate(()=>state.q.a+state.q.b));
  assert.equal((await query()).combo,1);
  await click('#next');
  await click('#directHint');
  assert.equal((await query()).combo,1);
  await click('[data-move="1"]');
  await click('[data-undo="1"]');
  assert.equal((await query()).problems,1);
  const operand=await page.evaluate(()=>state.q.b);
  for(let j=0;j<operand;j++)await click('[data-move="1"]');
  await enter(await page.evaluate(()=>state.q.a+state.q.b));
  assert.equal((await query()).hintCorrect,1);
  assert.equal((await query()).combo,1);
  await click('#next');
  await enter(0);
  assert.equal((await query()).combo,0);
  await enter(await page.evaluate(()=>state.q.a+state.q.b));
  assert.equal((await query()).retryCorrect,1);
  await page.locator('#check').evaluate(el=>el.onclick());
  assert.equal((await query()).problems,3);
  for(let j=0;j<2;j++){
   await click('#next');
   await enter(await page.evaluate(()=>state.q.a+state.q.b));
  }
  await click('#next');
  assert.equal(await page.locator('#score1').textContent(),'5/5');
  assert.equal(await page.locator('#score2').textContent(),'3/5');
  assert.match(await page.locator('#practiceDetails').textContent(),/100%.*60%/);
  assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('manaty-tashihiki-v1')).records['direct:add:p0:5']),5);
  await assertFit();
  await click('#again');
  assert.equal((await query()).problems,0);
  await click('#back');
  assert.equal((await query()).unfinished,1);
  await click('[data-mode="counter"]');
  await click('[data-op="sub"]');
  await click('#start');
  const subtraction=await page.evaluate(()=>({a:state.q.a,b:state.q.b}));
  for(let j=0;j<subtraction.b;j++)await click('[data-move="1"]');
  assert.equal((await query()).problems,0);
  await enter(subtraction.a-subtraction.b);
  assert.equal((await query()).selfCorrect,1);
  await assertFit();
  assert.deepEqual(errors,[]);
  assert.deepEqual(external,[]);
  await page.close();
  console.log('TASHIHIKI PASS',width,height);
 }
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
