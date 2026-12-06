#!/usr/bin/env python3
# Script 8 - Credits audit (Rory, Dec 5, 2026: "I think we should be above board on everything").
# Run from the repo folder before every push:  python3 tools/credits_audit.py
# Looks for every outside library, CDN script, licence file and outside font or service the site loads,
# and checks each one is named on the Credits and Licences page (/credits/index.html).
# Prints OK, or a list of things to add to the credits page (and to SIMS in assets/credits-link.js, Script 7).
# V2 (Dec 5, 2026, Rory: "the credit should be very specific to the simulator that we're using"): also checks every
# simulator's OWN credits page (<its folder>/credits/, made by tools/sim_credits.py, Script 9) lists every outside
# library and service that simulator really loads, flags anything listed that it doesn't use, flags links on it that
# would leave the simulator, and flags simulator folders that have no credits page.
import os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
credits = open(os.path.join(ROOT, 'credits', 'index.html'), encoding='utf-8').read().lower()

CDN = re.compile(r"https?://(?:unpkg\.com|cdn\.jsdelivr\.net/npm|cdnjs\.cloudflare\.com/ajax/libs|esm\.sh|cdn\.skypack\.dev|fonts\.googleapis\.com|code\.jquery\.com)/(@?[\w.-]+(?:/[\w.-]+)?)")
SERVICES = {'gc.zgo.at': 'goatcounter', 'goatcounter.com': 'goatcounter', 'peerjs.com': 'peerjs',
            'youtube.com/embed': 'youtube', 'youtube-nocookie.com': 'youtube'}
found = {}   # name -> set of files

def add(name, f):
    found.setdefault(name, set()).add(f)

for d, dirs, files in os.walk(ROOT):
    dirs[:] = [x for x in dirs if x not in ('.git', 'node_modules')]
    for fn in files:
        p = os.path.join(d, fn); rel = os.path.relpath(p, ROOT)
        if rel.startswith('credits' + os.sep) or rel.startswith('tools' + os.sep) or (os.sep + 'credits' + os.sep) in rel:
            continue
        low = fn.lower()
        if low.startswith('license') or low.startswith('licence') or low.startswith('copying'):
            add('licence file: ' + rel, rel)
        if not low.endswith(('.html', '.js', '.css', '.md', '.mjs')):
            continue
        try:
            s = open(p, encoding='utf-8', errors='ignore').read()
        except OSError:
            continue
        for m in CDN.finditer(s):
            name = m.group(1).split('@')[0] if not m.group(1).startswith('@') else m.group(1)
            add(name.split('/')[0] if not name.startswith('@') else name, rel)
        for k, v in SERVICES.items():
            if k in s:
                add(v, rel)
        head = s[:1500]
        if re.search(r'@license|SPDX-License-Identifier|Copyright \(c\)|MIT License', head):
            add('vendored file with its own licence: ' + rel, rel)

missing = []
for name, files in sorted(found.items()):
    key = name.lower()
    if key.startswith('licence file: '):
        folder = os.path.dirname(name[len('licence file: '):]).replace(os.sep, '/')
        ok = folder.lower() in credits
    elif key.startswith('vendored file'):
        path = '/' + name.split(': ', 1)[1].replace(os.sep, '/')
        ok = path.lower() in credits
    else:
        ok = key.replace('-', '') in credits.replace('-', '')
    print(('OK      ' if ok else 'MISSING ') + name + '   (' + str(len(files)) + ' file' + ('s' if len(files) != 1 else '') + ', e.g. ' + sorted(files)[0] + ')')
    if not ok:
        missing.append(name)

# ---------- V2: each simulator's own credits page ----------
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import sim_credits as SC
simprob = []
covered = set()
for sim in SC.SIMS:
    covered.update(sim['scan'])
    page = os.path.join(ROOT, sim['dir'], 'credits', 'index.html')
    if not os.path.isfile(page):
        simprob.append('NO PAGE  /%s/credits/  (run python3 tools/sim_credits.py)' % sim['dir']); continue
    h = open(page, encoding='utf-8').read()
    listed = set(re.findall(r'data-credit="([\w-]+)"', h))
    real = SC.detect(sim) & set(SC.KEYED)
    for k in sorted(real - listed):
        simprob.append('MISSING  /%s/credits/ does not list %s, which the simulator loads' % (sim['dir'], k))
    for k in sorted(listed - real):
        simprob.append('NOT USED /%s/credits/ lists %s, which the simulator does not load' % (sim['dir'], k))
    for href in re.findall(r'href="(/[^"]*)"', h):
        if href.startswith(('/assets/', '/favicon')) or href == sim['root']:
            continue
        simprob.append('LEAVES   /%s/credits/ links to %s (each simulator stands alone, rule 6)' % (sim['dir'], href))
    if 'winters-innovative-solutions' in h:
        simprob.append('LEAVES   /%s/credits/ links to the WIS site' % sim['dir'])
cand = [d for d in ['flight', 'golf', 'robotics/sumo', 'nomad/simulator', 'music/trainer']]
for top in ('driving', 'measurement'):
    for x in sorted(os.listdir(os.path.join(ROOT, top))):
        if os.path.isdir(os.path.join(ROOT, top, x)) and x != 'common':
            cand.append(top + '/' + x)
for d, dirs, files in os.walk(ROOT):
    dirs[:] = [x for x in dirs if x not in ('.git', 'node_modules', 'credits')]
    if 'index.html' in files and 'name="sim-root"' in open(os.path.join(d, 'index.html'), encoding='utf-8', errors='ignore').read():
        cand.append(os.path.relpath(d, ROOT).replace(os.sep, '/'))
for c in sorted(set(cand)):
    if c not in covered:
        simprob.append('NO PAGE  simulator folder %s/ is not covered by any credits page (add it to SIMS in tools/sim_credits.py)' % c)
print()
for p_ in simprob:
    print(p_)
if not simprob:
    print('Every simulator has its own credits page, listing exactly what it loads.')

if missing or simprob:
  if missing:
    print('\nAdd these to /credits/index.html (and to SIMS in assets/credits-link.js if a simulator uses them):')
    for m in missing:
        print('  - ' + m)
  sys.exit(1)
print('\nCredits page covers everything the site loads from outside.')
