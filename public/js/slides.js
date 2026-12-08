const setId = Number(new URLSearchParams(window.location.search).get('set')) || 1;

const setLabel = document.getElementById('setLabel');
const titleEl = document.getElementById('slideTitle');
const bodyEl = document.getElementById('slideBody');
const counter = document.getElementById('counter');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const dotsEl = document.getElementById('dots');

let slides = [];
let current = 0;

function renderDots() {
  dotsEl.replaceChildren();
  slides.forEach((_, i) => {
    const dot = document.createElement('span');
    dot.className = 'dot' + (i === current ? ' active' : i < current ? ' done' : '');
    dotsEl.append(dot);
  });
}

function render() {
  const slide = slides[current];
  titleEl.textContent = slide.title;
  bodyEl.replaceChildren();

  for (const text of slide.paragraphs || []) {
    const p = document.createElement('p');
    p.textContent = text;
    bodyEl.append(p);
  }

  if (slide.points && slide.points.length) {
    const ul = document.createElement('ul');
    for (const point of slide.points) {
      const li = document.createElement('li');
      li.textContent = point;
      ul.append(li);
    }
    bodyEl.append(ul);
  }

  counter.textContent = `Slide ${current + 1} of ${slides.length}`;
  prevBtn.disabled = current === 0;
  nextBtn.textContent = current === slides.length - 1 ? 'Finish' : 'Next';
  nextBtn.disabled = false;
  renderDots();
}

function next() {
  if (!slides.length) return;
  if (current === slides.length - 1) {
        window.location.href = `/quiz.html?set=${setId}`; // Phase 3 will send the student to the quiz here
    return;
  }
  current++;
  render();
}

function prev() {
  if (!slides.length || current === 0) return;
  current--;
  render();
}

async function loadSet() {
  try {
    const res = await fetch(`/api/content/sets/${setId}`, { credentials: 'same-origin' });
    if (res.status === 401) {
      window.location.replace('/login.html');
      return;
    }
    if (!res.ok) {
      const data = await res.json();
      throw new Error(data.error || 'Could not load this lesson.');
    }
    const data = await res.json();
    setLabel.textContent = data.title;
    slides = data.slides;
    render();
  } catch (err) {
    setLabel.textContent = 'Lesson unavailable';
    titleEl.textContent = 'Could not load the lesson';
    bodyEl.textContent = err.message;
  }
}

prevBtn.addEventListener('click', prev);
nextBtn.addEventListener('click', next);
document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') next();
  if (e.key === 'ArrowLeft') prev();
});

loadSet();