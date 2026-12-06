// Login gate for protected pages: asks the server who is logged in,
// and redirects to login.html if nobody is.
async function checkSession() {
  const res = await fetch('/api/auth/me', { credentials: 'same-origin' });
  if (res.status === 401) {
    window.location.replace('/login.html');
    return null;
  }
  const data = await res.json();
  return data.user;
}

document.addEventListener('DOMContentLoaded', async () => {
  const user = await checkSession();
  if (!user) return;

  const nameEl = document.getElementById('userName');
  if (nameEl) nameEl.textContent = user.name;

  const logoutBtn = document.getElementById('logoutBtn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', async () => {
      await fetch('/api/auth/logout', { method: 'POST', credentials: 'same-origin' });
      window.location.replace('/login.html');
    });
  }
});
