(() => {
  'use strict';
  const key = 'manaty.inequality.appearance.v1';
  const body = document.body;
  const lab = body.dataset.lab;
  const $ = id => document.getElementById(id);
  const logo = document.querySelector('.portal img');
  const lightLogo = logo.getAttribute('src');
  const darkLogo = '../../assets/brand/v0.9/manaty-symbol-dark.svg';

  function dialog(trigger, title) {
    const d = document.createElement('dialog');
    d.className = 'lab-menu';
    d.setAttribute('aria-label', title);
    d.innerHTML = '<div class="menu-top"><h2></h2><button type="button">閉じる</button></div>';
    d.querySelector('h2').textContent = title;
    d.querySelector('button').onclick = () => d.close();
    trigger.onclick = () => {
      d.showModal();
      d.querySelector('nav [aria-pressed=true]')?.focus();
    };
    d.onclick = e => {
      if (e.target !== d) return;
      const r = d.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) d.close();
    };
    body.append(d);
    return d;
  }

  const prefs = dialog($('preferences'), '設定');
  function load() {
    try {
      const v = JSON.parse(localStorage.getItem(key));
      return {dark: v?.dark === true, fun: v?.fun === true};
    } catch { return {dark:false, fun:false}; }
  }
  let state = load();
  function paint() {
    body.classList.toggle('dark', state.dark);
    body.classList.toggle('fun', state.fun);
    logo.src = state.dark ? darkLogo : lightLogo;
    for (const b of prefs.querySelectorAll('[data-pref]')) {
      b.setAttribute('aria-pressed', String(state[b.dataset.pref] === (b.value === 'true')));
    }
  }
  function option(name, label, choices) {
    const group = document.createElement('fieldset');
    group.innerHTML = '<legend></legend>';
    group.firstChild.textContent = label;
    choices.forEach((text,i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = text;
      b.dataset.pref = name;
      b.value = String(Boolean(i));
      b.onclick = () => {
        state[name] = Boolean(i);
        paint();
        try { localStorage.setItem(key, JSON.stringify(state)); } catch {}
      };
      group.append(b);
    });
    prefs.append(group);
  }
  option('fun','演出',['SIMPLE','FUN']);
  option('dark','配色',['LIGHT','DARK']);
  prefs.insertAdjacentHTML('beforeend','<small>試用版 v1.0 RC2</small>');
  window.addEventListener('storage', e => {
    if (e.key === key || e.key === null) { state = load(); paint(); }
  });
  paint();

  const choose = $('choose');
  const menu = dialog(choose, lab === 'basic' ? 'ステージ選択' : '学習内容を選ぶ');
  const nav = document.querySelector('main nav') || document.createElement('nav');
  menu.append(nav);
  if (lab !== 'basic') {
    nav.insertAdjacentHTML('beforeend','<a href="./index.html">基本学習</a>' +
      (lab === 'advanced' ? '<a href="./explore.html">探究・創造</a>' : '<a href="./advanced.html">発展・総合演習</a>'));
  }
  function sync() {
    const current = nav.querySelector('[aria-pressed=true]');
    choose.textContent = current?.lastChild.textContent.trim() || '発展・総合演習';
  }
  new MutationObserver(sync).observe(nav, {subtree:true,attributes:true,attributeFilter:['aria-pressed']});
  sync();
  nav.addEventListener('click', e => {
    if (e.target.closest('button')) menu.close();
  });
  document.querySelector('.lab-head h1 a').onclick = e => {
    if (!confirm(IneqLocale.translate('基本学習の最初に戻りますか？ 現在の入力と途中式は失われます。'))) e.preventDefault();
  };
})();
