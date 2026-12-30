'use strict';
const assert=require('node:assert/strict');
const C=require('./practice-core.js');
let count=0;
for(const kind of C.kinds) {
  for(const group of C.pool(kind)) {
    assert.ok(group.length>=2);
    for(const q of group) {
      count++;
      assert.ok(q.a+q.b>q.c && q.c>=q.a && q.a>=q.b);
      if(kind==='converse') {
        const right=q.a*q.a+q.b*q.b===q.c*q.c;
        assert.equal(C.judge(q,right?'yes':'no'),'correct');
        assert.equal(C.judge(q,right?'no':'yes'),'compare');
        assert.equal(C.judge(q,''),'empty');
      } else {
        const n=q.target==='c'?q.a**2+q.b**2:
          q.c**2-(q.target==='a'?q.b:q.a)**2;
        assert.ok(Math.abs(q[q.target]**2-n)<1e-7);
        assert.equal(C.parseLength(q.answer),n);
        assert.equal(C.judge(q,q.answer),'correct');
        assert.equal(C.judge(q,'√'+n),'correct');
        assert.equal(C.judge(q,'sqrt('+n+')'),'correct');
        assert.notEqual(C.judge(q,'√'+(n+1)),'correct');
        assert.equal(C.judge(q,String(n)),'square');
        assert.equal(C.judge(q,'√'),'empty');
        if(q.answer.includes('√')) {
          const rad=Number(q.answer.split('√')[1]);
          for(let j=2;j*j<=rad;j++) assert.notEqual(rad%(j*j),0);
        }
      }
    }
  }
}
assert.throws(()=>C.make('converse',4,3,7));
assert.throws(()=>C.make('leg',5,5));
assert.throws(()=>C.make('hyp',-2,8));
for(const entry of ['√','3√','','-5','√√3','3-1','-3√4','3 4','1e3','1.5','0x4','sqrt()','12345','√25678','<b>'])
  assert.equal(C.parseLength(entry),null);
for(const entry of ['３√８','6√2','√72','2sqrt(18)']) assert.equal(C.parseLength(entry),72);
assert.equal(C.judge(C.make('hyp',3,4),'7'),'addLengths');
assert.equal(C.judge(C.make('leg',3,5),'√34'),'plus');
assert.equal(C.judge(C.make('hyp',3,4),'√7'),'minus');
assert.equal(C.simplest(72),'6√2');
let seed=1;
const rng=()=>((seed=seed*16807%2147483647)/2147483647);
for(const kind of ['mixed',...C.kinds]) {
  const draw=C.generator(rng);
  let last;
  for(let i=0;i<330;i++) {
    const q=draw(kind);
    assert.equal(q.kind,kind==='mixed'?C.kinds[i%4]:kind);
    assert.notDeepEqual(q,last);
    last=q;
  }
}
const s=C.session(rng);
function answer(){const q=s.item.q;return q.answer||(q.right?'yes':'no');}
for(let i=0;i<5;i++) {s.submit(answer());s.submit(answer());s.show();assert.ok(s.advance());}
assert.equal(s.stats().combo,5);
s.submit('√');assert.equal(s.stats().total,5);
for(let i=1;i<=3;i++){s.hint();assert.equal(s.item.hints,i);assert.equal(s.stats().combo,5);}
s.submit(answer());assert.equal(s.stats().combo,5);
s.advance();s.submit('0');s.submit('0');assert.equal(s.stats().combo,0);
assert.equal(s.stats().total,7);s.hint();s.submit(answer());s.advance();
s.show();s.submit(answer());
assert.deepEqual(s.stats(),{own:5,helped:1,retry:1,shown:1,wrong:1,combo:0,best:5,total:8,correct:7});
assert.equal(s.mistakes().length,2);
const replay=C.session(rng,s.mistakes());
assert.equal(replay.index,1);assert.equal(replay.reviewSize,2);
assert.equal(replay.advance(),false);replay.show();assert.equal(replay.advance(),true);
replay.show();assert.equal(replay.advance(),false);
const change=C.session(rng);change.item.input='2√';change.hint();
change.open('rect');change.show();change.open('mixed');
assert.equal(change.item.input,'2√');assert.equal(change.item.hints,1);
assert.equal(change.stats().shown,1);
change.open('leg');assert.equal(change.item.q.answer,'12');
change.open('mixed');change.submit('5');change.advance();
assert.equal(change.item.q.answer,'12');
console.log('Practice: '+count+' problems, exact input, generation, hints, retries, score, review and topic state passed.');
