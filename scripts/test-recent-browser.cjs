const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const KEY='manaty-lab-recent',url='http://127.0.0.1:8767/';
(async()=>{
 const browser=await chromium.launch({headless:true});
 try{
 for(const [width,height] of [[390,844],[844,390],[1366,768]]){
 const context=await browser.newContext({viewport:{width,height}});
 // Avoid actual visits to external app pages. Preserve ordinary link activation.
 await context.route('**/*',route=>route.request().url().startsWith(url)?route.continue():route.abort());
 const page=await context.newPage();
 context.on('page',p=>{if(p!==page)p.close().catch(()=>{})});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto(url);await page.locator('#appGrid .app-card').first().waitFor();
 const recent=page.locator('#recentSection'),items=recent.locator('.recent-item');
 const ids=()=>items.evaluateAll(els=>els.map(el=>el.dataset.launchId));
 const stored=()=>page.evaluate(key=>JSON.parse(localStorage.getItem(key)),KEY);
 assert.equal(await recent.isVisible(),false,'first visit has no history');
 await page.locator('#appGrid [data-detail="twin-cipher"]').first().click();
 assert.equal(await recent.isVisible(),false,'details alone do not create history');
 await page.locator('#details form button').click();
 const available=await page.locator('#appGrid a[data-launch-id]').evaluateAll(els=>els.map(e=>e.dataset.launchId));
 assert.ok(available.length>=6);
 for(const id of available.slice(0,6)){
 await page.locator('#appGrid a[data-launch-id="'+id+'"]').first().click();
 await page.waitForFunction(({id,key})=>JSON.parse(localStorage.getItem(key)||'[]')[0]===id,{id,key:KEY});
 }
 const expected=available.slice(1,6).reverse();
 await page.waitForFunction(ids=>JSON.stringify([...document.querySelectorAll('#recentList a')].map(e=>e.dataset.launchId))===JSON.stringify(ids),expected);
 assert.deepEqual(await stored(),expected,'only five resource IDs');
 assert.deepEqual(await ids(),expected);
 await page.reload();await page.locator('#appGrid .app-card').first().waitFor();
 assert.deepEqual(await ids(),expected,'persists on reload');
 await items.last().click();
 const moved=[expected.at(-1),...expected.slice(0,-1)];
 await page.waitForFunction(ids=>JSON.stringify([...document.querySelectorAll('#recentList a')].map(e=>e.dataset.launchId))===JSON.stringify(ids),moved);
 assert.deepEqual(await stored(),moved,'reopening deduplicates and moves to front');
 await page.locator('#searchInput').fill('TWIN CIPHER');assert.equal(await recent.isVisible(),false);
 await page.locator('#searchInput').fill('');assert.equal(await recent.isVisible(),true);
 // Deliberately inject stale and development IDs.
 await page.evaluate(key=>localStorage.setItem(key,JSON.stringify(['proof-rush','not-in-catalog','line-pilot','twin-cipher'])),KEY);
 await page.reload();await page.locator('#appGrid .app-card').first().waitFor();
 assert.deepEqual(await ids(),['line-pilot','twin-cipher'],'stale and development resources hidden');
 for(const [lang,title,beta] of [['ja','最近使った教材','β版'],['en','Recently used resources','Beta'],['zh','最近使用的教材','测试版']]){
 await page.locator('[data-lang="'+lang+'"]').click();
 assert.equal(await page.locator('#recentTitle').textContent(),title);
 assert.equal(await items.first().locator('small').textContent(),beta);
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'page width');
 const purposes=await page.locator('[data-i18n="privacyAnalyticsA"]').textContent();
 assert.ok(purposes.includes('Google Search Console')&&purposes.includes('GoatCounter'));
 assert.ok((await page.locator('[data-i18n="privacyAnalyticsB"]').textContent()).includes('IP'));
 assert.ok((await page.locator('[data-i18n="privacyAnalyticsC"]').textContent()).trim().length>20);
 assert.equal(await page.locator('.privacy-link').getAttribute('href'),'https://www.goatcounter.com/help/privacy');
 }
 await page.locator('#recentClear').click();
 assert.equal(await stored(),null);assert.equal(await recent.isVisible(),false);
 await page.reload();await page.locator('#appGrid .app-card').first().waitFor();
 assert.equal(await recent.isVisible(),false);assert.deepEqual(errors,[]);
 console.log('RECENT PASS',width,height,'initial/limit/order/persistence/clear/filter/tiers/3 languages');
 await context.close();
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
