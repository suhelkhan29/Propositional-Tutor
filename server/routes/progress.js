const express = require('express');
const db = require('../db');
const { requireAuth } = require('../middleware/requireAuth');

const router = express.Router();

// POST /api/progress/:setId  { score, total }
router.post('/:setId', requireAuth, (req, res) => {
  const setId = Number(req.params.setId);
  const score = Number(req.body.score);
  const total = Number(req.body.total);

  if (!Number.isInteger(setId) || setId < 1 || setId > 6) {
    return res.status(400).json({ error: 'Invalid set number.' });
  }
  if (!Number.isInteger(score) || !Number.isInteger(total) || total < 1 || score < 0 || score > total) {
    return res.status(400).json({ error: 'Invalid score.' });
  }

  db.prepare('INSERT INTO progress (user_id, set_id, score, total) VALUES (?, ?, ?, ?)')
    .run(req.session.userId, setId, score, total);

  res.status(201).json({ ok: true });
});

// GET /api/progress  → one summary per set the student has attempted
router.get('/', requireAuth, (req, res) => {
  // Newest first, so the first row we see for each set is its latest attempt
  const rows = db
    .prepare(`SELECT set_id, score, total, completed_at
              FROM progress WHERE user_id = ?
              ORDER BY completed_at DESC, id DESC`)
    .all(req.session.userId);

  const summary = {};
  for (const row of rows) {
    const current = summary[row.set_id];
    const isBetter = !current || row.score / row.total > current.bestScore / current.total;

    summary[row.set_id] = {
      setId: row.set_id,
      attempts: (current ? current.attempts : 0) + 1,
      bestScore: isBetter ? row.score : current.bestScore,
      total: isBetter ? row.total : current.total,
      lastCompleted: current ? current.lastCompleted : row.completed_at,
    };
  }

  res.json({ sets: Object.values(summary) });
});

module.exports = router;