/* U02: orthogonal projection and full-rank simple linear least squares. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.PythagorasU02=api;})(globalThis,function factory(){
'use strict';
const cases=[[3,4,2,1],[4,2,1,2],[2,5,3,-1],[-3,4,1,1]],data=[[1,2,2,4,6],[5,4,4,2,1],[2,5,3,7,6],[3,2,5,4,7]],defaultIndex=0,predictionStep=3,durations=[650,700,500,500,850,500];
const validGuess=x=>['minimum','equal','negative'].includes(x),allowed=(c,q,a)=>validGuess(q)||c<predictionStep-1e-8||!['next','play'].includes(a),playTarget=q=>validGuess(q)?durations.length:predictionStep;
const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0),sub=(a,b)=>a.map((v,i)=>v-b[i]),mul=(a,k)=>a.map(v=>v*k),norm2=a=>dot(a,a);
function projection(x,u,t=0){if(x.length!==u.length||!x.length||![...x,...u,t].every(Number.isFinite)||!norm2(u))throw RangeError('nonzero direction and finite coordinates');const alpha=dot(x,u)/norm2(u),p=mul(u,alpha),r=sub(x,p),q=mul(u,alpha+t),gap=sub(p,q);return {x,u,alpha,p,r,q,gap,error2:norm2(sub(x,q)),min2:norm2(r),extra2:norm2(gap)}}
function regress(xs,ys){if(xs.length!==ys.length||xs.length<2||![...xs,...ys].every(Number.isFinite))throw RangeError('valid paired data');const n=xs.length,mean=a=>a.reduce((s,v)=>s+v,0)/n,mx=mean(xs),my=mean(ys),xc=xs.map(v=>v-mx),yc=ys.map(v=>v-my),den=norm2(xc);if(!den)throw RangeError('nonconstant x');const b=dot(xc,yc)/den,a=my-b*mx,fit=xs.map(v=>a+b*v),r=sub(ys,fit);return {xs:[...xs],ys:[...ys],a,b,fit,r,sse:norm2(r),sumR:r.reduce((s,v)=>s+v,0),dotXR:dot(xs,r)}}
function candidate(f,da,db){if(![da,db].every(Number.isFinite))throw RangeError('finite offsets');const a=f.a+da,b=f.b+db,q=f.xs.map(v=>a+b*v),r=sub(f.ys,q),gap=sub(f.fit,q);return {a,b,q,r,gap,sse:norm2(r),extra:norm2(gap),min:f.sse}}
function model(i){if(!cases[i])throw RangeError('case');const [x,y,u,v]=cases[i];return {x:[x,y],u:[u,v],fit:regress([-2,-1,0,1,2],data[i])}}
function frame(i,cursor){const x=model(i),clamp=t=>Math.max(0,Math.min(1,t));return {...x,step:Math.floor(cursor+1e-9),foot:clamp(cursor),compare:clamp(cursor-1),regression:cursor>=4,fitProgress:clamp(cursor-4)}}
function caseLabel(i,locale){return (locale==='ja'?'例 ':'Example ')+(i+1)}
return {cases,defaultIndex,predictionStep,durations,validGuess,allowed,playTarget,projection,regress,candidate,model,frame,caseLabel,dot,norm2,sub};
});