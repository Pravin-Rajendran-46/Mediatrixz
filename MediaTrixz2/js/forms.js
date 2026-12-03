/* ============================================================
   MEDIATRIXZ — Contact form (Formspree)
   ============================================================ */

(function () {
  'use strict';

  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');
  if (!form || !status) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    status.textContent = '';
    status.className = 'form-status';

    const submitBtn = form.querySelector('.form-submit');
    const originalHTML = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = 'Sending…';

    try {
      const data = new FormData(form);
      const response = await fetch(form.action, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' }
      });

      if (response.ok) {
        status.textContent =
          'Thanks — your message has been sent. We’ll reply within 24 hours.';
        status.classList.add('success');
        form.reset();
      } else {
        const err = await response.json().catch(() => ({}));
        status.textContent =
          err.errors?.[0]?.message ||
          'Something went wrong. Please email hello@mediatrixz.com directly.';
        status.classList.add('error');
      }
    } catch (err) {
      status.textContent =
        'Network error. Please check your connection or email hello@mediatrixz.com.';
      status.classList.add('error');
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalHTML;
    }
  });

})();