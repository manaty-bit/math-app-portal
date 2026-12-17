const assert=require('node:assert/strict'),fs=require('node:fs/promises'),path=require('node:path');
const {chromium}=require('playwright');
const root=path.join(__dirname,'..'),origin='http://stat-lab.test';
const type={'.css':'text/css','.html':'text/html','.js':'text/javascript','.svg':'image/svg+xml','.woff2':'font/woff2'};
(async()=>{
 const b=await chromium.launch();
 try{
  for(const [width,height] of [[320,568],[390,844],[844,390],[1366,768]]){
   const p=await b.newPage({viewport:{width,height}}), errors=[], external=[];
   p.on('pageerror',e=>errors.push(e.message));p.on('request',r=>{if(/^https?:/.test(r.url())&&!r.url().startsWith(origin+'/'))external.push(r.url())});
   await p.addInitScript(()=>{let seed=876516;Math.random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};if(!sessionStorage.getItem('fixture')){sessionStorage.setItem('fixture','1');localStorage.setItem('stat-lab-study-v1',JSON.stringify({'quick:prob':{n:7,c:5,miss:2}}));}});
   await p.route(origin+'/**',async r=>{
    let name=new URL(r.request().url()).pathname;if(name.endsWith('/'))name+='index.html';
    const f=path.resolve(root,'.'+name);if(!f.startsWith(root+path.sep))return r.fulfill({status:404});
    try{
     let body=await fs.readFile(f);
     if(name==='/previews/stat-lab-v2/app.js'){
      const anchor='if(params.has("lab"))';
      assert.ok(body.toString().includes(anchor));
      const bridge='window.statFixture={snap:()=>practice.snapshot(),question:()=>current,cases:()=>examCompleted,start,exam:E.exam,section:S.build};\n';
      body=body.toString().replace(anchor,bridge+anchor);
     }
     await r.fulfill({body,contentType:type[path.extname(f)]||'application/octet-stream'});
    }catch(e){await r.fulfill({status:404});if(e.code!=='ENOENT')throw e;}
   });
   const base=origin+'/previews/stat-lab-v2/';
   await p.goto(base+'?mode=exam');
   const size=await p.evaluate(()=>{
    const near=(a,b,t=1e-7)=>{if(!Number.isFinite(a)||Math.abs(a-b)>t)throw Error(a+' != '+b)};
    const {section,exam}=statFixture, {normalize,numeric}=STAT_DOMAIN;
    const pdf=x=>Math.exp(-x*x/2)/Math.sqrt(2*Math.PI);
    for(const {z,p} of STAT_STUDY.table){
     const h=z/128;let s=pdf(0)+pdf(z);
     for(let i=1;i<128;i++)s+=pdf(i*h)*(i%2?4:2);
     near(Number(p),s*h/3,.0000501);
    }
    let generated=0;
    for(const s of STAT_CURRICULUM.sections)for(const level of ['basic','standard'])for(let i=0;i<25;i++){
     let g;for(let t=0;!g&&t<40;t++){try{g=section(s,level)}catch(e){if(t===39)throw e;}}
     for(const q of g.qs){normalize(q);generated++;}
     if(s.type==='expect'){
      const vals=g.context.match(/(\d+) 点、(\d+) 点、(\d+) 点/).slice(1).map(Number);
      near(numeric(g.qs[0].correct),vals[0]/4+vals[1]/2+vals[2]/4);
     }
     if(s.type==='binmoment'){
      const [n,p]=g.context.match(/B\((\d+), ([.\d]+)\)/).slice(1).map(Number);
      near(numeric(g.qs[0].correct),n*p);
      near(numeric(g.qs[1].correct),n*p*(1-p));
     }
    }
    // Recompute statistics from the values and probabilities rendered in the stem.
    for(let j=0;j<30;j++){
     for(const unit of [0,1]){
      const g=STAT_BASE.E.make(unit),div=document.createElement('div');
      div.innerHTML=g.context;
      const [a,b]=[...div.querySelectorAll('tr')].map(row=>[...row.querySelectorAll('td:not(.probTotal)')].map(cell=>numeric(cell.textContent)));
      if(unit===0)b[2]=1-b[0]-b[1];
      near(b.reduce((s,p)=>s+p,0),1);
      const mean=a.reduce((res,x,k)=>res+x*b[k],0);
      const variance=a.reduce((res,x,k)=>res+(x-mean)**2*b[k],0);
      if(unit===0){near(numeric(g.qs[0].correct),b[2]);near(numeric(g.qs[2].correct),mean);}
      else{
       near(numeric(g.qs[0].correct),mean);near(numeric(g.qs[1].correct),variance);
       near(numeric(g.qs[2].correct),Math.sqrt(variance),.0005001);
      }
     }
    }
    let choices={estimation:0,one:0,two:0};
    for(let i=0;i<180;i++){
     const qs=exam();
     qs.forEach((q,j)=>{normalize(q);if(q.part.index!==j+1||q.part.total!==6)throw Error('case sequence');});
     const c=qs[0].context;
     if(c.includes('地域の利用状況調査')){
      choices.estimation++;
      const m=c.match(/Bで(\d+)人を調査した結果、(\d+)人/);
      const n=+m[1],p=+m[2]/n,se=Math.sqrt(p*(1-p)/n),h=1.96*se;
      near(numeric(qs[1].correct),p);near(numeric(qs[2].correct),se,.0000501);
      const endpoints=qs[3].correct.split(' ≦ p ≦ ').map(Number);
      near(endpoints[0],p-h,.0005001);near(endpoints[1],p+h,.0005001);
     }else{
      const [,mu0,s0,n0,x0]=c.match(/母平均は (\d+)g、母標準偏差は (\d+)g.*?抽出した (\d+) 個の標本平均は ([\d.]+)g/);
      const [mu,s,n,x]=[mu0,s0,n0,x0].map(Number),z=(x-mu)/(s/Math.sqrt(n));
      const left=qs[1].correct.includes('＜');choices[left?'one':'two']++;
      near(numeric(qs[2].correct),z);
      const reject=left?z<=-1.645:Math.abs(z)>=1.96;
      if(qs[4].correct!==(reject?'帰無仮説を棄却する':'帰無仮説を棄却できない'))throw Error('hypothesis conclusion');
     }
    }
    if(Object.values(choices).some(n=>n<10))throw Error(JSON.stringify(choices));
    const boundary=(z,limit,two)=>two?Math.abs(z)>=limit:z<=-limit;
    if(!boundary(-1.645,1.645,false)||boundary(-1.644,1.645,false)||!boundary(1.96,1.96,true)||boundary(1.959,1.96,true))throw Error('tail bounds');
    return [generated,choices];
   });
   const snap=()=>p.evaluate(()=>statFixture.snap());
   const pick=ok=>p.evaluate(flag=>{
    const q=statFixture.question(), o=q.options.find(x=>(x.id===q.correctId)===flag);
    document.querySelector('[data-answer="'+o.id+'"]').click();
   },ok);
   await pick(true);await pick(true);await p.locator('#next').click();
   await p.locator('#hint').click();await pick(true);assert.equal((await snap()).combo,1);await p.locator('#next').click();
   await pick(false);await pick(false);await pick(true);await p.locator('#next').click();
   await p.locator('#solution').click();await p.locator('#next').click();
   await pick(true);await p.locator('#next').click();await pick(true);
   const s=await snap();
   assert.deepEqual([s.problems,s.selfCorrect,s.hintCorrect,s.retryCorrect,s.answersViewed,s.wrongAttempts,s.rate,s.selfRate],[6,3,1,1,1,1,5/6,3/6]);
   assert.equal(await p.evaluate(()=>statFixture.cases()),1);
   await p.locator('#endPractice').click();
   assert.equal(await p.locator('.eyebrow').first().textContent(),'STAT LAB / 2.1 β');
   assert.match(await p.locator('#metrics').textContent(),/最終正答率83%.*自力正答率50%.*完了した大問1/s);
   assert.deepEqual(await p.evaluate(()=>JSON.parse(localStorage.getItem('stat-lab-study-v1-before-v2'))),{'quick:prob':{n:7,c:5,miss:2}});
   assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
   await p.locator('#mlStyle').click();
   await p.goto(base+'experiment.html?lab=1');
   assert.equal(await p.evaluate(()=>typeof statFixture),'undefined');
   assert.deepEqual(errors,[]);assert.deepEqual(external,[]);
   console.log('STAT LAB 2.1',width,height,JSON.stringify(size));
   await p.close();
  }
 }finally{await b.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
