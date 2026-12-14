(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory(require('./geometry.js'));else root.PythagorasH03=factory(root.PythagorasGeometry);})(globalThis,function vectors(g){
'use strict';
const cases=[[3,0,0,4],[3,1,-1,3],[3,1,2,3],[3,1,-3,2],[2,-1,1,2]],defaultIndex=0,predictionStep=2,durations=[700,500,400,650,500];
const validGuess=x=>['zero','one','always'].includes(x),allowed=(c,q,a)=>validGuess(q)||c<predictionStep-1e-8||!['next','play'].includes(a),playTarget=q=>validGuess(q)?durations.length:predictionStep;
function build(ux,uy,vx,vy){if(![ux,uy,vx,vy].every(Number.isFinite)||!Math.hypot(ux,uy)||!Math.hypot(vx,vy))throw RangeError('nonzero finite vectors');const u=[ux,uy],v=[vx,vy],sum=g.add(u,v),u2=g.dot(u,u),v2=g.dot(v,v),dot=g.dot(u,v),sum2=g.dot(sum,sum);return {u,v,sum,u2,v2,dot,sum2,crossTerm:2*dot}}
function model(i){if(!cases[i])throw RangeError('case');return build(...cases[i])}
function frame(i,cursor){const x=model(i),t=Math.max(0,Math.min(1,cursor)),start=g.mul(x.u,t);return {...x,start,end:g.add(start,x.v),showSum:cursor>=1}}
function caseLabel(i,locale){const [a,b,c,d]=cases[i];return 'u=('+a+','+b+'), v=('+c+','+d+')'}
return {cases,defaultIndex,predictionStep,durations,validGuess,allowed,playTarget,build,model,frame,caseLabel};
});
