// 既存の数学Ⅲ・微分8分野から選んだ練習問題。番号は学習用で頻度順位ではない。
// refs は分野に紐付いた資料。各設問の過去問出典や出題回数を表さない。
const diffExams = (() => {
  const T = String.raw;
  const quotient = T`\left(\frac{u}{v}\right)'=\frac{u'v-uv'}{v^2}`;
  const chain = T`(f(u))'=f'(u)u'`;
  const exponential = T`(u e^v)'=(u'+uv')e^v`;
  const log = T`(\log u)'=\frac{u'}{u}`;
  const logPower = T`y=u^v,\quad\log y=v\log u`;
  const param = T`\frac{dy}{dx}=\frac{dy/dt}{dx/dt}`;
  const implicit = T`(y^2)'=2yy',\quad (xy)'=y+xy'`;
  const second = T`y'=\frac{u}{v},\quad y''=\frac{u'v-uv'}{v^2}`;
  const ftc = T`\left(\int_a^{u(x)} f(t)\,dt\right)'=f(u(x))u'(x)`;
  const select = (key, name, rule, hint, wrong) => {
    const g = groups[Number(key.split('.')[0])];
    const r = g.items.find(item => item.key === key);
    return { ...r, name, rule, hint, wrong, alt: r.alt.slice(), refs: g.refs.slice() };
  };
  return [
    select('0.0', '対数を含む商', quotient, '分子を微分して分母を掛けた項から、分母を微分して分子を掛けた項を引こう。', [
      T`\frac{1+\log x}{x^2}`, T`\frac{\log x-1}{x^2}`, T`\frac{1-\log x}{x}`
    ]),
    select('0.2', '真数が1次式の商', quotient, '対数の部分を微分するときは、真数の傾きも掛けよう。', [
      T`\frac{x-(3x-1)\log(3x-1)}{x^2(3x-1)}`, T`\frac{3x+(3x-1)\log(3x-1)}{x^2(3x-1)}`, T`\frac{1-\log(3x-1)}{x^2}`
    ]),
    select('0.4', '対数の2乗を含む商', quotient, '分子の二乗を微分したら、対数を微分した式を掛けよう。', [
      T`\frac{\log x(2+\log x)}{x^2}`, T`\frac{2-\log x}{x^2}`, T`\frac{\log x(1-\log x)}{x^2}`
    ]),
    select('1.0', '1次式と正弦', chain, '角をひとまとまりと見て、角の傾きを掛けよう。', [
      T`\cos(3x-2)`, T`-3\cos(3x-2)`, T`3\sin(3x-2)`
    ]),
    select('1.1', '負の傾きと指数関数', chain, '指数の変化率に注目。符号も確認しよう。', [
      T`4e^{1-4x}`, T`e^{1-4x}`, T`-4e^{-4x}`
    ]),
    select('1.2', '1次式の平方根', T`(\sqrt{u})'=\frac{u'}{2\sqrt{u}}`, '根号の中身を微分した式は分子に置こう。', [
      T`\frac{1}{2\sqrt{5x+1}}`, T`\frac{5}{\sqrt{5x+1}}`, T`\frac{5}{2(5x+1)}`
    ]),
    select('1.3', '余弦の2乗', chain, '二乗、余弦、角の順に微分しよう。', [
      T`4\cos(2x+1)\sin(2x+1)`, T`-2\cos(2x+1)\sin(2x+1)`, T`-4\sin(2x+1)`
    ]),
    select('1.4', '余弦の対数', log, '真数を微分するときは、余弦の符号と角の傾きに注意。', [
      T`3\tan(3x-1)`, T`-\tan(3x-1)`, T`-\frac{3\cos(3x-1)}{\sin(3x-1)}`
    ]),
    select('1.5', '指数関数を含む根号', T`(\sqrt{u})'=\frac{u'}{2\sqrt{u}}`, '平方根の微分と指数関数の微分を別々に考えよう。', [
      T`\frac{e^{-2x}}{\sqrt{1+e^{-2x}}}`, T`-\frac{2e^{-2x}}{\sqrt{1+e^{-2x}}}`, T`-\frac{1}{\sqrt{1+e^{-2x}}}`
    ]),
    select('2.1', '多項式と指数関数', exponential, '積の一方だけを微分した項を二つ作ろう。', [
      T`x(2+x)e^{-x}`, T`2xe^{-x}`, T`(2-x)e^{-x}`
    ]),
    select('2.3', '正弦と指数関数', exponential, '指数の傾きがどちらの項に掛かるかを確認しよう。', [
      T`e^{2x}(\sin x+2\cos x)`, T`e^{2x}(2\sin x-\cos x)`, T`e^{2x}(\sin x+\cos x)`
    ]),
    select('2.4', '指数が2次式の積', exponential, '指数の中の二次式を微分してから、指数関数を共通因数としてくくろう。', [
      T`(1+4x^2)e^{-2x^2}`, T`(1-4x)e^{-2x^2}`, T`-4x^2e^{-2x^2}`
    ]),
    select('3.0', '真数が2次式の対数', log, '対数の真数を微分した式を分子に置こう。', [
      T`\frac{1}{1+x^2}`, T`\frac{x}{1+x^2}`, T`\frac{2x}{(1+x^2)^2}`
    ]),
    select('3.2', '分母が平方根の商', quotient, '分母の平方根も微分し、分子を通分して整理しよう。', [
      T`\frac{1}{(4+x^2)\sqrt{4+x^2}}`, T`\frac{4}{4+x^2}`, T`\frac{4+2x^2}{(4+x^2)\sqrt{4+x^2}}`
    ]),
    select('3.3', '根号を含む和の対数', log, '真数の導関数を通分して、元の真数と同じ因数を探そう。', [
      T`\frac{x}{\sqrt{x^2+4}}`, T`\frac{1}{x+\sqrt{x^2+4}}`, T`\frac{1}{x^2+4}`
    ]),
    select('3.4', '分数の対数', T`\log\frac{u}{v}=\log u-\log v\quad(u,v>0)`, '対数の差に分けてみよう。後ろの真数は傾きが負の一次式。', [
      T`\frac{2x}{1-x^2}`, T`\frac{2}{1+x^2}`, T`-\frac{2x}{1-x^2}`
    ]),
    select('4.0', '底と指数が等しいべき', logPower, '両辺の自然対数を取って積を作ろう。最後に元の関数を掛ける。', [
      T`x^x\log x`, T`1+\log x`, T`x^{x-1}(1+\log x)`
    ]),
    select('4.2', '底が1次式のべき', logPower, '指数と底の対数の積を微分しよう。', [
      T`(x+1)^x\log(x+1)`, T`(x+1)^x(\log(x+1)+1)`, T`(x+1)^x(\log(x+1)+\frac{1}{x+1})`
    ]),
    select('4.5', '底が正弦のべき', logPower, '底が正の範囲で対数を取り、正弦の微分も忘れずに。', [
      T`(\sin x)^x\log(\sin x)`, T`(\sin x)^x(\log(\sin x)+x\cos x)`, T`(\sin x)^x(\log(\sin x)+x\tan x)`
    ]),
    select('5.0', '媒介変数と単項式', param, 'それぞれを媒介変数で微分してから、割る順序を確認しよう。', [
      T`\frac{2}{3t}`, T`\frac{3t^2}{2}`, T`\frac{t}{2}`
    ]),
    select('5.1', '媒介変数と楕円', param, '横座標を微分すると負号が付く。', [
      T`\frac{2\cos t}{\sin t}`, T`-\frac{\cos t}{2\sin t}`, T`-2\tan t`
    ]),
    select('5.3', '媒介変数と三角関数の差', param, '横座標に含まれる一次式の微分と、縦座標の定数の微分を区別しよう。', [
      T`-\frac{\sin t}{1-\cos t}`, T`\frac{\sin t}{1+\cos t}`, T`\frac{\cos t}{1-\cos t}`
    ]),
    select('5.4', '媒介変数と指数関数の積', param, '両方の座標で積の微分を使い、指数関数を約分しよう。', [
      T`\frac{\cos t-\sin t}{\sin t+\cos t}`, T`\frac{\sin t+\cos t}{\sin t-\cos t}`, T`\frac{\cos t}{\sin t}`
    ]),
    select('6.0', '円の陰関数微分', implicit, '縦座標は横座標の関数として微分しよう。', [
      T`\frac{x}{y}`, T`-\frac{y}{x}`, T`-\frac{x}{2y}`
    ]),
    select('6.2', '積を含む陰関数', implicit, '積を微分したら、求めたい導関数を含む項を一方に集めよう。', [
      T`\frac{2x+y}{x+2y}`, T`-\frac{2x}{x+2y}`, T`-\frac{2x+y}{2y}`
    ]),
    select('6.3', '両辺に変数を含む陰関数', T`(y^3)'=3y^2y',\quad(xy)'=y+xy'`, '右辺は積として微分してから、両辺を同じ数で割って整理しよう。', [
      T`\frac{x^2-y}{y^2-x}`, T`\frac{y-x^2}{y^2+x}`, T`-\frac{x^2}{y^2-x}`
    ]),
    select('6.4', '円の第2次導関数', second, '一度微分して求めた導関数を、商の微分でさらに微分しよう。最後に円の式を使える。', [
      T`\frac{4}{y^3}`, T`-\frac{1}{y}`, T`-\frac{4}{y^2}`
    ]),
    select('6.5', '双曲線の第2次導関数', second, '一度微分した式をもう一度微分し、双曲線の式で分子を整理しよう。', [
      T`\frac{1}{4y^3}`, T`-\frac{1}{y^3}`, T`\frac{1}{4y}`
    ]),
    select('7.2', '上端が1次式の定積分', ftc, '上端を代入したあと、その上端の導関数も掛けよう。', [
      T`\sin(4x^2)`, T`2\sin(2x^2)`, T`2\cos(4x^2)`
    ]),
    select('7.4', '両端が変数の定積分', ftc, '定数を起点とする二つの積分の差に分けよう。下端から生じる項の符号に注意。', [
      T`\frac{1}{1+x^4}-\frac{1}{1+x^2}`, T`\frac{2x}{1+x^4}+\frac{1}{1+x^2}`, T`\frac{2x}{1+x^4}`
    ])
  ];
})();

