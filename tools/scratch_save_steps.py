#!/usr/bin/env python3
# Script 28 (Dec 13, 2026, Rory: "you should explain that way better")
# Rewrites the save and open steps in every Scratch lesson so students know:
#  - the grey box only COPIES the name, it doesn't download anything;
#  - the name goes in Scratch's project title box, then File -> Save to your computer;
#  - the file lands in Downloads as <name>.sb3.
# Files they open (not type) are shown in bold, not as a grey copy box.
# Run: python3 tools/scratch_save_steps.py   (safe to run again: it only changes the old wording)
import re, glob, sys
ICON = '![File menu](../../assets/scratch/icon-menu-file.png)'
FS = '**File → Save to your computer** ' + ICON
FL = '**File → Load from your computer** ' + ICON

def save(name):
    return (f"Save it: click the project title box at the top of Scratch and change the name to `{name}`. "
            f"(Click the grey box to copy the name, then click in the title box and press **Ctrl+V**.) "
            f"Then choose {FS}. Your file **{name}.sb3** goes to your **Downloads** folder. "
            f"The grey box only copies the name. It doesn't download anything.")

def opened(old, new):
    return (f"Choose {FL} and open **{old}.sb3** from your **Downloads** folder. "
            f"Then click the project title box at the top of Scratch and change the name to `{new}` "
            f"(click the grey box to copy it, then press **Ctrl+V** in the title box).")

N = r'([A-Za-z0-9-]+)'
FSre = re.escape('**File → Save to your computer** ') + r'!\[File menu\]\([^)]*\)'
FLre = re.escape('**File → Load from your computer** ') + r'!\[File menu\]\([^)]*\)'
RULES = [
    (re.compile(r'Choose ' + FSre + r'\. Your browser saves `' + N + r'\.sb3`\.'), lambda m: save(m.group(1))),
    (re.compile(r'Choose ' + FSre + r' to save `' + N + r'\.sb3`\.'), lambda m: save(m.group(1))),
    (re.compile(r'Save with ' + FSre + r' as `' + N + r'\.sb3`\.'), lambda m: save(m.group(1))),
    (re.compile(r'Save as `' + N + r'\.sb3` with ' + FSre + r'\.'), lambda m: save(m.group(1))),
    (re.compile(r'(?<![A-Za-z])Save `' + N + r'\.sb3`\.'), lambda m: save(m.group(1))),
    (re.compile(r'Open `' + N + r'\.sb3` and name it `' + N + r'`\.'), lambda m: opened(m.group(1), m.group(2))),
    (re.compile(r'Open `' + N + r'\.sb3` with ' + FLre + r'\.'), lambda m: f"Choose {FL} and open **{m.group(1)}.sb3** from your **Downloads** folder."),
    (re.compile(r'(' + FLre + r'),? (?:pick|and open) `' + N + r'\.sb3`'), lambda m: f"{m.group(1)} and open **{m.group(2)}.sb3** from your **Downloads** folder"),
    (re.compile(r'\*\*File you need:\*\* your `' + N + r'\.sb3`'), lambda m: f"**File you need:** your **{m.group(1)}.sb3** (in your **Downloads** folder)"),
    (re.compile(r'for example `' + N + r'\.sb3`'), lambda m: f"for example **{m.group(1)}.sb3** (in your **Downloads** folder)"),
]
total = 0
for p in sorted(glob.glob('scratch/*/lesson.md')):
    s = open(p).read(); n0 = 0
    for rx, fn in RULES:
        s, n = rx.subn(fn, s); n0 += n
    if n0:
        open(p, 'w').write(s); total += n0; print(f'{p}: {n0}')
left = [(p, i+1, l.strip()[:90]) for p in glob.glob('scratch/*/lesson.md') for i, l in enumerate(open(p)) if re.search(r'`[A-Za-z0-9 ()-]+\.sb3`', l)]
print('Script 28: changed', total, 'steps. Still showing a .sb3 grey box:', len(left))
for x in left: print('  ', *x)
