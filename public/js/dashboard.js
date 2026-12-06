// Titles follow the syllabus plan for Module 3.
// Only set 1 has content so far; the others are marked "Coming soon".
const SETS = [
  { id: 1, title: 'Syntax, connectives and precedence', ready: true },
  { id: 2, title: 'Semantics and truth tables', ready: false },
  { id: 3, title: 'Equivalences and laws', ready: false },
  { id: 4, title: 'Validity, entailment and model checking', ready: false },
  { id: 5, title: 'Reasoning patterns and inference rules', ready: false },
  { id: 6, title: 'Knowledge bases and the Wumpus world', ready: false },
];

function statusText(summary) {
  if (!summary) return 'Not attempted yet';
  const date = new Date(summary.lastCompleted + 'Z').toLocaleDateString();
  return `Best: ${summary.bestScore}/${summary.total} · ${summary.attempts} attempt${summary.attempts > 1 ? 's' : ''} · last on ${date}`;
}

function renderSets(progressBySet) {
  const container = document.getElementById('sets');
  container.replaceChildren();

  for (const set of SETS) {
    const card = document.createElement('div');
    card.className = 'set-card' + (set.ready ? '' : ' locked');

    const heading = document.createElement('h3');
    heading.textContent = `Set ${set.id}: ${set.title}`;

    const status = document.createElement('p');
    status.className = 'muted';
    status.textContent = set.ready ? statusText(progressBySet[set.id]) : 'Coming soon';

    card.append(heading, status);

    if (set.ready) {
      const actions = document.createElement('div');
      actions.className = 'actions';
      actions.innerHTML = `
        <a href="/learn.html?set=${set.id}">Learn</a>
        <a href="/quiz.html?set=${set.id}">Quiz</a>`;
      card.append(actions);
    }

    container.append(card);
  }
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

  const attempted = Object.keys(progressBySet).length;
  document.getElementById('overall').textContent =
    `Sets attempted: ${attempted} of ${SETS.length}`;

  renderSets(progressBySet);
}

loadDashboard();