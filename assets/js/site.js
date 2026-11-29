/* Shared script for Synergy landing pages. No libraries, no build step. */
(function () {
  'use strict';

  // 1. Mobile menu button
  var toggle = document.querySelector('.nav-toggle');
  var links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      var open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    links.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') { links.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); }
    });
  }

  // 2. Year in footer
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  // 3. Review mode: add ?review to the address to highlight guessed text
  if (/[?&]review\b/.test(location.search)) document.documentElement.classList.add('review-mode');

  // 4. Inquiry form
  //    The <form> has two settings (see README.md, "The inquiry form"):
  //      data-endpoint = where to send it (Formspree / Web3Forms URL, or contact/contact.php)
  //      data-email    = fallback address; used to open the visitor's email app
  //                      when no endpoint is set yet.
  var form = document.querySelector('form[data-inquiry]');
  if (!form) return;
  var status = form.querySelector('.form-status');
  function say(msg, cls) { if (status) { status.textContent = msg; status.className = 'form-status ' + (cls || ''); } }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (form.querySelector('.hp input') && form.querySelector('.hp input').value) return; // bot
    var data = new FormData(form);
    var endpoint = form.getAttribute('data-endpoint');

    if (!endpoint) {
      // No form service configured yet: hand over to the visitor's email app.
      var to = form.getAttribute('data-email');
      var body = '';
      data.forEach(function (v, k) { if (k.charAt(0) !== '_' && k !== 'website') body += k + ': ' + v + '\n'; });
      location.href = 'mailto:' + to + '?subject=' + encodeURIComponent('Website inquiry: ' + (data.get('topic') || '')) +
                      '&body=' + encodeURIComponent(body);
      say('Your email app should open with the message ready to send.', 'ok');
      return;
    }

    var btn = form.querySelector('button[type=submit]');
    if (btn) btn.disabled = true;
    say('Sending…');
    fetch(endpoint, { method: 'POST', body: data, headers: { 'Accept': 'application/json' } })
      .then(function (r) { if (!r.ok) throw new Error(r.status); form.reset(); say('Thank you! We received your message and will reply soon.', 'ok'); })
      .catch(function () { say('Sorry, that did not go through. Please email us at ' + form.getAttribute('data-email') + '.', 'err'); })
      .then(function () { if (btn) btn.disabled = false; });
  });
})();
