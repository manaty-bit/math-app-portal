"use strict";
// Explicit opt-in browser suite for ROOT LAB. No student data or external requests.
const assert=require("node:assert/strict");
const {chromium}=require("playwright");
const fs=require("node:fs");
const path=require("node:path");
const {pathToFileURL}=require("node:url");
const {assertMathLayout}=require("./math-layout.cjs");
const screenshotDir=process.env.ROOT_SCREENSHOTS;
const qaSeed=Number(process.env.QA_SEED||20261212);
if(!Number.isSafeInteger(qaSeed))throw new Error("QA_SEED must be an integer");
console.log(JSON.stringify({qaSeed}));
if(screenshotDir)fs.mkdirSync(screenshotDir,{recursive:true});
const app=path.resolve(__dirname,"../../apps/square-root-lab/index.html");
(async()=>{
 if(!fs.existsSync(app)){console.log("ROOT LAB NOT PRESENT — browser gate not applicable to this branch");return;}
 const browser=await chromium.launch({headless:true});let flows=0,regressions=0,lessonFlows=0,randomFlows=0,notationFlows=0;
 try{
 for(const [width,height] of [[1366,768],[1920,1080],[1024,768],[768,1024],[390,844],[320,568],[844,390]]){
 const page=await browser.newPage({viewport:{width,height},deviceScaleFactor:1});
 await page.addInitScript(s=>{Date.now=()=>s;let r=s;Math.random=()=>{r=(Math.imul(r,1664525)+1013904223)>>>0;return r/4294967296}},qaSeed);
 async function openControls(){
  const menu=page.locator("#quizMenu");
  if(await menu.isVisible() && await menu.getAttribute("aria-expanded")==="false"){
   await menu.click();
   assert.equal(await menu.getAttribute("aria-expanded"),"true");
  }
  assert.equal(await page.locator("#style").isVisible(),true);
  assert.equal(await page.locator("#end").isVisible(),true);
 }
 const errors=[];page.on("pageerror",e=>errors.push(e.message));
 const external=[];await page.route(/^https?:\/\//,route=>{external.push(route.request().url());return route.abort();});
 await page.goto(pathToFileURL(app).href);await page.locator("#stageHome").waitFor({state:"visible"});
 assert.equal(await page.locator("#stageHome button[data-stage]").count(),9);
 for(const k of ["simplify","compare","multiply","divide","add","subtract","rationalize","sum","random"]){
  await page.locator('#stageHome [data-stage="'+k+'"]').click();
  assert.equal(await page.locator("#quiz").isVisible(),true);
  assert.equal(await page.locator("#kind").inputValue(),k);
  assert.equal(await page.locator("#style").inputValue(),"normal");
  await page.locator("#home").click();
 }
 await page.locator("#startQuick").click();
 assert.equal(await page.locator("#kind").inputValue(),"random");assert.equal(await page.locator("#style").inputValue(),"quick");
 await page.locator("#home").click();await page.locator("#startLearn").click();await page.locator("#step").waitFor({state:"visible"});
 async function layout(){
 await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
 const sizes=await page.evaluate(()=>({scroll:document.documentElement.scrollWidth,client:document.documentElement.clientWidth,overflow:[...document.querySelectorAll("main *,header *")].filter(e=>e.getClientRects().length&&e.getBoundingClientRect().right>document.documentElement.clientWidth+1).slice(0,12).map(e=>({tag:e.tagName,id:e.id,right:e.getBoundingClientRect().right})),math:[...document.querySelectorAll(".math")].filter(e=>e.getClientRects().length).map(e=>({id:e.id,width:e.clientWidth,formula:e.querySelector(".rl-math-render,math")?.getBoundingClientRect().width}))}));
 assert(sizes.scroll<=sizes.client+1 && sizes.math.every(m=>!m.formula||m.formula<=m.width+1),JSON.stringify({width,height,...sizes}));
 const root=await page.evaluate(()=>{const input=document.querySelector("#b"),svg=document.querySelector("#fields .radical-stroke");if(!input?.getClientRects().length)return null;const b=input.getBoundingClientRect(),p=svg.querySelector("path"),ctm=p.getScreenCTM(),point=(x,y)=>new DOMPoint(x,y).matrixTransform(ctm);const values=p.getAttribute("d").match(/-?\d+(?:\.\d+)?/g).map(Number);const start=point(values[6],values[7]),end=point(values[8],values[7]),bottom=point(values[4],values[5]);return {d:p.getAttribute("d"),paths:svg.querySelectorAll("path").length,startX:start.x,endX:end.x,startY:start.y,endY:end.y,bottomX:bottom.x,bottomY:bottom.y,left:b.left,right:b.right,top:b.top,bottom:b.bottom};});
 if(root){assert.equal(root.paths,1);assert.match(root.d,/^M [\d.]+ [\d.]+ L [\d.]+ [\d.]+ L [\d.]+ [\d.]+ L [\d.]+ [\d.]+ H [\d.]+$/);assert(Math.abs(root.startY-root.endY)<0.5 && root.startY<=root.top-1 && root.startY>=root.top-10 && root.startX<=root.left+1 && root.endX>=root.right-3 && root.bottomX<root.left && root.bottomY<=root.bottom+1 && root.bottomY>root.top,JSON.stringify({width,height,root}));}
 }
 async function capture(name){if(screenshotDir){await page.evaluate(()=>document.fonts.ready);await page.screenshot({path:path.join(screenshotDir,`${width}x${height}-${name}.png`),fullPage:true});}}
 await page.locator("#home").click();await layout();await capture("home");await page.locator("#startLearn").click();
 const lessonTotal=await page.evaluate(()=>lessons.length);assert.equal(lessonTotal,50);assert.equal(await page.evaluate(()=>introLessons.length),15);
 for(let j=0;j<lessonTotal;j++){assert.equal(await page.locator("#lessonCount").innerText(),(j+1)+" / "+lessonTotal);assert.equal(await page.locator('#example :is(math,.rl-math-render[role="math"])').count(),1);if([2,3,4,5,12].includes(j)){assert.equal(await page.locator("#lessonAnswer").isVisible(),false);assert.equal(await page.locator("#explanation").isVisible(),false);assert.equal(await page.locator("#step").isEnabled(),false);await page.locator("#lessonReveal").click();assert.equal(await page.locator("#lessonAnswer").isVisible(),true);assert.equal(await page.locator('#lessonAnswer :is(math,.rl-math-render[role="math"])').count(),1);assert.equal(await page.locator("#explanation").isVisible(),true);assert.equal(await page.locator("#step").isEnabled(),true);const answers={2:"3，−3",3:"2，−2",4:"1，−1",5:"0",12:"3，−3"};
 assert.equal(await page.locator('#lessonAnswer :is(math,.rl-math-render[role="math"])').textContent(),answers[j]);
 if(j===12){
  await layout();
  assert.equal(await page.locator("#lessonAnswer .rl-root").count(),2);
  assert.match(await page.locator("#explanation").innerText(),/√3と書いたときは正の方だけ/);
 }await layout();}await layout();if([0,5,12,49].includes(j))await capture("lesson-"+j);lessonFlows++;if(j<lessonTotal-1)await page.locator("#step").click();}
 await page.locator("#lessonJump").selectOption("0");assert.equal(await page.locator("#lessonCount").innerText(),"1 / "+lessonTotal);assert.match(await page.locator("#lessonPrompt").innerText(),/かけ算/);await page.locator("#step").click();await page.locator("#step").click();assert.equal(await page.locator("#lessonAnswer").isVisible(),false);await page.locator("#lessonReveal").click();await page.locator("#prev").click();await page.locator("#step").click();assert.equal(await page.locator("#lessonAnswer").isVisible(),false);await page.locator("#lessonJump").selectOption({label:await page.locator("#lessonJump option").last().textContent()});while(await page.evaluate(()=>i<lessons.length-1))await page.locator("#step").click();await page.locator("#prev").click();assert.equal(await page.locator("#lessonCount").innerText(),(lessonTotal-1)+" / "+lessonTotal);await page.locator("#step").click();await page.locator("#step").click();assert.equal(await page.locator("#quiz").isVisible(),true);
 for(const kind of ["simplify","compare","multiply","divide","add","subtract","rationalize","sum"]){
 for(const level of ["1","2","3"]){
 await openControls();await page.locator("#style").selectOption({index:0});
 await openControls();await page.locator("#kind").selectOption(kind);await openControls();await page.locator("#level").selectOption(level);
 // q is the app's current question. Derive expected answers independently in the node unit suite.
 const question=await page.evaluate(()=>q);
 const before=await page.evaluate(()=>{const {problems,combo}=practice.snapshot();return {attempts:problems,combo}});
 await page.locator("#hint").click();await page.locator("#hint").click();
 assert.deepEqual(await page.evaluate(()=>{const {problems,combo}=practice.snapshot();return {attempts:problems,combo}}),before);
 await layout();
 if(kind==="compare"){await page.locator("#compare button").filter({hasText:question.answer}).first().click();}
 else if(kind==="sum"){
 const rows=question.answer.length?question.answer:[[0,1]];
 for(let j=1;j<rows.length;j++)await page.locator("#addTerm").click();
 for(let j=0;j<rows.length;j++){await page.locator("#sum"+j+"a").fill(String(rows[j][0]));await page.locator("#sum"+j+"b").fill(rows[j][1]===1?"":String(rows[j][1]));}
 await layout();await page.locator("#submit").click();
 }else{const [a,r,d]=question.answer;await page.locator("#a").fill(String(a));await page.locator("#b").fill(r===1?"":String(r));assert.equal(await page.locator("#d").isVisible(),false);if(d!==1){await page.locator('[data-key="分数"]').click();await page.locator("#d").fill(String(d));await layout();}await page.locator("#submit").click();}
 assert.match(await page.locator("#feedback").innerText(),/正解/);
 assert.equal(await page.locator("#feedback").getAttribute("data-state"),"correct");
 assert.equal(await page.locator("#stats span").count(),4);
 assert.equal(await page.locator("#stats span").last().locator("b").innerText(),String(await page.evaluate(()=>practice.snapshot().bestCombo)));
 assert.equal(await page.evaluate(()=>practice.snapshot().problems),before.attempts+1);await layout();if(level==="2"&&["simplify","rationalize","sum"].includes(kind))await capture("practice-"+kind);flows++;
 }
 }
 await openControls();await page.locator("#end").click();assert.match(await page.locator("#summary").innerText(),/24/);await layout();await capture("result");

 // Regression: invalid input, retry, two hints, keypad denominator, quick mode, skip and reset.
 await page.locator("#resume").click();
 await openControls();await page.locator("#style").selectOption("normal");
 await openControls();await page.locator("#kind").selectOption("simplify");
 await openControls();await page.locator("#level").selectOption("1");
 const retryQ=await page.evaluate(()=>q);
 const retryStart=await page.evaluate(()=>{const {problems,selfCorrect,hintCorrect,retryCorrect,combo}=practice.snapshot();return {attempts:problems,correct:selfCorrect+hintCorrect+retryCorrect,combo}});
 await page.locator("#submit").click();
 assert.match(await page.locator("#feedback").innerText(),/入力/);
 assert.equal(await page.locator("#feedback").getAttribute("data-state"),"hint");
 assert.deepEqual(await page.evaluate(()=>{const {problems,selfCorrect,hintCorrect,retryCorrect,combo}=practice.snapshot();return {attempts:problems,correct:selfCorrect+hintCorrect+retryCorrect,combo}}),retryStart);
 await page.locator("#a").fill(String(retryQ.answer[0]+1));
 await page.locator("#b").fill(String(retryQ.answer[1]));
 await page.locator("#submit").click();
 assert.match(await page.locator("#feedback").innerText(),/もう一度/);
 assert.equal(await page.locator("#feedback").getAttribute("data-state"),"retry");
 const wrong=await page.evaluate(()=>{const {problems,selfCorrect,hintCorrect,retryCorrect,combo}=practice.snapshot();return {attempts:problems,correct:selfCorrect+hintCorrect+retryCorrect,combo}});
 assert.deepEqual(wrong,{attempts:retryStart.attempts+1,correct:retryStart.correct,combo:0});
 await page.locator("#hint").click();await page.locator("#hint").click();
 assert.deepEqual(await page.evaluate(()=>{const {problems,selfCorrect,hintCorrect,retryCorrect,combo}=practice.snapshot();return {attempts:problems,correct:selfCorrect+hintCorrect+retryCorrect,combo}}),wrong);
 await page.locator("#a").fill(String(retryQ.answer[0]));
 await page.locator("#b").fill(retryQ.answer[1]===1?"":String(retryQ.answer[1]));
 await page.locator("#submit").click();
 assert.match(await page.locator("#feedback").innerText(),/正解/);
 assert.deepEqual(await page.evaluate(()=>{const {problems,selfCorrect,hintCorrect,retryCorrect,combo}=practice.snapshot();return {attempts:problems,correct:selfCorrect+hintCorrect+retryCorrect,combo}}),{attempts:wrong.attempts,correct:wrong.correct+1,combo:0});
 await layout();regressions++;
 await page.locator("#next").click();
 await openControls();await page.locator("#kind").selectOption("rationalize");
 assert.equal(await page.locator("#d").isVisible(),false);
 await page.locator("#a").fill("3");await page.locator("#b").fill("2");
 await page.locator('[data-key="分数"]').click();assert.equal(await page.locator("#d").isVisible(),true);assert.equal(await page.locator("#d").inputValue(),"");
 assert.equal(await page.locator("#d").evaluate(el=>el===document.activeElement&&el.classList.contains("active-slot")),true);
 await page.locator("#keypad").getByText("2",{exact:true}).click();
 assert.equal(await page.locator("#d").inputValue(),"2");
 await page.locator("#keypad").getByText("3",{exact:true}).click();
 assert.equal(await page.locator("#d").inputValue(),"23");
 await page.locator("#keypad").getByText("削除",{exact:true}).click();
 assert.equal(await page.locator("#d").inputValue(),"2");
 await page.locator("#keypad").getByText("次の枠",{exact:true}).click();assert.equal(await page.locator("#a").evaluate(el=>el===document.activeElement),true);
 await page.locator("#keypad").getByText("√",{exact:true}).click();assert.equal(await page.locator("#b").evaluate(el=>el===document.activeElement),true);
 await page.locator("#keypad").getByText("8",{exact:true}).click();await page.locator("#keypad").getByText("クリア",{exact:true}).click();assert.equal(await page.locator("#b").inputValue(),"");
 await page.locator("#b").fill("2");await page.locator('[data-key="分数"]').click();
 assert.equal(await page.locator("#d").isVisible(),false);assert.equal(await page.locator("#d").inputValue(),"1");assert.equal(await page.locator("#a").inputValue(),"3");assert.equal(await page.locator("#b").inputValue(),"2");
 await page.locator('[data-key="分数"]').click();assert.equal(await page.locator("#d").inputValue(),"");await page.locator("#submit").click();assert.match(await page.locator("#feedback").innerText(),/入力/);
 await page.locator("#skip").click();await page.locator("#next").click();assert.equal(await page.locator("#d").isVisible(),false);
 await layout();regressions++;
 await openControls();await page.locator("#kind").selectOption("compare");
 await openControls();await page.locator("#style").selectOption("quick");
 const quickBefore=await page.evaluate(()=>{const s=practice.snapshot();return {q,attempts:s.problems,correct:s.selfCorrect+s.hintCorrect+s.retryCorrect,seed}});
 await page.locator("#compare button").filter({hasText:quickBefore.q.answer}).first().click();
 assert.match(await page.locator("#feedback").innerText(),/正解！ 次の問題/);
 const quickAfter=await page.evaluate(()=>{const s=practice.snapshot();return {attempts:s.problems,correct:s.selfCorrect+s.hintCorrect+s.retryCorrect,seed,done}});
 assert.equal(quickAfter.attempts,quickBefore.attempts+1);assert.equal(quickAfter.correct,quickBefore.correct+1);assert.ok(quickAfter.seed>quickBefore.seed);assert.equal(quickAfter.done,false);
 await layout();regressions++;
 const skipStart=await page.evaluate(()=>practice.snapshot().problems);
 await page.locator("#skip").click();
 assert.equal(await page.evaluate(()=>practice.snapshot().problems),skipStart+1);
 assert.ok(await page.evaluate(()=>practice.snapshot().answersViewed>=1));
 assert.equal(await page.locator("#worked").isVisible(),true);
 assert.equal(await page.locator("#next").isEnabled(),true);
 await layout();regressions++;
 await openControls();await page.locator("#end").click();
 page.once("dialog",dialog=>dialog.accept());
 await page.locator("#reset").click();
 assert.deepEqual(await page.evaluate(()=>{const s=practice.snapshot();return {attempts:s.problems,correct:s.selfCorrect+s.hintCorrect+s.retryCorrect,combo:s.combo,maxCombo:s.bestCombo,history:progress()}}),{attempts:0,correct:0,combo:0,maxCombo:0,history:{}});
 assert.match(await page.locator("#summary").innerText(),/0 \/ 0/);
 await page.locator("#resume").click();assert.equal(await page.evaluate(()=>done),false);assert.equal(await page.locator("#skip").isEnabled(),true);
 await openControls();await page.locator("#style").selectOption("normal");await openControls();await page.locator("#kind").selectOption("random");
 const seen=new Set();for(let j=0;j<8;j++){seen.add(await page.evaluate(()=>q.kind));await layout();await page.locator("#skip").click();await page.locator("#next").click();randomFlows++;}
 assert.equal(seen.size,8);
 await layout();regressions++;
 await page.locator("#theme").click();await layout();
 await openControls();await page.locator("#kind").selectOption("sum");
 for(let j=0;j<4;j++){
  if(j)await page.locator("#addTerm").click();
  await page.locator("#sum"+j+"a").fill(["123456","-123456","345678","-345678"][j]);
  await page.locator("#sum"+j+"b").fill(["789012","987654","456789","567891"][j]);
 }
 await layout();
 await assertMathLayout(page,"#previewMath",".rl-math-render");
 assert.equal(await page.locator("#previewMath .rl-root").count(),4);
 assert.ok(await page.locator("#previewMath .rl-math-render").evaluate(e=>parseFloat(getComputedStyle(e).fontSize)>=(innerWidth===320?22:16)));
 await capture("long-sum");notationFlows++;

 await openControls();await page.locator("#kind").selectOption("compare");
 const comboBefore=await page.evaluate(()=>practice.snapshot().combo);
 const solveComparison=async()=>{
  const sign=await page.evaluate(()=>q.answer);
  await page.locator("#compare button").filter({hasText:sign}).first().click();
 };
 await solveComparison();
 assert.equal(await page.evaluate(()=>practice.snapshot().combo),comboBefore+1);
 await page.locator("#next").click();
 await page.locator("#hint").click();
 assert.equal(await page.evaluate(()=>practice.snapshot().combo),comboBefore+1);
 await solveComparison();
 assert.equal(await page.evaluate(()=>practice.snapshot().combo),comboBefore+1);
 await openControls();await page.locator("#kind").selectOption("simplify");
 await page.locator("#keypad [data-key='√']").click();
 await layout();
 assert.equal(await page.locator("#b:focus").count(),1);
 assert.equal(await page.locator("#previewMath .rl-root").textContent(),"□");
 const prior=await page.evaluate(()=>practice.snapshot().problems);
 await page.locator("#a").fill("1");
 await page.locator("#submit").click();
 assert.match(await page.locator("#feedback").innerText(),/根号の中に数/);
 assert.equal(await page.evaluate(()=>practice.snapshot().problems),prior);
 // A fixed simplification example separates exact value from the required form.
 await page.evaluate(()=>{q={kind:"simplify",left:{n:12,k:1},answer:[2,3,1]};});
 const beforeForm=await page.evaluate(()=>practice.snapshot());
 await page.locator("#a").fill("");
 await page.locator("#b").fill("12");
 await page.locator("#submit").click();
 assert.match(await page.locator("#feedback").innerText(),/同じ値です/);
 const guided=await page.evaluate(()=>practice.snapshot());
 assert.equal(guided.problems,beforeForm.problems);
 assert.equal(guided.incorrect,beforeForm.incorrect);
 assert.equal(guided.combo,beforeForm.combo);
 assert.equal(guided.selfCorrect,beforeForm.selfCorrect);
 assert.equal(await page.locator("#next").isEnabled(),false);
 await page.locator("#a").fill("2");
 await page.locator("#b").fill("3");
 await page.locator("#submit").click();
 assert.equal(await page.locator("#worked .rl-frac").count(),0);
 const repaired=await page.evaluate(()=>practice.snapshot());
 assert.equal(repaired.hintCorrect,beforeForm.hintCorrect+1);
 assert.equal(repaired.selfCorrect,beforeForm.selfCorrect);
 assert.equal(repaired.combo,beforeForm.combo);
 await page.locator("#next").click();
 const beforePass=await page.evaluate(()=>practice.snapshot());
 await page.locator("#pass").click();
 const afterPass=await page.evaluate(()=>practice.snapshot());
 assert.equal(afterPass.skipped,beforePass.skipped+1);
 assert.equal(afterPass.answersViewed,beforePass.answersViewed);
 assert.equal(afterPass.combo,beforePass.combo);
 notationFlows++;

 await openControls();await page.locator("#kind").selectOption("rationalize");
 await openControls();await page.locator("#level").selectOption("3");
 await page.locator("#keypad [data-key='分数']").click();
 assert.equal(await page.locator("#d:focus").count(),1);
 await page.locator("#a").fill("-3");
 await page.locator("#b").fill("14");
 await page.locator("#d").fill("16");
 await page.locator("#hint").click();
 await page.locator("#hint").click();
 await layout();
 await assertMathLayout(page,"#question,#previewMath,#worked",".rl-math-render");
 assert.equal(await page.locator("#previewMath .rl-frac").count(),1);
 assert.ok(await page.locator("#d").evaluate(e=>parseFloat(getComputedStyle(e).fontSize)>=20));
 await page.locator("#d").fill("1");
 await layout();
 assert.equal(await page.locator("#previewMath .rl-frac").count(),0);
 await page.locator("#d").fill("16");
 await capture("fraction-hint");
 await page.evaluate(()=>{
  // A compound radicand, nested fraction and parenthesized exponent on a narrow viewport.
  const root='<msqrt>'+fraction(mn(25)+mo("+")+mn(11),mn(4))+'</msqrt>';
  const squared='<msup>'+neg(3)+mn(2)+'</msup>';
  $("worked").innerHTML=math(root+mo("×")+squared+mo("=")+mn(27));
 });
 await layout();
 await assertMathLayout(page,"#worked",".rl-math-render");
 assert.ok(await page.locator("#worked").evaluate(el=>{
  const root=el.querySelector(".rl-root"),fraction=root.querySelector(".rl-frac");
  const [numerator,denominator]=fraction.children;
  const content=fraction.getBoundingClientRect();
  const stroke=root.querySelector("path");
  const lineEnd=stroke.getPointAtLength(stroke.getTotalLength()).matrixTransform(stroke.getScreenCTM());
  const sup=el.querySelector(".rl-sup");
  const [base,exponent]=sup.children;
  return Math.abs(numerator.getBoundingClientRect().bottom-denominator.getBoundingClientRect().top)<=1 &&
    parseFloat(getComputedStyle(denominator).borderTopWidth)>0 &&
    lineEnd.x>=content.right-1 && lineEnd.y<content.top &&
    exponent.getBoundingClientRect().top<base.getBoundingClientRect().top &&
    [...document.fonts].some(font=>font.family.includes("ML Latin Modern Math")&&font.status==="loaded");
 }));
 await capture("compound");notationFlows++;
 assert.deepEqual(errors,[]);assert.deepEqual(external,[]);
 await page.close();
 }
 console.log(JSON.stringify({rootLabCorrectFlows:flows,regressionFlows:regressions,lessonFlows,randomFlows,notationFlows,viewports:7}));
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
