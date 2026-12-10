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


## 2026-12-10 — integration preflight v0.1
- Latest comparison: ROOT #79 at 168e701 and ENGINE #81 at ce0e5a1 reported mergeable, draft, unmerged; no intersecting changed paths with main in either comparison. Four shared QA/engine blobs identical. Prior transient mergeable=false cause not established; divergent history alone is not proof of conflict.
- ROOT QA run 48475939123 job 148911504254 passed native math, 9,009 engine cases and 324 browser flows (144 correct +30 regression +102 lesson +48 random, six viewports) after fraction-input fix. Portal smoke 48475939140 passed. ENGINE CI 48468414083 passed with ROOT absent/browser skipped. No new app release or score.
- Added preflight.py (b47f39e) and test_preflight.py (aaf5561). Local actual Git 2.47.3 unittest suite passed on temporary repositories: disjoint changes, independently identical overlapping changes, conflicting changes, missing ref, unchanged HEAD/worktree after conflict. The initial fixture made identical commits share a SHA; fixed fixture by changing commit message and reran successfully. GitHub blobs match the locally tested files. No production files changed.
- Usage from repo with up-to-date refs: python3 tools/manaty-engine/preflight.py origin/main HEAD ; unit tests: cd tools/manaty-engine && python3 -m unittest -v test_preflight. Exit 0 clean merge-tree, 1 conflict, 2 unavailable/invalid. Does not merge/push/checkout or change index; may create unreferenced git objects. Does not establish teacher approval, protection rules, or integrated test pass. Actual target repo merge-tree and CI automation of this probe still pending.
- Next: run probe on current fetched main and #81/#79 in a Git-capable checkout, review ENGINE and obtain explicit teacher approval on current SHA before integration; then ROOT visual/typography/accessibility and thumbnail acceptance and approved registration/deployment. No main/catalog edits or school ICT changes.
