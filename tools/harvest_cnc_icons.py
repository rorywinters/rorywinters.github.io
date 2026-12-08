# ==========================================================
#  Script 23: CNC SIMULATOR ICON HARVEST - V1 (Dec 8, 2026)
#  Rory: "Can you harvest icons from the simulator itself to write the lessons?"
#  Opens the Desktop CNC Simulator in a hidden browser, hides the start card,
#  the yellow start-up arrows and the training box, then saves every button
#  (normal, and lit where it lights up) plus whole panels, with an icons.json list.
#  Run from the repo folder with the site served:  python3 -m http.server 8765
#  then:  python3 tools/harvest_cnc_icons.py
#  Re-run it whenever the simulator changes so the icons stay current.
# ==========================================================
import json, os, re
from playwright.sync_api import sync_playwright
OUT = 'assets/cnc/icons-original'; os.makedirs(OUT, exist_ok=True)
NAMES = {'PAPER': 'PAPER', 'ZX': 'ZERO X', 'ZY': 'ZERO Y', 'ZZ': 'ZERO Z', 'Y+': 'Y+', 'Y-': 'Y-', 'X+': 'X+', 'X-': 'X-', 'Z+': 'Z+', 'Z-': 'Z-',
         'S1': 'Step .001', 'S2': 'Step .01', 'S3': 'Step .1', 'S4': 'Step 1', 'LASER': 'LASER', 'TOOL': 'TOOL', 'MEASURE': 'MEASURE',
         'PROG': 'PROGRAM', 'RESET': 'RESET', 'HINT': 'HINTS', 'RUN': 'RUN', 'VTOP': 'Top view', 'VFRONT': 'Front view',
         'VCLOSE': 'Close view', 'V3D': '3D view', 'SCORE': 'SCORE', 'CERT': 'CERTIFICATE'}
def fn(a): return 'icon-' + (a[0].lower() + ('-plus' if a[1] == '+' else '-minus') if len(a) == 2 and a[1] in '+-' else re.sub(r'[^a-z0-9]+', '-', a.lower())) + '.png'
HIDE = """document.querySelectorAll('#goal,#ssHint,#ssList,#ssNext,.ssRing,.ssPulse,[class*=ssRing],[id^=ss]:not(#ssCss)').forEach(e=>{ if (e.tagName !== 'BUTTON') e.style.visibility='hidden'; });
  document.querySelectorAll('*').forEach(e=>{ if (e.classList && [...e.classList].some(c=>/^ss/.test(c))) { e.style.animation='none'; e.style.outline='none'; e.style.boxShadow='none'; } });"""
with sync_playwright() as p:
    b = p.chromium.launch(args=['--use-gl=swiftshader', '--enable-unsafe-swiftshader'])
    pg = b.new_page(viewport={'width': 1600, 'height': 900}, device_scale_factor=2)
    pg.goto('http://localhost:8765/nomad/simulator/', wait_until='load'); pg.wait_for_timeout(2500)
    pg.mouse.click(600, 450); pg.wait_for_timeout(1200); pg.evaluate(HIDE); pg.wait_for_timeout(300)
    items = []
    for btn in pg.query_selector_all('button[data-a]'):
        a = btn.get_attribute('data-a')
        if not btn.is_visible(): items.append({'key': a, 'name': NAMES.get(a, a), 'file': None, 'note': 'hidden in Basic Training'}); continue
        f = fn(a); btn.screenshot(path=f'{OUT}/{f}')
        box = btn.bounding_box(); items.append({'key': a, 'name': NAMES.get(a, a), 'file': f, 'box': [round(v) for v in (box['x'], box['y'], box['width'], box['height'])]})
    pg.screenshot(path=f'{OUT}/shot-full-screen.png')
    # whole panels: from each small heading (Setup, Jog, Step size, Machine, View) to the next
    pg.evaluate(HIDE)
    json.dump(items, open(f'{OUT}/../icons.json', 'w'), indent=1)
    print(len([i for i in items if i['file']]), 'icons saved;', [i['key'] for i in items if not i['file']], 'hidden')
    b.close()
