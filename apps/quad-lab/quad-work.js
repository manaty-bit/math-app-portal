/* A branch is a single equation a*x+b=c. Use the lesson's exact
   [constant,radical coefficient,radicand,denominator] representation throughout. */
(() => {
 'use strict';
 const tr=(ja,en,zh)=>({ja,en,zh}[$('quadLang').value]||ja);
 const ops=['add','subtract','multiply','divide'], signs=['+','-','\\times ','\\div '];
 const buttons=()=>[tr('たす','Add','加'),tr('ひく','Subtract','减'),tr('かける','Multiply','乘'),tr('わる','Divide','除')];
 const reduce=matchMedia('(prefers-reduced-motion:reduce)');
 const game=$('game');
 const panel=document.createElement('section'),controls=document.createElement('div');
 panel.id='quadLabWork';controls.className='ql-controls';
 panel.hidden=controls.hidden=true;
 $('deskWork').after(panel);$('answerArea').before(controls);
 const speed=document.createElement('label');
 speed.className='quad-setting-row ql-speed';
 speed.innerHTML='<span></span><select id="qlRate"></select>';
 $('quadSettings').append(speed);
 const select=speed.lastElementChild;
 const rates={slow:1,normal:.7,fast:.46,off:0};
 function configure(){
   const label=tr('動き','Motion','动画');
   speed.firstElementChild.textContent=label;
   select.setAttribute('aria-label',label);
   const names=[tr('ゆっくり','Slow','慢'),tr('標準','Normal','标准'),tr('はやい','Fast','快'),tr('なし','Off','无')];
   const previous=select.value||getLocal('manaty.quad.motion');
   select.innerHTML=Object.keys(rates).map((s,i)=>'<option value="'+s+'">'+names[i]+'</option>').join('');
   select.value=Object.hasOwn(rates,previous)?previous:'slow';
   game.dataset.qlMotion=reduce.matches?'off':select.value;
   game.style.setProperty('--ql-rate',rates[game.dataset.qlMotion]);
 }
 configure();
 select.onchange=()=>{putLocal('manaty.quad.motion',select.value);configure()};
 reduce.addEventListener('change',configure);
 let current;
 function equations(q){
   const {b,c,form}=q.extra;
   if(q.stage===2||q.stage===7&&form===4){
     const h=b/2,r=h*h-c;
     if(r<0)return [];
     return (r?[1,-1]:[0]).map(sign=>[root(1),root(h),root(0,sign,r)]);
   }
   if(q.stage===4||q.stage===8||q.stage===7&&![5,6].includes(form)){
     const seen=new Set(),rows=[];
     for(const [m,p] of QuadBranches.factors(q)){
       if(!m)continue;
       const id=key(root(-p,0,1,m));
       if(!seen.has(id)){rows.push([root(m),root(p),root(0)]);seen.add(id)}
     }
     return rows;
   }
   return [];
 }
 const zero=u=>!u[0]&&!u[1];
 const unit=u=>key(u)===key(root(1));
 const solved=([a,b])=>unit(a)&&zero(b);
 function apply(eq,i,n){
   const [k,,,d]=n;
   return eq.map(([p,q,r,t],j)=>{
     if(i<2)return !j?eq[0]:root(p*d+(i?-1:1)*k*t,q*d,r,t*d);
     const [m,l]=i===2?[k,d]:[d,k];
     return root(p*m,q*m,r,t*l);
   });
 }
 const asNum=raw=>{
   if(!/^-?\d{1,4}(?:\/\d{1,4}|\.\d{1,4})?$/.test(raw))return null;
   if(raw.includes('.'))return root(Number(raw.replace('.','')),0,1,10**raw.split('.')[1].length);
   const [n,d=1]=raw.split('/').map(Number);
   return d?root(n,0,1,d):null;
 };
 const operand=n=>n[0]<0?'('+rootTex(n)+')':rootTex(n);
 const lhs=([a,b])=>(unit(a)?'':key(a)===key(root(-1))?'-':rootTex(a))+'x'+(zero(b)?'':(b[0]>0?'+':'')+rootTex(b));
 function line(eq,op,n){
   let left=lhs(eq),right=rootTex(eq[2]);
   if(n){
     if(op>1){
       if(!zero(eq[1]))left='('+left+')';
       if(eq[2][0]&&eq[2][1])right='('+right+')';
     }
     const suffix='{}'+signs[op]+operand(n);
     left+=suffix;right+=suffix;
   }
   return [left,right];
 }
 function texLines(lines){
   return lines.length===1?lines[0].join('='):'\\begin{aligned}'+lines.map(([a,b])=>a+'&='+b).join('\\\\')+'\\end{aligned}';
 }
 function math(el,tex){
   if(el.dataset.tex===tex)return;
   el.dataset.tex=tex;
   if(window.MathJax?.tex2svg){
     try{el.replaceChildren(MathJax.tex2svg(tex,{display:false}));return}catch{}
   }
   el.innerHTML=T(tex);typeset();
 }
 function actionName(i,num){
   return [tr('両辺に '+num+' をたす','Add '+num+' to both sides','两边都加 '+num),
     tr('両辺から '+num+' をひく','Subtract '+num+' from both sides','两边都减 '+num),
     tr('両辺に '+num+' をかける','Multiply both sides by '+num,'两边都乘以 '+num),
     tr('両辺を '+num+' でわる','Divide both sides by '+num,'两边都除以 '+num)][i];
 }
 function weights(el,items){
   el.replaceChildren();
   const list=[];
   for(const [n,x] of items){
     if(zero(n))continue;
     const split=!n[1]&&n[3]===1&&Math.abs(n[0])<=(x?4:8-list.length);
     const count=split?Math.abs(n[0]):1;
     for(let i=0;i<count;i++)list.push([split?root(Math.sign(n[0])):n,x]);
   }
   for(let i=list.length>4?1:0;i>=0;i--){
     const row=document.createElement('span');row.className='pan-row';
     for(const [n,x] of (i?list.slice(0,-4):list.slice(-4))){
       const tile=document.createElement('span');
       tile.className='ql-weight'+(x?' ql-var':'')+(value(n)<0?' ql-neg':'');
       row.append(tile);
       math(tile,x?lhs([n,root(0)]):rootTex(n));
     }
     el.append(row);
   }
 }
 function paintPans(eq){
   const pans=panel.querySelectorAll('.pan');
   weights(pans[0],[[eq[0],true],[eq[1],false]]);
   weights(pans[1],[[eq[2],false]]);
 }
 function reset(s){s.raw='';s.op=-1;s.info=''}
 function input(s,k){
   let a=s.raw;
   s.info='';
   if(k==='±')s.raw=a.startsWith('-')?a.slice(1):'-'+a;
   if(k==='C')s.raw='';
   if(k==='⌫')s.raw=a.slice(0,-1);
   if(k==='/'&&/^-?\d+$/.test(a))s.raw+='/';
   if(k==='.'&&!/[./]/.test(a))s.raw+=(/\d/.test(a)?'':'0')+'.';
   if(/^\d$/.test(k)&&a.split(/[./]/).at(-1).replace('-','').length<4)s.raw=/^-?0$/.test(a)?a.slice(0,-1)+k:a+k;
 }
 function draw(s,repaint=true){
   const eq=s.eq,done=solved(eq),num=asNum(s.raw),valid=s.op>=0&&num&&!zero(num);
   const el=panel.querySelector('.ql-equation');
   for(const [i,v] of ['a','b','c'].entries()){
     el.dataset[v]=value(eq[i]);el.dataset[v+'Exact']=JSON.stringify(eq[i]);
   }
   const latest=s.undo.at(-1);
   const lines=valid?[line(eq),line(eq,s.op,num)]:latest?[line(latest.eq,latest.op,latest.n),line(eq)]:[line(eq)];
   math(el,texLines(lines));
   if(repaint)paintPans(eq);
   for(const branch of panel.querySelectorAll('[data-branch-index]')){
     const i=Number(branch.dataset.branchIndex);
     branch.classList.toggle('ql-picked',i===s.index);
     branch.classList.toggle('ql-checked',i<s.index);
   }
   controls.dataset.solved=done;
   const recap=controls.querySelector('.ql-recap');
   if(done){
     const results=[...s.found,eq[2]];
     recap.firstElementChild.textContent=tr('求めた解','Roots found','已求出的解');
     math(recap.lastElementChild,results.map(n=>'x='+rootTex(n)).join('\\quad '));
   }
   for(const b of controls.querySelectorAll('.ql-ops button,.ql-keys button'))b.disabled=done;
   controls.querySelector('.ql-undo').disabled=!s.undo.length;
   controls.querySelector('.ql-replay').disabled=!s.undo.length;
   const title=controls.querySelector('.ql-title');
   const cmd=controls.querySelector('.ql-apply');
   let label=(s.rows.length>1?(s.index+1)+' / '+s.rows.length+'　':'')+
      (done?tr('解が求まりました','Root found','已求出解'):tr('両辺に何をする？','What will you do to both sides?','等式两边做什么运算？'));
   if(s.info)label=s.info;
   else if(/\/0+$/.test(s.raw))label=tr('分母は0にできません','A denominator cannot be zero','分母不能为0');
   else if(num&&zero(num))label=tr('0以外の数を選ぼう','Choose a nonzero number','请选择非零数');
   title.textContent=label;
   const raw=s.raw,parts=raw.split('/');
   const tex=parts.length===2?'\\frac{'+parts[0]+'}{'+(parts[1]||'\\square')+'}':raw;
   for(const [i,button] of [...controls.querySelectorAll('.ql-op')].entries()){
     button.setAttribute('aria-pressed',String(i===s.op));
     if(i===s.op&&raw)math(button,signs[i]+(raw.startsWith('-')?'('+tex+')':tex));
     else if(!button.textContent||button.dataset.tex){
       delete button.dataset.tex;
       button.textContent=['＋','−','×','÷'][i]+buttons()[i];
     }
   }
   cmd.disabled=!valid;
   if(valid){
     cmd.innerHTML=actionName(s.op,'<span></span>');math(cmd.querySelector('span'),operand(num));
   }else if(raw&&s.op<0){
     cmd.innerHTML=tr('計算を選ぼう','Choose an operation','选择运算')+' <span></span>';math(cmd.querySelector('span'),tex);
   }else cmd.textContent=s.op<0?tr('計算を選ぼう','Choose an operation','选择运算'):tr('数を入力しよう','Enter a number','输入数字');
   controls.querySelector('.ql-next').textContent=s.index+1<s.rows.length?tr('もう一方の式を解く','Solve the other equation','解另一个方程'):tr('解答欄に戻って入力する','Go back and enter the roots','返回并填写答案');
 }
 function animate(s,move,replay){
   const {eq,op,n,next}=move;
   const rate=rates[game.dataset.qlMotion];
   const finish=()=>{
     if(!replay){s.undo.push(move);s.eq=next;reset(s)}
     s.busy=false;controls.removeAttribute('aria-busy');draw(s);
   };
   if(!rate)return finish();
   s.busy=true;
   controls.setAttribute('aria-busy','true');
   paintPans(eq);
   const pans=[...panel.querySelectorAll('.pan')];
   const motion=eq.every(v=>!v[1]&&v[3]===1)&&window.BalanceMotion?.create({
      pans,before:[eq[0][0],eq[1][0],0,eq[2][0]],operation:ops[op],amount:[n[0],n[3]],language:$('quadLang').value
   });
   const formula=panel.querySelector('.ql-equation');
   math(formula,texLines([line(eq),line(eq,op,n)]));
   const status=controls.querySelector('.ql-title');
   const start=performance.now(),duration=(motion?motion.duration+1000:1650)*rate;
   let midway=false;
   const frame=now=>{
     if(current!==s||!formula.isConnected||game.classList.contains('hide')){
       if(motion)motion.destroy();
       s.busy=false;return;
     }
     const t=reduce.matches?1:Math.min(1,(now-start)/duration);
     if(motion){
       const progress=Math.max(0,Math.min(1,(t-.14)/.76));
       status.textContent=motion.seek(progress);
     }else{
       if(t>.52&&!midway){midway=true;paintPans(next)}
       for(const p of pans)p.style.opacity=String(.3+.7*Math.abs(2*t-1));
     }
     if(t<1)return requestAnimationFrame(frame);
     if(motion)motion.destroy();
     finish();
   };
   requestAnimationFrame(frame);
 }
 // The hint is a separate scratchpad. Keep the student's entries, cursor
 // and answer mode untouched, even after they finish both equations.
 function closeHint(){
   panel.hidden=controls.hidden=true;
   delete game.dataset.ql;
   controls.removeAttribute('aria-busy');
   panel.replaceChildren();controls.replaceChildren();
   controls.onclick=null;
 }
 function openPad(){
   if(!$('deskSide').hidden)$('deskNotes').click();
   closeHint();
   $('hint').disabled=false;
   ($('answerArea').querySelector('.pad-slot.active')||$('answerArea').querySelector('[data-am].on')||$('hint')).focus({preventScroll:true});
 }
 function advance(s){
   if(!solved(s.eq))return;
   if(s.index+1===s.rows.length)return openPad();
   s.found.push(s.eq[2]);
   s.index++;s.eq=s.rows[s.index];s.undo=[];reset(s);draw(s);
 }
 function template(s){
   const active=s.rows.length>0;
   game.dataset.ql=active?'balance':'visual';
   panel.hidden=false;controls.hidden=!active;
   panel.innerHTML=QuadBranches.render(s.q)+(active?
      '<div class="ql-equation math"></div><div class="ql-scale" aria-hidden="true"><div class="pan"></div><div class="pan"></div><div class="ql-beam"></div></div>':
      '<button class="ql-skip quiet">'+tr('図を隠す','Hide','收起图示')+'</button>');
   if(active && /^(?:x?\()/.test(s.q.q) && !s.q.q.includes('^')){
     panel.querySelector('.qb-start')?.remove();
   }
   typeset();
   if(!active){panel.querySelector('.ql-skip').onclick=openPad;return}
   controls.innerHTML='<div class="ql-tools"><strong class="ql-title" role="status" aria-live="polite"></strong><button class="ql-undo quiet">'+tr('1手戻す','Undo','撤销')+'</button></div>'+
     '<div class="ql-ops">'+ops.map((o,i)=>'<button class="ql-op" data-op="'+o+'" aria-label="'+buttons()[i]+'"></button>').join('')+'</div>'+
     '<div class="ql-keys">'+['7','8','9','±','⌫','4','5','6','0','C','1','2','3','/','.'].map(k=>'<button data-key="'+k+'"'+(k==='⌫'?' aria-label="'+tr('1文字消す','Backspace','退格')+'"':'')+'>'+(k==='/'?tr('分数','Fraction','分数'):k)+'</button>').join('')+'</div>'+
     '<div class="ql-recap"><strong></strong><div></div></div>'+
     '<button class="ql-apply primary"></button><button class="ql-next primary"></button>'+
     '<div class="ql-links"><button class="ql-replay quiet">'+tr('もう一度見る','Replay','重播')+'</button><button class="ql-skip quiet">'+tr('入力に戻る','Back to input','返回输入')+'</button></div>';
   controls.onclick=e=>{
     const target=e.target.closest('button');
     if(!target||target.disabled||s.busy||s!==current)return;
     if(!$('deskSide').hidden)$('deskNotes').click();
     const {op,key:k}=target.dataset;
     if(op){s.op=ops.indexOf(op);s.info=''}
     else if(k)input(s,k);
     else if(target.matches('.ql-apply')){
       const n=asNum(s.raw);
       if(!n||zero(n)||s.op<0)return;
       const next=apply(s.eq,s.op,n);
       if(next.flat().some(v=>!Number.isSafeInteger(v)||Math.abs(v)>9999)){
         s.info=tr('もう少し小さい数を選ぼう','Use a smaller number','请选择小一点的数');
       }else return animate(s,{eq:s.eq,op:s.op,n,next},false);
     }else if(target.matches('.ql-next'))return advance(s);
     else if(target.matches('.ql-replay'))return animate(s,s.undo.at(-1),true);
     else if(target.matches('.ql-undo')){
       s.eq=s.undo.pop().eq;reset(s);return draw(s);
     }else if(target.matches('.ql-skip'))return openPad();
     draw(s,false);
   };
   draw(s);
 }
 function eligible(){
   const q=state.Q;
   return !game.classList.contains('hide')&&state.session==='learn'&&state.guided&&
     typeof state.mode==='number'&&q?.kind==='roots'&&[1,2,4,5,6,7,8].includes(q.stage)&&
     !state.answered&&state.guideAt===state.guide.length&&(q.stage!==8||state.crossDone);
 }
 function sync(){
   // A hint used in an earlier guide must never open the balance or lock
   // the Hint button once the learner reaches the final input screen.
   const ready=eligible();
   if(!ready||current?.q!==state.Q){
     current=null;
     if(!panel.hidden)closeHint();
   }
   if(ready&&panel.hidden)$('hint').disabled=false;
 }
 function open(){
   if(!eligible())return false;
   const q=state.Q;
   if(current?.q!==q){
     const rows=equations(q);
     current={q,rows,index:0,eq:rows[0],found:[],undo:[],raw:'',op:-1};
   }
   template(current);
   const focus=game.querySelector('#quadLabWork .ql-skip,.ql-controls .ql-op:not(:disabled),.ql-controls .ql-next');
   focus?.focus({preventScroll:true});
   return true;
 }
 function boot(){
   if(!window.QuadBranches)return;
   window.QuadHint={open};
   const observe=new MutationObserver(sync);
   observe.observe($('answerArea'),{childList:true});
   observe.observe($('next'),{attributes:true,attributeFilter:['class']});
   observe.observe(game,{attributes:true,attributeFilter:['class']});
   $('quadLang').addEventListener('change',()=>{
     configure();
     if(current&&!panel.hidden&&!current.busy)template(current);
   });
   sync();
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
