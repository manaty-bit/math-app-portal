const assert=require("node:assert/strict");
const runTests=function runTests(api,assert){
const {simplify,generate,check,generateExercise,checkExercise,kinds,normalize}=api;
function eq(x,y,msg){assert(JSON.stringify(x)===JSON.stringify(y),msg);}
function oracle(n){if(n===0)return [0,1];for(let a=Math.floor(Math.sqrt(n));a>=1;a--)if(n%(a*a)===0)return [a,n/(a*a)];}
for(let n=0;n<=400;n++)eq(simplify(n),oracle(n),"simplify "+n);
for(let seed=0;seed<1000;seed++){const q=generate(seed);eq(q.answer,oracle(q.n),"legacy");assert(check(q.n,...q.answer.map(String)),"legacy check");assert(!check(q.n,"0","1"),"legacy wrong");}
let cases=0,seen={};
for(const kind of kinds)for(let level=1;level<=3;level++){
const unique=new Set();
for(let seed=0;seed<1000;seed++){const q=generateExercise(kind,level,seed);unique.add(JSON.stringify([q.left,q.right]));const val=t=>t.k*Math.sqrt(t.n),x=val(q.left),y=q.right?val(q.right):0;
if(kind==="compare"){const delta=x-y;const expected=Math.abs(delta)<1e-10?"=":delta<0?"<":">";eq(q.answer,expected,"comparison "+seed);assert(checkExercise(q,expected),"compare check");}
else{const expected={simplify:()=>x,multiply:()=>x*y,divide:()=>x/y,add:()=>x+y,subtract:()=>x-y,rationalize:()=>x/y}[kind]();const [a,r,d]=q.answer;assert(d>0&&r>0&&Number.isSafeInteger(a)&&Number.isSafeInteger(d),"domain");eq(oracle(r),[1,r],"squarefree");for(let i=2;i<=Math.min(Math.abs(a),d);i++)assert(a%i!==0||d%i!==0,"reduced");if(a===0)eq(q.answer,[0,1,1],"zero");assert(Math.abs(a*Math.sqrt(r)/d-expected)<1e-9,"value "+kind+" "+level+" "+seed);assert(checkExercise(q,...q.answer.map(String)),"answer check");assert(!checkExercise(q,String(a+1),String(r),String(d)),"wrong answer");assert(checkExercise(q,"",String(r),String(d))===(a===1),"blank coefficient means one");assert(!checkExercise(q,"","",String(d)),"both slots blank");assert(checkExercise(q,String(a),"",String(d))===(r===1),"blank radicand means integer");if(a===-1&&r!==1)assert(checkExercise(q,"-",String(r),String(d)),"negative unit coefficient");}
cases++;
}
seen[kind+"-"+level]=unique.size;
}
for(const [args,answer] of [[[0,4,3],[0,1,1]],[[2,12,4],[1,3,1]],[[1,2,-2],[-1,2,2]],[[-6,18,9],[-2,2,1]]])eq(normalize(...args),answer,"edge");
for(const x of [-1,1.5,NaN,Infinity]){let ok=false;try{simplify(x)}catch{ok=true}assert(ok,"invalid");}
assert(!check(12,"","3"),"blank");assert(!check(12,"1","12"),"unsimplified");

let sumCases=0;
for(let level=1;level<=3;level++)for(let seed=0;seed<1000;seed++){const q=api.generateSum(level,seed);const value=q.terms.reduce((s,t)=>s+t.k*Math.sqrt(t.n),0),answer=q.answer.reduce((s,[a,r])=>s+a*Math.sqrt(r),0);assert(Math.abs(value-answer)<1e-9,"sum value");const rows=q.answer.length?q.answer.map(x=>x.map(String)):[["0","1"]];assert(api.checkSum(q,rows)&&api.checkSum(q,[...rows].reverse()),"sum correct");const wrong=rows.map(x=>[...x]);wrong[0][0]=String(Number(wrong[0][0])+1);assert(!api.checkSum(q,wrong),"sum wrong");sumCases++;}
const casesByForm=[
  [{kind:"simplify",answer:[2,3,1]},["2","3","1"],"correct"],
  [{kind:"simplify",answer:[2,3,1]},["","12","1"],"equivalent"],
  [{kind:"simplify",answer:[2,3,1]},["-2","3","1"],"wrong"],
  [{kind:"simplify",answer:[0,1,1]},["","0","1"],"equivalent"],
  [{kind:"simplify",answer:[0,1,1]},["0","","1"],"correct"],
  [{kind:"simplify",answer:[1,1,1]},["","1","1"],"correct"],
  [{kind:"multiply",answer:[1,1,1]},["2","","2"],"equivalent"],
  [{kind:"divide",answer:[-1,3,2]},["-","3","2"],"correct"],
  [{kind:"divide",answer:[-1,3,2]},["-2","3","4"],"equivalent"],
  [{kind:"divide",answer:[-1,3,2]},["-","3","0"],"invalid"],
  [{kind:"rationalize",answer:[1,3,3]},["1","3","3"],"correct"],
  [{kind:"rationalize",answer:[1,3,3]},["2","3","6"],"equivalent"],
  [{kind:"rationalize",answer:[1,3,3]},["1","3",""],"invalid"],
  [{kind:"simplify",answer:[1,2,1]},["1","-2","1"],"invalid"],
  [{kind:"simplify",answer:[1,2,1]},["±1","2","1"],"invalid"],
  [{kind:"input",answer:[2,3,1]},["","12","1"],"wrong"],
];
for(const [q,input,expected] of casesByForm)eq(api.assessExercise(q,...input),expected,"exact value and requested form");
const sumByForm=[
  [{answer:[[4,2],[1,3]]},[["","3"],["4","2"]],"correct"],
  [{answer:[[4,2],[1,3]]},[["2","8"],["","3"]],"equivalent"],
  [{answer:[[4,2],[1,3]]},[["2","2"],["2","2"],["","3"]],"equivalent"],
  [{answer:[[4,2],[1,3]]},[["2","2"],["2","3"]],"wrong"],
  [{answer:[]},[["","0"]],"equivalent"],
  [{answer:[]},[["1","2"],["-","2"]],"equivalent"],
  [{answer:[]},[["0",""]],"correct"],
  [{answer:[]},[["-",""]],"invalid"],
];
for(const [q,rows,expected] of sumByForm)eq(api.assessSum(q,rows),expected,"sum value and requested form");
return {formCases:casesByForm.length+sumByForm.length,sumCases,legacyExhaustive:401,legacySeeded:1000,newSeeded:cases,unique:seen,edge:10};
};
console.log(JSON.stringify(runTests(require("./core.js"),(x,m)=>assert.ok(x,m)),null,2));
