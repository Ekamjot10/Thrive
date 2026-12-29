/* Thrive: the walk-in clinic. Turns each case in clinic-cases.js into a full visit with ten steps.
   labs.js opens it through Thrive.visit when the address is #visit-george or #visit-george/3.
   Everything students write is saved in this browser only, under "thrive-visits". */
(function () {
  'use strict';
  var T = window.Thrive, V = window.ThriveVisits, DOC = 'Dr. Osei';
  function $(s, e) { return (e || document).querySelector(s); }
  function $$(s, e) { return Array.prototype.slice.call((e || document).querySelectorAll(s)); }
  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
  function btn(cls, text, fn) { var b = el('button', cls, text); b.type = 'button'; if (fn) b.addEventListener('click', fn); return b; }
  function mix(n) { var a = [], i, j, t; for (i = 0; i < n; i++) a.push(i); for (i = n - 1; i > 0; i--) { j = Math.floor(Math.random() * (i + 1)); t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function read() { try { return JSON.parse(localStorage.getItem('thrive-visits')) || {}; } catch (e) { return {}; } }
  var ALL = read();
  function keep(id) { // only touch this visit, so a second tab never wipes another patient's work
    var now = read(); now[id] = ALL[id]; try { localStorage.setItem('thrive-visits', JSON.stringify(now)); } catch (e) { /* storage is full or off: the visit still works */ }
  }
  function live(n) { n.setAttribute('aria-live', 'polite'); return n; }

  var STEPS = [
    ['Learn', 'Before you go in', 'Doctors read up before they open the door. Take two minutes to learn what you might be walking into.'],
    ['Check in', 'Check in', 'At a walk-in clinic, the front desk hears the problem first, then a nurse takes vital signs. Together they decide who can’t wait. That’s called triage.'],
    ['Talk', 'Take the history', 'Most diagnoses come from the story. Good questions ask what it feels like, when it started, what changes it and what else is going on.'],
    ['Examine', 'Examine the patient', 'Every check should answer a question from the story. Say what you’re going to do, and ask first.'],
    ['Think', 'Think it through', 'Doctors keep a short list of possible causes and test each clue against it. That list is called a differential diagnosis.'],
    ['Test', 'Choose the tests', 'A good test changes what you do next. Extra tests cost money and time, and can cause harm and worry.'],
    ['Care plan', 'Design the care plan', 'A plan needs an order: what can’t wait, what comes next, and what keeps the person well.'],
    ['Procedure', 'Write the procedure', 'A procedure is a set of steps that works on a busy day, with a tired team, when you’re not there. Now you’re the one designing it.'],
    ['Invent', 'Invent something better', 'Clinics improve because somebody notices a problem and tries an idea. There’s no single right answer here.'],
    ['Report', 'Your case report', 'Teams write up cases so that others can learn from them. This one is yours.']
  ];
  var SPOT = { head: [50, 9], eyes: [56, 17], mouth: [50, 26], neck: [44, 34], chest: [50, 49], back: [66, 46], belly: [50, 70], arm: [32, 60], hand: [33, 95], legs: [42, 128], feet: [57, 165] };
  var SPOTNAME = { head: 'Head', eyes: 'Eyes', mouth: 'Mouth', neck: 'Neck', chest: 'Chest', back: 'Back', belly: 'Belly', arm: 'Arm', hand: 'Hand', legs: 'Legs', feet: 'Feet' };
  var WHO = ['Front desk', 'Nurse', 'Doctor', 'Pharmacist', 'Patient', 'Whole team'];
  var URG = ['Get help now: straight to a room', 'Seen next, ahead of others', 'Can wait their turn'];
  var WHEN = ['Today', 'Next days', 'Long term', 'Not for them'];
  var ASKS = 6, CHECKS = 5;

  function face(v) { var f = T.art('visit-' + v.id), s = $('svg', f); s.setAttribute('viewBox', '18 -10 64 64'); return s; }
  function docface() { return $('svg', T.art('visit-doc')); }
  function coach(text) { var d = el('div', 'coach'), t = el('p'); d.append(docface(), t); t.append(el('b', '', DOC + ': '), text); return d; }
  function labName(l) { var b = $('.tile[data-badge="' + l + '"] b'); return b ? b.textContent : l; }

  /* ---------- Cards that open a visit ---------- */
  function tile(v) {
    var a = el('a', 'case visit-tile'), p = el('span', 'face'), t = el('span', 'ctext');
    a.href = '#visit-' + v.id; a.dataset.badge = 'visit-' + v.id; a.dataset.kind = 'visit'; a.dataset.yes = 'Case report done';
    var d = (ALL[v.id] || {}).done || []; a.dataset.no = d.length ? 'Started: ' + d.filter(Boolean).length + ' of 9 steps' : 'In the waiting room';
    p.append(face(v)); t.append(el('b', '', v.t), el('span', '', v.name + ', ' + v.age), el('span', 'st', '')); a.append(p, t); return a;
  }
  function tiles() {
    ALL = read();
    $$('[data-visits]').forEach(function (box) { box.textContent = ''; var labs = box.dataset.visits; V.forEach(function (v) { if (labs === 'all' || labs.split(' ').indexOf(v.lab) > -1) box.append(tile(v)); }); });
    T.badges();
  }

  /* ---------- One visit ---------- */
  function open(v, room, at) {
    ALL = read(); var S = ALL[v.id] = ALL[v.id] || { done: [], text: {}, tick: {} };
    function save() { keep(v.id); }
    if (!(at >= 0)) { at = 0; while (at < 9 && S.done[at]) at++; }
    var top = 0; while (top < 9 && S.done[top]) top++; at = Math.min(at, top); // steps open in order

    room.textContent = '';
    var h = el('h2', '', v.t), nav = el('div', 'vsteps'), side = el('aside', 'chart'), desk = el('div', 'panel pale desk'), pic = el('div', 'patient');
    h.tabIndex = -1; nav.setAttribute('role', 'group'); nav.setAttribute('aria-label', 'Steps of the visit');
    pic.append(T.art('room-visit')); var slot = $('[data-slot]', pic), who = $('svg', T.art('visit-' + v.id)); slot.append.apply(slot, Array.prototype.slice.call(who.childNodes));
    var facts = el('div', 'facts'); side.append(pic, el('p', 'who', v.name + ', ' + v.age), facts);
    room.append(h, el('p', 'lede', v.note), nav, side, desk);

    function drawNav() {
      nav.textContent = '';
      STEPS.forEach(function (s, i) {
        var b = btn('vstep' + (S.done[i] ? ' got' : ''), '', function () { go(i); }), can = i === 0 || S.done[i - 1];
        b.append(el('i', '', S.done[i] ? '✓' : i + 1), el('span', '', s[0])); b.disabled = !can && !S.done[i]; if (i === at) b.setAttribute('aria-current', 'step'); nav.append(b);
      });
    }
    // The chart fills up as the visit goes on
    var openChart = matchMedia('(min-width: 861px)').matches;
    function group(name, rows) { if (!rows.length) return; var d = el('details'), l = el('dl'); d.open = openChart; d.append(el('summary', '', name)); rows.forEach(function (r) { var x = el('div', 'newfact'); x.append(el('dt', '', r[0]), el('dd', '', r[1])); l.append(x); }); d.append(l); facts.append(d); }
    function chart() {
      facts.textContent = '';
      if (S.done[1]) group('Vital signs', v.vit.map(function (r) { return [r[0], r[1]]; }));
      var a = S.asked || []; group('Story', v.ask.filter(function (q, i) { return S.done[2] ? q[2] || a.indexOf(i) > -1 : a.indexOf(i) > -1; }).map(function (q) { return ['', q[3]]; }));
      var x = S.exam || []; group('Exam', v.exam.filter(function (q, i) { return S.done[3] ? q[3] || x.indexOf(i) > -1 : x.indexOf(i) > -1; }).map(function (q) { return [SPOTNAME[q[0]], q[2]]; }));
      if (S.done[5]) group('Tests', v.tests.filter(function (t) { return t[2]; }).map(function (t) { return [t[0], t[1]]; }));
    }
    function go(i, quiet) {
      at = i; desk.textContent = ''; drawNav(); chart();
      history.replaceState(null, '', '#visit-' + v.id + '/' + (i + 1));
      var t = el('h3', 'vh', STEPS[i][1]); t.tabIndex = -1; desk.append(el('p', 'left', 'Step ' + (i + 1) + ' of 10'), t);
      if (i < 9) desk.append(coach(STEPS[i][2])); else desk.append(el('p', '', STEPS[i][2]));
      STEP[i]();
      if (!quiet) { t.focus({ preventScroll: true }); if (desk.getBoundingClientRect().top < 60 || desk.getBoundingClientRect().top > innerHeight * .6) desk.scrollIntoView({ block: 'start', behavior: 'instant' }); }
    }
    function done(text) {
      var i = at; S.done[i] = 1; save(); drawNav(); chart();
      if ($('.vend', desk)) return;
      var e = el('div', 'vend'); if (text) e.append(coach(text));
      e.append(btn('btn', i === 8 ? 'See your case report' : 'Next: ' + STEPS[i + 1][1].toLowerCase(), function () { go(i + 1); })); desk.append(e);
    }
    function part(title, text) { var d = el('div', 'vpart'); if (title) d.append(el('h4', '', title)); if (text) d.append(el('p', '', text)); desk.append(d); return d; }

    // Sort each line by tapping one of a few answers. Shows why right away
    function rows(items, labels, names, end) {
      var box = part(), left = items.length;
      items.forEach(function (it, i) {
        var r = el('div', 'vrow'), set = el('div', 'vset'), say = live(el('p', 'vsay')); r.setAttribute('role', 'group'); r.setAttribute('aria-label', it[0]);
        r.append(el('p', 'vline', it[0]), set, say);
        labels.forEach(function (l, k) {
          var b = btn('vpick', l, function () {
            var right = it[1] < 0 ? labels.length - 1 : it[1], good = k === right; $$('button', set).forEach(function (o, j) { o.disabled = true; if (j === right) o.classList.add('good'); }); if (!good) b.classList.add('miss');
            r.classList.add(good ? 'yes' : 'no'); say.append(el('b', '', good ? 'Agreed. ' : 'We’d say “' + labels[right] + '”. '), it[2]); if (!--left) end();
          });
          if (names) b.setAttribute('aria-label', names[k]); set.append(b);
        });
        box.append(r);
      });
      return box;
    }
    // Open answer: write first, then compare with a checklist and an example
    function field(key, label, tall, hint) {
      var w = el('div', 'vfield'), l = el('label', '', label), t = el(tall ? 'textarea' : 'input', 'field'); t.id = l.htmlFor = 'w-' + v.id + '-' + key; if (tall) t.rows = tall; t.value = S.text[key] || ''; if (hint) t.placeholder = hint;
      t.addEventListener('input', function () { S.text[key] = t.value; save(); w.dispatchEvent(new Event('typed', { bubbles: true })); }); w.append(l, t); return w;
    }
    function compare(host, key, ready, checks, title, sample, after, need) {
      var b = btn('btn', 'Compare my work', show), tip = live(el('p', 'vtip')), out = live(el('div', 'vcompare')); host.append(b, tip, out);
      function show() {
        if (!ready()) { tip.textContent = need; return; }
        tip.textContent = ''; b.hidden = true; S.text['seen-' + key] = 1; save(); fill();
      }
      function fill() {
        out.append(el('h4', '', 'Check your own work'), el('p', '', 'Tick what you covered. Go back and add what’s missing.'));
        var ul = el('ul', 'vchecks'), mine = S.tick[key] = S.tick[key] || [];
        checks.forEach(function (c, i) { var li = el('li'), l = el('label'), x = el('input'); x.type = 'checkbox'; x.checked = !!mine[i]; x.addEventListener('change', function () { mine[i] = x.checked ? 1 : 0; save(); }); l.append(x, el('span', '', c)); li.append(l); ul.append(li); });
        var ex = el('div', 'vexample'); ex.append(el('h4', '', title)); if (typeof sample === 'string') ex.append(el('p', '', sample)); else { var ol = el('ol', 'vproc'); sample.forEach(function (s) { var li = el('li'); li.append(el('b', '', s[0] + ': '), s[1]); ol.append(li); }); ex.append(ol); }
        out.append(ul, ex); after();
      }
      if (S.text['seen-' + key] && ready()) { b.hidden = true; fill(); }
    }
    function long(key, n) { return function () { return (S.text[key] || '').trim().length >= n; }; }

    var STEP = [
      function () { // learn
        v.learn.forEach(function (l) { var d = part(l[0], l[1]); d.classList.add('vlesson'); });
        var p = el('p', 'vlink', 'Want to practise first? Play the lab: '), a = el('a', '', labName(v.lab)); a.href = '#' + v.lab; p.append(a); desk.append(p); done();
      },
      function () { // check in
        var d = part('Vital signs', 'Tap every line that worries you.'), t = el('div', 'vvit'), on = {};
        v.vit.forEach(function (r, i) { var b = btn('vv', '', function () { on[i] = !on[i]; b.setAttribute('aria-pressed', !!on[i]); }); b.setAttribute('aria-pressed', 'false'); b.append(el('b', '', r[0]), el('span', 'vval', r[1]), el('span', 'vnorm', 'Usual: ' + r[2])); t.append(b); });
        var c = btn('btn', 'Check the vital signs', function () {
          c.remove(); $$('.vv', t).forEach(function (b, i) { var r = v.vit[i], good = !!on[i] === !!r[3]; b.disabled = true; b.classList.add(good ? 'yes' : 'no'); b.append(el('span', 'vwhy', (r[3] ? 'Outside the usual range. ' : '') + r[4])); });
          var u = part('How soon should ' + v.name + ' be seen?'), o = el('div', 'answers'), f = live(el('div', 'fb'));
          URG.forEach(function (x, i) { var b = btn('ans', x, function () { $$('.ans', o).forEach(function (n, j) { n.disabled = true; if (j === v.urg) n.classList.add('good'); }); if (i !== v.urg) b.classList.add('miss'); S.urg = i; f.className = 'fb ' + (i === v.urg ? 'yes' : 'no'); f.append(el('b', '', i === v.urg ? 'Yes. ' : 'Not quite. '), v.urgw); done(); }); o.append(b); });
          u.append(o, f); $('h4', u).tabIndex = -1; $('h4', u).focus({ preventScroll: true });
        });
        d.append(t, c);
      },
      function () { // history
        S.asked = []; var left = ASKS, d = part('Ask ' + ASKS + ' questions', 'You won’t have time for all of them, so choose the ones that matter most.'), chat = live(el('div', 'chat')), pool = el('div', 'answers'), n = el('p', 'left', left + ' questions left');
        d.append(chat, n, pool); chart();
        function say(i, late) { var q = v.ask[i], y = el('p', 'bub you', q[0]), r = el('div', 'bub them'); r.append(face(v), el('p', '', q[1])); chat.append(y, r); if (!late) r.scrollIntoView({ block: 'nearest' }); }
        mix(v.ask.length).forEach(function (i) {
          var b = btn('ans', v.ask[i][0], function () { S.asked.push(i); b.remove(); say(i); chart(); n.textContent = --left + (left === 1 ? ' question left' : ' questions left'); if (!left) finish(); }); pool.append(b);
        });
        function finish() {
          pool.remove(); n.remove(); var miss = v.ask.map(function (q, i) { return i; }).filter(function (i) { return v.ask[i][2] && S.asked.indexOf(i) < 0; }), key = S.asked.filter(function (i) { return v.ask[i][2]; }).length;
          d.append(coach('You asked ' + key + ' of the ' + (key + miss.length) + ' key questions.' + (miss.length ? ' I asked the rest, so you have the full story:' : ' Nothing important was missed.')));
          if (miss.length) { chat = el('div', 'chat'); d.append(chat); miss.forEach(function (i) { say(i, 1); }); }
          var u = part('Build the timeline', 'When something started, and in what order, is called the onset. Tap what happened first, then next.'), line = el('ol', 'vtime'), p2 = el('div', 'answers'), at2 = 0, f = live(el('p', 'vtip'));
          mix(v.tl.length).forEach(function (i) { var b = btn('ans', v.tl[i][1], function () { if (i !== at2) { f.textContent = 'Something came before that.'; b.classList.remove('nope'); void b.offsetWidth; b.classList.add('nope'); return; } f.textContent = ''; b.remove(); var li = el('li'); li.append(el('b', '', v.tl[i][0]), el('span', '', v.tl[i][1])); line.append(li); if (++at2 === v.tl.length) { p2.remove(); done(v.tlw); } }); p2.append(b); });
          u.append(line, f, p2);
        }
      },
      function () { // exam
        S.exam = []; var left = CHECKS, d = part('Choose ' + CHECKS + ' checks', 'Tap a dot to see what you could check there, or pick from the list.'), g = el('div', 'vexam'), fig = $('svg', T.art('visit-' + v.id)), list = el('div', 'answers'), n = el('p', 'left', left + ' checks left'), found = live(el('ul', 'found')), NS = 'http://www.w3.org/2000/svg';
        fig.setAttribute('viewBox', '0 -8 100 184'); fig.removeAttribute('aria-hidden'); fig.setAttribute('role', 'group'); fig.setAttribute('aria-label', v.name + ', with dots on the places you can check');
        var dots = {};
        v.exam.forEach(function (x) {
          if (dots[x[0]]) return; var c = document.createElementNS(NS, 'g'), p = SPOT[x[0]]; dots[x[0]] = c; c.setAttribute('class', 'vdot'); c.setAttribute('role', 'button'); c.setAttribute('tabindex', '0'); c.setAttribute('aria-label', SPOTNAME[x[0]]);
          c.innerHTML = '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="9" fill="transparent"/><circle class="ring" cx="' + p[0] + '" cy="' + p[1] + '" r="4.2"/>';
          function pick() { var hit = $$('.ans', list).filter(function (b) { var on = b.dataset.spot === x[0]; b.classList.toggle('hint', on); return on; }); Object.keys(dots).forEach(function (k) { dots[k].classList.toggle('on', k === x[0]); }); if (hit[0]) { hit[0].focus({ preventScroll: true }); hit[0].scrollIntoView({ block: 'nearest' }); } }
          c.addEventListener('click', pick); c.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(); } }); fig.append(c);
        });
        function show(x, late) { var li = el('li', 'got'); li.append(el('b', '', x[1] + '. '), x[2]); if (late) li.classList.add('late'); found.append(li); }
        mix(v.exam.length).forEach(function (i) {
          var x = v.exam[i], b = btn('ans', '', function () { if (!left) return; S.exam.push(i); b.remove(); dots[x[0]].classList.add('seen'); show(x); chart(); n.textContent = --left + (left === 1 ? ' check left' : ' checks left'); if (!left) finish(); });
          b.append(el('span', 'vspot', SPOTNAME[x[0]]), x[1]); b.dataset.spot = x[0]; list.append(b);
        });
        var right = el('div'); right.append(n, list, found); g.append(fig, right); d.append(g);
        function finish() {
          list.remove(); n.remove(); var miss = v.exam.filter(function (x, i) { return x[3] && S.exam.indexOf(i) < 0; }), key = v.exam.filter(function (x) { return x[3]; }).length;
          miss.forEach(function (x) { show(x, 1); }); done('You did ' + (key - miss.length) + ' of the ' + key + ' checks that matter most here.' + (miss.length ? ' I did the rest, and added them to the list.' : ' Well chosen.'));
        }
      },
      function () { // think
        var L = ['A', 'B', 'C', 'None'], d = part('Three possible causes'), ul = el('ol', 'videas'); v.ideas.forEach(function (x, i) { var li = el('li'); li.append(el('b', '', L[i]), x); ul.append(li); }); d.append(ul);
        part('Weigh each clue', 'Which cause does it point to most? Choose None if it doesn’t help you decide.').classList.add('tightp');
        rows(v.clues, L, v.ideas.concat('None'), function () {
          var u = part('Which cause fits best?'), o = el('div', 'answers'), f = live(el('div', 'fb'));
          mix(3).forEach(function (i) { var b = btn('ans', v.ideas[i], function () { $$('.ans', o).forEach(function (n) { n.disabled = true; }); b.classList.add(i === v.lead ? 'good' : 'miss'); if (i !== v.lead) $$('.ans', o).forEach(function (n) { if (n.textContent === v.ideas[v.lead]) n.classList.add('good'); }); f.className = 'fb ' + (i === v.lead ? 'yes' : 'no'); f.append(el('b', '', i === v.lead ? 'Yes. ' : 'Not quite. '), v.leadw); sum(); }); o.append(b); }); u.append(o, f);
        });
        function sum() {
          var u = part('Tell ' + DOC + ' in one sentence', 'Doctors sum up a patient in one line before they ask for help. Include age, the main problem, how long it’s been going on and the clues that matter.');
          u.append(field('sum', 'Your one-line summary', 3)); compare(u, 'sum', long('sum', 40), ['Age', 'Main problem', 'How long', 'The two or three strongest clues', 'Leaves out what doesn’t matter'], 'One way to say it', v.sum, function () { done(); }, 'Write a full sentence first, then compare.');
        }
      },
      function () { // tests
        var d = part('What would you order?', 'Tap the ones you’d choose. Leave the rest.'), t = el('div', 'answers'), on = {}; var order = mix(v.tests.length);
        order.forEach(function (i) { var b = btn('ans', v.tests[i][0], function () { on[i] = !on[i]; b.setAttribute('aria-pressed', !!on[i]); }); b.setAttribute('aria-pressed', 'false'); t.append(b); });
        var c = btn('btn', 'Send the orders', function () {
          c.remove(); t.remove(); var ul = el('ul', 'vresults'), ok = 0;
          v.tests.forEach(function (x, i) { var good = !!on[i] === !!x[2], li = el('li', good ? 'yes' : 'no'); if (good) ok++; li.append(el('b', '', x[0]), el('span', 'vtag', x[2] ? on[i] ? 'Good choice' : 'Worth adding' : on[i] ? 'Better to skip' : 'Rightly skipped')); if (x[2]) li.append(el('p', 'vres', 'Result: ' + x[1])); li.append(el('p', '', x[3])); ul.append(li); });
          d.append(ul); S.testok = ok; done('We agree on ' + ok + ' of ' + v.tests.length + '. The results are in the chart now.');
        }); d.append(t, c);
      },
      function () { // care plan
        part('When does each action belong?', 'Two of these shouldn’t happen at all.').classList.add('tightp');
        var pl = mix(v.plan.length).map(function (i) { return v.plan[i]; });
        rows(pl, WHEN, null, function () {
          var u = part('Now talk to ' + v.name, v.say.q); u.append(field('say', 'What you’d say', 5)); compare(u, 'say', long('say', 60), v.say.c, 'One way to say it', v.say.e, function () { done(); }, 'Write a few sentences first, then compare.');
        });
      },
      function () { // procedure
        var d = part('The job', v.proc.q), list = el('ol', 'vbuild'); S.proc = S.proc && S.proc.length ? S.proc : [['Front desk', ''], ['Nurse', ''], ['Doctor', '']];
        function draw(f) {
          list.textContent = '';
          S.proc.forEach(function (s, i) {
            var li = el('li'), w = el('select', 'field'), t = el('textarea', 'field'), k = el('div', 'vtools'); WHO.forEach(function (x) { w.append(el('option', '', x)); }); w.value = s[0]; w.setAttribute('aria-label', 'Step ' + (i + 1) + ': who'); t.rows = 2; t.value = s[1]; t.setAttribute('aria-label', 'Step ' + (i + 1) + ': what they do'); t.placeholder = 'What do they do, and when?';
            w.addEventListener('change', function () { s[0] = w.value; save(); }); t.addEventListener('input', function () { s[1] = t.value; save(); });
            function tool(name, text, off, fn) { var b = btn('vtool', text, fn); b.setAttribute('aria-label', name + ' step ' + (i + 1)); b.disabled = off; k.append(b); }
            tool('Move up', '↑', i === 0, function () { S.proc.splice(i - 1, 0, S.proc.splice(i, 1)[0]); save(); draw(i - 1); }); tool('Move down', '↓', i === S.proc.length - 1, function () { S.proc.splice(i + 1, 0, S.proc.splice(i, 1)[0]); save(); draw(i + 1); }); tool('Remove', '✕', S.proc.length < 2, function () { S.proc.splice(i, 1); save(); draw(Math.max(0, i - 1)); });
            li.append(w, t, k); list.append(li);
          });
          if (f !== undefined) $$('textarea', list)[f].focus({ preventScroll: true });
        }
        draw(); d.append(list, btn('btn ghost', 'Add a step', function () { S.proc.push(['Nurse', '']); save(); draw(S.proc.length - 1); }));
        var u = part(); compare(u, 'proc', function () { return S.proc.filter(function (s) { return s[1].trim().length > 7; }).length >= 4; }, v.proc.c, 'How another clinic might write it', v.proc.e, function () { done('Try your procedure on a friend. If they have to ask you what a step means, rewrite that step.'); }, 'Fill in at least four steps first, then compare.');
      },
      function () { // invent
        var d = part('The problem', v.idea.q), lim = el('ul', 'vlim'); v.idea.limits.forEach(function (x) { lim.append(el('li', '', x)); }); d.append(el('h4', 'sm', 'Your idea has to follow these rules'), lim);
        var s = el('details', 'vspark'), su = el('ul'); s.append(el('summary', '', 'Stuck? Questions to get you going')); v.idea.sparks.forEach(function (x) { su.append(el('li', '', x)); }); s.append(su); d.append(s);
        var u = part('Your design'); u.append(field('idea', 'Name your idea'), field('who', 'Who is it for, and what gets in their way now?', 3), field('how', 'How does it work, step by step?', 5), sketch(), field('test', 'How would you try it for one month, and what would you measure?', 3), field('risk', 'What could go wrong, and how would you fix it?', 3));
        var c = part(); compare(c, 'idea', function () { return long('idea', 2)() && long('how', 40)() && long('test', 20)(); }, v.idea.limits.concat('I know what I’d measure', 'I’ve thought about who might be left out'), 'From the real world', v.idea.real, function () { done(); }, 'Name your idea, explain how it works and say how you’d test it. Then compare.');
      },
      report
    ];

    function sketch() {
      var w = el('div', 'vfield'), c = el('canvas', 'vsketch'), x = c.getContext('2d'), col = '#1d1145', down = false, past = [], tools = el('div', 'vpens'), W = 720, H = 420;
      w.append(el('p', 'vlab', 'Sketch it (optional)'), c, tools); c.width = W; c.height = H; c.setAttribute('role', 'img'); c.setAttribute('aria-label', 'Drawing area. Drawing needs a mouse, finger or pen. You can describe your idea in words instead.');
      function blank() { x.fillStyle = '#fff'; x.fillRect(0, 0, W, H); } blank();
      if (S.sketch) { var im = new Image(); im.onload = function () { x.drawImage(im, 0, 0); }; im.src = S.sketch; }
      function at(e) { var r = c.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * W, (e.clientY - r.top) / r.height * H]; }
      function store() { S.sketch = c.toDataURL('image/png'); save(); }
      c.addEventListener('pointerdown', function (e) { down = true; past.push(x.getImageData(0, 0, W, H)); if (past.length > 12) past.shift(); try { c.setPointerCapture(e.pointerId); } catch (er) { /* fine without it */ } var p = at(e); x.strokeStyle = col; x.lineWidth = col === '#ffffff' ? 34 : 6; x.lineCap = x.lineJoin = 'round'; x.beginPath(); x.moveTo(p[0], p[1]); x.lineTo(p[0] + .1, p[1]); x.stroke(); });
      c.addEventListener('pointermove', function (e) { if (!down) return; var p = at(e); x.lineTo(p[0], p[1]); x.stroke(); });
      ['pointerup', 'pointercancel'].forEach(function (n) { c.addEventListener(n, function () { if (down) { down = false; store(); } }); });
      [['#1d1145', 'Dark'], ['#c42a55', 'Red'], ['#2f9fd6', 'Blue'], ['#1ea58c', 'Green'], ['#ffc93f', 'Yellow'], ['#ffffff', 'Eraser']].forEach(function (p, i) { var b = btn('vpen', p[0] === '#ffffff' ? 'Eraser' : '', function () { col = p[0]; $$('.vpen', tools).forEach(function (o) { o.setAttribute('aria-pressed', o === b); }); }); b.setAttribute('aria-pressed', i === 0); b.setAttribute('aria-label', p[1]); if (p[0] !== '#ffffff') b.style.background = p[0]; tools.append(b); });
      tools.append(btn('vtool', 'Undo', function () { var p = past.pop(); if (p) { x.putImageData(p, 0, 0); store(); } }), btn('vtool', 'Clear', function () { past.push(x.getImageData(0, 0, W, H)); blank(); delete S.sketch; save(); }));
      return w;
    }

    function report() {
      var r = el('div', 'vreport'), X = S.text, today = new Date().toLocaleDateString('en-CA', { year: 'numeric', month: 'long', day: 'numeric' });
      function sec(t) { var d = el('section'); d.append(el('h4', '', t)); r.append(d); return d; }
      function para(d, l, t) { if (!t) return; var p = el('p'); if (l) p.append(el('b', '', l + ' ')); p.append(t); d.append(p); }
      r.append(el('p', 'vrt', 'Case report: ' + v.t), el('p', 'left', v.name + ', ' + v.age + '. A made-up patient. ' + today));
      var a = sec('The patient'); para(a, '', X.sum || v.sum); para(a, 'Most likely cause:', v.ideas[v.lead] + '.');
      var o = sec('Onset'), ol = el('ol', 'vtime'); v.tl.forEach(function (t) { var li = el('li'); li.append(el('b', '', t[0]), el('span', '', t[1])); ol.append(li); }); o.append(ol);
      var c = sec('Care plan'); [0, 1, 2].forEach(function (k) { para(c, WHEN[k] + ':', v.plan.filter(function (p) { return p[1] === k; }).map(function (p) { return p[0]; }).join('. ') + '.'); }); para(c, 'What I’d say:', X.say);
      var p = sec('My procedure'), pl = el('ol', 'vproc'); (S.proc || []).forEach(function (s) { if (!s[1].trim()) return; var li = el('li'); li.append(el('b', '', s[0] + ': '), s[1]); pl.append(li); }); p.append(pl);
      var i = sec('My idea: ' + (X.idea || '')); para(i, 'Who it’s for:', X.who); para(i, 'How it works:', X.how); if (S.sketch) { var im = el('img'); im.src = S.sketch; im.alt = 'My sketch of the idea'; i.append(im); } para(i, 'How I’d test it:', X.test); para(i, 'What could go wrong:', X.risk);
      para(sec('What happened to ' + v.name), '', v.end);
      var s = sec('Learn more'); v.src.forEach(function (q) { var pp = el('p'), k = el('a', '', q[0]); k.href = q[1]; k.target = '_blank'; k.rel = 'noopener'; pp.append(k); s.append(pp); });
      desk.append(r);
      var row = el('div', 'btns light vnoprint'), nx = V.slice(V.indexOf(v) + 1).concat(V).filter(function (q) { return q !== v && !T.has('visit-' + q.id); })[0];
      row.append(btn('btn', 'Print or save as PDF', function () { document.body.classList.add('print-report'); print(); document.body.classList.remove('print-report'); }));
      if (nx) { var l = el('a', 'btn ghost', 'Next patient: ' + nx.name); l.href = '#visit-' + nx.id; row.append(l); }
      desk.append(row, el('p', 'vtip vnoprint', 'Everything you wrote stays in this browser. Print it or save it as a PDF to hand it in or share it.'));
      S.done[9] = 1; save(); drawNav(); T.win('visit-' + v.id); tiles();
    }
    go(at, true);
  }

  T.visit = function (section, id, step) {
    var room = $('.visit-room', section), v = V.filter(function (o) { return 'visit-' + o.id === id; })[0];
    section.classList.toggle('on-visit', !!v); room.textContent = ''; var up = $('.labbar a', section); up.textContent = v ? 'Back to the waiting room' : 'All categories'; up.hash = v ? 'clinic' : 'labs';
    if (v) open(v, room, step); else tiles();
  };
  T.visitFor = function (lab) { return V.filter(function (o) { return o.lab === lab; })[0]; };
  T.visitTiles = tiles;
})();
