'use strict';
const functionComboPilot = (() => {
  const teaching=new URLSearchParams(location.search).get('teacher')==='1';
  const {createSession,createVisibleTimer}=ManatyPracticeV1;
  const {createRecordStore,formatJst,formatTime}=ManatyAchievementV1;
  const renderer=ManatyCertificateRendererV1;
  const store=teaching?null:createRecordStore({
    storage: {
      getItem:key=>localStorage.getItem(key),
      setItem:(key,value)=>localStorage.setItem(key,value),
      removeItem:key=>localStorage.removeItem(key)
    },
    key:'manaty-function-combo-achievements-v1'
  });
  const target=10;
  const policy=Object.freeze({
    enabled:true,version:'function-first-ten-1',
    SILVER:Object.freeze({minProblems:target,minFinalRate:1,maxReveals:0,maxSkips:0}),
    GOLD:Object.freeze({minProblems:target,minSelfRate:1,maxHints:0,maxSupportViews:0,maxWrongAttempts:0,maxReveals:0,maxSkips:0})
  });
  const conditionText=teaching?'先生モードでは認定を行いません。':'選択範囲の最初の10問が対象です。金：ヒント・公式一覧・誤答の復習を使わず、全問を初回自力正解。銀：ヒントや再挑戦を使っても、最終的に全問正解。どちらも解答閲覧・スキップなし。制限時間なし。';
  const stats=[
    ['problems','演習問題数'],['selfCorrect','自力正解数'],['hintCorrect','ヒント利用正解数'],
    ['retryCorrect','再挑戦正解数'],['incorrect','不正解経験のある問題数'],
    ['answersViewed','解答閲覧数'],['skipped','スキップ数'],['unfinished','未完了問題数'],
    ['rate','最終正答率'],['selfRate','自力正答率'],['bestCombo','最高コンボ'],['elapsedMs','演習時間']
  ];
  let session=createSession(), sessionId, timer, firstCheck=false, paused=false, active=false, award, supportViews=0;
  const node=id=>document.getElementById(id);
  const percentage=rate=>rate===null?'—':Math.round(rate*100)+'%';
  function duration(ms) { const t=formatTime(Math.floor(ms)); return t.minutes+'分'+t.seconds+'秒'; }
  function reset() {
    timer?.setRunning(false);
    session=createSession();
    sessionId=globalThis.crypto?.randomUUID?.();
    active=false;
    paused=false;
    firstCheck=false;
    award=null;
    supportViews=0;
    node('retryAchievement').hidden=true;
    timer=createVisibleTimer(()=>performance.now(),ms=>session.addVisibleTime(ms),false);
    node('achievementNotice').hidden=true;
    node('issueAchievement').hidden=true;
    node('issueAchievement').onclick=null;
  }
  function syncClock() { timer?.setRunning(active && !paused && !document.hidden); }
  document.addEventListener('visibilitychange',syncClock);
  function begin(id,stage) {
    session.begin(id,'stage-'+stage);
    active=true;
    syncClock();
  }
  function pause(value) { paused=value; syncClock(); }
  function snapshot() { timer?.checkpoint(); return {...session.snapshot(),supportViews}; }
  function consultSupport() { if (active && !firstCheck) supportViews++; }
  function end() { active=false; syncClock(); return session.end(); }
  function check(mode,scope) {
    if(teaching)return;
    const scores=snapshot();
    if (!sessionId || firstCheck || scores.problems!==target || !scores.questions.at(-1)?.terminal) return;
    firstCheck=true;
    const thisSession=sessionId;
    const reasons=[
      scores.answersViewed && '解答を閲覧した問題がある',
      scores.skipped && 'スキップした問題がある',
      scores.rate!==1 && '全問正解に達していない'
    ].filter(Boolean);
    if(reasons.length){
      node('achievementMessage').textContent='今回は認定対象外です。'+reasons.join('、')+'ためです。このまま演習を続けるか、同じ範囲の新しい10問で再挑戦できます。';
      node('retryAchievement').hidden=false;
      node('achievementNotice').hidden=false;
      return;
    }
    award=store.capture({
      sessionId,appId:'function-combo',appVersion:'2.1.0',
      mode,challengeId:'first-ten',stages:scope.map(stage=>'stage-'+stage),
      presentedStages:[...new Set(scores.questions.map(question=>question.stage))]
    },policy,scores).then(record=>{
      if (record && sessionId===thisSession) {
        const notice=node('achievementNotice');
        node('achievementMessage').textContent=record.tier==='GOLD'?'★ 金認定を達成しました':'◆ 銀認定を達成しました';
        node('issueAchievement').hidden=false;
        node('issueAchievement').onclick=()=>openCertificate(record);
        notice.hidden=false;
      }
      return record;
    }).catch(()=>{
      if (sessionId===thisSession) {
        const notice=node('achievementNotice');
        node('achievementMessage').textContent='ブラウザに認定記録を保存できませんでした。';
        notice.hidden=false;
      }
      return null;
    });
  }
  function statusList(scores) {
    return stats.map(([key,label])=>{
      let value=scores[key];
      if(key==='elapsedMs')value=duration(value);
      if(key==='rate'||key==='selfRate')value=percentage(value);
      return '<div><dt>'+label+'</dt><dd data-stat="'+key+'">'+value+'</dd></div>';
    }).join('');
  }
  const modeLabel=record=>record.mode==='rapid'?'サクサク版':'通常版';
  function stageNames(ids, recordMode) {
    const available=eligible(recordMode);
    return ids.map(id=>{
      const stage=Number(id.slice(6)), group=ST[stage]?.[0];
      if(!group)return id;
      const prefix={tr:'T',ex:'E',lo:'L'}[group];
      const number=available.filter(i=>ST[i][0]===group && ST_ORDER.indexOf(i)<=ST_ORDER.indexOf(stage)).length;
      return prefix+number+' '+ST[stage][1];
    });
  }
  function scopeDetails(record) {
    return [
      {label:'選択した範囲', entries:stageNames(record.stages,record.mode)},
      {label:'最初の10問に出題された範囲', entries:record.presentedStages
        ?stageNames(record.presentedStages,record.mode):['旧記録のため未記録']}
    ];
  }
  function resultLabel(record){
    const s=record.scores, correct=s.selfCorrect+s.hintCorrect+s.retryCorrect;
    return '正答 '+correct+'／'+s.problems+'問　｜　自力正答率 '+percentage(s.selfRate)+'　｜　最高コンボ '+s.bestCombo;
  }
  let previewUrl, previewGeneration=0;
  function clearPreview() {
    previewGeneration++;
    if(previewUrl)URL.revokeObjectURL(previewUrl);
    previewUrl=null;
    node('certificatePreview').hidden=true;
    node('certificatePreview').removeAttribute('src');
    node('certificateSave').hidden=true;
    node('certificateSave').removeAttribute('href');
  }
  function openCertificate(record) {
    if(teaching)return;
    const dialog=node('certificateDialog'), input=node('certificateName'), button=node('certificateRender');
    clearPreview();
    input.value='';
    button.disabled=false;
    node('certificateStatus').textContent='';
    node('certificateSummary').textContent=(record.tier==='GOLD'?'金認定':'銀認定')+' ／ '+modeLabel(record)+' ／ '+formatJst(record.achievedAt)+' ／ '+duration(record.elapsedMs);
    const scopeList=node('certificateScope');
    scopeList.replaceChildren();
    for(const {label,entries} of scopeDetails(record)){
      const row=document.createElement('p');
      row.textContent=label+'：'+entries.join('、');
      scopeList.append(row);
    }
    node('certificateScores').textContent=resultLabel(record);
    dialog.showModal();
    pause(true);
    input.focus();
    input.oninput=()=>{
      clearPreview();button.disabled=false;node('certificateStatus').textContent='';
    };
    dialog.onclose=()=>{clearPreview();input.value='';button.disabled=false;button.onclick=null;pause(!node('overlay').hidden);};
    button.onclick=async ()=>{
      if(button.disabled)return;
      clearPreview();
      const generation=previewGeneration;
      button.disabled=true;
      node('certificateStatus').textContent='画像を準備しています…';
      try {
        const canvas=await renderer.render(record,input.value,{
          lang:document.documentElement.lang.split('-')[0],appTitle:'FUNCTION COMBO',design:'function-combo-v1',
          symbol:'../../assets/brand/v0.9/manaty-symbol.svg',
          wordmark:'../../assets/brand/v0.9/manaty-wordmark.svg',
          scopeNote:({
            en:'Only the first 10 questions count. This certificate does not indicate mastery of every selected topic.',
            'zh-CN':'仅评估所选范围内的前10题。本证书不代表已掌握全部所选内容。'
          })[document.documentElement.lang],
          scope:r=>window.fcText(modeLabel(r)),scopeDetails:r=>scopeDetails(r).map(c=>({label:window.fcText(c.label),entries:c.entries.map(window.fcText)})),
          condition:r=>document.documentElement.lang==='en'?(r.ruleVersion==='pilot-1'?'Pilot criteria':r.tier==='GOLD'?'10 unaided first tries · No reveals or skips':'10 correct · Hints and retries allowed · No reveals or skips'):document.documentElement.lang==='zh-CN'?(r.ruleVersion==='pilot-1'?'试用版认证条件':r.tier==='GOLD'?'10题均首次独立答对，未查看答案或跳过':'10题全对，允许提示和重试，未查看答案或跳过'):r.ruleVersion==='pilot-1'
            ? '試験版の記録 ｜ 達成時に適用された認定条件'
            : (r.tier==='GOLD'?'全10問を初回自力正解（学習支援なし）':'全10問を最終的に正解（ヒント・再挑戦可）')+' ／ 解答閲覧・スキップなし',
          results:r=>window.fcText(resultLabel(r))
        });
        const blob=await renderer.png(canvas);
        if(generation!==previewGeneration || !dialog.open)return;
        previewUrl=URL.createObjectURL(blob);
        const preview=node('certificatePreview');
        preview.src=previewUrl;
        preview.hidden=false;
        const save=node('certificateSave');
        save.href=previewUrl;
        save.download=renderer.filename(record);
        save.hidden=false;
        node('certificateStatus').textContent='PNGを保存できます。保存が難しい場合は、画像を長押しして保存してください。';
      } catch(error) {
        if(generation===previewGeneration)node('certificateStatus').textContent=error.message;
      } finally {
        if(generation===previewGeneration)button.disabled=false;
      }
    };
  }
  async function showRecords(container) {
    if(teaching){container.hidden=true;return}
    const current=await award;
    const records=await store.list();
    if(!container.isConnected)return;
    const list=current?[current,...records.filter(r=>r.id!==current.id)]:records;
    const heading=document.createElement('h3');
    heading.textContent='達成済みの認定証';
    container.append(heading);
    if(!list.length)container.append('このブラウザに保存された達成記録はありません。');
    for(const record of list) {
      const button=document.createElement('button');
      button.type='button';
      button.textContent=(record.tier==='GOLD'?'★ 金認定':'◆ 銀認定')+' · '+formatJst(record.achievedAt)+' · 認定証を発行';
      button.onclick=()=>openCertificate(record);
      container.append(button);
    }
  }
  return Object.freeze({reset,begin,pause,consultSupport,snapshot,end,check,percentage,statusList,showRecords,conditionText,
    clear:()=>store?.clear(),get session(){return session;}});
})();
