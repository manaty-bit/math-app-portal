const assert=require('node:assert/strict');
const fs=require('node:fs/promises');
const path=require('node:path');
const {chromium}=require('playwright');
const root=path.join(__dirname,'..');
const type={'.css':'text/css','.js':'text/javascript','.html':'text/html','.svg':'image/svg+xml','.png':'image/png','.otf':'font/otf','.woff2':'font/woff2'};
const check={
 'proportion-quest':async p=>{
  const math=await p.evaluate(()=>{
   const {M}=operationFixture;
   for(const num of [-6,-3,3,6]){
    const e=M.eq('i',M.R(num));
    if(M.f(e,0)!==null)throw Error('inverse at 0');
    for(const x of [-4,-2,-1,1,2,4]){
     if(M.val(M.f(e,x))*x!==num||M.val(M.f(M.eq('p',M.R(num)),x))!==x*num)throw Error('proportion formula');
    }
   }
   let count=0;
   for(let s=0;s<M.stages.length;s++)for(const d of [0,1,2])for(let j=0;j<16;j++){
    const q=M.make(s,d);
    if(!M.score(q,q.answer))throw Error('declared answer rejected');
    if(q.kind==='plot'){
     if(M.score(q,q.answer.slice(0,-1)))throw Error('partial plot accepted');
     for(const [x,y] of q.answer){if(q.e&&Math.abs(M.val(M.f(q.e,x))-y)>1e-8)throw Error('incorrect plot');}
    }
    if(q.kind==='number'&&!M.score(q,q.answer.map(x=>2*x)))throw Error('equivalent fraction rejected');
    count++;
   }
   return count;
  });
  await p.evaluate(()=>operationFixture.begin(5));
  const snapshot=()=>p.evaluate(()=>operationFixture.snapshot());
  await p.locator('[data-action=submit]').click();
  assert.equal((await snapshot()).problems,0);
  const ans=correct=>p.evaluate(ok=>operationFixture.answer(ok),correct);
  await ans(true);await ans(true);
  assert.equal((await snapshot()).combo,1);
  await p.locator('[data-action=next]').click();
  await p.locator('[data-action=hint]').click();await ans(true);
  assert.equal((await snapshot()).combo,1);
  await p.locator('[data-action=next]').click();
  await ans(false);await ans(true);
  await p.locator('[data-action=next]').click();
  await p.locator('[data-action=reveal]').click();
  assert.deepEqual(await p.evaluate(()=>{const s=operationFixture.snapshot();return [s.problems,s.selfCorrect,s.hintCorrect,s.retryCorrect,s.answersViewed,s.rate,s.selfRate]}),[4,1,1,1,1,.75,.25]);
  const print=rate=>p.evaluate(n=>operationFixture.print(n),rate);
  assert.equal(await print(90),true);
  assert.equal(await print(89),false);
  return math;
 },
 'angle-lab':async p=>{
  const math=await p.evaluate(()=>{
   const {make,n}=operationFixture;
   let count=0;for(let stage=0;stage<n;stage++)for(let seed=1;seed<=34;seed++){
    const q=make(stage,seed);
    if(!Number.isFinite(q.x)||q.x<=0||(stage!==11&&q.x>=360)||!q.svg(false,null).includes('<'))throw Error('invalid angle or diagram '+JSON.stringify([stage,seed,q.x]));
    if(!q.steps.length)throw Error('missing mathematical explanation');
    if(stage>=11&&stage<=13){
     const count=Number(q.question.match(/(\d+)角形/)?.[1]);
     const expected=stage===11?180*(count-2):stage===12?180-360/count:360/count;
     if(q.x!==expected)throw Error('polygon angle formula disagree');
    }
    count++;
   }return count;
  });
  await p.locator('[data-mode=practice]').click();
  const set=raw=>p.evaluate(content=>{
   const q=operationFixture.current();document.getElementById('answer').value=content==='right'?q.x+'°':content==='missing'?String(q.x):content==='wrong'?(q.x+1)+'°':'';
   document.getElementById('submit').click();
  },raw);
  const snapshot=()=>p.evaluate(()=>operationFixture.snapshot());
  await set('');await set('missing');assert.equal((await snapshot()).problems,0);
  await set('right');await set('right');assert.equal((await snapshot()).combo,1);
  await p.locator('#nextQuestion').click();
  await p.locator('#hint').click();await set('right');assert.equal((await snapshot()).combo,1);
  await p.locator('#nextQuestion').click();
  await set('wrong');await set('right');
  await p.locator('#nextQuestion').click();
  await p.locator('#showSolution').click();
  await p.locator('#backWork').click();await set('right');
  assert.deepEqual(await p.evaluate(()=>{const s=operationFixture.snapshot();return [s.problems,s.selfCorrect,s.hintCorrect,s.retryCorrect,s.answersViewed,s.rate,s.selfRate]}),[4,1,1,1,1,.75,.25]);
  await p.locator('[data-mode=results]').click();
  assert.match(await p.locator('#practiceSummary').textContent(),/75%.*25%/);
  await p.locator('#fun').click();
  return math;
 }
};
// Expose a small test bridge in served copies. No API or global is added to published assets.
const angleBridge="window.operationFixture={make,n:stages.length,current:()=>problem,snapshot:()=>practiceRun.snapshot()};";
const proportionBridge=`window.operationFixture={M,begin:s=>{mode='train';stage=s;start()},snapshot:()=>practice.snapshot(),
 answer:ok=>{const a=q.answer;if(q.kind==='plot'){plots=ok?a.slice():a.map(([x,y])=>[x+40,y]);}
 else if(q.kind==='coord'){$('ax').value=a[0]+(ok?0:100);$('ay').value=a[1];}
 else if(q.kind==='number'){$('n').value=a[0]+(ok?0:100);$('d').value=a[1];}
 else chosen=ok?a:q.choices.find(c=>c.id!==a).id;submit()},
 print:hits=>{stats.attempts=100;stats.hits=hits;result();return !!document.querySelector('[data-action=print]')}};`;
(async()=>{
 const b=await chromium.launch();
 try{
  for(const app of Object.keys(check).filter(a=>!process.env.TEST_APP||process.env.TEST_APP===a))for(const [width,height] of [[320,568],[390,844],[844,390],[1366,768]]){
   const p=await b.newPage({viewport:{width,height}}),errors=[],external=[];
   p.on('pageerror',e=>errors.push(e.message));p.on('request',r=>{if(!r.url().startsWith('http://operation.test/')&&/^https?:/.test(r.url()))external.push(r.url())});
   await p.route('http://operation.test/**',async route=>{
    const u=new URL(route.request().url()),rel=u.pathname.endsWith('/')?u.pathname+'index.html':u.pathname;
    const f=path.resolve(root,'.'+rel);
    if(!f.startsWith(root+path.sep))return route.fulfill({status:404});
    try{
     let body=await fs.readFile(f);
     if(rel===`/apps/${app}/index.html`){
      const raw=body.toString(), a=app==='angle-lab'?' let query=new URLSearchParams':' render();\n})((function mathCore';
      assert.ok(raw.includes(a));
      body=raw.replace(a,(app==='angle-lab'?angleBridge:proportionBridge)+a);
     }
     await route.fulfill({body,contentType:type[path.extname(f)]||'application/octet-stream'});
    }catch(e){await route.fulfill({status:404});if(e.code!=='ENOENT')throw e;}
   });
   await p.goto(`http://operation.test/apps/${app}/`);
   const n=await check[app](p);
   assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'width '+width);
   assert.deepEqual(errors,[]);assert.deepEqual(external,[]);
   console.log(app,width,height,n,'generated cases checked');
   await p.close();
  }
 }finally{await b.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
