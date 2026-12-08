# Script 15 — put Scratch icons into the Scratch lessons (Rory, Dec 8, 2026: "put them in where the lesson can use them")
# Every **bold name** in scratch/*/lesson.md that is a Scratch button, tab, tool or block gets its icon
# from assets/scratch/ right after it, every time (CLAUDE.md rule 15). Blocks are matched from the
# names in assets/scratch/icons.json, so "change x by (10)", "change x by" and "change x by 5" all find
# the same block. Run:  python3 tools/add_scratch_icons.py        (writes)
#                       python3 tools/add_scratch_icons.py --dry  (only lists what it would add)
import glob, json, os, re, sys
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(root)
DRY = '--dry' in sys.argv
rows = json.load(open('assets/scratch/icons.json', encoding='utf-8'))
NAME = {r['file']: r['name'] for r in rows}

def norm(s):
    s = s.replace('`', '').replace('−', '-').lower()
    return re.sub(r'\s+', ' ', s).strip()

# Blocks: build a pattern from each block's name, with every ( ) [ ] < > slot matching anything (or nothing).
BLOCKS = []
for r in rows:
    if not r['file'].startswith('icon-block-'): continue
    n = norm(r['name']).rstrip('?% ').strip()
    if n[0] in '([<': continue  # starts with a slot (or, and, of, +, >...): exact list only
    parts = re.split(r'(\([^()]*\)|\[[^\]]*\]|<[^<>]*>)', n)
    pat = ''
    for p in parts:
        if not p: continue
        if p[0] in '([<': pat += r'(?:\s+(?:[(\[<].*|[-\w.#\u2212]+(?:\s+[-\w.#\u2212]+)?))?\s*'
        else: pat += re.escape(p.strip()).replace(r'\ ', r'\s*')
    lit = re.sub(r'\([^()]*\)|\[[^\]]*\]|<[^<>]*>', ' ', n); lit = re.sub(r'\s+', ' ', lit).strip()
    if ' ' not in lit: continue  # one-word blocks (show, size, costume...): exact list only  # "( ) + ( )" and the like: only matched from the exact list below
    BLOCKS.append((re.compile(pat + r'\s*[?%]?\s*$'), r['file'], len(lit)))
BLOCKS.sort(key=lambda b: -b[2])

# Exact names (buttons, tabs, tools, and blocks the lessons name in a short way).
EXACT = {
 'Code': 'tab-code', 'Costumes': 'tab-costumes', 'Sounds': 'tab-sounds',
 'green flag': 'green-flag', 'Green flag': 'green-flag', 'Stop': 'stop', 'Stop sign': 'stop',
 'Motion': 'cat-motion', 'Looks': 'cat-looks', 'Sound': 'cat-sound', 'Events': 'cat-events', 'Control': 'cat-control',
 'Sensing': 'cat-sensing', 'Operators': 'cat-operators', 'Variables': 'cat-variables', 'My Blocks': 'cat-my-blocks',
 'Choose a Sprite': 'choose-sprite', 'Choose a Backdrop': 'choose-backdrop', 'Choose a Costume': 'choose-costume',
 'Choose a Sound': 'choose-sound', 'Paint': 'sprite-menu-paint', 'Upload Sprite': 'sprite-menu-upload', 'Surprise': 'sprite-menu-surprise',
 'Choose a Sprite → Paint': 'sprite-menu-paint',
 'Select': 'paint-tool-select', 'Reshape': 'paint-tool-reshape', 'Brush': 'paint-tool-brush', 'Eraser': 'paint-tool-eraser',
 'Line': 'paint-tool-line', 'Circle': 'paint-tool-circle', 'Rectangle': 'paint-tool-rectangle', 'Text': 'paint-tool-text',
 'Fill': 'paint-fill-colour', 'Outline': 'paint-outline-colour', 'Convert to Bitmap': 'paint-convert-to-bitmap',
 'Group': 'paint-group', 'Ungroup': 'paint-ungroup', 'Forward': 'paint-forward', 'Backward': 'paint-backward', 'Front': 'paint-front',
 'Flip Horizontal': 'paint-flip-horizontal', 'Flip Vertical': 'paint-flip-vertical',
 'Make a Variable': 'block-make-a-variable', 'Make a List': 'block-make-a-list', 'Make a Block': 'block-make-a-block',
 'File': 'menu-file', 'Edit': 'menu-edit', 'Settings': 'menu-settings', 'Share': 'share', 'Tutorials': 'tutorials',
 'File → Save to your computer': 'menu-file', 'File → Load from your computer': 'menu-file', 'File → New': 'menu-file',
 'Add Extension': 'add-extension', 'Full screen': 'full-screen',
 'if': 'block-if-then', 'else': 'block-if-then-else', 'wait': 'block-wait', 'forever': 'block-forever',
 'show': 'block-show', 'hide': 'block-hide', 'broadcast': 'block-broadcast', 'stop all': 'block-stop', 'stop [all]': 'block-stop', 'size': 'block-size', 'answer': 'block-answer',
 '( ) + ( )': 'block-add', '( ) - ( )': 'block-subtract', '( ) * ( )': 'block-multiply', '( ) / ( )': 'block-divide',
 '( ) < ( )': 'block-less-than', '( ) > ( )': 'block-greater-than', '( ) = ( )': 'block-equals', '< > or < >': 'block-or', '< > and < >': 'block-and', '(backdrop #) of (Stage)': 'block-of-stage', '( backdrop # ) of ( Stage )': 'block-of-stage',
 '( ) of ( )': 'block-of-stage', '(y position) of (Crate)': 'block-of-stage', 'or': 'block-or', 'and': 'block-and', 'not': 'block-not',
}
# Names that need a word on the same line, so a plain mention isn't given a tool icon.
NEEDS = {'Text': 'tool', 'Line': 'tool', 'Circle': 'tool', 'Brush': 'tool', 'Eraser': 'tool',
         'or': 'block', 'and': 'block', 'not': 'block', 'Front': 'layer', 'Stop': 'sign',
         'Paint': 'Choose a', 'Group': 'shape', 'File': 'menu', 'Edit': 'menu', 'Settings': 'menu'}

def icon_for(label, line):
    if label in EXACT:
        need = NEEDS.get(label)
        if need and need not in re.sub(r'!\[[^\]]*\]\([^)]*\)', '', line): return None
        return 'icon-' + EXACT[label] + '.png'
    n = norm(label)
    if n in ('x', 'y'):
        return ('icon-sprite-%s.png' % n) if ('box' in line or 'sprite pane' in line.lower()) else None
    for pat, f, _ in BLOCKS:
        if pat.match(n): return f
    return None

BOLD = re.compile(r'\*\*(?![\s!])([^*\n]{1,80}?)(?<!\s)\*\*(?!\s*!\[)')
total = 0; seen = {}
for p in sorted(glob.glob('scratch/*/lesson.md')):
    lines = open(p, encoding='utf-8').read().split('\n'); fm = 0; code = False; added = 0
    for i, l in enumerate(lines):
        if i == 0 and l == '---': fm = 1; continue
        if fm == 1:
            if l == '---': fm = 2
            continue
        if l.startswith('```'): code = not code; continue
        if code or l.startswith('#'): continue
        def sub(m):
            global total
            nonlocal_added[0]
            ic = icon_for(m.group(1).strip(), l)
            if not ic or not os.path.exists('assets/scratch/' + ic): return m.group(0)
            nonlocal_added[0] += 1
            seen.setdefault((m.group(1).strip(), ic), 0); seen[(m.group(1).strip(), ic)] += 1
            return m.group(0) + ' ![%s](../../assets/scratch/%s)' % (NAME.get(ic, '').replace(']', ')').replace('[', '(') or 'icon', ic)
        nonlocal_added = [0]
        lines[i] = BOLD.sub(sub, l)
        added += nonlocal_added[0]
    total += added
    if added: print('%s: %d icon(s)' % (p, added))
    if added and not DRY: open(p, 'w', encoding='utf-8').write('\n'.join(lines))
if DRY:
    for (lab, ic), n in sorted(seen.items(), key=lambda x: x[0][1]): print('  %-45s -> %s (%d)' % (lab[:45], ic, n))
print('Script 15: %d icon(s) %s' % (total, 'to add' if DRY else 'added'))
