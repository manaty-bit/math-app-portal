/* U03 signed areas and function norms */
(function(root){'use strict';const m=root.PythagorasU03,ns='http://www.w3.org/2000/svg',pi=Math.PI,copy={"ja":{"title":["関数をベクトルとして考える","2つの関数の積を描く","積分するといくつ？","正と負の面積が打ち消し合う","関数の長さを定義する","関数の三平方の定理","フーリエ解析へ"],"body":["区間−π≦x≦πで f(x)=A sin x、g(x)=B cos x を考えます。関数の内積を積の定積分で定義します。","積のグラフに切り替えます。x軸より上は正、下は負の符号付き面積です。","区間全体の積の定積分は正、負、0のどれでしょう？","積分範囲を左から右へ広げます。積は奇関数なので対称区間の積分は0です。","ノルムの2乗は関数の2乗の定積分です。振幅1の正弦・余弦の2乗はどちらもπになります。","和のノルムの2乗を展開すると交差項が現れます。直交する関数では内積が0なので、この項が消えます。","直交する波の和のノルムの2乗は各成分の平方和です。フーリエ解析への入り口になります。"],"guess":["0","正の数","負の数"],"yes":"正解。次へ進み、面積を確かめよう。","no":"正と負の面積の和に注目しよう。","cases":"振幅の例","diagram":"正弦波・余弦波と積の符号付き面積","note":"曲線が直角に交わるという意味ではありません。内積は解析式で計算し、図はサンプル描画です。","f":"f（青）","g":"g（緑）","sum":"f＋g（金）","product":"fg（紫）","positive":"正の面積","negative":"負の面積","integral":"積分値","normF":"fのノルムの2乗","normG":"gのノルムの2乗","normSum":"和のノルムの2乗","limit":"積分の上端","reset":"区間全体に戻す","full":"区間全体の内積","zero":"直交：交差項0"},"en":{"title":["Functions as vectors","Plot the product","What is the integral?","Signed areas cancel","Define the length of a function","Pythagoras for functions","Toward Fourier analysis"],"body":["Consider f(x)=A sin x and g(x)=B cos x on −π ≤ x ≤ π. Define their inner product as the integral of their product.","Plot the product. Area above the axis is positive; below is negative.","Is the integral over the full interval positive, negative, or zero?","Sweep the interval left to right. The product is odd, so its integral over the symmetric interval is zero.","The squared norm is the integral of the square. Unit-amplitude sine and cosine each have squared norm π.","Expanding the squared norm gives a cross term. Orthogonality makes it zero.","The squared norm of a sum of orthogonal waves is the sum of their squared norms. This is a gateway to Fourier analysis."],"guess":["Zero","Positive","Negative"],"yes":"Correct. Continue to check the signed areas.","no":"Look at the sum of positive and negative areas.","cases":"Amplitude example","diagram":"Sine, cosine and signed product areas","note":"Orthogonality refers to the function inner product, not intersections at right angles. Integrals are analytic; plots are sampled.","f":"f (blue)","g":"g (green)","sum":"f + g (gold)","product":"fg (purple)","positive":"Positive area","negative":"Negative area","integral":"Integral","normF":"Squared norm of f","normG":"Squared norm of g","normSum":"Squared norm of sum","limit":"Upper integration limit","reset":"Return to full interval","full":"Full-interval inner product","zero":"Orthogonal: cross term zero"}};
function node(tag,attrs={},s){const e=document.createElementNS(ns,tag);for(const [k,v]of Object.entries(attrs))e.setAttribute(k,String(v));if(s!==undefined)e.textContent=s;return e}
function fmt(x){return String(Math.round((Math.abs(x)<1e-9?0:x)*1000)/1000)}
function mount(host,index,locale,parameters={}){const z=m.model(index),w=copy[locale],wrap=document.createElement('div');wrap.className='u03-work';host.append(wrap);const svg=node('svg',{viewBox:'0 0 480 290',role:'img','aria-label':w.diagram,class:'u03-diagram'});wrap.append(svg);const legend=document.createElement('p');legend.className='u03-legend';wrap.append(legend);const l=document.createElement('label'),s=document.createElement('span'),input=document.createElement('input'),output=document.createElement('output'),reset=document.createElement('button');l.className='u03-range';s.textContent=w.limit;input.type='range';input.min=0;input.max=100;input.step=1;input.value=parameters.manual??100;reset.type='button';reset.textContent=w.reset;l.append(s,input,output);wrap.append(l,reset);const metrics=document.createElement('div');metrics.className='u03-metrics';wrap.append(metrics);const vals=Array.from({length:3},()=>{const d=document.createElement('div'),cap=document.createElement('span'),v=document.createElement('strong');d.append(cap,v);metrics.append(d);return {cap,v}});let last,key='',manual=parameters.manual??100,previous=parameters.previous??-1;
input.addEventListener('input',()=>{manual=Number(input.value);if(last)update(last,true)});reset.addEventListener('click',()=>{manual=100;input.value=100;if(last)update(last,true)});
function update(f,force=false){last=f;const step=f.step;if(step!==previous&&step===3){manual=100;input.value=100}previous=step;Object.assign(parameters,{manual,previous});const k=f.cursor.toFixed(4)+':'+manual;if(!force&&k===key)return;key=k;const fr=m.frame(index,f.cursor),product=step>=1&&step<=3,norm=step>=4,showArea=step>=2,limit=step===2?fr.end:step===3?-pi+2*pi*manual/100:pi;l.hidden=step!==3;reset.hidden=step!==3;metrics.hidden=step<3&&!(step===2&&f.cursor>2);const coefficient=Number(fmt(limit/pi));root.PythagorasLabels.value(output,coefficient===0?'0':(coefficient===1?'':coefficient===-1?'−':fmt(coefficient))+'π');svg.replaceChildren();
const max=product?Math.max(1,Math.abs(z.A*z.B)/2*1.18):Math.max(1,Math.abs(z.A),Math.abs(z.B),norm?Math.hypot(z.A,z.B):0)*1.17,left=62,right=451,top=16,bottom=229,
 px=x=>left+(x+pi)/(2*pi)*(right-left),py=y=>(bottom+top)/2-y/max*((bottom-top)/2-4),point=(x,y)=>[px(x),py(y)].join(' ');
const labels=root.PythagorasLabels;
function glyph(parent,s,attrs={}){
 const el=labels.svg(node('text',{fill:'#3c5249','font-size':17,...attrs},s));
 parent.append(el);
 return el;
}
function text(x,y,s,attrs={}){
 labels.center(glyph(svg,s,attrs),x,y);
}
// Half-period labels are real stacked fractions. Measure the whole expression
// (including a possible leading minus) before centring it under its tick.
function halfPi(negative){
 const group=node('g',{'aria-label':negative?'−π/2':'π/2'});
 svg.append(group);
 const numerator=glyph(group,'π',{'font-size':15}),denominator=glyph(group,'2',{'font-size':15});
 const n=numerator.getBBox(),d=denominator.getBBox(),half=Math.max(n.width,d.width)/2+2;
 labels.center(numerator,0,-n.height/2-1);
 labels.center(denominator,0,d.height/2+1);
 group.append(node('line',{x1:-half,x2:half,y1:0,y2:0,stroke:'#3c5249','stroke-width':1}));
 if(negative){
  const sign=glyph(group,'−');
  labels.center(sign,-half-2-sign.getBBox().width/2,0);
 }
 return group;
}
for(const x of [-pi,-pi/2,0,pi/2,pi]){
 svg.append(node('line',{x1:px(x),y1:top,x2:px(x),y2:bottom,stroke:x===0?'#8aa39a':'#d2ded8','stroke-width':x===0?1.3:1}));
 const tick=Math.abs(x)===pi/2?halfPi(x<0):glyph(svg,x<0?'−π':x>0?'π':'0');
 labels.center(tick,px(x),265);
}
svg.append(node('line',{x1:left,y1:py(0),x2:right,y2:py(0),stroke:'#718b80','stroke-width':1.3}));
text(right+15,py(0),'x');
for(const y of [-max/2,max/2]){
 svg.append(node('line',{x1:left,y1:py(y),x2:right,y2:py(y),stroke:'#d2ded8','stroke-width':1}));
 const tick=glyph(svg,fmt(y),{'font-size':15}),box=tick.getBBox();
 labels.center(tick,left-.4*box.height-box.width/2,py(y));
}
function curve(fn,color,dash=false){svg.append(node('polyline',{points:Array.from({length:257},(_,i)=>{const x=-pi+2*pi*i/256;return point(x,fn(x))}).join(' '),fill:'none',stroke:color,'stroke-width':2.5,...(dash?{'stroke-dasharray':'6 4'}:{})}))}
if(product){if(showArea)for(const r of m.signedRegions(z,limit)){const points=[point(r.l,0),...Array.from({length:65},(_,i)=>{const x=r.l+(r.r-r.l)*i/64;return point(x,z.product(x))}),point(r.r,0)];svg.append(node('polygon',{points:points.join(' '),fill:r.sign>=0?'#b5ddc2':'#d8c8ed','fill-opacity':.8}));if(r.r-r.l>pi/4&&Math.abs(r.area)>1e-6){const x=(r.l+r.r)/2;text(px(x),py(z.product(x)/2),r.sign>0?'+':'−',{'font-size':19,fill:r.sign>0?'#296a46':'#65458b'})}}
curve(z.product,'#7553a1');if(showArea)svg.append(node('line',{x1:px(limit),y1:top,x2:px(limit),y2:bottom,stroke:'#a6742a','stroke-width':1.5,'stroke-dasharray':'4 3'}));root.PythagorasLabels.legend(legend,[w.product],locale);
const regions=m.signedRegions(z,limit),pos=regions.filter(r=>r.area>0).reduce((s,r)=>s+r.area,0),neg=regions.filter(r=>r.area<0).reduce((s,r)=>s+r.area,0);[w.positive,w.negative,w.integral].forEach((s,i)=>{root.PythagorasMath.inlineText(vals[i].cap,s,locale);root.PythagorasLabels.value(vals[i].v,fmt([pos,neg,pos+neg][i]))});
}else{curve(z.f,'#4778b2');curve(z.g,'#4c9870',true);if(norm)curve(z.sum,'#b48032');root.PythagorasLabels.legend(legend,[w.f,w.g,...(norm?[w.sum]:[])],locale);[w.normF,w.normG,w.normSum].forEach((s,i)=>{root.PythagorasMath.inlineText(vals[i].cap,s,locale);const a=[z.A*z.A,z.B*z.B,z.A*z.A+z.B*z.B][i];root.PythagorasLabels.value(vals[i].v,a===0?'0':(a===1?'':fmt(a))+'π')});}
}
document.fonts?.ready.then(()=>{if(last&&svg.isConnected)update(last,true)});return {update,dispose(){}}}
function explain(target,index,step,guess,locale,onGuess){const w=copy[locale],M=root.PythagorasMath,V=M.mi,N=M.mn,O=M.mo,R=M.row,U=M.upright,eq=O('='),plus=O('+'),f=V('f'),g=V('g'),x=V('x'),p=V('π'),sq=s=>M.sup(s,N(2)),norm=s=>sq(R(O('‖'),s,O('‖'))),inner=(a,b)=>R(O('⟨'),a,O(','),b,O('⟩')),integral=(expr)=>R({tag:'msubsup',children:[O('∫'),R(O('−'),p),p]},expr,U('d'),x),fn=name=>R(name,O('('),x,O(')')),sin=R(U('sin'),x),cos=R(U('cos'),x);
target.replaceChildren();function line(parts,tex){const d=document.createElement('div');M.render(d,[R(...parts)],{tex});target.append(d)}function para(s){const e=document.createElement('p');e.textContent=s;target.append(e)}
if(step===0){line([fn(f),eq,V('A'),sin],'f(x)=A\\sin x');line([fn(g),eq,V('B'),cos],'g(x)=B\\cos x');line([inner(f,g),eq,integral(R(fn(f),fn(g)))],'\\langle f,g\\rangle=\\int_{-\\pi}^{\\pi}f(x)g(x)\\,dx')}
if(step===1||step===2){line([fn(f),fn(g),eq,V('A'),V('B'),sin,cos],'f(x)g(x)=AB\\sin x\\cos x');line([eq,M.frac(R(V('A'),V('B')),N(2)),U('sin'),N(2),x],'=\\frac{AB}{2}\\sin 2x')}
if(step===2){const row=document.createElement('div');row.className='prediction-options';['zero','positive','negative'].forEach((k,i)=>{const e=document.createElement('button');e.type='button';root.PythagorasLabels.choice(e,w.guess[i],locale);e.setAttribute('aria-pressed',String(k===guess));e.addEventListener('click',()=>onGuess(k));row.append(e)});target.append(row);if(m.validGuess(guess))para(guess==='zero'?w.yes:w.no)}
if(step===3){para(w.full);line([inner(f,g),eq,integral(R(V('A'),V('B'),sin,cos)),eq,N(0)],'\\langle f,g\\rangle=\\int_{-\\pi}^{\\pi}AB\\sin x\\cos x\\,dx=0');line([f,O('⊥'),g],'f\\perp g')}
if(step===4){line([norm(f),eq,integral(sq(fn(f))),eq,p,sq(V('A'))],'\\|f\\|^2=\\int_{-\\pi}^{\\pi}f(x)^2\\,dx=\\pi A^2');line([norm(g),eq,p,sq(V('B'))],'\\|g\\|^2=\\pi B^2')}
if(step>=5){if(step===5){line([norm(R(f,plus,g)),eq,norm(f),plus,norm(g),plus,N(2),inner(f,g)],'\\|f+g\\|^2=\\|f\\|^2+\\|g\\|^2+2\\langle f,g\\rangle');line([N(2),inner(f,g),eq,N(0)],'2\\langle f,g\\rangle=0');para(w.zero)}line([norm(R(f,plus,g)),eq,norm(f),plus,norm(g)],'\\|f+g\\|^2=\\|f\\|^2+\\|g\\|^2');line([norm(R(f,plus,g)),eq,p,O('('),sq(V('A')),plus,sq(V('B')),O(')')],'\\|f+g\\|^2=\\pi(A^2+B^2)');}}
root.PythagorasU03View={copy,mount,explain};})(globalThis);