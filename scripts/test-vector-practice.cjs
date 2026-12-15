const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const {resolve}=require('node:path');
(async()=>{
 const b=await chromium.launch();
 try{
  for(const [width,height] of [[320,568],[390,844],[844,390],[1366,768]]){
   const p=await b.newPage({viewport:{width,height}});
   const errors=[],external=[];p.on('pageerror',e=>errors.push(e.message));p.on('request',r=>{if(/^https?:/.test(r.url()))external.push(r.url())});
   await p.addInitScript(()=>{let seed=991;Math.random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};localStorage.setItem('vector-preview-record',JSON.stringify({space:{n:9,ok:7}}));});
   await p.goto(pathToFileURL(resolve(__dirname,'../apps/vector-lab/index.html')).href);
   const checks=await p.evaluate(()=>{
    const eps=1e-8,F=(x,y)=>Math.abs(x-y)<eps;
    if(!F(det([.5,1],[1,2]),0)||!F(dot([1,2],[-2,1]),0)||!F(dot([0,0],[1,3]),0))throw Error('dependence or inner product');
    const T=presets.triangle;
    for(const q of [[0,0],[1,0],[0,1],[.5,.5]])if(!T.inside(...q,1,eps)||T.strict(...q,1,eps))throw Error('boundary');
    if(!T.strict(.25,.25,1,eps)||T.inside(.51,.5,1,eps))throw Error('interior / exterior');
    const a=[1,2,3],d=[-3,0,2],cross=[4,-11,6];
    if(JSON.stringify(cross3(a,d))!==JSON.stringify(cross)||!cross3(d,a).every((v,i)=>v===-cross[i]))throw Error('orientation');
    if(!F(Math.sqrt(173),Math.sqrt(cross.reduce((s,c)=>s+c*c,0)))||!F(dot(cross,[1,-2,0]),26))throw Error('area volume');
    const vec=s=>[...s.matchAll(/\(([-\d., ]+)\)/g)].map(x=>x[1].split(',').map(Number));
    let n=0;
    for(const scope of ['train','advtrain']){
     show(scope);
     for(const kind of (scope==='train'?['basic','region','coef','space']:['all']))for(const l of ['basic','standard'])for(let j=0;j<80;j++){
      topic=kind;level=l;const q=makeQ(),[a,b,c]=vec(q.text);
      if(!q.options.includes(q.correct)||new Set(q.options).size!==q.options.length)throw Error('invalid options');
      if(q.text.includes('a⃗ + b⃗')&&q.correct!==pair(a.map((v,i)=>v+b[i])))throw Error('sum');
      if(q.text.includes('内積 a⃗')&&!F(+q.correct,a[0]*b[0]+a[1]*b[1]))throw Error('dot');
      if(q.text.includes('平行六面体の体積')){
       const [x,y,z]=a,[r,s,t]=b,[u,v,w]=c;
       if(!F(+q.correct,Math.abs(x*(s*w-t*v)-y*(r*w-t*u)+z*(r*v-s*u))))throw Error('volume');
      }
      if(q.text.includes('四面体 OABC')&&q.kind==='space'){
       const m=q.text.match(/([-\d.]+)a⃗ \+ ([-\d.]+)b⃗ \+ ([-\d.]+)c⃗/).slice(1).map(Number);
       if(q.correct!==(m.every(x=>x>=0)&&m.reduce((a,b)=>a+b,0)<=1?'ある':'ない'))throw Error('space boundary');
      }
      n++;
     }
    }
    show('train');topic='basic';resetPractice();training();
    return n;
   });
   const snap=()=>p.evaluate(()=>practice.snapshot());
   const pick=correct=>p.evaluate(flag=>document.querySelector('[data-q="'+question.options.findIndex(o=>(o===question.correct)===flag)+'"]').click(),correct);
   await pick(true);await p.locator('#next').click();
   await p.locator('#vectorHint').click();await pick(true);assert.equal((await snap()).combo,1);
   await p.locator('#next').click();await pick(false);await pick(false);await pick(true);
   await p.locator('#next').click();await p.locator('#vectorReveal').click();await pick(true);
   const s=await snap();assert.deepEqual([s.problems,s.selfCorrect,s.hintCorrect,s.retryCorrect,s.answersViewed,s.wrongAttempts,s.rate,s.selfRate],[4,1,1,1,1,1,.75,.25]);
   await p.locator('#finishPractice').click();assert.equal((await snap()).closed,true);
   assert.deepEqual(await p.evaluate(()=>JSON.parse(localStorage.getItem('vector-preview-record'))),{space:{n:9,ok:7},basic:{n:4,ok:2}});
   await p.evaluate(()=>{show('region');const a=practice.snapshot();R.s=.5;R.t=.5;region();if(practice.snapshot().problems!==a.problems)throw Error('region scored')});
   assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
   assert.deepEqual(errors,[]);assert.deepEqual(external,[]);
   console.log('VECTOR LAB',width,height,checks);
   await p.close();
  }
 }finally{await b.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
