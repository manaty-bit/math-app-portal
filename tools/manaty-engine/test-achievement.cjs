'use strict';
const assert=require('node:assert/strict');
const {webcrypto:crypto}=require('node:crypto');
const {createRecordStore,selectTier,formatJst,formatTime}=require('./achievement-v1.js');
const {createSession}=require('./practice-session.cjs');
const policy={enabled:true,version:'pilot-1',SILVER:{minProblems:10,minFinalRate:.8,maxSkips:0,maxReveals:0},
  GOLD:{minProblems:10,minSelfRate:1,maxHints:0,maxWrongAttempts:0,maxSkips:0,maxReveals:0}};
function scores(events) {
  const session=createSession();
  for(const [i,event] of events.entries()){
    const id='q'+i;
    session.begin(id,'stage-1');
    if(event==='hint')session.hint(id);
    if(event==='wrong'||event==='retry')session.answer(id,false);
    if(event==='skip')session.skip(id);
    else if(event==='reveal'){session.reveal(id);session.answer(id,true);}
    else if(event!=='wrong')session.answer(id,true);
  }
  session.addVisibleTime(68342.9);
  return session.end();
}
const repeat=n=>Array(n).fill('self');
const gold=scores(repeat(10));
const silver=scores([...repeat(7),'retry','wrong','wrong']);
assert.equal(silver.rate,.8);
assert.equal(selectTier(policy,silver),'SILVER');
assert.equal(selectTier(policy,gold),'GOLD');
assert.equal(selectTier(policy,scores(repeat(9))),null);
assert.equal(selectTier(policy,scores([...repeat(7),'wrong','wrong','wrong'])),null);
assert.equal(selectTier(policy,scores([...repeat(9),'hint'])),'SILVER');
assert.equal(selectTier(policy,scores([...repeat(9),'retry'])),'SILVER');
for(const state of ['skip','reveal'])assert.equal(selectTier(policy,scores([...repeat(9),state])),null);
assert.equal(selectTier({...policy,enabled:false},gold),null);
const official={enabled:true,version:'function-first-ten-1',SILVER:{minProblems:10,minFinalRate:1,maxSkips:0,maxReveals:0},
  GOLD:{minProblems:10,minSelfRate:1,maxHints:0,maxWrongAttempts:0,maxSupportViews:0,maxSkips:0,maxReveals:0}};
assert.equal(selectTier(official,{...silver,supportViews:0}),null);
assert.equal(selectTier(official,{...gold,supportViews:0}),'GOLD');
assert.equal(selectTier(official,{...gold,supportViews:1}),'SILVER');
assert.equal(selectTier(official,{...scores([...repeat(8),'hint','retry']),supportViews:0}),'SILVER');
const staged={enabled:true,SILVER:{minProblems:10,requiredStages:['a','b'],maxTimeMs:69000,minCombo:10}};
assert.equal(selectTier(staged,gold,['a']),null);
assert.equal(selectTier(staged,gold,['a','b']),'SILVER');
assert.equal(selectTier(staged,{...gold,elapsedMs:69001},['a','b']),null);
assert.throws(()=>selectTier({enabled:true,GOLD:{minProblems:10,maxUnrecognized:0}},gold));
assert.equal(formatJst(Date.parse('2026-12-13T12:35:18.247Z')),'2026-12-13 21:35:18.247 JST');
assert.deepEqual(formatTime(68342),{minutes:'01',seconds:'08.342'});

(async()=>{
  const db=new Map();
  const storage={getItem:k=>db.get(k),setItem:(k,v)=>db.set(k,v),removeItem:k=>db.delete(k)};
  let time=Date.parse('2026-12-13T12:35:18.247Z');
  const create=()=>createRecordStore({storage,key:'achievements-test',now:()=>time,crypto});
  const store=create();
  const context={sessionId:crypto.randomUUID(),appId:'test',appVersion:'1.0.0',mode:'rapid',challengeId:'ten',stages:['stage-1']};
  const [first,duplicate]=await Promise.all([store.capture(context,policy,silver),store.capture(context,policy,silver)]);
  assert.equal(first,duplicate);
  assert.equal(first.tier,'SILVER');assert.equal(first.elapsedMs,68342);
  assert.ok(Object.isFrozen(first.scores));
  time+=480000;
  const secondStore=create();
  assert.deepEqual((await secondStore.list())[0],first);
  assert.deepEqual(await secondStore.capture(context,policy,silver),first);
  const earnedGold=await secondStore.capture(context,policy,gold);
  assert.equal(earnedGold.tier,'GOLD');assert.notEqual(earnedGold.number,first.number);
  const newSession=await secondStore.capture({...context,sessionId:crypto.randomUUID()},policy,gold);
  assert.notEqual(newSession.number,earnedGold.number);
  assert.notEqual(newSession.code,earnedGold.code);
  assert.equal((await secondStore.list()).length,3);
  for(const bad of [null,{}, {...first,name:'別名'}, {...first,elapsedMs:68343}, {...first,scores:{...first.scores,rate:1}}, {...first,code:'BAD'}]){
    assert.equal(await secondStore.verify(bad),null);
  }
  const final=await store.capture({...context,sessionId:crypto.randomUUID(),presentedStages:['stage-1']},official,{...gold,supportViews:0});
  assert.deepEqual((await secondStore.verify(final)).presentedStages,['stage-1']);
  assert.equal(await secondStore.verify({...final,presentedStages:['stage-2']}),null);
  assert.deepEqual(await secondStore.verify(first),first,'existing pilot records remain valid');
  const clearing=store.capture({...context,sessionId:crypto.randomUUID()},policy,gold);
  store.clear();
  assert.equal(await clearing,null);
  assert.deepEqual(await secondStore.list(),[]);
  storage.setItem('achievements-test','invalid json');
  assert.deepEqual(await secondStore.list(),[]);
  console.log('Achievement rules, clock formatting, deduplication, reload, upgrades and validation PASS');
})().catch(e=>{console.error(e);process.exitCode=1});
