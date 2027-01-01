/* Thrive: movement that answers the reader, and tools that help them stay focused. On every page, after index.js.
   Guide: a dot per section and a Next button. Focus: dims all but the part being read. Still: stops the looping backgrounds. */
(function () {
  'use strict';
  var root = document.documentElement, top = document.querySelector('.top'), nav = document.getElementById('nav'), main = document.getElementById('main');
  var reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };
  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; }
  function still() { return reduced || root.classList.contains('calm'); }
  function keep(k, on) { try { if (on) localStorage.setItem(k, '1'); else localStorage.removeItem(k); } catch (e) { /* private window */ } }
  function kept(k) { try { return localStorage.getItem(k) === '1'; } catch (e) { return false; } }

  /* ---------- Focus menu in the header ---------- */
  var box = el('div', 'ease'), open = el('button', 'ease-b', 'Focus'), pop = el('div', 'ease-p');
  open.type = 'button'; open.setAttribute('aria-expanded', 'false'); open.setAttribute('aria-controls', 'ease'); pop.id = 'ease'; pop.hidden = true;
  function toggle(title, about, on, change) {
    var l = el('label'), i = el('input'), t = el('span'), s = el('small', '', about);
    i.type = 'checkbox'; i.setAttribute('role', 'switch'); i.checked = on;
    t.append(el('b', '', title), s); l.append(t, i);
    i.addEventListener('change', function () { change(i.checked); });
    pop.append(l);
  }
  function shut() { pop.hidden = true; open.setAttribute('aria-expanded', 'false'); }
  open.addEventListener('click', function () { pop.hidden = !pop.hidden; open.setAttribute('aria-expanded', !pop.hidden); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !pop.hidden) { shut(); open.focus(); } });
  document.addEventListener('pointerdown', function (e) { if (!box.contains(e.target)) shut(); });
  box.addEventListener('focusout', function (e) { if (e.relatedTarget && !box.contains(e.relatedTarget)) shut(); });

  var shadeA = el('div', 'shade a'), shadeB = el('div', 'shade b');
  shadeA.setAttribute('aria-hidden', 'true'); shadeB.setAttribute('aria-hidden', 'true');
  document.body.append(shadeA, shadeB);
  function focusMode(on) { root.classList.toggle('focusing', on); open.classList.toggle('on', on); keep('thrive-focus', on); tick(); }
  toggle('Focus mode', 'Dims everything except the part you’re reading.', kept('thrive-focus'), focusMode);
  if (!reduced) toggle('Still backgrounds', 'Stops the moving scenery. Things you tap still move.', kept('thrive-calm'), function (on) { root.classList.toggle('calm', on); keep('thrive-calm', on); });
  box.append(open, pop);

  /* ---------- white mode: colours are in white.css, and a line in each page's <head> turns it on before the first paint ---------- */
  var sun = el('button', 'sun'), theme = document.querySelector('meta[name=theme-color]'), dark = theme && theme.content;
  sun.type = 'button'; sun.title = 'White mode'; sun.setAttribute('aria-label', 'White mode');
  sun.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><g class="rays"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5V4M12 20V21.500M2.500 12H4M20 12H21.500M5.300 5.300L6.300 6.300M17.700 17.700L18.700 18.700M18.700 5.300L17.700 6.300M6.300 17.700L5.300 18.700"/></g><path class="moon" d="M20 14.200A8.500 8.500 0 0 1 9.800 4A8.500 8.500 0 1 0 20 14.200Z"/></svg>';
  function white(on) {
    root.classList.toggle('white', on); sun.setAttribute('aria-pressed', on);
    if (theme) theme.content = on ? '#ffffff' : dark;
  }
  sun.addEventListener('click', function () {
    var on = !root.classList.contains('white'); keep('thrive-white', on);
    if (document.startViewTransition && !still()) document.startViewTransition(function () { white(on); }); else white(on);
  });
  // other open tabs, and pages the Back button brings back, follow along
  addEventListener('storage', function (e) { if (e.key === 'thrive-white') white(e.newValue === '1'); });
  addEventListener('pageshow', function (e) { if (e.persisted) white(kept('thrive-white')); });
  white(root.classList.contains('white'));
  document.getElementById('menuBtn').before(sun, box);

  /* ---------- section guide ---------- */
  var paper = document.querySelector('.paper'), stops = [], guide, next, ring, count, dots = [], at = -1, left;
  function name(s) {
    var h = s.querySelector('h1, h2'), t = h ? h.textContent.trim() : '';
    var big = /^[a-z]/.test(t) && s.querySelector('.big'), n = big && big.querySelector('[data-count]');
    if (big) t = (big.dataset.count ? big.textContent : n ? big.textContent.replace(n.textContent, n.dataset.count) : big.textContent).trim() + ' ' + t;
    return t;
  }
  // The Experiment Zone and the body explorer have their own way of moving around
  if (!document.querySelector('.lab, .bodymap')) {
    $$('.slide', main).forEach(function (s) {
      if (paper && s.contains(paper)) $$('h2', paper).forEach(function (h) { stops.push({ n: h, t: h.textContent.trim(), gap: 28 }); });
      else if (s.offsetParent !== null && s.querySelector('h1, h2')) stops.push({ n: s, t: name(s), gap: 0 });
    });
  }
  function yOf(i) { return i === 0 ? 0 : Math.max(0, stops[i].n.getBoundingClientRect().top + scrollY - top.offsetHeight - stops[i].gap); }
  function go(i) {
    scrollTo({ top: yOf(i), behavior: reduced ? 'auto' : 'smooth' });
    var h = i && (stops[i].n.matches('h2') ? stops[i].n : stops[i].n.querySelector('h1, h2'));
    if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); }
  }
  if (stops.length > 2) {
    guide = el('nav', 'guide'); guide.setAttribute('aria-label', 'Sections of this page');
    var list = el('ol');
    stops.forEach(function (s, i) {
      var li = el('li'), b = el('button'); b.type = 'button';
      b.append(el('i'), el('span', '', s.t));
      b.addEventListener('click', function () { go(i); });
      li.append(b); list.append(li); dots.push(b);
    });
    next = el('button', 'guide-n'); next.type = 'button';
    next.innerHTML = '<svg viewBox="0 0 60 60" aria-hidden="true"><circle class="g0" cx="30" cy="30" r="26"/><circle class="g1" cx="30" cy="30" r="26" pathLength="100"/><path d="M30 18V41M20 32L30 42L40 32"/></svg><span></span>';
    ring = next.querySelector('.g1'); count = next.querySelector('span');
    next.addEventListener('click', function () { go(at >= stops.length - 1 ? 0 : at + 1); });
    guide.append(list, next);
    document.body.append(guide);
  }

  // How long is left, for the two long papers
  if (paper) {
    var words = paper.textContent.trim().split(/\s+/).length, refs = paper.querySelector('.refs');
    if (refs) words -= refs.textContent.trim().split(/\s+/).length;
    left = el('p', 'left');
    var toc = document.querySelector('.toc'), links = $$('a', toc);
    toc.querySelector('b').after(left);
  }

  var last = '';
  function place() {
    var max = root.scrollHeight - innerHeight, y = scrollY;
    if (guide) {
      var now = 0, line = innerHeight * .4;
      stops.forEach(function (s, i) { if (s.n.getBoundingClientRect().top < line) now = i; });
      if (max > 0 && y > max - 4) now = stops.length - 1;
      ring.style.strokeDashoffset = 100 - (max > 0 ? Math.min(1, y / max) : 1) * 100;
      if (now !== at) {
        at = now;
        dots.forEach(function (b, i) { b.classList.toggle('past', i < now); if (i === now) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
        var end = now === stops.length - 1;
        next.classList.toggle('end', end);
        count.textContent = (now + 1) + '/' + stops.length;
        next.setAttribute('aria-label', end ? 'Back to the top. You’re on the last section.' : 'Next section: ' + stops[now + 1].t + '. You’re on ' + (now + 1) + ' of ' + stops.length + '.');
      }
    }
    if (left) {
      var r = paper.getBoundingClientRect(), foot = refs ? refs.getBoundingClientRect().top : r.bottom;
      var p = Math.min(1, Math.max(0, (innerHeight * .4 - r.top) / (foot - r.top))), m = Math.ceil(words * (1 - p) / 200);
      var say = m > 0 ? 'About ' + m + ' min left' : 'You read it all';
      if (say !== last) left.textContent = last = say;
      var cur = null;
      links.forEach(function (a) { var h = document.getElementById(a.hash.slice(1)); if (h && h.getBoundingClientRect().top < innerHeight * .4) cur = a; });
      links.forEach(function (a) { a.classList.toggle('now', a === cur); });
    }
    if (root.classList.contains('focusing')) {
      // the clear band reaches the edge of the page at the very top and bottom, so nothing is ever stuck in the dark
      shadeA.style.transform = 'translateY(' + (Math.min(1, y / 260) * 100 - 100) + '%)';
      shadeB.style.transform = 'translateY(' + (100 - Math.min(1, Math.max(0, max - y) / 260) * 100) + '%)';
    }
  }

  /* ---------- the waves between sections stretch with the scroll, then settle ---------- */
  var waves = [], was = scrollY, speed = 0, running = false, dirty = true;
  if ('IntersectionObserver' in window) {
    var seen = new IntersectionObserver(function (es) { es.forEach(function (e) {
      waves = waves.filter(function (w) { return w !== e.target; });
      if (e.isIntersecting) waves.push(e.target); else e.target.style.transform = '';
    }); });
    $$('.edge').forEach(function (w) { seen.observe(w); });
  }
  function frame() {
    var d = scrollY - was; was = scrollY;
    speed += (Math.max(-60, Math.min(60, d)) - speed) * .14;
    if (dirty) { dirty = false; place(); }
    if (!still()) waves.forEach(function (w) { w.style.transform = 'scaleY(' + (1 + Math.min(.7, Math.abs(speed) * .022)).toFixed(3) + ')'; });
    if (d || Math.abs(speed) > .15) requestAnimationFrame(frame);
    else { running = false; speed = 0; waves.forEach(function (w) { w.style.transform = ''; }); }
  }
  function tick() { dirty = true; if (!running) { running = true; requestAnimationFrame(frame); } }
  addEventListener('scroll', tick, { passive: true });
  addEventListener('resize', tick);
  addEventListener('load', tick);
  if (kept('thrive-focus')) focusMode(true); else tick();

  /* ---------- menu: a soft pill glides to the link under the pointer ---------- */
  var pill = el('i', 'glide'); pill.setAttribute('aria-hidden', 'true'); nav.prepend(pill);
  $$('a', nav).forEach(function (a) {
    a.addEventListener('pointerenter', function (e) {
      if (e.pointerType !== 'mouse') return;
      var fresh = !pill.classList.contains('on');
      if (fresh) pill.style.transition = 'opacity .2s';
      pill.style.transform = 'translate(' + a.offsetLeft + 'px,' + a.offsetTop + 'px)';
      pill.style.width = a.offsetWidth + 'px'; pill.style.height = a.offsetHeight + 'px';
      if (fresh) { pill.offsetWidth; pill.style.transition = ''; }
      pill.classList.add('on');
    });
  });
  nav.addEventListener('pointerleave', function () { pill.classList.remove('on'); });

  /* ---------- cards lean toward the pointer, taps send out a ring ---------- */
  var CARDS = '.door, .tile, .person, .stat, .res, .quote', card = null;
  document.addEventListener('pointermove', function (e) {
    if (e.pointerType !== 'mouse') return;
    var c = e.target.closest && e.target.closest(CARDS);
    if (card && card !== c) { card.style.rotate = ''; card = null; }
    if (!c || still()) return;
    card = c;
    // measured on the parent's side of the tilt, so the card doesn't chase itself
    var r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * 2 - 1, y = (e.clientY - r.top) / r.height * 2 - 1;
    var turn = Math.min(1, Math.sqrt(x * x + y * y)) * 5;
    c.style.rotate = turn < .3 ? '' : (-y).toFixed(2) + ' ' + x.toFixed(2) + ' 0 ' + turn.toFixed(1) + 'deg';
  }, { passive: true });
  document.addEventListener('pointerdown', function (e) {
    if (still() || e.button || !e.target.closest || !e.target.closest('a, button, .checks label')) return;
    var t = el('i', 'tap'); t.setAttribute('aria-hidden', 'true');
    t.style.left = e.clientX + 'px'; t.style.top = e.clientY + 'px';
    document.body.append(t);
    t.addEventListener('animationend', function () { t.remove(); });
  }, { passive: true });

  /* ---------- key points get highlighted as they arrive ---------- */
  var keys = $$('mark.point');
  keys.forEach(function (k) { k.style.setProperty('--t', Math.min(1.5, k.textContent.length * .02).toFixed(2) + 's'); });
  if ('IntersectionObserver' in window) {
    var hi = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { hi.unobserve(e.target); e.target.classList.add('on'); } }); }, { rootMargin: '0px 0px -18% 0px' });
    keys.forEach(function (k) { hi.observe(k); });
  } else keys.forEach(function (k) { k.classList.add('on'); });

  /* ---------- fetch the next page as soon as someone points at its link, so it opens without a wait ---------- */
  var got = {}, net = navigator.connection;
  if (!(net && net.saveData)) document.addEventListener('pointerover', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || a.origin !== location.origin || a.pathname === location.pathname || !/\.html$|\/$/.test(a.pathname) || got[a.pathname]) return;
    got[a.pathname] = true;
    var l = el('link'); l.rel = 'prefetch'; l.href = a.pathname; document.head.append(l);
  }, { passive: true });
})();
