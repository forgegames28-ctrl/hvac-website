/* Northstar Heating & Air - small helpers: mobile menu, FAQ accordion, footer year */
(function () {
  // Mobile menu: open and close the nav on small screens
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      toggle.setAttribute('aria-label', open ? 'Open menu' : 'Close menu');
      nav.classList.toggle('open', !open);
    });
    // Close the menu after a link is tapped
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Open menu');
      }
    });
  }

  // FAQ accordion: one answer open at a time
  var questions = document.querySelectorAll('.faq-q');
  questions.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var isOpen = btn.getAttribute('aria-expanded') === 'true';
      questions.forEach(function (other) {
        other.setAttribute('aria-expanded', 'false');
        document.getElementById(other.getAttribute('aria-controls')).hidden = true;
      });
      if (!isOpen) {
        btn.setAttribute('aria-expanded', 'true');
        document.getElementById(btn.getAttribute('aria-controls')).hidden = false;
      }
    });
  });

  // Quote form: until it's connected to Formspree, show a note instead of sending
  var form = document.querySelector('.quote-form');
  if (form) {
    var status = form.querySelector('.form-status');
    form.addEventListener('submit', function (e) {
      if (form.getAttribute('action').indexOf('YOUR_FORM_ID') !== -1) {
        e.preventDefault();
        status.className = 'form-status error';
        status.textContent = 'This form is not connected yet. Please call 123-123-1234.';
        return;
      }
      if (!window.fetch) return; // very old browsers submit the normal way
      e.preventDefault();
      status.className = 'form-status';
      status.textContent = 'Sending...';
      fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
        .then(function (res) {
          if (!res.ok) throw new Error('send failed');
          form.reset();
          status.textContent = 'Thanks! We got your request and will call you back soon.';
        })
        .catch(function () {
          status.className = 'form-status error';
          status.textContent = 'Sorry, that did not send. Please call 123-123-1234.';
        });
    });
  }

  // Footer year stays current
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
