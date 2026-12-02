const assert=require('node:assert/strict');const {chromium}=require('playwright');
module.exports=async function(){const browser=await chromium.launch();try{
for(const [id,count] of [['sequence-lab',15],['recursion-lab',16],['probability-flow',11],['induction-lab',11]])for(const width of [390,820,1366]){
const page=await browser.newPage({viewport:{width,height:width===390?844:768}});const errors=[];page.on('pageerror',e=>errors.push(e.message));
await page.goto('http://127.0.0.1:8767/apps/'+id+'/');await page.locator('#choices button').first().waitFor();
const fit=async()=>assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),id+' overflow '+width);
assert.equal(await page.locator('#stages button').count(),count);assert.equal(await page.locator('#choices button').count(),4);
assert.ok(await page.locator('header img').evaluate(e=>e.complete&&e.naturalWidth>0));
assert.ok(await page.evaluate(async()=>{const f=await document.fonts.load('16px "ML Latin Modern Math"');return f.length>0&&f[0].status==='loaded'}));
assert.ok(await page.locator('#scopebox').isHidden());assert.ok(await page.locator('#formula .ml-math').count());if(id==='sequence-lab'||id==='recursion-lab'){assert.ok(await page.locator('#formula .ml-var').count());assert.equal(await page.locator('#formula .ml-var').first().evaluate(e=>getComputedStyle(e).fontStyle),'italic');}if(id==='probability-flow'){assert.ok((await page.locator('#choices button').allTextContents()).every(x=>x.includes('%')));}await fit();
await page.locator('#choices button[data-correct=true]').click();assert.equal(await page.locator('#accuracy').textContent(),'100%');assert.equal(await page.locator('#combo').textContent(),'1');assert.equal(await page.locator('#choices .good').count(),1);
await page.locator('#next').click();await page.locator('#hint').click();assert.ok(await page.locator('#hintdialog').isVisible());await page.locator('#closehint').click();await page.locator('#choices button[data-correct=true]').click();assert.equal(await page.locator('#combo').textContent(),'0');
await page.locator('nav button[data-mode=combo]').click();assert.ok(await page.locator('#scopebox').isVisible());await page.locator('#level').selectOption('1');await fit();
await page.locator('nav button[data-mode=learn]').click();assert.ok(await page.locator('#lesson').isVisible());await page.locator('#stages button').last().click();assert.ok(await page.locator('#lesson').isVisible());await fit();
await page.locator('nav button[data-mode=explore]').click();assert.ok(await page.locator('#viz svg').first().isVisible());
if(id==='sequence-lab')await page.locator('#pair').click();if(id==='recursion-lab')await page.locator('#kind').selectOption('c');if(id==='probability-flow'){await page.locator('#sim').click();assert.match(await page.locator('#simout').textContent(),/理論値/)}if(id==='induction-lab')await page.locator('#run').click();await fit();
// Exercise every stage, not only the opening stage, at all three viewport widths.
await page.locator('nav button[data-mode=practice]').click();for(let stage=0;stage<count;stage++){await page.locator('#stages button').nth(stage).click();assert.equal(await page.locator('#choices button').count(),4);assert.equal(await page.locator('#choices button[data-correct=true]').count(),1);await fit();}
await page.locator('nav button[data-mode=reference]').click();assert.equal(await page.locator('#reference .lesson').count(),count);await fit();
await page.locator('nav button[data-mode=review]').click();assert.equal(await page.locator('#choices button').count(),4);await fit();
assert.deepEqual(errors,[]);console.log('SEQUENCE SUITE PASS',id,width);await page.close();
}
 for(const id of ['sequence-lab','recursion-lab','probability-flow','induction-lab']){const page=await browser.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));const response=await page.goto('https://manaty-bit.github.io/math-app-portal/apps/'+id+'/',{timeout:30000});assert.ok(response&&response.ok(),'public launch '+id);await page.locator('#choices button').first().waitFor({timeout:15000});assert.equal(await page.locator('#choices button').count(),4);assert.deepEqual(errors,[]);console.log('SEQUENCE SUITE PUBLIC LAUNCH PASS',id,response.status());await page.close()}
}finally{await browser.close()}};
