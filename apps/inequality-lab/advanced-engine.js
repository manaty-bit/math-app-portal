(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.InequalityAdvanced=api;})(globalThis,()=>{
'use strict';
const topics=[['word','文章から不等式'],['property','不等式の性質'],['basic','基本・定数項'],['both','両辺に文字'],['bracket','かっこ'],['fraction','分数係数'],['decimal','小数係数'],['radical','無理数係数'],['system','連立不等式'],['chain','連続する不等式'],['absEq','絶対値の方程式'],['abs','絶対値の不等式'],['integer','整数・自然数の条件']];
const pick=a=>a[Math.floor(Math.random()*a.length)],ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),nz=()=>pick([-4,-3,-2,-1,1,2,3,4]),rels=['<','>','≦','≧'],flip=r=>({'<':'>','>':'<','≦':'≧','≧':'≦'})[r],closed=r=>r==='≦'||r==='≧',right=r=>r==='>'||r==='≧';
const fmt=n=>String(n).replace('-','−'),F=(n,d)=>'\\frac{'+n+'}{'+d+'}',R=k=>'\\sqrt{'+k+'}', gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a)||1;
function Q(n,d=1){if(!Number.isSafeInteger(n)||!Number.isSafeInteger(d)||!d)throw Error('invalid rational');if(d<0){n=-n;d=-d;}const g=gcd(n,d);return {n:n/g,d:d/g};}
const add=(a,b)=>Q(a.n*b.d+b.n*a.d,a.d*b.d),neg=a=>Q(-a.n,a.d),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>Q(a.n*b.n,a.d*b.d),div=(a,b)=>Q(a.n*b.d,a.d*b.n),num=a=>a.n/a.d;
const qt=a=>(a.n<0?'−':'')+(a.d===1?String(Math.abs(a.n)):F(Math.abs(a.n),a.d));
const V=a=>({v:num(a),t:qt(a)}),N=n=>V(Q(n)), reltest=(a,r,b)=>r==='<'?a<b:r==='>'?a>b:r==='≦'?a<=b:a>=b;
const cmp=(a,b)=>a.v-b.v, term=(a,v='x',style=qt)=>a.n===0?'':a.n===a.d?v:a.n===-a.d?'−'+v:style(a)+v;
const linear=(a,b,style=qt)=>{const t=term(a,'x',style);return t+(b.n?(t&&b.n>0?'+':'')+style(b):'')||'0';};
const dec=a=>fmt(Number(num(a).toFixed(8))), lin=(a,b)=>linear(Q(a),Q(b));
function I(l,u,lc=false,uc=false){return {l,u,lc:!!l&&lc,uc:!!u&&uc};}
const ray=(r,v)=>right(r)?[I(v,null,closed(r))]:[I(null,v,false,closed(r))];
function intersect(a,b){const out=[];for(const x of a)for(const y of b){let l=!x.l?y.l:!y.l?x.l:cmp(x.l,y.l)>=0?x.l:y.l,u=!x.u?y.u:!y.u?x.u:cmp(x.u,y.u)<=0?x.u:y.u;let lc=!!l&&(!x.l||cmp(l,x.l)!==0||x.lc)&&(!y.l||cmp(l,y.l)!==0||y.lc),uc=!!u&&(!x.u||cmp(u,x.u)!==0||x.uc)&&(!y.u||cmp(u,y.u)!==0||y.uc);if(!l||!u||cmp(l,u)<0||cmp(l,u)===0&&lc&&uc)out.push(I(l,u,lc,uc));}return out;}
function rangeText(s){if(!s.length)return '解なし';if(s.length===1&&!s[0].l&&!s[0].u)return 'すべての実数';return s.map(i=>i.l&&i.u&&cmp(i.l,i.u)===0?'x='+i.l.t:i.l&&i.u?i.l.t+(i.lc?'≦':'<')+'x'+(i.uc?'≦':'<')+i.u.t:i.l?'x'+(i.lc?'≧':'>')+i.l.t:'x'+(i.uc?'≦':'<')+i.u.t).join('，');}
function contains(s,x){return s.some(i=>(!i.l||x>i.l.v||i.lc&&x===i.l.v)&&(!i.u||x<i.u.v||i.uc&&x===i.u.v));}
const A=(s)=>({text:rangeText(s),ranges:s}), T=text=>({text});
function solve(a,b,c,d,r){let k=sub(a,c),m=sub(d,b);if(!k.n)return reltest(0,r,num(m))?[I(null,null)]:[];return ray(k.n<0?flip(r):r,V(div(m,k)));}
function equation(a,b,c,d,r,style=qt){return linear(a,b,style)+r+linear(c,d,style);}
function distract(s){if(s.length===1&&(s[0].l===null)!==(s[0].u===null)){let i=s[0],v=i.l||i.u,r=i.l?(i.lc?'≧':'>'):(i.uc?'≦':'<');return [A(ray(flip(r),v)),A(ray(i.l?(i.lc?'>':'≧'):(i.uc?'<':'≦'),v)),...(Math.abs(v.v)>1e-12?[A(ray(r,{v:-v.v,t:'−('+v.t+')'}))]:[]),A([]),A([I(null,null)])];}
 if(s.length===1&&s[0].l&&s[0].u){const i=s[0];return [A([I(null,i.l,false,!i.lc),I(i.u,null,!i.uc)]),A([I(i.l,i.u,!i.lc,!i.uc)]),A(ray('>',i.l)),A([]),A([I(null,null)])];}
 return [A([]),A([I(null,null)]),A(ray('>',N(0))),A(ray('<',N(0))),A([I(N(-1),N(1))])];}
function build(type,prompt,answer,steps,extras=[],predicate=null){const opts=[];for(const a of [answer,...extras,...(answer.ranges?distract(answer.ranges):[])])if(!opts.some(x=>x.text===a.text))opts.push(a);if(opts.length<4)throw Error('not enough choices '+type);const options=opts.slice(0,4);for(let i=3;i>0;i--){const j=ri(0,i);[options[i],options[j]]=[options[j],options[i]];}return {type,prompt,answer,steps,options,predicate};}
function standard(type){let a=Q(nz()),b=Q(nz()),c=Q(type==='basic'?0:nz()),d=Q(nz()*2),r=pick(rels),question;
 if(type==='basic'&&a.n===0)a=Q(2);if(type!=='basic'&&a.n===c.n)c=Q(c.n+1);
 if(type==='bracket'){let k=nz(),m=nz(),j=nz();a=Q(k);b=Q(k*m);c=Q(j===k?pick([-4,-3,-2,-1,1,2,3,4].filter(v=>v!==k)):j);question=fmt(k)+'(x'+(m>0?'+':'')+fmt(m)+')'+r+linear(c,d);if(Math.random()<.5){let z=nz();c=Q(j===k?pick([-4,-3,-2,-1,1,2,3,4].filter(v=>v!==k)):j);d=mul(c,Q(z));question=fmt(k)+'(x'+(m>0?'+':'')+fmt(m)+')'+r+qt(c)+'(x'+(z>0?'+':'')+fmt(z)+')';}}
 if(type==='fraction'){let p=pick([2,3,4]),q=pick([3,4,5]);let k=nz(),m=nz();a=Q(1,p);b=Q(k,p);c=Q(1,q);d=Q(m,q);if(p===q){q=5;a=Q(1,p);c=Q(1,q);d=Q(m,q);}question=F('x'+(k>0?'+':'')+fmt(k),p)+r+F('x'+(m>0?'+':'')+fmt(m),q);if(Math.random()<.5){a=Q(nz());b=Q(k);question=linear(a,b)+r+F('x'+(m>0?'+':'')+fmt(m),q);}}
 if(type==='decimal'){a=Q(nz(),10);b=Q(nz(),10);c=Q(nz(),10);if(a.n*c.d===c.n*a.d)c=add(c,Q(1,10));d=Q(nz(),10);question=equation(a,b,c,d,r,dec);if(Math.random()<.4){c=Q(1,2);if(a.n*c.d===c.n*a.d)c=Q(1,4);question=linear(a,b,dec)+r+linear(c,d,v=>v===c?qt(v):dec(v));}}
 question=question||equation(a,b,c,d,r);const s=solve(a,b,c,d,r),k=sub(a,c),m=sub(d,b);
 return build(type,question,A(s),[equation(a,b,c,d,r),linear(k,Q(0))+r+qt(m),...(k.n<0?['負の数で割るので大小逆転！']:[]),rangeText(s)],[],x=>reltest(num(a)*x+num(b),r,num(c)*x+num(d)));}
function radical(){const kind=ri(0,2),r=pick(rels);let question,k,m,v,sgn,predicate,steps;
 if(kind===0){k=pick([2,3,5,7]);let b=nz(),c=nz();if(c===b)c+=1;let a=c-b,q=Q(a,k);v={v:a/Math.sqrt(k),t:term(q,R(k))};sgn=1;question=R(k)+'x'+(b>0?'+':'')+fmt(b)+r+fmt(c);steps=[R(k)+'x'+r+fmt(a),'両辺を正の '+R(k)+' で割る'];predicate=x=>reltest(Math.sqrt(k)*x+b,r,c);}
 else if(kind===1){k=pick([2,3,5,7]);let a=pick([2,3]),b=nz(),den=a*a-k;v={v:b*Math.sqrt(k)/(a-Math.sqrt(k)),t:qt(Q(b*k,den))+(b*a/den>0?'+':'')+term(Q(b*a,den),R(k))};sgn=Math.sign(den);question=fmt(a)+'x'+r+R(k)+'(x'+(b>0?'+':'')+fmt(b)+')';steps=['('+fmt(a)+'−'+R(k)+')x'+r+term(Q(b),R(k)),'係数の符号を調べる。分母を有理化する。'];predicate=x=>reltest(a*x,r,Math.sqrt(k)*(x+b));}
 else{let u=pick([2,3,5]),w=pick([2,3,5].filter(n=>n!==u)),b=pick([1,4,6]);const den=u-w;let p=Q(b-w,den),q=Q(b-u,den);v={v:(b-Math.sqrt(u*w))/(Math.sqrt(u)-Math.sqrt(w)),t:term(p,R(u))+(q.n>0?'+':'')+term(q,R(w))};sgn=Math.sign(den);question=R(u)+'x−'+b+r+R(w)+'(x−'+R(u)+')';steps=['('+R(u)+'−'+R(w)+')x'+r+fmt(b)+'−'+R(u*w),'係数の符号を調べ、共役な式を使って有理化する。'];predicate=x=>reltest(Math.sqrt(u)*x-b,r,Math.sqrt(w)*(x-Math.sqrt(u)));}
 const rr=sgn<0?flip(r):r,s=ray(rr,v);return build('radical',question,A(s),[...steps,...(sgn<0?['負の数で割るので大小逆転！']:[]),rangeText(s)],[],predicate);}
function two(type){let l=ri(-5,1),u=ri(l+1,l+6);let r1=pick(['>','≧']),r2=pick(['<','≦']);if(type==='system'&&Math.random()<.35){r1=pick(rels);r2=pick(rels);if(Math.random()<.5)[l,u]=[u,l];}
 let s1=ray(r1,N(l)),s2=ray(r2,N(u)),s=intersect(s1,s2);
 if(type==='chain'){const denominator=pick([1,1,2,3]);let mid=Q(nz(),denominator),offset=Q(nz(),denominator),left=sub(mid,Q(ri(1,3),denominator)),rr=sub(mid,Q(ri(1,3),denominator));let lb=add(offset,mul(sub(mid,left),Q(l))),rb=add(offset,mul(sub(mid,rr),Q(u)));let rL=closed(r1)?'≦':'<',rR=closed(r2)?'≦':'<';
  const L=linear(left,lb),M=linear(mid,offset),U=linear(rr,rb);
  const prompt=Math.random()<.5?L+rL+M+rR+U:U+flip(rR)+M+flip(rL)+L;
  return build(type,prompt,A(s),[rangeText(s1),rangeText(s2),'両方を満たす共通範囲',rangeText(s)],[A(s1),A(s2)],x=>reltest(num(left)*x+num(lb),rL,num(mid)*x+num(offset))&&reltest(num(mid)*x+num(offset),rR,num(rr)*x+num(rb)));}
 function condition(bound,rr){const mode=ri(0,3);let a=Q(nz()),c=Q(nz()),b=Q(nz()),d,r,question;if(a.n===c.n)c=add(c,Q(1));
  if(mode===1){const k=nz(),m=nz();a=Q(k);b=Q(k*m);if(a.n===c.n)c=add(c,Q(1));d=add(mul(sub(a,c),Q(bound)),b);r=sub(a,c).n<0?flip(rr):rr;question=fmt(k)+'(x'+(m>0?'+':'')+fmt(m)+')'+r+linear(c,d);}
  else if(mode===2){a=Q(nz(),10);b=Q(nz(),10);c=Q(nz(),10);if(sub(a,c).n===0)c=add(c,Q(1,10));d=add(mul(sub(a,c),Q(bound)),b);r=sub(a,c).n<0?flip(rr):rr;question=equation(a,b,c,d,r,dec);}
  else if(mode===3){const p=pick([2,3,4]),m=nz();a=Q(1,p);b=Q(m,p);c=Q(nz());d=add(mul(sub(a,c),Q(bound)),b);r=sub(a,c).n<0?flip(rr):rr;question=F('x'+(m>0?'+':'')+fmt(m),p)+r+linear(c,d);}
  else{d=add(mul(sub(a,c),Q(bound)),b);r=sub(a,c).n<0?flip(rr):rr;question=equation(a,b,c,d,r);}
  return {question,predicate:x=>reltest(num(a)*x+num(b),r,num(c)*x+num(d))};}
 let p=condition(l,r1),q=condition(u,r2);
 return build(type,[p.question,q.question],A(s),[rangeText(s1),rangeText(s2),'両方を満たす共通範囲',rangeText(s)],[A(s1),A(s2)],x=>p.predicate(x)&&q.predicate(x));}
function absolute(type){let a=nz(),b=nz(),c=ri(1,6),r=type==='absEq'?'=':pick(rels),l=V(Q(-c-b,a)),u=V(Q(c-b,a));if(cmp(l,u)>0)[l,u]=[u,l];let s=type==='absEq'?[I(l,l,true,true),I(u,u,true,true)]:right(r)?[I(null,l,false,closed(r)),I(u,null,closed(r))]:[I(l,u,closed(r),closed(r))];const question='|'+lin(a,b)+'|'+r+c;return build(type,question,A(s),[type==='absEq'?lin(a,b)+'=±'+c:right(r)?lin(a,b)+(closed(r)?'≦':'<')+'−'+c+'，'+lin(a,b)+(closed(r)?'≧':'>')+c:'−'+c+(closed(r)?'≦':'<')+lin(a,b)+(closed(r)?'≦':'<')+c,rangeText(s)], [A([I(l,u,true,true)]),A([I(l,l,true,true)]),A([I(u,u,true,true)])],x=>type==='absEq'?Math.abs(a*x+b)===c:reltest(Math.abs(a*x+b),r,c));}
function property(){const a=nz(),b=nz(),mode=ri(0,2),r=a<0?'<':'>',left=mode===0?linear(Q(a),Q(b)).replace('x','a'):mode===1?F('a'+(b>0?'+':'')+fmt(b),Math.abs(a)):F('a'+(b>0?'+':'')+fmt(b),fmt(a)),rightText=left.replace(/a(?=[+−}]|$)/g,'b');const answer=mode===1?'>':r;return build('property',['a>b のとき、□に入る記号は？',left+'□'+rightText],T(answer),[mode===1||a>0?'正の数での操作：大小関係は変わらない。':'負の数での操作：大小逆転！',left+answer+rightText],rels.filter(x=>x!==answer).map(T));}
function word(){let a=ri(2,6),b=ri(1,8),c=ri(10,30),mode=ri(0,1);if(mode===0){let s=a+'(x−'+b+')',r='>';return build('word','ある数 x から '+b+' をひいた数の '+a+' 倍は、x より大きい。',T(s+r+'x'),['「ひいた数の倍」はかっこでまとめる。',s+r+'x'],[T(a+'x−'+b+'>x'),T(s+'<x'),T(s+'≧x')]);}const unit=a*100,base=b*100,limit=c*100;let s=unit+'x+'+base;return build('word','重さ '+base+' g の箱に、1個 '+unit+' g の品物を x 個入れる。全体が '+limit+' g 以下になる。',T(s+'≦'+limit),['全体の重さ＝箱の重さ＋品物の重さ','「以下」は端の値を含む。',s+'≦'+limit],[T(s+'<'+limit),T(s+'≧'+limit),T(unit+'x≦'+limit)]);}
function integer(){let a=Q(ri(2,5)),b=Q(nz()),c=Q(0),d=Q(ri(5,18)),r=pick(['<','≦']),question;
 const mode=ri(0,2);if(mode===1){const m=nz(),k=ri(1,3);b=mul(a,Q(m));c=Q(-k);question=qt(a)+'(x'+(m>0?'+':'')+fmt(m)+')'+r+linear(c,d);}
 if(mode===2){a=Q(3,2);b=Q(nz(),3);c=Q(1,2);d=Q(ri(5,18),3);}
 question=question||equation(a,b,c,d,r);const s=solve(a,b,c,d,r),u=s[0].u.v,max=closed(r)?Math.floor(u):Math.ceil(u)-1,count=Math.max(0,max),ask=Math.random()<.5,answer=ask?max:count;return build('integer',[question,ask?'を満たす最大の整数 x を求めよ。':'を満たす自然数 x（1, 2, 3, …）の個数を求めよ。'],T(fmt(answer)+(ask?'':' 個')),[rangeText(s),ask?'端の値を含むか確認し、最大の整数を選ぶ。':'1から最大の自然数まで数える。',fmt(answer)+(ask?'':' 個')],[T(fmt(answer+1)+(ask?'':' 個')),T(fmt(answer+2)+(ask?'':' 個')),T(fmt(ask?answer-1:Math.max(0,answer-1))+(ask?'':' 個')),T(fmt(answer+3)+(ask?'':' 個'))]);}
function make(type){if(type==='radical')return radical();if(type==='system'||type==='chain')return two(type);if(type==='abs'||type==='absEq')return absolute(type);if(type==='word')return word();if(type==='property')return property();if(type==='integer')return integer();return standard(type);}
return {topics,make,contains,rangeText};
});