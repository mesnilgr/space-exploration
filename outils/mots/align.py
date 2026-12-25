# Alignement lettres ↔ sons (phonétique de Lexique) pour repérer les graphèmes de chaque mot.
import pickle,functools
L=pickle.load(open('lex.pkl','rb'))
# (graphème, sons, étiquette, coût)  — étiquette '' = lettre simple
G=[]
def g(gr,ph,tag='',c=1.0):
    for p in ph.split('|'): G.append((gr,p,tag,c))
# voyelles simples
g('a','a');g('à','a','acc');g('â','a','acc');g('i','i|j');g('î','i','acc');g('ï','i|j','acc');g('o','o|O');g('ô','o|O','acc')
g('u','y|8');g('û','y','acc');g('é','e|E');g('è','E','è');g('ê','E|e','è');g('ë','E','è');g('y','i','y');g('y','j','ill');g('y','ij','ill',1.2)
g('e','°|2');g('i','ij','',1.1);g('ay','ej','ai',1.1);g('j','dZ','',1.5);g('a','O','irr',6);g('ow','u','irr',5);g('e','','emuet',1.2);g('e','E','e=è');g('e','e','e=è',1.3);g('e','a','irr',6)
# digrammes voyelles
g('ou','u|w','ou');g('oû','u','ou');g('où','u','ou');g('aoû','u','irr',5);g('oo','u','irr',5);g('oo','oO|o','irr',4)
g('oi','wa','oi');g('oî','wa','oi');g('oy','waj','oi');g('oi','O','irr',6);g('oê','wa','irr',5)
g('oin','w5','oin');g('ai','E|e','ai');g('aî','E|e','ai');g('ei','E|e','ai');g('ai','°','irr',5);g('ay','Ej|ei|E','ai',1.1);g('ey','E|Ej','ai',1.2)
g('au','o|O','au');g('eau','o','au');g('eu','2|9','eu');g('eû','2','eu');g('œu','2|9','eu');g('œ','9|e|E','eu',1.2);g('ue','9','eu',1.5);g('eu','y','irr',6)
g('uy','8ij','ill',1.2)
# nasales
g('an','@','an');g('am','@','an');g('aon','@','irr',5);g('en','@','en');g('em','@','en');g('en','5','ien',1.1);g('in','5','in');g('im','5','in');g('ain','5','in');g('aim','5','in')
g('ein','5','in');g('yn','5','in');g('ym','5','in');g('un','1|5','in');g('um','1|5','in');g('um','Om','irr',4);g('on','§','on');g('om','§','on');g('on','°','irr',6)
# consonnes
for c in 'bdfklmnprtvz': g(c,c if c!='r' else 'R')
g('b','p','',1.5);g('bb','b','dbl');g('c','k');g('c','s','c');g('c','g','irr',6);g('ç','s','c');g('cc','k','dbl');g('cc','ks','dbl');g('ch','S','ch');g('ch','k','irr',4);g('ck','k','qu');g('cqu','k','qu')
g('dd','d','dbl');g('ff','f','dbl');g('ph','f','ph');g('g','g');g('g','Z','g');g('gg','g','dbl');g('gg','gZ','dbl');g('gu','g','g');g('ge','Z','g',1.1);g('gn','N','gn');g('gn','nj','gn',1.5)
g('h','','h',1.2);g('j','Z');g('ll','l','dbl');g('ill','j','ill');g('ill','ij','ill');g('il','j','ill');g('ll','j','ill',1.3);g('mm','m','dbl');g('nn','n','dbl');g('pp','p','dbl')
g('qu','k','qu');g('qu','kw','qu',1.2);g('q','k','qu');g('rr','R','dbl');g('s','s');g('s','z','s=z');g('ss','s','ss');g('sc','s','c');g('sch','S','irr',4);g('sh','S','irr',4)
g('t','s','tion');g('tt','t','dbl');g('th','t','h');g('w','w|v','w');g('x','ks|gz','x');g('x','s|z','x',1.2);g('zz','dz|z','irr',4);g('z','s','irr',4)
g('er','e','er');g('ez','e','er');g('ed','e','er',1.2);g('ef','e','irr',4);g('ing','iG','irr',4);g('ee','i','irr',5);g('ea','i','irr',5)
# lettres muettes
for c in 'tdsxpzgcflrbmn': G.append((c,'','muet' if c in 'tdsxpzgcf' else 'irr',2.0 if c in 'tdsxpzgcf' else 5.0))
BY={}
for gr,p,t,c in G: BY.setdefault(gr[0],[]).append((gr,p,t,c))
def phon_of(w,pos=None):
    k=w.replace('œ','oe'); es=L.get(k)
    if not es: return None
    es=sorted(es,key=lambda e:(not e['islem'],-(e['fl']+e['ff'])))
    if pos:
        s=[e for e in es if e['cg'].startswith(pos)]
        if s: es=s
    return es[0]
def align(w,ph):
    n,m=len(w),len(ph); INF=1e9
    @functools.lru_cache(None)
    def f(i,j):
        if i==n: return (0,()) if j==m else (INF,())
        best=(INF,())
        ch=w[i]
        if ch in " '-": 
            c,r=f(i+1,j); return (c,((ch,'','',),)+r)
        for gr,p,t,c in BY.get(ch,[]):
            if w.startswith(gr,i) and ph.startswith(p,j):
                # « e » muet : seulement en fin de mot ou entre consonnes ; lettre muette finale : en fin de mot
                cc=c
                if t=='muet' and i+len(gr)<n and not (w[i+len(gr):].strip('se')=='' ): cc=c+2.5
                c2,r=f(i+len(gr),j+len(p))
                if c2+cc<best[0]: best=(c2+cc,((gr,p,t),)+r)
        return best
    c,r=f(0,0)
    return (c,r) if c<INF else (None,None)
if __name__=='__main__':
    import sys
    for w in sys.argv[1:]:
        e=phon_of(w); 
        if not e: print(w,'?'); continue
        c,r=align(w,e['phon']); print(w,e['phon'],c,r)
