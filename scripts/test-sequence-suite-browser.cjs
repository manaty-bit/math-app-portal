const assert=require('node:assert/strict');const {chromium}=require('playwright');
module.exports=async function(){const browser=await chromium.launch();try{
for(const [id,count] of [['sequence-lab',21],['recursion-lab',22],['probability-flow',16],['induction-lab',16]])for(const width of [390,820,844,1366]){
const page=await browser.newPage({viewport:{width,height:width===390?844:width===844?390:768}});const errors=[],requests=[];page.on('pageerror',e=>errors.push(e.message));
page.on('request',r=>{if(new URL(r.url()).origin!=='http://127.0.0.1:8767')requests.push(r.url())});
await page.goto('http://127.0.0.1:8767/apps/'+id+'/');await page.locator('#choices button').first().waitFor();
const fit=async()=>assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),id+' overflow '+width);
assert.equal(await page.locator('#stages button').count(),count);assert.equal(await page.locator('#choices button').count(),4);
assert.ok(await page.locator('header img').evaluate(e=>e.complete&&e.naturalWidth>0));
assert.ok(await page.evaluate(async()=>{const f=await document.fonts.load('16px "ML Latin Modern Math"');return f.length>0&&f[0].status==='loaded'}));
assert.ok(await page.locator('#scopebox').isHidden());await fit();
await page.locator('#choices button[data-correct=true]').click();assert.equal(await page.locator('#accuracy').textContent(),'100%');assert.equal(await page.locator('#combo').textContent(),'1');assert.equal(await page.locator('#choices .good').count(),1);
await page.locator('#next').click();await page.locator('#direct').check();if(await page.locator('#practiceEnd').count()){
 const button=id=>page.locator('#'+id);
 if(await button('numericBox').isVisible()){
  await button('numericSubmit').click();
  assert.match(await button('inputError').textContent(),/有効な数/);
  assert.equal(await button('combo').textContent(),'1');
  await page.locator('#keypad button[data-key="0"]').click();
  assert.equal(await button('numericInput').inputValue(),'0');
 }
 await button('direct').uncheck();
 await button('hint').click();assert.ok(await button('hintdialog').isVisible());
 await button('closehint').click();
 assert.equal(await button('combo').textContent(),'1');
 await page.locator('#choices button[data-correct=true]').click();
 assert.equal(await button('combo').textContent(),'1');
 assert.equal(await button('accuracy').textContent(),'50%');
 const history=await page.evaluate(id=>JSON.parse(localStorage.getItem(id+'-practice-v1')),id);
 assert.equal(history[0].needsReview,undefined);
 assert.equal(await button('best').textContent(),'1');
 await button('next').click();
 await page.locator('#choices button[data-correct=false]').first().click();
 assert.equal(await button('combo').textContent(),'0');
 assert.ok(await button('next').isDisabled());
 assert.equal(await page.locator('#choices .good').count(),0);
 await page.locator('#choices button[data-correct=true]').click();
 assert.equal(await button('combo').textContent(),'0');
 assert.match(await button('feedback').textContent(),/再挑戦/);
 await page.locator('#choices button[data-correct=true]').evaluate(e=>e.onclick());
 await button('next').click();
 await button('practiceReveal').click();
 assert.equal(await page.locator('#choices .good').count(),1);
 await page.locator('#choices button[data-correct=true]').evaluate(e=>e.onclick());
 await button('next').click();
 await button('practiceSkip').click();
 await button('practiceEnd').click();
 const results=await page.locator('.practice-results .stat').evaluateAll(els=>Object.fromEntries(els.map(e=>[e.querySelector('dt').textContent,e.querySelector('dd').textContent])));
 assert.deepEqual(Object.fromEntries(Object.entries(results).slice(0,11)),{
  '演習問題数':'5','自力正解':'1','ヒント利用正解':'1','再挑戦正解':'1','誤答経験':'1','解答閲覧':'1',
  'スキップ':'1','未完了':'1','最終正答率':'60%','自力正答率':'20%','最高コンボ':'1'
 });
 assert.match(results['演習画面の表示時間'],/分\d{2}秒/);
 await fit();
 await button('practiceRestart').click();
 assert.equal(await button('combo').textContent(),'0');
 assert.equal(await button('accuracy').textContent(),'—');
}else{
if(await page.locator('#numericBox').isVisible()){await page.locator('#keypad button[data-key="0"]').click();assert.equal(await page.locator('#numericInput').inputValue(),'0');await page.locator('#numericSubmit').click();assert.ok(await page.locator('#next').isEnabled());await page.locator('#next').click()}await page.locator('#direct').uncheck();await page.locator('#hint').click();assert.ok(await page.locator('#hintdialog').isVisible());await page.locator('#closehint').click();await page.locator('#choices button[data-correct=true]').click();assert.equal(await page.locator('#combo').textContent(),'0');}

await page.locator('nav button[data-mode=combo]').click();assert.ok(await page.locator('#scopebox').isVisible());await page.locator('#level').selectOption('1');await fit();
await page.locator('nav button[data-mode=learn]').click();assert.ok(await page.locator('#lesson').isVisible());await page.locator('#stages button').last().click();assert.ok(await page.locator('#lesson').isVisible());await fit();
await page.locator('nav button[data-mode=explore]').click();assert.ok(await page.locator('#viz svg').first().isVisible());
if(id==='sequence-lab')await page.locator('#pair').click();if(id==='recursion-lab')await page.locator('#kind').selectOption('c');if(id==='probability-flow'){await page.locator('#sim').click();assert.match(await page.locator('#simout').textContent(),/理論値/)}if(id==='induction-lab'){await page.locator('#run').click();await page.locator('#proofVariant').selectOption('2');assert.match(await page.locator('.builderPrompt').textContent(),/不等式|≧/)}if(id==='sequence-lab'){for(let i=0;i<3;i++)await page.locator('#geoStep').click();assert.match(await page.locator('#geoLines').textContent(),/S=31/)}else{if(id==='probability-flow'){await page.locator('#walksim').click();assert.match(await page.locator('#walkout').textContent(),/期待歩数8/)}await page.locator('.builderChoices button[data-correct=true]').click();await page.locator('.builderNext').click();assert.match(await page.locator('.builderProgress').textContent(),/STEP 2/)}await fit();
await page.locator('nav button[data-mode=reference]').click();assert.equal(await page.locator('#reference .lesson').count(),count);await fit();
await page.locator('nav button[data-mode=review]').click();assert.equal(await page.locator('#choices button').count(),4);await fit();
if(await page.locator('#practiceEnd').count()){
 await page.evaluate(id=>localStorage.setItem(id+'-v1','{"1":{"ok":2,"total":3,"needsReview":true}}'),id);
 await page.reload();
 assert.match(await page.locator('#stages button').nth(1).textContent(),/旧 2\/3/);
 await page.locator('[data-mode=review]').click();
 assert.match(await page.locator('#topic').textContent(),new RegExp((await page.locator('#stages button').nth(1).textContent()).split('　')[1].split(' · ')[0]));
 await page.locator('#choices button[data-correct=true]').click();
 assert.equal(await page.evaluate(id=>localStorage.getItem(id+'-v1'),id),'{"1":{"ok":2,"total":3,"needsReview":true}}');
 assert.equal(await page.evaluate(id=>JSON.parse(localStorage.getItem(id+'-practice-v1'))[1].needsReview,id),false);
}
assert.deepEqual(errors,[]);assert.deepEqual(requests,[]);console.log('SEQUENCE SUITE PASS',id,width);await page.close();
}

}finally{await browser.close()}};

if(require.main===module)module.exports().catch(e=>{console.error(e);process.exitCode=1});
