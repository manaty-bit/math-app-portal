'use strict';
(()=>{
 const key='manaty-function-combo-view-v1';
 let pref={};
 if(!fcTeaching)try{pref=JSON.parse(localStorage.getItem(key))||{}}catch{}
 const table=new Map(`通常版|Standard|标准练习
サクサク版|Quick|快速练习
三角関数|Trig|三角函数
指数関数|Exp|指数函数
対数関数|Log|对数函数
出題範囲|Topics|出题范围
UNIT / 出題単元|Units|单元
出題中|Selected|已选
問題数|Questions|题数
時間制限なし・重複なし|No timer or repeats|不限时，不重复
連続正解|Streak|连续答对
最高記録|Best|最高纪录
正答率|Accuracy|正确率
演習問題数|Answered|答题数
解答を見る|Show answer|查看答案
スキップ|Skip|跳过
ヒント|Hint|提示
リセット|Reset|重置
誤答の復習|Review mistakes|错题回顾
次の問題へ|Next|下一题
公式・使い方|Formulas & help|公式与说明
利用条件・記録|Terms & records|使用条款与记录
1〜4：解答　Enter：次の問題|1–4 to answer · Enter for next|1–4 选择答案，回车进入下一题
学習を終える|Finish|结束练习
先生モード|Teaching mode|教师模式
最初から|Restart|重新开始
授業を終了|End lesson|结束授课
このタブだけの一時記録です。通常の成績には反映されず、認定書も発行されません。|This tab is temporary. Personal scores are unchanged and no certificates are issued.|此标签页只保留临时记录，不影响个人成绩，不签发证书。
先生モードでは認定を行いません。|Certificates are disabled during lessons.|教师模式不签发证书。
先生モードの学習記録|Lesson records|授课记录
このタブの成績は一時的な記録です。通常の記録は読み込まず、認定書も発行しません。再読み込みや授業終了で消えます。|Lesson scores disappear on reload or exit. Personal records are not read and certificates are disabled.|刷新或结束授课后临时成绩消失。不读取个人记录，不签发证书。
この授業の記録をリセットして最初から始めますか？|Restart and clear this lesson only?|清空本次授课记录并重新开始吗？
出題範囲・モードを変えると、今回のコンボはリセットされます。最高記録は残ります。|Changing topics or mode resets your streak. Your best is kept. Continue?|更改范围或模式会重置连击，最高纪录保留。继续吗？
このブラウザの最高記録と達成記録を削除しますか？ 保存済みのPNGは消えません。|Delete best scores and achievements in this browser? Saved PNGs will remain.|删除此浏览器的最高纪录和认证记录吗？已保存的 PNG 不受影响。
条件を確認|Check the domain|确认条件
正解！|Correct!|正确！
（再挑戦）| (retry)|（重试）
（ヒント使用）| (with hint)|（使用提示）
詳しい解説を見る|Show full solution|查看详细解答
詳しい解説|Full solution|详细解答
解答・解説|Worked solution|答案与解析
スキップしました。|Skipped.|已跳过。
スキップしました|Skipped|已跳过
次の問題へ進めます。|Continue to the next question.|可以进入下一题。
不正解 · コンボリセット|Incorrect · Streak reset|回答错误，连击重置
もう一度選ぶか、解答・解説を確認できます。|Try again or view the solution.|请重试或查看解析。
コンボは維持されます。|Your streak is safe.|保留当前连击。
解答を選択|Choose an answer|选择答案
解き方を考え、選択肢から解答してください。|Choose a method, then select your answer.|先想好解法，再选择答案。
解なし|No solution|无解
すべての実数|All real numbers|所有实数
出題範囲を選択|Select topics|选择范围
どのステージまで出題する？|Which topics should be included?|练习到哪个阶段？
今回の試験範囲|Test topics|本次考试范围
対数の値・性質のみ|Log values and properties|仅对数值与性质
公式確認のみ|Formulas only|仅公式
全範囲|All topics|全部范围
すべて解除|Clear all|全部取消
個別に選ぶ|Select individually|单独选择
この範囲で演習|Start practice|开始练习
三角関数＋累乗根・指数関数＋対数の定義・性質（対数方程式・不等式は除く）。サクサク版は教科書型の基本・標準問題を解法別に出題。3倍角・証明なし。|Trigonometry, roots, exponentials and log basics. Excludes log equations and inequalities. Quick mode groups textbook problems by method, excluding triple angles and proofs.|三角函数、根式、指数函数与对数的定义和性质。不含对数方程与不等式。快速练习按解法出题，不含三倍角和证明。
三角関数の値・相互関係・方程式|Trig values, identities and equations|三角函数值、关系与方程
加法定理・角の変換|Angle sums and differences|和差角公式
2倍角|Double angles|二倍角
3倍角|Triple angles|三倍角
半角公式|Half-angle formulas|半角公式
三角関数の合成|Combining sine and cosine|辅助角公式
2次式への置き換え|Substitution into a quadratic|换元化为二次式
底をそろえる|Common bases|统一底数
指数の性質・分数指数|Exponent rules and rational powers|指数性质与分数指数
底が1未満の不等式|Inequalities with bases below one|底数小于1的不等式
対数を使う方程式・不等式|Solving with logarithms|用对数解方程与不等式
置き換え・2次式|Quadratic substitution|换元与二次式
真数条件・基本|Log domains and basics|真数条件与基础
積・商・累乗の性質|Product, quotient and power rules|积、商与幂的性质
底の変換|Change of base|换底公式
累乗根の計算|Evaluating roots|根式计算
指数法則・分数指数の計算|Calculating rational powers|指数运算与分数指数
対数の定義・値|Definition and values of logs|对数定义与求值
対数の性質・底の変換|Log rules and change of base|对数性质与换底
性質を組み合わせる値の計算|Combining log rules|综合运用对数性质
公式確認|Formula recall|公式复习
度数法・弧度法|Degrees and radians|角度与弧度
次の方程式を解け。|Solve the equation.|解下列方程。
次の不等式を解け。|Solve the inequality.|解下列不等式。
真数条件を求めよ。|Find the domain of the logarithm.|求真数的取值条件。
次の式の値を求めよ。|Evaluate the expression.|求下式的值。
次の式を1つの対数で表せ。|Write as a single logarithm.|化为一个对数。
三角関数の合成をせよ。|Combine into one sinusoid.|合成为一个正弦型函数。
最大値と最小値を求めよ。|Find the maximum and minimum.|求最大值和最小值。
空欄に入る正しい式を選べ。|Choose the missing expression.|选择填入空格的正确表达式。
次の角を弧度法で表せ。|Convert to radians.|化为弧度。
次の角を度数法で表せ。|Convert to degrees.|化为角度。
弧の長さを求めよ。|Find the arc length.|求弧长。
おうぎ形の面積を求めよ。|Find the sector area.|求扇形面积。
動径が同じ位置にある最小の正の角を求めよ。|Find the smallest positive coterminal angle.|求最小正终边相同角。
小さい順に不等号で表せ。|Order from least to greatest using inequality signs.|用不等号按从小到大的顺序排列。
次の式を簡単にせよ。|Simplify the expression.|化简下式。
加法定理を用いて、次の式の値を求めよ。|Evaluate using angle addition.|用和差角公式求值。
角の和・差を整理して求めよ。|Simplify the sum or difference of angles.|整理角的和差。
加法定理を用いて式を変形せよ。|Apply the angle addition identities.|用和差角公式变形。
三角関数の角を一つの文字に置き換えて考えよ。|Substitute a variable for the angle.|用一个变量替换角。
三角関数の相互関係を用いて求めよ。|Use trigonometric identities.|利用三角恒等式。
2倍角の公式を用いよ。|Use double-angle formulas.|用二倍角公式。
3倍角の式に着目せよ。|Look for a triple angle.|注意三倍角。
半角の公式を用いよ。|Use half-angle formulas.|用半角公式。
三角関数の合成を用いよ。|Combine sine and cosine.|用辅助角公式。
sin θ または cos θ を一つの文字に置き換えて考えよ。|Substitute a variable for sin θ or cos θ.|用变量替换 sin θ 或 cos θ。
を一つの文字に置き換えて考えよ。|→ substitute a variable.|可用一个变量替换。
両辺の底をそろえて解け。|Rewrite both sides with the same base.|统一两边的底数。
指数法則を用いて式を変形せよ。|Apply exponent rules.|用指数法则变形。
底が1より小さいことに注意して解け。|Remember that the base is below 1.|注意底数小于1。
対数の定義を用いて解け。|Use the definition of a logarithm.|用对数定义求解。
真数条件を確認して解け。|Check that each log argument is positive.|确认真数为正。
対数の性質を用いて式を変形せよ。|Apply log rules.|利用对数性质变形。
真数条件と底が1より小さいことに注意せよ。|Check positive arguments and a base below 1.|注意真数为正且底数小于1。
底の変換公式を用いて解け。|Use change of base.|用换底公式。
累乗根と分数指数の関係を利用して求めよ。|Rewrite roots as rational powers.|利用根式与分数指数的关系。
指数法則を用いて求めよ。|Use exponent rules.|用指数法则求值。
対数の定義を用いて求めよ。|Use the definition of a logarithm.|用对数定义求值。
対数の積・商の性質を用いよ。|Apply the log product and quotient rules.|用对数的积商法则。
底の変換公式や対数の性質を用いよ。|Use change of base or log rules.|用换底公式或对数性质。
対数の性質を用いて求めよ。|Use log rules.|利用对数性质求值。
定義域に入る角をすべて求める。境界を含むかどうかも確認しよう。|Find all angles in the domain. Check the endpoints.|求定义域内的所有角，注意端点。
加法定理で角を1つにまとめる。角を置き換えたときの範囲に注意しよう。|Use angle addition and track the transformed interval.|用和差角公式合并，注意新角的范围。
2倍角の公式を利用し、2θ の範囲を考えてから θ に戻そう。|Find the interval for 2θ before solving for θ.|先确定2θ的范围，再求θ。
3倍角の公式を利用する。3θ の範囲は θ の範囲の3倍になる。|Use the triple-angle identity. Scale the interval by 3.|用三倍角公式，区间也要乘3。
半角公式を利用する。θ/2 の範囲や平方根の符号に注意しよう。|Check the range of θ/2 and choose the correct sign.|注意半角范围与平方根的符号。
合成するときは sin と cos の係数の対応、および位相の符号に注意する。|Match sine and cosine coefficients and check the phase sign.|核对正弦、余弦的系数及相位符号。
置き換えた値は −1 以上 1 以下。元の角の範囲で解をすべて求める。|The substituted value lies between −1 and 1. Recover all original angles.|换元后的值在−1与1之间，求出原范围内的所有角。
底をそろえる。底が1より大きいとき、不等号の向きは変わらない。|Use a common base. Above 1 the inequality keeps its direction.|统一底数，底数大于1时不等号方向不变。
0 < 底 < 1 のとき、指数・真数の大小関係は逆になる。等号はそのまま。|For a base between 0 and 1, reverse inequalities but preserve equality.|底数在0与1之间时不等号反向，等号不变。
積・商・累乗の指数法則を使い、分数指数も指数の値として扱う。|Apply exponent rules to products, quotients and rational powers.|应用积、商、幂的指数法则，注意分数指数。
底をそろえられないときは対数をとる。底が1未満の不等式は向きに注意。|Take logs if needed. Check the inequality direction when the base is below 1.|无法统一底数时取对数，底数小于1时注意不等号方向。
t = aˣ と置くと t > 0。2次式を解いたあと必ず x に戻す。|Set t = aˣ > 0. Solve the quadratic and substitute back for x.|设 t = aˣ > 0，解二次方程后再求 x。
すべての真数が正であることが必要。真数が0の境界は含まない。|Every log argument must be positive. Exclude zero.|所有真数都必须大于0。
対数の定義と単調性を使う。元の真数条件を必ず確認する。|Use the definition and monotonicity of logs. Recheck the domain.|用对数定义和单调性，检验真数条件。
対数の和は真数の積、差は真数の商、係数は真数の指数になる。元の真数条件を先に確認。|Check the domain first. Combine logs using product, quotient and power rules.|先检查真数条件，再应用积、商、幂的对数法则。
底の変換公式を使う。分母の対数は0ではない。|Use change of base. The denominator cannot be zero.|用换底公式，分母不能为0。
t = logₐ x とおく。t の解を求めた後に x に戻し、真数条件を確認する。|Let t = logₐ x. Solve for t, recover x and check the domain.|设 t = logₐ x，求出 t 后再求 x，检验真数条件。
指数の部分を一つの文字に置き換えて考えよ。|Substitute for the exponential term.|对指数项换元。
対数の部分を一つの文字に置き換えて考えよ。|Substitute for the logarithmic term.|对对数项换元。
正解|Correct|正确
あなたの解答|Your answer|你的答案
正しい解答|Correct answer|正确答案
1　考え方・使う公式|1  Method and formula|1  思路与公式
2　途中式・解き方|2  Steps|2  解题步骤
3　次に気をつけること|3  What to check|3  注意事项
学習結果を見る|View results|查看成绩
学習結果|Results|学习结果
演習終了|Practice complete|练习结束
今回の練習を振り返ろう|Review this session|回顾本次练习
「学習結果を見る」から成績を確認できます。|Select View results to see your scores.|选择查看成绩。
もう一度演習する|Practice again|再次练习
自力正解数|Unaided correct|独立答对
ヒント利用正解数|Correct with hints|提示后答对
再挑戦正解数|Correct on retry|重试答对
不正解経験のある問題数|Questions with errors|答错过的题数
解答閲覧数|Answers revealed|查看答案数
スキップ数|Skipped|跳过题数
未完了問題数|Unfinished|未完成
最終正答率|Final accuracy|最终正确率
自力正答率|Unaided accuracy|独立正确率
最高コンボ|Best streak|最高连击
演習時間|Practice time|练习时间
演習時間は演習画面の表示時間です。|Time counts only while practice is visible.|仅计算练习页面可见的时间。
最初の10問が終了していないため認定対象外です。認定に挑戦するには、10問以上ある範囲で演習してください。|Finish the first 10 questions to qualify. Choose a range with at least 10 questions.|请选至少10题的范围，完成前10题才能获得认证。
金・銀の認定条件|Gold and silver criteria|金银认证条件
選択範囲から出た最初の10問のみを評価します。FAQや認定条件の確認は金の判定に影響しません。|Only the first 10 questions count. Reading the FAQ or criteria does not affect gold eligibility.|仅评估前10题。查看常见问题或认证条件不影响金奖。
選択範囲の最初の10問が対象です。金：ヒント・公式一覧・誤答の復習を使わず、全問を初回自力正解。銀：ヒントや再挑戦を使っても、最終的に全問正解。どちらも解答閲覧・スキップなし。制限時間なし。|First 10 questions. Gold requires all correct on the first try without hints, formulas or mistake review. Silver allows hints and retries. No reveals or skips. No time limit.|以所选范围前10题为准。金奖要求全部首次独立答对，不使用提示、公式表或错题回顾。银奖允许提示和重试，最终须全部答对。均不得查看答案或跳过，不限时。
同じ範囲で認定に再挑戦|Retry the same topics|重新挑战相同范围
認定書を発行|Create certificate|生成证书
課題達成認定書|Certificate of achievement|学习达成证书
閉じる|Close|关闭
認定範囲を確認|Certificate scope|认证范围
選択した全ステージの習得を示すものではありません。|This does not certify mastery of every selected topic.|不代表已掌握全部所选内容。
認定書に表示する氏名（この画面内のみ）|Name for the image only|证书姓名（仅限本页面）
プレビューを作る|Preview|预览
PNGを保存|Save PNG|保存 PNG
画像を準備しています…|Preparing image…|正在生成图片…
PNGを保存できます。保存が難しい場合は、画像を長押しして保存してください。|Save the PNG or press and hold the image.|保存 PNG 或长按图片保存。
金認定を達成しました|Gold earned|获得金奖
銀認定を達成しました|Silver earned|获得银奖
金認定|Gold|金奖
銀認定|Silver|银奖
選択した範囲|Selected topics|所选范围
最初の10問に出題された範囲|First 10 questions|前10题范围
旧記録のため未記録|Not recorded|旧记录无此信息
達成済みの認定書|Certificates earned|已获证书
保存された達成記録はありません。|No certificates saved.|暂无证书。
利用条件・学習記録|Terms and records|使用条款与记录
最高記録・達成記録を削除|Delete best scores and awards|删除最高纪录与认证记录
氏名は認定書の画像にのみ記載し、アプリは保存・送信しません。達成記録はブラウザ内に最大20件保存します。照合コードは同一達成の使い回しを見つける手がかりで、本人確認や改ざん防止の署名ではありません。|Names appear only on the certificate image and are never stored or sent by the app. This browser keeps up to 20 records. Codes help detect reused records but cannot verify identity or prevent tampering.|姓名仅用于证书图片，应用不会保存或发送。浏览器最多保存20条记录。核对码可帮助发现重复记录，不能验证身份或防止篡改。
時間制限なし。初回自力正解でコンボ＋1、誤答で0。ヒント、解答閲覧、再挑戦正解では加算しません。|No time limit. An unaided first try adds one to your streak. A mistake resets it. Hints, reveals and retries add nothing. |不限时。首次独立答对连击加1，答错归零。提示、查看答案和重试不增加连击。
範囲・モード別に最高コンボを保存します。|Best streaks are saved by topics and mode.|按范围和模式保存最高连击。
授業中の最高コンボはこのタブだけに表示します。|Lesson streaks stay in this tab.|授课纪录仅在本标签页显示。`.split('\n').map(line=>{const row=line.split('|');return [row[0],row]}));
 const pattern=new RegExp([...table.keys()].sort((a,b)=>b.length-a.length).map(k=>k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|'),'g');
 const bar=document.createElement('div');
 bar.id='fcView';
 bar.innerHTML='<select id="fcLanguage" aria-label="言語 / Language / 语言"><option value="ja">日本語</option><option value="en">English</option><option value="zh">简体中文</option></select><button id="fcLight"></button><button id="fcDark"></button>';
 $('fcLesson').prepend(bar);
 const lang=$('fcLanguage'),html=document.documentElement;
 lang.value=['en','zh'].includes(pref.lang)?pref.lang:'ja';
 let dark=pref.dark===true;
 const source=new WeakMap();
 function translate(s){
  const i=lang.selectedIndex;
  if(!i)return s;
  const en=i===1;
  return s.replace(/(\d+) ステージ/g,en?'$1 stages':'$1个阶段')
   .replace(/([\d,]+) 問/g,en?'$1 questions':'$1题')
   .replace(/(\d+)分([\d.]+)秒/g,en?'$1 min $2 s':'$1分$2秒')
   .replace(/ほか (\d+) ステージ/g,en?'and $1 more':'另有$1个阶段')
   .replace(pattern,k=>table.get(k)[i]);
 }
 window.fcText=translate;
 function visit(n){
  if(!n.parentElement||n.parentElement.closest('script,style,svg,#fcView,input,textarea'))return;
  const raw=source.get(n)??n.data;
  if(!/[ぁ-龥]/.test(raw))return;
  source.set(n,raw);
  const out=translate(raw);
  if(out!==n.data)n.data=out;
 }
 function walk(el){
  if(el.nodeType===3)return visit(el);
  if(el.nodeType!==1)return;
  const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);while(w.nextNode())visit(w.currentNode)
 }
 function paint(){
  const i=lang.selectedIndex;
  html.lang=['ja','en','zh-CN'][i];html.dataset.tone=dark?'dark':'light';
  $('fcLight').textContent=['ライト','Light','浅色'][i];$('fcDark').textContent=['ダーク','Dark','深色'][i];
  $('fcLight').setAttribute('aria-pressed',!dark);$('fcDark').setAttribute('aria-pressed',dark);
  $('fcLesson').setAttribute('aria-label',['表示と授業','Display and teaching','显示与授课'][i]);
  $('close').setAttribute('aria-label',translate('閉じる'));
  $('certificatePreview').alt=translate('課題達成認定書');
  walk(document.body);fitMath();
 }
 function save(){paint();if(!fcTeaching)try{localStorage.setItem(key,JSON.stringify({lang:lang.value,dark}))}catch{}}
 lang.onchange=save;$('fcLight').onclick=()=>{dark=false;save()};$('fcDark').onclick=()=>{dark=true;save()};
 paint();
 new MutationObserver(entries=>{for(const e of entries)for(const n of e.addedNodes)walk(n)}).observe(document.body,{childList:true,subtree:true});
})();