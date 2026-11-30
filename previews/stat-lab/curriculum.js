window.STAT_CURRICULUM=(function curriculum(){
const chapters=["確率の復習","確率変数と確率分布","確率変数の性質","二項分布","連続型確率変数・正規分布","母集団と標本","統計的な推定","仮説検定"];
// lab numbers are stable public identifiers, not array offsets.
const sections=[
["0-1","確率の基本と反復試行",4,[1],"prob",3,"review"],
["0-2","条件付き確率・期待値",6,[19,4],"expect",1,"conditional"],
["1-1","確率変数と確率分布",8,[2,3],"prob",0,"all"],
["1-2","期待値とその性質",10,[4],"expect",1,"expect"],
["1-3","分散と標準偏差",12,[5],"varcalc",1,"variance"],
["2-1","確率変数の一次変換",14,[6],"linV",2,"transform"],
["2-2","独立な確率変数",16,[7],"sumV",2,"independent"],
["2-3","確率変数の和",18,[7],"sumE",2,"sum"],
["3-1","二項分布の定義",20,[8],"binP",3,"binprob"],
["3-2","二項分布の平均と分散",22,[8],"binEV",3,"binmoment"],
["4-1","連続型確率変数",24,[20],"normal",4,"continuous"],
["4-2","正規分布",26,[9],"normal",4,"normal"],
["4-3","標準化と正規分布表",28,[10],"standard",4,"all"],
["4-4","二項分布の正規近似",30,[11],"approx",5,"all"],
["5-1","母集団と無作為抽出",32,[12],"sample",6,"sampling"],
["5-2","標本平均の分布",34,[13],"se",6,"all"],
["6-1","母平均の区間推定",36,[15],"ciMean",7,"all"],
["6-2","信頼区間と標本の大きさ",38,[15,16],"ciMean",7,"size"],
["6-3","母比率の区間推定",40,[16],"ciProp",8,"all"],
["7-1","仮説検定の考え方",42,[17],"critical",9,"testing"],
["7-2","母平均の仮説検定",44,[17],"testMean",9,"all"],
["7-3","母比率の仮説検定",46,[21],"testProp",10,"all"]
].map(([id,title,page,labs,ref,topic,type])=>({id,title,page,labs,ref,topic,type,chapter:+id[0]}));
const refs={prob:"1-1",expect:"1-2",vardef:"1-3",varcalc:"1-3",linE:"2-1",linV:"2-1",sumE:"2-3",sumV:"2-3",binP:"3-1",binEV:"3-2",normal:"4-2",standard:"4-3",approx:"4-4",sample:"5-2",se:"5-2",sampledist:"5-2",ciMean:"6-1",propdist:"6-3",ciProp:"6-3",critical:"7-1",testMean:"7-2",testProp:"7-3"};
const byId=id=>sections.find(x=>x.id===id),forRef=id=>byId(refs[id])||sections.find(x=>x.ref===id),label=s=>s.id+" "+s.title+"｜p."+s.page+"–"+(s.page+1);
return {chapters,sections,refs,byId,forRef,label}
})();
