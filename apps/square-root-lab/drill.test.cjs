'use strict';
const assert=require('node:assert/strict');
const D=require('./radicals.js');
// Numeric oracle for the generated grammar, independent of the square-free grader.
function value(text){
 let i=0;
 function atom(){
  if(text[i]==='('){i++;const result=sum();assert.equal(text[i++],')');return result}
  if(text[i]==='r'){i++;return Math.sqrt(atom())}
  const m=/^[0-9.]+/.exec(text.slice(i));assert.ok(m,text+' @'+i);i+=m[0].length;return +m[0];
 }
 function product(){
  let v=atom();if(text[i]==='²'){v*=v;i++}
  while(text[i]==='r'||text[i]==='(')v*=atom();
  return v;
 }
 function term(){
  let v=product();
  while('×÷/'.includes(text[i])){const op=text[i++],right=product();v=op==='×'?v*right:v/right}
  return v;
 }
 function sum(){
  const negative=text[i]==='-';if(negative)i++;
  let v=(negative?-1:1)*term();
  while(text[i]==='+'||text[i]==='-'){const sign=text[i++];v+=(sign==='-'?-1:1)*term()}
  return v;
 }
 const v=sum();assert.equal(i,text.length,text);return v;
}
const near=(a,b,detail)=>assert.ok(Math.abs(a-b)<1e-8,detail+' / '+a+' vs '+b);
let count=0;
for(let k=0;k<12;k++)for(let level=1;level<=3;level++)for(let i=0;i<300;i++){
 const q=D.build(k,level,(i*3457931)>>>0,i===0);
 const {expr,ans}=q;
 count++;
 assert.equal(D.grade(ans,ans,q.form),'correct',JSON.stringify(q));
 for(const step of q.steps)assert.equal(D.grade(step.value,step.value),'correct',step.value);
 if(q.form==='cmp'){
  const [a,b]=expr.split('□').map(value);
  assert.equal(ans,Math.abs(a-b)<1e-8?'=':a<b?'<':'>');
 }else if(q.variant==='pair'){
  near(value(ans.replace('±',''))**2,value(expr),expr);
  assert.equal(ans.startsWith('±'),expr!=='0');
 }else if(k===11){
  if(level===1)assert.equal(ans,Math.sqrt(+expr.slice(1).split('=')[0]).toFixed(2));
  if(level===2){const [a,b]=expr.split('≒').map(Number);near(b-a,+ans,expr)}
  if(level===3)assert.equal(+ans,expr.replace(/^0\.0*/,'').length);
 }else near(value(expr),value(ans),expr);
 if(k!==11)for(const line of q.lines){
  if(line.includes('<')||line.includes('>'))continue;
  const expressions=line.split('=');
  for(const e of expressions)near(value(e),value(expressions[0]),line)
 }
}
for(const [v,answer,state] of [
 ['2r12','4r3','root'],['4r3','4r3','correct'],['r8','2r2','root'],['4r3/6','2r3/3','reduce'],
 ['r2+r3','r3+r2','correct'],['r2+r2','2r2','collect'],['6/r3','2r3','den'],
 ['±0','0','zero'],['±3','3','sign'],['-3','±3','sign'],['3','±3','sign'],['1r3','r3','one'],
 ['r0','0','root'],['-4r2/3','-4r2/3','correct'],['r12','r2','wrong'],['0/0','0','invalid'],
 ['','4','invalid'],['-','0','invalid'],['r','1','invalid'],['2/','0','invalid'],['r2+','2','invalid'],
 ['±r3','±r3','correct'],['2r3+1','1+2r3','correct'],['2r3-1','-1+2r3','correct']
])assert.equal(D.grade(v,answer),state,v);
console.log('PASS',count,'generated exercises and fixed grading cases');
