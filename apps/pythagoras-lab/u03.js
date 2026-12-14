/* U03 real function inner product on [-pi,pi]. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.PythagorasU03=api;})(globalThis,function factory(){
'use strict';
const cases=[[1,1],[2,1],[1,3],[2,-1],[-1,-2],[.5,2],[0,2]],defaultIndex=0,predictionStep=2,durations=[650,500,1800,500,700,500],pi=Math.PI;
const validGuess=x=>['zero','positive','negative'].includes(x),allowed=(c,q,a)=>validGuess(q)||c<predictionStep-1e-8||!['next','play'].includes(a),playTarget=q=>validGuess(q)?durations.length:predictionStep;
function build(A,B){if(![A,B].every(Number.isFinite)||!Number.isFinite(A*A+B*B))throw RangeError('finite amplitudes');return {A,B,f:x=>A*Math.sin(x),g:x=>B*Math.cos(x),sum:x=>A*Math.sin(x)+B*Math.cos(x),product:x=>A*B*Math.sin(x)*Math.cos(x),cross:0,f2:pi*A*A,g2:pi*B*B,sum2:pi*(A*A+B*B),positive:Math.abs(A*B),negative:-Math.abs(A*B),integral:x=>A*B/2*Math.sin(x)**2}}
function model(i){if(!cases[i])throw RangeError('case');return build(...cases[i])}
function frame(i,cursor){const z=model(i),t=Math.max(0,Math.min(1,cursor-2)),end=-pi+2*pi*t;return {...z,step:Math.floor(cursor+1e-9),end,t,accumulated:z.integral(end)}}
function signedRegions(z,end){const bound=Math.max(-pi,Math.min(pi,end)),cuts=[-pi,-pi/2,0,pi/2,pi],regions=[];for(let i=0;i<4;i++){const l=cuts[i],r=Math.min(cuts[i+1],bound);if(r<=l)continue;regions.push({l,r,area:z.integral(r)-z.integral(l),sign:Math.sign(z.product((l+r)/2))})}return regions}
function caseLabel(i){return 'A = '+cases[i][0]+' / B = '+cases[i][1]}
return {cases,defaultIndex,predictionStep,durations,validGuess,allowed,playTarget,build,model,frame,signedRegions,caseLabel};
});