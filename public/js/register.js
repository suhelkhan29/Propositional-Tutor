const registerForm = document.getElementById('registerForm');
const registerError = document.getElementById('formError');

registerForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  registerError.textContent = '';

  const { name, email, password, confirm } = registerForm;

  if (password.value !== confirm.value) {
    registerError.textContent = 'The two passwords do not match.';
    return;
  }

  const button = registerForm.querySelector('button[type="submit"]');
  button.disabled = true;

  try {
    const res = await fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'same-origin',
      body: JSON.stringify({
        name: name.value,
        email: email.value,
        password: password.value,
      }),
    });
    const data = await res.json();

    if (!res.ok) {
      registerError.textContent = data.error || 'Registration failed. Please try again.';
      return;
    }
    window.location.href = '/';
  } catch (err) {
    registerError.textContent = 'Network error. Check your connection and try again.';
  } finally {
    button.disabled = false;
  }
});
