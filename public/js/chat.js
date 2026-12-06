(function () {
  // Build the panel
  const panel = document.createElement('div');
  panel.id = 'tutor-chat';
  panel.innerHTML = `
    <div id="tutor-box" hidden>
      <div id="tutor-log" aria-live="polite"></div>
      <form id="tutor-form">
        <input id="tutor-input" type="text" maxlength="500" placeholder="Ask about Module 3..." autocomplete="off" required>
        <button type="submit">Send</button>
      </form>
    </div>
    <button id="tutor-toggle" type="button">Ask the Tutor</button>`;
  document.body.append(panel);

  const toggle = panel.querySelector('#tutor-toggle');
  const box = panel.querySelector('#tutor-box');
  const log = panel.querySelector('#tutor-log');
  const form = panel.querySelector('#tutor-form');
  const input = panel.querySelector('#tutor-input');
  const sendBtn = form.querySelector('button');

  const history = []; // lives in memory for this page visit

  // textContent (not innerHTML) keeps model output from running as HTML
  function addBubble(role, text) {
    const div = document.createElement('div');
    div.className = `bubble ${role}`;
    div.textContent = text;
    log.append(div);
    log.scrollTop = log.scrollHeight;
    return div;
  }

  toggle.addEventListener('click', () => {
    box.hidden = !box.hidden;
    if (!box.hidden) {
      input.focus();
      if (!log.children.length) {
        addBubble('bot', 'Hi! Ask me anything about Module 3: propositional logic.');
      }
    }
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const text = input.value.trim();
    if (!text) return;

    input.value = '';
    addBubble('user', text);
    history.push({ role: 'user', content: text });

    sendBtn.disabled = true;
    const thinking = addBubble('bot', 'Thinking...');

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

      thinking.textContent = data.reply;
      history.push({ role: 'assistant', content: data.reply });
    } catch (err) {
      thinking.textContent = err.message;
      history.pop(); // drop the question that failed, so the next try starts clean
    } finally {
      sendBtn.disabled = false;
      input.focus();
    }
  });
})();