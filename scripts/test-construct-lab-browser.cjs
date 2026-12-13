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
   if(width>=820){
    for(const id of ['mobileTask','mobileMore','mobileZoom'])assert.ok(!(await page.locator('#'+id).isVisible()),id+' must not appear in desktop layout');
    for(const id of ['style','fill','reset','export','focus','full'])assert.ok(await page.locator('#'+id).isVisible(),id+' remains visible in desktop layout');
    assert.equal(await page.locator('.panel #lesson').count(),1);
    assert.equal(await page.locator('.panel #prompt').count(),1);
    assert.equal(await page.locator('#board').getAttribute('viewBox'),'0 0 1000 600');
    assert.ok(await page.evaluate(()=>{const r=svg.getBoundingClientRect();return Math.abs(tolerance()-Math.min(38,13/Math.max(.01,Math.min(r.width/W,r.height/H))))<1e-8}),'desktop snap tolerance unchanged');
   }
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
   for(const img of await page.locator('.official-brand img').all())assert.ok(await img.evaluate(e=>e.complete&&e.naturalWidth>0),'official brand');
   for(const lang of ['Ja','En','Zh']){
    await click('lang'+lang);await select(9);await fit();
    await click('hintOpen');await click('hintNext');await click('hintNext');
    assert.ok(await page.locator('#hintNext').isDisabled());assert.ok(await page.locator('#hintPanel').isVisible());
    assert.equal(await page.evaluate(()=>shapes.length),0);
    await click('hintClose');await click('hint');assert.equal(await page.evaluate(()=>demostep),0);await click('nextStep');await click('prevStep');await click('exitDemo');
    await click('whyOpen');await click('whyNext');await click('whyNext');assert.ok(await page.locator('#whyNext').isDisabled());await click('whyClose');
    await click('mapOpen');assert.equal(await page.locator('.map-task').count(),72);await fit();await click('mapClose');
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
    await select(0);await fit();
    assert.equal(await page.locator('#mobileTask #lesson').count(),1);
    assert.equal(await page.locator('#mobileTask #prompt').count(),1);
    assert.ok(await page.locator('#mobileMore').isVisible());
    assert.ok(!(await page.locator('#export').isVisible()));
    await click('mobileMore');assert.ok(await page.locator('#export').isVisible());await fit();await click('mobileMore');
    const ratio=await page.locator('#board').evaluate(e=>e.clientWidth/e.clientHeight);
    assert.ok(Math.abs(ratio-5/3)<.05,'no letterbox '+ratio);
    await click('mobileZoomIn');assert.equal(await page.locator('#mobileZoomReadout').textContent(),'1.5×');
    await click('mobilePan');
    await page.locator('#board').scrollIntoViewIfNeeded();
    const board=await page.locator('#board').boundingBox();
    const cdp=await page.context().newCDPSession(page);
    const touch=async (type,x,y)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x,y}]});
    const before=await page.evaluate(()=>mobileView.x);
    await touch('touchStart',board.x+board.width/2,board.y+board.height/2);
    await touch('touchMove',board.x+board.width/2+35,board.y+board.height/2);
    await touch('touchEnd',0,0);
    assert.ok(await page.evaluate(x=>mobileView.x<x&&shapes.length===0,before),'pan changes viewport only');
    await click('mobileZoomOut');assert.equal(await page.locator('#mobileZoomReadout').textContent(),'1×');
    await click('ruler');await page.locator('#board').scrollIntoViewIfNeeded();
    const grab=await page.evaluate(()=>{const q=rulerParts().ha,v=svg.createSVGPoint();v.x=q.x;v.y=q.y+40;const s=v.matrixTransform(svg.getScreenCTM());return {x:s.x,y:s.y,a:{...ruler.a},b:{...ruler.b}}});
    await touch('touchStart',grab.x,grab.y);
    assert.equal(await page.evaluate(()=>drag?.h),'ra','touch outside the visible handle still grabs nearest endpoint');
    await touch('touchMove',grab.x-30,grab.y-12);
    await touch('touchEnd',0,0);
    assert.ok(await page.evaluate(g=>dist(ruler.a,g.a)>10&&dist(ruler.b,g.b)<.01&&shapes.length===0,grab),'only intended endpoint moved');
    await cdp.detach();await fit();
    await select(0);await click('point');await page.locator('#board').scrollIntoViewIfNeeded();
    const p=await page.evaluate(()=>{const v=svg.createSVGPoint();v.x=300;v.y=250;const q=v.matrixTransform(svg.getScreenCTM());return {x:q.x,y:q.y}});
    await page.touchscreen.tap(p.x,p.y);assert.equal(await page.evaluate(()=>shapes.filter(s=>s.k==='p').length),1);
   }
   assert.deepEqual(errors,[]);console.log('CONSTRUCT LAB PASS',width,'ja/en/zh');await page.close();
  }
 }finally{await browser.close()}
};
if(require.main===module)module.exports().catch(e=>{console.error(e);process.exitCode=1});
