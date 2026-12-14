(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory(require('./core.js'));else root.PythagorasMuseum=factory(root.PythagorasCore);})(globalThis,function factory(core){
const kinds={proof:['独立証明','Independent proof'],example:['具体例','Example'],variant:['同系統の変形','Proof variant'],reinterpretation:['再解釈','Reinterpretation'],extension:['一般化','Generalization'],application:['応用','Application'],exploration:['探究・検証','Exploration']},methods={area:['面積・等積','Area'],dissection:['切り貼り','Dissection'],similarity:['相似','Similarity'],algebra:['代数','Algebra'],trig:['三角関数','Trigonometry'],circle:['円','Circle'],inner:['内積・直交','Inner products'],functions:['関数・積分','Functions'],logic:['推論・検証','Logic']};
const rows=[
['E01','example','area','squares','面積・方眼','Area and grids','具体例の確認','Numerical illustration'],
['E02','proof','area','rearrange','合同・面積','Congruence and area','4枚の三角形','Four congruent triangles'],
['E03','proof','dissection','perigal','等積・平行移動','Equal areas and translation','ペリガルの切り貼り','Perigal dissection'],
['E04','proof','area','garfield','台形・三角形の面積','Trapezoid and triangle areas','ガーフィールド','Garfield'],
['J01','proof','similarity','altitude','相似・垂線','Similarity and altitude','斜辺への垂線','Altitude to hypotenuse'],
['J02','variant','algebra','rearrange','展開・面積','Expansion and area','E02と同系統の文字式','Algebraic variant of E02'],
['J03','proof','area','euclid','合同・等積','Congruence and equal areas','ユークリッド原論 I.47','Euclid, Elements I.47'],
['J04','extension','similarity','similar-shapes','相似比と面積比','Similarity and area ratios','相似図形の面積','Areas of similar figures'],
['H01','reinterpretation','trig','cosine','余弦定理・三角比','Cosine law and trigonometry','補正項の消失','Vanishing correction'],
['H02','proof','circle','ptolemy','円周角・相似','Inscribed angles and similarity','円に内接する四角形','Cyclic quadrilaterals'],
['H03','extension','inner','dot','ベクトル・内積','Vectors and dot products','直交・交差項','Orthogonality and cross terms'],
['U01','extension','inner','dimensions','空間図形・直交','Spatial geometry and orthogonality','高次元・投影','Higher dimensions and projections'],
['U02','application','inner','projection','内積・最小二乗法','Inner products and least squares','回帰・残差','Regression and residuals'],
['U03','extension','functions','fourier','三角関数・定積分','Trigonometry and definite integrals','直交関数・フーリエ解析','Orthogonal functions and Fourier analysis'],
['X01','exploration','logic','search','仮定・結論・推論','Premises, conclusions and inference','ルールベース探索','Rule-based search'],
['X02','exploration','logic','check','証明の根拠・反例','Justification and counterexamples','循環論法・形式検証','Circular reasoning and formal verification']];
const entries=rows.map(([id,kind,method,family,pj,pe,dj,de])=>{const s=core.stages.find(x=>x.id===id);if(!s)throw Error('Unknown lesson '+id);return {id,kind,method,family,level:s.level,title:{ja:s.ja,en:s.en},prereq:{ja:pj,en:pe},detail:{ja:dj,en:de},status:'implemented',qa:'pending-browser'}});
const normalize=s=>String(s??'').normalize('NFKC').toLowerCase().trim();
function filter({query='',level='all',method='all',kind='all'}={}){const terms=normalize(query).split(/\s+/).filter(Boolean);return entries.filter(e=>(level==='all'||e.level===level)&&(method==='all'||e.method===method)&&(kind==='all'||e.kind===kind)&&terms.every(t=>normalize([e.id,e.family,e.title.ja,e.title.en,e.detail.ja,e.detail.en,e.prereq.ja,e.prereq.en,...kinds[e.kind],...methods[e.method]].join(' ')).includes(t)))}
function counts(){return {lessons:entries.length,proofs:entries.filter(e=>e.kind==='proof').length,families:new Set(entries.filter(e=>e.kind==='proof').map(e=>e.family)).size}}
return {entries,kinds,methods,filter,counts};
});