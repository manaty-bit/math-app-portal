const assert=require('node:assert/strict');const {chromium}=require('playwright');
(async()=>{const browser=await chromium.launch();try{
 for(const id of ['sequence-lab','recursion-lab','probability-flow','induction-lab']){const page=await browser.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));const response=await page.goto('https://manaty-bit.github.io/math-app-portal/apps/'+id+'/',{timeout:30000});assert.ok(response&&response.ok(),'public launch '+id);await page.locator('#choices button').first().waitFor({timeout:15000});assert.equal(await page.locator('#choices button').count(),4);assert.deepEqual(errors,[]);console.log('SEQUENCE SUITE PUBLIC LAUNCH PASS',id,response.status());await page.close()}
 const page=await browser.newPage();const response=await page.goto('https://manaty-bit.github.io/math-app-portal/apps/proportion-quest/',{timeout:30000});
 assert.ok(response&&response.ok(),'public proportion-quest');await page.locator('#labgraph').waitFor();
 console.log('PROPORTION QUEST PUBLIC LAUNCH PASS',response.status());
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1});
