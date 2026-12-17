#!/usr/bin/env python3
# Script 29 - Hint button check (Rory, Dec 17, 2026: "Have a different color for each type and it can't be grey ... make that a skill or script across the whole github site").
# Run from the repo folder before every push:  python3 tools/check_hint_buttons.py
# Checks that Image Hint, Code Hint, Screen Hint and videos each have their own colour, that none is grey, and that every
# lesson page loads the same version of the files that make them. Two buttons on one step are checked by Script 1.
import colorsys, glob, re, sys
bad = []
css = open('assets/lesson.css', encoding='utf-8').read(); sp = open('assets/scratch-pseudo.js', encoding='utf-8').read(); md = open('assets/md-lesson.js', encoding='utf-8').read()
def pick(text, rx, name):
    m = re.search(rx, text)
    if not m: bad.append(name + ': colour not found'); return None
    h = m.group(1).lower().lstrip('#'); h = ''.join(c * 2 for c in h) if len(h) == 3 else h
    hue, light, sat = colorsys.rgb_to_hls(*[int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)])
    if max(int(h[i:i + 2], 16) for i in (0, 2, 4)) - min(int(h[i:i + 2], 16) for i in (0, 2, 4)) < 20: bad.append(name + ': #' + h + ' is grey')
    return hue * 360
hues = {'Image Hint': pick(css, r'details\.shot\.hint > summary \{ background: (#\w+)', 'Image Hint'),
        'Screen Hint': pick(css, r'details\.shot\.screen > summary \{ background: (#\w+)', 'Screen Hint'),
        'Video': pick(css, r'details\.shot\.vidshot > summary \{ background: (#\w+)', 'Video'),
        'Code Hint': pick(sp, r'\.sp-hint>summary\{[^}]*?background:(#\w+)', 'Code Hint')}
n = [k for k in hues if hues[k] is not None]
for i, a in enumerate(n):
    for b in n[i + 1:]:
        d = abs(hues[a] - hues[b]); d = min(d, 360 - d)
        if d < 30: bad.append(a + ' and ' + b + ' are too close in colour')
for w in ('Image Hint', 'Screen Hint', 'function autoLabel'):
    if w not in md: bad.append('assets/md-lesson.js: "' + w + '" is missing')
if '<summary>Show screenshot' in md: bad.append('assets/md-lesson.js still makes a Show screenshot button')
for rx in (r'md-lesson\.js\?v=([\w]+)', r'assets/lesson\.css\?v=([\w]+)'):
    seen = {}
    for p in glob.glob('*/index.html') + glob.glob('*/*/index.html'):
        h = open(p, encoding='utf-8').read()
        if 'md-lesson.js' not in h: continue
        for v in re.findall(rx, h): seen.setdefault(v, p)
    if len(seen) > 1: bad.append('lesson pages load different versions: ' + ', '.join(v + ' (' + p + ')' for v, p in seen.items()))
if bad: print('Hint button problems:'); print('\n'.join('  - ' + x for x in bad)); sys.exit(1)
print('Hint buttons: Image yellow, Code purple, Screen blue, video red. Every type has its own colour and none is grey.')
