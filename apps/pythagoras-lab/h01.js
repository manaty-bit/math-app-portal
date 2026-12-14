/* H01: law of cosines, signed correction and projection. */
(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory(require('./geometry.js'));else root.PythagorasH01=factory(root.PythagorasGeometry);})(globalThis,function factory(g){
'use strict';
const legs=[[3,4],[4,3],[5,5],[5,8]],min=20,max=160,angles=Array.from({length:max-min+1},(_,i)=>min+i),cases=legs.flatMap(([a,b])=>angles.map(deg=>[a,b,deg])),defaultIndex=70,predictionStep=3,durations=[1100,1100,400,1100,500];
const validGuess=x=>['zero','one','negative'].includes(x),allowed=(cursor,guess,action)=>validGuess(guess)||cursor<predictionStep-1e-8||!['next','play'].includes(action),playTarget=guess=>validGuess(guess)?durations.length:predictionStep;
function indexFor(i,deg){return Number.isInteger(i)&&i>=0&&i<legs.length&&Number.isInteger(deg)&&deg>=min&&deg<=max?i*angles.length+deg-min:-1}
function build(a,b,deg){if(![a,b].every(v=>Number.isFinite(v)&&v>0)||!Number.isFinite(deg)||deg<min||deg>max)throw RangeError('invalid sides or angle');const rad=deg*Math.PI/180,cos=deg===90?0:Math.cos(rad),sin=deg===90?1:Math.sin(rad),C=[0,0],A=[b,0],B=[a*cos,a*sin],H=[a*cos,0],c=g.dist(A,B),base=a*a+b*b,correction=-2*a*b*cos,c2=c*c;return {a,b,deg,rad,cos,sin,C,A,B,H,c,c2,base,correction,projection:a*cos}}
function model(i){if(!cases[i])throw RangeError('case');return build(...cases[i])}
function frame(i,cursor){const [a,b,deg]=cases[i],lerp=(x,y,t)=>x+(y-x)*Math.max(0,Math.min(1,t));const theta=cursor<1?lerp(60,90,cursor):cursor<2?lerp(90,120,cursor-1):cursor<3?120:cursor<4?lerp(120,deg,cursor-3):deg;return build(a,b,theta)}
return {legs,min,max,angles,cases,defaultIndex,predictionStep,durations,validGuess,allowed,playTarget,indexFor,build,model,frame};
});
