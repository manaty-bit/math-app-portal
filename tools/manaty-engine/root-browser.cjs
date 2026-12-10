"use strict";
// Explicit opt-in browser suite for ROOT LAB. No student data or external requests.
const assert=require("node:assert/strict");
const {chromium}=require("playwright");
const fs=require("node:fs");
const path=require("node:path");
const {pathToFileURL}=require("node:url");
const app=path.resolve(__dirname,"../../apps/square-root-lab/index.html");
(async()=>{
 if(!fs.existsSync(app)){console.log("ROOT LAB NOT PRESENT — browser gate not applicable to this branch");return;}
 const browser=await chromium.launch({headless:true});let flows=0;
 try{
 for(const [width,height] of [[1366,768],[1024,768],[768,1024],[390,844],[320,568],[844,390]]){
 const page=await browser.newPage({viewport:{width,height},deviceScaleFactor:1});
 const errors=[];page.on("pageerror",e=>errors.push(e.message));
 const external=[];await page.route(/^https?:\/\//,route=>{external.push(route.request().url());return route.abort();});
 await page.goto(pathToFileURL(app).href);await page.locator("#step").waitFor({state:"visible"});
 async function layout(){
 await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(resolve)));
 const sizes=await page.evaluate(()=>({scroll:document.documentElement.scrollWidth,client:document.documentElement.clientWidth,overflow:[...document.querySelectorAll("main *,header *")].filter(e=>e.getClientRects().length&&e.getBoundingClientRect().right>document.documentElement.clientWidth+1).slice(0,12).map(e=>({tag:e.tagName,id:e.id,right:e.getBoundingClientRect().right})),math:[...document.querySelectorAll(".math")].filter(e=>e.getClientRects().length).map(e=>({id:e.id,width:e.clientWidth,formula:e.querySelector("math")?.getBoundingClientRect().width}))}));
 assert(sizes.scroll<=sizes.client+1 && sizes.math.every(m=>!m.formula||m.formula<=m.width+1),JSON.stringify({width,height,...sizes}));
 }
 await layout();await page.locator("#step").click();await page.locator("#prev").click();await page.locator("#practice").click();
 for(const kind of ["simplify","compare","multiply","divide","add","subtract","rationalize","sum"]){
 for(const level of ["1","2","3"]){
 await page.locator("#style").selectOption({index:0});
 await page.locator("#kind").selectOption(kind);await page.locator("#level").selectOption(level);
 // q is the app's current question. Derive expected answers independently in the node unit suite.
 const question=await page.evaluate(()=>q);
 const before=await page.evaluate(()=>({attempts,combo}));
 await page.locator("#hint").click();await page.locator("#hint").click();
 assert.deepEqual(await page.evaluate(()=>({attempts,combo})),before);
 await layout();
 if(kind==="compare"){await page.locator("#compare button").filter({hasText:question.answer}).first().click();}
 else if(kind==="sum"){
 const rows=question.answer.length?question.answer:[[0,1]];
 for(let j=1;j<rows.length;j++)await page.locator("#addTerm").click();
 for(let j=0;j<rows.length;j++){await page.locator("#sum"+j+"a").fill(String(rows[j][0]));await page.locator("#sum"+j+"b").fill(rows[j][1]===1?"":String(rows[j][1]));}
 await layout();await page.locator("#submit").click();
 }else{const [a,r,d]=question.answer;await page.locator("#a").fill(String(a));await page.locator("#b").fill(r===1?"":String(r));await page.locator("#d").fill(String(d));await page.locator("#submit").click();}
 assert.match(await page.locator("#feedback").innerText(),/正解/);
 assert.equal(await page.evaluate(()=>attempts),before.attempts+1);await layout();flows++;
 }
 }
 await page.locator("#end").click();assert.match(await page.locator("#summary").innerText(),/24/);await layout();
 await page.locator("#theme").click();await layout();assert.deepEqual(errors,[]);assert.deepEqual(external,[]);
 await page.close();
 }
 console.log(JSON.stringify({rootLabCorrectFlows:flows,viewports:6}));
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
