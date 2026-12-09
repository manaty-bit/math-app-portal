/* MANATY LAB ENGINE v0.1 — pure, dependency-free practice primitives. */
(function(root){
"use strict";
function rng(seed){
 if(!Number.isSafeInteger(seed))throw new TypeError("integer seed required");
 let s=seed>>>0;
 return Object.freeze({int(n){if(!Number.isSafeInteger(n)||n<1||n>0x100000000)throw new RangeError("invalid bound");
 const limit=Math.floor(0x100000000/n)*n;let x;do{s=(s+0x6D2B79F5)>>>0;let t=s;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);x=(t^(t>>>14))>>>0;}while(x>=limit);return x%n; }});
}
function shuffle(items,random){const a=Array.from(items);for(let i=a.length-1;i>0;i--){const j=random.int(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;}
function session(kinds){
 if(!Array.isArray(kinds)||!kinds.length||kinds.some(k=>typeof k!=="string"||!k)||new Set(kinds).size!==kinds.length)throw new TypeError("unique kinds required");
 let areas,attempts,correct,combo,best,hints;
 function reset(){areas=new Map(kinds.map(k=>[k,{attempts:0,correct:0,hints:0}]));attempts=correct=combo=best=hints=0;}
 function area(k){if(!areas.has(k))throw new RangeError("unknown kind");return areas.get(k);}
 function record(k,ok){if(typeof ok!=="boolean")throw new TypeError("boolean result required");const a=area(k);a.attempts++;attempts++;if(ok){a.correct++;correct++;combo++;best=Math.max(best,combo);}else combo=0;}
 function hint(k){area(k).hints++;hints++;}
 function snapshot(){return {attempts,correct,combo,best,hints,rate:attempts?Math.round(100*correct/attempts):0,areas:kinds.map(k=>({kind:k,...area(k)}))};}
 reset();return Object.freeze({record,hint,reset,snapshot});
}
const api=Object.freeze({rng,shuffle,session});if(typeof module==="object"&&module.exports)module.exports=api;else root.ManatyEngine=api;
})(globalThis);
