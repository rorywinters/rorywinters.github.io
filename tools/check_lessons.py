#!/usr/bin/env python3
# Script 1 - Lesson format check (Rory, Dec 4, 2026).
# Run from the repo folder before every push:  python3 tools/check_lessons.py
# Checks every lesson.md for the
# first-page format: Lesson details and Lesson Flow Chart folded, each first-page
# item under its own ### heading. Lists any lesson that breaks the rules.
import glob, re, sys

problems = []
for p in sorted((glob.glob('*/*/lesson.md') + glob.glob('*/lesson.md'))):
    s = open(p, encoding='utf-8').read()
    fm = s.split('\n---\n', 1)[0]
    body = s[len(fm):]
    if re.search(r'^foldintro:\s*(no|false)\s*$', fm, re.M | re.I):
        problems.append(p + ': foldintro is switched off')
    if '```brief' not in body:
        problems.append(p + ': no Lesson Flow Chart (```brief block)')
        continue
    intro = body.split('```brief', 1)[0]
    if '**Learning objective:**' in intro and '### About this lesson' not in intro:
        problems.append(p + ': Learning objective bullets are not under ### About this lesson')
    if '| Colour | Meaning |' in intro and '### Colour key' not in intro:
        problems.append(p + ': Colour table is not under ### Colour key')
    for m in re.finditer(r'^### ([^\n]+)\n\s*\n(?=### |\Z)', intro, re.M):
        problems.append(p + ': empty section "' + m.group(1) + '" on the first page')
    seen_heading = False
    for block in re.split(r'\n\s*\n', intro.strip()):
        if block.startswith('### '):
            seen_heading = True
        elif seen_heading and block.startswith('**') and ' · ' in block and '(this lesson)' in block:
            problems.append(p + ': series list sits inside a ### section (move it above About this lesson)')

# Dec 17, 2026 (rule 30): a step with two or more picture buttons needs a different label on each. Blender 5.2 is left alone (rule 11).
for p in sorted((glob.glob('*/*/lesson.md') + glob.glob('*/lesson.md'))):
    if p.startswith('blender/'): continue
    L = open(p, encoding='utf-8').read().split('\n'); i = 0
    while i < len(L):
        k = i
        while k < len(L) and re.match(r'^ +!\[', L[k]): k += 1
        if k - i > 1:
            labels = [x.split('![', 1)[1].split(']', 1)[0].partition(' | ') for x in L[i:k]]
            names = [a.strip() if sep else '' for a, sep, b in labels]
            if '' in names or len(set(names)) < len(names):
                problems.append(p + ' line ' + str(i + 1) + ': picture buttons on one step need their own labels, e.g. ![Sky | words](file.png)')
        i = max(k, i + 1)

# Hand-built HTML lessons (no lesson.md): the first page must be folded by hand.
for p in sorted(glob.glob('*/index.html') + glob.glob('*/*/index.html')):
    h = open(p, encoding='utf-8').read()
    if '<section class="intro">' in h and 'lessondetails' not in h:
        problems.append(p + ': hand-built lesson whose Lesson details are not folded')
    if '<section class="brief">' in h and '<summary>Lesson Flow Chart</summary>' not in h and 'md-lesson.js' not in h:
        problems.append(p + ': hand-built lesson whose Lesson Flow Chart is not folded')
    # Screenshots start collapsed behind a Show screenshot button (Rory, Dec 4, 2026).
    for m in (re.finditer(r'(<summary>Show screenshot</summary>)?<img [^>]*style="display:block', h) if 'class="part"' in h else []):
        if not m.group(1):
            problems.append(p + ': hand-built lesson has a screenshot showing open (wrap it in details class="shot")'); break

if problems:
    print('Lesson format problems:')
    print('\n'.join('  - ' + x for x in problems))
    sys.exit(1)
print('All lessons follow the first-page format.')
