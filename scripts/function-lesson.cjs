const {chromium,webkit}=require('playwright');
const assert=require('node:assert/strict');
async function setting(p,fn){await p.locator('#fcSettingsLabel').click();try{return await fn()}finally{await p.locator('#fcSettingsLabel').click()}}
async function verify(engine){
 const b=await engine.launch();
 try{
  const c=await b.newContext({hasTouch:true,viewport:{width:390,height:844}});
  const errors=[];
  c.on('page',p=>p.on('pageerror',e=>errors.push(e.message)));
  await c.addInitScript(()=>{
   if(new URLSearchParams(location.search).get('teacher')!=='1')return;
   window.accesses=[];
   for(const name of ['localStorage','sessionStorage'])Object.defineProperty(window,name,{get(){accesses.push(name);throw Error(name)}});
  });
  const p=await c.newPage();
  await p.goto('http://127.0.0.1:8767/apps/function-combo/');
  await p.waitForSelector('#fcSettingsLabel');
  const ten=page=>page.evaluate(()=>{
   for(let i=0;i<10;i++){answer(q.opts.indexOf(q.ans));if(i<9)selectProblem()}
   return [combo,attempts,getBest()];
  });
  await p.evaluate(()=>{window.savedQ=q;hint()});
  for(const [lang,label] of [['en','Hint'],['zh','提示'],['ja','ヒント']]){
   await setting(p,()=>p.selectOption('#fcLanguage',lang));
   for(const tone of ['Light','Dark']){
    await setting(p,()=>p.tap('#fc'+tone));
    assert.equal(await p.textContent('#hint'),label);
    assert.ok(await p.evaluate(()=>savedQ===q&&hinted&&attempts===0));
    assert.equal(await p.getAttribute('html','data-tone'),tone.toLowerCase());
   }
  }
  await setting(p,()=>p.selectOption('#fcLanguage','en'));
  await p.reload();await p.waitForSelector('#fcSettingsLabel');
  assert.equal(await p.inputValue('#fcLanguage'),'en');assert.equal(await p.getAttribute('html','data-tone'),'dark');
  console.log('initial',await p.evaluate(()=>document.body.innerText.split('\\n').filter(x=>/[ぁ-んァ-ヶ]/.test(x)).slice(0,12)));
  await p.screenshot({path:'lesson-'+engine.name()+'-dark.png',fullPage:true});
  assert.deepEqual(await p.evaluate(()=>{
   const misses=new Set();
   for(const [m,B] of Object.entries(banks))for(const list of B)for(const item of list){
    for(const text of [item.prompt,item.domain,methodCue(item),item.tip,...item.steps,item.ans]){
     if(!text)continue;
     const translated=window.fcText(text.replace(/<[^>]*>/g,''));
     if(/[ぁ-龥]/.test(translated))misses.add(translated)
    }
   }
   return [...misses].slice(0,10)
  }),[]);
  await setting(p,()=>p.tap('#style'));
  assert.deepEqual(await ten(p),[10,10,10]);
  await p.waitForSelector('#issueAchievement');
  const awardKey='manaty-function-combo-achievements-v1';
  const history=()=>p.evaluate(key=>localStorage.getItem(key),awardKey);
  const original=await history();
  assert.equal(JSON.parse(original)[0].tier,'GOLD');
  const render=async(lang,tier,name)=>{
   await p.evaluate(()=>{
    window.drawnText=[];
    if(window.traceInstalled)return;
    const draw=CanvasRenderingContext2D.prototype.fillText;
    CanvasRenderingContext2D.prototype.fillText=function(...args){
     if(this.canvas.width===2400)window.drawnText.push(String(args[0]));
     return draw.apply(this,args);
    };
    window.traceInstalled=true;
   });
   await p.tap('#certificateRender');
   await p.waitForFunction(()=>document.querySelector('#certificateStatus').textContent.includes('64'));
   const message=await p.textContent('#certificateStatus');
   assert.ok(message.includes({ja:'氏名',en:'Enter',zh:'请输入'}[lang]));
   await p.fill('#certificateName',name);
   await p.tap('#certificateRender');
   try{await p.waitForSelector('#certificateSave',{timeout:9000})}catch(e){console.log('Certificate status',lang,tier,await p.textContent('#certificateStatus'));throw e}
   const words=await p.evaluate(()=>drawnText.join(' '));
   assert.ok(words.includes({ja:'認定証',en:'Certificate of Achievement',zh:'成就证书'}[lang]));
   assert.ok(words.includes({ja:'全ステージの習得',en:'Only the first 10 questions',zh:'仅评估所选范围内的前10题'}[lang]));
   if(lang!=='ja')assert.doesNotMatch(words,lang==='en'?/[ぁ-龥]/:/[ぁ-んァ-ヶ]/);
   const info=await p.evaluate(async()=>{
    const img=$('certificatePreview');await img.decode();
    const d=$('certificateDialog');
    return [img.naturalWidth,img.naturalHeight,d.scrollWidth<=d.clientWidth+1&&img.offsetHeight<=innerHeight,img.src===$('certificateSave').href]
   });
   assert.deepEqual(info,[2400,1600,true,true]);
   await p.locator('#certificatePreview').scrollIntoViewIfNeeded();
   if(tier==='gold')await p.screenshot({path:'lesson-preview-'+engine.name()+'-'+lang+'.png'});
   const [file]=await Promise.all([p.waitForEvent('download'),p.tap('#certificateSave')]);
   const path='lesson-cert-'+engine.name()+'-'+tier+'-'+lang+'.png';
   await file.saveAs(path);
   assert.ok(!file.suggestedFilename().includes(name));
   const bytes=await p.evaluate(async()=>{
    const blob=await (await fetch($('certificatePreview').src)).blob();
    return new Promise(resolve=>{const r=new FileReader();r.onload=()=>resolve(r.result.split(',')[1]);r.readAsDataURL(blob)});
   });
   assert.equal(require('node:fs').readFileSync(path).toString('base64')===bytes,true);
   await p.locator('#certificateDialog button').first().tap();
   assert.ok(await p.evaluate(n=>!JSON.stringify(localStorage).includes(n),name));
  };
  for(const [lang,width,height,name] of [['ja',320,568,'数学・認定書の表示確認用サンプル'],['en',390,844,'Alex Taylor'],['zh',844,390,'测试姓名']]){
   await p.setViewportSize({width,height});
   await setting(p,()=>p.selectOption('#fcLanguage',lang));await p.tap('#issueAchievement');
   await render(lang,'gold',name);
   assert.equal(await history(),original);
  }
  await p.reload();await p.waitForSelector('#terms');
  await p.tap('#terms');await p.locator('#savedCertificates button').first().tap();
  assert.equal(await p.inputValue('#certificateName'),'');
  await render('zh','reissue','另一个姓名');
  assert.equal(await history(),original);await p.tap('#close');
  await p.evaluate(()=>hint());await ten(p);await p.waitForSelector('#issueAchievement');
  const promoted=JSON.parse(await history());
  assert.equal(promoted[0].tier,'SILVER');assert.deepEqual(promoted[1],JSON.parse(original)[0]);
  assert.notEqual(promoted[0].number,promoted[1].number);
  for(const lang of ['ja','en','zh']){
   await setting(p,()=>p.selectOption('#fcLanguage',lang));await p.tap('#issueAchievement');
   await render(lang,'silver','Sample Student');
  }
  await p.setViewportSize({width:390,height:844});
  await setting(p,()=>p.selectOption('#fcLanguage','en'));
  const snapshot=()=>p.evaluate(()=>[JSON.stringify(localStorage),q.key,combo,fun]);
  const before=await snapshot();
  const [t]=await Promise.all([c.waitForEvent('page'),setting(p,()=>p.tap('#fcOpen'))]);
  t.on('dialog',d=>d.accept());
  await t.waitForSelector('#fcEnd');
  const empty=()=>t.evaluate(()=>[combo,getBest(),attempts,fun,$('accuracy').textContent,accesses]);
  assert.deepEqual(await empty(),[0,0,0,false,'—',[]]);
  for(const width of [320,390,1366]){
   await t.setViewportSize({width,height:768});
   assert.ok(await t.locator('#fcLesson button').evaluateAll(nodes=>nodes.length===2&&nodes.every(n=>n.getBoundingClientRect().right<=innerWidth+1&&n.offsetHeight>=44)));
   await setting(t,()=>t.locator('#fcSettingsPanel button').evaluateAll(nodes=>{if(nodes.length!==4||!nodes.some(n=>n.textContent==="授業ツール")||!nodes.every(n=>n.getBoundingClientRect().right<=innerWidth+1&&n.offsetHeight>=44))throw Error('settings controls overflow')}));
   if(width===320)await t.screenshot({path:'lesson-'+engine.name()+'.png'});
  }
  assert.equal(await t.inputValue('#fcLanguage'),'ja');
  assert.equal(await t.getAttribute('html','data-tone'),'light');
  await setting(t,()=>t.selectOption('#fcLanguage','zh'));await setting(t,()=>t.tap('#fcDark'));
  assert.ok(await t.locator('.answer').evaluateAll(nodes=>nodes.length===4&&nodes.every(n=>Number(getComputedStyle(n).backgroundColor.match(/\d+/)[0])<110)));
  await t.screenshot({path:'lesson-'+engine.name()+'-zh.png',fullPage:true});
  await setting(t,()=>t.tap('#style'));
  assert.deepEqual(await ten(t),[10,10,10]);
  await t.tap('#finishPractice');
  assert.equal(await t.isVisible('#issueAchievement'),false);
  assert.equal(await t.isVisible('#certificateDialog'),false);
  await t.tap('#close');await t.tap('#terms');
  assert.equal(await t.locator('#erase').count(),0);
  await t.tap('#close');
  assert.deepEqual(await t.evaluate(()=>accesses),[]);
  assert.deepEqual(await snapshot(),before);
  await Promise.all([t.waitForEvent('load'),t.tap('#fcReset')]);
  await t.waitForSelector('#fcEnd');
  assert.deepEqual(await empty(),[0,0,0,false,'—',[]]);
  await Promise.all([t.waitForEvent('close'),t.tap('#fcEnd').catch(e=>{if(!t.isClosed()||!e.message.includes('closed'))throw e})]);
  assert.deepEqual(await snapshot(),before);assert.deepEqual(errors,[]);
  console.log('PASS',engine.name());
 }finally{await b.close()}
}
verify(chromium).then(()=>verify(webkit)).catch(e=>{console.error(e);process.exitCode=1});
