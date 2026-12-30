(function(root){
'use strict';
const m=root.PythagorasE03,g=root.PythagorasGeometry,ns='http://www.w3.org/2000/svg';
const copy={ja:{title:'5つのピースで正方形を完成させよう',start:'大きい方の正方形を、中心を通る垂直な2本の直線で切ります。1本は斜辺と平行です。',task:'5つのピースをドラッグして、右（または下）の正方形に敷き詰めよう。回転させる必要はありません。',done:'完成！切り分けた面積は移動しても変わりません。小さい2つの正方形が斜辺上の正方形をぴったり埋めました。',cut:'4つに切る',undo:'1手戻る',reset:'最初から',hint:'ヒント',piece:'ピース',slot:'置く場所',caseLabel:'直角をはさむ2辺',placed:'配置済み',wrong:'そこには入りません。形の向きを見てみよう。',choose:'ピースを選んでから場所を選べます。',source:'切る前の正方形',target:'斜辺上の正方形',note:'ペリガルの切り貼り証明。長い方の辺の正方形を4分割します。2辺が等しいときも成立します。2本の切り口は斜辺の半分ずつ（相似）で、移動先の正方形の角に合います。中央には短い方の辺の正方形が収まります。',center:'中央',corner:'角'},
en:{title:'Fill the square with five pieces',start:'Cut the larger leg square through its center along two perpendicular lines, one parallel to the hypotenuse.',task:'Drag all five pieces into the target square. No rotations are needed.',done:'Complete! Translation preserves area. The two leg squares fill the square on the hypotenuse.',cut:'Cut into four',undo:'Undo',reset:'Reset',hint:'Hint',piece:'Piece',slot:'Destination',caseLabel:'Leg lengths',placed:'Placed',wrong:'That piece does not fit there. Look at its orientation.',choose:'Select a piece, then select a destination.',source:'Source squares',target:'Hypotenuse square',note:'Perigal’s dissection. Cut the square on the longer leg; equal legs also work. By similarity, the cut segments from the center to the edges are half the hypotenuse, matching the half-sides of the target. The shorter leg square fills the center.',center:'Center',corner:'Corner'}};
const colors=['#a3c3eb','#a2d4b6','#f5d89a','#d0c0e9','#efb8a5'],strokes=['#315c91','#296a46','#94631f','#65528c','#9b5143'];
function node(tag,attrs={},text){const e=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,String(v));if(text!==undefined)e.textContent=text;return e}
function mount(host,reason,locale,state,onState,ui){
 const w=copy[locale];let s=state,x=m.build(...m.cases[s.index]),drag=null,animation=null,raf=null,disposed=false,layout=null,feedback='';
 const wrap=document.createElement('div');wrap.className='e03-work';host.append(wrap);
 const bar=document.createElement('div');bar.className='e03-bar';wrap.append(bar);
 const lab=document.createElement('label');lab.textContent=w.caseLabel+' ';const picker=document.createElement('select');m.cases.forEach(([a,b],i)=>{const op=document.createElement('option');op.value=i;op.textContent='('+a+', '+b+')';picker.append(op)});picker.classList.add('math-annotation');picker.value=s.index;lab.append(picker);bar.append(lab);
 function btn(parent,text,fn){const b=document.createElement('button');b.type='button';b.textContent=text;b.addEventListener('click',fn);parent.append(b);return b}
 const cut=btn(bar,w.cut,()=>change({type:'cut'})),undo=btn(bar,w.undo,()=>change({type:'undo'})),reset=btn(bar,w.reset,()=>change({type:'reset'})),hint=btn(bar,w.hint,()=>change({type:'hint'}));
 const svg=node('svg',{role:'img','aria-label':w.target});svg.classList.add('e03-svg');wrap.append(svg);
 const selects=document.createElement('div');selects.className='e03-selects';wrap.append(selects);
 const pieces=document.createElement('div'),slots=document.createElement('div');pieces.className=slots.className='e03-buttons';selects.append(pieces,slots);
 const status=document.createElement('p');status.className='e03-status';status.setAttribute('aria-live','polite');wrap.append(status);
 function stop(){if(raf!==null)cancelAnimationFrame(raf);raf=null;animation=null;drag=null}
 function change(a){stop();const prev=s;s=m.reduce(s,a);if(a.type==='case')x=m.build(...m.cases[s.index]);feedback='';if(s!==prev)onState(s);render()}
 picker.addEventListener('change',()=>change({type:'case',index:Number(picker.value)}));
 function position(i){return s.placed.includes(i)?x.pieces[i].target:x.pieces[i].origin}
 function setup(){
  const vertical=host.clientWidth<450&&matchMedia('(orientation: portrait)').matches;
  const dst=vertical?[-x.center[0],x.smallOrigin[1]-x.A/2-(x.A+x.B)/2-x.B*.35-x.center[1]]:[0,0];
  const target=x.target.map(p=>g.add(p,dst)),all=[...x.big,...x.small.map(p=>g.add(p,x.smallOrigin)),...target];
  const W=vertical?320:560,H=vertical?560:350;
  svg.setAttribute('viewBox','0 0 '+W+' '+H);
  layout={dst,map:g.fit(all,W,H,32).map};
 }
 function pos(i){const p=position(i);return s.placed.includes(i)?g.add(p,layout.dst):p}
 function target(i){return g.add(x.targets[i],layout.dst)}
 function draw(){
  svg.replaceChildren();const map=layout.map,pts=p=>p.map(q=>map(q).join(',')).join(' ');
  const poly=(p,a)=>{const el=node('polygon',{points:pts(p),...a});svg.append(el);return el};
  poly(x.big,{fill:'#eaf1ed',stroke:'#516e65','stroke-width':1.5,'stroke-dasharray':s.cut?'4 3':'none'});
  poly(x.small.map(p=>g.add(p,x.smallOrigin)),{fill:'#eaf1ed',stroke:'#516e65','stroke-width':1.5,'stroke-dasharray':s.cut?'4 3':'none'});
  poly(x.target.map(p=>g.add(p,layout.dst)),{fill:'#fff',stroke:'#45645a','stroke-width':2});
  if(!s.cut){const c=x.B/2;for(const v of [x.u,x.v]){const len=c/Math.max(Math.abs(v[0]),Math.abs(v[1]));const a=map(g.mul(v,-len)),b=map(g.mul(v,len));svg.append(node('line',{x1:a[0],y1:a[1],x2:b[0],y2:b[1],stroke:'#6e8a80','stroke-width':1.6,'stroke-dasharray':'5 4'}))}return}
  const order=[0,1,2,3,4].sort((a,b)=>Number(s.placed.includes(b))-Number(s.placed.includes(a)));
  if(drag){order.splice(order.indexOf(drag.id),1);order.push(drag.id)}
  if(animation){order.splice(order.indexOf(animation.id),1);order.push(animation.id)}
  for(const i of order){const piece=x.pieces[i],p=drag?.id===i?drag.pos:animation?.id===i?animation.pos:pos(i),el=poly(m.polygon(piece,p),{fill:colors[i],stroke:strokes[i],'stroke-width':s.selected===i?3:1.3,'data-piece':i});if(!s.placed.includes(i)){el.style.cursor='grab'}else el.style.pointerEvents='none';
   const center=g.mul(piece.poly.reduce(g.add,[0,0]),1/piece.poly.length),q=map(g.add(center,p)),label=node('text',{x:q[0],y:q[1],'text-anchor':'middle','dominant-baseline':'central','font-size':13,fill:strokes[i],'font-weight':700,'pointer-events':'none'},String(i+1));svg.append(label);
  }
  if(s.placed.length<5){for(let i=0;i<5;i++){if(s.placed.includes(i))continue;const [a,b]=map(target(i)),isHint=s.hint&&s.selected===i;svg.append(node('circle',{cx:a,cy:b,r:isHint?10:7,fill:isHint?'#eab54f':'#fff',stroke:isHint?'#745019':'#7d9188','stroke-width':isHint?2.4:1.2,'data-slot':i,opacity:s.selected===null?.6:1}));svg.append(node('text',{x:a+(i===4?0:8),y:b+(i===4?-9:-7),'font-size':11,fill:'#344b45','text-anchor':'middle','pointer-events':'none'},i===4?'◎':String(i+1)));}}
 }
 function controls(){cut.disabled=s.cut;undo.disabled=!s.placed.length;hint.disabled=s.selected===null;hint.setAttribute('aria-pressed',String(s.hint));pieces.replaceChildren();slots.replaceChildren();
  if(s.cut&&s.placed.length<5){for(let i=0;i<5;i++){const b=btn(pieces,w.piece+' '+(i+1),()=>change({type:'select',id:i}));b.disabled=s.placed.includes(i);b.setAttribute('aria-pressed',String(s.selected===i));b.style.borderColor=strokes[i];}
   for(let i=0;i<5;i++){const b=btn(slots,i===4?w.center:w.corner+' '+(i+1),()=>place(i));b.disabled=s.selected===null||s.placed.includes(i);if(s.hint&&s.selected===i)b.classList.add('primary')}
  }
  status.textContent=feedback||w.placed+' '+s.placed.length+' / 5'+(s.cut&&s.placed.length<5?' · '+w.choose:'');
  ui.title.textContent=w.title;ui.description.textContent=s.placed.length===5?w.done:s.cut?w.task:w.start;ui.step.textContent='PIECES '+s.placed.length+' / 5';ui.note.textContent=w.note;
  reason.replaceChildren();if(s.placed.length===5){const M=root.PythagorasMath,d=document.createElement('div'),sq=v=>M.sup(M.mi(v),M.mn(2));M.render(d,[M.row(sq('a'),M.mo('+'),sq('b'),M.mo('='),sq('c'))],{tex:'a^2+b^2=c^2'});const addText=s=>{const p=document.createElement('p');M.inlineText(p,s,locale);reason.append(p)};
 const h=document.createElement('h3');h.textContent=locale==='ja'?'一般の文字による証明':'General proof';reason.append(h);
 addText(locale==='ja'?'任意の直角三角形で、短い辺をa、長い辺をb、斜辺をcとする。長い辺の正方形の中心を通る2本の切断線は互いに垂直で、一方は斜辺と平行。相似より、中心から各切り口の端までの長さはc/2。':'For an arbitrary right triangle let a be the shorter leg, b the longer leg, and c the hypotenuse. The two perpendicular cuts pass through the center, one parallel to the hypotenuse. By similarity, each cut from the center to an edge has length c/2.');
 addText(locale==='ja'?'4つのピースの切断線を、斜辺上の正方形の隣り合う半辺に合わせる。隣り合う切り口が辺の中点で接する。相似から元の正方形の辺の中点と切り口の端の距離はa/2。内側に残る4辺は元の正方形の辺と平行で、各辺の長さはa/2＋a/2＝a。':'Translate the four pieces so their cut edges occupy the adjacent half-sides of the hypotenuse square and meet at their midpoints. By similarity each cut endpoint is a/2 from the midpoint of the original edge. The four inside edges are parallel to the original square and each has length a/2 + a/2 = a.');
 addText(locale==='ja'?'よって中央に一辺aの正方形がぴったり収まる。5つのピースの面積は平行移動しても変わらないので、':'The remaining central square has side a and is filled by the fifth piece. Translation preserves area; therefore:');
 reason.append(d);const source=document.createElement('a');source.href='https://mathshistory.st-andrews.ac.uk/Extras/Perigal_maths_astro/';source.target='_blank';source.rel='noopener noreferrer';source.textContent=locale==='ja'?'原典：ペリガルの切り貼り証明':'Source: Perigal’s dissection';reason.append(source)}
 }
 function render(){setup();draw();controls()}
 function animate(i,from,to,success){stop();const done=()=>{animation=null;raf=null;if(success){s=m.reduce(s,{type:'place',target:i});onState(s);feedback=''}else feedback=w.wrong;render()};if(matchMedia('(prefers-reduced-motion: reduce)').matches){done();return}let start=null;animation={id:i,pos:from};const tick=now=>{if(disposed||!animation)return;if(start===null)start=now;const t=Math.min(1,(now-start)/320),e=t*t*(3-2*t);animation.pos=g.add(from,g.mul(g.sub(to,from),e));draw();if(t<1)raf=requestAnimationFrame(tick);else done()};raf=requestAnimationFrame(tick)}
 function place(i){if(s.selected===null||animation)return;const id=s.selected;if(i!==id){feedback=w.wrong;controls();return}animate(id,pos(id),target(id),true)}
 function screen(e){const p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;const q=p.matrixTransform(svg.getScreenCTM().inverse()),o=layout.map([0,0]),unit=layout.map([1,0])[0]-o[0];return [(q.x-o[0])/unit,(o[1]-q.y)/unit]}
 svg.addEventListener('pointerdown',e=>{if(!s.cut||animation)return;const piece=e.target.closest('[data-piece]'),slot=e.target.closest('[data-slot]');if(slot){place(Number(slot.dataset.slot));return}if(!piece)return;const id=Number(piece.dataset.piece);if(s.placed.includes(id))return;s=m.reduce(s,{type:'select',id});onState(s);const p=screen(e);drag={id,pointer:e.pointerId,delta:g.sub(pos(id),p),pos:pos(id)};svg.setPointerCapture(e.pointerId);feedback='';draw();controls();e.preventDefault()});
 svg.addEventListener('pointermove',e=>{if(!drag||drag.pointer!==e.pointerId)return;drag.pos=g.add(screen(e),drag.delta);draw()});
 svg.addEventListener('pointerup',e=>{if(!drag||drag.pointer!==e.pointerId)return;const {id,pos:p}=drag;drag=null;if(g.dist(p,position(id))<x.B*.025){draw();controls();return}const near=m.nearest(x,g.sub(p,layout.dst));if(near===id)animate(id,p,target(id),true);else animate(id,p,position(id),false)});
 svg.addEventListener('pointercancel',()=>{drag=null;draw()});
 const observer=typeof ResizeObserver==='function'?new ResizeObserver(()=>{if(!drag&&!animation&&!disposed){setup();draw()}}):null;observer?.observe(host);render();
 return {dispose(){disposed=true;stop();observer?.disconnect()}};
}
root.PythagorasE03View={mount};
})(globalThis);
