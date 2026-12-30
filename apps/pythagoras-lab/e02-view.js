/* E02 visual proof. */
(function(root){
'use strict';
const m=root.PythagorasE02,g=root.PythagorasGeometry,ns='http://www.w3.org/2000/svg';
const copy={
ja:{title:['同じ三角形を4枚','真ん中は正方形？','残りの面積を予想','1枚目の移動完了','2枚目の移動完了','3枚目の移動完了','4枚目の移動完了','具体例の面積を比べる','任意の直角三角形で証明する'],body:['どんな直角三角形でも、合同なものを4枚用意します。外枠は一辺が a＋b の正方形です。','真ん中の4辺はすべて斜辺です。直角三角形の2つの鋭角の和は90°なので、真ん中の角はすべて90°。よって正方形です。','同じ4枚を同じ大きさの別の正方形へ移動します。移動後の残りの面積は移動前と比べて？','1枚目は形を変えずに移動しました。','2枚目も合同なままです。','3枚目も移動しました。','4枚すべて移動しました。','残った2つの四角形は辺a、bの正方形です。選んだ具体例で、外枠の面積から4枚の三角形の面積をひいて比べましょう。','ここからはa、bを任意の正の長さとします。直角をはさむ2辺をa、b、斜辺をcとする。どちらも同じ外枠から同じ4枚を除いた面積なので、文字式で証明できます。'],guess:['小さい','等しい','大きい'],chosen:'予想を選びました。動かして確かめよう。',yes:'予想どおり！',no:'同じ外枠から同じ4枚を除くことに注目しよう。',note:'移動中は部品が重なって見える場合があります。面積を比較するのは並べ終えた2つの配置です。',diagram:'同じ4枚の直角三角形を2つの正方形の間で移動する図',cases:'辺の長さ',left:'移動前',right:'移動後'},
en:{title:['Four identical triangles','Is the middle a square?','Make a prediction','Piece 1 moved','Piece 2 moved','Piece 3 moved','All four moved','Compare areas in this example','Prove the general case'],body:['Arrange four copies of any right triangle in a square of side a + b.','All four inner sides are hypotenuses. The two acute angles of a right triangle sum to 90°, so all four inner angles are right angles. The middle is a square.','Move the same pieces into another square of the same size. How will the remaining area compare with the original?','The first piece moved without changing shape.','The second piece is still congruent.','The third piece moved.','All four pieces have moved.','The remaining shapes are squares with sides a and b. Calculate the uncovered area for the selected numerical example.','Now let a and b be arbitrary positive leg lengths and c the hypotenuse. Both boards have equal area and lose four identical triangles. Prove the general result algebraically.'],guess:['Smaller','Equal','Larger'],chosen:'Prediction selected. Move the pieces to check.',yes:'Your prediction was correct!',no:'Notice that both boards lose the same four triangles.',note:'Pieces may appear to overlap during movement. Areas are compared only in the two completed arrangements.',diagram:'Four identical triangles moving between two squares',cases:'Side lengths',left:'Before',right:'After'}
};
function node(tag,attrs={},str){const e=document.createElementNS(ns,tag);for(const [k,v]of Object.entries(attrs))e.setAttribute(k,String(v));if(str!==undefined)e.textContent=str;return e}
function mount(host,index,locale){
 const x=m.model(index),w=copy[locale],L=x.L,svg=node('svg',{role:'img','aria-label':w.diagram});svg.classList.add('e02-diagram');host.append(svg);
 let offset,project,parts,ghosts,central,remain,labels,marks,lastFrame,layoutKey='',labelKey='';
 function setup(){
  const vertical=host.clientWidth>0&&host.clientHeight>1.1*host.clientWidth,key=String(vertical);
  if(key===layoutKey)return;layoutKey=key;labelKey='';svg.replaceChildren();
  const W=vertical?270:520,H=vertical?520:285;svg.setAttribute('viewBox','0 0 '+W+' '+H);
  offset=vertical?[0,-1.38*L]:[1.38*L,0];const right=x.outer.map(p=>g.add(p,offset));project=g.fit([...x.outer,...right],W,H,34).map;
  const pts=p=>p.map(q=>project(q).join(',')).join(' ');
  const poly=(p,attrs)=>{const e=node('polygon',{points:pts(p),...attrs});svg.append(e);return e};
  const text=(p,s)=>{
    const [a,b]=project(p),caption=node('text',{'font-size':19,fill:'#405c54'},s);
    svg.append(caption);
    root.PythagorasLabels.center(caption,a,b-.84*caption.getBBox().height);
  };
  poly(x.outer,{fill:'#fff',stroke:'#48685e','stroke-width':1.5});poly(right,{fill:'#fff',stroke:'#48685e','stroke-width':1.5});text([L/2,L],w.left);text(g.add([L/2,L],offset),w.right);
  central=poly(x.central,{fill:'#f5d89a',stroke:'#94631f','stroke-width':1.5,visibility:'hidden'});
  remain=x.remaining.map((p,i)=>poly(p.map(q=>g.add(q,offset)),{fill:['#a3c3eb','#a2d4b6'][i],stroke:['#4778b2','#4c9870'][i],'stroke-width':1.5,visibility:'hidden'}));
  ghosts=x.triBefore.map(p=>poly(p,{fill:'#edf3ef',stroke:'#81958d','stroke-width':1,'stroke-dasharray':'4 3',visibility:'hidden'}));
  const colors=['#bad6cb','#a8cabe','#d3e2dc','#c6d8d0'];parts=x.triBefore.map((p,i)=>poly(p,{fill:colors[i],stroke:'#356456','stroke-width':1.6,'data-piece':i}));
  marks=x.central.map((p,i)=>{const mark=g.rightMark(p,x.central[(i+1)%4],x.central[(i+3)%4],.065*L);const e=node('polyline',{points:pts(mark),fill:'none',stroke:'#94631f','stroke-width':1.2,visibility:'hidden'});svg.append(e);return e});
  labels=node('g');svg.append(labels);
 }
 function drawLabels(f){
  labels.replaceChildren();const jobs=[];if((f.step>=1&&f.cursor<=2)||f.step>=7)jobs.push([x.central,'c²','#795019']);
  if(f.step>=7)x.remaining.forEach((p,i)=>jobs.push([p.map(q=>g.add(q,offset)),['a²','b²'][i],['#315c91','#296a46'][i]]));
  const bounds=svg.viewBox.baseVal,placed=[...svg.querySelectorAll('text')].map(el=>{const b=el.getBBox();return {x:b.x,y:b.y,w:b.width,h:b.height}}),failures=[];
  const faces=[x.outer.map(project),x.outer.map(q=>project(g.add(q,offset)))];
  jobs.forEach(([p,s,color])=>{const el=node('text',{'font-size':18,'font-style':'italic',class:'e02-math-label',fill:color},s);labels.append(root.PythagorasLabels.svg(el));const pp=p.map(project);let q,bb;
   for(const size of [22,20,18,16,14,12]){el.setAttribute('font-size',size);bb=el.getBBox();q=g.place({kind:'region',poly:pp,stroke:1.5},{w:bb.width,h:bb.height},{bounds:{x:0,y:0,w:bounds.width,h:bounds.height},labels:placed});if(q)break}
   if(!q){el.setAttribute('font-size',15);bb=el.getBBox();q=g.drawAreaLeader(el,pp,bb,{bounds:{x:1,y:1,w:bounds.width-2,h:bounds.height-2},labels:placed},faces)}
   if(!q){el.remove();failures.push(s);return}el.setAttribute('transform','translate('+(q.center[0]-bb.x-bb.width/2)+' '+(q.center[1]-bb.y-bb.height/2)+')');placed.push(q.box);
  });
  host.dataset.labelFailures=failures.join(',');let warning=host.querySelector('.geometry-warning');if(warning)warning.remove();
  if(failures.length){warning=document.createElement('p');warning.className='geometry-warning';warning.textContent=(locale==='ja'?'図中に収まらない面積ラベル：':'Area labels outside diagram: ')+failures.join(', ');host.append(warning)}
 }
 function update(f){lastFrame=f;setup();const pts=p=>p.map(q=>project(q).join(',')).join(' '),moving=f.cursor>2&&f.cursor<6;
  const polys=m.pieces(x,f.cursor,offset);parts.forEach((el,i)=>{el.setAttribute('points',pts(polys[i]));el.setAttribute('stroke-width',moving&&i===Math.floor(f.cursor-2)?2.7:1.6)});
  central.setAttribute('visibility',((f.step>=1&&f.cursor<=2)||f.step>=7)?'visible':'hidden');
  remain.forEach(e=>e.setAttribute('visibility',f.step>=7?'visible':'hidden'));ghosts.forEach(e=>e.setAttribute('visibility',f.step>=7?'visible':'hidden'));marks.forEach(e=>e.setAttribute('visibility',f.step===1?'visible':'hidden'));
  const key=[f.step,f.cursor<=2].join(':');if(key!==labelKey){labelKey=key;drawLabels(f)}
 }
 const observer=typeof ResizeObserver==='function'?new ResizeObserver(()=>{if(lastFrame&&svg.isConnected)update(lastFrame)}):null;observer?.observe(host);
 document.fonts?.ready.then(()=>{if(svg.isConnected&&lastFrame)drawLabels(lastFrame)});
 return {update,dispose:()=>observer?.disconnect()};
}
function explain(target,index,step,guess,locale,onGuess){
 const w=copy[locale],M=root.PythagorasMath;target.replaceChildren();const R=M.row,N=M.mn,O=M.mo,V=M.mi,S=v=>M.sup(V(v),N(2));
 function equation(parts,tex){const d=document.createElement('div');M.render(d,parts,{tex});target.append(d)}
 if(step===1)equation([R(S('c'))],'c^2');
 if(step===2){const options=document.createElement('div');options.className='prediction-options';['less','equal','greater'].forEach((k,i)=>{const b=document.createElement('button');b.type='button';b.textContent=w.guess[i];b.setAttribute('aria-pressed',String(guess===k));b.addEventListener('click',()=>onGuess(k));options.append(b)});target.append(options);if(m.validGuess(guess)){const p=document.createElement('p');p.className='prediction-feedback';p.textContent=w.chosen;target.append(p)}}
 
 if(step===7){
 const x=m.model(index),a=x.a,b=x.b,L=a+b,removed=2*a*b,area=L*L-removed;
 const p=s=>{const el=document.createElement('p');el.textContent=s;target.append(el)};
 const sq=n=>M.sup(N(n),N(2));
 p(locale==='ja'?'移動前：外枠から4枚をひいた面積':'Before: outer square minus four triangles');
 equation([R(sq(L),O('−'),N(4),O('×'),M.frac(R(N(a),O('×'),N(b)),N(2)),O('='),N(area))],L+'^2-4\\times\\frac{'+a+'\\times'+b+'}{2}='+area);
 p(locale==='ja'?'移動後：2つの正方形の面積':'After: the two remaining squares');
 equation([R(sq(a),O('+'),sq(b),O('='),N(area))],a+'^2+'+b+'^2='+area);
 }
 if(step===8){
 const p=s=>{const el=document.createElement('p');el.textContent=s;target.append(el)},a=V('a'),b=V('b'),whole=M.sup(R(O('('),a,O('+'),b,O(')')),N(2)),removed=R(N(4),O('×'),M.frac(R(a,b),N(2)));
 p(locale==='ja'?'移動前の中央は4辺がcで、4つの角が直角の正方形。':'Before: the middle is a square with four sides c and four right angles.');
 equation([R(S('c'),O('='),whole,O('−'),removed)],'c^2=(a+b)^2-4\\times\\frac{ab}{2}');
 p(locale==='ja'?'移動後の残りは辺a、bの正方形。':'After: the remaining squares have sides a and b.');
 equation([R(S('a'),O('+'),S('b'),O('='),whole,O('−'),removed)],'a^2+b^2=(a+b)^2-4\\times\\frac{ab}{2}');
 p(locale==='ja'?'右辺が同じなので、':'The right-hand sides are equal. Therefore:');
 equation([R(S('a'),O('+'),S('b'),O('='),S('c'))],'a^2+b^2=c^2');if(m.validGuess(guess)){const p=document.createElement('p');p.className='prediction-feedback';p.textContent=guess==='equal'?w.yes:w.no;target.append(p)}}
}
root.PythagorasE02View={copy,mount,explain};
})(globalThis);
