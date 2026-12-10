#!/usr/bin/env python3
# Script 25 — check_event_tables.py (Rory, Dec 10, 2026: "if you have a picture use the picture, if not use the
# clearer version of the formatted table. Make it a script or skill").
# Lists every event table row (a table whose header has Condition and Action) that crams two or more
# actions into one cell with " · " instead of one numbered action per line ("1. ...<br>2. ...").
# Fix each one: use a picture of the finished event when one exists (@figure+ in place of the table),
# otherwise write the actions as "1. ...<br>2. ...<br>3. ...".
# Usage: python3 tools/check_event_tables.py [--fix] [lesson.md ...]   (no files = every lesson.md on the site)
# --fix rewrites each crammed cell as a numbered list (use a picture instead by hand when one exists).
import glob, re, sys
fix = '--fix' in sys.argv
files = [a for a in sys.argv[1:] if a != '--fix'] or sorted(glob.glob('**/lesson.md', recursive=True))
found = 0
for f in files:
    if f.startswith('blender/'):
        continue  # rule 11: Blender 5.2 stays as it is
    lines = open(f, encoding='utf-8').read().split('\n')
    hdr = None
    for n, l in enumerate(lines, 1):
        if not l.startswith('|'):
            hdr = None; continue
        cells = [c.strip() for c in l.strip().strip('|').split('|')]
        if hdr is None:
            hdr = [c.lower() for c in cells]; continue
        if set(''.join(cells)) <= set('-: '):
            continue
        for k, (h, c) in enumerate(zip(hdr, cells)):
            if 'action' in h and c.count(' · ') >= 1 and '<br>' not in c:
                found += 1
                print(f'{f}:{n}: {len(c.split(" · "))} actions in one cell (event {cells[0]})')
                if fix:
                    cells[k] = '<br>'.join(f'{i}. {a.strip()}' for i, a in enumerate(c.split(' · '), 1))
                    lines[n - 1] = '| ' + ' | '.join(cells) + ' |'
    if fix:
        open(f, 'w', encoding='utf-8').write('\n'.join(lines))
print(f'{found} event row(s) to fix' if found else 'Every event table lists one action per line.')
