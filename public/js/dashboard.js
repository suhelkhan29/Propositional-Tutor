const PASS_MARK = 0.7; // 70% to complete a set and unlock the next

const SETS = [
  { id: 1, title: 'Syntax, connectives and precedence', ready: true },
  { id: 2, title: 'Semantics and truth tables', ready: true },
  { id: 3, title: 'Equivalences and laws', ready: true },
  { id: 4, title: 'Validity, entailment and model checking', ready: true },
  { id: 5, title: 'Reasoning patterns and inference rules', ready: false },
  { id: 6, title: 'Knowledge bases and the Wumpus world', ready: false },
];

const BADGE = {
  completed: 'Completed',
  'in-progress': 'In progress',
  open: 'Not started',
  locked: 'Locked',
  soon: 'Coming soon',
};

function lockIcon() {
  const lock = document.createElement('span');
  lock.className = 'lock-float';
  lock.setAttribute('aria-hidden', 'true');
  lock.innerHTML = `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>`;
  return lock;
}

function isCompleted(summary) {
  return Boolean(summary) && summary.bestScore / summary.total >= PASS_MARK;
}

// Returns one of: soon, locked, completed, in-progress, open
function stateFor(set, progressBySet) {
  if (!set.ready) return 'soon';

  const unlocked = set.id === 1 || isCompleted(progressBySet[set.id - 1]);
  if (!unlocked) return 'locked';

  const summary = progressBySet[set.id];
  if (isCompleted(summary)) return 'completed';
  if (summary) return 'in-progress';
  return 'open';
}

function statusText(state, set, summary) {
  if (state === 'soon') return 'Coming soon';
  if (state === 'locked') return `Pass Set ${set.id - 1} with 70% to unlock`;
  if (!summary) return 'Not attempted yet';

  const date = new Date(summary.lastCompleted + 'Z').toLocaleDateString();
  const attempts = `${summary.attempts} attempt${summary.attempts > 1 ? 's' : ''}`;
  const hint = state === 'in-progress' ? ' · needs 70% to pass' : '';
  return `Best: ${summary.bestScore}/${summary.total} · ${attempts} · ${date}${hint}`;
}

function renderSets(progressBySet) {
  const container = document.getElementById('sets');
  container.replaceChildren();

  for (const set of SETS) {
    const state = stateFor(set, progressBySet);
    const summary = progressBySet[set.id];

    const card = document.createElement('article');
    card.className = `set-card state-${state}`;

    const top = document.createElement('div');
    top.className = 'set-top';

    const num = document.createElement('span');
    num.className = 'set-num';
    num.textContent = set.id;

    const badge = document.createElement('span');
    badge.className = 'badge';
    badge.textContent = BADGE[state];

    top.append(num, badge);

    const heading = document.createElement('h3');
    heading.textContent = `Set ${set.id}: ${set.title}`;

    const status = document.createElement('p');
    status.className = 'status';
    status.textContent = statusText(state, set, summary);

    card.append(top, heading, status);

    if (state === 'completed' || state === 'in-progress' || state === 'open') {
      const actions = document.createElement('div');
      actions.className = 'actions';
      actions.innerHTML = `
        <a class="btn-link" href="/learn.html?set=${set.id}">Learn</a>
        <a class="btn-link primary" href="/quiz.html?set=${set.id}">Quiz</a>`;
      card.append(actions);
      } else if (state === 'locked') {
      const actions = document.createElement('div');
      actions.className = 'actions';
      actions.innerHTML = `
        <span class="btn-link disabled">Learn</span>
        <span class="btn-link disabled">Quiz</span>`;
      card.append(actions, lockIcon());
    }

    container.append(card);
  }
}

function renderOverall(progressBySet) {
  const completed = SETS.filter((set) => stateFor(set, progressBySet) === 'completed').length;
  const pct = Math.round((completed / SETS.length) * 100);

  document.getElementById('overallText').textContent =
    `Sets completed: ${completed} of ${SETS.length}`;
  document.getElementById('overallPct').textContent = `${pct}%`;
  document.getElementById('overallFill').style.width = `${pct}%`;
}

async function loadDashboard() {
  const res = await fetch('/api/progress', { credentials: 'same-origin' });
  if (res.status === 401) {
    window.location.replace('/login.html');
    return;
  }
  const data = await res.json();

  const progressBySet = {};
  for (const item of data.sets) progressBySet[item.setId] = item;

  renderOverall(progressBySet);
  renderSets(progressBySet);
}

loadDashboard();