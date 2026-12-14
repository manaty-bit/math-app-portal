/* X01/X02: bounded local rule search and curated proof critique; no AI service or formal verifier. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.PythagorasResearch=api;})(globalThis,function factory(){
'use strict';
const initialFacts=['right'],goal='goal',rules=[
{id:'median',needs:['right'],adds:'median'},
{id:'altitude',needs:['right'],adds:'altitude'},
{id:'similar',needs:['altitude'],adds:'similar'},
{id:'ratios',needs:['similar'],adds:'ratios'},
{id:'sum',needs:['ratios'],adds:goal},
{id:'square',needs:['right'],adds:'square'},
{id:'central',needs:['square'],adds:'central'},
{id:'areas',needs:['central'],adds:'areas'},
{id:'subtract',needs:['areas'],adds:goal}
];
const quiz=[
{id:'circular',ja:{claim:'距離公式で斜辺を求めると c²=a²+b² となる。これで三平方の定理を独立に証明できた。',options:['距離公式の根拠を確認していない','文字式を使ったこと','斜辺をcとしたこと'],reason:'距離公式を三平方の定理から導いているなら、結論を前提にする循環論法です。',repair:'三平方の定理を使わずに導ける面積や相似の論証を使う。'},en:{claim:'The distance formula gives c²=a²+b². This is an independent proof of Pythagoras.',options:['The distance formula may already assume Pythagoras','It uses algebra','The hypotenuse is called c'],reason:'If the distance formula was derived from Pythagoras, the argument is circular.',repair:'Use an independent area or similarity argument.'},answer:0},
{id:'examples',ja:{claim:'3、4、5 と 5、12、13 で成り立った。よってすべての直角三角形で成り立つ。',options:['計算例が大きすぎる','有限個の例だけでは一般証明にならない','整数を使ってはいけない'],reason:'何例確認しても、任意の直角三角形についての論証がなければ一般には証明できません。',repair:'任意の正の辺a、bについて成立する面積関係を示す。'},en:{claim:'It works for 3,4,5 and 5,12,13; therefore it holds for every right triangle.',options:['The examples are too large','Finitely many examples do not prove a universal claim','Integers are forbidden'],reason:'Examples support a conjecture but do not prove a universal claim.',repair:'Prove an area relation for arbitrary positive a and b.'},answer:1},
{id:'square',ja:{claim:'4枚の合同な直角三角形を並べると中央は正方形に見える。だから面積はc²である。',options:['面積を求めてはいけない','合同な三角形を並べてはいけない','中央の角が直角である根拠がない'],reason:'4辺が等しくても、直角とは限りません。図の見た目だけでは不十分です。',repair:'隣り合う鋭角の和が90°であることから、中央の角を示す。'},en:{claim:'Arrange four congruent right triangles. The middle looks square, so its area is c².',options:['Area may not be calculated','Congruent triangles may not be arranged','The right angles of the middle are unjustified'],reason:'Four equal sides do not guarantee a square; appearance is not proof.',repair:'Use the sum of the acute angles to prove the middle angles are right.'},answer:2},
{id:'correspondence',ja:{claim:'∠C=90°、CH⊥AB。△ABC∽△AHC なので AB/AC=AC/AH。',options:['相似の頂点順が誤っている','垂線を引けない','分数で比を表せない'],reason:'△ABCの直角Cに対応するのはHです。△AHCでは対応順が異なります。式が正しくても根拠の記述は修正が必要です。',repair:'△ABC∽△ACH と書き、AB/AC=AC/AH を導く。'},en:{claim:'C is a right angle and CH⊥AB. ABC∼AHC, so AB/AC=AC/AH.',options:['The similarity correspondence is in the wrong order','An altitude cannot be drawn','Ratios cannot be fractions'],reason:'C corresponds to H. The stated triangle order is wrong even though the ratio is correct.',repair:'Write ABC∼ACH, then obtain AB/AC=AC/AH.'},answer:0},
{id:'right',ja:{claim:'2辺の長さが3と4の三角形なら、残りの辺の長さは必ず5である。',options:['3と4は小さすぎる','2辺の間が90°という条件がない','長さ5は存在しない'],reason:'三平方の定理は直角をはさむ2辺と斜辺の関係です。角度が変わると残りの辺も変わります。',repair:'直角をはさむ2辺が3、4であるという条件を明示する。'},en:{claim:'A triangle has two sides of length 3 and 4. Its third side must be 5.',options:['3 and 4 are too small','The included angle is not given as 90°','Length 5 cannot exist'],reason:'The theorem relates the two legs and hypotenuse of a right triangle. The third side depends on the angle.',repair:'Specify that 3 and 4 are the perpendicular legs.'},answer:1},
{id:'formal',ja:{claim:'この教材の数値検査がすべて合格したので、Leanで形式検証済みと表示できる。',options:['数値検査と形式証明は同じ','Leanは数学を扱えない','実際にLeanで定理・前提・証明を検査していない'],reason:'数値検査は指定した入力の確認です。形式検証は定義・前提・証明項を検証器が検査する別の作業です。',repair:'実際に形式化して検証した場合だけ、その定理と前提の範囲を明示する。'},en:{claim:'All numerical tests passed, so this lesson can be labeled formally verified by Lean.',options:['Numerical tests and formal proofs are identical','Lean cannot handle mathematics','No theorem, premises or proof were actually checked in Lean'],reason:'Numerical checks cover tested inputs; formal verification checks definitions, premises and proof terms.',repair:'Claim formal verification only for the actual checked theorem and assumptions.'},answer:2},
{id:'valid',ja:{claim:'直角三角形に斜辺への垂線CHを引く。相似から b²=c·AH、a²=c·BH。AH+BH=c より a²+b²=c²。',options:['この論証は妥当','具体例だけの証明である','距離公式を前提にしている'],reason:'直角条件と正しい相似対応を使い、任意の直角三角形に対して結論を導いています。',repair:'相似条件と対応順を明記するとより読みやすい証明になります。'},en:{claim:'Draw altitude CH to the hypotenuse. Similarity gives b²=c·AH and a²=c·BH. Since AH+BH=c, a²+b²=c².',options:['This argument is valid','It only checks examples','It assumes the distance formula'],reason:'The right-angle condition and correct similarity relations establish the conclusion for an arbitrary right triangle.',repair:'State the similarity criterion and vertex correspondence explicitly.'},answer:0}
];
function applicable(f,r){return !f.includes(r.adds)&&r.needs.every(x=>f.includes(x))}
function search(facts,limit=128){const queue=[{facts:[...facts],path:[]}],seen=new Set([facts.slice().sort().join('|')]);let visited=0;while(queue.length&&visited<limit){const s=queue.shift();visited++;if(s.facts.includes(goal))return {found:true,path:s.path,visited};for(const r of rules){if(!applicable(s.facts,r))continue;const next=[...s.facts,r.adds],key=next.slice().sort().join('|');if(!seen.has(key)){seen.add(key);queue.push({facts:next,path:[...s.path,r.id]})}}}return {found:false,path:[],visited}}
function initial(){return {facts:[...initialFacts],history:[],message:'',visited:null,quizIndex:0,answers:{}}}
function reduce(s,a){switch(a.type){case 'rule':{const r=rules.find(r=>r.id===a.id);if(!r||s.facts.includes(goal))return s;if(!applicable(s.facts,r))return {...s,message:'blocked',visited:null};return {...s,facts:[...s.facts,r.adds],history:[...s.history,r.id],message:r.id==='median'?'branch':'applied',visited:null}}
case 'search':{if(s.facts.includes(goal))return s;const result=search(s.facts,a.limit??128);if(!result.found)return {...s,message:'notFound',visited:result.visited};const next=reduce(s,{type:'rule',id:result.path[0]});return {...next,message:'searched',visited:result.visited}}
case 'undo':{if(!s.history.length)return s;const history=s.history.slice(0,-1),facts=[...initialFacts,...history.map(id=>rules.find(r=>r.id===id).adds)];return {...s,facts,history,message:'',visited:null}}
case 'resetSearch':return {...s,facts:[...initialFacts],history:[],message:'',visited:null};
case 'quiz':return Number.isInteger(a.index)&&quiz[a.index]?{...s,quizIndex:a.index}:s;
case 'answer':return Number.isInteger(a.index)&&a.index>=0&&a.index<3?{...s,answers:{...s.answers,[s.quizIndex]:a.index}}:s;
case 'retry':{const answers={...s.answers};delete answers[s.quizIndex];return {...s,answers}}
case 'resetQuiz':return {...s,quizIndex:0,answers:{}};
default:return s}}
return {rules,quiz,goal,initial,reduce,search,applicable};
});