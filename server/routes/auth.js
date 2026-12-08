const express = require('express');
const bcrypt = require('bcryptjs');
const db = require('../db');
const { requireAuth } = require('../middleware/requireAuth');

const router = express.Router();
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Letters only (any language), with single spaces between words. No digits or symbols.
const NAME_RE = /^\p{L}+(?: \p{L}+)*$/u;

const PASSWORD_RULES = [
  { test: (p) => p.length >= 8, message: 'at least 8 characters' },
  { test: (p) => /[A-Z]/.test(p), message: 'an uppercase letter' },
  { test: (p) => /[a-z]/.test(p), message: 'a lowercase letter' },
  { test: (p) => /[0-9]/.test(p), message: 'a number' },
  { test: (p) => /[^A-Za-z0-9]/.test(p), message: 'a special character' },
];

// POST /api/auth/register  { name, email, password }
router.post('/register', (req, res) => {
  const name = String(req.body.name || '').trim().replace(/\s+/g, ' ');
  const email = String(req.body.email || '').trim().toLowerCase();
  const password = String(req.body.password || '');

  if (!NAME_RE.test(name) || name.length > 60) {
    return res.status(400).json({ error: 'Name can contain only letters and single spaces.' });
  }
  if (!EMAIL_RE.test(email)) {
    return res.status(400).json({ error: 'Enter a valid email address.' });
  }

  const missing = PASSWORD_RULES.filter((rule) => !rule.test(password)).map((rule) => rule.message);
  if (missing.length) {
    return res.status(400).json({ error: `Password needs ${missing.join(', ')}.` });
  }

  const exists = db.prepare('SELECT id FROM users WHERE email = ?').get(email);
  if (exists) {
    return res.status(409).json({ error: 'An account with this email already exists.' });
  }

  const hash = bcrypt.hashSync(password, 10);
  const info = db
    .prepare('INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)')
    .run(name, email, hash);

  req.session.userId = Number(info.lastInsertRowid);
  res.status(201).json({ user: { id: req.session.userId, name, email } });
});

// POST /api/auth/login  { email, password }
router.post('/login', (req, res) => {
  const email = String(req.body.email || '').trim().toLowerCase();
  const password = String(req.body.password || '');

  const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email);
  if (!user || !bcrypt.compareSync(password, user.password_hash)) {
    return res.status(401).json({ error: 'Wrong email or password.' });
  }

  req.session.userId = user.id;
  res.json({ user: { id: user.id, name: user.name, email: user.email } });
});

// POST /api/auth/logout
router.post('/logout', (req, res) => {
  req.session = null;
  res.json({ ok: true });
});

// GET /api/auth/me
router.get('/me', requireAuth, (req, res) => {
  const user = db
    .prepare('SELECT id, name, email FROM users WHERE id = ?')
    .get(req.session.userId);
  if (!user) {
    req.session = null;
    return res.status(401).json({ error: 'Not logged in' });
  }
  res.json({ user });
});
// POST /api/auth/change-password  { currentPassword, newPassword }
router.post('/change-password', requireAuth, (req, res) => {
  const current = String(req.body.currentPassword || '');
  const next = String(req.body.newPassword || '');

  const user = db.prepare('SELECT password_hash FROM users WHERE id = ?').get(req.session.userId);
  if (!user || !bcrypt.compareSync(current, user.password_hash)) {
    return res.status(400).json({ error: 'Your current password is wrong.' });
  }

  const missing = PASSWORD_RULES.filter((rule) => !rule.test(next)).map((rule) => rule.message);
  if (missing.length) {
    return res.status(400).json({ error: `New password needs ${missing.join(', ')}.` });
  }
  if (next === current) {
    return res.status(400).json({ error: 'New password must be different from the current one.' });
  }

  const hash = bcrypt.hashSync(next, 10);
  db.prepare('UPDATE users SET password_hash = ? WHERE id = ?').run(hash, req.session.userId);
  res.json({ ok: true });
});
module.exports = router;