/* ============================================
   CONTACT PAGE — contact.js
   Form validation & submission
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  const form       = document.getElementById('contactForm');
  const btnText    = document.getElementById('btnText');
  const btnLoader  = document.getElementById('btnLoader');
  const formSuccess = document.getElementById('formSuccess');

  if (!form) return;

  // Helper: show/clear error
  function showError(inputId, errId, show) {
    const input = document.getElementById(inputId);
    const err   = document.getElementById(errId);
    if (!input || !err) return;
    if (show) {
      input.classList.add('error');
      err.classList.add('show');
    } else {
      input.classList.remove('error');
      err.classList.remove('show');
    }
  }

  // Live clear on input
  ['name', 'email', 'subject', 'message'].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('input', () => {
        showError(id, id + 'Err', false);
      });
    }
  });

  // Validate email format
  function isValidEmail(val) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name    = document.getElementById('name').value.trim();
    const email   = document.getElementById('email').value.trim();
    const subject = document.getElementById('subject').value.trim();
    const message = document.getElementById('message').value.trim();

    let valid = true;

    // Validate
    if (!name)              { showError('name',    'nameErr',    true); valid = false; }
    if (!isValidEmail(email)) { showError('email',   'emailErr',   true); valid = false; }
    if (!subject)           { showError('subject', 'subjectErr', true); valid = false; }
    if (!message)           { showError('message', 'messageErr', true); valid = false; }

    if (!valid) return;

    // Simulate sending
    btnText.style.display   = 'none';
    btnLoader.style.display = 'inline';

    await new Promise(r => setTimeout(r, 1800));

    btnText.style.display   = 'inline';
    btnLoader.style.display = 'none';

    form.reset();
    formSuccess.classList.add('show');

    setTimeout(() => formSuccess.classList.remove('show'), 5000);
  });

});