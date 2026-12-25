// DIFF DRILL • 式入力・4択・整数の穴埋めで共有する微分教材。
// make(n) の n は 2〜9 の整数。fixed の段階は係数を変えない。
// blank は [左側の式, 符号を含む整数の文字列, 右側の式]。
const {diffTracks, diffFormulae} = (() => {
  const T = String.raw;
  const step = (label, make, fixed = false) => ({label, make, fixed});
  const stripOne = expr => expr.replace(/\^\{1\}/g,'');
  const row = (q, ans, blank, hint, rule, wrong, alt = []) => ({
    q, ans:stripOne(ans), blank:blank.map(stripOne), hint, rule, wrong:wrong.map(stripOne), alt, id: -1, m: 0
  });
  const frac = (a,b) => T`\frac{${a}}{${b}}`;
  const coeff = k => k === 1 ? '' : k === -1 ? '-' : String(k);
  const mul = (k,body) => coeff(k) + body;
  const blank = (k,body) => ['',String(k),body];
  const lead = (q,k,body,hint,rule,alt=[]) => {
    const u = Math.abs(k) === 1 ? 2 : 1;
    return row(q, mul(k,body), blank(k,body), hint, rule,
      [-k,u,-u].map(j => mul(j,body)), alt);
  };
  const chain = T`(f(u))'=f'(u)u'`;
  const product = T`(uv)'=u'v+uv'`;
  const quotient = T`\left(\frac{u}{v}\right)'=\frac{u'v-uv'}{v^2}`;
  const power = T`(x^n)'=nx^{n-1}`;
  const expo = T`(e^u)'=u'e^u`;
  const logarithm = T`(\log u)'=\frac{u'}{u}`;
  const radical = T`(\sqrt{u})'=\frac{u'}{2\sqrt{u}}`;
  const tangent = T`(\tan u)'=\frac{u'}{\cos^2 u}`;
  const poly = {name:'多項式',grade:2,steps:[
    step('定数', n => row(String(n),'0',['','0',''],'定数は x が変わっても値が変わらない。',T`(c)'=0`,[String(n),'1','x'])),
    step('1次関数', n => row(n+'x+1',String(n),['',String(n),''],'定数項は消え、x の係数が残る。',T`(ax+b)'=a`,['1',n+'x',String(n+1)])),
    ...[2,3,4].map(d => step(d+'次の単項式', n => lead(n+'x^'+d,d*n,d===2?'x':'x^'+(d-1),
      '元の係数に次数を掛け、次数を1つ下げる。',power))),
    step('2次式の和と差', n => row(n+'x^2-3x+1',2*n+'x-3',blank(2*n,'x-3'),
      '項ごとに微分する。1次の項は係数だけが残る。',T`(u-v)'=u'-v'`,[2*n+'x+3',n+'x-3',2*n+'x-3x'])),
    step('3次式の和と差', n => row(n+'x^3-2x^2+x',3*n+'x^2-4x+1',blank(3*n,'x^2-4x+1'),
      '各項の符号を保ち、次数を1つずつ下げる。',power,[3*n+'x^2-4x',n+'x^2-4x+1',3*n+'x^2+4x+1'])),
    ...[2,3].map(d => step('1次式の'+d+'乗', n => lead('('+n+'x+1)^'+d,d*n,'('+n+'x+1)'+(d===3?'^2':''),
      '展開して項ごとに微分し、共通因数をくくってみよう。',d===2?T`((ax+b)^2)'=2a(ax+b)`:T`((ax+b)^3)'=3a(ax+b)^2`)))
  ]};

  function trig(sin) {
    const name=sin?'正弦':'余弦', fn=sin?'\\sin':'\\cos', der=sin?'\\cos':'\\sin';
    const sign=sin?1:-1, op=sin?'+':'-', rev=sin?'-':'+';
    const rule=sin?T`(\sin u)'=u'\cos u`:T`(\cos u)'=-u'\sin u`;
    return {name,grade:3,steps:[
      step('基本公式', () => row(fn+' x',coeff(sign)+der+' x',blank(sign,der+' x'),
        sin?'正弦を微分すると余弦になる。':'余弦を微分すると負の正弦になる。',
        sin?T`(\sin x)'=\cos x`:T`(\cos x)'=-\sin x`,
        [coeff(-sign)+der+' x',fn+' x','-'+fn+' x']),true),
      step('角が x の定数倍', n => lead(fn+' '+n+'x',sign*n,der+' '+n+'x',
        '角をそのまま残し、角を微分した数を掛ける。',rule)),
      step('負の角', n => lead(fn+'(-'+n+'x)',-n,der+' '+n+'x',
        sin?'正弦は奇関数。角の負号を外へ出してから微分できる。':'余弦は偶関数。角の負号を外してから微分できる。',rule,
        [mul(-sign*n,der+'(-'+n+'x)')])),
      step('分数の角', n => {
        const u=frac('x',n), v=der+'('+u+')';
        return row(fn+'('+u+')',coeff(sign)+frac(v,n),[coeff(sign)+v+'\\div ',String(n),''],
          '角の微分は分母の逆数。外側を微分した式を分母の数で割る。',rule,
          [coeff(-sign)+frac(v,n),mul(sign*n,v),coeff(sign)+v]);
      }),
      step('角が1次式', n => lead(fn+'('+n+'x+2)',sign*n,der+'('+n+'x+2)',
        '角の定数項は残す。角の微分には定数項が残らない。',rule)),
      step('外にも係数がある式', n => lead('4'+fn+'('+n+'x-1)',sign*4*n,der+'('+n+'x-1)',
        '外の係数と角の傾きを掛け合わせよう。',rule)),
      step('角が2次式', n => lead(fn+'(x^2+'+(n-1)+')',sign*2,'x'+der+'(x^2+'+(n-1)+')',
        '角を微分すると、外に掛ける式には x が残る。',chain)),
      step(name+'の2乗', n => {
        const u='('+n+'x+1)';
        return lead(fn+'^2'+u,2*sign*n,'\\sin'+u+'\\cos'+u,
          '2乗、三角関数、角の順に微分した因子を掛ける。',T`(u^2)'=2uu'`,
          [mul(sign*n,'\\sin('+(2*n)+'x+2)')]);
      }),
      step('x との積', n => {
        const u=fn+' '+n+'x', v='x'+der+' '+n+'x';
        return row('x'+u,u+op+n+v,[u+op,String(n),v],
          'x を微分する項と三角関数を微分する項を足す。',product,
          [u+rev+n+v,u+op+v,mul(sign*n,v)]);
      }),
      step('x で割った商', n => {
        const u=fn+' '+n+'x', v=der+' '+n+'x';
        return row(frac(u,'x'),frac(mul(sign*n,'x'+v)+'-'+u,'x^2'),
          blank(sign*n,frac(v,'x')+'-'+frac(u,'x^2')),
          '分母を2乗し、分子は分子の微分と分母の積から元の分子を引く。',quotient,
          [frac(mul(sign*n,'x'+v)+'+'+u,'x^2'),frac(mul(sign*n,'x'+v)+'-'+u,'x'),frac(mul(sign*n,v),'x')]);
      })
    ]};
  }

  const tan = {name:'正接',grade:3,steps:[
    step('基本公式', () => row(T`\tan x`,T`\frac{1}{\cos^2 x}`,blank(1,T`+\tan^2 x`),
      '余弦の2乗の逆数を思い出そう。',tangent,[T`\frac{1}{\sin^2 x}`,T`-\frac{1}{\cos^2 x}`,T`\cos^2 x`],[T`1+\tan^2 x`]),true),
    step('角が1次式', n => {
      const u='('+n+'x+1)',d='\\cos^2'+u;
      return row('\\tan'+u,frac(n,d),blank(n,frac(1,d)),'分子には角の微分が入る。',tangent,
        [frac(1,d),'-'+frac(n,d),frac(n,'\\sin^2'+u)],[n+'(1+\\tan^2'+u+')']);
    }),
    step('角が2次式', n => {
      const u='(x^2+'+n+')',d='\\cos^2'+u;
      return row('\\tan'+u,frac('2x',d),blank(2,frac('x',d)),'角を先に微分し、その式を分子に置こう。',tangent,
        [frac(1,d),'-'+frac('2x',d),frac('2x','\\sin^2'+u)],['2x(1+\\tan^2'+u+')']);
    })
  ]};
  const exp = {name:'指数関数',grade:3,steps:[
    step('基本公式', () => row('e^x','e^x',blank(1,'e^x'),'底が自然対数の底 e なら元の式と同じになる。',T`(e^x)'=e^x`,
      ['xe^x','e^{x-1}',T`\frac{1}{x}`]),true),
    step('指数が1次式',n=>lead('e^{'+n+'x-1}',n,'e^{'+n+'x-1}','元の指数関数に、指数の微分を掛ける。',expo)),
    step('負の指数',n=>lead('e^{-'+n+'x}',-n,'e^{-'+n+'x}','指数の負号を忘れないようにしよう。',expo)),
    step('指数が2次式',n=>lead('e^{'+n+'x^2}',2*n,'xe^{'+n+'x^2}','2次式の微分が外に掛かる。',expo)),
    step('底が e 以外',n=>row(n+'^x',n+'^x\\log '+n,[n+'^x\\log ',String(n),''],
      '底の自然対数を掛ける。',T`(a^x)'=a^x\log a`,
      [n+'^x',n+'^{x-1}x',frac(n+'^x','\\log '+n)])),
    step('多項式との積',n=>row('x^{'+n+'}e^x','x^{'+(n-1)+'}(x+'+n+')e^x',
      blank(n,'x^{'+(n-1)+'}e^x+x^{'+n+'}e^x'),'積の微分で2項を作り、共通因数をくくる。',product,
      [n+'x^{'+(n-1)+'}e^x','x^{'+n+'}e^x','x^{'+(n-1)+'}(x-'+n+')e^x'])),
    step('x で割った商', n => {
      const u='e^{'+n+'x}';
      return row(frac(u,'x'),frac('('+n+'x-1)'+u,'x^2'),blank(n,frac(u,'x')+'-'+frac(u,'x^2')),
        '商の微分を使い、分子から指数関数をくくる。',quotient,
        [frac('('+n+'x+1)'+u,'x^2'),frac('('+n+'x-1)'+u,'x'),frac(n+u,'x')]);
    })
  ]};
  const log = {name:'対数関数',grade:3,steps:[
    step('基本公式', () => row(T`\log x`,frac(1,'x'),blank(1,'\\div x'),
      '自然対数を微分したときの分母を考えよう。',T`(\log x)'=\frac{1}{x}`,
      ['x',frac(1,'x^2'),'-'+frac(1,'x')]),true),
    step('真数が1次式',n=>row('\\log('+n+'x+1)',frac(n,n+'x+1'),blank(n,frac(1,n+'x+1')),
      '分母に真数、分子に真数の微分を置く。',logarithm,
      [frac(1,n+'x+1'),frac(n,'x+1'),frac(n,'x')])),
    step('真数が2次式',n=>row('\\log('+n+'x^2+1)',frac(2*n+'x',n+'x^2+1'),blank(2*n,frac('x',n+'x^2+1')),
      '真数の2次式を微分して分子へ。',logarithm,
      [frac(1,n+'x^2+1'),frac(n+'x',n+'x^2+1'),frac(2*n,n+'x^2+1')])),
    step('対数の累乗',n=>row('(\\log x)^{'+n+'}',frac(n+'(\\log x)^{'+(n-1)+'}','x'),
      blank(n,frac('(\\log x)^{'+(n-1)+'}','x')),'外側のべきを微分し、対数の微分を掛けよう。',chain,
      [n+'(\\log x)^{'+(n-1)+'}',frac(n+'(\\log x)^{'+n+'}','x'),frac('(\\log x)^{'+(n-1)+'}','x')])),
    step('多項式との積',n=>row('x^{'+n+'}\\log x','x^{'+(n-1)+'}('+n+'\\log x+1)',
      blank(n,'x^{'+(n-1)+'}\\log x+x^{'+(n-1)+'}'),'多項式と対数をそれぞれ微分して2項を作る。',product,
      ['x^{'+(n-1)+'}('+n+'\\log x-1)',n+'x^{'+(n-1)+'}\\log x','x^{'+n+'}('+n+'\\log x+1)'])),
    step('対数を x で割る', () => row(frac('\\log x','x'),frac('1-\\log x','x^2'),
      blank(1,frac(1,'x^2')+'-'+frac('\\log x','x^2')),'商の公式を使うと、分子の最初の積が1になる。',quotient,
      [frac('1+\\log x','x^2'),frac('1-\\log x','x'),frac('\\log x-1','x^2')]),true),
    step('対数を x の累乗で割る', n=>row(frac('\\log x','x^{'+n+'}'),frac('1-'+n+'\\log x','x^{'+(n+1)+'}'),
      [frac(1,'x^{'+(n+1)+'}')+'-',String(n),frac('\\log x','x^{'+(n+1)+'}')],
      '分母を負のべきにして積の微分を使ってもよい。',quotient,
      [frac('1+'+n+'\\log x','x^{'+(n+1)+'}'),frac('1-'+n+'\\log x','x^{'+n+'}'),frac('1-\\log x','x^{'+(n+1)+'}')])),
    step('対数微分法',n=>lead('x^{'+n+'x}',n,'x^{'+n+'x}(1+\\log x)',
      '両辺の自然対数を取る。右辺を積として微分し、最後に元の関数を掛ける。',T`(\log y)'=\frac{y'}{y}`))
  ]};
  const sqrt = {name:'分数・根号',grade:3,steps:[
    step('逆数',()=>row(frac(1,'x'),'-'+frac(1,'x^2'),blank(-1,frac(1,'x^2')),
      '負のべきに書き直して微分する。',power,[frac(1,'x^2'),'-'+frac(1,'x'),'0']),true),
    step('負の整数乗',n=>row(frac(1,'x^{'+n+'}'),'-'+frac(n,'x^{'+(n+1)+'}'),blank(-n,frac(1,'x^{'+(n+1)+'}')),
      '指数は負の整数。指数を1つ下げると、分母の次数は1つ上がる。',power,
      [frac(n,'x^{'+(n+1)+'}'),'-'+frac(n,'x^{'+n+'}'),'-'+frac(1,'x^{'+(n+1)+'}')])),
    step('平方根',()=>row(T`\sqrt{x}`,frac(1,'2\\sqrt{x}'),[frac(1,'\\sqrt{x}')+'\\div ','2',''],
      '平方根を2分の1乗として考えよう。',radical,
      [frac(1,'\\sqrt{x}'),frac(1,'2x'),'2\\sqrt{x}']),true),
    step('根号の中が1次式',n=>{
      const u='\\sqrt{'+n+'x+1}';
      return row(u,frac(n,'2'+u),blank(n,frac(1,'2'+u)),
        '根号の中を微分し、元の平方根の2倍で割る。',radical,
        [frac(1,'2'+u),frac(n,u),frac(n,'2('+n+'x+1)')]);
    }),
    step('根号の中が2次式',n=>{
      const u='\\sqrt{'+n+'x^2+1}';
      return row(u,frac(n+'x',u),blank(n,frac('x',u)),
        '根号の中を微分し、分子と分母を2で割る。',radical,
        [frac('x',u),frac(n,u),frac(2*n+'x',u)]);
    })
  ]};
  const sin=trig(true),cos=trig(false);
  const tracks=[poly,sin,cos,tan,exp,log,sqrt];
  const formulae=[];
  function add(track,i,n=2) {
    const item=track.steps[i];
    formulae.push({...item.make(n),name:track.name+'・'+item.label,grade:track.grade});
  }
  for (const i of [0,1,2,3,4,7,8]) add(poly,i,3);
  for (const tr of [sin,cos,tan,exp,log,sqrt]) add(tr,0);
  add(sqrt,2); add(exp,4); add(sin,1,3); add(cos,1,2); add(log,5); add(log,7);
  return {diffTracks:tracks,diffFormulae:formulae};
})();
