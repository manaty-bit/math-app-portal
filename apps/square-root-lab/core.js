(function(root){
"use strict";
function simplify(n){if(!Number.isSafeInteger(n)||n<0)throw new RangeError("nonnegative integer required");if(n===0)return [0,1];let a=1,b=n;for(let k=2;k*k<=b;k++){while(b%(k*k)===0){a*=k;b/=k*k;}}return [a,b];}
function generate(seed){let x=(seed>>>0);x=(Math.imul(x,1664525)+1013904223)>>>0;const n=2+x%399;return {n,answer:simplify(n)};}
function check(n,a,b){if(!/^\d{1,6}$/.test(a)||!/^\d{1,6}$/.test(b))return false;const [c,d]=simplify(n);return Number(a)===c&&Number(b)===d;}
const api={simplify,generate,check};if(typeof module!=="undefined")module.exports=api;else root.RootLab=api;
})(globalThis);