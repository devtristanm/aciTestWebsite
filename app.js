/* ─────────────────────────────────────────────────────────────────────────
   ACI CP-1 Practice Hub — Application Logic
   ───────────────────────────────────────────────────────────────────────── */

// ── State ─────────────────────────────────────────────────────────────────
const state = {
  screen: 'home',
  settings: {
    topics: ['C172','C143','C1064','C138','C231','C173','C31','CALC','EQUIP','EXAM'],
    feedbackMode: 'instant',   // 'instant' | 'end'
    questionCount: 20,
    difficulty: 'all',         // 'all' | 'easy' | 'medium' | 'hard'
    shuffled: true,
    timedExam: true,
    examMinutes: 30
  },
  session: {
    totalAnswered: 0,
    correct: 0
  },
  flashcards: {
    queue: [],
    current: 0,
    flipped: false,
    known: new Set(),
    unknown: new Set()
  },
  quiz: {
    questions: [],
    current: 0,
    answers: [],   // { questionId, selected, correct }
    started: false,
    finished: false
  },
  matching: {
    sets: [],
    currentSet: 0,
    terms: [],
    definitions: [],
    selectedTerm: null,
    selectedDef: null,
    matched: new Set(),
    attempts: 0
  },
  exam: {
    questions: [],
    current: 0,
    answers: [],
    timer: null,
    elapsed: 0,
    finished: false
  },
  results: {
    source: null,
    questions: [],
    answers: []
  }
};

// ── Helpers ────────────────────────────────────────────────────────────────
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function getTopicStyle(topicKey) {
  const t = ACI_DATA.topics[topicKey];
  return t ? `background:${t.bg};color:${t.color};border:1px solid ${t.color}20` : '';
}

function filteredFlashcards() {
  let cards = ACI_DATA.flashcards.filter(c => state.settings.topics.includes(c.topic));
  if (state.settings.difficulty !== 'all') {
    const d = cards.filter(c => c.difficulty === state.settings.difficulty);
    if (d.length > 0) cards = d;
  }
  return state.settings.shuffled ? shuffle(cards) : cards;
}

function filteredQuestions() {
  let qs = ACI_DATA.questions.filter(q => state.settings.topics.includes(q.topic));
  if (state.settings.difficulty !== 'all') {
    const d = qs.filter(q => q.difficulty === state.settings.difficulty);
    if (d.length > 0) qs = d;
  }
  return state.settings.shuffled ? shuffle(qs) : qs;
}

function filteredMatching() {
  return ACI_DATA.matching.filter(m => state.settings.topics.includes(m.topic));
}

function saveSession() {
  try {
    localStorage.setItem('aci_session', JSON.stringify(state.session));
    localStorage.setItem('aci_settings', JSON.stringify(state.settings));
  } catch(e) {}
}

function loadSession() {
  try {
    const sess = localStorage.getItem('aci_session');
    const sett = localStorage.getItem('aci_settings');
    if (sess) Object.assign(state.session, JSON.parse(sess));
    if (sett) Object.assign(state.settings, JSON.parse(sett));
  } catch(e) {}
}

// ── Toast ──────────────────────────────────────────────────────────────────
function showToast(msg, type = '') {
  const container = document.getElementById('toast-container');
  const t = document.createElement('div');
  t.className = `toast ${type}`;
  t.textContent = msg;
  container.appendChild(t);
  setTimeout(() => {
    t.classList.add('fade-out');
    setTimeout(() => t.remove(), 300);
  }, 2200);
}

// ── Navigation ─────────────────────────────────────────────────────────────
function showScreen(name) {
  document.querySelectorAll('[data-screen]').forEach(s => {
    s.classList.toggle('hidden', s.dataset.screen !== name);
  });
  state.screen = name;

  const backBtn = document.getElementById('nav-back-btn');
  const navTitle = document.getElementById('nav-title');
  const screenTitles = {
    home:     '',
    flashcards: '📚 Flashcards',
    quiz:     '✅ Multiple Choice Quiz',
    matching: '🔗 Matching Game',
    exam:     '📋 Practice Exam',
    learn:    '📖 Learn Mode',
    results:  '📊 Results'
  };
  if (name === 'home') {
    backBtn.classList.remove('show');
    navTitle.textContent = '';
  } else {
    backBtn.classList.add('show');
    navTitle.textContent = screenTitles[name] || '';
  }
  window.scrollTo(0, 0);
}

// ── Settings ───────────────────────────────────────────────────────────────
function openSettings() {
  document.getElementById('settings-overlay').classList.add('open');
  document.getElementById('settings-drawer').classList.add('open');
  renderSettingsUI();
}
function closeSettings() {
  document.getElementById('settings-overlay').classList.remove('open');
  document.getElementById('settings-drawer').classList.remove('open');
}

function renderSettingsUI() {
  // Feedback mode
  document.querySelectorAll('.radio-option[data-feedback]').forEach(el => {
    el.classList.toggle('selected', el.dataset.feedback === state.settings.feedbackMode);
  });
  // Difficulty
  document.querySelectorAll('.radio-option[data-difficulty]').forEach(el => {
    el.classList.toggle('selected', el.dataset.difficulty === state.settings.difficulty);
  });
  // Question count
  const qcInput = document.getElementById('setting-qcount');
  const qcLabel = document.getElementById('setting-qcount-label');
  if (qcInput) {
    qcInput.value = state.settings.questionCount;
    if (qcLabel) qcLabel.textContent = state.settings.questionCount;
  }
  // Shuffle
  const shuffleInput = document.getElementById('setting-shuffle');
  if (shuffleInput) shuffleInput.checked = state.settings.shuffled;
  // Timed exam
  const timedInput = document.getElementById('setting-timed');
  if (timedInput) timedInput.checked = state.settings.timedExam;
  // Exam minutes
  const minInput = document.getElementById('setting-minutes');
  const minLabel = document.getElementById('setting-minutes-label');
  if (minInput) {
    minInput.value = state.settings.examMinutes;
    if (minLabel) minLabel.textContent = state.settings.examMinutes;
  }
  // Topics
  document.querySelectorAll('.topic-check[data-topic]').forEach(el => {
    el.classList.toggle('active', state.settings.topics.includes(el.dataset.topic));
  });
}

// ── Home Screen ─────────────────────────────────────────────────────────────
function renderHome() {
  const accuracy = state.session.totalAnswered > 0
    ? Math.round(state.session.correct / state.session.totalAnswered * 100) : 0;
  document.getElementById('stat-answered').textContent = state.session.totalAnswered;
  document.getElementById('stat-correct').textContent  = state.session.correct;
  document.getElementById('stat-accuracy').textContent = accuracy + '%';

  // Topic filter chips
  const chipsEl = document.getElementById('filter-chips');
  chipsEl.innerHTML = `<button class="filter-chip filter-chip-all ${state.settings.topics.length === Object.keys(ACI_DATA.topics).length ? 'active' : ''}" onclick="toggleAllTopics()">All Topics</button>` +
    Object.entries(ACI_DATA.topics).map(([key, t]) =>
      `<button class="filter-chip ${state.settings.topics.includes(key) ? 'active' : ''}" 
        style="--c:${t.color}" onclick="toggleTopic('${key}')">${t.abbr}</button>`
    ).join('');
}

function toggleTopic(key) {
  const idx = state.settings.topics.indexOf(key);
  if (idx > -1) {
    if (state.settings.topics.length > 1) state.settings.topics.splice(idx, 1);
  } else {
    state.settings.topics.push(key);
  }
  saveSession();
  renderHome();
}

function toggleAllTopics() {
  if (state.settings.topics.length === Object.keys(ACI_DATA.topics).length) {
    state.settings.topics = [Object.keys(ACI_DATA.topics)[0]];
  } else {
    state.settings.topics = Object.keys(ACI_DATA.topics);
  }
  saveSession();
  renderHome();
}

// ── FLASHCARD MODE ─────────────────────────────────────────────────────────
function startFlashcards() {
  state.flashcards.queue = filteredFlashcards();
  state.flashcards.current = 0;
  state.flashcards.flipped = false;
  state.flashcards.known = new Set();
  state.flashcards.unknown = new Set();

  if (state.flashcards.queue.length === 0) {
    showToast('No flashcards match your filters. Adjust topics or difficulty.', 'error');
    return;
  }
  showScreen('flashcards');
  renderFlashcard();
}

function renderFlashcard() {
  const fc = state.flashcards;
  if (fc.current >= fc.queue.length) {
    showFlashcardComplete();
    return;
  }
  const card = fc.queue[fc.current];
  const topic = ACI_DATA.topics[card.topic];

  // Progress
  document.getElementById('fc-progress-fill').style.width = `${(fc.current / fc.queue.length) * 100}%`;
  document.getElementById('fc-counter').textContent = `${fc.current + 1} / ${fc.queue.length}`;
  document.getElementById('fc-known-count').textContent = fc.known.size;

  // Front
  document.getElementById('fc-front-badge').textContent = topic ? topic.abbr : card.topic;
  document.getElementById('fc-front-badge').style.cssText = getTopicStyle(card.topic);
  document.getElementById('fc-question').textContent = card.question;

  // Back
  document.getElementById('fc-back-badge').textContent = topic ? topic.abbr : card.topic;
  document.getElementById('fc-back-badge').style.cssText = getTopicStyle(card.topic);
  document.getElementById('fc-answer').textContent = card.answer;
  document.getElementById('fc-explanation').textContent = card.explanation;
  document.getElementById('fc-astm-ref').textContent = card.astmRef;
  document.getElementById('fc-trick').textContent = card.memoryTrick;

  // Reset flip
  fc.flipped = false;
  document.getElementById('flip-card').classList.remove('flipped');
}

function flipCard() {
  state.flashcards.flipped = !state.flashcards.flipped;
  document.getElementById('flip-card').classList.toggle('flipped', state.flashcards.flipped);
}

function markCard(known) {
  const fc = state.flashcards;
  const card = fc.queue[fc.current];
  if (known) {
    fc.known.add(card.id);
    fc.unknown.delete(card.id);
  } else {
    fc.unknown.add(card.id);
    fc.known.delete(card.id);
  }
  fc.current++;
  fc.flipped = false;
  renderFlashcard();
}

function prevFlashcard() {
  if (state.flashcards.current > 0) {
    state.flashcards.current--;
    state.flashcards.flipped = false;
    renderFlashcard();
  }
}

function showFlashcardComplete() {
  const fc = state.flashcards;
  const pct = Math.round(fc.known.size / fc.queue.length * 100);
  document.getElementById('fc-complete').classList.remove('hidden');
  document.getElementById('fc-complete-known').textContent = fc.known.size;
  document.getElementById('fc-complete-total').textContent = fc.queue.length;
  document.getElementById('fc-complete-pct').textContent = pct + '%';
  document.getElementById('flip-card').classList.add('hidden');
  document.querySelector('.flashcard-hint').classList.add('hidden');
  document.querySelector('.fc-nav').classList.add('hidden');
}

function restartFlashcards() {
  document.getElementById('fc-complete').classList.add('hidden');
  document.getElementById('flip-card').classList.remove('hidden');
  document.querySelector('.flashcard-hint').classList.remove('hidden');
  document.querySelector('.fc-nav').classList.remove('hidden');
  state.flashcards.queue = filteredFlashcards();
  state.flashcards.current = 0;
  state.flashcards.flipped = false;
  state.flashcards.known = new Set();
  state.flashcards.unknown = new Set();
  renderFlashcard();
}

function reviewUnknown() {
  const fc = state.flashcards;
  fc.queue = fc.queue.filter(c => fc.unknown.has(c.id));
  if (fc.queue.length === 0) { showToast('No cards to review!', 'success'); return; }
  document.getElementById('fc-complete').classList.add('hidden');
  document.getElementById('flip-card').classList.remove('hidden');
  document.querySelector('.flashcard-hint').classList.remove('hidden');
  document.querySelector('.fc-nav').classList.remove('hidden');
  fc.current = 0;
  fc.flipped = false;
  fc.known = new Set();
  fc.unknown = new Set();
  renderFlashcard();
}

// ── QUIZ MODE ─────────────────────────────────────────────────────────────
function startQuiz() {
  const all = filteredQuestions();
  const count = Math.min(state.settings.questionCount, all.length);
  state.quiz.questions = all.slice(0, count);
  state.quiz.current = 0;
  state.quiz.answers = [];
  state.quiz.started = true;
  state.quiz.finished = false;

  if (state.quiz.questions.length === 0) {
    showToast('No questions match your filters. Adjust topics or difficulty.', 'error');
    return;
  }
  showScreen('quiz');
  renderQuizQuestion();
}

function renderQuizQuestion() {
  const q = state.quiz;
  if (q.current >= q.questions.length) {
    finishQuiz();
    return;
  }
  const qObj = q.questions[q.current];
  const topic = ACI_DATA.topics[qObj.topic];

  // Progress
  document.getElementById('quiz-progress-fill').style.width = `${(q.current / q.questions.length) * 100}%`;
  document.getElementById('quiz-counter').textContent = `Q ${q.current + 1} of ${q.questions.length}`;
  document.getElementById('quiz-score-display').textContent =
    `Score: ${q.answers.filter(a => a.correct).length} / ${q.current}`;

  // Question
  const badge = document.getElementById('question-astm-badge');
  badge.textContent = topic ? topic.abbr : qObj.topic;
  badge.style.cssText = getTopicStyle(qObj.topic);

  const typeTag = qObj.type === 'scenario' ? ' 🎯 Scenario' : qObj.type === 'fill-blank' ? ' ✏️ Fill-in' : '';
  document.getElementById('question-type-tag').textContent = typeTag;
  document.getElementById('question-text').textContent = qObj.question;

  // Calculator button — show on CALC questions or any question with math keywords
  const calcBtn = document.getElementById('quiz-calc-btn');
  if (isCalcQuestion(qObj)) {
    calcBtn.classList.remove('hidden');
    calcBtn.onclick = () => openCalculator(qObj.question);
  } else {
    calcBtn.classList.add('hidden');
  }

  // Options
  const optsList = document.getElementById('options-list');
  const letters = ['A','B','C','D','E'];
  optsList.innerHTML = qObj.options.map((opt, i) =>
    `<button class="option-btn" onclick="selectOption(${i})" id="opt-${i}">
      <span class="option-letter">${letters[i]}</span>
      <span>${opt}</span>
    </button>`
  ).join('');

  // Reset explanation
  document.getElementById('explanation-panel').classList.remove('show','wrong');
  document.getElementById('explanation-panel').innerHTML = '';

  // Buttons
  document.getElementById('quiz-next-btn').classList.add('hidden');
  document.getElementById('quiz-skip-btn').classList.remove('hidden');
}

function selectOption(idx) {
  const q = state.quiz;
  const qObj = q.questions[q.current];
  const correct = idx === qObj.correct;

  // Disable all options
  document.querySelectorAll('.option-btn').forEach((btn, i) => {
    btn.disabled = true;
    if (i === qObj.correct) btn.classList.add('correct');
    if (i === idx && !correct) btn.classList.add('incorrect');
    if (i === idx) btn.classList.add('selected');
  });

  // Record answer
  q.answers.push({ questionId: qObj.id, selected: idx, correct });

  // Update session stats
  state.session.totalAnswered++;
  if (correct) state.session.correct++;
  saveSession();

  // Show/hide based on feedback mode
  if (state.settings.feedbackMode === 'instant') {
    showExplanation(qObj, correct);
    document.getElementById('quiz-next-btn').classList.remove('hidden');
    document.getElementById('quiz-skip-btn').classList.add('hidden');
  } else {
    // Deferred – brief flash then auto-advance
    setTimeout(() => nextQuizQuestion(), 800);
  }

  // Update score display
  document.getElementById('quiz-score-display').textContent =
    `Score: ${q.answers.filter(a => a.correct).length} / ${q.current + 1}`;
}

function showExplanation(qObj, correct) {
  const panel = document.getElementById('explanation-panel');
  panel.innerHTML = `
    <strong>${correct ? '✅ Correct!' : '❌ Incorrect'}</strong>
    ${qObj.explanation}
    <div class="explanation-ref">📌 ${qObj.astmRef}</div>
  `;
  panel.classList.add('show');
  if (!correct) panel.classList.add('wrong');
}

function nextQuizQuestion() {
  state.quiz.current++;
  renderQuizQuestion();
}

function skipQuestion() {
  const q = state.quiz;
  const qObj = q.questions[q.current];
  q.answers.push({ questionId: qObj.id, selected: -1, correct: false });
  q.current++;
  renderQuizQuestion();
}

function finishQuiz() {
  state.quiz.finished = true;
  state.results = {
    source: 'quiz',
    questions: state.quiz.questions,
    answers: state.quiz.answers
  };
  showScreen('results');
  renderResults();
}

// ── MATCHING GAME ─────────────────────────────────────────────────────────
function startMatching() {
  const all = filteredMatching();
  if (all.length < 4) {
    showToast('Need more topics selected for matching. Try adding more.', 'error');
    return;
  }

  // Pick 6-8 pairs for a manageable game
  const pairsCount = Math.min(8, all.length);
  const selected = shuffle(all).slice(0, pairsCount);

  state.matching.pairs = selected;
  state.matching.terms = shuffle(selected.map(p => ({ id: p.id, text: p.term, type: 'term' })));
  state.matching.definitions = shuffle(selected.map(p => ({ id: p.id, text: p.definition, type: 'def' })));
  state.matching.selectedTerm = null;
  state.matching.selectedDef = null;
  state.matching.matched = new Set();
  state.matching.attempts = 0;

  showScreen('matching');
  renderMatchingBoard();
}

function renderMatchingBoard() {
  const m = state.matching;
  const total = m.pairs.length;
  const matched = m.matched.size;

  document.getElementById('match-progress').textContent = `Matched: ${matched} / ${total}`;
  document.getElementById('match-attempts').textContent = `Attempts: ${m.attempts}`;
  document.getElementById('match-progress-fill').style.width = `${(matched / total) * 100}%`;

  const termsList = document.getElementById('terms-list');
  const defsList  = document.getElementById('defs-list');

  termsList.innerHTML = m.terms.map(t => {
    const isMatched   = m.matched.has(t.id);
    const isSelected  = m.selectedTerm && m.selectedTerm.id === t.id && m.selectedTerm.type === 'term';
    return `<div class="match-item ${isMatched ? 'matched' : ''} ${isSelected ? 'selected' : ''}"
      id="term-${t.id}" onclick="selectMatchItem('term', '${t.id}')">
      ${t.text}
    </div>`;
  }).join('');

  defsList.innerHTML = m.definitions.map(d => {
    const isMatched   = m.matched.has(d.id);
    const isSelected  = m.selectedDef && m.selectedDef.id === d.id && m.selectedDef.type === 'def';
    return `<div class="match-item ${isMatched ? 'matched' : ''} ${isSelected ? 'selected' : ''}"
      id="def-${d.id}" onclick="selectMatchItem('def', '${d.id}')">
      ${d.text}
    </div>`;
  }).join('');
}

function selectMatchItem(type, id) {
  const m = state.matching;
  if (m.matched.has(id)) return;

  if (type === 'term') {
    m.selectedTerm = { id, type: 'term' };
  } else {
    m.selectedDef = { id, type: 'def' };
  }

  renderMatchingBoard();

  if (m.selectedTerm && m.selectedDef) {
    m.attempts++;
    if (m.selectedTerm.id === m.selectedDef.id) {
      // Correct match
      m.matched.add(m.selectedTerm.id);
      m.selectedTerm = null;
      m.selectedDef = null;
      showToast('✅ Correct match!', 'success');
      renderMatchingBoard();

      if (m.matched.size === m.pairs.length) {
        setTimeout(showMatchingComplete, 400);
      }
    } else {
      // Incorrect
      const termEl = document.getElementById(`term-${m.selectedTerm.id}`);
      const defEl  = document.getElementById(`def-${m.selectedDef.id}`);
      if (termEl) termEl.classList.add('incorrect-flash');
      if (defEl)  defEl.classList.add('incorrect-flash');
      showToast('Not a match, try again!', 'error');
      const sTerm = m.selectedTerm;
      const sDef  = m.selectedDef;
      setTimeout(() => {
        if (termEl) termEl.classList.remove('incorrect-flash');
        if (defEl)  defEl.classList.remove('incorrect-flash');
        m.selectedTerm = null;
        m.selectedDef  = null;
        renderMatchingBoard();
      }, 700);
    }
  }
}

function showMatchingComplete() {
  const accuracy = Math.round((state.matching.pairs.length / state.matching.attempts) * 100);
  document.getElementById('match-complete-pairs').textContent = state.matching.pairs.length;
  document.getElementById('match-complete-attempts').textContent = state.matching.attempts;
  document.getElementById('match-complete-accuracy').textContent = Math.min(100, accuracy) + '%';
  document.getElementById('match-complete').classList.remove('hidden');
  document.getElementById('matching-board').classList.add('hidden');
}

function nextMatchingRound() {
  document.getElementById('match-complete').classList.add('hidden');
  document.getElementById('matching-board').classList.remove('hidden');
  startMatching();
}

// ── PRACTICE EXAM MODE ─────────────────────────────────────────────────────
function startExam() {
  const all = filteredQuestions();
  const count = Math.min(state.settings.questionCount, all.length);
  state.exam.questions = shuffle(all).slice(0, count);
  state.exam.current = 0;
  state.exam.answers = new Array(count).fill(null);
  state.exam.elapsed = 0;
  state.exam.finished = false;

  if (state.exam.questions.length === 0) {
    showToast('No questions match your filters.', 'error');
    return;
  }

  showScreen('exam');
  renderExamQuestion();

  // Start timer
  if (state.settings.timedExam) {
    clearInterval(state.exam.timer);
    state.exam.timer = setInterval(() => {
      state.exam.elapsed++;
      updateExamTimer();
      if (state.exam.elapsed >= state.settings.examMinutes * 60) {
        finishExam(true);
      }
    }, 1000);
  } else {
    document.getElementById('exam-timer-wrap').classList.add('hidden');
  }
}

function updateExamTimer() {
  const remaining = state.settings.examMinutes * 60 - state.exam.elapsed;
  const mins = Math.floor(remaining / 60);
  const secs = remaining % 60;
  const display = `${mins}:${secs.toString().padStart(2,'0')}`;
  const timerEl = document.getElementById('exam-timer');
  timerEl.textContent = display;
  const pct = remaining / (state.settings.examMinutes * 60);
  timerEl.className = 'quiz-timer ' + (pct < .1 ? 'danger' : pct < .25 ? 'warning' : '');
}

function renderExamQuestion() {
  const e = state.exam;
  const qObj = e.questions[e.current];
  const topic = ACI_DATA.topics[qObj.topic];

  // Progress
  const answered = e.answers.filter(a => a !== null).length;
  document.getElementById('exam-progress-fill').style.width = `${((e.current + 1) / e.questions.length) * 100}%`;
  document.getElementById('exam-counter').textContent = `Q ${e.current + 1} / ${e.questions.length}`;
  document.getElementById('exam-answered-count').textContent = `Answered: ${answered}`;

  // Question
  const badge = document.getElementById('exam-astm-badge');
  badge.textContent = topic ? topic.abbr : qObj.topic;
  badge.style.cssText = getTopicStyle(qObj.topic);
  document.getElementById('exam-question-text').textContent = qObj.question;

  // Calculator button
  const examCalcBtn = document.getElementById('exam-calc-btn');
  if (isCalcQuestion(qObj)) {
    examCalcBtn.classList.remove('hidden');
    examCalcBtn.onclick = () => openCalculator(qObj.question);
  } else {
    examCalcBtn.classList.add('hidden');
  }

  // Options
  const letters = ['A','B','C','D','E'];
  const previousAnswer = e.answers[e.current];
  const optsList = document.getElementById('exam-options-list');
  optsList.innerHTML = qObj.options.map((opt, i) =>
    `<button class="option-btn ${previousAnswer === i ? 'selected' : ''}" onclick="selectExamOption(${i})" id="exam-opt-${i}">
      <span class="option-letter">${letters[i]}</span>
      <span>${opt}</span>
    </button>`
  ).join('');

  // Nav buttons
  document.getElementById('exam-prev-btn').disabled = e.current === 0;
  document.getElementById('exam-next-btn').textContent = e.current === e.questions.length - 1 ? 'Finish' : 'Next →';
  
  // Jump navigation
  renderExamNav();
}

function renderExamNav() {
  const e = state.exam;
  const navEl = document.getElementById('exam-jump-nav');
  navEl.innerHTML = e.questions.map((_, i) =>
    `<button class="exam-jump-btn ${e.answers[i] !== null ? 'answered' : ''} ${i === e.current ? 'current' : ''}"
      onclick="jumpToExamQ(${i})">${i + 1}</button>`
  ).join('');
}

function selectExamOption(idx) {
  state.exam.answers[state.exam.current] = idx;
  document.querySelectorAll('#exam-options-list .option-btn').forEach((btn, i) => {
    btn.classList.toggle('selected', i === idx);
  });
  renderExamNav();
}

function examPrev() {
  if (state.exam.current > 0) {
    state.exam.current--;
    renderExamQuestion();
  }
}

function examNext() {
  const e = state.exam;
  if (e.current < e.questions.length - 1) {
    e.current++;
    renderExamQuestion();
  } else {
    finishExam(false);
  }
}

function jumpToExamQ(idx) {
  state.exam.current = idx;
  renderExamQuestion();
}

function finishExam(timeUp = false) {
  clearInterval(state.exam.timer);
  state.exam.finished = true;

  const e = state.exam;
  // Build answers array matching questions
  const answersData = e.questions.map((q, i) => ({
    questionId: q.id,
    selected: e.answers[i],
    correct: e.answers[i] === q.correct
  }));

  state.results = {
    source: timeUp ? 'exam-timeout' : 'exam',
    questions: e.questions,
    answers: answersData
  };

  // Update session
  const correctCount = answersData.filter(a => a.correct).length;
  state.session.totalAnswered += answersData.filter(a => a.selected !== null).length;
  state.session.correct += correctCount;
  saveSession();

  if (timeUp) showToast('⏰ Time\'s up!', 'warning');
  showScreen('results');
  renderResults();
}

// ── LEARN MODE ─────────────────────────────────────────────────────────────
function startLearnMode() {
  showScreen('learn');
  renderLearnMode('');
}

function renderLearnMode(searchQuery) {
  const q = searchQuery.toLowerCase();
  const container = document.getElementById('learn-content');

  const grouped = {};
  ACI_DATA.flashcards.forEach(card => {
    if (!state.settings.topics.includes(card.topic)) return;
    if (q && !card.question.toLowerCase().includes(q) && !card.answer.toLowerCase().includes(q)) return;
    if (!grouped[card.topic]) grouped[card.topic] = [];
    grouped[card.topic].push(card);
  });

  if (Object.keys(grouped).length === 0) {
    container.innerHTML = `<div class="empty-state">
      <div class="empty-state-icon">🔍</div>
      <h3>No results found</h3>
      <p>Try a different search term or adjust your topic filters.</p>
    </div>`;
    return;
  }

  container.innerHTML = Object.entries(grouped).map(([topicKey, cards]) => {
    const topic = ACI_DATA.topics[topicKey];
    return `<div class="learn-group">
      <div class="learn-group-header" style="background:${topic.bg};color:${topic.color}"
        onclick="toggleLearnGroup(this)">
        <span>${topic.name}</span>
        <span class="learn-group-count">${cards.length} cards</span>
        <span>▼</span>
      </div>
      <div class="learn-group-body">
        ${cards.map(card => `
          <div class="learn-card" onclick="toggleLearnCard(this)">
            <div class="learn-card-q">${card.question}</div>
            <div class="learn-card-a">
              <strong style="color:${topic.color}">${card.answer}</strong>
            </div>
            <div class="learn-card-extras">
              <div class="card-detail card-detail-explanation">
                <span class="card-detail-label">💡 Why</span>${card.explanation}
              </div>
              <div class="card-detail card-detail-astm">
                <span class="card-detail-label">📌 ASTM Reference</span>${card.astmRef}
              </div>
              <div class="card-detail card-detail-trick">
                <span class="card-detail-label">🧠 Memory Trick</span>${card.memoryTrick}
              </div>
            </div>
          </div>`).join('')}
      </div>
    </div>`;
  }).join('');
}

function toggleLearnCard(el) {
  const ansEl     = el.querySelector('.learn-card-a');
  const extrasEl  = el.querySelector('.learn-card-extras');
  const showing   = ansEl.classList.contains('show');
  ansEl.classList.toggle('show', !showing);
  extrasEl.classList.toggle('show', !showing);
}

function toggleLearnGroup(headerEl) {
  const body = headerEl.nextElementSibling;
  body.style.display = body.style.display === 'none' ? '' : 'none';
  const arrow = headerEl.querySelector('span:last-child');
  if (arrow) arrow.textContent = body.style.display === 'none' ? '▶' : '▼';
}

// ── RESULTS SCREEN ─────────────────────────────────────────────────────────
function renderResults() {
  const r = state.results;
  const total    = r.questions.length;
  const answered = r.answers.filter(a => a.selected !== null && a.selected !== undefined && a.selected >= 0).length;
  const correct  = r.answers.filter(a => a.correct).length;
  const pct      = total > 0 ? Math.round(correct / total * 100) : 0;
  const pass     = pct >= 70;

  // Score circle
  document.getElementById('results-pct').textContent = pct + '%';
  document.querySelector('.results-score-circle').style.setProperty('--score-pct', `${pct}%`);

  // Grade
  const gradeEl = document.getElementById('results-grade');
  let grade = pct >= 90 ? 'Excellent! 🏆' : pct >= 80 ? 'Great Job! ✅' : pct >= 70 ? 'Passing ✅' : pct >= 60 ? 'Keep Studying 📚' : 'Needs Work 💪';
  gradeEl.textContent = grade;
  gradeEl.className = 'results-grade ' + (pass ? 'pass' : 'fail');

  document.getElementById('result-correct').textContent  = correct;
  document.getElementById('result-wrong').textContent    = answered - correct;
  document.getElementById('result-skipped').textContent  = total - answered;
  document.getElementById('result-total').textContent    = total;

  // Review list
  const reviewEl = document.getElementById('results-review-list');
  reviewEl.innerHTML = r.questions.map((q, i) => {
    const ans = r.answers[i];
    const isCorrect = ans && ans.correct;
    const isSkipped = !ans || ans.selected === null || ans.selected === -1;
    const letters = ['A','B','C','D','E'];
    const selectedText = (!isSkipped && ans.selected >= 0)
      ? `${letters[ans.selected]}. ${q.options[ans.selected]}` : 'Skipped';

    return `<div class="review-item ${isCorrect ? 'correct' : 'incorrect'}">
      <div class="review-item-header">
        <span class="review-status-icon">${isCorrect ? '✅' : isSkipped ? '⏭️' : '❌'}</span>
        <div class="review-question">${q.question}</div>
      </div>
      <div class="review-detail">
        ${!isCorrect ? `<span class="yours">Your answer: ${selectedText}</span><br>` : ''}
        <span class="right">✔ ${letters[q.correct]}. ${q.options[q.correct]}</span><br>
        <span style="color:var(--text-muted);font-size:.8rem">${q.explanation}</span>
      </div>
    </div>`;
  }).join('');
}

function retryWrong() {
  const r = state.results;
  const wrongQuestions = r.questions.filter((q, i) => !r.answers[i] || !r.answers[i].correct);
  if (wrongQuestions.length === 0) {
    showToast('You got everything right! 🎉', 'success');
    return;
  }
  state.quiz.questions = shuffle(wrongQuestions);
  state.quiz.current = 0;
  state.quiz.answers = [];
  state.quiz.started = true;
  state.quiz.finished = false;
  showScreen('quiz');
  renderQuizQuestion();
}

// ── CALCULATOR ─────────────────────────────────────────────────────────────

// Formula definitions
const CALC_FORMULAS = [
  {
    id: 'density',
    label: 'Density',
    icon: '⚖️',
    title: 'Unit Weight / Density',
    formula: 'Density = (Filled − Empty) ÷ Volume',
    astm: 'ASTM C138 §10.1',
    fields: [
      { id: 'filled', label: 'Mass of Filled Measure', unit: 'lb', hint: 'Scale reading with concrete' },
      { id: 'empty',  label: 'Mass of Empty Measure',  unit: 'lb', hint: 'Tare weight of container' },
      { id: 'vol',    label: 'Volume of Measure',       unit: 'ft³', hint: 'Calibrated container volume, e.g. 0.25' }
    ],
    calc(v) {
      const net = v.filled - v.empty;
      const d   = net / v.vol;
      return {
        result: d.toFixed(2),
        unit: 'lb/ft³',
        steps: [
          `Net mass of concrete = ${v.filled} − ${v.empty} = <strong>${net.toFixed(2)} lb</strong>`,
          `Density = ${net.toFixed(2)} ÷ ${v.vol} = <strong>${d.toFixed(2)} lb/ft³</strong>`
        ]
      };
    },
    keywords: ['density', 'unit weight', 'filled', 'empty', 'measure']
  },
  {
    id: 'yield',
    label: 'Yield',
    icon: '📦',
    title: 'Concrete Yield',
    formula: 'Yield = Total Batch Mass ÷ Density',
    astm: 'ASTM C138 §11.1',
    fields: [
      { id: 'batch',   label: 'Total Batch Mass', unit: 'lb', hint: 'Sum of all materials per batch' },
      { id: 'density', label: 'Measured Density',  unit: 'lb/ft³', hint: 'From unit weight test' }
    ],
    calc(v) {
      const y    = v.batch / v.density;
      const yd3  = (y / 27).toFixed(4);
      return {
        result: y.toFixed(2),
        unit: 'ft³',
        steps: [
          `Yield = ${v.batch} ÷ ${v.density} = <strong>${y.toFixed(2)} ft³</strong>`,
          `In cubic yards: ${y.toFixed(2)} ÷ 27 = <strong>${yd3} yd³</strong>`
        ]
      };
    },
    keywords: ['yield', 'batch', 'total batch']
  },
  {
    id: 'rel-yield',
    label: 'Rel. Yield',
    icon: '📊',
    title: 'Relative Yield',
    formula: 'Relative Yield = Measured Yield ÷ Design Yield',
    astm: 'ASTM C138 §11.2',
    fields: [
      { id: 'measured', label: 'Measured Yield', unit: 'ft³', hint: 'Calculated from batch/density' },
      { id: 'design',   label: 'Design Yield',   unit: 'ft³', hint: 'Specified volume per batch' }
    ],
    calc(v) {
      const ry = v.measured / v.design;
      const interp = ry > 1.0 ? 'More volume than designed (mix may be lighter / more air).' :
                     ry < 1.0 ? 'Less volume than designed (mix may be denser / less air).' :
                     'Exactly as designed.';
      return {
        result: ry.toFixed(4),
        unit: '',
        steps: [
          `Relative Yield = ${v.measured} ÷ ${v.design} = <strong>${ry.toFixed(4)}</strong>`,
          `Interpretation: ${interp}`
        ]
      };
    },
    keywords: ['relative yield', 'design yield', 'measured yield']
  },
  {
    id: 'air',
    label: 'Air % (Grav.)',
    icon: '💨',
    title: 'Gravimetric Air Content',
    formula: 'A (%) = [(T − D) ÷ T] × 100',
    astm: 'ASTM C138 §12.1',
    fields: [
      { id: 'theoretical', label: 'Theoretical Air-Free Density (T)', unit: 'lb/ft³', hint: 'Calculated from mix design, no air' },
      { id: 'measured',    label: 'Measured Density (D)',              unit: 'lb/ft³', hint: 'From unit weight test' }
    ],
    calc(v) {
      const diff = v.theoretical - v.measured;
      const air  = (diff / v.theoretical) * 100;
      return {
        result: air.toFixed(2),
        unit: '%',
        steps: [
          `Difference = ${v.theoretical} − ${v.measured} = <strong>${diff.toFixed(2)} lb/ft³</strong>`,
          `Air % = (${diff.toFixed(2)} ÷ ${v.theoretical}) × 100 = <strong>${air.toFixed(2)}%</strong>`
        ]
      };
    },
    keywords: ['air content', 'gravimetric', 'theoretical', 'air-free']
  },
  {
    id: 'cement',
    label: 'Cement Factor',
    icon: '🏗️',
    title: 'Cement Factor',
    formula: 'Cement Factor = Cement Mass ÷ Yield',
    astm: 'ASTM C138 §11.3',
    fields: [
      { id: 'cement', label: 'Cement Mass per Batch', unit: 'lb', hint: 'Batch weight of cement only' },
      { id: 'yield',  label: 'Measured Yield',         unit: 'ft³', hint: 'Volume of concrete produced' }
    ],
    calc(v) {
      const cf   = v.cement / v.yield;
      const sks  = (cf / 94).toFixed(2); // 94 lb/sack
      return {
        result: cf.toFixed(2),
        unit: 'lb/ft³',
        steps: [
          `Cement Factor = ${v.cement} ÷ ${v.yield} = <strong>${cf.toFixed(2)} lb/ft³</strong>`,
          `Equivalent sacks (94 lb each): ${cf.toFixed(2)} ÷ 94 × 27 = <strong>${(cf / 94 * 27).toFixed(2)} sacks/yd³</strong>`
        ]
      };
    },
    keywords: ['cement factor', 'cement', 'sack']
  }
];

function isCalcQuestion(qObj) {
  if (qObj.topic === 'CALC') return true;
  const text = (qObj.question + ' ' + (qObj.options || []).join(' ')).toLowerCase();
  return /\blb\b|lb\/ft|ft³|density|yield|air content|cement factor|batch weight|gravimetric/.test(text);
}

function detectFormula(questionText) {
  const text = questionText.toLowerCase();
  if (/relative yield/.test(text))                             return 'rel-yield';
  if (/yield/.test(text))                                      return 'yield';
  if (/density|unit weight|filled.*empty|empty.*filled/.test(text)) return 'density';
  if (/air content|gravimetric|theoretical/.test(text))        return 'air';
  if (/cement factor/.test(text))                              return 'cement';
  return 'density'; // default
}

let activeCalcId = 'density';

function openCalculator(questionText) {
  activeCalcId = detectFormula(questionText || '');
  renderCalcModal();
  document.getElementById('calc-overlay').classList.add('open');
  document.getElementById('calc-modal').classList.add('open');
}

function closeCalculator() {
  document.getElementById('calc-overlay').classList.remove('open');
  document.getElementById('calc-modal').classList.remove('open');
}

function renderCalcModal() {
  // Tabs
  const tabsEl = document.getElementById('calc-tabs');
  tabsEl.innerHTML = CALC_FORMULAS.map(f =>
    `<button class="calc-tab ${f.id === activeCalcId ? 'active' : ''}"
      onclick="switchCalcTab('${f.id}')">${f.icon} ${f.label}</button>`
  ).join('');

  renderCalcBody();
}

function switchCalcTab(id) {
  activeCalcId = id;
  document.querySelectorAll('.calc-tab').forEach(t => {
    t.classList.toggle('active', t.textContent.includes(CALC_FORMULAS.find(f=>f.id===id).label));
  });
  renderCalcBody();
}

function renderCalcBody() {
  const f = CALC_FORMULAS.find(f => f.id === activeCalcId);
  if (!f) return;

  const bodyEl = document.getElementById('calc-body');
  bodyEl.innerHTML = `
    <div class="calc-formula-display">
      <div class="calc-formula-title">${f.icon} ${f.title}</div>
      <div class="calc-formula-text">${f.formula}</div>
      <div class="calc-astm-ref">📌 ${f.astm}</div>
    </div>

    <div class="calc-fields">
      ${f.fields.map(field => `
        <div class="calc-field-group">
          <label class="calc-field-label">${field.label} <span class="calc-unit">${field.unit}</span></label>
          <input type="number" class="calc-input" id="calc-${field.id}"
            placeholder="${field.hint}" step="any" oninput="runCalculation()">
        </div>
      `).join('')}
    </div>

    <button class="btn btn-primary calc-go-btn" onclick="runCalculation()">= Calculate</button>

    <div class="calc-result" id="calc-result" style="display:none"></div>
    <div class="calc-steps" id="calc-steps" style="display:none"></div>
  `;
}

function runCalculation() {
  const f = CALC_FORMULAS.find(f => f.id === activeCalcId);
  if (!f) return;

  const values = {};
  let allFilled = true;
  for (const field of f.fields) {
    const input = document.getElementById(`calc-${field.id}`);
    if (!input) { allFilled = false; break; }
    const val = parseFloat(input.value);
    if (isNaN(val) || val === 0) { allFilled = false; break; }
    values[field.id] = val;
  }

  const resultEl = document.getElementById('calc-result');
  const stepsEl  = document.getElementById('calc-steps');

  if (!allFilled) {
    resultEl.style.display = 'none';
    stepsEl.style.display  = 'none';
    return;
  }

  try {
    const { result, unit, steps } = f.calc(values);
    resultEl.innerHTML = `
      <span class="calc-result-label">Result</span>
      <span class="calc-result-value">${result} <span class="calc-result-unit">${unit}</span></span>
    `;
    resultEl.style.display = 'flex';

    stepsEl.innerHTML = `
      <div class="calc-steps-label">📐 Step-by-Step</div>
      ${steps.map(s => `<div class="calc-step">→ ${s}</div>`).join('')}
    `;
    stepsEl.style.display = 'block';
  } catch(e) {
    resultEl.innerHTML = `<span class="calc-result-label" style="color:var(--danger)">Check your inputs</span>`;
    resultEl.style.display = 'flex';
    stepsEl.style.display = 'none';
  }
}

function clearCalcInputs() {
  document.querySelectorAll('.calc-input').forEach(i => i.value = '');
  document.getElementById('calc-result').style.display = 'none';
  document.getElementById('calc-steps').style.display  = 'none';
}

// ── INIT ───────────────────────────────────────────────────────────────────
function init() {
  loadSession();
  renderHome();
  showScreen('home');

  // Nav back button
  document.getElementById('nav-back-btn').addEventListener('click', () => {
    // Stop exam timer if running
    if (state.screen === 'exam') clearInterval(state.exam.timer);
    showScreen('home');
    renderHome();
  });

  // Logo click → home
  document.getElementById('nav-logo').addEventListener('click', () => {
    if (state.screen === 'exam') clearInterval(state.exam.timer);
    showScreen('home');
    renderHome();
  });

  // Settings
  document.getElementById('nav-settings-btn').addEventListener('click', openSettings);
  document.getElementById('settings-overlay').addEventListener('click', closeSettings);
  document.getElementById('settings-close-btn').addEventListener('click', closeSettings);

  // Calculator overlay close (click outside modal)
  document.getElementById('calc-overlay').addEventListener('click', closeCalculator);

  // Settings – feedback mode
  document.querySelectorAll('.radio-option[data-feedback]').forEach(el => {
    el.addEventListener('click', () => {
      state.settings.feedbackMode = el.dataset.feedback;
      document.querySelectorAll('.radio-option[data-feedback]').forEach(e => {
        e.classList.toggle('selected', e === el);
        e.querySelector('input').checked = e === el;
      });
      saveSession();
    });
  });

  // Settings – difficulty
  document.querySelectorAll('.radio-option[data-difficulty]').forEach(el => {
    el.addEventListener('click', () => {
      state.settings.difficulty = el.dataset.difficulty;
      document.querySelectorAll('.radio-option[data-difficulty]').forEach(e => {
        e.classList.toggle('selected', e === el);
        e.querySelector('input').checked = e === el;
      });
      saveSession();
    });
  });

  // Settings – question count slider
  const qcInput = document.getElementById('setting-qcount');
  const qcLabel = document.getElementById('setting-qcount-label');
  if (qcInput) {
    qcInput.addEventListener('input', () => {
      state.settings.questionCount = parseInt(qcInput.value);
      if (qcLabel) qcLabel.textContent = qcInput.value;
      saveSession();
    });
  }

  // Settings – shuffle toggle
  const shuffleInput = document.getElementById('setting-shuffle');
  if (shuffleInput) {
    shuffleInput.addEventListener('change', () => {
      state.settings.shuffled = shuffleInput.checked;
      saveSession();
    });
  }

  // Settings – timed exam toggle
  const timedInput = document.getElementById('setting-timed');
  if (timedInput) {
    timedInput.addEventListener('change', () => {
      state.settings.timedExam = timedInput.checked;
      saveSession();
    });
  }

  // Settings – exam minutes
  const minInput = document.getElementById('setting-minutes');
  const minLabel = document.getElementById('setting-minutes-label');
  if (minInput) {
    minInput.addEventListener('input', () => {
      state.settings.examMinutes = parseInt(minInput.value);
      if (minLabel) minLabel.textContent = minInput.value;
      saveSession();
    });
  }

  // Settings – topic checkboxes
  document.querySelectorAll('.topic-check[data-topic]').forEach(el => {
    el.addEventListener('click', () => {
      const topic = el.dataset.topic;
      const idx = state.settings.topics.indexOf(topic);
      if (idx > -1) {
        if (state.settings.topics.length > 1) state.settings.topics.splice(idx, 1);
      } else {
        state.settings.topics.push(topic);
      }
      el.classList.toggle('active', state.settings.topics.includes(topic));
      saveSession();
      renderHome();
    });
  });

  // Flip card click
  document.getElementById('flip-card').addEventListener('click', flipCard);

  // Learn search
  document.getElementById('learn-search').addEventListener('input', (e) => {
    renderLearnMode(e.target.value);
  });

  // Initialize settings UI
  renderSettingsUI();
}

document.addEventListener('DOMContentLoaded', init);
