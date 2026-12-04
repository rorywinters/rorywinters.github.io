# Script 4 - convert a hand-built lesson page (index.html) into lesson.md (Rory, Dec 4, 2026)
import sys, re, html, json
from html.parser import HTMLParser

VOID = {'img','br','input','meta','link','hr','source'}
class Node:
    def __init__(s, tag, attrs, parent):
        s.tag, s.attrs, s.parent, s.kids = tag, dict(attrs), parent, []
    def cls(s): return s.attrs.get('class') or ''
class P(HTMLParser):
    def __init__(s):
        super().__init__(convert_charrefs=True); s.root = Node('root', [], None); s.cur = s.root
    def handle_starttag(s, t, a):
        n = Node(t, a, s.cur); s.cur.kids.append(n)
        if t not in VOID: s.cur = n
    def handle_startendtag(s, t, a): s.cur.kids.append(Node(t, a, s.cur))
    def handle_endtag(s, t):
        n = s.cur
        while n is not None and n.tag != t: n = n.parent
        if n is not None and n.parent is not None: s.cur = n.parent
    def handle_data(s, d): s.cur.kids.append(d)

def find(n, pred):
    if isinstance(n, str): return None
    if pred(n): return n
    for k in n.kids:
        r = find(k, pred)
        if r is not None: return r
def findall(n, pred, out=None):
    out = [] if out is None else out
    if isinstance(n, str): return out
    if pred(n): out.append(n)
    for k in n.kids: findall(k, pred, out)
    return out
def text(n):
    if isinstance(n, str): return n
    return ''.join(text(k) for k in n.kids)

SHOTS = {}
def imgsrc(n):
    ds = n.attrs.get('data-shot')
    if ds and ds in SHOTS: return SHOTS[ds]
    return n.attrs.get('src', '')

BLOCK = {'p','ol','ul','table','div','details','h2','h3','h4','figure','section','pre','blockquote'}
PENDING = []
def pic_line(im):
    src = imgsrc(im); alt = clean(im.attrs.get('alt', '')).replace(']', ')')
    if '/img/' in '/' + src or src.startswith('img/'): return '@figure %s %s' % (src, alt)
    return '![%s](%s)' % (alt, src)
def take_pending(out):
    if PENDING:
        for l in PENDING: out += [l, '']
        PENDING.clear()
def inline(n):
    if isinstance(n, str): return re.sub(r'\s+', ' ', n)
    t = n.tag
    if t == 'details' and 'shot' in n.cls():
        im = find(n, lambda x: x.tag == 'img')
        if im is not None: PENDING.append(pic_line(im))
        return ''
    if t == 'img' and 'icon' not in n.cls() and ('display:block' in (n.attrs.get('style') or '') or 'ref' in n.cls()):
        PENDING.append(pic_line(n)); return ''
    if t == 'br': return ' · '
    if t == 'img':
        alt = (n.attrs.get('alt') or '').replace(']', ')').replace('[', '(')
        return '![%s](%s)' % (alt, imgsrc(n))
    inner = ''.join(inline(k) for k in n.kids)
    if t in ('b', 'strong'):
        s = inner.strip()
        return (' ' if inner[:1] == ' ' else '') + ('**%s**' % s if s else '') + (' ' if inner[-1:] == ' ' else '')
    if t in ('i', 'em'): return '*%s*' % inner.strip() if inner.strip() else ''
    if t == 'code': return '`%s`' % text(n)
    if t == 'a':
        href = n.attrs.get('href', '')
        return '[%s](%s)' % (inner.strip(), href) if href else inner
    if t == 'span' and 'done' in n.cls(): return ''
    return inner

def clean(s): return re.sub(r'([a-z][.!?])([A-Z])', r'\1 \2', re.sub(r' ([.,;:)])', r'\1', re.sub(r'\s+', ' ', s))).strip()

def has_block(n): return any(not isinstance(k, str) and (k.tag in BLOCK) for k in n.kids)

def blocks(n, out, ind=''):
    """Convert children of n into markdown lines appended to out."""
    buf = []
    def flush():
        t = clean(''.join(buf)); buf.clear()
        if t: out.append(ind + t); out.append('')
        take_pending(out)
    for k in n.kids:
        if isinstance(k, str) or (k.tag not in BLOCK and k.tag not in ('img', 'label', 'button')) or (k.tag == 'details' and 'shot' in k.cls()):
            buf.append(inline(k)); continue
        if k.tag == 'img':
            if 'icon' in k.cls(): buf.append(inline(k)); continue
            flush(); src = imgsrc(k); alt = clean(k.attrs.get('alt', ''))
            if '/img/' in '/' + src or src.startswith('img/'): out += ['@figure %s %s' % (src, alt), '']
            else: out += ['![%s](%s)' % (alt.replace(']', ')'), src), '']
            continue
        flush(); convert(k, out)
    flush()

def convert(k, out):
    t, c = k.tag, k.cls()
    if t in ('label', 'button'): return
    if t == 'p':
        tx = clean(''.join(inline(x) for x in k.kids))
        if tx: out += [tx, '']
        take_pending(out)
        return
    if t in ('h2',): out += ['### ' + clean(text(k)), '']; return
    if t == 'h3': out += ['### ' + clean(''.join(inline(x) for x in k.kids)), '']; return
    if t == 'h4': out += ['#### ' + clean(''.join(inline(x) for x in k.kids)), '']; return
    if t == 'pre': out += ['```'] + text(k).strip('\n').split('\n') + ['```', '']; return
    if t == 'table':
        rows = findall(k, lambda x: x.tag == 'tr')
        for i, r in enumerate(rows):
            cells = [x for x in r.kids if not isinstance(x, str) and x.tag in ('td', 'th')]
            out.append('| ' + ' | '.join(clean(''.join(inline(y) for y in cell.kids)).replace('|', '/') for cell in cells) + ' |')
            if i == 0: out.append('|' + ' --- |' * len(cells))
        out.append(''); return
    if t in ('ol', 'ul'): listconv(k, out, ''); return
    if t == 'details' and 'shot' in c:
        im = find(k, lambda x: x.tag == 'img')
        if im is not None: out += ['![%s](%s)' % (clean(im.attrs.get('alt', '')).replace(']', ')'), imgsrc(im)), '']
        return
    if t == 'div' and 'check' in c:
        for lab in findall(k, lambda x: x.tag == 'label'): out.append('- [ ] ' + clean(''.join(inline(y) for y in lab.kids)))
        out.append(''); return
    if t == 'div' and 'note' in c:
        sub = []; blocks(k, sub)
        while sub and not sub[-1]: sub.pop()
        out += ['> ' + l if l else '>' for l in sub] + ['']; return
    if t == 'div' and 'refrow' in c:
        for im in findall(k, lambda x: x.tag == 'img'):
            out += ['@figure %s %s' % (imgsrc(im), clean(im.attrs.get('alt', ''))), '']
        return
    if t == 'figure':
        im = find(k, lambda x: x.tag == 'img'); cap = find(k, lambda x: x.tag == 'figcaption')
        if im is not None: out += ['@figure %s %s' % (imgsrc(im), clean(text(cap)) if cap is not None else clean(im.attrs.get('alt', ''))), '']
        return
    blocks(k, out)

def listconv(n, out, ind):
    ordered = n.tag == 'ol'; num = int(n.attrs.get('start', 1)); first = True
    for li in [x for x in n.kids if not isinstance(x, str) and x.tag == 'li']:
        head = []; after = []; sub = []
        for k in li.kids:
            if isinstance(k, str) or k.tag not in BLOCK or (k.tag == 'details' and 'shot' in k.cls()) or k.tag == 'p':
                head.append(k)
            elif k.tag in ('ol', 'ul'): sub.append(k)
            else: after.append(k)
        line = clean(' '.join(clean(''.join(inline(y) for y in x.kids)) if (not isinstance(x, str) and x.tag == 'p') else inline(x) for x in head))
        mark = ('%d.' % num) if ordered else '-'
        out.append(ind + mark + ' ' + line); num += 1
        for sl in sub: listconv(sl, out, ind + '   ')
        if PENDING or after:
            out.append('')
            take_pending(out)
            if after:
                tmp = Node('div', [], None); tmp.kids = after; blocks(tmp, out)
    out.append('')

def main(path, shots_js=None, out_dir=None):
    global SHOTS
    h = open(path, encoding='utf-8').read()
    if shots_js: SHOTS = shots_js
    p = P(); p.feed(h); root = p.root
    title = clean(text(find(root, lambda x: x.tag == 'h1')))
    sub = find(root, lambda x: x.tag == 'p' and 'sub' in x.cls()); blurb = clean(text(sub)) if sub else ''
    intro = find(root, lambda x: x.tag == 'section' and 'intro' in x.cls())
    brief = find(root, lambda x: x.tag == 'section' and 'brief' in x.cls())
    parts = findall(root, lambda x: x.tag == 'details' and 'part' in x.cls())
    md = []
    # intro: lead + folds
    ld = find(intro, lambda x: x.tag == 'details' and 'lessondetails' in x.cls())
    body = find(ld, lambda x: x.tag == 'div' and 'foldbody' in x.cls()) if ld else intro
    for k in body.kids:
        if isinstance(k, str):
            if k.strip(): md += [clean(k), '']
            continue
        if k.tag == 'details' and 'fold' in k.cls():
            s = find(k, lambda x: x.tag == 'summary'); fb = find(k, lambda x: 'foldbody' in x.cls())
            md += ['### ' + clean(text(s)), '']; blocks(fb, md)
        elif k.tag == 'h2': continue
        else:
            tmp = Node('div', [], None); tmp.kids = [k]; blocks(tmp, md)
    # brief
    md.append('```brief')
    for band in findall(brief, lambda x: x.tag == 'div' and 'band' in x.cls()):
        h4 = find(band, lambda x: x.tag == 'h4'); md.append(clean(text(h4)))
        for b in findall(band, lambda x: x.tag == 'div' and x.cls() == 'bubble'):
            bt = find(b, lambda x: x.tag == 'b'); rest = [x for x in b.kids if x is not bt]
            body_txt = ''.join('|' if (not isinstance(x, str) and x.tag == 'br') else inline(x) for x in rest)
            bits = [clean(x) for x in body_txt.split('|') if clean(x)]
            md.append(' | '.join([clean(text(bt))] + bits))
    md += ['```', '']
    for pt in parts:
        s = find(pt, lambda x: x.tag == 'summary'); h2 = find(s, lambda x: x.tag == 'h2')
        md += ['## ' + clean(text(h2)), '']
        b = find(pt, lambda x: x.tag == 'div' and 'body' in x.cls()); blocks(b, md)
    s = '\n'.join(md)
    s = re.sub(r'\n{3,}', '\n\n', s)
    return title, blurb, s

if __name__ == '__main__':
    t, b, s = main(sys.argv[1])
    print(t); print(b); print(s[:3000])
