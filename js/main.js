/* Widestride website: menu, enquiry form, projection sliders */
(function () {
  var $ = function (id) { return document.getElementById(id); };
  var EMAIL = 'hello@widestrideco.com';   // enquiries from the Contact page go here

  var btn = $('menuBtn'), nav = $('siteNav');
  if (btn && nav) {
    btn.onclick = function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open);
      btn.textContent = open ? 'Close' : 'Menu';
    };
  }
  document.querySelectorAll('[data-year]').forEach(function (e) { e.textContent = new Date().getFullYear(); });

  /* Contact form: opens the visitor's email app with the enquiry filled in */
  var form = $('enquiryForm');
  if (form) {
    var q = new URLSearchParams(location.search), f = form.elements;
    if (q.get('amount')) f.amount.value = q.get('amount');
    if (q.get('product') || q.get('horizon')) {
      f.message.value = 'I would like to know more about ' + (q.get('product') || 'WIL Balanced Asset') +
        (q.get('horizon') ? ', for a period of ' + q.get('horizon') : '') + '.';
    }
    var say = function (t, bad) { var s = $('formStatus'); s.hidden = false; s.textContent = t; s.classList.toggle('bad', !!bad); };
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var v = function (n) { return f[n].value.trim(); };
      if (!v('name')) { say('Enter your full name so we know who to reply to.', true); return f.name.focus(); }
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(v('email'))) { say('Enter a valid email address, like name@example.com.', true); return f.email.focus(); }
      var body = ['Name: ' + v('name'), 'Email: ' + v('email'), 'Phone: ' + (v('phone') || 'not given'),
        'Indicative amount (NGN): ' + (v('amount') || 'not given'), '',
        v('message') || 'I would like to learn more about WIL Balanced Asset.'].join('\n');
      say('Your email app should now be open with the enquiry ready. Press send there. If nothing opened, write to ' + EMAIL + '.');
      location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent('WIL Balanced Asset enquiry: ' + v('name')) + '&body=' + encodeURIComponent(body);
    });
  }

  /* Illustrative projection: 25% a year, compounded (product paper reference) */
  var amt = $('calcAmount'), yrs = $('calcYears');
  if (amt && yrs) {
    var naira = function (n) { return '₦' + Math.round(n).toLocaleString('en-NG'); };
    var run = function () {
      $('calcAmountOut').textContent = naira(+amt.value);
      $('calcYearsOut').textContent = yrs.value === '1' ? '1 year' : yrs.value + ' years';
      $('calcResult').textContent = naira(amt.value * Math.pow(1.25, yrs.value));
    };
    amt.oninput = yrs.oninput = run; run();
  }
})();
