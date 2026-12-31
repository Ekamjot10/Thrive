/* Thrive: behaviour shared by every page. Content is readable without it. */
(function () {
  'use strict';
  var root = document.documentElement;
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  try { root.classList.toggle('calm', localStorage.getItem('thrive-calm') === '1'); } catch (e) { /* private window */ }
  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };

  // Menu
  var btn = document.getElementById('menuBtn'), nav = document.getElementById('nav');
  function menu(open) { nav.classList.toggle('open', open); btn.setAttribute('aria-expanded', open); btn.textContent = open ? 'Close' : 'Menu'; }
  btn.addEventListener('click', function () { menu(!nav.classList.contains('open')); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('open')) { menu(false); btn.focus(); } });
  document.getElementById('year').textContent = new Date().getFullYear();

  // Games used to be spread over several pages. Send old links to where they live now
  var hash = location.hash.slice(1);
  if (/^(myths|compare|pulse|day|plate|breath|quit)$/.test(hash) && !document.getElementById(hash)) location.replace('experiment-zone.html#' + hash);

  // Headings arrive word by word
  if (!calm) $$('.slide h1, .slide h2').forEach(function (h) {
    if (!h.closest('.rise') || h.closest('.paper')) return;
    var i = 0;
    $$('*', h).concat(h).forEach(function (n) {
      Array.prototype.slice.call(n.childNodes).forEach(function (t) {
        if (t.nodeType !== 3 || n.dataset.count) return;
        var f = document.createDocumentFragment();
        t.data.split(/(\s+)/).forEach(function (w) {
          if (!w.trim()) { f.append(w); return; }
          var s = document.createElement('span');
          s.className = 'w'; s.textContent = w; s.style.setProperty('--w', i++);
          f.append(s);
        });
        t.replaceWith(f);
      });
    });
  });

  // Count a number up from zero, then land with a little bounce
  function count(el) {
    if (calm || el.counted) return;
    el.counted = true;
    var to = +el.dataset.count, d = (el.dataset.count.split('.')[1] || '').length, t0;
    var form = new Intl.NumberFormat('en-CA', { minimumFractionDigits: d, maximumFractionDigits: d });
    el.style.minWidth = el.offsetWidth + 'px'; // keep the words around it still
    requestAnimationFrame(function step(t) {
      t0 = t0 || t;
      var p = Math.min((t - t0) / 2000, 1);
      el.textContent = form.format(to * (p < 1 ? 1 - Math.pow(2, -10 * p) : 1));
      if (p < 1) requestAnimationFrame(step); else { el.classList.add('landed'); el.style.minWidth = ''; }
    });
  }

  // Slides: only animate the scenes on screen, reveal pieces as they arrive
  if ('IntersectionObserver' in window) {
    var live = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        e.target.classList.toggle('live', e.isIntersecting);
        e.target.dispatchEvent(new CustomEvent('live', { detail: e.isIntersecting }));
      });
    });
    $$('.slide').forEach(function (s) { live.observe(s); });
    var seen = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target;
        seen.unobserve(el);
        el.classList.add('in');
        el.classList.remove('wait');
        (el.dataset.count ? [el] : $$('[data-count]', el)).forEach(count);
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    $$('.rise').forEach(function (el) { seen.observe(el); });
  } else {
    $$('.slide').forEach(function (s) { s.classList.add('live'); });
    $$('.rise').forEach(function (el) { el.classList.add('in'); el.classList.remove('wait'); });
  }

  // Reading progress, characters' eyes and depth follow the reader, easing toward the pointer instead of jumping.
  // Values go straight on the pieces that use them, so the browser never restyles a whole drawing.
  var bar = document.querySelector('.bar'), tx = 0, ty = 0, mx = 0, my = 0, queued = false;
  var scenes = $$('.slide').map(function (s) { return { s: s, eyes: $$('.pupil', s), deep: $$('[data-depth]', s) }; }).filter(function (o) { return o.eyes.length || o.deep.length; });
  function paint() {
    queued = false;
    var max = root.scrollHeight - innerHeight;
    bar.style.setProperty('--read', max > 0 ? scrollY / max : 0);
    if (calm || root.classList.contains('calm')) return;
    mx += (tx - mx) * .12; my += (ty - my) * .12;
    var x = (mx * 5).toFixed(1) + 'px', y = (my * 5).toFixed(1) + 'px';
    scenes.forEach(function (o) {
      if (!o.s.classList.contains('live')) return;
      o.eyes.forEach(function (e) { e.style.setProperty('--lx', x); e.style.setProperty('--ly', y); });
      if (!o.deep.length) return;
      var r = o.s.getBoundingClientRect(), mid = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
      o.deep.forEach(function (d) {
        var k = +d.dataset.depth;
        d.style.setProperty('--px', (-mx * k).toFixed(1));
        d.style.setProperty('--py', (-my * k + mid * k * 3).toFixed(1));
      });
    });
    if (Math.abs(tx - mx) + Math.abs(ty - my) > .01) ask();
  }
  function ask() { if (!queued) { queued = true; requestAnimationFrame(paint); } }
  addEventListener('scroll', ask, { passive: true });
  addEventListener('pointermove', function (e) { if (e.pointerType === 'touch') return; tx = e.clientX / innerWidth * 2 - 1; ty = e.clientY / innerHeight * 2 - 1; ask(); }, { passive: true });
  ask();
})();
