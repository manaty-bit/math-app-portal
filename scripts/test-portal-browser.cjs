require('./test-sequence-suite.cjs');
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const localQR=require('../assets/manaty-qr.js');
const catalog=require('../apps.json');
for(const app of catalog.apps.filter(a=>a.releaseTier!=='development')){
 const m=localQR.matrix(new URL(app.url).href);assert.equal(m.length,37);assert.ok(m.every(row=>row.length===37));
}
for(const [url,expected] of [['https://manaty-bit.github.io/balance-rescue/',0x0d549d1f],['https://manaty-bit.github.io/math-app-portal/apps/construct-lab/',0x5ab1a09b]]){
 let h=2166136261;for(const row of localQR.matrix(url))for(const b of row)h=Math.imul(h^Number(b),16777619)>>>0;assert.equal(h,expected,'reference QR matrix');
}
assert.throws(()=>localQR.matrix('x'.repeat(107)));
console.log('LOCAL QR PASS: all launchable catalog URLs and two independent reference matrices');
(async()=>{
 // Run portal sharing before app-specific suites, so unrelated regressions do not hide the result.
 {
  const browser=await chromium.launch();
  try{
   for(const width of [390,844,820,1366]){
    const page=await browser.newPage({viewport:{width,height:width===844?390:width===390?844:900},acceptDownloads:true});
    const errors=[];page.on('pageerror',e=>errors.push(e.message));
    await page.goto('http://127.0.0.1:8767/');
    await page.locator('#appGrid .app-card').first().waitFor();
    for(const lang of ['ja','en','zh']){
     await page.locator('[data-lang="'+lang+'"]').click();
    await page.locator('#appGrid [data-detail]').first().click();
    const panel=page.locator('.detail-share');
    assert.ok(await panel.isVisible(),'share panel');
    const direct=await panel.locator('input').inputValue();
    assert.equal(direct,await page.locator('#detailBody a.app-play').getAttribute('href'));
    await page.evaluate(()=>{Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async v=>{window.__copied=v;}}});});
    await panel.locator('[data-share-action="copy"]').click();
    assert.equal(await page.evaluate(()=>window.__copied),direct);
    await panel.locator('[data-share-action="qr"]').click();
    assert.ok(await panel.locator('.detail-qr').isVisible());
    const png=await panel.locator('.detail-qr img').getAttribute('src');
    assert.ok(png.startsWith('data:image/png;base64,'));
    assert.equal(await panel.locator('.detail-qr a').getAttribute('href'),png);
    assert.ok((await panel.locator('.detail-qr a').getAttribute('download')).endsWith('-qr.png'));
    const [download]=await Promise.all([page.waitForEvent('download'),panel.locator('.detail-qr a').click()]);
    assert.ok(download.suggestedFilename().endsWith('-qr.png'));
    assert.equal(await download.failure(),null);
    await panel.locator('[data-share-action="qr"]').click();
    assert.ok(!(await panel.locator('.detail-qr').isVisible()));
    await page.locator('#details form button').click();

     await page.locator('[data-detail="proof-rush"]').click();
     assert.equal(await page.locator('.detail-share').count(),0);
     await page.locator('#details form button').click();
     assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'share layout overflow');
    }
    assert.deepEqual(errors,[]);
    console.log('PORTAL SHARE PASS',width,'ja/en/zh, direct URL, QR PNG download, development hidden');
    await page.close();
   }
  }finally{await browser.close();}
 }
 await require('./test-sequence-suite-browser.cjs')();
 await require('./test-construct-lab-browser.cjs')();
 const browser=await chromium.launch();
 try{

  for(const width of [390,820,1366]){
   const page=await browser.newPage({viewport:{width,height:width===390?844:768}});
   const errors=[];page.on('pageerror',e=>errors.push(e.message));
   const url='http://127.0.0.1:8767/apps/proportion-quest/';
   const fit=async()=>assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'PROPORTION QUEST horizontal overflow at '+width);
   const click=async action=>page.locator('button[data-action="'+action+'"]').click();
   await page.goto(url);
   await page.locator('#labgraph').waitFor();
   assert.ok(await page.evaluate(async()=>{const faces=await document.fonts.load('16px "ML Latin Modern Math"');return faces.length===1&&faces[0].status==='loaded'&&getComputedStyle(document.querySelector('.tick')).fontFamily.includes('ML Latin Modern Math')&&getComputedStyle(document.querySelector('math')).fontFamily.includes('ML Latin Modern Math')}),'local Latin Modern Math font must load');
   assert.equal(await page.title(),'PROPORTION QUEST | MANATY LAB');
   assert.equal(await page.locator('.brand img').count(),2);
   for(const img of await page.locator('.brand img').all())assert.ok(await img.evaluate(e=>e.complete&&e.naturalWidth>0),'brand asset');
   for(const lang of ['0','1','2']){
    await page.locator('#lang').selectOption(lang);
    assert.equal(await page.locator('html').getAttribute('lang'),['ja','en','zh-Hans'][Number(lang)]);
    await click('mode:lab');
    await click('lab:sym');await click('sym:y');await fit();
    await page.locator('#labx').evaluate(e=>{e.value=0;e.dispatchEvent(new Event('input',{bubbles:true}))});
    assert.equal(await page.locator('#labgraph .data-point').count(),1);
    assert.equal(await page.locator('#labgraph .point-label').textContent(),'A = B');
    await click('sym:o');
    await page.locator('#laby').evaluate(e=>{e.value=0;e.dispatchEvent(new Event('input',{bubbles:true}))});
    assert.equal(await page.locator('#labgraph .data-point').count(),1);
    assert.equal(await page.locator('#labgraph .point-label').textContent(),'A = B');
    await click('lab:coord');
    await page.locator('#labx').evaluate(e=>{e.value=6;e.dispatchEvent(new Event('input',{bubbles:true}))});
    await page.locator('#laby').evaluate(e=>{e.value=-6;e.dispatchEvent(new Event('input',{bubbles:true}))});
    assert.ok(await page.locator('#labgraph .point-label').evaluate(e=>{const b=e.getBBox();return b.x>=0&&b.y>=0&&b.x+b.width<=360&&b.y+b.height<=360}),'point label must remain within graph');
    await fit();
    await click('lab:i');
    await page.locator('#labx').evaluate(e=>{e.value=0;e.dispatchEvent(new Event('input',{bubbles:true}))});
    assert.equal(await page.locator('#labgraph .data-point').count(),0);
    assert.equal(await page.locator('#labgraph .function-curve').count(),2);
    assert.ok(await page.locator('.controls .notice').isVisible());
    await page.locator('#labx').evaluate(e=>{e.value=2;e.dispatchEvent(new Event('input',{bubbles:true}))});
    assert.equal(await page.locator('#labgraph .data-point').count(),1);
    await click('lab:p');await fit();
    await click('mode:guide');
    assert.equal(await page.locator('.stage-list button').count(),12);
    await click('stage:8');await fit();
    await click('mode:train');
    await page.locator('#stage-select').selectOption('0');
    await page.locator('#level-select').selectOption('1');
    await page.locator('#length-select').selectOption('5');
    await click('start');
    for(let i=0;i<5;i++){
     if(await page.locator('#ax').count()){
      const c=page.locator('#quizgraph circle').first();
      const x=(Number(await c.getAttribute('cx'))-180)/24;
      const y=(180-Number(await c.getAttribute('cy')))/24;
      await page.locator('#ax').fill(String(x));await page.locator('#ay').fill(String(y));
     }else{
      const prompt=await page.locator('.question h2').textContent();
      const match=prompt.match(/\((-?\d+),\s*(-?\d+)\)/);
      assert.ok(match,prompt);
      const svg=page.locator('#quizgraph'),box=await svg.boundingBox();
      await svg.click({position:{x:(180+24*Number(match[1]))*box.width/360,y:(180-24*Number(match[2]))*box.height/360}});
     }
     await click('submit');await page.locator('[data-action="next"]').waitFor();
     assert.ok((await page.locator('.scorebar').textContent()).includes('100%'));
     await fit();await click('next');
    }
    assert.ok(await page.locator('.result').isVisible());
    assert.ok(await page.locator('[data-action="print"]').isVisible());
    await click('mode:challenge');
    await page.locator('#stage-select').selectOption('8');
    await click('start');await fit();
   }
   assert.deepEqual(errors,[]);
   console.log('PROPORTION QUEST PASS',width,'ja/en/zh');
   await page.close();
  }
  {
   const page=await browser.newPage();
   try {
    const response=await page.goto('https://manaty-bit.github.io/math-app-portal/apps/proportion-quest/',{timeout:15000});
    assert.ok(response&&response.ok(),'public app HTTP response');
    await page.locator('#labgraph').waitFor({timeout:5000});
    console.log('PROPORTION QUEST PUBLIC LAUNCH PASS',response.status());
   }catch(e){console.warn('PROPORTION QUEST PUBLIC LAUNCH UNVERIFIED',e.message)}
   finally{await page.close()}
  }

  for (const [width,height,minimum] of [[390,844,4],[844,390,4],[820,900,6],[1366,768,7]]) {
   const page=await browser.newPage({viewport:{width,height}});
   const errors=[];page.on('pageerror',e=>errors.push(e.message));
   await page.goto('http://127.0.0.1:8767/');
   await page.locator('#appGrid .app-card').first().waitFor();
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'app-first horizontal overflow '+width);
   const slogan=page.locator('#hero-title');
   assert.equal(await slogan.count(),1);
   assert.ok(await slogan.isVisible());
   assert.equal((await slogan.textContent()).replace(/\s/g,''),'数学の学びに、新しい選択肢を。');
   const [titleBox,searchBox]=await Promise.all([slogan.boundingBox(),page.locator('#searchInput').boundingBox()]);
   assert.ok(titleBox.y+titleBox.height<=searchBox.y+1,'slogan above search');
   assert.ok(titleBox.height<=40,'compact slogan height');
   assert.ok(await page.locator('.catalog-trust').isVisible());
   assert.equal(await page.locator('.feedback-quick').getAttribute('href'),'https://tally.so/r/BEGdr4');
   assert.equal(await page.locator('.feedback-action').getAttribute('href'),'https://tally.so/r/BEGdr4');
   assert.ok(await page.locator('.feedback-quick').isVisible());
   assert.equal(await page.locator('.catalog-trust').getAttribute('href'),'#how');
   assert.ok((await page.locator('.catalog-trust').textContent()).includes('学習データの外部送信を行わない設計'));
   const visible=await page.locator('#appGrid .app-card').evaluateAll(nodes=>nodes.filter(n=>{const r=n.getBoundingClientRect();return r.top>=0&&r.bottom<=innerHeight+1}).length);
   assert.ok(visible>=minimum,'first screen '+width+'x'+height+' fully visible '+visible+' expected '+minimum);
   assert.equal(await page.locator('#xLink').getAttribute('href'),'https://x.com/manaty_sensei');
   assert.equal(await page.locator('#xLink').isVisible(),true);
   assert.equal(await page.locator('#youtubeLink').isVisible(),false);
   assert.equal(await page.locator('#advancedFilterGrid').isVisible(),false);
   await page.locator('#toggleFilters').click();
   assert.equal(await page.locator('#advancedFilterGrid').isVisible(),true);
   await page.locator('#toggleFilters').click();
   assert.equal(await page.locator('#advancedFilterGrid').isVisible(),false);
   await page.locator('[data-quick-grade="j1"]').click();
   assert.equal(await page.locator('#grade').inputValue(),'j1');
   await page.locator('[data-quick-grade=""]').click();
   assert.equal(await page.locator('#grade').inputValue(),'');
   assert.equal(await page.locator('#appGrid .app-card').count(),8);
   assert.equal(await page.locator('.kids-tab').getAttribute('href'),'./kids/');
   assert.deepEqual(errors,[]);
   console.log('APP FIRST PASS',width,height,visible);
   await page.close();
  }
  for(const width of [390,820,1366]){
   for(const [lang,label] of [['ja','利用条件・著作権'],['en','Terms of use & copyright'],['zh','使用条款与著作权']]){
    const page=await browser.newPage({viewport:{width,height:width===390?844:900}});
    const errors=[];page.on('pageerror',e=>errors.push(e.message));
    const url='http://127.0.0.1:8767/';
    const fit=async()=>assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'horizontal overflow');
    await page.goto(url);
    await page.locator('[data-lang="'+lang+'"]').click();
    await page.locator('#appGrid .app-card').first().waitFor();
    assert.equal(await page.locator('.book-banner').getAttribute('href'),'https://www.amazon.co.jp/dp/4801110495');
    assert.equal(await page.locator('[data-i18n="bookAction"]').textContent(),{ja:'Amazonで見る ↗',en:'View on Amazon ↗',zh:'在 Amazon 查看 ↗'}[lang]);
    assert.equal(await page.locator('#hero-title').textContent(),{"ja":"数学の学びに、新しい選択肢を。","en":"New possibilities for learning math.","zh":"为数学学习带来更多新选择。"}[lang]);
    assert.equal(await page.locator('[data-i18n="catalogTrust"]').textContent(),{"ja":"無料・登録不要・学習データの外部送信を行わない設計","en":"Free · No account · Designed to keep learning data on-device","zh":"免费 · 无需注册 · 学习数据按设计保留在本机"}[lang]);
    assert.equal(await page.locator('[data-i18n="connectTitle"]').textContent(),{"ja":"教材の活用ヒントと最新情報","en":"Teaching ideas and latest updates","zh":"教材使用建议与最新动态"}[lang]);
    assert.equal(await page.locator('[data-i18n="footerMessage"]').textContent(),{"ja":"数学の学びに、新しい選択肢を。","en":"New possibilities for learning math.","zh":"为数学学习带来更多新选择。"}[lang]);
    await fit();
    for (const [tier,count] of [['recommended',8],['beta',6],['development',11]]) {
      const section=page.locator('#'+tier+'Section');
      assert.equal(await section.locator('.app-card').count(),count);
      assert.equal(await section.locator('a.app-play').count(),tier==='development'?0:count);
      assert.ok(await section.isVisible());
     }
     await page.locator('#onlyPublished').evaluate(e=>{e.checked=true;e.dispatchEvent(new Event('input',{bubbles:true}))});
     assert.ok(!(await page.locator('#developmentSection').isVisible()));
     await page.locator('#onlyPublished').evaluate(e=>{e.checked=false;e.dispatchEvent(new Event('input',{bubbles:true}))});
     assert.ok(await page.locator('#developmentSection').isVisible());
     const link=page.locator('footer [data-i18n="termsLink"]');
    assert.equal(await link.textContent(),label);
    assert.equal(await link.getAttribute('href'),'./terms.html');
    await page.locator('#searchInput').fill('PROOF RUSH');
    await page.locator('[data-detail="proof-rush"]').waitFor();
    assert.equal(await page.locator('#developmentGrid .app-card').count(),1);
     assert.equal(await page.locator('#appGrid .app-card').count(),0);
     assert.equal(await page.locator('#developmentGrid a.app-play').count(),0);
    await page.locator('[data-detail="proof-rush"]').click();
    assert.ok(await page.locator('#details').isVisible());
     assert.equal(await page.locator('#detailBody a').count(),0);
    await page.keyboard.press('Escape');
    await page.locator('[data-favorite="proof-rush"]').click();
    assert.equal(await page.locator('[data-favorite="proof-rush"]').getAttribute('aria-pressed'),'true');
    await link.click();
    assert.equal(page.url(),url+'terms.html');
    await fit();
    for(const id of ['ja','en','zh']){
     await page.locator('nav a[href="#'+id+'"]').click();
     assert.ok(await page.locator('#'+id).isVisible());
    }
    const content=await page.locator('main').textContent();
    for(const phrase of ['有料の授業・講座','paid lessons and courses','收费课程','YouTube','All rights reserved.','GitHub'])assert.ok(content.includes(phrase),phrase);
    await page.locator('main nav a[href="./"]').click();
    await page.locator('#appGrid .app-card').first().waitFor();
    assert.deepEqual(errors,[]);
    console.log('PASS',width,lang);
    await page.close();
   }
  }
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
