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
const stages=['E01','E02','E03','E04','J01','J02','J03','J04','H01','H02','H03','U01','U02','U03','X01','X02'];
const report=[],failures=[];
const fail=(context,error)=>failures.push({context,error:String(error?.message||error)});
const engines=[['Chromium',chromium],['WebKit',webkit]].filter(([name])=>!process.env.QA_ENGINE||name.toLowerCase()===process.env.QA_ENGINE.toLowerCase());
assert.ok(engines.length,'valid QA_ENGINE');
const selectedSizes=sizes.filter(([w,h])=>!process.env.QA_SIZE||process.env.QA_SIZE===w+'x'+h);assert.ok(selectedSizes.length,'valid QA_SIZE');
for(const [name,engine] of engines){
 let browser;
 try{browser=await engine.launch()}catch(e){fail(name+' launch',e);continue}
 try{for(const [width,height] of selectedSizes){
 const page=await browser.newPage({viewport:{width,height},reducedMotion:'reduce'});
 const errors=[],requests=[];page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>requests.push({url:r.url(),method:r.method(),resource:r.resourceType(),hasBody:!!r.postData()}));
 try{
 await page.goto(url);await page.locator('#museum').waitFor();await page.evaluate(()=>document.fonts.ready);assert.equal(await page.locator('[data-open-lesson]').count(),16);await page.locator('#museumQuery').fill('Perigal');assert.equal(await page.locator('[data-open-lesson]').count(),1);await page.locator('#museumQuery').fill('');await page.locator('#openCompare').click();await page.locator('#compare').waitFor();assert.equal(await page.locator('[data-compare-panel]').count(),2);await page.locator('#compare-a').fill('5');assert.equal(await page.locator('#compare-a').inputValue(),'5');await page.locator('#compare-right').selectOption('J03');await page.locator('#compareBoth').click();await page.locator('#compareSwap').click();assert.equal(await page.locator('#compare-left').inputValue(),'J03');assert.equal(await page.locator('#compare-a').inputValue(),'5');await page.locator('#compareBack').click();await page.locator('[data-open-lesson="E01"]').click();await page.locator('#position').waitFor();
 const measure=async context=>{
  const m=await page.evaluate(()=>{
   const d=document.querySelector('#diagram'),b=d.getBoundingClientRect();
   return {viewport:innerWidth,documentWidth:document.documentElement.scrollWidth,diagramWidth:Math.round(b.width),diagramHeight:Math.round(b.height),labelFailures:d.dataset.labelFailures||'',formulaOverflow:[...document.querySelectorAll('#reason .math-block')].filter(el=>el.scrollWidth>el.clientWidth+1).map(el=>el.dataset.tex||el.textContent),fonts:document.fonts.check('16px "Latin Modern Math"'),loadedFonts:[...document.fonts].map(f=>({family:f.family,status:f.status})),lang:document.documentElement.lang};
  });
  report.push({name,width,height,context,...m});
  if(m.documentWidth>m.viewport+1)fail(context,'document horizontal overflow');
  if(!(m.diagramWidth>0&&m.diagramHeight>0))fail(context,'missing diagram');
  if(m.labelFailures)fail(context,'label placement: '+m.labelFailures);
  if(m.formulaOverflow.length)fail(context,'math overflow: '+m.formulaOverflow.join(' / '));
 };
 for(const locale of ['ja','en']){
 await page.locator('#locale').selectOption(locale);await page.locator('#home').click();await page.locator('[data-open-lesson="E01"]').click();
 for(const [i,id] of stages.entries()){
 const prefix=[name,width+'x'+height,locale,id].join('-');
 try{
 assert.ok((await page.locator('#stageId').innerText()).endsWith(id));assert.equal(await page.locator('#diagramPlaceholder').isVisible(),false);assert.equal(await page.locator('#position').innerText(),(i+1)+' / 16');
 await measure(prefix+' initial');
 await page.locator('#theme').click();await measure(prefix+' theme');
 await page.locator('#present').click();await measure(prefix+' presentation');await page.locator('#flip').click();await measure(prefix+' swapped');await page.keyboard.press('Escape');
 assert.equal(await page.locator('body').evaluate(el=>el.classList.contains('presentation')),false);
 if(await page.locator('#motionControls').isVisible()){
   let visits=0;while(visits++<20){
     const options=page.locator('#reason .prediction-options button');
     if(await options.count()&&await page.locator('#motionNext').isDisabled()){await options.last().click();assert.equal(await page.locator('#motionNext').isDisabled(),false)}
     if(await page.locator('#motionNext').isDisabled())break;
     await page.locator('#motionNext').click();await measure(prefix+' '+(await page.locator('#stepStatus').innerText()));
   }
   assert.ok(visits<20,'progress ended');
   await page.screenshot({path:join(out,prefix+'-end.png'),fullPage:true});
   await page.locator('#motionPrev').click();await page.locator('#motionReset').click();// HTMLProgressElement.value is the canonical state.
   assert.equal(await page.locator('#motionProgress').evaluate(e=>e.value),0);
 }else if(id==='E03'){
   await page.locator('.e03-bar button').first().click();
   for(let j=0;j<5;j++){const pieces=page.locator('.e03-selects .e03-buttons').first().locator('button');await pieces.nth(j).click();const slots=page.locator('.e03-selects .e03-buttons').last().locator('button');await slots.nth(j).click();await page.waitForTimeout(650)}
   await measure(prefix+' puzzle');await page.screenshot({path:join(out,prefix+'-end.png'),fullPage:true});
 }else if(id==='X01'){
   const search=page.locator('[data-research="search"]');for(let j=0;j<10&&await search.isEnabled();j++)await search.click();assert.equal(await page.locator('.research-goal').getAttribute('data-reached'),'true');await page.locator('[data-research="undo"]').click();await measure(prefix+' undo');
 }else if(id==='X02'){
   await page.locator('[data-research="answer0"]').click();assert.equal(await page.locator('[data-research="retry"]').isEnabled(),true);await page.locator('[data-research="retry"]').click();await page.locator('[data-research="next"]').click();await measure(prefix+' next quiz');
 }
 }catch(e){fail(prefix,e)}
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
await writeFile(join(out,'results.json'),JSON.stringify({report,failures},null,2));
console.log(JSON.stringify({measurements:report.length,failures:failures.length,output:out}));
if(failures.length)process.exitCode=1;