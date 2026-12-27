'use strict';
// Run with the portal served on port 8767. Include every generated rotation at phone width.
const {chromium} = require('playwright');
const assert = require('node:assert/strict');

async function checkExplanations(){
 const browser=await chromium.launch();
 try{
  for(const [width,height] of [[390,844],[320,568],[375,667],[667,375],[844,390],[768,1024],[1024,768],[1366,768],[1920,1080]]){
   const page=await browser.newPage({viewport:{width,height},hasTouch:width<=844,reducedMotion:'reduce'});
   const errors=[];
   page.on('pageerror',error=>errors.push(error.message));
   await page.goto('http://127.0.0.1:8767/apps/construct-lab/');
   await page.evaluate(()=>document.fonts.ready);
   const stats=await page.evaluate(rotations=>{
    const issues=[];
    let lessons=0,variants=0,frames=0,labels=0;
    setAppearance('theme',innerWidth<768?'dark':'light');
    const center=b=>({x:b.x+b.width/2,y:b.y+b.height/2});
    const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
    const overlaps=(a,b)=>a.left<b.right&&a.right>b.left&&a.top<b.bottom&&a.bottom>b.top;
    for(const i of lessonOrder){
     if(!originals[i].demoPlan.length)continue;
     lessons++;
     for(let serial=0;serial<=(rotations&&variantAllowed(i)?4:0);serial++){
      if(serial)variants++;
      load(i,serial?{serial}:null);
      const l=L[i],plan=activePlan(),given=l.demoBase||l.base,initial=JSON.stringify([shapes,history,boardView]);
      const positions=new Map();
      const check=(ok,why)=>{if(!ok&&issues.length<30)issues.push([i,serial,demostep,whyLevel,why])};
      function measure(){
       frames++;
       const boxes=[],visible=new Set();
       const zones=['drawer','rail','tools','boardViewControls','focusAppHeader'].map(id=>$(id).getBoundingClientRect());
       const dots=[...drawing.querySelectorAll('circle:not([fill="none"])')].map(e=>e.getBoundingClientRect());
       const m=drawing.getScreenCTM();
       const expected=[...given,...plan.slice(0,demostep<0?plan.length:demostep+1).flatMap(s=>s.shapes)]
        .filter(s=>s.k==='p'&&s.label);
       for(const e of drawing.querySelectorAll('[data-label-kind="point"]')){
        labels++;
        const name=e.textContent,s=expected.find(q=>q.label===name);
        check(s&&!visible.has(name),name+' unexpected or duplicate');
        if(!s)continue;
        visible.add(name);
        const p=new DOMPoint(s.p.x,s.p.y).matrixTransform(m),r=e.getBoundingClientRect(),c=center(r);
        const dot=dots.find(b=>distance(center(b),p)<.1);
        check(dot,name+' missing dot at the constructed position');
        if(!dot)continue;
        const d=distance(p,c),first=positions.get(name);
        if(first)check(distance(c,first)<.6,name+' shifted between frames');
        else positions.set(name,c);
        check(r.width>0&&r.height>0&&d<=2.1*r.height,name+' too far from point');
        check(dots.every(b=>distance(center(b),c)>=d-.05&&!overlaps(b,r)),name+' ambiguous or covering a point');
        check(boxes.every(b=>!overlaps(b,r)),name+' labels overlap');
        boxes.push(r);
        for(const b of [dot,r]){
         check(b.left>=0&&b.top>=0&&b.right<=innerWidth&&b.bottom<=innerHeight,name+' clipped');
         check(!zones.some(z=>overlaps(b,z)),name+' behind controls');
        }
        const backed=e.dataset.labelClearance==='backed';
        check(e.dataset.labelClearance==='pass'||(backed&&drawing.querySelector('[data-label-backing="'+name+'"]')),name+' clearance');
        if(backed||d>1.8*r.height){
         const attached=[...drawing.querySelectorAll('line[data-label-leader]')].some(line=>{
          const start=new DOMPoint(line.x1.baseVal.value,line.y1.baseVal.value).matrixTransform(m);
          return distance(start,p)<Math.min(d,.55*r.height+dot.width/2)&&distance(start,c)<d;
         });
         check(attached,name+' missing leader');
        }
       }
       if(demostep>=0)check(visible.size===expected.length,'missing step labels');
       const step=plan[demostep];
       if(!l.master&&step?.kind==='p'){
        const ring=instrument.querySelector('circle')?.getBoundingClientRect();
        const p=new DOMPoint(step.shapes[0].p.x,step.shapes[0].p.y).matrixTransform(m);
        check(ring&&distance(center(ring),p)<.1&&dots.every(b=>distance(center(b),p)<.1||distance(center(b),p)>ring.width/2),'wrong highlight');
       }
      }
      $('hint').click();measure();
      for(let n=1;n<plan.length;n++){$('nextStep').click();measure()}
      if(reasonSets[i]){
       $('whyOpen').click();measure();
       for(let n=1;n<reasonSets[i].length;n++){$('whyNext').click();measure()}
      }
      $('dismiss').click();
      check(!drawing.hasAttribute('transform')&&!instrument.hasAttribute('transform'),'example transform leaked');
      check(initial===JSON.stringify([shapes,history,boardView]),'changed student drawing or viewport');
     }
    }
    load(43);$('viewIn').click();const view=JSON.stringify(boardView);
    $('hint').click();const fit=boardView.zoom===1;
    for(let n=1;n<activePlan().length;n++)$('nextStep').click();
    const last=drawing.innerHTML;
    $('prevStep').click();$('nextStep').click();
    const same=last===drawing.innerHTML;
    $('exitDemo').click();
    if(!fit||!same||view!==JSON.stringify(boardView))issues.push('back, forward or zoom restoration');
    return {lessons,variants,frames,labels,issues};
   },width===390);
   assert.deepEqual(errors,[]);
   assert.equal(stats.lessons,72);
   assert.equal(stats.variants,width===390?184:0);
   assert.ok(stats.frames>=830&&stats.labels>=3801);
   assert.deepEqual(stats.issues,[],width+' '+JSON.stringify(stats.issues.slice(0,12)));
   console.log('CONSTRUCT EXPLANATIONS PASS',width,height,stats.frames,'frames',stats.labels,'labels');
   await page.close();
  }
 }finally{await browser.close()}
}
module.exports=checkExplanations;
if(require.main===module)checkExplanations().catch(e=>{console.error(e);process.exitCode=1});
