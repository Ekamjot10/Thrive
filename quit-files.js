/* Peel Quit Files: one question at a time, then straight to the Google Form that fills the team's sheet.
   Without this file the page is still a plain form that posts to Google. */
(function () {
  'use strict';
  var f = document.getElementById('form'), sent = document.getElementById('sent');
  if (!f || !window.fetch || !window.URLSearchParams) return;
  var qs = Array.prototype.slice.call(f.querySelectorAll('.qf-q'));
  var back = f.querySelector('[data-back]'), next = f.querySelector('[data-next]'), send = f.querySelector('[type=submit]');
  var n = f.querySelector('.qf-n'), prog = f.querySelector('.prog'), msg = f.querySelector('.qf-m'), at = 0, busy = false;

  function answered(q) {
    return Array.prototype.some.call(q.querySelectorAll('input, textarea'), function (e) { return e.type === 'radio' ? e.checked : e.value.trim(); });
  }
  function label() { next.textContent = answered(qs[at]) ? 'Next' : 'Skip'; }
  function show(i, focus) {
    at = i;
    qs.forEach(function (q, j) { q.hidden = j !== i; });
    var last = i === qs.length - 1;
    back.hidden = i === 0; next.hidden = last; send.hidden = !last;
    n.textContent = 'Question ' + (i + 1) + ' of ' + qs.length;
    prog.style.setProperty('--done', (i + 1) / qs.length);
    msg.textContent = '';
    label();
    if (focus) { var l = qs[i].querySelector('legend'); l.tabIndex = -1; l.focus({ preventScroll: true }); if (f.getBoundingClientRect().top < 60) f.scrollIntoView(); }
  }
  n.hidden = prog.hidden = false;
  f.classList.add('one');
  show(0);
  f.addEventListener('input', label);
  f.addEventListener('change', label);
  back.addEventListener('click', function () { show(at - 1, true); });
  next.addEventListener('click', function () { show(at + 1, true); });

  f.addEventListener('submit', function (e) {
    e.preventDefault();
    if (at < qs.length - 1) { show(at + 1, true); return; } // Enter pressed early
    if (busy) return;
    if (!qs.slice(0, -1).some(answered)) { msg.textContent = 'You skipped every question. Answer at least one, then send.'; return; }
    var data = new URLSearchParams();
    new FormData(f).forEach(function (v, k) { if (/^entry\./.test(k) && v.trim()) data.append(k, v.trim()); });
    var bot = f.elements.website.value;
    busy = true; send.disabled = true; send.textContent = 'Sending'; msg.textContent = '';
    // Google doesn't let other sites read its reply, so this only catches a lost connection
    (bot ? Promise.resolve() : fetch(f.action, { method: 'POST', mode: 'no-cors', body: data })).then(function () {
      f.reset(); f.hidden = true; sent.hidden = false; sent.focus({ preventScroll: true }); sent.scrollIntoView({ block: 'center' });
    }, function () {
      msg.textContent = 'That didn’t send. Check your connection and try again. Your answers are still here.';
    }).then(function () { busy = false; send.disabled = false; send.textContent = 'Send'; });
  });
  sent.querySelector('[data-again]').addEventListener('click', function () { sent.hidden = true; f.hidden = false; show(0, true); });
})();
