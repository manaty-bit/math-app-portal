/* Structured MathML fallback: no network; TeX source retained for future verified renderer. */
(function(root){
'use strict';
const ns='http://www.w3.org/1998/Math/MathML';
const token=(tag,text,attrs={})=>({tag,text:String(text),attrs,children:[]});
const node=(tag,...children)=>({tag,children});
const mi=x=>token('mi',x),upright=x=>token('mi',x,{mathvariant:'normal'}),mn=x=>token('mn',x),mo=x=>token('mo',x,x==='∽'?{class:'jp-sim',mathvariant:'normal'}:{}),row=(...x)=>node('mrow',...x),sup=(a,b)=>node('msup',a,b),frac=(a,b)=>node('mfrac',a,b),sqrt=a=>node('msqrt',a);
function create(document,x){const el=document.createElementNS(ns,x.tag);for(const [k,v] of Object.entries(x.attrs||{}))el.setAttribute(k,v);if(x.text!==undefined)el.textContent=x.text;else for(const child of x.children)el.append(create(document,child));return el}
/* Break only at top-level operators. Preserve every token, subscript, radical,
   fraction and delimited expression. The browser wraps whole MathML groups. */
function groups(part){
 if(part.tag!=='mrow'||part.attrs&&Object.keys(part.attrs).length)return [part];
 const out=[],stack=[];let pending=[];
 const opens={'(' : ')','[':']','{':'}','⟨':'⟩','〈':'〉'},closes=new Set(Object.values(opens));
 const binary=new Set(['=','≦','≧','≤','≥','<','>','≠','⇒','＋','+','−','-','×','·','÷','∽','⊥']);
 const previousAllowsUnary=new Set([...binary,'(',',','、','[','{']);
 let prev=null;
 function flush(){if(pending.length){out.push(row(...pending));pending=[]}}
 for(const child of part.children){
  const s=child.tag==='mo'?child.text:null;
  if(s&&opens[s])stack.push(opens[s]);
  else if(s&&closes.has(s)&&stack[stack.length-1]===s)stack.pop();
  else if(s==='‖'||s==='|'){if(stack[stack.length-1]===s)stack.pop();else stack.push(s)}
  const isUnary=(s==='−'||s==='-'||s==='+'||s==='＋')&&(!prev||previousAllowsUnary.has(prev));
  const canBreak=stack.length===0&&s&&binary.has(s)&&pending.length&&!isUnary;
  if(canBreak){flush();pending.push({...child,attrs:{...(child.attrs||{}),form:'infix'}})}
  else {pending.push(child);if(stack.length===0&&(s===','||s==='、'))flush()}
  prev=s||'operand';
 }
 flush();return out.length?out:[part];
}
function render(target,parts,{tex,ariaLabel}={}){if(!Array.isArray(parts))throw new TypeError('math parts required');target.replaceChildren();target.classList.add('math-block');if(tex)target.dataset.tex=tex;else delete target.dataset.tex;const chunks=parts.flatMap(groups);if(ariaLabel)target.setAttribute('aria-label',ariaLabel);else target.removeAttribute('aria-label');for(const part of chunks){const m=target.ownerDocument.createElementNS(ns,'math');m.setAttribute('display','inline');m.append(create(target.ownerDocument,part));target.append(m)}}

/* Math in authored prose. Only recognized math runs are converted; other text
   (including technical words and natural-language punctuation) is preserved. */
const subDigits='₀₁₂₃₄₅₆₇₈₉',supDigits='⁰¹²³⁴⁵⁶⁷⁸⁹';
const opChar=/^[=＝+＋−–\-×÷·⋅∽∼≡≦≧≤≥<>⊥⇒→∠△√π∞°‖|/(),:]+$/;
function lexical(text,locale='ja'){
 const tokens=String(text).match(/[A-Za-z]+[₀-₉⁰¹²³⁴⁵⁶⁷⁸⁹]*|\d+(?:\.\d+)?[₀-₉⁰¹²³⁴⁵⁶⁷⁸⁹]*|[=＝+＋−–\-×÷·⋅∽∼≡≦≧≤≥<>⊥⇒→∠△√π∞°‖|/(),:]|[ \t]+|[^A-Za-z0-9=＝+＋−–\-×÷·⋅∽∼≡≦≧≤≥<>⊥⇒→∠△√π∞°‖|/(),: \t]+/gu)||[];
 const good=s=>/^(?:sin|cos|tan|log|max|min|ab|ac|bc|fg|dx|dz)[₀-₉⁰¹²³⁴⁵⁶⁷⁸⁹]*$/.test(s)||/^(?:[a-z]|[A-Z]{1,4})[₀-₉⁰¹²³⁴⁵⁶⁷⁸⁹]*$/.test(s)&&!['AI','UI','ID','JP','EN','SVG','PC','CSS','URL','PDF','HTML','SSE'].includes(s)||/^\d+(?:\.\d+)?[₀-₉⁰¹²³⁴⁵⁶⁷⁸⁹]*$/.test(s)||opChar.test(s);
 const out=[];let run=[];
 const flush=()=>{if(!run.length)return;let lead='',trail='';while(run.length&&/^\s+$/.test(run[0]))lead+=run.shift();while(run.length&&/^\s+$/.test(run.at(-1)))trail=run.pop()+trail;
 while(run.length&&/^[,:]$/.test(run.at(-1)))trail=run.pop()+trail;
 const s=run.join(''),meaningful=/[₀-₉⁰¹²³⁴⁵⁶⁷⁸⁹∠△⊥∽∼≡≦≧≤≥=＝×÷·⋅π∞°‖√]/.test(s)||/^\d+(?:[a-z]{1,3}|[A-Z]{1,4})$/.test(s)||/[a-zA-Z][+＋−\-\/]/.test(s)||/^(?:[a-zA-Z]|[A-Z]{2,4}|ab|ac|bc|fg|sin|cos|tan|log)(?:\s+(?:[a-zA-Z]|[A-Z]{2,4}|sin|cos|tan|log))*$/.test(s);
 const plain=locale==='en'&&/^(?:a|A|I)$/i.test(s);if(lead)out.push({text:lead});if(s)out.push(meaningful&&!plain?{math:s}:{text:s});if(trail)out.push({text:trail});run=[]};
 for(const t of tokens){if(good(t)||/^\s+$/.test(t))run.push(t);else{flush();out.push({text:t})}}flush();return out;
}
function inlineNodes(s,locale='ja'){
 const tokens=s.match(/(?:sin|cos|tan|log|max|min)(?![A-Za-z])|[A-Z]{1,4}[₀-₉⁰¹²³⁴⁵⁶⁷⁸⁹]*|[a-z][₀-₉⁰¹²³⁴⁵⁶⁷⁸⁹]*|\d+(?:\.\d+)?[₀-₉⁰¹²³⁴⁵⁶⁷⁸⁹]*|[^\s]/gu)||[];
 const convert=t=>{const match=t.match(/^([A-Za-z]+|\d+(?:\.\d+)?)([₀-₉]*)([⁰¹²³⁴⁵⁶⁷⁸⁹]*)$/u);
 if(!match)return mo(t==='＝'?'=':t==='＋'?'+':t==='∼'&&locale==='ja'?'∽':t==='≤'&&locale==='ja'?'≦':t==='≥'&&locale==='ja'?'≧':t);
 const [,v,sub,exp]=match;let q=/^\d/.test(v)?mn(v):/^[A-Z]+$|^(sin|cos|tan|log|max|min)$/.test(v)?upright(v):mi(v);
 if(sub)q=node('msub',q,mn([...sub].map(x=>subDigits.indexOf(x)).join('')));if(exp)q=sup(q,mn([...exp].map(x=>supDigits.indexOf(x)).join('')));return q};
 const parts=[];for(let i=0;i<tokens.length;i++){const t=tokens[i];if(i+2<tokens.length&&tokens[i+1]==='/'&&/^[A-Za-z0-9]+$/.test(t)&&/^[A-Za-z0-9]+$/.test(tokens[i+2])){parts.push(frac(convert(t),convert(tokens[i+2])));i+=2}else parts.push(convert(t))}return row(...parts);
}
function inlineText(target,s,locale='ja'){target.replaceChildren();for(const v of lexical(s,locale)){if(v.text!==undefined){target.append(target.ownerDocument.createTextNode(v.text));continue}for(const part of groups(inlineNodes(v.math,locale))){const e=target.ownerDocument.createElementNS(ns,'math');e.classList.add('inline-math');e.setAttribute('display','inline');e.append(create(target.ownerDocument,part));target.append(e)}}}
function svgVariable(el,s){const match=s.match(/^([a-z])([₀-₉]+)$/u);if(!match)return;el.replaceChildren();el.setAttribute('font-style','normal');el.textContent=String.fromCodePoint(match[1]==='h'?0x210e:0x1d44e+match[1].charCodeAt(0)-97);const sub=el.ownerDocument.createElementNS('http://www.w3.org/2000/svg','tspan');sub.setAttribute('baseline-shift','sub');sub.setAttribute('font-size','70%');sub.textContent=[...match[2]].map(x=>subDigits.indexOf(x)).join('');el.append(sub);el.setAttribute('aria-label',s)}

const api={mi,upright,mn,mo,row,sup,frac,sqrt,groups,render,lexical,inlineNodes,inlineText,svgVariable};root.PythagorasMath=api;if(typeof module==='object'&&module.exports)module.exports=api;
})(globalThis);
