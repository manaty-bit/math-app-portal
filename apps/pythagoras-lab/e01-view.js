/* E01 interactive view. One model, one timeline, no proof claimed. */
(function(root){
'use strict';
const g=root.PythagorasGeometry,m=root.PythagorasE01,ns='http://www.w3.org/2000/svg';
const palette=[['#d8e6f7','#729fd5','#315c91'],['#dceee2','#82bf98','#296a46'],['#f9e9c6','#efc36c','#94631f']];
const copy={ja:{title:['3つの正方形','青い正方形を数えよう','緑の正方形を数えよう','予想してみよう','黄色の正方形を確かめよう','面積の関係を発見！'],body:['直角三角形の3辺に正方形をつくりました。面積はどのような関係になるでしょう？','1辺の長さが3などの整数なら、1辺が1の正方形に分けて数えられます。','もう1つの正方形も、同じように数えてみましょう。','青と緑の面積の和は、黄色の面積より小さい？ 等しい？ 大きい？','黄色の正方形の方眼も順に数えてみましょう。','この直角三角形では、2つの小さい正方形の面積の和が、大きな正方形の面積に等しくなりました。'],colors:['青','緑','黄'],guess:['小さい','等しい','大きい'],chosen:'予想を選びました。次の手順で確かめよう。',resultYes:'予想どおり！',resultNo:'予想と違ったね。方眼の数を比べてみよう。',note:'ここでは3辺の長さが分かっている具体例を観察しています。すべての直角三角形で成り立つことは、次の教材で証明します。',diagram:'直角三角形と各辺の外側の正方形',cases:'三角形を変更',area:'面積',unit:'マス',unknown:'まだ数えていません'},en:{title:['Three squares','Count the blue square','Count the green square','Make a prediction','Count the yellow square','Discover the area relationship!'],body:['Build a square on each side of a right triangle. How are the areas related?','Divide the square into unit squares and count them.','Count the second square in the same way.','Is the sum of the blue and green areas smaller than, equal to, or larger than the yellow area?','Count the unit squares in the yellow square.','For this right triangle, the sum of the two smaller square areas equals the area of the largest square.'],colors:['Blue','Green','Yellow'],guess:['Smaller','Equal','Larger'],chosen:'Prediction selected. Advance to check it.',resultYes:'Your prediction was correct!',resultNo:'Compare the numbers of unit squares again.',note:'This is an observation of examples with known side lengths, not a proof for all right triangles. The next lesson gives a general proof.',diagram:'Right triangle with three exterior squares',cases:'Change triangle',area:'Area',unit:'unit squares',unknown:'Not counted yet'}};
function node(tag,attrs={},str){const el=document.createElementNS(ns,tag);for(const [k,v]of Object.entries(attrs))el.setAttribute(k,String(v));if(str!==undefined)el.textContent=str;return el}
const pts=p=>p.map(v=>v.join(',')).join(' ');
function mount(host,index,locale){const x=m.model(index),words=copy[locale],w=380,h=330,project=g.fit([...x.triangle,...x.squares.flatMap(s=>s.poly)],w,h,36).map;
 const svg=node('svg',{viewBox:'0 0 '+w+' '+h,role:'img','aria-label':words.diagram});svg.classList.add('e01-diagram');host.append(svg);
 const outlines=[],gridSegments=[],labels=[],cells=[],squares=x.squares.map(s=>s.poly.map(project)),tri=x.triangle.map(project),stroke=1.35;
 squares.forEach((poly,i)=>{const colors=palette[i];svg.append(node('polygon',{points:pts(poly),fill:colors[0],stroke:'none'}));const group=node('g',{'aria-hidden':'true'});svg.append(group);cells[i]=x.squares[i].cells.map(p=>{const q=p.map(project);const el=node('polygon',{points:pts(q),fill:colors[1],stroke:colors[2],'stroke-width':.55,visibility:'hidden'});group.append(el);return el});svg.append(node('polygon',{points:pts(poly),fill:'none',stroke:colors[2],'stroke-width':stroke}));for(const [a,b]of g.edges(poly))outlines.push({a,b,stroke});});
 svg.append(node('polygon',{points:pts(tri),fill:'#fff',stroke:'#344b45','stroke-width':stroke}));
 for(const [a,b]of g.edges(tri))outlines.push({a,b,stroke});
 const mark=g.rightMark(tri[2],tri[0],tri[1],Math.min(8,g.dist(tri[2],tri[0])*.18,g.dist(tri[2],tri[1])*.18));svg.append(node('polyline',{points:pts(mark),fill:'none',stroke:'#344b45','stroke-width':1.4}));for(let i=0;i<2;i++)outlines.push({a:mark[i],b:mark[i+1],stroke:1.4});
 let labelKey='',latestFrame=null;
 function drawLabels(showC){svg.querySelectorAll('.e01-length').forEach(n=>n.remove());labels.length=0;const failures=[];
 squares.forEach((p,i)=>{if(i===2&&!showC)return;const a=p[2],b=p[3],el=node('text',{class:'e01-length','font-size':15,fill:palette[i][2],'font-weight':600},String(x.squares[i].n));svg.append(el);const bbox=el.getBBox();const outward=g.sub(g.mid(a,b),g.mid(p[0],p[1]));const prefer=g.dot(g.normal(g.sub(b,a)),outward)>0?1:-1;
 // Include grid boundaries as obstacles, and prioritize the exterior of the far edge.
 const placed=g.place({kind:'segment',a,b,stroke,prefer},{w:bbox.width,h:bbox.height},{bounds:{x:2,y:2,w:w-4,h:h-4},segments:outlines,labels});
 if(!placed||g.dot(g.sub(placed.center,g.mid(a,b)),outward)<=0){el.remove();failures.push(String(i+1));return}el.setAttribute('transform','translate('+(placed.center[0]-bbox.x-bbox.width/2)+' '+(placed.center[1]-bbox.y-bbox.height/2)+')');labels.push(placed.box)});
 host.dataset.labelFailures=failures.join(',');
 let warning=host.querySelector('.geometry-warning');if(warning)warning.remove();if(failures.length){warning=document.createElement('p');warning.className='geometry-warning';warning.textContent=locale==='ja'?'図形ラベルの配置要確認':'Label placement requires review';host.append(warning);}
 }
 function update(f){latestFrame=f;const showC=f.step>=4,key=String(showC);for(let i=0;i<3;i++){const n=m.shown(f,x.squares[i].n,i);cells[i].forEach((el,j)=>el.setAttribute('visibility',j<n?'visible':'hidden'));}if(labelKey!==key){labelKey=key;drawLabels(showC)}}
 if(document.fonts?.ready)document.fonts.ready.then(()=>{if(svg.isConnected&&latestFrame)drawLabels(latestFrame.step>=4)});
 return {update,model:x};
}
function explain(target,index,step,guess,locale,onGuess){const x=m.model(index),w=copy[locale];target.replaceChildren();const counts=document.createElement('div');counts.className='area-counts';for(let i=0;i<3;i++){const ready=step>=[1,2,4][i],card=document.createElement('div');card.className='area-count area-'+i;const title=document.createElement('span');title.textContent=w.colors[i]+' · '+w.area;const val=document.createElement('strong');val.textContent=ready?String(x.squares[i].n**2):'?';card.append(title,val);counts.append(card);}target.append(counts);
 const M=root.PythagorasMath;
 function equation(parts,tex){const el=document.createElement('div');M.render(el,parts,{tex});target.append(el)}
 const N=M.mn,O=M.mo,R=M.row;
 if(step===1)equation([R(N(x.a),O('×'),N(x.a),O('='),N(x.a*x.a))],x.a+'\\times'+x.a+'='+x.a*x.a);
 if(step===2||step===3)equation([R(N(x.a*x.a),O('+'),N(x.b*x.b))],x.a*x.a+'+'+x.b*x.b);
 if(step===3){const options=document.createElement('div');options.className='prediction-options';['less','equal','greater'].forEach((key,i)=>{const btn=document.createElement('button');btn.type='button';btn.textContent=w.guess[i];btn.setAttribute('aria-pressed',String(guess===key));btn.addEventListener('click',()=>onGuess(key));options.append(btn)});target.append(options);if(m.validGuess(guess)){const p=document.createElement('p');p.textContent=w.chosen;p.className='prediction-feedback';target.append(p)}}
 if(step>=4)equation([R(N(x.c),O('×'),N(x.c),O('='),N(x.c*x.c))],x.c+'\\times'+x.c+'='+x.c*x.c);
 if(step===5){equation([R(N(x.a*x.a),O('+'),N(x.b*x.b),O('='),N(x.c*x.c))],x.a*x.a+'+'+x.b*x.b+'='+x.c*x.c);if(m.validGuess(guess)){const p=document.createElement('p');p.className='prediction-feedback';p.textContent=guess==='equal'?w.resultYes:w.resultNo;target.append(p)}}
}
root.PythagorasE01View={copy,mount,explain};
})(globalThis);
