const loginForm = document.getElementById('loginForm');
const loginError = document.getElementById('formError');

loginForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  loginError.textContent = '';

  const button = loginForm.querySelector('button[type="submit"]');
  button.disabled = true;

  try {
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'same-origin',
      body: JSON.stringify({
        email: loginForm.email.value,
        password: loginForm.password.value,
      }),
    });
    const data = await res.json();

    if (!res.ok) {
      loginError.textContent = data.error || 'Login failed. Please try again.';
      return;
    }
    window.location.href = '/';
  } catch (err) {
    loginError.textContent = 'Network error. Check your connection and try again.';
  } finally {
    button.disabled = false;
  }
});
