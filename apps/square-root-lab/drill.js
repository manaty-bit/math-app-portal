// ROOT LAB | guided calculation interface
(()=>{
'use strict';
const D=RadicalDrill, el=id=>document.getElementById('rd-'+id);
const path={
 teach:'m4 16-1 5 5-1L21 7l-4-4L4 16Zm10-10 4 4',menu:'M3 5h18M3 12h18M3 19h18',book:'M12 6Q6 3 2 5v14q4-2 10 1 6-3 10-1V5q-4-2-10 1v14',
 stats:'M5 20v-8m7 8V4m7 16V9',gear:'M3 7h4m4 0h10M3 17h10m4 0h4M7 4v6h4V4zM13 14v6h4v-6z',
 close:'m5 5 14 14M5 19 19 5',chev:'m9 6 6 6-6 6',hint:'M9 21h6M9 17c0-3-4-4-4-9a7 7 0 0 1 14 0c0 5-4 6-4 9Z',
 right:'M4 12h16m-6-6 6 6-6 6',back:'M21 5H9l-7 7 7 7h12ZM12 9l6 6m-6 0 6-6',
 tick:'m4 12 5 5L20 6',fire:'M13 2c2 6 7 8 7 13a8 8 0 0 1-16 0c0-3 2-6 4-8 0 2 1 4 2 4 2-2 3-6 3-9Z',
 expand:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',reset:'M3 10a9 9 0 1 1 1 7M3 4v6h6',
 list:'M4 6h1m4 0h11M4 12h1m4 0h11M4 18h1m4 0h11',mix:'M3 6h2c6 0 8 12 14 12h2m-3-3 3 3-3 3M3 18h2c2 0 3-1 5-3m4-6c2-2 3-3 5-3h2m-3-3 3 3-3 3'
};
const ic=(name)=>'<svg class="rd-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+path[name]+'"/></svg>';
let lang=0,dark=false,fun=false,guide=true,level=2,topic=2,active=false,quick=false,wide=false;
let task,finished=false,position=0,entry='',saved='',serial=0,questionId=null,hintCount=0,feedback='',tone='',hintShown=false;
let guided=new Set(),practice=ManatyPracticeV1.createSession(),mistakes=[],history=[],previous={},pool=[],bag=[],wrong=false,stepMiss=new Set();
const clock=ManatyPracticeV1.createVisibleTimer(()=>performance.now(),ms=>practice.addVisibleTime(ms),false);
const T=str=>D.pickLang(str,lang);
const txt=(id,str)=>el(id).textContent=T(str);
const titles=['基礎|Basic|基础','標準|Standard|标准','発展|Advanced|进阶'];
const modeNames=['一手ずつ|Step by step|分步练习','答えのみ|Answer only|直接作答','サクサク|Quick|快速练习'];
const names={
 teach:'授業ツール|Class tools|课堂工具',menu:'分野を選ぶ|Topics|选择主题',book:'学習|Learn|学习',stats:'記録|Results|记录',gear:'設定|Settings|设置',
 close:'閉じる|Close|关闭',expand:'集中モード|Focus|专注模式',back:'1文字消す|Backspace|删除一位',clear:'入力を消す|Clear|清空',
 next:'次の問題|Next|下一题',solution:'解答を見る|Show answer|查看解答',skip:'スキップ|Skip|跳过',submit:'答え合わせ|Check|提交答案',
 hint:'ヒント|Hint|提示',mix:'ランダム演習|Shuffle|随机练习',review:'苦手を復習|Review|错题练习',fraction:'分数|Fraction|分数',
 result:'今回の記録|Your results|本次记录',steps:'途中式|Working|计算过程',retry:'同じ型でもう1問|Similar problem|同类练习',resume:'演習に戻る|Resume|返回练习',
 };
function iconButton(i,show=false){return '<button id="rd-'+i+'" class="rd-icon" aria-label="'+T(names[i])+'" title="'+T(names[i])+'">'+ic(i)+(show?'<span>'+T(names[i])+'</span>':'')+'</button>'}
const app=document.createElement('div');app.id='rd';
app.hidden=true;
app.innerHTML='<div class="rd-bar"><div id="rd-top"></div></div>'+
 '<div class="rd-shell"><div id="rd-veil"></div><aside id="rd-side"></aside><div id="rd-board">'+
 '<div id="rd-controls"></div><div class="rd-panes"><div class="rd-card rd-work">'+
 '<div id="rd-meta"></div><div class="rd-paper"><div id="rd-label"></div><div id="rd-expression"></div><div id="rd-work"></div></div>'+
 '<div class="rd-response"><div id="rd-progress"></div><div id="rd-prompt"></div><div id="rd-answer" role="textbox" tabindex="0" aria-readonly="true"></div><div id="rd-feedback" role="status"></div></div>'+
 '<div id="rd-actions"></div></div><div class="rd-card rd-tools"><div id="rd-padTitle"></div><div id="rd-pad"></div></div></div></div></div>'+
 '<dialog id="rd-modal" aria-labelledby="rd-title"><div class="rd-modalHead"><strong id="rd-title"></strong><button id="rd-close">'+ic('close')+'</button></div><div id="rd-content"></div></dialog>';
document.body.append(app);
const modal=el('modal');
const listen=(id,fn)=>el(id).onclick=fn;
function onClock(){clock.setRunning(active&&!document.hidden&&!modal.open&&!finished&&!toolsOpen())}
document.addEventListener('visibilitychange',onClock);
modal.onclose=onClock;
listen('close',()=>modal.close());
modal.onclick=e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}};
function sheet(title,content){
 txt('title',title);el('content').innerHTML=content;
 if(!modal.open)modal.showModal();modal.scrollTop=0;onClock();fit();
}
// Closed math alphabet. User keystrokes never become markup.
function notation(value){
 const v=String(value);
 const sym=c=>'<mo>'+(c==='-'?'−':c==='<'?'&lt;':c==='>'?'&gt;':c)+'</mo>';
 function row(s){
  let out='';
  const num=n=>'<mn>'+n+'</mn>';
  const box='<mtext class="rd-box">□</mtext>';
  function group(){
   let d=1,i=1;
   while(i<s.length&&d){if(s[i]==='(')d++;if(s[i]===')')d--;i++}
   const g=s.slice(1,i-1);s=s.slice(i);return '<mrow>'+row(g)+'</mrow>';
  }
  function factor(){
   const n=s.match(/^[0-9.]+/)?.[0]||'';
   s=s.slice(n.length);let result=n?num(n):'';
   if(s.startsWith('r')){
    s=s.slice(1);let body;
    if(s.startsWith('('))body=group();
    else{const rad=s.match(/^\d+/)?.[0]||'';body=rad?num(rad):box;s=s.slice(rad.length||Number(s[0]==='□'))}
    result+='<msqrt>'+body+'</msqrt>';
   }return result||box;
  }
  while(s){
   let node='';
   if(/^[0-9r.]/.test(s)){
    node=factor();
    if(s.startsWith('/')){s=s.slice(1);node='<mfrac><mrow>'+node+'</mrow><mrow>'+factor()+'</mrow></mfrac>'}
   }else if(s[0]==='('){node='<mrow>'+sym('(')+group()+sym(')')+'</mrow>'}
   else{const c=s[0];s=s.slice(1);node=c==='□'?box:sym(c)}
   if(s[0]==='²'){node='<msup><mrow>'+node+'</mrow><mn>2</mn></msup>';s=s.slice(1)}
   if(s.startsWith('^(')){s=s.slice(1);node='<msup><mrow>'+node+'</mrow>'+group()+'</msup>'}
   out+=node;
  }return out;
 }
 return '<math display="block" xmlns="http://www.w3.org/1998/Math/MathML"><mrow>'+row(v)+'</mrow></math>';
}
let scheduled=0;
function fit(){
 if(scheduled)return;
 scheduled=requestAnimationFrame(()=>{
  scheduled=0;
  for(const m of app.querySelectorAll('math')){
   if(!m.getClientRects().length)continue;
   const p=m.parentElement,ps=getComputedStyle(p);
   m.style.fontSize='';
   const w=p.clientWidth-parseFloat(ps.paddingLeft)-parseFloat(ps.paddingRight)-6;
   for(let pass=0;pass<3;pass++){
    const mw=m.getBoundingClientRect().width;
    if(w<1||mw<=w)break;
    m.style.fontSize=Math.max(15,parseFloat(getComputedStyle(m).fontSize)*(w-4)/mw)+'px';
   }
  }
 });
}
window.addEventListener('resize',fit);document.fonts.ready.then(fit);
const two=n=>String(n).padStart(2,'0');
function settings(){
 const opts=(tag,values,current)=>'<div class="rd-options">'+values.map((v,i)=>'<button data-'+tag+'="'+i+'" aria-pressed="'+(i===current)+'">'+T(v)+'</button>').join('')+'</div>';
 sheet(names.gear,'<h3>'+T('表示言語|Language|界面语言')+'</h3>'+opts('language',['日本語','English','简体中文'],lang)+
 '<h3>'+T('画面|Appearance|外观')+'</h3>'+opts('dark',['ライト|Light|浅色','ダーク|Dark|深色'],+dark)+
 '<h3>'+T('演出|Effects|动效')+'</h3>'+opts('fun',['SIMPLE','FUN'],+fun)+
 '<h3>'+T('入力方法|Input|输入方法')+'</h3><p>'+T('2 → √ → 3 で 2√3。分数は分子の後に「分数」を押し、分母を入力。＋・− で次の項へ進みます。|Press 2 → √ → 3 for 2√3. After the numerator, press Fraction and enter the denominator. Use + or − for another term.|依次按 2 → √ → 3。输入分子后按分数，再输入分母。按＋或−输入下一项。')+'</p><p>'+T('キーボードでは R、/、P が √、分数、± に対応します。|Keyboard shortcuts R, / and P enter √, fractions and ±.|快捷键 R、/ 和 P 分别输入 √、分数和 ±。')+'</p>'+
 '<button class="rd-full" id="rd-classic">'+T('ホームへ|Home|首页')+'</button>');
 for(const b of el('content').querySelectorAll('.rd-options button'))b.onclick=()=>{
  const d=b.dataset;
  if('language' in d)lang=+d.language;
  if('fun' in d)fun=!!+d.fun;
  if('dark' in d)dark=!!+d.dark;
  savePreferences(['ja','en','zh-CN'][lang],dark?'dark':'light',fun?'fun':'simple');
  appearance();layout();draw();settings();
 };
 listen('classic',()=>legacy('stageHome'));
}
function connectTools(){
 const host=document.getElementById('lessonHost');
 if(el('teach'))el('teach').hidden=!host?.shadowRoot;
 if(!host?.shadowRoot)return;
 const launcher=host.shadowRoot.getElementById('toolsLauncher');
 if(launcher)launcher.style.display='none';
}
window.addEventListener('load',()=>{
 connectTools();
 const root=document.getElementById('lessonHost')?.shadowRoot;
 if(root)new MutationObserver(onClock).observe(root,{subtree:true,attributes:true,attributeFilter:['open','hidden']});
});
function appearance(){
 document.body.classList.toggle('rd-on',active);
 document.body.classList.toggle('rd-fun',fun&&active);
 app.hidden=!active;connectTools();onClock();
}
function legacy(screen){
 modal.close();nav(false);active=false;appearance();mode(screen);window.scrollTo(0,0);scheduleFit();
}
function launch(){
 if(trial)return;
 lang=['ja','en','zh-CN'].indexOf(language);dark=skin==='dark';fun=effects==='fun';
 mode('stageHome');active=true;appearance();layout();if(!task)newItem(2,true);else draw();window.scrollTo(0,0);
}
function nav(open){
 app.classList.toggle('rd-open',open);
 el('menu').setAttribute('aria-expanded',String(open||(!wide&&innerWidth>=1130)));
 if(open)el('side').querySelector('button[aria-current=true]')?.focus({preventScroll:true});
}
function sidebar(){
 const totals=practice.snapshot().questions;
 const list=D.titles.map((title,i)=>{
  const count=totals.filter(t=>t.correct&&t.stage===i).length;
  return '<button data-topic="'+i+'" aria-current="'+(i===topic)+'"><small>'+two(i+1)+'</small><span>'+T(title)+'</span>'+(count?'<b>✓ '+count+'</b>':'<span class="rd-demo">'+notation(D.demos[i])+'</span>')+'</button>';
 }).join('');
 el('side').innerHTML='<div class="rd-sidehead">'+ic('list')+T('練習する分野|Practice topics|练习范围')+'<button id="rd-hide" aria-label="'+T(names.close)+'">'+ic('close')+'</button></div><div class="rd-list">'+list+'</div><div class="rd-extra"><button data-topic="-1" aria-current="'+(topic===-1)+'">'+ic('mix')+T(names.mix)+'</button><button data-topic="-2" aria-current="'+(topic===-2)+'" '+(mistakes.length?'':'disabled')+'>'+ic('reset')+T(names.review)+'<b>'+mistakes.length+'</b></button></div>';
 listen('hide',()=>nav(false));
 for(const b of el('side').querySelectorAll('[data-topic]'))b.onclick=()=>{
  nav(false);
  if(+b.dataset.topic===-1){chooseRange();return}
  if(+b.dataset.topic===topic)return;
  topic=+b.dataset.topic;bag=[];newItem(choose(),true);
 };
}
function layout(){
 txt('close','');el('close').innerHTML=ic('close');el('close').setAttribute('aria-label',T(names.close));
 el('top').innerHTML=iconButton('menu')+'<a href="../../" target="_blank" rel="noopener" class="rd-brand" aria-label="MANATY LAB"><img width="51" height="30" src="../../assets/brand/v0.9/manaty-symbol.svg" alt=""><span>MANATY LAB</span></a><button type="button" class="rd-title" id="rd-home" aria-label="ROOT LAB · '+T('ホームへ|Home|首页')+'">ROOT LAB</button><span class="rd-unit">'+T('中３　平方根|Square roots|平方根')+'</span><div class="rd-spacer"></div>'+iconButton('book',true)+iconButton('stats',true)+iconButton('expand')+iconButton('teach')+iconButton('gear');
 listen('home',()=>legacy('stageHome'));
 listen('menu',()=>{if(innerWidth>=1130){app.classList.remove('rd-focus');wide=!wide;app.classList.toggle('rd-wide',wide);fit();nav(false)}else nav(!app.classList.contains('rd-open'))});
 listen('expand',()=>{app.classList.toggle('rd-focus');nav(false);fit()});
 listen('teach',()=>document.getElementById('lessonHost')?.shadowRoot?.getElementById('toolsLauncher')?.click());listen('gear',settings);listen('book',lessonGuide);listen('stats',results);listen('veil',()=>nav(false));
 el('controls').innerHTML='<button id="rd-topic"></button><div class="rd-spacer"></div><div class="rd-modes">'+modeNames.map((v,i)=>'<button data-mode="'+i+'">'+T(v)+'</button>').join('')+'</div><select aria-label="'+T('難易度|Level|难度')+'" id="rd-level">'+titles.map((v,i)=>'<option value="'+(i+1)+'">'+T(v)+'</option>').join('')+'</select>';
 el('level').value=level;
 el('level').onchange=()=>{level=+el('level').value;newItem(task.kind,true)};
 listen('topic',()=>{if(innerWidth>=1130){wide=false;app.classList.remove('rd-wide','rd-focus');el('side').querySelector('[aria-current=true]')?.focus();fit()}else nav(true)});
 for(const b of el('controls').querySelectorAll('[data-mode]'))b.onclick=()=>{
  if(guide!==(+b.dataset.mode===0)){
   if(position<task.steps.length&&!finished){const t=saved;saved=entry;entry=t}
   guide=+b.dataset.mode===0;
  }
  quick=+b.dataset.mode===2;if(!finished)resetFeedback();draw();
 };
 sidebar();nav(false);connectTools();
}
function chooseRange(){
 const selected=pool.length?pool.slice():D.titles.map((_,i)=>i);
 sheet(names.mix,'<p>'+T('出題する分野を選ぼう。|Choose topics for your practice.|请选择练习范围。')+'</p><div class="rd-range">'+D.titles.map((t,i)=>'<label><input type="checkbox" value="'+i+'" '+(selected.includes(i)?'checked':'')+'>'+T(t)+'</label>').join('')+'</div><button id="rd-all" class="rd-full">'+T('全選択／解除|Select all / none|全选或清空')+'</button><button id="rd-begin" class="rd-full rd-check">'+T('この範囲で始める|Start|开始')+'</button>');
 const boxes=[...el('content').querySelectorAll('input')];
 const update=()=>{el('begin').disabled=!boxes.some(b=>b.checked)};
 for(const b of boxes)b.onchange=update;
 listen('all',()=>{const value=!boxes.every(b=>b.checked);for(const b of boxes)b.checked=value;update()});
 listen('begin',()=>{pool=boxes.filter(b=>b.checked).map(b=>+b.value);bag=[];topic=-1;modal.close();newItem(choose())});
}
function choose(){
 if(topic>=0)return topic;
 if(topic===-2){if(mistakes.length)return pick(mistakes);topic=task.kind;return topic}
 if(!bag.length)bag=Array.from(new Set(pool.length?pool:D.titles.map((_,i)=>i)));
 return bag.splice(Math.floor(Math.random()*bag.length),1)[0];
}
function pick(arr){return arr[Math.floor(Math.random()*arr.length)]}
function newItem(k,first=false){
 clock.setRunning(false);
 const key=k+'-'+level;
 const seen=previous[key]??=[];
 for(let i=0;i<24;i++){
  task=D.build(k,level,Math.floor(Math.random()*4294967296),first&&!i&&!seen.length);
  if(!seen.includes(task.expr+task.label))break;
 }
 seen.push(task.expr+task.label);if(seen.length>5)seen.shift();
 position=hintCount=0;entry=saved=feedback=tone='';hintShown=finished=wrong=false;stepMiss.clear();
 questionId='root-'+(++serial);practice.begin(questionId,k);onClock();sidebar();draw();
}
function prior(){
 if(!guide||!position||finished||current())return '';
 if(task.kind===2)return task.lines[0].split('=')[1]||'';
 if(task.kind===10)return task.lines.at(-1).split('=')[1]||'';
 return '';
}
function current(){return !finished&&guide?task.steps[position]:null}
function expect(){return current()?.value??task.ans}
function compare(){return ['<','>','='].includes(expect())}
function resetFeedback(){feedback='';tone='';hintShown=false}
function showFeedback(){
 const f=el('feedback');
 f.dataset.tone=tone;
 const str=hintShown?T(hintCount===1&&current()?.tip?current().tip:task.tips[hintCount-1]):T(feedback);
 f.textContent=finished&&tone==='good'?'':str;
 if(hintShown&&/^[\dr×□=+?().…≒\/-]+$/.test(str)){f.innerHTML=notation(str);fit()}
}

const guideText={
 root:'同じ値です。根号の中をさらに簡単にしよう。|Equal value. Simplify the radical further.|值相同。继续化简根式。',
 den:'同じ値です。分母の根号をなくそう。|Equivalent. Rationalize the denominator.|值相同。请有理化分母。',
 reduce:'同じ値です。分子と分母を約分しよう。|Equivalent. Reduce the fraction.|值相同。请约分。',
 collect:'同じ値です。同じ根号の項をまとめよう。|Equivalent. Collect like terms.|值相同。请合并同类根式。',
 one:'同じ値です。根号の前の１を省こう。|Equivalent. Omit the coefficient 1.|值相同。请省略系数 1。',
 zero:'０の平方根は１つ。± を外そう。|Zero has only one root. Remove ±.|零只有一个平方根。去掉 ±。',
 digits:'値は合っています。指定の小数の位まで書こう。|Correct value. Use the requested decimal places.|值正确。请按指定的小数位数作答。'
};
function draw(){
 const step=current(),s=practice.snapshot(),key=guide?0:quick?2:1;
 for(const b of el('controls').querySelectorAll('[data-mode]'))b.setAttribute('aria-pressed',String(+b.dataset.mode===key));
 el('topic').setAttribute('aria-label',T(D.titles[task.kind])+' · '+T(names.menu));el('topic').innerHTML='<small>'+two(task.kind+1)+'</small>'+T(D.titles[task.kind])+ic('chev');
 el('meta').innerHTML='<span><b>Q'+two(serial)+'</b> '+T(topic===-2?names.review:topic===-1?names.mix:titles[level-1])+'</span><span class="rd-combo">'+ic('fire')+s.combo+' '+T('コンボ|combo|连击')+'</span>';
 txt('label',task.label);
 el('expression').innerHTML=notation(task.expr);
 el('work').innerHTML=step?.work?notation(step.work):finished?notation(task.ans):prior()?notation(prior()):'';
 const last=task.steps.length;
 el('progress').innerHTML=finished?ic('tick')+' '+T(tone==='good'?'正解|Correct|正确':'解答|Answer|答案'):guide?
  '<strong>STEP '+(position+1)+' / '+(last+1)+'</strong><div class="rd-lines">'+Array.from({length:last+1},(_,i)=>'<i class="'+(i<=position?'on':'')+'"></i>').join('')+'</div>':
  '<strong>'+T(quick?modeNames[2]:modeNames[1])+'</strong>';
 txt('prompt',finished?(tone==='good'?(feedback||'正解！|Correct!|正确！'):'途中式を確認してみよう。|Check the working.|查看解题过程。'):(step?.prompt||task.ask));
 el('answer').setAttribute('aria-label',T('解答の入力|Answer|输入答案'));
 el('answer').hidden=finished;el('answer').onclick=()=>el('answer').focus();
 app.classList.toggle('rd-done',finished);
 const action=(k,icon='',suffix='')=>'<button id="rd-'+(k==='stats'?'history':k)+'">'+(icon?ic(icon):'')+T(names[k])+suffix+'</button>';
 el('actions').innerHTML=finished?action('retry','reset')+action('stats','stats'):action('hint','hint',' <small>'+hintCount+'/3</small>')+action('solution','book')+action('skip');
 if(finished){
  listen('retry',()=>newItem(task.kind));listen('history',results);
 }else{
  listen('hint',()=>{
   if(hintCount<3){hintCount++;practice.hint(questionId);hintShown=true}
   else hintShown=!hintShown;
   tone='tip';feedback='';el('hint').querySelector('small').textContent=hintCount+'/3';showFeedback();
  });
  listen('solution',()=>{practice.reveal(questionId);finish(false)});
  listen('skip',()=>{practice.skip(questionId);newItem(choose())});
 }
 txt('padTitle',finished?names.steps:compare()?'記号を選択|Choose a sign|选择符号':'解答入力|Input|输入');
 const pad=el('pad');
 pad.className=finished?'rd-finish':compare()?'rd-compare':'';
 if(finished){
  let lines=task.lines.slice();
  if(!lines.length)lines.push(task.ans);
  pad.innerHTML='<div class="rd-linesWork">'+lines.map((l,i)=>{
    const parts=l.split('=');
    if(l.length>15&&parts.length>1)return parts.map((e,j)=>'<div>'+notation((j?'=':'')+e)+'</div>').join('');
    return '<div class="'+(i===lines.length-1?'rd-last':'')+'">'+notation(l)+'</div>';
  }).join('')+'</div><button class="rd-check" id="rd-next">'+T(names.next)+ic('right')+'</button>';
  listen('next',()=>newItem(choose()));
 }else{
  const keys=compare()?['<','=','>']:['7','8','9','back','4','5','6','clear','1','2','3','±','0','r','/','.','+','-'];
  pad.innerHTML=keys.map(key=>{
   const label=({back:ic('back'),clear:'AC','/':T(names.fraction),r:'√','-':'−','<':'&lt;','>':'&gt;'})[key]||key;
   const title=key==='r'?'√':key==='/'?T(names.fraction):names[key]?T(names[key]):key;
   return '<button type="button" data-key="'+key+'" aria-label="'+title+'" class="'+(!/^\d$/.test(key)?'rd-fn':'')+'">'+label+'</button>';
  }).join('')+'<button id="rd-check" class="rd-check">'+T(step?'確認する|Check step|确认':names.submit)+ic('right')+'</button>';
  for(const b of pad.querySelectorAll('[data-key]'))b.onclick=()=>type(b.dataset.key);
  listen('check',check);
 }
 updateEntry();showFeedback();fit();
}
// Very long input wraps between terms, keeping each sign with its term.
function entryMarkup(raw){
 if(raw.length<14||!/[+-].+[+-]|.[+-]/.test(raw))return notation(raw);
 const terms=raw.match(/[+-]?[^+-]+|[+-]$/g);
 return terms.length>1?terms.map(notation).join(''):notation(raw);
}
function updateEntry(){
 if(finished)return;
 el('answer').classList.toggle('rd-blank',!entry);
 el('answer').innerHTML=entry?entryMarkup(entry):'<span>'+T(compare()?'記号を選ぼう|Choose a sign|选择符号':'ここに答えを入力|Enter your answer|输入答案')+'</span>';
 if(compare())for(const b of el('pad').querySelectorAll('button[data-key]'))b.setAttribute('aria-pressed',String(entry===b.dataset.key));
 fit();
}
function type(key){
 if(finished)return;
 if(key==='clear')entry='';
 else if(key==='back')entry=entry.slice(0,-1);
 else if(compare()){if(['<','=','>'].includes(key))entry=key;else return}
 else if(entry.length>=60)return;
 else if(/^\d$/.test(key)){
  if((entry.match(/\d+$/)?.[0].length||0)>=(entry.includes('.')?6:4))return;
  entry+=key;
 }else if(key==='r'&&!/[r.\d]*r\d*$/.test(entry.split(/[+\-/]/).at(-1))&&!entry.includes('.'))entry+='r';
 else if(key==='/'&&/\d$/.test(entry)&&!entry.split(/[+-]/).at(-1).includes('/')&&!entry.includes('.'))entry+='/';
 else if(key==='.'&&!entry.includes('.')&&!/[r/±+]/.test(entry))entry+=(entry===''||entry==='-'?'0':'')+'.';
 else if(key==='±'&&!/[+-]/.test(entry))entry=entry.startsWith('±')?entry.slice(1):'±'+entry;
 else if((key==='+'||key==='-')&&!entry.includes('±')){
  if(!entry){if(key==='-')entry='-'}
  else if(/[+-]$/.test(entry))entry=entry.slice(0,-1)+(entry.length===1&&key==='+'?'':key);
  else if(/\d$/.test(entry)&&entry.split(/[+-]/).filter(Boolean).length<4)entry+=key;
 }
 if(!hintShown){resetFeedback();showFeedback()}
 updateEntry();
}
function check(){
 if(finished)return;
 const step=current(),state=D.grade(entry,expect(),step?'expr':task.form);
 hintShown=false;tone='tip';
 if(state==='invalid')feedback=compare()?'記号を選んでから確認しよう。|Select a sign first.|请先选择符号。':!entry?'答えを入力しよう。|Enter an answer first.|请先输入答案。':/\/r?0+$/.test(entry)?'分母を０にはできません。|The denominator cannot be zero.|分母不能为零。':'入力が途中です。根号の中や分母を確かめよう。|Check your entry, radical or denominator.|请检查输入、根号或分母。';
 else if(state in guideText){guided.add(questionId);practice.hint(questionId);feedback=guideText[state]}
 else if(state==='correct'){
  if(step){
   position++;entry=position===task.steps.length?saved:'';if(position===task.steps.length)saved='';tone='good';
   feedback='その通り！　次の一手へ。|Correct. Continue!|正确，继续下一步。';
   draw();return;
  }
  practice.answer(questionId,true);finish(true);return;
 }else{
  wrong=true;stepMiss.add(step?position+1:0);practice.answer(questionId,false);
  if(!mistakes.includes(task.kind))mistakes.push(task.kind);
  el('meta').lastElementChild.innerHTML=ic('fire')+'0 '+T('コンボ|combo|连击');
  tone='error';
  feedback=state==='sign'?(expect().startsWith('±')?'正と負の両方を ± で答えよう。|Give both roots using ±.|用 ± 表示正负两个平方根。':'１つの値を答えよう。± は必要かな？|Give one value. Do you need ±?|只填一个值，需要 ± 吗？'):
   entry.replace(/^-/,'')===expect().replace(/^-/,'')?'大きさは合っています。符号を確認しよう。|Right magnitude. Check the sign.|大小正确，请检查符号。':
   task.kind===2&&position===0&&step?'割り切れる平方数のうち、いちばん大きい数を探そう。|Look for the largest square factor.|找最大的完全平方因数。':
   'もう一度考えよう。必要ならヒントを開けます。|Try again or open a hint.|再想一想，也可以查看提示。';
  sidebar();
 }
 showFeedback();
}
function finish(correct){
 finished=true;hintShown=false;
 const record=practice.snapshot().questions.at(-1);
 if(!correct&&!mistakes.includes(task.kind))mistakes.push(task.kind);
 if(correct&&!wrong&&!record.hint)mistakes=mistakes.filter(i=>i!==task.kind);
 history.push({task,wrong,correct,miss:[...stepMiss]});
 feedback=correct?(wrong?'解き直して正解！|Solved on retry!|重试成功！':record.hint?'ガイドを使って正解！|Solved with help!|借助提示答对了！':'自力で正解！|Solved without hints!|独立答对！'):'解答を見た問題は正答数に入りません。|Revealed answers are not scored as correct.|查看答案不计入答对数。';
 tone=correct?'good':'tip';onClock();sidebar();
 if(correct&&quick){newItem(choose());tone='good';feedback='正解！ 次の問題です。|Correct! Next question.|正确！下一题。';showFeedback();return}
 draw();
}

function lessonGuide(){
 // Do not give away the current answer in a worked example.
 let demo;
 for(let i=0;i<32;i++){
  demo=D.build(task.kind,level,(971+3457931*i)>>>0,false);
  if(demo.expr!==task.expr)break;
 }
 const rule=[
 '平方根をすべて答えるときは正と負を考えます。√ の値は０以上で、０の平方根は０だけです。|Positive numbers have two real square roots. The radical denotes only the nonnegative one. Zero has just one.|正数有正负两个平方根。算术平方根非负，零的平方根只有零。',
 '同符号の数は絶対値の２乗を比較。どちらも負なら大小を逆にします。|Compare squared magnitudes and reverse the order for two negatives.|同号时比较绝对值的平方，两个负数要反过来。',
 '平方数の因数を探し、２乗のもとになった正の数を根号の外に出します。|Find a square factor. Take its positive square root outside.|找完全平方因数，把它的算术平方根提到根号外。',
 '係数どうし、根号の中の数どうしをかけます。最後に平方数を探します。|Multiply the coefficients and radicands separately, then simplify.|分别相乘系数和被开方数，再化简。',
 '係数と根号の部分に分けて割り、分母に根号が残れば有理化します。|Divide coefficients and radicals separately. Rationalize if needed.|系数与根式分别相除，必要时有理化。',
 '分子と分母に同じ０でない数をかけても分数の値は変わりません。|Multiply numerator and denominator by the same nonzero value.|分子分母同乘非零数，分数值不变。',
 ...Array(3).fill('各項を簡単にして、同じ根号をもつ項の係数だけを計算します。|Simplify each term. Combine only like radicals.|先化简各项，再合并同类根式的系数。'),
 '分配法則を使います。２乗なら真ん中の項は２つの項の積の２倍です。|Distribute. When squaring, double the cross term.|使用分配律。完全平方时，中间项为两项乘积的两倍。',
 '乗除や有理化を先に行い、各項を簡単にしてから同じ根号をまとめます。|Multiply, divide and rationalize first. Then collect terms.|先乘除和有理化，再化简合并同类项。',
 '誤差は近似値から真の値を引いた数です。測定値の有効数字は最初の０でない数字から数えます。|Error equals approximation minus exact value. Count significant digits from the first nonzero digit.|误差等于近似值减真值。有效数字从第一个非零数字数起。'
 ];
 if(task.expr===demo.expr&&!finished){sheet(D.titles[task.kind],'<p>'+T(rule[task.kind])+'</p>');return}
 sheet(D.titles[task.kind],'<p>'+T(rule[task.kind])+'</p><h3>'+T('例題|Example|例题')+'</h3><p>'+T(demo.ask)+'</p><div class="rd-sample">'+notation(demo.expr)+demo.lines.map(s=>'<div>'+notation(s)+'</div>').join('')+'<div class="rd-last">'+notation(demo.ans)+'</div></div>'+
 '<button class="rd-full" id="rd-lessons">'+T('学習スライド・公式集|Lessons & formulas|课程和公式')+'</button><button class="rd-full rd-check" id="rd-resume">'+T(names.resume)+'</button>');
 listen('lessons',()=>legacy('lesson'));listen('resume',()=>modal.close());
}
function results(){
 clock.checkpoint();const s=practice.snapshot();
 const rows=[
  ['最終正答率|Final accuracy|最终正确率',s.rate===null?'—':Math.round(100*s.rate)+'%'],
  ['画面表示時間|Time on screen|页面显示时间',Math.floor(s.elapsedMs/1000)+T('秒| s|秒')],
  ['自力正解|Unaided|独立答对',s.selfCorrect],['ガイド利用正解|With guidance|提示后答对',s.hintCorrect],['形式ガイド利用|Form guidance|格式提示',guided.size],['解き直し正解|Solved on retry|重试答对',s.retryCorrect],['解答閲覧|Revealed|查看答案',s.answersViewed],['スキップ|Skipped|跳过',s.skipped],['最高コンボ|Best combo|最高连击',s.bestCombo]];
 const wrongCounts=new Map();
 for(const h of history)for(const k of h.miss){
  let key=k?h.task.steps[k-1]?.prompt:h.task.ask;
  wrongCounts.set(key,(wrongCounts.get(key)||0)+1);
 }
 const revisit=[...wrongCounts].sort((a,b)=>b[1]-a[1])[0];
 const activeTopics=[...new Set(s.questions.filter(r=>r.attempts||r.reveal||r.terminal==='skipped').map(r=>r.stage))];
 const has=mistakes.length>0;
 sheet(names.result,'<div class="rd-result"><strong>'+ (s.selfCorrect+s.hintCorrect+s.retryCorrect)+' / '+s.problems+'</strong>'+T('正答|correct|答对')+'　·　'+T('自力正答率|Unaided|独立正确率')+' '+(s.selfRate===null?'—':Math.round(100*s.selfRate)+'%')+'</div>'+
 rows.map(([t,v])=>'<div class="rd-row"><span>'+T(t)+'</span><b>'+v+'</b></div>').join('')+
 (activeTopics.length?'<h3>'+T('分野別の正答|By topic|各主题答对数')+'</h3>':'')+activeTopics.map(k=>{
  const list=s.questions.filter(r=>r.stage===k&&(r.attempts||r.reveal||r.terminal==='skipped'));
  return '<div class="rd-row">'+T(D.titles[k])+'<b>'+list.filter(r=>r.correct).length+' / '+list.length+'</b></div>';
 }).join('')+
 (revisit?'<h3>'+T('もう一度確かめたい手順|Step to revisit|值得复习的步骤')+'</h3><p>'+T(revisit[0])+' × '+revisit[1]+'</p>':'')+
 '<p>'+T('このタブ内の記録です。途中の入力を含めて１問として数えます。|For this tab only. Each problem counts once including its steps.|本标签页内的记录，分步也只算一题。')+'</p>'+
 (has?'<button id="rd-review" class="rd-full rd-check">'+T(names.review)+'　'+mistakes.length+'</button>':'')+'<button id="rd-resume" class="rd-full">'+T(names.resume)+'</button><button id="rd-end" class="rd-full">'+T('終了して新しい記録を始める|End and start a new session|结束并重新开始')+'</button>');
 listen('resume',()=>modal.close());
 if(has)listen('review',()=>{modal.close();topic=-2;newItem(choose())});
 listen('end',()=>{
  if(!confirm(T('今回の記録を終了し、０問から始めますか？|Start fresh and clear this session?|结束本次并从零开始吗？')))return;
  practice.end();practice=ManatyPracticeV1.createSession();guided.clear();mistakes=[];history=[];serial=0;previous={};topic=task.kind;modal.close();newItem(topic);
 });
}
document.addEventListener('keydown',event=>{
 if(!active||event.ctrlKey||event.altKey||event.metaKey||modal.open||toolsOpen())return;
 if(event.key==='Escape'){nav(false);return}
 if(event.target.tagName==='SELECT'||app.classList.contains('rd-open'))return;
 if(event.key==='Enter'){
  if(event.target.tagName==='BUTTON'&&!event.target.closest('#rd-pad'))return;
  event.preventDefault();if(!event.repeat)finished?newItem(choose()):check();return;
 }
 let key=({Backspace:'back',Delete:'clear',p:'±',P:'±',R:'r','√':'r','−':'-'})[event.key]||event.key;
 if(key==='back'||key==='clear'||/^[\d±r+.<>/=\-]$/.test(key)){event.preventDefault();type(key)}
});
for(const b of document.querySelectorAll('.rd-launch'))b.onclick=launch;
window.addEventListener('hashchange',()=>{
 if(location.hash==='#drill'&&!active&&!document.querySelector('dialog[open]'))launch();
});
if(location.hash==='#drill'||document.documentElement.hasAttribute('data-drill'))launch();
})();
