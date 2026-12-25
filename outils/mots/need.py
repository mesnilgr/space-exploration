import json,sys,os,glob
P=json.load(open('plan.json',encoding='utf8'))
have=set()
for f in glob.glob('phr/*.txt'):
    for l in open(f,encoding='utf8'):
        if '|' in l: have.add(l.split('|')[0].strip())
for s in sys.argv[1:]:
    S=sorted([p for p in P.values() if p['son']==s and 'ph' not in p and p['w'] not in have],key=lambda p:(p['D'],'e' not in p['fl'],-p['f']))
    print(f"## {s} {len(S)}: "+' '.join(p['w'] for p in S))
