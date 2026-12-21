(()=>{
 const $=id=>document.getElementById(id);
 const {T,translate,prefs}=IneqLocale;
 const lightSymbol="../../assets/brand/v0.9/manaty-symbol.svg";
 const lab=document.body.dataset.lab;
 const names={
   basic:['数の大小','数直線','基本','負の係数','定数項','両辺に文字','かっこ','分数係数','小数係数','分数の境界値'],
   advanced:{word:'文章から不等式',property:'不等式の性質',basic:'基本・定数項',both:'両辺に文字',bracket:'かっこ',fraction:'分数係数',decimal:'小数係数',radical:'無理数係数',system:'連立不等式',chain:'連続する不等式',abseq:'絶対値の方程式',abs:'絶対値の不等式',integer:'整数・自然数の条件'},
   explore:{reverse:'数直線から式',word:'言葉から式',integer:'整数解',create:'不等式を作る',error:'次の一手'}
 };
 const caption=mode=>translate({basic:'基本学習',advanced:'発展・総合演習',explore:'探究・創造'}[mode]);
 const rulesText=()=>T('5問以上を解き切って終了。初回正答率90%以上で銀、全問をヒントなしで初回正解すると金。','Finish all questions (at least 5). Silver for 90% correct on the first try or higher. Gold for every answer correct on the first try without hints.','答完所有题目（至少5题）后结束。首次正确率达到90%获银奖，全部独立首次答对获金奖。');
 const scopeName=r=>[caption(r.mode),r.challengeId.startsWith('level-')?'Level '+r.challengeId.slice(6):'',r.scores.problems+T('問',' questions','题')].filter(Boolean).join(' · ');
 const stageText=(r,id)=>translate(names[r.mode][id]);
 const hitCount=s=>s.selfCorrect+s.hintCorrect;
 const awards=ManatyAchievementV1, painter=ManatyCertificateRendererV1;
 const recordKey="manaty-inequality-v1.certificates.v1";
 let volatile=null, revision=0;
 const archive=awards.createRecordStore({key:recordKey,storage:{
   getItem(k){if(volatile!==null)return volatile;try{return localStorage.getItem(k)}catch{return null}},
   setItem(k,v){try{localStorage.setItem(k,v);volatile=null}catch{volatile=v}},
   removeItem(k){localStorage.removeItem(k);volatile=null}
 }});
 const certTitle=()=>T("認定証","Certificate of Achievement","成就证书");
 const tierLabel=r=>r.tier==="GOLD"?T("★ 金","★ Gold","★ 金奖"):T("◆ 銀","◆ Silver","◆ 银奖");
 function certOptions(r){
   const s=r.scores;
   return {
     symbol:lightSymbol,
     wordmark:"../../assets/brand/v0.9/manaty-wordmark.svg",
     lang:["ja","en","zh"][IneqLocale.language],appTitle:"INEQUALITY LAB",
     labels:{title:certTitle(),GOLD:T("金","Gold","金奖"),SILVER:T("銀","Silver","银奖"),
       note:T("条件版 ","Rule ","条件版本 ")+r.ruleVersion+"   ·   "+T("再発行しても番号と照合コードは変わりません。","Reissues retain the same number and code.","补发时编号与核对码保持不变。")},
     scope:()=>scopeName(r),
     condition:()=>r.tier==="GOLD"?T("全問をヒントなしで初回正解","All correct on the first attempt without hints","全部首次答对且未用提示"):T("初回正答率90％以上","At least 90% correct on first attempts","首次正确率达到90%以上"),
     results:()=>T("初回正解","First try","首次答对")+" "+hitCount(s)+"/"+s.problems+"   ·   "+T("自力正解","Independent","独立答对")+" "+s.selfCorrect+"   ·   "+T("ヒント利用","Hints","提示")+" "+s.hintsUsed+"   ·   "+T("解答閲覧","Revealed","查看答案")+" "+s.answersViewed,
     scopeDetails:()=>[{label:T("選択範囲","Selected topics","选择范围"),entries:r.stages.map(id=>stageText(r,id))},
       {label:T("出題ステージ","Stages tested","实际出题关卡"),entries:r.presentedStages.map(id=>stageText(r,id))}],
     scopeNote:T("今回の出題に対する達成を認定します。","This certificate recognizes the questions completed in this set.","本证书仅认证本组实际完成的题目。")
   };
 }
 function eligible(s){
   return s.problems>=5 && !s.unfinished && !s.skipped && !s.answersViewed &&
     hitCount(s)+s.retryCorrect===s.problems && hitCount(s)*10>=9*s.problems;
 }
 function valid(r){
   return r?.appId==='inequality-lab'&&r.ruleVersion==='IQ-1'&&eligible(r.scores)
     &&Object.hasOwn(names,r.mode)&&r.stages.length>0&&r.stages.every(k=>Object.hasOwn(names[r.mode],k))
     &&r.presentedStages?.length&&((r.tier==='GOLD')===(r.scores.selfCorrect===r.scores.problems));
 }
 function refresh(){
   $('history').textContent=T('認定証の履歴・再発行','Certificates & reissue','证书记录与补发');
   $('iqRules').textContent=rulesText();
   $('records').hidden=true;
   $('records').replaceChildren();
 }
 prefs.insertAdjacentHTML('beforeend','<button id="history"></button><div id="records" hidden></div><p id="iqRules"></p>');
 refresh();
 window.addEventListener('ineq-language',refresh);
 window.ineqAward=async (d,s,selection,challengeId)=>{
   const box=document.createElement('div');box.className='award';d.append(box);
   box.textContent=rulesText();
   if(!eligible(s))return;
   const stages=selection.map(k=>String(k).toLowerCase());
   const presentedStages=[...new Set(s.questions.map(q=>String(q.stage).toLowerCase()))];
   const config={enabled:true,version:'IQ-1',GOLD:{minProblems:5,minSelfRate:1,maxHints:0},SILVER:{minProblems:5,minFinalRate:1}};
   const token=revision;
   try{
     const r=await archive.capture({appId:'inequality-lab',appVersion:'1.0-RC2',mode:lab,
       sessionId:crypto.randomUUID(),challengeId,stages,presentedStages},config,s);
     if(token!==revision||!box.isConnected)return;
     if(!valid(r))throw Error();
     const b=document.createElement('button');b.className='primary';b.id='openCert';
     b.textContent=tierLabel(r)+' · '+certTitle()+' PNG';
     b.onclick=()=>openCert(r);box.replaceChildren(b);
     box.after(Object.assign(document.createElement('small'),{className:'award',textContent:volatile!==null?
       T('画面を離れる前に保存してください。','Save before leaving this page.','请在离开前保存。'):
       T('設定から再発行できます。','Reissue from Settings.','可在设置中补发。')}));
   }catch{box.textContent=T('認定記録を作成できません。安全な接続のブラウザでお試しください。','Certificate unavailable. Try a secure browser context.','无法生成证书，请在安全的浏览器环境中重试。')}
 };
 let previewUrl,request=0;
 function clearImage(){
   request++;
   if(previewUrl)URL.revokeObjectURL(previewUrl);
   previewUrl=null;
   $("certImage").removeAttribute("src");$("certSave").removeAttribute("href");
   $("certOutput").hidden=true;$("certStatus").textContent="";
 }
 const dialog=$("certDialog");
 dialog.addEventListener("close",()=>{clearImage();$("certName").value=""});
 function openCert(record){
   clearImage();
   $("certName").value="";
   $("certHeading").textContent=certTitle()+"　"+tierLabel(record);
   $("certDetails").textContent=scopeName(record)+" · "+awards.formatJst(record.achievedAt);
   $("certNameLabel").textContent=T("認定証に入れる名前","Name on certificate","证书姓名");
   $("certPrivacy").textContent=T("名前は画像だけに使用し、記録や外部送信はしません。","Your name is used only in the image. It is never stored or sent.","姓名仅用于图片，不保存、不发送。");
   $("certMake").textContent=T("プレビュー","Preview","预览");
   $("certClose").textContent=T("閉じる","Close","关闭");
   $("certSave").textContent=T("PNGで保存","Save PNG","保存 PNG");
   $("certTip").textContent=T("スマホでは画像を長押しして保存できます。","On mobile, touch and hold the image to save.","手机上可长按图片保存。");
   $("certImage").alt=certTitle();
   $("certName").oninput=clearImage;
   $("certForm").onsubmit=async ev=>{
     ev.preventDefault();clearImage();
     const id=request;
     $("certStatus").textContent=T("作成中…","Preparing…","生成中…");
     try{
       const canvas=await painter.render(record,$("certName").value,certOptions(record));
       graphEmblems(canvas);
       const blob=await painter.png(canvas);
       if(id!==request||!dialog.open)return;
       previewUrl=URL.createObjectURL(blob);
       $("certImage").src=previewUrl;$("certSave").href=previewUrl;
       $("certSave").download="INEQUALITY-LAB-"+certTitle()+"-"+record.tier+"-"+record.number+".png";
       $("certOutput").hidden=false;$("certStatus").textContent="";$("certName").blur();
     }catch{if(id===request)$("certStatus").textContent=T("名前を1〜64文字で確認し、もう一度お試しください。","Check the name (1–64 characters) and try again.","请检查姓名（1至64个字符）后重试。")}
   };
   dialog.showModal();
 }
 $("certClose").onclick=()=>dialog.close();
 $("history").onclick=async()=>{
   const list=$("records");list.hidden=!list.hidden;
   if(list.hidden)return;
   list.replaceChildren();
   const rows=(await archive.list()).filter(valid);
   if(!rows.length){list.textContent=T("記録はありません。","No records yet.","暂无记录。");return}
   list.append(T("端末内に最新20件まで保存。選ぶと再発行できます。","Up to 20 records on this device. Select to reissue.","本机保留最近20条记录，点击补发。"));
   for(const row of rows){
     const b=document.createElement("button");
     b.textContent=tierLabel(row)+" · "+scopeName(row)+" · "+awards.formatJst(row.achievedAt)+" · "+row.number.slice(0,8);
     b.onclick=()=>openCert(row);list.append(b);
   }
   const clear=document.createElement("button");
   clear.textContent=T("認定記録をすべて消す","Clear certificate records","清空证书记录");
   clear.onclick=()=>{
     if(!confirm(T("この端末の認定記録をすべて消しますか？","Delete all certificate records on this device?","清空本机证书记录？")))return;
     try{archive.clear();revision++;$("openCert")?.remove();list.replaceChildren();list.hidden=true}
     catch{list.textContent=T("削除できませんでした。","Unable to clear.","无法清空。")}
   };
   list.append(clear);
 };
 function graphEmblems(canvas){
   const c=canvas.getContext('2d');
   for(const sign of [-1,1]){
     c.save();c.setTransform(2,0,0,2,2*(600+sign*430),368);
     c.strokeStyle='#789595';c.lineWidth=1.5;c.beginPath();c.moveTo(-65,0);c.lineTo(65,0);
     for(let x=-60;x<=60;x+=20){c.moveTo(x,-5);c.lineTo(x,5)}
     c.stroke();c.strokeStyle=c.fillStyle='#166c71';c.lineWidth=4;
     c.beginPath();c.moveTo(0,0);c.lineTo(sign*60,0);c.lineTo(sign*50,-7);c.moveTo(sign*60,0);c.lineTo(sign*50,7);c.stroke();
     c.beginPath();c.arc(0,0,7,0,Math.PI*2);if(sign<0)c.fillStyle='#fdfbf4';c.fill();c.stroke();c.restore();
   }
 }
})();
