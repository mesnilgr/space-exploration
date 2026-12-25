# Range chaque mot candidat dans la semaine de son dernier son étudié (ordre ORDER) et calcule une difficulté.
import re,pickle,collections,json
import cand; from align import align,phon_of,L
cand.add_mx(50)
for w in ['est','sont','ont','suis','va','vont','vais','fait','font','dit','peut','veut',"c'est",'il y a',"j'ai",'yeux','mieux','vingt','cent','mille','zéro','quatorze','quinze','seize','treize','onze','douze','neuf','huit','sept','six','cinq','quatre','trois','dix','trente','quarante','cinquante','soixante','premier','deuxième','troisième','dernier',
          'lundi','mardi','mercredi','jeudi','vendredi','samedi','dimanche','janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre','printemps','été','automne','hiver',
          'rouge','bleu','vert','jaune','noir','blanc','gris','rose','orange','violet','marron','brun']:
    cand.src[w].add('base')
DROP=set("jusqu' parce qu' lorsqu' est-ce qu' quels quelles lesquels autres cassé fermé mets toc hirondeau écrit composé word".split())|{"parce qu'","est-ce qu'"}
ORDER=['simple','muet','dbl','h','ou','ch','on','oi','an','en','er','è','e=è','ai','au','in','eu','qu','c','ss','g','gn','ill','ph','ien','tion','x']
MAP={'acc':'è','s=z':'ss','oin':'ien','y':'x','w':'x','emuet':None,'':None,'irr':None}
TOOLS=set("le la les un une des de du au à a et est il elle je tu on ne pas me te se ce ma ta sa mon ton son mes tes ses que qui en y si sur par pour avec dans c'est".split())|{"il y a","c'est"}
MANUAL={'che':'S°','tra':'tRa','pal':'pal','dual':'d8al','plaf':'plaf','vroum':'vRum','miam':'mjam','vrai':'vRE','faux':'fo','tandis que':'t@dik°','ce':'s°','est':'E','jet':'ZE','a':'a','as':'a','es':'E','suis':'s8i','vais':'vE','va':'va','sont':'s§','ont':'§','font':'f§','vont':'v§','fait':'fE','dit':'di','peut':'p2','veut':'v2','ai':'e'}
def analyse(w):
    if w in MANUAL:
        c,r=align(w,MANUAL[w])
        if r: return list(r),MANUAL[w],c
    parts=re.split(r"([ '\-])",w); segs=[]; ok=True; ph=''
    e=phon_of(w)
    if e:
        c,r=align(w,e['phon'])
        if r: return list(r),e['phon'],c
    for p in parts:
        if p in(' ',"'",'-',''): 
            if p: segs.append((p,'',''))
            continue
        q=p+"'" if False else p
        e=phon_of(p) or phon_of(p+"'")
        if not e: ok=False; segs.append((p,'?','irr')); continue
        c,r=align(p,e['phon'])
        if not r: ok=False; segs.append((p,'?','irr')); continue
        segs+=list(r); ph+=e['phon']
    return segs,ph,(None if not ok else 0)
ACC=set('èêëàâîïôûùç')
def info(w):
    segs,ph,cost=analyse(w)
    tags=[t for g,p,t in segs]
    wk=[MAP.get(t,t) for t in tags]; wk=[t for t in wk if t]
    irr=('irr' in tags) or cost is None
    home=max(wk,key=ORDER.index) if wk else 'simple'
    if w in TOOLS: home='simple'
    letters=len(re.sub(r"[ '\-]",'',w))
    score=sum(1 for t in tags if t not in('','emuet','acc','irr'))+sum(1 for ch in w if ch in ACC)+2*tags.count('irr')
    if cost is None: score+=2
    score+= (1 if letters>=8 else 0)+(1 if letters>=11 else 0)
    if re.search(r"[bcdfgjklmnpqrstvxz]{3}",re.sub(r"(ch|ph|gn|qu|th|ll|ss|rr|tt|mm|nn|pp|ff)","x",w)): score+=1
    return dict(w=w,home=home,tags=sorted(set(wk)),irr=irr,score=score,segs=segs,ph=ph,n=letters)
if __name__=='__main__':
    W={}
    for w,s in cand.src.items():
        if w in DROP or cand.BAD.search(w): continue
        d=info(w); d['src']=sorted(s); d['db']=cand.dbl.get(w); m=cand.mx.get(w); d['f']=round(max(m['cp'],m['ce1']),1) if m else 0; d['cg']=m['cg'] if m else ''
        W[w]=d
    json.dump(W,open('tagged.json','w',encoding='utf8'),ensure_ascii=False)
    c=collections.Counter(d['home'] for d in W.values())
    print(len(W)); print(' '.join(f"{k}:{c[k]}" for k in ORDER))
    print('irr',sum(d['irr'] for d in W.values()),' sans phonétique:',[w for w,d in W.items() if any(p=='?' for g,p,t in d['segs'])][:60])
    print(collections.Counter(d['score'] for d in W.values()))
