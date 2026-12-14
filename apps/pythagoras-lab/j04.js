/* J04: similar figures, area scales with squared corresponding length. */
(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory(require('./geometry.js'));else root.PythagorasJ04=factory(root.PythagorasGeometry);})(globalThis,function factory(g){
'use strict';
const shapes=['square','triangle','semicircle','hexagon'],legs=[[3,4],[4,3],[5,12],[5,5],[2,5],[1,8]],cases=shapes.flatMap(s=>legs.map(([a,b])=>[a,b,s])),defaultIndex=0,predictionStep=2,durations=[550,600,500,600,500,500];
const validGuess=x=>['less','equal','greater'].includes(x),allowed=(cursor,guess,action)=>validGuess(guess)||cursor<predictionStep-1e-8||!['next','play'].includes(action),playTarget=guess=>validGuess(guess)?durations.length:predictionStep;
function coefficient(shape){switch(shape){case 'square':return 1;case 'triangle':return Math.sqrt(3)/4;case 'semicircle':return Math.PI/8;case 'hexagon':return 3*Math.sqrt(3)/2;default:throw RangeError('shape')}}
function figure(A,B,third,shape){const d=g.sub(B,A),len=g.length(d),u=g.unit(d),sign=g.cross(d,g.sub(third,A))>0?-1:1,v=g.mul(g.normal(u),sign),at=(x,y)=>g.add(A,g.add(g.mul(u,x*len),g.mul(v,y*len)));let poly;
if(shape==='semicircle'){poly=[A,B,...Array.from({length:63},(_,i)=>{const t=Math.PI*(i+1)/64;return at(.5+.5*Math.cos(t),.5*Math.sin(t))})];return {shape,A,B,poly,mid:at(.5,.5),center:at(.5,0),len,area:coefficient(shape)*len*len}}
const n={square:4,triangle:3,hexagon:6}[shape];if(!n)throw RangeError('shape');const local=[[0,0],[1,0]];for(let j=1;j<n-1;j++){const t=2*Math.PI*j/n,last=local[local.length-1];local.push([last[0]+Math.cos(t),last[1]+Math.sin(t)])}poly=local.map(([x,y])=>at(x,y));return {shape,A,B,poly,len,area:coefficient(shape)*len*len}}
function build(a,b,shape){const {A,B,C,c}=g.triangle(a,b);const k=coefficient(shape),figures=[figure(B,C,A,shape),figure(C,A,B,shape),figure(A,B,C,shape)];return {a,b,c,A,B,C,k,shape,figures,areas:figures.map(q=>q.area)}}
function model(i){if(i?.kind==='comparison'){if(!Number.isFinite(i.a)||!Number.isFinite(i.b)||i.a<=0||i.b<=0)throw RangeError('comparison legs');return build(i.a,i.b,'square');}if(!cases[i])throw RangeError('case');return build(...cases[i])}
function indexFor(shape,i){return shapes.includes(shape)&&Number.isInteger(i)&&i>=0&&i<legs.length?shapes.indexOf(shape)*legs.length+i:-1}
function frame(cursor){return {legs:Math.max(0,Math.min(1,cursor)),hyp:Math.max(0,Math.min(1,cursor-1)),result:Math.max(0,Math.min(1,cursor-2))}}
return {shapes,legs,cases,defaultIndex,predictionStep,durations,validGuess,allowed,playTarget,coefficient,figure,build,model,indexFor,frame};
});
