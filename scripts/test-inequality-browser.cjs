const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const path=require('node:path');
(async()=>{
 const browser=await chromium.launch({headless:true});
 try{
 for(const viewport of [{width:1366,height:768},{width:390,height:844},{width:844,height:390}]){
 const page=await browser.newPage({viewport});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.route('https://**/*',route=>route.abort());
 await page.goto(pathToFileURL(path.resolve('apps/inequality-lab/index.html')).href);
 await page.locator('#stage').waitFor();
 assert.equal(await page.locator('#stage').textContent(),'STAGE 00');
 assert.equal(await page.locator('#choices button').count(),2);
 const small=(await page.locator('#prompt').textContent()).includes('小さい');
 await page.locator('#choices button').nth(small?0:1).click();
 await page.locator('#next').click();
 await page.waitForTimeout(700);
 await page.locator('#choices button').nth(small?1:0).click();
 assert.match(await page.locator('#message').textContent(),/正解/);
 await page.locator('#s1').click();
 assert.equal(await page.locator('#question').textContent(),'x>3');
 await page.locator('#choices button').nth(0).click();
 await page.locator('#tickbuttons button').last().click();
 await page.locator('#choices button').nth(1).click();
 assert.match(await page.locator('#prompt').textContent(),/完成/);
 assert.equal(await page.locator('#axis circle').count(),1);
 assert.match(await page.locator('#stats').textContent(),/COMBO 1/);
 assert.deepEqual(errors,[]);
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 await page.close();
 console.log('PASS',viewport);
 }
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exit(1)});
