'use strict';

window.createSequencePracticeV1 = function (appId, legacy, quiz, onResults, onRestart) {
  const engine = window.ManatyPracticeV1;
  const key = appId + '-practice-v1';
  let history = {};
  try {
    const stored = JSON.parse(localStorage.getItem(key) || '{}');
    if (stored && typeof stored === 'object' && !Array.isArray(stored)) history = stored;
  } catch {}
  let session, clock, questionId, stage, sequence, committed;
  function save() {
    try { localStorage.setItem(key, JSON.stringify(history)); } catch {}
  }
  function button(text, id, handler, parent) {
    const el = document.createElement('button');
    el.type = 'button';
    el.id = id;
    el.textContent = text;
    el.onclick = handler;
    parent.append(el);
    return el;
  }
  const result = document.createElement('section');
  result.hidden = true;
  result.setAttribute('aria-labelledby', 'practiceResultTitle');
  const heading = document.createElement('h2');
  heading.id = 'practiceResultTitle';
  heading.textContent = '学習結果';
  const summary = document.createElement('dl');
  summary.className = 'stats practice-results';
  result.append(heading, summary);
  button('同じ範囲で最初から', 'practiceRestart', onRestart, result);
  quiz.after(result);
  const endButton = button('学習を終える', 'practiceEnd', onResults, quiz.querySelector('.actions'));
  const rate = n => n === null ? '—' : Math.round(n * 100) + '%';
  function sync() {
    if (!questionId || committed) return;
    const row = session.snapshot().questions.find(row => row.id === questionId);
    if (!row.terminal) return;
    if (row.attempts || row.reveal || row.terminal === 'skipped') {
      const entry = history[stage] ??= {ok:0,total:0};
      entry.total++;
      if (row.correct && !row.hint && !row.wrong) entry.ok++;
      save();
    }
    committed = true;
  }
  function start() {
    if (session) finish();
    result.hidden = true;
    session = engine.createSession();
    clock = engine.createVisibleTimer(() => performance.now(), ms => session.addVisibleTime(ms), false);
    questionId = null;
    sequence = 0;
  }
  function begin(index) {
    clock.checkpoint();
    session.begin(String(++sequence), String(index));
    sync();
    questionId = String(sequence);
    stage = index;
    committed = false;
    clock.setRunning(!document.hidden);
  }
  function activeRow() { return session.snapshot().questions.at(-1); }
  function answer(ok, reviewMode) {
    if (!session.answer(questionId, ok)) return;
    const entry = history[stage] ??= {ok:0,total:0};
    const row = activeRow();
    if (!ok) entry.needsReview = true;
    else if (reviewMode && !row.hint && !row.wrong) entry.needsReview = false;
    save();
    sync();
  }
  function finish() {
    clock.setRunning(false);
    const state = session.end();
    sync();
    return state;
  }
  function showResults() {
    const s = finish();
    const duration = Math.floor(s.elapsedMs / 1000);
    const entries = [
      ['演習問題数',s.problems],['自力正解',s.selfCorrect],['ヒント利用正解',s.hintCorrect],
      ['再挑戦正解',s.retryCorrect],['誤答経験',s.incorrect],['解答閲覧',s.answersViewed],
      ['スキップ',s.skipped],['未完了',s.unfinished],['最終正答率',rate(s.rate)],
      ['自力正答率',rate(s.selfRate)],['最高コンボ',s.bestCombo],
      ['演習画面の表示時間',Math.floor(duration / 60) + '分' + String(duration % 60).padStart(2,'0') + '秒']
    ];
    summary.replaceChildren();
    for (const [label, value] of entries) {
      const item = document.createElement('div');
      item.className = 'stat';
      const term = document.createElement('dt');
      const count = document.createElement('dd');
      term.textContent = label;
      count.textContent = value;
      item.append(term, count);
      summary.append(item);
    }
    result.hidden = false;
    heading.tabIndex = -1;
    heading.focus();
  }
  function hintVisibility(paused) {
    if (session) clock.setRunning(Boolean(questionId) && !session.snapshot().closed && !document.hidden && !quiz.hidden && !paused);
  }
  document.addEventListener('visibilitychange', () => hintVisibility(document.getElementById('hintdialog').open));
  return {
    button, endButton, start, begin, answer, activeRow, showResults, hintVisibility,
    hideResults: () => { result.hidden = true; },
    pause: () => clock.setRunning(false),
    snapshot: () => session.snapshot(),
    hint: () => session.hint(questionId),
    reveal: () => { session.reveal(questionId); sync(); },
    skip: () => { session.skip(questionId); sync(); },
    progress: i => history[i],
    needsReview: i => history[i]?.needsReview ?? legacy[i]?.needsReview ?? (legacy[i]?.total > legacy[i]?.ok)
  };
};
