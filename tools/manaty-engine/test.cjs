"use strict";
const assert=require("node:assert/strict");
const {rng,shuffle,session}=require("./engine.js");
let cases=0;
for(let seed=0;seed<1000;seed++){
 const a=rng(seed),b=rng(seed);
 for(const n of [1,2,3,7,10,97,65537,4294967296]){const x=a.int(n);assert.equal(x,b.int(n));assert(x>=0&&x<n);cases++;}
 const source=[0,1,2,3,4,5,6,7];const copy=shuffle(source,a);assert.deepEqual([...copy].sort((x,y)=>x-y),source);assert.deepEqual(source,[0,1,2,3,4,5,6,7]);cases++;
}
const s=session(["a","b","__proto__"]);s.record("a",true);s.hint("a");s.record("b",true);s.record("a",false);s.record("__proto__",true);
assert.deepEqual(s.snapshot(),{attempts:4,correct:3,combo:1,best:2,hints:1,rate:75,areas:[{kind:"a",attempts:2,correct:1,hints:1},{kind:"b",attempts:1,correct:1,hints:0},{kind:"__proto__",attempts:1,correct:1,hints:0}]});cases++;
const snap=s.snapshot();snap.areas[0].correct=99;assert.equal(s.snapshot().areas[0].correct,1);cases++;
s.reset();assert.equal(s.snapshot().attempts,0);assert.equal(s.snapshot().best,0);assert.equal(s.snapshot().hints,0);cases++;
for(const fn of [()=>rng(NaN),()=>rng(1).int(0),()=>rng(1).int(1.5),()=>session(["a","a"]),()=>s.record("z",true),()=>s.record("a","true")]){assert.throws(fn);cases++;}
console.log(JSON.stringify({engineCases:cases}));
