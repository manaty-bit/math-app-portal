/* Render mixed Japanese prose and math as MathML. Original question data is untouched. */
window.STAT_MATH=(()=>{
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const m=(tag,t)=>'<'+tag+'>'+t+'</'+tag+'>',row=t=>m('mrow',t),mo=t=>m('mo',esc(t)),mn=t=>m('mn',esc(t)),mi=t=>m('mi',esc(t));
const supMap={'⁰':'0','¹':'1','²':'2','³':'3','⁴':'4','⁵':'5','⁶':'6','⁷':'7','⁸':'8','⁹':'9','⁺':'+','⁻':'−','ⁿ':'n','ᵏ':'k','ⁱ':'i'},subMap={'₀':'0','₁':'1','₂':'2','₃':'3','₄':'4','₅':'5','₆':'6','₇':'7','₈':'8','₉':'9','ᵢ':'i','ⱼ':'j','ₙ':'n','ₖ':'k'};
const supRe=/[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻ⁿᵏⁱ]/,subRe=/[₀₁₂₃₄₅₆₇₈₉ᵢⱼₙₖ]/;
const chars=/[A-Za-z0-9α-ωΑ-Ω\u0302\u0304\u0305₀-₉ᵢⱼₙₖ⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻ⁿᵏⁱ≦≧≤≥＜＞≠∩∪⊂⊆∈∉＝=＋+−\-×÷·±∓√∼≈≒↔→∞⋯…%.,:;|()[\]{}\/_^ \t]+/gu;
function parse(s){
 const a=Array.from(s.replace(/＋/g,'+').replace(/＝/g,'=').replace(/＜/g,'<').replace(/＞/g,'>').replace(/-/g,'−').replace(/[ \t]/g,''));let i=0;
 const sep=/^[=<>≦≧≤≥＜＞≠∩∪⊂⊆∈∉≈≒∼↔→,;:+−±∓×÷·]$/;const close={'(':')','[':']','{':'}'};
 function atom(){
  let c=a[i++];if(c===undefined)return '';let x='';
  if(close[c]){let inner=seq(close[c]);let end=a[i]===close[c]?a[i++]:'';x=row(mo(c)+inner+(end?mo(end):''))}
  else if(c==='√'){if(a[i]==='{'||a[i]==='('){let end=close[a[i++]];let y=seq(end);if(a[i]===end)i++;x=m('msqrt',row(y))}else x=m('msqrt',row(atom()))}
  else if(/[0-9]/.test(c)){let t=c;while(i<a.length&&(/[0-9]/.test(a[i])||(a[i]==='.'&&/[0-9]/.test(a[i+1]||''))))t+=a[i++];x=mn(t)}
  else if(/[A-Za-zα-ωΑ-Ω]/u.test(c)){if(c==='n'&&a[i]==='C'&&a[i+1]==='k'){i+=2;x='<mmultiscripts><mi mathvariant="normal">C</mi><mi>k</mi><none/><mprescripts/><mi>n</mi><none/></mmultiscripts>'}else x=/[EVPNB]/.test(c)&&['(','{','['].includes(a[i])?'<mi mathvariant="normal">'+c+'</mi>':mi(c)}
  else x=mo(c);
  while(i<a.length){let c=a[i];if(c==='\u0304'||c==='\u0305'||c==='\u0302'){i++;x='<mover accent="true">'+row(x)+mo(c==='\u0302'?'^':'¯')+'</mover>'}
   else if(supRe.test(c)||subRe.test(c)){let isSup=supRe.test(c),re=isSup?supRe:subRe,map=isSup?supMap:subMap,t='';while(i<a.length&&re.test(a[i]))t+=map[a[i++]];x=m(isSup?'msup':'msub',row(x)+row(parse(t)))}
   else if(c==='^'||c==='_'){i++;if(i>=a.length){x+=mo(c);break}let y;if(a[i]==='{'){i++;y=seq('}');if(a[i]==='}')i++}else{let z=a[i++];y=/[0-9]/.test(z)?mn(z):/[A-Za-zα-ωΑ-Ω]/u.test(z)?mi(z):mo(z)}x=m(c==='^'?'msup':'msub',row(x)+row(y))}
   else break;
  }return x;
 }
 function term(stop){let pieces=[];while(i<a.length&&a[i]!==stop&&!sep.test(a[i])&&a[i]!=='/'){if(/[)\]}]/.test(a[i]))break;pieces.push(atom())}return pieces.join('')}
 function seq(stop){let out='',part='';while(i<a.length&&a[i]!==stop){let c=a[i];if(sep.test(c)||/[)\]}]/.test(c)){out+=part+mo(c);part='';i++;continue}if(c==='/'){i++;let right=term(stop);part=part&&right?m('mfrac',row(part)+row(right)):part+mo('/')+right;continue}let start=i;part+=term(stop);if(i===start)part+=atom()}return out+part}
 return seq();
}
function math(s){return '<math xmlns="http://www.w3.org/1998/Math/MathML">'+parse(s)+'</math>'}
function candidate(s){let t=s.trim();if(!t||/^(?:[.,:;…⋯]|[-−+])+$/.test(t))return false;if(/\b(?:Wald|BASIC|STANDARD|STEP|COMBO|STAT|LAB|CSV|SVG|HTML|MathML|TeX|https?)\b/i.test(t))return false;if(/[A-Za-z]{5,}/.test(t))return false;return /[0-9α-ωΑ-Ω]/u.test(t)||/[=＝≦≧≤≥＜＞≠∩∪⊂⊆∈∉＋+−×÷±√∼≈≒↔\/^_⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻ⁿᵏⁱ₀-₉ᵢⱼₙₖ\u0302\u0304]/u.test(t)||/^[A-Za-z]$/.test(t)||/^[EVPNB]\s*[\(\{]/.test(t)||t==='nCk'}
function text(s){let raw=String(s),out='',pos=0;for(const hit of raw.matchAll(chars)){out+=esc(raw.slice(pos,hit.index));let v=hit[0],leading=v.match(/^\s*/)[0],trailing=v.match(/\s*$/)[0],t=v.trim();out+=t&&candidate(t)?esc(leading)+math(t)+esc(trailing):esc(v);pos=hit.index+v.length}return out+esc(raw.slice(pos))}
function html(s){let template=document.createElement('template');template.innerHTML=String(s);let walker=document.createTreeWalker(template.content,NodeFilter.SHOW_TEXT),nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);for(const node of nodes){if(node.parentElement?.closest('math,svg,script,style,table,button[data-z]'))continue;let converted=text(node.nodeValue);if(converted.includes('<math')){let t=document.createElement('template');t.innerHTML=converted;node.replaceWith(t.content)}}return template.innerHTML}
const derivation=(steps)=>'<div class="stat-derivation">'+steps.map(([a,b])=>'<div class="stat-derivation-row"><span>'+(a?math(a):'')+'</span><span>'+math('＝')+'</span><span>'+math(b)+'</span></div>').join('')+'</div>';
return {text,html,math,derivation}
})();
