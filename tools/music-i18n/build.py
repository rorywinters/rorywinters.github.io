# Script I-4 (V3): builds music/trainer/i18n.js from the word lists (parts 1-6; V3 Dec 5 2026 adds d6, the song pitch row)
# V2 (Dec 5 2026, agent): adds d5 (Easy setup, Simple view, Add my own song); a phrase already in an earlier part keeps
# its first translation; every "@group" label also gets a plain key (Easy setup shows the group names as headings).
import json
D=[]
for f in ['d1','d2','d3','d4','d5','d6']:
    g={};exec(open(f'tools/music-i18n/{f}.py').read(),g);D+=g['D']
L=['fr','es','it','la'];out={l:{} for l in L}
for row in D:
    assert len(row)==5,row[0]
    for i,l in enumerate(L):
        if row[0] in out[l] and out[l][row[0]]!=row[i+1]: continue
        out[l][row[0]]=row[i+1]
for l in L:
    for k in list(out[l]):
        if k.startswith('@') and k[1:] not in out[l]: out[l][k[1:]]=out[l][k]
print(len(D),'phrases,',len(out['fr']),'keys x 4 languages')
js=open('tools/music-i18n/engine.js').read().replace('/*DICT*/',json.dumps(out,ensure_ascii=False,separators=(',',':')))
open('music/trainer/i18n.js','w').write(js)
