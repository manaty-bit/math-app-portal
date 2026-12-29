/* Guided work only. Use the app's TeX and the same coefficients as the learner. */
(() => {
  'use strict';
  const part = ([m,p]) => m === 1 && p === 0 ? 'x' : fac(m,p);
  function factors(Q) {
    const {a,b,c,form,m,p,u,t} = Q.extra || {};
    if (Q.stage === 8) {
      const v = state.Q === Q && state.crossDone && state.cross;
      if (v && crossValid(v,Q.extra)) {
        const [l,h,r,k] = v.map(Number);
        return [[l,h],[r,k]];
      }
      return [[m,p],[u,t]];
    }
    if (Q.stage === 4) return chosenPair(Q).map(n => [1,n]);
    if (Q.stage !== 7 || [4,5,6].includes(form)) return [];
    const d = Math.sqrt(b*b-4*a*c);
    if (a !== 1 || !Number.isInteger(d)) return [];
    const pair = [[1,(b-d)/2],[1,(b+d)/2]];
    // Match the problem if already factored, otherwise the sorted guide choices.
    if (Q.q === part(pair[1])+part(pair[0])+'=0' ||
        Q.q === fac(...pair[1])+fac(...pair[0])+'=0') pair.reverse();
    return pair;
  }

  // The existing translation observer localizes these three short captions.
  const tag = text => `<span class="qb-label">${text}</span>`;
  function split(before, lines) {
    const leaves = lines.map((tex,i) =>
      `<span class="qb-leaf" data-branch-index="${i}">${T(tex)}</span>`);
    const content = lines.length === 2
      ? leaves.join(tag('または'))
      : lines.length ? leaves[0] + tag('重解') : tag('実数解なし');
    return `<div class="qb-work qb-split" data-count="${lines.length}">
       <div class="qb-start">${T(before)}</div>
       <div class="qb-path" aria-hidden="true"></div>
       <div class="qb-end">${content}</div>
     </div>`;
  }
  function square({b,c}) {
    const h = b/2, r = h*h-c, left = lin(1,h);
    const base = h ? fac(1,h) : 'x';
    if (r < 0) return split(base+'^2\\geqq 0 > '+r,[]);
    if (r === 0) return split(base+'^2=0',[left+'='+(h?'0':'\\sqrt{0}')]);
    // Stage 1 keeps the radical intact for the student to simplify.
    const raw = '\\sqrt{'+r+'}';
    const mag = h ? rootTex(root(0,1,r)) : raw;
    return split(left+'=\\pm '+raw,[left+'=+'+mag,left+'=-'+mag]);
  }
  function product(pair) {
    const [[m,p],[u,t]] = pair;
    const same = m*t === u*p;
    const lines = pair.slice(0,same?1:2).map(([k,n]) => lin(k,n)+'=0');
    return split(pair.map(f => '{'+part(f)+'}').join('')+'=0',lines);
  }

  // Group substitutions as TeX atoms. This keeps native operator spacing while
  // allowing each coefficient to retain its color in the rendered MathJax SVG.
  function formula({a,b,c}, even) {
    const B = even ? b/2 : b;
    const D = B*B - (even?1:4)*a*c;
    const label = even ? '\\frac{D}{4}' : 'D';
    const sub = n => '{('+n+')}';
    const inside = label+'='+sub(B)+'^2-'+(even?'':'4')+sub(a)+sub(c)+'='+D;
    const numerator = '-'+sub(B)+(D===0?'':'\\pm\\sqrt{'+D+'}');
    const answer = D<0
      ? T(label+' < 0') + tag('実数解なし')
      : T('x=\\dfrac{'+numerator+'}{'+(even?'':'2')+sub(a)+'}')+(D===0?tag('重解'):'');
    const coeff = [ 'a='+a, (even?"b'=\\frac{"+b+'}{2}=':'b=')+B, 'c='+c ];
    return `<div class="qb-work qb-formula">
      <div class="qb-coeff">${coeff.map(tex=>'<span>'+T(tex)+'</span>').join('')}</div>
      <div class="qb-inner">${T(inside)}</div>
      <div class="qb-sub">${answer}</div>
    </div>`;
  }
  function render(Q) {
    if (Q?.kind !== 'roots' || !Q.extra) return '';
    const {stage,extra} = Q;
    if ([1,2].includes(stage) || (stage === 7 && extra.form === 4)) return square(extra);
    if ([5,6].includes(stage) || (stage === 7 && [5,6].includes(extra.form))) return formula(extra,stage===6);
    const pair = factors(Q);
    return pair.length ? product(pair) : '';
  }
  window.QuadBranches = {render,factors};
})();
