// Inserts the shared header and change-password dialog on learn and quiz pages.
// The dashboard already has its own copy, so this script is not loaded there.
(function () {
  const header = document.createElement('header');
  header.className = 'dash-top';
  header.innerHTML = `
    <a class="brand" href="/">
      <span class="brand-mark">LT</span>
      <span>LogiTutor</span>
    </a>
    <div class="user-menu">
      <button id="userBtn" class="avatar-btn" type="button" aria-haspopup="true" aria-expanded="false">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/></svg>
        <span class="avatar-name" id="userName">...</span>
        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>
      </button>
      <div id="userDropdown" class="dropdown" hidden>
        <button id="changePwBtn" class="dd-item" type="button">Change password</button>
        <button id="logoutBtn" class="dd-item danger" type="button">Log out</button>
      </div>
    </div>`;

  const dialog = document.createElement('dialog');
  dialog.id = 'pwDialog';
  dialog.className = 'pw-dialog';
  dialog.innerHTML = `
    <form id="pwForm" novalidate>
      <h3>Change password</h3>
      <label for="currentPassword">Current password</label>
      <input id="currentPassword" name="currentPassword" type="password" autocomplete="current-password" required>
      <label for="newPassword">New password</label>
      <input id="newPassword" name="newPassword" type="password" autocomplete="new-password" required>
      <p class="muted hint">At least 8 characters, with an uppercase letter, a lowercase letter, a number and a special character.</p>
      <label for="confirmPassword">Confirm new password</label>
      <input id="confirmPassword" name="confirmPassword" type="password" autocomplete="new-password" required>
      <p id="pwError" class="form-error" role="alert"></p>
      <div class="dialog-actions">
        <button type="button" id="pwCancel" class="btn-ghost">Cancel</button>
        <button type="submit" class="btn-solid">Save password</button>
      </div>
    </form>`;

  document.body.prepend(header);
  document.body.append(dialog);
})();