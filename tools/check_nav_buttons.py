# Script 27 - check_nav_buttons.py
# Rory, Dec 11, 2026: "keep the color pattern going on the top of the page as well ... make that a script
# ... to go through all the lessons like that for the whole website."
#
# The colours live in two shared files, so every page gets them without editing the page:
#   top row    : assets/nav.js        -> ⌂ Home green (#2f8a2f), ← Back blue (#2f6fdb)
#   bottom row : assets/lesson-end.js -> ← Previous Lesson blue, ⌂ Home green, Next Lesson → blue
# (A Home button that stays inside a simulator stays orange - sitehome.js.)
#
# This script checks that:
#   1. both shared files still hold the colour pattern,
#   2. every lesson page loads nav.js (top row) and lesson-end.js (bottom row, directly or through md-lesson.js),
#   3. every page loads the same ?v= of nav.js and md-lesson.js (so phones don't keep an old copy).
# Run from the repo folder:  python3 tools/check_nav_buttons.py      (exit code 1 if anything is wrong)
import os, re, sys
from collections import Counter

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
GREEN, BLUE = '#2f8a2f', '#2f6fdb'
problems = []

def read(p):
    with open(os.path.join(ROOT, p), encoding='utf-8', errors='ignore') as f:
        return f.read()

nav, end = read('assets/nav.js'), read('assets/lesson-end.js')
if not re.search(r'a\.navHome\{[^}]*' + GREEN, nav): problems.append('assets/nav.js: top Home is not green ' + GREEN)
if not re.search(r'a\.navBack\{[^}]*' + BLUE, nav): problems.append('assets/nav.js: top Back is not blue ' + BLUE)
if 'class="navHome"' not in nav or 'class="navBack"' not in nav: problems.append('assets/nav.js: Home/Back links lost their navHome/navBack class')
if end.count(BLUE) < 1 or 'lessonprev' not in end or 'lessonnext' not in end: problems.append('assets/lesson-end.js: blue Previous/Next buttons missing')
if 'background:' + GREEN not in end: problems.append('assets/lesson-end.js: middle Home is not green ' + GREEN)

navv, mdv, pages = Counter(), Counter(), 0
for dp, dn, fn in os.walk(ROOT):
    dn[:] = [d for d in dn if not d.startswith('.') and d not in ('tools', 'node_modules')]
    if 'lesson.md' not in fn: continue
    rel = os.path.relpath(dp, ROOT)
    if 'index.html' not in fn:
        problems.append(rel + '/: has lesson.md but no index.html'); continue
    pages += 1
    h = read(os.path.join(rel, 'index.html'))
    m = re.search(r'assets/nav\.js\?v=(\w+)', h)
    if m: navv[m.group(1)] += 1
    elif 'assets/nav.js' not in h and 'md-lesson.js' not in h: problems.append(rel + '/: no top Home/Back row (nav.js not loaded)')
    m = re.search(r'assets/md-lesson\.js\?v=(\w+)', h)
    if m: mdv[m.group(1)] += 1
    elif 'lesson-end.js' not in h: problems.append(rel + '/: no Previous/Home/Next row (lesson-end.js not loaded)')

for name, c in (('nav.js', navv), ('md-lesson.js', mdv)):
    if len(c) > 1: problems.append(name + ' loaded with different ?v= numbers: ' + ', '.join('%s x%d' % kv for kv in c.most_common()))

print('Script 27: checked %d lesson pages.' % pages)
if problems:
    print('%d problem(s):' % len(problems)); [print('  - ' + p) for p in problems]; sys.exit(1)
print('All lessons: top Home green / Back blue, bottom Previous blue / Home green / Next blue.')
