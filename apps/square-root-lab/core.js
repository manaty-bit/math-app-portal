(function(root){
const makeCore=function makeCore(){
"use strict";
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a;}
function simplify(n){if(!Number.isSafeInteger(n)||n<0)throw new RangeError("nonnegative safe integer required");if(n===0)return [0,1];let a=1,b=n;for(let k=2;k*k<=b;k++){while(b%(k*k)===0){a*=k;b/=k*k;}}return [a,b];}
function normalize(a,b,d=1){if(!Number.isSafeInteger(a)||!Number.isSafeInteger(b)||!Number.isSafeInteger(d)||b<0||d===0)throw new RangeError("invalid radical");const [c,r]=simplify(b);a*=c;if(!Number.isSafeInteger(a))throw new RangeError("overflow");if(!a)return [0,1,1];if(d<0){a=-a;d=-d;}const g=gcd(a,d);return [a/g,r,d/g];}
function generate(seed){let x=(Math.imul(seed>>>0,1664525)+1013904223)>>>0;const n=2+x%399;return {n,answer:simplify(n)};}
function check(n,a,b){if(!/^\d{1,6}$/.test(a)||!/^\d{1,6}$/.test(b))return false;const [c,d]=simplify(n);return Number(a)===c&&Number(b)===d;}
const kinds=["simplify","compare","multiply","divide","add","subtract","rationalize"];
function generateExercise(kind,level,seed){
if(!kinds.includes(kind)||![1,2,3].includes(level))throw new RangeError("invalid mode");
let state=seed>>>0;function rand(n){state=(state+0x6D2B79F5)>>>0;let t=state;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return ((t^(t>>>14))>>>0)%n;}function between(a,b){return a+rand(b-a+1);}
const sf=[2,3,5,6,7,10,11,13,14,15],r=sf[rand(level===1?4:sf.length)];const a=between(2,level===1?5:10),b=between(2,level===1?5:10);
let q={kind,level},x,y,k=1,l=1;const root=(n)=>({n,k:1});const term=(n,k)=>({n,k});
if(kind==="simplify"){x=a*a*r;if(level===3&&rand(5)===0)x=0;else if(level===3&&rand(4)===0)x=a*a; q.left=root(x);q.answer=normalize(1,x);}
if(kind==="compare"){x=between(2,level===1?40:99);y=between(2,level===1?40:99);if(level===2){k=between(1,4);l=between(1,4);}if(level===3){k=between(1,4)*(rand(2)?1:-1);l=between(1,4)*(rand(2)?1:-1);if(rand(4)===0){y=x;k=l;}}q.left=term(x,k);q.right=term(y,l);const cmp=Math.sign(k)-Math.sign(l)||Math.sign(k)*(Math.sign(k*k*x-l*l*y));q.answer=cmp<0?"<":cmp>0?">":"=";}
if(kind==="multiply"||kind==="divide"){x=level===1?a:r*a;y=level===1?b:r*b;k=level===3?between(1,4)*(rand(2)?1:-1):1;l=level===3?between(1,4):1;q.left=term(x,k);q.right=term(y,l);q.answer=kind==="multiply"?normalize(k*l,x*y):normalize(k,x*y,l*y);}
if(kind==="add"||kind==="subtract"){x=level===1?r:a*a*r;y=level===1?r:b*b*r;k=level===1?between(1,9):level===2?1:between(1,4)*(rand(2)?1:-1);l=level===1?between(1,9):level===2?1:between(1,4);q.left=term(x,k);q.right=term(y,l);const [c]=simplify(x),[d]=simplify(y);q.answer=normalize(k*c+(kind==="add"?1:-1)*l*d,r);}
if(kind==="rationalize"){x=level===1?sf[rand(sf.length)]:a*a*r;k=level===1?between(1,3):between(1,9);l=level===3?between(2,4):1;q.left={n:1,k};q.right=term(x,l);q.answer=normalize(k,x,l*x);}
return q;
}
function checkExercise(q,a,b,d){if(q.kind==="compare")return a===q.answer;if(!/^-?\d{1,6}$/.test(a)||!/^\d{1,6}$/.test(b)||!/^\d{1,6}$/.test(d))return false;return [Number(a),Number(b),Number(d)].every((v,i)=>v===q.answer[i]);}
function sumTerms(terms){const m=new Map();for(const t of terms){const [a,r]=normalize(t.k,t.n);m.set(r,(m.get(r)||0)+a);}return [...m].filter(x=>x[1]!==0).sort((a,b)=>a[0]-b[0]).map(([r,a])=>[a,r]);}
function generateSum(level,seed){if(![1,2,3].includes(level))throw new RangeError("level");let s=seed>>>0;function rand(n){s=(s+0x6D2B79F5)>>>0;let t=s;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return ((t^(t>>>14))>>>0)%n;}const pool=[2,3,5,6,7,10,11,13];const r=pool[rand(level===1?4:8)],v=pool.filter(x=>x!==r),u=v[rand(v.length)];const terms=Array.from({length:level===3?4:level===2?3:2},(_,i)=>{const a=level===1?1:1+rand(4),k=(1+rand(5))*(i&&rand(2)?-1:1);return {k,n:a*a*(i%2?u:r)};});return {kind:"sum",level,terms,answer:sumTerms(terms)};}
function checkSum(q,rows){if(!Array.isArray(rows)||rows.length<1||rows.length>4)return false;const seen=new Set(),out=[];for(const pair of rows){if(!Array.isArray(pair)||pair.length!==2)return false;const [a,b]=pair;if(!/^-?\d{1,6}$/.test(a)||!/^\d{1,6}$/.test(b))return false;const k=Number(a),r=Number(b);if(r<1||simplify(r)[0]!==1||seen.has(r))return false;if(k===0){if(rows.length!==1||r!==1)return false;continue;}seen.add(r);out.push([k,r]);}out.sort((a,b)=>a[1]-b[1]);return JSON.stringify(out)===JSON.stringify(q.answer);}
return {gcd,simplify,normalize,generate,check,kinds,generateExercise,checkExercise,generateSum,checkSum};
};
const api=makeCore();if(typeof module!=="undefined"&&module.exports)module.exports=api;else root.RootLab=api;
})(globalThis);
