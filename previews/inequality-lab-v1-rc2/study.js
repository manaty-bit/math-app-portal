/* Phase 7. Keep the existing Practice V1 attempts and the local session clock separate from UI. */
window.InqStudy = (() => {
  'use strict';
  let timer, running = false;
  function sync() {
    timer?.setRunning(running && !document.hidden && !document.querySelector('dialog[open]'));
  }
  document.addEventListener('visibilitychange', sync);
  new MutationObserver(sync).observe(document.body, {subtree:true, attributes:true, attributeFilter:['open']});
  function stop() {
    running = false;
    sync();
    timer = null;
  }
  function session(engine) {
    stop();
    const current = engine.createSession();
    const clock = engine.createVisibleTimer(() => performance.now(),current.addVisibleTime,false);
    return Object.freeze({...current,
      begin(...args) {
        current.begin(...args);
        timer=clock;
        running=true;
        sync();
      },
      end() {
        if (timer===clock) stop();
        return current.end();
      }
    });
  }
  function panel(title, id) {
    const dialog = document.createElement('dialog');
    dialog.id=id;
    dialog.className='inq-card';
    dialog.setAttribute('aria-labelledby',id+'Title');
    dialog.innerHTML='<div class="inq-head"><h2 id="'+id+'Title"></h2><button type="button" aria-label="閉じる">閉じる</button></div>';
    dialog.querySelector('h2').textContent=title;
    dialog.querySelector('button').onclick=()=>dialog.close();
    dialog.onclose=()=>dialog.remove();
    document.body.append(dialog);
    return dialog;
  }
  function results(r,selection,challengeId) {
    const d=panel('学習結果','inqReport');
    const rate=v=>v===null?'—':Math.round(100*v)+'%';
    const secs=Math.floor(r.elapsedMs/1000);
    const cell=(name,value)=>'<div><dt>'+name+'</dt><dd>'+value+'</dd></div>';
    d.insertAdjacentHTML('beforeend',
      '<dl class="inq-metrics">'+cell('自力正答率',rate(r.selfRate))+cell('最終正答率',rate(r.rate))+'</dl>'+
      '<dl class="inq-details">'+cell('解答した問題',r.problems+'問')+cell('最高コンボ',r.bestCombo)+
      cell('初回自力正解',r.selfCorrect+'問')+cell('ヒントを使って初回正解',r.hintCorrect+'問')+
      cell('再挑戦で正解',r.retryCorrect+'問')+cell('未完了',r.unfinished+'問')+
      cell('ヒントを使った問題',r.hintsUsed+'問')+cell('学習時間',Math.floor(secs/60)+'分 '+String(secs%60).padStart(2,'0')+'秒')+'</dl>'+
      '<p class="inq-caption">'+(r.problems?'最終正答率には、ヒントを使った正解と再挑戦での正解も含みます。':'まだ解答していないので、正答率は表示されません。')+'</p>');
    d.showModal();
    window.ineqAward?.(d,r,selection,challengeId);
  }
  // A fixed worked example: division by -3 is division by 3 followed by sign reversal.
  function explain(kind) {
    const div=kind==='÷';
    const d=panel('なぜ不等号が逆になる？','inqFlip');
    const stages=div?[
      [-6,3,'例　両辺を −3 で割る','まず、正の数 3 で割ります。'],
      [-2,1,'① 両辺を 3 で割る','原点からの距離は3分の1。左右の順序は変わりません。'],
      [2,-1,'② 両辺を −1 倍する','原点を中心に位置が反対になるので、大小関係が逆になります。']
    ]:[
      [-2,1,'例　両辺を −1 倍する','原点からの距離を変えずに、反対側へ移します。'],
      [2,-1,'両辺の符号が変わる','左にあった数が右に移り、大小関係が逆になります。']
    ];
    d.insertAdjacentHTML('beforeend','<p class="inq-step"></p><div class="inq-formula" aria-live="polite"></div>'+
      '<svg class="inq-axis" viewBox="0 0 560 163" role="img" aria-label="原点を固定した数直線。破線は移動前の位置"></svg>'+
      '<div class="inq-key">破線は移動前の位置</div><p class="inq-why"></p>'+
      '<div class="inq-controls"><button>1手戻す</button><button class="primary"></button></div>');
    const svg=d.querySelector('svg'),formula=d.querySelector('.inq-formula');
    const [back,next]=d.querySelectorAll('.inq-controls button');
    const fmt=n=>String(n).replace('-','−');
    const X=n=>280+n*(div?38:75);
    let step=0,frame;
    function draw(old,current,t) {
      let out='<path d="M12 101H547l-10-6m10 6-10 6" stroke="currentColor" fill="none" stroke-width="2"/>';
      for(let i=div?-6:-3;i<=(div?6:3);i++){
        const x=X(i);
        out+='<path d="M'+x+' 94v14" stroke="currentColor" stroke-width="2"/><text x="'+x+'" y="139">'+fmt(i)+'</text>';
      }
      for(let i=0;i<2;i++){
        const x=X(old[i]+(current[i]-old[i])*t),y=i?64:27;
        const marker=(at,ghost)=>'<g class="inq-c'+i+'" transform="translate('+at+' 101)" '+(ghost?'stroke-dasharray="4 3" stroke="currentColor" stroke-width="2.5" fill="none"':'fill="currentColor"')+'>'+
          (i?'<path d="M0 -10L10 0L0 10L-10 0Z"/>':'<circle r="8"/>')+'</g>';
        if(old!==current)out+=marker(X(old[i]),true);
        if(t===1)out+='<g class="inq-c'+i+'"><path d="M'+x+' '+(y+5)+'V90" stroke="currentColor" stroke-width="2"/><text x="'+x+'" y="'+y+'">'+fmt(current[i])+'</text></g>';
        out+=marker(x,false);
      }
      svg.innerHTML=out;
    }
    function show(index) {
      cancelAnimationFrame(frame);
      const current=stages[index];
      const animate=index===step+1&&!matchMedia('(prefers-reduced-motion: reduce)').matches;
      step=index;
      d.querySelector('.inq-step').textContent=current[2];
      d.querySelector('.inq-why').textContent=current[3];
      back.disabled=!index;
      next.textContent=index===stages.length-1?'最初から':div&&!index?'3 で割る':'−1 倍する';
      const start=performance.now();
      const tick=now=>{
        const t=animate?Math.max(0,Math.min(1,(now-start)/850)):1;
        draw(index?stages[index-1]:current,current,t*t*(3-2*t));
        if(t<1){frame=requestAnimationFrame(tick);return}
        formula.innerHTML='<span class="inq-c0">'+fmt(current[0])+'</span><span>'+(current[0]<current[1]?'&lt;':'&gt;')+'</span><span class="inq-c1">'+fmt(current[1])+'</span>';
      };
      formula.textContent='…';tick(start);
    }
    back.onclick=()=>show(step-1);
    next.onclick=()=>show((step+1)%stages.length);
    d.addEventListener('close',()=>cancelAnimationFrame(frame));
    d.showModal();show(0);
  }
  return Object.freeze({session,stop,results,explain});
})();
