'use strict';
const quadAwards=(()=>{
 const api=window.ManatyAchievementV1, key='manaty.quad.awards.v1';
 const tr=(ja,en,zh)=>({en,'zh-CN':zh}[document.documentElement.lang]||ja);
 const plans={
  squares:[1,1,1,2,2,2], factors:[3,3,3,4,4,4], formula:[5,5,5,5,6,6,6,6], cross:[9,9,9,8,8,8],
  final:[1,1,2,3,4,4,5,5,6,6,7,7,9,8]
 };
 const title=id=>({
  squares:tr('平方根の利用・かたまり','Square roots and grouped expressions','平方根与整体法'),
  factors:tr('因数分解と方程式','Factoring and equations','因式分解与方程'),
  formula:tr('解の公式・偶数版','Quadratic formula and even coefficients','求根公式与偶数系数'),
  cross:tr('たすき掛けと方程式','Cross factoring and equations','十字相乘法与方程'),
  final:tr('2次方程式 総合課題','Quadratic equations · Comprehensive assessment','一元二次方程综合练习')
 })[id];
 const heading=id=>id==='final'?tr('卒業証明書','Graduation certificate','毕业证书'):tr('認定証','Certificate of achievement','认证证书');
 const grade=r=>r.tier==='GOLD'?tr('★ 金','★ Gold','★ 金奖'):tr('◆ 銀','◆ Silver','◆ 银奖');
 const rules=n=>{
  const silver={minProblems:n,minFinalRate:1,maxReveals:0,maxSkips:0};
  return {enabled:true,version:'quad-1',SILVER:silver,GOLD:{...silver,minSelfRate:1,maxHints:0,maxWrongAttempts:0}};
 };
 let run=null, memory=null;
 const temporary=new Set();
 const store=api.createRecordStore({key,storage:{
  getItem:k=>memory??getLocal(k),
  setItem:(k,v)=>{
   const rows=JSON.parse(v);
   const saved=saveEnabled()&&putLocal(k,JSON.stringify(rows.filter(r=>!temporary.has(r?.id))));
   if(!saved)temporary.add(rows[0].id);
   memory=temporary.size?v:null;
  },
  removeItem:k=>{memory=null;temporary.clear();quadStorage().removeItem(k)}
 }});
 function begin(mode){
  run=null;
  if(quadLesson||!mode.startsWith?.('award-'))return;
  const id=mode.slice(6),plan=plans[id];
  if(!plan)return;
  state.session='practice';buildMenu();
  const seen=new Set();
  const questions=plan.map((stage,i)=>{
   const count=id==='final'&&i<3?[2,1,0][i]:null;
   for(let j=0;j<100;j++){
    const q=equation(stage,1);
    if((count===null||q.ans.length===count)&&!seen.has(q.q)){seen.add(q.q);return q}
    if(j===99&&count===null)return q;
   }
   // Bounded fallback for repeated random draws.
   const r=[4,0,-4][i],h=i===2?2:0;
   return {stage,l:1,q:(h?'(x+2)':'x')+'^2='+r,kind:'roots',extra:{a:1,b:2*h,c:h*h-r},
    ans:roots(1,2*h,h*h-r),hint:'2乗して右辺になる数を考えよう。',steps:[st('答え',answerTex(roots(1,2*h,h*h-r)))]};
  });
  run={id,plan,questions};
 }
 function label(){
  if(!run||$('game').classList.contains('hide'))return;
  $('gameLevels').classList.add('hide');
  $('modeLabel').textContent=title(run.id)+' · '+(state.index+1)+' / '+run.plan.length;
  $('stageLabel').textContent=window.quadText(stageNames[state.Q.stage]);
  if(last()&&state.answered)$('next').textContent=tr('結果を見る','See results','查看结果');
 }
 function last(){return !!run&&state.index===run.plan.length-1}
 function complete(){
  if(!last()||run.task||quadLesson)return;
  label();quadClock.checkpoint();
  const s=quadPractice.snapshot(),{id,plan}=run;
  if(s.questions.length!==plan.length||!s.questions.every((q,i)=>q.stage===plan[i]&&q.correct&&!q.reveal))return;
  const stages=[...new Set(plan.map(i=>'stage-'+i))];
  run.task=(async()=>store.capture({appId:'quad-lab',appVersion:'2.1',mode:'practice',challengeId:id,
   stages,presentedStages:stages,sessionId:crypto.randomUUID()},rules(plan.length),s,stages))().catch(()=>null);
 }
 const panel=document.createElement('section'),result=document.createElement('div');
 panel.className=result.className='quad-awards';
 panel.id='awardMenu';result.id='awardResult';
 const el=(tag,text,parent,cls='')=>{const n=document.createElement(tag);n.className=cls;n.textContent=text;parent.append(n);return n};
 const button=(parent,name,fn,cls='quiet')=>{const b=el('button',name,parent,cls);b.type='button';b.onclick=fn;return b};
 const note=()=>tr('氏名は画像用の任意入力です。端末に保存・送信しません。認定記録はこのブラウザに最新20件まで保存します。','Names are optional and appear only on the image. Up to 20 awards stay in this browser.','姓名可选，仅用于图片，不保存或发送。浏览器最多保存20条认证记录。');
 const temp=()=>tr('保存できないため、このタブを閉じるか再読み込みする前に画像を保存してください。','Save the image before closing or reloading this tab. Records are temporary.','记录为临时保存，请在关闭或刷新前保存图片。');
 function render(){
  if(quadLesson)return;
  panel.replaceChildren();
  el('h3',tr('認定課題','Certificate challenges','认证练习'),panel);
  el('p',tr('標準レベル・時間制限なし。単元別で認定証、総合14問で卒業証明書を取得できます。','Standard level, no time limit. Earn a unit certificate or graduate by passing the 14-question assessment.','标准难度，不限时。通过单元练习获得认证证书，通过综合14题获得毕业证书。'),panel);
  el('p',tr('★ 金は全問を初回自力で正解。◆ 銀はヒント・再挑戦を含めて全問正解。答えを見た場合は最初から挑戦しよう。','★ Gold requires every answer correct unaided on the first try. ◆ Silver allows hints and retries. Revealing an answer requires a new run.','★ 金奖要求全部首次独立答对。◆ 银奖允许提示和重试，须全部答对。查看答案后需重新挑战。'),panel);
  const grid=el('div','',panel,'award-grid');
  for(const [id,plan] of Object.entries(plans)){
   const b=button(grid,title(id)+' · '+plan.length+tr('問',' questions','题'),()=>start('award-'+id),id==='final'?'primary':'quiet');b.dataset.award=id;
  }
  button(grid,tr('賞状の再発行','Reissue certificates','重新签发证书'),historyView).id='awardHistory';
  el('p',saveEnabled()?note():temp(),panel,'small');
  label();if(!$('results').classList.contains('hide'))report();
 }
 async function report(){
  result.replaceChildren();const current=run;
  if(!current||quadLesson)return;
  if(!current.task){el('p',tr('認定には答えを見ずに最後まで全問正解が必要です。もう一度練習で最初から挑戦できます。','Finish every question correctly without revealing answers. Select Try again to restart.','需不查看答案并全部答对。请重新挑战。'),result);return}
  const r=await current.task;if(current!==run)return;
  result.replaceChildren();
  if(!r){el('p',tr('発行できませんでした。安全な接続で開いてください。','Could not issue certificate. Use a secure connection.','签发失败，请使用安全连接。'),result);return}
  button(result,grade(r)+' · '+heading(current.id),()=>preview(r),'primary').id='awardShow';
  if(temporary.has(r.id))el('p',temp(),result);
 }
 const dialog=document.createElement('dialog');dialog.className='quad-awards';dialog.id='awardDialog';
 function open(name){
  dialog.replaceChildren();dialog.setAttribute('aria-label',name);
  button(dialog,tr('閉じる','Close','关闭'),()=>dialog.close());
  el('h2',name,dialog);if(!dialog.open)dialog.showModal();
 }
 dialog.onclose=()=>dialog.replaceChildren();
 async function historyView(){
  if(quadLesson)return;
  open(tr('賞状の再発行','Reissue certificates','重新签发证书'));
  const list=el('div','',dialog,'award-list');
  const rows=(await store.list()).filter(r=>r.appId==='quad-lab'&&Object.hasOwn(plans,r.challengeId)&&r.ruleVersion==='quad-1'&&r.scores.problems===plans[r.challengeId].length&&api.selectTier(rules(r.scores.problems),r.scores)===r.tier);
  if(!rows.length)el('p',tr('まだ賞状はありません。','No certificates yet.','暂无证书。'),list);
  for(const r of rows)button(list,grade(r)+' · '+title(r.challengeId)+' · '+api.formatJst(r.achievedAt),()=>preview(r));
 }
 function preview(r){
  if(quadLesson)return;
  const id=r.challengeId;
  open(grade(r)+' · '+heading(id));
  const label=el('label',tr('画像に載せる名前（任意・保存や送信なし）','Optional name for this image only. Not stored or sent.','图片上的姓名（可选，不保存或发送）'),dialog);
  const input=el('input','',label);input.id='awardName';input.autocomplete='off';input.maxLength=40;input.spellcheck=false;
  const status=el('p','',dialog);status.setAttribute('role','status');
  const img=el('img','',dialog);img.alt=heading(id);img.hidden=true;
  const link=el('a',tr('PNGを保存','Save PNG','保存 PNG'),dialog,'primary');
  link.hidden=true;link.download='quad-'+id+'-'+r.number+'.png';
  el('p',tr('スマホでは画像の長押しでも保存できます。照合コードは同じ達成記録の確認用です。本人確認には使えません。','On mobile, press and hold the image to save it. The code identifies a record, not a person.','手机可长按图片保存。核对码仅用于识别记录，不能验证身份。'),dialog,'small');
  let version=0;
  async function draw(){
   const current=++version;link.hidden=img.hidden=true;link.removeAttribute('href');img.removeAttribute('src');status.textContent='';
   try{
    const logo=new Image();logo.src=document.querySelector('link[rel="icon"]').href;
    await Promise.all([document.fonts.ready,logo.decode()]);
    if(!dialog.open||!input.isConnected||version!==current)return;
    const c=document.createElement('canvas');c.width=2400;c.height=1600;
    const ctx=c.getContext('2d'),ink='#132f41',gold=r.tier==='GOLD',accent=gold?'#825511':'#3d586c';
    const box=(x,y,w,h,color)=>{ctx.fillStyle=color;ctx.fillRect(x,y,w,h)};
    function line(str,y,size,color=ink,x=1200,max=2020){
     ctx.textAlign='center';ctx.fillStyle=color;
     for(let f=size;f>=Math.max(30,size*.56);f-=2){
      ctx.font='bold '+f+'px sans-serif';
      if(ctx.measureText(str).width<=max){ctx.fillText(str,x,y);return}
     }
     throw Error('width');
    }
    box(0,0,2400,1600,ink);box(32,32,2336,1536,'#fffcf3');
    ctx.strokeStyle=accent;ctx.lineWidth=5;ctx.strokeRect(62,62,2276,1476);
    ctx.drawImage(logo,130,108,150,103);
    line('MANATY LAB    /    QUAD LAB',175,51);
    line(grade(r),180,60,accent,2075,430);
    line(heading(id),370,130,accent);line(title(id),500,72);
    const name=input.value.trim().replace(/[\u0000-\u001f\u202a-\u202e\u2066-\u2069]/g,'');
    line(name||'QUAD LAB',675,94,ink,1200,1750);
    box(305,712,1790,4,accent);
    const n=r.scores.problems,t=api.formatTime(r.elapsedMs);
    line(gold?tr('全問を初回にヒントなしで正解しました。','Every question was answered correctly on the first try without hints.','全部题目均首次独立答对，未使用提示。'):tr('解答を見ずにすべての問題を正解しました。','Every question was solved without revealing the answer.','未查看答案，全部答对。'),817,52);
    line(tr('正解','Correct','正确')+'  '+n+' / '+n+'     ·     '+tr('初回自力','Unaided first try','首次独立答对')+'  '+r.scores.selfCorrect+' / '+n+'     ·     '+tr('所要時間','Time','用时')+'  '+t.minutes+':'+t.seconds,958,60);
    line(tr('達成日時','Achieved','达成时间')+'    '+api.formatJst(r.achievedAt),1072,48);
    box(152,1164,2096,293,'#e8eff0');
    line(tr('認定番号','Certificate ID','证书编号')+'    '+r.number,1265,46);
    line(tr('照合コード','Verification code','核对码')+'    '+r.code+'     ·     '+r.ruleVersion,1380,44);
    img.src=link.href=c.toDataURL('image/png');img.hidden=link.hidden=false;
   }catch(err){status.textContent=err.message==='width'?tr('名前を短くしてください。','Please shorten the name.','请缩短姓名。'):tr('画像を作成できませんでした。','Could not create image.','无法生成图片。')}
  }
  input.oninput=draw;draw();
 }
 if(!quadLesson){
  $('menu').querySelector('nav.tools2').before(panel);$('resultStats').after(result);document.body.append(dialog);
  $('quadLang').addEventListener('change',render);
  render();
 }
 return {begin,label,last,complete,report,render,question:()=>run?.questions[state.index],clear(){if(!quadLesson){run=null;store.clear()}}};
})();
