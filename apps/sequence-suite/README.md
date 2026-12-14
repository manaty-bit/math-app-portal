# 数列シリーズ v0.1
日本語試用版。4つの独立したHTMLと共通JS/CSS。学習・実験・単元別演習・総合演習・公式集・誤答復習。53題型。ローカル保存のみ。既存公式SVGを利用。数式はHTML分数・上下付き、Computer Modern系を優先するフォントスタック（既存アプリのローカル Latin Modern Math を参照し、読み込めない場合は代替）。

検証: `node --check apps/sequence-suite/shared.js` と `node scripts/test-sequence-suite.cjs`。ブラウザ検証は既存CIに追加。全数学問題の独立検算・多言語化・SIMPLE/FUN・自由式入力は未完。

共通表記改訂：日本語本文はゴシック、数学はローカルLatin Modern Math（Computer Modern系）、変数は斜体、上下付き・縦分数・総和記号の上下限・中央省略点・日本式不等号・百分率を統一。出題・選択肢・解説・ヒント・学習・公式集・実験の説明に共通レンダラーを適用。外部通信は追加しない。


## Phase 5-A候補

`tools/manaty-engine/practice-session-v1.js` を4教材の各HTMLから明示的に読み込み、`practice-v1.js` が画面と保存を接続する。各教材の数学入力と選択肢は同じ採点と出題を使う。共通学習エンジン本体への変更はない。旧保存キーは読取り専用で旧成績を別表示する。新しい成績・復習は `<教材ID>-practice-v1` に単元別で保存し、最高コンボと今回の結果はセッション内だけに保持。演習完了時の成績データが、将来の認定の入力候補になる。

継続時は `node scripts/test-sequence-suite.cjs`、HTTP 8767で `node scripts/test-sequence-suite-browser.cjs` を先に実行。適合台帳と各教材の認定案は [適合台帳](../../docs/qa/phase5-practice-inventory.md) と [認定書仕様](../../docs/achievement-certificates.md) を参照。日本語のみの既存構成。認定書の実装と本番反映は別工程。
