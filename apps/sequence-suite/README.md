# 数列シリーズ v0.1
日本語試用版。4つの独立したHTMLと共通JS/CSS。学習・実験・単元別演習・総合演習・公式集・誤答復習。53題型。ローカル保存のみ。既存公式SVGを利用。数式はHTML分数・上下付き、Computer Modern系を優先するフォントスタック（既存アプリのローカル Latin Modern Math を参照し、読み込めない場合は代替）。

検証: `node --check apps/sequence-suite/shared.js` と `node scripts/test-sequence-suite.cjs`。ブラウザ検証は既存CIに追加。全数学問題の独立検算・多言語化・SIMPLE/FUN・自由式入力は未完。
