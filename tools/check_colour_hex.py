# Script 11 - check_colour_hex.py  (Rory, Dec 7, 2026)
# Every lesson step that has students pick a colour must give the exact hex code,
# written as `RRGGBB` (in backticks) on a line that says "Hex", or as **#RRGGBB** (bold), e.g.
#   In the **Hex sRGB** box type `FF6A00` (bright orange; click the code to copy it)
# assets/lesson.js then shows the code with a colour chip, and clicking it copies it.
#
# This script lists every line in a lesson.md that names a colour to pick
# ("pick **bright orange**", "choose **white**", "drag the brightness bar") with no hex code.
# Run it from the repo folder before every push:  python3 tools/check_colour_hex.py
# Exit code 1 when something is listed.
#
# Blender 5.2 lessons (folder blender/) are skipped: they stay as they are (CLAUDE.md rule 11).
import os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SKIP = ('blender' + os.sep,)
COL = r'(?:bright |dark |light |pale |deep |pure )?(?:red|orange|yellow|green|blue|purple|pink|white|black|grey|gray|brown|teal|cyan|gold|magenta|violet)'
PICK = re.compile(r'(?:\bpick|\bchoose|\bselect|\bset (?:it|the colou?r) to|\bcolou?r(?: box)? to|\bmake it)\b[^.|]{0,40}?\*\*' + COL + r'\*\*', re.I)
BAR = re.compile(r'brightness bar|drag the colou?r wheel|\b(?:default value|colou?r|base colou?r|tint|text colou?r)\*{0,2} to \*{0,2}' + COL + r'\b', re.I)   # V2: 'set Default Value to white' (Dec 7, 2026)   # a free choice ('pick a colour you like') is fine
HEX = re.compile(r'(?<![0-9A-Za-z])#?[0-9A-Fa-f]{6}(?![0-9A-Za-z])')
OKHEX = re.compile(r'`#?[0-9A-Fa-f]{6}`|\*\*#[0-9A-Fa-f]{6}\*\*')   # `FF6A00` (on a line that says Hex) or **#FF6A00**: both click to copy (assets/lesson.js)

found = []
for dp, dn, fn in os.walk(ROOT):
    dn[:] = [d for d in dn if not d.startswith('.') and d != 'node_modules']
    rel = os.path.relpath(dp, ROOT) + os.sep
    if rel.startswith(SKIP):
        continue
    for f in fn:
        if f != 'lesson.md':
            continue
        p = os.path.join(dp, f)
        in_code = False
        for n, line in enumerate(open(p, encoding='utf-8'), 1):
            if line.lstrip().startswith('```'):
                in_code = not in_code
                continue
            if in_code:
                continue
            if PICK.search(line) or BAR.search(line):
                if not OKHEX.search(line):
                    why = 'hex code is there but not click-to-copy: write `RRGGBB` or **#RRGGBB**' if HEX.search(line) else 'no hex code'
                    found.append((os.path.relpath(p, ROOT), n, why, line.strip()[:140]))
                elif not re.search(r'hex', line, re.I) and not re.search(r'\*\*#[0-9A-Fa-f]{6}\*\*', line):
                    found.append((os.path.relpath(p, ROOT), n, 'line must say "Hex" so the code is click-to-copy', line.strip()[:140]))

if found:
    print('Colour steps without a click-to-copy hex code (%d):' % len(found))
    for p, n, why, t in found:
        print('  %s:%d  [%s]  %s' % (p, n, why, t))
    sys.exit(1)
print('Every colour step gives a click-to-copy hex code.')
