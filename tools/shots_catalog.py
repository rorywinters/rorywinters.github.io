# Script 16 - screenshot catalogue (Rory, Dec 8, 2026: "Save all screen shots that can be used for
# tutorial in that software. Label them to help you make lessons easier for beginners to understand
# and I shouldn't have to tell you that in the future. make it a skill or script")
#
# Every program screenshot Rory sends is kept in assets/<program>/shots/ and labelled in
# assets/<program>/shots.json, so any later lesson can find and reuse it.
#
#   python3 tools/shots_catalog.py            update every shots.json, then report
#   python3 tools/shots_catalog.py find WORDS  search labels (e.g. find layer background)
#   python3 tools/shots_catalog.py check       report only (run before every push, like Script 1)
#
# Each entry: file, label (plain words for a beginner: what the picture shows), where (where on the
# screen it is), shows (the values or state in the picture, e.g. "Width 640, Height 360"), version,
# added, label_from ("rory-chat" = written when the screenshot arrived, "lesson-alt" = taken from a
# lesson's alt text, "file-name" = guessed from the file name: replace it), used_in (filled in by this
# script: which lessons show it).
import glob, json, os, re, sys, datetime

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
SKIP_DIRS = ('icons-original', 'svg')
PROGRAMS = sorted(d for d in os.listdir('assets') if os.path.isdir(os.path.join('assets', d)) and
                  (os.path.isdir(os.path.join('assets', d, 'shots')) or glob.glob(os.path.join('assets', d, 'icon-*'))))
LESSONS = glob.glob('*/lesson.md') + glob.glob('*/*/lesson.md')
TEXT = {p: open(p, encoding='utf-8').read() for p in LESSONS}
ALT = re.compile(r'!\[([^\]]*)\]\(([^)]+)\)')

def screenshots(program):
    """Program screenshots: everything in shots/, plus loose non-icon PNGs in the program folder."""
    base = os.path.join('assets', program)
    files = glob.glob(os.path.join(base, 'shots', '*.png')) + glob.glob(os.path.join(base, 'shots', '*.jpg'))
    files += [f for f in glob.glob(os.path.join(base, '*.png')) if not os.path.basename(f).startswith('icon')]
    return sorted(files)

def uses(path):
    name = os.path.basename(path); rel = path.replace('\\', '/')
    out, alts = [], []
    for lp, t in TEXT.items():
        for alt, src in ALT.findall(t):
            if src.endswith('/' + rel) or src.endswith(rel) or (os.path.basename(src) == name and rel.split('/')[1] in src):
                out.append(os.path.dirname(lp) + '/'); alts.append(alt)
    return sorted(set(out)), alts

def pretty(name):
    return re.sub(r'[-_]+', ' ', os.path.splitext(name)[0]).strip().capitalize()

def update(write=True):
    report = {'unlabelled': [], 'unused': [], 'total': 0}
    for prog in PROGRAMS:
        files = screenshots(prog)
        if not files: continue
        jp = os.path.join('assets', prog, 'shots.json')
        data = json.load(open(jp, encoding='utf-8')) if os.path.exists(jp) else []
        by = {e['file']: e for e in data}
        for f in files:
            rel = os.path.relpath(f, os.path.join('assets', prog)).replace('\\', '/')
            e = by.get(rel)
            used, alts = uses(f)
            if e is None:
                e = {'file': rel, 'label': '', 'where': '', 'shows': '', 'version': '', 'added': datetime.date.today().isoformat(), 'label_from': ''}
                by[rel] = e
            if not e.get('label'):
                if alts:
                    e['label'] = max(alts, key=len); e['label_from'] = 'lesson-alt'
                else:
                    e['label'] = pretty(os.path.basename(f)); e['label_from'] = 'file-name'
            e['used_in'] = used
            report['total'] += 1
            if e.get('label_from') == 'file-name': report['unlabelled'].append(prog + '/' + rel)
            if not used: report['unused'].append(prog + '/' + rel)
        gone = [k for k in by if not os.path.exists(os.path.join('assets', prog, k))]
        for k in gone: del by[k]
        out = sorted(by.values(), key=lambda e: e['file'])
        if write:
            with open(jp, 'w', encoding='utf-8') as fh: json.dump(out, fh, indent=1, ensure_ascii=False); fh.write('\n')
    return report

def find(words):
    words = [w.lower() for w in words]
    for jp in sorted(glob.glob('assets/*/shots.json')):
        prog = jp.split('/')[1]
        for e in json.load(open(jp, encoding='utf-8')):
            hay = ' '.join(str(e.get(k, '')) for k in ('file', 'label', 'where', 'shows', 'version')).lower()
            if all(w in hay for w in words):
                print(f"assets/{prog}/{e['file']}\n    {e['label']}" + (f"\n    shows: {e['shows']}" if e.get('shows') else '') +
                      f"\n    used in: {', '.join(e.get('used_in', [])) or 'no lesson yet'}")

if __name__ == '__main__':
    if len(sys.argv) > 1 and sys.argv[1] == 'find':
        find(sys.argv[2:]); sys.exit()
    r = update(write=not (len(sys.argv) > 1 and sys.argv[1] == 'check'))
    print(f"Script 16: {r['total']} screenshots catalogued.")
    if r['unlabelled']:
        print(f"{len(r['unlabelled'])} still only have a label guessed from the file name (open each and write a real label):")
        for u in r['unlabelled'][:40]: print('   ', u)
        if len(r['unlabelled']) > 40: print('    ...')
    print(f"{len(r['unused'])} are not in any lesson yet (look for a step that could use them).")
