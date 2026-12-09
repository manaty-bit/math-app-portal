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
if(kind==="multiply"||kind==="divide"){x=level===1?a:r*a;y=kind==="divide"&&level===1?x:level===1?b:r*b;k=level===3?between(1,4)*(rand(2)?1:-1):1;l=level===3?between(1,4):1;q.left=term(x,k);q.right=term(y,l);q.answer=kind==="multiply"?normalize(k*l,x*y):normalize(k,x*y,l*y);}
if(kind==="add"||kind==="subtract"){x=level===1?r:a*a*r;y=level===1?r:b*b*r;k=level===1?between(1,9):level===2?1:between(1,4)*(rand(2)?1:-1);l=level===1?between(1,9):level===2?1:between(1,4);q.left=term(x,k);q.right=term(y,l);const [c]=simplify(x),[d]=simplify(y);q.answer=normalize(k*c+(kind==="add"?1:-1)*l*d,r);}
if(kind==="rationalize"){x=level===1?r:a*a*r;k=level===1?1:between(1,9);l=level===3?between(2,4):1;q.left={n:1,k};q.right=term(x,l);q.answer=normalize(k,x,l*x);}
return q;
}
function checkExercise(q,a,b,d){if(q.kind==="compare")return a===q.answer;if(!/^-?\d{1,6}$/.test(a)||!/^\d{1,6}$/.test(b)||!/^\d{1,6}$/.test(d))return false;return [Number(a),Number(b),Number(d)].every((v,i)=>v===q.answer[i]);}
return {gcd,simplify,normalize,generate,check,kinds,generateExercise,checkExercise};
};
const api=makeCore();if(typeof module!=="undefined"&&module.exports)module.exports=api;else root.RootLab=api;
})(globalThis);
