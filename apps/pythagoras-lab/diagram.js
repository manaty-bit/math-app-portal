/* Geometry-only preview; not a proof lesson. */
(function(root){
'use strict';
const g=root.PythagorasGeometry,ns='http://www.w3.org/2000/svg';
function element(tag,attrs={},text){const el=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))el.setAttribute(k,String(v));if(text!==undefined)el.textContent=text;return el}
function points(p){return p.map(x=>x.join(',')).join(' ')}
function render(host,locale='ja'){
 const w=340,h=300,t=g.triangle(3,4),sq=[g.squareOutside(t.B,t.C,t.A),g.squareOutside(t.C,t.A,t.B),g.squareOutside(t.A,t.B,t.C)];
 const project=g.fit([t.A,t.B,t.C,...sq.flat()],w,h,28).map;
 const svg=element('svg',{viewBox:'0 0 '+w+' '+h,role:'img','aria-label':locale==='ja'?'直角三角形と外側の3つの正方形。図形エンジンの確認用。':'Right triangle and three exterior squares. Geometry engine preview.'});
 svg.classList.add('geometry-preview');host.append(svg);
 const polys=sq.map(p=>p.map(project)),tri=[t.A,t.B,t.C].map(project),segments=[];
 function polygon(p,fill,stroke){svg.append(element('polygon',{points:points(p),fill,stroke,'stroke-width':1.5,'stroke-linejoin':'round'}));for(const [a,b] of g.edges(p))segments.push({a,b,stroke:1.5})}
 polys.forEach((p,i)=>polygon(p,['#d9e6f5','#dceee2','#f8e7c5'][i],['#4778b2','#4c9870','#b17c30'][i]));
 polygon(tri,'#ffffff','#34534b');
 const mark=g.rightMark(tri[2],tri[0],tri[1],8);svg.append(element('polyline',{points:points(mark),fill:'none',stroke:'#34534b','stroke-width':1.3}));for(let i=0;i<2;i++)segments.push({a:mark[i],b:mark[i+1],stroke:1.3});
 const labels=[];const scene={bounds:{x:2,y:2,w:w-4,h:h-4},segments,points:tri.map(p=>({p,radius:0})),labels};
 const failures=[];
 function label(text,spec,cls){const el=element('text',{x:0,y:0,'font-size':15,class:cls,fill:'#243f37'},text);svg.append(el);const b=el.getBBox();const place=g.place(spec,{w:b.width,h:b.height},scene);if(!place){el.remove();failures.push(text);return}el.setAttribute('transform','translate('+(place.center[0]-b.x-b.width/2)+' '+(place.center[1]-b.y-b.height/2)+')');labels.push(place.box)}
 function layoutLabels(){svg.querySelectorAll('text').forEach(x=>x.remove());labels.length=0;failures.length=0;
  tri.forEach((p,i)=>{const out=g.outward(p,tri[(i+2)%3],tri[(i+1)%3]);label(['A','B','C'][i],{kind:'point',p,directions:[out,g.rotate(out,Math.PI/4),g.rotate(out,-Math.PI/4),g.rotate(out,Math.PI/2),g.rotate(out,-Math.PI/2)]},'point-label')});
  [[1,2,'a'],[2,0,'b'],[0,1,'c']].forEach(([i,j,t])=>label(t,{kind:'segment',a:tri[i],b:tri[j],stroke:1.5},'variable-label'));
  host.dataset.labelFailures=failures.join(',');
  let warning=host.querySelector('.geometry-warning');if(warning)warning.remove();if(failures.length){warning=document.createElement('p');warning.className='geometry-warning';warning.textContent=(locale==='ja'?'配置未確認のラベル：':'Unplaced labels: ')+failures.join(', ');host.append(warning);}
 }
 layoutLabels();if(document.fonts?.ready)document.fonts.ready.then(()=>{if(svg.isConnected)layoutLabels()});
 return svg;
}
root.PythagorasDiagram={render};
})(globalThis);
