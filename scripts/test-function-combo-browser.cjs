'use strict';
const {chromium}=require('playwright');
const fs=require('node:fs/promises'),path=require('node:path'),assert=require('node:assert/strict');
const target=process.env.QA_ARTIFACTS;
const origin=process.env.QA_PORTAL_ORIGIN || 'http://127.0.0.1:8767';
const url=origin+'/apps/function-combo/';
const key='manaty-function-combo-achievements-v1';

async function exercise(page, grade) {
  const choice=async (correct=true)=>page.evaluate(ok=>q.opts.findIndex(opt=>(opt===q.ans)===ok),correct);
  const answer=async (correct=true)=>page.locator('#answers [data-i="'+await choice(correct)+'"]').click();
  for(let i=0;i<10;i++){
    if(grade==='SILVER' && i===1){
      await page.locator('#hint').click();
      assert.equal(await page.locator('#combo').textContent(),'1');
      await answer();assert.equal(await page.locator('#combo').textContent(),'1');
    }else if(grade==='SILVER' && i===2){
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
  assert.equal(await value('selfRate'),grade==='GOLD'?'100%':'80%');
  assert.equal(await value('retryCorrect'),grade==='GOLD'?'0':'1');
  assert.equal(await value('hintCorrect'),grade==='GOLD'?'0':'1');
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
    ctx.clearRect(0,520,2400,154);
    return canvas.toDataURL();
  });
}

(async()=>{
  if(target)await fs.mkdir(target,{recursive:true});
  const browser=await chromium.launch();
  try{
    for(const size of [{width:390,height:844},{width:820,height:900},{width:1366,height:768}]){
      const page=await browser.newPage({viewport:size,acceptDownloads:true});
      const errors=[],requests=[];
      page.on('pageerror',e=>errors.push(e.message));
      page.on('request',r=>requests.push(r.url()));
      await page.goto(url);
      const fit=()=>page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth);
      await page.locator('#answers .answer').first().waitFor();
      assert.equal(await fit(),true);
      const grade=size.width===820?'SILVER':'GOLD';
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
      await page.locator('#style').click();assert.equal(await page.locator('#style').textContent(),'FUN');
      await page.locator('#style').click();
      await exercise(page,grade);
      const saved=await page.evaluate(key=>localStorage.getItem(key),key);
      const [record]=JSON.parse(saved);
      assert.equal(record.tier,grade);
      assert.equal(record.ruleVersion,'pilot-1');
      const button=page.locator('#sessionCertificates button').first();
      await button.click();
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
        assert.equal(second,first,'every PNG pixel outside the recipient band must match');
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
