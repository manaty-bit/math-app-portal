'use strict';
// Run against the same local server as test-construct-lab-browser.cjs.
const assert = require('node:assert/strict');
const {chromium} = require('playwright');
module.exports = async function testRhombus(){
 const browser=await chromium.launch();
 try{
  for(const [width,height] of [[320,568],[375,667],[390,844],[667,375],[844,390],[768,1024],[1024,768],[1366,768],[1920,1080]]){
   const page=await browser.newPage({viewport:{width,height},hasTouch:width<=844,reducedMotion:'reduce'});
   const errors=[];
   page.on('pageerror',e=>errors.push(e.message));
   page.on('dialog',d=>d.accept());
   await page.goto('http://127.0.0.1:8767/apps/construct-lab/');
   await page.evaluate(()=>document.fonts.ready);
   const click=id=>page.locator('#'+id).click();
   await click('focusMenu');
   assert.deepEqual(await page.locator('.master-group .map-task span:first-child').allTextContents(),
    ['ひし形を描こう','垂直二等分線','角の二等分線','直線上の点を通る垂線','直線外の点を通る垂線']);
   await page.locator('.master-group .map-task').first().click();
   assert.deepEqual(await page.evaluate(()=>[index,L[index].base.map(s=>s.label||s.k),gradedIds.length,lessonOrder.slice(0,6)]),
    [72,['A','B','l'],66,[0,72,9,10,11,12]]);
   await click('hintOpen');
   assert.equal(await page.innerText('#hintText'),'ひし形は全ての辺の長さが等しいから、等しい距離が測れる道具を使おう！');
   await click('hintClose');
   const attempts=await page.evaluate(()=>{
    const [a,b]=pointsOf(L[index]),x=(a.x+b.x)/2,y=a.y;
    return [85,123,150,182].map(h=>{
     const p={x,y:y-h},q={x,y:y+h},s=[ln(p,a),ln(b,p),ln(q,b),ln(a,q)];
     return [!!exploreDrawing(s.slice(1)),exploreDrawing(s).complete,
      exploreDrawing([...s,ln(q,p)]).complete,exploreDrawing([...s,ln(p,q,true)]).complete,
      exploreDrawing([...s,ln(p,b)]).complete,!!exploreDrawing([s[0],s[1],ln(b,{x,y:y+h+27}),ln(a,{x,y:y+h+27})])];
    });
   });
   for(const a of attempts)assert.deepEqual(a,[false,false,true,true,false,false]);
   // Use the drawing controls. Only the tool positions are supplied by the test.
   await click('compass');
   await page.evaluate(()=>{comp.c=pointsOf(L[index])[0];comp.r=199;render()});
   await click('circleNow');await click('lock');
   await page.evaluate(()=>{comp.c=pointsOf(L[index])[1];render()});
   await click('circleNow');await click('ruler');
   const draw=async n=>{
    await page.evaluate(n=>{
     const [a,b]=pointsOf(L[index]),[p,q]=intersect(shapes[0],shapes[1]);
     const [u,v]=[[a,p],[p,b],[b,q],[q,a],[q,p]][n];ruler={a:u,b:v};render()
    },n);
    await click('rulerDraw');
   };
   for(let i=0;i<4;i++)await draw(i);
   await click('check');assert.match(await page.innerText('#result'),/もう1本の対角線/);
   await click('dismiss');await click('ruler');await draw(4);
   const before=await page.evaluate(()=>JSON.stringify([shapes,history,progressStore]));
   await click('check');
   assert.equal(await page.innerText('#result'),'二つの対角線はどこで、どんなふうに交わってる？');
   assert.equal(await page.locator('[data-property]').count(),0);
   await click('exploreNext');assert.equal(await page.locator('[data-property="cross"]').count(),14);
   await click('exploreNext');assert.equal(await page.locator('[data-property]').count(),0);
   await click('exploreNext');assert.equal(await page.locator('path[data-property="angles"]').count(),12);
   assert.equal(before,await page.evaluate(()=>JSON.stringify([shapes,history,progressStore])));
   await click('nextLesson');await click('hintOpen');
   assert.equal(await page.innerText('#hintText'),'ひし形を描こう！');
   await click('hintNext');assert.equal(await page.textContent('#hintText'),'線分ABが対角線になるように、ひし形を描いてみよう！');
   await click('hintClose');
   const stats=await page.evaluate(()=>{
    const issues=[];let count=0;
    for(const lang of ['ja','en','zh']){
     language=lang;applyLanguage();setAppearance('theme',lang==='en'?'light':'dark');
     for(const i of [72,9,10,11,12]){
      load(i);const positions=new Map(),l=L[i],plan=activePlan();
      const require=(condition,problem)=>{if(!condition)issues.push([lang,i,demostep,whyLevel,problem])};
      const elements=plan.flatMap(s=>s.shapes);
      const pts=Object.fromEntries([...l.base,...elements].filter(s=>s.k==='p').map(s=>[s.label,s.p]));
      if(i===11){
       const {A,B,P,Q,R}=pts;
       require(!!Q&&!R&&Object.keys(pts).length===4,'one apex only');
       require(dist(mid(A,B),P)<1e-6&&Math.abs(dist(A,Q)-dist(B,Q))<1e-6,'invalid midpoint or legs');
       const n=plan.findIndex(s=>s.marks==='equalLegs');
       const first=plan.slice(0,n).flatMap(s=>s.shapes).filter(s=>s.k==='l');
       require(n>0&&first.length===2&&[A,B].every(v=>first.some(s=>on(s,v)&&on(s,Q))),'join both legs first');
       const [height]=plan[n+1].shapes;
       require(height.inf&&on(height,P)&&on(height,Q)&&Math.abs(dot(sub(B,A),sub(Q,P)))<1e-6,'wrong perpendicular');
       require(![...hintsFor(i),...plan.map(actionText),...reasonSets[i].map(tr)].some(t=>/ひし形|対角線|rhombus|diagonal|菱形|对角线/i.test(t)),'rhombus in on-line explanation');
       if(lang==='ja')require(hintsFor(i)[0].includes('二等辺三角形')&&actionText(plan[0])===hintsFor(i)[0],'missing isosceles introduction');
      }else{
       const names={72:'APBQ',9:'APBQ',10:'OPRQ',12:'APBQ'}[i];
       const corners=Array.from(names,key=>pts[key]);
       const lengths=corners.map((p,k)=>{const q=corners[(k+1)%4];return Math.hypot(q.x-p.x,q.y-p.y)});
       require(Math.min(...lengths)>0&&Math.max(...lengths)-Math.min(...lengths)<1e-6,'unequal rhombus sides');
      }
      if(i===10){
       const radii=elements.filter(s=>s.k==='c').map(s=>s.r);
       require(radii.length===3&&new Set(radii).size===1,'compass width changed');
       require(plan[2].shapes[0].label==='P'&&plan[3].shapes[0].label==='Q'&&plan[6].shapes[0].label==='R','point steps');
      }
      if(i!==72)require(resultFor(i,elements).ok===1&&traceCheck(i,elements),'example does not pass');
      if(lang!=='ja')require(![...hintsFor(i),...plan.map(actionText),...reasonSets[i].map(tr)].some(t=>/[ぁ-ヿ]/.test(t)),'missing translation');
      const check=()=>{
       count++;
       if(i===11){
        const mode=whyLevel>=0?l.master.why[whyLevel][0]:plan[demostep]?.marks;
        if(mode)require(drawing.querySelectorAll('[data-property="'+mode+'"]').length===({baseMid:5,equalLegs:9,congruent:10,altitude:12})[mode],'midpoint, leg or right angle marks');
       }
       const labels=[...drawing.querySelectorAll('[data-label-kind="point"]')];
       for(const e of labels){
        const b=e.getBBox(),name=e.textContent,p=pts[name],cx=b.x+b.width/2,cy=b.y+b.height/2;
        require(e.dataset.labelClearance==='pass',name+' clearance');
        require(Math.hypot(cx-p.x,cy-p.y)<2.1*b.height,name+' too far');
        const prior=positions.get(name);
        if(prior)require(Math.hypot(cx-prior.x,cy-prior.y)<.15,name+' moved');
        else positions.set(name,{x:cx,y:cy});
        if(i===10&&name==='P')require(cy<p.y,'P should sit outside OA');
        if(i===10&&name==='Q')require(cy>p.y,'Q should sit outside OB');
        if(i===10&&name==='R')require(cx>p.x,'R should sit beyond the vertex');
        const r=e.getBoundingClientRect();
        for(const id of ['drawer','rail','tools','boardViewControls']){
         const z=$(id).getBoundingClientRect();
         require(r.bottom<=z.top||r.top>=z.bottom||r.right<=z.left||r.left>=z.right,name+' behind '+id);
        }
       }
      };
      $('hint').click();check();
      for(let n=1;n<plan.length;n++){$('nextStep').click();check()}
      if(i===10){$('prevStep').click();check();$('restartDemo').click();check()}
      $('whyOpen').click();check();
      for(let n=1;n<reasonSets[i].length;n++){$('whyNext').click();check()}
      $('dismiss').click();
      require(!shapes.length,'guide changed drawing');
     }
    }
    return {issues,count};
   });
   assert.deepEqual(errors,[]);
   assert.deepEqual(stats.issues,[],width+' '+JSON.stringify(stats.issues.slice(0,12)));
   console.log('CONSTRUCT RHOMBUS PASS',width,height,stats.count,'explanation states');
   await page.close();
  }
 }finally{await browser.close()}
};
if(require.main===module)module.exports().catch(e=>{console.error(e);process.exitCode=1});
