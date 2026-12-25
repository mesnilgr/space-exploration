# Plan final : son de chaque mot (avec les semaines découpées), difficulté 1-5, drapeaux, phrases déjà disponibles.
import json,re,collections
import tag; from tag import info,ORDER as O0
from align import phon_of,L
W=json.load(open('tagged.json',encoding='utf8'))
RENAME={'vacance':'vacances','ciseau':None,'écrier':None,'exclamer':None}
for a,b in RENAME.items():
    if a in W:
        d=W.pop(a)
        if b and b not in W: d['w']=b; W[b]=d
SONS=['ou','ch','on','oi','muet','an','en','dbl','er','erv','è','ê','ec','elle','ai','au','h','in','eu','eur','qu','c','z','ss','ge','gu','gn','ill','ph','ien','tion','x']
ORDER=['base','muet','dbl','h','ou','ch','on','oi','an','en','er','erv','è','ê','ec','elle','ai','au','in','eu','eur','qu','c','z','ss','ge','gu','gn','ill','ph','ien','tion','x']
PIEGE=set("sept temps longtemps printemps doigt vingt compter corps baptême pays examen œil yeux pied clef estomac monsieur femme fils second seconde oignon août automne clown football album aquarium faon poêle outil gentil asseoir aujourd'hui hier nez chez orchestre chorale écho parfum yaourt million ville mille tranquille rhume thé théâtre sculpture solennel évidemment hiver cerf nerf porc tabac banc blanc franc sang étang poing long galop sirop loup coup trop beaucoup drap champ riz".split())
PIEGE&=set(W)|{"aujourd'hui"}
EVAL=set(tag.cand.EVAL)|set(tag.cand.SYLLABES)
SYL={'che','tra','pal','dual'}   # syllabes dictées de l'évaluation de CE1 qui ne sont pas des mots
def is_verb(w):
    es=L.get(w.replace('œ','oe'),[])
    v=[e for e in es if e['cg']=='VER' and e['islem']]
    n=[e for e in es if e['cg'] in('NOM','ADJ') and e['islem']]
    if not v: return False
    return (not n) or sum(e['fl']+e['ff'] for e in v)>=sum(e['fl']+e['ff'] for e in n)
def sons_idx(d):
    """[(indice du segment, son, lettres)] pour chaque graphème qui appartient à un son."""
    segs=d['segs']; out=[]
    for i,(g,p,t) in enumerate(segs):
        nx=segs[i+1] if i+1<len(segs) else ('','','')
        if t in('ou','ch','on','oi','an','en','ai','au','in','qu','c','ss','gn','ill','ph','tion','x','muet','dbl','h'): out.append((i,t,g))
        elif t=='er': out.append((i,'erv' if (d['w'].endswith('er') and i==len(segs)-1 and is_verb(d['w'])) else 'er',g))
        elif t=='è': out.append((i,'ê' if g=='ê' else 'è',g))
        elif t=='acc': out.append((i,'è' if g in('à','ù') else 'ê',g))
        elif t=='e=è': out.append((i,'elle' if nx[2]=='dbl' else 'ec',g+(nx[0] if nx[2]=='dbl' else '')))
        elif t=='eu': out.append((i,'eur' if nx[1]=='R' else 'eu',g+(nx[0] if nx[1]=='R' else '')))
        elif t=='s=z': out.append((i,'z',g))
        elif t=='g': out.append((i,'gu' if g=='gu' else 'ge',g))
        elif t in('ien','oin'): out.append((i,'ien',g))
        elif t in('y','w'): out.append((i,'x',g))
    return out
def sons_of(d): return [(s,g) for i,s,g in sons_idx(d)]
phon_idx=collections.defaultdict(set)
for w,d in W.items(): phon_idx[d['ph']].add(w)
HOMO_EXTRA=set("ver verre vers vert mer mère maire sot seau saut cou coup pain pin temps tant champ chant conte compte maître mettre mètre père paire voix voie fois foie foi vin vingt cent sans sang mais mai mes ou où a à et est on ont son sont ce se ces ses la là près prêt sur sûr du dû mur mûr cour court tante tente encre ancre col colle sale salle bal balle pâte patte tache tâche faim fin peau pot eau haut au mot nom non pois poids soie roue roux boue bout sol lait laid lac père reine renne chêne chaîne date pile laine seize air aile elle né nez dé des thé tes fête faite sain saint sein cinq signe cygne poing point coin moi mois toi toit voir noix dans dent d'en lit lis prix pris car quart quand camp quel qu'elle si six scie sept cet cette ses sait vers verre ancre".split())
P={}
for w,d in W.items():
    ss=sons_of(d); ids=[s for s,g in ss]
    home=max(ids,key=ORDER.index) if ids else 'base'
    if w in tag.TOOLS: home='base'
    gr=next((g for s,g in ss if s==home),'')
    sc=d['score']; D=1 if sc<=1 else 2 if sc==2 else 3 if sc==3 else 4 if sc<=5 else 5
    if w in PIEGE or d['irr']: D=max(D,3)
    if (d.get('db') or 0)>=20: D=max(D,2)
    if (d.get('db') or 0)>=26: D=max(D,3)
    if d['f']>=300 and D>1: D-=1
    if len(re.sub(r"[^a-zàâäçéèêëîïôöùûüœ]","",w))>=9: D=max(D,2)   # un mot très long n'est jamais « tout simple »
    if w in tag.TOOLS: D=1
    fl=''
    if w in EVAL: fl+='e'
    if w in SYL: fl+='s'
    if w in tag.cand.SYLLABES: D=1   # les syllabes dictées de l'évaluation de CE1 sont toujours « faciles »
    if w in PIEGE or d['irr']: fl+='p'
    if len(phon_idx[d['ph']])>1 or w in HOMO_EXTRA: fl+='h'
    if d.get('cg') in('ADV','PRE','CON') or w in tag.TOOLS: fl+='i'
    P[w]=dict(w=w,son=home,gr=gr,D=D,fl=fl,f=d['f'],db=d.get('db'),src=d['src'],sons=sorted(set(ids)))
se=json.load(open('donnees/se_ex.json',encoding='utf8')); jeu={k.strip():v for k,v in json.load(open('donnees/jeu_phr.json',encoding='utf8')).items()}
for w,p in P.items():
    s=jeu.get(w) or se.get(w)
    if s and re.search(r"(?<![a-zàâäçéèêëîïôöùûüœ])"+re.escape(w)+r"(?![a-zàâäçéèêëîïôöùûüœ])",s.lower().replace('’',"'")) and len(s.split())<=12: p['ph']=s.replace('’',"'")
json.dump(P,open('plan.json','w',encoding='utf8'),ensure_ascii=False,indent=0)
if __name__=='__main__':
    c=collections.Counter(p['son'] for p in P.values())
    print(len(P),'base:',c['base'],' '.join(f"{s}:{c[s]}" for s in SONS))
    print('D',sorted(collections.Counter(p['D'] for p in P.values()).items()),'phrases déjà là',sum('ph' in p for p in P.values()),'éval',sum('e' in p['fl'] for p in P.values()),'pièges',sum('p' in p['fl'] for p in P.values()),'homophones',sum('h' in p['fl'] for p in P.values()))
    miss=[w for w in EVAL if w not in P]; print('éval manquants',miss)
