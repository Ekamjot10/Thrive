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
      return '<g transform="translate(0 ' + f1(y) + ')"><g class="ex-flow ' + (cls || '') + '" style="animation-duration:' + f1(t) + 's;animation-delay:' + f1(-i / n * t) + 's">' + make(i, q) + '</g></g>';
    });
  }
  var RED = '#ff5d73', DEEP = '#c42a55', BLUE = '#45b5ee', DBLUE = '#2a7fc0', PINK = '#ff9aa8', ROSE = '#e56a88', GOLD = '#ffc93f', DGOLD = '#e0a01e', MINT = '#3fd6b4', DMINT = '#1ea58c', CREAM = '#fff4e2', TANG = '#ff8f3f', DTANG = '#e06f22', PLUM = '#4a2b94', INK = '#1d1145';
  function rbc(s) { return G(E(0, 0, 46, 34, '#e23f58') + E(-2, -3, 42, 29, RED) + E(0, 0, 21, 13, '#d9405a'), 'scale(' + (s || 1) + ')'); }
  function wbc(s) { return G(C(0, 0, 50, '#e9e2ff') + P(blob(4, 2, 26, 5, .3), '#a78be0'), 'scale(' + (s || 1) + ')'); }

  /* ---------- the body ---------- */
  var SKIN = '#c98d62', SK2 = '#b47a50', SK3 = '#dda377', HAIR = '#33241f';
  // One outline for the trunk. The opening follows it, so everything inside sits where it belongs
  var TRUNK = 'M770 262C768 292 742 304 704 312C650 322 622 344 618 392C622 440 646 482 652 540C656 600 640 650 634 712C630 780 634 860 640 1060H792L800 838L808 1060H960C966 860 970 780 966 712C960 650 944 600 948 540C954 482 978 440 982 392C978 344 950 322 896 312C858 304 832 292 830 262Z';
  var OPEN = 'M744 330C690 338 672 362 672 410C676 470 690 500 690 560C690 620 676 660 678 716C682 764 736 790 800 790C864 790 918 764 922 716C924 660 910 620 910 560C910 500 924 470 928 410C928 362 910 338 856 330C830 326 770 326 744 330Z';
  var ORGANS = {}; // filled in below
  function lab() {
    // The room: a scanning studio wide enough for any screen
    var s = R(-1400, -400, 4400, 1260, '#33207a') + R(-1400, 640, 4400, 220, '#2b1a69');
    s += N(23, function (i) { var x = -1400 + i * 190; return R(x, -400, 6, 1040, '#3d2889'); });
    s += R(-1400, 634, 4400, 12, '#4d359f');
    s += P('M-1400 860H3000V1700H-1400Z', '#1f1250') + E(800, 990, 760, 120, '#2a1965');
    // windows with a slow night sky, and shelves
    [[-760, 90], [1720, 90], [-1240, 90], [2200, 90]].forEach(function (w, k) {
      s += R(w[0] - 12, w[1] - 12, 364, 304, '#4d359f', 18) + R(w[0], w[1], 340, 280, '#1c3f86', 10) + C(w[0] + 250, w[1] + 70, 30, '#ffe7a6');
      s += N(9, function (i) { return C(w[0] + 24 + (i * 73 + k * 31) % 290, w[1] + 20 + (i * 47) % 120, 2.6, '#fff', 'class="ex-twinkle" style="animation-delay:' + -i * .7 + 's"'); });
      s += N(7, function (i) { var h = 50 + (i * 53 + k * 29) % 90; return R(w[0] + 8 + i * 47, w[1] + 274 - h, 42, h, i % 2 ? '#152b66' : '#10235a') + R(w[0] + 18 + i * 47, w[1] + 286 - h, 8, 10, GOLD); });
      s += R(w[0] + 166, w[1], 8, 280, '#4d359f');
    });
    // two wall screens with live readings
    function screen(x, y, w, inner) { return R(x - 10, y - 10, w + 20, 200, '#1d1145', 20) + R(x, y, w, 180, '#123a5c', 12) + inner; }
    s += screen(150, 150, 280, L('M170 240H220L236 200L256 284L274 226L286 240H410', MINT, 6, 'class="ex-trace" pathLength="100"') + R(170, 300, 90, 8, '#2f6f93', 4) + R(170, 172, 54, 8, '#2f6f93', 4));
    s += screen(1170, 150, 280, N(7, function (i) { return R(1192 + i * 35, 304 - 40 - (i * 37) % 80, 20, 40 + (i * 37) % 80, [GOLD, '#62cdff', RED][i % 3], 5, 'class="ex-bar" style="animation-delay:' + -i * .5 + 's"'); }));
    // plants on the floor
    [[60, 900], [1540, 900], [-880, 900], [2420, 900]].forEach(function (p) {
      s += G(G(P('M0 0Q-60 -60 -78 -150Q-16 -110 0 0Z', DMINT) + P('M0 0Q60 -70 72 -170Q14 -120 0 0Z', '#26b89c') + P('M0 0Q-26 -110 4 -210Q32 -110 0 0Z', MINT), '', 'ex-sway') + P('M-42 -8H42L32 80H-32Z', TANG) + P('M10 -8H42L32 80H12Z', DTANG), 'translate(' + p + ')');
    });
    // scanner: a tall ring behind the person and a lit platform
    s += L('M520 960V350A280 280 0 0 1 1080 350V960', '#5a41b4', 46) + L('M520 960V350A280 280 0 0 1 1080 350V960', '#8f78e6', 8);
    s += P('M543 960V350A257 257 0 0 1 1057 350V960Z', '#241459');
    s += E(800, 940, 330, 44, '#8f78e6') + E(800, 942, 300, 34, '#150b3a'); // the back of the ring they stand inside
    s += N(6, function (i) { return L('M552 ' + (300 + i * 110) + 'H1048', '#33207a', 3); });
    return s;
  }
  function person() {
    var s = '';
    // arms, behind the trunk
    function arm(m) {
      return G(L('M944 372C988 440 1002 520 1010 596C1014 650 1016 700 1012 742', SKIN, 58) + L('M962 380C1008 460 1022 540 1028 610C1032 660 1032 700 1028 740', SK2, 20) +
        P('M985 740C978 784 984 824 996 850C1006 864 1030 860 1038 838C1046 806 1046 774 1040 738Z', SKIN) + L('M992 770Q972 790 976 818', SKIN, 17) + L('M1008 812V846M1022 812V842', SK2, 3),
      m ? 'translate(1600 0) scale(-1 1)' : '');
    }
    s += arm(0) + arm(1) + P(TRUNK, SKIN);
    s += clip(TRUNK, P('M918 300C1000 400 930 520 938 600C946 700 940 900 930 1060H1000V300Z', SK2) + P('M770 262C780 300 820 300 830 262V250H770Z', SK2));
    s += L('M760 326Q726 318 692 330M840 326Q874 318 908 330', SK2, 4);
    // shorts
    s += P('M633 742C632 800 634 860 638 960H794L800 842L806 960H962C966 860 968 800 967 742C900 812 700 812 633 742Z', '#45b5ee') + clip('M633 742C632 800 634 860 638 960H794L800 842L806 960H962C966 860 968 800 967 742C900 812 700 812 633 742Z', P('M920 700H990V960H912Z', DBLUE) + R(630, 938, 340, 30, '#fff4e2'));
    s += L('M800 842V806', DBLUE, 4);
    // head and hair; the skull opens to show the brain
    s += E(706, 178, 15, 24, SK2) + E(894, 178, 15, 24, SK2) + P('M712 150C708 74 752 48 800 48C848 48 892 74 888 150C890 216 866 272 800 278C734 272 710 216 712 150Z', SKIN);
    s += P('M704 158C694 70 742 26 800 26C858 26 906 70 896 158C892 164 886 164 884 158C884 142 880 134 872 128H728C720 134 716 142 716 158C714 164 708 164 704 158Z', HAIR);
    s += P('M726 134C722 74 758 50 800 50C842 50 878 74 874 134C850 146 750 146 726 134Z', '#2a1550') + L('M726 134C722 74 758 50 800 50C842 50 878 74 874 134C850 146 750 146 726 134Z', CREAM, 5);
    // face
    s += L('M752 166Q764 158 776 165M824 165Q836 158 848 166', HAIR, 5) + G(E(765, 186, 6.5, 9, INK) + E(835, 186, 6.5, 9, INK), '', 'ex-blink') + L('M801 188L796 214H806', SK2, 4) + L('M780 238Q800 254 820 238', INK, 5) + E(742, 214, 13, 8, RED, 'opacity=".28"') + E(858, 214, 13, 8, RED, 'opacity=".28"');
    // the opening: dark inside, ribs and spine far back
    s += P(OPEN, '#2a1550') + clip(OPEN, R(786, 320, 28, 480, '#4a2f86', 10) + N(15, function (i) { return R(780, 330 + i * 32, 40, 20, '#59399c', 8); }) +
      N(6, function (i) { var y = 352 + i * 30, w = 100 + i * 6; return L('M790 ' + y + 'C' + (800 - w * .6) + ' ' + (y - 24) + ' ' + (800 - w) + ' ' + y + ' ' + (800 - w - 16) + ' ' + (y + 44) + 'M810 ' + y + 'C' + (800 + w * .6) + ' ' + (y - 24) + ' ' + (800 + w) + ' ' + y + ' ' + (800 + w + 16) + ' ' + (y + 44), '#4a2f86', 11); }) +
      P('M664 520C720 496 880 496 936 520V536C880 512 720 512 664 536Z', '#6b3f97'));
    return s;
  }
  function body() {
    // back to front
    var order = ['kidneys', 'pancreas', 'lungs', 'heart', 'large-intestine', 'small-intestine', 'stomach', 'liver', 'brain', 'skin'];
    var s = G(lab(), '', 'ex-room') + person();
    var windows = { brain: 'M729 132C725 77 760 53 800 53C840 53 875 77 871 132C848 143 752 143 729 132Z', skin: 0 };
    order.forEach(function (k) { var o = ORGANS[k]; var g = '<g class="ex-organ" data-go="' + k + '">' + G(G(o.outer, 'scale(' + o.k + ') translate(-200 -200)'), 'translate(' + o.x + ' ' + o.y + ')') + '</g>', w = windows[k]; s += w === 0 ? g : clip(w || OPEN, g); });
    s += L(OPEN, CREAM, 7, 'pointer-events="none"');
    s += G(R(556, 0, 488, 5, '#7ff0ff', 2) + R(556, -46, 488, 46, 'url(#exscan)'), '', 'ex-scan');
    // the front of the ring hides their legs
    s += G(P('M470 940A330 44 0 0 0 1130 940V1200H470Z', '#4d359f') + P('M960 978Q1080 966 1130 940V1200H960Z', '#3d2889') + P('M470 940A330 44 0 0 0 1130 940H1100A300 36 0 0 1 500 940Z', '#8f78e6') + L('M520 976A330 44 0 0 0 1080 976', '#7ff0ff', 5, 'transform="translate(0 16)"'), '', 'ex-front');
    return '<svg viewBox="0 0 1600 1000" role="img" aria-label="A person standing in a scanner, with the brain, lungs, heart, liver, stomach, pancreas, kidneys and intestines showing in their places"><defs><linearGradient id="exscan" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#7ff0ff" stop-opacity="0"/><stop offset="1" stop-color="#7ff0ff" stop-opacity=".3"/></linearGradient></defs>' + s + '</svg>';
  }

  /* ---------- organs ---------- */
  var HB = 'M196 374C150 354 62 282 64 198C66 138 118 114 168 132C190 140 206 140 226 130C276 106 340 132 342 198C344 272 262 354 196 374Z';
  var heartTubes = L('M128 156V44', DBLUE, 36) + L('M126 156V44', BLUE, 28) + L('M190 160V96C190 38 276 38 280 98V130', DEEP, 44) + L('M190 160V96C190 40 274 40 278 98V130', RED, 32) + L('M206 52V20M234 40V8M260 48V18', DEEP, 15) + L('M214 168C218 116 250 100 316 92', DBLUE, 38) + L('M214 168C218 116 250 100 316 92', BLUE, 28);
  ORGANS.heart = {
    x: 822, y: 446, k: .25,
    outer: heartTubes + P(HB, RED) + clip(HB, P('M262 100C300 190 270 300 180 380H360V100Z', '#e23f58') + P('M84 190C84 150 120 134 150 142C120 150 104 180 104 220Z', '#ff8d9b')) +
      L('M214 134C196 190 206 260 250 326M206 206C170 226 150 260 146 300M212 238C250 240 280 220 300 190', DEEP, 9) + L('M250 132C300 128 326 156 330 206C332 250 304 300 270 326', DEEP, 11) + L('M250 132C300 128 326 156 330 206', '#ff9b7a', 4),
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
    outer: P(LL, PINK) + P(LR, PINK) + clip(LL, P('M30 250C80 300 140 300 190 250V400H20Z', ROSE, 'opacity=".55"') + L('M34 262C90 250 130 220 176 178', ROSE, 6)) + clip(LR, P('M330 60C360 180 340 300 280 380H400V60Z', ROSE, 'opacity=".6"') + L('M366 262C320 250 270 220 224 178', ROSE, 6)) + L('M96 122C76 160 62 200 56 240M300 116C312 134 320 150 326 168', '#ffc9d1', 9) + windpipe,
    cut: P(LL, '#f07f98') + P(LR, '#f07f98') + clip(LL, P(LL, '#ffc2cb', 'transform="translate(105 210) scale(.88) translate(-105 -210)"') + G(twigs(142, 156, 2.0, 62, 5, '#fff0e2', rnd(11)) + twigs(142, 156, 2.9, 44, 4, '#fff0e2', rnd(5)))) + clip(LR, P(LR, '#ffc2cb', 'transform="translate(295 210) scale(.88) translate(-295 -210)"') + twigs(258, 156, 1.14, 62, 5, '#fff0e2', rnd(17)) + twigs(258, 156, .3, 44, 4, '#fff0e2', rnd(8))) + windpipe + L('M200 0V104C190 132 166 140 142 156L112 214', '#62cdff', 5, 'class="ex-dash" stroke-dasharray="2 15"') + L('M200 0V104C210 132 234 140 258 156L286 214', '#62cdff', 5, 'class="ex-dash" stroke-dasharray="2 15"'),
    pins: [[200, 40, 'r', 'Windpipe: air comes in here'], [258, 156, 'r', 'Airways split like branches'], [330, 320, 'b', 'Air sacs pass oxygen to your blood']],
    dive: [112, 236, 9], hue: ['#b8476a', '#d9668a', '#8f3057'],
    micro: function () {
      // looking straight down a small airway
      var s = R(-1300, -300, 3600, 1600, '#d9668a');
      var q = rnd(4);
      s += N(120, function (i) { var x = -1220 + i % 20 * 175 + (i * 37) % 60, y = -220 + Math.floor(i / 20) * 270 + (i % 2) * 130, r = 62 + (i * 29) % 40; return C(f1(x), f1(y), f1(r), '#f58ba3') + C(f1(x - r * .1), f1(y - r * .1), f1(r * .78), '#ffc2cb'); });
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
    x: 800, y: 108, k: .34,
    outer: brainBack + P(BR, PINK) + clip(BR, P('M40 220C120 260 300 250 390 170V300H40Z', '#f47f95', 'opacity=".6"')) + L(folds, '#d9577a', 9),
    cut: brainBack + clip(BR, R(0, 0, 400, 400, RED) + P('M160 40H300C306 120 280 160 262 186L176 190C200 140 180 90 160 40Z', GOLD) + P('M300 40H420V300H300C270 250 256 210 262 184C284 150 302 110 300 40Z', '#62cdff') + P('M90 220C130 180 220 178 290 190C310 230 290 300 240 300H80Z', MINT)) + L(folds, INK, 6, 'opacity=".28"') + L('M224 330C220 300 190 280 176 238C168 210 190 180 214 160M176 238C150 230 130 214 120 190', DEEP, 9) + L('M224 330C220 300 190 280 176 238C168 210 190 180 214 160', '#ff9b7a', 3),
    pins: [[96, 150, 'l', 'Front: planning and choices'], [226, 92, 't', 'Top: touch'], [346, 160, 'r', 'Back: sight'], [312, 296, 'b', 'Cerebellum: balance']],
    dive: [176, 238, 7], hue: ['#4a2b94', '#6a3fb8', '#331c70'],
    micro: function () {
      var s = R(-1300, -300, 3600, 1600, '#2e1a6b'), q = rnd(21);
      s += N(26, function () { var x = -1200 + q() * 3400, y = -200 + q() * 1000; return G(L('M0 0L-90 -60M0 0L80 -80M0 0L20 100M0 0L110 40', '#43298f', 9) + C(0, 0, 30, '#43298f'), 'translate(' + f1(x) + ' ' + f1(y) + ')'); });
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
    outer: E(196, 276, 24, 40, DMINT, 'transform="rotate(-24 196 276)"') + P(LV, '#b9473f') + clip(LV, P('M20 230C120 300 240 200 400 130V340H20Z', '#983432', 'opacity=".75"') + P('M50 130C90 104 140 104 200 110C140 118 90 130 60 170Z', '#d96b58')) + L('M232 98C226 140 232 190 246 240', '#8a2c2f', 6),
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
    outer: P(ST, '#ff7f92') + clip(ST, P('M280 70C330 160 300 290 180 320L100 360H360V60Z', '#e55d7c', 'opacity=".8"') + L('M222 100C268 100 296 136 298 184', '#ffb7c1', 12)),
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
    outer: P(PA, GOLD) + clip(PA, P('M30 240C140 240 280 220 400 130V320H30Z', DGOLD, 'opacity=".8"') + N(16, function (i) { return L('M' + (56 + i * 20) + ' ' + (190 - i * 3) + 'q10 -14 20 0', '#c98a12', 5); }) + N(12, function (i) { return L('M' + (66 + i * 22) + ' ' + (222 - i * 5) + 'q10 -14 20 0', '#c98a12', 5); })),
    cut: P(PA, DGOLD) + P(PA, '#ffe08c', 'transform="translate(200 196) scale(.93 .86) translate(-200 -196)"') + L('M52 232C90 214 140 194 200 186C260 178 320 158 366 134M110 212L100 172M150 198L156 166M200 186L210 162M250 178L262 212M300 164L292 138M170 192L176 222M96 218L104 262', DMINT, 8) + N(11, function (i) { var x = [76, 128, 134, 186, 232, 236, 276, 314, 346, 82, 150][i], y = [190, 180, 240, 206, 170, 206, 152, 176, 146, 256, 214][i]; return C(x, y, 9, '#8f3fa3') + C(x - 3, y - 3, 4, '#d9a2e6'); }),
    pins: [[300, 164, 't', 'Tubes carry digestive juice'], [82, 256, 'b', 'Head: sits beside the intestine'], [366, 134, 'r', 'Tail']],
    dive: [186, 206, 8], hue: ['#7d5a12', '#a87a1c', '#5c3f10'],
    micro: function () {
      var s = R(-1300, -300, 3600, 1600, '#c98a12'), q = rnd(12), i;
      s += N(70, function (k) { var x = -1200 + (k * 211) % 3400, y = -230 + (k * 137) % 1480; return P(blob(x, y, 96, k + 2, .14), k % 2 ? '#f0b631' : '#e6a824') + C(x + 10, y + 8, 28, '#b0740c'); });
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
    outer: plumb + bean + mir(bean),
    cut: plumb + bean + mir(P(BN, '#93204a') + P(BN, '#ff9b8d', 'transform="translate(92 188) scale(.86 .9) translate(-90 -188)"') + N(6, function (i) { return G(P('M0 0L-19 -46Q0 -58 19 -46Z', DEEP) + L('M-6 -40L0 -8M6 -40L0 -8', '#ff9b8d', 2), 'translate(' + [104, 90, 84, 86, 94, 108][i] + ' ' + [146, 160, 180, 200, 218, 232][i] + ') rotate(' + [10, -38, -72, -106, -140, -178][i] + ')'); }) + P('M98 150C88 170 88 206 104 228C120 226 128 212 124 190C126 168 116 152 98 150Z', GOLD)) + L('M276 208C240 240 244 320 250 392', '#fff2bd', 4, 'class="ex-dash" stroke-dasharray="2 16"'),
    pins: [[212, 60, 't', 'Blood comes in to be cleaned'], [90, 130, 'l', 'You have two, each about fist-sized'], [250, 350, 'r', 'Waste leaves as pee']],
    dive: [352, 160, 6], hue: ['#6e1a45', '#93265a', '#4d1033'],
    micro: function () {
      var s = R(-1300, -300, 3600, 1600, '#93265a'), q = rnd(33);
      s += N(16, function (i) { var x = -1200 + (i * 463) % 3400, y = -160 + (i * 271) % 1350; if (Math.abs(x - 500) < 560 && Math.abs(y - 480) < 480) return ''; return C(x, y, 110, '#b3447a') + C(x, y, 74, '#6e1a45'); });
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
    outer: L(SI, '#d9577a', 60) + L(SI, PINK, 48) + L(SI, '#ffc2cb', 14, 'transform="translate(-4 -9)" stroke-dasharray="26 24"'),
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
    outer: L('M92 330Q84 352 98 368', DTANG, 13) + L(LI, DTANG, 50) + L(LI, DTANG, 62, 'stroke-dasharray="1 32"') + L(LI, TANG, 40) + L(LI, TANG, 50, 'stroke-dasharray="1 32"') + L(LI, '#ffbd85', 9, 'stroke-dasharray="10 22" transform="translate(-9 -5)"'),
    cut: L('M92 330Q84 352 98 368', DTANG, 13) + L(LI, DTANG, 50) + L(LI, DTANG, 62, 'stroke-dasharray="1 32"') + L(LI, '#ffcf9f', 36) + L(LI, '#ffcf9f', 47, 'stroke-dasharray="1 32"') + L(LI, '#a8672e', 20, 'class="ex-dash slow" stroke-dasharray="14 34"') + N(7, function (i) { return L('M' + (100 + i % 2 * 10) + ' ' + (130 + i * 26) + 'h-34', '#62cdff', 5, 'class="ex-seep" style="animation-delay:' + -i * .4 + 's"'); }),
    pins: [[66, 200, 'l', 'Water soaks back into your body'], [200, 108, 't', 'Colon'], [214, 372, 'b', 'Rectum: the way out']],
    dive: [328, 200, 8], hue: ['#a34a1a', '#c9652a', '#7a3312'],
    micro: function () {
      var s = R(-1300, -300, 3600, 1600, '#7a3312') + R(-1300, -300, 3600, 900, '#8f431c'), q = rnd(9);
      s += N(12, function (i) { return P(blob(-1150 + i * 300, 80 + (i * 71) % 160, 110, i + 3, .3, 1.4), '#a8672e'); });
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
    outer: C(200, 200, 200, CREAM) + clip(LENS, block()),
    cut: '',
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

  /* what surrounds an organ: soft tissue and vessels that keep moving */
  function around(h) {
    var s = R(0, 0, 1600, 1000, h[0]);
    s += G(P('M-100 0H1700V200C1400 330 1100 120 800 220S200 330 -100 180Z', h[2]) + P('M-100 1000H1700V780C1300 660 1100 880 760 800S200 700 -100 840Z', h[2]), '', 'ex-heave');
    function v(d, w, c, c2, t) { return L(d, c, w) + L(d, c2, w * .66) + L(d, '#fff', w * .16, 'opacity=".28" class="ex-dash slow" stroke-dasharray="2 ' + w * 1.6 + '" style="animation-duration:' + t + 's"'); }
    s += G(v('M-60 120C200 60 260 300 120 460S120 860 -60 900', 54, h[2], h[1], 5) + v('M1660 60C1400 100 1360 330 1500 500S1420 880 1660 940', 60, h[2], h[1], 6) + v('M300 -40C330 80 520 70 640 -40', 34, h[2], h[1], 4) + v('M980 1040C1040 900 1240 930 1300 1040', 38, h[2], h[1], 5), '', 'ex-heave b');
    return '<svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' + s + '</svg>';
  }
  // The body holds a copy of these outlines too, and is hidden while an organ shows, so this copy needs its own ids
  function organ(k) { var o = ORGANS[k]; return ('<svg viewBox="0 0 400 400" aria-hidden="true"><g class="ex-outer">' + o.outer + '</g><g class="ex-cut">' + o.cut + '</g></svg>').replace(/(id="|url\(#)ex(\d+)/g, '$1exo$2'); }
  function micro(k) { return '<svg viewBox="0 0 1000 1000" aria-hidden="true">' + ORGANS[k].micro() + '</svg>'; }
  window.ThriveBody = { organs: ORGANS, body: body, organ: organ, micro: micro, around: around, rbc: rbc };
})();
