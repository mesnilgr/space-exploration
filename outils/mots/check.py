import json,glob,re
P=json.load(open('plan.json',encoding='utf8'))
PH={};bad=[]
for f in sorted(glob.glob('phr/*.txt')):
    for l in open(f,encoding='utf8'):
        l=l.rstrip('\n')
        if not l.strip(): continue
        a=l.split('|'); w=a[0].strip(); s=a[1].strip(); e=a[2].strip() if len(a)>2 else ''
        if w in PH: bad.append(('doublon',w))
        PH[w]=(s,e)
        if w not in P: bad.append(('hors banque',w))
        if not re.search(r"(?<![a-zàâäçéèêëîïôöùûüœ])"+re.escape(w)+r"(?![a-zàâäçéèêëîïôöùûüœ])",s.lower()): bad.append(('mot absent',w,s))
        if not s[0].isupper() or s[-1] not in '.!?': bad.append(('forme',w,s))
        if len(s.split())>12: bad.append(('trop long',w,s))
print(len(PH),'phrases écrites ; problèmes :',len(bad))
for b in bad[:60]: print(b)
miss=[w for w,p in P.items() if 'ph' not in p and w not in PH]; print('sans phrase',len(miss),miss[:40])
json.dump(PH,open('phr.json','w',encoding='utf8'),ensure_ascii=False)
