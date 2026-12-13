(function(root){
const makeCore=function makeCore(){
"use strict";
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a;}
function simplify(n){if(!Number.isSafeInteger(n)||n<0)throw new RangeError("nonnegative safe integer required");if(n===0)return [0,1];let a=1,b=n;for(let k=2;k*k<=b;k++){while(b%(k*k)===0){a*=k;b/=k*k;}}return [a,b];}
function normalize(a,b,d=1){if(!Number.isSafeInteger(a)||!Number.isSafeInteger(b)||!Number.isSafeInteger(d)||b<0||d===0)throw new RangeError("invalid radical");const [c,r]=simplify(b);a*=c;if(!Number.isSafeInteger(a))throw new RangeError("overflow");if(!a)return [0,1,1];if(d<0){a=-a;d=-d;}const g=gcd(a,d);return [a/g,r,d/g];}
function generate(seed){let x=(Math.imul(seed>>>0,1664525)+1013904223)>>>0;const n=2+x%399;return {n,answer:simplify(n)};}
function check(n,a,b){if(!/^\d{1,6}$/.test(a)||!/^\d{1,6}$/.test(b))return false;const [c,d]=simplify(n);return Number(a)===c&&Number(b)===d;}
const kinds=["simplify","compare","add","subtract","multiply","rationalize","divide"];
function generateExercise(kind,level,seed){
if(!kinds.includes(kind)||![1,2,3].includes(level))throw new RangeError("invalid mode");
let state=seed>>>0;function rand(n){state=(state+0x6D2B79F5)>>>0;let t=state;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return ((t^(t>>>14))>>>0)%n;}function between(a,b){return a+rand(b-a+1);}
const sf=[2,3,5,6,7,10,11,13,14,15,17,19,21,22,23,26,29,30,31,33,34,35],r=sf[rand(level===1?6:level===2?12:sf.length)];const a=between(2,level===1?6:level===2?10:15),b=between(2,level===1?6:level===2?10:15);
let q={kind,level},x,y,k=1,l=1;const root=(n)=>({n,k:1});const term=(n,k)=>({n,k});
if(kind==="simplify"){x=a*a*r;if(rand(level===1?8:12)===0)x=a*a;else if(level===1&&rand(16)===0)x=0; q.left=root(x);q.answer=normalize(1,x);}
if(kind==="compare"){
if(level===1){x=between(2,30);y=between(2,30);if(x===y)y=x===30?29:x+1;}
else if(level===2){const n=between(2,10),delta=between(-5,5);x=1;k=n;y=Math.max(2,n*n+delta);l=1;if(rand(2)){[x,y]=[y,x];[k,l]=[l,k];}}
else{x=between(2,99);y=between(2,99);k=between(1,8);l=between(1,8);if(k===l)l=k===8?7:k+1;if(rand(5)===0){x=1;y=between(2,100);k=between(3,20);l=between(2,5);}if(rand(4)===0){k=-k;l=-l;}}
q.left=term(x,k);q.right=term(y,l);const cmp=Math.sign(k)-Math.sign(l)||Math.sign(k)*Math.sign(k*k*x-l*l*y);q.answer=cmp<0?"<":cmp>0?">":"=";}
if(kind==="multiply"||kind==="divide"){x=level===1?a:r*a;y=level===1?b:r*b;if(x===y)y+=level===1?1:r;k=level===3?between(1,6)*(rand(2)?1:-1):1;l=level===3?between(1,6):1;q.left=term(x,k);q.right=term(y,l);q.answer=kind==="multiply"?normalize(k*l,x*y):normalize(k,x*y,l*y);}
if(kind==="add"||kind==="subtract"){x=level===1?r:a*a*r;y=level===1?r:b*b*r;k=level===1?between(1,9):level===2?1:between(1,4)*(rand(2)?1:-1);l=level===1?between(1,9):level===2?1:between(1,4);q.left=term(x,k);q.right=term(y,l);const [c]=simplify(x),[d]=simplify(y);q.answer=normalize(k*c+(kind==="add"?1:-1)*l*d,r);}
if(kind==="rationalize"){x=level===1?sf[rand(sf.length)]:a*a*r;k=level===1?between(1,3):between(1,9);l=level===3?between(2,4):1;q.left={n:1,k};q.right=term(x,l);q.answer=normalize(k,x,l*x);}
return q;
}
function parseInput(a,b,d="1"){a=String(a??"").trim();b=String(b??"").trim();d=String(d??"").trim();if(!a&&!b)return null;if(a==="-"&&b)a="-1";else if(!a)a="1";if(!b)b="1";if(!/^-?\d{1,6}$/.test(a)||!/^\d{1,6}$/.test(b)||!/^\d{1,6}$/.test(d)||Number(d)<1)return null;return [Number(a),Number(b),Number(d)];}
function checkExercise(q,a,b,d){if(q.kind==="compare")return a===q.answer;const v=parseInput(a,b,d);return !!v&&v.every((n,i)=>n===q.answer[i]);}
function sumTerms(terms){const m=new Map();for(const t of terms){const [a,r]=normalize(t.k,t.n);m.set(r,(m.get(r)||0)+a);}return [...m].filter(x=>x[1]!==0).sort((a,b)=>a[0]-b[0]).map(([r,a])=>[a,r]);}
function generateSum(level,seed){if(![1,2,3].includes(level))throw new RangeError("level");let s=seed>>>0;function rand(n){s=(s+0x6D2B79F5)>>>0;let t=s;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return ((t^(t>>>14))>>>0)%n;}const pool=[2,3,5,6,7,10,11,13];const r=pool[rand(level===1?4:8)],v=pool.filter(x=>x!==r),u=v[rand(v.length)];const terms=Array.from({length:level===3?4:level===2?3:2},(_,i)=>{const a=level===1?1:1+rand(4),k=(1+rand(5))*(i&&rand(2)?-1:1);return {k,n:a*a*(i%2?u:r)};});return {kind:"sum",level,terms,answer:sumTerms(terms)};}
function checkSum(q,rows){if(!Array.isArray(rows)||rows.length<1||rows.length>4)return false;const seen=new Set(),out=[];for(const pair of rows){if(!Array.isArray(pair)||pair.length!==2)return false;const parsed=parseInput(pair[0],pair[1]);if(!parsed)return false;const [k,r]=parsed;if(r<1||simplify(r)[0]!==1||seen.has(r))return false;if(k===0){if(rows.length!==1||r!==1)return false;continue;}seen.add(r);out.push([k,r]);}out.sort((a,b)=>a[1]-b[1]);return JSON.stringify(out)===JSON.stringify(q.answer);}
// Keep scoring for a requested form separate from mathematical equivalence.
function assessExercise(q,a,b,d){
  if(q.kind==="compare")return checkExercise(q,a)?"correct":"wrong";
  const input=parseInput(a,b,d);
  if(!input)return "invalid";
  if(input.every((value,i)=>value===q.answer[i]))return "correct";
  if(q.kind==="input")return "wrong";
  return normalize(...input).every((value,i)=>value===q.answer[i])?"equivalent":"wrong";
}
function assessSum(q,rows){
  if(!Array.isArray(rows)||rows.length<1||rows.length>4)return "invalid";
  const terms=[];
  for(const row of rows){
    if(!Array.isArray(row)||row.length!==2)return "invalid";
    const input=parseInput(...row);
    if(!input)return "invalid";
    terms.push({k:input[0],n:input[1]});
  }
  if(checkSum(q,rows))return "correct";
  return JSON.stringify(sumTerms(terms))===JSON.stringify(q.answer)?"equivalent":"wrong";
}
return {gcd,simplify,normalize,generate,check,kinds,generateExercise,checkExercise,generateSum,checkSum,parseInput,assessExercise,assessSum};
};
const api=makeCore();if(typeof module!=="undefined"&&module.exports)module.exports=api;else root.RootLab=api;
})(globalThis);
