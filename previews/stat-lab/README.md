# STAT LAB

> **次期版の実装基準： [STAT LAB v2.0 全面再設計仕様書](./DESIGN-v2.md)**
> 現行v1.8の公開URLを維持。v2.0の独立試用版は [stat-lab-v2](../stat-lab-v2/) に実装済み（正式リリース・実機検証は未完了）。以下は旧版の経緯と利用条件。

数学Bの授業用実験教材。日本語のみ。正式ポータル一覧未掲載。個人情報入力・外部APIなし。演習の初回正答率とコンボを表示し、学習記録は localStorage に保存（削除可能）。

## 利用条件（日本語）

© 2026 MANATY LAB. All rights reserved.

本教材は、個人学習、家庭学習、学校・学習塾等での授業（有料の授業・講座を含む）に無料でご利用いただけます。

公開URLの共有、Google Classroom等へのリンク掲載、授業での画面投影、学習成果としての賞状の保存・提出、SNS・YouTube・ブログ等での教材紹介は自由に行えます。

第三者素材等を除き、著作権はMANATY LABの権利者に帰属します。第三者素材の個別の権利条件を尊重し、本条件は法令やGitHub利用規約に基づく権利を妨げません。

権利者の許可なく、ソースコードや改変版を再配布すること、教材そのものを販売すること、有料コンテンツとして再配信することは禁止します。

## README terms (English)

© 2026 MANATY LAB. All rights reserved.

This learning resource is free to use for individual study, home learning, and instruction at schools, tutoring centers, and similar educational settings, including paid lessons and courses.

You may share the public URL, post links in Google Classroom or similar services, project the resource during lessons, save or submit certificates as evidence of learning, and introduce the resource on social media, YouTube, blogs, and similar platforms.

Except for third-party materials and similar content, copyright belongs to the rights holder of MANATY LAB. Individual rights and conditions for third-party materials must be respected. These terms do not restrict rights granted by applicable law or the GitHub Terms of Service.

Without permission from the rights holder, redistribution of the source code or modified versions, sale of the resource itself, and redistribution as paid content are prohibited.


## v1.2 学習ツール

- 18種類の実験、BASIC/STANDARD、22公式の導出・44用語、350セルの標準正規分布表
- 要点チェック、標準化、順引き・逆引き、解法選択、誤答発見、グラフ判定、解答手順、2題材の6設問型大問、弱点復習・学習記録
- 追加演習14,000問の生成検査（選択肢の一意性・正解存在・参照ID）、全5ファイルのJS構文チェック済み。実ブラウザ検証・本試験難易度の比較・多言語・公式ロゴ・フォント完全適用は未完了。

## v1.3 UI・図解

- 学習メニューを授業・理解、定着・演習、判断・復習に整理。スマホにモード選択を追加。
- 公式・用語の図解（SVG）、正規分布表の横並び演習・行列強調、グラフの境界値表示、演習の正規分布図とキーボード操作。
- SVG・JSの生成/構文検査は実施。実ブラウザでの表示・タッチ操作検証は未実施。

## v1.4 配色・視認性

- アイボリー背景、白いカード、ネイビー操作、青緑の主系列、ブルー・アンバーの比較系列、緑/赤紫の正誤フィードバックを採用。
- 学習メニューは目的ごとに色帯と見出しで区別。比較図は線種と凡例、区間図は実線/破線、演習は✓/×を併用。
- 主要7配色の文字コントラスト比は5.04:1以上。6ファイルの構文検査、20図解の生成検査、1,400問の追加生成検査済み。実ブラウザ・投影機器上の視認性は未検証。

## v1.5 テキスト連動

- 『数学B 統計的な推測』48ページ版（生徒用・教員用の目次一致）に合わせ、第0〜7章・全22節の順序とページ番号を統一。テキスト順／ランダム演習を選択可能。
- 既存18実験のIDは維持。条件付き確率、一様分布の面積、母比率の仮説検定を追加し全21実験。中心極限定理・検出力は発展欄。
- 公式集・用語集も関連する節の順で表示。既存公式の共有・関連付けを含む。
- 構文8ファイル、全22節の生成検査、新規3実験の代表値を確認。実ブラウザ・全問独立検算・難易度全体の再設計は未完了。
