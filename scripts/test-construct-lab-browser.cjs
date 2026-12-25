const assert=require('node:assert/strict');
const {chromium,webkit}=require('playwright');
async function checkDrawingCamera(browser,isWebKit=false){
 for(const width of [390,844,1366]){
  const page=await browser.newPage({viewport:{width,height:width===844?390:844},hasTouch:width!==1366});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto('http://127.0.0.1:8767/apps/construct-lab/');
  const state=()=>page.evaluate(()=>({zoom:boardView.zoom,x:boardView.x,y:boardView.y,shapes:JSON.stringify(shapes),history:history.length,tool,comp:JSON.stringify(comp),ruler:JSON.stringify(ruler)}));
  const point=(x,y)=>page.evaluate(([x,y])=>{const p=svg.createSVGPoint();p.x=x;p.y=y;const q=p.matrixTransform(svg.getScreenCTM());return {x:q.x,y:q.y}},[x,y]);
  await page.locator('#board').scrollIntoViewIfNeeded();
  await page.locator('#point').click();
  await page.locator('#board').scrollIntoViewIfNeeded();
  const initial=await state();
  const fitView=await page.locator('#board').getAttribute('viewBox');
  const [x,y,w,h]=fitView.split(' ').map(Number);
  assert.ok(x<=0&&y<=0&&x+w>=1000&&y+h>=600,'fit contains the complete original lesson');
  const originalGeometry=s=>[s.shapes,s.history,s.tool,s.comp,s.ruler];
  if(width===1366){
   await page.locator('#viewIn').click();await page.locator('#viewIn').click();
   assert.ok(Math.abs((await state()).zoom-2)<1e-6);
   await page.locator('#viewPan').click();
   const p=await point(500,300);
   await page.mouse.move(p.x,p.y);await page.mouse.down();await page.mouse.move(p.x+45,p.y+20,{steps:5});await page.mouse.up();
   assert.ok((await state()).x<250);
   await page.locator('#viewPan').click();
  }else{
   // Real Chromium touch input: first finger alone must not create a point before the second arrives.
   const cdp=isWebKit?null:await page.context().newCDPSession(page);
   const a=await point(370,300),b=await point(630,300),aa=await point(270,300),bb=await point(730,300);
   const touch=(id,p)=>({id,x:p.x,y:p.y});
   const active=new Map();
   const dispatch=async(type,touchPoints)=>{
    if(cdp)return cdp.send('Input.dispatchTouchEvent',{type,touchPoints});
    // WebKit: emulated pointer event sequence (not physical iPhone touch).
    const next=new Map(touchPoints.map(p=>[p.id,p]));
    const emit=(name,p)=>page.locator('#board').dispatchEvent(name,{pointerId:p.id,pointerType:'touch',clientX:p.x,clientY:p.y,button:0,buttons:name==='pointerup'?0:1,bubbles:true,cancelable:true});
    for(const [id,p] of next)await emit(active.has(id)?'pointermove':'pointerdown',p);
    for(const [id,p] of active)if(!next.has(id))await emit('pointerup',p);
    active.clear();for(const [id,p] of next)active.set(id,p);
   };
   await dispatch('touchStart',[touch(1,a)]);
   assert.deepEqual(originalGeometry(await state()),originalGeometry(initial),'defer single touch until release');
   await dispatch('touchStart',[touch(1,a),touch(2,b)]);
   await dispatch('touchMove',[touch(1,aa),touch(2,bb)]);
   // CDP may acknowledge input before the coalesced pointermove reaches JS.
   await page.waitForFunction(()=>Math.abs(boardView.zoom-460/260)<.06,{},{timeout:4000});
   const zoomed=await state();
   assert.ok(zoomed.zoom>1.5&&zoomed.zoom<2.1,JSON.stringify(zoomed));
   await dispatch('touchMove',[touch(1,{x:aa.x+20,y:aa.y}),touch(2,{x:bb.x+20,y:bb.y})]);
   try{await page.waitForFunction(x=>boardView.x<x-1,zoomed.x,{timeout:4000});}catch(e){console.log('PAN STATE',JSON.stringify({zoomed,after:await state()}));throw e;}
   assert.ok((await state()).x<zoomed.x,'two-finger translation pans camera');
   await dispatch('touchEnd',[]);
   if(cdp)await cdp.detach();
  }
  assert.deepEqual(originalGeometry(await state()),originalGeometry(initial),'view gestures must not alter geometry, history or tools');
  // A normal point on the zoomed view uses inverse SVG coordinates, not screen pixels.
  const target=await page.evaluate(()=>({x:boardView.x+W/(2*boardView.zoom),y:boardView.y+H/(2*boardView.zoom)}));
  const p=await point(target.x,target.y);
  if(width===1366)await page.mouse.click(p.x,p.y);else await page.touchscreen.tap(p.x,p.y);
  const drawn=await page.evaluate(()=>shapes.filter(s=>s.k==='p').map(s=>s.p));
  assert.equal(drawn.length,1);
  assert.ok(Math.hypot(drawn[0].x-target.x,drawn[0].y-target.y)<2,JSON.stringify({drawn,target}));
  await page.locator('#viewReset').click();
  assert.deepEqual(await page.locator('#board').getAttribute('viewBox'),fitView);
  assert.equal(await page.evaluate(()=>shapes.length),1);
  await page.locator('#viewIn').click();await page.locator('#viewIn').click();await page.locator('#viewIn').click();await page.locator('#viewIn').click();
  assert.ok(await page.locator('#viewIn').isDisabled());
  assert.equal(await page.evaluate(()=>boardView.zoom),4);
  await page.locator('#viewReset').click();
  assert.deepEqual(errors,[]);
  console.log('CONSTRUCT CAMERA PASS',isWebKit?'webkit':'chromium',width,'zoom, pan, unchanged geometry, point after zoom, fit');
  await page.close();
 }
}

async function checkIndependentConstructMath(browser){
 const page=await browser.newPage({viewport:{width:1366,height:768}});
 await page.goto('http://127.0.0.1:8767/apps/construct-lab/');
 const checks=await page.evaluate(()=>{
  const outcomes=[];
  const accept=(i,ss,want,label)=>outcomes.push({label,actual:resultFor(i,ss).ok,expected:want});
  const segment=(a,b)=>({k:"l",a,b,inf:false});
  // Independent expected angles fixed by curriculum, not by L[i].targets.
  for(const [i,deg] of [[13,60],[26,90],[27,45],[28,15],[29,75],[30,120],[31,105],[32,135],[33,150],[34,22.5],[35,67.5]]){
   const [o,a]=L[i].base.filter(s=>s.k==="p").map(s=>s.p);
   const heading=Math.atan2(a.y-o.y,a.x-o.x);
   for(const sign of [-1,1]){
    const theta=heading+sign*deg*Math.PI/180;
    const b={x:o.x+100*Math.cos(theta),y:o.y+100*Math.sin(theta)};
    accept(i,[segment(o,b)],1,"angle "+deg+" sign "+sign);
    accept(i,[segment(b,o)],1,"angle "+deg+" reversed endpoints "+sign);
   }
   const wrong=heading+(deg+12)*Math.PI/180;
   accept(i,[segment(o,{x:o.x+100*Math.cos(wrong),y:o.y+100*Math.sin(wrong)})],0,"wrong angle "+deg);
   accept(i,[segment(o,o)],0,"zero segment "+deg);
  }
  for(const [i,k] of [[20,2],[21,3]]){
   const pts=L[i].base.filter(s=>s.k==="p").map(s=>s.p),o=pts[i===20?0:1],b=pts[i===20?1:2];
   const length=Math.sqrt(k*((o.x-b.x)**2+(o.y-b.y)**2));
   for(const theta of [0,1.2,3.1,4.9]){
    const end={x:o.x+length*Math.cos(theta),y:o.y+length*Math.sin(theta)};
    accept(i,[segment(o,end)],1,"radical "+k+" "+theta);
   }
   accept(i,[segment(o,{x:o.x+length+20,y:o.y})],0,"wrong radical length "+k);
   accept(i,[segment(o,o)],0,"zero radical length "+k);
  }
  return outcomes;
 });
 for(const {label,actual,expected} of checks)assert.equal(actual,expected,label);
 console.log('CONSTRUCT INDEPENDENT MATH PASS',checks.length,'angles and radicals');
 for(const lang of ['Ja','En','Zh']){
  await page.locator('#appSettingsLabel').click();await page.locator('#lang'+lang).click();await page.locator('#appSettingsLabel').click();
  if(!await page.locator('#lesson').isVisible())await page.locator('#problem').click();
  await page.locator('#lesson').selectOption('20');
  assert.ok(await page.locator('#prompt math msqrt').count(),'radical is semantic MathML '+lang);
  await page.locator('#hint').click();
  for(let i=0;i<30;i++){
   if(await page.locator('#nextStep').isDisabled())break;
   await page.locator('#nextStep').click();
  }
  assert.ok(await page.locator('#demoText math msup').count(),'squares are semantic MathML '+lang);
  const ops=await page.locator('#demoText math mo').evaluateAll(es=>es.map(e=>[e.textContent,e.getAttribute('lspace'),e.getAttribute('rspace')]));
  assert.ok(ops.some(x=>x[0]==='='&&x[1]==='0.2777778em'&&x[2]==='0.2777778em'),'Rel spacing '+lang);
  assert.ok(ops.some(x=>x[0]==='+'&&x[1]==='0.2222222em'&&x[2]==='0.2222222em'),'Bin spacing '+lang);
  await page.locator('#exitDemo').click();
  await page.locator('#problem').click();
  await page.locator('#lesson').selectOption('61');
  assert.ok(await page.locator('#prompt math').evaluateAll(es=>es.some(e=>/^1[：:]2$/.test(e.getAttribute('aria-label')))),'ratio semantic MathML '+lang);
  await page.locator('#lesson').selectOption('18');
  const pathMath=await page.locator('#prompt math').evaluateAll(es=>es.map(e=>({label:e.getAttribute('aria-label'),terms:[...e.querySelectorAll('mi')].map(x=>x.textContent),operator:e.querySelector('mo')?.textContent})));
  // Compare the exact localized source string rather than a doubly escaped whitespace regex.
  const expectedPath=lang==='En'?'AP + PB':'AP＋PB';
  assert.ok(pathMath.some(e=>e.label===expectedPath&&e.terms.join('|')==='AP|PB'&&e.operator==='+'),'shortest path semantic MathML '+lang+' '+JSON.stringify(pathMath));
  if(lang==='Zh'){
   await page.locator('#lesson').selectOption('40');
   const formulas=await page.locator('#prompt math').evaluateAll(es=>es.map(e=>e.getAttribute('aria-label')));
   assert.ok(formulas.includes('AC＝DE')&&formulas.includes('BC＝FG'),'Chinese equal-length conditions '+JSON.stringify(formulas));
  }
 }
 await page.close();
}

// Report measured results for every initial lesson, every language, both narrow and desktop widths.
// Any unresolved initial label or clipped math is a regression, not a screenshot-only judgment.
async function checkConstructLayout(browser){
 const allFindings=[];
 for(const width of [320,1366]){
  const page=await browser.newPage({viewport:{width,height:width===320?640:768}});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto('http://127.0.0.1:8767/apps/construct-lab/');
  await page.evaluate(()=>document.fonts.ready);
  const checks=await page.evaluate(()=>{
   const findings=[],stats={states:0,labels:0,math:0};
   for(const lang of ['ja','en','zh']){
    language=lang;applyLanguage();
    for(const i of lessonOrder){
     load(i);stats.states++;
     if(document.documentElement.scrollWidth>innerWidth+1)findings.push({i,lang,kind:'viewport-overflow'});
     for(const e of document.querySelectorAll('#drawing text[data-label-kind="point"]')){
      stats.labels++;
      if(e.dataset.labelClearance!=='pass')findings.push({i,lang,kind:'label-clearance',label:e.textContent});
      // Independently measure the actual glyph rectangle to its corresponding point's visible disk.
      const screenMatrix=e.getScreenCTM(),screenFont=parseFloat(getComputedStyle(e).fontSize)*Math.hypot(screenMatrix.a,screenMatrix.b);
      if(innerWidth<=420&&screenFont<10)findings.push({i,lang,kind:'point-label-too-small',label:e.textContent,screenFont});
      const b=e.getBBox(),px=+e.dataset.pointX,py=+e.dataset.pointY;
      if(!Number.isFinite(px)||!Number.isFinite(py)||b.height<=0){findings.push({i,lang,kind:'label-invalid-bounds',label:e.textContent});continue}
      const disks=[...document.querySelectorAll('#drawing circle')].filter(c=>Math.hypot(+c.getAttribute('cx')-px,+c.getAttribute('cy')-py)<.01&&getComputedStyle(c).fill!=='none');
      const radius=Math.max(0,...disks.map(c=>+c.getAttribute('r')+(getComputedStyle(c).stroke!=='none'?parseFloat(getComputedStyle(c).strokeWidth)/2:0)));
      const gap=Math.hypot(Math.max(b.x-px,0,px-b.x-b.width),Math.max(b.y-py,0,py-b.y-b.height))-radius;
      if(gap+0.1<.5*b.height)findings.push({i,lang,kind:'label-own-point-gap',label:e.textContent,gap,required:.5*b.height});
     }
     for(const e of document.querySelectorAll('math.construct-inline-math')){
      const b=e.getBoundingClientRect();if(b.width<=0||b.height<=0)continue;stats.math++;
      if(b.left<-1||b.right>innerWidth+1)findings.push({i,lang,kind:'math-overflow',formula:e.getAttribute('aria-label'),left:b.left,right:b.right});
     }
    }
   }
   return {stats,findings};
  });
  console.log('CONSTRUCT measured layout',width,JSON.stringify(checks));
  assert.deepEqual(errors,[]);
  allFindings.push(...checks.findings.map(f=>({...f,width})));
  // Representative actual-render evidence for light and dark, retained by the existing QA artifact.
  if(process.env.QA_ARTIFACTS){
   const path=require('node:path'),fs=require('node:fs'),dir=path.join(process.env.QA_ARTIFACTS,'construct-phase6');
   fs.mkdirSync(dir,{recursive:true});
   for(const theme of ['light','dark']){
    for(const lessonId of [10,15,20,61]){
     await page.evaluate(({theme,lessonId})=>{language='ja';applyLanguage();setAppearance('theme',theme);load(lessonId)},{theme,lessonId});
     if(theme==='dark'){
      // U09: the official light-on-dark mark must sit on a transparent header.
      const brand=page.locator('.official-brand');
      assert.equal(await brand.evaluate(e=>getComputedStyle(e).backgroundColor),'rgba(0, 0, 0, 0)','transparent dark logo background');
      assert.ok((await brand.locator('.official-symbol').evaluate(e=>getComputedStyle(e).content)).includes('manaty-symbol-dark.svg'));
      assert.equal(await brand.locator('.official-wordmark').evaluate(e=>getComputedStyle(e).filter),'brightness(0) invert(1)');
     }
     await page.screenshot({path:path.join(dir,width+'-'+theme+'-lesson-'+lessonId+'.png'),fullPage:true});
    }
   }
  }
  await page.close();
 }
 assert.deepEqual(allFindings,[],'initial rendered layout (all widths)');
}

async function checkPhase6(browser){
 const url='http://127.0.0.1:8767/apps/construct-lab/';
 for(const [width,height] of [[320,640],[375,667],[390,844],[844,390],[768,1024],[1024,768],[1366,768],[1920,1080]]){
  const page=await browser.newPage({viewport:{width,height},hasTouch:width<1000});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto(url);await page.locator('#board').waitFor();
  const fit=()=>page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1);
  assert.ok(await fit(),'Phase6 initial horizontal fit '+width);
  const snapshot=()=>page.evaluate(()=>JSON.stringify({index,shapes,history,future,variantInfo,judgeMode}));
  const header=()=>page.locator('header.app-header').boundingBox();
  const initialHeader=await header();
  const boxes=await page.evaluate(()=>['.official-brand','.app-title','#appSettings'].map(s=>{const b=document.querySelector(s).getBoundingClientRect();return [b.left,b.right,b.top,b.bottom]}));
  assert.ok(boxes[0][1]<=boxes[1][0]+1&&boxes[1][1]<=boxes[2][0]+1,'brand, title and settings do not overlap '+width);
  assert.ok(boxes[0][2]<boxes[2][3]&&boxes[2][2]<boxes[0][3],'header first row '+width);
  await page.locator('#appSettingsLabel').click();
  assert.ok(await page.locator('#appSettings').evaluate(e=>e.open));
  const openHeader=await header();
  assert.deepEqual(await page.locator('.app-settings-menu .settings-caption').allTextContents(),['言語','外観','演出']);
  assert.ok(Math.abs(openHeader.height-initialHeader.height)<2,'settings must not enlarge header '+width);
  const menu=await page.locator('.app-settings-menu').boundingBox();
  assert.ok(menu.x>=-1&&menu.x+menu.width<=width+1,'settings menu fits viewport '+width);
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('#appSettings').evaluate(e=>e.open),false);
  assert.equal(await page.evaluate(()=>document.activeElement.id),'appSettingsLabel');
  await page.locator('#compass').click();await page.locator('#circleNow').click();
  const before=await snapshot();
  await page.locator('#appSettingsLabel').click();
  for(const lang of ['Ja','En','Zh']){
   await page.locator('#lang'+lang).click();
   for(const theme of ['Light','Dark'])for(const effects of ['Simple','Fun']){
    await page.locator('#theme'+theme).click();await page.locator('#effect'+effects).click();
    assert.equal(await page.locator('html').getAttribute('data-theme'),theme.toLowerCase());
    assert.equal(await page.locator('html').getAttribute('data-effects'),effects.toLowerCase());
    assert.equal(await snapshot(),before,'settings preserve problem, geometry and history');
    const paint=await page.evaluate(()=>{
     const board=document.querySelector('#boardPaper');
     const mark=document.querySelector('#drawing circle[stroke]');
     return {paper:getComputedStyle(board).fill,paperAttribute:board.getAttribute('fill'),mark:mark&&getComputedStyle(mark).stroke,original:mark&&mark.getAttribute('stroke'),night:mark&&mark.style.getPropertyValue('--night-stroke')};
    });
    assert.equal(paint.paper,theme==='Dark'?'rgb(23, 38, 56)':'rgb(255, 254, 249)');
    assert.equal(paint.paperAttribute,'#fffef9','theme must not change export paper attribute');
    assert.ok(paint.mark&&paint.original&&paint.night,'drawn arc has original and dark stroke');
    if(theme==='Dark')assert.notEqual(paint.mark,paint.original);
    assert.ok(await page.evaluate(()=>darkBoardColor('#263b39')==='#F2F5FA'&&darkBoardColor('#245c90')==='#A8D1FF'&&darkBoardColor('#fffef9')==='#fffef9'),'neutral/blue/near-white palette mapping');
    assert.ok(await fit(),'Phase6 setting horizontal fit '+width);
   }
  }
  await page.locator('#appSettingsLabel').click();
  await page.reload();
  assert.equal(await page.locator('html').getAttribute('data-theme'),'dark');
  assert.equal(await page.locator('html').getAttribute('data-effects'),'fun');
  assert.equal(await page.locator('html').getAttribute('lang'),'zh-CN');
  const normal=await page.evaluate(()=>JSON.stringify(Object.entries(localStorage).sort()));
  await page.locator('#appSettingsLabel').click();
  const teacherPromise=page.context().waitForEvent('page');
  await page.locator('#teacherStart').click();
  const teacher=await teacherPromise;teacher.on('pageerror',e=>errors.push(e.message));
  await teacher.locator('#teacherLabel').waitFor();
  assert.ok(await teacher.evaluate(()=>teacherMode&&index===0&&shapes.length===0&&constructionAwards===null));
  assert.equal(await teacher.locator('html').getAttribute('lang'),'ja');
  assert.equal(await teacher.locator('html').getAttribute('data-theme'),'light');
  assert.equal(await teacher.locator('html').getAttribute('data-effects'),'simple');
  await teacher.locator('#appSettingsLabel').click();
  await teacher.locator('#themeDark').click();
  await teacher.locator('#effectFun').click();
  await teacher.locator('#langEn').click();
  await teacher.locator('#appSettingsLabel').click();
  await teacher.locator('#compass').click();
  await teacher.locator('#circleNow').click();
  assert.equal(await page.evaluate(()=>JSON.stringify(Object.entries(localStorage).sort())),normal,'teacher does not change shared storage');
  await teacher.reload();await teacher.locator('#teacherLabel').waitFor();
  assert.equal(await teacher.locator('html').getAttribute('lang'),'ja');
  assert.equal(await teacher.locator('html').getAttribute('data-theme'),'light');
  assert.equal(await teacher.locator('html').getAttribute('data-effects'),'simple');
  assert.ok(await teacher.evaluate(()=>shapes.length===0));
  await teacher.locator('#appSettingsLabel').click();
  teacher.on('dialog',d=>d.accept());
  await teacher.locator('#teacherExit').click();
  assert.equal(await page.evaluate(()=>JSON.stringify(Object.entries(localStorage).sort())),normal);
  assert.deepEqual(errors,[]);
  console.log('CONSTRUCT PHASE6 PASS',width,height,'12 settings / teacher isolation / compact header');
  await page.close();
 }
}
module.exports=async function(){
 if(process.env.CONSTRUCT_CAMERA_ONLY==='1'){
  const isWebKit=process.env.QA_BROWSER==='webkit';
  const browser=await (isWebKit?webkit:chromium).launch();
  try{await checkDrawingCamera(browser,isWebKit);}finally{await browser.close();}return;
 }
 require('node:child_process').execFileSync(process.execPath,[require('node:path').join(__dirname,'../tests/construct-teacher-session.test.cjs')],{stdio:'inherit'});
 require('node:child_process').execFileSync(process.execPath,[require('node:path').join(__dirname,'../tests/construct-independent-geometry.test.cjs')],{stdio:'inherit'});
 const browser=await chromium.launch();
 try{
  await checkDrawingCamera(browser);
  await checkPhase6(browser);
  await checkIndependentConstructMath(browser);
  await checkConstructLayout(browser);
  for(const width of [390,820,1366]){
   const page=await browser.newPage({viewport:{width,height:width===390?844:768},hasTouch:width<1000});
   const errors=[];page.on('pageerror',e=>errors.push(e.message));
   page.on('dialog',d=>d.accept());
   await page.goto('http://127.0.0.1:8767/apps/construct-lab/');
   const fit=async()=>assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'CONSTRUCT LAB horizontal overflow '+width);
   const select=async i=>{
    if(!await page.locator('#lesson').isVisible())await click('problem');
    await page.locator('#lesson').selectOption(String(i));
   };
   const click=async id=>page.locator('#'+id).click();
   await page.locator('#board').waitFor();await fit();
   // FIG-LABEL-03A regression: the angle vertex O belongs on the exterior bisector.
   await select(10);
   await page.evaluate(()=>document.fonts.ready);
   const labelCheck=await page.evaluate(()=>{
    const nodes=[...document.querySelectorAll('#drawing text[data-label-kind="point"]')];
    return nodes.map(e=>{const b=e.getBBox(),p=P(+e.dataset.pointX,+e.dataset.pointY),c=P(b.x+b.width/2,b.y+b.height/2);return {name:e.textContent,pass:e.dataset.labelClearance,dx:c.x-p.x,dy:c.y-p.y,style:getComputedStyle(e).fontStyle,gap:labelPointGap(b,p),height:b.height}});
   });
   const o=labelCheck.find(q=>q.name==='O');
   assert.ok(o&&o.dx<0&&Math.abs(o.dy)<.15,'angle vertex O must be on exterior bisector '+JSON.stringify(labelCheck));
   assert.ok(labelCheck.length>=3&&labelCheck.every(q=>q.pass==='pass'&&q.style==='normal'&&q.gap>=.5*q.height),'measured initial angle labels '+JSON.stringify(labelCheck));
   await select(0);
   await click('compass');
   {
    const quick=page.locator('#quickUndo');
    assert.ok(await quick.isVisible(),'contextual undo visible at '+width);
    assert.ok(await quick.isDisabled(),'empty history');
    assert.deepEqual(await page.locator('#toolsContext').evaluate(e=>[...e.querySelectorAll('button')].filter(b=>!b.hidden&&getComputedStyle(b).display!=='none').map(b=>b.id)),['lock','circleNow','dockToggle','quickUndo']);
    const dock=await page.locator('#dockToggle').boundingBox(),undoBox=await quick.boundingBox();
    assert.ok(Math.abs(dock.y-undoBox.y)<2&&undoBox.x>dock.x,'quick undo beside auxiliary operation at '+width);
    await click('circleNow');await click('circleNow');
    assert.ok(await quick.isEnabled());
    await click('quickUndo');assert.equal(await page.evaluate(()=>shapes.length),1);
    await click('quickUndo');assert.equal(await page.evaluate(()=>shapes.length),0);
    assert.ok(await quick.isDisabled());
    await click('ruler');assert.ok(await quick.isVisible());
    await click('rulerDraw');await click('quickUndo');assert.equal(await page.evaluate(()=>shapes.length),0);
    await click('point');assert.ok(!(await quick.isVisible()));
    if(width>=820)assert.ok(await page.locator('#undo').isVisible(),'original desktop undo remains available');
    await fit();
   }
   await select(0);
   for(const img of await page.locator('.official-brand img').all())assert.ok(await img.evaluate(e=>e.complete&&e.naturalWidth>0),'official brand');
   for(const lang of ['Ja','En','Zh']){
    await click('appSettingsLabel');await click('lang'+lang);await click('appSettingsLabel');await select(9);await fit();
    await click('hintOpen');await click('hintNext');await click('hintNext');
    assert.ok(await page.locator('#hintNext').isDisabled());assert.ok(await page.locator('#hintPanel').isVisible());
    assert.equal(await page.evaluate(()=>shapes.length),0);
    await click('hintClose');await click('hint');assert.equal(await page.evaluate(()=>demostep),0);await click('nextStep');await click('prevStep');await click('exitDemo');
    await click('whyOpen');await click('whyNext');await click('whyNext');assert.ok(await page.locator('#whyNext').isDisabled());await click('whyClose');
    await click('focusMenu');
    const expected=require('./qa/construct-lessons.json');
    assert.deepEqual(await page.evaluate(()=>lessonOrder.map(i=>({id:i,title:originals[i].title,group:originals[i].group,graded:gradedIds.includes(i)}))),expected,'reviewed curriculum and stable record IDs');
    assert.equal(new Set(expected.map(x=>x.id)).size,expected.length);
    assert.equal(await page.locator('.map-task').count(),expected.length);
    assert.deepEqual(await page.locator('.map-task span:first-child').allTextContents(),await page.evaluate(()=>lessonOrder.map(i=>tr(originals[i].title))),'translated map lists each reviewed lesson once');
    await fit();await click('mapClose');
    await select(45);await click('variantBtn');assert.ok(await page.evaluate(()=>variantInfo!==null));await click('originalBtn');assert.equal(await page.evaluate(()=>variantInfo),null);
    await page.locator('#judgeMode').selectOption('exam');
    await page.evaluate(()=>{shapes=L[index].demoPlan.flatMap(s=>s.shapes);candidateCache=null;render()});
    await click('check');assert.ok(await page.locator('#traceResult').isVisible());assert.ok(await page.evaluate(()=>traceCheck(index,shapes)));
    await click('caIssue');
    await page.fill('#caName','Example XYZ');
    await page.waitForSelector('#caImage:not([hidden])');
    assert.deepEqual(await page.locator('#caImage').evaluate(async img=>{
     await img.decode();
     return [img.naturalWidth,img.naturalHeight,img.src===document.querySelector('#caSave').href,JSON.stringify(localStorage).includes('Example XYZ')];
    }),[2400,1600,true,false]);
    await click('caClose');
    await click('dismiss');await page.evaluate(()=>markHelp());await click('check');
    assert.equal(await page.locator('#caIssue').count(),0);
    await fit();
   }
   await select(1);await click('ruler');await page.locator('#board').scrollIntoViewIfNeeded();
   const dragHandle=async (h,which,p)=>{
    const coords=await page.evaluate(({h,which,p})=>{let e=document.querySelector('[data-h="'+h+'"]'),b=e.getBoundingClientRect(),v=svg.createSVGPoint();v.x=p.x-ruler[which].x;v.y=p.y-ruler[which].y;const m=svg.getScreenCTM();return {x:b.x+b.width/2,y:b.y+b.height/2,dx:m.a*v.x+m.c*v.y,dy:m.b*v.x+m.d*v.y}},{h,which,p});
    await page.mouse.move(coords.x,coords.y);await page.mouse.down();await page.mouse.move(coords.x+coords.dx,coords.y+coords.dy,{steps:12});await page.mouse.up();
   };
   if(width===1366){
    const [a,b]=await page.evaluate(()=>L[index].base.filter(x=>x.k==='p').map(x=>x.p));
    await dragHandle('ra','a',a);await dragHandle('rb','b',b);
    assert.ok(await page.evaluate(()=>dist(ruler.a,L[index].base[0].p)<.01&&dist(ruler.b,L[index].base[1].p)<.01),'ruler snaps exactly');
    await click('rulerDraw');await click('check');assert.ok(await page.evaluate(()=>resultFor(index,shapes).ok===1));
   }
   if(width===390){
    await select(0);await click('point');await page.locator('#board').scrollIntoViewIfNeeded();
    const p=await page.evaluate(()=>{const v=svg.createSVGPoint();v.x=300;v.y=250;const q=v.matrixTransform(svg.getScreenCTM());return {x:q.x,y:q.y}});
    await page.touchscreen.tap(p.x,p.y);assert.equal(await page.evaluate(()=>shapes.filter(s=>s.k==='p').length),1);
   }
   assert.deepEqual(errors,[]);console.log('CONSTRUCT LAB PASS',width,'ja/en/zh');await page.close();
  }
 }finally{await browser.close()}
};
if(require.main===module)module.exports().catch(e=>{console.error(e);process.exitCode=1});
