(()=>{'use strict';
const {levels,stages,initial,reduce}=globalThis.PythagorasCore;
const shortEnglish={E01:'Area grid',E02:'Rearrangement',E03:'Dissection',E04:'Garfield',J01:'Similarity',J02:'Algebra',J03:'Euclid',J04:'Similar shapes',H01:'Cosine law',H02:'Ptolemy',H03:'Dot product',U01:'Higher dimensions',U02:'Projection',U03:'Function space',X01:'Proof search',X02:'Proof check',X03:'Norms'};
const descriptions=[["正方形の面積を数えて、3つの面積の関係を予想する。","Count the squares and predict the area relationship."],["合同な三角形の並べ替えから、残りの面積を比べる。","Compare the remaining areas after moving four congruent triangles."],["正方形の部品を平行移動して、面積を比べる。","Translate pieces to compare areas."],["台形の面積を2通りの方法で考える。","Find a trapezoid’s area in two ways."],["垂線を1本引いて、3つの相似な三角形を探す。","Draw an altitude and discover three similar triangles."],["図形の面積と文字式を対応させる。","Connect the areas to algebraic terms."],["合同と等積関係から正方形と長方形を対応させる。","Use congruence and equal-area relations."],["正方形以外の相似図形でも面積の関係が成立する理由を考える。","Explore the area relation for similar figures."],["三平方の定理を一般の三角形に広げる。独立した証明ではない。","Generalize Pythagoras to arbitrary triangles; not an independent proof."],["円に内接する四角形から長方形の場合を考える。","Explore the rectangle as a special cyclic quadrilateral."],["直交するベクトルの内積と交差項を考える。","Explore orthogonality and the cross term."],["平面から空間へ、さらに高次元へ広げる。","Extend from the plane to space and higher dimensions."],["直交射影と最小二乗法の関係を探究する。","Explore projection and least squares."],["直交する関数の平方の積分を考える。","Explore squared integrals of orthogonal functions."],["明示的な推論規則で証明探索を体験する。生成AIではない。","Explore explicit inference rules; this is not generative AI."],["循環論法や根拠の不足を見抜く。","Detect circular reasoning and missing justifications."],["距離の定義と平行四辺形恒等式を比較する。","Compare norms and the parallelogram identity."]];
const words={ja:{subtitle:"三平方の定理の世界",dev:"β版・試用公開",tagline:"ひとつの定理、無数の見方。",stageLabel:"教材を選ぶ",localeLabel:"言語",diagramStatus:"図形・アニメーション準備中",stepStatus:"ステージ準備中",explainTitle:"ここで何を学ぶ？",note:"開発中の教材です。表示・操作の最終確認を行っています。",footer:"MANATY LAB ・ 学習結果の外部送信なし",flip:"左右入替",present:"発表表示",exit:"発表表示を終了",prev:"← 前の教材",next:"次の教材 →",levels:"学習段階",diagram:"図形表示領域",bottom:"教材移動",portal:"MANATY LAB ポータル"},en:{subtitle:"The world of the Pythagorean theorem",dev:"Beta · trial release",tagline:"One theorem, many perspectives.",stageLabel:"Choose a topic",localeLabel:"Language",diagramStatus:"Diagrams and animations in preparation",stepStatus:"Stage in preparation",explainTitle:"What will we learn?",note:"Development preview. Display and interaction checks are pending.",footer:"MANATY LAB · No learning results are transmitted",flip:"Swap sides",present:"Presentation",exit:"Exit presentation",prev:"← Previous topic",next:"Next topic →",levels:"Learning levels",diagram:"Diagram area",bottom:"Topic navigation",portal:"MANATY LAB portal"}};
let state=initial();const $=id=>document.getElementById(id);
let puzzleState=globalThis.PythagorasE03.initial(),puzzleView=null,researchState=globalThis.PythagorasResearch.initial(),researchView=null;
function dispatch(action){const old=state;state=reduce(state,action);if(old.stageId!==state.stageId||action.type==='presentation'){reading(false);window.scrollTo(0,0);$('explainScroll').scrollTop=0;}if(old.stageId!==state.stageId||action.type==='home'){disposeMotion();puzzleView?.dispose();puzzleView=null;puzzleState=globalThis.PythagorasE03.initial();researchView?.dispose();researchView=null;researchState=globalThis.PythagorasResearch.initial();[lesson,view]=registry[state.stageId]||[null,null];caseIndex=lesson?.defaultIndex??0;guess=null;}if(state!==old)render();}
function button(id,label,active,action){const b=document.createElement('button');b.type='button';b.dataset.id=id;b.textContent=label;if(action.type==='stage'&&label.startsWith(id+'  ')){const code=document.createElement('span');code.className='stage-code';code.textContent=id;b.replaceChildren(code,document.createTextNode(label.slice(id.length).trim()))}b.setAttribute('aria-current',String(active));b.addEventListener('click',()=>dispatch(action));return b;}
const animation=globalThis.PythagorasAnimation,registry={E01:[globalThis.PythagorasE01,globalThis.PythagorasE01View],E02:[globalThis.PythagorasE02,globalThis.PythagorasE02View],E04:[globalThis.PythagorasE04,globalThis.PythagorasE04View],J01:[globalThis.PythagorasJ01,globalThis.PythagorasJ01View],J02:[globalThis.PythagorasJ02,globalThis.PythagorasJ02View],J03:[globalThis.PythagorasJ03,globalThis.PythagorasJ03View],J04:[globalThis.PythagorasJ04,globalThis.PythagorasJ04View],H01:[globalThis.PythagorasH01,globalThis.PythagorasH01View],H02:[globalThis.PythagorasH02,globalThis.PythagorasH02View],H03:[globalThis.PythagorasH03,globalThis.PythagorasH03View],U01:[globalThis.PythagorasU01,globalThis.PythagorasU01View],U02:[globalThis.PythagorasU02,globalThis.PythagorasU02View],U03:[globalThis.PythagorasU03,globalThis.PythagorasU03View],X03:[globalThis.PythagorasX03,globalThis.PythagorasX03View]};
let [lesson,view]=registry.E01;
let player=null,lessonView=null,lastAnnouncement='',lastExplain='',speed=1,caseIndex=0,guess=null,exploreState={};
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
function disposeMotion(){lessonView?.dispose?.();if(player){speed=player.getState().speed;player.dispose();player=null;}lessonView=null;exploreState={};lastAnnouncement='';lastExplain='';}
function motionWords(){return state.locale==='ja'?{reset:'最初へ',prev:'前の手順',next:'次の手順',play:'再生',pause:'一時停止',resume:'再開',speed:'速度',progress:'再生位置'}:{reset:'Reset',prev:'Previous step',next:'Next step',play:'Play',pause:'Pause',resume:'Resume',speed:'Speed',progress:'Playback position'};}
const M=globalThis.PythagorasMath, labels=globalThis.PythagorasLabels;
function setAngle(n){
 const value=n+'°',el=$('angleValue');
 if(el.dataset.value!==value){labels.value(el,value);el.dataset.value=value}
}
function paintMotion(s,f){if(!lessonView||!lesson)return;lessonView.update(f);const w=motionWords(),last=lesson.durations.length,copy=view.copy[state.locale];
 $('motionProgress').value=s.cursor;$('motionProgress').setAttribute('aria-label',w.progress);
 const gated=!lesson.allowed(s.cursor,guess,'next');
 $('motionPrev').disabled=s.cursor<=0&&s.status==='idle';$('motionNext').disabled=gated||s.cursor>=last&&s.status==='idle';$('motionNext').textContent=gated?(state.locale==='ja'?'先に予想を選ぼう':'Choose a prediction first'):w.next;$('predictionCue').hidden=!gated;$('predictionMessage').textContent=gated?(state.locale==='ja'?'ここで予想！ 選択肢を選ぶと次の手順に進めます。':'Make a prediction to unlock the next step.'):'';$('predictionJump').textContent=state.locale==='ja'?'選択肢へ ↑':'Go to choices ↑';$('explainScroll').classList.toggle('awaiting-prediction',gated);
 $('motionPlay').dataset.status=s.status;$('motionPlay').disabled=s.status!=='playing'&&(gated||s.cursor>=last);$('motionPlay').textContent=s.status==='playing'?w.pause:s.status==='paused'?w.resume:w.play;
 $('motionSpeed').value=String(s.speed);
 for(const id of ['motionReset','motionPrev','motionPlay'])$(id).title=$(id).textContent;
 stepsUI(s,f,copy,last);const step=f.step;if(state.stageId==='H01'){const locked=step<4;$('angleSlider').disabled=locked;for(const e of $('anglePresets').querySelectorAll('button'))e.disabled=locked;if($('angleHint').dataset.raw!==(locked?copy.unlock:'')){const hint=locked?copy.unlock:'';M.inlineText($('angleHint'),hint,state.locale);$('angleHint').dataset.raw=hint;}const z=lesson.frame(caseIndex,f.cursor);$('angleSlider').value=Math.round(z.deg);setAngle(Math.round(z.deg*10)/10);}const announcement=(step+1)+' / '+(last+1)+'　'+copy.title[step];
 if(lastAnnouncement!==announcement){$('motionStep').textContent=announcement;lastAnnouncement=announcement;}
 const key=[state.locale,caseIndex,step,guess].join(':');if(key!==lastExplain){const entering=lastExplain.split(':')[2]!==String(step);lastExplain=key;if(entering){if($('workspace').classList.contains('reading')&&s.status==='playing')reading(false);$('explainScroll').scrollTop=0;}$('stepStatus').textContent='STEP '+(step+1)+' / '+(last+1);M.inlineText($('explainTitle'),copy.title[step],state.locale);globalThis.PythagorasMath.inlineText($('description'),copy.body[step],state.locale);globalThis.PythagorasMath.inlineText($('note'),copy.note,state.locale);
 view.explain($('reason'),caseIndex,step,guess,state.locale,value=>{if(player&&lesson.validGuess(value)&&player.getState().cursor===lesson.predictionStep){guess=value;player.render();const active=$('reason').querySelector('[aria-pressed="true"]');active?.focus({preventScroll:true});}},exploreState);
 for(const el of $('reason').querySelectorAll('p,li'))if(el.childElementCount===0&&el.textContent)globalThis.PythagorasMath.inlineText(el,el.textContent,state.locale);
 if(gated){const options=$('reason').querySelector('.prediction-options');if(options){options.setAttribute('aria-label',state.locale==='ja'?'次の手順に進むための予想':'Prediction required to continue');options.setAttribute('tabindex','-1');if(s.status==='idle')requestAnimationFrame(()=>{if(player&&player.getState().cursor===lesson.predictionStep&&options.isConnected)options.scrollIntoView({block:'nearest',behavior:'auto'})});}}else if(entering&&state.stageId==='H01'&&step===4){requestAnimationFrame(()=>{if(state.stageId==='H01'&&player?.getState().cursor>=4)$('angleControls').scrollIntoView({block:'nearest',behavior:'auto'})});}
 }
}
// Native option text cannot interleave the UI typeface with typeset maths.
// Render the chosen data and the complete list with the same MathML.
function exampleContent(el,kind,values,i,lang){
 const ja=lang==='ja';
 el.replaceChildren();
 const add=(...nodes)=>{
   const field=document.createElement('span');
   const m=document.createElementNS('http://www.w3.org/1998/Math/MathML','math');
   m.classList.add('inline-math');m.setAttribute('display','inline');
   m.append(M.create(document,M.row(...nodes)));field.append(m);el.append(field);
 };
 const num=n=>n<0?M.row(M.mo('−'),M.mn(-n)):M.mn(n);
 const vector=v=>M.row(M.mo('('),...v.flatMap((n,j)=>j?[M.mo(','),num(n)]:[num(n)]),M.mo(')'));
 if(kind==='H02'||kind==='U02'){el.textContent=lesson.caseLabel(i,lang);return}
 if(['H01','J04','U03'].includes(kind)){
   ['a','b'].forEach((key,j)=>add(M.mi(kind==='U03'?key.toUpperCase():key),M.mo('='),num(values[j])));
 }else if(kind==='H03'){
   ['u','v'].forEach((key,j)=>add(M.mi(key),M.mo('='),vector(values.slice(j*2,j*2+2))));
 }else{
   el.append(kind==='X03'?(ja?'成分':'Components'):(ja?'例 ':'Example ')+(i+1));
   add(vector(values.slice(0,kind==='U01'?3:2)));
 }
}
function picker(id,values,selected,title,lang){
 const active=$(id),kind=state.stageId;
 active.value=String(selected);
 exampleContent(active,kind,values[selected],selected,lang);
 active.onclick=()=>{
   player?.dispatch({type:'pause'});
   $('exampleTitle').textContent=title;
   $('exampleList').replaceChildren(...values.map((v,i)=>{
     const b=document.createElement('button');
     b.type='button';b.setAttribute('aria-pressed',String(i===selected));
     exampleContent(b,kind,v,i,lang);
     b.onclick=()=>{
       $('examples').close();
       if(i===selected)return;
       active.value=String(i);
       active.dispatchEvent(new Event('change',{bubbles:true}));
       active.focus({preventScroll:true});
     };
     return b;
   }));
   $('examples').showModal();
   $('exampleList').children[selected].focus();
 };
}
function rootPreview(host,lang){const w=motionWords(),copy=view.copy[lang];$('lessonControls').hidden=false;$('motionControls').hidden=false;$('caseLabel').textContent=['J04','H01'].includes(state.stageId)?'':copy.cases;
 const adjustable=['E02','J02'].includes(state.stageId);const shapeMode=state.stageId==='J04',angleMode=state.stageId==='H01';$('casePicker').hidden=adjustable||shapeMode||angleMode;$('angleControls').hidden=!angleMode;$('shapeControls').hidden=!shapeMode;$('sideControls').hidden=!adjustable;
 $('casePicker').parentElement.hidden=$('casePicker').hidden;
 if(adjustable){
   const [a,b]=lesson.cases[caseIndex];
   $('sideA').value=a;$('sideB').value=b;labels.value($('valueA'),a);labels.value($('valueB'),b);
 }else if(angleMode){
   $('angleLegLabel').textContent=copy.cases;
   M.inlineText($('angleLabel'),copy.angle,lang);
   picker('angleLegPicker',lesson.legs,Math.floor(caseIndex/lesson.angles.length),copy.cases,lang);
   for(const el of $('anglePresets').querySelectorAll('[data-angle]'))labels.value(el,el.dataset.angle+'°');
   $('angleSlider').value=lesson.cases[caseIndex][2];
   setAngle(lesson.cases[caseIndex][2]);
 }else if(shapeMode){
   $('shapeLabel').textContent=copy.cases;$('shapeLegLabel').textContent=copy.legCase;
   $('shapePicker').replaceChildren(...lesson.shapes.map((v,i)=>new Option(copy.shapes[i],v)));
   $('shapePicker').value=lesson.cases[caseIndex][2];
   picker('shapeLegPicker',lesson.legs,caseIndex%lesson.legs.length,copy.legCase,lang);
 }else picker('casePicker',lesson.cases,caseIndex,copy.cases,lang);
 for(const [id,key] of [['motionReset','reset'],['motionPrev','prev'],['motionNext','next'],['speedLabel','speed']])$(id).textContent=w[key];
 $('motionProgress').max=lesson.durations.length;lessonView?.dispose?.();lessonView=view.mount(host,caseIndex,lang,exploreState);lastAnnouncement='';lastExplain='';
 if(!player)player=animation.createPlayer(lesson.durations,{speed,reduced:reducedMotion.matches,request:cb=>requestAnimationFrame(cb),cancel:id=>cancelAnimationFrame(id),onChange:paintMotion});player.render();
}
function switchExample(next,focus,keepStep=true){
 if(next<0||next===caseIndex)return;
 const step=Math.floor(player?.getState().cursor??0);
 const panel=$('explainScroll'),scroll=panel.scrollTop;
 disposeMotion();
 caseIndex=next;
 if(!keepStep)guess=null;
 render();
 if(keepStep){
   player?.dispatch({type:'seek',step});
   panel.scrollTop=scroll;
 }
 $(focus)?.focus({preventScroll:true});
}
$('casePicker').addEventListener('change',e=>{
 const n=Number(e.target.value);
 if(lesson?.cases[n])switchExample(n,'casePicker',false);
});
for(const id of ['sideA','sideB'])$(id).addEventListener('input',()=>{
 if(!['E02','J02'].includes(state.stageId))return;
 switchExample(lesson.indexFor(Number($('sideA').value),Number($('sideB').value)),id);
});
for(const id of ['shapePicker','shapeLegPicker'])$(id).addEventListener('change',()=>{
 if(state.stageId==='J04')switchExample(lesson.indexFor($('shapePicker').value,Number($('shapeLegPicker').value)),id);
});
function changeAngle(deg,leg,focus){
 if(state.stageId==='H01')switchExample(lesson.indexFor(leg,deg),focus);
}
$('angleSlider').addEventListener('input',e=>{if(state.stageId==='H01'&&player?.getState().cursor>=4)changeAngle(Number(e.target.value),Number($('angleLegPicker').value),'angleSlider')});$('angleLegPicker').addEventListener('change',e=>{if(state.stageId==='H01')changeAngle(lesson.cases[caseIndex][2],Number(e.target.value),'angleLegPicker')});$('anglePresets').addEventListener('click',e=>{const b=e.target.closest('button[data-angle]');if(b&&state.stageId==='H01'&&player?.getState().cursor>=4)changeAngle(Number(b.dataset.angle),Number($('angleLegPicker').value),b.id)});
$('predictionJump').addEventListener('click',()=>{const el=$('reason').querySelector('.prediction-options button');el?.scrollIntoView({block:'nearest',behavior:'auto'});el?.focus({preventScroll:true})});
$('motionReset').addEventListener('click',()=>{guess=null;player?.dispatch({type:'reset'})});
$('motionPrev').addEventListener('click',()=>player?.dispatch({type:'prev'}));
$('motionNext').addEventListener('click',()=>{if(player&&lesson.allowed(player.getState().cursor,guess,'next'))player.dispatch({type:'next'})});
$('motionPlay').addEventListener('click',()=>{if(!player)return;const s=player.getState();if(s.status==='playing')player.dispatch({type:'pause'});else if(lesson.allowed(s.cursor,guess,'play'))player.dispatch({type:'play',until:lesson.playTarget(guess)})});
$('motionSpeed').addEventListener('change',e=>player?.dispatch({type:'speed',value:Number(e.target.value)}));
reducedMotion.addEventListener('change',e=>player?.dispatch({type:'reduced',value:e.matches}));
document.addEventListener('visibilitychange',()=>{if(document.hidden)player?.dispatch({type:'pause'})});

function render(){
const stage=stages.find(x=>x.id===state.stageId),idx=stages.indexOf(stage),level=levels.find(x=>x.id===stage.level),t=words[state.locale],lang=state.locale,focus=document.activeElement?.dataset?.id;
document.documentElement.lang=lang;document.body.dataset.stage=stage.id;document.body.classList.toggle('fun',state.theme==='fun');document.body.classList.toggle('presentation',state.presentation);document.querySelector('.layout').classList.toggle('flipped',state.flipped);
for(const id of ['subtitle','dev','tagline','stageLabel','localeLabel','diagramStatus','stepStatus','explainTitle','note','footer','flip','prev','next'])$(id).textContent=t[id];
$('present').textContent=state.presentation?t.exit:t.present;$('present').title=$('present').textContent;$('present').setAttribute('aria-label',$('present').title);$('present').setAttribute('aria-pressed',String(state.presentation));$('flip').setAttribute('aria-pressed',String(state.flipped));$('theme').textContent=state.theme.toUpperCase();$('theme').setAttribute('aria-pressed',String(state.theme==='fun'));$('locale').value=lang;
$('levels').setAttribute('aria-label',t.levels);$('diagram').setAttribute('aria-label',t.diagram);document.querySelector('.bottom').setAttribute('aria-label',t.bottom);document.querySelector('.brand').setAttribute('aria-label',t.portal);
$('levels').replaceChildren(...levels.map(l=>button(l.id,l[lang],l.id===level.id,{type:'level',id:l.id})));
const subset=stages.filter(x=>x.level===level.id);
$('stageList').replaceChildren(...subset.map(x=>button(x.id,x.id+'  '+x[lang],x.id===stage.id,{type:'stage',id:x.id})));
$('stagePicker').replaceChildren(...subset.map(x=>{const o=document.createElement('option');o.value=x.id;o.textContent=x.id+'  '+(lang==='en'?shortEnglish[x.id]:x[lang]);return o}));$('stagePicker').value=stage.id;
$('stageId').textContent=level[lang]+' / '+stage.id;$('stageTitle').textContent=stage[lang];globalThis.PythagorasMath.inlineText($('description'),descriptions[idx][lang==='ja'?0:1],lang);$('position').textContent=(idx+1)+' / '+stages.length;$('prev').disabled=idx===0;$('next').disabled=idx===stages.length-1;
renderRoute();railKey='';$('toPractice').hidden=true;const host=$('diagram');puzzleView?.dispose();puzzleView=null;researchView?.dispose();researchView=null;host.querySelectorAll('.geometry-preview,.geometry-warning,.motion-preview,.e01-diagram,.e02-diagram,.e03-work,.e04-diagram,.j01-diagram,.j02-diagram,.j03-diagram,.j04-diagram,.h01-work,.h02-work,.h03-work,.u01-work,.u02-work,.u03-work,.research-work,.norm-work').forEach(n=>n.remove());$('diagramPlaceholder').hidden=!!registry[stage.id]||['E03','X01','X02'].includes(stage.id);delete host.dataset.labelFailures;
$('reason').replaceChildren();$('lessonMetrics').replaceChildren();$('lessonMetrics').hidden=true;$('predictionCue').hidden=true;$('explainScroll').classList.remove('awaiting-prediction');$('progressDock').hidden=!registry[stage.id];$('motionControls').hidden=!registry[stage.id];
$('lessonControls').hidden=!registry[stage.id];if(registry[stage.id]){rootPreview(host,lang);}else if(stage.id==='E03'){puzzleView=globalThis.PythagorasE03View.mount(host,$('reason'),lang,puzzleState,s=>{puzzleState=s},{title:$('explainTitle'),description:$('description'),step:$('stepStatus'),note:$('note')});}else if(['X01','X02'].includes(stage.id)){researchView=globalThis.PythagorasResearchView.mount(host,$('reason'),lang,stage.id,researchState,s=>{researchState=s},{title:$('explainTitle'),description:$('description'),step:$('stepStatus'),note:$('note')});}
if(focus){const target=[...document.querySelectorAll('button[data-id]')].find(b=>b.dataset.id===focus);if(target)target.focus({preventScroll:true});}
}
$('stagePicker').addEventListener('change',e=>dispatch({type:'stage',id:e.target.value}));$('flip').addEventListener('click',()=>dispatch({type:'flip'}));$('present').addEventListener('click',()=>dispatch({type:'presentation'}));$('prev').addEventListener('click',()=>dispatch({type:'adjacent',delta:-1}));$('next').addEventListener('click',()=>dispatch({type:'adjacent',delta:1}));
const panelHosts={discover:$('discovery'),lessons:$('workspace'),practice:$('practice')};
let mode='', panels={}, railKey='', dark=false, played=false;
const jp=()=>state.locale==='ja';
const tr=(ja,en)=>jp()?ja:en;
const modeNames={ja:['さわって発見','証明と探究','演習'],en:['Explore','Proofs','Practice']};
const settings=$('appSettings');
const activity=()=>stages.find(s=>s.id===state.stageId);
function chromeText(){
  const l=state.locale;
  document.documentElement.lang=l;
  document.body.classList.toggle('fun',state.theme==='fun');
  $('locale').value=l;
  $('theme').setAttribute('aria-pressed',String(state.theme==='fun'));
  $('theme').textContent=state.theme.toUpperCase();
  $('tone').setAttribute('aria-pressed',String(dark));
  $('tone').textContent=dark?tr('ダーク','Dark'):tr('ライト','Light');
  $('localeLabel').textContent=words[l].localeLabel;
  $('toneLabel').textContent=tr('外観','Appearance');
  $('funLabel').textContent=tr('演出','Effects');
  reading($('workspace').classList.contains('reading'));
  $('settingsText').textContent=tr('設定','Settings');
  settings.querySelector('summary').setAttribute('aria-label',$('settingsText').textContent);
  $('modes').setAttribute('aria-label',tr('学習モード','Activities'));
  const share=tr('この教材を共有','Share this activity');
  $('share').setAttribute('aria-label',share);
  $('share').title=share;
  $('shareTitle').textContent=share;
  $('copyUrl').textContent=tr('URLをコピー','Copy link');
  $('home').title=tr('最初の画面へ','Back to start');
  $('home').closest('h1').parentElement.querySelector('.beta').title=tr('β版','Beta');
  document.querySelector('.brand').setAttribute('aria-label',words[l].portal);
  $('browse').querySelector('span').textContent=tr('教材一覧','All topics');
  $('libTitle').textContent=tr('証明と探究','Proofs and explorations');
  $('toPractice').textContent=tr('演習で確かめる →','Try a problem →');
  document.querySelectorAll('.dismiss').forEach(el=>el.setAttribute('aria-label',tr('閉じる','Close')));
  document.querySelectorAll('.modes button').forEach((b,i)=>{
    b.querySelector('span').textContent=modeNames[l][i];
    b.setAttribute('aria-pressed',String(b.dataset.mode===mode));
  });
}
const learningPath=['E01','E02','J02','J01','J04','H01','H03','U01'];
function renderRoute(){
  const info=$('routeNote');
  info.replaceChildren();
  const step=learningPath.indexOf(state.stageId);
  const pick=step<0?null:learningPath[step+1];
  if(!pick)return;
  const destination=stages.find(x=>x.id===pick);
  const h=document.createElement('p');
  h.textContent=tr('次のおすすめ','Suggested next');
  const b=button(pick,destination[state.locale]+' →',false,{type:'stage',id:pick});
  b.removeAttribute('data-id');b.removeAttribute('aria-current');
  info.append(h,b);
}
function showIndex(){
  const row=(id,compact=false)=>{
    const s=stages.find(x=>x.id===id),b=document.createElement('button');
    const code=document.createElement('small'),name=document.createElement('strong');
    b.type='button';code.textContent=id;name.textContent=s[state.locale];
    b.append(code,name);
    if(!compact){
      const copy=document.createElement('span');
      copy.textContent=descriptions[stages.indexOf(s)][jp()?0:1];
      b.append(copy);
    }
    b.setAttribute('aria-current',String(s.id===state.stageId));
    b.onclick=()=>{$('library').close();go(s.id)};
    return b;
  };
  const h=document.createElement('h3');
  h.textContent=tr('初めてなら、この順番で','A first path through the theorem');
  const route=document.createElement('div');
  route.className='starter';
  route.append(...learningPath.slice(0,4).map(id=>row(id,true)));
  $('guided').replaceChildren(h,route);
  $('lessonIndex').replaceChildren(...levels.map(level=>{
    const section=document.createElement('section'),title=document.createElement('h3'),list=document.createElement('div');
    title.textContent=level[state.locale];list.className='topic-list';
    list.append(...level.stages.map(([id])=>row(id)));section.append(title,list);return section;
  }));
  $('library').showModal();$('library').scrollTop=0;
}
function go(target){
  const topic=stages.find(s=>s.id===target);
  const dest=topic?'lessons':target;
  if(!Object.hasOwn(panelHosts,dest))return;
  player?.dispatch({type:'pause'});
  settings.open=false;
  if(state.presentation&&dest!=='lessons')dispatch({type:'presentation'});
  mode=dest;
  document.body.dataset.mode=mode;
  for(const [key,el] of Object.entries(panelHosts))el.hidden=key!==dest;
  chromeText();
  if(mode==='lessons'){
    if(topic&&state.stageId!==topic.id)dispatch({type:'stage',id:topic.id});
    else render();
    played=true;
  }else{
    if(!panels[dest]){
      const module=dest==='discover'?globalThis.PythagorasDiscover:globalThis.PythagorasPractice;
      panels[dest]=module.mount(panelHosts[dest],{
        lang:state.locale, go, topic:params.get('topic'),
        sides:['a','b'].map(k=>Number(params.get(k)))
      });
    }else if(panels[dest].language!==state.locale)panels[dest].setLang(state.locale);
    panels[dest].language=state.locale;
  }
  window.scrollTo(0,0);
}
function changePreference(action){
  if(mode==='lessons')dispatch(action);
  else{
    state=reduce(state,action);
    if(action.type==='locale'){
      panels[mode].setLang(state.locale);
      panels[mode].language=state.locale;
    }
  }
  chromeText();
  settings.open=false;
}
function stepsUI(s,f,copy,last){
  const n=f.step;
  const key=[state.locale,state.stageId,n,guess,last].join('|');
  if(key===railKey)return;
  railKey=key;
  $('toPractice').hidden=n!==last;
  const dots=Array.from({length:last+1},(_,i)=>{
    const b=document.createElement('button');
    b.type='button';
    b.textContent=String(i+1);
    b.title=copy.title[i];
    b.setAttribute('aria-label',(i+1)+' · '+copy.title[i]);
    if(i===n)b.setAttribute('aria-current','step');
    b.classList.toggle('past',i<n);
    b.classList.toggle('prediction',lesson.predictionStep===i);
    const blocked=i>lesson.predictionStep&&!lesson.validGuess(guess);
    b.disabled=blocked;
    b.onclick=()=>{
      if(i>lesson.predictionStep&&!lesson.validGuess(guess))return;
      player.dispatch({type:'seek',step:i});
      $('stepRail').children[i]?.focus({preventScroll:true});
    };
    return b;
  });
  $('stepRail').replaceChildren(...dots);
  const rail=$('stepRail');
  if(rail.scrollWidth>rail.clientWidth)rail.scrollLeft=dots[n].offsetLeft-rail.offsetLeft-(rail.clientWidth-dots[n].offsetWidth)/2;
  $('stepRail').setAttribute('aria-label',tr('手順を選ぶ','Choose a step'));
}
function openShare(){
  const u=new URL('./',location.href);
  if(mode==='lessons')u.searchParams.set('lesson',state.stageId);
  if(mode==='practice'){
    u.searchParams.set('mode','practice');
    const {topic}=panels.practice;
    if(topic)u.searchParams.set('topic',topic);
  }
  if(mode==='discover'){
    const [a,b]=panels.discover.sides;
    if(a!==3||b!==4){
      u.searchParams.set('a',String(a));
      u.searchParams.set('b',String(b));
    }
  }
  if(!jp())u.searchParams.set('lang','en');
  const href=u.href;
  $('shareURL').value=href;
  $('shareTopic').textContent=mode==='lessons'?state.stageId+'　'+activity()[state.locale]:mode==='practice'?modeNames[state.locale][2]+'　'+panels.practice.topicName:modeNames[state.locale][0];
  $('shareNotice').textContent=tr('教材の最初から開きます。解答や記録は含みません。','Opens at the start of this activity. Answers and results stay private.');
  const qr=$('qr');
  try{
    const matrix=globalThis.QRCode.getMatrix(href),size=matrix.length,k=10;
    qr.width=qr.height=(size+8)*k;
    const ctx=qr.getContext('2d');
    ctx.fillStyle='#fff';ctx.fillRect(0,0,qr.width,qr.height);ctx.fillStyle='#122835';
    matrix.forEach((r,i)=>r.forEach((on,j)=>{if(on)ctx.fillRect((j+4)*k,(i+4)*k,k,k)}));
    qr.hidden=false;
  }catch{qr.hidden=true}
  $('shareSheet').showModal();
}
$('share').onclick=openShare;
$('shareURL').onclick=()=>$('shareURL').select();
$('copyUrl').onclick=async()=>{
  try{await navigator.clipboard.writeText($('shareURL').value);$('shareNotice').textContent=tr('コピーしました。','Link copied.')}
  catch{$('shareURL').select();$('shareNotice').textContent=tr('選択したURLをコピーしてください。','Copy the selected link.')}
};
for(const d of document.querySelectorAll('.lab-dialog')){
  d.querySelector('.dismiss').onclick=()=>d.close();
  d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}});
}
$('browse').onclick=showIndex;
$('toPractice').onclick=()=>go('practice');
$('modes').onclick=e=>{const b=e.target.closest('button[data-mode]');if(b&&b.dataset.mode!==mode)go(b.dataset.mode)};
$('theme').onclick=()=>changePreference({type:'theme'});
$('locale').onchange=e=>changePreference({type:'locale',value:e.target.value});
$('tone').onclick=()=>{
  dark=!dark;
  document.body.classList.toggle('dark',dark);
  document.querySelector('meta[name=theme-color]').content=dark?'#252d38':'#ffffff';
  chromeText();settings.open=false;
};
$('home').onclick=()=>{
  if(played){disposeMotion();puzzleView?.dispose();researchView?.dispose();puzzleView=researchView=null;state=reduce(state,{type:'home'});[lesson,view]=registry.E01;caseIndex=0;guess=null;puzzleState=globalThis.PythagorasE03.initial();researchState=globalThis.PythagorasResearch.initial();document.body.classList.remove('presentation')}
  go('discover');
};
document.addEventListener('click',e=>{if(!settings.contains(e.target))settings.open=false});
settings.addEventListener('toggle',()=>{if(settings.open)player?.dispatch({type:'pause'})});
for(const d of document.querySelectorAll('.lab-dialog'))d.addEventListener('beforetoggle',e=>{if(e.newState==='open')player?.dispatch({type:'pause'})});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&settings.open){settings.open=false;settings.querySelector('summary').focus();return}
  if(document.querySelector('dialog[open]')||settings.open||mode!=='lessons'||$('lessonHost')?.shadowRoot?.querySelector('dialog[open],#paper:not([hidden])'))return;
  if(e.key==='Escape'&&state.presentation){dispatch({type:'presentation'});return}
  if(e.altKey||e.shiftKey||e.metaKey||e.ctrlKey||e.target.closest('input,select,textarea,summary,[role=slider]')||!player)return;
  const action=e.key==='ArrowRight'?'motionNext':e.key==='ArrowLeft'?'motionPrev':null;
  if(action){e.preventDefault();$(action).click()}
});
const phonePortrait=matchMedia('(max-width:760px) and (orientation:portrait)');
const phoneLandscape=matchMedia('(max-height:500px) and (orientation:landscape)');
const navigation=document.querySelector('.bottom'), row=document.querySelector('.topicRow');
function placeControls(){
 const narrow=phonePortrait.matches;
 const short=phoneLandscape.matches;
 if(short)document.querySelector('.visualHead').prepend($('browse'));else row.prepend($('browse'));
 if(narrow){
   row.append($('stagePicker'),$('present'));
 }else{
   $('stageLabel').after($('stagePicker'));
   document.querySelector('.viewOptions').append($('present'));
 }
 if(narrow||short)$('explainScroll').append(navigation);
 else document.querySelector('.layout').after(navigation);
 if(!narrow)reading(false);
}
function reading(on){
 const button=$('readMode');
 $('workspace').classList.toggle('reading',on);
 button.setAttribute('aria-pressed',String(on));
 button.title=on?tr('図を元の大きさに戻す','Restore diagram'):tr('説明を広げる','Expand explanation');
 button.setAttribute('aria-label',button.title);
}
$('readMode').onclick=()=>{
 reading(!$('workspace').classList.contains('reading'));
 $('explainScroll').scrollTop=0;
};
for(const mq of [phonePortrait,phoneLandscape])mq.addEventListener('change',placeControls);
placeControls();
const params=new URLSearchParams(location.search);
if(params.get('lang')==='en')state=reduce(state,{type:'locale',value:'en'});
const deep=params.get('lesson');
go(stages.some(s=>s.id===deep)?deep:['practice','lessons'].includes(params.get('mode'))?params.get('mode'):'discover');
})();
