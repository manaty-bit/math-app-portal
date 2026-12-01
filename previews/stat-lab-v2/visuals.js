window.STAT_VISUALS=(function visualLibrary(){
const ink="#182f46",muted="#40566a",green="#087c78",blue="#315d9b",orange="#ac641a",red="#b13e52",grid="#b8c8d6";
const txt=(x,y,s,c=ink,size=13,anchor="middle")=>`<text class="${/^[A-Za-z0-9α-ωΑ-Ω₀-₉⁰-⁹.＋+−%≦≧＝=()\s]+$/u.test(String(s))?"stat-math-label":""}" x="${x}" y="${y}" fill="${c}" font-size="${size}" font-weight="700" text-anchor="${anchor}">${s}</text>`,line=(x,y,X,Y,c=grid,d="")=>`<line x1="${x}" y1="${y}" x2="${X}" y2="${Y}" stroke="${c}" stroke-width="2.1" ${d?'stroke-dasharray="'+d+'"':""}/>`,rect=(x,y,w,h,c=green)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${c}"/>`,circle=(x,y,c=green,r=4)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`,svg=(name,s,w=480,h=170)=>`<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${name}" class="statFigure" xmlns="http://www.w3.org/2000/svg">${s}</svg>`,fig=(title,body,caption)=>`<figure class="learningFigure"><figcaption><b>${title}</b></figcaption>${body}<p>${caption}</p></figure>`;
const curve=(X,Y,m,s,lo,hi)=>Array.from({length:121},(_,i)=>{let x=lo+(hi-lo)*i/120;return (i?"L":"M")+X(x).toFixed(2)+" "+Y(Math.exp(-.5*((x-m)/s)**2)/s).toFixed(2)}).join(" ");
function normal(kind="normal"){
let X=x=>40+(x+4)*50,Y=y=>120-70*y,path=curve(X,Y,0,1,-4,4),lo=kind==="tail"?1.96:-1.5,hi=kind==="tail"?4:1.5;
let shape=kind==="tail"?[[ -4,-1.96],[1.96,4]]:[[lo,hi]];
return fig(kind==="tail"?"両側5%検定の棄却域":"確率は曲線の下の面積",svg("標準正規分布の密度曲線と色付き領域",line(25,120,452,120,ink)+line(X(0),15,X(0),120,muted,"4 3")+shape.map(([a,b])=>`<path d="M${X(a)} 120 ${curve(X,Y,0,1,a,b).replace("M","L")} L${X(b)} 120Z" fill="${kind==="tail"?red:green}" opacity=".33"/>`).join("")+`<path d="${path}" stroke="${green}" stroke-width="3.5" fill="none"/>`+txt(X(0),139,"0")+[lo,...(kind==="tail"?[-1.96]:[hi])].map(a=>line(X(a),120,X(a),Y(Math.exp(-a*a/2)),muted,"3 3")+txt(X(a),139,String(a).replace("-","−"))).join("")+txt(450,138,"z")+ (kind==="tail"?txt(65,94,"2.5%",red)+txt(415,94,"2.5%",red):txt(240,98,"面積＝確率",green))),kind==="tail"?"左右の端に2.5%ずつ。境界は約 ±1.96。":"例えば中央の −1.5≦Z≦1.5 の面積。高さそのものは確率ではありません。");
}
function bars(type){
let vals=type==="bin"?[1,4,6,4,1].map(x=>x/16):[.25,.5,.25],xv=type==="bin"?[0,1,2,3,4]:[1,2,3],X=i=>96+i*(type==="bin"?72:144),Y=p=>130-p*185;
let body=line(53,130,435,130,ink)+line(53,30,53,130,ink)+txt(20,24,"P",muted)+txt(445,149,"x",muted);
for(let i=0;i<vals.length;i++)body+=rect(X(i)-18,Y(vals[i]),36,130-Y(vals[i]),green)+txt(X(i),Y(vals[i])-7,String(vals[i]))+txt(X(i),148,String(xv[i]));
return fig(type==="bin"?"成功回数の分布 B(4, 0.5)":"値と確率の対応",svg("離散型確率分布の棒グラフ",body),type==="bin"?"4回の独立試行。中央の2回成功が最も起こりやすい。":"例：X＝1,2,3 の確率が 0.25,0.50,0.25。棒の高さは確率で、総和は1。");
}
function spread(type){
let X=x=>50+x*38,body="";
for(let i=0;i<2;i++){
let y= i?116:53,vs=i?[1,5,9]:[4,5,6];body+=line(35,y,435,y,ink)+line(X(5),y-34,X(5),y+4,muted,"3 3")+vs.map(x=>circle(X(x),y-9,i?orange:green,6)).join("")+txt(16,y-9,i?"B":"A")+txt(442,y-11,i?"V＝8":"V＝0.5",i?orange:green,12);
}
body+=Array.from({length:9},(_,i)=>txt(X(i+1),143,String(i+1),muted,11)).join("")+txt(X(5),16,"平均5");
return fig("平均が同じでも、分散は異なる",svg("確率が0.25、0.5、0.25の2つの分布の比較",body),"両方とも中央の確率0.5、両端の確率0.25。Aの分散0.5、Bの分散8。");
}
function transform(){
let body="";const xs=[1,2,3],ys=[5,7,9],X=x=>45+x*39;
for(let i=0;i<2;i++){let y=i?122:56;body+=line(38,y,450,y,ink)+txt(20,y-18,i?"Y":"X");for(let v=0;v<=10;v++)body+=txt(X(v),y+15,String(v),muted,10);for(let x of (i?ys:xs))body+=circle(X(x),y-9,i?blue:green,5)}
for(let i=0;i<3;i++)body+=line(X(xs[i]),60,X(ys[i]),109,muted,"3 4");
return fig("一次変換で分布の位置と幅が変わる",svg("Xの値1,2,3をY=2X+3の値5,7,9に変換",body),"Y＝2X＋3。平均との差は2倍、分散は4倍。定数3は位置だけを変える。");
}
function standard(){
let X=x=>60+x*60,body=line(42,54,443,54,ink)+line(42,119,443,119,ink);
for(let i=0;i<7;i++){body+=line(X(i),49,X(i),59,muted)+txt(X(i),43,String(30+i*10),muted)+line(X(i),114,X(i),124,muted)+txt(X(i),139,String(i-3).replace("-","−"),muted)}
body+=line(X(3),19,X(3),125,muted,"4 3")+line(X(4.5),19,X(4.5),125,green,"4 3")+circle(X(4.5),54,green,5)+circle(X(4.5),119,green,5)+txt(X(4.5),18,"X＝75",green)+txt(X(4.5),155,"Z＝1.5",green)+txt(17,57,"X",ink)+txt(17,123,"Z",ink);
return fig("同じ位置を、異なる尺度で表す",svg("平均60標準偏差10の軸と標準正規分布の軸の対応",body),"N(60,100) の75は、平均から標準偏差1.5個分右。標準化すると1.5。");
}
function sample(){
let X=x=>40+(x+5)*40,Y=y=>130-y*38,body=line(35,130,445,130,ink)+line(X(0),10,X(0),130,muted,"4 3");
for(let [s,c,d] of [[2,blue,"9 5"],[1,green,""],[.5,orange,"3 4"]])body+=`<path d="${curve(X,Y,0,s,-5,5)}" stroke="${c}" stroke-width="3.3" ${d?`stroke-dasharray="${d}"`:""} fill="none"/>`;
body+=txt(X(0),148,"母平均 m")+line(55,14,78,14,blue,"9 5")+txt(115,18,"n＝1",blue)+line(195,14,218,14,green)+txt(255,18,"n＝4",green)+line(330,14,353,14,orange,"3 4")+txt(395,18,"n＝16",orange);
return fig("標本の大きさと標本平均のばらつき",svg("正規母集団の標本平均の密度曲線を同一尺度で比較",body),"母標準偏差2の正規母集団。標本平均の標準偏差は順に2、1、0.5。面積はすべて同じ。");
}
function intervals(){
let X=x=>240+x*31,body=line(X(0),20,X(0),142,muted,"4 3")+txt(X(0),15,"真の母数",ink);
let arr=[[-3,1],[-1.8,2.2],[-.6,3.4],[-2.7,1.3],[.5,4.5],[-3.5,.5]];
arr.forEach(([a,b],i)=>{let y=35+i*19,c=a<=0&&b>=0?green:red;body+=line(X(a),y,X(b),y,c,a<=0&&b>=0?"":"6 4")+line(X(a),y-4,X(a),y+4,c)+line(X(b),y-4,X(b),y+4,c)+circle(X((a+b)/2),y,c,3)+txt(440,y+4,a<=0&&b>=0?"含む":"含まない",c,11)});
return fig("区間が変わる。母数は動かない。",svg("母数を含む区間と含まない区間の模式図",body),"6回分の模式図。95%信頼区間は反復したときの被覆率が約95%になる手続きです。この図の割合は説明用。");
}
function sampleFlow(){
let body="";
for(let j=0;j<4;j++)for(let i=0;i<8;i++)body+=circle(30+i*20,42+j*19,(i+j)%3===0?blue:"#b4c2d1",5);
body+=txt(100,17,"母集団")+txt(245,17,"1つの標本")+txt(395,17,"標本平均")+line(185,68,210,68,muted)+txt(200,61,"→",muted,18)+line(305,68,345,68,muted)+txt(325,61,"→",muted,18);
[42,55,48,61,44].forEach((v,i)=>{body+=rect(230+(i%2)*38,35+Math.floor(i/2)*27,32,23,"#e4edf6")+txt(246+(i%2)*38,51+Math.floor(i/2)*27,String(v))});
body+=rect(367,47,62,42,"#d8eeee")+txt(398,74,"50",green,22)+txt(100,136,"全体から抽出")+txt(250,136,"n＝5")+txt(398,136,"平均を1個記録");
return fig("母集団 → 標本 → 標本平均",svg("母集団から5つの値を抽出し平均50を得る",body),"この抽出を反復すると、標本平均の分布が得られます。");
}
function approximation(){
let X=x=>40+(x+5)*40,Y=y=>130-y*42,body=line(35,130,445,130,ink);
let p=1;for(let i=0;i<=20;i++){if(i===0)p=2**-20;else p*= (21-i)/i;let z=(i-10)/Math.sqrt(5),v=p*Math.sqrt(5);if(z>=-5&&z<=5)body+=rect(X(z)-7,130-v*210,14,v*210,blue)}
body+=`<path d="${curve(X,y=>130-y*210/Math.sqrt(2*Math.PI),0,1,-5,5)}" stroke="${orange}" stroke-width="3.2" fill="none"/>`+txt(100,19,"二項分布",blue)+txt(360,19,"正規分布",orange)+[-4,-2,0,2,4].map(x=>txt(X(x),147,String(x),muted,11)).join("");
return fig("二項分布と正規分布の比較",svg("標準化したB(20,0.5)と正規分布の密度曲線",body),"例：B(20,0.5) を標準化した形。棒は確率を標準化後の刻み幅で割った高さ。近似は厳密な一致ではありません。");
}
function get(id){
if(["prob","expect"].includes(id))return bars("dist");
if(["vardef","varcalc"].includes(id))return spread();
if(["linE","linV"].includes(id))return transform();
if(["binP","binEV"].includes(id))return bars("bin");
if(id==="normal")return normal();
if(id==="standard")return standard();
if(id==="approx")return approximation();
if(["sample","se","sampledist"].includes(id))return sample();
if(id==="propdist")return bars("bin").replace("成功回数の分布 B(4, 0.5)","標本比率は成功回数を標本の大きさで割った値").replace("4回の独立試行。中央の2回成功が最も起こりやすい。","4回の独立試行で成功回数を4で割ると、標本比率は0、0.25、0.5、0.75、1になる。各確率は棒グラフと同じ。");
if(["ciMean","ciProp"].includes(id))return intervals();
if(["critical","testMean","testProp"].includes(id))return normal("tail");
return "";
}
function term(name,id){return ["母集団","標本","無作為抽出","標本の大きさ","標本平均"].includes(name)?sampleFlow():get(id)}
return {get,term,sampleFlow,normal,standard}
})();
