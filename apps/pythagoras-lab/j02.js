/* J02: area decomposition and equality-preserving subtraction. */
(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory(require('./e02.js'),require('./geometry.js'));else root.PythagorasJ02=factory(root.PythagorasE02,root.PythagorasGeometry);})(globalThis,function factory(e02,g){
'use strict';
const cases=e02.cases,defaultIndex=66,predictionStep=3,durations=[500,600,450,1100,450,450];
const validGuess=x=>['subtract','oneSide','divide'].includes(x);
const allowed=(cursor,guess,action)=>validGuess(guess)||cursor<predictionStep-1e-8||!['next','play'].includes(action);
const playTarget=guess=>validGuess(guess)?durations.length:predictionStep;
function build(a,b){const x=e02.build(a,b),L=x.L,rect=(x0,y0,x1,y1)=>[[x0,y0],[x1,y0],[x1,y1],[x0,y1]];return {...x,c:Math.hypot(a,b),left:[{id:'aa',poly:rect(0,0,a,a),area:a*a},{id:'bb',poly:rect(a,a,L,L),area:b*b},{id:'ab1',poly:rect(a,0,L,a),area:a*b},{id:'ab2',poly:rect(0,a,a,L),area:a*b}],right:[{id:'cc',poly:x.central,area:g.area(x.central)},...x.triBefore.map((poly,i)=>({id:'half'+i,poly,area:a*b/2}))]}}
function model(i){if(i?.kind==='comparison'){if(!Number.isFinite(i.a)||!Number.isFinite(i.b)||i.a<=0||i.b<=0)throw RangeError('comparison legs');return build(i.a,i.b);}if(!cases[i])throw RangeError('case');return build(...cases[i])}
function frame(cursor){const t=Math.max(0,Math.min(1,cursor-3));return {leftReveal:Math.max(0,Math.min(1,cursor)),rightReveal:Math.max(0,Math.min(1,cursor-1)),removed:t*t*(3-2*t)}}
return {cases,defaultIndex,predictionStep,durations,validGuess,allowed,playTarget,build,model,frame,indexFor:e02.indexFor};
});
