# MANATY LAB development instructions

- Read `README.md` and relevant existing production specifications before changes.
- For every mathematical diagram (SVG, Canvas, HTML, print, LaTeX, thumbnails, exercises, proofs, constructions, TEACHING STUDIO), apply [`docs/geometry-label-standard.md`](docs/geometry-label-standard.md) (FIG-LABEL). This is mandatory for new and revised content. Preserve existing mathematical notation and educational rules.
- Do not position angle or segment labels by arbitrary coordinates. Use measured text bounding boxes, angle bisectors or perpendicular bisectors, and clearance checks. Verify actual rendering; document any unverified cases.
- For portal thumbnails also read `docs/thumbnail-spec.md`. Follow the existing release process in README.

- FIG-LABEL v1.1 also requires geometric placement of vertex/point names, intersections, axes/ticks/coordinates, curve and function labels, arcs/regions/3D, mathematical marks/dimensions, and chart labels/legends.

## 共通仕様と再発防止

- [共通仕様](docs/standards.md)と[演習結果](docs/exercise-results.md)を読み、承認済み規則・実装案・個別仕様を区別する。
- 全教材の数式表示は [MATH-SPACING v1](docs/standards.md#math-spacing-v1) に従う。フォント指定だけで済ませず、関係記号・二項演算子・単項符号・係数と文字・指数等の間隔をTeX組版に合わせ、実ブラウザで検証する。
- 新規・改修教材では [共通仕様](docs/standards.md) の学習デザイン・外観・本文内数式・動きとゴーストの規定、および [演習結果](docs/exercise-results.md) の時間制限方針を参照する。PAPER & INKの基礎色・機能色・UI部品は [ML-DESIGN v1](docs/design-system.md) を基準とし、教材固有の数学的な動きと必要な例外を保つ。日本語・英語・簡体中文、独立したLIGHT/DARK・SIMPLE/FUNを目標とする。1教材ずつ改修し、既存教材への一斉適用は禁止。関連QAと既存機能の回帰を記録する。
- [再発防止](docs/known-mistakes.md)から関連IDをPRに記載する。新たな失敗は原因・期待する設計・修正・検証・対象・再発防止を追記する。
- [QAチェックリスト](docs/qa/checklist.md)に従い、初期画面と主要操作後の検証を区別する。検査を通すために期待条件を緩めない。
- 仕様変更は[決定記録](docs/decision-log.md)へ。README、FIG-LABEL、サムネイル規定、quality-gateを正本として重複を避ける。
- 今回のPhase 4では掲載区分・順位を維持し、専用ブランチとDraft PRを使用。mainへのマージと本番公開は教員承認後。全テストの失敗・未確認を報告する。4-Cは4-Bの公開後検証を終えてから着手し、別Draft PRで承認を待つ。
- 認定・賞状を実装する前に [課題達成認定証 v1・名称とデザイン](docs/achievement-certificates.md) を参照する。認定条件の変更と既存教材への採用は教材ごとにレビューする。

- [演習エンジン適合台帳](docs/qa/phase5-practice-inventory.md)で採点単位と既存仕様を照合する。接続先を版で固定し、候補と公開版を区別する。
- 数学ドリルは[教育方針 D01〜D09](docs/standards.md#デジタルドリルの開発規定)を参照し、[検収票](docs/qa/checklist.md#ドリルの検収)に適用範囲・規則版・証拠・未確認を記す。各段階で[設問の明確さ](docs/qa/checklist.md#設問の明確さ)を確認する。次期方針・未採用の運用案で現行の採点やテストの期待値を変更しない。
