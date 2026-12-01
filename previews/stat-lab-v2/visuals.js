window.STAT_VISUALS=(function visualLibrary(){
const ink="#182f46",muted="#40566a",green="#087c78",blue="#315d9b",orange="#ac641a",red="#b13e52",grid="#b8c8d6";
const txt=(x,y,s,c=ink,size=13,anchor="middle")=>`<text class="${/^[A-Za-z0-9α-ωΑ-Ω₀-₉⁰-⁹.＋+−%≦≧＝=()\s]+$/u.test(String(s))?"stat-math-label":""}" x="${x}" y="${y}" fill="${c}" font-size="${size}" font-weight="700" text-anchor="${anchor}">${s}</text>`,line=(x,y,X,Y,c=grid,d="")=>`<line x1="${x}" y1="${y}" x2="${X}" y2="${Y}" stroke="${c}" stroke-width="2.1" ${d?'stroke-dasharray="'+d+'"':""}/>`,rect=(x,y,w,h,c=green)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${c}"/>`,circle=(x,y,c=green,r=4)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`,svg=(name,s,w=480,h=170)=>`<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${name}" class="statFigure" xmlns="http://www.w3.org/2000/svg">${s}</svg>`,fig=(title,body,caption)=>`<figure class="learningFigure"><figcaption><b>${title}</b></figcaption>${body}<p>${caption}</p></figure>`;
const curve=(X,Y,m,s,lo,hi)=>Array.from({length:121},(_,i)=>{let x=lo+(hi-lo)*i/120;return (i?"L":"M")+X(x).toFixed(2)+" "+Y(Math.exp(-.5*((x-m)/s)**2)/s).toFixed(2)}).join(" ");
function normal(kind="normal"){
let X=x=>40+(x+4)*50,Y=y=>120-70*y,path=curve(X,Y,0,1,-4,4),lo=kind==="tail"?1.96:-1.5,hi=kind==="tail"?4:1.5;
let shape=kind==="tail"?[[ -4,-1.96],[1.96,4]]:[[lo,hi]];
return fig(kind==="tail"?"両側5%検定の棄却域":"確率は曲線の下の面積",svg("標準正規分布の密度曲線と色付き領域",line(25,120,452,120,ink)+line(X(0),15,X(0),120,muted,"4 3")+shape.map(([a,b])=>`<path d="M${X(a)} 120 ${curve(X,Y,0,1,a,b).replace("M","L")} L${X(b)} 120Z" fill="${kind==="tail"?red:green}" opacity=".33"/>`).join("")+`<path d="${path}" stroke="${green}" stroke-width="3.5" fill="none"/>`+txt(X(0),139,"0")+[lo,...(kind==="tail"?[-1.96]:[hi])].map(a=>line(X(a),120,X(a),Y(Math.exp(-a*a/2)),muted,"3 3")+txt(X(a),139,String(a).replace("-","−"))).join("")+txt(450,138,"z")+ (kind==="tail"?txt(65,94,"2.5%",red)+txt(415,94,"2.5%",red):txt(240,98,"面積＝確率",green))),kind==="tail"?"左右の端に2.5%ずつ。境界は約 ±1.96。":"例えば中央の −1.5≦Z≦1.5 の面積。高さそのものは確率ではありません。");
}
function distributionTable(values,probs,label="X",rows=[]){
const cell=v=>typeof v==="string"&&/^\d+\/\d+$/.test(v)?'<math><mfrac><mn>'+v.split("/")[0]+'</mn><mn>'+v.split("/")[1]+'</mn></mfrac></math>':String(v);
const row=(head,vals,total)=>'<tr><th scope="row">'+head+'</th>'+vals.map(v=>'<td>'+cell(v)+'</td>').join("")+'<td class="probTotal">'+cell(total)+'</td></tr>';
return '<div class="probTableWrap"><table class="probTable" aria-label="確率分布表"><tbody>'+row('<math><mi>'+label+'</mi></math>',values,"計")+row('<math><mi>P</mi></math>',probs,1)+rows.map(([h,v,t])=>row(h,v,t)).join("")+'</tbody></table></div>';
}
function distFigure(title,values,probs,caption,rows=[],label="X"){return fig(title,distributionTable(values,probs,label,rows),caption)}
function bars(type){
if(type==="bin")return distFigure("二項分布の確率分布表 B(4, 1/2)",[0,1,2,3,4],["1/16","1/4","3/8","1/4","1/16"],"公平な硬貨4枚の表の枚数。各確率の計は1。");
return distFigure("確率分布表",[1,2,3],["1/4","1/2","1/4"],"上段に確率変数のとる値、下段にそれぞれの値をとる確率。計は1。");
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
if(id==="prob")return bars("dist");
if(id==="expect")return distFigure("期待値の計算",[1,2,3],["1/4","1/2","1/4"],"各値と確率の積を足すと、期待値は2。",[["値×確率",["1/4","1","3/4"],2]]);
if(["vardef","varcalc"].includes(id))return spread();
if(["linE","linV"].includes(id))return transform();
if(["binP","binEV"].includes(id))return bars("bin");
if(id==="normal")return normal();
if(id==="standard")return standard();
if(id==="approx")return approximation();
if(["sample","se","sampledist"].includes(id))return sample();
if(id==="propdist")return distFigure("標本比率の確率分布表",[0,"1/4","1/2","3/4",1],["1/16","1/4","3/8","1/4","1/16"],"成功確率1/2の独立な4回の試行。成功回数を4で割った値を標本比率とする。",[],"p̂");
if(["ciMean","ciProp"].includes(id))return intervals();
if(["critical","testMean","testProp"].includes(id))return normal("tail");
return "";
}
// Glossary figures are keyed by the concept, never by its related formula.
function term(name,id){
const t=(x,y,v,c=ink,size=14)=>txt(x,y,v,c,size), box=(x,y,w,h,label,c="#e4edf6")=>rect(x,y,w,h,c)+t(x+w/2,y+h/2+5,label), arr=(x,y,x2,y2)=>line(x,y,x2,y2,muted)+t((x+x2)/2,(y+y2)/2-6,"→",muted,18);
const card=(title,body,caption,h=170)=>fig(title,svg(title,body,480,h),caption);
const dots=(x,y,n,c=green,cols=5)=>Array.from({length:n},(_,i)=>circle(x+(i%cols)*23,y+Math.floor(i/cols)*23,c,7)).join("");
const axis=(lo,hi,labels)=>line(lo,120,hi,120,ink)+labels.map(([x,v])=>line(x,116,x,125,muted)+t(x,145,v)).join("");
const normalArea=(title,a,b,caption,marker=null)=>{
const X=x=>40+50*(x+4),Y=y=>120-80*y;
let body=line(25,120,455,120,ink)+line(X(0),28,X(0),120,muted,"4 3");
for(let [l,u] of [[a,b]])body+='<path d="M'+X(l)+' 120 '+curve(X,Y,0,1,l,u).replace("M","L")+' L'+X(u)+' 120Z" fill="'+green+'" opacity=".28"/>';
body+='<path d="'+curve(X,Y,0,1,-4,4)+'" fill="none" stroke="'+blue+'" stroke-width="3"/>';
let marks=[...new Set([0,a,b].filter(x=>x>-4&&x<4))];if(marker!==null&&!marks.includes(marker))marks.push(marker);
for(let x of marks)body+=line(X(x),120,X(x),Y(Math.exp(-x*x/2)),x===marker?orange:muted,"4 3")+t(X(x),141,String(x).replace("-","−"),x===marker?orange:ink,12);
if(marker!==null)body+=t(X(marker),20,"観測値",orange,12);
return card(title,body,caption);
};
switch(name){
case "確率変数":return card("試行結果を数値に対応させる",[1,2,3,4,5,6].map((v,i)=>{let x=20+i*74;return box(x,22,58,36,"出目 "+v)+line(x+29,60,x+29,91,muted)+t(x+29,82,"↓",muted,16)+box(x,98,58,36,"X＝"+v,"#d8eeee")}).join(""),"サイコロの出目という試行結果を、確率変数 X の値1〜6に対応させる。");
case "確率分布":return distFigure("サイコロの確率分布表",[1,2,3,4,5,6],Array(6).fill("1/6"),"公平なサイコロの出目と確率の対応。確率分布表の右端に計1を示す。");
case "離散型確率変数":return card("数えられる値だけを取る",axis(35,445,[[95,"0"],[240,"1"],[385,"2"]])+[95,240,385].map(x=>circle(x,108,blue,7)).join("")+t(240,43,"コイン2回の表の回数")+t(240,77,"0・1・2 のいずれか",green),"この例では0.5回や1.5回という値は取らない。");
case "連続型確率変数":return card("連続した区間で値を取る",axis(35,445,[[50,"0"],[240,"5"],[430,"10"]])+line(50,105,430,105,green)+circle(50,105,green,4)+circle(430,105,green,4)+t(240,43,"測定時間のモデル")+t(240,78,"区間内の任意の実数",green),"0〜10秒の連続モデルでは、整数の間の値も取る。");
case "期待値":return distFigure("値と確率の積の和",[1,2,3],["1/4","1/2","1/4"],"各列の値と確率を掛け、その和を求める。期待値は2。",[["積",["1/4","1","3/4"],2]]);
case "分散":return spread();
case "標準偏差":return card("分散から元の単位へ",box(38,48,155,65,"分散 9 cm²")+arr(200,80,279,80)+box(286,48,155,65,"標準偏差 3 cm","#d8eeee")+t(240,41,"平方根",green),"分散の単位は元の単位の2乗。標準偏差は元の単位と同じ。");
case "独立":return card("独立な2回のコイン投げ",box(25,61,85,37,"1回目")+line(110,79,192,36,muted)+line(110,79,192,122,muted)+box(192,18,76,36,"表 1/2")+box(192,104,76,36,"裏 1/2")+[36,122].map(y=>line(268,y,366,y-17,muted)+line(268,y,366,y+17,muted)+t(410,y-13,"表 1/2",green,12)+t(410,y+21,"裏 1/2",blue,12)).join(""),"1回目が表でも裏でも、2回目が表になる確率は1/2。");
case "ベルヌーイ試行":return card("1回の試行は成功か失敗",box(25,62,100,40,"1回の試行")+line(125,82,238,38,muted)+line(125,82,238,125,muted)+box(238,18,205,40,"成功 X＝1（確率 p）","#d8eeee")+box(238,105,205,40,"失敗 X＝0（確率 1−p）"),"成功を1、失敗を0に対応させる。");
case "二項分布":return bars("bin");
case "正規分布":return normal();
case "確率密度":return card("高さではなく面積が確率",line(35,125,445,125,ink)+line(50,125,50,35,ink)+rect(145,55,190,70,"#b6dcd7")+line(50,55,430,55,blue)+line(430,55,430,125,blue)+t(240,45,"密度 0.25")+t(240,95,"面積 0.5",green)+t(50,145,"0")+t(145,145,"1")+t(335,145,"3")+t(430,145,"4"),"一様分布 0≦X≦4 の例。区間1〜3の確率は (3−1)×0.25＝0.5。");
case "標準正規分布":return normalArea("平均0・分散1の正規分布",-1,1,"−1≦Z≦1 の確率は約0.6827。標準偏差は1。");
case "標準化":return standard();
case "正規近似":return approximation();
case "母集団":return card("推測したい対象全体",rect(45,20,390,112,"#e4edf6")+dots(92,43,45,blue,15)+t(240,151,"全製品＝母集団"),"調査の対象としたい全製品を母集団とする。点は製品を表す模式図。");
case "標本":return card("母集団から取り出した一部",dots(35,35,24,"#b4c2d1",6)+arr(175,65,252,65)+rect(265,20,185,112,"#d8eeee")+dots(291,47,6,green,3)+t(350,150,"標本"),"図では6個を取り出した。標本は母集団全体とは異なる。");
case "無作為抽出":return card("選択に偶然を用いる",dots(30,30,20,"#b4c2d1",5)+box(170,49,135,55,"くじで抽出")+arr(123,76,167,76)+arr(305,76,347,76)+dots(365,52,4,green,2)+t(400,132,"選ばれた4個"),"単純無作為抽出の模式図。対象を選ぶ仕組みに偶然を用いる。");
case "標本の大きさ":return card("1つの標本に含まれる個数",rect(100,18,280,112,"#e4edf6")+dots(125,36,20,blue,10)+t(240,110,"n＝20",green,23),"20個の観測値を含む標本の大きさは20。標本を繰り返し抽出する回数とは別。");
case "母数":return card("母集団を特徴付ける固定された量",rect(25,32,215,95,"#e4edf6")+dots(50,55,18,blue,6)+arr(240,80,282,80)+box(286,30,160,44,"母平均 m")+box(286,88,160,44,"母比率 p","#d8eeee"),"母数は母集団の特徴を表す。標本を取り直しても、同じ母集団の母数は変わらない。");
case "統計量":return card("同じ標本から異なる統計量を計算",box(26,54,160,54,"標本 2, 4, 6")+line(186,80,280,35,muted)+line(186,80,280,124,muted)+box(280,15,160,43,"標本平均 4","#d8eeee")+box(280,104,160,43,"最大値 6"),"統計量は標本から計算する量。標本が変わると値も変わり得る。");
case "母平均":return card("母集団全体の平均",[2,4,6,8].map((v,i)=>box(45+i*100,28,85,45,String(v))).join("")+t(240,104,"(2＋4＋6＋8) ÷ 4")+box(172,116,136,38,"母平均 5","#d8eeee"),"母集団を4個の値とした例。全体の平均は5。");
case "標本平均":return sampleFlow();
case "標本平均の分布":return card("標本平均を繰り返し記録する",[["2, 4","3"],["4, 6","5"],["6, 8","7"]].map(([a,b],i)=>box(30,15+i*44,120,35,a)+arr(151,32+i*44,205,32+i*44)+box(208,15+i*44,55,35,b,"#d8eeee")).join("")+line(290,136,450,136,ink)+[3,5,7].map((v,i)=>rect(310+i*52,82,24,54,green)+t(322+i*52,153,String(v))).join(""),"各標本から平均を1個ずつ計算し、その値を集める。図は3回分の記録の例で、理論分布そのものではない。");
case "標準誤差":return sample();
case "中心極限定理":return card("非正規の母集団と標本平均の比較",line(20,125,210,125,ink)+rect(39,48,150,77,"#bdd5eb")+t(115,22,"一様な母集団")+t(115,145,"元の分布")+arr(211,85,258,85)+line(265,125,460,125,ink)+'<path d="'+curve(x=>362+x*23,y=>125-y*70,0,1,-4,4)+'" stroke="'+green+'" stroke-width="3" fill="none"/>'+t(362,22,"大きな n の標本平均")+t(362,145,"正規分布に近づく"),"独立同分布で有限の正の分散をもつ場合、標準化した標本平均の分布は n が大きくなると標準正規分布に近づく。模式図。");
case "点推定":return card("母数を1つの数で推定",box(30,50,160,60,"標本平均 52")+arr(192,80,279,80)+box(282,50,168,60,"母平均の推定値 52","#d8eeee"),"母平均が52と確定したわけではない。52を推定値として用いる。");
case "区間推定":return card("母数を区間で推定",axis(40,440,[[100,"48"],[240,"52"],[380,"56"]])+line(100,75,380,75,green)+line(100,65,100,85,green)+line(380,65,380,85,green)+circle(240,75,blue,5)+t(240,44,"推定区間 48〜56"),"点推定52を中心に区間を構成した例。真の母平均が入るとは限らない。");
case "信頼区間":return intervals();
case "信頼度":return card("95%という手続きの長期的な割合",Array.from({length:20},(_,i)=>{let x=22+(i%10)*44,y=28+Math.floor(i/10)*41;return rect(x,y,35,31,i===16?"#f5dce1":"#d8eeee")+t(x+17,y+21,i===16?"×":"✓",i===16?red:green,17)}).join("")+t(240,133,"例：20区間中19区間が母数を含む"),"20回の模式例。実際に毎回19個になるわけではない。95%は反復時の被覆率を表す。");
case "母比率":return card("母集団全体の割合",dots(100,35,6,green,5)+[6,7,8,9].map(i=>circle(100+(i%5)*23,35+Math.floor(i/5)*23,muted,7)).join("")+t(335,62,"母比率 p＝0.6",green,19)+t(240,128,"全体10個のうち該当6個"),"母集団を10個とした例。該当するものの割合は6/10。");
case "標本比率":return card("抽出した標本の中の割合",dots(40,30,30,green,10)+dots(40,99,20,muted,10)+t(380,52,"該当 30")+t(380,100,"非該当 20")+t(380,146,"p̂＝0.6",green,20),"標本50個のうち該当30個。標本比率は30/50＝0.6。");
case "帰無仮説":return card("まず検定の基準を置く",box(32,35,188,82,"H₀：m＝100")+arr(221,76,276,76)+box(280,35,170,82,"観測結果と比較","#d8eeee"),"従来の母平均が100であるという仮説を基準として、観測値がどれほど珍しいかを考える。");
case "対立仮説":return card("調べたい変化の方向",box(25,57,120,48,"H₀：m＝100")+line(145,81,225,30,muted)+line(145,81,225,81,muted)+line(145,81,225,132,muted)+box(225,12,225,37,"H₁：m＜100（低下）")+box(225,63,225,37,"H₁：m＞100（上昇）")+box(225,114,225,37,"H₁：m≠100（変化）"),"調査目的に応じて、観測前に対立仮説を設定する。");
case "有意水準":return normalArea("右側に5%を配分する",1.645,4,"右片側の標準正規検定の例。帰無仮説が真のときに誤って棄却する確率を約5%にする。");
case "検定統計量":return normalArea("観測結果を標準化して位置を調べる",2,4,"帰無仮説の下の標準正規分布上で、例として z＝2 の位置を示す。",2);
case "棄却域":return normal("tail");
case "片側検定":return normalArea("低下を検討する左片側検定",-4,-1.645,"H₁:m＜m₀ の例。有意水準5%なら左側の臨界値は約−1.645。");
case "両側検定":return card("両端に有意水準を分ける",line(45,120,435,120,ink)+rect(45,75,95,45,"#eec5cd")+rect(340,75,95,45,"#eec5cd")+rect(140,75,200,45,"#d8eeee")+t(92,64,"2.5%",red)+t(240,64,"95%",green)+t(388,64,"2.5%",red)+t(140,142,"−1.96")+t(340,142,"1.96"),"確率の配分を帯で示した模式図（帯の長さは確率に比例しない）。両端を合わせて5%。");
case "棄却":return normalArea("観測値が棄却域に入る",1.645,4,"右片側5%検定の例。z＝2.5 は臨界値1.645より大きいので棄却する。",2.5);
case "棄却できない":return normalArea("観測値が棄却域に入らない",1.645,4,"右片側5%検定の例。z＝0.8 は棄却域外。帰無仮説の正しさを証明したわけではない。",0.8);
case "p値（発展）":return normalArea("観測値以上に極端な結果の確率",2.2,4,"右片側検定の例。z＝2.2 以上の面積がp値で、約0.0139。帰無仮説が真である確率ではない。",2.2);
case "第1種の誤り（発展）":return card("真の帰無仮説を棄却してしまう",box(35,42,185,70,"H₀ が真")+arr(221,77,270,77)+box(272,42,175,70,"棄却","#f5dce1")+t(240,145,"誤りの確率を有意水準で制御",red),"帰無仮説が真である場合に棄却する誤り。");
case "第2種の誤り（発展）":return card("偽の帰無仮説を棄却できない",box(35,42,185,70,"H₀ が偽")+arr(221,77,270,77)+box(272,42,175,70,"棄却できない","#f5dce1")+t(240,145,"対立仮説の具体的な値にも依存",red),"第2種の誤りの確率をβとすると、検出力は1−β。");
default:return ""; // No unrelated substitute.
}
}
return {get,term,sampleFlow,normal,standard}
})();
