(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory(require('./geometry.js'));else root.PythagorasH02=factory(root.PythagorasGeometry);})(globalThis,function ptolemy(g){
'use strict';
const cases=[[10,85,190,285],[15,100,210,310],[20,120,200,300],[35,110,225,320]],defaultIndex=0,predictionStep=2,durations=[500,500,500,500,600,700,500];
const validGuess=x=>['aa','sas','looks'].includes(x),allowed=(c,q,a)=>validGuess(q)||c<predictionStep-1e-8||!['next','play'].includes(a),playTarget=q=>validGuess(q)?durations.length:predictionStep;
const rectAngles=[20,120,200,300];
function build(angles){if(angles.length!==4||!angles.every((v,i)=>Number.isFinite(v)&&v>=0&&v<360&&(!i||v>angles[i-1])))throw RangeError('four ordered distinct angles');const [A,B,C,D]=angles.map(t=>[Math.cos(t*Math.PI/180),Math.sin(t*Math.PI/180)]);const ab=g.sub(B,A),ad=g.sub(D,A),ac=g.sub(C,A),theta=Math.atan2(g.cross(ac,ad),g.dot(ac,ad)),ray=g.rotate(ab,theta),bd=g.sub(D,B),den=g.cross(ray,bd);if(Math.abs(den)<1e-12)throw RangeError('degenerate');const K=g.add(A,g.mul(ray,g.cross(g.sub(B,A),bd)/den));const len=(p,q)=>g.dist(p,q);return {A,B,C,D,K,angles,AB:len(A,B),BC:len(B,C),CD:len(C,D),AD:len(A,D),AC:len(A,C),BD:len(B,D),BK:len(B,K),KD:len(K,D)}}
function model(i){if(!cases[i])throw RangeError('case');return build(cases[i])}
function frame(i,cursor){if(cursor<=5)return model(i);const t=Math.min(1,cursor-5);return build(cases[i].map((v,j)=>v+(rectAngles[j]-v)*t))}
function caseLabel(i,locale){return (locale==='ja'?'四角形 ':'Quadrilateral ')+(i+1)}
return {cases,defaultIndex,predictionStep,durations,validGuess,allowed,playTarget,build,model,frame,caseLabel};
});
