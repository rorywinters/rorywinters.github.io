# Script 13 — make a program's icon sheet page from its icons.json
# Usage: python3 tools/make_icon_sheet.py scratch "Scratch" scratch
#   (asset folder under assets/, program name shown, section folder for /<section>/icons/)
# Rows come from assets/<asset folder>/icons.json, so add icons there and re-run.
import json, sys, html, os
asset, prog, section = sys.argv[1], sys.argv[2], sys.argv[3]
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
rows = json.load(open(os.path.join(root, 'assets', asset, 'icons.json'), encoding='utf-8'))
e = lambda s: html.escape(s or '')
trs = []
for r in rows:
    h = 48 if r['file'].startswith('icon-block-') or r['file'].startswith('icon-choose-') else 36
    trs.append('<tr><td><img class="icon" src="/assets/%s/%s" alt="%s icon" height="%d"></td><td><b>%s</b></td><td>%s</td><td>%s</td><td>%s</td></tr>'
               % (asset, r['file'], e(r['name']), h, e(r['name']), e(r['what']), e(r['where']), e(r['menu'])))
page = '''<!DOCTYPE html>
<html lang="en">
<head>
<link rel="icon" href="/favicon.ico?v=3d" sizes="any">
<link rel="manifest" href="/site.webmanifest">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>%(prog)s icon sheet · Winters Innovative Solutions</title>
<link rel="stylesheet" href="/assets/lesson.css?v=20261208a">
<style>
#find{width:100%%;padding:.6em;font-size:1em;margin:.5em 0 1em;box-sizing:border-box}
table.icons{border-collapse:collapse;width:100%%} table.icons td,table.icons th{border-bottom:1px solid #ddd;padding:.45em .5em;vertical-align:middle;text-align:left}
table.icons td:first-child{background:#e9eef7;text-align:center;width:90px} table.icons img{image-rendering:auto;max-width:260px;height:auto;max-height:48px}
</style>
</head>
<body>
<div class="wrap">
<header>
  <div class="crumb"><a href="/">Lessons</a> › <a href="/%(section)s/">%(prog)s</a> › Icon sheet</div>
  <h1>%(prog)s icon sheet</h1>
  <p class="sub">Every button, tab, tool and block picture used in the %(prog)s lessons: what it does, where it is, and how to use it. Type in the box to find one. Click an icon to see where it is on the screen.</p>
</header>
<input id="find" type="search" placeholder="Find an icon, e.g. green flag, costume, brush">
<table class="icons"><thead><tr><th>Icon</th><th>Name</th><th>What it does</th><th>Where it is</th><th>How to use it</th></tr></thead>
<tbody>
%(rows)s
</tbody></table>
<footer>Winters Innovative Solutions · <a href="https://www.youtube.com/@winters.innovative.solutions" target="_blank" rel="noreferrer">YouTube channel</a></footer>
</div>
<script>
document.getElementById('find').addEventListener('input',function(e){var q=e.target.value.toLowerCase();document.querySelectorAll('table.icons tbody tr').forEach(function(r){r.style.display=r.textContent.toLowerCase().indexOf(q)>-1?'':'none';});});
</script>
<script src="/assets/icon-locate.js" defer></script>
<script src="/assets/nav.js?v=4" defer></script>
</body>
</html>
''' % dict(prog=e(prog), section=section, rows='\n'.join(trs))
out = os.path.join(root, section, 'icons'); os.makedirs(out, exist_ok=True)
open(os.path.join(out, 'index.html'), 'w', encoding='utf-8').write(page)
print('Script 13: wrote /%s/icons/ with %d icons' % (section, len(rows)))
