/* FIG-LABEL: center explicitly annotated SVG text using the rendered bounding box.
 * Coordinates are in the text element's local SVG coordinate system.
 * Only annotated labels are changed; mathematical geometry and other text are untouched.
 */
(function(){
  'use strict';
  function center(root=document){
    const nodes=[];
    if(root.matches?.('text[data-fig-center]'))nodes.push(root);
    nodes.push(...(root.querySelectorAll?.('text[data-fig-center]')||[]));
    for(const el of nodes){
      const [cx,cy]=el.dataset.figCenter.split(',').map(Number);
      if(!Number.isFinite(cx)||!Number.isFinite(cy))continue;
      if(!el.isConnected)continue;
      try{
        const b=el.getBBox();
        if(!(b.width>0&&b.height>0))continue;
        const x=Number(el.getAttribute('x')),y=Number(el.getAttribute('y'));
        if(!Number.isFinite(x)||!Number.isFinite(y))continue;
        el.setAttribute('x',String(x+cx-b.x-b.width/2));
        el.setAttribute('y',String(y+cy-b.y-b.height/2));
      }catch(_){/* hidden SVG: retry when explicitly rendered */}
    }
  }
  window.ManatyFigLabels={center};
  function start(){
    center();
    const observer=new MutationObserver(records=>{
      const roots=new Set();
      for(const rec of records)for(const node of rec.addedNodes)if(node.nodeType===1)roots.add(node);
      for(const root of roots)center(root);
    });
    observer.observe(document.body,{childList:true,subtree:true});
    if(document.fonts?.ready)document.fonts.ready.then(()=>center());
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();