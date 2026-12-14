const assert=require('node:assert/strict');
const {chromium}=require('playwright');
module.exports=async function(){
 const browser=await chromium.launch();
 try{
  for(const width of [390,820,1366]){
   const page=await browser.newPage({viewport:{width,height:width===390?844:768},hasTouch:width<1000});
   const errors=[];page.on('pageerror',e=>errors.push(e.message));
   page.on('dialog',d=>d.accept());
   await page.goto('http://127.0.0.1:8767/apps/construct-lab/');
   const fit=async()=>assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'CONSTRUCT LAB horizontal overflow '+width);
   const select=async i=>page.locator('#lesson').selectOption(String(i));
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
   if(width===390){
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
    await fit();
    await click('compass');await click('focus');
    assert.ok(!(await quick.isVisible()),'quick undo hidden in focus layout');
    assert.ok(await page.locator('#undo').isVisible(),'focus layout exposes original undo');
    await click('focus');assert.ok(await quick.isVisible());
   }else{
    const quick=page.locator('#quickUndo'),undo=page.locator('#undo'),redo=page.locator('#redo');
    assert.ok(!(await quick.isVisible()),'duplicate undo hidden on desktop '+width);
    assert.ok(await undo.isVisible()&&await redo.isVisible(),'original desktop controls remain visible');
    await click('circleNow');await click('circleNow');
    await click('undo');assert.equal(await page.evaluate(()=>shapes.length),1);
    await click('redo');assert.equal(await page.evaluate(()=>shapes.length),2);
    await click('undo');await click('undo');assert.equal(await page.evaluate(()=>shapes.length),0);
    await click('ruler');assert.ok(!(await quick.isVisible()));
    await click('rulerDraw');await click('undo');assert.equal(await page.evaluate(()=>shapes.length),0);
    await fit();
   }
   await select(0);
   for(const img of await page.locator('.official-brand img').all())assert.ok(await img.evaluate(e=>e.complete&&e.naturalWidth>0),'official brand');
   for(const lang of ['Ja','En','Zh']){
    await click('lang'+lang);await select(9);await fit();
    await click('hintOpen');await click('hintNext');await click('hintNext');
    assert.ok(await page.locator('#hintNext').isDisabled());assert.ok(await page.locator('#hintPanel').isVisible());
    assert.equal(await page.evaluate(()=>shapes.length),0);
    await click('hintClose');await click('hint');assert.equal(await page.evaluate(()=>demostep),0);await click('nextStep');await click('prevStep');await click('exitDemo');
    await click('whyOpen');await click('whyNext');await click('whyNext');assert.ok(await page.locator('#whyNext').isDisabled());await click('whyClose');
    await click('mapOpen');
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
