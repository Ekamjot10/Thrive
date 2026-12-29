/* Thrive: interactive activities. Each block looks for [data-act="name"]
   and does nothing on pages that don't have it. */
(function () {
  'use strict';
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var INK = '#232438';
  function $(s, el) { return el.querySelector(s); }
  function $$(s, el) { return Array.prototype.slice.call(el.querySelectorAll(s)); }
  function act(name, fn) { var el = document.querySelector('[data-act="' + name + '"]'); if (el) fn(el); }
  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; }
  function press(list, on) { list.forEach(function (b) { b.setAttribute('aria-pressed', b === on); }); }

  // Mission badges, kept only in this browser
  var KEY = 'thrive-badges', won = [];
  try { won = JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { /* storage unavailable */ }
  function showBadges() {
    $$('[data-badge]', document).forEach(function (b) {
      var has = won.indexOf(b.dataset.badge) > -1;
      b.classList.toggle('won', has);
      $('.st', b).textContent = has ? 'Done' : 'Not done yet';
    });
    var p = document.querySelector('.prog'), all = $$('[data-badge]', document);
    if (!p) return;
    var n = all.filter(function (b) { return b.classList.contains('won'); }).length;
    $('.done', p).textContent = n; p.style.setProperty('--done', n / all.length);
  }
  function win(id) {
    if (won.indexOf(id) > -1) return;
    won.push(id);
    try { localStorage.setItem(KEY, JSON.stringify(won)); } catch (e) { /* storage unavailable */ }
    showBadges(); party();
  }
  showBadges();

  // A burst of confetti for finishing a lab
  function party() {
    if (calm) return;
    var box = el('div', 'confetti'), colors = ['#e6b25a', '#dd6b4d', '#8fb3b8', '#8ba888', '#e08a5a', '#b593a8'];
    box.setAttribute('aria-hidden', 'true');
    for (var i = 0; i < 70; i++) {
      var b = el('i'), a = Math.random() * 6.28, d = 20 + Math.random() * 45;
      b.style.cssText = 'background:' + colors[i % 6] + ';--x:' + (Math.cos(a) * d).toFixed(1) + 'vmax;--y:' + (Math.sin(a) * d * .7 - 12).toFixed(1) + 'vmax;--r:' + Math.round(Math.random() * 900 - 450) + 'deg;animation-delay:' + (Math.random() * .12).toFixed(2) + 's';
      box.appendChild(b);
    }
    document.body.appendChild(box);
    setTimeout(function () { box.remove(); }, 2200);
  }

  /* ---------- Experiment Zone: one lab on screen at a time, chosen by the address ---------- */
  act('zone', function () {
    var labs = $$('.lab', document), menu = document.getElementById('labs'), first = true;
    function route() {
      var id = location.hash.slice(1), now = labs.filter(function (l) { return l.id === id; })[0];
      function swap() {
        labs.forEach(function (l) { l.classList.toggle('open', l === now); });
        menu.hidden = !!now;
        scrollTo({ top: 0, behavior: 'instant' });
      }
      if (document.startViewTransition && !calm && !first) document.startViewTransition(swap); else swap();
      if (!first) { var h = $('h1, h2', now || menu); h.tabIndex = -1; setTimeout(function () { h.focus({ preventScroll: true }); }, 60); }
      first = false;
    }
    addEventListener('hashchange', route);
    route();
  });

  // Canvas helper: sharp on any screen, runs only while its slide is visible
  function stage(root, draw) {
    var c = $('canvas', root), x = c.getContext('2d'), on = false, last = 0, W = 0, H = 0;
    function size() {
      var d = Math.min(devicePixelRatio || 1, 2);
      W = c.clientWidth; H = c.clientHeight;
      c.width = W * d; c.height = H * d; x.setTransform(d, 0, 0, d, 0, 0);
      if (calm && W) draw(x, W, H, 0);
    }
    function loop(t) {
      if (!on) return;
      var dt = Math.min((t - last) / 1000, .05); last = t;
      draw(x, W, H, dt); requestAnimationFrame(loop);
    }
    new ResizeObserver(size).observe(c);
    root.closest('.slide').addEventListener('live', function (e) {
      var was = on; on = e.detail && !calm;
      if (on && !was) { last = performance.now(); requestAnimationFrame(loop); }
    });
    return { // with reduced motion, jump to the result instead of animating
      nudge: function () { if (calm) { for (var i = 0; i < 90; i++) draw(x, W, H, .04); } }
    };
  }
  function face(x, cx, cy, r, sad) {
    x.fillStyle = 'rgba(200, 69, 46, .3)';
    [-1, 1].forEach(function (s) { x.beginPath(); x.ellipse(cx + s * r * .62, cy + r * .2, r * .16, r * .09, 0, 0, 7); x.fill(); });
    x.fillStyle = INK;
    [-1, 1].forEach(function (s) { x.beginPath(); x.ellipse(cx + s * r * .4, cy - r * .08, r * .08, r * .12, 0, 0, 7); x.fill(); });
    x.strokeStyle = INK; x.lineWidth = Math.max(1.5, r * .09); x.lineCap = 'round';
    x.beginPath(); if (sad) x.arc(cx, cy + r * .72, r * .26, 3.6, 5.8); else x.arc(cx, cy + r * .3, r * .28, .4, 2.75); x.stroke();
  }

  /* ---------- Picture 20 people ---------- */
  act('crowd', function (root) {
    var ppl = $$('.crowd svg', root), says = $$('[data-say]', root), picks = $$('.pick', root);
    // Scatter who lights up, so it doesn't look like a sorted row
    var order = [3, 11, 7, 16, 0, 13, 9, 18, 5, 1, 14, 6, 19, 2, 10, 15, 4, 12, 8, 17];
    function show(i) {
      press(picks, picks[i]);
      var n = +picks[i].dataset.n;
      order.forEach(function (p, k) { ppl[p].classList.toggle('on', k < n); });
      says.forEach(function (s, k) { s.hidden = k !== i; });
    }
    picks.forEach(function (b, i) { b.addEventListener('click', function () { show(i); }); });
    show(0);
    // Play through the facts once by itself, until someone takes over
    var at = 0, timer;
    function stop() { clearInterval(timer); timer = null; }
    root.closest('.slide').addEventListener('live', function (e) {
      if (!e.detail) { stop(); return; }
      if (calm || timer || at) return;
      timer = setInterval(function () { at++; show(at % picks.length); if (at >= picks.length) stop(); }, 4200);
    });
    root.addEventListener('pointerdown', stop); root.addEventListener('focusin', stop);
  });

  /* ---------- Body explorer ---------- */
  act('explorer', function (root) {
    var tabs = $$('[role=tab]', root), panels = $$('.tabpanel', root), organs = $$('.organ', root);
    function show(id, focus) {
      if (!panels.some(function (p) { return p.id === id; })) return;
      panels.forEach(function (p) { p.hidden = p.id !== id; p.classList.toggle('panel-in', p.id === id); });
      tabs.forEach(function (t) {
        var on = t.id === 'tab-' + id;
        t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1;
        if (on && focus) t.focus();
      });
      organs.forEach(function (o) { o.classList.toggle('sel', o.dataset.organ === id); });
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { show(t.id.slice(4)); });
      t.addEventListener('keydown', function (e) {
        var d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
        if (!d) return;
        e.preventDefault();
        show(tabs[(i + d + tabs.length) % tabs.length].id.slice(4), true);
      });
    });
    organs.forEach(function (o) { o.addEventListener('click', function () { show(o.dataset.organ); }); });
    function fromHash() {
      var id = location.hash.slice(1);
      if (panels.some(function (p) { return p.id === id; })) { show(id); root.scrollIntoView(); }
    }
    show('heart'); fromHash();
    addEventListener('hashchange', fromHash);
  });

  /* ---------- Artery ---------- */
  act('artery', function (root) {
    var picks = $$('.pick', root), out = $('.out', root), n = 0, plaque = 0, t = 0, cells = [];
    var say = ['Clear road. Blood slides through and the heart barely has to try.',
      'A little plaque is sticking to the walls. You wouldn’t feel a thing yet.',
      'The path is narrower. The heart pushes harder to move the same blood.',
      'Tight squeeze. This is when people may notice chest pain or get winded easily.',
      'Nearly blocked. If a clot plugs the gap, blood can’t reach the heart. That’s a heart attack.'];
    for (var i = 0; i < 26; i++) cells.push({ x: Math.random(), y: Math.random() * 2 - 1, s: .8 + Math.random() * .5, r: Math.random() * 6 });
    function bump(u) { return Math.exp(-Math.pow((u - .58) / .17, 2)); }
    var st = stage(root, function (x, W, H, dt) {
      t += dt; plaque += (n / 4 * .8 - plaque) * Math.min(1, dt * 1.6);
      var mid = H / 2, R = H * .33, beat = 1 + .03 * Math.max(0, Math.sin(t * (5 + n * 1.6)));
      x.fillStyle = '#452133'; x.fillRect(0, 0, W, H);
      x.fillStyle = '#bd5339'; x.fillRect(0, mid - R * 1.3 * beat, W, R * 2.6 * beat);
      x.fillStyle = '#eea5ab'; x.fillRect(0, mid - R * 1.16 * beat, W, R * 2.32 * beat);
      x.fillStyle = '#703040'; x.fillRect(0, mid - R * beat, W, R * 2 * beat);
      [-1, 1].forEach(function (s) {
        x.fillStyle = s < 0 ? '#e6b25a' : '#d0a954'; x.beginPath(); x.moveTo(0, mid + s * R * beat);
        for (var u = 0; u <= 1.001; u += .02) x.lineTo(u * W, mid + s * (R * beat - R * plaque * bump(u) * (1 + .07 * Math.sin(u * 50 + s))));
        x.lineTo(W, mid + s * R * beat); x.fill();
      });
      if (plaque > .16) [-1, 1].forEach(function (s) { face(x, W * .58, mid + s * R * (1 - plaque * .42), R * plaque * .38, false); });
      var flow = .2 * (1 - plaque * .72), r = Math.max(9, H * .05);
      cells.forEach(function (c) {
        c.x += dt * flow * c.s * (1 + plaque * 1.6 * bump(c.x));
        if (c.x > 1.05) { c.x = -.05; c.y = Math.random() * 2 - 1; }
        var room = R * (1 - plaque * bump(c.x)) - r * .8, y = mid + c.y * Math.max(2, room) + Math.sin(t * 2 + c.r) * 2;
        x.fillStyle = '#dd6b4d'; x.beginPath(); x.ellipse(c.x * W, y, r * 1.15, r * .88, Math.sin(c.r + t) * .4, 0, 7); x.fill();
        x.fillStyle = '#bd5339'; x.beginPath(); x.ellipse(c.x * W, y, r * .55, r * .38, Math.sin(c.r + t) * .4, 0, 7); x.fill();
      });
    });
    function set() { n = picks.filter(function (p) { return p.getAttribute('aria-pressed') === 'true'; }).length; out.textContent = say[n]; if (n === picks.length) win('artery'); st.nudge(); }
    picks.forEach(function (p) { p.addEventListener('click', function () { p.setAttribute('aria-pressed', p.getAttribute('aria-pressed') !== 'true'); set(); }); });
    set();
  });

  /* ---------- Air quality ---------- */
  act('air', function (root) {
    var r = $('input', root), o = $('output', root), bits = $$('.bits circle', root), smog = $('.smog', root), hole = $('.hole', root);
    var info = [
      ['Low risk', 'Enjoy your usual outdoor activities.', 'Enjoy your usual outdoor activities.'],
      ['Moderate risk', 'Consider cutting back or rescheduling hard exercise outside if you have symptoms.', 'Keep your usual plans unless you have symptoms like coughing or throat irritation.'],
      ['High risk', 'Cut back or reschedule hard exercise outside.', 'Consider cutting back on hard exercise outside if you have symptoms like coughing or throat irritation.'],
      ['Very high risk', 'Avoid hard exercise outside.', 'Cut back or reschedule hard exercise outside, especially if you have symptoms.']];
    function set() {
      var v = +r.value, k = v < 4 ? 0 : v < 7 ? 1 : v < 11 ? 2 : 3, p = (v - 1) / 10;
      o.textContent = (v > 10 ? '10+' : v) + ', ' + info[k][0].toLowerCase();
      r.setAttribute('aria-valuetext', o.textContent);
      $('.risk', root).textContent = info[k][1]; $('.gen', root).textContent = info[k][2];
      if (v > 10) win('air'); smog.setAttribute('opacity', p * .72); hole.setAttribute('r', 88 - p * 52);
      bits.forEach(function (b, i) { b.setAttribute('opacity', i / bits.length < p ? .85 : 0); });
    }
    r.addEventListener('input', set); set();
  });

  /* ---------- Insulin ---------- */
  act('insulin', function (root) {
    var picks = $$('.pick', root), out = $('.out', root), send = $('.send', root), mode = 0, cubes = [], fed = 0, open = 0, need = 0, t = 0, feed = 0, auto = 0, level = 0;
    var say = ['The pancreas senses sugar and releases insulin by itself. The doors open, sugar goes in and the level stays steady.',
      'In type 1, the body makes little or no insulin, so it has to come from a pen or a pump. You’re the pump. Send insulin when sugar climbs.',
      'In type 2, the doors get stiff. The same insulin works less well, so it takes about three sends to open them. Moving more and medication help.'];
    function eat(k) { for (var i = 0; i < k && cubes.length < 34; i++) cubes.push({ x: -.02 - Math.random() * .12, y: .16 + Math.random() * .3, v: .05 + Math.random() * .05, p: Math.random() * 6, go: -1 }); }
    function insulin() { need++; if (need >= (mode === 2 ? 3 : 1)) { open = 2.6; need = 0; } st.nudge(); }
    var st = stage(root, function (x, W, H, dt) {
      t += dt; feed += dt; open = Math.max(0, open - dt);
      if (feed > 2.4) { feed = 0; eat(2); }
      level = cubes.filter(function (c) { return c.go < 0; }).length;
      if (mode === 0 && level > 7 && !open) { auto += dt; if (auto > .5) { auto = 0; insulin(); } }
      x.fillStyle = '#703040'; x.fillRect(0, 0, W, H);
      x.fillStyle = '#944759'; for (var s = 0; s < 4; s++) { x.beginPath(); x.ellipse((s * .3 + t * .02) % 1.2 * W - 40, H * (.18 + s % 2 * .22), 60, 9, 0, 0, 7); x.fill(); }
      var n = W < 520 ? 2 : 3, r = Math.min(H * .27, W / n * .4), cy = H * .8, i, cx;
      for (i = 0; i < n; i++) {
        cx = W * (i + .5) / n;
        x.fillStyle = '#66856a'; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill();
        x.fillStyle = '#8ba888'; x.beginPath(); x.arc(cx - r * .06, cy - r * .06, r * .92, 0, 7); x.fill();
        var w = r * .34 * (open ? 1 : 0);
        x.fillStyle = INK; x.fillRect(cx - r * .36, cy - r * 1.04, r * .72, r * .24);
        x.fillStyle = '#e6b25a'; x.fillRect(cx - r * .36 - w, cy - r * 1.08, r * .36, r * .28); x.fillRect(cx + w, cy - r * 1.08, r * .36, r * .28);
        face(x, cx, cy + r * .02, r * .55, fed < 3 && level > 14);
      }
      cubes = cubes.filter(function (c) {
        if (c.go < 0) {
          c.x += c.v * dt; if (c.x > 1) c.x = 0;
          if (open && Math.random() < dt * 1.6 && c.x > 0) c.go = Math.min(n - 1, Math.floor(c.x * n));
        } else {
          var tx = (c.go + .5) / n; c.x += (tx - c.x) * Math.min(1, dt * 5);
          if (Math.abs(tx - c.x) < .03) c.y += dt * .55;
          if (c.y > .72) { fed++; return false; }
        }
        var a = c.x * W, b = c.y * H + Math.sin(t * 2 + c.p) * 3, q = Math.max(8, H * .032);
        x.fillStyle = '#fff'; x.fillRect(a - q, b - q, q * 2, q * 2); x.fillStyle = '#e5c6d3'; x.fillRect(a + q * .4, b - q, q * .6, q * 2);
        x.fillStyle = INK; x.beginPath(); x.arc(a - q * .55, b - q * .1, 1.8, 0, 7); x.arc(a + q * .05, b - q * .1, 1.8, 0, 7); x.fill();
        return true;
      });
      // Blood sugar gauge: low, in range, high
      var gw = Math.min(W * .56, 340), gx = 18, gy = 18;
      x.fillStyle = '#fbf3e6'; x.beginPath(); x.roundRect(gx - 8, gy - 8, gw + 16, 46, 12); x.fill();
      x.fillStyle = '#8fb3b8'; x.fillRect(gx, gy + 20, gw * .12, 10); x.fillStyle = '#66856a'; x.fillRect(gx + gw * .12, gy + 20, gw * .38, 10); x.fillStyle = '#dd6b4d'; x.fillRect(gx + gw * .5, gy + 20, gw * .5, 10);
      x.fillStyle = INK; x.font = '600 14px Rubik, sans-serif'; x.textAlign = 'left';
      x.fillText('Blood sugar: ' + (level < 3 ? 'low' : level < 12 ? 'in range' : 'too high'), gx, gy + 11);
      var m = gx + Math.min(1, level / 24) * gw; x.beginPath(); x.arc(m, gy + 25, 9, 0, 7); x.fill();
    });
    function set(i) { mode = i; press(picks, picks[i]); cubes = []; fed = 0; need = 0; open = 0; eat(7); cubes.forEach(function (c) { c.x = Math.random(); }); out.textContent = say[i]; send.disabled = i === 0; st.nudge(); }
    picks.forEach(function (p, i) { p.addEventListener('click', function () { set(i); }); });
    var sent = 0; send.addEventListener('click', function () { insulin(); if (++sent === 5) win('insulin'); });
    $('.eat', root).addEventListener('click', function () { eat(8); st.nudge(); });
    set(0);
  });

  /* ---------- Quizzes: true or false, and guess the number ---------- */
  function quiz(root, onShow, onDone) {
    var items = JSON.parse(root.dataset.items), at = 0, score = 0, dots = $('.dots', root), q = $('.q', root), slot = $('.res-slot', root), next = $('.next', root);
    items.forEach(function () { dots.appendChild(el('i')); });
    function show() {
      [].forEach.call(dots.children, function (d, i) { d.classList.toggle('now', i === at); });
      q.textContent = items[at].q; slot.textContent = ''; next.hidden = true; onShow(items[at]);
    }
    next.addEventListener('click', function () {
      if (at < items.length - 1) { at++; show(); return; }
      if (next.dataset.over) { delete next.dataset.over; at = 0; score = 0; [].forEach.call(dots.children, function (d) { d.className = ''; }); show(); return; }
      win(root.dataset.act); q.textContent = onDone(score, items.length); slot.textContent = ''; next.textContent = 'Play again'; next.dataset.over = 1;
    });
    show();
    return function (good, title) {
      var it = items[at], v = el('div', 'verdict'), p = el('p', '', it.w);
      if (good) score++;
      dots.children[at].classList.add(good ? 'good' : 'miss');
      v.appendChild(el('b', '', title)); v.appendChild(p);
      if (it.s) { var a = el('a', '', it.s[0]), s = el('p', 'src', 'Source: '); a.href = it.s[1]; s.appendChild(a); v.appendChild(s); }
      slot.appendChild(v);
      next.textContent = at < items.length - 1 ? 'Next one' : 'See my score'; next.hidden = false; next.focus({ preventScroll: true });
    };
  }
  act('myths', function (root) {
    var t = $('.t', root), f = $('.f', root), cur;
    var judge = quiz(root, function (it) { cur = it; t.hidden = f.hidden = false; }, function (s, n) {
      return s === n ? 'Perfect score, ' + s + ' out of ' + n + '. Go settle some arguments.' : 'You got ' + s + ' out of ' + n + '. Now you know the rest too.';
    });
    function pick(v) { t.hidden = f.hidden = true; var ok = v === cur.a; judge(ok, (ok ? 'You got it. ' : 'Not quite. ') + (cur.a ? 'It’s true.' : 'It’s false.')); }
    t.addEventListener('click', function () { pick(1); }); f.addEventListener('click', function () { pick(0); });
  });
  act('guess', function (root) {
    var r = $('input', root), o = $('output', root), lock = $('.lock', root), box = $('.controls', root), cur;
    var judge = quiz(root, function (it) { cur = it; lock.hidden = false; box.hidden = false; r.disabled = false; r.value = 50; o.textContent = 50; }, function (s, n) {
      box.hidden = true; return 'You were within 5 on ' + s + ' out of ' + n + (s > 2 ? '. Sharp eye.' : '. These numbers surprise a lot of people.');
    });
    r.addEventListener('input', function () { o.textContent = r.value; });
    lock.addEventListener('click', function () {
      var d = Math.abs(r.value - cur.a); lock.hidden = true; r.disabled = true;
      judge(d <= 5, d === 0 ? 'Exactly right!' : d <= 5 ? 'So close, you were off by ' + d + '.' : 'You were off by ' + d + '.');
    });
  });

  /* ---------- Missions ---------- */
  act('pulse', function (root) {
    var b = $('.pulse-btn', root), num = $('.bpm', root), out = $('.out', root), taps = [];
    function reset() { taps = []; num.textContent = 0; out.textContent = 'Tap along with your pulse to start.'; }
    b.addEventListener('click', function () {
      var now = performance.now();
      if (taps.length && now - taps[taps.length - 1] > 3000) taps = [];
      taps.push(now); if (taps.length > 16) taps.shift();
      b.classList.remove('hit'); void b.offsetWidth; b.classList.add('hit');
      if (taps.length < 5) { out.textContent = 'Keep going, still listening.'; return; }
      var bpm = Math.round(60000 * (taps.length - 1) / (now - taps[0])); num.textContent = bpm;
      if (taps.length < 10) { out.textContent = 'Getting a reading.'; return; }
      if (bpm >= 30 && bpm <= 220) win('pulse');
      out.textContent = bpm > 220 || bpm < 30 ? 'That looks like a miscount. Start over and tap once per beat.'
        : bpm > 100 ? 'Above the usual resting range. Moving, stress and caffeine all speed it up. Rest and try again. If it stays high or you feel unwell, talk to a nurse at 811.'
        : bpm >= 60 ? 'Inside the usual resting range for ages 10 and up.'
        : 'Below the usual range. That’s common in trained athletes. If you feel dizzy or unwell, talk to a nurse at 811.';
    });
    $('.again', root).addEventListener('click', reset);
  });

  act('day', function (root) {
    var ages = $$('.pick', root), r = $$('input', root), o = $$('output', root), out = $('.out', root), old = true, touched = false;
    var parts = [['Sleep', '#3c4a68'], ['School', '#8fb3b8'], ['Active', '#dd6b4d'], ['Screens for fun', '#e08a5a'], ['Everything else', '#dfd7e4']];
    var day = $('.day', root), key = $('.key', root);
    parts.forEach(function (p) {
      var i = el('i'); i.style.background = p[1]; day.appendChild(i);
      var s = el('span'), k = el('i'); k.style.background = p[1]; s.appendChild(k); s.appendChild(document.createTextNode(p[0])); key.appendChild(s);
    });
    function hrs(v) { var m = Math.round(v * 60), h = Math.floor(m / 60), q = m % 60; return (h ? h + ' h' : '') + (h && q ? ' ' : '') + (q || !h ? q + ' min' : ''); }
    function set() {
      var v = r.map(function (i) { return +i.value; }), lo = old ? 8 : 9, hi = old ? 10 : 11, tips = [], left = 24 - v[0] - 6.5 - v[1] - v[2];
      v.forEach(function (n, i) { o[i].textContent = hrs(n); r[i].setAttribute('aria-valuetext', hrs(n)); });
      [v[0], 6.5, v[1], v[2], Math.max(0, left)].forEach(function (n, i) { day.children[i].style.width = n / 24 * 100 + '%'; });
      if (v[0] < lo) tips.push('Sleep: ' + hrs(lo - v[0]) + ' more gets you to the ' + lo + ' to ' + hi + ' hours recommended at your age.');
      if (v[0] > hi) tips.push('Sleep: a little over the ' + lo + ' to ' + hi + ' hours recommended at your age.');
      if (v[1] < 1) tips.push('Movement: add ' + hrs(1 - v[1]) + '. Dance, a pickup game or a fast walk all count.');
      if (v[2] > 2) tips.push('Screens: the guideline is 2 hours or less for fun. Trading ' + hrs(v[2] - 2) + ' would get you there.');
      out.textContent = '';
      if (!tips.length) { out.appendChild(el('strong', '', 'This day meets all three guidelines.')); if (touched) win('day'); return; }
      out.appendChild(el('strong', '', tips.length === 3 ? 'Start with one small change:' : 'Nearly there:'));
      var ul = el('ul', 'list'); tips.forEach(function (t) { ul.appendChild(el('li', '', t)); }); out.appendChild(ul);
    }
    r.forEach(function (i) { i.addEventListener('input', function () { touched = true; set(); }); });
    ages.forEach(function (a, i) { a.addEventListener('click', function () { old = i === 1; press(ages, a); set(); }); });
    set();
  });

  /* ---------- Plate: foods and cultures come from foods.js ---------- */
  act('plate', function (root) {
    var F = window.ThriveFoods, pick = $('#cul', root), shelves = $('.shelves', root), out = $('.plate-out', root), about = $('.cul-out', root), form = $('.own', root), plate = $('.plate', root);
    var names = ['vegetables and fruit', 'grains and starches', 'protein'], titles = ['Vegetables and fruit', 'Grains and starches', 'Protein'], room = [4, 2, 2];
    var spots = [[[136, 98], [84, 172], [152, 196], [118, 276]], [[262, 98], [306, 160]], [[258, 302], [306, 240]]], sizes = [80, 78, 78];
    var on = [], cards = [], extra = [];
    F.regions.forEach(function (r) {
      var g = el('optgroup'); g.label = r.name;
      r.cultures.forEach(function (c) { var o = el('option', '', c.name); o.value = c.name; g.appendChild(o); c.region = r.name; });
      pick.appendChild(g);
    });
    Object.keys(F.foods).sort().forEach(function (n) { var o = el('option'); o.value = n; $('#all-foods', root).appendChild(o); });
    var all = F.regions.reduce(function (a, r) { return a.concat(r.cultures); }, []);

    plate.innerHTML = '<svg viewBox="0 0 400 400" role="img" aria-label="A plate split into vegetables and fruit, grains and starches, and protein"><ellipse cx="200" cy="384" rx="170" ry="16" fill="#193b3f"/><circle cx="200" cy="200" r="194" fill="#fbf3e6"/><circle cx="200" cy="200" r="194" fill="none" stroke="#e6d5c9" stroke-width="6"/><circle cx="200" cy="200" r="166" fill="#fff"/>' +
      '<path class="part" d="M194 40A160 160 0 0 0 194 360Z" fill="#cceade"/><path class="part" d="M206 40A160 160 0 0 1 360 194H206Z" fill="#f1deaf"/><path class="part" d="M206 206H360A160 160 0 0 1 206 360Z" fill="#f4d0ba"/><g class="on"></g></svg>';
    var layer = $('.on', plate), parts = $$('.part', plate);

    function svg(f, cls) { return '<svg class="' + (cls || '') + '" viewBox="-2 -2 104 104" aria-hidden="true">' + F.draw(f) + '</svg>'; }
    function place() { // keep drawings that are already there, so only new food drops in
      var used = [0, 0, 0], keep = [];
      on.forEach(function (f) {
        var k = used[f.part]++, p = spots[f.part][k], z = sizes[f.part], g = f.el;
        if (!g) {
          g = f.el = document.createElementNS('http://www.w3.org/2000/svg', 'g');
          g.innerHTML = '<g class="drop">' + F.draw(f) + '</g>';
          g.addEventListener('click', function () { toggle(f); });
          layer.appendChild(g);
        }
        g.style.transform = 'translate(' + (p[0] - z / 2) + 'px,' + (p[1] - z / 2) + 'px) scale(' + z / 100 + ')';
        keep.push(g);
      });
      $$('.on > g', plate).forEach(function (g) { if (keep.indexOf(g) < 0) g.remove(); });
      parts.forEach(function (p, i) { p.classList.toggle('full', used[i] === room[i]); });
      return used;
    }
    function tell(first) {
      var used = place(), gaps = names.filter(function (_, i) { return used[i] < room[i]; });
      cards.forEach(function (c) { c.b.setAttribute('aria-pressed', on.indexOf(c.f) > -1); });
      out.textContent = first && !gaps.length ? first : (first || '') + (!on.length ? 'Your plate is empty. Tap a food to start.' : gaps.length ? 'Still room for ' + gaps.join(' and ') + '.' : 'That’s a balanced plate! Now try one from a friend’s culture.');
      if (!gaps.length) win('plate');
    }
    function toggle(f) {
      var k = on.indexOf(f), full = '';
      if (k > -1) { on.splice(k, 1); f.el = null; }
      else if (on.filter(function (o) { return o.part === f.part; }).length >= room[f.part]) full = 'The ' + names[f.part] + ' part is full. Take something off to swap it. ';
      else on.push(f);
      tell(full);
    }
    function show() {
      var c = all.filter(function (x) { return x.name === pick.value; })[0], list = (c ? c.foods : F.mix).map(function (n) { return F.foods[n]; });
      list = extra.filter(function (f) { return list.indexOf(f) < 0; }).concat(list);
      about.textContent = c ? c.name + '. ' + list.length + ' foods to try. Foods already on your plate stay, so you can mix cultures.' : F.regions.length + ' groups and ' + all.length + ' cultures and food traditions to choose from.';
      shelves.textContent = ''; cards = [];
      titles.forEach(function (t, p) {
        var s = el('section'), row = el('div', 'foods');
        s.appendChild(el('h3', '', t));
        list.filter(function (f) { return f.part === p; }).forEach(function (f, i) {
          var b = el('button', 'food');
          b.type = 'button'; b.style.setProperty('--i', i); b.innerHTML = svg(f);
          b.appendChild(el('b', '', f.name)); if (f.note) b.appendChild(el('small', '', f.note));
          b.addEventListener('click', function () { toggle(f); });
          cards.push({ b: b, f: f }); row.appendChild(b);
        });
        s.appendChild(row); shelves.appendChild(s);
      });
      tell();
    }
    pick.addEventListener('change', show);
    $('.dice', root).addEventListener('click', function () { pick.value = all[Math.floor(Math.random() * all.length)].name; show(); });
    $('.wipe', root).addEventListener('click', function () { on.forEach(function (f) { f.el = null; }); on = []; tell(); });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var box = $('#own-n', root), n = box.value.trim(), p = +$('#own-p', root).value, f;
      if (!n) return;
      Object.keys(F.foods).forEach(function (k) { if (k.toLowerCase() === n.toLowerCase()) f = F.foods[k]; });
      f = f || extra.filter(function (x) { return x.name === n; })[0] || { name: n, note: '', part: p, shape: ['salad', 'rice', 'soup'][p], color: ['#7dae63', '#dbbf82', '#cda160'][p] };
      if (extra.indexOf(f) < 0) extra.unshift(f);
      box.value = ''; show(); if (on.indexOf(f) < 0) toggle(f);
    });
    on = [F.foods.Mango, F.foods['Jollof rice'], F.foods.Falafel];
    show();
  });

  act('breath', function (root) {
    var b = $('.breath', root), word = $('strong', root), out = $('.out', root), go = $('.go', root), timer;
    function stop(msg) { clearTimeout(timer); timer = null; b.classList.remove('in'); word.textContent = 'Ready?'; go.textContent = 'Start'; out.textContent = msg; }
    function step(n) {
      if (n === 10) { win('breath'); stop('Done. Notice how your shoulders feel now.'); return; }
      var inn = n % 2 === 0; b.classList.toggle('in', inn); word.textContent = inn ? 'In' : 'Out';
      out.textContent = 'Breath ' + (Math.floor(n / 2) + 1) + ' of 5';
      timer = setTimeout(function () { step(n + 1); }, 4000);
    }
    go.addEventListener('click', function () { if (timer) stop('Stopped. Start again whenever you like.'); else { go.textContent = 'Stop'; step(0); } });
  });

  act('quit', function (root) {
    var r = $('input', root), o = $('output', root), out = $('.out', root), art = $('.art svg', root);
    var s = [['Just now', 'The clock starts here.'], ['20 minutes', 'Heart rate and blood pressure drop.'], ['12 hours', 'Carbon monoxide in the blood falls to normal.'], ['2 to 12 weeks', 'Circulation improves and the lungs work better.'], ['1 to 9 months', 'Less coughing and shortness of breath.'], ['1 year', 'The risk of coronary heart disease is about half that of someone who smokes.'], ['5 years', 'From here, over 5 to 15 years, stroke risk falls to that of someone who doesn’t smoke.'], ['10 years', 'The risk of lung cancer falls to about half that of someone who smokes.'], ['15 years', 'The risk of coronary heart disease is that of someone who doesn’t smoke.']];
    function set() {
      var v = +r.value; o.textContent = s[v][0]; r.setAttribute('aria-valuetext', s[v][0]); out.textContent = s[v][1];
      art.style.filter = 'grayscale(' + (.85 - v * .106) + ') brightness(' + (.6 + v * .05) + ')';
      if (v === 8) win('quit');
    }
    r.addEventListener('input', set); set();
  });

  /* ---------- Ripple ---------- */
  act('ripple', function (root) {
    var kids = $$('button', root), slide = root.closest('.slide'), out = $('.ripple-out', slide), run = 0;
    function tell() { var n = kids.filter(function (k) { return k.classList.contains('on'); }).length; if (n === kids.length) win('ripple'); out.textContent = n ? n + ' of ' + kids.length + ' students have heard.' : 'Nobody has heard yet.'; }
    function reset() { run++; kids.forEach(function (k) { k.classList.remove('on'); }); tell(); }
    kids.forEach(function (k, i) {
      k.addEventListener('click', function () {
        reset(); var me = run, cols = getComputedStyle(root).gridTemplateColumns.split(' ').length;
        kids.forEach(function (o, j) {
          var d = Math.abs(i % cols - j % cols) + Math.abs(Math.floor(i / cols) - Math.floor(j / cols));
          setTimeout(function () { if (me === run) { o.classList.add('on'); tell(); } }, calm ? 0 : d * 330);
        });
      });
    });
    $('.ripple-again', slide).addEventListener('click', reset);
  });

  /* ---------- Filters ---------- */
  function filter(root, items) {
    var bs = $$('.picks .pick', root);
    bs.forEach(function (b) { b.addEventListener('click', function () { press(bs, b); items.forEach(function (n) { n.hidden = b.dataset.k !== 'all' && n.dataset.k.split(' ').indexOf(b.dataset.k) < 0; if (!n.hidden) n.classList.add('in'); }); }); });
  }
  act('library', function (root) { filter(root, $$('li', root)); });
  act('team', function (root) { filter(root, $$('.person', root)); });
  act('support', function (root) {
    var want = { need: 'all', place: 'all' }, items = $$('.res', root);
    function set() {
      var n = 0;
      items.forEach(function (i) {
        var ok = (want.need === 'all' || i.dataset.need === want.need || i.dataset.need === 'any') && (want.place === 'all' || i.dataset.place === want.place);
        i.hidden = !ok; if (ok) n++;
      });
      $('.count', root).textContent = n + (n === 1 ? ' service' : ' services'); $('.none', root).hidden = n > 0;
    }
    ['need', 'place'].forEach(function (k) {
      var bs = $$('[data-' + k + '].pick', root);
      bs.forEach(function (b) { b.addEventListener('click', function () { press(bs, b); want[k] = b.dataset[k]; set(); }); });
    });
    set();
  });

  /* ---------- Where would you land? Compare with our study ---------- */
  act('land', function (root) {
    var items = JSON.parse(root.dataset.items), picks = $('.picks', root), input = $('input', root), num = $('output', root);
    var slot = $('.res-slot', root), ends = $$('.ends span', root), now;
    var bs = items.map(function (it) {
      var b = el('button', 'pick', it.n);
      b.type = 'button';
      b.addEventListener('click', function () { show(it, b); });
      picks.append(b);
      return b;
    });
    function show(it, b) {
      now = it; press(bs, b);
      $('.q', root).textContent = it.q;
      input.max = it.v.length;
      input.value = num.textContent = Math.ceil(it.v.length / 2);
      ends[0].textContent = it.lo; ends[1].textContent = it.hi;
      slot.textContent = '';
    }
    input.addEventListener('input', function () { num.textContent = input.value; slot.textContent = ''; });
    $('.btn', root).addEventListener('click', function () {
      var me = +input.value, top = Math.max.apply(null, now.v), lower = 0, plot = el('div', 'plot'), wrap = el('div', 'cols');
      now.v.forEach(function (v, i) {
        var s = el('span', i + 1 === me ? 'you' : ''), bar = el('i');
        if (i + 1 < me) lower += v;
        bar.style.setProperty('--h', v / top);
        s.append(el('b', '', String(v)), bar, el('em', '', String(i + 1)));
        plot.append(s);
      });
      plot.setAttribute('aria-hidden', 'true');
      var same = now.v[me - 1], higher = 36 - lower - same, link = el('a', '', now.l), p = el('p');
      link.href = now.h;
      p.append('You picked ' + me + '. Out of 36 people, ' + same + ' picked the same, ' + lower + ' picked lower and ' + higher + ' picked higher. ' + now.t + ' ', link);
      wrap.append(p, plot);
      slot.textContent = '';
      slot.append(wrap); win('compare');
    });
    show(items[0], bs[0]);
  });

  /* ---------- What gets in your way? ---------- */
  act('barrier', function (root) {
    var bs = $$('.pick', root), out = $('.say', root);
    bs.forEach(function (b) {
      b.addEventListener('click', function () {
        var d = b.dataset, a = el('a', '', d.l);
        press(bs, b); win('barriers');
        a.href = d.h;
        out.textContent = '';
        out.append(el('b', '', d.t), d.p + ' ', a);
      });
    });
  });

  /* ---------- Copy tools ---------- */
  function copy(text, out, done) {
    function no() { out.textContent = 'Copying is blocked in this browser. Here it is to select: ' + text; }
    if (!navigator.clipboard) { no(); return; }
    navigator.clipboard.writeText(text).then(function () { out.textContent = done; }, no);
  }
  act('plan', function (root) {
    $('.copy', root).addEventListener('click', function () {
      var qs = $$(':checked', root).map(function (c) { return '- ' + c.value; }), note = $('textarea', root).value.trim(), out = $('.out', root);
      if (!qs.length && !note) { out.textContent = 'Pick a question or write a note first.'; return; }
      copy((note ? 'What’s been going on: ' + note + '\n\n' : '') + (qs.length ? 'Questions to ask:\n' + qs.join('\n') : ''), out, 'Copied. Paste it into your notes app for the appointment.');
    });
  });
  act('contact', function (root) {
    var go = $('.mail-go', root), out = $('.out', root);
    function msg() { return { s: $(':checked', root).value, b: 'Hi Thrive team,\n\n' + $('textarea', root).value.trim() + '\n\n' + $('#c1', root).value.trim() }; }
    go.addEventListener('click', function () { var m = msg(); go.href = 'mailto:thrivechdm@gmail.com?subject=' + encodeURIComponent(m.s) + '&body=' + encodeURIComponent(m.b); });
    $('.copy', root).addEventListener('click', function () { var m = msg(); copy(m.s + '\n\n' + m.b, out, 'Copied. Paste it into an email to thrivechdm@gmail.com.'); });
  });
})();
