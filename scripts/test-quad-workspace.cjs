'use strict';
const assert = require('node:assert/strict');
const {chromium} = require('playwright');
const {pathToFileURL} = require('node:url');
const path = require('node:path');
const url = pathToFileURL(path.resolve(__dirname, '../apps/quad-lab/index.html')).href;
const sizes = [[320,568],[375,667],[390,844],[844,390],[768,1024],[1024,768],[1366,768],[1920,1080]];

(async () => {
 const browser = await chromium.launch();
 const errors = [];
 try {
  const page = await browser.newPage({hasTouch:true});
  page.setDefaultTimeout(4000);
  page.on('pageerror', err => errors.push(err.message));
  const click = selector => page.locator(selector).click();
  const fit = async label => {
   await page.evaluate(async () => { await mathChain; });
   const r = await page.evaluate(() => {
    const a=document.querySelector('#game .actions').getBoundingClientRect();
    const eq=document.querySelector('#question mjx-container svg').getBoundingClientRect();
    const panel=document.querySelector('.desk-board').getBoundingClientRect();
    return {width:innerWidth,height:innerHeight,scrollY,overflow:document.documentElement.scrollWidth-innerWidth,
     bottom:a.bottom,eqVisible:eq.width>10&&eq.left>=panel.left-1&&eq.right<=panel.right+1,mathErrors:document.querySelectorAll('#game [data-mml-node=merror]').length};
   });
   assert.ok(r.scrollY===0 && r.overflow<=1 && r.bottom<=r.height+1 && r.eqVisible && !r.mathErrors,label+' '+JSON.stringify(r));
  };
  const guide = async () => {
   const idx = await page.evaluate(() => {
    const g=state.guide[state.guideAt];
    return g.choices.indexOf(g.correct);
   });
   await click('[data-guide="'+idx+'"]');
  };
  for(const [width,height] of sizes){
   await page.setViewportSize({width,height});
   await page.goto(url+'?stage=5&example=formula');
   await fit('Formula');
   const formula=page.locator('.fm-equation');
   assert.ok(await formula.isVisible());
   assert.equal(await formula.locator('[data-coef]').count(),5);
   for (const [k,raw] of [['a','2'],['b','−3'],['c','−1']]) {
    await click('[data-coef-slot="'+k+'"]');
    for (const v of raw) await click('[data-coef-key="'+v+'"]');
    await page.evaluate(()=>mathChain);
    assert.equal(await formula.locator('[data-coef="'+k+'"].fm-active').count(),k==='c'?1:2);
   }
   await click('#submit');
   await fit('Radicand');
   assert.equal(await page.locator('.fm-inner mjx-container').count(),1);
   assert.equal(await page.evaluate(()=>state.guide[state.guideAt].correct),'17');
   await guide();
   await fit('Input');
   assert.ok(await formula.isVisible());
   assert.deepEqual(await page.evaluate(()=>state.guideNotes.length),2);
   assert.equal(await formula.locator('[data-coef]').count(),2);
   assert.equal(await page.locator('[data-am="0"]').innerText(),'実数解なし');
   for(const k of ['3','±','2','√','5','分数','7'])await click('[data-pad="'+k+'"]');
   await fit('Fraction');
   const read=()=>page.evaluate(()=>[state.Q.q,state.index,state.guideAt,padRaw(state.pad[0]),state.answerMode]);
   const current=await read();
   await click('#focusHeader');
   await page.locator('#focusAppHeader').waitFor({state:'hidden'});
   assert.deepEqual(await read(),current);
   await click('#focusLevel');
   await click('[data-game-l="1"]');
   await click('#focusLevel');
   await page.locator('#deskDrawer').waitFor({state:'hidden'});
   assert.deepEqual(await read(),current);
   await click('#focusHeader');
   await click('#deskNotes');
   assert.ok(await page.locator('#deskSide').isVisible());
   await click('#deskNotes');
   assert.deepEqual(await read(),current);
   await click('#skip');
   assert.ok(await page.locator('#deskSide .step').count()>=3);
   await click('#next');
   assert.equal(await page.evaluate(()=>state.Q.l),1);
   assert.equal(await page.locator('#deskSide').isVisible(),false);
   console.log('Workspace',width,height,'OK');
  }
  // Measure the visible paths after typesetting, including their stroke caps.
  const checkLines = async (panel, selector) => {
   await page.evaluate(async()=>{await document.fonts.ready; await mathChain});
   const result = await page.locator(panel).evaluate((el,selector)=>{
    const boxes=Array.from(el.querySelectorAll(selector),e=>e.getBoundingClientRect());
    const [tl,tr,bl,br]=boxes;
    const mid=r=>r.y+r.height/2;
    const errors=[];
    for(const [i,path] of [...el.querySelectorAll(':scope > svg > path')].entries()){
     const point=d=>path.getPointAtLength(d).matrixTransform(path.getScreenCTM());
     const a=point(0), b=point(path.getTotalLength());
     const [left,right]=i?[bl,tr]:[tl,br];
     const gap=a.x-left.right;
     if(Math.abs(gap-(right.left-b.x))>1 || gap<5) errors.push('clearance');
     if(Math.abs(a.y-mid(left))>1 || Math.abs(b.y-mid(right))>1) errors.push('row centre');
    }
    if(el.querySelectorAll(':scope > svg > path').length!==2) errors.push('missing diagonals');
    if(el.querySelector('mjx-container path') && [...el.querySelectorAll('mjx-container path')]
      .some(p=>getComputedStyle(p).vectorEffect==='non-scaling-stroke')) errors.push('math stroke override');
    if(el.classList.contains('cross-board') && boxes.some(b=>b.width<44 || b.height<44))errors.push('small input');
    return errors;
   },selector);
   assert.deepEqual(result,[],panel+' '+JSON.stringify(page.viewportSize()));
  };
  for(const stage of [9,8]){
   await page.goto(url+'?stage='+stage+'&example=cross');
   assert.deepEqual(await page.evaluate(()=>{const {a,b,c}=state.Q.extra;return [a,b,c]}),[6,25,25]);
   for(const filled of [false,true]){
    if(filled){
     for(const k of ['2','次の枠','3','次の枠','5','次の枠','5'])await click('[data-cross-key="'+k+'"]');
     assert.equal(await page.locator('.cross-total.match').count(),3);
    }
    for(const [width,height] of [...sizes,[667,375]]){
     await page.setViewportSize({width,height});
     await checkLines('.cross-board','.cross-slot');
     await fit('Cross EX '+stage+' '+filled);
    }
   }
  }
  await page.goto(url);
  await click('[data-tool="book"]');
  await click('[data-book="5"]');
  await checkLines('.demo-cross',':scope > span');
  console.log('Cross diagrams OK');
  await page.setViewportSize({width:390,height:844});
  await page.goto(url+'?mode=practice&stage=1');
  await page.evaluate(()=>{
   state.level=1;
   const random = Math.random;
   try {Math.random=()=>0.999;start(1)} finally {Math.random=random}
   if(state.Q.ans.length)throw Error('No negative square in sample');
  });
  assert.equal(await page.locator('#deskWork').textContent(),'');
  for(const lang of ['ja','en','zh']){
   await click('#quadSettingsLabel');
   await page.selectOption('#quadLang',lang);
   for(const tone of ['#quadLight','#quadDark']){
    await click(tone);
    for(let i=0;i<2;i++){
     await click('#theme');
     await fit(lang+' '+tone+' '+i);
    }
   }
   await click('#quadSettingsLabel');
  }
  await click('#quadSettingsLabel');
  await page.selectOption('#quadLang','ja');
  await click('#quadSettingsLabel');
  await click('[data-am="0"]');
  await click('#submit');
  assert.equal(await page.evaluate(()=>quadPractice.snapshot().selfCorrect),1);
  assert.ok(await page.locator('#feedback [data-quad-tex]').evaluate(el=>decodeURIComponent(el.dataset.quadTex).includes('実数解なし')));
  const stored=()=>page.evaluate(()=>({...localStorage}));
  const before=await stored();
  await page.goto(url+'?teacher=1&stage=1');
  await click('#focusHeader');
  await click('#hint');
  await click('#skip');
  await click('#finish');
  assert.deepEqual(await stored(),before);
  assert.deepEqual(errors,[]);
  console.log('Themes, real roots and teaching mode OK');
 } finally {await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
