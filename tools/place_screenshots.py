#!/usr/bin/env python3
# Script 6 - Put screenshots right under the step they belong to (Rory, Dec 4, 2026).
# Usage: python3 tools/place_screenshots.py LESSON.md "picture-file-part=>words from the step" ...
# Each screenshot line (![..](..) or @figure ..) whose file matches is moved to sit indented under
# the numbered step that contains the given words, so it shows as a small 📷 button inside that step.
import sys, re
path, pairs = sys.argv[1], [a.split('=>', 1) for a in sys.argv[2:]]
lines = open(path, encoding='utf-8').read().split('\n')
for pic, step in pairs:
    i = next((k for k, l in enumerate(lines) if (l.strip().startswith('![') or l.strip().startswith('@figure')) and pic in l), None)
    if i is None: print('no picture', pic); continue
    shot = lines.pop(i).strip()
    if i < len(lines) and not lines[i].strip() and i > 0 and not lines[i - 1].strip(): lines.pop(i)   # drop the blank line it leaves
    j = next((k for k, l in enumerate(lines) if re.match(r'^\s*\d+\. ', l) and step in l), None)
    if j is None: print('no step', step); lines.insert(i, shot); continue
    ind = len(re.match(r'^\s*', lines[j]).group(0)) + 3
    k = j + 1
    while k < len(lines) and lines[k].strip() and len(re.match(r'^\s*', lines[k]).group(0)) >= ind: k += 1   # after sub-bullets and earlier pictures
    lines.insert(k, ' ' * ind + shot)
    print('moved', pic, '-> step:', lines[j].strip()[:50])
open(path, 'w', encoding='utf-8').write('\n'.join(lines))
