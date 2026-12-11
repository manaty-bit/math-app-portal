/* Isolated regression test of the actual inline construction pointer handlers.
   Run: node tools/construct-lab-grips-test.cjs
   This is not a browser or FIG-LABEL test. */
const fs=require("node:fs"),path=require("node:path");
const source=fs.readFileSync(path.join(__dirname,"../apps/construct-lab/index.html"),"utf8");
function run(source){
const lines=source.split("\n");
const get=prefix=>{const x=lines.find(l=>l.startsWith(prefix));if(!x)throw Error("Missing "+prefix);return x};
const chunk=(a,b)=>{const i=source.indexOf(a),j=source.indexOf(b,i);if(i<0||j<=i)throw Error("Missing "+a);return source.slice(i,j)};
new Function(source.split("<script>")[1].split("</script>")[0]);
const code=[get("const W=1000"),get("const pt="),chunk("function intersect(","const bis="),get("function compassParts()"),get("function bounded("),get("function project("),get("function rulerShift("),get("function inBoard("),
`let tool,comp,ruler,drag,preview,lineInfinite,reflection=false,demostep=-1,whyLevel=-1,dialDrag=null,dockOpen=false,dockMode="draw";const events={},dialEvents={},svg={addEventListener:(n,f)=>events[n]=f,setPointerCapture:()=>{}},dial={addEventListener:(n,f)=>dialEvents[n]=f,setPointerCapture:()=>{}};let committed=[];const pos=e=>e.p,snap=p=>p,candidates=()=>[],tolerance=()=>.01,render=()=>{},commit=s=>committed.push(s),dialAngle=e=>e.angle;`,
chunk('svg.addEventListener("pointerdown"','// Judge mathematical conditions'),get('dial.addEventListener("pointerdown"'),get('dial.addEventListener("pointermove"'),get("function finishDial("),
`const tests=[];function ok(name,b){if(!b)throw Error(name);tests.push(name)}const near=(a,b)=>Math.abs(a-b)<1e-7;
function setup(t){tool=t;comp={c:P(400,300),r:150,a:0,locked:false};ruler={a:P(100,300),b:P(700,300)};drag=null;preview=null;dialDrag=null;lineInfinite=false;committed=[]}
function evt(p,h){return {p,button:0,pointerId:1,target:{getAttribute:()=>h},preventDefault(){}}}function down(p,h){events.pointerdown(evt(p,h))}function move(p){events.pointermove(evt(p))}function up(p){events.pointerup(evt(p))}
setup("compass");let parts=compassParts();ok("rear separated from tip",near(dist(parts.p,parts.rear),116));down(parts.p,"pencil");move(P(600,300));up(P(600,300));ok("tip sets radius without drawing",near(comp.r,200)&&committed.length===0);
comp.locked=true;parts=compassParts();down(parts.p,"pencil");move(P(400,500));up(P(400,500));ok("locked radius",near(comp.r,200)&&near(comp.a,Math.PI/2)&&committed.length===0);
parts=compassParts();let v=sub(parts.rear,parts.c),angle=ang(v),rad=norm(v),start=comp.a;down(parts.rear,"rotate");move(pol(comp.c,rad,angle+.7));move(pol(comp.c,rad,angle+.3));up(pol(comp.c,rad,angle+.3));ok("reverse retains drawn arc",committed.length===1&&near(committed[0].start,start)&&near(committed[0].sweep,.7));ok("center and radius fixed",near(comp.r,200)&&near(comp.c.x,400)&&near(comp.c.y,300));ok("undrawn arc excluded",!on(committed[0],pol(comp.c,comp.r,start+1)));
setup("compass");comp.a=6.1;parts=compassParts();v=sub(parts.rear,parts.c);angle=ang(v);rad=norm(v);down(parts.rear,"rotate");move(pol(comp.c,rad,angle+.4));up(pol(comp.c,rad,angle+.4));ok("angular wrap",near(committed[0].sweep,.4));
setup("compass");parts=compassParts();down(parts.rear,"rotate");move(pol(comp.c,norm(sub(parts.rear,comp.c)),ang(sub(parts.rear,comp.c))+.6));events.pointercancel(evt(parts.rear));ok("cancel arc",committed.length===0&&near(comp.a,0));
setup("ruler");down(P(280,300),"redge");up(P(280,300));ok("edge sets start only",near(ruler.penT,.3)&&committed.length===0);down(P(280,300),"rt");move(P(340,300));up(P(340,300));ok("tip slides without drawing",near(ruler.penT,.4)&&committed.length===0);down(P(340,190),"rp");move(P(520,190));move(P(400,190));up(P(400,190));ok("partial line and reverse",committed.length===1&&near(committed[0].a.x,340)&&near(committed[0].b.x,520)&&!committed[0].inf);ok("ruler fixed",near(ruler.a.x,100)&&near(ruler.b.x,700));ok("tip stops at drag endpoint",near(ruler.penT,.5));
setup("ruler");down(P(100,190),"rp");move(P(900,190));up(P(900,190));ok("line clamped",near(committed[0].b.x,700));setup("ruler");down(P(100,190),"rp");move(P(300,190));events.pointercancel(evt(P(300,190)));ok("cancel line",committed.length===0&&near(ruler.penT,0));
setup("compass");const de=angle=>({angle,button:0,pointerId:2,preventDefault(){}});dialEvents.pointerdown(de(0));dialEvents.pointermove(de(.8));dialEvents.pointermove(de(.3));finishDial(de(.3));ok("dial reverse retains arc",committed.length===1&&near(committed[0].sweep,.8));
setup("compass");dialEvents.pointerdown(de(0));for(let i=1;i<=12;i++)dialEvents.pointermove(de(i*.52));finishDial(de(6.24));ok("near-full arc not silently completed",committed.length===1&&near(committed[0].sweep,6.24));
setup("compass");dialEvents.pointerdown(de(0));for(let i=1;i<=13;i++)dialEvents.pointermove(de(i*.52));finishDial(de(6.76));ok("actual full circle",committed.length===1&&near(committed[0].sweep,TAU));return tests;`].join("\n");
return new Function(code)();
}
const tests=run(source);console.log(tests.length+" PASS:",tests.join("; "));
