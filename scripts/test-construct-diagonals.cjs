'use strict';
// Serve the portal root on 8767, then run node scripts/test-construct-diagonals.cjs.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');

async function checkDiagonals(){
 const browser=await chromium.launch();
 try{
  const page=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,reducedMotion:'reduce'});
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.goto('http://127.0.0.1:8767/apps/construct-lab/');
  await page.evaluate(()=>document.fonts.ready);
  const result=await page.evaluate(()=>{
   const issues=[];
   const expected={14:1,15:2,16:3,17:3,20:1,21:2,22:1,26:1,27:2,28:2,29:2,31:2,32:2,33:1,34:3,35:3,
    36:1,37:1,41:1,42:1,43:1,45:1,47:2,48:1,49:2,50:2,52:1,53:1,54:2,56:1,59:2,60:2,66:2};
   const length=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
   const through=(s,p)=>s.k==='l'&&Math.abs((s.b.x-s.a.x)*(p.y-s.a.y)-(s.b.y-s.a.y)*(p.x-s.a.x))<1e-5&&
    (s.inf||Math.abs(length(s.a,p)+length(s.b,p)-length(s.a,s.b))<1e-5);
   const joins=(s,a,b)=>through(s,a)&&through(s,b);
   const erected=new Set([20,21,26,27,29,31,32,34,35,41,49,50]);
   let examples=0,diamonds=0,original=0,triangles=0,originalTriangles=0;
   for(const slug of Object.keys(expected)){
    const i=+slug;
    for(let k=0;k<=(variantAllowed(i)?4:0);k++){
     load(i,k?{serial:k}:null);
     const l=L[i],plan=l.demoPlan,ss=plan.flatMap(s=>s.shapes);
     const check=(ok,msg)=>{if(!ok)issues.push([i,k,msg])};
     examples++;
     check(plan.filter(s=>s.altitude).length===Number(erected.has(i)),'missing or misplaced altitude');
     check(plan.filter(s=>s.diagonal).length===expected[i]-Number(erected.has(i)),'missing diagonal');
     check(resultFor(i,ss).ok===l.targets.length&&traceCheck(i,ss),'demo cannot be reconstructed');
     const before=l.base.slice();
     for(const [n,step] of plan.entries()){
      if(step.altitude){
       triangles++;if(!k)originalTriangles++;
       const [a,v,b]=step.figure.vertices,m={x:(a.x+b.x)/2,y:(a.y+b.y)/2};
       check(length(m,v)>1&&Math.abs(length(a,v)-length(b,v))<1e-5,'unequal legs');
       check(before.some(s=>s.k==='p'&&length(s.p,m)<1e-5),'midpoint must be known');
       check([[a,v],[v,b],[a,b]].every(([x,y])=>before.some(s=>joins(s,x,y))),'altitude before triangle');
       check(!before.some(s=>joins(s,v,m))&&joins(step.shapes[0],v,m),'premature or wrong altitude');
       check(Math.abs((a.x-b.x)*(v.x-m.x)+(a.y-b.y)*(v.y-m.y))<1e-5,'not perpendicular');
       check(plan[n-1].marks==='equalLegs'&&plan[n-1].words.ja.includes('二等辺三角形')&&step.words.ja.includes('中点'),'missing isosceles pause');
       if(!k){
        demostep=n-1;updateDemo();
        check(drawing.querySelectorAll('[data-property="equalLegs"]').length===9,'missing equality marks');
        demostep=n;updateDemo();
        check(drawing.querySelectorAll('[data-property="altitude"]').length===12,'missing right angle');
       }
      }
      if(step.diagonal){
       diamonds++;if(!k)original++;
       const v=step.figure.vertices,[a,p,b,q]=v;
       const [u,w]=step.figure.role==='angle'?[a,b]:[p,q];
       const sides=v.map((x,j)=>length(x,v[(j+1)%4]));
       check(Math.min(...sides)>1&&Math.max(...sides)-Math.min(...sides)<1e-5,'unequal sides');
       check(v.every((x,j)=>before.some(s=>joins(s,x,v[(j+1)%4]))),'diagonal before all four sides');
       check(!before.some(s=>joins(s,u,w))&&joins(step.shapes[0],u,w),'premature or wrong diagonal');
       check(length({x:a.x+b.x,y:a.y+b.y},{x:p.x+q.x,y:p.y+q.y})<1e-5,'not opposite vertices');
       check(Math.abs((a.x-b.x)*(p.x-q.x)+(a.y-b.y)*(p.y-q.y))<1e-5,'not perpendicular');
       check(plan[n-1].marks==='sides'&&plan[n-1].figure===step.figure,'no rhombus pause');
       check(step.words.ja.includes('対角線')&&plan.slice(0,n).some(s=>s.words?.ja.includes('ひし形')),'missing instruction');
       if(!k){
        demostep=n-1;updateDemo();
        check(drawing.querySelectorAll('[data-property="sides"]').length>=8,'missing equal signs');
        demostep=n;updateDemo();
        check(drawing.querySelectorAll('[data-property="'+step.marks+'"]').length>4,'missing diagonal marks');
       }
      }
      if(step.words)check(['ja','en','zh'].every(lang=>step.words[lang]&&!step.words[lang].includes('undefined')),'missing translation');
      before.push(...step.shapes);
     }
     if(!k)endDemo();
    }
   }
   for(const i of [6,9,10,12,72]){
    const plan=originals[i].demoPlan;
    const sides=plan.findIndex(s=>s.marks==='sides');
    const diagonal=plan.findIndex((s,n)=>n>sides&&s.kind==='l');
    if(sides<0||diagonal<=sides||!plan.slice(sides+1).some(s=>actionText(s).includes('対角線')))issues.push([i,'basic order']);
   }
   return {examples,diamonds,original,triangles,originalTriangles,issues};
  });
  assert.deepEqual(errors,[]);
  assert.deepEqual(result.issues,[],JSON.stringify(result.issues.slice(0,12)));
  assert.equal(result.original,43);
  assert.equal(result.originalTriangles,12);
  assert.equal(result.diamonds+result.triangles,223);
  console.log('CONSTRUCT DIAGONALS PASS',result);
 }finally{await browser.close()}
}
module.exports=checkDiagonals;
if(require.main===module)checkDiagonals().catch(e=>{console.error(e);process.exitCode=1});
