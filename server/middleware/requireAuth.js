// Used on API routes: returns 401 JSON for logged-out callers.
function requireAuth(req, res, next) {
  if (req.session && req.session.userId) return next();
  return res.status(401).json({ error: 'Not logged in' });
}

// Used on HTML pages: redirects logged-out visitors to the login page.
const PROTECTED_PAGES = new Set(['/', '/index.html', '/learn.html', '/quiz.html']);
const PUBLIC_AUTH_PAGES = new Set(['/login.html', '/register.html']);

function requirePage(req, res, next) {
  const loggedIn = Boolean(req.session && req.session.userId);
  if (PROTECTED_PAGES.has(req.path) && !loggedIn) return res.redirect('/login.html');
  if (PUBLIC_AUTH_PAGES.has(req.path) && loggedIn) return res.redirect('/');
  next();
}

module.exports = { requireAuth, requirePage };
