/* An exact area model. The squares and all their grid lines use one world scale. */
(function(root) {
  'use strict';
  const ns = 'http://www.w3.org/2000/svg';
  const strings = {
    ja: {
      title: '黄色の正方形の面積は？', intro: '直角三角形の各辺に正方形を作りました。',
      drag: '2つの丸を動かして、辺の長さを変えよう。', legs: ['たて', 'よこ'],
      choose: '面積を予想して選ぼう。', other: '別の三角形', reset: '最初に戻す',
      proof: '図で確かめる', practice: '問題を解く', correct: '正解！',
      wrong: '青と緑の面積をたしてみよう。', after: '青と緑の面積の和が、黄色の面積です。',
      definition: '直角の向かい側の辺を斜辺といいます。',
      hyp: '斜辺の長さ', change: '辺の長さを変えると、どうなる？', tried: 'この三角形でも同じ！',
      read: (a,b,c) => '直角三角形。正方形の面積は、左の青が'+a+'、下の緑が'+b+'、斜辺側の黄色は'+(c??'はてな')+'。'
    },
    en: {
      title: 'Area of the yellow square?', intro: 'A square on each side of a right triangle.',
      drag: 'Drag the dots to change the lengths.', legs: ['Height', 'Base'],
      choose: 'Predict the area and choose.', other: 'New triangle', reset: 'Reset',
      proof: 'See why', practice: 'Practice', correct: 'Correct!',
      wrong: 'Add the blue and green areas.', after: 'The yellow area is their sum.',
      definition: 'The hypotenuse faces the right angle.',
      hyp: 'Hypotenuse', change: 'What if the lengths change?', tried: 'It works again!',
      read: (a,b,c) => 'Right triangle. Square areas: blue on the left '+a+', green below '+b+', yellow on the hypotenuse '+(c??'unknown')+'.'
    }
  };
  const g = typeof module==='object' && module.exports ? require('./geometry.js') : root.PythagorasGeometry;
  function model(a,b) {
    const {A,B,C} = g.triangle(a,b);
    const corners = [C,B,A];
    const squares = corners.map((p,i) => g.squareOutside(p,corners[(i+1)%3],corners[(i+2)%3]));
    // Draw in the order of the controls: vertical leg, horizontal leg, hypotenuse.
    const total=a*a+b*b;
    return {corners,squares:[squares[0],squares[2],squares[1]],areas:[a*a,b*b,total],
      choices:[a+b,total,(a+b)**2]};
  }
  const math = s => '<math xmlns="http://www.w3.org/1998/Math/MathML">'+s+'</math>';
  const number = n => '<mn>'+n+'</mn>';
  const squared = n => '<msup>'+number(n)+number(2)+'</msup>';
  const equals = '<mo lspace="0.27778em" rspace="0.27778em">=</mo>';
  function mount(host,{lang = 'ja',go,sides=[]}) {
    const controller = new AbortController();
    const on = (elem,name,fn) => elem.addEventListener(name,fn,{signal:controller.signal});
    const $ = selector => host.querySelector(selector);
    const icon = d => '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+d+'"/></svg>';
    const forward = icon('M4 12h15m-6-6 6 6-6 6');
    const replay = icon('M3 4v6h6 M3 10a9 9 0 1 1 2 8');
    const shuffle = icon('M3 6h3c5 0 7 12 12 12h3m-3-3 3 3-3 3M3 18h3c2 0 3-2 4-3m4-6c1-2 2-3 4-3h3m-3-3 3 3-3 3');
    let t = strings[lang] || strings.ja, lengths = [3,4], solved = false, tried = false;
    if(sides.length===2 && sides.every(n=>Number.isInteger(n)&&n>=2&&n<=8))lengths=[...sides];
    let touch = null, unit, incorrect = null, order;
    host.innerHTML = `<div class="pd-explore">
      <div class="pd-stage">
        <div class="pd-toolbar">
          <button type="button" class="pd-reset">${replay}</button>
          <button type="button" class="pd-shuffle">${shuffle}<span></span></button>
        </div>
        <div class="pd-board"><svg class="pd-figure" role="img" xmlns="${ns}"></svg></div>
        <p class="pd-drag"></p>
      </div>
      <div class="pd-side">
        <div class="pd-copy"><h2></h2><p></p></div>
        <div class="pd-ranges">${[0,1].map(i => `<label class="pd-row pd-tone${i}">
          <span class="pd-name"></span><input min="2" max="8" step="1" type="range"><span class="pd-area"></span>
        </label>`).join('')}</div>
        <div class="pd-predict">
          <p class="pd-prompt" aria-live="polite" aria-atomic="true"></p>
          <div class="pd-answers"></div><div class="pd-eq" hidden></div>
        </div>
        <div class="pd-actions"><button type="button" class="pd-proof"><span></span>${forward}</button>
          <button class="pd-practice" type="button"><span></span>${forward}</button></div>
      </div>
    </div>`;
    const figure = $('.pd-figure'), sliders = [...host.querySelectorAll('input')];
    const tags = ['pd-tone0','pd-tone1','pd-tone2'];
    const answers = $('.pd-answers'), equation = $('.pd-eq');
    function node(tag,attrs={},parent=figure) {
      const el=document.createElementNS(ns,tag);
      for(const [k,v] of Object.entries(attrs)) el.setAttribute(k,String(v));
      parent.append(el);
      return el;
    }
    const points = p => p.map(pair => pair.join(',')).join(' ');
    function draw() {
      const w=figure.clientWidth,h=figure.clientHeight;
      if(w<80 || h<80) return;
      const {corners,squares,areas} = model(...lengths);
      const fit=g.fit(squares.flat(),w,h,Math.min(22,w*.035,h*.045));
      unit=fit.scale;
      const [o,v,b]=corners.map(fit.map);
      const handle=Math.min(13,Math.max(8,Math.min(w,h)*.028),unit*.62);
      const stroke=Math.min(w,h)<340?1.65:2.2;
      figure.setAttribute('viewBox','0 0 '+w+' '+h);
      figure.setAttribute('aria-label',t.read(areas[0],areas[1],solved?areas[2]:null));
      figure.replaceChildren();
      const labels=[];
      squares.forEach((world,i)=>{
        const group=node('g',{class:tags[i]});
        const poly=world.map(fit.map),[start,u,,v]=poly;
        node('polygon',{class:'pd-tile',points:points(poly),'stroke-width':stroke},group);
        const side=Math.sqrt(areas[i]);
        const along=g.sub(u,start),across=g.sub(v,start);
        let grid='';
        // The last strip is partial when the hypotenuse is irrational.
        for(let k=1;k<side;k++){
          for(const [from,to] of [[along,across],[across,along]]){
            const p=g.add(start,g.mul(from,k/side));
            grid+='M'+p+'L'+g.add(p,to);
          }
        }
        node('path',{class:'pd-grid',d:grid},group);
        const el=node('text',{class:'pd-value'},group);
        el.textContent=i===2&&!solved?'?':areas[i];
        // FIG-LABEL 03D. Keep the measured bounding box within the square.
        const center=g.mid(poly[0],poly[2]);
        let size=Math.min(46,Math.max(22,Math.min(w,h)*.083),unit*side*.52);
        for(let j=0;j<12;j++){
          el.setAttribute('font-size',size);
          const box=el.getBBox();
          if(!box.height) break;
          // In a thin triangle a small leg square can be too tight for
          // a readable number. Anchor its label beyond the outside edge.
          if (i<2 && size<14) {
            el.setAttribute('font-size',16);
            const bb=el.getBBox(),dir=i===0?-1:1;
            const edgeX=center[0]+dir*unit*side/2;
            const target=[edgeX+dir*(bb.width/2+bb.height*1.12),center[1]];
            const r=g.box(target,bb.width,bb.height);
            if(r.x>1 && r.y>1 && r.x+r.w<w-1 && r.y+r.h<h-1 &&
               labels.every(q=>g.boxDistance(q,r)>.3*Math.max(q.h,r.h))){
              node('path',{d:'M'+edgeX+','+center[1]+'h'+dir*bb.height*.72,
                stroke:'var(--edge)','stroke-width':1.4},group);
              el.setAttribute('transform','translate('+(r.x-bb.x)+' '+(r.y-bb.y)+')');
              el.style.stroke='none';
              labels.push(r);
              break;
            }
            el.setAttribute('font-size',size);
          }
          const bounds=g.box(center,box.width,box.height);
          if(g.regionFits(bounds,poly,box.height,stroke)
             && labels.every(r=>g.boxDistance(r,bounds)>=.3*Math.max(r.h,box.height))
             && [v,b].every(p=>g.pointBox(p,bounds)>handle+.3*box.height)) {
            el.setAttribute('transform','translate('+(bounds.x-box.x)+' '+(bounds.y-box.y)+')');
            el.setAttribute('stroke-width',size*.25);
            labels.push(bounds);
            break;
          }
          size*=.88;
        }
      });
      node('polygon',{class:'pd-triangle',points:points([o,v,b]),'stroke-width':stroke+.5});
      node('polyline',{class:'pd-angle',points:points(g.rightMark(o,v,b,Math.min(16,unit*.39)))});
      [v,b].forEach(([x,y],i)=>{
        const group=node('g',{class:'pd-handle '+tags[i],'data-leg':i,transform:'translate('+x+' '+y+')'});
        node('circle',{r:22,fill:'transparent'},group);
        node('circle',{r:handle,class:'pd-knob'},group);
        node('path',{d:'M-3.5 -2 0 -5 3.5 -2 M-3.5 2 0 5 3.5 2',transform:'rotate('+(i*90)+') scale('+(handle/11)+')',class:'pd-arrows'},group);
      });
    }
    function reorder(){
      order=[0,1,2];
      for(let i=2;i>0;i--){
        const j=Math.floor(Math.random()*(i+1));
        [order[i],order[j]]=[order[j],order[i]];
      }
    }
    function render(){
      const {areas:[blue,green,total],choices}=model(...lengths);
      $('.pd-copy h2').textContent=solved?(tried?t.tried:t.correct):t.title;
      $('.pd-copy p').textContent=solved?t.definition:t.intro;
      $('.pd-drag').textContent=solved?t.change:t.drag;
      $('.pd-reset').setAttribute('aria-label',t.reset);
      $('.pd-reset').title=t.reset;
      $('.pd-shuffle span').textContent=t.other;
      $('.pd-shuffle').setAttribute('aria-label',t.other);
      $('.pd-shuffle').title=t.other;
      $('.pd-proof span').textContent=t.proof;
      $('.pd-practice span').textContent=t.practice;
      sliders.forEach((s,i)=>{
        const n=lengths[i];
        s.value=n;
        s.setAttribute('aria-label',t.legs[i]);
        s.parentElement.querySelector('.pd-name').textContent=t.legs[i];
        s.parentElement.querySelector('.pd-area').innerHTML=math(squared(n)+equals+number(n*n));
      });
      answers.hidden=solved;
      equation.hidden=!solved;
      $('.pd-prompt').textContent=solved?t.after:incorrect===null?t.choose:t.wrong;
      if(solved){
        // Relate the area of the square to its side without rounding.
        const root='<msqrt>'+number(total)+'</msqrt>';
        const simple=globalThis.PythagorasPracticeCore.simplest(total);
        const [factor,radicand]=simple.split('√');
        const reduced=(factor?number(factor):'')+(radicand?'<msqrt>'+number(radicand)+'</msqrt>':'');
        const length=math(root+(root===reduced?'':equals+reduced));
        equation.innerHTML=math('<mn class="pd-tone0">'+blue+'</mn><mo lspace="0.22222em" rspace="0.22222em">+</mo><mn class="pd-tone1">'+green+'</mn>'+equals+'<mn class="pd-tone2">'+total+'</mn>')+'<span class="pd-length pd-tone2">'+t.hyp+' '+length+'</span>';
      } else {
        order.forEach((idx,i)=>{
          const btn=answers.children[i];
          btn.innerHTML=math(number(choices[idx]));
          btn.dataset.choice=idx;
          btn.setAttribute('aria-label',String(choices[idx]));
          btn.classList.toggle('pd-again',incorrect===idx);
        });
      }
      draw();
    }
    for(let i=0;i<3;i++){
      const btn=document.createElement('button');btn.type='button';answers.append(btn);
      on(btn,'click',()=>{
        solved=btn.dataset.choice==='1';
        incorrect=solved?null:Number(btn.dataset.choice);
        render();
        if(solved) $('.pd-proof').focus({preventScroll:true});
      });
    }
    function change(i,n){
      n=Math.max(2,Math.min(8,n));
      if(lengths[i]===n) return;
      lengths[i]=n;incorrect=null;tried=solved;
      render();
    }
    sliders.forEach((s,i)=>on(s,'input',()=>change(i,Number(s.value))));
    on(figure,'pointerdown',e=>{
      const el=e.target.closest('[data-leg]');
      if(!el||touch||e.button!==0) return;
      const i=Number(el.dataset.leg);
      touch={id:e.pointerId,i,start:i?e.clientX:-e.clientY,n:lengths[i],scale:Math.max(16,unit*.6)};
      figure.setPointerCapture(e.pointerId);
      e.preventDefault();
    });
    on(figure,'pointermove',e=>{
      if(!touch||e.pointerId!==touch.id)return;
      const {i,n,start,scale}=touch;
      change(i,n+Math.round(((i?e.clientX:-e.clientY)-start)/scale));
    });
    for(const event of ['pointerup','pointercancel','lostpointercapture'])on(figure,event,e=>{
      if(touch?.id===e.pointerId)touch=null;
    });
    on($('.pd-shuffle'),'click',()=>{
      const [a,b]=lengths;
      const k=((a-2)*7+b-2+1+Math.floor(Math.random()*48))%49;
      lengths=[2+Math.floor(k/7),2+k%7];incorrect=null;tried=solved;reorder();render();
    });
    on($('.pd-reset'),'click',()=>{
      lengths=[3,4];solved=false;tried=false;incorrect=null;reorder();render();
    });
    on($('.pd-proof'),'click',()=>go('E02'));
    on($('.pd-practice'),'click',()=>go('practice'));
    const observer=new ResizeObserver(draw);
    observer.observe(figure);
    reorder();render();
    document.fonts?.ready.then(()=>{if(!controller.signal.aborted)draw()});
    return {
      get sides(){return [...lengths]},
      setLang(next){t=strings[next]||strings.ja;render()},
      dispose(){observer.disconnect();controller.abort();host.replaceChildren()}
    };
  }
  if(typeof module==='object' && module.exports) module.exports={model};
  else root.PythagorasDiscover={mount};
})(globalThis);
