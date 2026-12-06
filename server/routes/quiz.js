const express = require('express');
const fs = require('fs');
const path = require('path');
const { requireAuth } = require('../middleware/requireAuth');

const router = express.Router();
const CONTENT_DIR = path.join(__dirname, '..', '..', 'content');

function loadSet(rawId) {
  const id = Number(rawId);
  if (!Number.isInteger(id) || id < 1 || id > 6) return null;
  const file = path.join(CONTENT_DIR, `set${id}.json`);
  if (!fs.existsSync(file)) return null;
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

function shuffle(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// Remove answers before sending questions to the browser
function publicQuestion(q) {
  const base = { id: q.id, type: q.type, question: q.question };
  if (q.type === 'mcq') return { ...base, options: q.options };
  if (q.type === 'match') {
    return {
      ...base,
      left: q.pairs.map((p) => p.left),
      right: shuffle(q.pairs.map((p) => p.right)),
    };
  }
  return base; // truefalse
}

// GET /api/quiz/:id/questions
router.get('/:id/questions', requireAuth, (req, res) => {
  const set = loadSet(req.params.id);
  if (!set) return res.status(404).json({ error: 'This quiz is not available yet.' });

  res.json({
    title: set.title,
    questions: (set.questions || []).map(publicQuestion),
  });
});

// POST /api/quiz/:id/check  { questionId, answer }
router.post('/:id/check', requireAuth, (req, res) => {
  const set = loadSet(req.params.id);
  if (!set) return res.status(404).json({ error: 'This quiz is not available yet.' });

  const q = (set.questions || []).find((x) => x.id === Number(req.body.questionId));
  if (!q) return res.status(404).json({ error: 'Question not found.' });

  const given = req.body.answer;
  let correct = false;
  let correctAnswer = '';

  if (q.type === 'mcq') {
    correct = Number(given) === q.answer;
    correctAnswer = q.options[q.answer];
  } else if (q.type === 'truefalse') {
    correct = given === q.answer;
    correctAnswer = q.answer ? 'True' : 'False';
  } else if (q.type === 'match') {
    const map = given && typeof given === 'object' ? given : {};
    correct = q.pairs.every((p) => map[p.left] === p.right);
    correctAnswer = q.pairs.map((p) => `${p.left} = ${p.right}`).join('; ');
  }

  res.json({ correct, correctAnswer, explanation: q.explanation });
});

module.exports = router;