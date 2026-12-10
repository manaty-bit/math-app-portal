# MANATY LAB ENGINE / QA v0.1 — development infrastructure
2026-12-10

## Scope
Isolated candidate infrastructure; no existing production app or catalog edited. School ICT portal excluded. Do not merge without review and teacher approval per README.
- engine.js: dependency-free seeded RNG (unbiased integer draw), Fisher–Yates shuffle, per-area session statistics (hint count independent of attempts/combo), reset, detached snapshots. No storage/network.
- test.cjs: 9,009 cases executed in JS isolate with CommonJS/assert shims, passed. Native Node execution must be confirmed in CI.
- root-browser.cjs: draft Playwright Chromium smoke suite for ROOT LAB when present; 6 viewport sizes × 8 areas × 3 levels, lesson navigation, hints, correct answer, summary and theme, page errors, horizontal overflow, blocked external requests. Intended 144 correct-answer flows; not executed at authoring time. Uses question state for UI inputs; mathematical oracle is the separate ROOT LAB test suite. Not a full accessibility, touch, wrong-answer, keypad, screenshot or FIG-LABEL audit.
- workflow: read-only pull_request / manual workflow, catalog validation and unit tests; runs ROOT LAB math/browser checks only if present. A skipped/absent app is not a passing app check. Chromium only; real mobile Safari and other engines remain separate checks.

## Workflow / ownership
1. Development owns one app branch and provides code/tests/ledger. Use an adapter and copy/version shared parts until shared runtime compatibility is verified. No app may depend on an unmerged base in production.
2. QA reviews a fixed commit, runs CI plus independent mathematical and manual UI/FIG-LABEL review; failures return to development. Never edit the same branch concurrently. CI checks are evidence, not teacher approval.
3. Release works only on approved, verified app-specific PRs; check thumbnail spec, registry, approved HTTPS launch and actual Pages deployment. Never bypass README or change unrelated PRs.
4. Keep current single scheduled developer until the infrastructure is validated; do not create multiple concurrent writers. For ROOT LAB #79, integrate these isolated files after checking latest head and coordination; test the latest 8 areas and prioritize release blockers. Do not change main, catalog, published links or app branch in this infrastructure PR.

## Next checkpoint
Check workflow run results (including skips), review engine API/immutability and browser selectors against the current ROOT LAB; adapt to native Node/browser; add wrong answers, keypad, quick mode, narrow-screen overflow, screenshot evidence and FIG-LABEL measurement helpers. Extract math renderer/keypad/localization from proven existing apps separately. No public release or 90/100 score claimed.

## 2026-12-10 — v2 integration checkpoint
- Canonical owner: ENGINE #81 for workflow, engine.js, test.cjs and browser QA. ROOT LAB #79 owns apps/square-root-lab/**. At root head f882a5f and engine head 1d678b2, three shared blobs were identical; only root-browser.cjs differed. Adopted the newer ROOT suite unchanged in ENGINE commit b0cff21 (blob 6e404e79); JS syntax checked. All four shared blobs now match the inspected ROOT head. No production changes.
- ROOT CI 48460629041 (job 148859816116) on f882a5f passed catalog, native engine/math and Chromium steps; portal smoke 48460629061 passed. Browser suite covers 144 correct + 30 regression + 102 lesson + 48 random flows across six viewports. ENGINE-only browser skip remains untested on that branch; new ENGINE CI pending.
- Integration order: review/approve ENGINE independently, merge only if policy permits, then update ROOT against current main and verify shared blobs/diff and integrated CI; do not blindly merge overlapping PRs. Keep app-specific changes isolated. No force push, no catalog changes, no school ICT edits. Teacher approval, visual/font/thumbnail FIG-LABEL and actual deployment remain required for ROOT. Next: check ENGINE CI and prepare ROOT release evidence; no new PR needed.
