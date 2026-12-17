# MANATY LAB

**数学の学びに、新たな選択肢を！**

教材の改修は [開発共通仕様](docs/standards.md) と [ML-DESIGN v1](docs/design-system.md) を参照し、1教材ずつ検証・承認する。共通の色・UI・3言語対応を目標にし、教材固有の数学的な動きと学習価値を維持する。
**数学の学びに、新しい選択肢を。**
New possibilities for learning math.

[公開ポータル](https://manaty-bit.github.io/math-app-portal/)は GitHub Pages 上の静的サイトです。日本語・英語・簡体字中国語で利用でき、教材ごとの対応言語はカードと詳細に表示します。お気に入りはブラウザ内に保存します。

## ローカル確認

```sh
python3 scripts/validate.py
python3 -m http.server 8000
```

ブラウザで `http://localhost:8000/` を開きます。JSON を取得するため HTTP 経由で確認します。

## 教材データの登録

教材の追加・更新は `apps.json` で行います。

| 項目 | 登録方法 |
|---|---|
| `id`, `title` | 既存IDは維持。タイトルは教材の公開名です。 |
| `grades`, `units`, `purposes` | 複数指定可能。単元と目的の参照先は同じJSONにあります。単元の学年も `grades` に含めます。 |
| `status`, `url`, `sourceUrl` | 教員の承認後、公開先で起動を確認してから `available` と公開HTTPS URLを登録します。準備中は `coming`、URLはいずれも `null` です。 |
| `languages`, `description` | 対応確認済み言語のみ `ja`、`en`、`zh` で登録。未確認の言語一覧は空配列。紹介文は3言語分を登録します。 |
| `thumbnail` | `accent` は mint / violet / peach / sky / yellow、`illustration` は mole / detective / blocks / trig / log / numberline / linepilot / twincipher。 |
| `details` | `learning` は必須。任意で `game`、`stage`、`devices`、`duration`、`classroom` の3言語文、`certificate`・`nameInput` の真偽値を設定します。未確認の項目は省略できます。 |
| `publishedAt`, `updatedAt`, `version` | 確認できる資料に基づいて登録。日付は `YYYY-MM-DD`、不明は `null`。日付のない教材は新着欄に表示しません。 |
| `history`, `variants` | 履歴は `date`、3言語の `summary`、任意の `sourceUrl`。公開済み派生版は3言語の `label` と `url`。該当なしは空配列です。 |
| `keywords` | 任意。教材名や単元名以外の検索語を3言語で追加できます。 |

中学の22単元と高校の内容別分類は、コードの変更なしに `units` に追加できます。用途も `purposes` で管理します。公開データに非公開の審査記録・ソース・個人情報を載せないでください。YouTube・Xの公式URLは `app.js` の `socialUrls` に設定します。

## 公開確認

1. 変更をDraft PRで提出し、データ検証、PC・タブレット・スマートフォンでの操作、既存教材のリンクを確認します。
2. 教員承認後にマージし、GitHub Pagesの `main` / `(root)` の配信成功を確認します。
3. 既存の公開URLから3言語、検索、詳細、お気に入り、既存の起動リンクを確認します。

## サムネイル制作

新規教材・更新時の専用図案は [サムネイル制作仕様書 v1.6](docs/thumbnail-spec.md) に従って `app.js` の `libraryThumbnail` に追加します。現行25件の静的確認用一覧は [thumbnail-preview.html](docs/thumbnail-preview.html)（制作時点のスナップショット）です。公開前にPC・スマホの目視確認を行ってください。

## 全教材の共通図形規定（必須）

[共通図形ラベル配置規定 FIG-LABEL v1.1](docs/geometry-label-standard.md) を、アプリ制作、図形問題生成、作図、TEACHING STUDIO、サムネイル、プリントの制作・更新・公開前QAに適用します。角ラベルは外接矩形中心を角の二等分線上、線分ラベルは垂直二等分線上に置き、描画領域との距離を計測します。既存の制作規定・数式書体は維持します。

## 図形ラベル共通規定 v1.1 の適用
点名・頂点名・交点・中点・中心、軸・目盛・座標、直線・曲線・関数式、弧・面積・立体、合同印・平行印・直角印・寸法線、グラフ数値・確率・凡例にも共通規定 FIG-LABEL v1.1 を適用する。対象との幾何学的対応、実測外接矩形、線幅を含めた余白、表示状態ごとの衝突検査を公開前の必須項目とする。

## 教材のおすすめ掲載順

標準の表示順は公開日・更新日・バージョン番号ではなく、`apps.json` の各教材の `displayPriority`（0〜100の整数、大きいほど上位）で決めます。これは内部の編集上の掲載優先度であり、学習効果や品質の数値評価ではありません。未指定の新規教材は0として扱います。公開状況、学習・演習の充実度、問題品質、段階式ヒント・解説、学習UI、数学・端末・安全性の検証記録、残課題を見て優先度を調整します。更新日や版番号だけでは昇格させません。十分に作り込まれていない教材は下位に維持し、検証後に昇格させます。初期値は既存のカタログ記載と更新履歴からの暫定編集判断であり、全教材の実機品質を保証するものではありません。新着順を選んだ場合は公開日順で表示し、探究教材は引き続き別セクションに表示します。

## 教材の公開区分（2026-12-10）

`releaseTier` は recommended（おすすめ）、beta（β版）、development（開発中）の3区分。未指定・未公開の教材は開発中として扱う。検索・お気に入り・学年・新着順を保ち、区分順を優先する。開発中はカード・詳細のみ表示し、起動・派生版・ソースへのリンクと新着掲載を停止する。過去の登録メタデータは維持する。この変更はポータルでの導線停止であり、既存の直接URLへのアクセス制限ではない。開発中からの昇格は品質検証・教員承認後に行う。静的フォールバックにも同じ区分を反映する。

## 教材優先のポータル表示

検索と学年タブを先頭に置き、おすすめ・β版・開発中を続けて表示。詳しい検索条件は全端末で折りたたみ式。説明文は詳細画面で確認する。スマホ横向き（画面高さ500px以下）は4列表示。ブランド紹介は教材一覧より後へ移動する。公式Xは https://x.com/manaty_sensei 。公式YouTubeは https://www.youtube.com/channel/UCTXigk7oYFIVi2uEUPpn5LQ 。

## 検索エンジン向け教材ガイド

`node scripts/generate-seo.cjs` で `apps.json` から公開・β教材の静的HTML紹介ページと `sitemap.xml` を再生成します。`node scripts/generate-seo.cjs --check` で同期を確認します。公開区分や紹介文の変更時は再生成してコミットしてください。開発中の教材は対象外。サイトマップはポータルのURLプレフィックス内だけを掲載し、別リポジトリのアプリへは教材ガイドから直接リンクします。Google Search Console では URL プレフィックス `https://manaty-bit.github.io/math-app-portal/` を確認し、`sitemap.xml` を送信します。検索順位・登録を保証するものではありません。

## 最近使った教材・アクセス集計の案内

ポータルの起動リンクを押した教材IDのみ最大5件を `localStorage`（`manaty-lab-recent`）に保存。初回や履歴がない場合、検索・学年・単元・目的・お気に入り絞り込み時は非表示。β版を明示し、開発中・削除済み教材は履歴から起動できない。履歴消去は端末内で行い、外部へ送信しない。教材の直接URLや静的教材ガイドからのアクセスはこの履歴の対象外。アクセス数の計測は本変更では追加せず、Google Search Consoleと今後の計測方針を安全性の案内に明記。

## 特集と授業活用ガイド

`resources/equation-series/` は1次・連立・2次方程式と関連書籍への無料教材導線。`resources/teaching-guide/` は2人1台の交互操作（理由を言語化）、クラスのコンボリレー、ノーミス認定証による宿題と教材別活用例を掲載。日本語の静的ページ、ポータル入口は3言語。公開・β教材だけを `apps.json` に基づきリンクし、検索用サイトマップに追加。教材や公開区分変更時にはSEO再生成を行う。教材ごとの認定証・ノーミス条件は事前確認を推奨。
