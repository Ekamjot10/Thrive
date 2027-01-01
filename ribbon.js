/* Thrive: one ribbon that runs down the whole page, behind the content, and ties itself into a heart in the footer.
   The whole ribbon is worked out as a single curve for the page. Each section has its own canvas and draws the stretch of that
   curve that passes through it, in its own colours, so the stripes always meet exactly where two sections touch.
   Its colours come from the section's --bg, and never get so close to the text colour that words on top are hard to read. */
(function () {
  'use strict';
  var root = document.documentElement, reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var slides = Array.prototype.slice.call(document.querySelectorAll('main > .slide')), foot = document.querySelector('.foot');
  if (!slides.length || !foot || !window.ResizeObserver || !window.IntersectionObserver) return;
  var INK = [29, 17, 69], CREAM = [255, 244, 226], WHITE = [255, 255, 255], CORAL = [255, 93, 115], BANDS = 5, TALL = 3600, END = 900, SOFT = 190;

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
    if (bg[2] > 200 && bg[0] > 250 && bg[1] > 235) { for (i = 0; i < BANDS; i++) out.push(mix(bg, [255, 201, 63], .8 - i * .12)); return out; } // cream, where white would not show
    if (s.light) { for (i = 0; i < BANDS; i++) out.push(mix(bg, WHITE, .5 - i * .1)); return out; }
    var top = s.el.classList.contains('grim') ? .3 : .62;
    while (top > 0 && contrast(mix(bg, s.lean, top), CREAM) < 4.6) top -= .02;
    var low = top > .3 ? .12 : top > .2 ? .07 : top - .24;
    for (i = 0; i < BANDS; i++) { t = top + (low - top) * i / (BANDS - 1); out.push(t >= 0 ? mix(bg, s.lean, t) : mix(bg, INK, -t * 1.6)); }
    return out;
  }

  /* ---------- the sections ---------- */
  function sheet(el) {
    var c = document.createElement('canvas');
    c.className = 'ribbon'; c.setAttribute('aria-hidden', 'true');
    el.prepend(c);
    return { c: c, g: c.getContext('2d'), y: 0, h: 0 };
  }
  var all = slides.concat(foot).map(function (el, i) {
    return { el: el, parts: [sheet(el)], foot: el === foot, n: i, light: el.classList.contains('light'), seen: false, on: false };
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
    if (s.tall) { // a paper: thin out to nothing beside the first lines, and grow back before the end, so nothing sits behind the reading
      var side1 = W * (a > W / 2 ? .955 : .045), side2 = W * (b > W / 2 ? .955 : .045);
      return [[a, 0, hw, 0], [a, 80, hw, 0], [a + (side1 - a) * .5, 210, hw * .85, .3], [side1, 400, hw * .5, .5], [side1, 620, hw * .16, .5], [side1, 780, 0, 0], [side1, 900, 0, 0],
        [side2, H - 900, 0, 0], [side2, H - 780, 0, 0], [side2, H - 620, hw * .16, .5], [side2, H - 400, hw * .5, .5], [b + (side2 - b) * .5, H - 210, hw * .85, .3], [b, H - 80, hw, 0]];
    }
    if (first) { // the opening: one calm sweep, in from the left and behind the picture
      var cx = mid ? mid[0] : W * .74, rx = mid ? mid[2] : W * .2, base = mid ? Math.min(H - 190, mid[1] + mid[3] * .72) : (slim ? Math.min(H * .5, 560) : H * .62), big = hw * 1.25;
      p = [[-420, base - 40, big, 0], [-160, base - 20, big, .4], [W * .2, base + 30, big, .8], [cx - rx * .5, base - 30, big, .8]];
      if (!slim) p.push([cx + rx * .45, base - 40, hw * 1.2, .7]);
    } else {
      p = [[a, -160, hw, 0], [a, -80, hw, 0], [a, 0, hw, 0], [a, 80, hw, 0], [a, Math.max(pad, 110) + 10, hw, .2]];
      var side = mid ? mid[0] : (a > W / 2 ? W * .9 : W * .1), room = H - pad * 2;
      if (room > 260) {
        if (mid) p.push([(a + side) / 2, Math.max(pad * 2, mid[1] - mid[3] * .75), hw, .7], [side + (a > side ? -.55 : .55) * mid[2], mid[1] + mid[3] * .45, hw, 1]);
        else p.push([a + (a > W / 2 ? 1 : -1) * W * .04, pad + room * .28, hw, 1], [a - (a > W / 2 ? 1 : -1) * W * .07, pad + room * .6, hw, 1]);
      }
    }
    // the last stretch sweeps across under the content
    var from = p[p.length - 1], end = Math.min(pad, 90), wide = Math.abs(from[0] - b), low = H - end - 60 - Math.min(wide * .26, 230);
    if (low > from[1] + 60) p.push([(from[0] + b) / 2, low, hw, .6]);
    p.push([b, H - 70, hw, 0], [b, H, hw, 0], [b, H + 80, hw, 0], [b, H + 160, hw, 0]);
    return p;
  }
  function heart(W, H, hw, a) {
    var box = s0(foot.querySelector('.heart')), cx = box[0], cy = box[1], R = box[2] / 2, h = Math.min(hw * .62, R * .2);
    // in from above, under the name, up and over both sides of the heart, and away
    var P = [[a, -160, hw, 0], [a, -80, hw, 0], [a, 0, hw, 0], [a, 70, hw, 0], [a + (cx - a) * .1, cy * .55 + 20, hw * .95, .4], W < 700 ? [cx - R * 1.25, cy + R * .7, h * 1.3, .4] : [a + (cx - a) * .42, cy + R * .95, h * 1.3, .5]];
    (W < 700 ? [[-.95, 1.2], [-.5, 1.28]] : [[-.45, 1.2]]).concat([[.1, .84], [.6, .36], [.95, -.14], [.88, -.64], [.5, -.84], [.17, -.64], [0, -.4], [-.17, -.64], [-.5, -.84], [-.88, -.64], [-.95, -.14], [-.6, .36], [-.1, .84], [.45, 1.2]]).forEach(function (q) { P.push([cx + q[0] * R, cy + q[1] * R, h, .25]); });
    P.push([Math.max(W + 40, cx + R * 1.6), cy + R * 1.1, h * 1.2, .4], [Math.max(W, cx + R * 1.6) + 260, cy + R * .8, h * 1.3, .2], [W + 700, cy, h, 0]);
    return P;
  }
  function s0(n) { var r = n.getBoundingClientRect(), q = foot.getBoundingClientRect(); return [r.left + r.width / 2 - q.left, r.top + r.height / 2 - q.top, Math.min(r.width, r.height)]; }

  // The page's one curve: points [x, y, half width, sway] about 12px apart, in page pixels
  var line = [], intro = 0;
  function curve() {
    var K = [], o = [], i, j, d, r;
    all.forEach(function (s) {
      if (!s.h) return;
      s.pts.forEach(function (p, i) { if (s.foot ? p[1] >= 0 : (s.order === 0 || p[1] >= 0) && p[1] < s.h) K.push([p[0], p[1] + s.y, p[2], p[3], s.foot && i > (s.w < 700 ? 7 : 5) ? 60 : SOFT]); });
    });
    for (i = 1; i < K.length - 2; i++) {
      var A = K[i - 1], B = K[i], C = K[i + 1], D = K[i + 2], n = Math.max(3, Math.round(Math.hypot(C[0] - B[0], C[1] - B[1]) / (B[4] === 60 ? 5 : 12))); // the heart is small and bright, so it gets finer steps
      for (j = 0; j < n; j++) {
        var u = j / n, pt = [];
        for (d = 0; d < 5; d++) pt.push(d === 4 ? B[4] + (C[4] - B[4]) * u : .5 * (2 * B[d] + (C[d] - A[d]) * u + (2 * A[d] - 5 * B[d] + 4 * C[d] - D[d]) * u * u + (3 * B[d] - A[d] - 3 * C[d] + D[d]) * u * u * u));
        o.push(pt);
      }
    }
    // soften every bend, a little less in the heart so it keeps its shape
    for (r = 0; r < SOFT; r++) {
      var was = o[0];
      for (i = 1; i < o.length - 1; i++) { var now = o[i]; if (now[4] > r) { var c = now.slice(); for (d = 0; d < 4; d++) now[d] = (was[d] + 2 * c[d] + o[i + 1][d]) / 4; was = c; } else was = now; }
    }
    // open up every bend that is tighter than the ribbon is wide, so its inside edge never pinches into a corner
    function bend(i, k) {
      var p = o[i], A = o[Math.max(0, i - k)], C = o[Math.min(o.length - 1, i + k)], x = Math.hypot(p[0] - A[0], p[1] - A[1]), y = Math.hypot(C[0] - p[0], C[1] - p[1]), z = Math.hypot(C[0] - A[0], C[1] - A[1]);
      var area = Math.abs((p[0] - A[0]) * (C[1] - A[1]) - (C[0] - A[0]) * (p[1] - A[1]));
      return area < 1 ? 1e4 : x * y * z / (2 * area);
    }
    // points an even 12px apart again, as smoothing bunches them up. The heart keeps its own finer ones
    function even() {
      var n = [o[0]], a = o[0], d = 0, i, l, u;
      for (i = 1; i < o.length; i++) {
        if (o[i][4] === 60) { n.push(a = o[i]); continue; }
        while ((l = Math.hypot(o[i][0] - a[0], o[i][1] - a[1])) >= 12) { u = 12 / l; a = a.map(function (v, k) { return v + (o[i][k] - v) * u; }); a[4] = Math.min(a[4], 59); n.push(a); }
      }
      return n;
    }
    var far, soft;
    for (r = 0; r < 40; r++) {
      o = even(); far = o.length - 1;
      var tight = 0; soft = new Uint8Array(o.length);
      for (i = 2; i < far - 1; i++) if (o[i][4] !== 60 && o[i][2] > 1 && bend(i, 2) < o[i][2] * 1.7 + 14) { tight++; for (j = Math.max(1, i - 26); j <= Math.min(far - 1, i + 26); j++) if (o[j][4] !== 60) soft[j] = 1; }
      if (!tight || r > 38) break;
      for (var n2 = 0; n2 < 30; n2++) { was = o[0]; for (i = 1; i < far; i++) { now = o[i]; if (soft[i]) { c = now.slice(); now[0] = (was[0] + 2 * c[0] + o[i + 1][0]) / 4; now[1] = (was[1] + 2 * c[1] + o[i + 1][1]) / 4; was = c; } else was = now; } }
    }
    for (r = 0; r < 40; r++) for (i = 1, was = o[0]; i < far; i++) { now = o[i]; c = now.slice(); if (now[4] !== 60) for (d = 0; d < 2; d++) now[d] = (was[d] + 2 * c[d] + o[i + 1][d]) / 4; was = c; }
    // where a bend is still tight, thin out gently towards it and back
    for (i = 2; i < far - 1; i++) if (o[i][4] !== 60) o[i][2] = Math.min(o[i][2], bend(i, 2) * .62);
    for (i = 1; i <= far; i++) if (o[i][4] !== 60) o[i][2] = Math.min(o[i][2], o[i - 1][2] + 1.2);
    for (i = far - 1; i >= 0; i--) if (o[i][4] !== 60) o[i][2] = Math.min(o[i][2], o[i + 1][2] + 1.2);
    for (r = 0; r < 24; r++) for (i = 1, was = o[0][2]; i < far; i++) { c = o[i][2]; if (o[i][4] !== 60) o[i][2] = (was + 2 * c + o[i + 1][2]) / 4; was = c; }
    line = o;
    for (intro = 0; intro < o.length - 1 && o[intro][1] < all[0].y + innerHeight + 300; intro++);
  }

  function draw(s, t, grow) { if (s.on) s.parts.forEach(function (part) { strip(s, part, t, grow); }); }
  function strip(s, part, t, grow) {
    var g = part.g, N = line.length, i, m, e, f0, f1, end = grow < 1 ? Math.max(2, Math.round(grow * intro)) : N - 1;
    // only the part of the section that is on screen
    var r = s.el.getBoundingClientRect(), off = s.y + part.y, above = r.top + part.y, y0 = calmNow() ? 0 : Math.max(0, -above - 160), y1 = calmNow() ? part.h : Math.min(part.h, innerHeight - above + 160), edge = [];
    // where stripe border m (0 to BANDS) runs at point i. The sway depends only on time and place along the ribbon, never on the section
    function at(i) {
      if (edge[i]) return edge[i];
      function here(i) { var p = line[i], q = p[3]; return [p[0] + q * 15 * Math.sin(t + i * .045), p[1] + q * 15 * Math.sin(t * .8 + i * .037 + 1.5)]; }
      var c = here(i), a = here(Math.max(0, i - 1)), b = here(Math.min(N - 1, i + 1)), x = b[0] - a[0], y = b[1] - a[1], l = Math.hypot(x, y) || 1, w = line[i][2] * (1 + line[i][3] * .1 * Math.sin(t * .9 + i * .03));
      if (grow < 1 && i > end - 26) w *= Math.sqrt(Math.max(0, 1 - Math.pow((i - end + 26) / 26, 2)));
      return edge[i] = [c[0], c[1] - off, -y / l * w, x / l * w];
    }
    if (y0 > part.h || y1 < 0) return;
    g.setTransform(part.c.width / s.w, 0, 0, part.c.height / part.h, 0, 0); g.clearRect(0, 0, s.w, part.h);
    // the footer takes over the colours of the section above and warms up to coral
    var from = s.foot && all.filter(function (o) { return o.on && !o.foot; }).pop();
    var fills = s.cols.map(function (c, m) { if (!from) return c; var k = g.createLinearGradient(0, 0, 0, Math.min(340, s.h * .5)); k.addColorStop(0, from.cols[m]); k.addColorStop(1, c); return k; });
    for (i = 0; i < end; i += 6) {
      e = Math.min(end, i + 7);
      var far = Math.max(line[i][2], line[e][2]) + 110, p = line[i][1] - off, v = line[e][1] - off;
      if (Math.max(p, v) + far < y0 || Math.min(p, v) - far > y1) continue;
      for (m = 0; m < BANDS; m++) {
        f0 = -1 + m * 2 / BANDS; f1 = f0 + 2 / BANDS + (m < BANDS - 1 ? .03 : 0);
        g.beginPath();
        for (var q = i; q <= e; q++) { p = at(q); g.lineTo(p[0] + p[2] * f0, p[1] + p[3] * f0); }
        for (q = e; q >= i; q--) { p = at(q); g.lineTo(p[0] + p[2] * f1, p[1] + p[3] * f1); }
        g.fillStyle = (line[i][4] === 60 ? s.cols : fills)[m]; g.fill();
      }
    }
  }

  /* ---------- size, and what is on screen ---------- */
  function measure() {
    var k = 0;
    all.forEach(function (s) {
      var box = s.el.getBoundingClientRect(); s.w = box.width; s.h = box.height; s.y = box.top + scrollY;
      if (s.w && s.h) s.order = k++;
    });
    COUNT = k;
    all.forEach(function (s) {
      s.on = !!(s.w && s.h);
      if (!s.on) return;
      // a very tall section only needs its two ends drawn
      s.tall = !s.foot && s.order > 0 && s.h > (s.w < 700 ? TALL * 1.6 : TALL);
      if (s.tall && !s.parts[1]) s.parts.push(sheet(s.el));
      if (!s.tall && s.parts[1]) s.parts.pop().c.remove();
      s.parts.forEach(function (p, i) {
        p.h = s.tall ? END : s.h; p.y = i ? s.h - END : 0;
        var k = Math.min(devicePixelRatio || 1, 2, Math.sqrt(5e6 / (s.w * p.h))), w = Math.round(s.w * k), h = Math.round(p.h * k);
        p.c.style.height = s.tall ? END + 'px' : ''; p.c.style.top = i ? 'auto' : '';
        if (p.c.width !== w || p.c.height !== h) { p.c.width = w; p.c.height = h; }
      });
      s.pts = route(s);
      paint(s);
    });
    curve();
    still(); header();
  }
  var deep = scrollY > 60 || location.hash, T0 = performance.now(), OPEN = 1900, last = 0, raf = 0;
  function still() { var t = calmNow() ? 0 : (performance.now() - T0) / 1400; all.forEach(function (s) { if (s.seen || calmNow()) draw(s, t, 1); }); }
  function loop(now) {
    raf = 0;
    if (calmNow() || document.hidden) return;
    if (now - last > 30) { // about 30 frames a second is plenty for something this slow
      last = now;
      var e = Math.min(1, (now - T0) / OPEN), grow = 1 - Math.pow(1 - e, 3);
      all.forEach(function (s) { if (s.seen) draw(s, (now - T0) / 1400, deep ? 1 : grow); });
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
