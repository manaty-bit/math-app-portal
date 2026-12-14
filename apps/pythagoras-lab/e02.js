/* E02: congruent pieces, two arrangements. */
(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory(require('./geometry.js'),require('./animation.js'));else root.PythagorasE02=factory(root.PythagorasGeometry,root.PythagorasAnimation);})(globalThis,function factory(g,anim){
'use strict';
const predictionStep=2,durations=Object.freeze([600,450,950,950,950,950,500,500]),cases=Object.freeze(Array.from({length:225},(_,i)=>Object.freeze([1+Math.floor(i/15)/2,1+(i%15)/2]))),defaultIndex=66;
const validGuess=x=>['less','equal','greater'].includes(x);
const allowed=(cursor,guess,action)=>validGuess(guess)||cursor<predictionStep-1e-8||!['next','play'].includes(action);
const playTarget=guess=>validGuess(guess)?durations.length:predictionStep;
function indexFor(a,b){return Math.round((a-1)*2)*15+Math.round((b-1)*2)}
function build(a,b){if(![a,b].every(x=>Number.isFinite(x)&&x>0)||!Number.isFinite(a+b))throw new RangeError('positive finite legs');const L=a+b,A=[[0,0],[L,0],[L,L],[0,L]],B=[[0,a],[L,0],[a,L],[a,a]],angles=[0,Math.PI/2,Math.PI,Math.PI*1.5],base=[[0,0],[a,0],[0,b]];
 const pose=(v,i)=>({x:v[0],y:v[1],angle:angles[i]});
 const before=A.map(pose),after=B.map(pose),polys=poses=>poses.map(q=>anim.rigidFrame(base,q,q,0));
 return {a,b,L,base,before,after,triBefore:polys(before),triAfter:polys(after),central:[[a,0],[L,a],[b,L],[0,b]],remaining:[[[0,0],[a,0],[a,a],[0,a]],[[a,a],[L,a],[L,L],[a,L]]],outer:[[0,0],[L,0],[L,L],[0,L]]};
}
function model(index){if(index?.kind==='comparison'){if(!Number.isFinite(index.a)||!Number.isFinite(index.b)||index.a<=0||index.b<=0)throw RangeError('comparison legs');return build(index.a,index.b);}if(!cases[index])throw RangeError('example');return build(...cases[index])}
function pieces(x,cursor,offset){return x.before.map((q,i)=>{const b=x.after[i],end={x:b.x+offset[0],y:b.y+offset[1],angle:b.angle};return anim.rigidFrame(x.base,q,end,Math.max(0,Math.min(1,cursor-2-i)))})}
return {predictionStep,durations,cases,defaultIndex,validGuess,allowed,playTarget,indexFor,build,model,pieces};
});
