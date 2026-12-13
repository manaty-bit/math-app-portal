'use strict';
const assert=require('node:assert/strict');
const {chromium}=require('playwright');

module.exports=async function testCompactWorkspace(){
 const browser=await chromium.launch();
 try{
  for(const [width,height] of [[667,375],[844,390]]){
   const page=await browser.newPage({viewport:{width,height},hasTouch:true,isMobile:true});
   const errors=[];
   page.on('pageerror',error=>errors.push(error.message));
   await page.goto('http://127.0.0.1:8767/apps/construct-lab/');
   const click=id=>page.locator('#'+id).click();
   const r=await page.locator('#board').boundingBox();
   assert.ok(r.y+r.height<=height,'landscape board stays inside the initial viewport');
   const fit=()=>page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1);
   assert.equal(await fit(),true);
   for(const tool of ['ruler','compass']){
    await click(tool);
    assert.ok(await page.evaluate(()=>document.querySelector('#board').getScreenCTM().d*600)>=215,
      width+'px landscape has at least 215px of drawn height with '+tool);
   }
   await click('workspaceOpen');
   assert.ok(await page.locator('#workspaceOptions').evaluate(el=>el.open));
   assert.ok(await page.locator('#undo').isVisible());
   assert.ok(await page.locator('#roleWrap').isVisible());
   await page.locator('#workspaceOptionsLabel').click();

   const cdp=await page.context().newCDPSession(page);
   const drag=async (kind,delta,offset={x:0,y:0},cancel=false)=>{
    const p=await page.evaluate(({kind,offset})=>{
      const grip=document.querySelector('#instrument circle[data-h="'+kind+'"]');
      const pt=svg.createSVGPoint();pt.x=grip.cx.baseVal.value;pt.y=grip.cy.baseVal.value;
      const q=pt.matrixTransform(svg.getScreenCTM());
      return {x:q.x+offset.x,y:q.y+offset.y};
    },{kind,offset});
    await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[p]});
    assert.equal(await page.evaluate(()=>drag?.h),kind,'touch captured the intended grip');
    for(let i=1;i<=7;i++){
      await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:p.x+delta.x*i/7,y:p.y+delta.y*i/7}]});
    }
    await cdp.send('Input.dispatchTouchEvent',{type:cancel?'touchCancel':'touchEnd',touchPoints:[]});
   };
   await click('ruler');
   await drag('rbody',{x:18,y:0},{x:0,y:0});
   assert.ok(await page.evaluate(()=>ruler.a.x>320&&shapes.length===0),'middle grip translates without making a mark');
   await drag('rtip',{x:23,y:0},{x:-11,y:0});
   assert.ok(await page.evaluate(()=>rulerPenT>0&&shapes.length===0),'lead adjusts start without drawing');
   const start=await page.evaluate(()=>rulerParts().tip);
   await drag('rp',{x:35,y:0},{x:0,y:-3});
   assert.ok(await page.evaluate(p=>shapes.length===1&&shapes[0].k==='l'&&dist(shapes[0].a,p)<.01,start),'pencil cap draws from the selected point');

   await click('compass');
   const originalAngle=await page.evaluate(()=>comp.a);
   await drag('turn',{x:-12,y:-12},{x:0,y:0});
   assert.ok(await page.evaluate(a=>Math.abs(comp.a-a)>.02&&shapes.length===1,originalAngle),'pencil middle changes direction without an arc');
   const beforeCancel=await page.evaluate(()=>comp.a);
   await drag('rotate',{x:13,y:14},{x:0,y:0},true);
   assert.ok(await page.evaluate(a=>comp.a===a&&shapes.length===1,beforeCancel),'touch cancellation restores the pose');
   await drag('rotate',{x:15,y:13});
   assert.ok(await page.evaluate(()=>shapes.length===2&&shapes[1].k==='c'&&Math.abs(shapes[1].sweep)<2*Math.PI),'pencil cap draws only the swept arc');

   const alternatives=await page.evaluate(()=>{
     // Reconstruct the same perpendicular bisector with two possible radii and either line role.
     const task=L[9], [a,b]=task.base.filter(x=>x.k==='p').map(x=>x.p);
     return [190,225].flatMap(radius=>[true,false].map(aux=>{
       const ca=circ(a,radius), cb=circ(b,radius);
       const [p,q]=intersect(ca,cb);
       const answer=[{...ca,aux:!aux,color:'#444'}, {...cb,aux,color:'#245c90'}, {...ln(p,q,true),aux,color:'#ff0000'}];
       return [resultFor(9,answer).ok,traceCheck(9,answer)];
     }));
   });
   assert.deepEqual(alternatives,[[1,true],[1,true],[1,true],[1,true]]);
   await click('focus');
   assert.ok(await page.locator('#tools #toolsEdit').count(),'focus mode keeps edit controls available');
   await click('focus');
   assert.ok(await page.locator('#workspaceOptions #toolsEdit').count(),'compact mode restores the settings panel');
   assert.equal(await fit(),true);
   assert.deepEqual(errors,[]);
   console.log('CONSTRUCT WORKSPACE PASS',width,height,'touch drag / multiple mathematical routes / layout');
   await page.close();
  }
 }finally{await browser.close();}
};
if(require.main===module)module.exports().catch(error=>{console.error(error);process.exitCode=1});
