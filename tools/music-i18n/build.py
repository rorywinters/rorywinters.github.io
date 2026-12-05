# Script I-4: builds music/trainer/i18n.js from the word lists (parts 1-3)
import json
D=[]
for f in ['d1','d2','d3','d4']:
    g={};exec(open(f'tools/music-i18n/{f}.py').read(),g);D+=g['D']
L=['fr','es','it','la'];out={l:{} for l in L}
for row in D:
    assert len(row)==5,row[0]
    for i,l in enumerate(L): out[l][row[0]]=row[i+1]
print(len(D),'phrases x 4 languages')
js=open('tools/music-i18n/engine.js').read().replace('/*DICT*/',json.dumps(out,ensure_ascii=False,separators=(',',':')))
open('music/trainer/i18n.js','w').write(js)
