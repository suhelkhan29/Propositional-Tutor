const setId = Number(new URLSearchParams(window.location.search).get('set')) || 1;

const $ = (id) => document.getElementById(id);
const setLabel = $('setLabel');
const counter = $('counter');
const questionText = $('questionText');
const answersEl = $('answers');
const feedback = $('feedback');
const checkBtn = $('checkBtn');
const nextBtn = $('nextBtn');
const quizEl = $('quiz');
const resultEl = $('result');

let questions = [];
let index = 0;
let score = 0;
let answer = null; // selected value for the current question

function currentQuestion() {
  return questions[index];
}

function updateCounter() {
  counter.textContent = `Question ${index + 1} of ${questions.length} · Score: ${score}`;
}

function addChoice(name, value, text) {
  const label = document.createElement('label');
  label.className = 'choice';

  const input = document.createElement('input');
  input.type = 'radio';
  input.name = name;
  input.addEventListener('change', () => {
    answer = value;
    checkBtn.disabled = false;
  });

  label.append(input, document.createTextNode(text));
  answersEl.append(label);
}

function renderMcq(q) {
  q.options.forEach((option, i) => addChoice('mcq', i, option));
}

function renderTrueFalse() {
  addChoice('tf', true, 'True');
  addChoice('tf', false, 'False');
}

function matchComplete(q) {
  return q.left.every((left) => answer[left]);
}

function renderMatch(q) {
  answer = {};
  for (const left of q.left) {
    const row = document.createElement('div');
    row.className = 'match-row';

    const span = document.createElement('span');
    span.textContent = left;

    const select = document.createElement('select');
    select.append(new Option('Choose...', ''));
    for (const right of q.right) {
      select.append(new Option(right, right));
    }

    select.addEventListener('change', () => {
      answer[left] = select.value;
      checkBtn.disabled = !matchComplete(q);
    });

    row.append(span, select);
    answersEl.append(row);
  }
}

function showQuestion() {
  const q = currentQuestion();
  answer = null;
  updateCounter();
  questionText.textContent = q.question;
  answersEl.replaceChildren();
  feedback.textContent = '';
  feedback.className = 'feedback';

  if (q.type === 'mcq') renderMcq(q);
  else if (q.type === 'truefalse') renderTrueFalse();
  else if (q.type === 'match') renderMatch(q);

  checkBtn.hidden = false;
  checkBtn.disabled = true;
  nextBtn.hidden = true;
  nextBtn.textContent = index === questions.length - 1 ? 'See result' : 'Next';
}

function lockInputs() {
  answersEl.querySelectorAll('input, select').forEach((el) => {
    el.disabled = true;
  });
}

async function checkAnswer() {
  const q = currentQuestion();
  checkBtn.disabled = true;

  const res = await fetch(`/api/quiz/${setId}/check`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'same-origin',
    body: JSON.stringify({ questionId: q.id, answer }),
  });
  const data = await res.json();

  if (!res.ok) {
    feedback.textContent = data.error || 'Could not check this answer.';
    checkBtn.disabled = false;
    return;
  }

  if (data.correct) score++;
  feedback.className = `feedback ${data.correct ? 'correct' : 'wrong'}`;
  feedback.textContent = data.correct
    ? `Correct. ${data.explanation}`
    : `Not quite. The correct answer is: ${data.correctAnswer}. ${data.explanation}`;

  lockInputs();
  updateCounter();
  checkBtn.hidden = true;
  nextBtn.hidden = false;
}

function next() {
  index++;
  if (index >= questions.length) {
    showResult();
    return;
  }
  showQuestion();
}

function showResult() {
  quizEl.hidden = true;
  resultEl.hidden = false;
  $('finalScore').textContent = `${score} out of ${questions.length}`;
  saveResult();
}

async function saveResult() {
  const status = $('saveStatus');
  status.textContent = 'Saving your progress...';

  try {
    const res = await fetch(`/api/progress/${setId}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'same-origin',
      body: JSON.stringify({ score, total: questions.length }),
    });
    status.textContent = res.ok ? 'Progress saved.' : 'Could not save progress.';
  } catch (err) {
    status.textContent = 'Network error. Progress was not saved.';
  }
}

async function loadQuiz() {
  try {
    const res = await fetch(`/api/quiz/${setId}/questions`, { credentials: 'same-origin' });
    if (res.status === 401) {
      window.location.replace('/login.html');
      return;
    }
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Could not load the quiz.');
    if (!data.questions.length) throw new Error('This set has no questions yet.');

    setLabel.textContent = data.title;
    questions = data.questions;
    showQuestion();
  } catch (err) {
    setLabel.textContent = 'Quiz unavailable';
    questionText.textContent = err.message;
    checkBtn.hidden = true;
    nextBtn.hidden = true;
  }
}

checkBtn.addEventListener('click', checkAnswer);
nextBtn.addEventListener('click', next);
$('retryBtn').addEventListener('click', () => window.location.reload());

loadQuiz();