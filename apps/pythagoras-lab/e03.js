(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory(require('./geometry.js'));else root.PythagorasE03=factory(root.PythagorasGeometry);})(globalThis,function factory(g){
'use strict';
const cases=[[3,4],[4,3],[4,4],[2,5],[5,8],[.5,5]];
const square=s=>[[-s/2,-s/2],[s/2,-s/2],[s/2,s/2],[-s/2,s/2]];
function clip(poly,n){const out=[],eps=1e-10;for(let i=0;i<poly.length;i++){const a=poly[i],b=poly[(i+1)%poly.length],d=g.dot(a,n),e=g.dot(b,n);if(d>=-eps)out.push(a);if((d<-eps&&e>eps)||(d>eps&&e<-eps))out.push(g.add(a,g.mul(g.sub(b,a),d/(d-e))));}return out.filter((p,i)=>g.dist(p,out[(i+out.length-1)%out.length])>eps);}
function build(a,b){if(![a,b].every(v=>Number.isFinite(v)&&v>0))throw RangeError('positive legs');const A=Math.min(a,b),B=Math.max(a,b),c=Math.hypot(A,B),u=[B/c,-A/c],v=g.normal(u),big=square(B),small=square(A);
const corners=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([s,t])=>g.mul(g.add(g.mul(u,s),g.mul(v,t)),c/2));
const center=[B*1.75,-B*.1],smallOrigin=[0,-B/2-A/2-B*.25],targets=[...corners.map(p=>g.add(p,center)),center],pieces=[];
for(let i=0;i<4;i++){const [s,t]=[[-1,-1],[1,-1],[1,1],[-1,1]][i];const poly=clip(clip(big,g.mul(u,-s)),g.mul(v,-t));pieces.push({id:i,poly,origin:[0,0],target:targets[i]});}
pieces.push({id:4,poly:small,origin:smallOrigin,target:center});
return {A,B,c,big,small,center,smallOrigin,target:corners.map(p=>g.add(p,center)),targets,pieces,u,v};}
const polygon=(piece,pos)=>piece.poly.map(p=>g.add(p,pos));
function initial(index=0){return {index,cut:false,placed:[],selected:null,hint:false}}
function reduce(s,a){switch(a.type){case 'case':return cases[a.index]?initial(a.index):s;case 'reset':return initial(s.index);case 'cut':return {...s,cut:true};case 'select':return s.cut&&Number.isInteger(a.id)&&a.id>=0&&a.id<5&&!s.placed.includes(a.id)?{...s,selected:a.id,hint:false}:s;case 'hint':return s.selected===null?s:{...s,hint:!s.hint};case 'place':return s.cut&&s.selected!==null&&s.selected===a.target&&!s.placed.includes(s.selected)?{...s,placed:[...s.placed,s.selected],selected:null,hint:false}:s;case 'undo':return s.placed.length?{...s,placed:s.placed.slice(0,-1),selected:null,hint:false}:s;default:return s}}
function nearest(x,p){let i=-1,best=x.B*.15;for(let j=0;j<5;j++){const d=g.dist(p,x.targets[j]);if(d<best){best=d;i=j}}return i}
return {cases,square,clip,build,polygon,initial,reduce,nearest};
});
