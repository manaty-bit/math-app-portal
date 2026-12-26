// Serve the repository root locally on port 8791. No external requests or real learner records.
'use strict';
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const url=process.env.ROOT_LAB_URL||'http://127.0.0.1:8791/apps/square-root-lab/';
const sizes=[[320,568],[375,667],[390,844],[844,390],[768,1024],[1024,768],[1366,768],[1920,1080]];
(async()=>{
 const browser=await chromium.launch();
 try{
  const p=await browser.newPage({viewport:{width:390,height:844}});
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  await p.route(/^https?:/,r=>{
   const u=new URL(r.request().url());
   if(u.origin!==new URL(url).origin||r.request().method()!=='GET'){
    errors.push(u.pathname);return r.abort();
   }
   return r.continue();
  });
  p.setDefaultTimeout(5000);
  await p.addInitScript(()=>{
   let seed=20261227;
   Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  });
  const click=s=>p.locator(s).click();
  const keys=async str=>{for(const k of str)await click('#rd-pad [data-key="'+k+'"]')};
  const submit=async str=>{await keys(str);await click('#rd-check')};
  const prefs=()=>p.evaluate(()=>JSON.stringify(localStorage));
  const expression=()=>p.locator('#rd-expression').innerHTML();
  const press=async n=>{for(let i=0;i<n;i++)await click('#rd-hint')};
  await p.goto(url);
  await click('#stageHome .rd-launch');
  assert.equal(await p.locator('#rd-expression msqrt').textContent(),'48');
  await submit('16');await submit('3');await submit('4');
  await keys('4r');
  await click('#rd-gear');
  for(const item of ['language','dark','fun'])await click('#rd-content [data-'+item+'="1"]');
  await click('#rd-close');
  assert.equal(await p.locator('#rd-answer msqrt').count(),1);
  await click('#rd-home');
  assert.deepEqual(await p.evaluate(()=>[language,skin,effects]),['en','dark','fun']);
  await click('#settings');await click('#teachStart');
  const frame=p.frameLocator('#teacherRoom iframe');
  await frame.locator('#stageHome').waitFor();
  assert.equal(await frame.locator('#challenge').isVisible(),false);
  assert.equal(await frame.locator('html').getAttribute('lang'),'ja');
  assert.equal(await frame.locator('html').getAttribute('data-skin'),'light');
  const stored=await prefs();
  await frame.locator('#settings').click();
  assert.equal(await frame.locator('#history').isVisible(),false);
  await frame.locator('button[data-language="zh-CN"]').click();
  await click('#teachRestart');
  await p.waitForFunction(()=>document.querySelector('iframe').contentDocument?.documentElement?.lang==='ja'&&document.querySelector('iframe').contentDocument?.querySelector('#stageHome:not([hidden])'));
  await click('#teachExit');
  assert.equal(await prefs(),stored);
  await click('#stageHome .rd-launch');
  await submit('3');
  assert.match(await p.innerText('#rd-meta'),/1 combo/);
  await click('#rd-next');
  await press(3);
  assert.match(await p.innerText('#rd-meta'),/1 combo/);
  await submit('0');
  assert.match(await p.innerText('#rd-meta'),/0 combo/);
  const failed=await expression();
  await click('#rd-stats');await click('#rd-review');
  assert.notEqual(await expression(),failed);
  assert.match(await p.innerText('#rd-meta'),/Review/);
  await click('#rd-pad [data-key="2"]');await click('#rd-home');
  await click('#challenge');await click('#beginTrial');
  await p.evaluate(()=>submit(q.answer));
  await click('#next');if(await p.isVisible('#quizMenu'))await click('#quizMenu');await click('#end');
  assert.equal(await p.locator('#openCert').count(),0);
  await click('#backHome');
  assert.deepEqual(await p.evaluate(()=>progress()),{});
  await click('#stageHome .rd-launch');
  assert.equal(await p.locator('#rd-answer mn').textContent(),'2');
  await click('#rd-stats');assert.match(await p.innerText('.rd-result'),/1 \/ 2/);
  await click('#rd-resume');
  await click('#rd-book');await click('#rd-lessons');await click('#lesson .rd-launch');
  assert.equal(await p.locator('#rd-answer mn').textContent(),'2');
  await click('#rd-gear');await click('#rd-content [data-language="0"]');await click('#rd-close');
  await p.goto(url+'#drill');await p.reload();
  await click('#rd-controls [data-mode="1"]');
  await submit('2r12');
  assert.match(await p.innerText('#rd-feedback'),/同じ値/);
  await p.keyboard.press('Delete');await p.keyboard.type('4r3');await p.keyboard.press('Enter');
  assert.match(await p.innerText('#rd-prompt'),/ヒント|ガイド/);
  await click('#rd-history');
  assert.match(await p.innerText('#rd-content'),/形式ガイド利用\s*1/);
  await click('#rd-resume');
  await click('#rd-menu');await click('#rd-side [data-topic="-1"]');
  await click('#rd-all');assert.equal(await p.isDisabled('#rd-begin'),true);
  await click('#rd-content input[value="10"]');await click('#rd-begin');
  await click('#rd-controls [data-mode="2"]');
  assert.equal(await p.locator('#rd-expression mfrac').count(),1);
  await click('#rd-skip');assert.match(await p.innerText('#rd-topic'),/混合計算/);
  await click('#rd-menu');await click('#rd-side [data-topic="5"]');
  await keys('6/r3');assert.equal(await p.locator('#rd-answer mfrac msqrt').count(),1);
  await p.keyboard.press('Delete');await p.keyboard.type('9999r9999/9999-9999r9999/9999+9999r9999/9999-9999r9999/9999');
  await p.setViewportSize({width:320,height:568});
  await p.waitForTimeout(100);
  assert.equal(await p.locator('#rd-answer mfrac').count(),4);
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),320);
  await p.keyboard.press('Delete');
  for(const [width,height] of [[390,844],[1366,768]]){
   await p.setViewportSize({width,height});
   for(const dark of [0,1]){
    await click('#rd-gear');await click('#rd-content [data-dark="'+dark+'"]');await click('#rd-close');
    await click('#rd-teach');
    await click('#lessonHost #lessonTools button:nth-of-type(2)');
    await p.locator('#lessonHost #paper').waitFor();
    assert.equal(await p.inputValue('#lessonHost #ground'),'スクショ');
    assert.equal(await p.getAttribute('#lessonHost #inks [aria-pressed=true]','data-pen'),dark?'4':'1');
    await p.mouse.move(120,180);await p.mouse.down();await p.mouse.move(170,210);await p.mouse.up();
    await click('#lessonHost #undoBtn');await click('#lessonHost #redoBtn');
    const [download]=await Promise.all([p.waitForEvent('download'),click('#lessonHost [data-command="8"]')]);
    assert.equal(await download.failure(),null);
    await click('#lessonHost #leaveTool');
    assert.equal(await p.isVisible('#rd-check'),true);
   }
  }
  const failures=[];
  for(const [width,height] of sizes){
   await p.setViewportSize({width,height});
   await p.reload();
   const issues=await p.evaluate(async()=>{
    const failures=[];
    await document.fonts.ready;
    const frame=()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
    const button=sel=>document.querySelector(sel).click();
    for(let k=0;k<12;k++){
     button('#rd-side [data-topic="'+k+'"]');
     for(let level=1;level<=3;level++){
      const l=document.getElementById('rd-level');l.value=level;l.dispatchEvent(new Event('change'));
      for(const phase of ['input','hint','solution']){
       if(phase==='hint')for(let j=0;j<3;j++)button('#rd-hint');
       if(phase==='solution')button('#rd-solution');
       await frame();
       const action=document.querySelector(phase==='solution'?'#rd-next':'#rd-check');
       const bad=[...document.querySelectorAll('#rd-board math,#rd-board button,#rd-top button')].find(e=>{
        const b=e.getBoundingClientRect();return b.width&&(b.left< -1||b.right>innerWidth+1);
       });
       if(document.documentElement.scrollWidth>innerWidth+1||!action?.offsetWidth||bad||document.querySelector('#rd .rl-math-render'))
        failures.push([k,level,phase,bad?.outerHTML.slice(0,80)]);
      }
     }
    }
    return failures;
   });
   if(issues.length)failures.push([width,issues]);
  }
  assert.deepEqual(failures,[]);
  assert.deepEqual(errors,[]);
  console.log('PASS ROOT LAB integration, isolated sessions, teacher tools, 8 viewports × 36 drills × 3 states');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
