const assert=require('node:assert/strict');const g=require('./geometry.js');
const test=function geometryTest(g,assert){
 let n=0;const check=(ok,msg)=>{assert(ok,msg);n++};const near=(a,b)=>Math.abs(a-b)<=1e-8*Math.max(1,Math.abs(a),Math.abs(b));
 for(const [a,b,c] of [[3,4,5],[4,3,5],[5,12,13],[1,1,Math.sqrt(2)],[1,2,Math.sqrt(5)],[.3,.4,.5],[1,10,Math.sqrt(101)]]){
  const t=g.triangle(a,b);check(near(t.c,c),'fixed hypotenuse');check(near(g.dot(g.sub(t.A,t.C),g.sub(t.B,t.C)),0),'right angle');check(near(g.area([t.A,t.B,t.C]),a*b/2),'area');
  for(const [p,q,r,side] of [[t.B,t.C,t.A,a],[t.C,t.A,t.B,b],[t.A,t.B,t.C,c]]){const s=g.squareOutside(p,q,r);check(near(g.area(s),side*side),'square area');check(s.every((x,i)=>near(g.dist(x,s[(i+1)%4]),side)),'equal sides');check(s.every((x,i)=>near(g.dot(g.sub(s[(i+1)%4],x),g.sub(s[(i+3)%4],x)),0)),'right square corners');check(g.cross(g.sub(q,p),g.sub(r,p))*g.cross(g.sub(q,p),g.sub(s[2],p))<0,'outward');}
  const h=g.foot(t.C,t.A,t.B);check(near(g.dot(g.sub(h,t.C),g.sub(t.B,t.A)),0),'altitude');check(near(g.dist(t.A,h)+g.dist(h,t.B),c),'foot on segment');
  const p=[t.A,t.B,t.C];for(const theta of [0,.33,Math.PI/2,Math.PI,5.7]){const q=g.rigid(p,theta,[4,-2]);check(near(g.area(q),a*b/2),'rigid area');check(p.every((v,i)=>near(g.dist(v,p[(i+1)%3]),g.dist(q[i],q[(i+1)%3]))),'rigid length');}
  const f=g.fit(p,320,200,20);check(p.map(f.map).every(([x,y])=>x>=20-1e-8&&x<=300+1e-8&&y>=20-1e-8&&y<=180+1e-8),'fit');check(near(g.dist(f.map(t.A),f.map(t.C)),f.scale*b),'uniform scale');
 }
 for(const args of [[0,1],[-1,2],[Infinity,1],[1,NaN]]){let failed=false;try{g.triangle(...args)}catch{failed=true}check(failed,'bad leg')}
 const scene={bounds:{x:0,y:0,w:300,h:200},segments:[],points:[],labels:[]};
 const s=g.place({kind:'segment',a:[50,100],b:[250,100],stroke:2},{w:24,h:16},scene);check(s&&near(s.center[0],150),'perpendicular bisector');check(g.segmentBox([50,100],[250,100],s.box)>=9,'segment clearance');
 const angle=g.place({kind:'angle',o:[50,150],a:[250,150],b:[50,20],arcRadius:18,arcStroke:2,stroke:2},{w:20,h:16},scene);check(angle&&near(angle.center[0]-50,150-angle.center[1]),'angle bisector');check(g.pointBox([50,150],angle.box)>=23,'arc clearance');
 const point=g.place({kind:'point',p:[150,100],radius:3,directions:[[1,1]]},{w:18,h:16},scene);check(point&&g.pointBox([150,100],point.box)>=11,'point clearance');
 const poly=[[20,20],[100,20],[100,100],[20,100]];const region=g.place({kind:'region',poly,stroke:2},{w:30,h:16},scene);check(region&&g.regionFits(region.box,poly,16,2),'region clearance');check(!g.place({kind:'region',poly},{w:120,h:80},scene),'unplaceable detected');
 check(g.segmentBox([0,0],[10,10],{x:4,y:4,w:2,h:2})===0,'intersection');check(near(g.segmentBox([0,0],[10,0],{x:4,y:5,w:2,h:2}),5),'distance');
 const blocked=g.place({kind:'segment',a:[50,100],b:[250,100]},{w:24,h:16},{...scene,labels:[s.box]});check(blocked&&g.boxDistance(blocked.box,s.box)>=4.8-1e-8,'label collision');
 check(g.rightMark([0,0],[1,0],[0,1],.2).length===3,'right mark');
 const tiny=[[142,92],[158,92],[158,108],[142,108]],size={w:36,h:16};
 const face=[[142,92],[158,92],[158,30],[142,30]];
 const leader=g.areaLeader(tiny,size,scene,[tiny,face]);
 check(leader&&g.inside(leader.start,tiny)&&!g.inside(leader.end,tiny),'leader identifies the small region');
 check(leader.center[1]>=92&&[tiny,face].every(p=>g.edges(p).every(([a,b])=>g.segmentBox(a,b,leader.box)>=.35*size.h+1)),'leader avoids adjacent face');
 const other=g.areaLeader(tiny,size,{...scene,labels:[leader.box]},[tiny,face]);
 check(other&&g.boxDistance(leader.box,other.box)>=.3*size.h,'leader avoids existing labels');
 check(!g.areaLeader(tiny,size,{...scene,bounds:{x:140,y:90,w:20,h:20}},[tiny]),'leader cannot overflow scene');
 return n;
};
console.log(test(g,(ok,msg)=>assert.ok(ok,msg))+' geometry assertions passed');
