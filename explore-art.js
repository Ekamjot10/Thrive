/* Thrive: drawings for the body explorer (disease-info.html).
   Every organ is drawn once in a 400 x 400 box. The same drawing sits small inside the body and
   large in its own view, so the camera can fly from one to the other without a jump.
   outer: the organ closed. cut: what shows once it opens. micro: the deep view, 1000 units tall,
   with parts marked "ok" (healthy) and "ill" (with the condition). */
(function () {
  'use strict';
  var ids = 0;
  function P(d, c, x) { return '<path d="' + d + '" fill="' + c + '" ' + (x || '') + '/>'; }
  function L(d, c, w, x) {
    // moving dashes travel a whole number of dashes, so the loop has no jump
    var m = /ex-dash/.test(x) && /stroke-dasharray="([\d.]+) ([\d.]+)"/.exec(x);
    if (m) { var one = +m[1] + +m[2], o = '--o:' + -one * Math.max(1, Math.round(100 / one)) + ';'; x = /style="/.test(x) ? x.replace('style="', 'style="' + o) : x + ' style="' + o + '"'; }
    return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round" ' + (x || '') + '/>';
  }
  function C(x, y, r, c, a) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" ' + (a || '') + '/>'; }
  function E(x, y, rx, ry, c, a) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="' + c + '" ' + (a || '') + '/>'; }
  function R(x, y, w, h, c, r, a) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 0) + '" fill="' + c + '" ' + (a || '') + '/>'; }
  function G(s, t, c, st) { return '<g' + (t ? ' transform="' + t + '"' : '') + (c ? ' class="' + c + '"' : '') + (st ? ' style="' + st + '"' : '') + '>' + s + '</g>'; }
  function N(n, f) { var s = ''; for (var i = 0; i < n; i++) s += f(i); return s; }
  // Anything drawn in f stays inside the outline d
  function clip(d, f) { var id = 'ex' + (ids++); return '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath><g clip-path="url(#' + id + ')">' + f + '</g>'; }
  function rnd(seed) { return function () { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }; }
  function f1(n) { return n.toFixed(1); }
  // An uneven closed blob
  function blob(x, y, r, seed, k, sx) {
    var q = rnd(seed + 7), n = 7, p = [], i, d; k = k === undefined ? .16 : k; sx = sx || 1;
    for (i = 0; i < n; i++) { var a = i / n * 6.283 + q() * .3, m = r * (1 - k / 2 + q() * k); p.push([x + Math.cos(a) * m * sx, y + Math.sin(a) * m]); }
    function mid(a, b) { return f1((a[0] + b[0]) / 2) + ' ' + f1((a[1] + b[1]) / 2); }
    d = 'M' + mid(p[n - 1], p[0]);
    for (i = 0; i < n; i++) d += 'Q' + f1(p[i][0]) + ' ' + f1(p[i][1]) + ' ' + mid(p[i], p[(i + 1) % n]);
    return d + 'Z';
  }
  // Things carried along by a current, left to right across a deep view
  function flow(n, lanes, dur, make, cls) {
    var q = rnd(n * 31 + lanes.length);
    return N(n, function (i) {
      var y = lanes[i % lanes.length] + (q() - .5) * 26, t = dur * (.85 + q() * .3);
      return '<g transform="translate(0 ' + f1(y) + ')"><g class="ex-flow ' + (cls || '') + '" style="--x:' + Math.round(-700 + i / n * 2400) + 'px;animation-duration:' + f1(t) + 's;animation-delay:' + f1(-i / n * t) + 's">' + make(i, q) + '</g></g>';
    });
  }
  var RED = '#ff5d73', DEEP = '#c42a55', BLUE = '#45b5ee', DBLUE = '#2a7fc0', PINK = '#ff9aa8', ROSE = '#e56a88', GOLD = '#ffc93f', DGOLD = '#e0a01e', MINT = '#3fd6b4', DMINT = '#1ea58c', CREAM = '#fff4e2', TANG = '#ff8f3f', DTANG = '#e06f22', PLUM = '#4a2b94', INK = '#1d1145';
  function rbc(s) { return G(E(0, 0, 46, 34, '#e23f58') + E(-2, -3, 42, 29, RED) + E(0, 0, 21, 13, '#d9405a'), 'scale(' + (s || 1) + ')'); }
  function wbc(s) { return G(C(0, 0, 50, '#e9e2ff') + P(blob(4, 2, 26, 5, .3), '#a78be0'), 'scale(' + (s || 1) + ')'); }

  /* ---------- the body ---------- */
  // A poster: one plain circle, one person in a few flat shapes, and the organs lying on top in their real places
  var SKIN = '#c47a52', SHADE = '#a5613f', HAIR = '#1d1145', TEE = '#4a2b94';
  var ORGANS = {}; // filled in below
  function person() {
    function arm(m) {
      return G(L('M936 392C982 452 1002 524 1010 600C1016 690 1014 760 1002 900', SKIN, 54) + L('M930 386C964 424 984 470 994 520', TEE, 84, 'style="stroke-linecap:butt"') + C(930, 386, 42, TEE), m ? 'translate(1600 0) scale(-1 1)' : '');
    }
    var head = P('M300 330C300.0 330.0 304.7 381.7 304 400C303.4 417.1 301.5 423.8 296 440C290.3 456.7 270.0 500.0 270 500C270.0 500.0 480.0 500.0 480 500C480.0 500.0 439.8 471.3 430 440C419.0 405.0 414.0 290.0 414 290C414.0 290.0 300.0 330.0 300 330Z', SKIN) + P('M300 364C300.0 364.0 325.9 365.8 340 356C355.3 345.3 392.0 300.0 392 300C392.0 300.0 344.8 401.3 330 420C322.6 429.3 303.0 412.0 303 412C303.0 412.0 300.0 364.0 300 364Z', SHADE) + P('M300 118C288.0 123.7 276.0 135.0 268 146C260.0 157.0 255.2 174.0 252 184C249.2 192.9 249.0 200.0 249 206C249.0 212.0 253.3 214.3 252 220C250.7 225.7 246.0 232.5 241 240C236.0 247.5 225.3 259.0 222 265C219.7 269.1 218.3 272.8 221 276C223.7 279.2 235.8 280.8 238 284C240.2 287.2 235.0 291.8 234 295C233.0 298.2 230.8 300.7 232 303C233.2 305.3 240.5 306.8 241 309C241.5 311.2 235.7 313.0 235 316C234.3 319.0 235.5 324.2 237 327C238.5 329.8 244.0 329.2 244 333C244.0 336.8 236.5 344.0 237 350C237.5 356.0 240.2 364.7 247 369C253.8 373.3 265.8 376.8 278 376C290.2 375.2 305.3 371.0 320 364C334.7 357.0 352.3 341.0 366 334C379.7 327.0 395.0 336.0 402 322C409.0 308.0 410.0 278.7 408 250C406.0 221.3 401.3 173.0 390 150C378.7 127.0 355.0 117.3 340 112C325.0 106.7 312.0 112.3 300 118Z', SKIN) + P('M268 152C268.0 152.0 252.0 132.3 252 120C252.0 107.7 257.3 90.3 268 78C278.7 65.7 296.7 53.0 316 46C335.3 39.0 361.7 34.0 384 36C406.3 38.0 431.7 45.3 450 58C468.3 70.7 486.0 90.7 494 112C502.0 133.3 502.0 163.0 498 186C494.0 209.0 482.3 232.0 470 250C457.7 268.0 435.3 285.7 424 294C416.3 299.7 402.0 300.0 402 300C402.0 300.0 390.7 275.0 386 262C381.3 249.0 379.7 233.3 374 222C368.3 210.7 360.7 200.7 352 194C343.3 187.3 331.7 187.0 322 182C312.3 177.0 303.0 169.0 294 164C285.0 159.0 268.0 152.0 268 152Z', HAIR) +
      L('M266 232Q280 243 298 233', HAIR, 7) + L('M262 203Q280 190 304 200', HAIR, 7) + E(292, 276, 21, 15, RED, 'opacity=".32"') +
      P('M372 232C360 214 392 206 398 230C402 252 384 268 376 262Z', SKIN) + C(381, 274, 9, MINT);
    return arm(0) + arm(1) + G(head, 'translate(535 13) scale(.68)') +
      P('M738 306C716 318 690 322 664 332C628 346 618 372 622 410C630 470 650 510 652 560C652 620 636 680 634 740L628 1060H972L966 740C964 680 948 620 948 560C950 510 970 470 978 410C982 372 972 346 936 332C910 322 884 318 862 306C842 340 758 340 738 306Z', TEE);
  }
  // A thin gap in the colour of the shirt keeps neighbouring organs apart
  function gap(d, w) { return L(d, TEE, w || 26); }
  function body() {
    // back to front
    var order = ['kidneys', 'pancreas', 'lungs', 'heart', 'large-intestine', 'small-intestine', 'stomach', 'liver', 'brain', 'skin'];
    return '<svg viewBox="0 0 1600 1000" role="img" aria-label="A young person with the brain, lungs, heart, liver, stomach, pancreas, kidneys and intestines showing in their places"><clipPath id="exdisc"><path d="M200 -200H1400V500H1270A470 470 0 0 1 330 500H200Z"/></clipPath>' +
      C(800, 500, 470, GOLD) + '<g clip-path="url(#exdisc)">' + person() + '</g>' +
      order.map(function (k) { var o = ORGANS[k]; return '<g class="ex-organ" data-go="' + k + '">' + G(G(o.outer, 'scale(' + o.k + ') translate(-200 -200)'), 'translate(' + o.x + ' ' + o.y + ')') + '</g>'; }).join('') + '</svg>';
  }

  /* ---------- organs ---------- */
  var HB = 'M196 374C150 354 62 282 64 198C66 138 118 114 168 132C190 140 206 140 226 130C276 106 340 132 342 198C344 272 262 354 196 374Z';
  var heartTubes = L('M128 156V44', DBLUE, 36) + L('M126 156V44', BLUE, 28) + L('M190 160V96C190 38 276 38 280 98V130', DEEP, 44) + L('M190 160V96C190 40 274 40 278 98V130', RED, 32) + L('M206 52V20M234 40V8M260 48V18', DEEP, 15) + L('M214 168C218 116 250 100 316 92', DBLUE, 38) + L('M214 168C218 116 250 100 316 92', BLUE, 28);
  ORGANS.heart = {
    x: 822, y: 446, k: .25,
    outer: gap(HB) + L('M128 156V60', BLUE, 30) + L('M190 160V96C190 40 274 40 278 98V130', '#e0455f', 32) + P(HB, RED) + clip(HB, P('M262 100C300 190 270 300 180 380H360V100Z', '#e0455f')),
    cut: heartTubes + P(HB, '#b3244d') + clip(HB, P('M262 100C300 190 270 300 180 380H360V100Z', '#9c1c43')) +
      P('M88 204C84 168 116 150 152 160C174 168 178 190 176 212C150 226 116 226 88 204Z', BLUE) + P('M96 238C126 248 158 242 180 232C190 270 196 306 190 336C150 312 108 278 96 238Z', '#339fdb') +
      P('M222 168C250 146 296 152 302 188C302 212 268 222 226 212Z', '#ff8193') + P('M226 236C256 244 286 238 300 226C296 272 258 314 222 336C212 300 216 262 226 236Z', RED) +
      L('M176 214C160 220 136 226 124 232M176 214C172 224 168 232 160 240', CREAM, 6, 'class="ex-valve"') + L('M226 214C244 222 262 224 278 232M226 214C230 226 236 234 246 240', CREAM, 6, 'class="ex-valve"') +
      L('M128 60V190C128 250 150 280 176 296C196 260 196 200 212 170C218 130 250 106 300 96', '#d8f3ff', 5, 'class="ex-dash" stroke-dasharray="3 17"') + L('M300 186C260 180 240 210 248 260C240 290 226 250 208 170C190 120 190 60 236 58C268 58 278 90 278 126', '#ffe0d6', 5, 'class="ex-dash" stroke-dasharray="3 17"') +
      L('M250 130C304 124 334 156 336 206C338 252 306 304 272 330', DEEP, 13) + L('M250 130C304 124 334 156 336 206C338 252 306 304 272 330', '#ff9b7a', 6),
    pins: [[104, 186, 'l', 'Right side: sends blood to the lungs'], [262, 280, 'b', 'Left side: pumps to the whole body'], [236, 52, 't', 'Aorta, the biggest artery']],
    dive: [336, 206, 7], hue: ['#7a1839', '#a32650', '#5c1230'],
    micro: function () {
      var wall = R(-1300, -300, 3600, 1600, '#7a1839');
      function band(y, h, c) { return R(-1300, y, 3600, h, c); }
      wall += band(-20, 60, '#93204a') + band(40, 90, '#b3335c') + band(130, 60, '#d9607a') + band(190, 26, '#ffb3a8') + band(784, 26, '#ffb3a8') + band(810, 60, '#d9607a') + band(870, 90, '#b3335c') + band(960, 60, '#93204a');
      wall += N(38, function (i) { return E(-1250 + i * 95, 85, 34, 9, '#8d1f46') + E(-1210 + i * 95, 915, 34, 9, '#8d1f46'); });
      wall += R(-1300, 216, 3600, 568, '#4d0f2c') + R(-1300, 300, 3600, 400, '#5e1435');
      wall += N(40, function (i) { return E(-1260 + i * 92, 212, 40, 13, '#ffcabd') + E(-1230 + i * 92, 788, 40, 13, '#ffcabd'); });
      var ok = flow(26, [290, 430, 360, 560, 500, 640, 700], 9, function (i, q) { return G(i % 13 === 6 ? wbc(1.1) : rbc(.9 + q() * .5), 'rotate(' + f1(q() * 60 - 30) + ')'); });
      var top = 'M20 206C200 214 250 420 420 440C520 452 620 440 700 380C800 300 860 214 1040 206Z', bot = 'M60 794C220 788 280 640 430 612C540 596 640 610 720 660C800 716 860 790 1000 794Z';
      var ill = P(top, '#e9b84a') + clip(top, N(26, function (i) { return P(blob(120 + (i * 137) % 860, 230 + (i * 61) % 210, 22 + (i * 7) % 22, i + 3), i % 3 ? '#f6d580' : '#cf972b'); })) + L('M20 206C200 214 250 420 420 440C520 452 620 440 700 380C800 300 860 214 1040 206', '#ffcabd', 16) +
        P(bot, '#e9b84a') + clip(bot, N(22, function (i) { return P(blob(140 + (i * 151) % 800, 640 + (i * 43) % 150, 20 + (i * 5) % 20, i + 9), i % 3 ? '#f6d580' : '#cf972b'); })) + L('M60 794C220 788 280 640 430 612C540 596 640 610 720 660C800 716 860 790 1000 794', '#ffcabd', 16) +
        flow(12, [526, 512, 538], 15, function (i, q) { return G(rbc(.8), 'rotate(' + f1(q() * 60 - 30) + ')'); });
      return wall + G(ok, '', 'ok') + G(ill, '', 'ill');
    },
    mpins: [[500, 806, 'b', 'Artery wall'], [560, 430, 'ill', 'Plaque: fat and cholesterol stuck in the wall'], [420, 500, 'ok', 'Red blood cells carrying oxygen']]
  };

  var LL = 'M178 124C152 70 112 58 82 108C40 178 18 270 28 344C32 374 70 374 112 352C152 332 180 322 180 280Z', LR = 'M222 124C248 70 288 58 318 108C360 178 382 270 372 344C368 374 330 374 288 352C256 336 262 304 242 292C226 284 222 268 222 240Z';
  function twigs(x, y, a, len, d, c, q) {
    if (!d) return C(f1(x), f1(y), 8, PINK) + C(f1(x + 9), f1(y + 5), 7, '#ffb7c1') + C(f1(x - 6), f1(y + 9), 7, '#ffb7c1');
    var x2 = x + Math.cos(a) * len, y2 = y + Math.sin(a) * len;
    return twigs(x2, y2, a - .42 - q() * .25, len * .76, d - 1, c, q) + twigs(x2, y2, a + .42 + q() * .25, len * .76, d - 1, c, q) + L('M' + f1(x) + ' ' + f1(y) + 'L' + f1(x2) + ' ' + f1(y2), c, d * 3.4);
  }
  var windpipe = L('M200 -4V108', '#e3b9a0', 36) + L('M200 -4V108', CREAM, 28) + N(7, function (i) { return L('M188 ' + (4 + i * 16) + 'H212', '#e8b99e', 5); }) + L('M200 104C190 132 166 140 142 156M200 104C210 132 234 140 258 156', CREAM, 20);
  ORGANS.lungs = {
    x: 800, y: 428, k: .6,
    outer: P(LL, PINK) + P(LR, PINK) + L('M200 6V108M200 104C190 132 166 140 142 156M200 104C210 132 234 140 258 156', CREAM, 20),
    cut: P(LL, '#f07f98') + P(LR, '#f07f98') + clip(LL, P(LL, '#ffc2cb', 'transform="translate(105 210) scale(.88) translate(-105 -210)"') + G(twigs(142, 156, 2.0, 62, 5, '#fff0e2', rnd(11)) + twigs(142, 156, 2.9, 44, 4, '#fff0e2', rnd(5)))) + clip(LR, P(LR, '#ffc2cb', 'transform="translate(295 210) scale(.88) translate(-295 -210)"') + twigs(258, 156, 1.14, 62, 5, '#fff0e2', rnd(17)) + twigs(258, 156, .3, 44, 4, '#fff0e2', rnd(8))) + windpipe + L('M200 0V104C190 132 166 140 142 156L112 214', '#62cdff', 5, 'class="ex-dash" stroke-dasharray="2 15"') + L('M200 0V104C210 132 234 140 258 156L286 214', '#62cdff', 5, 'class="ex-dash" stroke-dasharray="2 15"'),
    pins: [[200, 40, 'r', 'Windpipe: air comes in here'], [258, 156, 'r', 'Airways split like branches'], [330, 320, 'b', 'Air sacs pass oxygen to your blood']],
    dive: [112, 236, 9], hue: ['#b8476a', '#d9668a', '#8f3057'],
    micro: function () {
      // looking straight down a small airway
      var s = R(-1300, -300, 3600, 1600, '#d9668a');
      var q = rnd(4);
      s += P(blob(500, 500, 470, 3, .1), '#b8476a') + N(4, function (i) { return L(blob(500, 500, 442 - i * 24, 3 + i, .08), i % 2 ? '#d9567c' : '#9c3459', 12, 'class="ok"') + L(blob(500, 500, 442 - i * 30, 3 + i, .08), i % 2 ? '#c94468' : '#8b2347', 24, 'class="ill"'); });
      function lumen(r) { return P(blob(500, 500, r, 6, .1), '#ffb7a8') + P(blob(500, 500, r * .92, 6, .1), '#f08f8c') + P(blob(500, 500, r * .8, 6, .1), '#a83e63') + P(blob(505, 505, r * .6, 7, .1), '#6e2148') + P(blob(512, 512, r * .36, 8, .1), '#3a1033'); }
      var hairs = N(44, function (i) { var a = i / 44 * 6.283; return L('M' + f1(500 + Math.cos(a) * 326) + ' ' + f1(500 + Math.sin(a) * 326) + 'L' + f1(500 + Math.cos(a + .06) * 286) + ' ' + f1(500 + Math.sin(a + .06) * 286), CREAM, 7); });
      function air(n, r) { return N(n, function (i) { var a = i * 2.4; return G(C(0, 0, 15, i % 4 ? '#8fe0ff' : '#fff'), '', 'ex-air', '--ax:' + f1(Math.cos(a) * r) + 'px;--ay:' + f1(Math.sin(a) * r) + 'px;animation-delay:' + f1(-i * 4 / n) + 's'); }); }
      s += G(lumen(340) + G(hairs, '', 'ex-hairs') + G(air(26, 300), 'translate(500 500)'), '', 'ok');
      s += G(lumen(190) + P(blob(400, 420, 90, 2, .3), '#d9d46a') + P(blob(400, 414, 66, 2, .3), '#ece892') + P(blob(610, 590, 74, 5, .3), '#d9d46a') + P(blob(606, 584, 52, 5, .3), '#ece892') + P(blob(604, 410, 44, 8, .3), '#d9d46a') + G(air(7, 70), 'translate(500 510)'), '', 'ill');
      return s;
    },
    mpins: [[500, 190, 'ok', 'Tiny hairs sweep out dust'], [530, 540, 'ok', 'Air has lots of room'], [400, 400, 'ill', 'Sticky mucus'], [690, 300, 'ill', 'Muscle squeezes and the wall swells']]
  };

  var BR = 'M58 232C26 200 38 140 84 124C92 82 140 60 182 74C214 48 274 54 298 88C346 92 378 136 366 184C386 224 356 264 316 262C300 284 262 288 240 272C210 292 160 288 140 266C106 276 70 264 58 232Z';
  var folds = 'M92 150C120 130 140 150 130 176C122 200 96 196 84 214M150 98C176 96 184 120 170 140C158 160 182 176 200 160M214 84C240 88 246 112 228 128C216 142 232 160 252 150M282 98C300 116 290 140 270 144M322 126C340 146 330 168 306 168C284 170 282 194 302 204M352 196C340 214 318 210 316 232M112 236C136 218 160 226 164 246M186 200C210 188 236 198 232 222C230 240 206 244 196 258M262 190C276 210 262 232 270 250';
  var brainBack = L('M224 262C236 300 226 340 214 396', '#e8b27e', 34) + E(296, 280, 66, 42, '#d9577a') + N(5, function (i) { return L('M' + (246 + i * 5) + ' ' + (264 + i * 11) + 'Q300 ' + (252 + i * 13) + ' ' + (348 - i * 5) + ' ' + (266 + i * 10), '#ffb0bd', 4); });
  ORGANS.brain = {
    x: 796, y: 108, k: .27,
    outer: P(BR, PINK) + L('M92 150C120 130 140 150 130 176C122 200 96 196 84 214M214 84C240 88 246 112 228 128C216 142 232 160 252 150M322 126C340 146 330 168 306 168C284 170 282 194 302 204M186 200C210 188 236 198 232 222C230 240 206 244 196 258', '#e0607c', 13),
    cut: brainBack + clip(BR, R(0, 0, 400, 400, '#ff7b8c') + P('M160 40H300C306 120 280 160 262 186L176 190C200 140 180 90 160 40Z', '#ffbcc2') + P('M300 40H420V300H300C270 250 256 210 262 184C284 150 302 110 300 40Z', '#ff9aa8') + P('M90 220C130 180 220 178 290 190C310 230 290 300 240 300H80Z', '#e0607c')) + L(folds, INK, 6, 'opacity=".28"') + L('M224 330C220 300 190 280 176 238C168 210 190 180 214 160M176 238C150 230 130 214 120 190', DEEP, 9) + L('M224 330C220 300 190 280 176 238C168 210 190 180 214 160', '#ff9b7a', 3),
    pins: [[96, 150, 'l', 'Front: planning and choices'], [226, 92, 't', 'Top: touch'], [346, 160, 'r', 'Back: sight'], [312, 296, 'b', 'Cerebellum: balance']],
    dive: [176, 238, 7], hue: ['#4a2b94', '#6a3fb8', '#331c70'],
    micro: function () {
      var s = R(-1300, -300, 3600, 1600, '#2e1a6b'), q = rnd(21);
      var at = [[-780, 260], [-360, 420], [40, 210], [420, 400], [840, 200], [1240, 380], [1660, 220]];
      function net(c, c2, cls, from, to) {
        var o = '';
        at.forEach(function (p, i) {
          if (i < from || i > to) return;
          var x = p[0], y = p[1], nx = at[i + 1];
          if (nx) { var d = 'M' + x + ' ' + y + 'C' + (x + 160) + ' ' + (y + 120) + ' ' + (nx[0] - 200) + ' ' + (nx[1] - 120) + ' ' + (nx[0] - 70) + ' ' + nx[1]; o += L(d, c2, 26) + L(d, c, 15) + (cls ? L(d, '#fff6c9', 13, 'class="ex-spark" pathLength="100" stroke-dasharray="4 96" style="animation-delay:' + -i * .37 + 's"') : ''); }
          o += L('M' + x + ' ' + y + 'l-120 -90m34 26l-14 -70M' + x + ' ' + y + 'l-20 -150m8 60l50 -56M' + x + ' ' + y + 'l-110 90m30 -24l-6 70M' + x + ' ' + y + 'l90 -120m-20 28l74 4', c, 17);
          o += P(blob(x, y, 72, i + 2, .2), c) + C(x - 4, y + 2, 32, c2) + C(x - 10, y - 4, 13, cls ? '#fff6c9' : '#8e8aa3');
        });
        return o;
      }
      var tube = R(-1300, 640, 3600, 230, '#ffb3a8') + R(-1300, 664, 3600, 182, '#8d1f46');
      s += L('M40 640V430M420 640V520M840 640V360M-360 640V540M1240 640V500', '#ff8d9b', 26) + tube;
      s += G(net(GOLD, TANG, 1, 0, 6) + flow(20, [710, 790, 750], 9, function (i, w) { return G(rbc(.75), 'rotate(' + f1(w() * 60 - 30) + ')'); }), '', 'ok');
      var clot = P(blob(330, 755, 128, 4, .22, 1.35), '#6d1433') + N(12, function (i) { return G(rbc(.55), 'translate(' + (220 + (i * 71) % 230) + ' ' + (690 + (i * 43) % 130) + ') rotate(' + i * 40 + ')'); }) + L('M200 700Q330 800 460 690M190 800Q340 700 480 820M250 660Q300 780 420 850', '#ffe0a8', 6);
      s += G(net(GOLD, TANG, 1, 0, 2) + net('#77748f', '#565270', 0, 3, 6) + N(9, function (i) { return G(rbc(.75), 'translate(' + (-1150 + i * 140) + ' ' + (715 + (i * 37) % 76) + ') rotate(' + i * 33 + ')', '', ''); }) + clot, '', 'ill');
      return s;
    },
    mpins: [[420, 400, 'ok', 'Nerve cells passing messages'], [600, 750, 'ok', 'Blood brings oxygen'], [330, 750, 'ill', 'A clot blocks the way'], [840, 200, 'ill', 'Cells past the clot run out of oxygen']]
  };

  var LV = 'M22 176C16 112 86 84 170 92C250 98 344 108 384 138C392 170 334 214 272 234C214 252 188 302 120 320C58 332 24 284 22 176Z';
  ORGANS.liver = {
    x: 768, y: 556, k: .44,
    outer: gap(LV) + P(LV, '#b8364f') + clip(LV, P('M20 230C120 300 240 200 400 130V340H20Z', '#9a2743')),
    cut: E(196, 276, 24, 40, MINT, 'transform="rotate(-24 196 276)"') + P(LV, '#8a2c2f') + P(LV, '#d06a55', 'transform="translate(180 200) scale(.92) translate(-180 -196)"') +
      L('M210 300C214 250 206 220 190 190M190 190C150 170 110 176 70 160M190 190C230 170 290 160 340 146M130 172C120 200 116 230 100 262M130 172C126 150 130 134 140 120M250 168C252 190 246 206 240 220M290 158C290 146 296 136 306 128M84 164C70 180 60 200 58 220', BLUE, 13) + L('M222 300C226 250 218 220 202 184M202 184C160 158 110 162 72 146M202 184C240 160 290 150 346 138M130 162C120 190 104 210 92 242M250 160C262 176 262 196 254 210', RED, 6) + L('M200 300C200 250 190 226 176 200C150 186 120 190 96 200', MINT, 5),
    pins: [[300, 156, 'r', 'Vessels bring food-rich blood'], [190, 296, 'b', 'Gallbladder: stores bile'], [70, 160, 'l', 'Right lobe']],
    dive: [104, 226, 8], hue: ['#7d2f3a', '#a5483f', '#5a1f30'],
    micro: function () {
      var s = R(-1300, -300, 3600, 1600, '#5a1f30'), o = '', fat = '', r = 118, q = rnd(8), n = 0;
      for (var j = -2; j < 9; j++) for (var i = -8; i < 14; i++) {
        if (j === 3) continue;
        var x = i * r * 1.8 + (j & 1 ? r * .9 : 0), y = j * r * 1.52 - 34, d = 'M' + N(6, function (k) { var a = k * 1.0472 + .5236; return (k ? 'L' : '') + f1(x + Math.cos(a) * r * .9) + ' ' + f1(y + Math.sin(a) * r * .9); }) + 'Z';
        n++;
        o += '<path d="' + d + '" fill="' + (n % 3 ? '#d9745a' : '#cf6750') + '" stroke="' + (n % 3 ? '#d9745a' : '#cf6750') + '" stroke-width="22" stroke-linejoin="round"/>' + C(f1(x - 8), f1(y + 4), 32, '#7d2f5a') + C(f1(x - 14), f1(y - 2), 12, '#b05a86') + N(4, function (k) { return E(f1(x + Math.cos(k * 1.7 + n) * 66), f1(y + Math.sin(k * 1.7 + n) * 62), 14, 7, '#f7a382', 'transform="rotate(' + (k * 50) + ' ' + f1(x + Math.cos(k * 1.7 + n) * 66) + ' ' + f1(y + Math.sin(k * 1.7 + n) * 62) + ')"'); });
        if (n % 5) fat += C(f1(x + 26), f1(y - 24), f1(44 + q() * 20), '#ffd76a') + C(f1(x + 14), f1(y - 38), 12, '#fff2c4') + C(f1(x - 46), f1(y + 40), f1(24 + q() * 12), '#ffd76a') + C(f1(x + 44), f1(y + 52), f1(14 + q() * 10), '#ffe08c');
      }
      s += o + R(-1300, 424, 3600, 176, '#ff9b8d') + R(-1300, 442, 3600, 140, '#8d1f46');
      s += G(fat, '', 'ill') + flow(18, [476, 548, 512], 11, function (k, w) { return G(rbc(.62), 'rotate(' + f1(w() * 60 - 30) + ')'); });
      return s;
    },
    mpins: [[320, 330, 'ok', 'Liver cells clean and store'], [560, 512, 'ok', 'Blood gets filtered here'], [330, 300, 'ill', 'Fat drops crowd the cells']]
  };

  var ST = 'M186 6C190 60 186 84 200 94C238 58 332 84 336 180C340 282 272 342 190 338C150 336 128 338 108 354C92 366 68 346 76 322C90 288 130 284 160 278C206 268 214 230 196 196C176 160 152 130 154 6Z';
  ORGANS.stomach = {
    x: 852, y: 552, k: .3,
    outer: gap(ST, 34) + P(ST, '#ffc2a6') + clip(ST, P('M280 70C330 160 300 290 180 320L100 360H360V60Z', '#ffab8a')),
    cut: P(ST, '#ffb0ba') + '<g>' + clip(ST, P('M190 200C230 190 300 214 340 196V360H100L70 330C90 290 130 286 160 280C206 268 214 230 190 200Z', '#ffd95e') + N(7, function (i) { return L('M' + (216 + i * 16) + ' ' + (110 + i * 8) + 'C' + (240 + i * 14) + ' ' + (170 + i * 10) + ' ' + (236 + i * 4) + ' ' + (230 + i * 14) + ' ' + (190 - i * 4) + ' ' + (290 + i * 5), '#f08fa0', 6, 'opacity=".55"'); }) + C(250, 236, 14, DMINT) + R(210, 262, 26, 20, TANG, 6) + C(286, 252, 11, RED) + C(180, 304, 9, DMINT) + N(6, function (i) { return C(204 + i * 20, 290 - i * 8, 5, '#fff6c9', 'class="ex-bub" style="animation-delay:' + -i * .5 + 's"'); }) + L(ST, '#e55d7c', 36) + L(ST, '#c9436a', 12)) + '</g>',
    pins: [[170, 50, 'l', 'Food arrives from your mouth'], [262, 236, 'l', 'Acid breaks food down'], [92, 334, 'b', 'Way out to the small intestine']],
    dive: [326, 230, 8], hue: ['#a8325c', '#c94a72', '#7c2148'],
    micro: function () {
      var s = R(-1300, -300, 3600, 1600, '#a8325c') + R(-1300, -300, 3600, 880, '#f2b53a') + R(-1300, -300, 3600, 420, '#ffcb52');
      s += N(30, function (i) { return C(-1250 + (i * 263) % 3500, 60 + (i * 97) % 330, 9 + i % 4 * 5, '#fff2bd', 'class="ex-bub" style="animation-delay:' + -i * .4 + 's"'); });
      function cells(hole) {
        return N(32, function (i) { var x = -1290 + i * 112; if (hole && x > 300 && x < 700) return ''; return R(x, 560, 104, 250, i % 2 ? '#ff93a3' : '#ff8295', 34) + E(x + 52, 740, 26, 32, '#b3335c') + E(x + 52, 610, 28, 20, '#ffd3d9'); }) + N(16, function (i) { var x = -1210 + i * 224; if (hole && x > 220 && x < 700) return ''; return R(x, 640, 40, 210, '#7c2148', 20); });
      }
      s += R(-1300, 800, 3600, 60, '#d9567c') + R(-1300, 860, 3600, 500, '#8f2850') + L('M-1300 930Q-600 890 100 930T1500 920T2300 930', RED, 30) + L('M-1300 990Q-600 960 100 1000T1500 980T2300 990', BLUE, 24);
      s += G(cells(0) + P('M-1300 470Q-1200 440 -1100 470T-900 470T-700 470T-500 470T-300 470T-100 470T100 470T300 470T500 470T700 470T900 470T1100 470T1300 470T1500 470T1700 470T1900 470T2100 470T2300 470V590H-1300Z', '#8ff0dc', 'opacity=".92"') + N(14, function (i) { return C(-1200 + i * 250, 530, 12, '#d6fff5'); }) +
        N(18, function (i) { return G(C(0, 0, 17, TANG) + C(-5, -5, 5, '#fff2bd'), 'translate(' + (-1180 + i * 197) + ' 440)', '', '').replace('<circle', '<circle class="ex-hop" style="animation-delay:' + -i * .33 + 's"').replace('<circle cx="-5"', '<circle class="ex-hop" style="animation-delay:' + -i * .33 + 's" cx="-5"'); }), '', 'ok');
      function bug(x, y, a) { return G(G(L('M-60 0Q-40 -26 -20 0T20 0T60 0', '#5b3fa8', 24) + L('M60 0q24 -20 40 0t36 0M60 4q20 20 44 12', '#5b3fa8', 5), '', 'ex-wig'), 'translate(' + x + ' ' + y + ') rotate(' + a + ')'); }
      s += G(cells(1) + P('M-1300 480Q-1000 450 -700 480T-200 480Q100 470 200 560L250 590H-1300ZM780 590Q860 480 1100 480T1700 480T2300 480V590Z', '#8ff0dc', 'opacity=".85"') + P('M230 570C300 580 320 700 360 800C420 900 590 900 640 800C690 700 700 580 800 570V480H230Z', '#f2b53a') + L('M230 578C300 580 320 700 360 800C420 900 590 900 640 800C690 700 700 580 800 578', '#d81f3f', 34) + L('M250 590C310 600 336 710 376 796C430 876 580 876 626 796C672 700 690 600 780 590', '#ffd0a0', 10) + bug(430, 720, 30) + bug(560, 780, -20) + bug(120, 540, 8) + bug(900, 535, -14), '', 'ill');
      return s;
    },
    mpins: [[180, 300, 'ok', 'Strong acid'], [620, 530, 'ok', 'Slippery mucus shields the wall'], [500, 850, 'ill', 'Ulcer: a sore where the shield broke'], [120, 540, 'ill', 'H. pylori bacteria']]
  };

  var PA = 'M34 204C30 144 86 126 122 154C170 148 262 148 366 112C392 108 398 144 378 160C322 204 240 226 172 230C156 268 126 304 86 292C50 280 38 250 34 204Z';
  ORGANS.pancreas = {
    x: 806, y: 622, k: .37,
    outer: gap(PA) + P(PA, GOLD),
    cut: P(PA, DGOLD) + P(PA, '#ffe08c', 'transform="translate(200 196) scale(.93 .86) translate(-200 -196)"') + L('M52 232C90 214 140 194 200 186C260 178 320 158 366 134M110 212L100 172M150 198L156 166M200 186L210 162M250 178L262 212M300 164L292 138M170 192L176 222M96 218L104 262', DMINT, 8) + N(11, function (i) { var x = [76, 128, 134, 186, 232, 236, 276, 314, 346, 82, 150][i], y = [190, 180, 240, 206, 170, 206, 152, 176, 146, 256, 214][i]; return C(x, y, 9, '#8f3fa3') + C(x - 3, y - 3, 4, '#d9a2e6'); }),
    pins: [[300, 164, 't', 'Tubes carry digestive juice'], [82, 256, 'b', 'Head: sits beside the intestine'], [366, 134, 'r', 'Tail']],
    dive: [186, 206, 8], hue: ['#7d5a12', '#a87a1c', '#5c3f10'],
    micro: function () {
      var s = R(-1300, -300, 3600, 1600, '#c98a12'), q = rnd(12), i;
      s += P(blob(500, 400, 440, 3, .1, 1.25), '#ffe9b0');
      var pos = [], tries = 0;
      while (pos.length < 27 && tries++ < 3000) { var a = q() * 6.283, m = Math.sqrt(q()) * 340, x = 500 + Math.cos(a) * m * 1.32, y = 400 + Math.sin(a) * m; if (pos.every(function (p) { return Math.hypot(p[0] - x, p[1] - y) > 112; })) pos.push([x, y]); }
      function key(x, y, k) { return G(P('M0 -15L13 -7V7L0 15L-13 7V-7Z', '#7ff0ff') + C(0, 0, 5, '#1d7fa0'), 'translate(' + f1(x) + ' ' + f1(y) + ')').replace('<g ', '<g data-k="' + k + '" '); }
      var ok = '', ill = '';
      pos.forEach(function (p, k) {
        var beta = k % 5 !== 0, c = beta ? '#a953c4' : '#ff8f3f', d = beta ? '#7a2f95' : '#d9681a';
        ok += P(blob(p[0], p[1], 64, k + 5, .12), c) + C(f1(p[0]), f1(p[1]), 25, d);
        if (beta) { ok += N(5, function (j) { return C(f1(p[0] + Math.cos(j * 1.25 + k) * 42), f1(p[1] + Math.sin(j * 1.25 + k) * 42), 6, '#7ff0ff'); }); }
        if (!beta || k % 6 === 1) ill += P(blob(p[0], p[1], 64, k + 5, .12), c) + C(f1(p[0]), f1(p[1]), 25, d);
        else ill += L(blob(p[0], p[1], 56, k + 5, .3), '#b9a58c', 7, 'stroke-dasharray="16 18"') + P(blob(p[0], p[1], 22, k, .5), '#cdb99c');
      });
      ok += N(16, function (k) { return '<g class="ex-drop" style="animation-delay:' + f1(-k * .31) + 's">' + key(90 + (k * 97) % 860, 690, k) + '</g>'; });
      ill += N(7, function (k) { var p = pos[(k * 4 + 1) % pos.length]; return G(G(wbc(.95), '', 'ex-wig'), 'translate(' + f1(p[0] + 40) + ' ' + f1(p[1] + 34) + ')'); });
      s += R(-1300, 800, 3600, 190, '#ffb3a8') + R(-1300, 822, 3600, 146, '#8d1f46');
      s += flow(14, [860, 925], 10, function (k, w) { return G(rbc(.62), 'rotate(' + f1(w() * 60 - 30) + ')'); }) + G(ok + flow(14, [880, 910, 850], 8, function (k) { return key(0, 0, k); }), '', 'ok');
      s += G(ill + flow(16, [850, 900, 940], 11, function () { return R(-14, -14, 28, 28, '#fff', 6) + R(-14, 4, 28, 10, '#dccfe6', 4); }), '', 'ill');
      return s;
    },
    mpins: [[540, 330, 'ok', 'Beta cells make insulin'], [420, 760, 'ok', 'Insulin drops into the blood'], [540, 330, 'ill', 'Beta cells are missing'], [640, 894, 'ill', 'Sugar piles up in the blood']]
  };

  var BN = 'M112 86C48 84 28 164 44 232C58 296 124 296 140 252C150 222 120 214 120 188C120 162 152 150 150 120C148 98 132 88 112 86Z';
  function mir(s) { return G(s, 'translate(400 0) scale(-1 1)'); }
  var bean = P(BN, DEEP) + clip(BN, P('M30 200C60 260 110 270 150 236V310H20Z', '#93204a') + L('M62 200C54 160 66 122 96 106', '#ef6b86', 11));
  var plumb = L('M212 40V360', RED, 24) + L('M184 40V360', BLUE, 24) + L('M212 176C240 170 260 178 284 184', RED, 11) + L('M212 176C180 168 150 176 122 180', RED, 11) + L('M184 196C160 192 140 192 122 196M184 196C220 192 250 192 280 196', BLUE, 11) + L('M124 208C160 240 156 320 150 392M276 208C240 240 244 320 250 392', GOLD, 12);
  ORGANS.kidneys = {
    x: 800, y: 622, k: .56,
    outer: P(BN, '#d94a8c') + mir(P(BN, '#d94a8c')),
    cut: plumb + bean + mir(P(BN, '#93204a') + P(BN, '#ff9b8d', 'transform="translate(92 188) scale(.86 .9) translate(-90 -188)"') + N(6, function (i) { return G(P('M0 0L-19 -46Q0 -58 19 -46Z', DEEP) + L('M-6 -40L0 -8M6 -40L0 -8', '#ff9b8d', 2), 'translate(' + [104, 90, 84, 86, 94, 108][i] + ' ' + [146, 160, 180, 200, 218, 232][i] + ') rotate(' + [10, -38, -72, -106, -140, -178][i] + ')'); }) + P('M98 150C88 170 88 206 104 228C120 226 128 212 124 190C126 168 116 152 98 150Z', GOLD)) + L('M276 208C240 240 244 320 250 392', '#fff2bd', 4, 'class="ex-dash" stroke-dasharray="2 16"'),
    pins: [[212, 60, 't', 'Blood comes in to be cleaned'], [90, 130, 'l', 'You have two, each about fist-sized'], [250, 350, 'r', 'Waste leaves as pee']],
    dive: [352, 160, 6], hue: ['#6e1a45', '#93265a', '#4d1033'],
    micro: function () {
      var s = R(-1300, -300, 3600, 1600, '#93265a'), q = rnd(33);
      s += L('M-1300 120C-700 60 -500 260 -900 460S-400 900 -1300 940', '#c95c8c', 70) + L('M2300 160C1700 60 1500 320 1900 520S1500 900 2300 1000', '#c95c8c', 70);
      // cup, tube out, tuft of vessels
      var tube = 'M500 820C520 900 640 880 720 900S900 1010 960 1200';
      s += L(tube, '#ffd9a8', 150) + L(tube, '#e0a860', 112) + C(500, 470, 392, '#ffd9a8') + C(500, 470, 366, '#e0a860') + L('M500 800V900', '#e0a860', 104);
      s += L('M-1300 420C-600 330 -200 260 330 300', '#ffb3a8', 110) + L('M-1300 420C-600 330 -200 260 330 300', '#8d1f46', 78) + L('M-1300 620C-700 560 -200 400 330 380', '#ffb3a8', 84) + L('M-1300 620C-700 560 -200 400 330 380', '#8d1f46', 56);
      function tuft(c, d) { var o = ''; for (var i = 0; i < 15; i++) { var a = i * 2.4, r = 40 + (i * 13) % 190, x = 505 + Math.cos(a) * r, y = 470 + Math.sin(a) * r; o += L(blob(x, y, 72, i + 4, .3), d, 50) + L(blob(x, y, 72, i + 4, .3), c, 34); } return o; }
      s += G(tuft(RED, DEEP) + N(9, function (i) { var a = i * 2.4, r = 40 + (i * 53) % 190; return L(blob(505 + Math.cos(a) * r, 470 + Math.sin(a) * r, 72, i + 4, .3), '#ffd6cc', 8, 'class="ex-dash" stroke-dasharray="4 40"'); }) +
        N(22, function (i) { var a = i * 1.9; return G(C(0, 0, 10, '#fff2bd'), 'translate(' + f1(500 + Math.cos(a) * 300) + ' ' + f1(470 + Math.sin(a) * 290) + ')', '', '').replace('<circle', '<circle class="ex-bub" style="animation-delay:' + f1(-i * .3) + 's"'); }), '', 'ok');
      s += G(tuft('#a8727c', '#77505f') + N(8, function (i) { var a = i * 1.7 + .4; return P(blob(505 + Math.cos(a) * 150, 470 + Math.sin(a) * 150, 52, i + 2, .4), '#d9c9b8'); }) + N(16, function (i) { var a = i * 2.1; return P(blob(500 + Math.cos(a) * 314, 470 + Math.sin(a) * 300, 22, i, .4), '#7ff0ff', 'class="ex-wig"'); }) + N(4, function (i) { return P(blob(520 + i * 90, 850 + i * 24, 22, i + 3, .4), '#7ff0ff'); }), '', 'ill');
      return s;
    },
    mpins: [[200, 330, 'ok', 'Blood squeezes in'], [560, 470, 'ok', 'A tuft of tiny vessels: the filter'], [700, 900, 'ok', 'Waste drains away'], [505, 400, 'ill', 'Scars block the filter'], [814, 470, 'ill', 'Protein leaks out']]
  };

  var SI = 'M60 84C120 40 176 116 246 74C326 32 376 118 306 146C238 168 190 112 112 152C42 188 72 244 140 218C200 196 240 242 300 208C368 182 380 282 310 288C242 294 200 242 132 288C84 324 122 364 182 344C224 330 262 340 290 372';
  ORGANS['small-intestine'] = {
    x: 800, y: 716, k: .285,
    outer: L(SI, TEE, 64) + L(SI, PINK, 42),
    cut: L(SI, '#d9577a', 60) + L(SI, '#ffc2cb', 46) + L(SI, '#b8476a', 26) + L(SI, '#f08fa0', 26, 'stroke-dasharray="1 9" style="stroke-linecap:butt"') + L(SI, GOLD, 11, 'class="ex-dash" stroke-dasharray="1 28"') + L(SI, MINT, 9, 'class="ex-dash" stroke-dasharray="1 70"'),
    pins: [[70, 80, 'l', 'Food comes in from the stomach'], [316, 146, 'r', 'About 22 feet, folded up'], [290, 368, 'b', 'On to the large intestine']],
    dive: [220, 214, 8], hue: ['#a8456a', '#c95f85', '#7c2c52'],
    micro: function () {
      var s = R(-1300, -300, 3600, 1600, '#7c2c52') + R(-1300, -300, 3600, 500, '#8f3560');
      var q = rnd(3), food = N(46, function (i) { var c = [GOLD, MINT, '#62cdff', TANG][i % 4]; return '<g transform="translate(' + f1(-1200 + q() * 3400) + ' 40)"><g class="ex-sink" style="animation-delay:' + f1(-q() * 9) + 's">' + (i % 2 ? C(0, 0, 17, c) : R(-15, -15, 30, 30, c, 7, 'transform="rotate(20)"')) + '</g></g>'; });
      function villus(x, h, k, bad) {
        var w = 74, y = 900, d = 'M' + (x - w) + ' ' + y + 'V' + (y - h + w) + 'A' + w + ' ' + Math.min(w, h * .8) + ' 0 0 1 ' + (x + w) + ' ' + (y - h + w) + 'V' + y + 'Z';
        return G(P(d, bad ? '#e0607c' : (k % 2 ? '#ff93a3' : '#ffa5b1')) + clip(d, L(d, bad ? '#ffb39c' : '#ffd3d9', 34) + N(Math.floor(h / 46), function (i) { return C(x - w + 9, y - 20 - i * 44, 6, '#c9436a') + C(x + w - 9, y - 20 - i * 44, 6, '#c9436a'); })) + (h > 200 ? L('M' + (x - 20) + ' ' + y + 'V' + (y - h + 90) + 'Q' + x + ' ' + (y - h + 50) + ' ' + (x + 20) + ' ' + (y - h + 90) + 'V' + y, RED, 13) + L('M' + x + ' ' + y + 'V' + (y - h + 110), '#ffe08c', 11) : ''), '', bad ? '' : 'ex-villus', 'transform-origin:' + x + 'px ' + y + 'px;animation-delay:' + f1(-k * .6) + 's');
      }
      s += G(N(20, function (i) { return villus(-1240 + i * 184, 470 + (i * 67) % 130, i); }), '', 'ok') + G(N(20, function (i) { return villus(-1240 + i * 184, 130 + (i * 37) % 60, i, 1); }), '', 'ill') + food;
      s += R(-1300, 880, 3600, 70, '#d9577a') + R(-1300, 950, 3600, 400, '#a8325c') + L('M-1300 990H2300', RED, 34);
      return s;
    },
    mpins: [[418, 480, 'ok', 'Villi: tiny fingers that soak up food'], [780, 200, 'ok', 'Nutrients'], [416, 780, 'ill', 'Flattened villi can’t reach the food']]
  };

  var LI = 'M92 316V112C92 82 112 74 132 86C182 114 232 114 270 86C298 68 314 84 314 112V276C314 322 268 300 244 318C224 334 214 352 214 384';
  ORGANS['large-intestine'] = {
    x: 800, y: 710, k: .56,
    outer: L(LI, TEE, 64) + L(LI, TANG, 46),
    cut: L('M92 330Q84 352 98 368', DTANG, 13) + L(LI, DTANG, 50) + L(LI, DTANG, 62, 'stroke-dasharray="1 32"') + L(LI, '#ffcf9f', 36) + L(LI, '#ffcf9f', 47, 'stroke-dasharray="1 32"') + L(LI, '#a8672e', 20, 'class="ex-dash slow" stroke-dasharray="14 34"') + N(7, function (i) { return L('M' + (100 + i % 2 * 10) + ' ' + (130 + i * 26) + 'h-34', '#62cdff', 5, 'class="ex-seep" style="animation-delay:' + -i * .4 + 's"'); }),
    pins: [[66, 200, 'l', 'Water soaks back into your body'], [200, 108, 't', 'Colon'], [214, 372, 'b', 'Rectum: the way out']],
    dive: [328, 200, 8], hue: ['#a34a1a', '#c9652a', '#7a3312'],
    micro: function () {
      var s = R(-1300, -300, 3600, 1600, '#7a3312') + R(-1300, -300, 3600, 900, '#8f431c'), q = rnd(9);
      function wall(bad) { return R(-1300, 640, 3600, 720, bad ? '#d8344f' : '#ff9e62') + N(17, function (i) { var x = -1230 + i * 220; return P('M' + (x - 56) + ' 640C' + (x - 20) + ' 660 ' + (x - 30) + ' 700 ' + (x - 30) + ' 860A30 30 0 0 0 ' + (x + 30) + ' 860C' + (x + 30) + ' 700 ' + (x + 20) + ' 660 ' + (x + 56) + ' 640Z', bad ? '#7c1230' : '#7a3312'); }) + N(17, function (i) { var x = -1120 + i * 220; return N(3, function (j) { return R(x - 66 + j * 46, 650, 40, 74, bad ? '#f0627a' : '#ffc194', 14) + C(x - 46 + j * 46, 700, 8, bad ? '#8f1533' : '#c9652a'); }); }) + L('M-1300 960Q-700 920 0 960T1200 950T2300 960', bad ? '#ff2f4d' : RED, bad ? 54 : 26); }
      function germ(i, c) { return G(i % 3 === 0 ? R(-42, -15, 84, 30, c, 15) + L('M-20 -4H14', '#fff', 5, 'opacity=".5"') : i % 3 === 1 ? C(-17, 0, 20, c) + C(17, 0, 20, c) : L('M-40 0Q-20 -20 0 0T40 0', c, 20), 'rotate(' + (i * 47) % 180 + ')'); }
      s += G(wall(0) + N(30, function (i) { return G(G(germ(i, [MINT, '#62cdff', GOLD, '#d9a2e6'][i % 4]), '', 'ex-wig', 'animation-delay:' + -i * .3 + 's'), 'translate(' + f1(-1200 + (i * 331) % 3400) + ' ' + f1(230 + q() * 350) + ')'); }) + N(12, function (i) { return '<g transform="translate(' + (-1120 + i * 220) + ' 590)">' + P('M0 -26Q20 4 0 16Q-20 4 0 -26Z', '#7ff0ff', 'class="ex-sinkw" style="animation-delay:' + -i * .5 + 's"') + '</g>'; }), '', 'ok');
      s += G(wall(1) + N(4, function (i) { var x = -760 + i * 620; return P('M' + (x - 170) + ' 636Q' + (x - 90) + ' 770 ' + x + ' 776T' + (x + 170) + ' 636Z', '#6d1028') + L('M' + (x - 170) + ' 640Q' + (x - 90) + ' 770 ' + x + ' 776T' + (x + 170) + ' 640', '#ffe0a8', 14); }) + N(16, function (i) { return G(G(wbc(.72), '', 'ex-wig', 'animation-delay:' + -i * .4 + 's'), 'translate(' + (-1180 + (i * 377) % 3350) + ' ' + (560 + (i * 83) % 330) + ')'); }) + N(9, function (i) { return G(germ(i, '#b9a58c'), 'translate(' + (-1100 + i * 390) + ' ' + (300 + (i * 97) % 220) + ')'); }), '', 'ill');
      return s;
    },
    mpins: [[360, 400, 'ok', 'Helpful bacteria finish off fibre'], [640, 690, 'ok', 'Smooth lining pulls in water'], [480, 740, 'ill', 'Ulcers: open sores'], [705, 640, 'ill', 'Immune cells attack by mistake']]
  };

  function block() {
    var hair = L('M286 236C280 160 300 110 316 60', HAIR, 9);
    return R(0, 0, 400, 400, '#8bddff') + R(0, 96, 400, 24, '#e0ac84') + R(0, 118, 400, 62, SKIN) + N(3, function (j) { return N(15, function (i) { return R(-10 + i * 29 + j * 9, 124 + j * 19, 24, 14, j === 2 ? '#a8633f' : '#dda377', 7) + C(2 + i * 29 + j * 9, 131 + j * 19, 3, '#8a4d2e'); }); }) +
      P('M0 180Q25 196 50 180T100 180T150 180T200 180T250 180T300 180T350 180T400 180V310H0Z', '#ff9aa8') + R(0, 300, 400, 110, '#ffd76a') + N(13, function (i) { return C(16 + i * 32, 322 + i % 2 * 34, 20, '#ffe9a6'); }) +
      P('M270 180C272 240 262 262 286 276C310 262 300 240 302 180Z', '#b8476a') + hair + L('M0 262Q90 236 160 262T400 250', RED, 9) + L('M0 280Q90 254 160 280T400 268', BLUE, 8) + L('M70 262Q64 220 80 196Q92 220 88 258', RED, 5) + L('M350 252Q340 220 354 196Q366 220 362 250', RED, 5) + L('M190 118C184 160 200 190 190 220q-20 14 0 24q22 10 0 20', '#62cdff', 6);
  }
  var LENS = 'M200 10A190 190 0 1 1 199.900 10Z';
  ORGANS.skin = {
    x: 1016, y: 612, k: .19,
    outer: C(200, 200, 200, CREAM) + clip(LENS, R(0, 0, 400, 130, '#8bddff') + R(0, 130, 400, 80, '#e0a07a') + R(0, 210, 400, 100, PINK) + R(0, 310, 400, 90, GOLD)),
    cut: C(200, 200, 200, CREAM) + clip(LENS, block()),
    pins: [[330, 30, 't', 'Hair'], [70, 150, 'l', 'Outer layer: new skin cells are made here'], [320, 260, 'r', 'Blood vessels and nerves'], [140, 340, 'b', 'Fat keeps you warm']],
    dive: [206, 160, 7], hue: ['#1e6f8a', '#2a8fae', '#14506e'],
    micro: function () {
      var s = R(-1300, -300, 3600, 1600, '#0f5a66'), q = rnd(14), pts = [], r = 104;
      for (var j = -2; j < 9; j++) for (var i = -8; i < 14; i++) pts.push([i * r * 1.86 + (j & 1 ? r * .93 : 0) + (q() - .5) * 16, j * r * 1.6 - 20 + (q() - .5) * 16, i, j]);
      function cell(x, y, k, c, d) { return P(blob(x, y, r, k + 2, .1), c) + P(blob(x + 4, y + 4, 40, k + 6, .1), d) + C(f1(x - 8), f1(y - 6), 12, '#bff5e6') + E(f1(x - 56), f1(y + 34), 17, 8, TANG) + E(f1(x + 54), f1(y - 42), 17, 8, TANG); }
      var ill = '', ok = '';
      pts.forEach(function (p, k) {
        var near = Math.hypot(p[0] - 520, (p[1] - 460) * 1.1), one = cell(p[0], p[1], k, k % 3 ? MINT : '#33c6a5', '#0f7f74');
        if (near > 330) s += one; else if (near > 80) ok += one;
      });
      ok += G(P('M330 440C330 330 470 320 520 390C570 320 710 330 710 440C710 550 570 560 520 490C470 560 330 550 330 440Z', '#7ff0d6') + L('M400 400l22 34M400 436l22 -34M424 456l20 28M420 484l22 -30M618 400l22 34M618 436l22 -34M600 456l20 28M598 484l22 -30', PLUM, 12) + L('M450 440H590', '#bff5e6', 5, 'stroke-dasharray="12 12"'), '', 'ex-split');
      for (var n = 0; n < 34; n++) { var a = n * 2.4, m = Math.sqrt(n / 34) * 350; ill += P(blob(520 + Math.cos(a) * m, 460 + Math.sin(a) * m * .92, 74 + (n * 17) % 34, n + 9, .5), n % 3 ? '#a8627f' : '#8d4a6c', 'class="ex-grow" style="animation-delay:' + f1(n * .05) + 's"') + P(blob(524 + Math.cos(a) * m, 462 + Math.sin(a) * m * .92, 40 + (n * 11) % 16, n + 3, .5), '#4d2447', 'class="ex-grow" style="animation-delay:' + f1(n * .05) + 's"'); }
      return s + G(ok, '', 'ok') + G(ill, '', 'ill');
    },
    mpins: [[520, 440, 'ok', 'One cell copying itself into two'], [160, 260, 'ok', 'Neighbours stay in neat rows'], [520, 460, 'ill', 'Cells that won’t stop copying: a tumour']]
  };

  /* the plain circle each organ sits on */
  var DISC = { heart: TEE, lungs: '#45b5ee', brain: MINT, liver: '#45b5ee', stomach: TEE, pancreas: TEE, kidneys: MINT, 'large-intestine': '#45b5ee', 'small-intestine': TEE, skin: TEE };
  // The body holds a copy of these outlines too, and is hidden while an organ shows, so this copy needs its own ids
  function organ(k) { var o = ORGANS[k]; return ('<svg viewBox="0 0 400 400" aria-hidden="true"><g class="ex-outer">' + o.outer + '</g><g class="ex-cut">' + o.cut + '</g></svg>').replace(/(id="|url\(#)ex(\d+)/g, '$1exo$2'); }
  function micro(k) { return '<svg viewBox="0 0 1000 1000" aria-hidden="true">' + ORGANS[k].micro() + '</svg>'; }
  window.ThriveBody = { organs: ORGANS, body: body, organ: organ, micro: micro, disc: DISC, rbc: rbc };
})();
