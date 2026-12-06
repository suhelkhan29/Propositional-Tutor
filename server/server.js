require('dotenv').config();

const path = require('path');
const express = require('express');
const cookieSession = require('cookie-session');
const contentRoutes = require('./routes/content');
const quizRoutes = require('./routes/quiz');
const progressRoutes = require('./routes/progress');
const chatRoutes = require('./routes/chat');

const { requirePage } = require('./middleware/requireAuth');
const authRoutes = require('./routes/auth');
require('./db'); // creates tables on start

const PORT = process.env.PORT || 3000;
const SECRET = process.env.SESSION_SECRET;

if (!SECRET || SECRET.length < 32) {
  console.error('SESSION_SECRET is missing or shorter than 32 characters. Set it in .env.');
  process.exit(1);
}

const app = express();
app.set('trust proxy', 1);
const PUBLIC_DIR = path.join(__dirname, '..', 'public');

app.use(express.json({ limit: '100kb' }));
app.use(
  cookieSession({
    name: 'tutor_session',
    keys: [SECRET],
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
  })
);

// API routes
app.use('/api/auth', authRoutes);
app.use('/api/content', contentRoutes);
app.use('/api/quiz', quizRoutes);
app.use('/api/progress', progressRoutes);
app.use('/api/chat', chatRoutes);

// Page guard runs before static files, so protected HTML cannot be fetched directly
app.use(requirePage);
app.use(express.static(PUBLIC_DIR, { index: false }));
app.get('/', (req, res) => res.sendFile(path.join(PUBLIC_DIR, 'index.html')));

// Unknown API routes return JSON; everything else is a 404 page
app.use('/api', (req, res) => res.status(404).json({ error: 'Not found' }));
app.use((req, res) => res.status(404).send('Page not found'));

// Last-resort error handler
app.use((err, req, res, next) => {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Invalid request body.' });
  }
  console.error(err);
  res.status(500).json({ error: 'Something went wrong on the server.' });
});

app.listen(PORT, () => {
  console.log(`Tutor running at http://localhost:${PORT}`);
});
