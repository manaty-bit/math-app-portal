// Change what is visible without starting a new exercise or recording a response.
(() => {
  'use strict';
  const header = document.querySelector('.shell>header');
  const sidebar = document.querySelector('.layout>.side');
  const layout = sidebar.parentElement;
  const range = $('rangeOpen').parentElement;
  const rangeSlot = document.createComment('range');
  range.before(rangeSlot);
  const settings = $('fcSettings');
  const desktop = matchMedia('(min-width:1100px)');
  const wide = matchMedia('(min-width:900px), (min-width:640px) and (max-height:520px)');
  const text = (ja, en, zh) => [ja,en,zh][$('fcLanguage').selectedIndex] || ja;
  const make = (tag,id) => {
    const node = document.createElement(tag);
    if(id) node.id=id;
    if(tag==='button') node.type='button';
    return node;
  };
  const icon = path => '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+path+'"/></svg>';
  header.id='focusAppHeader';
  sidebar.id='focusNavigation';
  const bar = make('div','focusBar');
  const menu = make('button','focusMenu');
  const focus = make('button','focusHeader');
  const drawer = make('dialog','focusDrawer');
  const head = make('div','focusDrawerHead');
  const title = make('strong','focusTitle');
  const close = make('button','focusClose');
  close.innerHTML=icon('M6 6l12 12M18 6L6 18');
  head.append(title,close);
  drawer.setAttribute('aria-labelledby',title.id);
  drawer.append(head);
  document.body.append(drawer);
  menu.innerHTML=icon('M3 5h18M3 12h18M3 19h18')+'<span></span>';
  focus.setAttribute('aria-controls',header.id);
  bar.append(menu,document.querySelector('.stats'));
  layout.before(bar);
  const tracker=document.querySelector('.track');
  bar.after(tracker);
  const play=$('play'), answers=$('answers'), choice=$('choiceToggle');
  const remember='ml-focus-header-v1';
  let focused=false;
  if(!fcTeaching) try {focused=localStorage.getItem(remember)==='1'} catch {}
  let open=desktop.matches && !focused;
  let savedSide=desktop.matches, concealed=false;

  function labels() {
    const name=text('学習メニュー','Study menu','学习菜单');
    const modeName=mode==='rapid'?text('サクサク版','Quick','快速练习'):text('通常版','Standard','标准练习');
    const summary=modeName+' · '+scope.length+text('ステージ',' stages','关');
    title.textContent=name;
    $('tag').dataset.mode=modeName;
    close.setAttribute('aria-label',text('閉じる','Close','关闭'));
    menu.querySelector('span').textContent=range.parentNode===bar?modeName:summary;
    menu.setAttribute('aria-expanded',String(open));
    menu.setAttribute('aria-label',name+' / '+summary);
    menu.title=name;
    menu.setAttribute('aria-controls',desktop.matches?sidebar.id:drawer.id);
    focus.setAttribute('aria-expanded',String(!focused));
    focus.title=focused?text('ヘッダーを表示','Show header','显示标题栏'):text('ヘッダーを隠す','Hide header','隐藏标题栏');
    const caption=focused?text('戻す','Exit','退出'):text('集中','Focus','专注');
    focus.setAttribute('aria-label',text('集中モード','Focus mode','专注模式')+' · '+focus.title);
    focus.innerHTML=icon(focused?'M3 9h6V3m6 0v6h6M3 15h6v6m6 0v-6h6':'M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6')+'<span>'+caption+'</span>';
    choice.textContent=concealed?text('選択肢を表示','Show choices','显示选项'):text('選択肢を隠す','Hide choices','隐藏选项');
    choice.setAttribute('aria-expanded',String(!concealed));
    $('answerLabel').textContent=answered?text('選択肢','Choices','选项'):text('正しい答えを1つ選ぼう','Choose one answer','选择一个正确答案');
  }

  function arrange() {
    document.body.classList.toggle('fc-focus',focused);
    header.hidden=focused;
    if(focused) {
      settings.open=false;
      if(focus.parentNode!==bar) bar.append(focus);
    } else if(focus.parentNode!==settings.parentNode) settings.before(focus);
    layout.classList.toggle('focus-nav-closed',!desktop.matches||!open);
    // Keep the active range accessible while the desktop sidebar is folded.
    if(desktop.matches && !open) menu.after(range);
    else if(range.parentNode!==sidebar) rangeSlot.after(range);
    if(desktop.matches) {
      if(drawer.open) drawer.close();
      if(sidebar.parentNode!==layout) layout.prepend(sidebar);
      sidebar.hidden=!open;
    } else {
      sidebar.hidden=false;
      if(sidebar.parentNode!==drawer) drawer.append(sidebar);
      if(open&&!drawer.open) drawer.showModal();
      if(!open&&drawer.open) drawer.close();
    }
    fit();
  }
  function shut() {
    open=false;
    arrange();
    if($('overlay').hidden) menu.focus({preventScroll:true});
    else $('close').focus({preventScroll:true});
  }
  menu.onclick=()=>{open=!open;arrange()};
  close.onclick=shut;
  drawer.addEventListener('cancel',e=>{e.preventDefault();shut()});
  drawer.addEventListener('click',e=>{
    if(e.target!==drawer)return;
    const r=drawer.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)shut();
  });
  sidebar.addEventListener('click',e=>{
    if(!desktop.matches && e.target.closest('#rangeOpen,#practice,#challenge,#stages button'))shut();
  });
  desktop.addEventListener('change',()=>{open=false;savedSide=false;arrange()});
  focus.onclick=()=>{
    focused=!focused;
    if(focused){savedSide=open;open=false}
    else open=desktop.matches&&savedSide;
    arrange();
    focus.focus({preventScroll:true});
    if(!fcTeaching) try {localStorage.setItem(remember,focused?'1':'0')} catch {}
  };
  choice.onclick=()=>{
    concealed=!concealed;
    fit();
    choice.focus({preventScroll:true});
  };

  // Measure typeset elements, including powers and radicals, after the grid has its final width.
  function fit() {
    if(ended || answered) concealed=false;
    choice.hidden=ended || answered;
    play.classList.toggle('fc-concealed',concealed);
    play.classList.toggle('fc-ended',ended);
    play.classList.toggle('fc-complete',answered&&!ended);
    play.classList.toggle('fc-notice',!!(ended||answered||hinted||q?.wrongChoices.size));
    answers.hidden=concealed;
    labels();
    if(ended||!q) return;
    const entries=Array.from(answers.children);
    const maths=entries.map(b=>b.querySelector('.math')).filter(Boolean);
    const formula=$('formula').querySelector('.math');
    const all=formula?[...maths,formula]:maths;
    for(const m of all){
      m.classList.remove('wide-math');
      m.style.removeProperty('font-size');
    }
    // Prefer two columns on phones only when every choice fits at the reading size.
    answers.classList.toggle('fc-pairs',!wide.matches && !concealed);
    if(answers.classList.contains('fc-pairs')){
      if(entries.some(b=>b.scrollWidth>b.clientWidth+1)||maths.some(m=>m.scrollWidth>m.clientWidth+1)){
        answers.classList.remove('fc-pairs');
      }
    }
    for(const m of all) {
      if(!m.clientWidth)continue;
      let size=parseFloat(getComputedStyle(m).fontSize);
      const min=m===formula?18:16;
      for(let i=0;i<5 && size>min && m.scrollWidth>m.clientWidth+1;i++){
        size=Math.max(min,Math.floor(size*(m.clientWidth-2)/m.scrollWidth));
        m.style.fontSize=size+'px';
      }
      m.classList.toggle('wide-math',m.scrollWidth>m.clientWidth+1);
    }
  }
  window.fcFit=fit;
  arrange();
  document.fonts.ready.then(fit);
  new MutationObserver(()=>requestAnimationFrame(fit)).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
})();
