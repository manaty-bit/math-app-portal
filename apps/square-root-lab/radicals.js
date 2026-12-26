/* ROOT LAB – independent, deterministic practice items. r denotes a radical in the editor. */
(function(global){
'use strict';
const R=typeof module==='object'?require('./core.js'):global.RootLab;
const titles=[
 '平方根の意味|Square roots|平方根的意义','大小比較|Compare|比较大小','根号の簡単化|Simplify|化简根式',
 '乗法|Multiply|乘法','除法|Divide|除法','分母の有理化|Rationalize|分母有理化',
 '加法|Add|加法','減法|Subtract|减法','異なる根号の加減|Collect terms|合并同类根式',
 '展開|Expand|展开','混合計算|Mixed expressions|混合运算','近似値と誤差|Approximations|近似值与误差'
];
const demos=['r9','r7□3','r48','r2×r6','r18÷r2','6/r3','r8+r2','r12-2r3','r2+r3','(r3+1)²','r8+2/r2','r2≒□'];
const ops=['±','<>','=','×','÷','/','+','−','+','²','×','≒'];
function term(a,b=1,d=1){
 if(!a)return '0';
 return (a<0?'-':'')+(b===1?Math.abs(a):(Math.abs(a)===1?'':Math.abs(a))+'r'+b)+(d===1?'':'/'+d);
}
function join(...terms){
 let out='';
 for(let t of terms.map(String))if(t!=='0')out+=(!out||t.startsWith('-')?'':'+')+t;
 return out||'0';
}
const simple=(a,b,d=1)=>term(...R.normalize(a,b,d));
const root=b=>'r'+b;
const par=v=>String(v).startsWith('-')?'('+v+')':String(v);
const eq=(...expressions)=>[...new Set(expressions.map(String))].join('=');
const pickLang=(s,i)=>String(s).split('|')[i]||String(s).split('|')[0];
const all='平方根をすべて答えよう。２つなら ± を使おう。|Give all square roots. Use ± for two.|写出所有平方根，有两个时用 ±。';
const one='この根号が表す数を１つ答えよう。|Give the one value of this radical.|写出这个根式表示的一个数。';
const final='計算して、最も簡単な形で答えよう。|Calculate and simplify fully.|计算并化为最简形式。';
const collect='同じ根号の項をまとめて、式を簡単にしよう。|Collect like terms and simplify.|合并同类根式并化简。';
const ratio='分母を有理化し、約分して答えよう。|Rationalize the denominator and reduce.|分母有理化并约分。';
const simpleP='根号を簡単にしよう。|Simplify the radical.|化简根式。';
const square='２乗して元の数になる数を考えよう。|What numbers square to the original?|哪些数的平方等于原数？';
const same='根号の中が同じ項の係数を見よう。|Look at the coefficients of like radicals.|观察同类根式的系数。';
const out='根号の中に平方数の因数を探そう。|Find a perfect square factor.|找出被开方数中的完全平方因数。';
const split='平方数と残りの数の積に分けよう。|Split the number into a square and another factor.|把被开方数分成完全平方数与另一个因数的积。';
const both='分子と分母に同じ数をかけよう。|Multiply top and bottom by the same number.|分子和分母同乘一个数。';
const signs='負の数どうしでは絶対値の大きい方が小さいよ。|For two negatives, the greater magnitude is smaller.|两个负数中，绝对值较大的数较小。';
function build(kind,level,seed,first=false){
 if(!Number.isInteger(kind)||!titles[kind]||![1,2,3].includes(level))throw RangeError('topic');
 let state=seed>>>0;
 const int=n=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return Math.floor(state/4294967296*n)};
 const pick=list=>list[int(list.length)];
 const factors=level===1?[2,3,5]:level===2?[2,3,5,6,7]:[2,3,5,6,7,10,11,13];
 const r=first?3:pick(factors),s=pick(factors.filter(n=>n!==r));
 const a=first?4:2+int([0,2,4,7][level]),b=first?2:2+int(level+1);
 const steps=[],lines=[];
 let expr,ans,ask=final,tips=[],form='expr',label='',variant='';
 const step=(prompt,value,work,tip)=>steps.push({prompt,value:String(value),work,tip});
 const line=(...args)=>{const result=eq(...args);if(result.includes('='))lines.push(result)};
 const num=(prompt,value,work,tip)=>step(prompt,String(value),work,tip);
 const findSquare=(n,k,rad)=>{
  num('根号の中の数の約数で、最大の平方数は？|What is the largest square factor of the radicand?|被开方数的最大完全平方因数是多少？',k*k,n+'=□×△',out);
  num('□ に入る数は？|Find the missing factor.|方框中应填几？',rad,n+'='+k*k+'×□','元の数を平方数で割ろう。|Divide by the square factor.|用原数除以完全平方因数。');
  if(rad!==1)num('平方数の部分を根号の外に出すと、係数はいくつ？|What coefficient comes out of the root?|提取平方因数后，外面的系数是多少？',k,root(k*k)+'=□',square);
  line(root(n),'r('+k*k+'×'+rad+')',simple(1,n));
 };
 switch(kind){
 case 0:{
  const n=level===1?pick([9,4,1,0,16,25]):level===2?pick([2,3,5,6,7,8,10,12,18]):a*a*r;
  const which=first?(level===3?2:0):int(level===1?2:3);
  if(which===2){
   const v=first?3:a;
   expr='r((-'+v+')²)';ans=''+v;ask=one;variant='absolute';
   num('根号の中の２乗を先に計算すると？|Evaluate the square inside the root.|先计算根号内的平方。',v*v,'(-'+v+')²=□',square);
   line(expr,root(v*v),ans);
   tips=[square,'負の数の２乗は正になるよ。|A negative number squared is positive.|负数的平方为正数。','根号だけで表す値は０以上だよ。|The radical denotes a nonnegative value.|算术平方根非负。'];
  }else{
   const v=first?(level===1?9:3):n;
   const x=simple(1,v);
   const pair=which===0;
   variant=pair?'pair':'one';expr=pair?String(v):root(v);
   label=pair?'この数の平方根|Square roots of|求这个数的平方根':'';
   ans=pair&&v?'±'+x:x;ask=pair?all:one;
   if(pair){
    num('２乗してこの数になる実数は何個？|How many real numbers square to this number?|平方后等于这个数的实数有几个？',v?2:1,'',square);
    if(v)line('('+x+')²','(-'+x+')²',v);else line('0²',0);
   }else{step('この値と０の大小を比べよう。|Compare this value with zero.|与零比较大小。',v?'>':'=',expr+'□0','根号の値は０以上だよ。|The value is nonnegative.|算术平方根非负。');line('('+x+')²',v)}
   if(x!==root(v))line(root(v),x);
   tips=[square,'正の数の平方根は正と負の２つ。０だけは１つ。|A positive number has two square roots. Zero has one.|正数有两个平方根，零只有一个。',pair?'２つあるときは ± でまとめよう。|Use ± if there are two.|两个时用 ±。':'√ の値は０以上。± を付けないよ。|The radical is nonnegative. Omit ±.|算术平方根非负，不加 ±。'];
  } break;
 }
 case 1:{
  let k=level===1?1:level===2?a:b,h=level===1?r:level===2?1:r;
  let u=k*k*h,v=first?u+1:Math.max(1,u+pick([-2,-1,0,1,2]));
  const neg=level===3&&int(2),left=term(neg?-k:k,h),right=(neg?'-':'')+root(v);
  expr=left+'□'+right;form='cmp';
  ans=u===v?'=':(u<v)!==Boolean(neg)?'<':'>';
  ask='□ に入る記号を選ぼう。|Choose the sign for the box.|选择方框中的符号。';
  num('左の数を２乗すると？|Square the number on the left.|左边的数的平方是多少？',u,'('+left+')²=□',square);
  num('右の数を２乗すると？|Square the number on the right.|右边的数的平方是多少？',v,'('+right+')²=□',square);
  line('('+left+')²',u);line('('+right+')²',v);lines.push(left+ans+right);
  tips=['左右の符号を確かめよう。|Check both signs.|先看两个数的正负。','それぞれの絶対値を２乗して比べよう。|Compare the squared magnitudes.|比较两个数的平方。',neg?signs:'０以上なら２乗しても順序は同じ。|Squaring preserves order for nonnegative numbers.|非负数平方后大小关系不变。'];break;
 }
 case 2:{
  const h=!first&&int(8)===0?1:r,n=a*a*h;
  expr=root(n);ans=simple(1,n);ask=simpleP;
  findSquare(n,a,h);
  tips=[out,split,n+'='+a*a+'×'+h];break;
 }
 case 3:{
  const k=level===1?1:pick([2,3]),l=level===3?-b:1;
  const h=level===1?s:level===2?r*s:b*b*r;
  const left=term(k,r),right=term(l,h);
  expr=left+'×'+par(right);ans=simple(k*l,r*h);
  if(level>1)num('根号の外の係数をかけると？|Multiply the coefficients.|两个系数的积是多少？',k*l,k+'×'+par(l)+'=□','負の符号も含めよう。|Include the sign.|注意正负号。');
  num('根号の中の数どうしをかけると？|Multiply the radicands.|两个被开方数的积是多少？',r*h,r+'×'+h+'=□',split);
  line(expr,term(k*l,r*h),ans);
  tips=['根号の外と中に分けよう。|Separate coefficients and radicands.|把系数和被开方数分开。',r+'×'+h+'=?',out];break;
 }
 case 4:{
  const h=level===3?s:r*(level===1?a*a:s),k=level===1?1:level===2?2*b:pick([1,-2,3]),l=level===1?1:b;
  expr=term(k,h)+'÷'+(l===1?term(l,r):'('+term(l,r)+')');ans=simple(k,h*r,l*r);ask=level===3?ratio:final;
  if(level<3){
   num('根号の中の割り算の結果は？|Divide the radicands.|被开方数相除得几？',h/r,h+'÷'+r+'=□','割られる数と割る数の順に注意。|Check the order.|注意相除的顺序。');
   if(level===2)num('係数どうしを割ると？|Divide the coefficients.|系数相除得几？',k/l,k+'÷'+l+'=□',final);
   line(expr,term(k/l,h/r),ans);
   tips=['根号の外と中に分けよう。|Separate coefficients and radicands.|分别计算系数和被开方数。',h+'÷'+r+'=?',level===1?out:k+'÷'+l+'=?'];
  }else{
   num('分母と分子に同じ根号をかけて有理化すると、約分前の分母は？|After rationalizing, what is the denominator before reduction?|有理化后约分前的分母是多少？',l*r,term(l,r)+'×'+root(r)+'=□',both);
   line(expr,term(k,h)+'/'+term(l,r),term(k,h*r,l*r),ans);
   tips=['割り算を分数で表そう。|Write division as a fraction.|把除法写成分数。',both,term(l,r)+'×'+root(r)+'=?'];
  }break;
 }
 case 5:{
  const h=level===1?r:level===2?r:a*a*r,l=level===3?b:1,k=level===1?1:level===2?pick([2,3,4,6,8]):a*b;
  expr=k+'/'+term(l,h);ans=simple(k,h,h*l);ask=ratio;
  step('積が整数になる、□ に入る最小の正の整数は？|Find the least positive □ giving an integer product.|分子分母同乘根式，根号内最小的正整数是多少？',r,term(l,h)+'×r□',both);
  num('この掛け算で、約分前の分母はいくつになる？|What is the new denominator before reduction?|刚乘完根式后，分母是多少？',l*(level===3?a:1)*r,term(l,h)+'×'+root(r)+'=□',square);
  const den=l*(level===3?a:1)*r;
  line(term(l,h)+'×'+root(r),den);line(expr,term(k,r,den),ans);
  tips=[both,term(l,h)+'×r□',root(r)+'×'+root(r)+'='+r];break;
 }
 case 6: case 7: case 8:{
  const k=level===3?pick([2,-1,-2]):1,l=kind===6?1:kind===7?-1:pick([1,-1]);
  const m=a*k,p=b*l;
  const left=level===1?term(m,r):term(k,a*a*r),right=level===1?term(p,r):term(l,b*b*r);
  const mid=kind===8?term(level===3?-2:1,s):'0';
  expr=join(left,mid,right);ans=join(term(m+p,r),mid);ask=collect;
  if(level>1){
   num('左端の項を簡単にすると、□ に入る係数は？|Simplify the first term. What is the coefficient?|化简首项，系数是多少？',m,left+'=□'+root(r),out);
   num('最後の項を符号ごと整理すると、係数は？|Simplify the last term, including its sign. Find the coefficient.|化简末项，带符号的系数是多少？',p,right+'=□'+root(r),out);
  }else{
   num('最後の項の係数を符号も含めて答えよう。|Give the signed coefficient of the last term.|写出末项带符号的系数。',p,'',same);
  }
  if(kind===8)num('同じ根号の２項をまとめると、その係数は？|What is the combined coefficient of the two like terms?|两个同类根式合并后的系数是多少？',m+p,join(m,p)+'=□',same);
  line(expr,join(term(m,r),mid,term(p,r)),'('+join(m,p)+')'+root(r)+(kind===8?(mid.startsWith('-')?'':'+')+mid:''),ans);
  tips=[level===1?same:out,'根号の中は足したり引いたりしないよ。|Do not add or subtract the radicands.|不要把根号内的数相加减。',join(m,p)+'=?'];break;
 }
 case 9:{
  const k=level===1?1:level===2?-1:pick([1,-1]);
  const v=level===3?1:b;
  const x=level===3?root(s):String(v),l=level===3?s:v*v;
  if(level===2){
   expr='('+root(r)+'+'+x+')('+root(r)+'-'+x+')';
   num('最初の項どうしの積は？|Multiply the first terms.|两个首项的积是多少？',r,root(r)+'×'+root(r)+'=□',square);
   num('最後の項どうしの積を符号ごと答えよう。|Multiply the last terms, including the sign.|两个末项的积是多少？注意符号。',-l,x+'×(-'+x+')=□',square);
   ans=String(r-l);line(expr,r+'-'+l,ans);
   tips=['和と差の積の形に注目。|Use the difference of squares.|使用平方差公式。','中央の２項は打ち消し合うよ。|The cross terms cancel.|中间两项相消。',r+'-'+l+'=?'];
  }else{
   expr='('+root(r)+(k===1?'+':'-')+x+')²';
   num('最初の項を２乗すると？|Square the first term.|首项的平方是多少？',r,'('+root(r)+')²=□',square);
   const h=level===3?r*s:r;
   num('展開したとき、真ん中の項の □ に入る係数は？|What is the signed coefficient of the cross term?|展开后中间项的系数是多少？',2*k*v,'2×'+root(r)+'×'+par(k===1?x:'-'+x)+'=□'+root(h),'２つの項の積を２倍しよう。|Double the product of the terms.|两项乘积的两倍。');
   ans=join(r+l,simple(2*k*v,h));line(expr,join(r,term(2*k*v,h),l),ans);
   tips=['同じ式を２回かけよう。|Multiply the expression by itself.|把同一个式子乘两次。','真ん中の項は２つの項の積の２倍だよ。|Double the product for the middle term.|中间项是两项乘积的两倍。','2×'+root(r)+'×'+par(k===1?x:'-'+x)];
  }break;
 }
 case 10:{
  const n=a*a*r,m=b*b*r,k=level===1?1:level===2?b:pick([1,-1,2]);
  const extra=level===3?term(1,s):'0';
  expr=join(root(n),'-'+(level===1?root(r):root(m)),k*r+'/'+root(r),extra);
  ans=join(term(a-(level===1?1:b)+k,r),extra);
  step('左端の根号を簡単にしよう。|Simplify the first radical.|化简最左边的根式。',term(a,r),root(n)+'=□',out);
  if(level>1)step('２番目の項を、前の符号も含めて簡単にしよう。|Simplify the second term with its sign.|带符号化简第二项。',term(-b,r),'-'+root(m)+'=□',out);
  step('分数の項を符号ごと有理化し、約分しよう。|Rationalize the signed fraction and reduce.|把分数项连同符号一起有理化并约分。',term(k,r),k*r+'/'+root(r)+'=□',both);
  line(k*r+'/'+root(r),term(k*r,r,r),term(k,r));
  line(expr,join(term(a,r),term(level===1?-1:-b,r),term(k,r),extra),ans);
  tips=[out,both,same];break;
 }
 case 11:{
  form='decimal';
  if(level===1){
   const h=first?2:pick([2,3,5,6,7,8,10,11,12,13,14,15]);
   const v=Math.sqrt(h);
   expr=root(h)+'='+String(v).slice(0,7)+'…';
   ask='小数第３位を四捨五入し、小数第２位まで答えよう。|Round to two decimal places.|四舍五入到小数点后两位。';
   num('丸めるときに見る小数第３位の数字は？|Which digit is in the thousandths place?|小数点后第三位是几？',String(v)[4],'','小数点の右に３つ進もう。|Count three digits after the point.|看小数点右边第三位。');
   ans=v.toFixed(2);lines.push(root(h)+'≒'+ans);tips=[ask,'小数第３位が５以上なら切り上げるよ。|Round up for 5 or more.|第三位大于等于5就进位。',expr];
  }else if(level===2){
   const h=first?3:pick([2,3,5,6,7,8,10,11,12,13,14,15]),u=1+int(8),trueVal=Math.floor(Math.sqrt(h)*100)*10+u;
   const approx=Math.round(trueVal/10)*10;
   expr=(trueVal/1000).toFixed(3)+'≒'+(approx/1000).toFixed(2);
   ask='左を真の値、右を近似値として、誤差（近似値−真の値）を求めよう。|Left is exact. Compute the signed error (right minus left).|左为真值，右为近似值。求误差（右减左）。';
   step('近似値と真の値を比べて、□ に入る記号を選ぼう。|Compare the approximation with the exact value.|比较近似值与真值。',approx>trueVal?'>':'<',(approx/1000).toFixed(2)+'□'+(trueVal/1000).toFixed(3),ask);
   ans=String((approx-trueVal)/1000);line((approx/1000).toFixed(3)+'-'+(trueVal/1000).toFixed(3),ans);tips=[ask,'小数点をそろえて引こう。|Align decimal points.|对齐小数点。',lines[0].split('=')[0]];
  }else{
   const p=pick([2,3,4]),v=first?'0.00300':'0.'+'0'.repeat(int(3)+1)+(1+int(8))+'0'.repeat(p-1);
   expr=v;ans=String(v.replace(/^0\.0*/,'').length);form='integer';
   label='測定値|Measurement|测量值';ask='末尾の０も測定した桁だよ。有効数字は何桁？|Trailing zeros are measured. How many significant figures?|末尾的零是测出的。这有几位有效数字？';
   num('左から最初の０でない数字は？|Find the first nonzero digit.|从左起第一个非零数字是什么？',v.match(/[1-9]/)[0],'',ask);
   lines.push(v+'='+v.match(/[1-9]/)[0]+'.'+'0'.repeat(+ans-1)+'×10^(-'+(v.search(/[1-9]/)-1)+')');
   tips=['先頭の０は数えないよ。|Ignore leading zeros.|开头的零不计。','最初の０でない数字から数えよう。|Count from the first nonzero digit.|从第一个非零数字数起。',ask];
  }break;
 }}
 return {kind,level,expr,ans:String(ans),ask,form,label,variant,steps,lines,tips};
}
// Exact coefficients in a square-free basis. Each entry has at most four terms.
function parse(raw){
 const paired=raw.startsWith('±');
 if(paired)raw=raw.slice(1);
 if(!raw||raw.length>60||!(/^[+-]?(?:\d{1,4}(?:r\d{1,4})?|r\d{1,4})(?:\/(?:r)?\d{1,4})?(?:[+-](?:\d{1,4}(?:r\d{1,4})?|r\d{1,4})(?:\/(?:r)?\d{1,4})?){0,3}$/).test(raw))return null;
 const terms=raw.match(/[+-]?[^+-]+/g);
 if(paired&&(terms.length>1||/^[+-]/.test(raw)))return null;
 const map=new Map();let note='';
 for(const text of terms){
  const [,sign,k,z,irr,den]=text.match(/^([+-]?)(\d*)(?:r(\d+))?(?:\/(r?)(\d+))?$/);
  const c=(sign==='-'?-1:1)*Number(k||1),v=Number(z??1),d=Number(den??1);
  if(!d)return null;
  const [a,b,h]=R.normalize(c,v*(irr?d:1),d);
  if(irr)note='den';
  else if(!note&&z!=null&&(v===0||v!==b||v===1))note='root';
  else if(!note&&den&&(h!==d||h===1))note='reduce';
  else if(!note&&(map.has(b)||(!a&&terms.length>1)))note='collect';
  else if(!note&&z!=null&&k==='1')note='one';
  const [m,n]=map.get(b)||[0n,1n];
  map.set(b,[m*BigInt(h)+BigInt(a)*n,n*BigInt(h)]);
 }
 for(const [key,[m]] of map)if(m===0n)map.delete(key);
 return {map,paired,note};
}
function grade(value,expected,format='expr'){
 const clean=t=>String(t).normalize('NFKC').replaceAll('√','r').replaceAll('−','-').trim();
 const raw=clean(value),answer=clean(expected);
 if(format==='cmp'||['<','>','='].includes(answer))return !['<','=','>'].includes(raw)?'invalid':raw===answer?'correct':'wrong';
 if(format==='decimal'){
  if(!/^-?\d{1,4}(?:\.\d{1,6})?$/.test(raw))return 'invalid';
  if(+raw!==+answer)return 'wrong';
  return raw.split('.')[1]?.length===answer.split('.')[1]?.length?'correct':'digits';
 }
 const a=parse(raw),b=parse(answer);if(!a||!b)return 'invalid';
 if(a.paired!==b.paired)return a.map.size===0&&b.map.size===0?'zero':'sign';
 if(a.map.size!==b.map.size)return 'wrong';
 for(const [key,[m,n]] of a.map){
  const t=b.map.get(key);
  if(!t||m*t[1]!==n*t[0])return 'wrong';
 }
 return a.note||'correct';
}
const api={titles,demos,ops,term,join,build,grade,pickLang};
if(typeof module==='object')module.exports=api;else global.RadicalDrill=api;
})(globalThis);
