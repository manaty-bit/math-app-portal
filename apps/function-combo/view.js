'use strict';
(()=>{
 const key='manaty-function-combo-view-v1';
 let pref={};
 if(!fcTeaching)try{pref=JSON.parse(localStorage.getItem(key))||{}}catch{}
 const table=new Map(`この分野だけ|Only this topic|只选本单元
通常版|Standard|标准练习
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
このタブだけの一時記録です。通常の成績には反映されず、認定証も発行されません。|This tab is temporary. Personal scores are unchanged and no certificates are issued.|此标签页只保留临时记录，不影响个人成绩，不签发证书。
先生モードでは認定を行いません。|Certificates are disabled during lessons.|教师模式不签发证书。
先生モードの学習記録|Lesson records|授课记录
このタブの成績は一時的な記録です。通常の記録は読み込まず、認定証も発行しません。再読み込みや授業終了で消えます。|Lesson scores disappear on reload or exit. Personal records are not read and certificates are disabled.|刷新或结束授课后临时成绩消失。不读取个人记录，不签发证书。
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
認定証を発行|Create certificate|生成证书
認定証|Certificate of Achievement|成就证书
閉じる|Close|关闭
認定範囲を確認|Certificate scope|认证范围
選択した全ステージの習得を示すものではありません。|This does not certify mastery of every selected topic.|不代表已掌握全部所选内容。
認定証に表示する氏名（この画面内のみ）|Name for the image only|证书姓名（仅限本页面）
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
達成済みの認定証|Certificates earned|已获证书
保存された達成記録はありません。|No certificates saved.|暂无证书。
利用条件・学習記録|Terms and records|使用条款与记录
最高記録・達成記録を削除|Delete best scores and awards|删除最高纪录与认证记录
氏名は認定証の画像にのみ記載し、アプリは保存・送信しません。達成記録はブラウザ内に最大20件保存します。照合コードは同一達成の使い回しを見つける手がかりで、本人確認や改ざん防止の署名ではありません。|Names appear only on the certificate image and are never stored or sent by the app. This browser keeps up to 20 records. Codes help detect reused records but cannot verify identity or prevent tampering.|姓名仅用于证书图片，应用不会保存或发送。浏览器最多保存20条记录。核对码可帮助发现重复记录，不能验证身份或防止篡改。
時間制限なし。初回自力正解でコンボ＋1、誤答で0。ヒント、解答閲覧、再挑戦正解では加算しません。|No time limit. An unaided first try adds one to your streak. A mistake resets it. Hints, reveals and retries add nothing. |不限时。首次独立答对连击加1，答错归零。提示、查看答案和重试不增加连击。
範囲・モード別に最高コンボを保存します。|Best streaks are saved by topics and mode.|按范围和模式保存最高连击。
授業中の最高コンボはこのタブだけに表示します。|Lesson streaks stay in this tab.|授课纪录仅在本标签页显示。
動径の位置と符号を確認する。|Check the terminal side and signs.|确认终边位置和符号。
sin の符号は y、cos の符号は x、tan の符号は y/x で決まる。|The signs of sin, cos and tan follow y, x and y/x.|sin、cos、tan 的符号分别由 y、x、y/x 决定。
相互関係から絶対値を求め、象限から符号を決める。|Find the magnitude from identities and the sign from the quadrant.|由恒等式求绝对值，由象限定符号。
2乗の値を求め、象限から符号を決める。|Find the square, then use the quadrant to choose the sign.|先求平方值，再由象限定符号。
sin²θ + cos²θ = 1 を用いる。|Use sin²θ + cos²θ = 1.|利用 sin²θ + cos²θ = 1。
加法定理を利用し、既知の角の和や差に分ける。角の符号にも注意する。|Split the angle into a sum or difference of familiar angles. Check signs.|拆成熟悉角的和或差，注意符号。
不足する三角関数の値を象限から求め、加法定理に代入する。|Use the quadrant to find missing values before applying angle addition.|根据象限补齐三角函数值，再用和差角公式。
分子と分母の符号が反対になる。|The numerator and denominator use opposite signs.|分子和分母的运算符号相反。
2倍角の公式に既知の値を代入する。|Insert known values into the double-angle formula.|把已知值代入二倍角公式。
角の2倍の cos の値を使い、元の角の象限から符号を決める。|Use the cosine of twice the angle. Choose the sign from the original quadrant.|利用二倍角的余弦值，按原角的象限定符号。
偶数乗根の根号は非負の値を表す。奇数乗根では負の数も扱える。根指数と指数を対応させよう。|Even roots are nonnegative. Odd roots can take negative radicands. Match indices and powers.|偶次算术根非负，奇次根允许负被开方数。注意根指数与幂的对应。
底をそろえて指数法則を使う。負の指数は逆数、分数指数は累乗根を表す（底は正）。|Use a common positive base. Negative powers give reciprocals and fractional powers give roots.|统一正底数。负指数表示倒数，分数指数与根式对应。
対数の値は、底を何乗すると真数になるかを表す。真数は正、底は正かつ1以外。|A log is the exponent that produces its argument. Use a positive argument and a positive base other than 1.|对数表示底数的幂等于真数时的指数。真数为正，底数为正且不等于1。
同じ底の対数の和は真数の積、差は商、係数は指数。底の変換では分母の対数を忘れない。|Sums give products, differences give quotients and coefficients give powers. Keep the denominator when changing base.|同底对数和化积、差化商、系数化指数。换底别漏分母。
底が違う場合は底の変換公式でそろえてから計算する。|Change to a common base first.|先用换底公式统一底数。
対数の差は真数の商に直す。真数の引き算ではない。|Subtract logs by dividing their arguments, not subtracting them.|对数相减时真数相除，不能相减。
対数の前の係数は真数の指数に直す。積・商の性質と組み合わせよう。|Turn the coefficient into a power of the argument, then use product or quotient rules.|把系数移到真数的指数，再用积商法则。
それぞれの対数の値を先に求める必要はない。同じ底の対数の和は真数の積に直してから計算する。|Combine same-base logs by multiplying the arguments before evaluating.|先把同底对数的和化为真数乘积的对数，无须分别求值。
sin の加法定理は sinα cosβ と cosα sinβ を組み合わせ、角の符号と同じ符号を使う。|Combine sinα cosβ and cosα sinβ with the same sign as the angle operation.|将 sinα cosβ 与 cosα sinβ 按角的和差同号组合。
cos の加法定理は cos 同士と sin 同士の積。角の符号と反対の符号を使う。|Combine the cosine product and sine product with the opposite sign.|余弦乘积与正弦乘积之间用与角的和差相反的符号。
tan の加法定理は分子と分母で符号が反対になる。|In the tangent formula, use opposite signs above and below the fraction bar.|正切和差公式中分子与分母的运算符号相反。
単位円の x²+y²=1 から得られる相互関係。|Use x² + y² = 1 on the unit circle.|利用单位圆方程 x² + y² = 1。
tan は sin を cos で割ったもの。|Divide sine by cosine to get tangent.|正切等于正弦除以余弦。
sin²θ+cos²θ=1 の両辺を cos²θ で割る。|Divide sin²θ + cos²θ = 1 by cos²θ.|等式 sin²θ + cos²θ = 1 两边同除以 cos²θ。
sin の加法定理で α=β=θ とおくと同じ項が2つになる。|Set α = β in the sine addition formula.|在正弦和角公式中令 α = β。
cos の加法定理で α=β=θ とおく。|Set α = β in the cosine addition formula.|在余弦和角公式中令 α = β。
cos²θ−sin²θ に sin²θ=1−cos²θ を代入する。|Replace sin²θ with 1−cos²θ in cos²θ−sin²θ.|将 sin²θ = 1−cos²θ 代入 cos²θ−sin²θ。
cos²θ−sin²θ に cos²θ=1−sin²θ を代入する。|Replace cos²θ with 1−sin²θ in cos²θ−sin²θ.|将 cos²θ = 1−sin²θ 代入 cos²θ−sin²θ。
tan の加法定理に α=β=θ を代入する。|Set α = β in the tangent addition formula.|在正切和角公式中令 α = β。
cos θ=1−2sin²(θ/2) を変形する。|Use cos θ = 1−2sin²(θ/2).|利用 cos θ = 1−2sin²(θ/2)。
cos θ=2cos²(θ/2)−1 を変形する。|Use cos θ = 2cos²(θ/2)−1.|利用 cos θ = 2cos²(θ/2)−1。
半角の sin² を cos² で割る。|Divide squared sine by squared cosine of the half angle.|半角的正弦平方除以余弦平方。
第2象限では sin は同じ値、cos は符号が逆になる。|For the supplementary angle in quadrant II, sine stays the same and cosine changes sign.|第二象限的补角关系中，正弦不变，余弦变号。
余角では sin と cos が入れ替わる。|Complementary angles swap sine and cosine.|互余角的正弦与余弦互换。
負の角では sin は符号が逆、cos は同じ値になる。|Negating an angle changes the sign of sine but leaves cosine unchanged.|角变为相反数时，正弦变号，余弦不变。
同じ底の積では指数を加える。|Add exponents when multiplying powers with the same base.|同底幂相乘，指数相加。
同じ底の商では分子の指数から分母の指数を引く。|Subtract the denominator exponent from the numerator exponent.|同底幂相除，分子指数减分母指数。
累乗の累乗では指数を掛ける。|Multiply exponents for a power of a power.|幂的乘方，指数相乘。
積の累乗はそれぞれを同じ指数で累乗する。|Raise each factor to the same power.|积的乘方，各因数分别乘方。
商の累乗は分子・分母をそれぞれ累乗する。|Raise both numerator and denominator to the same power.|分子分母分别乘方。
負の指数は負の数ではなく逆数を表す。|A negative exponent means a reciprocal.|负指数表示取倒数。
分母 n は累乗根の根指数になる。|The denominator n is the root index.|分母 n 是根指数。
分数指数 m/n は n 乗根の m 乗。|The exponent m/n means taking the nth root and raising to power m.|指数 m/n 表示开 n 次方再取 m 次幂。
根指数が同じなら根号の中を掛け合わせる。|With equal root indices, multiply the radicands.|根指数相同时，被开方数相乘。
根指数が同じなら根号の中を割る。|With equal root indices, divide the radicands.|根指数相同时，被开方数相除。
真数の積を対数の和に変換する。|Split a product inside a log into a sum of logs.|积的对数化为对数之和。
真数の商を対数の差に変換する。|Split a quotient inside a log into a difference of logs.|商的对数化为对数之差。
真数の指数は対数の前に係数として出せる。|Move the exponent in front of the log.|真数的指数移到对数前作系数。
同じ底の対数の和は真数の積。真数を足さない。|Add logs of the same base by multiplying arguments.|同底对数相加，真数相乘。
同じ底の対数の差は真数の商。真数を引かない。|Subtract logs of the same base by dividing arguments.|同底对数相减，真数相除。
係数は真数の指数に移せる。|Move the coefficient into the exponent of the argument.|把系数变为真数的指数。
底の変換公式では分子が元の真数、分母が元の底。|In change of base, log the argument above and the base below.|换底时，分子是真数的对数，分母是原底数的对数。
底と真数を入れ替えると逆数になる。|Swapping base and argument gives the reciprocal.|交换底数与真数得到倒数。
a⁰=1 だから logₐ1=0。|Since a⁰ = 1, logₐ 1 = 0.|因为 a⁰ = 1，所以 logₐ 1 = 0。
a¹=a だから logₐa=1。|Since a¹ = a, logₐ a = 1.|因为 a¹ = a，所以 logₐ a = 1。
底 a を p 乗したものの対数は p。|Raising a to p gives the argument.|底数 a 的 p 次幂等于真数。
対数の定義を指数の形に戻す。|Rewrite the log definition in exponential form.|将对数定义改写成指数形式。
底の変換を利用すると途中の log b が約分できる。|Change base and cancel the common log b.|换底后约去公因式 log b。
180° = π ラジアン。度数法から弧度法へは π/180 を掛け、弧度法から度数法へは 180/π を掛ける。|180° = π radians. Multiply by π/180 for radians or 180/π for degrees.|180° = π 弧度。度转弧度乘 π/180，反之乘 180/π。
弧度法で表した中心角 θ を用いて、弧の長さ l=rθ。|With θ in radians, arc length is l = rθ.|θ 用弧度表示时，弧长 l = rθ。
弧度法で表した中心角 θ を用いて、面積 S=1/2 r²θ。|With θ in radians, area is S = r²θ/2.|θ 用弧度表示时，面积 S = r²θ/2。
180° と π ラジアンは同じ角。|180° and π radians are the same angle.|180° 等于 π 弧度。
半径と弧度法の角を掛ける。|Multiply the radius by the angle in radians.|半径乘弧度数。
面積は半径と弧の長さの積の半分。|Area is half the product of radius and arc length.|面积等于半径与弧长乘积的一半。
1回転は360°。最小の正の角は 0° より大きく 360° 以下。|One turn is 360°. Choose the smallest positive angle.|一周为360°，取最小正角。
1回転以内の角に直して考える。|Reduce the angle to one turn.|将角化到一周以内。
単位円を用いて求めよ。|Use the unit circle.|利用单位圆。
条件を満たす角の動径は第何象限にあるか。|Which quadrant satisfies the conditions?|满足条件的角的终边在哪个象限？
単位円で符号を確認せよ。|Check signs on the unit circle.|用单位圆确定符号。
三角関数の相互関係を用いよ。|Use trig identities.|利用三角恒等式。
与えられた式の両辺を2乗せよ。|Square both sides.|两边平方。
まず三角関数だけの形に直せ。|First isolate the trigonometric term.|先将三角函数项单独移到一边。
加法定理を用いて求めよ。|Use angle addition.|用和差角公式。
tan の加法定理を用いて求めよ。|Use the tangent addition formula.|利用正切和差角公式。
角を一つの文字に置き換え、範囲を確認せよ。|Substitute for the angle and check its range.|对角换元，确认范围。
2倍角の公式を用いて求めよ。|Use double-angle formulas.|用二倍角公式。
半角の公式を用いて求めよ。|Use half-angle formulas.|用半角公式。
半角の公式を用い、符号を確認せよ。|Use half-angle formulas and check signs.|用半角公式并检查符号。
合成後の振幅は正、位相は −π より大きく π 以下|Positive amplitude and phase in (−π, π]|振幅为正，相位在 (−π, π] 内
係数と位相を対応させよ。|Match coefficients to the phase.|根据系数确定相位。
三角関数を一つの文字に置き換えよ。|Substitute for the trig function.|对三角函数换元。
平方完成し、置き換えた文字の範囲を確認せよ。|Complete the square and check the variable’s range.|配方并检查新变量的范围。
底が1より小さいことに注意せよ。|The base is less than 1.|注意底数小于1。
指数の部分を置き換え、平方完成せよ。|Substitute for the exponential term and complete the square.|对指数项换元并配方。
真数条件を確認し、対数を一つにまとめよ。|Check the domain and combine the logs.|检查真数条件，合并对数。
文字は正の数とする|Variables are positive|字母均表示正数
底の大小と指数を確認せよ。|Compare the bases and exponents.|比较底数与指数。
次の関係を logₐ M = p の形に書け。|Rewrite as logₐ M = p.|写成 logₐ M = p 的形式。
次の関係を M = aᵖ の形に書け。|Rewrite as M = aᵖ.|写成 M = aᵖ 的形式。
底と真数の大小関係を確認せよ。|Compare the bases and arguments.|比较底数与真数。
底の変換公式を用いて求めよ。|Use change of base.|用换底公式。
対数の商の性質を用いて求めよ。|Use the logarithm quotient rule.|用商的对数公式。
次の式を p を用いて表せ。|Express in terms of p.|用 p 表示下式。
積・累乗の性質を用いて表せ。|Apply product and power rules.|利用积与幂的性质。
各式が定義される範囲|Where all expressions are defined|各式有意义的范围
は2以上の整数|are integers ≥ 2|为不小于2的整数
は異なる3以上の整数|are distinct integers ≥ 3|为不同且不小于3的整数
半径|Radius|半径
中心角 θ は弧度法|θ is in radians|圆心角 θ 用弧度表示
中心角|Central angle|圆心角
360° の整数倍を加減せよ。|Add or subtract multiples of 360°.|加减360°的整数倍。
角の動径は第何象限にあるか。|Which quadrant contains the terminal side?|终边在哪个象限？
x 軸の正の部分を始線とする|Start on the positive x-axis|以 x 轴正半轴为始边
単位円で動径を確認せよ。|Locate the terminal side on the unit circle.|在单位圆上确定终边。
今回の誤答はありません。|No mistakes this session.|本次没有错题。
今回は認定対象外です。|No certificate this time. |本次未达认证条件。
解答を閲覧した問題がある|Answer revealed|已查看答案
スキップした問題がある|Question skipped|有跳过的题目
全問正解に達していない|Some answers were incorrect|未全部答对
ためです。このまま演習を続けるか、同じ範囲の新しい10問で再挑戦できます。|. Continue or try 10 new questions on the same topics.|。可继续练习或重新挑战相同范围的10题。
正答 |Correct |答对 
問　｜　|　｜　|题　｜　
式の形を確認し、対応する公式を選ぶ。|Match the expression to a formula.|观察式子，选择相应公式。
180° = π rad を基準に、角度に π/180 を掛ける。|Use 180° = π rad and multiply by π/180.|根据 180° = π rad，乘 π/180。
角度に 180/π を掛け、π を約分する。|Multiply by 180/π and cancel π.|乘 180/π 并约去 π。
中心角がラジアンで表されていることを確認する。|Check that the central angle is in radians.|确认圆心角用弧度表示。
まず左辺の形を見て、対応する公式の右辺を思い出す。|Look at the left side and recall the matching right side.|根据等式左边回忆公式右边。
指定された角の範囲を確認し、公式で基本形に直してから、単位円上で条件を満たす角を求める。|Check the angle interval, simplify using identities and find the angles on the unit circle.|确认范围，用公式化简，在单位圆上找出符合条件的角。
指数の部分を一つの文字に置き換える。その文字が正であることに注意する。|Substitute a positive variable for the exponential term.|用正变量替换指数项。
両辺の底をそろえる。難しい場合は対数の定義を利用する。|Rewrite both sides with a common base or use logarithms.|统一两边底数，或利用对数定义。
まず真数条件を確認し、対数の性質または定義を使って解く。|Check the domain and apply log rules or the definition.|先检查真数条件，再利用对数性质或定义求解。
底が同じか確認する。積・商・累乗の性質または底の変換を使う。|Check the bases. Use product, quotient, power or change-of-base rules.|检查底数，利用积、商、幂的性质或换底公式。
累乗根や分数指数を、同じ底の累乗として考える。|Rewrite roots and rational powers with a common base.|把根式和分数指数幂化为同底幂。
与えられた角や象限を確認し、相互関係または角の公式を利用する。|Check angles and quadrants, then use trig identities.|检查角与象限，运用三角恒等式。
角の範囲に解がすべて入っているか確認する。tan が定義されない角は除く。|Include all solutions in the interval and exclude angles where tan is undefined.|找全范围内的解，排除正切无定义的角。
底が 0 より大きく 1 より小さい場合は不等号の向きを逆にする。|Reverse the inequality for a base between 0 and 1.|底数在0与1之间时不等号反向。
置き換えた文字の値は正でなければならない。最後に x に戻す。|The substituted variable must be positive. Solve for x at the end.|新变量必须为正，最后还原求 x。
得られた解が元の式の真数条件を満たすか確認する。|Check all solutions against the original log domain.|检验所有解是否满足原式的真数条件。
平方根を取る場合は、半角の象限から符号を決める。|Use the half-angle quadrant to choose the square root sign.|根据半角的象限确定平方根的符号。
変換の向きを取り違えていないか確認する。180° が π rad になるかを基準にする。|Check the conversion direction using 180° = π rad.|用 180° = π rad 检查换算方向。
符号・指数・分子と分母の順番を正しい公式と見比べる。|Verify signs, exponents and the order of numerator and denominator.|核对符号、指数及分子分母的顺序。
とおく。| (substitution).|（换元）。
に戻して|→ substitute back and find|，还原求
を求める。|.|。
等号となる角：|Angles giving equality: |等号成立的角：
単位円で不等号を満たす範囲を選ぶ。|Choose the interval satisfying the inequality on the unit circle.|在单位圆上选择满足不等式的区间。
単位円で |On the unit circle, check |在单位圆上确认
の値と角の範囲を確認。| and the angle interval.|的值与角的范围。
に戻し、単位円で角の範囲を確認する。|→ substitute back and check the angle interval on the unit circle.|，还原后在单位圆上检查角的范围。
に戻す|← substitute back|（还原）
より、| ⇒ |，可得
より | ⇒ |，可得
置き換えた文字の範囲：|Substitution range: |新变量范围：
頂点と両端の値を比較する。|Compare the vertex and both endpoints.|比较顶点与两个端点的函数值。
元の角の象限を確認し、符号を決める。|Choose the sign from the original quadrant.|根据原角的象限定符号。
象限から符号を決める。|Use the quadrant to choose the sign.|由象限定符号。
sin の値の範囲は −1 以上 1 以下。|Sine ranges from −1 to 1.|正弦值在 −1 与 1 之间。
sin の範囲は −1 以上 1 以下。|Sine ranges from −1 to 1.|正弦值在 −1 与 1 之间。
最大値 |Maximum |最大值 
最小値 |Minimum |最小值 
半角の象限から符号を決める。|Check the quadrant of the half angle for the sign.|根据半角所在象限定符号。
指数を比較すると|Comparing exponents gives|比较指数可得
指数は |Exponents: |指数为
の2乗| squared|的平方
弧の長さ |Arc length |弧长 
おうぎ形の面積 |Sector area |扇形面积 
角の範囲を確認する。tan の定義されない角は除外。|Check the interval. Exclude angles where tan is undefined.|检查角的范围，排除正切无定义的角。
偶数乗根の根号は非負の値。奇数乗根は負の数も扱える。|Even roots are nonnegative. Odd roots can have negative radicands.|偶次算术根非负，奇次根允许负被开方数。
底が1未満では不等号の向きを逆にする。|Reverse the inequality for bases below 1.|底数小于1时不等号反向。
真数条件 M > 0、底 a > 0、a ≠ 1。|Argument M > 0, base a > 0, a ≠ 1.|真数 M > 0，底数 a > 0，a ≠ 1。
このブラウザに保存された達成記録はありません。|No achievements saved in this browser.|此浏览器暂无认证记录。
このタブを閉じて通常の画面に戻ってください。|Close this tab to return.|关闭本标签页即可返回。
記録を削除できませんでした。|Could not delete records.|无法删除记录。
ブラウザに認定記録を保存できませんでした。|Could not save the certificate in this browser.|无法在浏览器中保存认证记录。
選択した問題をすべて解きました。|All selected questions completed.|已完成所选全部题目。
氏名は1〜64文字で入力してください。制御文字は使えません。|Enter 1–64 characters. Control characters are not allowed.|请输入1至64个字符，不可使用控制字符。
認定証ロゴは同一サイトの素材を指定してください。|The certificate logo must be hosted on this site.|证书标志必须来自同一网站。
画像を生成できませんでした。|Could not create the image.|无法生成图片。
認定証に収まらない項目があります。|Some text does not fit on the certificate.|部分文字超出证书范围。
認定範囲を画像内に収められませんでした。|The topic list does not fit on the certificate.|认证范围超出图片边界。
PNGを作成できませんでした。|Could not create the PNG file.|无法生成 PNG 文件。`.split('\n').map(line=>{const row=line.split('|');return [row[0],row]}));
 const pattern=new RegExp([...table.keys()].sort((a,b)=>b.length-a.length).map(k=>k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|'),'g');
 const bar=document.createElement('div');
 bar.id='fcView';
 const controls=document.querySelector('.shell>header .header-controls');
 const settings=document.createElement('details');settings.id='fcSettings';
 settings.innerHTML='<summary id="fcSettingsLabel">設定</summary><div id="fcSettingsPanel"></div>';
 controls.prepend(settings);
 const titleLink=document.querySelector('.brand div .fc-portal-link');titleLink.replaceChildren(document.querySelector('.brand h1'));
 const panel=$('fcSettingsPanel');
 bar.innerHTML='<div class="fc-setting-row"><span id="fcLanguageCaption"></span><select id="fcLanguage" aria-label="言語 / Language / 语言"><option value="ja">日本語</option><option value="en">English</option><option value="zh">简体中文</option></select></div><div class="fc-setting-row"><span id="fcThemeCaption"></span><button id="fcLight"></button><button id="fcDark"></button></div>';
 panel.append(bar);
 const effects=document.createElement('div');effects.className='fc-setting-row';effects.innerHTML='<span id="fcEffectsCaption"></span>';effects.append($('style'));panel.append(effects);
 if(!fcTeaching){const teacher=document.createElement('div');teacher.className='fc-setting-row';teacher.append($('fcOpen'));panel.append(teacher);$('fcLesson').hidden=true;}
 document.addEventListener('click',e=>{if(settings.open&&!e.composedPath().includes(settings))settings.open=false});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&settings.open){settings.open=false;$('fcSettingsLabel').focus();e.preventDefault()}});

 const lang=$('fcLanguage'),html=document.documentElement;
 lang.value=['en','zh'].includes(pref.lang)?pref.lang:'ja';
 let dark=pref.dark===true;
 const source=new WeakMap();
 function translate(s){
  const i=lang.selectedIndex;
  if(!i)return s;
  const en=i===1;
  return s.replace(/底 (\d+) を (\d+) 乗すると真数になる。/g,en?'The base $1 raised to $2 gives the argument.':'底数 $1 的 $2 次幂等于真数。')
   .replace(/ほか (\d+) ステージ/g,en?'and $1 more':'另有$1个阶段')
   .replace(/第([1-4])象限の角 θ/g,en?'θ in quadrant $1':'第$1象限的角 θ')
   .replace(/([αβ]) は第([1-4])象限(の角)?/g,en?'$1 in quadrant $2':'$1 在第$2象限')
   .replace(/^第([1-4])象限$/g,en?'Quadrant $1':'第$1象限')
   .replace(/(m，)?n は2以上の整数/g,(v,m)=>en?(m?'m and n are integers ≥ 2':'n is an integer ≥ 2'):v.replace('は2以上の整数','为不小于2的整数'))
   .replace(/(\d+) ステージ/g,en?'$1 stages':'$1个阶段')
   .replace(/([\d,]+) 問/g,en?'$1 questions':'$1题')
   .replace(/(\d+)分([\d.]+)秒/g,en?'$1 min $2 s':'$1分$2秒')
   .replace(/ほか (\d+) ステージ/g,en?'and $1 more':'另有$1个阶段')
   .replace(pattern,k=>table.get(k)[i]);
 }
 window.fcText=translate;
 function visit(n){
  if(!n.parentElement||n.parentElement.closest('script,style,svg,#fcView,#fcSettingsLabel,#fcEffectsCaption,input,textarea'))return;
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
  $('fcSettingsLabel').textContent=(fcTeaching?['設定・授業中','Settings · Class','设置·授课中']:['設定','Settings','设置'])[i];
  $('fcLanguageCaption').textContent=['言語','Language','语言'][i];$('fcThemeCaption').textContent=['外観','Appearance','外观'][i];$('fcEffectsCaption').textContent=['演出（切替）','Effects (toggle)','演出（切换）'][i];
  html.lang=['ja','en','zh-CN'][i];html.dataset.tone=dark?'dark':'light';
  $('fcLight').textContent=['ライト','Light','浅色'][i];$('fcDark').textContent=['ダーク','Dark','深色'][i];
  $('fcLight').setAttribute('aria-pressed',!dark);$('fcDark').setAttribute('aria-pressed',dark);
  $('fcLesson').setAttribute('aria-label',['表示と授業','Display and teaching','显示与授课'][i]);
  $('close').setAttribute('aria-label',translate('閉じる'));
  $('certificatePreview').alt=translate('認定証');
  walk(document.body);fitMath();
 }
 function save(){paint();if(!fcTeaching)try{localStorage.setItem(key,JSON.stringify({lang:lang.value,dark}))}catch{}}
 lang.onchange=save;$('fcLight').onclick=()=>{dark=false;save()};$('fcDark').onclick=()=>{dark=true;save()};
 paint();
 new MutationObserver(entries=>{for(const e of entries)for(const n of e.addedNodes)walk(n)}).observe(document.body,{childList:true,subtree:true});
})();