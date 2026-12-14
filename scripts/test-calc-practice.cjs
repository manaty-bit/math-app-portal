const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const {pathToFileURL}=require('node:url');
const {resolve}=require('node:path');
(async()=>{
 const browser=await chromium.launch();
 try{
 for(const [width,height] of [[320,568],[390,844],[844,390],[1366,768]]){
  const page=await browser.newPage({viewport:{width,height}});
  const errors=[],requests=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('request',r=>{if(/^https?:/.test(r.url()))requests.push(r.url());});
  await page.goto(pathToFileURL(resolve(__dirname,'../apps/calc-studio/index.html')).href);
  const math=await page.evaluate(()=>{
   const tol=1e-7;
   const value=(p,x)=>p.reduce((s,c,k)=>s+c*x**k,0);
   let checked=0;
   for(const lv of ['BASIC','STANDARD','ADVANCED'])for(let i=0;i<24;i++)for(let sample=0;sample<8;sample++){
    const item=make(i,lv);
    if(item.rational&&item.rational[1]===0)throw Error('invalid denominator');
    if(item.choices&&!item.choices.includes(item.answer))throw Error('missing correct choice');
    if(i===5){
     const {l,r,signs}=item.table;
     if(!(l<r&&signs[0]===signs[2]&&signs[0]!==signs[1]))throw Error('invalid sign sequence');
    }
    checked++;
   }
   for(const p of [[2,-3,4],[0,-2,0,5],[-1,0,0]]){
    const d=der(p);
    for(const x of [-2,0,1,3]){
     if(Math.abs((value(p,x+1e-4)-value(p,x-1e-4))/.0002-value(d,x))>tol)throw Error('derivative mismatch');
    }
    const [n,d1]=ratInt(p,-2,3), [nr,dr]=ratInt(p,3,-2);
    const exact=p.reduce((s,c,k)=>s+c*(3**(k+1)-(-2)**(k+1))/(k+1),0);
    if(Math.abs(n/d1-exact)>tol||n*dr!==-nr*d1)throw Error('integral mismatch');
   }
   // Compare the rendered exploration values for f(x)=x²−1 and y=x² vs y=rx.
   go('explore');experiment=4;expVars[4].b=2;explore();
   const [signed,area]=[...document.querySelectorAll('#exstats strong')].map(e=>Number(e.textContent));
   if(signed!==1.333||area!==4)throw Error('signed integral / geometric area mismatch: '+signed+'/'+area);
   experiment=6;expVars[6].r=3;explore();
   const [intersect,a]=[...document.querySelectorAll('#exstats strong')].map(e=>e.textContent);
   if(intersect!=='0, 3'||Number(a)!==4.5)throw Error('intersection / area mismatch');
   return checked;
  });
  await page.evaluate(()=>{go('practice');start([5], 'BASIC')});
  await page.getByRole('button',{name:'解答する'}).click();
  assert.equal(await page.evaluate(()=>unitPractice.snapshot().problems),0);
  const fillTable=ok=>page.evaluate(valid=>{
   tableState=q.table.signs.slice();tableDirs=tableState.map(x=>x==='＋'?'↗':'↘');
   if(!valid)tableDirs[0]=tableDirs[0]==='↗'?'↘':'↗';checkTable();
  },ok);
  await fillTable(true);
  assert.equal(await page.evaluate(()=>unitPractice.snapshot().combo),1);
  await page.locator('#next').click();
  await page.locator('#hint').click();await fillTable(true);
  assert.equal(await page.evaluate(()=>unitPractice.snapshot().combo),1);
  await page.locator('#next').click();
  await fillTable(false);await fillTable(true);await fillTable(true);
  await page.locator('#next').click();
  for(let i=0;i<3;i++)await page.locator('#hint').click();
  await fillTable(true);
  await page.locator('#next').click();await page.locator('#skipPractice').click();
  await page.getByRole('button',{name:'終了',exact:true}).click();
  assert.deepEqual(await page.evaluate(()=>{const s=unitPractice.snapshot();return [s.problems,s.selfCorrect,s.hintCorrect,s.retryCorrect,s.answersViewed,s.skipped,s.unfinished,s.rate,s.selfRate,s.bestCombo,stats.n]}),[5,1,1,1,1,1,1,.6,.2,1,4]);
  assert.match(await page.locator('#practice-result').textContent(),/20%/);
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
  const ranks=await page.evaluate(()=>{
   const entries=[[30,30,30],[30,29,20],[25,23,15],[20,16,10],[29,29,29],[19,19,19]];
   return entries.map(([n,c,best])=>{
    go('combo');start([1],'STANDARD');stats={n,c,best,combo:0};result();
    if(unitPractice)throw Error('legacy rank unexpectedly uses Practice V1');
    return [...root.querySelectorAll('.stat')].find(e=>e.querySelector('small')?.textContent==='達成ランク').querySelector('strong').textContent;
   });
  });
  assert.deepEqual(ranks,['PLATINUM','GOLD','SILVER','BRONZE','SILVER','—']);
  await page.evaluate(()=>{go('practice');start([11],'STANDARD');const [n,d]=q.rational;$('numberanswer').value=(2*n)+'/'+(2*d);checkNumber()});
  assert.equal(await page.evaluate(()=>unitPractice.snapshot().selfCorrect),1);
  assert.deepEqual(errors,[]);
  assert.deepEqual(requests,[]);
  console.log('CALC',width,height,math,'generated cases; normal and legacy rank passed');
  await page.close();
 }
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
