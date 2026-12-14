/* E01: measured integer-sided examples, not a general proof. */
(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory(require('./geometry.js'));else root.PythagorasE01=factory(root.PythagorasGeometry);})(globalThis,function e01Factory(g){
'use strict';
const cases=Object.freeze([[3,4,5],[4,3,5],[6,8,10],[5,12,13]].map(Object.freeze));
const durations=Object.freeze([900,1050,450,1500,450,450]);
const predictionStep=3,validGuess=x=>['less','equal','greater'].includes(x);
function model(index){if(!Number.isInteger(index)||!cases[index])throw new RangeError('unknown example');const [a,b,c]=cases[index],t=g.triangle(a,b);const polys=[g.squareOutside(t.B,t.C,t.A),g.squareOutside(t.C,t.A,t.B),g.squareOutside(t.A,t.B,t.C)];
 const squares=polys.map((poly,k)=>{const n=[a,b,c][k],u=g.mul(g.sub(poly[1],poly[0]),1/n),v=g.mul(g.sub(poly[3],poly[0]),1/n);const cells=[];for(let j=0;j<n;j++)for(let i=0;i<n;i++){const q=g.add(poly[0],g.add(g.mul(u,i),g.mul(v,j)));cells.push([q,g.add(q,u),g.add(g.add(q,u),v),g.add(q,v)])}return {n,poly,cells}});
 return {a,b,c,triangle:[t.A,t.B,t.C],squares};
}
function shown(f,n,index){const start=[0,1,3][index];const cursor=f.cursor;return Math.max(0,Math.min(n*n,Math.floor((cursor-start)*n*n+1e-8)))}
function allowed(cursor,guess,action){if(!validGuess(guess)&&cursor>=predictionStep-1e-8&&['next','play'].includes(action))return false;return true}
function playTarget(guess){return validGuess(guess)?durations.length:predictionStep}
return {cases,durations,predictionStep,validGuess,model,shown,allowed,playTarget};
});
