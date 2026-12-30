// Phase 19: run locally on the exact branch SHA with a local HTTP server.
// node apps/pythagoras-lab/browser.mjs ; PYTHAGORAS_URL and QA_ARTIFACTS optional.
import assert from 'node:assert/strict';
import { chromium, webkit } from 'playwright';
import { mkdir,writeFile } from 'node:fs/promises';
import { join } from 'node:path';
const url=process.env.PYTHAGORAS_URL||'http://127.0.0.1:8767/apps/pythagoras-lab/';
const out=process.env.QA_ARTIFACTS||'/tmp/pythagoras-evidence';
await mkdir(out,{recursive:true});
const sizes=[[320,568],[375,667],[390,844],[844,390],[768,1024],[1024,768],[1366,768],[1920,1080]];
const stages=['E01','E02','E03','E04','J01','J02','J03','J04','H01','H02','H03','U01','U02','U03','X01','X02','X03'];
const report=[],failures=[];
const checkpoint=async complete=>writeFile(join(out,'results.json'),JSON.stringify({complete,report,failures},null,2));
await checkpoint(false);
const fail=(context,error)=>{const message=String(error?.message||error);failures.push({context,error:message});console.error('FAIL '+context+': '+message)};
const engines=[['Chromium',chromium],['WebKit',webkit]].filter(([name])=>!process.env.QA_ENGINE||name.toLowerCase()===process.env.QA_ENGINE.toLowerCase());
assert.ok(engines.length,'valid QA_ENGINE');
const selectedSizes=sizes.filter(([w,h])=>!process.env.QA_SIZE||process.env.QA_SIZE===w+'x'+h);assert.ok(selectedSizes.length,'valid QA_SIZE');
for(const [name,engine] of engines){
 let browser;
 try{browser=await engine.launch()}catch(e){fail(name+' launch',e);continue}
 try{for(const [width,height] of selectedSizes){
 const page=await browser.newPage({viewport:{width,height},reducedMotion:'reduce'});
 page.setDefaultTimeout(6000);page.setDefaultNavigationTimeout(12000);
 const errors=[],requests=[];page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>requests.push({url:r.url(),method:r.method(),resource:r.resourceType(),hasBody:!!r.postData()}));
 try{
 const openSettings=async()=>{await page.locator('#appSettings summary').click()};
 const chooseLocale=async value=>{await openSettings();await page.locator('#locale').selectOption(value);await page.locator('#appSettings:not([open])').waitFor({state:'attached'})};
 const changeTheme=async()=>{await openSettings();await page.locator('#theme').click()};
 await page.goto(url);
 await page.locator('#discovery .pd-explore').waitFor();
 assert.equal(await page.locator('.pd-tile').count(),3);
 await page.locator('.pd-answers button').filter({hasText:'49'}).click();
 assert.equal(await page.locator('.pd-again').count(),1);
 await page.locator('.pd-answers button').filter({hasText:'25'}).click();
 await page.locator('.pd-eq').waitFor();
 assert.equal(await page.locator('.pd-length msqrt').count(),1);
 await page.locator('.pd-practice').click();
 assert.ok(await page.locator('#practice [data-key="5"] math mn').count(),'math digits on keypad');
 if(width<=600||height<=500){
   const check=await page.locator('#practice [data-pr=check]').boundingBox();
   assert.ok(check&&check.y>=0&&check.y+check.height<=height+1,'check button fits phone');
 }
 await page.locator('#practice [data-key="5"]').click();
 await page.locator('#practice [data-pr=check]').click();
 await page.locator('#practice .pr-success').waitFor();
 await page.locator('#share').click();
 assert.equal(new URL(await page.locator('#shareURL').inputValue()).searchParams.get('mode'),'practice');
 assert.ok(await page.locator('#qr').isVisible(),'QR code is available');
 await page.keyboard.press('Escape');
 await page.locator('#lessonsTab').click();
 await page.locator('#position').waitFor();await page.evaluate(async()=>{await document.fonts.load('18px "Latin Modern Math"');await document.fonts.ready});
 const measure=async context=>{
  const m=await page.evaluate(()=>{
   const d=document.querySelector('#diagram'),b=d.getBoundingClientRect();
   return {viewport:innerWidth,documentWidth:document.documentElement.scrollWidth,diagramWidth:Math.round(b.width),diagramHeight:Math.round(b.height),pageHeight:document.documentElement.scrollHeight,navBottom:Math.round(document.querySelector('.bottom').getBoundingClientRect().bottom),motionBottom:document.querySelector('#motionControls').getClientRects().length?Math.round(document.querySelector('#motionControls').getBoundingClientRect().bottom):null,svgHeight:Math.round(d.querySelector('svg')?.getBoundingClientRect().height||0),dockInsideExplain:document.querySelector('.explain').contains(document.querySelector('#motionControls')),labelFailures:d.dataset.labelFailures||'',formulaOverflow:[...document.querySelectorAll('#reason .math-block')].filter(el=>el.scrollWidth>el.clientWidth+1||[...el.querySelectorAll('math')].some(m=>{const b=m.getBoundingClientRect(),r=el.getBoundingClientRect();return b.width>r.width+1||b.left<r.left-1||b.right>r.right+1})).map(el=>el.dataset.tex||el.textContent),intrinsicOverflow:[...document.querySelectorAll('main,header,main *,header *')].filter(el=>el.clientWidth>0&&el.scrollWidth>el.clientWidth+1&&!el.closest('svg')).slice(0,20).map(el=>({tag:el.tagName,id:el.id,cls:typeof el.className==='string'?el.className:'',w:el.clientWidth,scroll:el.scrollWidth})),overflowElements:[...document.querySelectorAll('main *,header *')].filter(el=>{const r=el.getBoundingClientRect();return r.width>0&&r.right>innerWidth+1&&getComputedStyle(el).position!=='absolute'&&!el.closest('svg')}).slice(0,12).map(el=>({tag:el.tagName,id:el.id,cls:typeof el.className==='string'?el.className:'',right:Math.round(el.getBoundingClientRect().right)})),fonts:document.fonts.check('16px "Latin Modern Math"'),loadedFonts:[...document.fonts].map(f=>({family:f.family,status:f.status})),lang:document.documentElement.lang};
  });
  report.push({name,width,height,context,...m});
  const banned=await page.locator('#reason math, #description math').allTextContents();assert.ok(banned.every(s=>!s.includes(String.fromCodePoint(0x2194))),'no double-headed comparison arrow');
  if(m.documentWidth>m.viewport+1)fail(context,'document horizontal overflow '+m.documentWidth+'/'+m.viewport+' '+JSON.stringify(m.overflowElements)+' intrinsic '+JSON.stringify(m.intrinsicOverflow));if(!m.loadedFonts.some(f=>f.family.replaceAll('"','')==='Latin Modern Math'&&f.status==='loaded'))fail(context,'local math font not loaded');
  if(!(m.diagramWidth>0&&m.diagramHeight>0))fail(context,'missing diagram');if(!m.dockInsideExplain)fail(context,'progress dock not in explanation panel');if(width>=1200&&height>=680&&context.includes('-H01 ')&&m.svgHeight<250)fail(context,'cosine diagram too small '+m.svgHeight);
  if(width>=1200&&height>=680){if(m.navBottom>height+1||m.motionBottom!==null&&m.motionBottom>height+1)fail(context,'school PC navigation below viewport: '+m.navBottom+'/'+m.motionBottom+'/'+height);if(m.svgHeight>0&&m.svgHeight<135)fail(context,'school PC diagram too small: '+m.svgHeight)}
  if(m.labelFailures)fail(context,'label placement: '+m.labelFailures);
  if(m.formulaOverflow.length)fail(context,'math overflow: '+m.formulaOverflow.join(' / '));
 };
 for(const locale of ['ja','en']){
 await chooseLocale(locale);await page.locator('#home').click();await page.locator('#lessonsTab').click();
 for(const [i,id] of stages.entries()){
 const prefix=[name,width+'x'+height,locale,id].join('-');console.log('CHECK '+prefix);
 try{
 assert.ok((await page.locator('#stageId').innerText()).endsWith(id));assert.equal(await page.locator('#diagramPlaceholder').isVisible(),false);assert.equal(await page.locator('#position').innerText(),(i+1)+' / '+stages.length);
 await measure(prefix+' initial');
 if(id==='E01'){
   assert.ok(await page.locator('#casePicker math mn').count(),'typeset example');
   await page.locator('#casePicker').click();
   await page.locator('#exampleList button[aria-pressed=true] math').first().waitFor();
   await page.locator('#exampleList button[aria-pressed=true]').click();
   if(width<=600&&height>width){
     await page.locator('#readMode').click();
     assert.equal(await page.locator('#diagram').isVisible(),false);
     await page.locator('#readMode').click();
     assert.ok(await page.locator('#diagram').isVisible());
   }
 }
 if(id==='E02'||id==='J02'){
   assert.equal(await page.locator('#sideControls output math mn').count(),2,'typeset slider values');
 }
 if(id==='H01')assert.ok(await page.locator('#anglePresets button math mn').count(),'typeset angles');
 if((width<=600||height<=500)&&await page.locator('#motionControls').isVisible()){
   const [scroll,bar,next]=await Promise.all(['#explainScroll','#progressDock','#motionNext'].map(s=>page.locator(s).boundingBox()));
   assert.ok(scroll.height>0&&scroll.y+scroll.height<=bar.y+1,'explanation above controls');
   assert.ok(next.y>=0&&next.y+next.height<=height+1&&next.height>=43,'next step fits phone');
 }

 await changeTheme();await measure(prefix+' theme');
 await page.locator('#present').click();await measure(prefix+' presentation');if(await page.locator('#flip').isVisible()){await page.locator('#flip').click();await measure(prefix+' swapped')}else{assert.ok(width<=600&&height>width,'swap unexpectedly hidden');report.push({name,width,height,context:prefix+' swapped',notApplicable:'portrait single-column layout'})}await page.keyboard.press('Escape');
 assert.equal(await page.locator('body').evaluate(el=>el.classList.contains('presentation')),false);
 if(await page.locator('#motionControls').isVisible()){
   let visits=0;while(visits++<20){
     const options=page.locator('#reason .prediction-options button');
     if(await options.count()&&await page.locator('#motionNext').isDisabled()){assert.ok(await page.locator('#predictionCue').isVisible(),'prediction prompt visible');await page.locator('#predictionJump').click();assert.ok(await options.first().evaluate(el=>el===document.activeElement),'focus guided to prediction');await options.last().click();assert.equal(await page.locator('#motionNext').isDisabled(),false);assert.equal(await page.locator('#predictionCue').isVisible(),false)}
     if(await page.locator('#motionNext').isDisabled())break;
     await page.locator('#motionNext').click();await measure(prefix+' '+(await page.locator('#stepStatus').innerText()));
   }
   assert.ok(visits<20,'progress ended');
   if(id==='E01'||id==='E02'){
     const tex=await page.locator('#reason .math-block').evaluateAll(xs=>xs.map(x=>x.dataset.tex));
     assert.ok(tex.includes('c^2=(a+b)^2-4\\times\\frac{ab}{2}'),'general left area');
     assert.ok(tex.includes('a^2+b^2=(a+b)^2-4\\times\\frac{ab}{2}'),'general right area');
     assert.ok(tex.includes('a^2+b^2=c^2'),'general conclusion');
     if(id==='E02'){
       await page.locator('#motionPrev').click();
       const sample=await page.locator('#reason .math-block').evaluateAll(xs=>xs.map(x=>x.dataset.tex));
       assert.ok(sample.includes('3^2+4^2=25'),'numerical example before general proof');
       await page.locator('#motionNext').click();
     }
   }
   if(id==='E04')assert.equal(await page.locator('#reason details').getAttribute('open'),'','general algebra visible by default');
   if(id==='H01'){const tex=await page.locator('#reason .math-block').evaluateAll(xs=>xs.map(x=>x.dataset.tex));assert.ok(tex.includes('c^2=(b-a\\cos C)^2+(a\\sin C)^2'),'cosine law general derivation');}
   if(id==='X03'){const norms=page.locator('.norm-choices button');assert.equal(await norms.count(),3);await norms.nth(1).click();assert.equal(await norms.nth(1).getAttribute('aria-pressed'),'true');await measure(prefix+' L1 norm');await norms.nth(2).click();assert.equal(await norms.nth(2).getAttribute('aria-pressed'),'true');await measure(prefix+' max norm');await changeTheme();assert.equal(await norms.nth(2).getAttribute('aria-pressed'),'true');await norms.first().click();}
   if(id==='U01'||id==='U02'||id==='U03'){
     const range=id==='U01'?page.locator('.u01-n input'):id==='U02'?page.locator('.u02-controls input').nth(1):page.locator('.u03-range input');
     if(id==='U03'){for(let j=0;j<3;j++)await page.locator('#motionPrev').click()}
     assert.equal(await range.isVisible(),true);
     const before=await range.evaluate(el=>({value:el.value,min:el.min,max:el.max}));
     const chosen=before.value!==before.min?before.min:before.max;
     await range.evaluate((el,v)=>{el.value=v;el.dispatchEvent(new Event('input',{bubbles:true}))},chosen);
     await changeTheme();assert.equal(await range.inputValue(),chosen,'exploration persists on theme switch');
     await chooseLocale(locale==='ja'?'en':'ja');assert.equal(await range.inputValue(),chosen,'exploration persists on locale switch');
     await chooseLocale(locale);await measure(prefix+' exploration state');
   }
   await page.screenshot({path:join(out,prefix+'-end.png'),fullPage:true});
   await page.locator('#motionPrev').click();await page.locator('#motionReset').click();// HTMLProgressElement.value is the canonical state.
   assert.equal(await page.locator('#motionProgress').evaluate(e=>e.value),0);
 }else if(id==='E03'){
   await page.locator('.e03-bar button').first().click();
   for(let j=0;j<5;j++){const pieces=page.locator('.e03-selects .e03-buttons').first().locator('button');await pieces.nth(j).click();const slots=page.locator('.e03-selects .e03-buttons').last().locator('button');await slots.nth(j).click();await page.locator('#stepStatus').filter({hasText:'PIECES '+(j+1)+' / 5'}).waitFor()}
   assert.equal(await page.locator('#stepStatus').innerText(),'PIECES 5 / 5');assert.equal(await page.locator('#reason h3').count(),1,'general dissection proof');await measure(prefix+' puzzle');await page.screenshot({path:join(out,prefix+'-end.png'),fullPage:true});
 }else if(id==='X01'){
   const search=page.locator('[data-research="search"]');for(let j=0;j<10&&await search.isEnabled();j++)await search.click();assert.equal(await page.locator('.research-goal').getAttribute('data-reached'),'true');await page.locator('[data-research="undo"]').click();await measure(prefix+' undo');
 }else if(id==='X02'){
   await page.locator('[data-research="answer0"]').click();assert.equal(await page.locator('[data-research="retry"]').isEnabled(),true);await page.locator('[data-research="retry"]').click();await page.locator('[data-research="next"]').click();await measure(prefix+' next quiz');
 }
 }catch(e){fail(prefix,e);try{await page.screenshot({path:join(out,prefix+'-failed.png'),fullPage:true,timeout:10000})}catch(screenshotError){fail(prefix+' screenshot',screenshotError)}}finally{await checkpoint(false)}
 if(i<stages.length-1)await page.locator('#next').click();
 }
 }
 const unexpected=requests.filter(r=>new URL(r.url).origin!==new URL(url).origin||r.method!=='GET'||r.hasBody||['fetch','xhr','websocket'].includes(r.resource));
 const storage=await page.evaluate(()=>({local:localStorage.length,session:sessionStorage.length}));
 if(unexpected.length)fail(name+' '+width,'unexpected requests: '+JSON.stringify(unexpected));if(storage.local||storage.session)fail(name+' '+width,'unexpected storage: '+JSON.stringify(storage));if(errors.length)fail(name+' '+width,'page errors: '+errors.join(' / '));
 report.push({name,width,height,requests,storage,errors});
 }catch(e){fail(name+' '+width+'x'+height,e)}finally{await page.close()}
 }}finally{await browser.close()}
}
await checkpoint(true);
console.log(JSON.stringify({measurements:report.length,failures:failures.length,output:out}));
if(failures.length)process.exitCode=1;