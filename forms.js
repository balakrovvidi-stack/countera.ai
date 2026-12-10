/* Countera site forms: sends submissions to hello@countera.ai via FormSubmit.
   No email app needed on the visitor's computer. Falls back to opening the
   visitor's email app only if the network request fails. */
(function () {
  var ENDPOINT = 'https://formsubmit.co/ajax/hello@countera.ai';

  function bodyText(fields) {
    return Object.keys(fields).map(function (k) { return k + ': ' + (fields[k] || '-'); }).join('\n');
  }

  window.counteraMailto = function (subject, fields) {
    window.location.href = 'mailto:hello@countera.ai?subject=' + encodeURIComponent(subject) +
      '&body=' + encodeURIComponent(bodyText(fields) + '\n\nSent from ' + location.href);
  };

  /* Returns a Promise that resolves when the message is accepted. */
  window.counteraSend = function (subject, fields, replyTo, honeypot) {
    if (honeypot) return Promise.resolve({ success: 'true' }); // bot: pretend success, send nothing
    var payload = { _subject: subject, _template: 'table', _captcha: 'false' };
    if (replyTo) payload._replyto = replyTo;
    Object.keys(fields).forEach(function (k) { payload[k] = fields[k] || '-'; });
    payload['Page'] = location.href;
    var ctrl = 'AbortController' in window ? new AbortController() : null;
    var t = ctrl ? setTimeout(function () { ctrl.abort(); }, 15000) : null;
    return fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(payload),
      signal: ctrl ? ctrl.signal : undefined
    }).then(function (r) {
      if (t) clearTimeout(t);
      return r.json().catch(function () { return {}; }).then(function (j) {
        if (!r.ok || String(j.success) !== 'true') throw new Error(j.message || ('HTTP ' + r.status));
        return j;
      });
    });
  };

  /* Small helper used by every page's handler. */
  window.counteraSubmit = function (opts) {
    var btn = opts.button, label = btn.innerHTML;
    btn.disabled = true; btn.innerHTML = 'Sending...';
    if (opts.errorEl) opts.errorEl.style.display = 'none';
    return window.counteraSend(opts.subject, opts.fields, opts.replyTo, opts.honeypot)
      .then(function () { opts.onSuccess(); })
      .catch(function (err) {
        if (window.console) console.warn('Countera form send failed:', err);
        if (opts.errorEl) {
          opts.errorEl.innerHTML = 'We couldn’t send that just now. We’ve opened your email app with your details filled in, or email us at <a href="mailto:hello@countera.ai">hello@countera.ai</a>.';
          opts.errorEl.style.display = 'block';
        }
        window.counteraMailto(opts.subject, opts.fields);
      })
      .then(function () { btn.disabled = false; btn.innerHTML = label; });
  };
})();
