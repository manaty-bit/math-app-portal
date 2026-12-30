const assert=require('node:assert/strict'),M=require('./math.js');
let n=0;const ck=(v,m)=>{assert.ok(v,m);n++};
const examples=[['∠KAD＝∠BAC（∠BADから等しい角をひく）、∠ADK＝∠ACB（弧ABの円周角）。△AKD∽△ABCです。','ja'],['L上の候補qを動かします。rとp−qは直交します。','ja'],['AI and Lean are not the same.','en'],['x₁、x₂、d₂','ja'],['a²＋b²＝c²','ja'],['Keep sides a and b fixed.','en']];
for(const [s,lang]of examples){const parts=M.lexical(s,lang);ck(parts.map(v=>v.text??v.math).join('')===s,'lossless prose');if(lang==='ja')ck(parts.some(v=>v.math),'math detected');}
const x=M.inlineNodes('x₁');ck(x.children[0].tag==='msub','actual subscript');ck(x.children[0].children[1].text==='1','index');ck(M.inlineNodes('a²').children[0].tag==='msup','actual superscript');ck(M.inlineNodes('AB/AC').children[0].tag==='mfrac','stacked ratio');ck(M.inlineNodes('△ABC∽△ACH').children.some(x=>x.text==='∽'&&x.attrs.class==='jp-sim'),'Japanese similarity');ck(M.lexical('AI and Lean','en').every(v=>v.text!==undefined),'no formatting of AI/Lean');
ck(M.lexical('両辺から2abをひく','ja').some(v=>v.math==='2ab'),'numeric coefficient');
const runs=(text,lang='ja')=>M.lexical(text,lang).filter(v=>v.math).map(v=>v.math).join('|');
ck(runs('長さは13、角度は90°です。')==='13|90°','length and angle');
ck(runs('3つの正方形を4枚ずつ、5回。例 1 と手順 2')==='','prose counts');
ck(runs('E01 の 2D と U01 の 3D')==='','lesson IDs and dimensions');
ck(runs('Keep sides a and b fixed.','en')==='a|b','English variable pair');
ck(runs('A triangle with a side of length 5.','en')==='5','English articles stay upright');
ck(runs('辺が3、4のとき、斜辺は5。')==='3|4|5','separate values in prose');
console.log(n+' inline math assertions passed');