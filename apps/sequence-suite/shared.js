"use strict";
function tidyMath(s){return String(s).replace(/(?<![\d.])1(?=[abnpk](?:<sub>|<sup>|[₀-₉ₐₑₖₙₚ₊₋ⁿ²³]|\b))/g,"").replace(/\+\s*[-−]\s*(?=\d)/g," − ").replace(/(?<![\d.])(-)(?=\d)/g,"−")}
function bank(id){
 const r=(a,b)=>a+Math.floor(Math.random()*(b-a+1)), sub=(x,i)=>x+"<sub>"+i+"</sub>", pow=(a,b)=>a+"<sup>"+b+"</sup>", frac=(a,b)=>'<span class="frac"><span>'+a+'</span><span>'+b+'</span></span>', a=sub("a","n"),an=sub("a","n+1"),a2=sub("a","n+2"),p=sub("p","n"),pn=sub("p","n+1"),S=sub("S","n"),sum=(n,e,l=1)=>'<span class="sigma"><span>'+n+'</span><span>∑</span><span>k='+l+'</span></span> '+e,sign=x=>x<0?" − "+(-x):x===0?"":" + "+x;
 const Q=(prompt,formula,answer,wrong,explain)=>({prompt,formula:tidyMath(formula),answer:typeof answer==="number"?String(answer):tidyMath(answer),wrong:wrong.map(x=>typeof x==="number"?String(x):tidyMath(x)),explain});
 const N=(prompt,formula,answer,explain)=>{let w=prompt.includes("百分率")?[1,-1,3,-3,5,-5].map(x=>answer+x).filter(x=>x>=0&&x<=100).slice(0,3):[answer+1,answer-1,answer+3];return Q(prompt,formula,answer,w,explain)};
 const F=(name,level,rule,gen)=>({name,level,rule,gen});
 if(id==="sequence-lab")return [
 F("一般項と項番号",1,"一般項に項番号を代入する。",()=>{let c=r(2,7),d=r(1,8),n=r(2,12);return N("第"+n+"項を求めよ。",a+" = "+c+"n + "+d,c*n+d,"n="+n+" を代入する。")}),
 F("等差数列・一般項",1,"aₙ=a₁+(n−1)d",()=>{let x=r(-8,9),d=r(-5,7),n=r(3,12);return N("第"+n+"項を求めよ。","初項 "+x+"　公差 "+d,x+(n-1)*d,"初項に公差を "+(n-1)+" 回加える。")}),
 F("等差数列・逆算",2,"aⱼ−aᵢ=(j−i)d",()=>{let x=r(1,9),d=r(-4,6),i=r(2,4),j=i+r(2,5);return N("等差数列の公差を求めよ。",sub("a",i)+" = "+(x+(i-1)*d)+"，"+sub("a",j)+" = "+(x+(j-1)*d),d,"2項の差を項番号の差で割る。")}),
 F("等差数列の和",1,"Sₙ=n(a₁+aₙ)/2",()=>{let x=r(-3,8),d=r(1,5),n=r(4,12),z=x+(n-1)*d;return N("初項から第"+n+"項までの和を求めよ。","初項 "+x+"　公差 "+d,n*(x+z)/2,"末項は "+z+"。項数×(初項＋末項)÷2。")}),
 F("等比数列・一般項",1,"aₙ=a₁rⁿ⁻¹",()=>{let x=r(1,4),d=[-3,-2,2,3][r(0,3)],n=r(3,6);return N("第"+n+"項を求めよ。","初項 "+x+"　公比 "+d,x*d**(n-1),"初項に公比を "+(n-1)+" 回掛ける。")}),
 F("等比数列の和",2,"r≠1 のとき Sₙ=a₁(1−rⁿ)/(1−r)、r=1 のとき na₁。",()=>{let x=r(1,4),d=[-2,1,2,3][r(0,3)],n=r(3,6);return N("初項から第"+n+"項までの和を求めよ。","初項 "+x+"　公比 "+d,Array.from({length:n},(_,i)=>x*d**i).reduce((a,b)=>a+b,0),d===1?"すべての項が "+x+" なので "+n+" 倍。":"Sₙ=a₁(1−rⁿ)/(1−r) に代入する。")}),
 F("Σ・項数",1,"∑1 は項数。上下の添字に注意。",()=>{let l=r(1,4),n=l+r(2,6),c=r(2,7);return N("和を求めよ。",sum(n,c,l),c*(n-l+1),"項数は "+n+"−"+l+"＋1。")}),
 F("自然数・平方・立方の和",2,"∑k=n(n+1)/2、∑k²=n(n+1)(2n+1)/6、∑k³={n(n+1)/2}²",()=>{let n=r(3,9),e=r(1,3);return N("和を求めよ。",sum(n,e===1?"k":pow("k",e)),Array.from({length:n},(_,i)=>(i+1)**e).reduce((a,b)=>a+b,0),"対応する "+e+" 乗の和の公式を使う。")}),
 F("Σの線形性",2,"和は項ごとに分配できる。",()=>{let n=r(3,9),c=r(2,5),d=r(1,7);return N("和を求めよ。",sum(n,"("+c+"k + "+d+")"),c*n*(n+1)/2+d*n,"∑k に "+c+" を掛け、定数項の和 "+d+"×"+n+" を加える。")}),
 F("階差数列",2,"n≧2 では aₙ=a₁+∑(aₖ₊₁−aₖ)（k=1〜n−1）。",()=>{let x=r(1,8),c=r(1,5),n=r(3,9);return N("第"+n+"項を求めよ。",sub("a",1)+" = "+x+"，"+an+" − "+a+" = "+c+"n",x+c*n*(n-1)/2,"階差を k=1 から "+(n-1)+" まで足す。")}),
 F("和と一般項",2,"a₁=S₁、n≧2 のとき aₙ=Sₙ−Sₙ₋₁。",()=>{let c=r(1,5),d=r(1,8),n=r(1,8);return N("第"+n+"項を求めよ。",S+" = "+c+pow("n",2)+" + "+d+"n",c*(2*n-1)+d,n===1?"S₁ を求める。":"Sₙ−Sₙ₋₁ を計算する。")}),
 F("部分分数分解・相殺",3,"1/{k(k+1)}=1/k−1/(k+1)。",()=>{let n=r(3,10);return Q("和を求めよ。",sum(n,frac(1,"k(k+1)")),frac(n,n+1),[frac(n-1,n),frac(1,n+1),frac(n+1,n)],"中間の項が相殺され、1−1/"+(n+1)+" が残る。")}),
 F("等差×等比の和",3,"S と rS の差をとり、残った等比数列の和を求める。",()=>{let n=r(3,7);return N("和を求めよ。",sum(n,"k·"+pow(2,"k−1")),(n-1)*2**n+1,"2S−S を項をずらして計算すると (n−1)·2ⁿ＋1。")}),
 F("群数列",3,"第m群の末項の位置は 1+2+…+m。",()=>{let m=r(3,12),j=r(1,m),n=m*(m-1)/2+j;return N("第"+n+"項は第何群に属するか。","(1), (2,3), (4,5,6), …（第m群はm項）",m,"第 "+m+" 群は第 "+(m*(m-1)/2+1)+" 項から第 "+(m*(m+1)/2)+" 項まで。")}),
 F("周期数列",2,"項番号を周期で割った余りを利用する。",()=>{let n=r(15,100);return N("第"+n+"項を求めよ。","2, −1, 4, 7, 2, −1, 4, 7, …",[2,-1,4,7][(n-1)%4],"周期4。n−1 を4で割った余りは "+((n-1)%4)+"。")})];
 if(id==="recursion-lab")return [
 F("漸化式の逐次計算",1,"初期条件から次の項を順に求める。",()=>{let x=r(1,6),d=r(1,5);return N("第3項を求めよ。",sub("a",1)+" = "+x+"，"+an+" = 2"+a+" + "+d,4*x+3*d,"第2項は "+(2*x+d)+"。同じ式に代入する。")}),
 F("等差型・等比型",1,"aₙ₊₁=aₙ+d は等差型、aₙ₊₁=raₙ は等比型。",()=>{let x=r(1,6),d=r(2,4),n=r(3,6),g=r(0,1);return N("第"+n+"項を求めよ。",sub("a",1)+" = "+x+"，"+an+" = "+(g?d+a:a+" + "+d),g?x*d**(n-1):x+(n-1)*d,g?"公比 "+d+" の等比数列。":"公差 "+d+" の等差数列。")}),
 F("階差型",2,"差を k=1 から n−1 まで足す。",()=>{let x=r(1,6),c=r(1,4),n=r(3,8);return N("第"+n+"項を求めよ。",sub("a",1)+" = "+x+"，"+an+" = "+a+" + "+c+"n",x+c*n*(n-1)/2,"階差数列の和を初項に加える。")}),
 F("定数項を含む二項間",2,"α=pα+q を満たす α を求め、bₙ=aₙ−α とおく。",()=>{let p=r(2,5),t=r(-5,5),q=(1-p)*t;return Q("bₙ=aₙ−α の形で、元の係数を公比とする漸化式に変換せよ。",an+" = "+p+a+sign(q),sub("b","n")+" = "+a+sign(-t),[sub("b","n")+" = "+a+sign(-t+1),sub("b","n")+" = "+a+sign(-t-1),sub("b","n")+" = "+a+sign(-t+2)],"不動点 α="+t+"。bₙ=aₙ−α とおくと公比 "+p+"。")}),
 F("一次式を含む型",3,"aₙ₊₁=paₙ+f(n) では多項式の特解を引く。",()=>{let p=r(2,4),c=r(1,4),d=r(1,5);return Q("bₙ=aₙ−g(n) を等比数列にする g(n) を選べ。",an+" = "+p+a+" + ("+((1-p)*c)+"n"+sign(c+(1-p)*d)+")",c+"n + "+d,[c+"n + "+(d+1),(c+1)+"n + "+d,c+"n − "+d],"g(n)=cn+d とおき、g(n+1)−pg(n) の係数を比較する。")}),
 F("指数項を含む型",3,"指数項に対応する特解を引く。",()=>{let p=r(2,4),t=p+1;return Q("bₙ=aₙ−g(n) を公比"+p+"の数列にする g(n) を選べ。",an+" = "+p+a+" + "+pow(t,"n"),pow(t,"n"),[pow(p,"n"),pow(t,"n+1"),"n·"+pow(t,"n")],"g(n+1)−pg(n)=("+t+"−"+p+")·"+t+"ⁿ。")}),
 F("逆数型",2,"各項が0でないとき逆数をとる。",()=>{let c=r(1,5),n=r(3,8),z=1+c*(n-1);return Q("第"+n+"項を求めよ。",sub("a",1)+" = 1，"+an+" = "+frac(a,(c===1?"":c)+a+" + 1"),frac(1,z),[frac(1,z+1),frac(1,z+2),frac(1,z+3)],"1/aₙ₊₁=1/aₙ＋"+c+"。逆数は公差 "+c+" の等差数列。")}),
 F("積・階乗型",2,"隣接項の比の積をとる。",()=>{let n=r(3,7),x=r(1,3),v=x;for(let k=2;k<=n;k++)v*=k;return N("第"+n+"項を求めよ。",sub("a",1)+" = "+x+"，"+an+" = (n+1)"+a,v,"aₙ="+x+"·n!。")}),
 F("対数型",3,"各項が正なら対数をとって積・累乗を和・倍にする。",()=>{let n=r(3,5),b=r(2,3),e=2**(n-1);return Q("第"+n+"項を求めよ。",sub("a",1)+" = "+b+"，"+an+" = "+pow(a,2),pow(b,e),[pow(b,e+1),pow(b,e+2),pow(b,e+3)],"log₍"+b+"₎ aₙ は初項1、公比2の等比数列。")}),
 F("三項間・異なる実根",3,"特性方程式の根 α,β から aₙ₊₁−αaₙ を公比βの数列にする。",()=>{let x=r(1,3),y=x+r(1,3);return Q("特性方程式の2根を選べ。",a2+" = "+(x+y)+an+" − "+x*y+a,x+"，"+y,[x+"，"+(y+1),(-x)+"，"+y,(x+1)+"，"+(y+1)],"t²−"+(x+y)+"t＋"+x*y+"=(t−"+x+")(t−"+y+")。")}),
 F("三項間・一般項",3,"異なる非零の根なら aₙ=Aαⁿ⁻¹+Bβⁿ⁻¹。",()=>{let x=r(1,2),y=x+r(1,2),n=r(3,6);return Q("一般項を選べ。",sub("a",1)+" = 2，"+sub("a",2)+" = "+(x+y)+"，"+a2+" = "+(x+y)+an+" − "+x*y+a,pow(x,"n−1")+" + "+pow(y,"n−1"),[pow(x,"n")+" + "+pow(y,"n"),pow(x,"n−1")+" − "+pow(y,"n−1"),pow(x+y,"n−1")],"特性根は "+x+" と "+y+"。初期条件から係数はともに1。")}),
 F("三項間・重解",3,"重解 α≠0 なら aₙ=(A+B(n−1))αⁿ⁻¹。",()=>{let x=r(2,4);return Q("一般項を選べ。",sub("a",1)+" = 1，"+sub("a",2)+" = "+2*x+"，"+a2+" = "+2*x+an+" − "+x*x+a,"n·"+pow(x,"n−1"),[pow(x,"n−1"),"(n−1)·"+pow(x,"n−1"),"n·"+pow(x,"n")],"特性方程式は (t−"+x+")²=0。初期条件から aₙ=n·"+x+"ⁿ⁻¹。")}),
 F("三項間・複素数解（数学C）",3,"共役複素根では三角関数を用いた実数表示が可能。",()=>{let n=r(4,15);return N("第"+n+"項を求めよ。",sub("a",1)+" = 1，"+sub("a",2)+" = 0，"+a2+" = −"+a,[1,0,-1,0][(n-1)%4],"特性根 ±i。1,0,−1,0 を繰り返す。")}),
 F("連立漸化式",3,"対称な係数では和・差をとると独立な漸化式になる。",()=>{let x=r(2,5),y=r(1,x-1),n=r(3,5);return N("第"+n+"項の aₙ+bₙ を求めよ。",sub("a",1)+" = 2，"+sub("b",1)+" = 1<br>"+an+" = "+x+a+" + "+y+sub("b","n")+"<br>"+sub("b","n+1")+" = "+y+a+" + "+x+sub("b","n"),3*(x+y)**(n-1),"和の数列は初項3、公比 "+(x+y)+"。")}),
 F("場合の数・ドミノ",3,"最後の配置で場合分けし、より小さい場合に帰着する。",()=>{let n=r(3,9);let f=[1,1];for(let i=2;i<=n;i++)f.push(f[i-1]+f[i-2]);return N("2×"+n+" の長方形を 1×2 のドミノで敷き詰める方法は何通りか（回転可）。","a₀=1，a₁=1",f[n],"右端に縦1枚、または横2枚。aₙ=aₙ₋₁＋aₙ₋₂。")}),
 F("ハノイの塔",2,"n枚を移すには n−1枚を2回移し、最大の円盤を1回移す。",()=>{let n=r(3,8);return N("円盤"+n+"枚のハノイの塔の最小移動回数を求めよ。","a₁=1，"+an+" = 2"+a+" + 1",2**n-1,"aₙ＋1 は初項2、公比2。")})];
 if(id==="probability-flow")return [
 F("状態と確率の和",1,"排反で全体を尽くす状態の確率の和は1。",()=>{let x=r(1,9);return N("状態がAとBだけのとき、Bにいる確率を百分率で求めよ。","Aにいる確率 "+x*10+"%",100-x*10,"100%からAの確率を引く。")}),
 F("二状態・立式",2,"到達先ごとに、出発状態の確率×遷移確率を足す。",()=>{let x=r(1,4),y=r(1,4),v=(10-x-y)/10;return Q("n回後にAにいる確率を pₙ とする。漸化式を選べ。","A→B："+x*10+"%、B→A："+y*10+"%",pn+" = "+v+p+" + "+y/10,[pn+" = "+v+p+" + "+(y+1)/10,pn+" = "+(10-x)/10+p,pn+" = "+y/10+p],"pₙ₊₁=(1−"+x/10+")pₙ＋"+y/10+"(1−pₙ)。")}),
 F("二状態・逐次計算",2,"全確率の公式で次の時点の確率を求める。",()=>{let x=r(1,4),y=r(1,4),z=r(1,9);return N("次にAにいる確率を百分率で求めよ。","A→B："+x*10+"%、B→A："+y*10+"%、現在A："+z*10+"%",(10-x)*z+y*(10-z),"Aから残る分とBから移る分を足す。")}),
 F("二状態・一般項",3,"pₙ₊₁=rpₙ+s の不動点を引く。",()=>{let t=r(1,4),n=r(1,5),v=(10-2*t)/10;return Q("初めAにいる。"+n+"回後にAにいる確率を選べ。","A→B、B→A はともに "+t*10+"%",frac("1+"+pow(v,n),2),[frac("1−"+pow(v,n),2),frac("1+"+pow(v,n+1),2),frac(1,2)],"pₙ₊₁−1/2=(1−2q)(pₙ−1/2)。p₀=1。")}),
 F("三状態・正三角形",2,"各状態への流入をすべて足す。",()=>{let n=r(2,6),num=2**n+2*(-1)**n;return Q("正三角形の頂点Aから開始。毎回、他の2頂点へ等確率で移る。"+n+"回後にAにいる確率を選べ。","p₀=1",frac(num,3*2**n),[frac(num+1,3*2**n),frac(num-1,3*2**n),frac(1,3)],"pₙ₊₁=(1−pₙ)/2。一般項は 1/3＋(2/3)(−1/2)ⁿ。")}),
 F("球の交換・色の変化",2,"球の色ごとに遷移を整理する。",()=>{let x=r(1,4),y=r(1,4);return N("箱Aにいる球が次もAにいる確率を百分率で求めよ。","Aにいれば "+x*10+"%でBへ、Bにいれば "+y*10+"%でAへ移す。",100-x*10,"Aから出ない事象はA→Bの余事象。")}),
 F("ランダムウォーク",2,"右に r 回、左に l 回なら位置変化は r−l。",()=>{let n=r(2,8),k=r(0,n);return N("最終位置を求めよ。","原点から右に "+k+" 回、左に "+(n-k)+" 回進む。",2*k-n,"右は＋1、左は−1。")}),
 F("吸収状態・到達確率",3,"公平な歩行では uₖ=(uₖ₋₁+uₖ₊₁)/2。",()=>{let m=r(5,10),k=r(1,m-1);return Q("0または"+m+"で停止する公平な±1歩行で、"+k+"から開始して"+m+"に到達する確率を選べ。","u₀=0，"+sub("u",m)+"=1",frac(k,m),[frac(k+1,m),frac(k,m+1),frac(k,m+2)],"uₖ は等差数列。両端の条件から uₖ=k/"+m+"。")}),
 F("初到達確率",3,"直前まで未到達である経路だけを数える。",()=>{let m=r(2,6);return Q("0から公平な±1歩行を開始。初めて+"+m+"に到達する時刻が"+m+"となる確率を選べ。","右・左の確率は各1/2",frac(1,2**m),[frac(1,2**(m-1)),frac(1,2**(m+1)),frac(1,2**(m+2))],"最短の "+m+" 歩で到達するには全て右へ進むしかない。")}),
 F("初成功までの待ち時間",3,"成功・直前の結果などを状態として区別する。",()=>{let x=r(2,6);return Q("各回独立に確率1/"+x+"で成功する。初成功が第2回である確率を選べ。","失敗→成功",frac(x-1,x*x),[frac(x,x*x),frac(x-1,x),frac(x-1,x*x+1)],"1回目失敗×2回目成功。")}),
 F("期待値漸化式",3,"期待残り回数は、1＋遷移後の期待残り回数の加重平均。",()=>{let m=r(4,9),k=r(1,m-1);return N("公平な±1歩行。"+k+"から出発し0または"+m+"で停止するまでの期待歩数を求めよ。","E₀=0，"+sub("E",m)+"=0",k*(m-k),"Eₖ=1+(Eₖ₋₁+Eₖ₊₁)/2 を境界条件で解くと Eₖ=k("+m+"−k)。")})];
 return [
 F("帰納法の論理",1,"P(1) と任意の k≧1 に対する P(k)⇒P(k+1) を示す。",()=>Q("全自然数について示すために必要な組を選べ。","P(n)：示したい命題","P(1) と、任意の k≧1 で P(k)⇒P(k+1)",["P(1) と P(2)","P(k)⇒P(k+1) だけ","P(1) だけ"],"出発点と次へつながることの両方が必要。")),
 F("最初の場合",1,"命題の範囲の最小の整数を代入する。",()=>{let m=r(2,7);return N("最初に確認する n を答えよ。","すべての整数 n≧"+m+" について P(n) を示す。",m,"命題の範囲は n≧"+m+"。")}),
 F("帰納法の仮定",1,"任意の k をとり P(k) を仮定する。",()=>Q("帰納法の仮定として正しいものを選べ。","1+3+…+(2n−1)=n²","1+3+…+(2k−1)=k²",["1+3+…+(2k+1)=(k+1)²","1+3+…+(2k−1)=(k+1)²","すべてのnについて成り立つ"],"n=k の場合を仮定し、n=k+1 を導く。")),
 F("等式・自然数の和",2,"k+1 番目の項を追加し、仮定を代入する。",()=>Q("1+2+…+n=n(n+1)/2 を示す。帰納法の仮定を使った次の式を選べ。","1+2+…+k+(k+1)",frac("k(k+1)",2)+"+(k+1)",[frac("k(k+1)",2)+"+k",frac("(k+1)(k+2)",2)+"+(k+1)","k²+(k+1)"],"最初のk項を帰納法の仮定で k(k+1)/2 に置き換える。")),
 F("等式・平方数",2,"n=k+1 のとき追加する項を求める。",()=>Q("帰納法の仮定を代入した式を選べ。","1+3+…+(2n−1)=n²","k²+(2k+1)",["k²+(2k−1)","(k+1)²+(2k+1)","k²+2k"],"第k+1項は 2(k+1)−1=2k+1。")),
 F("整除性・倍数",2,"P(k)の式の整数倍に、割り切れる項を加える。",()=>{let a=r(3,8);return Q("帰納法の仮定が使える形に変形せよ。",pow(a,"k+1")+" − 1",a+"("+pow(a,"k")+" − 1) + "+(a-1),[a+"("+pow(a,"k")+" − 1) + "+a,a+"("+pow(a,"k")+" − 1) − "+(a-1),pow(a,"k")+" − "+(a-1)],"a−1 の倍数である aᵏ−1 に a を掛け、a−1 を足す。")}),
 F("不等式",3,"正の数を掛ける操作と、残りの大小比較を分ける。",()=>Q("2ⁿ≧n+1（n≧1）を示す。2ᵏ≧k+1 を仮定すると何が得られるか。","2<sup>k+1</sup> = 2·2<sup>k</sup>","2<sup>k+1</sup> ≧ 2(k+1) ≧ k+2",["2<sup>k+1</sup> ≦ 2(k+1)","2<sup>k+1</sup> = k+2","2<sup>k+1</sup> ≧ 2k ≧ k+2（すべてのk≧1）"],"2倍して向きは変わらない。2(k+1)−(k+2)=k≧1。")),
 F("一般項の証明",2,"初期条件と漸化式で候補式の成立を示す。",()=>{let x=r(2,5),d=r(2,6);return Q("aₖ="+x+"+"+d+"(k−1) を仮定したとき aₖ₊₁ は何か。",an+" = "+a+" + "+d,x+"+"+d+"k",[x+"+"+d+"(k−1)",x+"+"+d+"(k+1)",x+"+"+(d+1)+"k"],"仮定を代入して公差を1回加える。")}),
 F("二段階の帰納法",3,"P(k) と P(k+1) から P(k+2) を示すなら、最初の2場合が必要。",()=>Q("次の帰納法で必要な最初の確認を選べ。","P(k)∧P(k+1) ⇒ P(k+2)（k≧1）","P(1) と P(2)",["P(1) だけ","P(2) だけ","P(3) だけ"],"出発点は2つ必要。")),
 F("強い帰納法",3,"P(1),…,P(k) をすべて仮定して P(k+1) を導く。",()=>Q("強い帰納法の帰納段階を選べ。","すべての自然数について P(n) を示す。","P(1),…,P(k) を仮定し P(k+1) を示す",["P(k+1) を仮定して P(k) を示す","P(1) だけ仮定する","P(k+1) を仮定して同じ命題を示す"],"小さいすべての場合を利用できる。別途、基底の場合も示す。")),
 F("誤った証明を見抜く",2,"基底、仮定の範囲、帰納段階、結論を確認。",()=>{let i=r(0,2);return [Q("この証明の欠陥を選べ。","P(1) は成立。P(2) も成立。よって全自然数で成立。","帰納段階がない",["基底がない","変数がない","欠陥はない"],"有限個の確認では全自然数の証明にならない。"),Q("この証明の欠陥を選べ。","任意の k≧1 で P(k)⇒P(k+1)。よって全自然数で成立。","最初の場合の確認がない",["帰納段階がない","k が自然数でない","欠陥はない"],"P(1) の確認がなければ連鎖を始められない。"),Q("この証明の欠陥を選べ。","P(1) は成立。P(k+1) を仮定し P(k+1) を示す。","証明すべき命題を仮定している",["最初の場合がない","k が自然数でない","欠陥はない"],"仮定するのは P(k) であり、P(k+1) ではない。")][i]})];
}
function extraBank(id){
const r=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pow=(x,n)=>x+"<sup>"+n+"</sup>",frac=(x,y)=>'<span class="frac"><span>'+x+'</span><span>'+y+'</span></span>',F=(name,level,rule,gen)=>({name,level,rule,gen}),Q=(prompt,formula,answer,wrong,explain)=>({prompt,formula:tidyMath(formula),answer:typeof answer==="number"?String(answer):tidyMath(answer),wrong:wrong.map(x=>typeof x==="number"?String(x):tidyMath(x)),explain}),N=(prompt,formula,a,explain)=>Q(prompt,formula,a,[a+1,a-1,a+3],explain);
if(id==="sequence-lab")return [
F("等差数列の一般項を立式",2,"初項＋公差×(n−1)。",()=>{let x=r(2,9),d=r(2,6);return Q("一般項を選べ。","等差数列：初項 "+x+"，公差 "+d,x+"+"+d+"(n−1)",[x+"+"+d+"n",x+"+"+d+"(n+1)",x+"−"+d+"(n−1)"],"初項から公差をn−1回加える。")}),
F("等比数列の一般項を立式",2,"aₙ=a₁rⁿ⁻¹。負の公比は括弧に入れる。",()=>{let x=r(2,6),d=[-3,-2,2,3][r(0,3)],b=d<0?"("+d+")":String(d);return Q("一般項を選べ。","等比数列：初項 "+x+"，公比 "+d,x+"·"+pow(b,"n−1"),[x+"·"+pow(b,"n"),x+"·"+pow(b,"n+1"),x+"+"+d+"(n−1)"],"初項に公比をn−1回掛ける。")}),
F("等比数列・分数の公比",2,"公比が分数でも同じ一般項を使う。",()=>{let d=r(2,4),n=r(3,6),x=r(2,5),z=d**(n-1);return Q("第"+n+"項を求めよ。","初項 "+x+"，公比 "+frac(1,d),frac(x,z),[frac(x,z*d),frac(x,z/d),frac(x+1,z)],"aₙ=a₁rⁿ⁻¹ に代入。")}),
F("等差数列の和の最大",3,"和の増減は次の項の符号で判断する。",()=>{let m=r(4,10),d=r(2,5);return Q("初項から第n項までの和が最大になる自然数nをすべて選べ。","初項 "+((m-1)*d)+"，公差 −"+d,m-1+"，"+m,[m,m-1,m+"，"+(m+1)],"第"+m+"項は0。その直前まで正、その直後から負。したがって n="+(m-1)+" と "+m+"。")}),
F("和から一般項・初項の例外",3,"a₁=S₁。n≧2 の式と一致するか確認。",()=>{let c=r(2,5),d=r(1,6);return Q("第1項と n≧2 の一般項の組を選べ。","Sₙ="+c+pow("n",2)+"+"+d,(c+d)+"，"+2*c+"n−"+c,[c+"，"+2*c+"n−"+c,(c+d)+"，"+2*c+"n+"+c,(c+d)+"，"+2*c+"n−"+c+"+"+d],"S₁="+(c+d)+"。n≧2では定数"+d+"が差で消える。")}),
F("群数列・群内の位置",3,"第m群の直前までの項数を引く。",()=>{let m=r(4,10),j=r(1,m),k=m*(m-1)/2+j;return N("第"+k+"項はその群の何番目か。","(1), (2,3), (4,5,6), …",j,"第"+m+"群の直前までに "+m*(m-1)/2+" 項。"+k+"から引く。")})];
if(id==="recursion-lab")return [
F("二項間・一般項の完成",2,"不動点を引き、等比型にして最後に戻す。",()=>{let p=r(2,5),t=r(2,7),x=r(2,4);return Q("一般項を選べ。","a₁="+(x+t)+"，aₙ₊₁="+p+"aₙ−"+(p-1)*t,x+"·"+pow(p,"n−1")+"+"+t,[x+"·"+pow(p,"n")+"+"+t,x+"·"+pow(p,"n−1")+"−"+t,(x+t)+"·"+pow(p,"n−1")],"α="+t+"。a₁−α="+x+"、aₙ−α="+x+"·"+p+"ⁿ⁻¹。最後にαを加える。")}),
F("三項間・補助数列",3,"aₙ₊₂−αaₙ₊₁=β(aₙ₊₁−αaₙ)。",()=>{let x=r(2,4),y=x+r(1,3);return Q("bₙ=aₙ₊₁−"+x+"aₙ とおく。bₙ₊₁を選べ。","aₙ₊₂="+(x+y)+"aₙ₊₁−"+x*y+"aₙ",y+"bₙ",[x+"bₙ",(x+y)+"bₙ",x*y+"bₙ"],"左辺から"+x+"aₙ₊₁を引くと、"+y+"(aₙ₊₁−"+x+"aₙ)。")}),
F("三項間・負の特性根",3,"符号も含め、根の和と積を照合。",()=>{let x=r(2,4),y=r(1,5);return Q("特性方程式の根を選べ。","aₙ₊₂=("+(y-x)+")aₙ₊₁+"+x*y+"aₙ","−"+x+"，"+y,[x+"，"+y,"−"+x+"，−"+y,"−"+(x+1)+"，"+y],"特性方程式は (t+"+x+")(t−"+y+")=0。")}),
F("連立漸化式・和と差",3,"対称型では u=a+b、v=a−b。",()=>{let x=r(3,6),y=r(1,x-1),n=r(2,5),u=4*(x+y)**(n-1),v=2*(x-y)**(n-1);return N("第"+n+"項の aₙ を求めよ。","a₁=3，b₁=1<br>aₙ₊₁="+x+"aₙ+"+y+"bₙ<br>bₙ₊₁="+y+"aₙ+"+x+"bₙ",(u+v)/2,"和は "+u+"、差は "+v+"。aₙ=(uₙ+vₙ)/2。")}),
F("指数型・共鳴",3,"aₙ₊₁=raₙ+crⁿ を rⁿ で割る。",()=>{let p=r(2,4),c=r(2,5);return Q("bₙ=aₙ/rⁿ⁻¹ とおく。bₙ₊₁を選べ。","aₙ₊₁="+p+"aₙ+"+c+"·"+pow(p,"n")+"（r="+p+"）","bₙ+"+c,[p+"bₙ+"+c,"bₙ−"+c,"bₙ+"+c*p],"両辺を"+p+"ⁿで割る。")}),
F("二次式の階差",3,"平方和の公式を用いる。",()=>{let c=r(2,5),n=r(3,7),x=r(1,5);return N("第"+n+"項を求めよ。","a₁="+x+"，aₙ₊₁=aₙ+"+c+pow("n",2),x+c*(n-1)*n*(2*n-1)/6,"aₙ=a₁＋"+c+"Σk²（k=1〜n−1）。")})];
if(id==="probability-flow")return [
F("状態遷移・流入経路",2,"Aに到着する全ての経路を集める。",()=>{let x=r(1,4),y=r(1,4);return Q("Aに到着する経路の組を選べ。","A→B "+x*10+"%，B→A "+y*10+"%。残りは同じ状態に留まる。","A→A と B→A",["A→B と B→A","A→A と A→B","A→A だけ"],"到着先Aに注目。")}),
F("連続成功・状態分類",3,"連続成功数を状態とし、失敗すれば0に戻る。",()=>{let t=r(2,4);return Q("表が"+t+"回連続で出たら終了。途中の状態を区別する方法は？","硬貨を繰り返し投げる。","直前までの連続した表の回数（0〜"+t+"）",["これまでの表の総数だけ","直前の裏の総数だけ","試行回数だけ"],"現在の連続回数が必要。"+t+"は吸収状態。")}),
F("三状態・立式",3,"到着先ごとに流入を集める。",()=>Q("n回後のA,B,Cの確率を pₙ,qₙ,rₙ とする。Aへの漸化式を選べ。","A→B、B→C、C→A は各1/2、残りは留まる。","pₙ₊₁="+frac(1,2)+"(pₙ+rₙ)",["pₙ₊₁="+frac(1,2)+"(pₙ+qₙ)","pₙ₊₁="+frac(1,2)+"+qₙ","pₙ₊₁="+frac(1,2)+"+rₙ"],"Aへの流入はAからの残留とCからの移動。")),
F("不公平な歩行・立式",3,"右へp、左へ1−p。境界条件を明示。",()=>{let x=r(3,6);return Q("位置kから右端に先に到達する確率uₖの漸化式を選べ。","右に進む確率 "+frac(1,x)+"，左 "+frac(x-1,x)+"。0とmで停止（0＜k＜m）。","uₖ="+frac(1,x)+"uₖ₊₁+"+frac(x-1,x)+"uₖ₋₁",["uₖ="+frac(1,x)+"uₖ₊₁","uₖ="+frac(1,x)+"uₖ₋₁","uₖ=uₖ₊₁+uₖ₋₁"],"最初の一歩で場合分けする。u₀=0、uₘ=1。")}),
F("期待値・次の一手",3,"所要回数には今の1回を加える。",()=>{let x=r(3,6);return Q("成功までの試行回数の期待値Eの式を選べ。","各回独立に成功確率 "+frac(1,x),"E=1+"+frac(x-1,x)+"E",["E="+frac(x-1,x)+"E","E=1+"+frac(1,x)+"E","E=1−"+frac(x-1,x)+"E"],"今の1回は必ず使う。失敗した場合だけEが追加される。")})];
return [
F("初項の確認を計算",1,"左辺・右辺を範囲の最小値で評価。",()=>{let m=r(2,6);return Q("n=1 のときの左右の値を選べ。",m+"+"+2*m+"+…+"+m+"n="+frac(m+"n(n+1)",2),m+"，"+m,[m+"，"+2*m,2*m+"，"+m,2*m+"，"+2*m],"左辺は第1項、右辺も "+m+"。")}),
F("追加する項",2,"n=k+1 を一般項に代入。",()=>{let c=r(2,7),d=r(1,5);return Q("第k+1項として加える式を選べ。","aₙ="+c+"n+"+d,c+"(k+1)+"+d,[c+"k+"+d,c+"(k−1)+"+d,c+"(k+1)−"+d],"一般項にk+1を代入する。")}),
F("等式の仕上げ",2,"示す右辺に n=k+1 を代入。",()=>{let c=r(2,5);return Q("帰納段階で最終的に示す右辺を選べ。",c+"+"+2*c+"+…+"+c+"n="+frac(c+"n(n+1)",2),frac(c+"(k+1)(k+2)",2),[frac(c+"k(k+1)",2),frac(c+"(k+1)(k+3)",2),frac(c+"(k+2)(k+3)",2)],"右辺のnをすべてk+1に置き換える。")}),
F("不等式・差の評価",3,"仮定で評価した式と目標式の差を調べる。",()=>{let c=r(3,7);return Q(c+"ⁿ≧n+1（n≧1）の帰納段階で "+c+"(k+1)−(k+2) を計算せよ。",pow(c,"k+1")+"≧"+c+"(k+1)",(c-1)+"k+"+(c-2),[(c-1)+"k+"+(c-1),c+"k+"+(c-2),(c-1)+"k−"+(c-2)],"差は ("+c+"−1)k+("+c+"−2)≧0。")}),
F("整除性・証明の目標",2,"倍数の証明では整数倍と和を利用。",()=>{let c=r(3,9);return Q("n=k+1 のとき、"+(c-1)+"の倍数と示す式はどれか。",pow(c,"n")+"−1",pow(c,"k+1")+"−1",[pow(c,"k")+"−1",pow(c,"k+1")+"+1",pow(c,"k+2")+"−1"],"nをk+1へ置き換える。")})];
}
function extraExperiment(e,id){
const p=document.createElement("section");p.className="extra";e.append(p);
if(id==="sequence-lab"){p.innerHTML='<h2>等比数列の和：項をずらして引く</h2><label>公比 <select id="geoR"><option>2</option><option>3</option><option>−2</option><option>1</option></select></label> <button id="geoStep">次の式変形</button><button id="geoReset">リセット</button><div id="geoLines"></div>';let s=0;const $=x=>p.querySelector(x),draw=()=>{let r=Number($("#geoR").value.replace("−","-")),v=Array.from({length:6},(_,i)=>r**i),sum=v.slice(0,5).reduce((a,b)=>a+b,0),row=(label,a)=>'<div class="sumrow"><b>'+label+'</b>'+a.map(x=>'<span>'+x+'</span>').join("")+'</div>';$("#geoLines").innerHTML=row("S",[...v.slice(0,5),""])+(s>=1?row("rS",["",...v.slice(1)]):"")+(s>=2?row("S−rS",[1,0,0,0,0,-v[5]]):"")+(s>=3?'<p class="note">'+(r===1?"公比1なので (1−r) で割れない。S=5。":"(1−r)S=1−r⁵。S="+sum)+"</p>":"");$("#geoStep").disabled=s===3};$("#geoR").onchange=()=>{s=0;draw()};$("#geoStep").onclick=()=>{s++;draw()};$("#geoReset").onclick=()=>{s=0;draw()};draw();return}
let title,steps;
if(id==="recursion-lab"){title="三項間漸化式：2つの等比数列への変換";steps=[["a₁=2、a₂=5、aₙ₊₂=5aₙ₊₁−6aₙ。特性方程式は？",["t²−5t+6=0","t²+5t+6=0","t²−6t+5=0"],"根は2と3。"],["bₙ=aₙ₊₁−2aₙ とおく。bₙ₊₁は？",["3bₙ","2bₙ","5bₙ"],"aₙ₊₂−2aₙ₊₁=3(aₙ₊₁−2aₙ)。"],["cₙ=aₙ₊₁−3aₙ とおく。cₙ₊₁は？",["2cₙ","3cₙ","−2cₙ"],"aₙ₊₂−3aₙ₊₁=2(aₙ₊₁−3aₙ)。"],["初期条件から b₁,c₁ は？",["b₁=1、c₁=−1","b₁=−1、c₁=1","b₁=1、c₁=1"],"b₁=5−4=1、c₁=5−6=−1。"],["bₙ−cₙ=aₙ。一般項を選べ。",["3ⁿ⁻¹+2ⁿ⁻¹","3ⁿ⁻¹−2ⁿ⁻¹","3ⁿ+2ⁿ"],"bₙ=3ⁿ⁻¹、cₙ=−2ⁿ⁻¹。"]]}
else if(id==="probability-flow"){title="状態遷移から漸化式をつくる";steps=[["A→B=30%、B→A=20%。Aに残る確率は？",["70%","30%","80%"],"1−0.3。"],["次にAへ到着する経路を選ぶ。",["A→A と B→A","A→B と B→A","B→B と A→B"],"到着先Aに着目。"],["pₙをAの確率とする。漸化式を選ぶ。",["pₙ₊₁=0.7pₙ+0.2(1−pₙ)","pₙ₊₁=0.3pₙ+0.2(1−pₙ)","pₙ₊₁=0.7pₙ+0.2pₙ"],"経路の確率を掛けて足す。"],["不動点を求める。",["α=0.4","α=0.2","α=0.5"],"α=0.5α+0.2。"]];const w=document.createElement("section");w.className="extra";w.innerHTML='<h2>ランダムウォーク：吸収状態</h2><p>位置2から開始。0または6で停止、右・左は等確率。</p><div id="walkviz"></div><button id="walknext">1歩進む</button> <button id="walkreset">リセット</button> <button id="walksim">1000試行</button><p id="walkout"></p>';e.append(w);let x=2,n=0;const $=s=>w.querySelector(s),draw=()=>{$("#walkviz").innerHTML='<svg class="chart" viewBox="0 0 600 115"><line x1="40" y1="72" x2="560" y2="72" stroke="currentColor"/>'+Array.from({length:7},(_,i)=>'<circle cx="'+(40+i*520/6)+'" cy="72" r="'+(i===x?13:5)+'" fill="'+(i===x?'#976414':'#8fa6a4')+'"/><text x="'+(40+i*520/6)+'" y="101" text-anchor="middle">'+i+'</text>').join("")+'<text x="'+(40+x*520/6)+'" y="40" text-anchor="middle">P</text></svg>';$("#walknext").disabled=x===0||x===6;$("#walkout").textContent=n+"歩／位置"+x};$("#walknext").onclick=()=>{if(x>0&&x<6){x+=Math.random()<.5?1:-1;n++;draw()}};$("#walkreset").onclick=()=>{x=2;n=0;draw()};$("#walksim").onclick=()=>{let win=0,total=0,done=0;for(let j=0;j<1000;j++){let y=2,k=0;while(y>0&&y<6&&k<10000){y+=Math.random()<.5?1:-1;k++}if(y===0||y===6){done++;total+=k;if(y===6)win++}}$("#walkout").textContent="理論：到達確率1/3、期待歩数8。実験："+(done?(win/done*100).toFixed(1):"—")+"%、平均 "+(done?(total/done).toFixed(2):"—")+"歩（完了 "+done+"/1000）"};draw()}
else {title="証明ビルダー：奇数の和";steps=[["P(n)：1+3+…+(2n−1)=n²。最初の場合は？",["n=1：1=1²","n=2：1+3=2²","n=k：両辺が等しいと仮定"],"すべての自然数についてなので最初は1。"],["任意の自然数kについて仮定するのは？",["1+3+…+(2k−1)=k²","1+3+…+(2k+1)=(k+1)²","すべてのnで成立"],"P(k)のみを仮定する。"],["P(k+1)の左辺に仮定を使うと？",["k²+(2k+1)","k²+(2k−1)","(k+1)²+(2k+1)"],"第k+1項は2(k+1)−1=2k+1。"],["式変形の結果は？",["(k+1)²","k²+1","(2k+1)²"],"k²+2k+1=(k+1)²。P(k+1)成立。"],["結論を選ぶ。",["数学的帰納法により、すべての自然数nで成立。","n=k+1だけ成立。","例を確認したので全自然数で成立。"],"基底と帰納段階の両方を示した。"]]}
if(id==="induction-lab"){const variants=proofVariants();const sel=document.createElement("select");sel.setAttribute("aria-label","証明の種類");sel.id="proofVariant";variants.forEach((v,i)=>{let o=document.createElement("option");o.value=i;o.textContent=v.title;sel.append(o)});p.before(sel);title="証明ビルダー："+variants[0].title;steps=variants[0].steps;sel.onchange=()=>{const v=variants[Number(sel.value)];title="証明ビルダー："+v.title;steps=v.steps;i=0;p.querySelector("h2").textContent=title;draw()}}
 p.innerHTML='<h2>'+title+'</h2><p class="builderProgress"></p><p class="builderPrompt"></p><div class="builderChoices"></div><p class="builderFeedback" aria-live="polite"></p><button class="builderNext primary">次の段階</button> <button class="builderReset">最初から</button>';let i=0,ok=false;const $=s=>p.querySelector(s),draw=()=>{let s=steps[i];ok=false;$(".builderProgress").textContent="STEP "+(i+1)+" / "+steps.length;$(".builderPrompt").textContent=s[0];$(".builderChoices").innerHTML="";$(".builderFeedback").textContent="";$(".builderNext").disabled=true;let a=s[1].map((t,j)=>({t,j}));for(let j=a.length-1;j>0;j--){let k=Math.floor(Math.random()*(j+1));[a[j],a[k]]=[a[k],a[j]]}a.forEach(x=>{let b=document.createElement("button");b.textContent=x.t;b.dataset.correct=String(x.j===0);b.onclick=()=>{if(ok)return;b.classList.add(x.j===0?"good":"bad");$(".builderFeedback").textContent=x.j===0?s[2]:"直前の条件を確認しよう。";if(x.j===0){ok=true;$(".builderNext").disabled=false}};$(".builderChoices").append(b)});$(".builderNext").textContent=i===steps.length-1?"完成":"次の段階"};$(".builderNext").onclick=()=>{if(!ok)return;if(i<steps.length-1){i++;draw()}else{$(".builderFeedback").textContent="完成！各段階の理由を自分の言葉で説明しよう。";$(".builderNext").disabled=true}};$(".builderReset").onclick=()=>{i=0;draw()};draw()
}
function proofVariants(){
 return [
 {title:"奇数の和",steps:[["P(n)：1+3+…+(2n−1)=n²。最初の場合は？",["n=1：1=1²","n=2：1+3=2²","n=k：成立を仮定"],"n=1で成立。"],["任意の自然数kについて仮定するのは？",["1+3+…+(2k−1)=k²","1+3+…+(2k+1)=(k+1)²","すべてのnで成立"],"P(k)のみを仮定する。"],["P(k+1)の左辺に仮定を使うと？",["k²+(2k+1)","k²+(2k−1)","(k+1)²+(2k+1)"],"追加項は2k+1。"],["式変形の結果は？",["(k+1)²","k²+1","(2k+1)²"],"k²+2k+1=(k+1)²。"]]},
 {title:"自然数の平方和",steps:[["P(n)：1²+…+n²=n(n+1)(2n+1)/6。n=1の確認は？",["左辺=右辺=1","左辺=右辺=2","n=2の確認だけ"],"n=1で成立。"],["P(k)を仮定する。追加する項は？",["(k+1)²","k²","2k+1"],"第k+1項は(k+1)²。"],["仮定を代入して通分した式は？",["(k+1){k(2k+1)+6(k+1)}/6","(k+1){k(2k+1)+(k+1)}/6","k(k+1)(2k+1)/6"],"共通因子k+1をくくる。"],["因数分解後の式は？",["(k+1)(k+2)(2k+3)/6","(k+1)(k+2)(2k+1)/6","(k+1)²(2k+3)/6"],"P(k+1)の右辺と一致する。"]]},
 {title:"不等式",steps:[["P(n)：2ⁿ≧n+1。n=1の確認は？",["2≧2","1≧2","2≧3"],"n=1で成立。"],["P(k)の仮定から2倍すると？",["2ᵏ⁺¹≧2(k+1)","2ᵏ⁺¹≦2(k+1)","2ᵏ⁺¹≧k+1"],"正の2を掛けても不等号の向きは変わらない。"],["目標k+2との差は？",["2(k+1)−(k+2)=k≧0","2(k+1)−(k+2)=−k","差を調べる必要はない"],"k≧1なので成立。"],["以上から得られる結論は？",["2ᵏ⁺¹≧k+2","2ᵏ⁺¹≦k+2","2ᵏ⁺¹=k+2"],"P(k+1)が成立する。"]]},
 {title:"整除性",steps:[["P(n)：7ⁿ−1は6の倍数。n=1は？",["7−1=6","7−1=7","7−1=1"],"6は6の倍数。"],["P(k)の仮定を式で表すと？",["7ᵏ−1=6m（mは整数）","7ᵏ=6m","7ᵏ⁺¹−1=6m"],"整数mが存在することを仮定。"],["7ᵏ⁺¹−1を変形すると？",["7(7ᵏ−1)+6","7(7ᵏ−1)−6","7ᵏ−1+6"],"仮定を使える形に変形。"],["仮定を代入した結果は？",["6(7m+1)","6(7m−1)","7m+1"],"7m+1は整数。よって6の倍数。"]]}
 ].map(v=>({...v,steps:[...v.steps,["最後の結論は？",["数学的帰納法により、すべての自然数nで成立。","n=k+1だけ成立。","有限個の確認だけで成立。"],"基底と帰納段階を示したので結論できる。"]]}))
}

function inputSpec(q,stageName){
 const s=q.answer,plain=s.replace(/−/g,"-"),integer=/^[+-]?\d+$/,rational=(a,b)=>{a=BigInt(a);b=BigInt(b);if(b===0n)return null;if(b<0n){a=-a;b=-b}let x=a<0n?-a:a,y=b;while(y){let t=x%y;x=y;y=t}return [String(a/x),String(b/x)]};
 if(/^-?\d+(?:\.\d+)?$/.test(plain)){return {kind:"number",slots:[plain],template:"{0}",label:"数値を入力（符号・小数可）"}}
 const f=s.match(/^<span class="frac"><span>([−-]?\d+)<\/span><span>(\d+)<\/span><\/span>$/);
 if(f){let v=rational(f[1].replace("−","-"),f[2]);return {kind:"fraction",slots:v,template:'<span class="frac"><span>{0}</span><span>{1}</span></span>',label:"分子・分母を入力（同値な分数も正解）"}}
 // Fixed-shape slots: only numerical constants in explicitly selected symbolic exercises.
 if(stageName==="対数型"){let m=s.match(/^(\d+)<sup>(\d+)<\/sup>$/);if(m)return {kind:"slots",slots:[m[2]],template:m[1]+"<sup>{0}</sup>",label:"指定された底の指数を入力。"};}
 const supported=["定数項を含む二項間","一次式を含む型","三項間・補助数列","指数型・共鳴","等差数列の一般項を立式","等比数列の一般項を立式","二項間・一般項の完成","三項間・一般項","三項間・重解","三項間・負の特性根","三項間・異なる実根","和から一般項・初項の例外","等差数列の和の最大","等比数列・一般項","逆数型","対数型","初項の確認を計算","不等式・差の評価","追加する項"];
 if(!supported.includes(stageName)||/[ぁ-んァ-ヶ一-龯]/.test(s.replace(/<[^>]*>/g,"")))return null;
 const tokens=[];let template=s.replace(/<[^>]*>|n[−-]1|k[−-]1|k\+1|n\+1|[−-]?\d+/g,m=>{if(m[0]==="<"||/^[nk]/.test(m))return m;const val=m.replace("−","-");tokens.push(val);return "{"+(tokens.length-1)+"}"});
 if(!tokens.length||tokens.length>5)return null;
 const unordered=["三項間・負の特性根","三項間・異なる実根","三項間・一般項","等差数列の和の最大"].includes(stageName)&&tokens.length===2;
 return {kind:"slots",slots:tokens,template:template.replace(/n\{(\d+)\}/g,"n + {$1}"),unordered,label:unordered?"空欄に数を入力（順序は問いません）。":"指定された式の形になるように、空欄に数を入力。"}
}
function exactInput(raw,spec){
 const normalize=s=>String(s).trim().replace(/[０-９]/g,c=>String(c.charCodeAt(0)-65296)).replace(/[−－]/g,"-").replace(/＋/g,"+").replace(/．/g,".");
 const v=raw.map(normalize);if(v.length!==spec.slots.length)return {valid:false};
 if(spec.kind==="fraction"){
  if(v.some(x=>!/^[-+]?\d{1,15}$/.test(x))||BigInt(v[1])===0n)return {valid:false};
  return {valid:true,ok:BigInt(v[0])*BigInt(spec.slots[1])===BigInt(v[1])*BigInt(spec.slots[0])};
 }
 if(spec.kind==="number"){
  if(!/^[-+]?\d{1,15}(?:\.\d{1,12})?$/.test(v[0]))return {valid:false};
  const ratio=x=>{let sign=x.startsWith("-")?-1n:1n;let [a,b=""]=x.replace(/^[-+]/,"").split(".");return [sign*BigInt(a+b),10n**BigInt(b.length)]};
  const [a,b]=ratio(v[0]),[c,d]=ratio(spec.slots[0]);return {valid:true,ok:a*d===b*c};
 }
 if(v.some(x=>!/^[-+]?\d{1,15}$/.test(x)))return {valid:false};
 if(spec.unordered){const key=a=>a.map(x=>String(BigInt(x))).sort().join(",");return {valid:true,ok:key(v)===key(spec.slots)}}
 return {valid:true,ok:v.every((x,i)=>BigInt(x)===BigInt(spec.slots[i]))};
}
(function runtime(){
 const $=id=>document.getElementById(id),id=document.body.dataset.app,bs=bank(id).concat(extraBank(id)),names=["基礎","標準","応用"],shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
 let spec=null,activeSlot=0,mode="practice",stage=0,level=3,q=null,locked=false,usedHint=false,tries=0,correct=0,combo=0,best=0,miss=[],last={},history={},seen={},queue=[];
 try{history=JSON.parse(localStorage.getItem(id+"-v1")||"{}");if(!history||typeof history!=="object")history={}}catch{}
 miss=Object.keys(history).filter(k=>history[k]&&(history[k].needsReview??(history[k].total>history[k].ok))).map(Number).filter(i=>i>=0&&i<bs.length); const save=()=>{try{localStorage.setItem(id+"-v1",JSON.stringify(history))}catch{}};
 const practice=window.createSequencePracticeV1?.(id,history,$("quiz"),()=>{
   $("quiz").hidden=true;
   $("settings").hidden=true;
   practice.showResults();
 },()=>switchMode(mode));
 const actions=$("quiz").querySelector(".actions");
 const revealButton=practice?.button("解答を見る","practiceReveal",()=>{
   if(locked||!q)return;
   practice.reveal();
   finishAnswer("解答を確認しよう");
 },actions);
 const skipButton=practice?.button("スキップ","practiceSkip",()=>{
   if(locked||!q)return;
   practice.skip();
   next();
 },actions);
 if(practice){
   $("hintdialog").addEventListener("close",()=>practice.hintVisibility(false));
   $("best").parentElement.hidden=true;
 }
 function stats(){
   if(practice){
    const state=practice.snapshot();
    $("accuracy").textContent=state.selfRate===null?"—":Math.round(100*state.selfRate)+"%";
    $("combo").textContent=state.combo;
    $("best").textContent=state.bestCombo;
    return;
   }
   $("accuracy").textContent=tries?Math.round(100*correct/tries)+"%":"—";$("combo").textContent=combo;$("best").textContent=best}
 function list(){ $("stages").innerHTML="";bs.forEach((f,i)=>{let b=document.createElement("button");b.textContent=String(i+1).padStart(2,"0")+"　"+f.name+(practice
   ?(practice.progress(i)?.total?" · "+practice.progress(i).ok+"/"+practice.progress(i).total:"")+(history[i]?" · 旧 "+history[i].ok+"/"+history[i].total:"")
   :(history[i]?" · "+history[i].ok+"/"+history[i].total:""));b.className=i===stage?"active":"";b.onclick=()=>{stage=i;switchMode(mode==="learn"?"learn":"practice")};$("stages").append(b)});}
 function reset(){if(practice)practice.start();tries=correct=combo=best=0;queue=[];stats()}
 function switchMode(m){mode=m;practice?.hideResults();document.querySelectorAll("nav button").forEach(b=>b.classList.toggle("active",b.dataset.mode===m));$("settings").hidden=m!=="practice"&&m!=="combo"&&m!=="review";$("scopebox").hidden=m!=="combo";$("quiz").hidden=!["practice","combo","review"].includes(m);$("lesson").hidden=m!=="learn";$("experiment").hidden=m!=="explore";$("reference").hidden=m!=="reference";reset();list();if(m==="learn")learn();else if(m==="explore")experiment();else if(m==="reference")reference();else next()}
 function scope(){return [...document.querySelectorAll("#scope input:checked")].map(x=>Number(x.value))}
 function next(){let ids=mode==="combo"?scope().filter(i=>bs[i].level<=level):mode==="review"?(practice?bs.map((_,i)=>i).filter(i=>practice.needsReview(i)):[...new Set(miss)]):[stage];if(!ids.length){if(practice){practice.pause();revealButton.disabled=skipButton.disabled=true;}q=null;locked=true;$("inputNote").textContent="";$("submitted").textContent="";$("topic").textContent=mode==="review"?"復習完了":"出題範囲なし";$("prompt").textContent=mode==="review"?"復習対象はありません。単元別演習に戻って学習を続けよう。":"範囲を選択してください。";$("formula").innerHTML="";$("choices").innerHTML="";$("numericBox").hidden=true;$("feedback").textContent="";$("next").disabled=true;$("hint").disabled=true;return}
 if(!queue.length||queue.some(i=>!ids.includes(i))){queue=shuffle(ids);if(queue.length>1&&queue[queue.length-1]===stage)[queue[queue.length-1],queue[0]]=[queue[0],queue[queue.length-1]]}let i=queue.pop();stage=i;let f=bs[i],n=f.gen();let keys=seen[i]??=new Set(),key=x=>x.formula+x.prompt;for(let k=0;k<35&&keys.has(key(n));k++)n=f.gen();if(keys.has(key(n))){keys.clear();for(let k=0;k<25&&last[i]===key(n);k++)n=f.gen()}keys.add(key(n));last[i]=key(n);q=n;locked=false;usedHint=false;if(practice){practice.begin(stage);revealButton.disabled=skipButton.disabled=false;stats();}$("submitted").textContent="";$("topic").textContent=names[f.level-1]+"　/　"+f.name;$("prompt").textContent=q.prompt;$("formula").innerHTML=q.formula;$("feedback").textContent="考えてから解答しよう。";$("next").disabled=true;$("hint").disabled=false;$("choices").innerHTML="";shuffle([q.answer,...q.wrong]).forEach(v=>{let b=document.createElement("button");b.className="math";b.innerHTML=v;b.dataset.correct=String(v===q.answer);b.onclick=()=>answer(v,b);$("choices").append(b)});numericUI();list()}
 function finishAnswer(title){
   locked=true;
   $("numericSubmit").disabled=true;
   $("numericBox").hidden=true;
   $("choices").hidden=false;
   [...$("choices").children].forEach(choice=>{
     choice.disabled=true;
     choice.classList.toggle("good",choice.dataset.correct==="true");
   });
   $("feedback").innerHTML="<strong>"+title+"</strong><br><span class='math'>"+q.answer+"</span><br>"+q.explain+"<details class='solutionSteps'><summary>考え方を確認</summary><p>"+bs[stage].rule+"</p><p>"+q.explain+"</p></details>";
   $("next").disabled=false;
   $("hint").disabled=revealButton.disabled=skipButton.disabled=true;
   stats();
   list();
 }
 function answer(v,b){
  if(locked)return;
  if(practice){
    const ok=v===q.answer;
    practice.answer(ok,mode==="review");
    if(!ok){
      if(b){
        b.classList.add("bad");
        b.disabled=true;
      }
      $("feedback").textContent="もう一度考えてみよう。ヒントや解答も確認できます。";
      stats();
      return;
    }
    const row=practice.activeRow();
    finishAnswer(row.wrong?"正解（再挑戦）":row.hint?"正解（ヒント使用）":"正解！");
    return;
  }
locked=true;tries++;$("numericSubmit").disabled=true;let ok=v===q.answer;if(ok&&!usedHint){correct++;combo++;best=Math.max(best,combo)}else{combo=0;if(!miss.includes(stage))miss.push(stage)}history[stage]??={ok:0,total:0};history[stage].total++;if(ok&&!usedHint){history[stage].ok++;if(mode==="review"){history[stage].needsReview=false;miss=miss.filter(i=>i!==stage);queue=queue.filter(i=>i!==stage)}}else history[stage].needsReview=true;save();[...$("choices").children].forEach(x=>{x.disabled=true;if(x.dataset.correct==="true")x.classList.add("good");else if(x===b)x.classList.add("bad")});$("feedback").innerHTML="<strong>"+(ok?(usedHint?"正解（ヒント使用）":"正解！"):"正解を確認しよう")+"</strong><br><span class='math'>"+q.answer+"</span><br>"+q.explain+"<details class='solutionSteps'><summary>考え方を確認</summary><p>"+bs[stage].rule+"</p><p>"+q.explain+"</p></details>";$("next").disabled=false;$("hint").disabled=true;stats();list()}
 function numericUI(){
 spec=inputSpec(q,bs[stage].name);const on=$("direct").checked&&!!spec&&!locked;$("numericBox").hidden=!on;$("choices").hidden=on;$("inputNote").textContent=$("direct").checked&&!spec?"この問題は選択式で出題します。":"";if(!on)return;
 $("slotLabel").textContent=spec.label;$("slotArea").innerHTML=spec.template.replace(/\{(\d+)\}/g,(_,i)=>'<input class="answerSlot" '+(i==="0"?'id="numericInput"':'')+' data-slot="'+i+'" aria-label="空欄 '+String.fromCharCode(65+Number(i))+'" placeholder="'+String.fromCharCode(65+Number(i))+'" inputmode="none" autocomplete="off" maxlength="18">');activeSlot=0;$("numericSubmit").disabled=false;$("inputError").textContent="";
 const fields=[...$("slotArea").querySelectorAll("input")];fields.forEach((x,i)=>{x.onfocus=()=>{activeSlot=i;fields.forEach(y=>y.classList.toggle("focused",y===x))};x.oninput=()=>{$("inputError").textContent=""};x.onkeydown=e=>{if(e.key==="Enter"&&i<fields.length-1){e.preventDefault();fields[i+1].focus()}}});fields[0].classList.add("focused");
 $("keypad").innerHTML="";["7","8","9","4","5","6","1","2","3","−","0",".","⌫","消去","次の欄"].forEach(key=>{let b=document.createElement("button");b.type="button";b.textContent=key;b.dataset.key=key;b.onclick=()=>{let x=fields[activeSlot];if(key==="次の欄"){activeSlot=(activeSlot+1)%fields.length;fields[activeSlot].focus();return}if(key==="消去")x.value="";else if(key==="⌫")x.value=x.value.slice(0,-1);else if(key==="−")x.value=x.value.startsWith("-")||x.value.startsWith("−")?x.value.slice(1):"-"+x.value;else if(x.value.length<18)x.value+=key;x.focus();$("inputError").textContent=""};$("keypad").append(b)});
 }
 function hint(){if(locked||!q)return;usedHint=true;if(practice){practice.hint();practice.hintVisibility(true);}let f=bs[stage],ex=f.gen();for(let k=0;k<12&&(ex.formula===q.formula&&ex.prompt===q.prompt);k++)ex=f.gen();let same=ex.formula===q.formula&&ex.prompt===q.prompt;$("hintbody").innerHTML="<h3>考え方</h3><p>"+f.rule+"</p>"+(same?"<p>この考え方を使って、自分で問題を解こう。</p>":"<h3>類題</h3><p>"+ex.prompt+"</p><p class='math'>"+ex.formula+"</p><h3>解答・解説</h3><p class='math'>"+ex.answer+"</p><p>"+ex.explain+"</p>");$("hintdialog").showModal()}
 function learn(){$("lesson").innerHTML="<h2>"+bs[stage].name+"</h2><p class='note'>"+bs[stage].rule+"</p>";let ex=bs[stage].gen();let el=document.createElement("div");el.className="lesson";el.innerHTML="<h3>例題</h3><p>"+ex.prompt+"</p><p class='formula'>"+ex.formula+"</p><details><summary>解答・解説</summary><p class='math'>"+ex.answer+"</p><p>"+ex.explain+"</p></details>";$("lesson").append(el);bs.forEach((f,i)=>{let b=document.createElement("button");b.textContent=f.name;b.style.margin="5px";b.onclick=()=>{stage=i;learn();list()};$("lesson").append(b)});}
 function reference(){$("reference").innerHTML="<h2>公式・解法集</h2>";bs.forEach(f=>{let e=document.createElement("div");e.className="lesson";e.innerHTML="<h3>"+f.name+"</h3><p>"+f.rule+"</p>";$("reference").append(e)})}
 function experiment(){
  let e=$("experiment");
  const plot=(vals,second=[])=>{let v=[...vals,...second,0],lo=Math.min(...v),hi=Math.max(...v,1),Y=x=>235-(x-lo)/(hi-lo)*200,X=i=>45+i*520/Math.max(1,vals.length-1);return '<svg class="chart" viewBox="0 0 610 270" role="img" aria-label="数列のグラフ"><path d="M35 15 V245 M35 '+Y(0)+' H590" stroke="#51676b" fill="none"/>'+[vals,second].map((arr,j)=>arr.map((v,i)=>'<circle cx="'+X(i)+'" cy="'+Y(v)+'" r="5" fill="'+(j?'#d69a35':'var(--accent)')+'"/>'+(vals.length>10&&i%4!==0&&i!==arr.length-1?'':'<text x="'+X(i)+'" y="'+(Y(v)+(j?17:-9))+'" font-size="11" text-anchor="middle">'+Number(v.toFixed(3))+'</text>')).join("")).join("")+vals.map((_,i)=>'<text x="'+X(i)+'" y="259" text-anchor="middle" font-size="11">'+(id==="probability-flow"?i:i+1)+'</text>').join("")+'</svg>'};
  const slider=(id,label,min,max,val,step=1)=>'<label>'+label+' <b id="'+id+'v"></b><input id="'+id+'" type="range" min="'+min+'" max="'+max+'" value="'+val+'" step="'+step+'"></label>';
  const val=id=>{let x=Number($(id).value);$(id+"v").textContent=x;return x};
  if(id==="sequence-lab"){e.innerHTML='<h2>数列・和を観察</h2><div class="controls"><label>種類<select id="kind"><option value="a">等差数列</option><option value="g">等比数列</option></select></label>'+slider("x","初項",-4,6,2)+slider("d","公差／公比",-3,3,2,.5)+slider("n","項数",3,9,6)+'</div><div id="viz"></div><div id="expl" class="note"></div><button id="pair" style="margin-top:10px">逆順との和を見る</button>';const draw=()=>{let x=val("x"),d=val("d"),n=val("n"),g=$("kind").value==="g",v=Array.from({length:n},(_,i)=>g?x*d**i:x+i*d),sum=v.reduce((a,b)=>a+b,0);$("viz").innerHTML=plot(v);$("expl").textContent="数列："+v.map(x=>Number(x.toFixed(4))).join(", ")+"　和："+Number(sum.toFixed(4));$("pair").disabled=g;if(g&&(x===0||d===0))$("expl").textContent+="（初項または公比が0：通常の等比数列とは区別した退化例）"};e.querySelectorAll("input,select").forEach(x=>x.oninput=draw);$("pair").onclick=()=>{let x=val("x"),d=val("d"),n=val("n"),v=Array.from({length:n},(_,i)=>x+i*d);$("viz").innerHTML=plot(v,[...v].reverse());$("expl").textContent="正順と逆順を足すと各列 "+(2*x+(n-1)*d)+"。これが "+n+" 列あるので、和はその半分。"};draw();extraExperiment(e,id)}
  else if(id==="recursion-lab"){e.innerHTML='<h2>漸化式の変換を観察</h2><div class="controls"><label>形式<select id="kind"><option value="a">二項間：不動点</option><option value="b">三項間：2実根</option><option value="c">三項間：重解</option></select></label>'+slider("x","係数・根α",-2,3,2)+slider("y","不動点／根β",-2,3,1)+slider("n","項数",3,8,6)+'</div><div id="viz"></div><div id="expl" class="note"></div>';const draw=()=>{let x=val("x"),y=val("y"),n=val("n"),k=$("kind").value,v=[],w=[];if(k==="a"){v=Array.from({length:n},(_,i)=>y+2*x**i);w=v.map(a=>a-y);$("expl").textContent="aₙ₊₁="+x+"aₙ+("+((1-x)*y)+")。bₙ=aₙ−("+y+") とすると bₙ₊₁="+x+"bₙ。青系＝aₙ、橙＝bₙ。"}else if(k==="b"){if(x===y||x===0||y===0){$("viz").innerHTML="";$("expl").textContent="異なる非零の根を設定してください。重解は専用モードで確認できます。";return}v=Array.from({length:n},(_,i)=>x**i+y**i);w=Array.from({length:n},(_,i)=>x**i);$("expl").textContent="aₙ₊₂=("+ (x+y)+")aₙ₊₁−("+x*y+")aₙ。2つの等比数列の和（初項2）。橙は第1成分。根が一致する場合は重解モードへ。"}else{if(x===0){$("viz").innerHTML="";$("expl").textContent="重解が0の場合は別扱い。根を0以外に設定してください。";return}v=Array.from({length:n},(_,i)=>(i+1)*x**i);w=Array.from({length:n},(_,i)=>x**i);$("expl").textContent="重解 α="+x+"。aₙ=nαⁿ⁻¹。橙は αⁿ⁻¹。"}$("viz").innerHTML=plot(v,w)};e.querySelectorAll("input,select").forEach(x=>x.oninput=draw);draw();extraExperiment(e,id)}
  else if(id==="probability-flow"){e.innerHTML='<h2>状態遷移と確率の変化</h2><div class="controls">'+slider("x","A→B（%）",0,100,30,5)+slider("y","B→A（%）",0,100,20,5)+slider("n","移動回数",0,20,8)+'</div><div id="viz"></div><div id="expl" class="note"></div><button id="sim" style="margin-top:10px">1000回の試行と比較</button><p id="simout" aria-live="polite"></p>';const draw=()=>{let x=val("x")/100,y=val("y")/100,n=val("n"),v=[1];for(let i=0;i<n;i++)v.push((1-x)*v[i]+y*(1-v[i]));$("viz").innerHTML='<svg class="chart" viewBox="0 0 610 145" role="img" aria-label="AとBの状態遷移"><defs><marker id="arr" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8Z" fill="#51676b"/></marker></defs><path d="M155 60 Q305 4 455 60" marker-end="url(#arr)" fill="none" stroke="#51676b" stroke-width="2"/><path d="M455 86 Q305 140 155 86" marker-end="url(#arr)" fill="none" stroke="#51676b" stroke-width="2"/><circle cx="115" cy="73" r="39" fill="#087d70"/><circle cx="495" cy="73" r="39" fill="#d69a35"/><text x="115" y="79" text-anchor="middle" fill="white" font-size="20">A</text><text x="495" y="79" text-anchor="middle" fill="white" font-size="20">B</text><text x="305" y="24" text-anchor="middle">'+Math.round(100*x)+'%</text><text x="305" y="134" text-anchor="middle">'+Math.round(100*y)+'%</text><text x="115" y="128" text-anchor="middle">残留 '+Math.round(100*(1-x))+'%</text><text x="495" y="128" text-anchor="middle">残留 '+Math.round(100*(1-y))+'%</text></svg>'+plot(v,v.map(p=>1-p));$("expl").textContent="p₀=1。pₙ₊₁="+(1-x).toFixed(2)+"pₙ+"+y.toFixed(2)+"(1−pₙ)。"+n+"回後のAの確率 "+(100*v[n]).toFixed(2)+"%。"+(x+y===0?"移動なし。":x+y===2?"交互に移動し、確率は収束しない。":"定常確率 A="+(100*y/(x+y)).toFixed(2)+"%。");$("simout").textContent="";return v[n]};e.querySelectorAll("input").forEach(x=>x.oninput=draw);$("sim").onclick=()=>{let x=val("x")/100,y=val("y")/100,n=val("n"),p=draw(),count=0;for(let j=0;j<1000;j++){let a=true;for(let i=0;i<n;i++){if(Math.random()<(a?x:y))a=!a}if(a)count++}$("simout").textContent="理論値 "+(p*100).toFixed(2)+"%／実験値 "+(count/10).toFixed(1)+"%（独立1000試行）"};draw();extraExperiment(e,id)}
  else{e.innerHTML='<h2>帰納法の論理を操作する</h2><p>P(1) と P(k)⇒P(k+1) の2条件を切り替える。</p><div class="controls"><label><input type="checkbox" id="base" checked>最初の場合を確認</label><label><input type="checkbox" id="link" checked>すべてのつながりを確認</label><button id="run" class="primary">次へ進む</button><button id="restart">リセット</button></div><div id="viz"></div><div id="expl" class="note"></div>';let step=0;const draw=()=>{let base=$("base").checked,link=$("link").checked;let n=base?Math.min(step+1,link?9:4):0;$("viz").innerHTML='<svg class="chart" viewBox="0 0 610 180" role="img" aria-label="帰納法の連鎖">'+Array.from({length:9},(_,i)=>'<g transform="translate('+(35+i*65)+' 135) rotate('+(i<n?55:0)+')"><rect x="-10" y="-85" width="20" height="85" rx="4" fill="'+(i<n?'#7753a6':'#aeb9b8')+'"/></g><text x="'+(35+i*65)+'" y="163" text-anchor="middle">'+(i+1)+'</text>').join("")+'</svg>';$("expl").textContent=!base?"最初の場合がないため、連鎖は始まらない。":!link?"途中の含意が保証されないため、全自然数の成立は結論できない。":n===9?"P(1) と任意のkでの含意から、全自然数について成立する。有限個のドミノは説明用の模型。":"確認済みの命題から次の命題を導く。"};$("run").onclick=()=>{step=Math.min(step+1,8);draw()};$("restart").onclick=()=>{step=0;draw()};e.querySelectorAll("input").forEach(x=>x.onchange=()=>{step=0;draw()});draw();extraExperiment(e,id)}
 }
 $("scope").innerHTML=bs.map((f,i)=>'<label><input type="checkbox" value="'+i+'" checked>'+f.name+'</label>').join("");$("level").onchange=()=>{level=Number($("level").value);if(mode==="combo"&&!$("quiz").hidden){reset();next()}};$("scope").onchange=()=>{if(mode==="combo"&&!$("quiz").hidden){reset();next()}};$("scopeAll").onclick=()=>{$("scope").querySelectorAll("input").forEach(x=>x.checked=true);reset();next()};$("scopeNone").onclick=()=>{$("scope").querySelectorAll("input").forEach(x=>x.checked=false);reset();next()};$("direct").onchange=()=>{if(q&&!locked&&$("choices").children.length)numericUI()};$("numericBox").onsubmit=e=>{e.preventDefault();if(!spec||locked)return;let fields=[...$("slotArea").querySelectorAll("input")],raw=fields.map(x=>x.value);let result=exactInput(raw,spec);if(!result.valid){$("inputError").textContent="すべての空欄に有効な数を入力してください。分母は0にできません。";return}$("submitted").textContent="あなたの解答："+raw.join(" ／ ");if(!practice){$("numericBox").hidden=true;$("choices").hidden=false;}answer(result.ok?q.answer:"__incorrect__",null)};$("next").onclick=next;$("hint").onclick=hint;$("closehint").onclick=()=>$("hintdialog").close();document.querySelectorAll("nav button").forEach(b=>b.onclick=()=>switchMode(b.dataset.mode));switchMode("practice");
})();
