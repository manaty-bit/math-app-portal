// Independent mathematical oracle: only the given figure (base) is read from the lesson.
// Deliberately avoid app geometry helpers, targets, answers, and demo steps when deriving solutions.
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const html=fs.readFileSync(path.join(__dirname,'../apps/construct-lab/index.html'),'utf8');
const section=(a,b)=>{const i=html.indexOf(a),j=html.indexOf(b,i);assert.ok(i>=0&&j>i,'source boundary');return html.slice(i,j)};
const definitions=section('const W=1000,H=600,','// Retain existing lesson IDs');
const judgement=section('const POS_EPS=3,','const constructionAwards=');
const ctx=vm.createContext({tr:s=>s});
const variation=section('function makeVariation(i,serial)','function mapRender()');
const {lessons,judge,makeVariant}=vm.runInContext(definitions+'\nconst originals=L.slice();const demoPlan=()=>[];\n'+variation+'\n'+judgement+'\n({lessons:L,judge:resultFor,makeVariant:makeVariation})',ctx);
const v=(x,y)=>({x,y}),add=(a,b)=>v(a.x+b.x,a.y+b.y),sub=(a,b)=>v(a.x-b.x,a.y-b.y),mul=(a,k)=>v(a.x*k,a.y*k),dot=(a,b)=>a.x*b.x+a.y*b.y,cross=(a,b)=>a.x*b.y-b.x*a.y,len=a=>Math.hypot(a.x,a.y),d=(a,b)=>len(sub(a,b)),unit=a=>mul(a,1/len(a)),perp=a=>v(-a.y,a.x),at=(a,b,t)=>add(a,mul(sub(b,a),t)),mid=(a,b)=>at(a,b,.5);
const point=p=>({k:'p',p}),seg=(a,b)=>({k:'l',a,b,inf:false}),line=(a,b)=>({...seg(a,b),inf:true}),circle=(c,r)=>({k:'c',c,r,start:0,sweep:2*Math.PI});
const intersect=(a,u,b,w)=>add(a,mul(u,cross(sub(b,a),w)/cross(u,w)));
const foot=(p,a,b)=>add(a,mul(sub(b,a),dot(sub(p,a),sub(b,a))/dot(sub(b,a),sub(b,a))));
const bis=(a,b)=>line(mid(a,b),add(mid(a,b),perp(sub(b,a))));
const circum=(a,b,c)=>intersect(mid(a,b),perp(sub(b,a)),mid(a,c),perp(sub(c,a)));
const polygon=ps=>ps.map((p,i)=>seg(p,ps[(i+1)%ps.length]));
const twoCircles=(a,r,b,s)=>{const z=d(a,b),u=unit(sub(b,a)),x=(z*z+r*r-s*s)/(2*z),h=Math.sqrt(r*r-x*x),f=add(a,mul(u,x));return [add(f,mul(perp(u),h)),add(f,mul(perp(u),-h))]};
const lineCircle=(a,b,o,r)=>{const f=foot(o,a,b),u=unit(sub(b,a)),h=Math.sqrt(r*r-d(o,f)**2);return [add(f,mul(u,h)),add(f,mul(u,-h))]};
const rotate=(u,t)=>v(u.x*Math.cos(t)-u.y*Math.sin(t),u.x*Math.sin(t)+u.y*Math.cos(t));
const shapesFor=(id,base)=>{
 const pts=base.filter(s=>s.k==='p').map(s=>s.p),[a,b,c,e,f,g]=pts, given=base.find(s=>s.k==='c'),axis=base.find(s=>s.k==='l');
 const angle={13:60,26:90,27:45,28:15,29:75,30:120,31:105,32:135,33:150,34:22.5,35:67.5}[id];
 if(angle!==undefined)return [-1,1].map(sign=>[seg(a,add(a,mul(rotate(unit(sub(b,a)),sign*angle*Math.PI/180),111)))]);
 switch(id){
 case 1:return [[seg(a,b)]];
 case 2:return [[circle(a,d(a,b))]];
 case 3:return [[circle(a,d(a,b)),circle(c,d(c,b))]];
 case 4:case 8:{const r=d(a,b),ps=Array.from({length:6},(_,i)=>add(a,rotate(sub(b,a),i*Math.PI/3)));return [id===4?[circle(a,r),...ps.map(p=>circle(p,r))]:polygon(ps)]}
 case 5:case 39:case 40:{const r=id===5?d(a,b):id===39?d(a,c):d(c,e),s=id===40?d(f,g):r;return twoCircles(a,r,b,s).map(p=>[seg(a,p),seg(b,p)])}
 case 6:{const [p,q]=twoCircles(a,d(a,c),b,d(a,c));return [polygon([a,p,b,q])]}
 case 7:{const q=add(c,mul(sub(foot(c,a,b),c),2));return [polygon([a,c,b,q])]}
 case 9:case 37:case 53:return [[bis(a,b)]];
 case 10:case 14:return [[seg(a,add(a,mul(unit(add(unit(sub(b,a)),unit(sub(c,a)))),117)))]];
 case 11:case 12:return [[line(a,add(a,perp(sub(axis.b,axis.a))))]];
 case 15:case 59:case 60:{const o=circum(a,b,c);return [[circle(o,d(o,a))]]}
 case 16:{const wa=d(b,c),wb=d(a,c),wc=d(a,b),o=mul(add(add(mul(a,wa),mul(b,wb)),mul(c,wc)),1/(wa+wb+wc));return [[circle(o,d(o,foot(o,a,b)))]]}
 case 17:return [[seg(a,mid(b,c)),seg(b,mid(a,c)),seg(c,mid(a,b))]];
 case 20:case 21:{const o=id===20?a:b,r=d(o,id===20?b:c)*Math.sqrt(id===20?2:3);return [[seg(o,add(o,v(r,0)))],[seg(o,add(o,v(0,r)))]]}
 case 22:{const u=unit(sub(b,a)),r=given.r,z=d(a,b),p=add(a,mul(u,r*r/z)),h=r*Math.sqrt(1-(r/z)**2),q=add(p,mul(perp(u),h)),s=add(p,mul(perp(u),-h));return [[seg(b,q),seg(b,s)],[line(b,q),line(b,s)]]}
 case 36:return [[point(mid(a,b))]];
 case 38:case 68:return [[line(c,add(c,sub(b,a)))]];
 case 41:return [-1,1].map(sign=>{const w=mul(perp(sub(b,a)),sign),p=add(a,w),q=add(b,w);return [seg(a,p),seg(p,q),seg(q,b)]});
 case 42:return [[point(intersect(mid(a,b),perp(sub(b,a)),c,sub(e,c)))]];
 case 43:{const m=mid(a,b);return [lineCircle(m,add(m,perp(sub(b,a))),given.c,given.r).map(point)]}
 case 44:return [twoCircles(a,d(a,c),b,d(b,e)).map(point)];
 case 45:return [[point(intersect(a,add(unit(sub(b,a)),unit(sub(c,a))),e,sub(f,e)))]];
 case 46:return [twoCircles(given.c,given.r,a,d(a,b)).map(point)];
 case 47:case 66:return [[point(circum(a,b,c))]];
 case 48:return [[circle(mid(a,b),d(a,b)/2)]];
 case 49:{const o=intersect(a,perp(sub(c,a)),mid(a,b),perp(sub(b,a)));return [[circle(o,d(o,a))]]}
 case 50:{const o=intersect(a,add(unit(sub(b,a)),unit(sub(c,a))),e,perp(sub(b,a)));return [[circle(o,d(o,e))]]}
 case 51:return twoCircles(a,d(a,c),b,d(a,c)).map(o=>[circle(o,d(a,c))]);
 case 52:return [[point(add(c,mul(sub(foot(c,a,b),c),2)))]];
 case 54:return [[point(intersect(mid(a,e),perp(sub(e,a)),mid(b,f),perp(sub(f,b))))]];
 case 55:return [[point(add(c,sub(b,a)))]];
 case 56:return [[seg(a,mid(b,c))]];
 case 57:return [[line(f,mid(a,c))]];
 case 58:{const q=intersect(e,sub(c,a),b,sub(c,b));return [[seg(a,q),seg(b,q)],[seg(a,q),seg(c,q)]]}
 case 61:case 62:case 63:case 64:case 65:{const ratios={61:[1,2],62:[2,3],63:[3,2],64:[2,3],65:[3,2]},[m,n]=ratios[id];return [[point(at(a,b,m/(id>=64?m-n:m+n)))]]}
 case 67:return [lineCircle(c,e,a,d(a,b)).map(point)];
 case 69:{const q=intersect(c,sub(b,a),e,sub(f,e));return [[seg(a,q),seg(b,q)]]}
 case 70:case 71:{const q=intersect(f,sub(e,a),c,sub(e,c));if(id===70)return [[seg(a,q),seg(c,q)],[seg(a,q),seg(e,q)]];const p=intersect(q,sub(c,a),b,sub(c,b));return [[seg(a,p),seg(b,p)],[seg(a,p),seg(c,p)]]}
 default:throw Error('Missing oracle: '+id)
 }
};
let cases=0,graded=0,variants=0;
for(let id=0;id<lessons.length;id++){
 const lesson=lessons[id];if([0,18,19,23,24,25].includes(id))continue;
 graded++;
 for(const serial of id>=26?[0,1,2,3,4]:[0]){
  lessons[id]=serial?makeVariant(id,serial):lesson;if(serial)variants++;
 const solutions=shapesFor(id,lessons[id].base);
 for(const [index,ss] of solutions.entries()){
  const check=(shapes,expected,desc)=>{const {ok,total}=judge(id,shapes);assert.equal(ok===total,expected,id+' '+lesson.title+' serial '+serial+' '+desc+' '+index+' ('+ok+'/'+total+')');cases++};
  assert.ok(ss.every(s=>s.k==='p'?Number.isFinite(s.p.x+s.p.y):s.k==='c'?Number.isFinite(s.c.x+s.c.y+s.r):Number.isFinite(s.a.x+s.a.y+s.b.x+s.b.y)),id+' finite oracle');
  check(ss,true,'independent solution');
  check(ss.map(s=>s.k==='l'?{...s,a:s.b,b:s.a}:s),true,'reverse endpoints');
  for(let i=0;i<ss.length;i++){check(ss.filter((_,j)=>i!==j),false,'missing object '+i);}
  const w=v(-1000,-1000);
  check(ss.map(s=>s.k==='p'?point(add(s.p,w)):s.k==='c'?circle(add(s.c,w),s.r):{...s,a:add(s.a,w),b:add(s.b,w)}),false,'translated away');
 }
 }
 lessons[id]=lesson;
}
assert.equal(graded,66);
assert.equal(variants,184);
console.log('CONSTRUCT independent geometry:',graded,'graded lessons,',variants,'generated variants,',cases,'cases (given figures only)');
