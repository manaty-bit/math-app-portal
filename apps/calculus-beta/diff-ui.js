// DIFF DRILL only. The two companion apps keep the original session/score engine.
(() => {
'use strict';
const modes = {
  sprint:['類題連打','同じ型で速く正確に','repeat'],
  formula:['公式マスター','公式を思い出す','book'],
  step:['ステップ学習','少しずつ難しく','steps'],
  lesson:['分野別レッスン','基本から入試まで','grid'],
  exam:['入試典型30','数学Ⅲの代表問題','pen'],
  mix:['ランダム演習','分野を伏せて挑戦','shuffle'],
  rush:['60秒チャレンジ','4択で瞬発力を磨く','clock'],
  review:['苦手克服','解き直しと新しい類題','rotate'],
  history:['学習記録','この端末での成長','chart']
};
const paths={
 repeat:'M4 11V8a3 3 0 0 1 3-3h13m-4-3 4 3-4 3M20 13v3a3 3 0 0 1-3 3H4m4 3-4-3 4-3',
 book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
 steps:'M3 19h6v-6h6V7h6M4 10l7-7M5 3h6v6',
 grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 pen:'M4 16 17 3l4 4L8 20l-5 1zM14 6l4 4M13 21h8',
 shuffle:'M3 6h3c6 0 6 12 12 12h3m-3-3 3 3-3 3M3 18h3c3 0 4-3 4-3m4-6s1-3 4-3h3m-3-3 3 3-3 3',
 clock:'M21 13a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 8v5l4 2M9 1h6',
 rotate:'M4 5v6h6M4 11a8 8 0 1 1 1 6',
 bolt:'M13.5 2 4 14h7L10 22l10-13h-7z',
 check:'m5 12 4 4L19 6',
 hint:'M9 18c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9zM10 22h4m-2-4v-6m-2-2 2 2 2-2',
 view:'M1.5 12s3.6-7 10.5-7 10.5 7 10.5 7-3.6 7-10.5 7S1.5 12 1.5 12ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 help:'M21 12A9 9 0 1 1 3 12a9 9 0 1 1 18 0M9.5 9a2.5 2.5 0 0 1 5 0c0 2-2.5 2-2.5 4M12 16h.01',
 chart:'M3 3v18h18M8 16v-3m5 3V7m5 9V4'
};
const icon=k=>'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths[k]+'"/></svg>';
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const button=(txt,cmd,cls='',attr='')=>'<button class="'+cls+'" data-act="'+cmd+'" '+attr+'>'+txt+'</button>';
const pref=load('diff.preferences'), store=load('diff.v2');
let canSave=true;
for(const k of ['weak','stats','seen','marks','best'])if(!store[k]||typeof store[k]!=='object'||Array.isArray(store[k]))store[k]={};
const persist=()=>{if(diffDemo)return;try{localStorage.setItem('calc3.training.diff.v2',JSON.stringify(store))}catch{canSave=false}};
const fun=()=>document.body.classList.toggle('fun',!!pref.fun);
fun();
let mode='sprint',format='write',amount=10,track=0,step=0,exam=0,bank=0,tier=-1;
let game=null,round=null,ended=null,lastSeries='',gradeName=()=>advanced?'数学Ⅲ':'数学Ⅱ';
const opt=(a,i)=>a.map((label,j)=>'<option value="'+j+'" '+(j===i?'selected':'')+'>'+esc(label)+'</option>').join('');
const picklist=(name,id,l,i)=>'<label class="field">'+name+'<select id="'+id+'">'+opt(l,i)+'</select></label>';
function pills(label,cmd,ls,v){
 return '<div class="pickrow"><b>'+label+'</b><nav aria-label="'+label+'">'+ls.map(([id,x])=>button(x,cmd+':'+id,id===v?'on':'','aria-pressed="'+(id===v)+'"')).join('')+'</nav></div>';
}
const fmts={write:'式入力',pick:'4択',blank:'穴埋め'};
const sect=(name)=>'<div class="row sect"><h1>'+name+'</h1>'+button('ホーム','main','soft')+'</div>';
// A centered KaTeX box can initially overflow on both sides. After the shared
// fit pass, use its full measured width and re-center once it fits.
function fitPractice(){
 if(!document.body.classList.contains('drilling'))return;
 for(const formula of app.querySelectorAll('.work .math')){
  const content=formula.querySelector('.katex-html');
  if(!content||!formula.clientWidth)continue;
  if(formula.scrollWidth>formula.clientWidth){
   const px=parseFloat(getComputedStyle(formula).fontSize);
   formula.style.fontSize=Math.max(14,Math.floor(px*(formula.clientWidth-4)/formula.scrollWidth))+'px';
  }
  content.parentNode.style.textAlign=formula.scrollWidth>formula.clientWidth?'left':'';
  if(formula.parentNode.id==='q'){
   const area=content.getBoundingClientRect();
   const width=Array.from(content.children).reduce((w,item)=>w+item.getBoundingClientRect().width,0);
   formula.closest('.questionFace').classList.toggle('wide',width>area.width*.7);
  }
 }
}
window.addEventListener('resize',fitPractice);
document.fonts.addEventListener('loadingdone',fitPractice);
pop.addEventListener('close',fitPractice);
function paint(html,where,scroll=true){
 app.innerHTML=html;document.body.classList.toggle('drilling',where==='question');
 fit();fitPractice();if(scroll)scrollTo(0,0);
}
function settingsPanel(){
 show('<div class="row"><h2>設定</h2>'+button('閉じる','close')+'</div>'+
 pills('配色','theme',[[0,'ライト'],[1,'ダーク']],+document.body.classList.contains('dark'))+
 pills('演出','fun',[[0,'SIMPLE'],[1,'FUN']],+!!pref.fun)+
 button(diffDemo?'通常モードに戻る':'先生モードで実演','demo','green')+'<small>先生モードでは学習履歴や設定を読み書きしません。切り替えると練習中の問題は終了します。</small><p>FUNでは正解と連続正解を色と短い動きで知らせます。</p><details><summary>使い方と採点</summary><p>式入力では導関数の右辺を入力します。log は自然対数です。関数が定義され、微分できる範囲で考えます。分母が 0 になる点を除きます。</p><p>ヒントは新しい段階を開くと1回。連続正解中は通算3回目でコンボが終了します。誤答でコンボは0に戻ります。ヒントを使った正解は自力正解とは分けます。解答を見ると復習に残ります。</p><p>展開・通分や一部の三角恒等式に対応しています。すべての別解を判定できるわけではありません。</p></details><small>日本語版 β 2.1　練習記録はこのブラウザ内に保存します。</small>');
}
const cfg=$('cfg');
cfg.insertAdjacentHTML('beforebegin','<details id="appSettings"><summary>設定</summary><div class="app-settings-menu"></div></details>');
document.querySelector('.app-settings-menu').append(cfg);
cfg.textContent='配色・演出・先生モード';if(diffDemo)document.querySelector('#appSettings summary').textContent='先生';cfg.onclick=()=>{$('appSettings').open=false;settingsPanel()};
document.addEventListener('click',e=>{if(!e.target.closest('#appSettings'))$('appSettings').open=false});
const previous=()=>Object.keys(store.weak).length;
function dashboard(){
 let head='<div class="row welcome"><h1>微分トレーニング</h1><small>数学Ⅱ・Ⅲ</small></div>';
 let cards=Object.entries(modes).map(([id,[label,sub,k]])=>button('<span class="emblem">'+icon(k)+'</span><span><b>'+label+'</b><small>'+(id==='review'&&previous()?previous()+'種類を復習':sub)+'</small></span><i>›</i>','go:'+id,'mode '+id)).join('');
 let rec=store.next;
 let resume=rec&&diffTracks[rec.track]?.steps?.[rec.step]?button('次のおすすめ　'+diffTracks[rec.track].name+' Lv.'+(rec.step+1)+'　›','resume','suggest green'):'';
 paint(head+'<div class="modes">'+cards+'</div>'+resume+
 '<div class="row note"><small>'+(diffDemo?'先生モード　':'この端末で ')+(Number(store.total)||0)+'問に挑戦</small>'+button('公式帳','book','soft')+'</div>','main');
}
function configure(redraw=false){
 const grade=pills('範囲','grade',[[0,'数学Ⅱ'],[1,'数学Ⅲ']],+advanced);
 let h=sect(modes[mode][0]), startText='',forms=['write','pick'],count=true,order=false;
 if(!['step','exam'].includes(mode))h+=grade;
 if(mode==='sprint'){
  activeNumbers=[1,2,3];cycleB=1;
  const list=makeSeries();if(!list[unit])unit=0;
  const u=list[unit];
  if(u.rows.every(r=>sprintBlank(r)))forms.push("blank");
  let samples=u.rows.map(r=>r.q);
  h+=picklist('練習する型　全'+list.length+'ジャンル','topic',list.map((g,i)=>String(i+1).padStart(2,'0')+'　'+g.name),unit);
  h+='<div class="preview"><small>出題例</small>'+M(samples.join('').length>57?samples[0]:samples.join('\\;,\\;'))+'</div>'+
    pills('係数','generate',[[0,'基本の数'],[1,'自動生成']],+generated);
  order=true;
  h+='<small>'+(generated?'1〜20から選んだ数を使います。':'1、2、3…と連続する数を使います。')+'</small>';
 }else if(mode==='formula'){
  const fs=diffFormulae.filter(f=>f.grade===(advanced?3:2));
  h+='<p>基本公式 '+fs.length+'種類。正解できなかった公式を優先します。</p>';
  forms.push('blank');order=true;
 }else if(mode==='step'){
  let t=diffTracks[track],u=t.steps[step];
  h+=picklist('学習テーマ','track',diffTracks.map(t=>'数学'+(t.grade===2?'Ⅱ':'Ⅲ')+'　'+t.name),track)+
    picklist('ステップ','level',t.steps.map((v,i)=>(store.marks[track+'.'+i]?'✓ ':'')+'Lv.'+(i+1)+'　'+v.label),step)+
    '<div class="preview"><small>出題例</small>'+M(viewQ(u.make(2)))+'</div>';
  forms.push('blank');count=!u.fixed;order=!u.fixed;
  if(u.fixed)startText='この1問に挑戦';
 }else if(mode==='exam'){
  let r=diffExams[exam];
  h+='<p>数学Ⅲの8分野から選んだ30題。出題頻度順ではありません。</p>'+
    picklist('開始する問題','exam',diffExams.map((x,i)=>(store.seen['e.'+i]?'✓ ':'')+(i+1)+'　'+x.name),exam)+
    '<div class="preview"><small>出題例</small>'+M(viewQ(r))+'</div>';
  order=true;
  if(shuffled)h+='<small>選択した問題を最初に出し、2問目から順番を混ぜます。</small>';
 }else if(mode==='lesson'){
  let a=course();if(!a[bank])bank=0;
  let g=a[bank];if(!g.items.some(r=>r.level===tier))tier=-1;
  h+=picklist('分野','bank',a.map(g=>g.name+'　'+g.items.filter(win).length+' / '+g.items.length),bank);
  h+=pills('難度','tier',[[-1,'全て'],...[...new Set(g.items.map(r=>r.level))].sort().map(j=>[j,levels[j]])],tier);
  h+='<div class="preview"><small>出題例</small>'+M(viewQ(g.items.find(r=>tier<0||r.level===tier)))+'</div>'+button('公式を確認','rule','soft');
 }else if(mode==='mix')h+='<p>分野名を隠し、選んだ範囲から出題します。紙で解いて最後の式だけ入力してもOKです。</p>';
 else if(mode==='rush'){
  count=false;forms=['pick'];format='pick';startText='60秒 スタート';
  h+='<p>4択の正解数に挑戦。間違えた問題は苦手克服に残ります。</p><b>最高記録　'+(state['top0'+advanced]||0)+'問</b>';
 }
 if(!forms.includes(format))format=forms[0];
 if(order)h+=pills('出題順','order',[[0,'順番どおり'],[1,'ランダム']],+shuffled);
 if(count)h+=pills('問題数','amount',[[5,'5問'],[10,'10問'],[0,mode==='exam'?'30問':'続ける']],amount);
 if(forms.length>1)h+=pills('解答','format',forms.map(k=>[k,fmts[k]]),format);
 if(format==='blank')h+='<small>空欄に入る整数を、符号も含めて答えます。</small>';
 if(mode==='lesson'){
  let n=course()[bank].items.filter(r=>tier<0||r.level===tier).length;
  if(amount&&n<amount)startText=n+'問 スタート';
 }
 countN=amount;choice=format==='pick';
 if(mode==='sprint'&&amount)h+='<small>全問自力正解の自己ベスト　'+(recordsFast[sprintBestKey()]?secstr(recordsFast[sprintBestKey()]):'記録なし')+'</small>';
 h+=button(startText||(amount?amount+'問 スタート':mode==='exam'?'30問 スタート':'終了まで続ける'),'start','primary go');
 paint('<article class="fastMenu">'+h+'</article>','config',!redraw);
}
function listBook(){
 const h=course().map((g,i)=>'<div class="hist"><b>'+g.name+'</b>'+M(g.rule)+'<p>'+esc(g.tip)+'</p>'+button('この分野を練習','study:'+i,'soft')+'</div>').join('');
 show('<div class="row"><h2>公式帳</h2>'+button('閉じる','close')+'</div>'+pills('範囲','bookGrade',[[0,'数学Ⅱ'],[1,'数学Ⅲ']],+advanced)+h);pop.scrollTop=0;
}


const baseRow=(r,o={})=>({...r,name:groups[r.group]?.name,rule:groups[r.group]?.rule,refs:groups[r.group]?.refs,code:'b.'+r.key,...o});
const numbered=(n,lim,from=1)=>Array.from({length:lim},(_,i)=>from+((n+i)%lim));
const examRow=i=>({...diffExams[i],code:'e.'+i});
const formulaRow=i=>({...diffFormulae[i],code:'f.'+i});
const stepRow=(i,j,n)=>{let t=diffTracks[i],u=t.steps[j];return {...u.make(n),name:t.name+'・'+u.label,n,code:'t.'+i+'.'+j}};
function sprintBlank(r){
 // Keep a complete math expression to the right of the coefficient.
 if(r.m!==0&&r.m!==6)return null;
 let x=r.ans.match(/^(-?)(\d*)(\\(?:cos|sin)|e\^|x(?:\^|$)|\()/);
 if(x&&!/[+\-]/.test(r.ans.slice(x[1].length+x[2].length).replace(/\([^()]*\)|\{[^{}]*\}/g,''))){
  return ['',x[1]+(x[2]||'1'),r.ans.slice(x[1].length+x[2].length)];
 }
 const f=r.ans.match(/^(-?)\\frac\{(\d+)\}(\{.*\})$/);
 if(f)return ['',f[1]+f[2],'\\frac{1}'+f[3]];
 if(/^-?\d+$/.test(r.ans))return ['',r.ans,''];
 return null;
}
const sprintBestKey=()=>format==='blank'?'blank.'+keyFast():keyFast();
const sprintRow=(g,i,r,grade=+advanced)=>({...r,blank:sprintBlank(r),name:g.name,code:'s.'+grade+'.'+i,b:cycleB});
function batch(previous){
 const length=amount||10;
 if(mode==='sprint'){
  let span=generated?20:10;
  activeNumbers=numbered(0,span);
  if(generated){
   activeNumbers=shuffle(activeNumbers).slice(0,length).sort((a,b)=>a-b);
   if(activeNumbers.join()===lastSeries){
    const v=numbered(0,20).find(x=>!activeNumbers.includes(x));
    activeNumbers[0]=v;activeNumbers.sort((a,b)=>a-b);
   }
   lastSeries=activeNumbers.join();
  }else activeNumbers=activeNumbers.slice(0,length);
  cycleB=generated?1+rand(8):1;
  let g=makeSeries()[unit],a=g.rows.map(r=>sprintRow(g,unit,r));
  if(!shuffled)return a;
  let out=shuffle(a);
  if(out.every((r,i)=>r===a[i]))out.push(out.shift());
  return out;
 }
 if(mode==='step'){
  let u=diffTracks[track].steps[step],a=numbered(0,8,2);
  if(shuffled)a=shuffle(a);
  return [...a,...a].slice(0,u.fixed?1:length).map(n=>stepRow(track,step,n));
 }
 if(mode==='exam'){
  let ids=numbered(exam,30,0);return (shuffled?[exam,...shuffle(ids.slice(1))]:ids).slice(0,amount||30).map(examRow);
 }
 if(mode==='formula'){
  const fs=diffFormulae.map((_,i)=>formulaRow(i)).filter(r=>r.grade===(advanced?3:2));
  const sorted=(shuffled?shuffle(fs):fs).sort((a,b)=>(!!store.weak[b.code]-!!store.weak[a.code])||(+!!store.seen[a.code]-+!!store.seen[b.code]));
  return [...sorted,...sorted].slice(0,length);
 }
 if(mode==='lesson'){
  let a=course()[bank].items.filter(r=>tier<0||r.level===tier);
  if(previous||a.every(win))a=shuffle(a);
  else a.sort((a,b)=>Number(win(a))-Number(win(b))||a.level-b.level);
  return a.slice(0,length).map(r=>baseRow(r));
 }
 if(mode==='rush')return shuffle(pool()).map(r=>baseRow(r));
 let a=shuffle(pool().map(r=>baseRow(r)));
 // Reserve only part of a mixed run for weak topics.
 let focus=a.filter(r=>store.weak[r.code]).slice(0,Math.floor(length/3));
 return shuffle([...focus,...a.filter(r=>!focus.includes(r)).slice(0,length-focus.length)]);
}
function fromWeak(code,other=false){
 const [kind,ii,jj]=code.split('.'),i=Number(ii),j=Number(jj);
 const v=store.weak[code];if(!v)return;
 if(kind==='t'&&diffTracks[i]?.steps[j]){
  let n=Number(v.n)||2;
  return stepRow(i,j,other?(n-1+rand(7))%8+2:n);
 }
 if(kind==='f'&&diffFormulae[i])return formulaRow(i);
 if(kind==='s'&&(i===0||i===1)){
  const prior=[advanced,cycleB,generated,activeNumbers];
  try{
   advanced=!!i;generated=true;cycleB=Number(v.b)||1;activeNumbers=[other?((v.n||1)+rand(19))%20+1:v.n||1];
   const g=makeSeries()[j];if(g)return sprintRow(g,j,g.rows[0],i);
  }finally{[advanced,cycleB,generated,activeNumbers]=prior}
 }
 let r=kind==='b'?groups[i]?.items.find(x=>x.key===i+'.'+j):kind==='e'&&diffExams[i]?examRow(i):null;
 if(!r)return;
 if(other){
  const a=groups[r.group].items.filter(o=>o.m===r.m&&o.q!==r.q&&o.level===r.level);
  if(a.length)return baseRow(pick(a));
 }
 return kind==='b'?baseRow(r):r;
}
function weakList(){
 return Object.keys(store.weak).filter(k=>/^[sbtfe]\.\d+(\.\d+)?$/.test(k)).map(k=>fromWeak(k)).filter(Boolean);
}
function reviewPage(){
 let a=weakList();
 if(format==='blank')format='write';
 let h=sect('苦手克服');
 if(!a.length)h+='<p>復習する問題はありません。誤答した問題と、解答を見た問題をここに残します。</p>'+button('類題連打へ','go:sprint','primary');
 else h+='<p>自力で正解すると一覧から外れます。変えられる型には、新しい類題も続きます。</p>'+
 pills('解答','format',[['write','式入力'],['pick','4択']],format)+button('まとめて復習（最大5種類）','weak:all','primary')+
 a.map(r=>button('<b>'+esc(r.name)+'</b>'+M(viewQ(r)),'weak:'+r.code,'hist')).join('');
 paint('<article class="stack result">'+h+'</article>','review');
}
function beginReview(id){
 let a=id==='all'?shuffle(weakList()).slice(0,5):[fromWeak(id)];
 const more=a.map(r=>fromWeak(r.code,true)).filter((r,i)=>r&&r.q!==a[i].q);
 start([...a,...more],'復習');
}
function recommendations(){
 if(mode==='step'&&!game.retry&&game.log.length){
   const t=diffTracks[track];
   store.next={track,step};
   if(game.log.every(x=>x.status==='self')&&game.goal&&game.log.length===game.goal){
    store.marks[track+'.'+step]=1;
    if(step+1<t.steps.length)store.next.step++;
    else delete store.next;
   }
 }
}
function titleFor(a){
 if(mode==='sprint'||mode==='step'||mode==='lesson')return a[0].name+(mode==='lesson'&&tier>=0?'・'+levels[tier]:'');
 if(mode==='review')return '苦手克服';
 return (mode==='exam'?'':gradeName()+' ')+modes[mode][0];
}
function start(rows,retry=''){
 if(pop.open)pop.close();
 let a=rows||batch(false);
 if(!a.length)return;
 let endless=!rows&&!amount&&['sprint','formula','mix','lesson','step'].includes(mode)&&!(mode==='step'&&diffTracks[track].steps[step].fixed);
 game={log:[],tips:0,peak:0,retry,name:titleFor(a),goal:endless?0:a.length,fast:mode==='rush'&&!retry,started:performance.now(),offset:0};
 queue=a;pos=combo=0;active=true;finished=false;
 game.fmt=retry&&mode==='rush'?'pick':format;
 game.signature=[mode,game.fmt,mode==='review'?'all':+advanced,game.goal,mode==='sprint'?unit+'.'+(+generated):mode==='lesson'?bank+'.'+tier:mode==='step'?track+'.'+step:mode==='exam'?exam:'',+shuffled].join('/');
 nextQuestion();
 clearInterval(timer);game.started=round.at=performance.now();timer=setInterval(refreshTime,120);refreshTime();
}
function refreshTime(){
 if(!active||!game)return;
 let t=performance.now()-game.started;
 if(game.fast&&t>=60000)return finish();
 if(game.fast&&$('countdown'))$('countdown').style.width=(100-t/600)+'%';
 if($('watch'))$('watch').textContent=game.fast?Math.ceil((60000-t)/1000)+'秒':(t/1000).toFixed(1)+'秒';
}
// The track describes finished attempts. Highlight the active slot only while answering.
function progressTrack(){
 if(game.fast)return '<span class="track timed" aria-hidden="true"><i id="countdown"></i></span>';
 const n=game.log.length, currentNo=round.locked?n:n+1;
 const count='<strong>'+currentNo+'</strong>'+(game.goal?' / '+game.goal:' 問目');
 if(!game.goal||game.goal>30)return count;
 const slots=Array.from({length:game.goal},(_,i)=>{
   const result=game.log[i]?.status;
   const state=result==='self'?'earned':result?'assisted':i===currentNo-1?'now':'';
   const name=result?labels[result]:state?'解答中':'未解答';
   return '<i class="'+state+'" title="第'+(i+1)+'問　'+name+'"></i>';
 });
 return count+'<span class="track" aria-hidden="true">'+slots.join('')+'</span>';
}
function playHeader(){
 const [label,,glyph]=modes[mode];
 const subtitle=mode==='sprint'||mode==='lesson'?game.name:mode==='step'?diffTracks[track].name+' Lv.'+(step+1):'';
 const context=mode==='review'?'':game.retry||subtitle.replace(/ (sin|cos|tan|log)$/,'');
 return '<div class="playtop">'+
  '<div class="sessionName">'+icon(glyph)+'<b>'+label+'</b>'+(context?'<small>'+esc(context)+'</small>':'')+'</div>'+
  '<div id="progress">'+progressTrack()+'</div>'+
  '<span class="time">'+icon('clock')+'<span id="watch"></span></span>'+
  '<span class="streak">'+icon('bolt')+'<span id="combo"></span></span>'+button('終了','end')+'</div>';
}
function promptFor(r){
 if(r.m===3)return '媒介変数で表された曲線の導関数を <i>t</i> で表せ';
 if(r.m===4)return '陰関数の導関数を <i>x</i>、<i>y</i> で表せ';
 if(r.m===5)return '陰関数の第2次導関数を <i>x</i>、<i>y</i> で表せ';
 return r.m===6?'第2次導関数を求めよ':'導関数を求めよ';
}
function prefix(r){return r.m===6?"f''(x)=":r.m===0?"f'(x)=":r.m===5?'\\frac{d^2y}{dx^2}=':'\\frac{dy}{dx}='}
function numPad(){
 return '<div class="digits">'+['1','2','3','4','5','6','7','8','9','−','0','⌫'].map(k=>button(k,'digit:'+k,/^\d$/.test(k)?'':'soft')).join('')+'</div>';
}
function blankMarkup(r){
 let [l,,right]=r.blank;
 return '<div class="fillin">'+M(prefix(r)+l)+'<input id="digit" inputmode="none" type="text" maxlength="7" aria-label="空欄に入る整数" autocomplete="off">'+(right?M(right):'')+'</div>';
}
function nextQuestion(feedback=''){
 if(pos>=queue.length){
   if(game.goal)return finish();
   queue=batch(true);pos=0;
 }
 let r=current=queue[pos],kind=game.fmt;
 s='';active=true;finished=false;writing=kind==='write';editor=null;
 round={r,hints:0,miss:false,at:performance.now(),choice:[],locked:false};
 let head=playHeader();
 let entry=kind==='write'?'<div class="sheet"><span class="prefix">'+M(prefix(r))+'</span><math-field id="entry" inputmode="none" math-virtual-keyboard-policy="manual" aria-label="導関数の右辺"></math-field></div>':kind==='blank'?blankMarkup(r):'';
 let action=kind==='pick'?'正しい式を選ぼう':kind==='blank'?'空欄に入る整数を答えよう':'右辺の式を入力しよう';
 const guide=kind==='write'?button(icon('help')+'入力ガイド','guide'):'';
 const note=feedback?'前問　'+feedback+'　'+(game.log.at(-1).ms/1000).toFixed(1)+'秒':action;
 const info='<div class="writerNote"><div id="msg" role="status" class="'+(feedback?'good':'')+'">'+note+'</div></div>';
 const label='<div class="entryTitle">'+icon(kind==='pick'?'grid':'pen')+'<span>'+fmts[kind]+'</span>'+guide+'</div>';
 let keypad='';
 if(kind==='write'){
  keypad=drawPad(r).replace('data-key="frac"','aria-label="分数" data-key="frac"').replace('data-key="pow"','aria-label="指数" data-key="pow"');
 }else if(kind==='pick'){
  round.choice=shuffle([r.ans,...r.wrong]);
  keypad='<div class="options">'+round.choice.map((o,i)=>button('<span class="optionNo">'+(i+1)+'</span>'+M(o),'pick:'+i)).join('')+'</div>';
 }else keypad=numPad();
 let foot=game.fast?'':'<div class="foot">'+button(icon('hint')+'ヒント','tip')+button(icon('view')+'解答を見る','answer')+(kind==='pick'?'':button(icon('check')+'答え合わせ','submit','primary'))+'</div>';
 const question='<div class="questionFace"><p>'+promptFor(r)+'</p><div id="q">'+M(viewQ(r))+'</div></div>';
 const response='<div class="response">'+label+entry+info+(game.fast?'':'<small id="tipStatus"></small>')+'</div>';
 paint(head+'<div class="panel work"><article class="practice">'+question+response+'</article><article id="controls">'+keypad+foot+'</article></div>','question');
 if(writing){
   enterPad(r);
   const sheet=editor.closest('.sheet');
   sheet.addEventListener('click',e=>{if(!round.locked&&e.target!==editor)editor.focus({preventScroll:true})});
 }
 if(kind==='blank'){
  $('digit').oninput=()=>{s=$('digit').value;msg('')};
  $('digit').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();checkAnswer()}};
 }
 status();refreshTime();
}
function status(){
 if($('combo'))$('combo').textContent=combo+' 連続';
 if($('tipStatus')){
  const remaining=3-game.tips;
  const caption=combo?'ヒントあと'+remaining+'回でコンボ終了':'連続正解中はヒント3回でコンボ終了';
  $('tipStatus').innerHTML='<span class="tipDots" aria-hidden="true">'+[1,2,3].map(i=>'<i class="'+(i<=remaining?'lit':'')+'"></i>').join('')+'</span>'+caption;
 }
 if(round.locked){
   $('progress').innerHTML=progressTrack();
   $('tipStatus')?.setAttribute('hidden','');
 }
}


function stopCombo(){combo=0;game.tips=0;status()}
function stageRule(r){
 if(r.rule)return r.rule;
 if(r.m===6)return "f''(x)=(f'(x))'";
 if(r.m===3)return '\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}';
 if(r.m===4)return "(xy)'=y+xy',\\quad (y^2)'=2yy'";
 if(/対数微分/.test(r.name))return 'y=u^v,\\quad\\log y=v\\log u';
 if(/1次関数/.test(r.name))return "(ax+b)'=a";
 if(/正弦の累乗|余弦の累乗|分数乗|べき|次の単項|1次式の/.test(r.name))return "(u^n)'=nu^{n-1}u'";
 if(/対数の累乗/.test(r.name))return "(u^n)'=nu^{n-1}u'";
 if(/商/.test(r.name))return "\\left(\\frac{u}{v}\\right)'=\\frac{u'v-uv'}{v^2}";
 if(/積/.test(r.name))return "(uv)'=u'v+uv'";
 if(/整数乗/.test(r.name))return "(u^n)'=nu^{n-1}u'";
 if(/対数と指数の合成/.test(r.name))return "(\\log u)'=\\frac{u'}{u}";
 if(/正弦|負の角|分数の角/.test(r.name))return "(\\sin u)'=u'\\cos u";
 if(/余弦/.test(r.name))return "(\\cos u)'=-u'\\sin u";
 if(/正接/.test(r.name))return "(\\tan u)'=\\frac{u'}{\\cos^2 u}";
 if(/対数/.test(r.name))return "(\\log u)'=\\frac{u'}u";
 if(/一般の指数/.test(r.name))return "(a^x)'=a^x\\log a";
 if(/指数/.test(r.name))return "(e^u)'=u'e^u";
 if(/平方根/.test(r.name))return "(\\sqrt{u})'=\\frac{u'}{2\\sqrt{u}}";
 return "(ax^n)'=anx^{n-1},\\quad(c)'=0";
}
function hintDialog(more=false){
 if(game.fast||round.locked)return;
 if(round.hints===0||more&&round.hints<3){
  round.hints++;
  if(combo&&++game.tips===3)stopCombo();
  status();
 }
 let r=current;
 // When the formula itself is the answer, coach recall without showing the derivative.
 const simple={
  '\\sin x':['三角関数のグラフを思い出そう。','原点での接線の傾きは正です。'],
  '\\cos x':['三角関数のグラフを思い出そう。','原点で傾きは0。原点の少し右では減少します。'],
  '\\tan x':['正弦と余弦の商に直してみよう。','商の微分を使い、分子を三角関数の相互関係で整理しよう。'],
  'e^x':['指数関数は底によって係数が変わります。','底の自然対数がどんな値か考えよう。'],
  '\\log x':['指数関数の逆関数です。','両辺を指数関数の形に直し、両辺を微分しよう。'],
  '\\frac{1}{x}':['負の整数乗に直そう。','指数を係数に掛けたときの符号を確かめよう。']
 }[r.q]||(/^\d+$/.test(r.q)?['グラフは水平な直線です。','横に1進むと高さはどれだけ変わりますか。']:null);
 const point=simple?simple[0]:M(stageRule(r));
 show('<div class="row"><h2>ヒント '+round.hints+' / 3</h2>'+button('閉じる','close')+'</div>'+
 M(viewQ(r))+'<p>① '+esc(r.name)+'　'+(r.m===3?'まず x と y を t で微分します。':r.m===4||r.m===5?'y も x の関数とみて、両辺を微分します。':r.m===6?'まず1回微分した式を書きます。':'式の一番外側に使う公式を考えます。')+'</p>'+
 (round.hints>=2?'<p>② '+(simple?'思い出す手掛かり':'使う公式')+'</p>'+point:'')+
 (round.hints>=3?'<p>③ '+esc(simple?simple[1]:r.hint)+'</p>':button('次のヒント'+(combo?'（あと'+(3-game.tips)+'回でコンボ終了）':''),'moreTip','soft'))+
 button('問題に戻る','close','primary'));
}
function trackWeak(r,passed){
 if(passed&&!game.retry&&game.log.some(l=>l.r.code===r.code&&(l.miss||l.status==='shown')))return;
 if(r.key){
  delete store.weak['b.'+r.key];
  const ex=diffExams.findIndex(x=>x.key===r.key);
  if(ex>=0)delete store.weak['e.'+ex];
 }
 if(!passed)store.weak[r.code]={n:r.n,b:r.b};
 else {delete store.weak[r.code];store.seen[r.code]=true}
 if(r.key){state[r.key]=passed?1:2;save('practice96',state)}
 persist();
}
function wrongAttempt(){
 round.miss=true;stopCombo();trackWeak(current,false);
 msg('もう一度、符号と係数を確認しよう。','wrong');
}
function checkAnswer(){
 if(!active||round.locked||finished||game.fmt==='pick')return;
 if(game.fmt==='blank'){
   let v=$('digit').value.trim().normalize('NFKC').replace('−','-');
   if(!/^[+-]?\d+$/.test(v))return msg('符号を含めて整数を入力しよう。');
   if(Number(v)!==Number(current.blank[1]))return wrongAttempt();
 }else{
   const [ok,note]=diffJudge(editor.value,current);
   if(ok===0)return msg(note);
   if(ok!==1)return wrongAttempt();
 }
 complete('ok');
}
function choose(n,el){
 if(!active||round.locked||finished||game.fmt!=='pick')return;
 if(game.fast&&performance.now()-game.started>=60000)return finish();
 let correct=round.choice[n]===current.ans;
 if(!correct){
  wrongAttempt();
  if(!game.fast){el.disabled=true;el.classList.add('wrong');el.querySelector('.optionNo').textContent='再考';return}
 }
 complete(correct?'ok':'wrong');
}
function complete(kind){
 if(round.locked||!active)return;
 round.locked=true;writing=false;finished=true;
 let r=current, statusKey=kind==='reveal'?'shown':kind==='wrong'?'wrong':round.miss?'retry':round.hints?'hint':'self';
 let good=statusKey==='self';
 if(good){game.peak=Math.max(game.peak,++combo);trackWeak(r,true)}
 else if(statusKey==='shown')trackWeak(r,false);
 game.log.push({r,status:statusKey,ms:performance.now()-round.at,miss:round.miss});
 let text=good?'正解！':statusKey==='retry'?'再挑戦で正解！':statusKey==='hint'?'正解！ ヒント使用':statusKey==='wrong'?'復習に追加':'解答を確認';
 if((mode==='sprint'||mode==='rush'||mode==='mix'||mode==='formula'||mode==='review')&&kind!=='reveal'){
  pos++;nextQuestion(text);if(statusKey==='wrong'&&active)$('msg').className='wrong';return;
 }
 status();msg(text,kind==='reveal'?'':'good');
 if(editor){editor.readOnly=true;editor.blur()}
 if($('digit'))$('digit').disabled=true;
 let end=game.goal&&pos+1===queue.length;
 $('controls').innerHTML='<div class="stack"><small>解答例</small>'+M(prefix(r)+r.ans)+'<p>'+esc(r.hint)+'</p>'+
 button(end?'結果を見る':'次の問題へ','advance','primary')+
 '<details><summary>公式を確認</summary>'+M(stageRule(r))+(r.refs?.length?'<small>分野別の参考資料</small>'+longLinks(r.refs):'')+'</details></div>';
 $('controls').querySelector('details').addEventListener('toggle',()=>{fit();fitPractice()});
 fit();fitPractice();
}
const labels={self:'自力正解',retry:'再挑戦で正解',hint:'ヒントで正解',wrong:'誤答',shown:'解答を確認'};
function finish(){
 if(!active)return;
 if(pop.open)pop.close();
 clearInterval(timer);active=writing=false;finished=true;editor=null;s='';
 if(!round.locked&&round.miss)game.log.push({r:current,status:'wrong',ms:performance.now()-round.at,miss:true});
 let logs=game.log,n=logs.length;
 if(!n&&!game.fast)return back();
 let totalMs=game.fast?Math.min(60000,performance.now()-game.started):logs.reduce((m,x)=>m+x.ms,0);
 let earned=logs.filter(x=>x.status==='self').length;
 let correct=logs.filter(x=>['self','retry','hint'].includes(x.status)).length;
 let errors=logs.filter(x=>x.miss||x.status==='shown'),tips=logs.filter(x=>x.status==='hint').length;
 let best=false,record='';
 if(game.fast){
  let k='top0'+advanced;state[k]=Math.max(state[k]||0,earned);save('practice96',state);record='60秒の最高記録　'+state[k]+'問';
 }
 if(!game.retry&&mode==='sprint'&&game.goal&&earned===game.goal){
  let k=sprintBestKey();best=!recordsFast[k]||totalMs<recordsFast[k];
  if(best){recordsFast[k]=totalMs;save('series1',recordsFast)}
  record=(best?'自己ベスト更新！　':'自己ベスト　')+secstr(recordsFast[k]);
 }
 let prior=store.stats[game.signature];
 let summary={name:game.name,fmt:game.fmt,n,earned,correct,peak:game.peak,ms:Math.round(totalMs),date:new Date().toLocaleDateString('ja-JP'),tips};
 store.total=(Number(store.total)||0)+n;
 if(!game.retry&&n){
  store.stats[game.signature]=summary;
  store.recent=[summary,...(Array.isArray(store.recent)?store.recent:[])].slice(0,20);
  recommendations();
 }
 persist();ended=summary;
 let controls='';
 if(errors.length)controls+=button('同じ問題を解き直す（'+errors.length+'問）','retry','primary');
 const after=mode==='step'&&store.next?.track===track&&store.next.step===step+1;
 if(after)controls+=button('全問自力正解！ 次の段階へ','resume','primary');
 if(errors.some(x=>store.weak[x.r.code]))controls+=button('苦手克服で練習','go:review','green');
 controls+=button('もう一度','again','soft')+button('結果を画像で保存','image')+button('練習メニューへ','back');
 const hist=logs.map((l,i)=>'<div class="hist"><div class="row"><b class="'+(l.status==='self'?'good':l.miss?'wrong':'')+'">'+(i+1)+'　'+labels[l.status]+'</b><small>'+secstr(l.ms)+'</small></div>'+M(viewQ(l.r))+M(prefix(l.r)+l.r.ans)+'<details><summary>考え方と公式</summary><p>'+esc(l.r.hint)+'</p>'+M(stageRule(l.r))+'</details></div>').join('');
 let prev=prior&&!game.retry&&prior.n===n?'<small>同じ条件の前回　自力 '+Number(prior.earned)+' / '+n+'　'+secstr(prior.ms)+'</small>':'';
 paint('<article class="result stack">'+sect('練習結果')+'<span class="tag">'+esc(game.name)+'　'+fmts[game.fmt]+' '+game.retry+'</span>'+
  '<div class="score"><h2>自力正解　'+earned+' / '+n+'</h2><p>正解 '+correct+'問　ヒントで正解 '+tips+'問　最高 '+game.peak+' 連続</p><p>'+secstr(totalMs)+(n?'　平均 '+secstr(totalMs/n)+' / 問':'')+'</p>'+prev+'</div>'+
  (record?'<b class="good">'+record+'</b>':'')+(errors.length?'<p>誤答・解答を見た問題　'+errors.length+'問</p>':'')+
  controls+'<small id="imgMsg">'+(diffDemo?'先生モードの記録は保存しません。':canSave?'記録はこのブラウザ内のみに保存します。':'端末に保存できないため、この画面で画像を保存してください。')+'</small>'+hist+'</article>','result');
}
function exportImage(){
 if(!ended)return;
 const c=document.createElement('canvas');c.width=1600;c.height=1000;
 const ctx=c.getContext('2d'),z=ended;
 function line(text,x,y,sz,col='#25303C'){
  ctx.fillStyle=col;ctx.font='bold '+sz+'px system-ui,sans-serif';ctx.fillText(text,x,y,1390);
 }
 ctx.fillStyle='#f3f4f6';ctx.fillRect(0,0,1600,1000);ctx.fillStyle='white';ctx.fillRect(42,42,1516,916);
 line('MANATY LAB     /     DIFF DRILL',105,149,39,'#285A91');line('微分の学習記録',105,277,74);line(z.name+'　'+fmts[z.fmt],105,385,47);
 line('自力正解　'+z.earned+' / '+z.n+' 問',105,591,100,'#19634E');
 line('正解 '+z.correct+'問　　最高 '+z.peak+' 連続　　'+secstr(z.ms),105,739,50);
 line(z.date,105,892,38,'#4E6071');
 c.toBlob(blob=>{if(!blob){$('imgMsg').textContent='画像を保存できませんでした。';return}
 const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='DIFF-DRILL.png';a.click();setTimeout(()=>URL.revokeObjectURL(url),30000);
 if($('imgMsg'))$('imgMsg').textContent='画像の保存を開始しました。'},'image/png');
}
function history(){
 const rows=Array.isArray(store.recent)?store.recent:[];
 let h=sect('学習記録')+'<p>'+(diffDemo?'先生モードの一時記録':'この端末の記録')+'　新しい順に20回分</p>';
 if(!rows.length)h+='<small>練習を終えると記録が表示されます。</small>';
 h+=rows.map(v=>'<div class="hist"><small>'+esc(v.date)+'　'+esc(fmts[v.fmt])+'</small><h3>'+esc(v.name)+'</h3><p>自力 '+Number(v.earned)+' / '+Number(v.n)+'　正解 '+Number(v.correct)+'問　'+secstr(v.ms)+'</p></div>').join('');
 paint('<article class="result stack">'+h+'</article>','history');
}
function back(){
 if(mode==='review')return reviewPage();
 if(mode==='history')return dashboard();
 configure();
}
function go(id){
 if(pop.open)pop.close();
 mode=id;
 if(id==='history')return history();
 if(id==='review')return reviewPage();
 if(id==='step')advanced=diffTracks[track].grade===3;
 if(id==='exam')advanced=true;
 if(id==='lesson')bank=0;
 if(id==='formula')format='pick';
 else if(id==='step')format='blank';
 else format=id==='rush'?'pick':'write';
 if(id==='sprint')amount=10;else amount=5;
 configure();
}
function resume(){
 if(!store.next)return;
 track=store.next.track;step=store.next.step;go('step');
}
function askEnd(){
 if(!active)return;
 if(round.locked&&game.goal&&pos+1===queue.length)return finish();
 show('<h2>練習を終了しますか？</h2><p>ここまでに解答した問題を集計します。</p>'+button('練習を続ける','close','primary')+button('終了する','finish'));
}
function dispatch(e){
 const el=e.target.closest('[data-act]');if(!el||el.disabled)return;
 const [cmd,x]=el.dataset.act.split(':'),n=Number(x);
 switch(cmd){
  case 'close':return pop.close();
  case 'demo':{
   if(active&&!leave())return;
   const url=new URL(location.href);
   if(diffDemo)url.searchParams.delete('teacher');else url.searchParams.set('teacher','1');
   location.replace(url.href);return;
  }
  case 'theme':document.body.classList.toggle('dark',!!n);save('color',{dark:!!n});return settingsPanel();
  case 'fun':pref.fun=!!n;save('diff.preferences',pref);fun();return settingsPanel();
  case 'main':return dashboard();
  case 'go':return go(x);
  case 'grade':advanced=!!n;unit=bank=0;tier=-1;break;
  case 'order':shuffled=!!n;break;
  case 'generate':generated=!!n;break;
  case 'amount':amount=n;break;
  case 'format':format=x;if(mode==='review')return reviewPage();break;
  case 'tier':tier=n;break;
  case 'resume':return resume();
  case 'book':return listBook();
  case 'bookGrade':advanced=!!n;unit=bank=0;tier=-1;return listBook();
  case 'study':pop.close();bank=n;tier=-1;mode='lesson';amount=5;format='write';break;
  case 'rule':{
    let g=course()[bank];return show('<h2>'+g.name+'</h2>'+M(g.rule)+'<p>'+esc(g.tip)+'</p>'+button('閉じる','close'));
  }
  case 'start':return start();
  case 'weak':return beginReview(x);
  case 'tip':return hintDialog();
  case 'moreTip':return hintDialog(true);
  case 'guide':return showHelp();
  case 'submit':return checkAnswer();
  case 'answer':return complete('reveal');
  case 'pick':return choose(n,el);
  case 'digit':{
   let a=$('digit');
   a.value=x==='⌫'?a.value.slice(0,-1):x==='−'?(a.value.startsWith('-')?a.value.slice(1):'-'+a.value):a.value.length<7?a.value+x:a.value;
   s=a.value;msg('');return;
  }
  case 'advance':if(round.locked){pos++;nextQuestion()}return;
  case 'end':return askEnd();
  case 'finish':return finish();
  case 'back':return back();
  case 'again':return mode==='review'?reviewPage():start();
  case 'retry':return start(game.log.filter(l=>l.miss||l.status==='shown').map(l=>l.r),'解き直し');
  case 'image':return exportImage();
 }
 configure(true);
}
app.addEventListener('click',dispatch);pop.addEventListener('click',dispatch);
app.addEventListener('change',({target})=>{
 const i=Number(target.value);
 switch(target.id){
  case 'topic':unit=i;break;
  case 'track':track=i;step=0;advanced=diffTracks[track].grade===3;break;
  case 'level':step=i;break;
  case 'exam':exam=i;break;
  case 'bank':bank=i;tier=-1;break;
  default:return;
 }
 configure(true);
});
window.submit=checkAnswer;
window.leave=()=>!active||confirm('練習を終了して移動しますか？');
window.home=()=>{active=writing=false;clearInterval(timer);editor=null;dashboard()};
for(const g of groups.filter(g=>g&&(g.i<8||g.i>=16&&g.i<23))){
 for(const r of g.items)if(review(r)&&!store.weak['b.'+r.key]&&!store.weak['e.'+diffExams.findIndex(x=>x.key===r.key)])store.weak['b.'+r.key]={};
}
dashboard();
})();

