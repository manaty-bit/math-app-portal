/* Exact integer-square comparisons. No approximations or text evaluation. */
(function (root, build) {
  const api = build();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.PythagorasPracticeCore = api;
})(globalThis, function () {
  'use strict';
  const kinds = ['hyp','leg','rect','converse'];
  const square = n => n*n;

  function simplest(n) {
    if (!Number.isSafeInteger(n) || n <= 0) throw new RangeError('positive square required');
    for (let k = Math.floor(Math.sqrt(n)); k >= 1; k--) {
      if (n % square(k) === 0) {
        const r = n / square(k);
        return r === 1 ? String(k) : (k === 1 ? '' : String(k)) + '√' + r;
      }
    }
  }

  // Four digits per field keeps every intermediate integer exact.
  function parseLength(raw) {
    const s = String(raw).trim().replace(/[０-９]/g, c => String(c.charCodeAt(0)-0xff10))
      .replace(/^(\d{0,4})sqrt\((\d{1,4})\)$/i, '$1√$2');
    if (!/^(?:\d{1,4}|\d{0,4}√\d{1,4})$/.test(s)) return null;
    const [a,b] = s.split('√');
    return square(Number(a || 1)) * Number(b || 1);
  }

  // a is the horizontal leg. c is opposite the included angle. For a converse
  // question, do not assume an angle is right when constructing the triangle.
  function make(kind, p, q, longest) {
    if (!kinds.includes(kind) || ![p,q].every(v => Number.isInteger(v) && v>0 && v<=100))
      throw new RangeError('invalid side or topic');
    if (kind === 'converse') {
      if (!Number.isInteger(longest) || longest < Math.max(p,q) || longest >= p+q)
        throw new RangeError('invalid triangle');
      const n = square(p)+square(q);
      return {kind,a:p,b:q,c:longest,n,target:null,right:n===square(longest)};
    }
    if (kind === 'leg' && q<=p) throw new RangeError('the hypotenuse must be longer');
    const n = square(q) + (kind === 'leg' ? -square(p) : square(p));
    const value = Math.sqrt(n);
    const a = kind === 'leg' ? Math.max(value,p) : Math.max(p,q);
    const b = kind === 'leg' ? Math.min(value,p) : Math.min(p,q);
    return {kind,a,b,c:kind === 'leg' ? q : value,n,
      target:kind === 'leg' ? (a===value ? 'a':'b') : 'c',answer:simplest(n)};
  }

  function judge(q, raw) {
    if (q.kind === 'converse') {
      if (!['yes','no'].includes(raw)) return 'empty';
      return (raw === 'yes') === q.right ? 'correct' : 'compare';
    }
    const v = parseLength(raw);
    if (v === null) return 'empty';
    if (v === q.n) return 'correct';
    if (!v) return 'zero';
    if (v === square(q.n)) return 'square';
    const leg = q.kind === 'leg';
    const p = leg ? (q.target === 'a' ? q.b : q.a) : q.a;
    const r = leg ? q.c : q.b;
    if (v === square(p+r)) return 'addLengths';
    if (v === square(Math.abs(p-r))) return 'subtractLengths';
    if (leg && v === square(p)+square(r)) return 'plus';
    if (!leg && v === Math.abs(square(p)-square(r))) return 'minus';
    if (leg && v >= square(q.c)) return 'long';
    if (!leg && v <= square(q.a)) return 'short';
    return 'calculation';
  }

  // Balanced practice. Start with a small integer example in each topic,
  // then alternate integer/radical or yes/no pools in shuffled pairs.
  function pool(kind) {
    const groups = [[],[]];
    for (let a=3; a<=18; a++) for (let b=2; b<=a; b++) {
      if (b*2 < a) continue;
      if (kind === 'converse') {
        for (let c=a+1; c<a+b; c++) {
          if (Math.abs(a*a+b*b-c*c)>a*b) continue;
          const task = make(kind,a,b,c);
          groups[task.right ? 0:1].push(task);
        }
      } else if (kind === 'leg') {
        for (const p of [a,b]) {
          const c = Math.hypot(a,b);
          if (Number.isInteger(c)) groups[0].push(make(kind,p,Math.round(c)));
        }
        if (a>b) {
          const task=make(kind,b,a);
          if (task.b*2>=task.a && !Number.isInteger(Math.sqrt(task.n))) groups[1].push(task);
        }
      } else {
        const task=make(kind,a,b);
        groups[Number.isInteger(task.c) ? 0:1].push(task);
      }
    }
    return groups;
  }
  const key = q => [q.kind,q.a,q.b,q.c,q.target].join('/');
  function generator(random=Math.random) {
    const seen = {}, bags = {}, pools = {};
    let turn = 0;
    function draw(arr) { return arr.splice(Math.floor(random()*arr.length),1)[0]; }
    return function next(mode) {
      const kind = mode === 'mixed' ? kinds[turn++ % kinds.length] : mode;
      if (!kinds.includes(kind)) throw new RangeError('unknown topic');
      const prev = seen[kind];
      if (!prev && kind !== 'converse') {
        const first = {hyp:[3,4],leg:[5,13],rect:[6,8]}[kind];
        return seen[kind]=make(kind,...first);
      }
      const choices = pools[kind] ||= pool(kind);
      if (!bags[kind]?.length) bags[kind]=[0,1];
      const list=choices[draw(bags[kind])].filter(q=>key(q)!==key(prev||{}));
      return seen[kind]=draw(list);
    };
  }
  // Current v1 rules: hint use preserves streak. A shown answer ends a
  // question. Retries never erase mistakes or recover a lost streak.
  function session(random=Math.random,review=[]) {
    const generators = {}, records=[], current = new Map();
    let combo=0, best=0, cursor=0, mode=review.length ? 'review':'mixed', item;
    function open(topic) {
      if (!['mixed',...kinds].includes(topic) && !(topic==='review' && review.length))
        throw new RangeError('unknown mode');
      mode = topic;
      if (!current.has(mode)) {
        const q = mode==='review' ? review[cursor++] : (generators[mode] ||= generator(random))(mode);
        if (!q) throw new RangeError('completed review');
        current.set(mode,{q,input:'',hints:0,wrong:false,result:'',feedback:''});
      }
      item = current.get(mode);
      return item;
    }
    open(mode);
    function advance() {
      if (!item.result || (mode==='review' && cursor>=review.length)) return false;
      current.delete(mode);
      open(mode);
      return true;
    }
    function submit(raw) {
      if (item.result) return;
      const code=judge(item.q,raw);
      item.feedback=code;
      if (code==='empty') return;
      if (!records.includes(item)) records.push(item);
      if (code!=='correct') {item.wrong=true; combo=0; return;}
      item.result=item.wrong ? 'retry' : item.hints ? 'helped':'own';
      if (item.result==='own') best=Math.max(best,++combo);
    }
    function hint() {
      if (!item.result && item.hints<3) {item.hints++; item.feedback='';}
    }
    function show() {
      if (item.result) return;
      if (!records.includes(item)) records.push(item);
      item.result='shown';
    }
    function stats() {
      const sums={total:records.length, own:0, helped:0, retry:0, shown:0, wrong:0, combo,best};
      for (const r of records) {
        if (r.result) sums[r.result]++;
        if (r.wrong) sums.wrong++;
      }
      sums.correct=sums.own+sums.helped+sums.retry;
      return sums;
    }
    function mistakes() {
      return [...new Map(records.filter(r=>r.wrong||r.result==='shown').map(r=>[key(r.q),r.q])).values()];
    }
    return {open, advance, submit, hint, show, stats, mistakes,
      get item(){return item;}, get mode(){return mode;},
      get index(){return mode==='review'?cursor:records.length+(records.includes(item)?0:1);},
      get reviewSize(){return review.length;}};
  }
  return {kinds,make,parseLength,simplest,judge,pool,generator,session};
});
