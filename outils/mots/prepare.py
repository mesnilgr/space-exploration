"""Prépare les données de référence (à lancer une fois, depuis outils/mots).
Entrées, à télécharger dans ext/ (voir LISEZMOI.md) :
  ext/pylexique/pylexique/Lexique383/Lexique383.txt      Lexique 3.83 (pip download pylexique, puis dézipper)
  ext/mx/r/Manulex/Manulex_formes_ortho.csv              Manulex, formes orthographiques
Sorties : lex.pkl (mot → entrées de Lexique), manulex_lem.pkl (lemme → fréquences U par niveau), emoji_plus.json."""
import csv, json, pickle, collections, sys
num = lambda s: float(s.replace('\u202f', '').replace('\xa0', '').replace(' ', '').replace(',', '.')) if s.strip() else 0.0

def lexique(path='ext/pylexique/pylexique/Lexique383/Lexique383.txt'):
    L = collections.defaultdict(list)
    with open(path, encoding='latin-1') as f:
        head = f.readline().rstrip('\n').split('\t'); col = {h.split('_', 1)[1]: i for i, h in enumerate(head)}
        for line in f:
            r = line.rstrip('\n').split('\t')
            L[r[col['ortho']]].append(dict(phon=r[col['phon']], lem=r[col['lemme']], cg=r[col['cgram']], genre=r[col['genre']], nb=r[col['nombre']],
                                           fl=num(r[col['freqlemlivres']]), ff=num(r[col['freqlemfilms2']]), islem=r[col['islem']] == '1', syll=r[col['syll']], osyll=r[col['orthosyll']]))
    return dict(L)

SYNT = {'NC': ('NOM',), 'VER': ('VER', 'AUX'), 'ADJ': ('ADJ',), 'ADV': ('ADV',), 'PRE': ('PRE',), 'PRO': ('PRO',), 'DET': ('ART', 'ADJ'), 'CON': ('CON',)}
def manulex(L, path='ext/mx/r/Manulex/Manulex_formes_ortho.csv'):
    M = {}
    rows = list(csv.reader(open(path, encoding='utf8')))
    for r in rows[1:]:
        f, synt = r[0], r[2]
        if synt in ('NP', 'UEUPH'): continue
        f = f.replace('œ', 'oe').replace('Œ', 'Oe')   # Lexique écrit « oe »
        es = L.get(f) or L.get(f.lower()) or []
        ok = [e for e in es if e['cg'].startswith(SYNT.get(synt, ('?',)))]
        e = max(ok or es, key=lambda e: e['fl'] + e['ff'], default=None)
        lem = e['lem'] if e else f.lower(); cg = e['cg'][:3] if e else synt
        d = M.setdefault(lem, dict(cp=0.0, ce1=0.0, ce2=0.0, all=0.0, cg=cg, _c=collections.Counter()))
        d['cp'] += num(r[5]); d['ce1'] += num(r[9]); d['ce2'] += num(r[13]); d['all'] += num(r[17]); d['_c'][cg] += num(r[17])
    for d in M.values(): d['cg'] = max(d['_c'], key=d['_c'].get); del d['_c']      # la catégorie la plus fréquente du lemme
    return M

if __name__ == '__main__':
    L = lexique(); pickle.dump(L, open('lex.pkl', 'wb')); print(len(L), 'formes dans Lexique')
    M = manulex(L); pickle.dump(M, open('manulex_lem.pkl', 'wb')); print(len(M), 'lemmes dans Manulex')
    E = {}
    for line in open('emoji_plus.txt', encoding='utf8'):
        for item in line.strip().split('|'):
            if ' ' in item: w, e = item.rsplit(' ', 1); E[w.strip()] = e.strip()
    json.dump(E, open('emoji_plus.json', 'w', encoding='utf8'), ensure_ascii=False); print(len(E), 'images')
