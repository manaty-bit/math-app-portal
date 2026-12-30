/* Mathematical coordinates and FIG-LABEL candidate engine (2D core). */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.PythagorasGeometry=api;})(globalThis,function geometryFactory(){
  'use strict';
  const add=(a,b)=>[a[0]+b[0],a[1]+b[1]],sub=(a,b)=>[a[0]-b[0],a[1]-b[1]],mul=(a,k)=>[a[0]*k,a[1]*k],dot=(a,b)=>a[0]*b[0]+a[1]*b[1],cross=(a,b)=>a[0]*b[1]-a[1]*b[0],length=a=>Math.hypot(...a),dist=(a,b)=>length(sub(a,b)),normal=a=>[-a[1],a[0]],mid=(a,b)=>mul(add(a,b),.5);
  function unit(a){const l=length(a);if(!Number.isFinite(l)||l<=0)throw new RangeError('nonzero finite vector required');return mul(a,1/l)}
  function triangle(a,b){if(![a,b].every(x=>Number.isFinite(x)&&x>0))throw new RangeError('positive finite legs required');return {A:[b,0],B:[0,a],C:[0,0],a,b,c:Math.hypot(a,b)}}
  function squareOutside(a,b,third){const d=sub(b,a),side=cross(d,sub(third,a));if(!side||!Number.isFinite(side))throw new RangeError('third point must be off the line');const n=mul(normal(d),side>0?-1:1);return [a,b,add(b,n),add(a,n)]}
  function area(p){return Math.abs(p.reduce((sum,a,i)=>sum+cross(a,p[(i+1)%p.length]),0))/2}
  function foot(p,a,b){const d=sub(b,a),den=dot(d,d);if(!den)throw new RangeError('nonzero line');return add(a,mul(d,dot(sub(p,a),d)/den))}
  function rotate(p,angle){const c=Math.cos(angle),s=Math.sin(angle);return [p[0]*c-p[1]*s,p[0]*s+p[1]*c]}
  function rigid(points,angle,offset=[0,0]){return points.map(p=>add(rotate(p,angle),offset))}
  function fit(points,width,height,pad=32){if(!points.length||!Number.isFinite(width)||!Number.isFinite(height)||pad<0||width<=2*pad||height<=2*pad)throw new RangeError('invalid viewport');const xs=points.map(p=>p[0]),ys=points.map(p=>p[1]),lo=[Math.min(...xs),Math.min(...ys)],hi=[Math.max(...xs),Math.max(...ys)],span=sub(hi,lo),s=Math.min(span[0]?(width-2*pad)/span[0]:Infinity,span[1]?(height-2*pad)/span[1]:Infinity);if(!Number.isFinite(s)||s<=0)throw new RangeError('invalid extent');const center=mid(lo,hi);return {scale:s,map:p=>[width/2+(p[0]-center[0])*s,height/2-(p[1]-center[1])*s]}}
  function pointSeg(p,a,b){const d=sub(b,a),q=dot(d,d);return q?dist(p,add(a,mul(d,Math.max(0,Math.min(1,dot(sub(p,a),d)/q))))):dist(p,a)}
  const box=(c,w,h)=>({x:c[0]-w/2,y:c[1]-h/2,w,h});
  const corners=r=>[[r.x,r.y],[r.x+r.w,r.y],[r.x+r.w,r.y+r.h],[r.x,r.y+r.h]];
  const edges=p=>p.map((a,i)=>[a,p[(i+1)%p.length]]);
  const pointBox=(p,r)=>Math.hypot(Math.max(r.x-p[0],0,p[0]-r.x-r.w),Math.max(r.y-p[1],0,p[1]-r.y-r.h));
  function segmentBox(a,b,r){ // exact segment-to-AABB via slab intersection and corner/endpoint distances
    let lo=0,hi=1;const d=sub(b,a),mins=[r.x,r.y],maxs=[r.x+r.w,r.y+r.h];for(let k=0;k<2;k++){if(d[k]===0){if(a[k]<mins[k]||a[k]>maxs[k]){lo=1;hi=0;break}}else{const t=(mins[k]-a[k])/d[k],u=(maxs[k]-a[k])/d[k];lo=Math.max(lo,Math.min(t,u));hi=Math.min(hi,Math.max(t,u));}}if(lo<=hi)return 0;return Math.min(pointBox(a,r),pointBox(b,r),...corners(r).map(p=>pointSeg(p,a,b)))}
  function boxDistance(a,b){return Math.hypot(Math.max(a.x-b.x-b.w,b.x-a.x-a.w,0),Math.max(a.y-b.y-b.h,b.y-a.y-a.h,0))}
  function inside(p,poly){let yes=false;for(const [a,b] of edges(poly)){if(pointSeg(p,a,b)<1e-8)return true;if((a[1]>p[1])!==(b[1]>p[1])&&p[0]<(b[0]-a[0])*(p[1]-a[1])/(b[1]-a[1])+a[0])yes=!yes}return yes}
  function regionFits(r,poly,h,stroke=0){return corners(r).every(p=>inside(p,poly))&&edges(poly).every(([a,b])=>segmentBox(a,b,r)>=.35*h+stroke/2-1e-8)}
  function candidates(spec,h){const {kind}=spec;const result=[];const steps=(origin,dirs,start)=>{for(let i=0;i<36;i++)for(const d of dirs)result.push(add(origin,mul(d,start+i*.25*h)))};
    if(kind==='segment'){const n=unit(normal(sub(spec.b,spec.a)));steps(mid(spec.a,spec.b),spec.prefer?(spec.onlyPreferred?[mul(n,spec.prefer)]:[mul(n,spec.prefer),mul(n,-spec.prefer)]):[n,mul(n,-1)],.5*h)}
    else if(kind==='angle'){const u=unit(sub(spec.a,spec.o)),v=unit(sub(spec.b,spec.o));steps(spec.o,[unit(add(u,v))],(spec.arcRadius||0)+.6*h)}
    else if(kind==='point'){const d=spec.directions?.map(unit)||[[1,-1],[-1,-1],[1,1],[-1,1]].map(unit);steps(spec.p,d,.5*h)}
    else if(kind==='region'){const p=spec.poly,center=mul(p.reduce(add,[0,0]),1/p.length);result.push(center);const xs=p.map(x=>x[0]),ys=p.map(x=>x[1]);for(let i=1;i<10;i++)for(let j=1;j<10;j++)result.push([Math.min(...xs)+(Math.max(...xs)-Math.min(...xs))*i/10,Math.min(...ys)+(Math.max(...ys)-Math.min(...ys))*j/10]);result.sort((a,b)=>dist(a,center)-dist(b,center))}
    else throw new RangeError('unknown label kind');return result}
  function place(spec,size,scene){const w=size.w,h=size.h;if(!(w>0&&h>0&&Number.isFinite(w)&&Number.isFinite(h)))throw new RangeError('invalid measured label');const targets=spec.kind==='segment'?[{a:spec.a,b:spec.b,clear:.5,stroke:spec.stroke||0}]:spec.kind==='angle'?[{a:spec.o,b:spec.a,clear:.35,stroke:spec.stroke||0},{a:spec.o,b:spec.b,clear:.35,stroke:spec.stroke||0}]:[];
    for(const c of candidates(spec,h)){const r=box(c,w,h);if(r.x<scene.bounds.x||r.y<scene.bounds.y||r.x+r.w>scene.bounds.x+scene.bounds.w||r.y+r.h>scene.bounds.y+scene.bounds.h)continue;
      if(spec.kind==='point'&&pointBox(spec.p,r)<.5*h+(spec.radius||0))continue;
      if(spec.kind==='angle'&&spec.arcRadius&&pointBox(spec.o,r)<spec.arcRadius+.25*h+(spec.arcStroke||0)/2)continue; // conservative exclusion of full disk
      if(spec.kind==='region'&&!regionFits(r,spec.poly,h,spec.stroke||0))continue;
      if([...targets,...(scene.segments||[])].some(s=>segmentBox(s.a,s.b,r)<(s.clear??.3)*h+(s.stroke||0)/2-1e-8))continue;
      if((scene.points||[]).some(p=>pointBox(p.p,r)<(p.clear??.3)*h+(p.radius||0)))continue;
      if((scene.labels||[]).some(b=>boxDistance(b,r)<.3*Math.max(h,b.h)))continue;
      return {center:c,box:r};
    }return null; // caller must recompose or explicitly report missing label; never silently overlap
  }
  // Tiny faces need a callout, not an illegible label. For convex faces,
  // start inside the target, cross one exposed edge and stop before the text.
  function areaLeader(poly,size,scene,faces){
    const {w,h}=size,{bounds,labels=[]}=scene;
    if(!(w>0&&h>0))return null;
    const center=mul(poly.reduce(add,[0,0]),1/poly.length);
    const segments=[...(scene.segments||[]),...faces.flatMap(face=>edges(face).map(([a,b])=>({a,b,stroke:2})))];
    const candidates=[];
    for(const [a,b] of edges(poly)){
      const edge=mid(a,b),d=sub(edge,center);
      if(length(d)<.01)continue;
      const n=unit(d);
      // Do not route through another face, e.g. the adjacent triangle.
      if(faces.some(face=>inside(add(edge,mul(n,.15)),face)))continue;
      const start=add(edge,mul(n,-Math.min(length(d),h*.6)));
      const extent=Math.min(w/(2*Math.abs(n[0])),h/(2*Math.abs(n[1])));
      for(let step=0;step<10;step++){
        const delta=extent+h*(.45+.25*step),pos=add(edge,mul(n,delta)),r=box(pos,w,h);
        if(r.x<bounds.x||r.y<bounds.y||r.x+w>bounds.x+bounds.w||r.y+h>bounds.y+bounds.h)continue;
        if(segments.some(s=>segmentBox(s.a,s.b,r)<.35*h+(s.stroke||0)/2))continue;
        if(faces.some(face=>inside(pos,face)))continue;
        if(labels.some(l=>boxDistance(l,r)<.3*Math.max(h,l.h)||segmentBox(start,pos,l)<.3*l.h))continue;
        const end=add(pos,mul(n,-extent-.2*h));
        if(Array.from({length:10},(_,i)=>add(edge,mul(n,(i+1)*delta/10))).some(pt=>faces.some(face=>inside(pt,face))))continue;
        candidates.push({center:pos,box:r,start,end,span:dist(start,end)});break;
      }
    }
    return candidates.sort((a,b)=>a.span-b.span)[0]||null;
  }
  function drawAreaLeader(el,poly,bb,scene,faces){
    const q=areaLeader(poly,{w:bb.width,h:bb.height},scene,faces);
    if(!q)return null;
    const ns=el.namespaceURI,ink=el.getAttribute('fill');
    const line=el.ownerDocument.createElementNS(ns,'path');
    line.setAttribute('d','M'+q.start.join(' ')+'L'+q.end.join(' '));
    line.setAttribute('stroke',ink);line.setAttribute('stroke-width',1.4);
    const dot=el.ownerDocument.createElementNS(ns,'circle');
    dot.setAttribute('cx',q.start[0]);dot.setAttribute('cy',q.start[1]);dot.setAttribute('r',2);dot.setAttribute('fill',ink);
    el.before(line,dot);
    return q;
  }
  function outward(p,prev,next){return mul(unit(add(unit(sub(prev,p)),unit(sub(next,p)))),-1)}
  function rightMark(o,a,b,size){const u=mul(unit(sub(a,o)),size),v=mul(unit(sub(b,o)),size);if(Math.abs(dot(unit(u),unit(v)))>1e-8)throw new RangeError('not a right angle');return [add(o,u),add(add(o,u),v),add(o,v)]}
  return {add,sub,mul,dot,cross,length,dist,normal,mid,unit,triangle,squareOutside,area,foot,rotate,rigid,fit,pointSeg,box,corners,edges,pointBox,segmentBox,boxDistance,inside,regionFits,candidates,place,areaLeader,drawAreaLeader,outward,rightMark};
});
