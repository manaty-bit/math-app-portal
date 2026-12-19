'use strict';
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const {pathToFileURL}=require('node:url');
const path=require('node:path');
const fs=require('node:fs');
const url=pathToFileURL(path.resolve(__dirname,'../apps/quad-lab/index.html')).href;

(async()=>{
 const browser=await chromium.launch();
 try{
 for(const [width,height] of [[320,568],[390,844],[844,390],[1366,768]]){
  const page=await browser.newPage({viewport:{width,height},acceptDownloads:true});
  const errors=[],external=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('request',r=>{if(/^https?:/.test(r.url()))external.push(r.url())});
  await page.goto(url);
  const unitTests=await page.evaluate(()=>{
   let checked=0;
   for(let l=0;l<3;l++)for(const stage of [1,2,4,5,6,7,8]){
    for(let k=0;k<120;k++){
     const data=equation(stage,l),{a,b,c}=data.extra;
     if(!(a&&Number.isFinite(b)&&Number.isFinite(c)))throw Error('quadratic coefficients');
     const discriminant=b*b-4*a*c;
     if(data.ans.length!==(discriminant<0?0:discriminant===0?1:2))throw Error('root count');
     for(const root of data.ans){
      const x=value(root);
      if(Math.abs(a*x*x+b*x+c)>1e-7)throw Error('not a root');
     }
     checked++;
    }
   }
   return {
    checked,
    unordered:setkey(parseValues(['7','-1']))===setkey(roots(1,-6,-7)),
    symmetric:setkey(parseValues(['±√8']))===setkey(roots(1,0,-8)),
    rational:setkey(parseValues(['-4/6','1/2']))===setkey(roots(6,1,-2)),
    double:roots(1,-4,4).length===1,
    none:roots(1,0,4).length===0
   };
  });
  assert.deepEqual(unitTests,{checked:2520,unordered:true,symmetric:true,rational:true,double:true,none:true});
  const old=await page.evaluate(()=>{
   const original=JSON.stringify([{day:dayKey(),stage:1,mode:'practice',l:0,n:4,c:3,u:3,first:3,best:3}]);
   localStorage.setItem(RECORD_KEY,original);return original;
  });
  const click=async selector=>{if(['#home','#theme'].includes(selector)){await page.locator('#quadSettingsLabel').click();await page.locator(selector).click();await page.locator('#quadSettingsLabel').click()}else await page.locator(selector).click()};
  const snapshot=()=>page.evaluate(()=>quadPractice.snapshot());
  const isFit=()=>page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1);
  await click('[data-session=practice]');
  await click('#stages [data-stage="1"]');
  await page.evaluate(()=>{
   state.Q.q='(x-3)^2=16';state.Q.ans=roots(1,-6,-7);
   $('question').innerHTML=T(state.Q.q);typeset();
  });
  await click('#submit');
  assert.equal((await snapshot()).problems,0);
  await click('[data-am="1"]');
  await click('[data-pad="7"]');
  await click('#submit');
  assert.equal((await snapshot()).incorrect,1);
  assert.equal((await snapshot()).selfCorrect,0);
  await click('[data-am="2"]');
  await click('[data-pad="次の枠"]');
  await click('[data-pad="−"]');
  await click('[data-pad="1"]');
  await click('#submit');
  assert.equal((await snapshot()).retryCorrect,1);
  assert.equal((await snapshot()).combo,0);
  await page.evaluate(()=>submit());
  assert.equal((await snapshot()).problems,1);
  await click('#next');
  await page.evaluate(()=>{
   state.Q.q='x^2=8';state.Q.ans=roots(1,0,-8);
   $('question').innerHTML=T(state.Q.q);typeset();
  });
  await click('[data-am="1"]');
  assert.equal(await page.locator('[data-coef],.pad-forms').count(),0);
  if(width===390)await page.setViewportSize({width,height:660});
  const enter=async keys=>{
   for(const k of keys)await click('[data-pad="'+k+'"]');
   if(width===390){
    const rect=await page.locator('#submit').boundingBox();
    console.log('Phone submit bottom',rect.y+rect.height);
    assert.ok(rect.y+rect.height<=660 && await page.evaluate(()=>scrollY===0));
   }
   return page.evaluate(()=>inputAnswer().map(key).sort());
  };
  assert.deepEqual(await enter(['2','√','3']),['0,2,3,1']);
  assert.deepEqual(await enter(['クリア','3','±','2','√','5','分数','7']),['3,-2,5,7','3,2,5,7']);
  assert.deepEqual(await enter(['クリア','分数','−','2','+','√','3','次の枠','5']),['-2,1,3,5']);
  if(width===390)await page.setViewportSize({width,height});
  await click('[data-pad="クリア"]');
  await click('[data-pad="√"]');
  await click('[data-pad="±"]');
  await click('[data-pad="8"]');
  await click('#submit');
  assert.equal((await snapshot()).selfCorrect,1);
  assert.equal((await snapshot()).combo,1);
  await click('#next');
  await click('#hint');
  assert.equal((await snapshot()).combo,1);
  await click('#skip');
  const revealed=await snapshot();
  assert.equal(revealed.answersViewed,1);
  assert.equal(revealed.combo,1);
  assert.equal(revealed.problems,3);
  await page.evaluate(()=>submit());
  assert.equal((await snapshot()).problems,3);
  assert.ok(await isFit());
  await click('#finish');
  assert.match(await page.locator('#resultStats').textContent(),/67%/);
  assert.match(await page.locator('#stepResults').textContent(),/再挑戦正解 1.*解答閲覧 1/);
  const [png]=await Promise.all([page.waitForEvent('download'),click('#saveResult')]);
  assert.equal(png.suggestedFilename(),'quad-lab-result.png');
  assert.equal(await page.evaluate(()=>localStorage.getItem(RECORD_KEY)),old);
  assert.equal(await page.evaluate(()=>readRecord(PRACTICE_RECORD_KEY).reduce((s,r)=>s+r.n,0)),3);
  await click('#retry');
  assert.equal((await snapshot()).problems,0);
  await click('#home');
  await click('#backMenu');
  await click('#stages [data-stage="9"]');
  assert.ok(await page.locator('.cross-total').first().evaluate(x=>parseFloat(getComputedStyle(x).borderTopWidth)>0));
  for(const expected of [2,1,3,0]){
   await click('[data-cross-key="次の枠"]');
   assert.equal(await page.locator('.cross-slot.active').getAttribute('data-cross'),String(expected));
  }
  await click('#submit');
  assert.equal((await snapshot()).problems,0);
  await page.evaluate(()=>{
   const {m,p,u,t}=state.Q.extra;
   state.cross=[m,p,u,t].map(String);renderCross();
  });
  await click('#submit');
  assert.equal((await snapshot()).selfCorrect,1);
  assert.ok(await isFit());
  await click('#home');
  await click('#backMenu');
  await click('#stages [data-stage="rapid"]');
  const solveChoice=()=>page.evaluate(()=>{
   const correct=state.choices.findIndex(choice=>answerKey(choice,state.Q.kind)===answerKey(state.Q.ans,state.Q.kind));
   document.querySelector('[data-choice="'+correct+'"]').click();
  });
  await solveChoice();
  assert.equal((await snapshot()).combo,1);
  await click('#next');
  await click('#hint');
  await solveChoice();
  assert.equal((await snapshot()).hintCorrect,1);
  assert.equal((await snapshot()).combo,1);
  assert.ok(await isFit());
  assert.equal(await page.locator('#theme').textContent(),'SIMPLE');
  await click('#theme');
  assert.equal(await page.locator('#theme').textContent(),'FUN');
  await click('#theme');
  assert.equal(await page.locator('#theme').textContent(),'SIMPLE');
  assert.deepEqual(errors,[]);
  assert.deepEqual(external,[]);
  if(process.env.QA_ARTIFACTS){
   fs.mkdirSync(process.env.QA_ARTIFACTS,{recursive:true});
   await page.screenshot({path:path.join(process.env.QA_ARTIFACTS,'quad-'+width+'-cross.png'),fullPage:true});
  }
  console.log('QUAD PASS',width,height,unitTests.checked);
  await page.close();
 }
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
