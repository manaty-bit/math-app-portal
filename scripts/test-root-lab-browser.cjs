const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const fs=require('node:fs');
const R=require('../apps/square-root-lab/core.js');
module.exports=async()=>{
 const browser=await chromium.launch(),screens='qa-screenshots/root-lab';
 fs.mkdirSync(screens,{recursive:true});
 try{
 for(const [width,height] of [[1366,768],[1920,1080],[1024,768],[390,844],[320,568],[844,390]]){
 const page=await browser.newPage({viewport:{width,height}}),errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.goto('http://127.0.0.1:8767/apps/square-root-lab/');
 await page.locator('#homeInput').waitFor();
 await page.locator('#homeInput').click();
 const fit=async()=>{await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'ROOT LAB horizontal overflow '+width);};
 const key=k=>page.locator('#keypad button[data-key="'+k+'"]').click();
 const snap=async name=>{await fit();await page.screenshot({path:screens+'/'+width+'x'+height+'-'+name+'.png',fullPage:true});};
 const compose=async(a,b,d)=>{
 if(a<0)await key('−');
 if(a!==1||b===1){for(const ch of String(Math.abs(a)))if(!(a===-1&&b!==1))await key(ch);}
 if(b!==1){await key('√');for(const ch of String(b))await key(ch);}
 if(d!==1){await key('分数');for(const ch of String(d))await key(ch);}
 };
 for(const [i,ans] of [[2,3,1],[1,5,1],[5,1,1],[0,1,1],[-1,7,1],[-3,2,1],[1,3,2],[5,1,7],[-2,5,3]].entries()){
 await compose(...ans);await fit();
 const boxes=await page.evaluate(()=>{const a=document.querySelector('#fields').getBoundingClientRect(),b=document.querySelector('#inputPreview').getBoundingClientRect();return {a:a.right,b:b.left};});
 assert.ok(boxes.a<=boxes.b+1,'input and preview must be side by side');
 assert.ok((await page.locator('#previewMath').textContent()).trim()!=='未入力','preview updated');
 if(i===0||i===8)await snap(i===0?'radical':'negative-fraction');
 if(i===8){const dims=await page.locator('#keypad button').first().boundingBox();assert.ok(dims.height>=40,'large keypad');}
 await page.locator('#submit').click();
 assert.equal(await page.locator('#feedback').getAttribute('data-state'),'correct','input example '+i);
 if(i<8)await page.locator('#next').click();
 }
 await page.locator('#kind').selectOption('sum');await page.locator('#addTerm').click();await key('2');await key('√');await key('3');await fit();await snap('sum');
 await page.locator('#kind').selectOption('compare');await page.locator('#level').selectOption('2');await page.locator('#compare button').first().click();await fit();
 await page.locator('#theme').click();await snap('fun');await page.locator('#learn').click();await page.locator('#showRules').click();assert.ok(await page.locator('#rulesPanel article').count()>=6);await fit();await page.locator('#end').click();assert.ok(await page.locator('#results').isVisible());
 assert.deepEqual(errors,[]);console.log('ROOT LAB PASS '+width+'x'+height);
 await page.close();
 }
 let n=0;for(const level of [1,2,3])for(let seed=0;seed<500;seed++){
 for(const kind of R.kinds){const q=R.generateExercise(kind,level,seed);if(kind==='compare'){const l=q.left.k*Math.sqrt(q.left.n),r=q.right.k*Math.sqrt(q.right.n);assert.equal(q.answer,Math.abs(l-r)<1e-10?'=':l<r?'<':'>');}else{const [a,b,d]=q.answer;assert.ok(R.checkExercise(q,a===1&&b!==1?'':String(a),b===1?'':String(b),String(d)));}n++;}
 const q=R.generateSum(level,seed);assert.ok(R.checkSum(q,q.answer.length?q.answer.map(([a,b])=>[String(a),b===1?'':String(b)]):[['0','']]));n++;
 }console.log('ROOT LAB core PASS '+n+' generated cases');
 }finally{await browser.close();}
};
