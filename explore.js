/* Thrive: the camera for the body explorer.
   There is one world with three drawings at very different sizes: the body, an organ and a close-up
   inside that organ. The camera is a scale (screen pixels per body unit) plus one body point pinned
   to one screen point. Flying changes the scale at a steady rate, the way Google Earth does. */
(function () {
  'use strict';
  var world = document.querySelector('.bodymap'), A = window.ThriveBody;
  if (!world || !A) return;
  var root = document.documentElement, calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function $(s, el) { return (el || world).querySelector(s); }
  function $$(s, el) { return Array.prototype.slice.call((el || world).querySelectorAll(s)); }
  function el(tag, cls, into) { var n = document.createElement(tag); n.className = cls; into.append(n); return n; }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function ramp(a, b, v) { v = clamp((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); }
  function lerp(a, b, t) { return a + (b - a) * t; }

  var view = $('.w-view'), pins = $('.w-pins'), home = $('.w-home'), bar = $('.w-bar'), alt = $('.w-alt'), panel = $('.w-panel'), status = $('[role=status]');
  var LB = el('div', 'w-layer', view), LA = el('div', 'w-around', view), LO = el('div', 'w-layer', view), LM = el('div', 'w-layer w-micro', view), mute = el('div', 'w-mute', view), fx = el('canvas', 'w-fx', view), g = fx.getContext('2d');
  LB.innerHTML = A.body();
  var lines = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); lines.setAttribute('class', 'w-lines'); lines.setAttribute('aria-hidden', 'true'); home.prepend(lines);
  var goes = $$('.w-go'), habits = $$('.w-habit');

  var W, H, wide, named, dpr, // wide: information sits beside the drawing. named: room for names around the body
     place = null, depth = 0, sick = false, cam, flying = false, next = null, builtO, builtM;

  /* ---------- where the camera rests ---------- */
  function spot(k, deep) { // a body point: the middle of an organ, or its way in
    var o = A.organs[k];
    return deep ? [o.x + (o.dive[0] - 200) * o.k, o.y + (o.dive[1] - 200) * o.k] : [o.x, o.y];
  }
  function free() { // the part of the screen the information doesn't cover
    if (wide) { var pw = Math.min(420, W * .38) + 20; return { x: (W - pw) / 2, y: H / 2 + 26, w: W - pw - 40, h: H - 150 }; }
    return { x: W / 2, y: 62 + (H * .54 - 62) / 2, w: W - 24, h: H * .54 - 100 };
  }
  var tall = { top: 0, bottom: 0 };
  function rest(k, d) {
    if (!d && wide && !named) return { s: H / 968, f: [800, 512], p: [W * .77, H / 2] };
    if (!d) return wide ? { s: H / 968, f: [800, 512], p: [Math.max(W * .62, 660), H / 2] } : { s: (H - tall.top - tall.bottom) / 950, f: [800, 505], p: [W / 2, tall.top + (H - tall.top - tall.bottom) / 2] };
    var o = A.organs[k], r = free();
    if (d === 1) return { s: Math.min(r.w, r.h) / 410 / o.k, f: spot(k), p: [r.x, r.y] };
    return { s: (wide ? H / 1000 : H * .54 / 800) * 500 / o.dive[2] / o.k, f: spot(k, 1), p: [r.x, r.y] };
  }
  function screen(c, pt) { return [c.p[0] + (pt[0] - c.f[0]) * c.s, c.p[1] + (pt[1] - c.f[1]) * c.s]; }
  function level(s) { // 0 body, 1 organ, 2 deep; fractions while flying
    if (!place) return 0;
    var a = Math.log(rest(place, 0).s), b = Math.log(rest(place, 1).s), c = Math.log(rest(place, 2).s), l = Math.log(s);
    return clamp(l < b ? (l - a) / (b - a) : 1 + (l - b) / (c - b), 0, 2);
  }

  /* ---------- drawing one frame ---------- */
  function put(layer, x, y, scale, alpha) {
    layer.style.display = alpha > .002 ? '' : 'none';
    layer.style.opacity = alpha;
    layer.style.transform = 'translate(' + x.toFixed(2) + 'px,' + y.toFixed(2) + 'px) scale(' + scale + ')';
  }
  var base = {};
  function draw(c) {
    cam = c;
    var d = level(c.s), o0 = screen(c, [0, 0]);
    put(LB, o0[0], o0[1], c.s / base.b, d > .985 ? 0 : 1);
    if (!place) { put(LO, 0, 0, 1, 0); put(LM, 0, 0, 1, 0); LA.style.display = 'none'; return; }
    var o = A.organs[place], a = screen(c, [o.x - 200 * o.k, o.y - 200 * o.k]);
    put(LO, a[0], a[1], c.s * o.k / base.o, d > 1.985 ? 0 : ramp(.12, .34, d));
    cut.style.opacity = ramp(.72, .98, d); outer.style.opacity = d > .98 && o.cut ? 0 : 1;
    LA.style.display = d > .45 && d < 1.985 ? '' : 'none';
    LA.style.opacity = ramp(.45, .85, d); LA.style.transform = 'scale(' + (1 + Math.max(0, d - .4) * .35).toFixed(4) + ')';
    var u = o.dive[2] / 500 * o.k, v = spot(place, 1), m = screen(c, [v[0] - 500 * u, v[1] - 500 * u]);
    put(LM, m[0], m[1], c.s * u / base.m, d > 1.03 && builtM === place ? ramp(1.05, 1.22, d) : 0);
    LM.style.clipPath = d > 1.985 ? '' : 'circle(' + (500 + 2300 * ramp(1.6, 1.97, d)) * base.m + 'px at 50% 50%)';
  }
  var cut, outer;
  function buildOrgan(k) {
    if (builtO !== k) { LO.innerHTML = A.organ(k); LA.innerHTML = A.around(A.organs[k].hue); cut = $('.ex-cut', LO); outer = $('.ex-outer', LO); builtO = k; }
  }
  function buildMicro(k) { if (builtM !== k) { LM.innerHTML = A.micro(k); builtM = k; } }
  function size() {
    var top = document.querySelector('.top'), open = document.getElementById('nav').classList.contains('open');
    if (!open) root.style.setProperty('--hh', top.offsetHeight + 'px');
    W = world.clientWidth; H = world.clientHeight; wide = W > H * 1.2 && W >= 560; named = wide && W >= 1100 && W > H * 1.3;
    world.classList.toggle('w-wide', wide); world.classList.toggle('w-tall', !wide); world.classList.toggle('w-names', named); world.classList.toggle('w-row', wide && !named);
    dpr = Math.min(devicePixelRatio || 1, 1.5); fx.width = W * dpr; fx.height = H * dpr;
    tall.top = wide ? 0 : $('.w-title').offsetHeight + 24; tall.bottom = wide ? 0 : $('.w-foot').offsetHeight + 22;
    // Each drawing is laid out at the size it has when the camera rests on it, so it lands sharp
    base.b = rest(null, 0).s; LB.style.width = 1600 * base.b + 'px'; LB.style.height = 1000 * base.b + 'px';
    if (place) {
      base.o = rest(place, 1).s * A.organs[place].k; LO.style.width = LO.style.height = 400 * base.o + 'px';
      base.m = rest(place, 2).s * A.organs[place].k * A.organs[place].dive[2] / 500; LM.style.width = LM.style.height = 1000 * base.m + 'px';
    }
  }

  /* ---------- names around the body ---------- */
  var side = { l: ['brain', 'lungs', 'liver', 'kidneys', 'large-intestine'], r: ['heart', 'stomach', 'pancreas', 'skin', 'small-intestine'] };
  var touch = { lungs: [726, 440], kidneys: [716, 632], 'large-intestine': [738, 716], pancreas: [852, 610], heart: [832, 452], 'small-intestine': [832, 722], liver: [730, 562], stomach: [880, 540], brain: [762, 112], skin: [1048, 612] };
  function names() {
    var c = rest(null, 0); lines.innerHTML = '';
    ['l', 'r'].forEach(function (sd) {
      side[sd].forEach(function (k, i) {
        var b = goes.filter(function (x) { return x.dataset.go === k; })[0], pt = screen(c, touch[k]), li = b.parentNode, d = '';
        if (named) {
          var y = H * (.13 + i * .185), x = c.p[0] + (sd === 'l' ? -1 : 1) * (315 * c.s + 16), w = li.offsetWidth;
          li.style.transform = 'translate(' + (sd === 'l' ? x - w : x) + 'px,' + (y - 23) + 'px)';
          d = 'M' + x + ' ' + y + 'H' + (x + (sd === 'l' ? 26 : -26)) + 'L' + pt[0] + ' ' + pt[1];
        } else li.style.transform = '';
        lines.insertAdjacentHTML('beforeend', '<g data-k="' + k + '"><path d="' + d + '"/><circle cx="' + pt[0] + '" cy="' + pt[1] + '" r="' + (named ? 6 : 5) + '"/></g>');
      });
    });
  }
  function light(k) { $$('[data-k]', lines).forEach(function (n) { n.classList.toggle('on', n.dataset.k === k); }); $$('.ex-organ', LB).forEach(function (n) { n.classList.toggle('on', n.dataset.go === k); }); goes.forEach(function (n) { n.classList.toggle('on', n.dataset.go === k); }); }

  /* ---------- following a habit through the body ---------- */
  var habit = null, seen = [], done = false; // the habit being followed, the stops visited, and whether the tour is over
  function stops(h) { return document.getElementById('habit-' + h).dataset.stops.split(' '); }
  function glow(list, cls) { goes.concat($$('[data-k]', lines), $$('.ex-organ', LB)).forEach(function (n) { n.classList.toggle(cls, list.indexOf(n.dataset.go || n.dataset.k) > -1); }); }
  function card() { // the start view: all the habits, or the one that was picked
    world.classList.toggle('w-picked', !!habit); world.classList.toggle('w-done', done);
    habits.forEach(function (a) { a.classList.toggle('here', a.id === 'habit-' + habit); });
    glow([], 'on'); glow(habit ? stops(habit) : [], 'hit');
  }
  function pick(h, quiet) {
    var last = habit; habit = h; seen = []; done = false; card();
    if (depth) { tour(); return; }
    resized();
    if (!quiet) { remember(); var f = h ? $('.w-habit.here .h-in h2') : last && $('.w-habits [data-habit=' + last + ']'); if (f) f.focus({ preventScroll: true }); }
  }
  function tour() { // the information beside an organ, told through the habit
    var p = $('.place.here'); if (!p) return;
    if (habit && stops(habit).indexOf(place) < 0) { habit = null; seen = []; done = false; card(); }
    p.classList.toggle('touring', !!habit);
    $$('.w-why', p).forEach(function (w) { w.classList.toggle('here', w.dataset.for === habit); });
    var all = habit ? stops(habit) : [], left;
    if (habit && seen.indexOf(place) < 0) seen.push(place);
    left = all.filter(function (k) { return seen.indexOf(k) < 0; })[0];
    if (habit) { var name = $('#habit-' + habit + ' h2').textContent; $('.w-why.here .w-stop', p).textContent = all.length > 1 ? name + ', stop ' + seen.length + ' of ' + all.length : name; }
    $$('.w-next', p).forEach(function (b) {
      if (!b.dataset.was) { b.dataset.was = b.textContent; b.dataset.plain = b.dataset.to; }
      b.dataset.to = !habit ? b.dataset.plain : left || 'finish';
      b.textContent = !habit ? b.dataset.was : left ? 'Next stop: ' + $('.w-go[data-go=' + left + ']').textContent.toLowerCase() : 'See what helps';
    });
  }

  /* ---------- labels on the drawings ---------- */
  function label() {
    pins.innerHTML = '';
    if (!depth) return;
    var o = A.organs[place], c = rest(place, depth), u = o.dive[2] / 500 * o.k, v = spot(place, 1), r = free(), xmax = wide ? W - Math.min(420, W * .38) - 34 : W - 8, taken = [];
    var list = depth === 1 ? o.pins : o.mpins.map(function (p) { return [p[0], p[1], 't', p[3], p[2]]; });
    list.forEach(function (p, i) {
      var at = depth === 1 ? screen(c, [o.x + (p[0] - 200) * o.k, o.y + (p[1] - 200) * o.k]) : screen(c, [v[0] + (p[0] - 500) * u, v[1] + (p[1] - 500) * u]);
      var n = el('div', 'pin', pins); n.style.setProperty('--i', i); n.dataset.on = p[4] || '';
      n.innerHTML = '<u></u><i></i><span></span>'; var t = $('span', n), ln = $('u', n); t.textContent = p[3];
      at[0] = clamp(at[0], 12, xmax - 12);
      var w = t.offsetWidth, h = t.offsetHeight, gap = wide ? 26 : 14, x = at[0] - w / 2, y = at[1] - h / 2;
      if (p[2] === 'l') x = at[0] - w - gap; else if (p[2] === 'r') x = at[0] + gap; else y = p[2] === 't' ? at[1] - h - gap : at[1] + gap;
      x = clamp(x, 8, xmax - w); y = clamp(y, wide ? 76 : 62, (wide ? H - 70 : H * .54 - 52) - h);
      // keep labels off each other
      taken.forEach(function (q) { if (q.k === n.dataset.on && x < q.x + q.w + 6 && x + w + 6 > q.x && y < q.y + q.h + 6 && y + h + 6 > q.y) y = q.y + q.h / 2 > y + h / 2 ? q.y - h - 8 : q.y + q.h + 8; });
      taken.push({ x: x, y: y, w: w, h: h, k: n.dataset.on });
      n.style.transform = 'translate(' + at[0] + 'px,' + at[1] + 'px)'; t.style.left = x - at[0] + 'px'; t.style.top = y - at[1] + 'px';
      var tx = clamp(at[0], x + 8, x + w - 8) - at[0], ty = clamp(at[1], y + 8, y + h - 8) - at[1], len = Math.hypot(tx, ty);
      ln.style.cssText = 'width:' + len + 'px;height:3px;top:-1.5px;transform-origin:0 50%;transform:rotate(' + Math.atan2(ty, tx) + 'rad)';
    });
    if (depth === 1) {
      var q = screen(c, spot(place, 1)), b = el('div', 'pin', pins); b.style.transform = 'translate(' + q[0] + 'px,' + q[1] + 'px)'; b.style.setProperty('--i', list.length);
      b.innerHTML = '<button type="button" aria-label="' + $('.here .w-dive').textContent + '"><b>Go inside</b></button>'; $('button', b).addEventListener('click', function () { go(place, 2); });
    }
    state();
  }
  function state() {
    LM.classList.toggle('sick', sick); mute.classList.toggle('on', sick && depth === 2 && !flying);
    $$('.pin', pins).forEach(function (n) { n.classList.toggle('off', !!n.dataset.on && n.dataset.on !== 'b' && n.dataset.on !== (sick ? 'ill' : 'ok')); });
    var p = $('.place.here'); if (!p) return;
    p.classList.toggle('sick', sick); $$('[data-state]', p).forEach(function (b) { b.setAttribute('aria-pressed', (b.dataset.state === 'ill') === sick); });
  }

  /* ---------- how wide the view is, in real life ---------- */
  function real(m) { return m >= 1 ? m.toFixed(1) + ' m' : m >= .01 ? Math.round(m * 100) + ' cm' : m >= .001 ? (m * 1000).toFixed(m < .0095 && m > .00105 ? 1 : 0).replace('.0', '') + ' mm' : (m * 1000).toFixed(m < .0001 ? 2 : 1) + ' mm'; }
  function gauge(d) {
    var p = place && document.getElementById(place), a = [1.7, p ? +p.dataset.size : 1, p ? +p.dataset.deep : 1], i = d >= 1 ? 1 : 0, m = Math.exp(lerp(Math.log(a[i]), Math.log(a[i + 1]), d - i));
    alt.firstChild.textContent = 'This view is about ' + real(m) + ' wide';
  }

  /* ---------- rushing past: wind outside, tissue and blood cells inside ---------- */
  var bits = [], walls = [], cellPic = null;
  (function () {
    for (var i = 0; i < 260; i++) bits.push({ a: Math.random() * 6.283, r: .12 + Math.random() * .9, z: Math.random(), w: .5 + Math.random(), cell: i % 8 === 0, spin: Math.random() * 6 });
    for (i = 0; i < 7; i++) { var w = []; for (var j = 0; j < 14; j++) w.push(.86 + Math.random() * .28); walls.push(w); }
    var im = new Image(); im.onload = function () { cellPic = im; };
    im.src = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="192" height="144" viewBox="-50 -38 100 76">' + A.rbc(1) + '</svg>');
  })();
  function ring(x, y, r, w, c, a) {
    var n = w.length, i, p = w.map(function (k, i) { var t = i / n * 6.283; return [x + Math.cos(t) * r * k, y + Math.sin(t) * r * k]; });
    var f = g.createRadialGradient(x, y, r * .85, x, y, r * 2.1); f.addColorStop(0, c); f.addColorStop(.45, c); f.addColorStop(1, c + '00');
    g.globalAlpha = a; g.fillStyle = f; g.beginPath(); g.arc(x, y, r * 2.1, 0, 7);
    g.moveTo((p[n - 1][0] + p[0][0]) / 2, (p[n - 1][1] + p[0][1]) / 2);
    for (i = 0; i < n; i++) { var q = p[(i + 1) % n]; g.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + q[0]) / 2, (p[i][1] + q[1]) / 2); }
    g.closePath(); g.fill('evenodd');
  }
  function rush(c, d, rate, dt) { // rate: how fast the scale is growing right now (negative when leaving)
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);
    var v = Math.abs(rate) * (d < 1 ? 2.3 : 1), dir = rate < 0 ? -1 : 1, far = Math.hypot(W, H) * .6, x = c.p[0], y = c.p[1], hue = A.organs[place].hue;
    if (v < .05) return;
    // on the way into tissue you pass through layers of it
    if (d > 1.02 && d < 1.98) {
      var l = Math.log(c.s), l1 = Math.log(rest(place, 1).s), l2 = Math.log(rest(place, 2).s);
      for (var i = walls.length - 1; i >= 0; i--) {
        var r = 26 * Math.exp((l - lerp(l1, l2, .1 + i * .085)) * 1.25);
        if (r > 12 && r < far * 1.5) ring(x, y, r, walls[i], [hue[1], hue[0], '#ffb3a8', hue[2]][i % 4], Math.min(1, (r - 12) / 60) * clamp(1.5 - r / far, 0, .9));
      }
    }
    g.lineCap = 'round';
    bits.forEach(function (b) {
      b.z -= dir * v * dt * .26 * b.w;
      if (b.z < .035) { b.z = 1; b.a = Math.random() * 6.283; } else if (b.z > 1) { b.z = .04; b.a = Math.random() * 6.283; }
      var k = far * .16 * b.r / b.z, k2 = far * .16 * b.r / Math.min(1.3, b.z + v * .022 * b.w), co = Math.cos(b.a), si = Math.sin(b.a), al = Math.min(1, v * .3) * Math.min(1, (1 - b.z) * 2.2);
      if (k > far * 1.6) return;
      if (b.cell && d > .5) {
        if (!cellPic) return;
        var w = Math.min(260, 9 / b.z * b.w + 4); g.globalAlpha = al * clamp((d - .5) * 4, 0, 1);
        g.save(); g.translate(x + co * k, y + si * k); g.rotate(b.a); g.drawImage(cellPic, -w * (.5 + v * .06), -w * .37, w * (1 + v * .12), w * .74); g.restore();
      } else {
        g.globalAlpha = al * (d > 1 ? .4 : .8); g.strokeStyle = d > .75 ? '#ffd0c8' : b.w > 1 ? '#ffffff' : '#a9ecff'; g.lineWidth = Math.min(9, .7 * b.w / b.z * .5 + .6);
        g.beginPath(); g.moveTo(x + co * k2, y + si * k2); g.lineTo(x + co * k, y + si * k); g.stroke();
      }
    });
    g.globalAlpha = 1;
  }

  /* ---------- flying ---------- */
  function ease(t) { return t < .5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2; }
  function fly(to, ms, done) { // to: a resting camera whose pinned point is the same as the target's
    var t0, last, from = { s: cam.s, p: screen(cam, to.f) }, a = Math.log(from.s), b = Math.log(to.s), prev = 0;
    requestAnimationFrame(function step(now) {
      if (t0 === undefined) { t0 = last = now; }
      var dt = Math.min(.05, (now - last) / 1000), t = Math.min(1, (now - t0) / ms), e = ease(t), rate = t < 1 && dt ? (e - prev) * (b - a) / dt : 0;
      last = now; prev = e;
      var sh = Math.abs(rate) * .5, c = { s: Math.exp(lerp(a, b, e)), f: to.f, p: [lerp(from.p[0], to.p[0], e) + Math.sin(now / 31) * sh, lerp(from.p[1], to.p[1], e) + Math.cos(now / 23) * sh] };
      if (t === 1) c = to;
      draw(c); var d = level(c.s); gauge(d); rush(c, d, rate, dt);
      if (t < 1) requestAnimationFrame(step); else done();
    });
  }
  function pinned(c, pt) { return { s: c.s, f: pt, p: screen(c, pt) }; }

  function hide() { panel.classList.add('away'); pins.classList.remove('show'); mute.classList.remove('on'); home.classList.add('gone'); light(null); }
  function dive(on) {
    if (on === root.classList.contains('diving')) return;
    if (on) scrollTo({ top: world.getBoundingClientRect().top + scrollY - document.querySelector('.top').offsetHeight, behavior: 'instant' });
    root.style.setProperty('--sb', on ? innerWidth - root.clientWidth + 'px' : '0px'); // keep the header still when the scrollbar goes
    root.classList.toggle('diving', on); size();
  }
  function marks() { $$('[data-d]', bar).forEach(function (b) { if (+b.dataset.d === depth) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); }); bar.hidden = alt.hidden = !depth; }
  function land(quiet) {
    flying = false; world.classList.remove('flying'); view.classList.remove('busy'); g.clearRect(0, 0, fx.width, fx.height);
    if (!depth) { place = null; pins.innerHTML = ''; card(); dive(false); size(); draw(rest(null, 0)); names(); home.classList.remove('gone'); }
    $$('.place').forEach(function (p) { p.classList.toggle('here', p.id === place); p.classList.toggle('deep', depth === 2); });
    marks(); tour();
    if (depth) { gauge(depth); label(); panel.scrollTop = 0; panel.classList.remove('away'); requestAnimationFrame(function () { if (!flying) pins.classList.add('show'); }); var here = $('.here ' + (depth === 2 ? '.d2' : '.d1') + ' h2'); here.focus({ preventScroll: true }); status.textContent = here.textContent; if (depth === 1) setTimeout(function () { if (place && !flying) buildMicro(place); }, 350); }
    if (next) { var n = next; next = null; go(n[0], n[1], true); } else if (!quiet) remember();
  }
  var fromHistory = false, was = null;
  function remember() {
    var h = depth ? '#' + place + (depth === 2 ? '-inside' : '') : habit ? '#habit-' + habit : '';
    if (!fromHistory && location.hash !== h) try { history.pushState(null, '', h || location.pathname + location.search); } catch (e) { /* some previews don't allow it */ }
    fromHistory = false;
  }
  function go(k, d, follow) {
    if (flying) { next = [k, d]; return; }
    if (!d) k = place;
    if (k === place && d === depth || !k) return;
    if (!place) was = k;
    // another organ: fly back out over the whole body first, then down again
    if (place && k !== place) { next = [k, d]; d = 0; k = place; was = next[0]; }
    var fast = !!next, fromDepth = depth;
    sick = false; flying = true;
    dive(true); hide(); place = k; depth = d; size(); buildOrgan(k); if (d === 2 || fromDepth === 2) buildMicro(k); state();
    draw(rest(k, fromDepth)); bar.hidden = alt.hidden = false; marks();
    world.classList.add('flying'); view.classList.add('busy'); bar.hidden = alt.hidden = false;
    if (calm) { draw(rest(k, d)); landed(); return; }
    var steep = Math.max(d, fromDepth) === 2, to = pinned(rest(k, d), spot(k, steep)), hop = Math.abs(d - fromDepth);
    fly(to, d > fromDepth ? 2500 + 500 * hop : fast ? 1500 + 400 * hop : 1900 + 400 * hop, landed);
    function landed() {
      if (!depth && next) { // passing over the body: straight on to the next organ
        var n = next; next = null; flying = false; place = null; draw(rest(null, 0)); depth = 0; go(n[0], n[1], true); return;
      }
      land(); if (!depth && habit) $('.w-habit.here ' + (done ? '.h-out' : '.h-in') + ' h2').focus({ preventScroll: true });
      else if (!depth && was) { var b = goes.filter(function (x) { return x.dataset.go === was; })[0]; if (b) b.focus({ preventScroll: true }); }
    }
  }

  /* ---------- input ---------- */
  goes.forEach(function (b) {
    b.addEventListener('click', function () { go(b.dataset.go, 1); });
    ['pointerenter', 'focus'].forEach(function (e) { b.addEventListener(e, function () { if (!flying) light(b.dataset.go); }); });
    ['pointerleave', 'blur'].forEach(function (e) { b.addEventListener(e, function () { light(null); }); });
  });
  $$('.ex-organ', LB).forEach(function (o) {
    o.addEventListener('click', function () { if (!flying && !depth) go(o.dataset.go, 1); });
    o.addEventListener('pointerenter', function () { if (!flying && !depth) light(o.dataset.go); });
    o.addEventListener('pointerleave', function () { light(null); });
  });
  $$('.w-habits button').forEach(function (b) {
    b.addEventListener('click', function () { if (!flying) pick(b.dataset.habit); });
    ['pointerenter', 'focus'].forEach(function (e) { b.addEventListener(e, function () { if (!flying && !habit) glow(stops(b.dataset.habit), 'on'); }); });
    ['pointerleave', 'blur'].forEach(function (e) { b.addEventListener(e, function () { glow([], 'on'); }); });
  });
  habits.forEach(function (a) { a.addEventListener('click', function (e) {
    if (e.target.closest('.w-start')) go(stops(habit)[0], 1); else if (e.target.closest('.w-back')) pick(null);
  }); });
  $$('.w-by button').forEach(function (b) { b.addEventListener('click', function () {
    var parts = b.dataset.by === 'part'; world.classList.toggle('w-parts', parts);
    $$('.w-by button').forEach(function (o) { o.setAttribute('aria-pressed', o === b); }); resized();
  }); });
  $('.w-out').addEventListener('click', function () { if (depth) go(place, depth - 1); });
  $$('[data-d]', bar).forEach(function (b) { b.addEventListener('click', function () { go(place, +b.dataset.d); }); });
  panel.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.classList.contains('w-dive')) go(place, 2);
    else if (b.dataset.habit) { pick(b.dataset.habit); panel.scrollTop = 0; $('.here .d1 h2').focus({ preventScroll: true }); }
    else if (b.dataset.to === 'finish') { done = true; go(place, 0); }
    else if (b.dataset.to) go(b.dataset.to, 1);
    else if (b.dataset.state || b.classList.contains('w-ill')) { sick = b.dataset.state !== 'ok'; state(); panel.scrollTop = 0; if (b.classList.contains('w-ill')) $('.here [data-state=ill]').focus({ preventScroll: true }); }
  });
  addEventListener('keydown', function (e) { if (e.key !== 'Escape' || document.getElementById('nav').classList.contains('open')) return; if (depth) go(place, depth - 1); else if (habit && !flying) pick(null); });

  // Links such as disease-info.html#heart fly straight there. Older names still work
  var old = { diabetes: 'pancreas', gut: 'small-intestine', cells: 'skin' };
  function fromHash() {
    var h = location.hash.slice(1), deep = /-inside$/.test(h), k = h.replace(/-inside$/, ''); k = old[k] || k;
    var hb = h.indexOf('habit-') === 0 && document.getElementById(h) ? h.slice(6) : null;
    fromHistory = true;
    if (A.organs[k]) { if (k === place && depth === (deep ? 2 : 1) && !flying) fromHistory = false; else go(k, deep ? 2 : 1); }
    else if (depth || flying) { if (hb !== habit) { habit = hb; seen = []; } done = false; go(place, 0); }
    else { if (hb !== habit) pick(hb, true); fromHistory = false; }
  }
  addEventListener('popstate', fromHash);
  var timer;
  function resized() { if (flying) { clearTimeout(timer); timer = setTimeout(resized, 200); return; } size(); draw(rest(place, depth)); if (depth) { label(); pins.classList.add('show'); } else names(); }
  addEventListener('resize', resized);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (!flying) resized(); });

  panel.classList.add('away'); size(); draw(rest(null, 0)); names(); 
  if (/^#habit-/.test(location.hash)) fromHash();
  if (A.organs[old[location.hash.slice(1)] || location.hash.slice(1).replace(/-inside$/, '')]) setTimeout(fromHash, 700);
})();
