(function (root) {
  'use strict';
  const C = root.PythagorasPracticeCore;
  const G = root.PythagorasGeometry;
  const sq = n => n*n;
  const names = {
    mixed:['ミックス','Mixed'], hyp:['斜辺の長さ','Hypotenuse'],
    leg:['直角をはさむ辺','Missing leg'], rect:['長方形の対角線','Diagonals'],
    converse:['定理の逆','Converse'], review:['解き直し','Review']
  };
  // Only internally generated integers and restricted keypad tokens reach MathML.
  const math = s => '<math display="inline"><mrow>'+s+'</mrow></math>';
  // Only binary operations and relations occur in these positive-length equations.
  const op = symbol => {
    const spacing = (symbol==='=' || symbol==='≠' ? 5 : 4)/18+'em';
    return '<mo lspace="'+spacing+'" rspace="'+spacing+'">'+symbol+'</mo>';
  };
  const x = '<mi>x</mi>';
  const num = v => v==='x' ? x : '<mn>'+v+'</mn>';
  const squared = v => '<msup>'+num(v)+num(2)+'</msup>';
  const radical = v => '<msqrt>'+(v ? num(v) : '<mo>□</mo>')+'</msqrt>';
  const equal = op('=');
  // A long calculation can break only before a relation. Keep each radical
  // and its coefficient in the same MathML fragment.
  function workLine(line) {
    const parts=line.split(equal);
    const terms=parts.map((term,i)=>math((i?equal:'')+term));
    return '<div class="pr-line">'+terms.join('')+'</div>';
  }
  function expr(s) {
    if (!s) return '<mo>□</mo>';
    const [k,r] = s.split('√');
    return (k ? num(k):'')+(r===undefined?'':radical(r));
  }
  function button(action,label,cls='',attrs='') {
    return '<button type="button" class="'+cls+'" data-pr="'+action+'" '+attrs+'>'+label+'</button>';
  }
  function description(q,t) {
    if (q.kind==='converse') return t('この三角形は<wbr>直角三角形<wbr>ですか？','Is this triangle right-angled?');
    if (q.kind==='rect') return t('長方形の<wbr>対角線 '+math(x)+' の長さ<wbr>を求めよう。','Find diagonal '+math(x)+' of the rectangle.');
    return t('直角三角形の<wbr>辺 '+math(x)+' の長さ<wbr>を求めよう。','Find side '+math(x)+' of the right triangle.');
  }

  function reasoning(q,t) {
    if (q.kind==='converse') {
      const sum=squared(q.a)+op('+')+squared(q.b), longest=squared(q.c);
      return {
        hints:[
          t('いちばん長い辺を見つけよう。','Find the longest side.'),
          t('短い2辺の長さの2乗の和と、最長辺の長さの2乗を比べよう。','Compare the two smaller squares’ sum with the largest square.'),
          math(sum)+t(' と ',' and ')+math(longest)+t(' をそれぞれ計算しよう。',' — calculate both.')
        ],
        why:t('最も長い辺の長さは ','The longest side has length ')+math(num(q.c))+t('。','.'),
        lines:[sum+equal+num(sq(q.a))+op('+')+num(sq(q.b))+equal+num(q.n),
          longest+equal+num(sq(q.c)), num(q.n)+op(q.right?'=':'≠')+num(sq(q.c))],
        conclusion:q.right?t('三平方の定理の逆より、直角三角形です。','The squares match. By the converse, this is a right triangle.'):
          t('三平方の定理を満たさないので、直角三角形ではありません。','The equality fails, so the triangle is not right-angled.')
      };
    }
    const leg=q.kind==='leg', rect=q.kind==='rect';
    const p=leg ? q.c:q.a, r=leg ? (q.target==='a'?q.b:q.a):q.b;
    const sign=op(leg?'−':'+');
    const setup=leg ? squared('x')+op('+')+squared(r)+equal+squared(p):
      squared('x')+equal+squared(p)+op('+')+squared(r);
    const rearranged=squared('x')+equal+squared(p)+sign+squared(r);
    const why=leg ? t('斜辺は直角の向かい側。長さは ','The hypotenuse faces the right angle. Its length is ')+math(num(p))+t('。','.'):
      rect ? t('対角線で分けた直角三角形を使います。','The diagonal divides the rectangle into two right triangles.'):
      t('直角の向かい側の辺が斜辺です。','The hypotenuse faces the right angle.');
    const lines=[setup];
    if (leg) lines.push(rearranged);
    lines.push(squared('x')+equal+num(sq(p))+sign+num(sq(r))+equal+num(q.n));
    const root='√'+q.n;
    const k=Number(q.answer.split('√')[0]) || 1;
    const factor=q.answer.includes('√') && k>1 ?
      '<msqrt><mrow>'+squared(k)+op('×')+num(q.n/sq(k))+'</mrow></msqrt>'+equal : '';
    lines.push(x+equal+radical(q.n)+(root===q.answer?'':equal+factor+expr(q.answer)));
    return {
      hints:[rect?t('対角線で分けると、どんな三角形ができますか？','What triangles does the diagonal make?'):
        t('直角の向かい側にある斜辺を探そう。','Find the side opposite the right angle.'),
        t('三平方の定理を使うと ','Use the theorem. ')+math(setup),
        math(squared('x')+equal+num(sq(p))+sign+num(sq(r)))+
        t('。正の平方根をとろう。','. Take the positive root.')],
      why, lines, conclusion:t('辺の長さなので、正の平方根をとります。','Use the positive root for a length.')
    };
  }

  const feedback = {
    empty:['整数か根号を含む数を入力しよう。','Enter an integer or complete the square root.'],
    zero:['辺の長さは正の数です。','A side length must be positive.'],
    square:['求めるのは2乗する前の長さです。正の平方根を考えよう。','That is the square of the length. Take the positive root.'],
    compare:['最長辺の長さの2乗は、ほかの2辺の長さの2乗の和と等しいかな？','Does the largest square equal the sum of the other two?'],
    addLengths:['長さの和になっています。各辺の長さを先に2乗しよう。','That is the sum of the lengths. Square the lengths first.'],
    subtractLengths:['長さの差になっています。各辺の長さを先に2乗しよう。','That is the difference of the lengths. Square each length first.'],
    plus:['斜辺の長さは分かっています。2乗した数を足すか、引くか考えよう。','You know the hypotenuse. Should you add or subtract the squares?'],
    minus:['求めるのは斜辺です。2乗した数を足すか、引くか考えよう。','You need the hypotenuse. Should you add or subtract the squares?'],
    long:['直角をはさむ辺は、斜辺より短くなります。','A leg must be shorter than the hypotenuse.'],
    short:['斜辺はどちらの辺よりも長くなります。','The hypotenuse must be longer than either leg.'],
    calculation:['それぞれの辺の長さを2乗して、式を確かめよう。','Square the lengths and check the equation.'],
    full:['整数部分と根号の中は、それぞれ4桁までです。','Use up to four digits in each part.'],
    root:['根号の中に数字を入れよう。','Enter digits under the radical.']
  };

  // A fitted, to-scale SVG. The diagram never assumes a right angle in a
  // converse question. Label centers use measured boxes on perpendicular bisectors.
  function draw(svg,item,t,scale=1) {
    const q=item.q, rect=q.kind==='rect', converse=q.kind==='converse';
    const offset=converse ? (sq(q.a)+sq(q.b)-sq(q.c))/(2*q.a) : 0;
    const h=Math.sqrt(sq(q.b)-sq(offset));
    const points=[[0,0],[q.a,0],[offset,h],[q.a,h]];
    const width=420*scale,height=256*scale;
    svg.setAttribute('viewBox','0 0 '+width+' '+height);
    // Keep labels legible when the diagram shares a short screen with the keypad.
    const compact = Math.min(svg.clientWidth/width,svg.clientHeight/height) < .63;
    const map=G.fit(points,width,height,(compact?64:48)*scale).map;
    const [O,A,B,D]=points.map(map);
    const legs=[[O,A,'a'],[O,B,'b'],[B,A,'c']];
    const label=k=>q.target===k?'x':String(q[k]);
    svg.setAttribute('aria-label',converse?
      t('三角形の3辺の長さ','Triangle side lengths')+' '+[q.a,q.b,q.c].join(', '):
      (rect?t('長方形','Rectangle'):t('直角三角形','Right triangle'))+
      t('。横の辺 ','. Base ')+label('a')+t('、縦の辺 ', ', height ')+label('b')+
      (rect?t('、対角線 ', ', diagonal '):t('、斜辺 ', ', hypotenuse '))+label('c'));
    const pts=a=>a.map(p=>p.join(',')).join(' ');
    let art=rect?'<polygon class="pr-box" points="'+pts([O,A,D,B])+'"/>':'';
    art+='<polygon class="pr-triangle" points="'+pts([O,A,B])+'"/>';
    const segments=[];
    const seg=(a,b,w)=>segments.push({a,b,stroke:w,clear:.32});
    if (rect) {seg(A,D,3);seg(D,B,3);}
    for (const [a,b,k] of legs) {
      const target=q.target===k;
      const review=(item.hints>0 || item.result) && k==='c';
      const cls=target?'pr-target':review?'pr-longest':'pr-side';
      art+='<polyline class="'+cls+'" points="'+pts([a,b])+'"/>';
      seg(a,b,target?5:4);
    }
    if (!converse || (item.result && q.right)) {
      const mark=G.rightMark(O,A,B,17);
      art+='<polyline class="pr-right" points="'+pts(mark)+'"/>';
      seg(mark[0],mark[1],2);seg(mark[1],mark[2],2);
    }
    svg.innerHTML=art;
    const labels=legs.map(([a,b,k])=>{
      const text=document.createElementNS(svg.namespaceURI,'text');
      text.textContent=k===q.target?'𝑥':label(k); // Latin Modern Math's italic x also used by MathML.
      text.setAttribute('class',k===q.target?'pr-unknown':'pr-known');
      svg.append(text);
      const other = k==='a'?B:k==='b'?A:O;
      const prefer=-Math.sign(G.cross(G.sub(b,a),G.sub(other,a)));
      return {text,a,b,prefer};
    });
    for (const size of (compact?[44,40,36,32,28,25]:[28,25,22,19])) {
      const scene={segments,labels:[],bounds:{x:2,y:2,w:width-4,h:height-4}};
      for (const {text,a,b,prefer} of labels) {
        text.setAttribute('font-size',size);
        text.setAttribute('x',0);text.setAttribute('y',0);
        const box=text.getBBox();
        if (!box.height || !box.width) return; // hidden tab, remeasure when visible
        const position=G.place({kind:'segment',a,b,stroke:5,prefer,onlyPreferred:true},
          {w:box.width,h:box.height},scene);
        if (!position) break;
        const [cx,cy]=position.center;
        text.setAttribute('x',cx-box.x-box.width/2);
        text.setAttribute('y',cy-box.y-box.height/2);
        scene.labels.push(position.box);
      }
      if(scene.labels.length===3) return;
    }
    // Recompose with extra room if an unusually wide font needs more
    // clearance. Never change which sides of the rectangle are drawn.
    if (scale<2) return draw(svg,item,t,scale*1.3);
    svg.replaceChildren();
    const fallback=document.createElementNS(svg.namespaceURI,'text');
    fallback.setAttribute('x',width/2);
    fallback.setAttribute('y',height/2);
    fallback.setAttribute('text-anchor','middle');
    fallback.textContent=svg.getAttribute('aria-label');
    svg.append(fallback);
  }

  function mount(host,{lang='ja',topic}={}) {
    let game=C.session(), summary=false, disposed=false;
    if(C.kinds.includes(topic)) game.open(topic);
    const t=(ja,en)=>lang==='en'?en:ja;
    const name=k=>t(...names[k]);
    const find=s=>host.querySelector(s);
    const percent=(n,total)=>total?Math.round(100*n/total)+'%':'—';
    const keyButton=k=>button('key',k==='√'?math(radical('')):k==='del'?'⌫':math(num(k)),
      'pr-key'+(k==='del'||k==='√'?' pr-special':''),'data-key="'+k+'" aria-label="'+
      (k==='del'?t('1文字消す','Backspace'):k==='√'?t('平方根','Square root'):k)+'"');
    function resultPanel() {
      const s=game.stats(), errors=game.mistakes().length;
      const tiles=[
        [t('正答率','Accuracy'),percent(s.correct,s.total)],
        [t('自力正答率','Unaided'),percent(s.own,s.total)],
        [t('正答数','Correct'),s.correct+' / '+s.total],
        [t('最高コンボ','Best combo'),s.best]
      ];
      return '<div class="pr-results"><h2>'+t('演習の記録','Practice results')+'</h2>'+
        '<div class="pr-totals">'+tiles.map(([a,b])=>'<div>'+a+'<strong>'+b+'</strong></div>').join('')+'</div>'+
        '<dl>'+[[t('初回に自力で正解','Unaided first try'),s.own],[t('ヒントを使って初回正解','With a hint on first try'),s.helped],
        [t('再挑戦で正解','Correct after retry'),s.retry],[t('誤答があった問題','Problems with errors'),s.wrong],
        [t('解答を見た問題','Solutions viewed'),s.shown]].map(([a,b])=>'<div><dt>'+a+'</dt><dd>'+b+'</dd></div>').join('')+'</dl>'+
        (errors?button('retry',t('誤答・解答を見た問題を解き直す','Retry mistakes and viewed solutions')+' ('+errors+')','pr-primary'):'')+
        '<div class="pr-pair">'+button('back',t('問題に戻る','Back to practice'))+
        button('restart',t('新しく始める','Start over'),errors?'':'pr-primary')+'</div>'+
        '<p>'+t('解き直し・新しい演習では記録をリセットします。','Retrying a set or starting over begins a new record.')+'</p></div>';
    }
    function solution(q,item,why) {
      const seen=item.result==='shown';
      const last=game.reviewSize && game.index===game.reviewSize;
      const title=seen?t('解答と解説','Worked solution'):item.result==='own'?t('正解！','Correct!'):
        item.result==='retry'?t('解き直して正解！','Correct on retry!'):t('ヒントを使って正解！','Correct with a hint!');
      return '<div class="pr-explanation"><h3 class="'+(seen?'':'pr-success')+'" role="status">'+title+'</h3>'+
        '<p>'+why.why+'</p><div class="pr-work">'+why.lines.map(workLine).join('')+'</div><p>'+why.conclusion+'</p>'+
        (!seen && q.answer && item.input!==q.answer?'<p>'+t('入力した ','Your answer ')+math(expr(item.input))+t(' も同じ値です。',' has the same value.')+'</p>':'')+
        '</div>'+button('next',last?t('結果を見る','Results'):t('次の問題へ','Next problem')+' →','pr-primary');
    }
    function message() {
      const item=game.item, q=item.q, box=find('.pr-message');
      if (!box) return;
      const err=feedback[item.feedback];
      box.classList.toggle('pr-warn',!!err);
      const content=err?t(...err):item.hints?reasoning(q,t).hints[(item.hintView || item.hints)-1]:
        q.kind==='converse'?t('3辺の長さを使って判断しよう。','Use the three lengths to decide.'):
          t('整数または根号を使って答えよう。','Enter an integer or use a square root.');
      box.innerHTML='<span>'+content+'</span>';
    }
    function form(item) {
      const choice=item.q.kind==='converse';
      return '<div class="pr-message" role="status" aria-live="polite"></div>'+
        (choice?'<div class="pr-choices">'+button('yes',t('直角三角形である','Yes, it is'))+
         button('no',t('直角三角形ではない','No, it is not'))+'</div>':
          '<div class="pr-entry"><output tabindex="-1" aria-live="polite"></output>'+button('clear',t('消去','Clear'))+'</div>'+
          '<div class="pr-pad">'+['7','8','9','del','4','5','6','√','1','2','3','0'].map(keyButton).join('')+'</div>'+
          button('check',t('答え合わせ','Check answer'),'pr-primary'))+
        '<div class="pr-pair">'+button('hint',t('ヒント','Hint')+' '+(item.hintView || item.hints)+' / 3')+
        button('show',t('解答を見る','Show solution'))+'</div>';
    }
    function updateInput() {
      const o=find('output');
      if (o) o.innerHTML=math(x+equal+expr(game.item.input));
      message();
    }
    function paint() {
      const svg=find('.pr-canvas svg');
      if (svg && svg.clientWidth && !disposed) draw(svg,game.item,t);
    }
    function render(focus) {
      const item=game.item, q=item.q, s=game.stats(), review=!!game.reviewSize;
      const options=['mixed',...C.kinds].map(k=>'<option value="'+k+'"'+(game.mode===k?' selected':'')+'>'+name(k)+'</option>').join('');
      const mode=review?'<strong>'+name('review')+' '+game.index+' / '+game.reviewSize+'</strong>':
        '<select aria-label="'+t('練習する内容','Practice topic')+'">'+options+'</select>';
      const body=summary?resultPanel():
        '<div class="pr-bar">'+mode+'<span>'+t('正答','Correct')+' <b>'+s.correct+'/'+s.total+'</b></span>'+
        '<span>'+t('コンボ','Combo')+' <b>'+s.combo+'</b></span>'+button('end',t('終了','Finish'))+'</div>'+
        '<div class="pr-columns"><div class="pr-problem"><h2 tabindex="-1">'+description(q,t)+'</h2>'+
        '<div class="pr-canvas"><svg viewBox="0 0 420 256" role="img"></svg></div></div>'+
        '<div class="pr-controls">'+(item.result?solution(q,item,reasoning(q,t)):form(item))+'</div></div>';
      const previous=find('.pr-canvas');
      if(previous) observer.unobserve(previous);
      host.innerHTML='<div class="pr-root" lang="'+lang+'">'+body+'</div>';
      if(!summary){updateInput();paint();observer.observe(find('.pr-canvas'));}
      // Keep the question and keypad in view when a long worked solution ends.
      if(focus && host.getClientRects().length) {
        if(summary || focus==='h2') window.scrollTo(0,0);
        else if(item.result) find('.pr-controls').scrollIntoView({block:'nearest'});
        else find('.pr-message')?.scrollIntoView({block:'nearest'});
      }
      const el=focus && find(focus);
      if (el) el.focus({preventScroll:true});
    }
    function type(k) {
      const item=game.item;
      if(item.result || item.q.kind==='converse') return;
      item.feedback='';
      if(item.replace && k!=='del') item.input='';
      item.replace=false;
      if(k==='del') item.input=item.input.slice(0,-1);
      else if(k==='clear') item.input='';
      else if(k==='√' && item.input.includes('√')) item.feedback='root';
      else if(k!=='√' && item.input.split('√').pop().length>=4) item.feedback='full';
      else item.input+=k;
      updateInput();
    }
    function act(action,k) {
      const item=game.item;
      if (action==='key'||action==='clear') return type(k||'clear');
      if (['check','yes','no'].includes(action)) {
        game.submit(action==='check'?item.input:action);
        if (!item.result) {
          if (item.feedback==='empty') message();
          else {item.replace=true;render(action==='check'?'output':'[data-pr='+action+']');}
          return;
        }
      } else if(action==='hint') {
        if (item.hints<3) game.hint();
        else {item.feedback='';item.hintView=(item.hintView || 3)%3+1;}
        render('[data-pr=hint]');
        return;
      } else if(action==='show') game.show();
      else if(action==='next') summary=!game.advance();
      else if(action==='end') summary=true;
      else if(action==='back') summary=false;
      else if(action==='retry'||action==='restart') {
        const topic=game.mode;
        game=C.session(Math.random,action==='retry'?game.mistakes():[]);
        if(!game.reviewSize && topic!=='review') game.open(topic);
        summary=false;
      }
      render(summary?'.pr-results button':game.item.result?'[data-pr=next]':'h2');
    }
    const click=e=>{
      const btn=e.target.closest('button[data-pr]');
      if(btn) act(btn.dataset.pr,btn.dataset.key);
    };
    const change=e=>{
      if(e.target.matches('.pr-bar select')) {game.open(e.target.value);render('select');}
    };
    function keyboard(e) {
      if (summary || e.defaultPrevented || !host.getClientRects().length || e.isComposing ||
          e.altKey || e.ctrlKey || e.metaKey || e.target.closest('input,textarea,[contenteditable],dialog') ||
          (e.target!==document.body && e.target.id!=='practiceTab' && !host.contains(e.target)) || document.querySelector('dialog[open]')) return;
      if(e.key==='Enter' && !e.target.matches('select') && !e.repeat && !e.target.closest('button:not(.pr-key)')) {
        if(game.item.result) act('next');
        else if(game.item.q.kind!=='converse') act('check');
        else return;
      } else if (/^[0-9]$/.test(e.key)) type(e.key);
      else if (['r','R','√'].includes(e.key)) type('√');
      else if(e.key==='Backspace') type('del');
      else if(e.key==='Delete') type('clear');
      else return;
      if(e.key!=='Enter') find('output')?.focus({preventScroll:true});
      e.preventDefault();
    }
    const header=document.querySelector('.top');
    function fitHeader(){
      if(header) host.style.setProperty('--pr-header',Math.ceil(header.getBoundingClientRect().height)+'px');
    }
    const observer=new ResizeObserver(entries=>{
      if (entries.some(e=>e.target===header)) fitHeader();
      paint();
    });
    fitHeader();
    if(header) observer.observe(header);
    host.addEventListener('click',click);
    host.addEventListener('change',change);
    document.addEventListener('keydown',keyboard);
    render();
    document.fonts?.ready.then(()=>{if(!disposed)paint();});
    return {
      get topic(){return C.kinds.includes(game.mode)?game.mode:null;},
      get topicName(){return name(this.topic||'mixed');},
      dispose(){disposed=true;observer.disconnect();host.removeEventListener('click',click);
        host.removeEventListener('change',change);document.removeEventListener('keydown',keyboard);host.replaceChildren();},
      setLang(next){if(!disposed){lang=next==='en'?'en':'ja';render();}}
    };
  }
  root.PythagorasPractice={mount};
})(globalThis);
