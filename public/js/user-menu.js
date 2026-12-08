// Shared user menu and change-password dialog, used on every protected page.
// Requires the header and dialog markup from the page or from shell.js.
(function () {
  const userBtn = document.getElementById('userBtn');
  const dropdown = document.getElementById('userDropdown');
  const pwDialog = document.getElementById('pwDialog');
  const pwForm = document.getElementById('pwForm');
  const pwError = document.getElementById('pwError');
  if (!userBtn || !dropdown || !pwDialog) return;

  userBtn.addEventListener('click', (event) => {
    event.stopPropagation();
    const opening = dropdown.hidden;
    dropdown.hidden = !opening;
    userBtn.setAttribute('aria-expanded', String(opening));
  });

  document.addEventListener('click', (event) => {
    if (!event.target.closest('.user-menu')) {
      dropdown.hidden = true;
      userBtn.setAttribute('aria-expanded', 'false');
    }
  });

  document.getElementById('changePwBtn').addEventListener('click', () => {
    dropdown.hidden = true;
    pwForm.reset();
    pwError.textContent = '';
    pwDialog.showModal();
  });

  document.getElementById('pwCancel').addEventListener('click', () => pwDialog.close());

  pwForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    pwError.textContent = '';

    if (pwForm.newPassword.value !== pwForm.confirmPassword.value) {
      pwError.textContent = 'The new passwords do not match.';
      return;
    }

    const saveBtn = pwForm.querySelector('button[type="submit"]');
    saveBtn.disabled = true;

    try {
      const res = await fetch('/api/auth/change-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify({
          currentPassword: pwForm.currentPassword.value,
          newPassword: pwForm.newPassword.value,
        }),
      });
      const data = await res.json();

      if (!res.ok) {
        pwError.textContent = data.error || 'Could not change the password.';
        return;
      }

      pwForm.reset();
      pwDialog.close();
      alert('Your password has been changed.');
    } catch (err) {
      pwError.textContent = 'Network error. Please try again.';
    } finally {
      saveBtn.disabled = false;
    }
  });
})();