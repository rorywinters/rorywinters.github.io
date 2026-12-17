#!/usr/bin/env python3
# Script 2 - Add missing icons to lessons (Rory, Dec 4, 2026).
# Rule: every lesson shows a button's icon every time it names that button (no 10-lesson limit).
# Run from the repo folder:  python3 tools/add_icons.py        (writes changes)
#                            python3 tools/add_icons.py --dry  (only reports)
# How it works: it learns which icon goes with which bold name from the lessons that already
# show it (**Preview** ![...](../../assets/construct3/icon-preview.png)), then adds that same
# icon wherever the same bold name appears in that program's lessons without one.
# It skips the front matter, headings, the Lesson Flow Chart and code blocks.
import glob, re, sys, collections

DRY = '--dry' in sys.argv
# Which icon folders each lesson folder may use (Blender 5.2 can borrow the 5.3 icons).
SOURCES = {
    'blender': ['blender', 'blender5.3', 'windows'], 'blender5.3': ['blender5.3', 'windows'],
    'construct3': ['construct3', 'piskel'], 'piskel': ['piskel'], 'unreal': ['unreal', 'windows'],
    'unity': ['unity', 'windows'], 'godot': ['godot', 'windows'], 'fusion': ['fusion', 'windows'],
    'nomad': ['fusion', 'windows'], 'scratch': ['scratch'],
}
PAIR = re.compile(r'\*\*([^*\n]{1,40})\*\*\s*(!\[[^\]]*\]\((?:\.\./)+assets/([\w.-]+)/(?:svg/)?icon-[\w.-]+\.(?:png|svg)\))')
BOLD = re.compile(r'\*\*([^*\n]{1,40})\*\*(?!\s*!\[)')

def body_lines(text):
    """Yield (index, line, editable) for each line of a lesson."""
    lines = text.split('\n'); fm = 0; code = False
    for i, l in enumerate(lines):
        if i == 0 and l == '---': fm = 1; yield i, l, False; continue
        if fm == 1: 
            if l == '---': fm = 2
            yield i, l, False; continue
        if l.startswith('```'): code = not code; yield i, l, False; continue
        yield i, l, not code and not l.startswith('#')

lessons = sorted((glob.glob('*/*/lesson.md') + glob.glob('*/lesson.md')))
learned = collections.defaultdict(lambda: collections.defaultdict(collections.Counter))
for p in lessons:
    text = open(p, encoding='utf-8').read()
    for _, l, ok in body_lines(text):
        if not ok: continue
        for m in PAIR.finditer(l):
            label = m.group(1).strip()
            # The green Trigger arrow belongs to "On ..." events only, not to object names.
            if 'Trigger' in m.group(2) and not label.startswith('On '): continue
            learned[m.group(3)][label][m.group(2)] += 1

# Names that are too general, or whose icon changes with the object: never auto-add these.
SKIP = {'Timeline', 'Create', 'New', 'Object Data Properties', 'Add', 'OK', 'Apply', 'Import'}  # Import: Unreal has two different Import buttons

# Names that are also a box or field (Scale X, Location...): only add the tool icon when the line talks about the tool.
NEEDS = {'Scale': 'tool', 'Rotate': 'tool', 'Move': 'tool', 'Transform': 'tool', 'Material': '+ Add', 'Draw': 'tool', 'Fill': 'tool'}

def pick(folder, label, line=''):
    if label in SKIP: return None
    if label in NEEDS and NEEDS[label] not in line: return None
    for src in SOURCES.get(folder, [folder]):
        c = learned.get(src, {}).get(label)
        if c:
            (best, n), *others = c.most_common()
            if not others or n > others[0][1]: return best
            return None  # two icons for one name and no clear favourite: leave it
    return None

total = 0
for p in lessons:
    folder = p.split('/')[0]
    text = open(p, encoding='utf-8').read(); lines = text.split('\n'); added = [0]
    part_folder = folder
    for i, l, ok in body_lines(text):
        # A part whose heading says "(Blender)" inside another program's lesson uses the Blender icons.
        if l.startswith('## '): part_folder = 'blender5.3' if '(Blender)' in l else folder
        if not ok: continue
        def sub(m):
            icon = pick(part_folder, m.group(1).strip(), l)
            if not icon: return m.group(0)
            added[0] += 1
            # icons are learned from lessons at different folder depths: rebuild the path for this lesson
            icon = re.sub(r'\]\((?:\.\./)+assets/', '](' + '../' * p.count('/') + 'assets/', icon)
            return m.group(0) + ' ' + icon
        lines[i] = BOLD.sub(sub, l)
    if added[0]:
        total += added[0]
        print(f'{p}: {added[0]} icon(s)')
        if not DRY: open(p, 'w', encoding='utf-8').write('\n'.join(lines))
print(f'Total icons {"to add" if DRY else "added"}: {total}')
