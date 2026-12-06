const express = require('express');
const { requireAuth } = require('../middleware/requireAuth');
const { TUTOR_PROMPT } = require('../prompts/tutor');

const router = express.Router();

const GROQ_URL = 'https://api.groq.com/openai/v1/chat/completions';
const MODEL = process.env.GROQ_MODEL || 'openai/gpt-oss-120b';
const MAX_HISTORY = 10;   // last 10 messages are sent to the model
const MAX_CHARS = 1000;   // longest allowed message

// POST /api/chat  { messages: [{ role: 'user' | 'assistant', content }] }
router.post('/', requireAuth, async (req, res) => {
  if (!process.env.GROQ_API_KEY) {
    return res.status(500).json({ error: 'The tutor is not configured yet.' });
  }

  const messages = (Array.isArray(req.body.messages) ? req.body.messages : [])
    .filter((m) => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string' && m.content.trim())
    .slice(-MAX_HISTORY)
    .map((m) => ({ role: m.role, content: m.content.slice(0, MAX_CHARS) }));

  if (!messages.length || messages[messages.length - 1].role !== 'user') {
    return res.status(400).json({ error: 'Send a question first.' });
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 20000);

  try {
    const apiRes = await fetch(GROQ_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model: MODEL,
        messages: [{ role: 'system', content: TUTOR_PROMPT }, ...messages],
        temperature: 0.3,
        max_tokens: 1500,
      }),
      signal: controller.signal,
    });

    if (!apiRes.ok) {
      console.error('Groq error:', apiRes.status, await apiRes.text());
      return res.status(502).json({ error: 'The tutor is busy right now. Please try again in a moment.' });
    }

    const data = await apiRes.json();
    const reply = data.choices?.[0]?.message?.content?.trim();
    if (!reply) {
      return res.status(502).json({ error: 'The tutor returned an empty answer. Please try again.' });
    }

    res.json({ reply });
  } catch (err) {
    const message = err.name === 'AbortError'
      ? 'The tutor took too long. Try a shorter question.'
      : 'Could not reach the tutor. Check your connection.';
    console.error('Chat error:', err.message);
    res.status(504).json({ error: message });
  } finally {
    clearTimeout(timer);
  }
});

module.exports = router;