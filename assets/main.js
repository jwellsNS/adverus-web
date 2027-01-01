// Hash-based view routing (#home, #playbook, #team, #contact)
(function () {
  var views = ['home', 'playbook', 'team']; // add 'faq' and unhide its menu link to bring the FAQ page back
  function route() {
    var h = (location.hash || '').slice(1) || 'home';
    var view = views.indexOf(h) >= 0 ? h : 'home';
    document.body.setAttribute('data-view', view);
    document.querySelectorAll('[data-nav]').forEach(function (a) {
      if (a.getAttribute('data-nav') === view) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    if (h === 'contact' || h === 'demo') {
      var d = document.getElementById('contact');
      if (d) d.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }
  window.addEventListener('hashchange', route);
  route();
})();

// Contact form: submits to the Formspree endpoint in the form's action attribute
(function () {
  var TO = ['jasonw', 'adverus.ai'].join(String.fromCharCode(64));
  var form = document.getElementById('lm-form'), done = document.getElementById('lm-done');
  var err = document.getElementById('lm-err'), btn = document.getElementById('lm-submit');
  var label = btn.textContent;
  form.noValidate = true; // validated below; without JS the browser's own validation applies
  function val(id) { return document.getElementById(id).value.trim(); }
  function showError(msg) { err.textContent = msg; err.hidden = false; }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (btn.disabled) return;
    var name = val('lm-name'), email = val('lm-email'), company = val('lm-company');
    var bad = !name ? 'lm-name' : (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) ? 'lm-email' : (!company ? 'lm-company' : ''));
    if (bad) {
      showError(bad === 'lm-email' ? 'Please enter a valid work email.' : 'Please fill in your name, work email and company.');
      document.getElementById(bad).focus();
      return;
    }
    err.hidden = true;
    var data = new FormData(form);
    data.set('subject', 'Adverus: learn more request from ' + name + ' (' + company + ')');
    btn.disabled = true; btn.textContent = 'Sending...';
    fetch(form.action, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
      .then(function (res) {
        if (!res.ok) throw new Error('Formspree responded with ' + res.status);
        form.reset();
        form.hidden = true; done.hidden = false;
        done.focus();
      })
      .catch(function (e) {
        console.error('Contact form:', e);
        showError('Sorry, your request could not be sent. Please try again, or email us at ' + TO + '.');
      })
      .then(function () { btn.disabled = false; btn.textContent = label; });
  });
})();
