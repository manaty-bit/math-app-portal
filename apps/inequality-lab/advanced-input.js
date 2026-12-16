(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.InequalityInput=api;})(globalThis,()=>{
'use strict';
// Exact algebra in a finite multiquadratic field: numerator and denominator are
// sparse integer sums of square-free radicals. Equality uses cross multiplication.
const M=(n,k=1)=>n===0n?new Map():new Map([[k,n]]);
function sum(a,b,sign=1n){const c=new Map(a);for(const [k,v] of b){const n=(c.get(k)||0n)+sign*v;if(n)c.set(k,n);else c.delete(k);}return c;}
function gcd(a,b){while(b){const t=a%b;a=b;b=t;}return a;}
function product(a,b){const c=new Map();for(const [k,v] of a)for(const [l,w] of b){const g=gcd(k,l),key=k/g*(l/g);if(!Number.isSafeInteger(key)||key>1e9)throw Error('range');const z=(c.get(key)||0n)+v*w*BigInt(g);if(z)c.set(key,z);else c.delete(key);}if(c.size>128||[...c.values()].some(v=>String(v).length>180))throw Error('range');return c;}
const val=(n,d=1n)=>({n:M(n),d:M(d)}),plus=(a,b,sign=1n)=>({n:sum(product(a.n,b.d),product(b.n,a.d),sign),d:product(a.d,b.d)}),times=(a,b)=>({n:product(a.n,b.n),d:product(a.d,b.d)}),divide=(a,b)=>{if(!b.n.size)throw Error('zero denominator');return {n:product(a.n,b.d),d:product(a.d,b.n)};};
function root(k){if(!Number.isInteger(k)||k<0||k>10000)throw Error('radicand');if(!k)return val(0n);let a=1;for(let p=2;p*p<=k;p++)while(k%(p*p)===0){a*=p;k/=p*p;}return {n:M(BigInt(a),k),d:M(1n)};}
function parse(raw,allowRadical=true){let s=String(raw).trim().replaceAll('−','-').replaceAll('×','*').replaceAll('÷','/').replaceAll('√','sqrt').replace(/\s/g,'');if(!s||s.length>100)throw Error('input');let i=0,depth=0;
 function group(open,close){if(s[i++]!==open)throw Error('group');if(++depth>18)throw Error('depth');let a=expr();depth--;if(s[i++]!==close)throw Error('group');return a;}
 function atom(){if(s[i]==='(')return group('(',')');if(s[i]==='{')return group('{','}');if(s.startsWith('\\frac',i)){i+=5;return divide(group('{','}'),group('{','}'));}
  if(s.startsWith('\\sqrt',i)||s.startsWith('sqrt',i)){if(!allowRadical)throw Error('radical disabled');i+=s[i]==='\\'?5:4;let m;if(s[i]==='('||s[i]==='{'){const o=s[i++],c=o==='('?')':'}';m=s.slice(i).match(/^\d+/);if(!m)throw Error('root');i+=m[0].length;if(s[i++]!==c)throw Error('root');}else{m=s.slice(i).match(/^\d+/);if(!m)throw Error('root');i+=m[0].length;}return root(Number(m[0]));}
  const m=s.slice(i).match(/^(?:\d+(?:\.\d+)?|\.\d+)/);if(!m||m[0].length>16)throw Error('number');i+=m[0].length;const [a,b='']=m[0].split('.');return val(BigInt((a||'0')+b),10n**BigInt(b.length));}
 function unary(){let sign=1n;while(s[i]==='+'||s[i]==='-'){if(s[i++]==='-')sign=-sign;}return times(val(sign),atom());}
 function term(){let a=unary();while(i<s.length){if(s[i]==='*'||s[i]==='/'){const c=s[i++];const b=unary();a=c==='*'?times(a,b):divide(a,b);}else if(/[({]/.test(s[i])||s.startsWith('sqrt',i)||s.startsWith('\\sqrt',i)||s.startsWith('\\frac',i)){a=times(a,unary());}else break;}return a;}
 function expr(){let a=term();while(s[i]==='+'||s[i]==='-'){const c=s[i++];a=plus(a,term(),c==='+'?1n:-1n);}return a;}
 const a=expr();if(i!==s.length||!a.d.size)throw Error('trailing input');return a;}
function equals(a,b,allowRadical=true){try{const x=parse(a,allowRadical),y=parse(b,allowRadical);return !sum(product(x.n,y.d),product(y.n,x.d),-1n).size;}catch{return false;}}
function valid(s,allowRadical){try{parse(s,allowRadical);return true;}catch{return false;}}
function shape(r){if(!r.length)return 'empty';if(r.length===1){const i=r[0];if(!i.l&&!i.u)return 'all';if(!i.l)return 'left';if(!i.u)return 'right';return equals(i.l.t,i.u.t)?'point':'inside';}return r.every(i=>i.l&&i.u&&equals(i.l.t,i.u.t))?'points':'outside';}
function spec(r){const kind=shape(r);let ends=[];if(kind==='left')ends=[{v:r[0].u,closed:r[0].uc,dir:'left'}];if(kind==='right')ends=[{v:r[0].l,closed:r[0].lc,dir:'right'}];if(kind==='inside')ends=[{v:r[0].l,closed:r[0].lc,dir:'right'},{v:r[0].u,closed:r[0].uc,dir:'left'}];if(kind==='outside')ends=[{v:r[0].u,closed:r[0].uc,dir:'left'},{v:r[1].l,closed:r[1].lc,dir:'right'}];if(kind==='point'||kind==='points')ends=r.map(i=>({v:i.l,closed:true,dir:'point'}));return {kind,ends};}
function check(r,kind,entries,allowRadical){const s=spec(r);if(s.kind!==kind||entries.length!==s.ends.length)return false;const attempt=(es)=>es.every((e,i)=>e.closed===s.ends[i].closed&&equals(e.value,s.ends[i].v.t,allowRadical));return attempt(entries)||kind==='points'&&attempt(entries.slice().reverse());}
return {parse,valid,equals,spec,check};
});