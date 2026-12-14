/* U01 orthogonal coordinate sums, independent of screen projection. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.PythagorasU01=api;})(globalThis,function modelFactory(){
'use strict';
const cases=[[3,4,12,4,2,1],[2,3,6,2,3,4],[1,2,2,4,3,2],[4,4,4,4,4,4]],defaultIndex=0,predictionStep=4,durations=[650,800,850,450,1000,600];
const validGuess=x=>['square','linear','impossible'].includes(x),allowed=(c,q,a)=>validGuess(q)||c<predictionStep-1e-8||!['next','play'].includes(a),playTarget=q=>validGuess(q)?durations.length:predictionStep;
const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0),norm2=a=>dot(a,a),sub=(a,b)=>a.map((v,i)=>v-b[i]);
function build(lengths){if(!Array.isArray(lengths)||lengths.length<2||lengths.length>8||!lengths.every(v=>Number.isFinite(v)&&v>0)||!Number.isFinite(norm2(lengths)))throw RangeError('2 to 8 positive finite lengths');const n=lengths.length,partial=lengths.map((_,i)=>lengths.slice(0,i+1).reduce((s,v)=>s+v*v,0));return {lengths:[...lengths],n,partial,diagonals:partial.map(Math.sqrt)}}
function box(lengths){const n=lengths.length;if(n<2||n>4)throw RangeError('2 to 4 dimensions');const vertices=Array.from({length:2**n},(_,i)=>lengths.map((v,j)=>(i&(1<<j))?v:0));const edges=[];for(let i=0;i<vertices.length;i++)for(let j=0;j<n;j++)if(!(i&(1<<j)))edges.push({from:i,to:i|(1<<j),axis:j});return {vertices,edges}}
function embed(p){return [p[0]+(p[3]||0)*.52,p[1]+(p[3]||0)*.60,(p[2]||0)+(p[3]||0)*.42]}
function rotate3(p,yaw,pitch){const a=yaw*Math.PI/180,b=pitch*Math.PI/180,x=p[0]*Math.cos(a)-p[1]*Math.sin(a),y=p[0]*Math.sin(a)+p[1]*Math.cos(a);return [x,y*Math.sin(b)+p[2]*Math.cos(b),y*Math.cos(b)-p[2]*Math.sin(b)]}
function project(p,yaw,pitch){return rotate3(embed(p),yaw,pitch).slice(0,2)}
function model(i){if(!cases[i])throw RangeError('case');return build(cases[i])}
function frame(i,cursor){const x=model(i),step=Math.floor(cursor+1e-9),clamp=t=>Math.max(0,Math.min(1,t));return {...x,dimension:step<2?2:step<5?3:4,baseProgress:clamp(cursor),spaceProgress:clamp(cursor-2),fourProgress:clamp(cursor-4),step}}
function caseLabel(i,locale){return (locale==='ja'?'例 ':'Example ')+(i+1)+' ('+cases[i].slice(0,3).join(', ')+')'}
return {cases,defaultIndex,predictionStep,durations,validGuess,allowed,playTarget,build,box,embed,rotate3,project,model,frame,caseLabel,norm2,sub};
});