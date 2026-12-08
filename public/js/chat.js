(function () {
  const SPARK = '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M12 2l1.8 5.2L19 9l-5.2 1.8L12 16l-1.8-5.2L5 9l5.2-1.8L12 2z"/><path d="M19 14l.9 2.1L22 17l-2.1.9L19 20l-.9-2.1L16 17l2.1-.9L19 14z"/></svg>';
  const SEND = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4 20-7z"/></svg>';

  const STARTERS = [
    'What is the difference between ∧ and ∨?',
    'Explain Modus Ponens',
    'When is P ⇒ Q false?',
  ];

  // Build the panel
  const panel = document.createElement('div');
  panel.id = 'tutor-chat';
  panel.innerHTML = `
    <div id="tutor-box" hidden>
      <div id="tutor-head">
        <div class="tutor-title">
          <span class="tutor-spark">${SPARK}</span>
          <div>
            <strong>Logic Tutor</strong>
            <span class="tutor-sub">Module 3 · Propositional logic</span>
          </div>
        </div>
        <button id="tutor-close" type="button" aria-label="Close tutor">×</button>
      </div>
      <div id="tutor-log" aria-live="polite"></div>
      <form id="tutor-form">
        <input id="tutor-input" type="text" maxlength="500" placeholder="Ask about Module 3..." autocomplete="off" required>
        <button type="submit" class="send-btn" aria-label="Send">${SEND}</button>
      </form>
    </div>
    <button id="tutor-toggle" type="button"><span class="tutor-spark">${SPARK}</span>Ask the Tutor</button>`;
  document.body.append(panel);

  const toggle = panel.querySelector('#tutor-toggle');
  const box = panel.querySelector('#tutor-box');
  const closeBtn = panel.querySelector('#tutor-close');
  const log = panel.querySelector('#tutor-log');
  const form = panel.querySelector('#tutor-form');
  const input = panel.querySelector('#tutor-input');
  const sendBtn = form.querySelector('button[type="submit"]');

  const history = []; // kept in memory for this page visit
  let greeted = false;
  let startersEl = null;

  // textContent (not innerHTML) stops model output from running as HTML
  function addBubble(role, text) {
    const div = document.createElement('div');
    div.className = `bubble ${role}`;
    div.textContent = text;
    log.append(div);
    log.scrollTop = log.scrollHeight;
    return div;
  }

  function addTyping() {
    const div = document.createElement('div');
    div.className = 'bubble bot typing';
    div.setAttribute('aria-label', 'Tutor is typing');
    div.innerHTML = '<span></span><span></span><span></span>';
    log.append(div);
    log.scrollTop = log.scrollHeight;
    return div;
  }

  function showGreeting() {
    addBubble('bot', 'Hi! I am your Module 3 tutor. Ask me anything about propositional logic.');

    startersEl = document.createElement('div');
    startersEl.className = 'chips';
    for (const text of STARTERS) {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'chip';
      chip.textContent = text;
      chip.addEventListener('click', () => {
        input.value = text;
        form.requestSubmit();
      });
      startersEl.append(chip);
    }
    log.append(startersEl);
  }

  function expand() {
    panel.classList.add('expanded');
    document.body.classList.add('tutor-expanded');
    toggle.hidden = true;
  }

  function collapse() {
    panel.classList.remove('expanded');
    document.body.classList.remove('tutor-expanded');
    toggle.hidden = false;
    box.hidden = true;
  }

  function open() {
    box.hidden = false;
    if (history.length) expand(); // returning to an ongoing chat opens it large
    if (!greeted) {
      showGreeting();
      greeted = true;
    }
    input.focus();
  }

  toggle.addEventListener('click', open);
  closeBtn.addEventListener('click', collapse);

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const text = input.value.trim();
    if (!text) return;

    expand(); // first question enlarges the panel
    if (startersEl) {
      startersEl.remove();
      startersEl = null;
    }

    input.value = '';
    addBubble('user', text);
    history.push({ role: 'user', content: text });

    sendBtn.disabled = true;
    const thinking = addTyping();

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify({ messages: history.slice(-10) }),
      });

      if (res.status === 401) {
        window.location.replace('/login.html');
        return;
      }

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'The tutor is unavailable.');

      thinking.classList.remove('typing');
      thinking.textContent = data.reply;
      history.push({ role: 'assistant', content: data.reply });
    } catch (err) {
      thinking.classList.remove('typing');
      thinking.classList.add('error');
      thinking.textContent = err.message;
      history.pop(); // drop the failed question so the next try starts clean
    } finally {
      sendBtn.disabled = false;
      input.focus();
    }
  });
})();