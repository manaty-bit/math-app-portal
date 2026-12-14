/* Temporary Phase 04 motion preview, replaced by the E01 lesson in Phase 05. */
(function(root){
'use strict';
const ns='http://www.w3.org/2000/svg',a=root.PythagorasAnimation,g=root.PythagorasGeometry;
const poses=[{angle:0,x:0,y:0},{angle:0,x:5,y:0},{angle:Math.PI/2,x:9,y:0},{angle:Math.PI/2,x:9,y:3}];
const steps={ja:['元の直角三角形','平行移動','90°回転','さらに平行移動'],en:['Original right triangle','Translation','90° rotation','Another translation']};
const durations=[800,900,800],p=[[0,0],[4,0],[0,3]];
function make(tag,attrs={}){const n=document.createElementNS(ns,tag);for(const [k,v]of Object.entries(attrs))n.setAttribute(k,v);return n}
function mount(host,locale){const svg=make('svg',{viewBox:'0 0 340 230',role:'img','aria-label':locale==='ja'?'合同な三角形の移動と回転の確認用':'Preview of rigid translation and rotation'});svg.classList.add('motion-preview');host.append(svg);
 const map=g.fit([[-.5,-.5],[10,7.5]],340,230,24).map;
 const pts=q=>q.map(x=>map(x).join(',')).join(' ');
 svg.append(make('polygon',{points:pts(p),fill:'none',stroke:'#748982','stroke-width':1.5,'stroke-dasharray':'5 4'}));
 const poly=make('polygon',{fill:'#a2d4b6',stroke:'#356d5d','stroke-width':2,'stroke-linejoin':'round'});svg.append(poly);
 const mark=make('polyline',{fill:'none',stroke:'#356d5d','stroke-width':1.6});svg.append(mark);
 const update=f=>{const q=a.rigidFrame(p,poses[f.from],poses[f.to],f.t);poly.setAttribute('points',pts(q));mark.setAttribute('points',pts(g.rightMark(q[0],q[1],q[2],.35)));};
 return {update};
}
root.PythagorasMotionPreview={mount,durations,steps};
})(globalThis);
