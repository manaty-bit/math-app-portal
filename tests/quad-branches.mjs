// Run from the repository with node tests/quad-branches.mjs.
// Set CHROME_BIN for a custom Chromium binary. No web server or credentials needed.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_BIN||undefined});
const page=await browser.newPage({hasTouch:true,viewport:{width:390,height:844},reducedMotion:'reduce'});
const app=new URL('../apps/quad-lab/index.html',import.meta.url).href;
const errors=[];
page.setDefaultTimeout(6500);
page.on('pageerror',error=>errors.push(error.message));
await page.addInitScript(()=>{
  let seed=20261229;
  Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
});
const find=selector=>page.locator(selector);
const click=selector=>find(selector+':visible').first().click();
const board=find('#quadLabWork:visible');
const equation=find('#quadLabWork .ql-equation:visible');
async function next(){
  const [panel,button]=await Promise.all(['.ql-controls','.ql-controls .ql-next'].map(s=>find(s).boundingBox()));
  assert.ok(button&&Math.abs((button.x+button.width/2)-(panel.x+panel.width/2))<2,
    'the solved state must not place the next button in a second column');
  await click('.ql-controls .ql-next');
}
const skip=()=>click('.ql-skip');
const reduce=(a,b)=>b?reduce(b,a%b):Math.abs(a);
const ratio=(p,q)=>{
  const d=reduce(p,q)*(q<0?-1:1);
  return q===d?String(p/d):(p/d)+'/'+(q/d);
};
const near=(x,y)=>Math.abs(x-y)<1e-9;
const layout=async()=>{
  await page.evaluate(async()=>{await document.fonts.ready;await mathChain});
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'page wider than viewport');
  assert.equal(await find('#game [data-mjx-error],#game mjx-merror,#game [data-mml-node="merror"]').count(),0);
  assert.doesNotMatch(await find('#game').innerText(),/\\[()a-zA-Z]|NaN|undefined/);
  assert.deepEqual(errors,[]);
};
const scheme=async()=>page.evaluate(()=>({
  records:state.records.length,answered:state.answered,combo:state.combo,
  guideAt:state.guideAt,guideCount:state.guide.length
}));
let name='',cases=0,solvedBranches=0;

// Feed one suitable question from the real bounded generator through the menu.
// Do not bypass guide processing, branch generation, grading or session startup.
async function start(stage,shape,level=0,mode='learn'){
  name=[mode,stage,shape].join(' ');
  await page.goto(app);
  await click('[data-session="'+mode+'"]');
  await click('#levels [data-l="'+level+'"]');
  const q=await page.evaluate(({stage,shape,level})=>{
    const make=window.equation;
    for(let i=0;i<1500;i++){
      const e=make(stage,level);
      const {a,b,c,m,u,p,t,form}=e.extra||{};
      const D=b*b-4*a*c;
      const suitable={
        basic:stage===0||stage===10,
        decimal:stage===7&&e.q.startsWith('0.1x^2')&&e.q.length>=17,
        shifted:b<0&&D===36,
        surd:b===4&&D===8,
        radical:b===0&&D===8,
        factors:D>0&&c<0&&e.q.startsWith('x^'),
        zero:c===0,
        double:D===0,
        none:D<0,
        formula:D>0&&Number.isInteger(Math.sqrt(D)),
        negativeEven:b<0&&D>0&&Number.isInteger(Math.sqrt(D)),
        formulaSurd:a===1&&b===1&&c===-1,
        cross:m>1&&u>1&&p*t<0,
        formulaNone:[5,6].includes(form)&&D<0,
        rearrange:form===2&&D>0,
        rearrangeSurd:form===4&&D===12
      };
      if(!suitable[shape])continue;
      window.equation=()=>{window.equation=make;return e;};
      return {a,b,c,m,u,p,t,poly:e.q};
    }
    throw Error('No matching fixture for '+shape);
  },{stage,level,shape});
  await click('#stages [data-stage="'+stage+'"]');
  assert.equal(await page.evaluate(()=>state.Q.q),q.poly);
  await layout();
  cases++;
  return q;
}
async function fillFactors({b,c}){
  // Enter the larger number first to check that the balance follows the
  // learner's order even if it differs from the sorted factor pair.
  const d=Math.sqrt(b*b-4*c), factors=[(b+d)/2,(b-d)/2];
  for(const [i,n] of factors.entries()){
    const targets=find('[data-pair-slot="'+i+'"]');
    assert.equal(await targets.count(),2);
    await click('[data-factor-slot="'+i+'"]');
    await keys('data-factor-key',String(n));
    await layout();
    const expected=n<0?'(−'+Math.abs(n)+')':String(n);
    for(const target of await targets.all()){
      assert.equal((await target.innerText()).replace(/\s/g,''),expected);
    }
    assert.equal((await scheme()).records,0);
  }
}
async function fillCoefficients(stage,step,{a,b,c}){
  const values={a,b,c,half:b/2};
  const fields=step?['half']:['a','b','c'];
  assert.deepEqual(await find('[data-coef-slot]').evaluateAll(nodes=>nodes.map(n=>n.dataset.coefSlot)),fields);
  for(const field of fields){
    await click('[data-coef-slot="'+field+'"]');
    await keys('data-coef-key',String(values[field]));
    await layout();
    if(stage===6&&field==='b')continue; // The even formula waits for b/2.
    const expected=values[field]<0?'(−'+Math.abs(values[field])+')':String(values[field]);
    const boxes=find('.fm-equation [data-coef="'+field+'"]');
    assert.equal(await boxes.count(),field==='c'?1:2);
    for(const box of await boxes.all()){
      assert.ok(await box.evaluate(n=>n.classList.contains('fm-active')));
      const digits=await box.locator('use').evaluateAll(glyphs=>
        glyphs.map(g=>String.fromCodePoint(parseInt(g.dataset.c,16))).join(''));
      assert.equal(digits,expected);
    }
  }
  await click('#submit');
  assert.equal((await scheme()).guideAt,step+1);
}
async function guide(){
  const {stage,extra}=await page.evaluate(()=>state.Q);
  if(stage===2){
    assert.ok(await find('.square-blank').isVisible());
    const strokes=await find('#question [data-mml-node="menclose"]>rect')
      .evaluateAll(nodes=>nodes.map(n=>getComputedStyle(n).stroke));
    assert.equal(strokes.length,2);
    assert.equal(strokes[0],strokes[1]);
  }
  for(let i=0;i<5;i++){
    const g=await page.evaluate(()=>state.guide[state.guideAt]);
    if(!g)break;
    assert.equal(await board.count(),0,'branch screen interrupted the guide');
    if(g.kind==='factor-entry'){
      await fillFactors(extra);
      await click('#submit');
      assert.ok(await find('.pair-work').isVisible());
      continue;
    }
    if(g.kind==='coefficients'){
      await fillCoefficients(stage,i,extra);
      continue;
    }
    const choice=g.choices.indexOf(g.correct);
    assert.ok(choice>=0);
    if(g.math){
      await page.evaluate(async()=>{await mathChain});
      const choices=find('[data-guide]');
      assert.equal(await find('[data-guide] mjx-container svg').count(),await choices.count(),
        'Each TeX choice must be typeset as a complete expression');
      assert.equal(await find('[data-guide] math.ml-inline').count(),0);
      if([5,6].includes(stage)){
        assert.equal(await find('.fm-inner mjx-container svg').count(),1,
          'The expression under the radical must use the same math typesetting as the question');
        const {a,b,c}=extra;
        assert.equal(Number(g.correct),(b*b-4*a*c)/(stage===6?4:1));
      }
    }
    await click('[data-guide="'+choice+'"]');
  }
  const s=await scheme();
  assert.equal(s.guideAt,s.guideCount);
  assert.equal(s.records,0);
  assert.equal(s.answered,false);
  await layout();
}
async function keys(attr,text){
  for(const token of text)await click('['+attr+'="'+(token==='-'?'−':token==='/'?'分数':token)+'"]');
}
async function cross({m,p,u,t},final=false){
  assert.equal(await board.count(),0,'the cross product must be entered first');
  for(const [i,n] of [u,t,m,p].entries()){
    await click('[data-cross="'+i+'"]');
    await keys('data-cross-key',String(n));
  }
  if(final)return grade();
  await click('#submit');
  assert.ok(await page.evaluate(()=>state.crossDone));
}
async function pad(values){
  await click('[data-am="'+values.length+'"]');
  for(const [i,v] of values.entries()){
    await click('[data-expr-card="'+i+'"] [data-slot="p"]');
    await keys('data-pad',String(v));
  }
}
function rationalRoots({a,b,c}){
  const d=b*b-4*a*c;
  if(d<0)return [];
  const k=Math.sqrt(d);
  assert.ok(Number.isInteger(k));
  return [...new Set([ratio(-b+k,2*a),ratio(-b-k,2*a)])];
}
async function grade(button='#submit'){
  assert.equal(await board.count(),0);
  const pending=await scheme();
  assert.equal(pending.answered,false);
  assert.equal(pending.records,0,'a partial step counted as a submitted answer');
  await click(button);
  const after=await scheme();
  assert.ok(after.answered,'final submission did not pass');
  assert.equal(after.records,1);
  assert.ok(await page.evaluate(()=>state.records[0].correct&&!state.records[0].skipped),'incorrect root set');
  await layout();
  console.log('PASS',name);
}
async function select(op,value){
  await click('.ql-op[data-op="'+op+'"]');
  for(const ch of String(value))await click('.ql-controls [data-key="'+(ch==='-'?'±':ch)+'"]');
}
async function apply(op,value){
  await select(op,value);
  const signs=await equation.locator('use[data-c="3D"]').evaluateAll(matches=>matches.map(m=>{
    const bounds=m.getBoundingClientRect();
    return [bounds.x+bounds.width/2,bounds.y];
  }));
  assert.equal(signs.length,2,'show both sides before and after the operation');
  assert.ok(Math.abs(signs[0][0]-signs[1][0])<1&&signs[0][1]<signs[1][1],'two aligned rows');
  await click('.ql-controls .ql-apply');
}
async function equationAt(a,b,c){
  await page.waitForFunction(([a,b,c])=>{
    const d=document.querySelector('#quadLabWork .ql-equation')?.dataset;
    return d&&[d.a,d.b,d.c].every((v,i)=>Math.abs(Number(v)-[a,b,c][i])<1e-9);
  },[a,b,c]);
  const exact=await equation.first().evaluate(n=>['aExact','bExact','cExact'].map(k=>JSON.parse(n.dataset[k])));
  for(const [i,[p,q,r,d]] of exact.entries()){
    assert.ok([p,q,r,d].every(Number.isSafeInteger)&&r>=1&&d>0);
    assert.ok(near((p+q*Math.sqrt(r))/d,[a,b,c][i]));
    if(i===2&&Number.isInteger(a)&&!Number.isInteger(c)&&d===1)assert.notEqual(q,0);
  }
  await layout();
}
const fields=()=>page.evaluate(()=>[state.answerMode,state.padIndex,state.pad]);
async function openHint(){
  assert.equal(await board.count(),0,'no visual aid before explicitly requesting a hint');
  assert.ok(await find('#answerArea [data-am="1"]').isVisible());
  const before=await fields();
  await click('#hint');
  await board.waitFor();
  assert.equal(await page.evaluate(()=>state.hintUsed),true);
  assert.deepEqual(await fields(),before);
  assert.equal(await page.evaluate(()=>state.records.length),0);
  await layout();
  return before;
}
async function branches(q,detour=false,animate=false){
  const before=await openHint();
  const {a,b,c}=q;
  const D=b*b-4*a*c;
  const expected=[...new Set([(-b+Math.sqrt(D))/(2*a),(-b-Math.sqrt(D))/(2*a)])];
  await board.waitFor();
  assert.equal(await board.locator('[data-branch-index]').count(),expected.length);
  if(await page.evaluate(()=>state.Q.stage===4&&state.guideAt>0)){
    await equationAt(1,(b+Math.sqrt(D))/2,0);
  }
  while(expected.length){
    await equation.first().waitFor();
    let [A,B,C]=await equation.first().evaluate(n=>[n.dataset.a,n.dataset.b,n.dataset.c].map(Number));
    assert.ok(Number.isFinite(A+B+C)&&A!==0);
    const x=(C-B)/A;
    const pos=expected.findIndex(r=>near(r,x));
    assert.notEqual(pos,-1,'branch has wrong root or repeated root '+x+' in '+q.poly);
    expected.splice(pos,1);
    assert.ok(near(a*x*x+b*x+c,0));
    assert.equal((await scheme()).records,0);
    await equationAt(A,B,C);
    if(detour){
      detour=false;
      for(const value of ['0','1/0']){
        await select('divide',value);
        assert.ok(await find('.ql-controls .ql-apply').isDisabled());
        await click('.ql-controls [data-key="C"]');
      }
      await apply('multiply','1/2');A/=2;B/=2;C/=2;await equationAt(A,B,C);
      await click('.ql-controls .ql-replay');await equationAt(A,B,C);
      await click('.ql-controls .ql-undo');await equationAt(A*2,B*2,C*2);
      await apply('multiply','1/2');await equationAt(A,B,C);
      await apply('divide','1/2');A*=2;B*=2;C*=2;await equationAt(A,B,C);
    }
    if(B){
      await apply(B>0?'subtract':'add',Math.abs(B));
      if(animate){
        // A negative constant plus its opposite becomes zero, then disappears.
        const zeros=await find('#quadLabWork .pan').first().locator('.bm-zero').count();
        assert.equal(zeros,Math.abs(B));
        await page.waitForFunction(()=>Array.from(document.querySelectorAll('#quadLabWork .bm-zero'))
          .some(z=>z.getBoundingClientRect().width>1&&Number(getComputedStyle(z).opacity)>.2));
      }
      C-=B;B=0;await equationAt(A,B,C);
      assert.equal(await board.locator('.bm-scene').count(),0);
    }
    if(A!==1){await apply('divide',A);await equationAt(1,0,x)}
    assert.equal((await scheme()).answered,false);
    await next();
    solvedBranches++;
  }
  await board.waitFor({state:'hidden'});
  assert.ok(await find('.pad-answer').isVisible(),'branch work must return to the original answer pad');
  assert.deepEqual(await fields(),before,'the hint cannot fill the answer or select the root count');
  if(Number.isInteger(Math.sqrt(D)))await pad(rationalRoots(q));
  else await pad([(-b/2)+'±√'+(D/4)]);
  await grade();
  assert.equal(await page.evaluate(()=>state.records[0].assisted),true);
}
async function skipAndAnswer(q){
  await board.waitFor();await skip();
  assert.equal((await scheme()).answered,false);
  assert.ok(await page.evaluate(()=>state.pad.every(p=>!p.p&&!p.r&&!p.d)),'skipping must leave pads empty');
  const roots=rationalRoots(q);
  if(!roots.length)assert.equal(await find('[data-am="0"]').innerText(),'実数解なし');
  await pad(roots.reverse());await grade();
}

try{
  await start(2,'shifted');await guide();
  await openHint();await skipAndAnswer(await page.evaluate(()=>state.Q.extra));
  for(const [s,shape,level,width,height] of [
    [2,'shifted',0,390,844],[2,'surd',0,375,667],[2,'double',1,390,844],
    [4,'factors',0,320,568],[4,'zero',0,844,390],[4,'double',1,768,1024],
    [7,'rearrange',1,375,667],[7,'rearrangeSurd',1,390,844],
    [8,'double',1,390,844],[8,'cross',0,1366,768]
  ]){
    const animate=s===2&&shape==='shifted';
    await page.emulateMedia({reducedMotion:animate?'no-preference':'reduce'});
    await page.setViewportSize({width,height});
    const q=await start(s,shape,level);
    if(s===8)await cross(q);else await guide();
    await branches(q,s===4&&shape==='factors',animate);
  }
  const negative=await start(8,'cross',1);
  const {m,p,u,t}=negative;
  await cross({m:-m,p:-p,u:-u,t:-t});
  await openHint();
  assert.equal(await equation.getAttribute('data-a'),String(-u),'use the submitted factor order and signs');
  await skip();
  await branches(negative);
  await page.setViewportSize({width:390,height:844});
  for(const [stage,shape] of [[5,'formula'],[6,'double'],[6,'negativeEven'],[5,'none'],[1,'none'],[2,'none'],[7,'formulaNone']]){
    const q=await start(stage,shape,stage===7?2:1);await guide();
    await openHint();if([5,6,7].includes(stage))assert.ok(await board.locator('.qb-formula').isVisible());
    await skipAndAnswer(q);
  }
  await start(1,'radical');await guide();await openHint();
  await board.waitFor();
  assert.ok(await find('.pad-keys').isVisible());
  await skip();await pad(['±√2']);await grade();
  await start(5,'formulaSurd');await guide();await openHint();
  assert.ok(await board.locator('.qb-formula').isVisible());
  await pad(['-1±√5/']);
  const unfinished=await fields();
  assert.equal(unfinished[2][0].slot,'d');
  await skip();
  assert.deepEqual(await fields(),unfinished,'an empty denominator must survive closing the hint');
  await openHint();
  await keys('data-pad','2');
  assert.ok(await board.isVisible(),'typing on the original keypad must not close the formula');
  await skip();await grade();
  const q=await start(3,'factors');
  assert.equal(await board.count(),0);
  await fillFactors(q);
  await grade();
  await cross(await start(9,'cross'),true);
  await start(0,'basic');
  const radical=await page.evaluate(()=>state.choices.findIndex(([v])=>v.join()===state.Q.ans[0].join()));
  assert.ok(radical>=0);
  await grade('[data-choice="'+radical+'"]');
  const prep=await start(10,'basic');
  const sign=await page.evaluate(()=>state.guide[0].choices.indexOf(state.guide[0].correct));
  assert.ok(sign>=0);
  await click('[data-guide="'+sign+'"]');
  assert.equal((await scheme()).records,0);
  assert.equal((await scheme()).guideAt,1);
  await layout();
  const pairs=find('[data-guide] .pair-choice');
  assert.equal(await pairs.count(),4);
  for(const pair of await pairs.all()){
    assert.equal(await pair.locator('.pair-box mjx-container svg').count(),2);
    assert.equal(await pair.locator('math.ml-inline').count(),0);
  }
  const factorPair=await page.evaluate(()=>state.guide[1].choices.indexOf(state.guide[1].correct));
  assert.ok(factorPair>=0);
  const values=await pairs.nth(factorPair).locator('.pair-box').allInnerTexts();
  const [first,second]=values.map(v=>Number(v.replace(/\s/g,'').replace('−','-')));
  assert.ok(first*second===prep.c&&first+second===prep.b);
  await grade('[data-guide="'+factorPair+'"]');

  for(const [s,shape,level] of [[2,'shifted',0],[4,'factors',0],[5,'none',1],[6,'negativeEven',1],[8,'cross',0]]){
    const practice=await start(s,shape,level,'practice');
    assert.equal((await scheme()).guideCount,0);
    if(s===8)await cross(practice);
    assert.equal(await board.count(),0,'practice must stay independent');
    await pad(rationalRoots(practice).reverse());await grade();
    assert.equal(await page.evaluate(()=>quadPractice.snapshot().questions.length),1);
    assert.equal((await scheme()).combo,1);
    await click('#next');
    assert.equal(await board.count(),0);
    assert.equal(await page.evaluate(()=>state.index),1);
  }
  // A full answer must be possible without hints, including in learning mode.
  const direct=await start(4,'factors');
  await guide();
  await pad(rationalRoots(direct));await grade();
  assert.equal(await page.evaluate(()=>state.hintUsed),false);
  await click('#next');assert.equal(await board.count(),0);
  // A hint before the guided step must not automatically trigger a second one.
  await start(2,'surd');
  await click('#hint');
  assert.equal(await board.count(),0);
  await guide();
  await pad(['-2±√2']);
  const typed=await openHint();
  await apply('subtract','2');
  await equationAt(1,0,Math.sqrt(2)-2);
  await skip();assert.deepEqual(await fields(),typed);
  await openHint();await equationAt(1,0,Math.sqrt(2)-2);
  await click('#deskNotes');assert.equal(await find('#deskSide').isVisible(),true);
  await skip();assert.deepEqual(await fields(),typed);
  await grade();
  await click('#next');assert.equal(await board.count(),0);
  // The visually hidden MathML copy of a long decimal must not widen the page.
  await start(7,'decimal',2,'practice');
  await click('#hint');
  for(const width of [320,390]){
    await page.setViewportSize({width,height:780});
    await layout();
    assert.equal(await find('#question mjx-assistive-mml').count(),1);
  }
  assert.deepEqual(errors,[]);
  console.log('PASS QUAD LAB',cases,'courses and',solvedBranches,'single-variable branches');
}catch(error){
  console.error('FAIL',name,await page.evaluate(()=>({q:state.Q?.q,guide:state.guideAt,records:state.records.length,feedback:document.getElementById('feedback').textContent,work:document.querySelector('#quadLabWork')?.innerText.slice(-270)})).catch(()=>null),errors);
  throw error;
}finally{
  await browser.close();
}
