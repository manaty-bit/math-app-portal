/* Math in diagram annotations and short, changing readouts.
   Typeset before getBBox(), so placement sees the actual glyphs and scripts. */
(function (root) {
  'use strict';
  const svgNS='http://www.w3.org/2000/svg', mathNS='http://www.w3.org/1998/Math/MathML';
  const italic=ch=>String.fromCodePoint(ch==='h'?0x210e:
    ch==='π'?0x1d70b:ch>='a'?0x1d44e+ch.charCodeAt(0)-97:0x1d434+ch.charCodeAt(0)-65);
  const normalMinus=s=>String(s).replaceAll('-','−');
  function span(el,text,attrs={}){
    const t=el.ownerDocument.createElementNS(svgNS,'tspan');
    for(const [name,v] of Object.entries(attrs))t.setAttribute(name,v);
    t.textContent=text;
    el.append(t);
  }
  function svg(el,{variable=false}={}){
    const source=normalMinus(el.textContent);
    el.setAttribute('aria-label',source);
    el.setAttribute('font-style','normal');
    el.classList.add('math-annotation');
    el.replaceChildren();
    let gap=0;
    for(const [i,ch] of [...source].entries()){
      if(ch==='²'||/[₀-₉]/.test(ch)){
        const up=ch==='²';
        span(el,up?'2':String(ch.codePointAt(0)-0x2080),{'font-size':'70%','baseline-shift':up?'super':'sub'});
        continue;
      }
      const space=ch==='='?5:i>0&&/[+−]/.test(ch)?4:0;
      const glyph=/[a-zπ]/.test(ch)||variable&&/[A-Z]/.test(ch)?italic(ch):ch;
      span(el,glyph,space||gap?{dx:((space||gap)/18)+'em'}:{});
      gap=space;
    }
    return el;
  }
  // Axis ticks use the centre of the measured glyph box, never its baseline.
  function center(el,x,y){
    const b=el.getBBox();
    el.setAttribute('transform','translate('+(x-b.x-b.width/2)+' '+(y-b.y-b.height/2)+')');
  }
  function token(tag,text,attrs={}){
    const el=document.createElementNS(mathNS,tag);
    if(text!==undefined)el.textContent=text;
    for(const [k,v] of Object.entries(attrs))el.setAttribute(k,v);
    return el;
  }
  function math(...nodes){
    const el=token('math',undefined,{display:'inline',class:'inline-math'});
    el.append(...nodes);
    return el;
  }
  function amount(raw){
    const out=math();
    let s=normalMinus(raw);
    if(/^[+−≒≈]/.test(s)){
      out.append(token('mo',s[0],{form:'prefix',lspace:0,rspace:/^[≒≈]/.test(s)?'0.277778em':0}));
      s=s.slice(1);
    }
    const n=s.replace(/[π°]$/,'');
    if(n)out.append(token('mn',n));
    if(s.endsWith('π'))out.append(token('mi','π'));
    if(s.endsWith('°'))out.append(token('mo','°',{lspace:0,rspace:0}));
    return out;
  }
  function value(el,v){el.replaceChildren(amount(v))}
  function choice(el,s,locale){
    if(/^[+−-]?\d+(?:\.\d+)?$/.test(s))value(el,s);
    else root.PythagorasMath.inlineText(el,s,locale);
  }
  // Keep each formula together with its colour key, outside the MathML.
  function legend(el,items,locale){
    el.replaceChildren();
    for(const item of items){
      const key=el.ownerDocument.createElement('span');
      const formula=item.split(/[（(]/,1)[0].trimEnd();
      root.PythagorasMath.inlineText(key,formula,locale);
      key.append(item.slice(formula.length));
      key.style.display='inline-block';
      if(el.childNodes.length)el.append('　');
      el.append(key);
    }
  }
  function norm(el,s){
    const index=s[1],sub=token('msub');
    sub.append(token('mi','L'),token(index==='∞'?'mo':'mn',index));
    el.replaceChildren(math(sub),s.slice(2));
  }
  function normCaption(el,s){
    const prefix=el.ownerDocument.createElementNS(svgNS,'tspan');
    prefix.classList.add('math-annotation');
    span(prefix,italic('L'));
    span(prefix,s[1],{'font-size':'70%','baseline-shift':'sub'});
    el.replaceChildren(prefix,s.slice(2));
    el.setAttribute('aria-label',s);
    return el;
  }
  root.PythagorasLabels={svg,amount,value,choice,legend,norm,normCaption,center};
})(globalThis);
