/* Explicit rendering and stable option identifiers. No prose math detection. */
window.STAT_DOMAIN=(()=>{
const esc=x=>String(x??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const plain=x=>({kind:"text",value:String(x??"")});
const trusted=x=>({kind:"trusted",value:String(x??"")}); // only generated, reviewed local content
function optionContent(x){let s=String(x);if(/^<(math|svg)[\s>]/.test(s))return trusted(s);
const match=s.match(/^([−-]?)(\d+)\/(\d+)(倍)?$/);if(match&&+match[3]!==0){let sign=match[1]?'<mo>−</mo>':'';return trusted('<math>'+sign+'<mfrac><mn>'+esc(match[2])+'</mn><mn>'+esc(match[3])+'</mn></mfrac></math>'+(match[4]||''))}
return plain(s)}
function render(x){return x.kind==="trusted"?x.value:esc(x.value)}
function numeric(s){s=String(s).trim().replace(/−/g,"-");if(/^[+-]?\d+(?:\.\d+)?$/.test(s))return Number(s);if(/^[+-]?\d+\/\d+$/.test(s)){let [a,b]=s.split("/").map(Number);return b!==0?a/b:null}return null}
function normalize(raw,meta={}){
const id=meta.id||"q",options=raw.options.map((v,i)=>({id:id+"-o"+i,content:optionContent(v),source:String(v)})),correctIndex=raw.options.indexOf(raw.correct);
if(options.length!==4||correctIndex<0||new Set(options.map(o=>o.source)).size!==4)throw Error("Invalid options");
const numbers=options.map(o=>numeric(o.source));if(numbers.every(x=>x!==null)&&numbers.some((v,i)=>numbers.slice(0,i).some(w=>Math.abs(v-w)<1e-12)))throw Error("Equivalent numerical options");
return {id,mode:meta.mode||raw.mode||"basic",sectionId:meta.sectionId||null,refId:meta.refId||raw.topic||"prob",labId:meta.labId||null,part:raw.part||meta.part||null,context:trusted(meta.context??raw.context??""),prompt:trusted(raw.q??raw.stem??""),options,correctId:options[correctIndex].id,why:trusted(raw.why||""),hint:plain(raw.hint||"条件と求める量を確認しよう。"),table:!!raw.table};
}
const key="stat-lab-study-v1",backup="stat-lab-study-v1-before-v2",metaKey="stat-lab-v2-meta";
function read(k,def){try{let x=JSON.parse(localStorage.getItem(k)||"null");return x&&typeof x==="object"&&!Array.isArray(x)?x:def}catch{return def}}
function write(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}}
let record=read(key,{}),meta=read(metaKey,{best:0,assisted:0,sections:{}});if(!meta.sections)meta.sections={};try{if(localStorage.getItem(key)&&!localStorage.getItem(backup))localStorage.setItem(backup,localStorage.getItem(key))}catch{}
function note(q,ok,assisted,combo){let k=q.mode+":"+q.refId,v=record[k]||{n:0,c:0,miss:0};v.n++;if(ok){v.c++;v.miss=Math.max(0,v.miss-1)}else v.miss=Math.min(99,v.miss+1);record[k]=v;if(q.sectionId){let s=meta.sections[q.sectionId]||{n:0,c:0};s.n++;s.c+=+ok;meta.sections[q.sectionId]=s}meta.best=Math.max(meta.best||0,combo);meta.assisted=(meta.assisted||0)+(+assisted);write(key,record);write(metaKey,meta)}
function reset(){record={};meta={best:0,assisted:0,sections:{}};try{[key,backup,metaKey].forEach(k=>localStorage.removeItem(k))}catch{}}
function weak(){return Object.entries(record).filter(([k,v])=>v&&v.miss>0).sort((a,b)=>b[1].miss-a[1].miss)}
function snapshot(){return {record,meta}}
return {esc,render,plain,trusted,normalize,numeric,note,reset,weak,snapshot}
})();