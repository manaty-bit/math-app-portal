require('./test-sequence-suite.cjs');
require('../apps/proportion-quest/test-phase7.cjs');
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
(async()=>{
 await require('./test-sequence-suite-browser.cjs')();
 await require('./test-construct-lab-browser.cjs')();
 await require('./test-construct-workspace.cjs')();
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
    await page.locator('#prefs').click();
    await page.locator('#lang').selectOption(lang);
    await page.locator('#appearance').click();
    await page.locator('#done').click();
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
    if(lang==='1')await click('hint');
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
    await page.locator('#openCert').click();
    const key='manaty-proportion-v1.certificates.v1';
    const getRecords=()=>page.evaluate(k=>localStorage.getItem(k),key);
    const records=await getRecords();
    const latest=JSON.parse(records)[0];
    assert.equal(latest.tier,lang==='1'?'SILVER':'GOLD');
    assert.equal(latest.scores.problems,5);
    await page.locator('#certName').fill('PQ-TEST-NAME');
    await page.locator('#certMake').click();
    await page.locator('#certSave').waitFor();
    assert.deepEqual(await page.locator('#certImage').evaluate(async img=>{
      await img.decode();return [img.naturalWidth,img.naturalHeight];
    }),[2400,1600]);
    assert.equal(await getRecords(),records);
    assert.ok(!records.includes('PQ-TEST-NAME'));
    await page.locator('#certClose').click();
    await click('mode:challenge');
    await page.locator('#stage-select').selectOption('8');
    await click('start');await fit();await click('exit');
   }
   await click('mode:lab');
   await click('lab:i');
   await page.locator('#labx').evaluate(e=>{e.value=2;e.dispatchEvent(new Event('input'))});
   await page.locator('[data-factor="2"]').click();
   assert.equal(await page.locator('#labx').inputValue(),'4');
   assert.equal(await page.locator('td.current[data-x="4"]').count(),2);
   assert.equal(await page.locator('td.previous[data-x="2"]').count(),2);
   assert.equal(await page.locator('#pqTrace path').count(),1);
   await page.locator('#labx').evaluate(e=>{e.value=-1;e.dispatchEvent(new Event('input'))});
   assert.equal(await page.locator('#pqTrace').count(),0);
   await click('lab:p');
   await page.locator('.controls td[data-x="-2"] button').click();
   assert.equal(await page.locator('#labx').inputValue(),'-2');
   assert.equal(await page.locator('.controls td.current').count(),2);
   assert.equal(await page.locator('#labgraph .data-point').getAttribute('cx'),'132');
   await page.locator('#coefficient').selectOption('6');
   assert.ok(await page.locator('#outside').innerText());
   await click('mode:train');
   await page.locator('#stage-select').selectOption('7');
   await page.locator('#length-select').selectOption('5');
   await click('start');
   await page.locator('#n').fill('12');
   await page.locator('#d').fill('0');
   await click('submit');
   assert.equal(await page.locator('#notice').getAttribute('data-state'),'bad');
   await page.locator('#d').fill('17');
   await click('hint');
   await page.locator('#prefs').click();
   await page.locator('#tone').click();
   await page.locator('#appearance').click();
   await page.locator('#lang').selectOption('0');
   await page.locator('#done').click();
   assert.equal(await page.locator('#n').inputValue(),'12');
   assert.equal(await page.locator('#d').inputValue(),'17');
   assert.equal(await page.locator('#notice').getAttribute('data-state'),'hint');
   assert.ok((await page.locator('.scorebar').innerText()).includes('0/5'));
   for(let i=0;i<5;i++){
     await click('reveal');
     if(i===4){
       await page.locator('#prefs').click();
       await page.locator('#lang').selectOption('1');
       await page.locator('#done').click();
       assert.equal(await page.locator('.result').count(),0);
     }
     await click('next');
   }
   assert.equal(await page.locator('[data-action="print"]').count(),0);
   assert.ok((await page.locator('#practiceSummary').innerText()).includes('Answer time'));
   assert.deepEqual(errors,[]);
   console.log('PROPORTION QUEST PASS',width,'ja/en/zh');
   await page.close();
  }

  for (const [width,height,minimum] of [[390,844,4],[844,390,4],[820,900,6],[1366,768,6]]) {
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
   if(process.env.QA_ARTIFACTS)await require('./qa/browser-checks.cjs').check(page,'portal-first-'+width+'x'+height);
   assert.ok(visible>=minimum,'first screen '+width+'x'+height+' fully visible '+visible+' expected '+minimum);
   assert.equal(await page.locator('#xLink').getAttribute('href'),'https://x.com/manaty_sensei');
   assert.equal(await page.locator('#xLink').isVisible(),true);
   assert.equal(await page.locator('#youtubeLink').isVisible(),true);
   assert.equal(await page.locator('#youtubeLink').getAttribute('href'),'https://www.youtube.com/channel/UCTXigk7oYFIVi2uEUPpn5LQ');
   assert.equal(await page.locator('#advancedFilterGrid').isVisible(),false);
   await page.locator('#toggleFilters').click();
   assert.equal(await page.locator('#advancedFilterGrid').isVisible(),true);
   await page.locator('#toggleFilters').click();
   assert.equal(await page.locator('#advancedFilterGrid').isVisible(),false);
   const firstCard=page.locator('#appGrid .app-card').first();
   const launch=await firstCard.locator('.app-play').getAttribute('href');
   await page.context().grantPermissions(['clipboard-read','clipboard-write']);
   await firstCard.locator('[data-share-app]').click();
   assert.ok(await page.locator('#shareDialog').isVisible());
   assert.equal(await page.locator('#shareURL').inputValue(),new URL(launch,page.url()).href);
   assert.ok(await page.locator('#shareQR img').evaluate(img=>img.decode().then(()=>img.naturalWidth>0)));
   assert.match(await page.locator('#shareSave').getAttribute('href'),/^data:image\/png;base64,/);
   await page.locator('#shareCopy').click();
   assert.equal(await page.evaluate(()=>navigator.clipboard.readText()),new URL(launch,page.url()).href);
   await page.keyboard.press('Escape');
   assert.equal(await page.locator('#shareDialog').isVisible(),false);
   await page.locator('[data-quick-grade="j1"]').click();
   assert.equal(await page.locator('#grade').inputValue(),'j1');
   await page.locator('[data-quick-grade=""]').click();
   assert.equal(await page.locator('#grade').inputValue(),'');
   assert.deepEqual(await page.locator('#appGrid .app-card').evaluateAll(cards=>cards.map(card=>card.dataset.app)),['construct-lab','balance-rescue','twin-cipher','quad-lab','function-combo','log-lab'],'approved recommended order');
   assert.equal(await page.locator('#betaGrid [data-app="proportion-quest"]').count(),1,'PROPORTION QUEST is beta');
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
    // The audited catalog includes ROOT LAB and NUMBER WALK in beta (#108, #112).
    const baseline=require('./qa/catalog-release-baseline.json');
    for (const tier of ['recommended','beta','development']) {
      const expected=baseline.filter(app=>app.releaseTier===tier);
      const section=page.locator('#'+tier+'Section');
      const ids=await section.locator('.app-card').evaluateAll(cards=>cards.map(card=>card.dataset.app).sort());
      assert.deepEqual(ids,expected.map(app=>app.id).sort(),tier+' listing');
      const links=await section.locator('a.app-play').evaluateAll(anchors=>anchors.map(a=>a.getAttribute('href')).sort());
      assert.deepEqual(links,tier==='development'?[]:expected.map(app=>app.url).sort(),tier+' launch URLs');
      assert.ok(await section.isVisible());
     }
     assert.equal(await page.locator('#developmentContent').isVisible(),false);
     await page.locator('#developmentToggle').click();
     assert.equal(await page.locator('#developmentContent').isVisible(),true);
     await page.locator('#developmentToggle').click();
     assert.equal(await page.locator('#developmentContent').isVisible(),false);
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
     assert.deepEqual(await page.locator('#detailBody a').evaluateAll(links=>links.map(a=>a.href)),['https://tally.so/r/BEGdr4']);
     assert.equal(await page.locator('#detailBody [data-share-app]').count(),0);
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
