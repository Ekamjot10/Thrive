/* Thrive: behaviour shared by every page. Content is readable without it. */
(function () {
  'use strict';
  var root = document.documentElement;
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };

  // Menu
  var btn = document.getElementById('menuBtn'), nav = document.getElementById('nav');
  function menu(open) { nav.classList.toggle('open', open); btn.setAttribute('aria-expanded', open); btn.textContent = open ? 'Close' : 'Menu'; }
  btn.addEventListener('click', function () { menu(!nav.classList.contains('open')); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('open')) { menu(false); btn.focus(); } });
  document.getElementById('year').textContent = new Date().getFullYear();

  // Count a number up from zero
  function count(el) {
    var to = +el.dataset.count, t0;
    if (calm) return;
    requestAnimationFrame(function step(t) {
      t0 = t0 || t;
      var p = Math.min((t - t0) / 1300, 1);
      el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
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

  // Reading progress, characters' eyes and depth follow the reader
  var mx = 0, my = 0, queued = false;
  function paint() {
    queued = false;
    var max = root.scrollHeight - innerHeight;
    root.style.setProperty('--read', max > 0 ? scrollY / max : 0);
    if (calm) return;
    $$('.slide.live').forEach(function (s) {
      s.style.setProperty('--lx', (mx * 5).toFixed(1) + 'px');
      s.style.setProperty('--ly', (my * 5).toFixed(1) + 'px');
      var r = s.getBoundingClientRect(), mid = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
      $$('[data-depth]', s).forEach(function (d) {
        var k = +d.dataset.depth;
        d.style.setProperty('--px', (-mx * k).toFixed(1));
        d.style.setProperty('--py', (-my * k + mid * k * 3).toFixed(1));
      });
    });
  }
  function ask() { if (!queued) { queued = true; requestAnimationFrame(paint); } }
  addEventListener('scroll', ask, { passive: true });
  addEventListener('pointermove', function (e) { mx = e.clientX / innerWidth * 2 - 1; my = e.clientY / innerHeight * 2 - 1; ask(); }, { passive: true });
  ask();
})();
