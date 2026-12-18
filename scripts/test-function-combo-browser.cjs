'use strict';
const {chromium,webkit,devices}=require('playwright');
const fs=require('node:fs/promises'),path=require('node:path'),assert=require('node:assert/strict');
const target=process.env.QA_ARTIFACTS;
const origin=process.env.QA_PORTAL_ORIGIN || 'http://127.0.0.1:8767';
const url=origin+'/apps/function-combo/';
const key='manaty-function-combo-achievements-v1';

async function feedbackContrast(page) {
  await page.goto(url);
  await page.locator('#answers .answer').first().waitFor();
  const choose=async ok=>page.locator('#answers [data-i="'+await page.evaluate(ok=>q.opts.findIndex(opt=>(opt===q.ans)===ok),ok)+'"]').click();
  const check=async selector=>{
    const cells=await page.locator(selector).evaluateAll(nodes=>nodes.map(el=>{
      const rgb=c=>c.match(/[\d.]+/g).map(Number);
      const lum=c=>rgb(c).slice(0,3).map(v=>v/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((s,v,i)=>s+v*[.2126,.7152,.0722][i],0);
      const bg=getComputedStyle(el).backgroundColor;
      return {bg,ratios:[...el.querySelectorAll('strong,span:first-child,.math')].filter(e=>e.getClientRects().length).map(e=>{const a=lum(getComputedStyle(e).color),b=lum(bg);return (Math.max(a,b)+.05)/(Math.min(a,b)+.05)})};
    }));
    assert.ok(cells.length);
    for(const cell of cells){
      assert.match(cell.bg,/^rgb\(/,'answer panels must have opaque backgrounds');
      assert.ok(cell.ratios.length&&cell.ratios.every(r=>r>=4.5),JSON.stringify(cell));
    }
  };
  // Both the logo symbol and the MANATY LAB wordmark open the portal in a new tab.
  for(const theme of ['#fcLight','#fcDark']){
    await page.locator('#fcSettingsLabel').click();
    await page.locator(theme).click();
    await page.locator('#fcSettingsLabel').click();
    const links=page.locator('.brand .fc-portal-link');
    assert.equal(await links.count(),2);
    const original=await page.locator('#formula').textContent();
    for(const link of await links.all()){
      assert.equal(await link.getAttribute('target'),'_blank');
      assert.equal(await link.evaluate(a=>a.href),origin+'/');
      const [popup]=await Promise.all([page.waitForEvent('popup'),link.click()]);
      await popup.waitForURL(origin+'/');
      await popup.close();
      assert.equal(page.url(),url);
      assert.equal(await page.locator('#formula').textContent(),original);
    }
  }
  await choose(true);
  await check('.solution-result');
  const before=await page.locator('#feedback').textContent();
  await page.locator('#fcSettingsLabel').click();
  await page.locator('#fcLight').click();
  assert.equal(await page.locator('#feedback').textContent(),before);
  await page.locator('#fcDark').click();
  await page.locator('#fcSettingsLabel').click();
  await check('.solution-result');
  if(target)await page.locator('#feedback').screenshot({path:path.join(target,'dark-feedback-'+page.viewportSize().width+'.png')});
  await page.locator('#solutionMore').click();
  await check('.solution-compare>div');
  await page.locator('#next').click();
  await choose(false);
  await page.locator('#reveal').click();
  await check('.solution-compare>div');
  console.log('FUNCTION COMBO dark feedback PASS',page.viewportSize().width);
}

async function exercise(page, grade, formula=false) {
  await page.locator('#achievementRules summary').click();
  assert.match(await page.locator('#achievementRulesText').textContent(),/最終的に全問正解/);
  await page.locator('#achievementRules summary').click();
  if(formula){
    await page.locator('#rules').click();
    await page.locator('#close').click();
  }

  const choice=async (correct=true)=>page.evaluate(ok=>q.opts.findIndex(opt=>(opt===q.ans)===ok),correct);
  const answer=async (correct=true)=>page.locator('#answers [data-i="'+await choice(correct)+'"]').click();
  for(let i=0;i<10;i++){
    if(!formula && grade==='SILVER' && i===1){
      await page.locator('#hint').click();
      assert.equal(await page.locator('#combo').textContent(),'1');
      await answer();assert.equal(await page.locator('#combo').textContent(),'1');
    }else if(!formula && grade==='SILVER' && i===2){
      await answer(false);assert.equal(await page.locator('#combo').textContent(),'0');
      assert.equal(await page.locator('#next').isDisabled(),true);
      await answer();assert.equal(await page.locator('#combo').textContent(),'0');
    }else await answer();
    if(i<9){
      assert.equal(await page.locator('#achievementNotice').isVisible(),false);
      await page.locator('#next').click();
    }
  }
  await page.locator('#achievementNotice').waitFor();
  assert.match(await page.locator('#achievementNotice').textContent(),grade==='GOLD'?/金認定/:/銀認定/);
  await page.locator('#issueAchievement').click();
  assert.equal(await page.locator('#certificateDialog').isVisible(),true);
  await page.locator('#certificateDialog form button').click();
  await page.locator('#finishPractice').click();
  const value=stat=>page.locator('[data-stat="'+stat+'"]').textContent();
  assert.equal(await value('problems'),'10');
  assert.equal(await value('rate'),'100%');
  assert.equal(await value('selfRate'),grade==='GOLD'||formula?'100%':'80%');
  assert.equal(await value('retryCorrect'),grade==='GOLD'||formula?'0':'1');
  assert.equal(await value('hintCorrect'),grade==='GOLD'||formula?'0':'1');
}

async function png(page,name,file){
  await page.locator('#certificateName').fill(name);
  await page.locator('#certificateRender').evaluate(button=>{button.click();button.click();});
  await page.locator('#certificateSave').waitFor();
  const preview=page.locator('#certificatePreview');
  assert.deepEqual(await preview.evaluate(async img=>{await img.decode();return [img.naturalWidth,img.naturalHeight]}),[2400,1600]);
  const [download]=await Promise.all([page.waitForEvent('download'),page.locator('#certificateSave').click()]);
  assert.ok(download.suggestedFilename().endsWith('.png'));
  assert.ok(!download.suggestedFilename().includes(name));
  if(target)await download.saveAs(path.join(target,file));
  return preview.evaluate(img=>{
    const canvas=document.createElement('canvas');canvas.width=img.naturalWidth;canvas.height=img.naturalHeight;
    const ctx=canvas.getContext('2d');ctx.drawImage(img,0,0);
    // Leave out only the recipient-name band.
    ctx.clearRect(700,660,1000,204);
    return canvas.toDataURL();
  });
}

(async()=>{
  if(target)await fs.mkdir(target,{recursive:true});
  const isWebKit=process.env.QA_BROWSER==='webkit';
  const browser=await (isWebKit?webkit:chromium).launch();
  try{
    for(const width of [320,390,1366]){
      const page=await browser.newPage({viewport:{width,height:844}});
      try{await feedbackContrast(page);}finally{await page.close();}
    }
    for(const size of [{width:390,height:844},{width:820,height:900},{width:1366,height:768}]){
      const page=await browser.newPage({...(isWebKit&&size.width===390?devices['iPhone 13']:{}),viewport:size,acceptDownloads:true});
      const errors=[],requests=[];
      page.on('pageerror',e=>errors.push(e.message));
      page.on('request',r=>requests.push(r.url()));
      await page.goto(url);
      const fit=()=>page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth);
      await page.locator('#answers .answer').first().waitFor();
      assert.equal(await fit(),true);
      const grade=size.width===390?'GOLD':'SILVER';
      if(size.width===1366){
        await page.locator('#practice').click();
        await page.locator('#applyScope').click();
        assert.ok(await page.locator('#practice').evaluate(el=>el.classList.contains('active')));
      }
      const reference=await page.evaluate(()=>{
        return ['0°','180°','360°','−180°'].map(degrees=>{
          const item=banks[mode][25].find(row=>row.f===degrees && row.prompt.includes('弧度法'));
          return item && new DOMParser().parseFromString(item.ans,'text/html').body.textContent.trim();
        });
      });
      assert.deepEqual(reference,['0','π','2π','−π']);
      const latex=await page.evaluate(()=>getComputedStyle(document.querySelector('#formula .math')).fontFamily);
      assert.match(latex,/LC TeX Main|Computer Modern|Latin Modern/);
      await page.locator('#fcSettingsLabel').click();
      await page.locator('#style').click();assert.equal(await page.locator('#style').textContent(),'FUN');
      await page.locator('#style').click();
      await page.locator('#fcSettingsLabel').click();
      await exercise(page,grade,size.width===1366);
      const saved=await page.evaluate(key=>localStorage.getItem(key),key);
      const [record]=JSON.parse(saved);
      assert.equal(record.tier,grade);
      assert.equal(record.ruleVersion,'function-first-ten-1');
      assert.equal(record.scores.rate,1);
      assert.equal(record.scores.supportViews,size.width===1366?1:0);
      assert.ok(record.presentedStages.length>0 && record.presentedStages.every(id=>record.stages.includes(id)));
      const button=page.locator('#sessionCertificates button').first();
      await button.click();
      assert.match(await page.locator('#certificateScope').textContent(),/選択した範囲.*最初の10問に出題された範囲/s);
      assert.match(await page.locator('#certificateScores').textContent(),/10／10問/);
      await page.locator('#certificateRender').click();
      await page.waitForFunction(()=>document.querySelector('#certificateStatus').textContent.includes('1〜64'));
      const first=await png(page,'田中 太郎',grade.toLowerCase()+'-'+size.width+'.png');
      assert.equal(await fit(),true);
      if(target)await page.screenshot({path:path.join(target,'certificate-'+size.width+'.png')});
      if(size.width===390){
        await page.locator('#certificateDialog form button').click();
        await page.clock.install({time:new Date(record.achievedAt+240000)});
        await page.reload();
        await page.locator('#terms').click();
        await page.locator('#savedCertificates button').first().click();
        const second=await png(page,'Suzuki 花子 & Lee', 'gold-reissue-390.png');
        assert.ok(second===first,'every PNG pixel outside the recipient band must match');
        assert.equal(await page.evaluate(key=>localStorage.getItem(key),key),saved);
        await png(page,'長いお名前'.repeat(11)+'試験<>&', 'gold-long-name-390.png');
        await page.locator('#certificateDialog form button').click();
        await page.locator('#close').click();
        await page.locator('#reveal').click();await page.locator('#next').click();
        await page.locator('#skip').click();await page.locator('#next').click();
        await page.locator('#finishPractice').click();
        await page.locator('#sessionCertificates button').first().waitFor();
        for(const [stat,v] of [['problems','2'],['answersViewed','1'],['skipped','1'],['unfinished','1'],['rate','0%']]){
          assert.equal(await page.locator('[data-stat="'+stat+'"]').textContent(),v);
        }
        await page.locator('#again').click();
        await page.locator('#reveal').click();await page.locator('#next').click();
        await page.locator('#skip').click();await page.locator('#next').click();
        for(let i=2;i<10;i++){
          const index=await page.evaluate(()=>q.opts.indexOf(q.ans));
          await page.locator('#answers [data-i="'+index+'"]').click();
          if(i<9)await page.locator('#next').click();
        }
        assert.match(await page.locator('#achievementMessage').textContent(),/解答を閲覧.*スキップ/);
        assert.equal(await page.locator('#issueAchievement').isVisible(),false);
        await page.locator('#retryAchievement').click();
        assert.equal(await page.locator('#achievementNotice').isVisible(),false);
        assert.equal(await page.locator('#clock').textContent(),'0');
      }
      const storage=await page.evaluate(()=>JSON.stringify(localStorage));
      for(const secret of ['田中 太郎','Suzuki','長いお名前'])assert.ok(!storage.includes(secret));
      const network=requests.filter(r=>/^https?:/i.test(r));
      assert.deepEqual(network.filter(r=>new URL(r).origin!==origin),[],'no external HTTP requests');
      assert.ok(requests.every(r=>!r.includes(record.number)&&!r.includes(record.code)));
      assert.deepEqual(errors,[]);
      await page.close();
      console.log('FUNCTION COMBO PASS',size.width,grade);
    }
  }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
