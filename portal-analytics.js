/* MANATY LAB: only fixed portal and resource-launch events. No learning data. */
(() => {
  'use strict';
  if (location.hostname !== 'manaty-bit.github.io' || !/^\/math-app-portal\/(?:index\.html)?$/.test(location.pathname)) return;
  const endpoint = 'https://manaty-lab.goatcounter.com/count';
  window.goatcounter = {path:'/portal', title:'MANATY LAB portal', referrer:'', no_events:true};
  const script = document.createElement('script');
  script.src = 'https://gc.zgo.at/count.js';
  script.async = true;
  script.referrerPolicy = 'no-referrer';
  script.dataset.goatcounter = endpoint;
  document.head.appendChild(script);
  function launch(event) {
    if (event.defaultPrevented || (event.type === 'click' ? event.button !== 0 : event.button !== 1)) return;
    const link = event.target.closest?.('a[data-launch-id]');
    const id = link?.dataset.launchId;
    if (!id || !/^[a-z0-9][a-z0-9_-]{0,79}$/.test(id)) return;
    const gc = window.goatcounter;
    if (typeof gc?.count !== 'function') return;
    try {gc.count({path:'launch-'+id,title:'Launch: '+id,referrer:'',event:true,no_session:true});} catch {}
  }
  document.addEventListener('click',launch);
  document.addEventListener('auxclick',launch);
})();
