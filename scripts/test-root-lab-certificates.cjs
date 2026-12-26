// Run with Node and Playwright installed. Serve the repository root on localhost:8791, or set ROOT_LAB_URL.
const assert=require("node:assert/strict");

const {chromium}=require("playwright");
const url=process.env.ROOT_LAB_URL||"http://127.0.0.1:8791/apps/square-root-lab/";
(async()=>{
 const browser=await chromium.launch();
 try{
  const p=await browser.newPage({viewport:{width:375,height:667}}),errors=[];
  p.setDefaultTimeout(3000);p.on('pageerror',e=>{errors.push(e.message);console.log(e.message)});
  p.on('request',r=>{if(/^http/.test(r.url())&&!r.url().startsWith(new URL(url).origin+'/'))errors.push(r.url())});
  await p.goto(url);
  const c=s=>p.click(s),state=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('manaty.root-lab.certificates.v1')||'[]'));
  async function preferences(lang,skin){
   await c('#settings');await c('[data-language="'+lang+'"]');await c('button[data-skin="'+skin+'"]');await c('#prefs .close');
  }
  async function run(method){
   const prior=await state();
   await c('#challenge');await c('#beginTrial');
   const stages=[];
   for(let i=0;i<12;i++){
    if(i===0&&method==='formula'){await c('#quizMenu');await c('#lookup');await c('#formulaSheet .close')}
    if(i===1&&method==='retry')await p.evaluate(()=>submit(['<','=','>'].find(x=>x!==q.answer)));
    if(i===2&&method==='hint')await c('#hint');
    if(i===3&&method==='form'){
     const guided=await p.evaluate(()=>{
      $('b').value=q.left.n;submit();
      return [done,formGuided.size,practice.snapshot().wrongAttempts];
     });
     assert.deepEqual(guided,[false,1,0]);
    }
    if(i===3&&method==='reveal'){await c('#skip');await c('#next');continue;}
    if(i===4&&method==='skip'){await c('#pass');continue;}
    if(i===11&&method==='early'){await c('#quizMenu');await c('#end');break}
    stages.push(await p.evaluate(()=>{
     const k=q.kind;
     if(k==='compare')document.querySelectorAll('#compare button')[['<','=','>'].indexOf(q.answer)].click();
     else{
      if(k==='sum'){
       const terms=q.answer.length?q.answer:[[0,1]];
       terms.forEach(([a,b],j)=>{if(j)addSumRow();$('sum'+j+'a').value=a;$('sum'+j+'b').value=b===1?'':b});
      }else{
       const [a,b,d]=q.answer;$('a').value=a;$('b').value=b===1?'':b;
       if(d!==1){setFraction(true);$('d').value=d}
      }
      $('submit').click();
     }
     if(!done)throw Error(k+' not complete');
     return q.meaning?'meaning':k;
    }));
    await p.evaluate(()=>$('next').click());
   }
   if(!['early','skip','reveal'].includes(method)){
    assert.deepEqual(stages,['meaning','meaning','meaning','simplify','simplify','compare','add','subtract','multiply','divide','sum','rationalize']);
    await p.waitForSelector('#openCert');
    assert.equal((await state())[0].tier,method==='clean'?'GOLD':'SILVER');
    const rows=await state();
    assert.equal(rows.length,prior.length+1);
    assert.equal(rows[0].challengeId,'roots-12');
    assert.equal(rows[0].ruleVersion,'ROOT-1');
    assert.equal(rows[0].scores.problems,12);
    assert.equal(rows[0].scores.supportViews,method==='formula'?1:0);
    assert.equal(rows[0].scores.hintsUsed,['hint','form'].includes(method)?1:0);
    assert.ok(!prior.some(r=>r.number===rows[0].number));
   }else{
    assert.equal(await p.isVisible('#openCert'),false);
    assert.deepEqual(await state(),prior);
   }
  }
  async function png(){
   await p.fill('#certName','Test Learner');await c('#certMake');
   await p.waitForFunction(()=>$('certImage').naturalWidth===2400||$('certStatus').textContent.length>22);
   assert.equal(await p.innerText('#certStatus'),'');
   assert.equal(await p.evaluate(()=>$('certImage').naturalHeight),1600);
   assert.ok(!JSON.stringify(await state()).includes('Test Learner'));
   const [download]=await Promise.all([p.waitForEvent('download'),c('#certSave')]);
   assert.ok(!download.suggestedFilename().includes('Learner'));
   await c('#certClose');await p.waitForFunction(()=>$('certName').value==='');
  }
  await preferences('en','dark');
  await run('clean');await c('#openCert');await png();
  const original=await state();assert.equal(original.length,1);
  await p.reload();assert.equal(await p.getAttribute('html','lang'),'en');assert.equal(await p.getAttribute('html','data-skin'),'dark');
  await preferences('zh-CN','light');await c('#settings');await c('#history');await c('#records button');await png();
  assert.deepEqual(await state(),original);await c('#prefs .close');
  await preferences('ja','dark');
  for(const method of ['hint','form','retry','formula','reveal','skip','early']){
   await run(method);if(method==='hint'){await c('#openCert');await png()}await c('#backHome');
  }
  assert.equal((await state()).length,5);
  for(const lang of ['ja','en','zh-CN']){
   await preferences(lang,'dark');
   const stats=await p.evaluate(async()=>{
    const list=await archive.list(),checks=[];
    for(const tier of ['GOLD','SILVER']){
     const record=list.find(r=>r.tier===tier);
     const draw=name=>painter.render(record,name,certOptions(record));
     const first=await draw('Sample'),other=await draw('学'.repeat(64));
     const a=first.getContext('2d').getImageData(0,0,2400,1600).data;
     const b=other.getContext('2d').getImageData(0,0,2400,1600).data;
     let inside=0,outside=0;
     for(let i=0;i<a.length;i++)if(a[i]!==b[i]){
      const y=Math.floor(i/9600);if(y>=520&&y<=675)inside++;else outside++;
     }
     checks.push([inside>0,outside,(await painter.png(other)).size>0]);
    }
    return checks;
   });
   assert.deepEqual(stats,[[true,0,true],[true,0,true]]);
  }

  await p.evaluate(()=>{const k='manaty.root-lab.certificates.v1',a=JSON.parse(localStorage[k]);a[0].code='INVALID';localStorage[k]=JSON.stringify(a)});
  await c('#settings');await c('#history');await p.waitForSelector('#records button');
  assert.equal(await p.locator('#records button').count(),5);
  p.once('dialog',d=>d.accept());await p.locator('#records button').last().click();assert.equal((await state()).length,0);
  assert.deepEqual(errors,[]);await p.close();console.log('Challenge checks passed',url);
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
