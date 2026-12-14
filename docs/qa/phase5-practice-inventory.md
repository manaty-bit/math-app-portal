# Phase 5-A　演習エンジン適合台帳

台帳基点は portal main `90b5934`（26教材）。Phase 4-Eまでの既存監査と公開履歴を使用し、数列系4教材、ROOT LAB、FUNCTION COMBOの演習実装を照合した。他教材は初回監査と台帳との差分を中心に分類した。未確認の欄は適合と判定していない。

- A＝演習の共通仕様に適合。B＝既存モジュール接続候補。C＝採点単位・保存・競技等の個別設計が先。D＝共通演習エンジンの対象外。
- 数列共通旧式は、自力初回正答÷有効解答、正解表示で終了、誤答およびヒント後の正解がコンボ0・復習候補、段階別の保存あり、賞状なし・時間無制限。候補の詳細は [数列シリーズ](../../apps/sequence-suite/README.md) を参照。
- 受賞・時間制限・学習結果の未記載項目は未確認。Aは演習イベントの範囲を示し、全監査項目の合格を意味しない。Phase 5-Aで変更する対象は第1候補4教材。第2／第3候補と後段は将来の優先案。

| 教材／実装先 | 公開区分・優先度 | 分類・適用順 | 現行の演習と結果 | コンボ・ヒント・再挑戦・認定／接続 | 維持点と移行のリスク |
| --- | --- | --- | --- | --- | --- |
| [MATH HISTORY](https://github.com/manaty-bit/math-app-portal/tree/main/apps/math-history) | β 80 | D・対象外 | 授業提示・72話の読み物、再開 | — | 物語と史実／伝承の区別。提示・読み物の履歴は維持。 |
| [MATH DISCOVERY](https://github.com/manaty-bit/math-app-portal/tree/main/apps/math-discovery) | 開発中 40 | D・対象外 | 30テーマの図形・アニメと発問 | — | 発問と操作の間を守る。表示した答えは探索の段階。 |
| [VECTOR LAB](https://github.com/manaty-bit/math-app-portal/tree/main/apps/vector-lab) | 開発中 28 | C・後段 | 教科書・発展を分離。初回正答率とコンボ | 誤答で0、ヒント・再挑戦の扱いは要再確認 | 係数・領域・3D操作は独立。通常と発展、境界端点の判定を分ける。 |
| [CALC STUDIO](https://github.com/manaty-bit/math-app-portal/tree/main/apps/calc-studio) | 開発中 36 | B・第3候補 | 単元・難度別と総合。初回正答率、ヒント付き正解表示 | ヒント付き初回は自力率に入らない。遷移集計未接続 | 接線・増減・符号付き積分と面積。演習だけ接続を検討。 |
| [STAT LAB](https://github.com/manaty-bit/math-app-portal/tree/main/previews/stat-lab-v2) | 開発中 32 | C・後段 | 章別、分布から検定、大問、弱点復習 | 初回／大問の分母、結果、ヒント・誤答後の扱いは要再確認 | 大問内の小問と大問完了の分離。旧版とv2を取り違えない。 |
| [QUAD LAB](https://github.com/manaty-bit/math-app-portal/tree/main/apps/quad-lab) | おすすめ 84 | C・第2候補 | 入力と4択、段階ヒント、弱点復習、学習カルテ | 自力正答率と成果を表示。誘導付き入力と複数解の単位を要確認 | 分数、±、重解、順不同の解集合。途中枠を誤答1問にしない。 |
| [ANGLE LAB](https://github.com/manaty-bit/math-app-portal/tree/main/apps/angle-lab) | β 68 | C・後段 | 角度記入、ランダム、弱点復習、分野別結果、証明シアター | 初回採点率・コンボ・°忘れを別集計 | °忘れを再挑戦や誤答と同一視しない。補助線・別解は独立。 |
| [PROPORTION QUEST](https://github.com/manaty-bit/math-app-portal/tree/main/apps/proportion-quest) | おすすめ 72 | C・後段 | 実験・学習・演習・チャレンジ、点の配置 | 初回提出のみの正答率・連続正解。時間無制限の演習と既存印刷認定（90%以上の条件あり） | 表式グラフの対応と押し間違いの区別。既存認定の分母・得点を移行前に固定。 |
| [たしひきダッシュ！](https://github.com/manaty-bit/math-app-portal/tree/main/apps/tashihiki-dash) | β 52 | B・第3候補 | 数直線、おはじき、暗算。5・10・20問のランダム。時間無制限 | 判定単位、再挑戦・賞状・分母の細部は未確認 | 数量操作は認定対象の回答と区別。音声とタッチのテンポを保存。 |
| [PROOF RUSH](https://github.com/manaty-bit/test1/tree/main/mole-mvp) | 開発中 48 | C・後段 | 合同条件のゲーム進行 | ヒントに＋3秒表示。競技の時間と問題正誤の対応を要確認 | 時間競技は既存規則から分離。仮定・対応順を扱う。 |
| [証明探偵団](https://github.com/manaty-bit/test1/tree/main/shomei-tanteidan) | 開発中 44 | C・後段 | 証拠を集める物語型の選択・推論 | コンボ、ヒント・再挑戦、結果、賞状の現行適用は未確認 | 章進行を正答率へ機械的に変換しない。任意の選択演習のみ評価。 |
| [証明ビルダー](https://github.com/manaty-bit/shoumei-builder) | 開発中 64 | C・後段 | 整数証明の組立、誤りと理由の選択、学習記録 | 工程と証明全体の採点単位を要確認 | 偶奇や別順の根拠。既知の組版CDN依存は移行前に分離検証。 |
| [TRIG BLOOM](https://github.com/manaty-bit/trig-bloom) | β 56 | C・後段 | 単位円での練習と60秒競技 | 競技は誤答減秒、連続正解で延長。非競技との集計分離を要確認 | 未定義のtan・単位円の操作。日英と時刻境界を保つ。 |
| [LOG LAB](https://github.com/manaty-bit/test1/tree/main/log-lab) | おすすめ 88 | C・第2候補 | 計算、再考、式とグラフ、60秒勝負 | 通常の誤答再試行と正解後の途中式、時間付き得点を分離して確認 | 真数条件・分数と指数。60秒の旧最高記録と通常演習を分ける。 |
| [NUMBER WALK](https://github.com/manaty-bit/number-line-dash) | β 76 | C・後段 | 段階移動・直答・順序・ランダム・60秒、賞状と履歴 | 初回と再挑戦を区別。移動途中・ヒント・最終回答のイベント接続は保留 | 原点固定、操作選択と計算を別評価。旧賞状と競技は維持。 |
| [BALANCE LAB](https://github.com/manaty-bit/balance-rescue) | おすすめ 96 | C・第2候補 | 等式操作、途中計算、ランダム | 操作の手数と問題正誤の対応、ヒント・結果・賞状は要再確認 | 両辺に同じ操作、分配法則。数学的に正しい別手順を認める。 |
| [LINE PILOT](https://github.com/manaty-bit/line-pilot) | β 60 | C・後段 | 複数のグラフ／方程式モード | モード間の分母と採点・結果の対応は未確認 | 2点から傾き→切片。グラフ上のドラッグや許容範囲を保持。 |
| [TWIN CIPHER](https://github.com/manaty-bit/twin-cipher) | おすすめ 100 | C・第2候補 | 通常・サクサク、加減・代入、類題ヒント、記述入力。時間無制限 | 既存銀5問・金ヒントなし無誤答5連。旧演習集計と認定レコードを先に照合 | 係数と等式操作、分数、3言語、旧記録IDと賞状を維持。 |
| [PROOF STEPS](https://github.com/manaty-bit/proof-steps) | β 80 | C・後段 | 工程選択で合同証明、練習・段階昇級 | 初回正答率・コンボと3題セット。工程集計を通常問題と分離 | 対応順、共通角、説明できる根拠。時間無制限。 |
| [FUNCTION COMBO](https://github.com/manaty-bit/math-app-portal/tree/main/apps/function-combo) | おすすめ 92 | A・参照 | 通常／サクサク、範囲・公式・復習・成績・認定 | Practice V1。初回、支援、再挑戦、解答閲覧、途中終了を分類。金銀10問、時間無制限 | 選択範囲と実出題範囲は別。氏名を永続化しない。 |
| [CONSTRUCT LAB](https://github.com/manaty-bit/math-app-portal/tree/main/apps/construct-lab) | おすすめ 90 | D・対象外 | 定規・コンパス作図、採点課題と自由作図、段階ヒント | 操作・提出・作図手順を個別評価。既存端末履歴を利用 | 図形の数学的成立と多様な手順。操作毎のコンボは適用外。 |
| [SEQUENCE LAB](https://github.com/manaty-bit/math-app-portal/tree/main/apps/sequence-lab) | 開発中 24 | B・1・代表 | 21段階。等差・等比・和・Σ・階差・群数列 | 公開版は数列共通旧式。候補はPractice V1 | 同率最大の順不同、初項、等比の公比1、式変形の実験。 |
| [RECURSION LAB](https://github.com/manaty-bit/math-app-portal/tree/main/apps/recursion-lab) | 開発中 20 | B・1・展開 | 22段階。漸化式の変換・一般項・重根・連立 | 公開版は数列共通旧式。候補はPractice V1 | 重根と負根、初期条件復元、分数と指定枠を維持。 |
| [PROBABILITY FLOW](https://github.com/manaty-bit/math-app-portal/tree/main/apps/probability-flow) | 開発中 16 | B・1・展開 | 16段階。流入経路、確率漸化式、吸収、期待値 | 公開版は数列共通旧式。候補はPractice V1 | 確率と百分率、分母0、理論と実験を区別。 |
| [INDUCTION LAB](https://github.com/manaty-bit/math-app-portal/tree/main/apps/induction-lab) | 開発中 12 | B・1・展開 | 16段階。等式・不等式・整除・誤証明、証明手順の実験 | 公開版は数列共通旧式。候補はPractice V1 | 基底と仮定、任意のk。実験や証明の途中ステップは集計対象外。 |
| [ROOT LAB](https://github.com/manaty-bit/math-app-portal/tree/main/apps/square-root-lab) | β 35 | B・第2候補 | 50学習、8演習、ランダム・サクサク、段階ヒント | 独自集計は正答／有効試行。ヒント後・再答の正解がコンボに入り、解説閲覧は誤答扱い。認定未実装 | 根号・分数構造入力、指定形、同値性、既存採点を維持した接続が必要。 |

## 数列系の接続判断

共通の75題型、4択、指定欄入力、類題ヒント、選択範囲付き総合演習、公式集と単元別誤答復習は共有する。生成器・採点器・実験は各教材の既存実装を使う。代表はSEQUENCE LAB。項番号、複数解順不同、分数、実験の往復を一教材で試せるため。試験通過後は残る3本のHTMLから同版を明示的に読み込み、それぞれ個別に回帰検査した。

保存は旧キーを読取り専用とし、旧成績を別表示する。旧復習候補は元の理由を区別できないため候補として引き継ぐ。新規履歴ではヒント利用だけで復習候補にしない。独立した教材別キーで共有モジュールの版と集計規則を識別する。旧版の最高コンボはセッション値で、候補版への引継ぎ対象にしない。

Phase 5-A候補は賞状を追加しない。認定条件は [認定書仕様](../achievement-certificates.md) の提案を参照。
