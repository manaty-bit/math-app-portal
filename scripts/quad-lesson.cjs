const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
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
 await p.waitForSelector('#quadLang');
 const audit=await b.newPage({viewport:{width:320,height:720},hasTouch:true});
 audit.on("pageerror",e=>errors.push(e.message));
 await audit.goto(p.url());await audit.selectOption('#quadLang','en');await audit.tap('#quadDark');
 await audit.evaluate(()=>{state.session='learn';start(2)});
 for(const [lang,label] of [['en','group'],['zh','整体'],['ja','かたまり'],['en','group']]){
  await audit.selectOption('#quadLang',lang);
  await audit.evaluate(()=>mathChain);
  assert.ok(await audit.evaluate(label=>Array.from(MathJax.startup.document.math).some(m=>m.math.includes(label)),label),label);
 }
 const issues=new Set();
 for(const width of [320,390,1366]){
  await audit.setViewportSize({width,height:780});
  await audit.selectOption('#quadLang',width===390?'zh':width===1366?'ja':'en');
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
  await audit.selectOption('#quadLang',lang);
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
 await p.evaluate(()=>{state.session='practice';buildMenu();start(1);padPress('3');window.exercise=state.Q;window.entry=JSON.stringify(state.pad)});
 for(const lang of ['en','zh','ja']){
  await p.selectOption('#quadLang',lang);
  for(const tone of ['Light','Dark']){
   await p.click('#quad'+tone);
   for(let n=0;n<2;n++){
    await p.click('#theme');
    assert.ok(await p.evaluate(()=>state.Q===exercise&&JSON.stringify(state.pad)===entry));
    assert.equal(await p.locator('html').getAttribute('data-quad-tone'),tone.toLowerCase());
    assert.equal(await p.locator('#hint').textContent(),{ja:'ヒント',en:'Hint',zh:'提示'}[lang]);
   }
  }
 }
 await p.selectOption('#quadLang','en');await p.reload();
 await p.waitForSelector('#quadLang');assert.equal(await p.inputValue('#quadLang'),'en');
 assert.equal(await p.locator('html').getAttribute('data-quad-tone'),'dark');
 for(const lang of ['en','zh','ja']){
  await p.selectOption('#quadLang',lang);
  await p.evaluate(()=>{state.session='practice';start(1);showHint()});
  assert.equal(await p.locator('#sideTitle').textContent(),{en:'Hint 1 · Strategy',zh:'提示1 · 思路',ja:'ヒント 1 · 考え方'}[lang]);
  await p.locator('[data-form="mixfrac"]').first().click();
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
 await p.selectOption('#quadLang','en');await p.reload();await p.waitForSelector('#quadLang');
 const snapshot=()=>p.evaluate(()=>JSON.stringify(Object.entries(localStorage).sort()));
 for(const flag of ['on','off']){
 await p.evaluate(v=>{localStorage.setItem('manaty.quad.v2.save',v);localStorage.setItem('other','keep');for(const k of [RECORD_KEY,PRACTICE_RECORD_KEY])localStorage.setItem(k,JSON.stringify([{day:dayKey(),stage:1,l:0,mode:'practice',n:123,c:101,u:99,best:8,first:101}]))},flag);
 assert.deepEqual(await p.evaluate(()=>[readRecord()[0].n,readRecord(PRACTICE_RECORD_KEY)[0].best,saveEnabled()]),[123,8,flag==='on']);
 const before=await snapshot();
 const opening=c.waitForEvent('page',{timeout:8000});await p.click('#lessonOpen');
 const t=await opening;t.setDefaultTimeout(8000);t.on('dialog',d=>d.accept());
 await t.waitForSelector('#quadLang');
 assert.equal(await t.inputValue('#quadLang'),'ja');
 assert.equal(await t.locator('html').getAttribute('data-quad-tone'),'light');
 await t.selectOption('#quadLang','zh');await t.click('#quadDark');
 await t.waitForSelector('#lessonReset');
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
 await Promise.all([t.waitForEvent('close'),t.click('#lessonEnd')]);assert.equal(await snapshot(),before)
 }
 assert.deepEqual(errors,[]);console.log('PASS QUAD teaching isolation')
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)});
