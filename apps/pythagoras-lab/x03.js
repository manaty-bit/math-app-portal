/* X03: norm geometry and the parallelogram law. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.PythagorasX03=api;})(globalThis,function modelFactory(){
'use strict';
const cases=[[3,4],[2,2],[1,3]],defaultIndex=0,predictionStep=1,durations=[450,500,450],validGuess=x=>['yes','no'].includes(x),allowed=(c,q,a)=>validGuess(q)||c<predictionStep-1e-8||!['next','play'].includes(a),playTarget=q=>validGuess(q)?durations.length:predictionStep;
const norm=(p,k)=>{if(!Array.isArray(p)||!p.length||!p.every(Number.isFinite)||!['l1','l2','linf'].includes(k))throw RangeError('finite vector and known norm');return k==='l1'?p.reduce((s,x)=>s+Math.abs(x),0):k==='linf'?Math.max(...p.map(Math.abs)):Math.hypot(...p)};
function compare(u,v,k){if(u.length!==v.length)throw RangeError('dimension');const add=u.map((x,i)=>x+v[i]),sub=u.map((x,i)=>x-v[i]),a=norm(u,k),b=norm(v,k),c=norm(add,k),d=norm(sub,k);return {a,b,c,d,left:c*c+d*d,right:2*(a*a+b*b),squared:c*c,parts:a*a+b*b}}
function model(i){if(!cases[i])throw RangeError('case');const[a,b]=cases[i];return {a,b,u:[a,0],v:[0,b]}}
function frame(i,c){return {...model(i),step:Math.floor(c+1e-9)}}
function caseLabel(i,locale){return (locale==='ja'?'成分 ':'Components ')+cases[i].join(', ')}
return {cases,defaultIndex,predictionStep,durations,validGuess,allowed,playTarget,norm,compare,model,frame,caseLabel};
});