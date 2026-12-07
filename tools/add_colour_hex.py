# Script 12 - add_colour_hex.py  (Rory, Dec 7, 2026: "always list colors as a clickable Hex number, make it a script")
# Adds the click-to-copy hex code wherever a lesson names a colour for students to use, the way
# Script 2 (add_icons.py) adds icons.
#   - "set **Default Value** to white"        -> "set **Default Value** to white (Hex `FFFFFF`)"
#   - "choose **white**"                       -> "choose **white** (Hex `FFFFFF`)"
# The code for a colour comes from the same lesson when it already gives one ("blue `2060FF`"),
# otherwise from the site palette below, so a colour keeps one code across the site.
# Lines that already have a code are left alone. Blender 5.2 (blender/) is skipped (CLAUDE.md rule 11).
# Run from the repo folder after writing or changing lessons:  python3 tools/add_colour_hex.py
# Then run Script 11 (check_colour_hex.py) to see anything it couldn't fix.
import os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PALETTE = {   # the site's standard codes
    'red': 'E02020', 'orange': 'FF6A00', 'yellow': 'FFD400', 'green': '20C040', 'blue': '2060FF',
    'purple': '9030E0', 'pink': 'FF5FA2', 'white': 'FFFFFF', 'black': '000000', 'grey': '808080',
    'gray': '808080', 'brown': '8B5A2B', 'teal': '14B8A6', 'cyan': '00C8FF', 'gold': 'FFC832',
    'magenta': 'FF00FF', 'violet': '8B5CF6',
}
NAMES = '|'.join(sorted(PALETTE, key=len, reverse=True))
ADJ = r'(?:bright |dark |light |pale |deep |pure )?'
COLW = r'(' + ADJ + r'(?:' + NAMES + r'))'
CODE = re.compile(r'`#?[0-9A-Fa-f]{6}`|\*\*#[0-9A-Fa-f]{6}\*\*')
LEARN = re.compile(r'\b' + COLW + r'\b[^`|\n]{0,30}?`#?([0-9A-Fa-f]{6})`', re.I)
# where a colour is being given to students
PATS = [
    re.compile(r'(\b(?:pick|choose|select)\b[^.|]{0,40}?\*\*)' + COLW + r'(\*\*)', re.I),
    re.compile(r'(\b(?:default value|colou?r|base colou?r|tint|text colou?r|background colou?r)\*{0,2} to \*{0,2})' + COLW + r'(\*{0,2})(?=[\s.,;)])', re.I),
]
# NOT "(blue)" on its own: in lessons that is usually an axis, a Scratch block category or a colour-coded
# setting label (amber / green / red), which students never type in. Lists of materials like
# "`MI_South` (blue)" get their codes by hand (Script 11 doesn't flag them).


def code_for(word, local):
    w = word.lower()
    base = w.split()[-1]
    return local.get(w) or local.get(base) or PALETTE[base]


def fix_line(line, local):
    if CODE.search(line):
        return line, 0
    n = 0
    for pat in PATS:
        def sub(m):
            nonlocal n
            word = m.group(2)
            c = code_for(word, local)
            n += 1
            return m.group(1) + word + m.group(3) + ' (Hex `' + c + '`)'
        line = pat.sub(sub, line)
    return line, n


def main():
    total = 0
    for dp, dn, fn in os.walk(ROOT):
        dn[:] = [d for d in dn if not d.startswith('.') and d != 'node_modules']
        rel = os.path.relpath(dp, ROOT) + os.sep
        if rel.startswith('blender' + os.sep):
            continue
        if 'lesson.md' not in fn:
            continue
        p = os.path.join(dp, 'lesson.md')
        lines = open(p, encoding='utf-8').read().split('\n')
        local = {}
        for l in lines:
            for m in LEARN.finditer(l):
                local.setdefault(m.group(1).lower(), m.group(2).upper())
        out, in_code, front, changed = [], False, 0, 0
        for i, l in enumerate(lines):
            if i == 0 and l.strip() == '---':
                front = 1
            elif front == 1 and l.strip() == '---':
                front = 2; out.append(l); continue
            if front == 1 or l.lstrip().startswith('```'):
                if l.lstrip().startswith('```'):
                    in_code = not in_code
                out.append(l); continue
            # skip code blocks, the Lesson Flow Chart (brief) and table header rows
            if in_code or l.startswith('#'):
                out.append(l); continue
            nl, n = fix_line(l, local)
            changed += n
            out.append(nl)
        if changed:
            open(p, 'w', encoding='utf-8').write('\n'.join(out))
            print('  %s: %d colour%s given a hex code' % (os.path.relpath(p, ROOT), changed, '' if changed == 1 else 's'))
            total += changed
    print('Script 12: %d colour%s given a click-to-copy hex code.' % (total, '' if total == 1 else 's'))


if __name__ == '__main__':
    main()
