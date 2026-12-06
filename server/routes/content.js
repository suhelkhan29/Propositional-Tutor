const express = require('express');
const fs = require('fs');
const path = require('path');
const { requireAuth } = require('../middleware/requireAuth');

const router = express.Router();
const CONTENT_DIR = path.join(__dirname, '..', '..', 'content');

// GET /api/content/sets/:id  (logged-in users only)
router.get('/sets/:id', requireAuth, (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1 || id > 6) {
    return res.status(400).json({ error: 'Invalid set number.' });
  }

  const file = path.join(CONTENT_DIR, `set${id}.json`);
  if (!fs.existsSync(file)) {
    return res.status(404).json({ error: 'This set is not available yet.' });
  }

  res.json(JSON.parse(fs.readFileSync(file, 'utf8')));
});

module.exports = router;