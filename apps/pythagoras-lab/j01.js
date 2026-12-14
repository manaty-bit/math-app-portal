/* J01: similarity, with orientation explicitly aligned before scaling. */
(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory(require('./geometry.js'));else root.PythagorasJ01=factory(root.PythagorasGeometry);})(globalThis,function factory(g){
'use strict';
const cases=[[3,4],[4,3],[5,12],[6,8],[5,5],[2,5]],defaultIndex=0,predictionStep=2,durations=[650,400,550,1100,500,500,500];
const validGuess=x=>['angles','sides','appearance'].includes(x);
const allowed=(cursor,guess,action)=>validGuess(guess)||cursor<predictionStep-1e-8||!['next','play'].includes(action);
const playTarget=guess=>validGuess(guess)?durations.length:predictionStep;
function aligned(points){const [A,B,C]=points,u=g.unit(g.sub(A,C)),v=g.unit(g.sub(B,C));return points.map(p=>{const d=g.sub(p,C);return [g.dot(d,u),g.dot(d,v)]})}
function build(a,b){const {A,B,C,c}=g.triangle(a,b),H=g.foot(C,A,B),AH=g.dist(A,H),BH=g.dist(B,H),CH=g.dist(C,H);const triangles=[[A,B,C],[A,C,H],[C,B,H]],ordered=[['A','B','C'],['A','C','H'],['C','B','H']];const copies=triangles.map(aligned);return {A,B,C,H,a,b,c,AH,BH,CH,triangles,ordered,copies,ratios:[1,b/c,a/c]}}
function model(index){if(index?.kind==='comparison'){if(!Number.isFinite(index.a)||!Number.isFinite(index.b)||index.a<=0||index.b<=0)throw RangeError('comparison legs');return build(index.a,index.b);}if(!cases[index])throw RangeError('case');return build(...cases[index])}
function frame(x,cursor){const t=Math.max(0,Math.min(1,cursor-3)),e=t*t*(3-2*t);return x.copies.map((p,i)=>p.map(q=>g.mul(q,1+e*(1/x.ratios[i]-1))))}
return {cases,defaultIndex,predictionStep,durations,validGuess,allowed,playTarget,aligned,build,model,frame};
});
