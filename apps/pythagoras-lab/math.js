/* Structured MathML fallback: no network; TeX source retained for future verified renderer. */
(function(root){
'use strict';
const ns='http://www.w3.org/1998/Math/MathML';
const token=(tag,text,attrs={})=>({tag,text:String(text),attrs,children:[]});
const node=(tag,...children)=>({tag,children});
const mi=x=>token('mi',x),upright=x=>token('mi',x,{mathvariant:'normal'}),mn=x=>token('mn',x),mo=x=>token('mo',x),row=(...x)=>node('mrow',...x),sup=(a,b)=>node('msup',a,b),frac=(a,b)=>node('mfrac',a,b),sqrt=a=>node('msqrt',a);
function create(document,x){const el=document.createElementNS(ns,x.tag);for(const [k,v] of Object.entries(x.attrs||{}))el.setAttribute(k,v);if(x.text!==undefined)el.textContent=x.text;else for(const child of x.children)el.append(create(document,child));return el}
function render(target,parts,{tex,ariaLabel}={}){if(!Array.isArray(parts))throw new TypeError('math parts required');target.replaceChildren();target.classList.add('math-block');if(tex)target.dataset.tex=tex;else delete target.dataset.tex;for(const part of parts){const m=target.ownerDocument.createElementNS(ns,'math');m.setAttribute('display','inline');if(ariaLabel&&parts.length===1)m.setAttribute('aria-label',ariaLabel);m.append(create(target.ownerDocument,part));target.append(m)}}
root.PythagorasMath={mi,upright,mn,mo,row,sup,frac,sqrt,render};
})(globalThis);
