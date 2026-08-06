/* Thrive Health Initiative — all site behaviour. Each block guards
   itself, so this one file is safe to load on every page. */

(function () {
  'use strict';
  var menuBtn = document.getElementById('menuBtn');
  var mobileMenu = document.getElementById('mobileMenu');
  if (!menuBtn || !mobileMenu) return;
  function setMenu(open) { mobileMenu.hidden = !open; menuBtn.setAttribute('aria-expanded', String(open)); }
  menuBtn.addEventListener('click', function () { setMenu(mobileMenu.hidden); });
  mobileMenu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !mobileMenu.hidden) { setMenu(false); menuBtn.focus(); }
  });

  // Scroll reveal + stagger. Only runs when enabled in <head>; otherwise the
  // content is already fully visible.
  if (document.documentElement.classList.contains('js') && 'IntersectionObserver' in window) {
    var targets = document.querySelectorAll('[data-reveal],[data-stagger]');
    var ioFired = false;
    function revealEl(el) {
      if (el.hasAttribute('data-stagger')) {
        for (var i = 0; i < el.children.length; i++) {
          el.children[i].style.setProperty('--d', (i * 70) + 'ms');
        }
      }
      el.classList.add('in');
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        ioFired = true;
        revealEl(en.target);
        io.unobserve(en.target);
      });
    }, { rootMargin: '0px 0px -10% 0px' });
    targets.forEach(function (el) { io.observe(el); });

    // Safety net: if the observer never delivers a single callback (a broken or
    // unusual environment), reveal everything so content can never stay hidden.
    setTimeout(function () {
      if (!ioFired) { targets.forEach(revealEl); }
    }, 3000);

    // Heading text reveal: split [data-text] into words that rise in on view.
    var texts = document.querySelectorAll('[data-text]');
    function splitText(el) {
      if (el.getAttribute('data-tr')) return;
      el.setAttribute('data-tr', '1');
      var kids = Array.prototype.slice.call(el.childNodes), n = 0;
      el.textContent = '';
      kids.forEach(function (node) {
        if (node.nodeType === 3) {
          node.textContent.split(/(\s+)/).forEach(function (part) {
            if (/^\s+$/.test(part)) { el.appendChild(document.createTextNode(part)); }
            else if (part.length) {
              var s = document.createElement('span'); s.className = 'tr-word';
              s.style.setProperty('--wd', (n++ * 45) + 'ms'); s.textContent = part; el.appendChild(s);
            }
          });
        } else {
          var w = document.createElement('span'); w.className = 'tr-word';
          w.style.setProperty('--wd', (n++ * 45) + 'ms'); w.appendChild(node); el.appendChild(w);
        }
      });
      el.classList.add('tr-ready');
    }
    var tio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add('tr-on'); tio.unobserve(en.target);
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    texts.forEach(function (el) { splitText(el); tio.observe(el); });

    // Safety net: guarantee headings become visible even if the observer stalls.
    setTimeout(function () {
      texts.forEach(function (el) { el.classList.add('tr-ready', 'tr-on'); });
    }, 3000);
  }

  var y = document.getElementById('year'); if (y) y.textContent = new Date().getFullYear();
})();

(function () {
  'use strict';
  if (!document.getElementById('fRegion')) return;   // only on the Find Support page
  var region = document.getElementById('fRegion');
  var condition = document.getElementById('fCondition');
  var items = Array.prototype.slice.call(document.querySelectorAll('.resource'));
  var count = document.getElementById('resultCount');
  var empty = document.getElementById('emptyState');
  var reset = document.getElementById('resetFilters');
  function applyFilters() {
    var r = region.value, c = condition.value, shown = 0;
    items.forEach(function (li) {
      var match = (r === 'all' || li.dataset.region === r) && (c === 'all' || li.dataset.condition === c);
      li.hidden = !match; if (match) shown++;
    });
    count.textContent = shown + (shown === 1 ? ' resource' : ' resources') + ' found';
    empty.hidden = shown !== 0;
  }
  region.addEventListener('change', applyFilters);
  condition.addEventListener('change', applyFilters);
  reset.addEventListener('click', function () { region.value = 'all'; condition.value = 'all'; applyFilters(); region.focus(); });
  applyFilters();
})();

(function () {
  'use strict';
  // Enhancement only: without JS the real numbers, full bars, filled donut, and
  // full text are already in the HTML (see CSS defaults). Each block animates as
  // it individually scrolls into view.
  if (!document.documentElement.classList.contains('js') || !('IntersectionObserver' in window)) return;

  function fmt(el, v) {
    var dec = parseInt(el.getAttribute('data-decimals') || '0', 10);
    return (el.getAttribute('data-prefix') || '') + v.toFixed(dec) + (el.getAttribute('data-suffix') || '');
  }
  function countUp(el) {
    var to = parseFloat(el.getAttribute('data-count-to')), dur = 1400, start = null;
    function step(t) {
      if (start === null) start = t;
      var p = Math.min((t - start) / dur, 1), eased = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(el, to * eased);
      if (p < 1) requestAnimationFrame(step); else el.textContent = fmt(el, to);
    }
    requestAnimationFrame(step);
  }
  function typeChars(el) {
    if (el.getAttribute('data-tw')) return;
    el.setAttribute('data-tw', '1');
    var full = el.textContent;
    el.textContent = '';
    var caret = document.createElement('span');
    caret.className = 'tw-caret';
    el.appendChild(caret);
    var i = 0;
    (function tick() {
      if (i < full.length) { caret.insertAdjacentText('beforebegin', full.charAt(i)); i++; setTimeout(tick, 95); }
      else { setTimeout(function () { if (caret.parentNode) caret.remove(); }, 650); }
    })();
  }
  function typeWords(el) {
    if (el.getAttribute('data-tw')) return;
    el.setAttribute('data-tw', '1');
    var tokens = [];
    [].forEach.call(el.childNodes, function (node) {
      if (node.nodeType === 3) {
        node.textContent.split(/(\s+)/).forEach(function (part) { if (part.length) tokens.push({ text: part }); });
      } else { tokens.push({ node: node.cloneNode(true) }); }
    });
    el.textContent = '';
    var spans = tokens.map(function (tok) {
      var s = document.createElement('span');
      s.style.opacity = '0';
      s.style.transition = 'opacity .3s var(--ease)';
      if (tok.text !== undefined) s.textContent = tok.text; else s.appendChild(tok.node);
      el.appendChild(s);
      return s;
    });
    spans.forEach(function (s, i) { setTimeout(function () { s.style.opacity = '1'; }, 250 + i * 55); });
  }

  function animate(root) {
    root.querySelectorAll('[data-count-to]').forEach(function (el, i) { setTimeout(function () { countUp(el); }, i * 100); });
    root.querySelectorAll('[data-bar]').forEach(function (el, i) { el.style.setProperty('--d', (i * 90) + 'ms'); el.classList.add('in'); });
    root.querySelectorAll('[data-donut]').forEach(function (el) { el.classList.add('in'); });
    root.querySelectorAll('[data-typewriter]').forEach(typeChars);
    root.querySelectorAll('[data-typewords]').forEach(typeWords);
  }
  function finalize(root) {
    root.querySelectorAll('[data-count-to]').forEach(function (el) { el.textContent = fmt(el, parseFloat(el.getAttribute('data-count-to'))); });
    root.querySelectorAll('[data-bar],[data-donut]').forEach(function (el) { el.classList.add('in'); });
  }

  // Numbers start at zero (blocks are below the fold, so no visible flash).
  document.querySelectorAll('[data-count-to]').forEach(function (el) { el.textContent = fmt(el, 0); });

  var blocks = document.querySelectorAll('[data-animate]'), anyFired = false;
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) { if (en.isIntersecting) { anyFired = true; animate(en.target); io.unobserve(en.target); } });
  }, { rootMargin: '0px 0px -12% 0px' });
  blocks.forEach(function (b) { io.observe(b); });

  // Safety net: if the observer never fires at all, show everything finished.
  setTimeout(function () { if (!anyFired) blocks.forEach(finalize); }, 3500);
})();

(function () {
  'use strict';
  // Runs whenever JS is available (independent of reduced-motion), so the tabs
  // stay usable; motion is neutralized by the reduced-motion CSS if requested.
  var root = document.querySelector('[data-dx]');
  if (!root) return;
  var tablist = root.querySelector('[role="tablist"]');
  var tabs = Array.prototype.slice.call(tablist.querySelectorAll('[role="tab"]'));
  var panels = tabs.map(function (t) { return document.getElementById(t.getAttribute('aria-controls')); });
  root.classList.add('tabs-ready');

  function select(i, focus) {
    tabs.forEach(function (t, j) {
      var on = j === i;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      panels[j].hidden = !on;
    });
    if (focus) tabs[i].focus();
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { select(i); });
    t.addEventListener('keydown', function (e) {
      var n;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') n = (i + 1) % tabs.length;
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') n = (i - 1 + tabs.length) % tabs.length;
      else if (e.key === 'Home') n = 0;
      else if (e.key === 'End') n = tabs.length - 1;
      else return;
      e.preventDefault();
      select(n, true);
    });
  });
  select(0);
})();