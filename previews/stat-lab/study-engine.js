window.STAT_STUDY=(function engine(L){
const pick=a=>a[Math.floor(Math.random()*a.length)], ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1)), shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){let j=ri(0,i);[a[i],a[j]]=[a[j],a[i]]}return a}, f=(x,d=4)=>Number(x.toFixed(d)).toString(), d4=x=>x.toFixed(4), d2=x=>x.toFixed(2);
const area=z=>{const a=Math.abs(z),n=400,h=a/n;let s=1+Math.exp(-a*a/2);for(let i=1;i<n;i++)s+=(i%2?4:2)*Math.exp(-((i*h)**2)/2);return s*h/(3*Math.sqrt(2*Math.PI))};
const table=Array.from({length:350},(_,i)=>({z:i/100,p:d4(area(i/100))})), unique=table.filter(v=>v.z>=.2&&v.z<=2.5&&table.filter(w=>w.p===v.p).length===1);
const modes=["quick","standardize","table","inverse","method","error","graph","steps","exam"], labels={quick:"要点チェック",standardize:"標準化",table:"正規分布表・順引き",inverse:"正規分布表・逆引き",method:"解法選択",error:"誤答発見",graph:"グラフ判定",steps:"解答構築",exam:"共通テスト型大問"};
function q(mode,topic,stem,correct,wrong,why,hint,extra={}){
const opts=[correct,...wrong];if(opts.length!==4||new Set(opts).size!==4)throw Error(JSON.stringify({mode,stem,opts}));return {mode,topic,stem,correct,options:shuffle(opts),why,hint,...extra};
}
const number=(mode,topic,stem,a,b,why,hint,d=4,extra={})=>{let opts=[f(a,d),...b.map(x=>f(x,d))];for(let j=1;new Set(opts).size<4;j++)opts.push(f(a+j*(d===4?.013:1),d));let [c,...w]=[...new Set(opts)].slice(0,4);return q(mode,topic,stem,c,w,why,hint,extra)};
const M=s=>`<math>${s}</math>`,m=s=>`<mi>${s}</mi>`,o=s=>`<mo>${s}</mo>`,n=s=>`<mn>${s}</mn>`,r=s=>`<mrow>${s}</mrow>`,frac=(a,b)=>`<mfrac>${r(a)}${r(b)}</mfrac>`,root=a=>`<msqrt>${r(a)}</msqrt>`,pow=(a,b)=>`<msup>${r(a)}${r(b)}</msup>`,bar=`<mover accent="true"><mi>X</mi><mo>¯</mo></mover>`, hat=`<mover accent="true"><mi>p</mi><mo>^</mo></mover>`,sig=m("σ"),nn=m("n"), V=s=>`<mi>V</mi><mo>(</mo>${s}<mo>)</mo>`, E=s=>`<mi>E</mi><mo>(</mo>${s}<mo>)</mo>`,form=(id)=>L.items.find(x=>x.id===id).formula;
const quick=[
["varcalc","分散の計算公式はどれか。",form("varcalc"),[M(V(m("X"))+o("=")+pow(E(m("X")),n(2))),M(V(m("X"))+o("=")+E(pow(m("X"),n(2)))),M(V(m("X"))+o("=")+E(pow(m("X"),n(2)))+o("+")+pow(E(m("X")),n(2)))],"E{(X−m)²} を展開する。"],
["linV","分散の一次変換として正しい式はどれか。",form("linV"),["V(aX＋b)＝aV(X)＋b","V(aX＋b)＝a²V(X)＋b","V(aX＋b)＝|a|V(X)"],"偏差が a 倍になる。"],
["linE","期待値の一次変換として正しい式はどれか。",form("linE"),["E(aX＋b)＝a²E(X)＋b","E(aX＋b)＝aE(X)","E(aX＋b)＝E(X)＋b"],"各値に対して線形に変換する。"],
["sumV","独立な X、Y に対して V(X−Y) はどれか。","V(X)＋V(Y)",["V(X)−V(Y)","V(X)×V(Y)","{√V(X)−√V(Y)}²"],"差をとっても分散は加える。"],
["sumE","期待値の加法性 E(X＋Y)＝E(X)＋E(Y) に独立性は必要か。","必要ない（期待値が存在すればよい）",["独立でなければ必ず成立しない","分散が等しい場合に限る","正規分布の場合に限る"],"期待値は線形。"],
["binEV","X が B(n,p) に従うとき、分散はどれか。",M(nn+m("p")+o("(")+n(1)+o("−")+m("p")+o(")")),["np","np²","n²p(1−p)"],"0・1変数の分散を足す。"],
["binEV","X が B(n,p) に従うとき、期待値はどれか。","np",["n(1−p)","np(1−p)","p/n"],"成功回数の期待値。"],
["normal","N(m,σ²) の第2引数は何を表すか。","分散",["標準偏差","期待値","標準誤差（常に）"],"標準偏差の2乗。"],
["normal","連続型の正規分布で P(X＝a) はいくつか。","0",["密度曲線の高さ","0.5","1"],"幅0の区間の面積。"],
["standard","正規分布 N(m,σ²) の標準化はどれか。",M(frac(m("X")+o("−")+m("m"),sig)),[M(frac(m("X")+o("−")+m("m"),pow(sig,n(2)))),M(frac(m("X"),sig)),M(frac(sig,m("X")+o("−")+m("m")))],"中心を0、標準偏差を1にする。"],
["sample","独立な標本の標本平均の分散はどれか。",M(frac(pow(sig,n(2)),nn)),[M(frac(pow(sig,n(2)),root(nn))),M(frac(sig,nn)),M(frac(pow(sig,n(2)),pow(nn,n(2))))],"和の分散を n² で割る。"],
["se","独立な標本の標本平均の標準偏差はどれか。",M(frac(sig,root(nn))),[M(frac(sig,nn)),M(frac(pow(sig,n(2)),nn)),M(frac(pow(sig,n(2)),root(nn)))],"標本平均の分散の平方根。"],
["sample","独立な標本の標本平均の期待値はどれか。","m",["m/n","nm","m/√n"],"中心は母平均から変わらない。"],
["ciMean","母標準偏差が既知の場合の95%信頼区間の半幅はどれか。",M(n("1.96")+frac(sig,root(nn))),[M(n("1.96")+frac(sig,nn)),M(n("1.645")+frac(sig,root(nn))),M(n("1.96")+sig)],"中央95%の臨界値と標準誤差。"],
["ciMean","95%信頼区間の意味として適切なのはどれか。","反復抽出で区間が母数を含む割合が長期的に95%（近似の場合は約95%）",["母集団の値の95%が区間に入る","この固定区間に母数が入る確率が95%","標本平均が母平均に一致する確率が95%"],"母数は固定、区間は変動する。"],
["propdist","独立なベルヌーイ試行の標本比率の分散はどれか。",M(frac(m("p")+o("(")+n(1)+o("−")+m("p")+o(")"),nn)),["np(1−p)","p(1−p)","p/n"],"成功回数を n で割る。"],
["testMean","母平均検定で標準化に用いる分母はどれか。",M(frac(sig,root(nn))),[M(sig),M(frac(sig,nn)),M(frac(pow(sig,n(2)),nn))],"標本平均の標準偏差。"],
["testProp","母比率の検定の標準誤差を求める際、どの比率を使うか。","帰無仮説で仮定した母比率",["観測した標本比率","対立仮説の任意の比率","常に0.5"],"帰無仮説の下での分布を使う。"],
["critical","5%両側検定の棄却域はどれか（標準正規近似）。","|z|≧1.96",["|z|≧1.645","z≧1.96","|z|≦1.96"],"左右それぞれ2.5%を配分する。"],
["critical","帰無仮説を棄却できない場合の結論はどれか。","棄却するだけの統計的根拠がない",["帰無仮説が正しいと証明された","対立仮説が誤りと証明された","帰無仮説が真である確率は95%"],"証拠不足と証明を区別する。"],
["critical","左片側5%検定の棄却域はどれか（標準正規近似）。","z≦−1.645",["z≧1.645","|z|≧1.96","z≦1.645"],"左端5%の領域。"]
];
const methods=[
["ciMean","母標準偏差が既知の製品の重さについて、母平均がどの範囲にありそうかを95%信頼度で示したい。","母平均の区間推定",["母比率の区間推定","母平均の両側検定","二項分布の確率計算"]],
["ciProp","無作為に抽出した400人の賛成・反対から、地域全体の賛成率を区間で推定したい。","母比率の区間推定",["母平均の区間推定","母比率の右片側検定","標準化だけで完了"]],
["testMean","従来平均100gの製品が軽くなったかを調べたい。母標準偏差は既知。","母平均の左片側検定",["母平均の右片側検定","母平均の両側検定","母平均の区間推定"]],
["testProp","従来40%だった利用率が上昇したかを無作為標本で調べたい。","母比率の右片側検定",["母比率の左片側検定","母平均の右片側検定","母比率の区間推定"]],
["testMean","測定値の母平均が従来の値から変化したか（増減を問わず）調べたい。","母平均の両側検定",["母平均の左片側検定","母平均の右片側検定","母比率の両側検定"]],
["binP","同じ成功確率の試行を独立に10回行い、ちょうど3回成功する確率を求めたい。","二項分布",["標本平均の分布","母比率の区間推定","母平均の検定"]],
["standard","正規分布に従う1個の観測値が一定値以上になる確率を求めたい。","標準化して正規分布表を読む",["標本平均の標準誤差で割る","母平均の区間推定","母比率の検定"]],
["sampledist","同じ正規母集団から大きさ25の標本を抽出し、標本平均が一定値以上になる確率を求めたい。","標本平均の分布を用いる",["個々の観測値の分布をそのまま用いる","二項分布で成功回数を求める","母平均の信頼区間を求める"]]
];
const errors=[
["varcalc","E(X)＝3、E(X²)＝13 とする。<br>① V(X)＝E(X²)−{E(X)}²<br>② ＝13−3<br>③ ＝10","②",["①","③","誤りなし"],"②で平均の2乗を引いていない。正しくは13−9＝4。"],
["linV","V(X)＝4 とする。<br>① V(−2X＋5)＝(−2)²V(X)＋5<br>② ＝4×4＋5<br>③ ＝21","①",["②","③","誤りなし"],"定数5は分散に影響しない。正しくは16。"],
["sumV","独立な X、Y について V(X)＝9、V(Y)＝4。<br>① V(X−Y)＝V(X)−V(Y)<br>② ＝9−4<br>③ ＝5","①",["②","③","誤りなし"],"独立な変数の差の分散も和になる。正しくは13。"],
["se","母標準偏差12、標本の大きさ36。<br>① 標本平均の分散＝144/36<br>② 標本平均の標準偏差＝144/36<br>③ ＝4","②",["①","③","誤りなし"],"分散4の平方根を取り、標準偏差2。"],
["standard","X が N(60,100) に従う。X＝75 の標準化。<br>① 平均60、標準偏差10<br>② z＝(75−60)/10<br>③ z＝1.5","誤りなし",["①","②","③"],"平均と標準偏差を正しく用いている。"],
["testProp","H₀:p＝0.4、標本の大きさ400、標本比率0.45。<br>① 帰無仮説での標本比率の平均は0.4<br>② 帰無仮説での分散は0.45×0.55/400<br>③ その分散の平方根で標準化する","②",["①","③","誤りなし"],"帰無仮説の下での分散は0.4×0.6/400。"],
["critical","右片側5%検定で z＝1.2。<br>① 棄却域は z≧1.645<br>② 観測値は棄却域に入らない<br>③ 帰無仮説が正しいと証明された","③",["①","②","誤りなし"],"棄却できないだけであり、真であることの証明ではない。"]
];
const steps=[
["standard","正規分布の確率を求める正しい手順を選べ。","平均・標準偏差を確認 → 標準化 → 表の面積を読む",["表を読む → 分散で割る → 平均を引く","平均で割る → 標準偏差を引く → 表を読む","標準化 → 標準偏差を2乗 → 表を読む"],"まず分布を特定し、境界を標準化する。"],
["ciMean","母平均の95%信頼区間（母標準偏差既知）を求める手順はどれか。","標本平均・標準誤差 → 半幅1.96×標準誤差 → 区間の端点",["標本平均 → 1.645×母標準偏差 → 区間","母平均を確定 → 標準誤差 → 標本平均","標準偏差をnで割る → 半幅 → 区間"],"中心と半幅を別々に計算する。"],
["critical","仮説検定の手順として適切なのはどれか。","仮説・有意水準を設定 → 統計量を計算 → 棄却域と比較 → 結論",["結果を見て検定方向を選ぶ → 仮説を設定 → 結論","帰無仮説を棄却 → 統計量を計算 → 有意水準を設定","統計量が正なら棄却 → 仮説を設定 → 結論"],"判断規則は観測結果を見る前に定める。"]
];
function graph(l,u){
const a=-4,b=4,X=x=>24+(x+4)*31.5,Y=x=>96-75*Math.exp(-x*x/2),path=(lo,hi)=>Array.from({length:101},(_,i)=>{let x=lo+(hi-lo)*i/100;return (i?"L":"M")+X(x).toFixed(2)+" "+Y(x).toFixed(2)}).join(" "),regions=Array.isArray(l)?l:[[l,u]],bounds=[...new Set(regions.flat().filter(x=>x>-4&&x<4))],fmt=x=>String(x).replace("-","−");
const marks=[...new Set([0,...bounds])].sort((a,b)=>a-b);
return '<svg viewBox="0 0 300 128" role="img" aria-label="'+regions.map(([a,b])=>(a===-4?"左端":fmt(a))+" から "+(b===4?"右端":fmt(b))).join(" と ")+'" class="miniGraph">'+regions.map(([lo,hi])=>'<path d="M'+X(lo)+' 96 '+path(lo,hi).replace("M","L")+' L'+X(hi)+' 96Z" fill="#4ba9a9" opacity=".64"/>').join("")+'<path d="'+path(a,b)+'" stroke="#087c78" stroke-width="3.1" fill="none"/><path d="M14 96H285" stroke="#30465d" stroke-width="1.8"/>'+marks.map(x=>'<path d="M'+X(x)+' '+Y(x)+'V96" stroke="'+(x===0?"#8193a7":"#315d9b")+'" stroke-dasharray="3 3"/><text class="stat-math-label" x="'+X(x)+'" y="113" text-anchor="middle" font-size="13" font-weight="700" fill="#182f46">'+fmt(x)+'</text>').join("")+'<text class="stat-math-label" x="285" y="113" text-anchor="end" font-size="13" font-weight="700">z</text></svg>';
}
function make(mode,filter){
if(mode==="quick"){
let pool=quick.filter(a=>!filter||a[0]===filter);
if((!filter&&Math.random()<.30)||!pool.length){
let terms=L.terms.filter(a=>!filter||a[3]===filter);if(!terms.length){let it=L.items.find(x=>x.id===filter);if(it){let wrong=shuffle(L.items.filter(x=>x.id!==it.id)).slice(0,3).map(x=>x.formula);return q(mode,it.id,it.name+" の公式として正しいものはどれか。",it.formula,wrong,it.steps.at(-1),it.conditions)}terms=L.terms}
let a=pick(terms),it=L.items.find(x=>x.id===a[3]),others=shuffle(L.terms.filter(t=>t[0]!==a[0]&&t[3]===a[3])).concat(shuffle(L.terms.filter(t=>t[3]!==a[3]))).slice(0,3);return q(mode,it.id,"次の定義に対応する用語はどれか。<br>"+a[1],a[0],others.map(t=>t[0]),a[0]+"："+a[2],"定義中の対象と役割を確認。")
}
let a=pick(pool),it=L.items.find(x=>x.id===a[0]);return q(mode,it.id,a[1],a[2],a[3],it.caution+" "+it.steps.at(-1),a[4])
}
if(mode==="method"||mode==="error"||mode==="steps"){let arr=mode==="method"?methods:mode==="error"?errors:steps,a=pick(arr.some(x=>x[0]===filter)?arr.filter(x=>x[0]===filter):arr);return q(mode,a[0],(mode==="error"?"最初の誤りがある行を選べ。<br>":"")+a[1],a[2],a[3],a[4]||L.items.find(x=>x.id===a[0]).name+"を用いる。","条件と求める量を確認。")}
if(mode==="standardize"){let mu=ri(20,100),s=pick([2,4,6,8,10,12]),z=pick([-2,-1.5,-1,-.5,.5,1,1.5,2]),x=mu+s*z,k=ri(0,3),head=`X は N(${mu}, ${s*s}) に従う。`;
if(k===0)return number(mode,"standard",head+` X＝${x} を標準化した値を求めよ。`,z,[-z,z/s,z*s],`z＝${M(frac(n(x)+o("−")+n(mu),n(s)))}＝${z}。`,"分散の平方根が標準偏差。");
if(k===1)return number(mode,"standard",head+` Z＝${z} に対応する X の値を求めよ。`,x,[mu+z,mu+s*s*z,mu-s*z],`X＝m＋σZ＝${mu}＋${s}×(${z})＝${x}。`,"標準化の逆変換。");
let lo=mu-s,hi=mu+2*s;
if(k===2)return q(mode,"standard",head+` ${lo}≦X≦${hi} を標準化するとどの範囲か。`,"−1≦Z≦2",["1≦Z≦2","−2≦Z≦1","−1≦Z≦1"],"両端から平均を引き標準偏差で割る。","両方の境界を変換する。");
return q(mode,"standard",head+` P(X≦${x}) を標準化して表すとどれか。`,`P(Z≦${z})`,[`P(Z≧${z})`,`P(Z≦${-z})`,`P(Z≦${z/s})`],"標準偏差は正なので不等号の向きは変わらない。","標準化の分母は正。");
}
if(mode==="table"||mode==="inverse"){
if(mode==="inverse"&&Math.random()<.18){let k=ri(0,2);if(k===0)return q(mode,"critical","右側確率が0.05となる正の臨界値を、1.64と1.65の間の値として小数第3位まで近似したものはどれか。","1.645",["1.640","1.650","1.960"],"表の面積は0.45。1.64では0.4495、1.65では0.4505。線形補間すると1.645。","右側5%なら0からzまでの面積は0.45。",{table:true});if(k===1)return q(mode,"critical","中央95%に対応する正の臨界値を、表の丸め値から0.01刻みで求めよ。","1.96",["1.64","1.65","2.58"],"左右に0.025ずつ。0からzまでの面積0.4750に対応するzは1.96。","中央の確率を2等分。",{table:true});return q(mode,"critical","中央90%に対応する正の臨界値を、1.64と1.65の間で線形補間して求めよ。","1.645",["1.640","1.650","1.960"],"中央90%の半分は0.45。表の0.4495と0.4505の中間なので1.645。","中央の確率を半分にする。",{table:true})}
if(mode==="table"&&Math.random()<.22){let i=ri(20,120),j=i+ri(15,85),a=+table[i].p,b=+table[j].p,z1=table[i].z,z2=table[j].z,opp=Math.random()<.5,ans=opp?a+b:b-a,stem=opp?`P(−${d2(z1)}≦Z≦${d2(z2)})`:`P(${d2(z1)}≦Z≦${d2(z2)})`;let vals=[d4(ans),d4(a),d4(b),d4(a+b),d4(b-a),d4(.5-b)];for(let k=1;new Set(vals).size<4;k++)vals.push(d4(ans+k*.001));return q(mode,"standard",`表の丸め値を用いて ${stem} を小数第4位まで求めよ。`,d4(ans),[...new Set(vals)].slice(1,4),`表の面積は ${d4(a)} と ${d4(b)}。${opp?"平均をまたぐので足す":"同じ側なので差を取る"}と ${d4(ans)}。`,"区間が0をまたぐかを確認。",{table:true})}
let a=pick(unique),z=a.z,h=+a.p,side=pick(["center","right","leftneg","both","leftpos"]),value=side==="center"?h:side==="both"?2*h:side==="leftpos"?.5+h:.5-h, expr=side==="center"?`P(0≦Z≦${d2(z)})`:side==="right"?`P(Z≧${d2(z)})`:side==="leftneg"?`P(Z≦−${d2(z)})`:side==="both"?`P(−${d2(z)}≦Z≦${d2(z)})`:`P(Z≦${d2(z)})`, explain=side==="center"?"そのまま読む。":side==="both"?"表の値を2倍する。":side==="leftpos"?"0.5に表の値を加える。":"0.5から表の値を引く。";
if(mode==="table"){
let correct=d4(value),opts=[correct,d4(h),d4(.5-h),d4(.5+h),d4(2*h),d4(1-2*h)].filter(x=>+x>=0&&+x<=1);for(let k=1;new Set(opts).size<4;k++)opts.push(d4(Math.min(.9999,value+k*.001)));return q(mode,"standard",`標準正規分布表を使って ${expr} を小数第4位まで求めよ。表の丸め値で計算する。`,correct,[...new Set(opts)].slice(1,4),`表で z＝${d2(z)} の値は ${a.p}。${explain} 答え ${correct}。`,"表は0から正のzまでの面積。",{table:true});
}
let variable=side==="center"?"P(0≦Z≦z)":side==="right"?"P(Z≧z)":side==="leftneg"?"P(Z≦z)":side==="both"?"P(−z≦Z≦z)":"P(Z≦z)",zz=side==="leftneg"?-z:z;return q(mode,"standard",`表の丸め値を用いたとき ${variable}＝${d4(value)}。${side==="leftneg"?"z＜0":"z＞0"} を満たす表の値（0.01刻み）を求めよ。`,d2(zz),[d2(-zz),d2(zz+(zz>0?.01:-.01)),d2(zz+(zz>0?.1:-.1))],`必要な表の面積は ${a.p}。対応する正の値は ${d2(z)}。求める z＝${d2(zz)}。`,"まず求める確率を0から正のzまでの面積に変換。",{table:true});
}
if(mode==="graph"){
let k=ri(0,3),opts=[graph(1,4),graph(-4,-1),graph(-1,1),graph([[-4,-1],[1,4]])],stems=["P(Z≧1)","P(Z≦−1)","P(−1≦Z≦1)","P(|Z|≧1)"];return q(mode,"normal",`${stems[k]} を表す色付きの領域はどれか。`,opts[k],opts.filter((_,i)=>i!==k),"正規分布の確率は、指定された範囲の密度曲線の下の面積。","不等号の向きと境界値を確認。");
}
throw Error("unknown mode "+mode);
}
function exam(){if(Math.random()<.5)return estimationExam();
let mu=pick([80,100,120]),s=pick([8,12,16]),n0=16,se=s/4,z=pick([-2,-1,1,2]),x=mu+z*se,side=pick(["left","both"]),reject=side==="left"?z<=-1.645:Math.abs(z)>=1.96,context=`<strong>製造ラインの品質調査（架空データ）</strong><br>従来の製品の母平均は ${mu}g、母標準偏差は ${s}g。正規分布に従うと仮定し、独立に無作為抽出した ${n0} 個の標本平均は ${x}g だった。調査員は母平均が${side==="left"?"低下した":"変化した"}かを有意水準5%で検討する。臨界値は左片側−1.645、両側±1.96。`;
const qs=[
q("exam","sampledist","帰無仮説の下で標本平均の分布はどれか。",`N(${mu}, ${se*se})`,[`N(${mu}, ${s*s})`,`N(${mu}, ${se})`,`N(${x}, ${se*se})`].map((v,i)=>v===`N(${mu}, ${se*se})`?`N(${mu+1}, ${se*se})`:v),"帰無仮説の平均を用い、分散をnで割る。","第2引数は分散。"),
q("exam","critical","対立仮説はどれか。",`m${side==="left"?"＜":"≠"}${mu}`,[`m${side==="left"?"≠":"＜"}${mu}`,`m＞${mu}`,`m＝${mu}`],"低下なら左片側、変化なら両側。","調査目的に対応する方向。"),
number("exam","testMean","標準化した検定統計量 z を求めよ。",z,[-z,z/4,z*4],`z＝(${x}−${mu})/${se}＝${z}。`,"標本平均の標準偏差を使う。"),
q("exam","critical","今回の棄却域を表す図を選べ。",side==="left"?graph(-4,-1.645):graph([[-4,-1.96],[1.96,4]]),[side==="left"?graph([[-4,-1.96],[1.96,4]]):graph(-4,-1.645),graph(1.645,4),graph(-1.96,1.96)],"対立仮説に対応する端の合計5%を用いる。","片側と両側を区別。"),
q("exam","critical","検定の結論として適切なものはどれか。",reject?"帰無仮説を棄却する":"帰無仮説を棄却できない",[reject?"帰無仮説を棄却できない":"帰無仮説を棄却する","帰無仮説が真だと証明された","母平均が変化する確率は95%"],`z＝${z} は棄却域に${reject?"入る":"入らない"}。`,"観測値と臨界値を比較。"),
q("exam","se","母標準偏差を変えずに標本の大きさを64にすると、標本平均の標準偏差はどうなるか。","半分になる",["4分の1になる","2倍になる","変化しない"],"標本の大きさ4倍で平方根は2倍。","標準誤差は標本の大きさの平方根に反比例。")
];return qs.map((v,i)=>({...v,stem:context+`<div class="caseNumber">設問 ${i+1} / ${qs.length}</div>`+v.stem}));
}
function estimationExam(){
let n0=pick([100,400,900]),k=Math.sqrt(n0),p=pick([.3,.4,.5,.6,.7]),c=Math.round(n0*p),se=Math.sqrt(p*(1-p)/n0),h=1.96*se,pct=d4(p);
let context=`<strong>地域の利用状況調査（架空データ）</strong><br>自治体は公共施設の利用率を推定するため、次の方法を検討した。A：利用希望者から募集。B：全対象者から独立に無作為抽出。Bで${n0}人を調査した結果、${c}人が利用していた。95%信頼区間には1.96を用い、途中で丸めないものとする。`;
let interval=w=>`${(p-w).toFixed(3)} ≦ p ≦ ${(p+w).toFixed(3)}`;
let qs=[
q("exam","propdist","母比率の推定に適切な方法はどれか。","B：無作為抽出で選択の偏りを抑える",["A：募集人数が多ければ偏りがなくなる","A：希望者だけで全体を代表できる","B：無作為なら標本誤差が0になる"],"無作為抽出は選択の偏りを抑えるが、標本誤差は残る。","人数と抽出方法は別。"),
number("exam","propdist","標本比率を求めよ。",p,[1-p,p/2,p/4],`${c}÷${n0}＝${p}。`,"該当数を標本の大きさで割る。"),
number("exam","ciProp","標本比率の標準誤差の推定値を小数第4位まで求めよ。",se,[p*(1-p)/n0,Math.sqrt(p*(1-p)),se/2],`√{${p}×${f(1-p)}/${n0}} ≒ ${d4(se)}。`,"標本比率で未知の母比率を置き換える。"),
q("exam","ciProp","母比率の95%信頼区間を求めよ。端点は小数第3位まで。",interval(h),[interval(h/2),interval(2*h),interval(h/4)],`標本比率 ${p} ± 1.96×標準誤差。`,"中心と半幅を分ける。"),
q("exam","ciMean","95%信頼区間の意味として適切なのはどれか。","同じ手続きで反復抽出すると、区間が母比率を含む割合は長期的に約95%",["標本の95%がこの区間に含まれる","母比率がこの固定区間に入る確率が95%","調査の回答者の95%が母集団を代表する"],"母比率は固定、区間は標本に依存して変動する。","何が確率的に変動するか。"),
q("exam","ciProp","標本比率が同じで標本の大きさが4倍になった場合、区間の幅はどうなるか。","1/2倍",["1/4倍","2倍","変わらない"],"標準誤差は標本の大きさの平方根に反比例。","平方根に注目。")
];return qs.map((v,i)=>({...v,stem:context+`<div class="caseNumber">設問 ${i+1} / ${qs.length}</div>`+v.stem}));
}
return {make,exam,table,area,labels,modes,quick,methods,errors,steps,graph}
})(window.STAT_REFERENCE);
