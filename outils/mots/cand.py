# Univers des mots candidats : échelle de référence (≤ CE2), évaluations nationales, fréquence dans les manuels CP-CE1, mots des jeux.
import json,pickle,re,collections,subprocess
L=pickle.load(open('lex.pkl','rb')); MX=pickle.load(open('manulex_lem.pkl','rb'))
def norm(w):
    w=w.strip().lower().replace('‡','à').replace('Ô','ï').replace('’',"'")
    return w
OE={'coeur':'cœur','soeur':'sœur','oeuf':'œuf','oeil':'œil','boeuf':'bœuf','noeud':'nœud','voeu':'vœu','oeuvre':'œuvre','manoeuvre':'manœuvre','oeillet':'œillet','choeur':'chœur','rancoeur':'rancœur','coeurs':'cœurs','écoeurer':'écœurer'}
oe=lambda w:OE.get(w,w)
src=collections.defaultdict(set); dbl={}
for x in json.load(open('ext/db2/r/dubois.json',encoding='utf8')):
    if 'word' not in x: continue
    w=oe(norm(x['word']))
    if w=='word': continue
    dbl[w]=min(x['level'],dbl.get(w,99))
    if x['level']<=15: src[w].add('db')
EVAL='''libre mardi barbe riche toile jeudi avril larme tarte tache poudre lundi demain comme enfant rien malade visage fille mouton chaud oiseau
moto midi uni samedi tour lavabo baratin chaton naviguer mirliton clignotant topinambour combien pourquoi longtemps toujours
bon dessert attirer dans cuisine parent poser joli table manger traverser couper goût goûter dent dentiste nager nageur courir coureur course beauté beau belle chanter chant chanteur
heureux malheureux simple facile compliqué fermer ouvrir avancer reculer lent rapide extérieur intérieur dehors aspirateur gentil loup part caramel chocolat cru
baladin chavirer pivotant grogner troubadour cabestan petit lapin herbe étoile ciel regarder avec plus alors aussi chaussure déchausser chausson chaussette chauffage chauffer chaufferie réchauffer futé blanc ami
entrer voisine voisin chienne chien vraiment bizarre chambre bien ranger lionne lion pendant encore souvent après bidon glace cagoule promenade
beaucoup escalier passer passage association ski pastèque reste espoir soleil maison crise rose prison case rusé vent prudent tapis lit gros prêt dos repas garçon environ plongeon bourgeon geai orangeade attention récréation natation'''.split()
for w in EVAL: src[w].add('eval')
se=json.load(open('donnees/se.json',encoding='utf8'))
for x in se['words']:
    if x['level'] in('easy','medium','challenge','gs','ce2','ce2hard','homophones'): src[norm(x['word'])].add('se')
# la liste de fréquence lexicale d'Éduscol (É. Brunet) : « les mots les plus fréquents », référence des programmes
for w in open('donnees/eduscol_frequence.txt',encoding='utf8'):
    if w.strip(): src[norm(w)].add('edu')
# les douze syllabes dictées de l'évaluation nationale de CE1 : huit sont aussi des mots
SYLLABES=['vu','moi','che','tra','pli','clou','pal','bol','miam','dual','plaf','vroum']
for w in SYLLABES: src[w].add('eval')
for w in ['celle','ceux','quelle','laquelle','bel','pré']: src[w].add('base')
for w in open('donnees/jeu_mots.txt',encoding='utf8'):   # les listes du jeu d'avant le 25 décembre 2026
    if w.strip(): src[norm(w)].add('jeu')
BAD=re.compile(r"[^a-zàâäçéèêëîïôöùûüÿœ' -]")
ELIS={"l'","d'","j'","qu'","c'","s'","t'","m'","n'",'t','s','m','l','d','j','c','n','y','qu','ô','ah','oh','eh','hé','ha','hi','ho','hum','euh','ouf','aïe','hop','chut','bah','hein','na','pan','zut','miam','bof','ouh','hou','pfff','bzz'}
mx={}
for k,v in MX.items():
    w=oe(norm(k))
    if BAD.search(w) or w in ELIS or len(w)<1: continue
    mx[w]=v
def add_mx(th):
    n=0
    for w,v in mx.items():
        if max(v['cp'],v['ce1'])>=th and v['cg'] not in('NP','INT','ABR','UEUPH'): src[w].add('mx'); n+=1
    return n
if __name__=='__main__':
    import sys
    th=float(sys.argv[1]) if len(sys.argv)>1 else 50
    print('manulex',add_mx(th)); print('total',len(src), collections.Counter(tuple(sorted(s)) for s in src.values()).most_common(12))
    only=[w for w,s in src.items() if s=={'mx'}]
    only.sort(key=lambda w:-max(mx[w]['cp'],mx[w]['ce1']))
    print(len(only)); print(' '.join(only))
