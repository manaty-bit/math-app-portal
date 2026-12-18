const {chromium,webkit}=require('playwright');
const assert=require('node:assert/strict');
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
  await p.waitForSelector('#fcOpen');
  const ten=page=>page.evaluate(()=>{
   for(let i=0;i<10;i++){answer(q.opts.indexOf(q.ans));if(i<9)selectProblem()}
   return [combo,attempts,getBest()];
  });
  await p.evaluate(()=>{window.savedQ=q;hint()});
  for(const [lang,label] of [['en','Hint'],['zh','提示'],['ja','ヒント']]){
   await p.selectOption('#fcLanguage',lang);
   for(const tone of ['Light','Dark']){
    await p.tap('#fc'+tone);
    assert.equal(await p.textContent('#hint'),label);
    assert.ok(await p.evaluate(()=>savedQ===q&&hinted&&attempts===0));
    assert.equal(await p.getAttribute('html','data-tone'),tone.toLowerCase());
   }
  }
  await p.selectOption('#fcLanguage','en');
  await p.reload();await p.waitForSelector('#fcOpen');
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
  await p.tap('#style');
  assert.deepEqual(await ten(p),[10,10,10]);
  await p.waitForSelector('#issueAchievement');
  await p.tap('#issueAchievement');
  await p.fill('#certificateName','Sample');
  await p.tap('#certificateRender');
  await p.waitForSelector('#certificateSave',{timeout:8000});
  await p.locator('#certificateDialog button').first().tap();
  const snapshot=()=>p.evaluate(()=>[JSON.stringify(localStorage),q.key,combo,fun]);
  const before=await snapshot();
  const [t]=await Promise.all([c.waitForEvent('page'),p.tap('#fcOpen')]);
  t.on('dialog',d=>d.accept());
  await t.waitForSelector('#fcEnd');
  const empty=()=>t.evaluate(()=>[combo,getBest(),attempts,fun,$('accuracy').textContent,accesses]);
  assert.deepEqual(await empty(),[0,0,0,false,'—',[]]);
  for(const width of [320,390,1366]){
   await t.setViewportSize({width,height:768});
   assert.ok(await t.locator('#fcLesson button').evaluateAll(nodes=>nodes.length===4&&nodes.every(n=>n.getBoundingClientRect().right<=innerWidth+1&&n.offsetHeight>=44)));
   if(width===320)await t.screenshot({path:'lesson-'+engine.name()+'.png'});
  }
  assert.equal(await t.inputValue('#fcLanguage'),'ja');
  assert.equal(await t.getAttribute('html','data-tone'),'light');
  await t.selectOption('#fcLanguage','zh');await t.tap('#fcDark');
  assert.ok(await t.locator('.answer').evaluateAll(nodes=>nodes.length===4&&nodes.every(n=>Number(getComputedStyle(n).backgroundColor.match(/\d+/)[0])<110)));
  await t.screenshot({path:'lesson-'+engine.name()+'-zh.png',fullPage:true});
  await t.tap('#style');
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
