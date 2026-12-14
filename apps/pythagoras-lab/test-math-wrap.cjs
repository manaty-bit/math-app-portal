const assert=require('node:assert/strict'),M=require('./math.js');
const {mi:V,mo:O,mn:N,row:R,sup:S,frac:F,sqrt:Q,groups:G}=M;let n=0;
function check(v,msg){assert.ok(v,msg);n++}
const flatten=x=>x.text!==undefined?x.text:(x.children||[]).map(flatten).join('');
const checkGroups=(source,expected)=>{const g=G(source);check(g.map(flatten).join('')===flatten(source),'all tokens preserved');check(JSON.stringify(g.map(flatten))===JSON.stringify(expected),'breakpoints '+flatten(source));};
checkGroups(R(V('a'),O('='),V('b'),O('+'),V('c')),['a','=b','+c']);
checkGroups(R(O('('),V('a'),O('+'),V('b'),O(')'),O('='),V('c')),['(a+b)','=c']);
checkGroups(R(V('x'),O('='),O('−'),N(2),O('+'),N(3)),['x','=−2','+3']);
checkGroups(R(O('−'),V('x'),O('+'),V('y')),['−x','+y']);
checkGroups(R(O('‖'),V('u'),O('+'),V('v'),O('‖'),O('='),V('w')),['‖u+v‖','=w']);
checkGroups(R(O('⟨'),V('f'),O(','),V('g'),O('⟩'),O('='),N(0)),['⟨f,g⟩','=0']);
checkGroups(R(S(R(O('('),V('a'),O('+'),V('b'),O(')')),N(2)),O('='),F(V('a'),V('b')),O('+'),Q(V('c'))),['(a+b)2','=ab','+c']);
checkGroups(R(V('a'),O('='),V('b'),O('、'),V('c'),O('='),V('d')),['a','=b、','c','=d']);
const color={...R(V('a'),V('b')),attrs:{mathcolor:'#65458b'}};check(G(color)[0]===color,'colored group intact');
const radical=Q(R(V('a'),O('+'),V('b')));check(G(radical)[0]===radical,'radical intact');
const a=R(V('x'),O('='),V('y')),g=G(a);check(g[1].children[0].attrs.form==='infix','operator spacing');check(!a.children[1].attrs.form,'source not mutated');
console.log(n+' math-wrap assertions passed');