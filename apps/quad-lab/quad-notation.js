/* Align independent MathJax SVG lines without rebuilding the TeX, labels or history. */
(() => {
  'use strict';
  const work=document.getElementById('deskWork');
  const side=document.getElementById('sideContent');
  const inputs=document.getElementById('answerArea');
  if (!work || !side || !inputs) return;

  function geometry(rows) {
    const items=rows.map(({box,svg,eq})=>{
      const host=box.getBoundingClientRect(), formula=svg.getBoundingClientRect();
      const sign=eq.getBoundingClientRect(), x=sign.x+sign.width/2;
      return {box,x,start:host.left+1,end:host.right-1,left:x-formula.left,right:formula.right-x};
    });
    const start=Math.max(...items.map(i=>i.start)), end=Math.min(...items.map(i=>i.end));
    const left=Math.max(...items.map(i=>i.left)), right=Math.max(...items.map(i=>i.right));
    return {items,start,end,left,right};
  }
  function align(container, selector) {
    if(!container.clientWidth)return;
    const rows=[];
    for(const box of container.querySelectorAll(selector)){
      if(box.closest('#quadLabWork'))continue;
      box.style.removeProperty('--qn-shift');
      box.style.removeProperty('--qn-scale');
      if(!box.clientWidth)continue;
      const svg=box.querySelector('mjx-container[jax="SVG"] > svg');
      // Lists of coefficients and alternative equations have no single alignment point.
      const equals=svg?.querySelectorAll('use[data-c="3D"]');
      if(equals?.length===1)rows.push({box,svg,eq:equals[0]});
    }
    if(rows.length<2)return;
    let g=geometry(rows);
    const fit=(g.end-g.start)/(g.left+g.right);
    if(fit<1){
      if(fit<.78){
        // A long discriminant computation can be wider than both adjacent x= lines.
        // Preserve its size and align the shorter equations independently.
        const short=rows.filter((_,i)=>g.items[i].left<(g.end-g.start)*.45);
        if(short.length>=2 && short.length<rows.length)alignRows(short,geometry(short));
        return;
      }
      rows.forEach(({box})=>box.style.setProperty('--qn-scale',String(fit*.99)));
      g=geometry(rows);
    }
    alignRows(rows,g);
  }
  function alignRows(rows,g){
    const min=g.start+g.left,max=g.end-g.right;
    if(min>max)return;
    const anchor=(min+max)/2;
    rows.forEach(({box},i)=>box.style.setProperty('--qn-shift',(anchor-g.items[i].x)+'px'));
  }

  function fitFields(){
    for(const card of inputs.querySelectorAll('.pad-expr:not(#quadLabWork *)')){
      if(!card.clientWidth)continue;
      card.style.removeProperty('--qn-slot-size');
      const first=card.querySelector('.pad-slot');
      if(!first)continue;
      let size=parseFloat(getComputedStyle(first).fontSize);
      for(let pass=0;pass<4 && size>14 && card.scrollWidth>card.clientWidth+1;pass++){
        size=Math.max(14,Math.floor(size*(card.clientWidth-4)/card.scrollWidth));
        card.style.setProperty('--qn-slot-size',size+'px');
      }
      // For exceptionally long entries keep the active slot in sight.
      const active=card.querySelector('.pad-slot.active');
      if(active&&card.scrollWidth>card.clientWidth+1){
        const a=active.getBoundingClientRect(), c=card.getBoundingClientRect();
        if(a.left<c.left+2||a.right>c.right-2)card.scrollLeft+=a.left-c.left+(a.width-c.width)/2;
      }
    }
  }
  let frame=0;
  function schedule(){
    if(frame)return;
    frame=requestAnimationFrame(()=>{
      frame=0;
      align(side,'.step .math');
      align(work,':scope > div');
      fitFields();
    });
  }
  const content=new MutationObserver(schedule);
  const resized=new ResizeObserver(schedule);
  for(const box of [work,side,inputs]){
    content.observe(box,{childList:true,subtree:box!==inputs});
    resized.observe(box);
  }
  document.fonts.ready.then(schedule);
  window.addEventListener('resize',schedule);
  schedule();
})();
