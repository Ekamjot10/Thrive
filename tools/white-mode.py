"""Works out the colours for white mode and writes them into white.css, below the marker line.

Run it from the site folder after adding a section, or after changing a section's --bg or its background drawing:
    python3 tools/white-mode.py
Everything above the marker in white.css is written by hand and is left alone.
"""
import colorsys, glob, re
from collections import defaultdict

MARK = '/* ---------- made by tools/white-mode.py: do not edit below ---------- */\n'
INK, FOOT = '#1d1145', '#12092f'
# Sections that should be plain white, and the colour their scenery leans toward
PLAIN = {INK: '#4a2b94'}
FIXED = {FOOT: '#efecf9', '#fff4e2': '#fffbf3'}


def rgb(h): return [int(h[i:i + 2], 16) for i in (1, 3, 5)]
def hexa(c): return '#' + ''.join('%02x' % round(max(0, min(255, v))) for v in c)
def mix(a, b, t): return hexa([x + (y - x) * t for x, y in zip(rgb(a), rgb(b))])
def light(h): r, g, b = rgb(h); return (.299 * r + .587 * g + .114 * b) / 255


def hls(h): return colorsys.rgb_to_hls(*[v / 255 for v in rgb(h)])
def of(h, l, s): return hexa([v * 255 for v in colorsys.hls_to_rgb(h, l, s)])


def tint(bg):  # nearly white, in the section's own hue
    if bg in PLAIN: return '#ffffff'
    if bg in FIXED: return FIXED[bg]
    h, l, s = hls(bg)
    return of(h, .955 if light(bg) > .5 else .965, .3 if bg in grim else 1)


def deep(bg):  # headings: the section's own colour when it is dark enough to read
    return INK if light(bg) > .42 or bg == INK else bg


def scenery(bg, c):  # as far from the pale background as it was from the old one
    far = max(abs(x - y) for x, y in zip(rgb(bg), rgb(c))) / 255
    lean = PLAIN.get(bg, '#8a6a3a' if bg == '#fff4e2' else bg)
    h, l, s = hls(lean)
    bright = light(bg) > .5
    lean = of(h, .5, .3 if bg in grim else .8)
    return mix(tint(bg), lean, min(.4 if bright else .24, far * (1.7 if bright else .85)))


grim = set()  # the serious sections, which stay muted
bgs, sky, clash = set(), {}, defaultdict(set)
for f in sorted(glob.glob('*.html')):
    for cls, bg, body in re.findall(r'<section class="slide([^"]*)"[^>]*style="--bg:(#\w{6})[^>]*>(.*?)</section>', open(f, encoding='utf-8').read(), re.S):
        bgs.add(bg)
        if 'grim' in cls: grim.add(bg)
        m = re.search(r'<div class="sky">(.*?)</svg></div>', body, re.S)
        if not m: continue
        for a, c in re.findall(r'(fill|stroke)="(#[0-9a-fA-F]{3,6})"', m.group(1)):
            full = c if len(c) == 7 else '#' + ''.join(x * 2 for x in c[1:])
            clash[a, c].add(bg); sky[a, c, bg] = scenery(bg, full)

out = []
for bg in sorted(bgs):
    out.append('.white .slide[style*="--bg:%s"] { --bg: %s !important; --deep: %s; }' % (bg, tint(bg), deep(bg)))
for bg in sorted(bgs | {FOOT}):
    out.append('.white .edge [fill="%s"] { fill: %s; }' % (bg, tint(bg)))
same = defaultdict(list)
for (a, c, bg), new in sorted(sky.items()):
    # a colour used by two different sections needs to say which one it means
    where = '.slide[style*="%s"] ' % bg if len(clash[a, c]) > 1 else ''
    same[a, new].append('.white %s.sky [%s="%s"]' % (where, a, c))
for (a, new), sel in sorted(same.items()):
    out.append('%s { %s: %s; }' % (', '.join(sel), a, new))

css = open('white.css', encoding='utf-8').read().split(MARK)[0]
open('white.css', 'w', encoding='utf-8').write(css + MARK + '\n'.join(out) + '\n')
print(len(bgs), 'section colours,', len(sky), 'scenery colours')
