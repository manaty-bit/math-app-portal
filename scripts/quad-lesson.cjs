async function setting(p,fn){await p.locator('#quadSettingsLabel').click();try{return await fn()}finally{await p.locator('#quadSettingsLabel').click()}}
const {chromium}=require('playwright'),assert=require('node:assert/strict');
async function checkAwards(b,errors,mobile){
 const awards=await b.newPage({hasTouch:true,isMobile:mobile,viewport:{width:320,height:mobile?568:780}});
 awards.setDefaultTimeout(15000);
 awards.on('pageerror',e=>errors.push(e.message));
 const remote=[];
 awards.on('request',r=>{if(/^https?:/.test(r.url())&&!r.url().startsWith('http://127.0.0.1:8767/'))remote.push(r.url())});
 await awards.goto('http://127.0.0.1:8767/apps/quad-lab/');await setting(awards,()=>awards.tap('#quadDark'));
 const key='manaty.quad.awards.v1';
 const records=()=>awards.evaluate(k=>JSON.parse(localStorage.getItem(k)||'[]'),key);
 async function take(id,n,kind){
  await awards.tap('[data-award="'+id+'"]');
  const stages=await awards.evaluate(({n,kind})=>{
   const seen=[];
   for(let i=0;i<n;i++){
    seen.push([state.Q.stage,state.Q.ans.length]);
    if(i===0&&kind==='hint')showHint();
    if(i===0&&kind==='retry')judge(false);
    if(i===0&&kind==='reveal')judge(false,-1,true);
    else {
     const {stage,extra,ans}=state.Q;
     if(stage===8||stage===9){state.cross=[extra.m,extra.p,extra.u,extra.t].map(String);submit()}
     if(stage===3)state.factorPad=ans.map(v=>String(v[0]));
     if(state.Q.kind==='roots'){
      state.answerMode=ans.length;
      state.pad=ans.map(([p,q,r,d])=>({...makePad(),form:(q?(p?'mix':'rad'):'int')+(d===1?'':'frac'),
       sign:(p||q)<0?'-':'',p:String(Math.abs(p)),q:String(Math.abs(q)),op:q<0?'-':'+',r:String(r),d:String(d)}));
     }
     if(stage!==9)submit();
     if(!state.answered)throw Error('Rejected '+JSON.stringify([state.Q,state.pad,$('feedback').textContent]));
    }
    $('next').click();
   }
   return seen;
  },{n,kind});
  assert.ok(await awards.isVisible('#results'));
  return stages;
 }
 await awards.tap('[data-award="squares"]');await awards.tap('#finish');
 assert.equal(await awards.locator('#awardShow').count(),0);
 await awards.tap('#backMenu');await take('squares',6,'reveal');
 assert.deepEqual(await records(),[]);await awards.tap('#backMenu');
 let initial;
 for(const [id,n,kind,lang] of [['squares',6,'hint','ja'],['factors',6,'retry','en'],['cross',6,'gold','zh'],['formula',8,'gold','en'],['final',14,'hint','zh'],['final',14,'gold','ja']]){
  if(mobile){
   const [width,height]=({squares:[320,568],factors:[390,844],cross:[844,390],formula:[320,568],final:[390,844]})[id];
   await awards.setViewportSize({width,height});
  }
  await setting(awards,()=>awards.selectOption('#quadLang',lang));
  const stages=await take(id,n,kind);
  if(id==='final'){
   assert.deepEqual(stages.map(x=>x[0]),[1,1,2,3,4,4,5,5,6,6,7,7,9,8]);
   assert.deepEqual(stages.slice(0,3).map(x=>x[1]),[2,1,0]);
  }
  await awards.tap('#awardShow');
  const r=(await records())[0];initial=r;
  assert.equal(r.tier,kind==='gold'?'GOLD':'SILVER');assert.equal(r.scores.problems,n);
  assert.ok((await awards.textContent('#awardDialog h2')).includes({ja:'認定証',en:'Certificate of Achievement',zh:'成就证书'}[lang]));
  await awards.waitForSelector('#awardDialog a:visible');
   const outside=()=>awards.locator('#awardDialog img').evaluate(async img=>{
    await img.decode();const c=document.createElement('canvas');c.width=2400;c.height=1600;
    const ctx=c.getContext('2d');ctx.drawImage(img,0,0);ctx.clearRect(700,660,1000,204);
    return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',ctx.getImageData(0,0,2400,1600).data)));
   });
   const beforeName=await outside();

  await awards.fill('#awardName',id==='squares'?'数学・学習記録（サンプル）長い名前の表示確認テスト':'Sample 123');
  await awards.waitForSelector('#awardDialog a:visible');
  await awards.locator('#awardDialog img').evaluate(el=>el.decode());
  assert.deepEqual(await outside(),beforeName);
  assert.deepEqual(await awards.locator('#awardDialog img').evaluate(el=>[el.naturalWidth,el.naturalHeight,el.src===el.nextElementSibling.href]),[2400,1600,true]);
  assert.ok(await awards.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
  if(mobile){
   assert.ok(await awards.locator('#awardDialog').evaluate(e=>e.scrollWidth<=e.clientWidth+1&&e.getBoundingClientRect().right<=innerWidth+1));
   await awards.locator('#awardName').blur();
   await awards.locator('#awardDialog img').scrollIntoViewIfNeeded();
   assert.ok(await awards.locator('#awardDialog img').evaluate(e=>e.offsetHeight<=innerHeight && e.offsetWidth<=e.parentElement.clientWidth));
   await awards.screenshot({path:'quad-check/mobile-'+id+'.png'});
  }
  const [download]=await Promise.all([awards.waitForEvent('download'),awards.tap('#awardDialog a')]);
  await download.saveAs('quad-check/award-'+id+'.png');
  if(id==='final'&&kind==='hint')await download.saveAs('quad-check/award-silver-zh.png');
  assert.ok(!download.suggestedFilename().includes('Sample'));
  const png=require('node:fs').readFileSync('quad-check/award-'+id+'.png');
  assert.equal(await awards.locator('#awardDialog img').evaluate(el=>el.src.split(',')[1]),png.toString('base64'));
  await awards.tap('#awardDialog button');await awards.tap('#backMenu');
 }
 assert.equal((await records()).length,6);
 assert.ok(await awards.evaluate(()=>!JSON.stringify(localStorage).includes('Sample 123')));
 await awards.reload();await awards.tap('#awardHistory');await awards.locator('.award-list button').first().tap();
 assert.equal(await awards.inputValue('#awardName'),'');
 await awards.evaluate(()=>{Date.now=()=>1});
 await awards.fill('#awardName','Second');
 await awards.waitForSelector('#awardDialog a:visible');
 assert.deepEqual((await records())[0],initial);await awards.reload();
 await awards.evaluate(k=>{let rows=JSON.parse(localStorage.getItem(k));rows[0].scores.selfCorrect=0;localStorage.setItem(k,JSON.stringify(rows))},key);
 await awards.tap('#awardHistory');await awards.waitForSelector('.award-list button');
 assert.equal(await awards.locator('.award-list button').count(),5);
 await awards.tap('#awardDialog button');
 awards.on('dialog',d=>d.accept());
 await awards.evaluate(()=>openTool('record'));await awards.tap('#recordDelete');
 assert.deepEqual(await records(),[]);
 await awards.tap('#recordToggle');await setting(awards,()=>awards.tap('#home'));
 await take('squares',6,'gold');await awards.waitForSelector('#awardShow');assert.deepEqual(await records(),[]);
 await awards.tap('#backMenu');await awards.evaluate(()=>openTool('record'));await awards.tap('#recordToggle');await setting(awards,()=>awards.tap('#home'));
 await take('formula',8,'gold');await awards.waitForSelector('#awardShow');
 assert.equal((await records()).length,1);assert.equal((await records())[0].challengeId,'formula');
 assert.deepEqual(remote,[]);await awards.close();
}
(async()=>{
 if(process.argv.includes('--webkit')){
  const browser=await require('playwright').webkit.launch(),errors=[];
  try{await checkAwards(browser,errors,true);assert.deepEqual(errors,[]);console.log('PASS QUAD WebKit awards')}
  finally{await browser.close()}
  return;
 }
 const b=await chromium.launch();
 try{
 const c=await b.newContext(),errors=[];
 c.on('page',p=>p.on('pageerror',e=>errors.push(e.message)));
 await c.addInitScript(()=>{
 if(location.search!=='?teacher=1')return;
 window.touches=[];
 for(const k of ['getItem','setItem','removeItem','clear'])Storage.prototype[k]=function(key){touches.push([k,key]);throw Error('blocked')};
 });
 const p=await c.newPage();p.setDefaultTimeout(7500);
 await p.goto('http://127.0.0.1:8767/apps/quad-lab/');
 await p.waitForSelector('#quadSettingsLabel');
 const audit=await b.newPage({viewport:{width:320,height:720},hasTouch:true});
 audit.on("pageerror",e=>errors.push(e.message));
 await audit.goto(p.url());await setting(audit,()=>audit.selectOption('#quadLang','en'));await setting(audit,()=>audit.tap('#quadDark'));
 await audit.evaluate(()=>{state.session='learn';state.level=0;start(2)});
 const prompt={en:'Which option shows all possible values of □?',zh:'哪一项列出了□的所有可能值？',ja:'□に入る数をすべて示したのはどれ？'};
 for(const lang of ['en','zh','ja','en']){
  await setting(audit,()=>audit.selectOption('#quadLang',lang));
  await audit.evaluate(()=>mathChain);
  assert.equal(await audit.locator('.guide-prompt').innerText(),prompt[lang]);
  for(const box of ['.square-original','.square-blank']){
   const frame=audit.locator(box+' mjx-container svg [data-mml-node="menclose"]');
   assert.equal(await frame.count(),1);
   assert.ok(await frame.isVisible());
  }
 }
 const issues=new Set();
 for(const width of [320,390,1366]){
  await audit.setViewportSize({width,height:780});
  await setting(audit,()=>audit.selectOption('#quadLang',width===390?'zh':width===1366?'ja':'en'));
  for(const mode of ['menu','book','words','print','record','method','error',0,1,2,3,4,5,6,7,8,9,10,'results']){
   const findings=await audit.evaluate(async mode=>{
    state.session='practice';state.level=2;
    if(mode==='menu'){buildMenu();screen('menu')}
    else if(mode==='results')finish();
    else if(['book','words','print','record','error'].includes(mode))openTool(mode);
    else {start(mode);if(typeof mode==='number')showHint()}
    await mathChain;await new Promise(requestAnimationFrame);
    const found=[];
    if(document.documentElement.scrollWidth>innerWidth+1)found.push('overflow '+innerWidth+' '+mode+' '+document.documentElement.scrollWidth);
    if(document.documentElement.lang!=='ja')for(const line of document.body.innerText.split('\n'))if(/[ぁ-んァ-ヶ]/.test(line)&&!line.includes('日本語'))found.push(line.slice(0,100));
    if(document.querySelector('mjx-merror,[data-mml-node="merror"]'))found.push('math error '+mode);
    return found;
   },mode);
   findings.forEach(x=>issues.add(x));
   if(width===320&&[5,8,'results','menu','book','print'].includes(mode))await audit.screenshot({path:'quad-check/audit-'+mode+'.png',fullPage:true});
  }
 }
 console.log('QUAD audit',JSON.stringify([...issues]));
 for(const lang of ['en','zh','ja']){
  await setting(audit,()=>audit.selectOption('#quadLang',lang));
  await audit.setViewportSize({width:320,height:720});
  await audit.evaluate(()=>{state.session='practice';start(1)});
  await audit.tap('[data-pad="3"]');
  assert.ok(await audit.evaluate(()=>JSON.stringify(state.pad).includes('3')));
  await audit.evaluate(()=>start(0));
  for(const right of [false,true]){
   const index=await audit.evaluate(right=>state.choices.findIndex(a=>(answerKey(a,state.Q.kind)===answerKey(state.Q.ans,state.Q.kind))===right),right);
   await audit.tap('[data-choice="'+index+'"]');
   if(!right)await audit.evaluate(()=>{judge(false,-1,true);state.index++;newQ()});
  }
  assert.deepEqual(await audit.evaluate(()=>{finish();const {n,c}=summary();return [n,c]}),[2,1]);
  const [file]=await Promise.all([audit.waitForEvent('download'),audit.tap('#saveResult')]);
  assert.equal(file.suggestedFilename(),'quad-lab-result.png');
  await file.saveAs('quad-check/result-'+lang+'.png');
 }
 await audit.close();
 await checkAwards(b,errors,false);

 await p.evaluate(()=>{state.session='practice';buildMenu();start(1);padPress('3');window.exercise=state.Q;window.entry=JSON.stringify(state.pad)});
 for(const lang of ['en','zh','ja']){
  await setting(p,()=>p.selectOption('#quadLang',lang));
  for(const tone of ['Light','Dark']){
   await setting(p,()=>p.click('#quad'+tone));
   for(let n=0;n<2;n++){
    await setting(p,()=>p.click('#theme'));
    assert.ok(await p.evaluate(()=>state.Q===exercise&&JSON.stringify(state.pad)===entry));
    assert.equal(await p.locator('html').getAttribute('data-quad-tone'),tone.toLowerCase());
    assert.equal(await p.locator('#hint').textContent(),{ja:'ヒント',en:'Hint',zh:'提示'}[lang]);
   }
  }
 }
 await setting(p,()=>p.selectOption('#quadLang','en'));await p.reload();
 await p.waitForSelector('#quadSettingsLabel');assert.equal(await p.inputValue('#quadLang'),'en');
 assert.equal(await p.locator('html').getAttribute('data-quad-tone'),'dark');
 for(const lang of ['en','zh','ja']){
  await setting(p,()=>p.selectOption('#quadLang',lang));
  await p.evaluate(()=>{state.session='practice';start(1);showHint()});
  assert.equal(await p.locator('#sideTitle').textContent(),{en:'Hint 1 · Strategy',zh:'提示1 · 思路',ja:'ヒント 1 · 考え方'}[lang]);
  for(const k of ['3','±','2','√','5','分数','7'])await p.locator('[data-pad="'+k+'"]').click();
  assert.deepEqual(await p.evaluate(()=>inputAnswer().map(key).sort()),['3,-2,5,7','3,2,5,7']);
  assert.equal(await p.locator('.pad-frac .pad-root').count(),1);
  assert.equal(await p.locator('.pad-slot.active').first().evaluate(e=>getComputedStyle(e).backgroundColor),'rgb(41, 61, 82)');
  assert.equal(await p.locator('[data-pad="クリア"]').first().textContent(),{en:'Clear',zh:'清空',ja:'クリア'}[lang]);
  await p.setViewportSize({width:lang==='en'?390:1366,height:844});
  await p.evaluate(()=>document.fonts.ready);
  await p.screenshot({path:'quad-check/'+lang+'-pad.png',fullPage:true});
  await p.evaluate(()=>openTool('record'));
  await p.screenshot({path:'quad-check/'+lang+'-record.png',fullPage:true});
  assert.equal(await p.locator('#recordDelete').textContent(),{en:'Delete all records',zh:'删除全部记录',ja:'履歴を全削除'}[lang]);
  await p.evaluate(()=>openTool('words'));
  assert.equal(await p.locator('#extraBody th').first().textContent(),{en:'Symbol or expression',zh:'符号与式子',ja:'記号・数式'}[lang]);
 }
 await setting(p,()=>p.selectOption('#quadLang','en'));await p.reload();await p.waitForSelector('#quadSettingsLabel');
 const snapshot=()=>p.evaluate(()=>JSON.stringify(Object.entries(localStorage).sort()));
 for(const flag of ['on','off']){
 await p.evaluate(v=>{localStorage.setItem('manaty.quad.v2.save',v);localStorage.setItem('other','keep');for(const k of [RECORD_KEY,PRACTICE_RECORD_KEY])localStorage.setItem(k,JSON.stringify([{day:dayKey(),stage:1,l:0,mode:'practice',n:123,c:101,u:99,best:8,first:101}]))},flag);
 assert.deepEqual(await p.evaluate(()=>[readRecord()[0].n,readRecord(PRACTICE_RECORD_KEY)[0].best,saveEnabled()]),[123,8,flag==='on']);
 const before=await snapshot();
 const opening=c.waitForEvent('page',{timeout:8000});await setting(p,()=>p.click('#lessonOpen'));
 const t=await opening;t.setDefaultTimeout(8000);t.on('dialog',d=>d.accept());
 await t.waitForSelector('#quadSettingsLabel');
 assert.equal(await t.inputValue('#quadLang'),'ja');
 assert.equal(await t.locator('html').getAttribute('data-quad-tone'),'light');
 await setting(t,()=>t.selectOption('#quadLang','zh'));await setting(t,()=>t.click('#quadDark'));
 await t.waitForSelector('#lessonReset');assert.equal(await t.locator('#awardMenu,#awardDialog').count(),0);
 assert.deepEqual(await t.evaluate(()=>[state.theme,saveEnabled(),readRecord().length,readRecord(PRACTICE_RECORD_KEY).length]),['SIMPLE',true,0,0]);
 for(const width of [320,390,1366]){
 await t.setViewportSize({width,height:768});
 assert.ok(await t.locator('#lessonBar button').evaluateAll(a=>a.every(e=>e.getBoundingClientRect().right<=innerWidth+1)));
 }
 await t.evaluate(()=>{state.session='practice';buildMenu();start('rapid');saveAttempt(state.Q,true,true,false);saveAttempt(state.Q,false,false,true);openTool('record')});
 assert.deepEqual(await t.evaluate(()=>[readRecord(PRACTICE_RECORD_KEY)[0].n,readRecord(PRACTICE_RECORD_KEY)[0].u]),[2,1]);
 assert.equal(await t.locator('#recordDelete').isVisible(),false);
 assert.ok(await t.evaluate(()=>readRecord(PRACTICE_RECORD_KEY).length+readRecord().length>0));
 assert.deepEqual(await t.evaluate(()=>window.touches),[]);
 assert.equal(await snapshot(),before);
 await Promise.all([t.waitForEvent('load'),t.click('#lessonReset')]);
 await t.waitForSelector('#lessonEnd');
 assert.deepEqual(await t.evaluate(()=>[readRecord().length,readRecord(PRACTICE_RECORD_KEY).length,touches]),[0,0,[]]);
 await Promise.all([t.waitForEvent('close'),t.click('#lessonEnd').catch(e=>{if(!t.isClosed()||!e.message.includes('has been closed'))throw e})]);assert.equal(await snapshot(),before)
 }
 assert.deepEqual(errors,[]);console.log('PASS QUAD teaching isolation')
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)});
