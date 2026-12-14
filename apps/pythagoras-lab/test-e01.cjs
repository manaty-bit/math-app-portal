const assert=require('node:assert/strict'),m=require('./e01.js'),g=require('./geometry.js');
const test=function testE01(m,g,assert){let count=0;const check=(v,msg)=>{assert(v,msg);count++},near=(a,b)=>Math.abs(a-b)<1e-7;
 for(let k=0;k<m.cases.length;k++){const x=m.model(k);const [a,b,c]=m.cases[k];check(x.c===c,'known hypotenuse');check(a*a+b*b===c*c,'independent known example');check(near(g.area(x.triangle),a*b/2),'triangle area');
 for(let j=0;j<3;j++){const sq=x.squares[j],n=[a,b,c][j];check(sq.cells.length===n*n,'count');check(sq.cells.every(p=>near(g.area(p),1)),'unit cell area');check(sq.cells.every(p=>p.every((q,i)=>near(g.dist(q,p[(i+1)%4]),1))),'unit edges');check(sq.cells.every(p=>p.every(q=>g.inside(q,sq.poly))),'cell containment');check(near(sq.cells.reduce((s,p)=>s+g.area(p),0),g.area(sq.poly)),'tiling area');check(m.shown({cursor:0},n,j)===0,'initial blank');check(m.shown({cursor:5},n,j)===n*n,'end filled');}
 check(m.shown({cursor:1},a,0)===a*a,'first completed');check(m.shown({cursor:1},b,1)===0,'second not yet');check(m.shown({cursor:2},b,1)===b*b,'second completed');check(m.shown({cursor:3},c,2)===0,'no answer at prediction');check(m.shown({cursor:3.5},c,2)===Math.floor(c*c/2),'partial reveal');check(m.shown({cursor:4},c,2)===c*c,'third completed');
 }
 for(const guess of [null,'invalid']){check(!m.allowed(3,guess,'next'),'next gated');check(!m.allowed(3,guess,'play'),'play gated');check(m.playTarget(guess)===3,'autoplay stop');check(m.allowed(3,guess,'prev'),'back always available')}
 for(const guess of ['less','equal','greater']){check(m.validGuess(guess),'valid guess');check(m.allowed(3,guess,'next'),'prediction unlocks');check(m.playTarget(guess)===5,'full playback')}
 return count;
};
console.log(test(m,g,(v,msg)=>assert.ok(v,msg))+' E01 assertions passed');

const anim=require('./animation.js');let playback=anim.initial();playback=anim.reduce(playback,{type:'play',until:m.playTarget(null)},m.durations);playback=anim.reduce(playback,{type:'tick',ms:100000},m.durations);assert.equal(playback.cursor,3);assert.equal(playback.status,'idle');console.log('prediction autoplay boundary passed');
