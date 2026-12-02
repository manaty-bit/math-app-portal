const assert=require('node:assert/strict');const {chromium}=require('playwright');
module.exports=async function(){const browser=await chromium.launch();try{
for(const [id,count] of [['sequence-lab',21],['recursion-lab',22],['probability-flow',16],['induction-lab',16]])for(const width of [390,820,1366]){
const page=await browser.newPage({viewport:{width,height:width===390?844:768}});const errors=[];page.on('pageerror',e=>errors.push(e.message));
await page.goto('http://127.0.0.1:8767/apps/'+id+'/');await page.locator('#choices button').first().waitFor();
const fit=async()=>assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),id+' overflow '+width);
assert.equal(await page.locator('#stages button').count(),count);assert.equal(await page.locator('#choices button').count(),4);
assert.ok(await page.locator('header img').evaluate(e=>e.complete&&e.naturalWidth>0));
assert.ok(await page.evaluate(async()=>{const f=await document.fonts.load('16px "ML Latin Modern Math"');return f.length>0&&f[0].status==='loaded'}));
assert.ok(await page.locator('#scopebox').isHidden());await fit();
await page.locator('#choices button[data-correct=true]').click();assert.equal(await page.locator('#accuracy').textContent(),'100%');assert.equal(await page.locator('#combo').textContent(),'1');assert.equal(await page.locator('#choices .good').count(),1);
await page.locator('#next').click();await page.locator('#direct').check();if(await page.locator('#numericBox').isVisible()){await page.locator('#keypad button[data-key="0"]').click();assert.equal(await page.locator('#numericInput').inputValue(),'0');await page.locator('#numericSubmit').click();assert.ok(await page.locator('#next').isEnabled());await page.locator('#next').click()}await page.locator('#direct').uncheck();await page.locator('#hint').click();assert.ok(await page.locator('#hintdialog').isVisible());await page.locator('#closehint').click();await page.locator('#choices button[data-correct=true]').click();assert.equal(await page.locator('#combo').textContent(),'0');
await page.locator('nav button[data-mode=combo]').click();assert.ok(await page.locator('#scopebox').isVisible());await page.locator('#level').selectOption('1');await fit();
await page.locator('nav button[data-mode=learn]').click();assert.ok(await page.locator('#lesson').isVisible());await page.locator('#stages button').last().click();assert.ok(await page.locator('#lesson').isVisible());await fit();
await page.locator('nav button[data-mode=explore]').click();assert.ok(await page.locator('#viz svg').first().isVisible());
if(id==='sequence-lab')await page.locator('#pair').click();if(id==='recursion-lab')await page.locator('#kind').selectOption('c');if(id==='probability-flow'){await page.locator('#sim').click();assert.match(await page.locator('#simout').textContent(),/理論値/)}if(id==='induction-lab')await page.locator('#run').click();if(id==='sequence-lab'){for(let i=0;i<3;i++)await page.locator('#geoStep').click();assert.match(await page.locator('#geoLines').textContent(),/S=31/)}else{if(id==='probability-flow'){await page.locator('#walksim').click();assert.match(await page.locator('#walkout').textContent(),/期待歩数8/)}await page.locator('.builderChoices button[data-correct=true]').click();await page.locator('.builderNext').click();assert.match(await page.locator('.builderProgress').textContent(),/STEP 2/)}await fit();
await page.locator('nav button[data-mode=reference]').click();assert.equal(await page.locator('#reference .lesson').count(),count);await fit();
await page.locator('nav button[data-mode=review]').click();assert.equal(await page.locator('#choices button').count(),4);await fit();
assert.deepEqual(errors,[]);console.log('SEQUENCE SUITE PASS',id,width);await page.close();
}
 for(const id of ['sequence-lab','recursion-lab','probability-flow','induction-lab']){const page=await browser.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));const response=await page.goto('https://manaty-bit.github.io/math-app-portal/apps/'+id+'/',{timeout:30000});assert.ok(response&&response.ok(),'public launch '+id);await page.locator('#choices button').first().waitFor({timeout:15000});assert.equal(await page.locator('#choices button').count(),4);assert.deepEqual(errors,[]);console.log('SEQUENCE SUITE PUBLIC LAUNCH PASS',id,response.status());await page.close()}
}finally{await browser.close()}};
