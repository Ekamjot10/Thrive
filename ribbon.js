/* Thrive: one ribbon that runs down the whole page, behind the content, and ties itself into a heart in the footer.
   Each section has its own canvas, so the ribbon scrolls with the page, and it crosses every border at the same spot on both sides.
   Its colours come from the section's --bg, and never get so close to the text colour that words on top are hard to read. */
(function () {
  'use strict';
  var root = document.documentElement, reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var slides = Array.prototype.slice.call(document.querySelectorAll('main > .slide')), foot = document.querySelector('.foot');
  if (!slides.length || !foot || !window.ResizeObserver || !window.IntersectionObserver) return;
  var INK = [29, 17, 69], CREAM = [255, 244, 226], WHITE = [255, 255, 255], CORAL = [255, 93, 115], BANDS = 5, TALL = 3600;

  /* ---------- colour ---------- */
  function rgb(s) {
    s = s.trim();
    if (s[0] === '#') return [1, 3, 5].map(function (i) { return parseInt(s.slice(i, i + 2), 16); });
    return s.match(/[\d.]+/g).slice(0, 3).map(Number);
  }
  function mix(a, b, t) { return a.map(function (v, i) { return v + (b[i] - v) * t; }); }
  function css(c) { return 'rgb(' + c.map(Math.round).join(',') + ')'; }
  function lum(c) { var l = c.map(function (v) { v /= 255; return v <= .04045 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }); return .2126 * l[0] + .7152 * l[1] + .0722 * l[2]; }
  function contrast(a, b) { a = lum(a); b = lum(b); return (Math.max(a, b) + .05) / (Math.min(a, b) + .05); }
  // Five shades of one colour, light to dark
  function shades(s) {
    var bg = s.bg, out = [], i, t;
    if (s.foot) { for (i = 0; i < BANDS; i++) out.push(mix(mix(CORAL, WHITE, .3), mix(CORAL, [120, 12, 50], .5), i / (BANDS - 1))); return out; }
    if (root.classList.contains('white')) { // pale tints of the section's own colour
      for (i = 0; i < BANDS; i++) { t = .34 - i * .045; out.push(mix(bg, s.hue, s.light ? t * 1.5 : t * .85)); }
      return out;
    }
    if (s.light) { for (i = 0; i < BANDS; i++) out.push(mix(bg, WHITE, .5 - i * .1)); return out; }
    var top = s.el.classList.contains('grim') ? .3 : .62;
    while (top > 0 && contrast(mix(bg, s.lean, top), CREAM) < 4.6) top -= .02;
    var low = Math.min(top - .2, .04);
    for (i = 0; i < BANDS; i++) { t = top + (low - top) * i / (BANDS - 1); out.push(t >= 0 ? mix(bg, s.lean, t) : mix(bg, INK, -t * 1.6)); }
    return out;
  }

  /* ---------- the sections ---------- */
  var all = slides.concat(foot).map(function (el, i) {
    var c = document.createElement('canvas'), isFoot = el === foot;
    c.className = 'ribbon'; c.setAttribute('aria-hidden', 'true');
    el.prepend(c);
    return { el: el, c: c, g: c.getContext('2d'), foot: isFoot, n: i, light: el.classList.contains('light'), seen: false, on: false };
  });
  var calmNow = function () { return reduced || root.classList.contains('calm'); };

  function paint(s) {
    var was = s.el.getAttribute('style') || '', m = was.match(/--bg:\s*(#\w{6})/);
    s.bg = rgb(getComputedStyle(s.el).backgroundColor);
    s.hue = m ? rgb(m[1]) : s.bg;
    if (root.classList.contains('white') && s.hue.join() === INK.join()) s.hue = [74, 43, 148];
    // navy and plum lean violet, everything else just gets lighter
    s.lean = s.hue[2] > s.hue[0] && s.hue[2] > s.hue[1] * 1.6 ? [178, 140, 255] : mix(s.hue, WHITE, .72);
    s.cols = shades(s).map(css);
  }

  // Where the ribbon goes. Points are [x, y, half width, how much it sways]; x and y in pixels.
  var DOORS = [.9, .86, .12, .9, .18, .84, .1, .92, .16, .8];
  var COUNT = 0;
  function doorAt(k) { return k === COUNT - 1 ? .12 : DOORS[k < 10 ? k : k % 9 + 1]; } // the footer is always entered from the left
  function route(s) {
    var W = s.w, H = s.h, slim = W < 700, hw = slim ? 24 : Math.min(74, 34 + W * .025), k = s.order;
    var a = doorAt(k) * W, b = doorAt(k + 1) * W, p, pad = Math.min(slim ? 70 : 130, H * .15);
    if (s.foot) return heart(W, H, hw, a);
    var first = k === 0, art = s.el.querySelector('.split > .art'), mid = null;
    if (art && !slim) { var r = art.getBoundingClientRect(), q = s.el.getBoundingClientRect(); mid = [(r.left + r.width / 2 - q.left), (r.top + r.height / 2 - q.top), r.width / 2, r.height / 2]; }
    if (first) { // the opening: in from the left, one big loop, then away
      var cx = mid ? mid[0] : slim ? W * .72 : W * .78, cy = mid ? mid[1] : slim ? H * .3 : Math.min(H * .42, 360);
      var rx = Math.min(mid ? mid[2] * .98 : W * .17, W * .3), ry = Math.min(mid ? mid[3] * 1.06 : W * .16, H * .36), big = hw * (slim ? 1.1 : 1.25);
      if (slim) { rx = W * .3; ry = Math.min(150, H * .16); cy = Math.min(cy, 230); }
      p = [[-260, cy + ry * 1.0, big, 0], [-120, cy + ry * 1.08, big, .5], [cx - rx * 1.55, cy + ry * 1.12, big, 1], [cx - rx * .2, cy + ry * 1.02, big, 1], [cx + rx * .86, cy + ry * .45, big, .8], [cx + rx * .95, cy - ry * .5, big, .8],
        [cx, cy - ry, big, .8], [cx - rx * .98, cy - ry * .35, big, .8], [cx - rx * .7, cy + ry * .7, big, .8], [cx + rx * .1, cy + ry * 1.28, big, .8]];
    } else {
      p = [[a, -160, hw, 0], [a, -80, hw, 0], [a, 0, hw, 0], [a, 80, hw, 0], [a, Math.max(pad, 110) + 10, hw, .2]];
      var side = mid ? mid[0] : (a > W / 2 ? W * .9 : W * .1), room = H - pad * 2;
      if (room > 260) {
        if (mid) p.push([(a + side) / 2, Math.max(pad * 2, mid[1] - mid[3] * .75), hw, .7], [side + (a > side ? -.55 : .55) * mid[2], mid[1] + mid[3] * .45, hw, 1]);
        else if (k % 4 === 1 && !slim && room > 560) { // a loop in the open space beside a heading
          var R = Math.min(215, W * .15), q;
          for (q = 0; q <= 8; q++) p.push([a - R + R * Math.cos(q * Math.PI / 4), pad * 1.25 + R * (q * .21 + Math.sin(q * Math.PI / 4)), hw * (q === 0 || q === 8 ? .85 : .62), .6]);
        } else p.push([a + (a > W / 2 ? 1 : -1) * W * .04, pad + room * .28, hw, 1], [a - (a > W / 2 ? 1 : -1) * W * .07, pad + room * .6, hw, 1]);
      }
    }
    // the last stretch sweeps across under the content
    var from = p[p.length - 1], end = Math.min(pad, 90), wide = Math.abs(from[0] - b), low = H - end - Math.min(wide * .26, 230);
    if (low > from[1] + 60) p.push([(from[0] + b) / 2, low, hw, .6]);
    p.push([b, H - 50, hw, 0], [b, H, hw, 0], [b, H + 80, hw, 0], [b, H + 160, hw, 0]);
    return p;
  }
  function heart(W, H, hw, a) {
    var box = s0(foot.querySelector('.heart')), cx = box[0], cy = box[1], R = box[2] / 2, h = Math.min(hw * .62, R * .2);
    // in from above, under the name, up and over both sides of the heart, and away
    var P = [[a, -160, hw, 0], [a, -80, hw, 0], [a, 0, hw, 0], [a, 70, hw, 0], [a + (cx - a) * .1, cy * .55 + 20, hw * .95, .4], [a + (cx - a) * .42, cy + R * .95, h * 1.3, .5]];
    [[-.45, 1.2], [.1, .84], [.6, .36], [.95, -.14], [.88, -.64], [.5, -.84], [.17, -.64], [0, -.4], [-.17, -.64], [-.5, -.84], [-.88, -.64], [-.95, -.14], [-.6, .36], [-.1, .84], [.45, 1.2]].forEach(function (q) { P.push([cx + q[0] * R, cy + q[1] * R, h, .25]); });
    P.push([Math.max(W + 40, cx + R * 1.6), cy + R * 1.1, h * 1.2, .4], [Math.max(W, cx + R * 1.6) + 260, cy + R * .8, h * 1.3, .2], [W + 700, cy, h, 0]);
    return P;
  }
  function s0(n) { var r = n.getBoundingClientRect(), q = foot.getBoundingClientRect(); return [r.left + r.width / 2 - q.left, r.top + r.height / 2 - q.top, Math.min(r.width, r.height)]; }

  function curve(s, t) {
    var P = s.pts, K = P.map(function (p, i) { var q = p[3]; return [p[0] + q * 15 * Math.sin(t + i * 1.1), p[1] + q * 17 * Math.sin(t * .8 + i * .9 + 1.5), p[2] * (1 + q * .13 * Math.sin(t * .9 + i * .8))]; }), o = [], i, j, d, r;
    for (i = 1; i < K.length - 2; i++) {
      var A = K[i - 1], B = K[i], C = K[i + 1], D = K[i + 2], n = Math.max(4, Math.min(60, Math.round(Math.hypot(C[0] - B[0], C[1] - B[1]) / 12)));
      for (j = 0; j < n; j++) {
        var u = j / n, pt = [];
        for (d = 0; d < 3; d++) pt.push(.5 * (2 * B[d] + (C[d] - A[d]) * u + (2 * A[d] - 5 * B[d] + 4 * C[d] - D[d]) * u * u + (3 * B[d] - A[d] - 3 * C[d] + D[d]) * u * u * u));
        o.push(pt);
      }
    }
    o.push(K[K.length - 2].slice());
    for (r = 0; r < (s.foot ? 10 : 46); r++) for (i = 1; i < o.length - 1; i++) for (d = 0; d < 3; d++) o[i][d] = (o[i - 1][d] + 2 * o[i][d] + o[i + 1][d]) / 4;
    // never wider than the bend it is going around, or it would fold over itself
    var lim = o.map(function (p, i) {
      var A = o[Math.max(0, i - 2)], C = o[Math.min(o.length - 1, i + 2)], x = Math.hypot(p[0] - A[0], p[1] - A[1]), y = Math.hypot(C[0] - p[0], C[1] - p[1]), z = Math.hypot(C[0] - A[0], C[1] - A[1]);
      var area = Math.abs((p[0] - A[0]) * (C[1] - A[1]) - (C[0] - A[0]) * (p[1] - A[1]));
      return area < 1 ? 1e4 : x * y * z / (2 * area) * .92;
    });
    for (i = 0; i < o.length; i++) for (j = -12; j <= 12; j++) { var q2 = lim[i + j]; if (q2 && q2 < 200) o[i][2] = Math.min(o[i][2], q2 + Math.abs(j) * 1.6); }
    return o;
  }

  function draw(s, t, grow) {
    if (!s.on) return;
    var g = s.g, k = s.k, o = curve(s, t), n = o.length, i, m, e, f0, f1;
    var nx = [], ny = [];
    for (i = 0; i < n; i++) { var a = o[Math.max(0, i - 1)], b = o[Math.min(n - 1, i + 1)], x = b[0] - a[0], y = b[1] - a[1], l = Math.hypot(x, y) || 1; nx.push(-y / l); ny.push(x / l); }
    var end = n - 1;
    if (grow < 1) { end = Math.max(2, Math.round(grow * (n - 1))); for (i = Math.max(0, end - 26); i <= end; i++) o[i][2] *= Math.sqrt(1 - Math.pow((i - end + 26) / 26, 2)); }
    // only the part of the section that is on screen
    var r = s.el.getBoundingClientRect(), y0 = calmNow() ? 0 : Math.max(0, -r.top - 160), y1 = calmNow() ? s.h : Math.min(s.h, innerHeight - r.top + 160);
    g.setTransform(k, 0, 0, k, 0, 0); g.clearRect(0, 0, s.w, s.h);
    for (i = 0; i < end; i += 6) {
      e = Math.min(end, i + 7);
      var hi = Math.max(o[i][2], o[e][2]) + 90;
      if (Math.max(o[i][1], o[e][1]) + hi < y0 || Math.min(o[i][1], o[e][1]) - hi > y1) continue;
      for (m = 0; m < BANDS; m++) {
        f0 = -1 + m * 2 / BANDS; f1 = f0 + 2 / BANDS + (m < BANDS - 1 ? .03 : 0);
        g.beginPath();
        for (var q = i; q <= e; q++) g.lineTo(o[q][0] + nx[q] * f0 * o[q][2], o[q][1] + ny[q] * f0 * o[q][2]);
        for (q = e; q >= i; q--) g.lineTo(o[q][0] + nx[q] * f1 * o[q][2], o[q][1] + ny[q] * f1 * o[q][2]);
        g.fillStyle = s.cols[m]; g.fill();
      }
    }
  }

  /* ---------- size, and what is on screen ---------- */
  function measure() {
    var k = 0;
    all.forEach(function (s) {
      s.w = s.el.clientWidth; s.h = s.el.offsetHeight;
      if (s.w && s.h) s.order = k++;
    });
    COUNT = k;
    all.forEach(function (s) {
      // the long papers stay plain, so nothing moves behind the reading
      s.on = !!(s.w && s.h && s.h < (s.foot ? 9e9 : s.w < 700 ? TALL * 1.6 : TALL));
      s.c.style.display = s.on ? '' : 'none';
      if (!s.on) return;
      s.k = Math.min(devicePixelRatio || 1, 2, Math.sqrt(5e6 / (s.w * s.h)));
      var w = Math.round(s.w * s.k), h = Math.round(s.h * s.k);
      if (s.c.width !== w || s.c.height !== h) { s.c.width = w; s.c.height = h; }
      s.pts = route(s); paint(s);
    });
    still(); header();
  }
  var T0 = performance.now(), OPEN = 1900, last = 0, raf = 0;
  function still() { var t = calmNow() ? 0 : (performance.now() - T0) / 1400; all.forEach(function (s) { if (s.seen || calmNow()) draw(s, t, 1); }); }
  function loop(now) {
    raf = 0;
    if (calmNow() || document.hidden) return;
    if (now - last > 30) { // about 30 frames a second is plenty for something this slow
      last = now;
      var e = Math.min(1, (now - T0) / OPEN), grow = 1 - Math.pow(1 - e, 3);
      all.forEach(function (s) { if (s.seen) draw(s, (now - T0) / 1400, s.order === 0 ? grow : 1); });
    }
    raf = requestAnimationFrame(loop);
  }
  function wake() { if (!raf && !calmNow()) raf = requestAnimationFrame(loop); }
  var io = new IntersectionObserver(function (es) { es.forEach(function (e) { all.forEach(function (s) { if (s.el === e.target) s.seen = e.isIntersecting; }); }); wake(); }, { rootMargin: '120px 0px' });
  var due = 0, ro = new ResizeObserver(function () { cancelAnimationFrame(due); due = requestAnimationFrame(measure); });
  all.forEach(function (s) { io.observe(s.el); ro.observe(s.el); });
  document.addEventListener('visibilitychange', wake);

  /* ---------- the header takes the colour of the section under it ---------- */
  var top = document.querySelector('.top'), map = document.querySelector('.bodymap');
  function header() {
    if (map) return;
    var y = top.offsetHeight / 2, now = null;
    all.forEach(function (s) { var r = s.el.getBoundingClientRect(); if (r.height && r.top <= y && r.bottom > y) now = s; });
    now = now || all.filter(function (s) { return s.h; })[0];
    if (!now) return;
    top.style.backgroundColor = getComputedStyle(now.el).backgroundColor;
    top.classList.toggle('on-light', now.light && !root.classList.contains('white'));
  }
  addEventListener('scroll', header, { passive: true });
  // white mode and Still backgrounds are classes on <html>
  new MutationObserver(function () { measure(); wake(); }).observe(root, { attributes: true, attributeFilter: ['class'] });
  measure(); wake();
  // its first colour is there from the start, later ones fade
  setTimeout(function () { top.classList.add('ready'); }, 150);
})();
