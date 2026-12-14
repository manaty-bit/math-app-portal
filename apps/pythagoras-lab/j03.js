/* J03 Euclid I.47: congruent triangles and same-base same-height area. */
(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory(require('./geometry.js'));else root.PythagorasJ03=factory(root.PythagorasGeometry);})(globalThis,function factory(g){
'use strict';
const cases=[[3,4],[4,3],[5,12],[5,5],[2,5],[6,8]],defaultIndex=0,predictionStep=2,durations=[550,450,1300,500,1300,500,550];
const validGuess=x=>['sas','ss','looks'].includes(x);
const allowed=(cursor,guess,action)=>validGuess(guess)||cursor<predictionStep-1e-8||!['next','play'].includes(action);
const playTarget=guess=>validGuess(guess)?durations.length:predictionStep;
function build(a,b){const {A,B,C,c}=g.triangle(a,b),n=[a,b],D=g.add(A,n),E=g.add(B,n),H=g.foot(C,A,B),K=g.add(H,n),F=[b,-b],G=[0,-b],I=[-a,a],J=[-a,0];return {a,b,c,A,B,C,D,E,H,K,F,G,I,J,triangle:[A,B,C],squares:{a:[C,B,I,J],b:[C,A,F,G],c:[A,B,E,D]},rectangles:{a:[H,B,E,K],b:[A,H,K,D]},source:{b:[A,B,F],a:[B,A,I]},target:{b:[A,D,C],a:[B,E,C]}}}
function model(i){if(i?.kind==='comparison'){if(!Number.isFinite(i.a)||!Number.isFinite(i.b)||i.a<=0||i.b<=0)throw RangeError('comparison legs');return build(i.a,i.b);}if(!cases[i])throw RangeError('case');return build(...cases[i])}
function rotated(x,side,t){const p=x.source[side],o=p[0],q=Math.max(0,Math.min(1,t)),theta=(side==='b'?-1:1)*Math.PI/2*q*q*(3-2*q);return p.map(v=>g.add(o,g.rotate(g.sub(v,o),theta)))}
function frame(x,cursor){const side=cursor<4?'b':'a',start=side==='b'?2:4,t=Math.max(0,Math.min(1,cursor-start));return {side,t,poly:rotated(x,side,t),show:cursor>=2&&cursor<6,doneB:cursor>=4,doneA:cursor>=6}}
return {cases,defaultIndex,predictionStep,durations,validGuess,allowed,playTarget,build,model,rotated,frame};
});
