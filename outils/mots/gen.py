# Écrit src/edu_mots.js : la banque de mots rangée par son, dans l'ordre des semaines.
import json,re,sys
import plan
from plan import P,SONS,W
PH=json.load(open('phr.json',encoding='utf8')); EJ=json.load(open('donnees/emoji_jeu.json',encoding='utf8')); EP=json.load(open('emoji_plus.json',encoding='utf8'))
META={
 'ou':('ou','loup','o, u, comme dans loup','Le son « ou »'),
 'ch':('ch','chat','c, h, comme dans chat','Le son « ch »'),
 'on':('on, om','mouton','o, n, comme dans mouton','Le son « on » (on, om)'),
 'oi':('oi','roi','o, i, comme dans roi','Le son « oi »'),
 'muet':('lettre muette','petit','la lettre qu’on n’entend pas à la fin du mot, comme le t de petit','La lettre muette à la fin du mot'),
 'an':('an, am','maman','a, n, comme dans maman','Le son « an » écrit an, am'),
 'en':('en, em','vent','e, n, comme dans vent','Le son « an » écrit en, em'),
 'dbl':('lettres doubles','pomme','deux lettres pareilles qui se suivent, comme les deux m de pomme','Les consonnes doubles'),
 'er':('er, ez','panier','e, r, à la fin du mot, comme dans panier','Le son « é » à la fin : er, ez, ier'),
 'erv':('verbes en er','chanter','e, r, à la fin des verbes, comme dans chanter','Les verbes en -er'),
 'è':('è','mère','e accent grave, comme dans mère','L’accent grave : è, à'),
 'ê':('ê â î ô û','tête','l’accent circonflexe, le petit chapeau, comme dans tête','L’accent circonflexe : ê, â, î, ô, û'),
 'ec':('e = è','mer','la lettre e toute seule qui se prononce è, comme dans mer','Le « e » sans accent qui se prononce è'),
 'elle':('elle, ette, erre','belle','e devant deux lettres pareilles, comme dans belle','elle, ette, erre, esse'),
 'ai':('ai, ei','maison','a, i, comme dans maison','Le son « è » écrit ai, ei'),
 'au':('au, eau','bateau','a, u, ou bien e, a, u, comme dans bateau','Le son « o » écrit au, eau'),
 'h':('h','hibou','la lettre h qu’on n’entend pas, comme dans hibou','La lettre h'),
 'in':('in, ain, ein, un','lapin','i, n, comme dans lapin','Le son « in » : in, im, ain, ein, un'),
 'eu':('eu, œu','feu','e, u, comme dans feu','Le son « eu »'),
 'eur':('eur, œur','fleur','e, u, r, comme dans fleur','Le son « eur »'),
 'qu':('qu, k','quatre','q, u, comme dans quatre','Le son « k » écrit qu, k, q'),
 'c':('ce, ci, ç','citron','la lettre c qui chante comme un s, comme dans citron','Le « c » doux : ce, ci, ç'),
 'z':('s = z','rose','la lettre s qui chante comme un z, comme dans rose','Le « s » entre deux voyelles'),
 'ss':('ss','poisson','deux s, comme dans poisson','Le son « s » écrit ss'),
 'ge':('ge, gi','girafe','la lettre g qui chante comme un j, comme dans girafe','Le « g » doux : ge, gi'),
 'gu':('gu','guitare','g, u, comme dans guitare','Le « g » dur : gu'),
 'gn':('gn','montagne','g, n, comme dans montagne','Le son « gn »'),
 'ill':('ill, il, y','fille','i, deux l, comme dans fille','Le son « ill » : ill, il, y'),
 'ph':('ph','photo','p, h, comme dans photo','Le son « f » écrit ph'),
 'ien':('ien, oin','chien','i, e, n, comme dans chien','ien, oin'),
 'tion':('tion','attention','t, i, o, n, comme dans attention','La fin en -tion'),
 'x':('x, y, w','taxi','les lettres x, y et w, comme dans taxi','Les lettres rares : x, y, w'),
}
def span(w,p):
    d=W.get(w) or W.get({'vacances':'vacance'}.get(w,w))
    if not d or p['son']=='base': return ''
    segs=d['segs']; starts=[]; pos=0
    for g_,ph,t in segs: starts.append(pos); pos+=len(g_)
    hits=[(starts[i],len(gr)) for i,s,gr in plan.sons_idx(d) if s==p['son']]
    if not hits: return ''
    a,b=hits[-1] if p['son']=='muet' else hits[0]
    if p['son']=='ien' and w[a:a+b]=='en' and a>0 and w[a-1] in 'iy': a,b=a-1,b+1      # chien → « ien »
    if p['son']=='tion' and w[a:a+4]=='tion': b=4                                       # attention → « tion »
    return f"{a},{b}"
lines=[]; stats={}
def emit(son,ws):
    lines.append('#'+son)
    for p in ws:
        w=p['w']; s,e=PH.get(w,(p.get('ph'),''))
        if not s: raise SystemExit('sans phrase '+w)
        e=e or EJ.get(w) or EP.get(w) or ''
        D=min(p['D'],4) if 'e' in p['fl'] else p['D']
        hl=span(w,p)
        if hl:
            a,b=map(int,hl.split(','))
            assert 0<=a<a+b<=len(w),(w,hl)
        syl=''
        if son=='base' and D==1 and 'p' not in p['fl'] and w.isalpha() and 3<=len(w)<=8:
            es=[x for x in plan.L.get(w.replace('œ','oe'),[]) if x['islem']] or plan.L.get(w,[])
            if es and es[0]['osyll'].replace('-','')==w:
                # Lexique détache parfois une consonne seule (« s-ki », « s-ta-tue ») : on la rattache à la syllabe suivante
                parts=[];carry=''
                for x in es[0]['osyll'].split('-'):
                    if re.search(r'[aeiouyàâäéèêëîïôöùûüœ]',x): parts.append(carry+x);carry=''
                    else: carry+=x
                if carry and parts: parts[-1]+=carry
                if 2<=len(parts)<=4: syl='.'.join(parts)
        lines.append('|'.join([w,str(D),hl,p['fl'],e,s.replace('’',"'"),syl]).rstrip('|') if not syl else '|'.join([w,str(D),hl,p['fl'],e,s.replace('’',"'"),syl]))
import math
# ordre d'arrivée : les mots simples et fréquents d'abord ; les mots des évaluations nationales passent devant
key=lambda p:((min(p['D'],4) if 'e' in p['fl'] else p['D'])-0.6*math.log10(1+p['f'])-(0.5 if 'e' in p['fl'] else 0),p['w'])
base=sorted([p for p in P.values() if p['son']=='base'],key=lambda p:('i' not in p['fl'],)+key(p))
emit('base',base)
for s in SONS: emit(s,sorted([p for p in P.values() if p['son']==s],key=key))
sons_js=',\n'.join(" {id:%s,t:%s,ex:%s,say:%s,n:%s}"%tuple(json.dumps(x,ensure_ascii=False) for x in (s,)+META[s]) for s in SONS)
out=f"""/* ================= BANQUE DE MOTS : UN SON PAR SEMAINE =================
   {len(P)} mots à savoir écrire en CE1 et au début du CE2, rangés par son (graphème), dans l'ordre des semaines.
   D'où viennent les mots : les dictées des évaluations nationales (Repères CP, CE1, CE2 ; évaluations des acquis
   CE1 2010-2012), l'échelle d'orthographe de référence citée par Éduscol (niveaux CP à CE2), les mots les plus
   fréquents des manuels de CP et de CE1, et les mots déjà présents dans les jeux de la famille.
   Un mot est rangé dans la semaine du DERNIER son qu'il demande : dans la semaine « ch », tous les autres sons
   du mot ont déjà été étudiés (« chat », « vache », « mouche »), et « chanson » attend la semaine « on ».
   « base » : les petits mots très fréquents et les mots sans son difficile (une lettre = un son).
   Une ligne par mot :  mot|difficulté 1 à 5|début,longueur du son à colorier|drapeaux|image|phrase d'exemple|syllabes (mots simples)
   Drapeaux : e = mot dicté dans une évaluation nationale · p = mot piège · h = a un homophone (la phrase est
   toujours lue) · i = mot invariable ou petit mot-outil.
   Dans chaque son, les mots sont déjà dans l'ordre où ils arrivent : les plus simples et les plus fréquents d'abord.
   Fichier produit par outils/mots/gen.py : ne pas le modifier à la main (voir outils/mots/LISEZMOI.md). */
const SONS=[
{sons_js}
];
const MOTS_TXT=`
{chr(10).join(lines)}
`;
const MOTS=new Map(),SON_MOTS={{}};
{{let son='base';for(const l of MOTS_TXT.split('\\n')){{if(!l)continue;if(l[0]==='#'){{son=l.slice(1);SON_MOTS[son]=[];continue}}
 const a=l.split('|');const m={{w:a[0],son,d:+a[1],hl:a[2]?a[2].split(',').map(Number):null,fl:a[3],e:a[4],ph:a[5],syl:a[6]||'',i:MOTS.size}};MOTS.set(m.w,m);SON_MOTS[son].push(m)}}}}
const SON_BY=Object.fromEntries(SONS.map((s,i)=>[s.id,Object.assign(s,{{i}})]));
"""
dst=sys.argv[1] if len(sys.argv)>1 else 'edu_mots.js'
open(dst,'w',encoding='utf8').write(out)
print(len(lines)-len(SONS)-1,'mots,',len(out.encode('utf8')),'octets →',dst)
