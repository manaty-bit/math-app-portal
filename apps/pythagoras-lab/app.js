(()=>{'use strict';
const {levels,stages,initial,reduce}=globalThis.PythagorasCore;
const descriptions=[["正方形の面積を数えて、3つの面積の関係を予想する。","Count the squares and predict the area relationship."],["合同な三角形の並べ替えから、残りの面積を比べる。","Compare the remaining areas after moving four congruent triangles."],["正方形の部品を移動・回転して、面積を比べる。","Move and rotate pieces to compare areas."],["台形の面積を2通りの方法で考える。","Find a trapezoid’s area in two ways."],["垂線を1本引いて、3つの相似な三角形を探す。","Draw an altitude and discover three similar triangles."],["図形の面積と文字式を対応させる。","Connect the areas to algebraic terms."],["合同と等積関係から正方形と長方形を対応させる。","Use congruence and equal-area relations."],["正方形以外の相似図形でも面積の関係が成立する理由を考える。","Explore the area relation for similar figures."],["角度を変えて、余弦定理から三平方の定理を見直す。","Change the angle and revisit the theorem via the law of cosines."],["円に内接する四角形から長方形の場合を考える。","Explore the rectangle as a special cyclic quadrilateral."],["直交するベクトルの内積と交差項を考える。","Explore orthogonality and the cross term."],["平面から空間へ、さらに高次元へ広げる。","Extend from the plane to space and higher dimensions."],["直交射影と最小二乗法の関係を探究する。","Explore projection and least squares."],["直交する関数の平方の積分を考える。","Explore squared integrals of orthogonal functions."],["明示的な推論規則で証明探索を体験する。生成AIではない。","Explore explicit inference rules; this is not generative AI."],["循環論法や根拠の不足を見抜く。","Detect circular reasoning and missing justifications."]];
const words={ja:{subtitle:"三平方の定理の世界",dev:"開発中・画面プレビュー",tagline:"ひとつの定理、無数の見方。",stageLabel:"証明を選ぶ",localeLabel:"言語",diagramStatus:"図形・アニメーション準備中",stepStatus:"ステージ準備中",explainTitle:"ここで何を学ぶ？",note:"この画面は開発用です。証明・判定・アニメーションは後続工程で実装します。",footer:"MANATY LAB ・ 学習結果の外部送信なし（画面プレビュー）",flip:"左右入替",present:"発表表示",exit:"発表表示を終了",prev:"← 前の教材",next:"次の教材 →",levels:"学習段階",diagram:"図形表示領域",bottom:"教材移動",portal:"MANATY LAB ポータル"},en:{subtitle:"The world of the Pythagorean theorem",dev:"In development · UI preview",tagline:"One theorem, many perspectives.",stageLabel:"Choose a proof",localeLabel:"Language",diagramStatus:"Diagrams and animations in preparation",stepStatus:"Stage in preparation",explainTitle:"What will we learn?",note:"Development preview. Proofs, checking and animations are not implemented yet.",footer:"MANATY LAB · No learning results are transmitted (UI preview)",flip:"Swap sides",present:"Presentation",exit:"Exit presentation",prev:"← Previous topic",next:"Next topic →",levels:"Learning levels",diagram:"Diagram area",bottom:"Topic navigation",portal:"MANATY LAB portal"}};
let state=initial();const $=id=>document.getElementById(id);
let puzzleState=globalThis.PythagorasE03.initial(),puzzleView=null;
function dispatch(action){const old=state;state=reduce(state,action);if(old.stageId!==state.stageId||action.type==='home'){disposeMotion();puzzleView?.dispose();puzzleView=null;puzzleState=globalThis.PythagorasE03.initial();[lesson,view]=registry[state.stageId]||[null,null];caseIndex=lesson?.defaultIndex??0;guess=null;}if(state!==old)render();}
function button(id,label,active,action){const b=document.createElement('button');b.type='button';b.dataset.id=id;b.textContent=label;b.setAttribute('aria-current',String(active));b.addEventListener('click',()=>dispatch(action));return b;}
const animation=globalThis.PythagorasAnimation,registry={E01:[globalThis.PythagorasE01,globalThis.PythagorasE01View],E02:[globalThis.PythagorasE02,globalThis.PythagorasE02View],E04:[globalThis.PythagorasE04,globalThis.PythagorasE04View],J01:[globalThis.PythagorasJ01,globalThis.PythagorasJ01View],J02:[globalThis.PythagorasJ02,globalThis.PythagorasJ02View],J03:[globalThis.PythagorasJ03,globalThis.PythagorasJ03View]};
let [lesson,view]=registry.E01;
let player=null,lessonView=null,lastAnnouncement='',lastExplain='',speed=1,caseIndex=0,guess=null;
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
function disposeMotion(){lessonView?.dispose?.();if(player){speed=player.getState().speed;player.dispose();player=null;}lessonView=null;lastAnnouncement='';lastExplain='';}
function motionWords(){return state.locale==='ja'?{reset:'最初へ',prev:'前の手順',next:'次の手順',play:'再生',pause:'一時停止',resume:'再開',speed:'速度',progress:'再生位置'}:{reset:'Reset',prev:'Previous step',next:'Next step',play:'Play',pause:'Pause',resume:'Resume',speed:'Speed',progress:'Playback position'};}
function paintMotion(s,f){if(!lessonView||!lesson)return;lessonView.update(f);const w=motionWords(),last=lesson.durations.length,copy=view.copy[state.locale];
 $('motionProgress').value=s.cursor;$('motionProgress').setAttribute('aria-label',w.progress);
 const gated=!lesson.allowed(s.cursor,guess,'next');
 $('motionPrev').disabled=s.cursor<=0&&s.status==='idle';$('motionNext').disabled=gated||s.cursor>=last&&s.status==='idle';
 $('motionPlay').disabled=s.status!=='playing'&&(gated||s.cursor>=last);$('motionPlay').textContent=s.status==='playing'?w.pause:s.status==='paused'?w.resume:w.play;
 $('motionSpeed').value=String(s.speed);
 const step=f.step,announcement=(step+1)+' / '+(last+1)+'　'+copy.title[step];
 if(lastAnnouncement!==announcement){$('motionStep').textContent=announcement;lastAnnouncement=announcement;}
 const key=[state.locale,caseIndex,step,guess].join(':');if(key!==lastExplain){lastExplain=key;$('stepStatus').textContent='STEP '+(step+1)+' / '+(last+1);$('explainTitle').textContent=copy.title[step];$('description').textContent=copy.body[step];$('note').textContent=copy.note;
 view.explain($('reason'),caseIndex,step,guess,state.locale,value=>{if(player&&lesson.validGuess(value)&&player.getState().cursor===lesson.predictionStep){guess=value;player.render();const active=$('reason').querySelector('[aria-pressed="true"]');active?.focus({preventScroll:true});}});
 }
}
function rootPreview(host,lang){const w=motionWords(),copy=view.copy[lang];$('lessonControls').hidden=false;$('motionControls').hidden=false;$('caseLabel').textContent=copy.cases;
 const adjustable=['E02','J02'].includes(state.stageId);$('casePicker').hidden=adjustable;$('sideControls').hidden=!adjustable;
 if(adjustable){const [a,b]=lesson.cases[caseIndex];$('sideA').value=a;$('sideB').value=b;$('valueA').textContent=a;$('valueB').textContent=b;}
 else{$('casePicker').replaceChildren(...lesson.cases.map(([a,b],i)=>{const o=document.createElement('option');o.value=i;o.textContent=lang==='ja'?'例 '+(i+1)+'（'+a+'、'+b+'）':'Example '+(i+1)+' ('+a+', '+b+')';return o}));$('casePicker').value=String(caseIndex);}
 for(const [id,key] of [['motionReset','reset'],['motionPrev','prev'],['motionNext','next'],['speedLabel','speed']])$(id).textContent=w[key];
 $('motionProgress').max=lesson.durations.length;lessonView?.dispose?.();lessonView=view.mount(host,caseIndex,lang);lastAnnouncement='';lastExplain='';
 if(!player)player=animation.createPlayer(lesson.durations,{speed,reduced:reducedMotion.matches,request:cb=>requestAnimationFrame(cb),cancel:id=>cancelAnimationFrame(id),onChange:paintMotion});player.render();
}
$('casePicker').addEventListener('change',e=>{const n=Number(e.target.value);if(lesson?.cases[n]){disposeMotion();caseIndex=n;guess=null;render();}});
for(const id of ['sideA','sideB'])$(id).addEventListener('input',()=>{if(!['E02','J02'].includes(state.stageId))return;const a=Number($('sideA').value),b=Number($('sideB').value),next=lesson.indexFor(a,b);if(next===caseIndex)return;disposeMotion();caseIndex=next;guess=null;render();});
$('motionReset').addEventListener('click',()=>{guess=null;player?.dispatch({type:'reset'})});
$('motionPrev').addEventListener('click',()=>player?.dispatch({type:'prev'}));
$('motionNext').addEventListener('click',()=>{if(player&&lesson.allowed(player.getState().cursor,guess,'next'))player.dispatch({type:'next'})});
$('motionPlay').addEventListener('click',()=>{if(!player)return;const s=player.getState();if(s.status==='playing')player.dispatch({type:'pause'});else if(lesson.allowed(s.cursor,guess,'play'))player.dispatch({type:'play',until:lesson.playTarget(guess)})});
$('motionSpeed').addEventListener('change',e=>player?.dispatch({type:'speed',value:Number(e.target.value)}));
reducedMotion.addEventListener('change',e=>player?.dispatch({type:'reduced',value:e.matches}));
document.addEventListener('visibilitychange',()=>{if(document.hidden)player?.dispatch({type:'pause'})});

function render(){
const stage=stages.find(x=>x.id===state.stageId),idx=stages.indexOf(stage),level=levels.find(x=>x.id===stage.level),t=words[state.locale],lang=state.locale,focus=document.activeElement?.dataset?.id;
document.documentElement.lang=lang;document.body.classList.toggle('fun',state.theme==='fun');document.body.classList.toggle('presentation',state.presentation);document.querySelector('.layout').classList.toggle('flipped',state.flipped);
for(const id of ['subtitle','dev','tagline','stageLabel','localeLabel','diagramStatus','stepStatus','explainTitle','note','footer','flip','prev','next'])$(id).textContent=t[id];
$('present').textContent=state.presentation?t.exit:t.present;$('present').setAttribute('aria-pressed',String(state.presentation));$('flip').setAttribute('aria-pressed',String(state.flipped));$('theme').textContent=state.theme.toUpperCase();$('theme').setAttribute('aria-pressed',String(state.theme==='fun'));$('locale').value=lang;
$('levels').setAttribute('aria-label',t.levels);$('diagram').setAttribute('aria-label',t.diagram);document.querySelector('.bottom').setAttribute('aria-label',t.bottom);document.querySelector('.brand').setAttribute('aria-label',t.portal);
$('levels').replaceChildren(...levels.map(l=>button(l.id,l[lang],l.id===level.id,{type:'level',id:l.id})));
const subset=stages.filter(x=>x.level===level.id);
$('stageList').replaceChildren(...subset.map(x=>button(x.id,x.id+'  '+x[lang],x.id===stage.id,{type:'stage',id:x.id})));
$('stagePicker').replaceChildren(...subset.map(x=>{const o=document.createElement('option');o.value=x.id;o.textContent=x.id+'  '+x[lang];return o}));$('stagePicker').value=stage.id;
$('stageId').textContent=level[lang]+' / '+stage.id;$('stageTitle').textContent=stage[lang];$('description').textContent=descriptions[idx][lang==='ja'?0:1];$('position').textContent=(idx+1)+' / '+stages.length;$('prev').disabled=idx===0;$('next').disabled=idx===stages.length-1;
const host=$('diagram');puzzleView?.dispose();puzzleView=null;host.querySelectorAll('.geometry-preview,.geometry-warning,.motion-preview,.e01-diagram,.e02-diagram,.e03-work,.e04-diagram,.j01-diagram,.j02-diagram,.j03-diagram').forEach(n=>n.remove());$('diagramPlaceholder').hidden=!!registry[stage.id]||stage.id==='E03';delete host.dataset.labelFailures;
$('reason').replaceChildren();
$('lessonControls').hidden=!registry[stage.id];if(registry[stage.id]){rootPreview(host,lang);}else if(stage.id==='E03'){puzzleView=globalThis.PythagorasE03View.mount(host,$('reason'),lang,puzzleState,s=>{puzzleState=s},{title:$('explainTitle'),description:$('description'),step:$('stepStatus'),note:$('note')});}
if(focus){const target=[...document.querySelectorAll('button[data-id]')].find(b=>b.dataset.id===focus);if(target)target.focus({preventScroll:true});}
}
$('home').addEventListener('click',()=>dispatch({type:'home'}));$('theme').addEventListener('click',()=>dispatch({type:'theme'}));$('locale').addEventListener('change',e=>dispatch({type:'locale',value:e.target.value}));$('stagePicker').addEventListener('change',e=>dispatch({type:'stage',id:e.target.value}));$('flip').addEventListener('click',()=>dispatch({type:'flip'}));$('present').addEventListener('click',()=>dispatch({type:'presentation'}));$('prev').addEventListener('click',()=>dispatch({type:'adjacent',delta:-1}));$('next').addEventListener('click',()=>dispatch({type:'adjacent',delta:1}));document.addEventListener('keydown',e=>{if(e.key==='Escape'&&state.presentation)dispatch({type:'presentation'})});render();
})();