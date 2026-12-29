/* Thrive: the Experiment Zone. Three things live here:
   1. LABS, the content of the labs that have four parts
   2. the kinds of part: put in order, sort, match, find in a picture, make choices, and simulators
   3. moving between categories, labs, case quizzes (in cases.js) and the walk-in clinic (in clinic.js) */
(function () {
  'use strict';
  var T = window.Thrive, calm = T.calm, CASES = window.ThriveCases, F = window.ThriveFoods;
  var INK = '#1d1145', CREAM = '#fff4e2', CORAL = '#ff5d73', BERRY = '#c42a55', WINE = '#7d1733', GOLD = '#ffc93f', TANG = '#ff8f3f', MINT = '#3fd6b4', GREEN = '#1ea58c', SKY = '#62cdff', BLUE = '#2f9fd6', PINK = '#ff9aa8', ROSE = '#ffc2c4', NIGHT = '#12092f';
  function $(s, e) { return (e || document).querySelector(s); }
  function $$(s, e) { return Array.prototype.slice.call((e || document).querySelectorAll(s)); }
  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
  function btn(cls, text, fn) { var b = el('button', cls, text); b.type = 'button'; if (fn) b.addEventListener('click', fn); return b; }
  function mix(list) { var a = list.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function store(k, v) { try { if (v === undefined) return JSON.parse(localStorage.getItem(k)); localStorage.setItem(k, JSON.stringify(v)); } catch (e) { return null; } }
  var copies = 0;
  function art(name) { // a fresh copy of a picture, with its own ids so two copies never clash
    var t = $('template[data-art="' + name + '"]'), f = t ? t.content.cloneNode(true) : document.createDocumentFragment(), tag = '-' + (++copies);
    $$('clipPath[id]', f).forEach(function (c) { c.id += tag; });
    $$('[clip-path]', f).forEach(function (n) { n.setAttribute('clip-path', n.getAttribute('clip-path').replace(')', tag + ')')); });
    return f;
  }

  /* ---------- Drawing helpers for the simulators ---------- */
  function cir(x, a, b, r, c) { x.fillStyle = c; x.beginPath(); x.arc(a, b, Math.max(0, r), 0, 7); x.fill(); }
  function box(x, a, b, w, h, c, r) { x.fillStyle = c; x.beginPath(); x.roundRect(a, b, Math.max(0, w), Math.max(0, h), r || 0); x.fill(); }
  function line(x, pts, c, w) { x.strokeStyle = c; x.lineWidth = w; x.lineCap = x.lineJoin = 'round'; x.beginPath(); pts.forEach(function (p, i) { if (i) x.lineTo(p[0], p[1]); else x.moveTo(p[0], p[1]); }); x.stroke(); }
  function word(x, s, a, b, size, c, al) { x.fillStyle = c || CREAM; x.font = '700 ' + size + 'px Outfit, sans-serif'; x.textAlign = al || 'center'; x.fillText(s, a, b); }
  function shape(x, d, a, b, s, c) { x.save(); x.translate(a, b); x.scale(s, s); x.fillStyle = c; x.fill(new Path2D(d)); x.restore(); }
  var HEART = 'M0 34C-46 4-40-34-16-34C-6-34 0-26 0-20C0-26 6-34 16-34C40-34 46 4 0 34Z';
  function redcell(x, a, b, r, k) { x.fillStyle = CORAL; x.beginPath(); x.ellipse(a, b, r * 1.15, r * .88, k, 0, 7); x.fill(); x.fillStyle = BERRY; x.beginPath(); x.ellipse(a, b, r * .55, r * .38, k, 0, 7); x.fill(); }
  function gauge(x, a, b, w, v, stops, label) { // stops: [end 0..1, colour]
    box(x, a - 10, b - 26, w + 20, 52, CREAM, 14); word(x, label, a, b - 7, 15, INK, 'left');
    var at = 0; stops.forEach(function (s) { x.fillStyle = s[1]; x.fillRect(a + w * at, b + 4, w * (s[0] - at), 10); at = s[0]; });
    cir(x, a + w * clamp(v, 0, 1), b + 9, 9, INK);
  }
  // A canvas that draws while it is on screen
  function board(host, draw, label) {
    var st = el('div', 'stage'), c = el('canvas'), x = c.getContext('2d'), last = 0, t = 0, W = 0, H = 0;
    c.setAttribute('role', 'img'); c.setAttribute('aria-label', label || 'Animated picture for this part'); st.append(c); host.append(st);
    function size() { var d = Math.min(devicePixelRatio || 1, 2); W = c.clientWidth; H = c.clientHeight; if (!W) return; c.width = W * d; c.height = H * d; x.setTransform(d, 0, 0, d, 0, 0); }
    new ResizeObserver(size).observe(c);
    requestAnimationFrame(function loop(now) {
      if (!c.isConnected) return;
      var dt = clamp((now - last) / 1000, 0, .1); last = now;
      if (W && c.offsetParent) { if (!calm) t += dt; draw(x, W, H, t, dt); }
      requestAnimationFrame(loop);
    });
  }

  /* ---------- The kinds of part. Each gets: visual side, control side, the part, and done() ---------- */
  var KIND = {};
  function tell(box, good, text) { box.className = 'fb ' + (good ? 'yes' : 'no'); box.textContent = ''; box.append(el('b', '', good ? 'Yes.' : 'Not quite.'), ' ' + text); }
  function feedback() { var f = el('div', 'fb'); f.setAttribute('aria-live', 'polite'); return f; }

  KIND.order = function (L, R, p, done) {
    var at = 0, list = el('ol', 'route'), pool = el('div', 'picks'), fb = feedback();
    if (p.art) { L.append(art(p.art)); }
    var marks = $$('[data-k]', L);
    marks.forEach(function (m) { m.setAttribute('class', (m.getAttribute('class') || '') + ' spot'); });
    function tap(i, b) {
      if (i !== at) { tell(fb, false, p.hint || 'Something else comes first.'); b.classList.remove('nope'); void b.offsetWidth; b.classList.add('nope'); return; }
      b.remove(); var li = el('li'); li.append(el('b', '', p.items[i][0])); if (p.items[i][1]) li.append(' ' + p.items[i][1]); list.append(li);
      marks.forEach(function (m) { if (+m.dataset.k === i) m.classList.add('lit'); });
      fb.className = 'fb'; fb.textContent = '';
      if (++at === p.items.length) done();
    }
    mix(p.items.map(function (_, i) { return i; })).forEach(function (i) { var b = btn('pick', p.items[i][0], function () { tap(i, b); }); pool.append(b); });
    if (p.art) R.append(pool, fb, list); else { L.append(list); R.append(pool, fb); list.classList.add('big-route'); }
  };

  KIND.sort = function (L, R, p, done) {
    var deck = mix(p.cards), total = deck.length, ok = 0, cur, fb = feedback(), left = el('p', 'left'), bins = el('div', 'bins'), next = btn('btn', 'Next card', show), card = el('div', 'card'), t0 = 0;
    next.hidden = true;
    if (p.draw) board(L, function (x, W, H, t) { if (cur) p.draw(x, W, H, cur, t, t - t0); t0 = Math.min(t0, t); }, p.alt);
    if (p.food) card.classList.add('has-food');
    p.bins.forEach(function (n, i) { bins.append(btn('pick', n, function () { choose(i); })); });
    function show() {
      cur = deck.shift(); next.hidden = true; bins.hidden = false; fb.className = 'fb'; fb.textContent = '';
      card.textContent = ''; card.classList.remove('in'); void card.offsetWidth; card.classList.add('in');
      if (p.food && F.foods[cur.food || cur.n]) { var s = el('span'); s.innerHTML = '<svg viewBox="-2 -2 104 104" aria-hidden="true">' + F.draw(F.foods[cur.food || cur.n]) + '</svg>'; card.append(s); }
      card.append(el('b', '', cur.n)); left.textContent = ok + ' of ' + total + ' sorted';
    }
    function choose(i) {
      var good = i === cur.b; bins.hidden = true; tell(fb, good, (good ? '' : 'It goes in “' + p.bins[cur.b] + '”. ') + cur.w);
      if (good) ok++; else deck.push(cur);
      left.textContent = ok + ' of ' + total + ' sorted';
      if (ok === total) { done(); return; }
      next.textContent = good ? 'Next card' : 'Next card (this one comes back)'; next.hidden = false; next.focus({ preventScroll: true });
    }
    (p.draw ? R : L).append(card); R.append(left, bins, fb, next); show();
  };

  KIND.match = function (L, R, p, done) {
    var a, ok = 0, fb = feedback(), A = el('div', 'half'), B = el('div', 'half');
    A.append(el('h4', '', p.heads[0])); B.append(el('h4', '', p.heads[1]));
    mix(p.pairs).forEach(function (q) { var b = btn('pick', q[0], function () { $$('.pick', A).forEach(function (o) { o.setAttribute('aria-pressed', o === b); }); a = q; a.el = b; fb.className = 'fb'; fb.textContent = 'Now tap its match.'; }); b.setAttribute('aria-pressed', 'false'); A.append(b); });
    mix(p.pairs).forEach(function (q) {
      var b = btn('pick', q[1], function () {
        if (!a) { fb.textContent = 'Pick one from the first list, then its match.'; return; }
        if (a !== q) { tell(fb, false, 'Try a different match for “' + a[0] + '”.'); b.classList.remove('nope'); void b.offsetWidth; b.classList.add('nope'); return; }
        ok++; [a.el, b].forEach(function (n) { n.classList.add('paired'); n.setAttribute('aria-pressed', 'false'); n.dataset.n = ok; n.disabled = true; });
        tell(fb, true, q[2]); a = null; if (ok === p.pairs.length) done();
      });
      B.append(b);
    });
    L.append(A); R.append(B); L.parentNode.classList.add('matching'); L.parentNode.append(fb);
  };

  KIND.find = function (L, R, p, done) {
    var got = 0, list = el('ul', 'found'), fb = feedback(), count = el('p', 'left');
    L.append(art(p.art));
    function say() { count.textContent = got + ' of ' + p.spots.length + ' found'; }
    function wire(g, name, fn) {
      g.setAttribute('role', 'button'); g.setAttribute('tabindex', '0'); g.setAttribute('aria-label', name); g.classList.add('hot');
      g.addEventListener('click', fn); g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fn(); } });
    }
    p.spots.forEach(function (s) {
      var g = $('[data-k="' + s[0] + '"]', L), li = el('li');
      if (p.clues) li.textContent = s[3]; else li.hidden = true;
      list.append(li);
      wire(g, s[1], function () {
        if (g.classList.contains('lit')) return;
        g.classList.add('lit'); got++; li.hidden = false; li.className = 'got'; li.textContent = ''; li.append(el('b', '', s[1] + '.'), ' ' + s[2]); tell(fb, true, s[1] + '.'); say();
        if (got === p.spots.length) done();
      });
    });
    (p.decoys || []).forEach(function (s) { wire($('[data-k="' + s[0] + '"]', L), s[1], function () { tell(fb, false, s[2]); }); });
    say(); R.append(count, fb, list);
  };

  KIND.choose = function (L, R, p, done) {
    var at = 0, sc = el('div', 'beat'), opts = el('div', 'answers'), fb = feedback(), next = btn('btn', 'What happens next?', function () { at++; show(); });
    function show() {
      var s = p.scenes[at]; sc.textContent = ''; opts.textContent = ''; fb.className = 'fb'; fb.textContent = ''; next.hidden = true;
      sc.append(el('p', 'left', 'Moment ' + (at + 1) + ' of ' + p.scenes.length));
      if (s.d) sc.append(el('div', 'readout', s.d));
      sc.append(el('p', '', s.s)); R.querySelector('h4').textContent = s.q;
      mix(s.o).forEach(function (o) {
        var b = btn('ans', o[0], function () {
          tell(fb, !!o[2], o[1]);
          if (!o[2]) { b.disabled = true; b.classList.add('miss'); return; }
          $$('.ans', opts).forEach(function (n) { n.disabled = true; }); b.classList.add('good');
          if (at === p.scenes.length - 1) done(); else { next.hidden = false; next.focus({ preventScroll: true }); }
        });
        opts.append(b);
      });
    }
    L.append(sc); R.append(el('h4', ''), opts, fb, next); show();
  };

  // Simulators: controls change s, e follows smoothly, goals tick off one by one
  KIND.sim = function (L, R, p, done) {
    var s = { hold: false }, e = {}, at = 0, over = false, out = el('p', 'readline'), goals = el('ol', 'goals'), ctl = el('div', 'controls'), wait;
    p.controls.forEach(function (c) { if (c.id) s[c.id] = c.v; });
    if (p.init) p.init(s);
    out.setAttribute('aria-live', 'polite'); goals.setAttribute('aria-live', 'polite');
    p.goals.forEach(function (g) { goals.append(el('li', '', g.t)); });
    function mark() { $$('li', goals).forEach(function (li, i) { li.className = i < at ? 'got' : i === at ? 'now' : ''; }); }
    function check() {
      if (over || !p.goals[at].ok(s, e)) return;
      var g = p.goals[at], li = goals.children[at]; li.append(el('span', '', ' ' + g.w)); at++; mark();
      if (p.reached) p.reached(s, at);
      if (at === p.goals.length) { over = true; done(); } else if (!p.live) { clearTimeout(wait); wait = setTimeout(check, 900); } // the next goal may already be met
    }
    function say() { if (p.read) { var r = p.read(s); if (r !== out.textContent) out.textContent = r; } }
    function change(now) { say(); clearTimeout(wait); wait = setTimeout(check, now ? 60 : 450); }
    p.controls.forEach(function (c, i) {
      var w = el('div'), id = 'k' + Math.random().toString(36).slice(2, 8);
      if (c.type === 'range') {
        var lab = el('label', 'lab-l'), o = el('output'), r = el('input'); lab.htmlFor = r.id = id; lab.append(el('span', '', c.n), o);
        r.type = 'range'; r.min = c.min; r.max = c.max; r.step = c.step || 1; r.value = c.v;
        var f = function () { s[c.id] = +r.value; o.textContent = c.fmt ? c.fmt(s[c.id]) : s[c.id]; r.setAttribute('aria-valuetext', o.textContent); };
        r.addEventListener('input', function () { f(); if (c.on) c.on(s); change(); }); f(); w.append(lab, r);
      } else if (c.type === 'toggle') {
        var row = ctl.lastChild && ctl.lastChild.classList.contains('togs') ? ctl.lastChild : null; if (!row) { row = el('div', 'picks togs'); ctl.append(row); }
        var b = btn('pick', '', function () { s[c.id] = !s[c.id]; b.setAttribute('aria-pressed', s[c.id]); change(1); }); b.setAttribute('aria-pressed', !!c.v);
        if (c.food) { b.classList.add('foodpick'); b.innerHTML = '<svg viewBox="-2 -2 104 104" aria-hidden="true">' + F.draw(F.foods[c.food]) + '</svg>'; }
        b.append(el('span', '', c.n)); row.append(b); return;
      } else if (c.type === 'pick') {
        var l2 = el('label', 'lab-l'), sel = el('select', 'field'); l2.htmlFor = sel.id = id; l2.append(el('span', '', c.n));
        c.opts.forEach(function (o2, k) { var op = el('option', '', o2[0]); op.value = k; sel.append(op); }); sel.value = c.v;
        sel.addEventListener('change', function () { s[c.id] = +sel.value; change(1); }); w.append(l2, sel); w.className = 'sel';
        var sr = ctl.lastChild && ctl.lastChild.classList.contains('sels') ? ctl.lastChild : null; if (!sr) { sr = el('div', 'sels'); ctl.append(sr); } sr.append(w); return;
      } else {
        var br = ctl.lastChild && ctl.lastChild.classList.contains('acts') ? ctl.lastChild : null; if (!br) { br = el('div', 'picks acts'); ctl.append(br); }
        var k = btn('btn' + (i && c.type !== 'hold' ? ' ghost' : ''), c.n);
        if (c.type === 'hold') {
          var up = function () { if (s.hold) { s.hold = false; if (c.up) c.up(s); change(1); } };
          k.addEventListener('pointerdown', function (ev) { ev.preventDefault(); k.focus({ preventScroll: true }); s.hold = true; }); addEventListener('pointerup', up); addEventListener('pointercancel', up); k.addEventListener('blur', up);
          k.addEventListener('contextmenu', function (ev) { ev.preventDefault(); });
          k.addEventListener('keydown', function (ev) { if (ev.key === ' ' || ev.key === 'Enter') { ev.preventDefault(); s.hold = true; } }); k.addEventListener('keyup', function (ev) { if (ev.key === ' ' || ev.key === 'Enter') up(); });
          k.classList.add('holdme');
        } else k.addEventListener('click', function () { c.go(s); change(1); });
        br.append(k); return;
      }
      ctl.append(w);
    });
    board(L, function (x, W, H, t, dt) {
      Object.keys(s).forEach(function (k) { var v = +s[k]; if (isNaN(v)) return; e[k] = e[k] === undefined || calm ? v : e[k] + (v - e[k]) * Math.min(1, dt * 5); });
      if (p.tick) { p.tick(s, dt); if (p.live) { say(); check(); } }
      p.draw(x, W, H, s, e, t, dt);
    }, p.alt);
    R.append(ctl, out, goals); mark(); change();
  };

  /* ---------- What the simulators look like ---------- */
  function vessel(x, W, H, open, t, speed, y) { // a tube of blood seen from the side
    var mid = y || H * .5, R = H * .26, g = R * open;
    box(x, 0, mid - R * 1.34, W, R * 2.68, BERRY); box(x, 0, mid - R * 1.18, W, R * 2.36, PINK); box(x, 0, mid - g, W, g * 2, WINE);
    for (var i = 0; i < 20; i++) { var u = ((i * .618 + t * speed * (.7 + i % 4 * .15)) % 1.1) * W - 20; redcell(x, u, mid + Math.sin(i * 7.3) * Math.max(0, g - 12) * .9, Math.min(12, g * .42), i + t); }
  }
  function curve(s) { // blood sugar over four hours. Made-up numbers that only show the idea
    var pts = [], hi = 0, lo = 99;
    for (var h = 0; h <= 4.01; h += .1) {
      var c = 1 - Math.exp(-Math.pow(h / .95, 1.7)), i = 1 - Math.exp(-Math.pow(h / 1.15, 1.7)), k = s.walk ? 1.35 : 1;
      var v = clamp(6 + 12 * c - s.dose * 2 * k * i, 1.6, 22); pts.push([h, v]); hi = Math.max(hi, v); lo = Math.min(lo, v);
    }
    return { pts: pts, hi: hi, lo: lo };
  }
  function sleepOf(s) { return 7 + 24 - s.bed - .25 - (s.phone < 30 ? .75 : s.phone < 60 ? .35 : 0) - (s.caf > 17 ? .75 : s.caf > 14 ? .35 : 0); }
  function clockOf(v) { var h = Math.floor(v) % 24, m = Math.round((v % 1) * 60); return (h % 12 || 12) + ':' + (m < 10 ? '0' : '') + m + (h < 12 ? ' a.m.' : ' p.m.'); }
  function hm(v) { var m = Math.round(v * 60); return Math.floor(m / 60) + ' h' + (m % 60 ? ' ' + m % 60 + ' min' : ''); }
  function bpOf(s) { return [148 - (s.salt ? 5 : 0) - (s.move ? 6 : 0) - (s.sleep ? 3 : 0) - (s.veg ? 6 : 0) - (s.med ? 9 : 0), 94 - (s.salt ? 3 : 0) - (s.move ? 4 : 0) - (s.sleep ? 2 : 0) - (s.veg ? 3 : 0) - (s.med ? 6 : 0)]; }
  function airOf(s) { return Math.pow(1 - .3 * s.squeeze / 100 - .3 * s.swell / 100 - .15 * s.mucus / 100, 4); }
  function uvOf(s) { return s.uv * (s.shade ? .5 : 1) * (s.cover ? .4 : 1) * (s.lotion ? .3 : 1); }
  function glucoseOf(s) { return 5 + 17 * (1 - Math.min(1, s.made / 100 * s.door / 100 / .62)); }
  function stoolOf(s) { if (s.bug) return 3; var w = s.water * .45 + s.move * .15, f = s.fibre * .4; if (s.fibre > 60 && s.water < 40) return 0; return f + w < 38 ? 0 : f + w < 55 ? 1 : 2; }
  var STOOL = ['Hard pebbles. Too dry and too slow.', 'Lumpy. Getting there.', 'Smooth and easy. That’s the goal.', 'Watery. It rushed through before the water could be soaked up.'];
  var MEAL = [['bread', '2 slices of bread', 30, 'Whole grain bread'], ['rice', '⅔ cup of rice', 30, 'Rice'], ['grapes', '½ cup of grapes', 15, 'Grapes'], ['milk', '1 cup of milk', 15, null], ['chicken', 'Chicken', 0, 'Chicken'], ['carrots', 'Carrot sticks', 0, 'Carrots'], ['pop', '1 can of pop', 40, null]];
  function carbsOf(s) { return MEAL.reduce(function (n, m) { return n + (s[m[0]] ? m[2] : 0); }, 0); }
  var DAY = [['Breakfast', [['Oatmeal and fruit', 5], ['Bagel and cream cheese', 650], ['Fast-food breakfast sandwich', 900]]], ['Lunch', [['Leftover curry from home', 450], ['Deli sub', 1300], ['Instant noodles, whole pack', 1500]]], ['Dinner', [['Fish, rice and vegetables', 350], ['Stir-fry with a little soy sauce', 700], ['Half a frozen pizza', 1300]]], ['Snack', [['Apple', 0], ['Small bag of chips', 250], ['Two dill pickles', 800]]]];
  function saltOf(s) { return DAY.reduce(function (n, d, i) { return n + d[1][s['m' + i]][1]; }, 0); }
  var MOVE = [['Rest day', 0, 0, 0], ['Brisk walk, 60 min', 60, 0, 0], ['Soccer or basketball, 60 min', 60, 1, 1], ['Climbing or strength, 60 min', 60, 0, 1], ['Dance class, 60 min', 60, 1, 1], ['Bike or swim hard, 60 min', 60, 1, 0]], DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  function weekOf(s) { var r = [0, 0, 0]; DAYS.forEach(function (_, i) { var m = MOVE[s['d' + i]]; if (m[1]) r[0]++; r[1] += m[2]; r[2] += m[3]; }); return r; }
  var DRINKS = [['Pop, 355 mL can', 39, 'About 10 cubes in one can.'], ['Chocolate milk, 250 mL', 26, 'About 6½ cubes. Around half is milk’s own sugar, and milk brings protein and calcium too.'], ['Sports drink, 591 mL', 34, 'About 8½ cubes. It’s made for long, hard exercise, not for lunch.'], ['Water, any size', 0, 'Zero cubes, every time.']];
  function speech(n) { return n >= 1e9 ? (n / 1e9).toFixed(1) + ' billion' : n >= 1e6 ? (n / 1e6).toFixed(1) + ' million' : Math.round(n).toLocaleString('en-CA'); }

  function trace(x, W, H, c, t) { // a six second rhythm strip
    box(x, 0, 0, W, H, '#fff'); x.strokeStyle = '#ffd3d9'; x.lineWidth = 1; x.beginPath();
    for (var i = 0; i <= 30; i++) { x.moveTo(i * W / 30, 0); x.lineTo(i * W / 30, H); } for (i = 0; i <= 12; i++) { x.moveTo(0, i * H / 12); x.lineTo(W, i * H / 12); } x.stroke();
    var y0 = H * .62, at = c.at || [], n = c.beats, k; if (!c.at) { at = []; for (k = 0; k < n; k++) at.push((k + .5) / n); }
    var pts = [[0, y0]], z = Math.min(W * .05, W / n * .4);
    at.forEach(function (u) { var b = u * W; pts.push([b - z * .9, y0], [b - z * .65, y0 - H * .05], [b - z * .4, y0], [b - z * .14, y0], [b - z * .08, y0 + H * .05], [b, y0 - H * .42], [b + z * .09, y0 + H * .12], [b + z * .18, y0], [b + z * .45, y0], [b + z * .7, y0 - H * .09], [b + z, y0]); });
    pts.push([W, y0]); line(x, pts, BERRY, 3);
    word(x, '6 seconds', W / 2, H - 14, 15, INK); line(x, [[14, H - 19], [W / 2 - 50, H - 19]], INK, 2); line(x, [[W / 2 + 50, H - 19], [W - 14, H - 19]], INK, 2);
    if (!calm) { var u = (t / 6 % 1) * W; x.fillStyle = 'rgba(255, 201, 63, .35)'; x.fillRect(u - 14, 0, 14, H); x.fillStyle = GOLD; x.fillRect(u, 0, 3, H); }
  }
  function dna(x, W, H, c, t) { // one cell and its DNA, with breaks
    box(x, 0, 0, W, H, '#33405c'); var r = Math.min(W, H) * .42, a = W / 2, b = H / 2, i;
    for (i = 0; i < 14; i++) cir(x, (i * 97 + 30) % W, (i * 61 + 20) % H, 16 + i % 3 * 8, '#3c4a68');
    cir(x, a, b, r * (1 + (calm ? 0 : .015 * Math.sin(t * 2))), '#66856a'); cir(x, a, b, r * .92, '#8ba888'); cir(x, a, b, r * .62, '#fbf3e6');
    var n = 11, w = r * .95;
    for (i = 0; i < n; i++) {
      var u = i / (n - 1) - .5, X = a + u * w, h = Math.sin(i * .9 + (calm ? 0 : t)) * r * .22, bad = c.bad.indexOf(i) > -1;
      line(x, [[X, b - h], [X, b + h]], bad ? '#a34632' : '#5f8a92', bad ? 2 : 5);
      cir(x, X, b - h, 6, bad ? '#a34632' : '#dd6b4d'); cir(x, X, b + h, 6, bad ? '#a34632' : '#3c4a68');
      if (bad) { line(x, [[X - 9, b - 9], [X + 9, b + 9]], '#a34632', 5); line(x, [[X + 9, b - 9], [X - 9, b + 9]], '#a34632', 5); }
    }
  }
  function gutmap(x, W, H, c) { // large intestine as a frame, small intestine in the middle
    box(x, 0, 0, W, H, '#4a2b94'); var u = Math.min(W / 400, H / 300), ox = W / 2 - 200 * u, oy = H / 2 - 150 * u;
    x.save(); x.translate(ox, oy); x.scale(u, u); x.lineCap = x.lineJoin = 'round';
    var big = new Path2D('M110 236V90Q110 58 142 58H258Q290 58 290 90V200Q290 226 262 226Q216 226 206 262V286'), small = new Path2D('M150 104H246Q262 104 262 122T246 140H156Q140 140 140 158T156 176H240Q254 176 254 192T240 206H112');
    x.strokeStyle = '#e8742e'; x.lineWidth = 42; x.stroke(big); x.strokeStyle = '#ffab66'; x.lineWidth = 32; x.stroke(big);
    x.strokeStyle = '#d9607e'; x.lineWidth = 24; x.stroke(small); x.strokeStyle = PINK; x.lineWidth = 17; x.stroke(small);
    x.strokeStyle = '#a3123c'; (c.sore || []).forEach(function (d) { x.lineWidth = d[1]; x.stroke(new Path2D(d[0])); });
    x.restore();
  }

  /* ---------- The labs ---------- */
  var SORT4 = ['Usual resting beat', 'Fast', 'Slow', 'Uneven'];
  var LABS = {
    pump: [
      { t: 'Route the blood', type: 'order', art: 'heartmap', how: 'Used blood is coming back from the body. Tap the stops in the order it visits them.', hint: 'Follow the arrows. Used blood goes to the lungs before it can go back out.',
        items: [['Right atrium', 'catches used blood from the body.'], ['Right ventricle', 'pushes it toward the lungs.'], ['Lungs', 'swap carbon dioxide for oxygen.'], ['Left atrium', 'catches the fresh blood.'], ['Left ventricle', 'has the thickest wall, because it pushes to the whole body.'], ['Body', 'uses the oxygen, and the loop starts again.']],
        take: 'The heart is two pumps side by side. The right side sends blood to the lungs, and the left side sends it everywhere else.' },
      { t: 'Match the demand', type: 'sim', how: 'Your muscles place an order. Set how fast the heart beats and how much it pushes out each time.', alt: 'A heart beating beside two bars, showing blood needed and blood delivered',
        controls: [{ type: 'range', id: 'rate', n: 'Beats a minute', min: 40, max: 200, step: 5, v: 40 }, { type: 'range', id: 'vol', n: 'Blood per beat', min: 50, max: 130, step: 5, v: 50, fmt: function (v) { return v + ' mL'; } }],
        read: function (s) { return s.rate + ' beats × ' + s.vol + ' mL = ' + (s.rate * s.vol / 1000).toFixed(1) + ' litres a minute.'; },
        goals: [{ t: 'Sitting in class: deliver about 5 litres a minute with a pulse from 60 to 100.', need: 5, ok: function (s) { var q = s.rate * s.vol / 1000; return q >= 4.6 && q <= 5.6 && s.rate >= 60 && s.rate <= 100; }, w: 'At rest, a heart moves about all of your blood once a minute.' },
          { t: 'Sprinting: deliver 15 litres or more.', need: 15, ok: function (s) { return s.rate * s.vol >= 15000; }, w: 'Rate and push both rise. That’s why your chest pounds.' },
          { t: 'Trained athlete at rest: 5 litres with a pulse of 55 or less.', need: 5, ok: function (s) { var q = s.rate * s.vol / 1000; return q >= 4.6 && q <= 5.6 && s.rate <= 55; }, w: 'A stronger push means fewer beats for the same job.' }],
        init: function (s) { s.need = 5; s.ph = 0; }, reached: function (s, n) { s.need = [5, 15, 5][n] || 5; },
        draw: function (x, W, H, s, e, t, dt) {
          box(x, 0, 0, W, H, '#8a1f45'); s.ph += calm ? 0 : dt * s.rate / 60; var b = Math.pow(Math.max(0, Math.sin(s.ph * 6.283)), 3), u = Math.min(W / 520, H / 330);
          line(x, [[0, H * .5], [W * .62, H * .5]], '#c42a55', 46 * u);
          for (var i = 0; i < 9; i++) redcell(x, ((i / 9 + s.ph * e.vol / 1100) % 1) * W * .62, H * .5 + Math.sin(i * 5) * 9, 9 * u, i);
          var z = (1.5 + e.vol / 90) * u * (1 + b * .12); shape(x, HEART, W * .3, H * .5, z, CORAL); shape(x, HEART, W * .3 + 5 * u, H * .5 + 3 * u, z * .86, '#ff7d8f'); T.face(x, W * .3, H * .5, 34 * u, false);
          var X = W * .68, w = W * .11, h = H * .66, y = H * .84, m = 20, q = e.rate * e.vol / 1000;
          box(x, X - 12, H * .06, w * 2 + W * .05 + 24, H * .9, INK, 18); box(x, X, y - h, w, h, '#3a2a78', 8); box(x, X + w + W * .05, y - h, w, h, '#3a2a78', 8);
          box(x, X, y - h * e.need / m, w, h * e.need / m, GOLD, 8); var good = q >= s.need * .92 && (s.need > 10 || q <= s.need * 1.12); box(x, X + w + W * .05, y - h * Math.min(1, q / m), w, h * Math.min(1, q / m), good ? MINT : CORAL, 8);
          word(x, 'Needs', X + w / 2, H * .93, 14); word(x, 'Gets', X + w * 1.5 + W * .05, H * .93, 14);
        }, take: 'Heart rate times blood per beat equals what your body gets. Training makes each beat count for more.' },
      { t: 'Read the beat', type: 'sort', how: 'Each strip is 6 seconds long. Count the tall spikes, multiply by 10 to get beats a minute, then check that the gaps are even.', bins: SORT4, draw: trace, alt: 'A heart rhythm strip, six seconds long',
        cards: [{ n: 'Strip A: resting on the couch', beats: 7, b: 0, w: '7 spikes is 70 a minute, evenly spaced. From 60 to 100 is usual at rest.' }, { n: 'Strip B: just after a sprint', beats: 15, b: 1, w: '15 spikes is 150 a minute. Fast and steady is expected right after a sprint.' }, { n: 'Strip C: a long-distance runner asleep', beats: 5, b: 2, w: '5 spikes is 50 a minute. That’s common in trained athletes and during sleep.' },
          { n: 'Strip D: a flutter at rest', beats: 8, at: [.05, .13, .3, .36, .55, .72, .78, .94], b: 3, w: 'The gaps keep changing. An uneven beat should be checked, even at a normal speed.' }, { n: 'Strip E: waiting for the bus', beats: 9, b: 0, w: '9 spikes is 90 a minute and steady, still in the usual range.' }, { n: 'Strip F: lying in bed with chest pain', beats: 13, b: 1, w: '13 spikes is 130. Fast while lying still, with chest pain, is an emergency.' }],
        take: 'Two questions read any strip: how fast, and how even? Situation matters too. 150 is fine after a sprint and worrying in bed.' },
      { t: 'Act or wait', type: 'sort', how: 'Someone tells you what they’re feeling. Decide what should happen.', bins: ['Call 911', 'Book a visit', 'Normal, rest up'],
        cards: [{ n: 'Chest pressure spreading to the arm, sweating and nausea', b: 0, w: 'These are classic heart attack signs. Every minute counts.' }, { n: 'One side of the face droops and speech is jumbled', b: 0, w: 'Those are signs of a stroke. Think FAST: Face, Arms, Speech, Time to call 911.' }, { n: 'A flutter now and then that stops by itself', b: 1, w: 'It isn’t an emergency if you feel fine otherwise, but it should be looked at.' }, { n: 'Heart pounding after three flights of stairs, calm again in minutes', b: 2, w: 'That’s a heart doing its job.' }, { n: 'Fainted during a race, awake again now', b: 0, w: 'Fainting during exercise can mean a rhythm problem. Call 911, even if the person says they’re fine.' }, { n: 'Dizzy most times when standing up, for two weeks', b: 1, w: 'It’s often harmless, but it keeps happening, so get it checked.' }, { n: 'An older woman with jaw pain, extreme tiredness and short breath', b: 0, w: 'Women may have less chest pressure. Jaw or back pain with short breath can still be a heart attack.' }],
        take: 'Chest pressure, fainting and stroke signs mean 911. You never need to be sure before you call.' }
    ],

    pressure: [
      { t: 'Take a reading', type: 'sim', how: 'Hold the pump until the needle passes 160, then let go. The cuff leaks slowly. Tap when the thumping starts, and again when it stops.', alt: 'A blood pressure dial and a cuff around an arm', tickless: 1,
        controls: [{ type: 'hold', n: 'Hold to pump' }, { type: 'tap', n: 'Thumping starts', go: function (s) { if (s.phase === 1 && !s.top) { if (s.p <= 128) { s.top = Math.round(s.p); s.msg = ''; } else s.msg = 'Too early. Wait until the arm lights up with each beat.'; } } }, { type: 'tap', n: 'Thumping stops', go: function (s) { if (s.phase === 1 && s.top && !s.low) { if (s.p <= 86) { s.low = Math.round(s.p); s.msg = ''; } else s.msg = 'It’s still thumping. Wait for silence.'; } } }, { type: 'tap', n: 'Start over', go: function (s) { s.p = 0; s.phase = 0; s.top = s.low = 0; s.msg = ''; } }],
        init: function (s) { s.p = 0; s.phase = 0; s.top = 0; s.low = 0; s.msg = ''; s.ph = 0; }, live: 1,
        tick: function (s, dt) {
          if (s.hold && !s.top) { s.p = Math.min(200, s.p + dt * 75); s.msg = ''; if (s.p > 160) s.phase = 1; }
          else if (s.p > 0) { s.p = Math.max(0, s.p - dt * (s.phase === 1 && !s.low && s.p > 50 ? 7 : 60)); }
          if (s.p < 50 && s.phase === 1 && !s.low) { s.msg = 'Missed it. Pump up again.'; s.phase = 0; s.top = 0; }
          s.ph += dt * 1.25;
        },
        read: function (s) { return s.low ? 'You read ' + s.top + ' over ' + s.low + '. The machine says 118 over 76.' : s.msg || (s.top ? 'Top number: ' + s.top + '. Keep listening.' : s.phase ? 'Listen for the first thump.' : 'Pump it up past 160.'); },
        goals: [{ t: 'Pump the cuff past 160.', ok: function (s) { return s.phase === 1; }, w: 'The cuff now squeezes the artery shut, so there’s no sound.' }, { t: 'Catch the first thump: the top number.', ok: function (s) { return s.top; }, w: 'Blood breaks through only when the heart squeezes. That’s the top number.' }, { t: 'Catch the last thump: the bottom number.', ok: function (s) { return s.low; }, w: 'Blood now flows freely, even between beats. That’s the bottom number.' }],
        draw: function (x, W, H, s, e, t) {
          box(x, 0, 0, W, H, '#0b6670'); var on = s.phase === 1 && s.p < 118 && s.p > 76 && !s.hold, b = on ? Math.pow(Math.max(0, Math.sin(s.ph * 6.283)), 4) : 0, u = Math.min(W / 520, H / 330), a = W * .3, d = H * .48, r = 118 * u, i;
          cir(x, a, d, r * 1.12, INK); cir(x, a, d, r, CREAM);
          for (i = 0; i <= 200; i += 20) { var q = 2.36 + i / 200 * 4.7; line(x, [[a + Math.cos(q) * r * .9, d + Math.sin(q) * r * .9], [a + Math.cos(q) * r * .8, d + Math.sin(q) * r * .8]], INK, 2.5); if (i % 40 === 0) word(x, i, a + Math.cos(q) * r * .62, d + Math.sin(q) * r * .62 + 5, Math.max(12, 15 * u), INK); }
          q = 2.36 + (s.p + b * 4) / 200 * 4.7; line(x, [[a, d], [a + Math.cos(q) * r * .76, d + Math.sin(q) * r * .76]], CORAL, 6 * u); cir(x, a, d, 10 * u, INK);
          // arm with the cuff
          var Y = H * .56, A = W * .58; line(x, [[A, Y], [W + 20, Y]], '#c68e68', 74 * u); line(x, [[A + 10, Y + 6 * u], [W, Y + 6 * u]], on && b > .1 ? CORAL : '#a8694c', 10 * u);
          box(x, W * .7, Y - (46 + s.p * .09) * u, W * .17, (92 + s.p * .18) * u, '#5b38ac', 16 * u); box(x, W * .7, Y - 8 * u, W * .17, 16 * u, '#8276e6');
          if (on) { x.globalAlpha = b; word(x, 'thump', W * .64, Y - 58 * u, 24 * u, GOLD); x.globalAlpha = 1; cir(x, W * .64, Y + 6 * u, (14 + b * 16) * u, 'rgba(255, 201, 63, .55)'); }
        }, take: 'Top number: pressure during a squeeze. Bottom number: pressure between squeezes. Before a real reading, sit quietly for five minutes.' },
      { t: 'Sort the numbers', type: 'sort', how: 'Each card is someone’s average over several calm readings. They’re all 13 or older. If either number is in a higher group, the whole reading goes there.', bins: ['Normal', 'Raised, keep an eye on it', 'High'], big: 1,
        cards: [{ n: '112/70', b: 0, w: 'Below 120 on top and below 80 on the bottom.' }, { n: '124/76', b: 1, w: 'From 120 to 129 on top, with a bottom number under 80. It isn’t high yet, but good habits matter now.' }, { n: '134/78', b: 2, w: 'The top number is 130 or more, and one high number is enough.' }, { n: '122/84', b: 2, w: 'Tricky. The bottom number is 80 or more, so it’s high.' }, { n: '118/74', b: 0, w: 'Both numbers sit in the normal range.' }, { n: '152/96', b: 2, w: 'Well above 130/80 on both. This person needs a plan.' }],
        take: 'In Canada, 130/80 or more counts as high for adults. The same line is used for teens from 13. One reading isn’t a diagnosis, so it gets repeated.' },
      { t: 'Bring it down', type: 'sim', how: 'This person starts at 148/94. Switch on changes and watch the artery relax.', alt: 'An artery that relaxes and widens as blood pressure falls',
        controls: [{ type: 'toggle', id: 'salt', n: 'Less salty food' }, { type: 'toggle', id: 'veg', n: 'More vegetables, fruit and beans' }, { type: 'toggle', id: 'move', n: 'Active most days' }, { type: 'toggle', id: 'sleep', n: 'Regular sleep' }, { type: 'toggle', id: 'med', n: 'Prescribed medication' }],
        read: function (s) { var b = bpOf(s); return 'Blood pressure: ' + b[0] + '/' + b[1] + '. The line is 130/80.'; },
        goals: [{ t: 'Get below 140/90 without medication.', ok: function (s) { var b = bpOf(s); return b[0] < 140 && b[1] < 90 && !s.med; }, w: 'Two habits together already make a dent.' }, { t: 'Switch on all four habits, still without medication.', ok: function (s) { return s.salt && s.veg && s.move && s.sleep && !s.med; }, w: 'Big improvement, but 82 on the bottom is still over the line.' }, { t: 'Get both numbers below 130/80.', ok: function (s) { var b = bpOf(s); return b[0] < 130 && b[1] < 80; }, w: 'Some people need both. Medication isn’t a failure, it’s a tool.' }],
        draw: function (x, W, H, s, e, t) { box(x, 0, 0, W, H, NIGHT); var b = bpOf(e.salt === undefined ? s : { salt: s.salt, veg: s.veg, move: s.move, sleep: s.sleep, med: s.med }); s.now = s.now ? s.now + (b[0] - s.now) * (calm ? 1 : .06) : b[0]; var k = (s.now - 115) / 35; vessel(x, W, H, 1 - k * .45, t, .1 + k * .16, H * .62); gauge(x, 24, 40, Math.min(W - 48, 360), (s.now - 100) / 60, [[.333, MINT], [.5, GOLD], [1, CORAL]], 'Top number: ' + Math.round(s.now)); },
        take: 'Small changes stack. The numbers here are a cartoon version of real averages, and everyone responds differently.' },
      { t: 'Find the damage', type: 'find', art: 'bodyP', clues: 1, how: 'High pressure can go years without a single symptom. Tap the body parts it wears down.',
        spots: [['brain', 'Brain', 'A blocked or burst vessel here is a stroke. High blood pressure is a leading cause.', 'A vessel here can block or burst: a stroke.'], ['eyes', 'Eyes', 'Tiny vessels at the back of the eye can leak and blur sight.', 'Tiny vessels leak and blur your sight.'], ['heart', 'Heart', 'Pushing against high pressure makes the muscle thick, stiff and tired.', 'This muscle gets thick and tired from pushing.'], ['kidneys', 'Kidneys', 'Their filters are bundles of tiny vessels. High pressure scars them.', 'These two filters get scarred.']],
        decoys: [['stomach', 'Stomach', 'The stomach isn’t one of the main targets.']], take: 'Brain, eyes, heart and kidneys. None of them hurts at first, which is why people get measured even when they feel fine.' }
    ],

    airway: [
      { t: 'Follow a breath', type: 'order', art: 'lungmap', how: 'Breathe in. Tap the stops in the order the air reaches them.', hint: 'Start at the top. The tubes get smaller as you go down.',
        items: [['Nose', 'warms, wets and filters the air.'], ['Windpipe', 'carries it down the neck.'], ['Bronchi', 'split left and right, one for each lung.'], ['Small airways', 'branch over and over. Asthma narrows the airways here and in the bronchi.'], ['Air sacs', 'have walls so thin that gases pass through.'], ['Blood', 'picks up oxygen and drops off carbon dioxide.']],
        take: 'Air goes from one wide tube to millions of tiny sacs. Asthma lives in the tubes, not the sacs.' },
      { t: 'Squeeze, swell, clog', type: 'sim', how: 'You’re looking straight down one airway. Three things can narrow it during asthma.', alt: 'Cross-section of an airway with a muscle ring, a pink lining and mucus around a hole for air',
        controls: [{ type: 'range', id: 'squeeze', n: 'Muscle squeeze', min: 0, max: 100, step: 5, v: 0, fmt: pct }, { type: 'range', id: 'swell', n: 'Swelling', min: 0, max: 100, step: 5, v: 0, fmt: pct }, { type: 'range', id: 'mucus', n: 'Mucus', min: 0, max: 100, step: 5, v: 0, fmt: pct }],
        read: function (s) { return 'Air getting through: ' + Math.round(airOf(s) * 100) + '%.'; },
        goals: [{ t: 'With muscle squeeze alone, cut the air to under half.', ok: function (s) { return airOf(s) < .5 && !s.swell && !s.mucus; }, w: 'The hole only shrank a little, but airflow fell by half. Small changes in width matter a lot.' }, { t: 'Make a full flare-up: all three at 60% or more.', ok: function (s) { return s.squeeze >= 60 && s.swell >= 60 && s.mucus >= 60; }, w: 'This is why an attack feels like breathing through a straw.' }, { t: 'Give a reliever: bring only the muscle down to 0.', ok: function (s) { return !s.squeeze && s.swell >= 50 && s.mucus >= 50; }, w: 'Better in minutes, but look: the swelling and mucus are still in the way.' }, { t: 'Add weeks of controller: bring swelling and mucus to 10% or less.', ok: function (s) { return s.squeeze <= 10 && s.swell <= 10 && s.mucus <= 10; }, w: 'Now the airway is truly open.' }],
        draw: function (x, W, H, s, e, t) {
          box(x, 0, 0, W, H, '#0f7a86'); var a = W * .5, b = H * .5, R = H * .45, o = R * .8, r = o * Math.pow(airOf(e), .25), i;
          cir(x, a, b, R, BERRY); for (i = 0; i < 26; i++) { var q = i / 26 * 6.283; line(x, [[a + Math.cos(q) * R * .97, b + Math.sin(q) * R * .97], [a + Math.cos(q + .16) * R * .86, b + Math.sin(q + .16) * R * .86]], '#8a1f45', 5); }
          var m = o * (1 - .3 * e.squeeze / 100); cir(x, a, b, m + (R - o) * .3, '#e56a88'); cir(x, a, b, m, PINK);
          for (i = 0; i < 9; i++) { q = i / 9 * 6.283 + .3; cir(x, a + Math.cos(q) * r * 1.02, b + Math.sin(q) * r * 1.02, e.mucus / 100 * o * .2 + (i % 3) * e.mucus / 60, '#9be07a'); }
          cir(x, a, b, r * (e.mucus > 3 ? .97 : 1), '#12324a'); x.save(); x.beginPath(); x.arc(a, b, Math.max(1, r * .95), 0, 7); x.clip();
          for (i = 0; i < 26; i++) { var z = (i * .13 + t * .35 * (.3 + airOf(e))) % 1; q = i * 2.4; cir(x, a + Math.cos(q) * r * z, b + Math.sin(q) * r * z, 2 + z * 5, 'rgba(98, 205, 255, ' + (z * .9).toFixed(2) + ')'); } x.restore();
          if (W > 420) { word(x, 'Muscle', a - R * 1.12, b - R * .5, 16, CREAM, 'right'); line(x, [[a - R * 1.09, b - R * .53], [a - R * .82, b - R * .42]], CREAM, 2); word(x, 'Lining', a - R * 1.12, b + R * .55, 16, CREAM, 'right'); line(x, [[a - R * 1.09, b + R * .52], [a - m * .8, b + R * .4]], CREAM, 2); word(x, 'Air', a + R * 1.12, b + 5, 16, CREAM, 'left'); line(x, [[a + R * 1.09, b], [a + r * .4, b]], CREAM, 2); }
        }, take: 'Relievers relax the muscle. Controllers calm the swelling and mucus. Most people with asthma need a plan that covers both.' },
      { t: 'Hunt the triggers', type: 'find', art: 'bedroom', how: 'Someone wakes up wheezing in this room. Find the six things that could set off asthma.',
        spots: [['cat', 'Cat on the bed', 'Dander from skin and saliva floats in the air and sticks to blankets.'], ['toys', 'Dusty stuffed animals', 'Dust mites love soft things. Wash them hot or pack them away.'], ['mould', 'Mould on the wall', 'Damp corners release spores. Fix the leak, then clean it.'], ['window', 'Open window in pollen season', 'Close it on high pollen or smoky days.'], ['candle', 'Scented candle', 'Smoke and strong scents irritate airways.'], ['vape', 'Vape on the table', 'Aerosol and second-hand smoke both irritate airways.']],
        decoys: [['lamp', 'Lamp', 'A lamp is fine.'], ['water', 'Glass of water', 'Water is fine.'], ['bag', 'School bag', 'The bag is fine, unless the cat sleeps in it.']], take: 'Everyone’s triggers are different. Finding your own is one of the best ways to have fewer flare-ups.' },
      { t: 'Two inhalers', type: 'sort', how: 'Reliever or controller? Sort each fact. Some inhalers do both jobs, so real plans can differ.', bins: ['Reliever', 'Controller'],
        cards: [{ n: 'Works within minutes', b: 0, w: 'It relaxes the squeezed muscle fast.' }, { n: 'Taken every day, even when you feel fine', b: 1, w: 'It keeps swelling down over time.' }, { n: 'Calms swelling and mucus', b: 1, w: 'That takes days to weeks of steady use.' }, { n: 'The one to grab when you start to wheeze', b: 0, w: 'Keep it with you, not at home in a drawer.' }, { n: 'Often blue in Canada', b: 0, w: 'Many relievers are blue, but always read the label.' }, { n: 'Rinse your mouth after using it', b: 1, w: 'Many controllers contain a steroid. Rinsing helps prevent a mouth infection.' }, { n: 'Needing it more and more is a warning sign', b: 0, w: 'It means the asthma isn’t under control. See your doctor.' }],
        take: 'Reliever: fast, for right now. Controller: slow and steady, so you need “right now” less often.' }
    ],

    plan: [
      { t: 'Use a spacer', type: 'order', how: 'A puffer only helps if the medicine gets to the lungs. Put the steps in order.', hint: 'Think it through: get ready, empty your lungs, then press.',
        items: [['Shake the puffer and take off the cap', ''], ['Fit it into the spacer', ''], ['Sit up straight and breathe all the way out', ''], ['Seal your lips around the mouthpiece', ''], ['Press once', ''], ['Breathe in slowly and deeply', ''], ['Hold for 10 seconds, then breathe out', ''], ['Wait 30 to 60 seconds before another puff', '']],
        take: 'One puff at a time, slowly. A pharmacist can watch your technique for free.' },
      { t: 'Blow a peak flow', type: 'sim', how: 'Hold the button to fill your lungs, then let go to blast the air out. Your personal best is 400. Work out the percent, then pick the zone.', alt: 'A peak flow meter with green, yellow and red zones', live: 1,
        controls: [{ type: 'hold', n: 'Hold to breathe in', up: function (s) { if (s.asked) return; s.val = s.fill > .95 ? [380, 290, 210][s.day] : Math.round(s.fill * 20) * 10; s.asked = s.fill > .95; s.msg = s.asked ? '' : 'Only a half breath. Fill up all the way and try again.'; s.fill = 0; } }, { type: 'tap', n: 'Green', go: function (s) { zone(s, 0); } }, { type: 'tap', n: 'Yellow', go: function (s) { zone(s, 1); } }, { type: 'tap', n: 'Red', go: function (s) { zone(s, 2); } }],
        init: function (s) { s.fill = 0; s.val = 0; s.day = 0; s.asked = false; s.msg = ''; }, tick: function (s, dt) { if (s.hold && !s.asked) s.fill = Math.min(1, s.fill + dt / 1.6); },
        read: function (s) { return s.msg || (s.asked ? 'You blew ' + s.val + ' out of 400. Which zone?' : s.day > 2 ? 'Three readings, three decisions.' : ['Monday', 'Wednesday', 'Friday'][s.day] + ': take a full breath.'); },
        goals: [{ t: 'Monday: blow and pick the zone.', ok: function (s) { return s.day > 0; }, w: '380 is 95%. Green, so carry on as usual.' }, { t: 'Wednesday: blow and pick the zone.', ok: function (s) { return s.day > 1; }, w: '290 is about 73%. Yellow, so act now.' }, { t: 'Friday: blow and pick the zone.', ok: function (s) { return s.day > 2; }, w: '210 is about 53%. Red on Asthma Canada’s plan. Get help.' }],
        draw: function (x, W, H, s, e) {
          box(x, 0, 0, W, H, '#5b2a9d'); var X = W * .1, w = W * .8, y = H * .56, h = H * .22, i; box(x, X - 16, y - 16, w + 32, h + 54, CREAM, 22);
          box(x, X, y, w * .6, h, CORAL); box(x, X + w * .6, y, w * .2, h, GOLD); box(x, X + w * .8, y, w * .2, h, MINT); for (i = 0; i <= 4; i++) word(x, i * 100, X + w * i / 4, y + h + 24, 15, INK, i ? i === 4 ? 'right' : 'center' : 'left');
          var v = clamp(e.val / 400, 0, 1) * w; box(x, X + v - 5, y - 12, 10, h + 24, INK, 5);
          var r = H * (.1 + .07 * s.fill); [-1, 1].forEach(function (k) { x.fillStyle = PINK; x.beginPath(); x.ellipse(W / 2 + k * r * .95, H * .26, r * .82, r * 1.15, k * -.16, 0, 7); x.fill(); }); line(x, [[W / 2, H * .04], [W / 2, H * .22]], CREAM, 9);
          word(x, Math.round(s.fill * 100) + '% full', W * .84, H * .2, 17);
        }, take: '80% and up is green, 60% to 80% is yellow and under 60% is red on Asthma Canada’s plan. Some plans draw the red line at 50%, so follow your own.' },
      { t: 'Pick the zone', type: 'sort', how: 'Read each text message and pick the zone.', bins: ['Green: keep going', 'Yellow: act now', 'Red: emergency'],
        cards: [{ n: '“Slept great, played hockey, no cough.”', b: 0, w: 'No symptoms and normal activity. Keep taking the controller.' }, { n: '“Woke up coughing twice last night.”', b: 1, w: 'Night symptoms are an early warning.' }, { n: '“Can’t… finish… sentence.”', b: 2, w: 'Trouble speaking is an emergency.' }, { n: '“Reliever isn’t doing anything.”', b: 2, w: 'If the reliever isn’t helping, or wears off fast, get emergency care.' }, { n: '“Got a cold. Wheezy on the stairs.”', b: 1, w: 'Colds often set off asthma. Start the yellow part of the plan.' }, { n: '“Used my reliever more this week than all month.”', b: 1, w: 'More reliever means less control.' }, { n: '“Skin is sucking in between my brother’s ribs.”', b: 2, w: 'He’s using extra muscles to breathe. Call 911.' }],
        take: 'Yellow is the zone where you can still turn things around. Don’t wait for red.' },
      { t: 'Handle an attack', type: 'choose', how: 'A friend is having an asthma attack in the park. What you do matters.',
        scenes: [{ s: 'Kai stops running, bends over and wheezes. He looks scared.', q: 'What do you do first?', o: [['Help him sit upright and stay calm', 'Sitting up gives his lungs room, and calm helps him slow down.', 1], ['Lay him flat on the grass', 'Lying down makes breathing harder.'], ['Go and look for his mom', 'Don’t leave him alone.']] }, { s: 'He points to his bag. Inside are a blue reliever, a spacer and an orange controller.', q: 'Which one?', o: [['The blue reliever, with the spacer', 'It works in minutes, and the spacer gets more medicine into his lungs.', 1], ['The orange controller', 'It works slowly. He needs the reliever now, unless his plan says otherwise.'], ['Neither, he should drink water', 'Water won’t open his airway.']] }, { s: 'He takes the puffs his plan lists, one at a time. Five minutes later, his lips look bluish and he can only say one word.', q: 'What now?', o: [['Call 911 and keep giving puffs as his plan says', 'Blue lips and trouble speaking mean an emergency. Keep going until help arrives.', 1], ['Wait ten more minutes', 'He could run out of time.'], ['Walk him home', 'Walking uses oxygen he doesn’t have.']] }, { s: 'The ambulance is coming. The operator is still on the phone.', q: 'What’s most useful to say?', o: [['Where you are, his age, his asthma and how many puffs he’s had', 'Clear facts help the crew prepare.', 1], ['Nothing, just hang up', 'Stay on the line. The operator can guide you.'], ['What he had for lunch', 'That can wait.']] }],
        take: 'Sit up, reliever, call 911 if it isn’t helping, and stay. Those four steps work for anyone.' }
    ],

    balance: [
      { t: 'Count the carbs', type: 'sim', how: 'Carbs turn into blood sugar. Build a lunch by tapping foods and watch the count.', alt: 'A bar that fills up with grams of carbohydrate',
        controls: MEAL.map(function (m) { return { type: 'toggle', id: m[0], n: m[1], food: m[3] }; }),
        read: function (s) { return 'Carbs: ' + carbsOf(s) + ' grams. That’s about ' + Math.round(carbsOf(s) / 15 * 10) / 10 + ' slices of bread’s worth.'; },
        goals: [{ t: 'Build a lunch with 45 to 60 grams of carbs.', ok: function (s) { var c = carbsOf(s); return c >= 45 && c <= 60; }, w: 'Bread, rice, fruit and milk all count.' }, { t: 'Stay in 45 to 60, with chicken and carrots too.', ok: function (s) { var c = carbsOf(s); return c >= 45 && c <= 60 && s.chicken && s.carrots; }, w: 'More food, same carbs. Protein and most vegetables hardly move the number.' }, { t: 'Now add a can of pop.', ok: function (s) { return s.pop && carbsOf(s) >= 85; }, w: 'One drink brings about as many carbs as two and a half slices of bread, with no fibre.' }],
        draw: function (x, W, H, s, e) {
          box(x, 0, 0, W, H, '#0b6670'); var c = 0, a = W * .08, w = W * .84, y = H * .56, h = H * .2; MEAL.forEach(function (m) { c += (e[m[0]] || 0) * m[2]; });
          box(x, a - 14, y - 14, w + 28, h + 28, INK, 20); box(x, a, y, w, h, '#3a2a78', 10); x.fillStyle = 'rgba(63, 214, 180, .35)'; x.fillRect(a + w * 45 / 140, y - 14, w * 15 / 140, h + 28);
          box(x, a, y, w * Math.min(1, c / 140), h, c > 61 ? CORAL : c >= 44 ? MINT : GOLD, 10); word(x, Math.round(c) + ' g', W / 2, H * .36, Math.min(90, W * .2)); word(x, 'Goal: 45 to 60 g', a + w * 52.5 / 140, y + h + 40, 15);
        }, take: 'Bread, rice, fruit, milk and sweet drinks raise blood sugar. That isn’t bad. It just has to be matched.' },
      { t: 'Match the insulin', type: 'sim', how: 'Lunch has 60 g of carbs. Choose the insulin and see the next four hours. Keep the line in the green band. These numbers are made up for the lab. Never use them for a real dose.', alt: 'A graph of blood sugar over four hours with a green target band',
        controls: [{ type: 'range', id: 'dose', n: 'Insulin with lunch', min: 0, max: 12, step: 1, v: 3, fmt: function (v) { return v + (v === 1 ? ' unit' : ' units'); } }, { type: 'toggle', id: 'walk', n: 'Bike ride after lunch' }],
        read: function (s) { var c = curve(s); return c.hi > 10 ? 'It climbs to ' + c.hi.toFixed(1) + '. Too high.' : c.lo < 4 ? 'It drops to ' + c.lo.toFixed(1) + '. Too low.' : 'It stays between ' + c.lo.toFixed(1) + ' and ' + c.hi.toFixed(1) + '. In range.'; },
        goals: [{ t: 'Give no insulin and see what happens.', ok: function (s) { return s.dose === 0; }, w: 'Sugar can’t get into cells, so it piles up.' }, { t: 'Give too much and make a low.', ok: function (s) { return curve(s).lo < 4 && !s.walk; }, w: 'Too much insulin pulls the line below 4. That’s when people feel shaky.' }, { t: 'Keep the line in the green, no bike ride.', ok: function (s) { var c = curve(s); return c.lo >= 4 && c.hi <= 10 && !s.walk; }, w: 'Carbs and insulin match.' }, { t: 'Add the bike ride and get back in the green.', ok: function (s) { var c = curve(s); return s.walk && c.lo >= 4 && c.hi <= 10; }, w: 'Moving makes insulin work harder, so less was enough.' }],
        draw: function (x, W, H, s, e, t) {
          box(x, 0, 0, W, H, INK); var a = 46, b = H - 40, w = W - 66, h = H - 66; function Y(v) { return b - (v - 1) / 19 * h; }
          x.fillStyle = 'rgba(63, 214, 180, .3)'; x.fillRect(a, Y(10), w, Y(4) - Y(10)); [4, 10, 16].forEach(function (v) { word(x, v, a - 10, Y(v) + 5, 15, CREAM, 'right'); line(x, [[a, Y(v)], [a + w, Y(v)]], 'rgba(255, 244, 226, .25)', 1); });
          var c = curve({ dose: e.dose, walk: s.walk }); line(x, c.pts.map(function (p) { return [a + p[0] / 4 * w, Y(Math.min(p[1], 20))]; }), GOLD, 6); var k = c.pts[Math.floor((calm ? 1 : t / 5 % 1) * (c.pts.length - 1))]; cir(x, a + k[0] / 4 * w, Y(Math.min(k[1], 20)), 10, k[1] > 10 || k[1] < 4 ? CORAL : MINT);
          word(x, 'Lunch', a, H - 14, 15, CREAM, 'left'); word(x, '2 hours', a + w / 2, H - 14, 15); word(x, '4 hours', a + w, H - 14, 15, CREAM, 'right');
        }, take: 'Food pushes the line up. Insulin and movement pull it down. People with diabetes do this math many times a day.' },
      { t: 'Treat a low', type: 'choose', how: 'You’re at lunch with Remy, who takes insulin. Something is off.',
        scenes: [{ d: '3.1 mmol/L', s: 'Remy is shaky and sweaty. The meter reads 3.1, which is below 4.', q: 'What helps fastest?', o: [['⅔ cup of juice', 'That’s about 15 grams of fast sugar.', 1], ['A chocolate bar', 'Fat slows the sugar down. Use it only if there’s nothing else.'], ['A grilled cheese', 'Good later, too slow now.']] }, { d: '15 minutes', s: 'Remy drinks the juice and wants to go straight back to the basketball game.', q: 'What should Remy do?', o: [['Sit for 15 minutes, then check again', 'Sugar needs time to reach the blood.', 1], ['Play, since it’s treated', 'Exercise would pull it down again.'], ['Drink three more juices', 'That could send it far too high.']] }, { d: '3.7 mmol/L', s: 'The second check says 3.7. Remy feels a bit better.', q: 'Now what?', o: [['Another 15 grams, then wait and check again', 'Still under 4, so repeat the steps.', 1], ['It’s close enough', 'Below 4 is still low.'], ['Take insulin', 'That would push it lower.']] }, { d: '5.6 mmol/L', s: 'Back in range. The next meal is hours away.', q: 'What keeps it there?', o: [['A small snack, like cheese and crackers', 'Slower food holds the level steady.', 1], ['Nothing for the rest of the day', 'It could drop again.'], ['A sprint', 'Too soon.']] }, { d: 'No response', s: 'What if Remy had passed out?', q: 'Which plan is right?', o: [['On the side, glucagon if there’s a kit, call 911', 'Never put food or drink in the mouth of someone who can’t swallow.', 1], ['Pour juice in slowly', 'They could choke.'], ['Give an insulin shot', 'That could be deadly.']] }],
        take: 'Under 4: take 15 grams of fast sugar, wait 15 minutes and check again. Younger children often need less than 15 grams.' },
      { t: 'Low or high?', type: 'sort', how: 'Same person, different days. Is blood sugar low or high?', bins: ['Low', 'High'],
        cards: [{ n: 'Shaky and sweaty within minutes', b: 0, w: 'Lows come on fast. Adrenaline causes the shakes.' }, { n: 'Very thirsty all afternoon', b: 1, w: 'The body flushes extra sugar out with water.' }, { n: 'Going to the bathroom again and again', b: 1, w: 'It goes with the thirst.' }, { n: 'Suddenly cranky and confused', b: 0, w: 'The brain runs on sugar and gets cranky without it.' }, { n: 'Pounding heart and hungry', b: 0, w: 'That’s the body’s alarm for low sugar.' }, { n: 'Fruity breath, vomiting, fast breathing', b: 1, w: 'This can be ketoacidosis, an emergency caused by too little insulin.' }, { n: 'Meter says 2.9', b: 0, w: 'Below 4 is low.' }, { n: 'Meter says 18', b: 1, w: 'Well above target. Follow the plan for highs.' }],
        take: 'Low is fast: shaky, sweaty, confused. High is slow: thirsty, tired, peeing a lot. If there’s a meter, check it.' }
    ],

    type: [
      { t: 'Build each type', type: 'sim', how: 'Two things keep blood sugar steady: insulin, and doors that listen to it. Set both to build each condition.', alt: 'A pancreas sending insulin keys to cells with doors, with sugar in the blood',
        controls: [{ type: 'range', id: 'made', n: 'Insulin made', min: 0, max: 100, step: 5, v: 50, fmt: pct }, { type: 'range', id: 'door', n: 'How well doors respond', min: 0, max: 100, step: 5, v: 50, fmt: pct }],
        read: function (s) { var g = glucoseOf(s); return 'Blood sugar: ' + g.toFixed(1) + '. ' + (g < 6.1 ? 'Steady.' : g < 7 ? 'Creeping up.' : 'High.'); },
        goals: [{ t: 'No diabetes: insulin and doors both at 80% or more.', ok: function (s) { return s.made >= 80 && s.door >= 80; }, w: 'Keys and doors both work.' }, { t: 'Type 1: almost no insulin, doors still fine.', ok: function (s) { return s.made <= 10 && s.door >= 80; }, w: 'The immune system has destroyed the cells that make the keys, so insulin has to come from outside.' }, { t: 'Early type 2: lots of insulin, stiff doors.', ok: function (s) { return s.made >= 80 && s.door <= 40; }, w: 'The pancreas works overtime, and sugar still builds up.' }, { t: 'Later type 2: insulin drops too. Both under 50%.', ok: function (s) { return s.made < 50 && s.door < 50 && s.made > 10; }, w: 'A tired pancreas makes less. That’s why some people with type 2 need insulin.' }],
        draw: function (x, W, H, s, e, t) {
          box(x, 0, 0, W, H, '#7d1733'); var g = glucoseOf(e), u = Math.min(W / 520, H / 330), i, n = Math.round(4 + (g - 5) * 1.7), op = e.door / 100;
          shape(x, 'M-60 0C-64-24-30-30-6-18C24-4 60-22 70-6C78 10 40 26 8 20C-20 14-56 24-60 0Z', W * .19, H * .26, 1.25 * u, GOLD); T.face(x, W * .17, H * .25, 24 * u, e.made < 25);
          for (i = 0; i < e.made / 9; i++) { var z = (i * .13 + t * .12) % 1; key(x, W * (.27 + z * .7), H * (.27 + .16 * Math.sin(i * 2.1) * z + z * .16), 1.1 * u); }
          for (i = 0; i < n; i++) { var X = ((i * .37 + t * .025 * (1 + i % 3 * .3)) % 1) * W, y = H * (.43 + .12 * Math.sin(i * 3.7)); box(x, X, y, 17 * u, 17 * u, '#fff', 3); box(x, X + 11 * u, y, 6 * u, 17 * u, '#e9b9d2', 2); }
          for (i = 0; i < 3; i++) { var a = W * (i + .5) / 3, r = Math.min(H * .25, W * .15), b = H * .86; cir(x, a, b, r, GREEN); cir(x, a - 3, b - 3, r * .92, MINT); box(x, a - r * .36, b - r * 1.06, r * .72, r * .24, INK); var d = r * .34 * op; box(x, a - r * .36 - d, b - r * 1.1, r * .36, r * .28, TANG, 3); box(x, a + d, b - r * 1.1, r * .36, r * .28, TANG, 3); T.face(x, a, b, r * .5, g > 8); }
          gauge(x, Math.max(W * .42, W - 330), 38, Math.min(300, W * .5), (g - 3) / 19, [[.16, MINT], [.21, GOLD], [1, CORAL]], 'Blood sugar ' + g.toFixed(1));
        }, take: 'Type 1 is missing keys. Type 2 is stiff doors, then fewer keys. Different problems, so different treatment.' },
      { t: 'Read the A1C', type: 'sort', how: 'A1C is a blood test that shows average sugar over about three months. Sort these results for adults.', bins: ['No concern', 'Prediabetes', 'Diabetes range'], big: 1,
        cards: [{ n: 'A1C 5.1%', b: 0, w: 'Below 5.5% is no concern. From 5.5% to 5.9%, risk starts to rise.' }, { n: 'A1C 6.2%', b: 1, w: '6.0% to 6.4% is prediabetes.' }, { n: 'A1C 7.3%', b: 2, w: '6.5% or more is in the diabetes range.' }, { n: 'Fasting sugar 6.5', b: 1, w: 'For a fasting test, 6.1 to 6.9 is prediabetes. Don’t mix it up with an A1C percent.' }, { n: 'Fasting sugar 4.9', b: 0, w: 'Below 6.1 isn’t prediabetes.' }, { n: 'Fasting sugar 8.2', b: 2, w: '7.0 or more is in the diabetes range.' }],
        take: 'The lines to know: A1C 6.0% and 6.5%, fasting 6.1 and 7.0. With no symptoms, a second test confirms it.' },
      { t: 'Change or can’t', type: 'sort', how: 'These raise the risk of type 2 diabetes. Which can a person work on, and which come with the package?', bins: ['Can work on', 'Can’t change'],
        cards: [{ n: 'A parent with type 2', b: 1, w: 'You can’t trade genes, but knowing helps you get tested sooner.' }, { n: 'Getting older', b: 1, w: 'Risk climbs with age.' }, { n: 'Sitting most of the day', b: 0, w: 'Even short walks help muscles use sugar.' }, { n: 'Smoking', b: 0, w: 'Quitting lowers the risk of diabetes and heart disease.' }, { n: 'Having had diabetes during a pregnancy', b: 1, w: 'It raises later risk, so regular testing matters.' }, { n: 'Sleeping 5 hours a night', b: 0, w: 'Short sleep makes the doors stiffer.' }, { n: 'High blood pressure', b: 0, w: 'It can be treated, and treating it protects the heart too.' }],
        take: 'Some risk is luck. Some depends on money, time and the neighbourhood you live in. And none of this applies to type 1, which can’t be prevented.' },
      { t: 'Match the check-up', type: 'match', heads: ['The check-up', 'What it catches early'], how: 'High sugar slowly harms small blood vessels and nerves. Match each check-up to what it protects.',
        pairs: [['A1C, about every 3 months', 'Average sugar drifting up', 'Red blood cells live about three months, so that’s how far back it looks.'], ['Eye exam', 'Leaky vessels behind the eye', 'Early treatment can save sight.'], ['Urine and blood test', 'Kidneys starting to leak protein', 'Kidney damage has no symptoms at first.'], ['Foot check', 'Numb spots and hidden sores', 'If you can’t feel a cut, you can’t look after it.'], ['Blood pressure and cholesterol', 'Extra strain on the heart', 'Diabetes and heart disease often travel together.']],
        take: 'Check-ups find trouble while it’s still easy to treat.' }
    ],

    digest: [
      { t: 'Ride the tube', type: 'order', art: 'gutmap', how: 'You’re a bite of food. Tap the stops in the order you visit them.', hint: 'Trace the tube from the top. Which stop comes next?',
        items: [['Mouth', 'Teeth crush, and saliva starts on starch.'], ['Food pipe', 'Muscles squeeze you down in seconds, even upside down.'], ['Stomach', 'Acid and churning turn you into soup.'], ['Small intestine', 'Most nutrients pass into the blood here.'], ['Large intestine', 'Water is soaked up, and bacteria feast on fibre.'], ['Rectum', 'The last stop before the exit.']],
        take: 'Stomach and small intestine take about 6 hours. The large intestine can take a day or two.' },
      { t: 'Match the enzyme', type: 'match', heads: ['The tool', 'What it breaks down'], how: 'Enzymes are tiny scissors, and each one cuts a single kind of food. Match them up.',
        pairs: [['Amylase', 'Starch, as in rice and bread', 'It starts in your mouth. Chew bread for a while and it turns sweet.'], ['Protease', 'Protein, as in beans and chicken', 'It works in the stomach and small intestine.'], ['Lipase, with help from bile', 'Fat, as in oil and butter', 'Bile breaks fat into droplets, then lipase cuts it.'], ['Lactase', 'Milk sugar', 'Many people make less of it as they grow up. That’s lactose intolerance.'], ['No enzyme at all', 'Fibre, as in vegetable skins', 'We can’t cut it, so it feeds gut bacteria and keeps things moving.']],
        take: 'Missing one tool causes trouble with one food. That’s a big clue for a detective.' },
      { t: 'Grow the villi', type: 'sim', how: 'Villi are tiny fingers lining the small intestine. They soak up food. See what gluten does in two different bodies.', alt: 'Finger-shaped villi with food particles drifting past them',
        controls: [{ type: 'toggle', id: 'celiac', n: 'This person has celiac disease' }, { type: 'toggle', id: 'gluten', n: 'Eats gluten' }], init: function (s) { s.h = 1; }, live: 1,
        tick: function (s, dt) { var to = s.celiac && s.gluten ? .1 : 1; s.h += clamp(to - s.h, -dt * .45, dt * .3); if (s.celiac && s.gluten && s.h < .15) s.flat = true; },
        read: function (s) { return 'Nutrients soaked up: ' + Math.round((s.h * .85 + .1) / .95 * 20) * 5 + '%.'; },
        goals: [{ t: 'No celiac disease: let them eat gluten.', ok: function (s) { return !s.celiac && s.gluten; }, w: 'Nothing happens. For most people, gluten is just a protein.' }, { t: 'Celiac disease: let them eat gluten and wait.', ok: function (s) { return s.celiac && s.gluten && s.h < .15; }, w: 'The immune system attacks the lining. Food slides past flat villi.' }, { t: 'Same person: take gluten away and wait.', ok: function (s) { return s.celiac && !s.gluten && s.flat && s.h > .9; }, w: 'They grow back. In real life that takes months or longer.' }],
        draw: function (x, W, H, s, e, t) {
          box(x, 0, 0, W, H, '#8a1f45'); var n = Math.max(5, Math.round(W / 74)), w = W / n, i;
          for (i = 0; i < 24; i++) { var u = ((i * .41 + t * .05 * (1 + i % 3 * .4)) % 1.05), X = u * W, y = H * (.12 + .3 * ((i * .37) % 1)) + (s.h > .5 ? u * H * .22 * (i % 3) : 0); if (i % 3 && s.h > .5 && u > .7) continue; cir(x, X, y, 7, [GOLD, MINT, SKY, '#fff'][i % 4]); }
          for (i = 0; i < n; i++) { var a = (i + .5) * w, h = H * .56 * s.h * (.86 + i % 3 * .09) + H * .04, sw = calm ? 0 : Math.sin(t * 1.4 + i) * 6 * s.h; x.fillStyle = s.h < .5 ? '#e06a5a' : PINK; x.beginPath(); x.moveTo(a - w * .42, H); x.quadraticCurveTo(a - w * .4 + sw, H - h, a - w * .3 + sw, H - h); x.arc(a + sw, H - h, w * .3, Math.PI, 0); x.quadraticCurveTo(a + w * .4 + sw, H - h, a + w * .42, H); x.fill(); line(x, [[a, H], [a + sw * .8, H - h * .85]], BERRY, 5); }
          box(x, 0, H * .96, W, H * .04, BERRY);
          if (s.celiac && s.gluten) for (i = 0; i < 6; i++) { a = ((i * .19 + t * .04) % 1) * W; cir(x, a, H * (.78 - .1 * (i % 2)), 13, '#8276e6'); T.face(x, a, H * (.78 - .1 * (i % 2)), 11, true); }
        }, take: 'Tall villi give your gut a huge surface. Celiac disease flattens them, so people can eat well and still run short of iron and vitamins.' },
      { t: 'Fix the flow', type: 'sim', how: 'You run the large intestine. Adjust the day and see what comes out. Yes, really.', alt: 'A stretch of large intestine with poop that changes from pebbles to smooth to watery',
        controls: [{ type: 'range', id: 'fibre', n: 'Fibre', min: 0, max: 100, step: 5, v: 50, fmt: pct }, { type: 'range', id: 'water', n: 'Water', min: 0, max: 100, step: 5, v: 40, fmt: pct }, { type: 'range', id: 'move', n: 'Moving around', min: 0, max: 100, step: 5, v: 40, fmt: pct }, { type: 'toggle', id: 'bug', n: 'Stomach bug' }],
        read: function (s) { return STOOL[stoolOf(s)]; },
        goals: [{ t: 'Make hard pebbles with very little fibre and water.', ok: function (s) { return stoolOf(s) === 0 && s.fibre < 40; }, w: 'Slow and dry. This is constipation.' }, { t: 'Now push fibre above 60% but keep water low.', ok: function (s) { return s.fibre > 60 && s.water < 40; }, w: 'Still stuck. Fibre needs water to work.' }, { t: 'Make it smooth and easy.', ok: function (s) { return stoolOf(s) === 2; }, w: 'Fibre, water and movement work as a team.' }, { t: 'Switch on a stomach bug.', ok: function (s) { return s.bug; }, w: 'Everything rushes by. Sip fluids often, because you’re losing water. Blood or signs of drying out need medical help.' }],
        draw: function (x, W, H, s, e, t) {
          box(x, 0, 0, W, H, '#3a2480'); var y = H * .52, r = H * .3, i, k = stoolOf(s), sp = [.02, .035, .06, .22][k];
          for (i = -1; i < 9; i++) { var a = (i + .5) * W / 7; cir(x, a, y - r * .72, W / 11, TANG); cir(x, a, y + r * .72, W / 11, TANG); } box(x, 0, y - r, W, r * 2, TANG); box(x, 0, y - r * .74, W, r * 1.48, '#ffd9bd');
          if (k === 3) { x.fillStyle = '#a0713a'; x.beginPath(); x.moveTo(0, y + r * .74); for (i = 0; i <= 40; i++) x.lineTo(i * W / 40, y + Math.sin(i * .6 + t * 5) * 7); x.lineTo(W, y + r * .74); x.fill(); }
          else for (i = 0; i < 6; i++) { a = ((i / 6 + t * sp) % 1) * (W + 160) - 80; if (k === 0) [[-24, 4], [0, -9], [22, 6], [4, 17]].forEach(function (q) { cir(x, a + q[0], y + q[1], 13, '#6b4322'); }); else { var L = W / 6 * (k === 2 ? .8 : .66); box(x, a - L / 2, y - 21, L, 42, '#8a5a2e', 21); if (k === 1) for (var j = 0; j < 4; j++) cir(x, a - L / 2 + L * (j + .5) / 4, y - 15, 13, '#8a5a2e'); } }
          for (i = 0; i < Math.round(e.water / 9); i++) { var q = (i * .27 + t * .2) % 1; x.globalAlpha = 1 - q; cir(x, (i * .381 % 1) * W, y + r * (.5 + q * .7), 5, SKY); x.globalAlpha = 1; }
          for (i = 0; i < Math.round(e.fibre / 9); i++) { a = ((i * .29 + t * sp) % 1) * W; line(x, [[a, y - r * .5 + i % 3 * 9], [a + 16, y - r * .5 + i % 3 * 9 + 5]], '#5fb84f', 4); }
        }, take: 'Raise fibre and water together, and slowly. A change that lasts weeks is worth a talk with a doctor.' }
    ],

    flare: [
      { t: 'Crohn’s or colitis', type: 'sort', how: 'Dark red shows where the gut is inflamed. Read the clue, look at the map and decide.', bins: ['Crohn’s disease', 'Ulcerative colitis'], draw: gutmap, alt: 'A map of the intestines with inflamed areas in dark red',
        cards: [{ n: 'Patches, with healthy gut between them', b: 0, sore: [['M156 176H190', 17], ['M110 120V150', 32], ['M230 58H258', 32]], w: 'Skipped patches point to Crohn’s.' }, { n: 'Starts at the rectum and climbs with no gaps', b: 1, sore: [['M290 150V200Q290 226 262 226Q216 226 206 262V286', 32]], w: 'Colitis almost always starts at the rectum and runs without a break.' }, { n: 'The end of the small intestine is sore', b: 0, sore: [['M254 192Q254 206 240 206H112', 17]], w: 'Colitis stays in the large intestine. Crohn’s often hits this spot.' }, { n: 'Only the inner lining, the whole large intestine', b: 1, sore: [['M110 236V90Q110 58 142 58H258Q290 58 290 90V200Q290 226 262 226Q216 226 206 262V286', 14]], w: 'Shallow and in one stretch: colitis.' }, { n: 'Goes deep, right through the wall', b: 0, sore: [['M110 160V200', 44], ['M160 140H200', 26]], w: 'Crohn’s can go through the full thickness of the wall.' }, { n: 'Mouth sores as well', b: 0, sore: [['M170 104H200', 17], ['M290 110V140', 32]], w: 'Crohn’s can appear anywhere from mouth to anus.' }],
        take: 'Both are inflammatory bowel disease. Crohn’s can be anywhere, patchy and deep. Colitis is in the large intestine, unbroken and shallow.' },
      { t: 'Wait or get checked', type: 'sort', how: 'Everyone gets a sore stomach sometimes. Which of these need a doctor?', bins: ['Common, watch it', 'See a doctor soon'],
        cards: [{ n: 'Gassy after a big bowl of chili', b: 0, w: 'Bacteria love beans. It passes.' }, { n: 'Blood in the stool more than once', b: 1, w: 'It may be minor, but it always needs a look.' }, { n: 'Losing weight without trying', b: 1, w: 'It means the body isn’t getting what it needs.' }, { n: 'Butterflies before a big game', b: 0, w: 'Gut and brain talk all the time.' }, { n: 'Diarrhea that wakes you at night', b: 1, w: 'Stress doesn’t usually do that. Inflammation can.' }, { n: 'One day of an upset stomach after takeout', b: 0, w: 'Rest and fluids. Get help if there’s blood, a high fever or signs of drying out.' }, { n: 'Cramps and loose stools for six weeks', b: 1, w: 'Lasting symptoms deserve an answer, whether it’s IBS, celiac disease or IBD.' }],
        take: 'Blood, weight loss, night waking and symptoms that last for weeks. Those are the red flags.' },
      { t: 'Choose the test', type: 'match', heads: ['The test', 'What it tells you'], how: 'Match each test to the question it answers.',
        pairs: [['tTG blood test', 'Is the immune system reacting to gluten?', 'Keep eating gluten until testing is done, or it can miss celiac disease.'], ['Stool calprotectin', 'Is the gut inflamed?', 'High points to IBD. In IBS it’s usually normal.'], ['Colonoscopy', 'What does the lining look like?', 'A thin camera looks around and takes tiny samples.'], ['Hydrogen breath test', 'Is milk sugar going undigested?', 'Gut bacteria turn it into gas you can measure in breath.'], ['Biopsy of the small intestine', 'Are the villi flat?', 'It’s the standard way to confirm celiac disease.']],
        take: 'Many gut conditions feel the same from the outside. Tests tell them apart.' },
      { t: 'Hunt the gluten', type: 'sort', food: 1, how: 'You’re cooking for a friend with celiac disease. Safe, or not?', bins: ['Gluten free', 'Has gluten'],
        cards: [{ n: 'Rice', b: 0, w: 'Rice is naturally gluten free.' }, { n: 'Barley soup', food: 'Barley', b: 1, w: 'Barley contains gluten.' }, { n: 'Corn tortillas', b: 0, w: 'Corn is fine. Check the package for wheat.' }, { n: 'Rye bread', b: 1, w: 'Rye contains gluten.' }, { n: 'Potatoes', b: 0, w: 'Plain potatoes are safe.' }, { n: 'Couscous', b: 1, w: 'Couscous is tiny wheat pasta.' }, { n: 'Quinoa', b: 0, w: 'Quinoa is a seed with no gluten.' }, { n: 'Whole wheat roti', b: 1, w: 'Wheat contains gluten. Try a roti made with corn or millet.' }, { n: 'Noodles in regular soy sauce', food: 'Rice noodles', b: 1, w: 'Sneaky. Rice noodles are fine, but regular soy sauce is brewed with wheat.' }],
        take: 'Wheat, barley and rye are out, including hidden ones like soy sauce. Crumbs count too, so use a clean pan and toaster.' }
    ],

    cells: [
      { t: 'Guard the checkpoint', type: 'sort', how: 'Before a cell divides, your body checks its DNA. You’re the guard. Look for red breaks and decide.', bins: ['Let it divide', 'Pause and repair', 'Self-destruct'], draw: dna, alt: 'A cell with a strand of DNA. Red marks show breaks',
        cards: [{ n: 'Cell 1: no breaks', bad: [], b: 0, w: 'Clean copy. Go ahead.' }, { n: 'Cell 2: one small break', bad: [4], b: 1, w: 'Repair crews fix breaks like this all day long.' }, { n: 'Cell 3: badly broken', bad: [1, 3, 4, 6, 8, 9], b: 2, w: 'It’s too damaged to fix. Ending one cell protects the rest.' }, { n: 'Cell 4: two breaks after a sunburn', bad: [2, 7], b: 1, w: 'Still fixable. Fewer burns means less work.' }, { n: 'Cell 5: clean, healing a cut', bad: [], b: 0, w: 'Dividing is how you heal.' }, { n: 'Cell 6: ignoring stop signals, many breaks', bad: [0, 2, 3, 5, 6, 7, 10], b: 2, w: 'If a cell like this slips past every guard, it can become cancer.' }],
        take: 'Cancer starts when damaged cells slip past repair, stop signals and self-destruction. That usually takes many changes over years.' },
      { t: 'Double it', type: 'sim', how: 'One cell has slipped past the guards. Each step, every cell splits in two. How long until anyone would notice?', alt: 'A clump of cells that grows next to a one centimetre ruler',
        controls: [{ type: 'range', id: 'n', n: 'Doublings', min: 0, max: 30, step: 1, v: 0 }],
        read: function (s) { return speech(Math.pow(2, s.n)) + (s.n ? ' cells. ' : ' cell. ') + (s.n < 17 ? 'Too small to see.' : s.n < 24 ? 'About the size of a grain of sand.' : s.n < 29 ? 'Smaller than a pea.' : 'About 1 centimetre. A lump you could feel.'); },
        goals: [{ t: 'Reach 1,000 cells.', ok: function (s) { return s.n >= 10; }, w: 'Only 10 doublings.' }, { t: 'Reach 1 million cells.', ok: function (s) { return s.n >= 20; }, w: '20 doublings, and still about a millimetre wide.' }, { t: 'Reach 1 billion cells.', ok: function (s) { return s.n >= 30; }, w: '30 doublings. This is often when a lump is first found.' }],
        draw: function (x, W, H, s, e, t) {
          box(x, 0, 0, W, H, '#33405c'); var a = W * .5, b = H * .42, R = H * .34 * Math.pow(2, (e.n - 30) / 3), i; for (i = 0; i < 10; i++) cir(x, (i * 137 + 20) % W, (i * 71) % H, 26, '#3c4a68');
          var m = Math.min(140, Math.pow(2, e.n)); if (R > 3) { cir(x, a, b, R, '#a34632'); for (i = 0; i < m; i++) { var q = i * 2.4, r = Math.sqrt(i / m) * R * .92; cir(x, a + Math.cos(q) * r, b + Math.sin(q) * r, Math.max(1, R * .085), i % 2 ? '#dd6b4d' : '#c65a42'); } } else cir(x, a, b, 3, '#dd6b4d');
          if (R < H * .1) { x.strokeStyle = '#fbf3e6'; x.lineWidth = 5; x.beginPath(); x.arc(W * .82, H * .32, H * .2, 0, 7); x.stroke(); x.save(); x.beginPath(); x.arc(W * .82, H * .32, H * .19, 0, 7); x.fillStyle = '#5f8a92'; x.fill(); x.clip(); var k = Math.min(60, Math.pow(2, Math.round(e.n))), z = Math.max(5, 22 - Math.sqrt(k) * 2.2); for (i = 0; i < k; i++) cir(x, W * .82 + Math.cos(i * 2.4) * Math.sqrt(i) * z, H * .32 + Math.sin(i * 2.4) * Math.sqrt(i) * z, z * .85, i % 2 ? '#dd6b4d' : '#c65a42'); x.restore(); line(x, [[a + 8, b], [W * .82 - H * .19, H * .32]], '#fbf3e6', 2); }
          var w = H * .68; line(x, [[a - w / 2, H * .85], [a + w / 2, H * .85]], '#fbf3e6', 4); line(x, [[a - w / 2, H * .82], [a - w / 2, H * .88]], '#fbf3e6', 4); line(x, [[a + w / 2, H * .82], [a + w / 2, H * .88]], '#fbf3e6', 4); word(x, '1 centimetre', a, H * .95, 15, '#fbf3e6');
        }, take: 'Most of the doubling happens before anyone can feel it. That’s why screening tests exist. Real tumours grow unevenly, and speeds vary a lot.' },
      { t: 'Lump or cancer', type: 'sort', how: 'A tumour is just a clump of extra cells. Some are harmless, some aren’t. Sort the facts.', bins: ['Benign, not cancer', 'Malignant, cancer'],
        cards: [{ n: 'Stays in one place', b: 0, w: 'Benign tumours don’t travel.' }, { n: 'Grows into nearby tissue', b: 1, w: 'Invading is what makes it cancer.' }, { n: 'Can spread through blood or lymph', b: 1, w: 'A new tumour somewhere else is called a metastasis.' }, { n: 'Usually has a smooth, regular shape', b: 0, w: 'Many have a clear edge and can be moved a little. Only a test can say for sure.' }, { n: 'Most moles and fatty lumps', b: 0, w: 'Almost all are harmless. Get changes checked.' }, { n: 'Usually doesn’t return once removed', b: 0, w: 'With cancer there’s a risk that cells were left behind.' }],
        take: 'You can’t tell by touch. A lump that lasts more than a few weeks, grows or changes needs a doctor, and a biopsy gives the answer.' },
      { t: 'Match the treatment', type: 'match', heads: ['Treatment', 'How it works'], how: 'Cancer is many diseases, so there are many tools. Match each one to its job.',
        pairs: [['Surgery', 'Cuts the tumour out', 'It works best when the cancer is in one place.'], ['Radiation', 'Aims high-energy beams at one area', 'The beams damage DNA so cells can’t divide.'], ['Chemotherapy', 'Medicine that hits fast-dividing cells everywhere', 'Hair and gut cells divide fast too, which explains many side effects.'], ['Immunotherapy', 'Helps the immune system spot cancer', 'Some cancers hide from immune cells. This takes off the disguise.'], ['Targeted therapy', 'Blocks one switch the cancer depends on', 'It only works if the tumour has that switch, so cells are tested first.']],
        take: 'Many people get more than one treatment. About two in three people in Canada live at least five years after a cancer diagnosis.' }
    ],

    shield: [
      { t: 'Block the sun', type: 'sim', how: 'Skin cells break when UV gets through. Set the day, then build your shield.', alt: 'Rays from the sun being stopped by shade, clothes and sunscreen before they reach skin',
        controls: [{ type: 'range', id: 'uv', n: 'UV index', min: 1, max: 11, step: 1, v: 9, fmt: function (v) { return (v > 10 ? '11+' : v) + (v < 3 ? ', low' : v < 6 ? ', moderate' : v < 8 ? ', high' : v < 11 ? ', very high' : ', extreme'); } }, { type: 'toggle', id: 'shade', n: 'Shade' }, { type: 'toggle', id: 'cover', n: 'Hat and long sleeves' }, { type: 'toggle', id: 'lotion', n: 'SPF 30 sunscreen' }],
        read: function (s) { return 'UV reaching skin: ' + Math.round(uvOf(s) / s.uv * 100) + '% of what’s outside.'; },
        goals: [{ t: 'UV of 8 or more: use one layer only.', ok: function (s) { return s.uv >= 8 && (+!!s.shade) + (+!!s.cover) + (+!!s.lotion) === 1; }, w: 'It helps, but plenty still gets through.' }, { t: 'Still 8 or more: get UV on skin under 10%.', ok: function (s) { return s.uv >= 8 && uvOf(s) / s.uv < .1; }, w: 'Layers beat any single trick.' }, { t: 'Find the lowest UV index at which Canada says to start protecting skin.', ok: function (s) { return s.uv === 3; }, w: 'At 3 or more, cover up, even if it’s cloudy or cool.' }],
        draw: function (x, W, H, s, e, t) {
          box(x, 0, 0, W, H, '#8fb3b8'); cir(x, W * .14, H * .16, H * .13 * (1 + (calm ? 0 : .03 * Math.sin(t * 2))), '#e6b25a'); var lay = [[s.shade, H * .34, '#3f5a48', .5], [s.cover, H * .5, '#3c4a68', .4], [s.lotion, H * .64, '#fbf3e6', .3]], base = H * .76, i, j;
          box(x, 0, base, W, H, '#ba9173'); box(x, 0, base, W, 10, '#9a7156'); for (i = 0; i < 14; i++) cir(x, (i + .5) * W / 14, H * .89, W / 34, '#a87c5f');
          lay.forEach(function (l) { if (l[0]) box(x, 0, l[1], W, H * .045, l[2]); });
          var n = Math.round(6 + e.uv * 2), hit = 0; for (i = 0; i < n; i++) { var X = (i + .5) / n * W, end = base, luck = (i * .618) % 1, k = 1; for (j = 0; j < 3; j++) if (lay[j][0]) { k *= lay[j][3]; if (luck > k) { end = lay[j][1]; break; } } var y = H * .02 + ((t * .45 + i * .37) % 1) * end; line(x, [[X, Math.max(0, y - 24)], [X, y]], '#c9923f', 4); if (end === base) { hit++; cir(x, X, base + 4, 6 + 3 * Math.abs(Math.sin(t * 3 + i)), '#a34632'); } }
          var c = [['Shade', lay[0]], ['Clothes', lay[1]], ['Sunscreen', lay[2]]]; c.forEach(function (q) { if (q[1][0]) word(x, q[0], W - 12, q[1][1] - 7, 15, '#232438', 'right'); });
        }, take: 'Shade, clothes, then sunscreen. Put it on again every two hours and after swimming. The sun is strongest from 11 a.m. to 3 p.m.' },
      { t: 'Sort the risks', type: 'sort', how: 'The internet says everything causes cancer. What does the evidence say?', bins: ['Raises risk', 'Lowers risk', 'No proven link'],
        cards: [{ n: 'Smoking', b: 0, w: 'It’s a leading cause of cancer and is linked to many types.' }, { n: 'Being active most days', b: 1, w: 'It lowers the risk of several cancers, including colon and breast.' }, { n: 'Tanning beds', b: 0, w: 'They give off UV strong enough to damage DNA. Ontario bans them for anyone under 18.' }, { n: 'Deodorant', b: 2, w: 'Studies haven’t found that it causes breast cancer.' }, { n: 'Alcohol', b: 0, w: 'It raises the risk of several cancers, even at low amounts.' }, { n: 'HPV vaccine', b: 1, w: 'It prevents infections that cause cervical, throat and other cancers.' }, { n: 'Cell phones', b: 2, w: 'Large studies haven’t shown that they cause brain cancer. Research continues.' }, { n: 'Fibre, vegetables and fruit', b: 1, w: 'Fibre helps protect the colon.' }],
        take: 'About 4 in 10 cancer cases can be prevented. Skip the scary headlines and go with smoke free, active, sun safe and vaccinated.' },
      { t: 'Protect a crowd', type: 'sim', how: 'Each dot is a student. Vaccinate some, then let HPV loose with three people. Try it a few times.', alt: 'A grid of 144 dots. Some are vaccinated and the virus spreads between the rest', live: 1,
        controls: [{ type: 'range', id: 'vax', n: 'Vaccinated', min: 0, max: 90, step: 10, v: 0, fmt: pct, on: function (s) { seed(s); } }, { type: 'tap', n: 'Let it spread', go: function (s) { seed(s); s.go = 1; s.clock = 0; s.idle = 0; var free = s.g.map(function (v, i) { return v ? -1 : i; }).filter(function (i) { return i > -1; }); mix(free).slice(0, 3).forEach(function (i) { s.g[i] = 2; }); } }],
        init: function (s) { seed(s); },
        tick: function (s, dt) {
          if (!s.go) return; s.clock += dt; if (s.clock < .22) return; s.clock = 0; var add = [];
          s.g.forEach(function (v, i) { if (v !== 2) return; [i - 12, i + 12, i % 12 ? i - 1 : -1, i % 12 < 11 ? i + 1 : -1].forEach(function (j) { if (j >= 0 && j < 144 && !s.g[j] && Math.random() < .55) add.push(j); }); });
          add.forEach(function (j) { s.g[j] = 2; }); if (add.length) s.idle = 0; else if (++s.idle > 6) { s.go = 0; s.end = { vax: s.vax, sick: sick(s), free: s.g.filter(function (v) { return !v; }).length }; }
        },
        read: function (s) { return s.go ? 'Spreading…' : s.end && s.end.vax === s.vax ? sick(s) + ' of 144 infected. ' + s.end.free + ' people without the vaccine were never reached.' : 'Set the number, then let it spread.'; },
        goals: [{ t: 'Run it with 20% or fewer vaccinated.', ok: function (s) { return !s.go && s.end && s.end.vax <= 20; }, w: 'It reaches almost everyone it can.' }, { t: 'Run it with 80% or more vaccinated.', ok: function (s) { return !s.go && s.end && s.end.vax >= 80; }, w: 'It fizzles out. Even unvaccinated people are safer, because the virus can’t find a path.' }],
        draw: function (x, W, H, s, e, t) { box(x, 0, 0, W, H, '#33405c'); var z = Math.min(W / 12.6, H / 12.6), a = (W - z * 12) / 2, b = (H - z * 12) / 2; s.g.forEach(function (v, i) { var X = a + (i % 12 + .5) * z, y = b + (Math.floor(i / 12) + .5) * z; cir(x, X, y, z * .4, v === 1 ? '#8ba888' : v === 2 ? '#dd6b4d' : '#fbf3e6'); if (v === 1) line(x, [[X - z * .16, y], [X - z * .03, y + z * .14], [X + z * .18, y - z * .14]], '#232438', 2.5); if (v === 2) { cir(x, X, y, z * .17, '#6d3536'); } }); },
        take: 'Without vaccination, about 3 in 4 people get HPV in their lifetime. Canada recommends one dose from ages 9 to 20, for everyone. This is a simple model, not a forecast.' },
      { t: 'Match the screening', type: 'match', heads: ['The test', 'Who it’s for in Ontario'], how: 'Screening looks for cancer, or what comes before it, in people who feel fine. Match each test to the people it’s for.',
        pairs: [['Cervical test for HPV', 'Anyone 25 or older with a cervix who has been sexually active', 'Usually every 5 years.'], ['Mammogram', 'Average-risk women, and trans and nonbinary people, aged 40 to 74', 'Usually every 2 years. From 40 to 49 it’s a personal choice to talk over.'], ['FIT stool kit', 'Average-risk adults aged 45 to 74', 'You do it at home every 2 years. Ontario lowered the starting age from 50 in July 2026.'], ['Colonoscopy', 'People whose parent, sibling or child had colon cancer', 'It usually starts at 40, or 10 years before the age the relative was diagnosed.'], ['Low-dose CT scan', 'Adults 55 to 80 who smoked daily for 20 years or more', 'It can find lung cancer early.']],
        take: 'Most teens don’t need these yet, but someone at home might be overdue. Symptoms are different: those need a doctor, not screening.' }
    ],

    label: [
      { t: 'Read the label', type: 'find', art: 'label', clues: 1, how: 'This label is from a can of soup. Find the line that answers each question.',
        spots: [['serving', 'Serving size', 'Everything below is for 1 cup. Eat the whole can and you double it.', 'Which line tells you how much food the numbers are for?'], ['fat', 'Saturated fat, 3%', '5% or less is a little.', 'Which nutrient with a %DV is there only a little of?'], ['sodium', 'Sodium, 30%', '15% or more is a lot. This is twice that.', 'Which number should worry someone with high blood pressure?'], ['fibre', 'Fibre, 4 g', '14% is a decent amount, almost a lot.', 'Which line helps your gut keep moving?'], ['sugars', 'Sugars, 8 g', 'Two sugar cubes, some of it from tomatoes.', 'Which line would you turn into sugar cubes?']],
        decoys: [['calories', 'Calories', 'Calories tell you about energy. That isn’t the answer to any of these.'], ['protein', 'Protein', 'Useful to know, but not the answer to any of these.']], take: 'Check the serving size first. Then use the rule: 5% is a little, 15% is a lot.' },
      { t: 'Compare two', type: 'choose', how: 'You’re in the store with a friend. Pick the better everyday choice.',
        scenes: [{ d: 'A or B', s: 'Cereal A: 1 cup, 12 g sugars, 2 g fibre. Cereal B: 1 cup, 4 g sugars, 6 g fibre.', q: 'Which one?', o: [['Cereal B', 'Same serving, less sugar and more fibre.', 1], ['Cereal A', 'It has three times the sugar.'], ['They’re equal', 'Look at sugars and fibre.']] }, { d: 'Watch the serving', s: 'Chips A: 10 chips, 150 mg sodium. Chips B: 20 chips, 240 mg sodium.', q: 'Which has less salt for the same amount?', o: [['Chips B', 'Double A to match: 20 chips would be 300 mg. B is lower.', 1], ['Chips A', 'That’s the trick. The serving is half the size.'], ['You can’t tell', 'You can. Make the servings match.']] }, { d: 'Front of the box', s: 'One yogurt says “natural” in big letters. It also has a black and white magnifying glass that says “High in sugars”.', q: 'Which one do you trust?', o: [['The magnifying glass', 'It’s a government rule. “Natural” is mostly advertising.', 1], ['The word “natural”', 'Sugar is natural too.'], ['The colour of the lid', 'Nice lid, though.']] }, { d: 'Ingredient list', s: 'Ingredients are listed from most to least by weight. Bread A starts with “whole grain wheat”. Bread B starts with “enriched flour”.', q: 'Which has more whole grain?', o: [['Bread A', 'Whole grain comes first, so there’s more of it than anything else.', 1], ['Bread B', 'Enriched flour is refined white flour.'], ['The browner one', 'Colour can come from molasses.']] }],
        take: 'Match the servings, check the nutrients that matter to you and ignore the front of the box, except for the magnifying glass.' },
      { t: 'Pour the sugar', type: 'sim', how: 'One cube is about 4 grams. Guess how many cubes are in each drink, then pour.', alt: 'A glass filling with sugar cubes', live: 1,
        controls: [{ type: 'range', id: 'guess', n: 'Your guess', min: 0, max: 20, step: 1, v: 0, fmt: function (v) { return v + (v === 1 ? ' cube' : ' cubes'); } }, { type: 'tap', n: 'Pour', go: function (s) { if (s.k < 4 && !s.shown) { s.shown = 1; s.pour = 0; s.off = Math.abs(s.guess - DRINKS[s.k][1] / 4); } } }, { type: 'tap', n: 'Next drink', go: function (s) { if (s.shown && s.k < 3) { s.k++; s.shown = 0; s.pour = 0; } } }],
        init: function (s) { s.k = 0; s.shown = 0; s.pour = 0; }, tick: function (s, dt) { if (s.shown) s.pour = Math.min(DRINKS[s.k][1] / 4, s.pour + dt * 9); },
        read: function (s) { var d = DRINKS[s.k]; return d[0] + (s.shown ? ': ' + d[1] + ' g. ' + (s.off < 1.1 ? 'Great guess.' : 'You were off by ' + Math.round(s.off) + '.') : ': how many cubes?'); },
        goals: DRINKS.map(function (d, i) { return { t: d[0] + '.', ok: function (s) { return s.k > i || (s.k === i && s.shown); }, w: d[2] }; }),
        draw: function (x, W, H, s, e, t) {
          box(x, 0, 0, W, H, '#c42a55'); var c = ['#7a3b1e', '#a0583a', '#62cdff', '#bfe9ff'][s.k], w = H * .46, a = W / 2 - w / 2, y = H * .1, h = H * .76, n = Math.ceil(s.pour), i;
          box(x, W / 2 - H * .4, H * .87, H * .8, 12, '#8a1f45', 6); box(x, a - 8, y - 8, w + 16, h + 16, CREAM, 20); box(x, a, y, w, h, '#fff', 14); x.globalAlpha = .8; box(x, a, y + h * .14, w, h * .86, c, 14); x.globalAlpha = 1;
          var q = w / 5.2; for (i = 0; i < n; i++) { var part = Math.min(1, s.pour - i), X = a + 10 + (i % 4) * q * 1.18, Y = y + h - 12 - (Math.floor(i / 4) + 1) * q * 1.12, dy = (1 - part) * -H * .2; box(x, X, Y + dy, q, q, '#fff', 4); box(x, X + q * .66, Y + dy, q * .34, q, '#e9b9d2', 3); }
          if (s.shown && !s.pour && !DRINKS[s.k][1]) word(x, '0', W / 2, H * .56, 70, INK); if (!s.shown) word(x, '?', W / 2, H * .6, 90, s.k === 3 ? INK : CREAM);
        }, take: 'Divide the grams of sugar by 4 to see the cubes. Canada’s food guide says to make water your drink of choice.' },
      { t: 'Spend the sodium', type: 'sim', how: 'Plan a day of eating. The daily limit is 2,300 mg of sodium. These are rounded examples, so check real labels.', alt: 'A salt shaker that fills up as you pick meals',
        controls: DAY.map(function (d, i) { return { type: 'pick', id: 'm' + i, n: d[0], opts: d[1].map(function (o) { return [o[0] + ', ' + o[1].toLocaleString('en-CA') + ' mg']; }), v: 1 }; }),
        read: function (s) { var v = saltOf(s); return v.toLocaleString('en-CA') + ' mg of sodium. ' + (v > 2300 ? 'Over the limit by ' + (v - 2300).toLocaleString('en-CA') + '.' : 'Under the limit.'); },
        goals: [{ t: 'Make a day with 3,320 mg or more.', ok: function (s) { return saltOf(s) >= 3320; }, w: 'That’s the average day for boys aged 14 to 18 in Canada.' }, { t: 'Now get under 2,300 mg.', ok: function (s) { return saltOf(s) < 2300; }, w: 'One or two swaps usually does it.' }, { t: 'Get to 1,500 mg or less and keep one salty favourite (650 mg or more).', ok: function (s) { return saltOf(s) <= 1500 && DAY.some(function (d, i) { return d[1][s['m' + i]][1] >= 650; }); }, w: 'You don’t have to give up everything. Balance the day around it.' }],
        draw: function (x, W, H, s, e) {
          box(x, 0, 0, W, H, '#3b2f8f'); s.now = s.now === undefined ? saltOf(s) : s.now + (saltOf(s) - s.now) * (calm ? 1 : .08); var v = s.now, w = H * .5, a = W * .28 - w / 2, y = H * .2, h = H * .72, k = Math.min(1, v / 4500);
          box(x, a + w * .14, H * .05, w * .72, H * .17, '#8276e6', 16); for (var i = 0; i < 3; i++) cir(x, a + w * (.34 + i * .16), H * .11, 5, INK); box(x, a, y, w, h, CREAM, 22); box(x, a + 10, y + h - 10 - (h - 20) * k, w - 20, (h - 20) * k, v > 2300 ? CORAL : MINT, 12);
          var L = y + h - 10 - (h - 20) * 2300 / 4500; line(x, [[a - 12, L], [a + w + 12, L]], GOLD, 5); word(x, 'Limit', a + w + 20, L + 6, 16, GOLD, 'left'); word(x, Math.round(v).toLocaleString('en-CA'), W * .74, H * .5, Math.min(64, W * .12)); word(x, 'mg', W * .74, H * .62, 20);
        }, take: 'Bakery foods, mixed dishes like pizza, and processed meats bring in about half of the sodium Canadians eat. Not the salt shaker.' }
    ],

    reset: [
      { t: 'Shift your sleep', type: 'sim', how: 'The alarm goes off at 7:00. Change the evening and see how much real sleep is left. You need 8 to 10 hours at ages 14 to 17.', alt: 'A night sky with a bar showing hours asleep',
        controls: [{ type: 'range', id: 'bed', n: 'In bed at', min: 21, max: 25.5, step: .25, v: 24, fmt: clockOf }, { type: 'range', id: 'phone', n: 'Phone away before bed', min: 0, max: 90, step: 15, v: 0, fmt: function (v) { return v ? v + ' min' : 'in bed with me'; } }, { type: 'range', id: 'caf', n: 'Last caffeine at', min: 10, max: 22, step: 1, v: 20, fmt: clockOf }],
        read: function (s) { return 'Asleep for about ' + hm(sleepOf(s)) + '.'; },
        goals: [{ t: 'Change only the phone and caffeine. Gain at least an hour.', ok: function (s) { return s.bed === 24 && sleepOf(s) >= 6.5; }, w: 'Same bedtime, more sleep. You just fall asleep faster.' }, { t: 'Reach 8 hours.', ok: function (s) { return sleepOf(s) >= 8; }, w: 'Now you’re in the range for ages 14 to 17.' }, { t: 'Reach 8 hours with the latest bedtime you can.', ok: function (s) { return sleepOf(s) >= 8 && s.bed >= 22.5; }, w: 'Good habits buy you a later evening.' }],
        draw: function (x, W, H, s, e, t) {
          box(x, 0, 0, W, H, '#241555'); var i; for (i = 0; i < 40; i++) cir(x, (i * 173) % W, (i * 67) % (H * .5), 1.4 + (calm ? 0 : Math.abs(Math.sin(t + i)) * 1.2), CREAM); cir(x, W * .82, H * .2, H * .11, GOLD); cir(x, W * .82 - H * .05, H * .18, H * .1, '#241555');
          var a = W * .06, w = W * .88, y = H * .56, h = H * .2; function X(v) { return a + (v - 21) / 10 * w; } var zz = sleepOf(e), st = 31 - zz, ok = zz >= 7.95;
          box(x, a - 8, y - 8, w + 16, h + 16, INK, 16); box(x, a, y, w, h, '#3a2a78', 10); box(x, X(e.bed), y, X(st) - X(e.bed), h, CORAL, 6); box(x, X(st), y, X(31) - X(st), h, ok ? MINT : GOLD, 10);
          word(x, hm(Math.round(zz * 4) / 4), (X(st) + X(31)) / 2, y + h * .62, Math.min(26, W * .055), INK); [21, 23, 25, 27, 29, 31].forEach(function (v) { word(x, String((v - 1) % 12 + 1), X(v), y + h + 32, 15); }); if (X(st) - X(e.bed) > 40) word(x, 'Awake', (X(e.bed) + X(st)) / 2, y - 18, 15);
        }, take: 'Light, scrolling and late caffeine all push sleep back. A cartoon model, but the direction is real.' },
      { t: 'Plan a week', type: 'sim', how: 'Ages 5 to 17 need about 60 minutes a day. At least 3 days should be hard enough to sweat, and at least 3 should work muscles and bones. Build a week you’d actually do.', alt: 'Seven bars, one for each day of the week',
        controls: DAYS.map(function (d, i) { return { type: 'pick', id: 'd' + i, n: d, opts: MOVE, v: i === 1 ? 1 : 0 }; }),
        read: function (s) { var r = weekOf(s); return r[0] + ' of 7 active days, ' + r[1] + ' that make you sweat, ' + r[2] + ' for muscles and bones.'; },
        goals: [{ t: 'Three days that make you sweat.', ok: function (s) { return weekOf(s)[1] >= 3; }, w: 'Hard enough that talking gets choppy.' }, { t: 'Three days for muscles and bones.', ok: function (s) { return weekOf(s)[2] >= 3; }, w: 'One activity can count for both.' }, { t: 'Something every day, with at least three different activities.', ok: function (s) { var k = {}; DAYS.forEach(function (_, i) { if (s['d' + i]) k[s['d' + i]] = 1; }); return weekOf(s)[0] === 7 && Object.keys(k).length >= 3; }, w: 'Variety keeps it fun and spreads the load.' }],
        draw: function (x, W, H, s, e, t) { box(x, 0, 0, W, H, '#0b6670'); var w = W / 7.6; DAYS.forEach(function (d, i) { var m = MOVE[s['d' + i]], X = (i + .3 + .15) * w, k = (e['w' + i] || 0); e['w' + i] = k + ((m[1] ? 1 : .06) - k) * (calm ? 1 : .1); k = e['w' + i]; var h = H * .56 * k; box(x, X, H * .82 - H * .56, w * .72, H * .56, '#0f7a86', 10); box(x, X, H * .82 - h, w * .72, h, m[2] ? CORAL : m[3] ? '#8276e6' : GOLD, 10); if (m[3]) shape(x, 'M-16-5h4v-6h7v8h10v-8h7v6h4v10h-4v6h-7v-8h-10v8h-7v-6h-4z', X + w * .36, H * .82 - h + 26, Math.min(1.2, w / 50), CREAM); if (m[2]) shape(x, 'M0-14C8-4 10 0 10 5A10 10 0 0 1-10 5C-10 0-8-4 0-14Z', X + w * .36, H * .82 - 24, Math.min(1.1, w / 50), SKY); word(x, d, X + w * .36, H * .93, Math.min(16, w * .34)); }); },
        take: 'It doesn’t have to be a sport, and it doesn’t have to be all at once. Ten minutes here and there adds up.' },
      { t: 'Feel the alarm', type: 'find', art: 'bodyS', clues: 1, how: 'You’re about to give a speech. Your brain hits the alarm and adrenaline pours out. Tap where you’d feel it.',
        spots: [['brain', 'Brain', 'It decides there’s danger, real or not, and sounds the alarm.', 'This is where the alarm goes off.'], ['eyes', 'Eyes', 'Pupils widen to let in more light.', 'These open wider.'], ['heart', 'Heart', 'It speeds up to send blood to your muscles.', 'This one pounds.'], ['lungs', 'Lungs', 'You breathe faster to bring in more oxygen.', 'These speed up to get more oxygen.'], ['stomach', 'Stomach', 'Digestion pauses. That’s the butterflies.', 'This one gets butterflies.']],
        decoys: [['kidneys', 'Kidneys', 'You wouldn’t feel it there. Look for something you’d notice before a speech.']], take: 'The alarm is there to help you. Slow breathing tells your body the danger has passed. It’s only a problem when it won’t switch off.' },
      { t: 'Pick the help', type: 'sort', how: 'Hard days are normal. What kind of help fits?', bins: ['Everyday tools', 'Talk to someone soon', 'Get help right now'],
        cards: [{ n: 'Nervous before a test', b: 0, w: 'Slow breaths, a walk or a chat with a friend. It passes.' }, { n: 'Sad most days for more than two weeks', b: 1, w: 'A doctor, counsellor or trusted adult can help. Kids Help Phone is free at any hour: 1-800-668-6868.' }, { n: 'Annoyed after a fight with a friend', b: 0, w: 'Give it time, then talk it out.' }, { n: 'Thinking about suicide', b: 2, w: 'Call or text 9-8-8 any time, or 911 if there’s danger right now. You don’t have to be sure to call.' }, { n: 'Skipping meals or school because of worry', b: 1, w: 'When worry starts running your life, it’s time for support.' }, { n: 'A friend says they want to hurt themselves tonight', b: 2, w: 'Stay with them, tell an adult and call 9-8-8 or 911. It’s okay to break a promise to keep someone safe.' }, { n: 'Tired after a late night', b: 0, w: 'An early night and a normal wake-up time should fix it.' }],
        take: 'Asking for help is a skill. In Canada, 9-8-8 is there day and night by call or text.' }
    ]
  };
  function pct(v) { return v + '%'; }
  function key(x, a, b, s) { cir(x, a, b, 7 * s, SKY); cir(x, a, b, 3 * s, '#7d1733'); line(x, [[a + 7 * s, b], [a + 22 * s, b]], SKY, 4 * s); line(x, [[a + 17 * s, b], [a + 17 * s, b + 6 * s]], SKY, 4 * s); }
  function zone(s, z) { if (!s.asked) { s.msg = 'Take a full breath and blow first.'; return; } if (z === s.day) { s.day++; s.asked = false; s.msg = ''; } else s.msg = 'Divide ' + s.val + ' by 400, then check the bands on the meter.'; }
  function seed(s) { var n = Math.round(s.vax / 100 * 144), g = []; for (var i = 0; i < 144; i++) g.push(i < n ? 1 : 0); s.g = mix(g); s.go = 0; s.end = null; }
  function sick(s) { return s.g.filter(function (v) { return v === 2; }).length; }

  /* ---------- One lab with its four parts ---------- */
  var PARTS = store('thrive-parts') || {};
  function name(id) { var h = $('.tile[data-badge="' + id + '"] b'); return h ? h.textContent : id; }
  function openPart(id, i) {
    var root = $('.kit[data-lab="' + id + '"]'), parts = LABS[id], got = PARTS[id] = PARTS[id] || [];
    var p = parts[i], tabs = el('div', 'steps4'), body = el('div', 'kit-in'), L = el('div', 'kit-l'), R = el('div', 'kit-r'), end = el('div', 'kit-end');
    root.textContent = ''; root.dataset.at = i;
    parts.forEach(function (q, k) {
      var b = btn('step', '', function () { openPart(id, k); $('.kit-h', root).focus({ preventScroll: true }); });
      b.append(el('i', '', got[k] ? '✓' : k + 1), el('span', '', q.t)); if (k === i) b.setAttribute('aria-current', 'step'); if (got[k]) b.classList.add('got'); b.setAttribute('aria-label', 'Part ' + (k + 1) + ': ' + q.t + (got[k] ? ', done' : '')); tabs.append(b);
    });
    var h = el('h3', 'kit-h', p.t); h.tabIndex = -1;
    root.append(tabs, h, el('p', 'kit-p', p.how), body, end); body.append(L, R); body.classList.add('is-' + p.type); if (p.big) body.classList.add('bigcard');
    end.setAttribute('aria-live', 'polite');
    KIND[p.type](L, R, p, function () {
      got[i] = 1; store('thrive-parts', PARTS); tabs.children[i].classList.add('got'); $('i', tabs.children[i]).textContent = '✓';
      var left = parts.findIndex(function (_, k) { return !got[k]; }), row = el('div', 'btns');
      end.className = 'kit-end on'; end.textContent = ''; end.append(el('b', '', left < 0 ? 'Lab complete!' : 'Part ' + (i + 1) + ' done.'), el('p', '', p.take), row);
      if (left > -1) row.append(btn('btn', 'Part ' + (left + 1) + ': ' + parts[left].t, function () { openPart(id, left); root.scrollIntoView({ block: 'start' }); $('.kit-h', root).focus({ preventScroll: true }); }));
      else { T.win(id); var v = T.visitFor(id), a = el('a', 'btn', 'Use it on a patient: ' + v.name); a.href = '#visit-' + v.id; row.append(a); }
      row.append(btn('btn ghost', 'Play this part again', function () { openPart(id, i); $('.kit-h', root).focus({ preventScroll: true }); }));
      end.scrollIntoView({ block: 'nearest', behavior: calm ? 'auto' : 'smooth' });
    });
  }

  /* ---------- Quick case quizzes ---------- */
  var SCORE = store('thrive-cases') || {};
  T.art = art; // clinic.js draws with it
  function portrait(k, crop) { var f = art('face' + k), s = $('svg', f); if (s && crop) s.setAttribute('viewBox', '18 -10 64 64'); return f; }
  function source(c, p) { return typeof p === 'number' ? [c.lab, p] : p.indexOf('/') > 0 ? [p.split('/')[0], +p.split('/')[1]] : [p, 0]; }
  function sourceName(s) { return name(s[0]) + (s[1] ? ', part ' + s[1] + ': ' + LABS[s[0]][s[1] - 1].t : ''); }
  function caseTile(c) {
    var a = el('a', 'case'), pic = el('span', 'face'), txt = el('span', 'ctext');
    a.href = '#case-' + c.id; a.dataset.badge = 'case-' + c.id; a.dataset.kind = 'case'; a.dataset.no = 'Not solved yet'; pic.append(portrait(c.face, true));
    txt.append(el('b', '', c.t), el('span', '', c.name + (typeof c.age === 'number' ? ', ' + c.age : ', ages ' + c.age)), el('span', 'st', '')); a.append(pic, txt); return a;
  }
  function stamp() { CASES.forEach(function (c) { var a = $('[data-badge="case-' + c.id + '"]'), s = SCORE[c.id]; if (a && s) a.dataset.yes = 'Solved, ' + s[0] + ' of ' + s[1]; }); T.badges(); }
  $$('[data-cases]').forEach(function (box) {
    var w = box.dataset.cases, seen = [];
    CASES.forEach(function (c) { if (c.wing === w || (c.lab && box.dataset.labs.split(' ').indexOf(c.lab) > -1)) { var k = c.lab || 'mixed', g = seen[k]; if (!g) { g = seen[k] = el('div', 'casegroup'); if (c.lab) g.append(el('h4', '', 'Uses ' + name(c.lab))); var r = el('div', 'cases'); g.append(r); g.row = r; box.append(g); } g.row.append(caseTile(c)); } });
  });
  $$('[data-n-cases]').forEach(function (n) { n.textContent = CASES.length; });
  stamp();

  function openCase(c, room) {
    var at = 0, results = [], card = el('aside', 'chart'), desk = el('div', 'panel pale desk'), facts = el('dl');
    var pic = el('div', 'patient'); pic.append(art('room-' + room.dataset.room)); var slot = $('[data-slot]', pic), who = $('svg', portrait(c.face)); if (slot && who) slot.append.apply(slot, Array.prototype.slice.call(who.childNodes));
    card.append(pic, el('p', 'who', c.name + (typeof c.age === 'number' ? ', ' + c.age : '')), el('h3', '', 'Chart'), facts); facts.hidden = $('h3', card).hidden = true;
    room.textContent = ''; var h = el('h2', '', c.t); h.tabIndex = -1; room.append(h, el('p', 'lede', c.s), card, desk);
    function show() {
      var q = c.q[at], n = q.n || 1, src = source(c, q.p), dots = el('div', 'dots'), opts = el('div', 'answers'), fb = feedback(), picked = [];
      desk.textContent = ''; dots.setAttribute('aria-hidden', 'true');
      c.q.forEach(function (_, i) { dots.append(el('i', results[i] === undefined ? i === at ? 'now' : '' : results[i] ? 'good' : 'miss')); });
      (q.c || []).forEach(function (f) { $('h3', card).hidden = facts.hidden = false; var d = el('div', 'newfact'); d.append(el('dt', '', f[0]), el('dd', '', f[1])); facts.append(d); });
      var qh = el('p', 'q', q.q + (n > 1 && !/which (two|three)/i.test(q.q) ? ' Pick ' + ['', '', 'two', 'three'][n] + '.' : '')); qh.tabIndex = -1;
      desk.append(dots, el('p', 'sr', 'Question ' + (at + 1) + ' of ' + c.q.length)); if (q.s) desk.append(el('p', 'story', q.s)); desk.append(qh, opts, fb);
      function judge(good) {
        results[at] = good; dots.children[at].className = good ? 'good' : 'miss';
        $$('.ans', opts).forEach(function (b) { b.disabled = true; if (+b.dataset.i < n) b.classList.add('good'); else if (picked.indexOf(+b.dataset.i) > -1) b.classList.add('miss'); });
        tell(fb, good, q.w); var a = el('a', '', sourceName(src)); a.href = '#' + src[0] + (src[1] ? '/' + src[1] : ''); var from = el('p', 'src', 'From the lab: '); from.append(a); fb.append(from);
        var nx = btn('btn', at < c.q.length - 1 ? 'Next' : 'See how you did', function () { at++; if (at < c.q.length) { show(); $('.q', desk).focus({ preventScroll: true }); if (desk.getBoundingClientRect().top < 70) desk.scrollIntoView({ block: 'start' }); } else finish(); }); desk.append(nx); nx.focus({ preventScroll: true });
      }
      var check = n > 1 ? btn('btn', 'Check my answer', function () { check.remove(); judge(picked.every(function (i) { return i < n; })); }) : null;
      mix(q.o.map(function (_, i) { return i; })).forEach(function (i) {
        var b = btn('ans', q.o[i], function () {
          if (n === 1) { picked = [i]; judge(i === 0); return; }
          var k = picked.indexOf(i); if (k > -1) picked.splice(k, 1); else if (picked.length < n) picked.push(i); b.setAttribute('aria-pressed', picked.indexOf(i) > -1); check.disabled = picked.length !== n;
        });
        if (n > 1) b.setAttribute('aria-pressed', 'false'); b.dataset.i = i; opts.append(b);
      });
      if (check) { check.disabled = true; opts.append(check); }
    }
    function finish() {
      var ok = results.filter(Boolean).length, best = SCORE[c.id]; if (!best || ok > best[0]) SCORE[c.id] = [ok, c.q.length]; store('thrive-cases', SCORE);
      desk.textContent = ''; var hh = el('p', 'q', ok === c.q.length ? 'Quiz done, with a perfect score.' : 'Quiz done. You got ' + ok + ' of ' + c.q.length + '.'); hh.tabIndex = -1;
      var ul = el('ul', 'report'); c.q.forEach(function (q, i) { var s = source(c, q.p), li = el('li', results[i] ? 'good' : 'miss'), a = el('a', '', sourceName(s)); a.href = '#' + s[0] + (s[1] ? '/' + s[1] : ''); li.append(el('b', '', results[i] ? 'Got it' : 'Review'), a); ul.append(li); });
      var row = el('div', 'btns light'), sib = CASES.filter(function (o) { return room.dataset.room === wingOf(o); }), nx = sib.slice(sib.indexOf(c) + 1).concat(sib).filter(function (o) { return o !== c && !SCORE[o.id]; })[0];
      if (nx) { var a = el('a', 'btn', 'Next quiz: ' + nx.name); a.href = '#case-' + nx.id; row.append(a); } else { a = el('a', 'btn', 'Back to this category'); a.href = '#wing-' + room.dataset.room; row.append(a); }
      row.append(btn('btn ghost', 'Try this quiz again', function () { openCase(c, room); }));
      desk.append(hh, el('p', '', c.end), el('h4', '', 'What you used'), ul, row); T.win('case-' + c.id); stamp(); hh.focus({ preventScroll: true }); desk.scrollIntoView({ block: 'nearest' });
    }
    show();
  }
  function wingOf(c) { return c.wing || $$('[data-cases]').filter(function (b) { return b.dataset.labs.split(' ').indexOf(c.lab) > -1; })[0].dataset.cases; }

  /* ---------- Moving around: the address says which category, lab, part or case is open ---------- */
  var slides = $$('.lab'), menu = document.getElementById('labs'), first = true;
  function route() {
    var parts = location.hash.slice(1).split('/'), id = parts[0], c = id.indexOf('case-') === 0 && CASES.filter(function (o) { return 'case-' + o.id === id; })[0];
    var visit = id.indexOf('visit-') === 0, now = slides.filter(function (l) { return l.id === (c ? 'wing-' + wingOf(c) : visit ? 'clinic' : id); })[0];
    function swap() {
      slides.forEach(function (l) { l.classList.toggle('open', l === now); }); menu.hidden = !!now;
      $$('.case-room').forEach(function (r) { r.textContent = ''; });
      if (now && now.classList.contains('wing')) { now.classList.toggle('on-case', !!c); var up = $('.labbar a', now); up.textContent = c ? 'Back to this category' : 'All categories'; up.hash = c ? now.id : 'labs'; if (c) openCase(c, $('.case-room', now)); }
      $$('.kit').forEach(function (k) { if (!now || k.dataset.lab !== id) { k.textContent = ''; delete k.dataset.at; } });
      if (LABS[id]) { var g = PARTS[id] || [], n = +parts[1] ? clamp(+parts[1], 1, 4) - 1 : Math.max(0, LABS[id].findIndex(function (_, i) { return !g[i]; })); openPart(id, n); }
      if (now && now.id === 'clinic') T.visit(now, id, parts[1] - 1); else { $('.visit-room').textContent = ''; T.visitTiles(); }
      scrollTo({ top: 0, behavior: 'instant' });
    }
    if (document.startViewTransition && !calm && !first) { var vt = document.startViewTransition(swap); vt.ready.catch(function () {}); vt.finished.then(land, land); } else { swap(); if (!first) land(); }
    function land() { if (first) return; var h = $(c ? '.case-room h2' : now && now.classList.contains('on-visit') ? '.visit-room h2' : 'h1, h2', now || menu); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); } }
    first = false;
  }
  addEventListener('hashchange', route);
  route();
})();
