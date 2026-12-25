/* ================= BANQUE DE MOTS : UN SON PAR SEMAINE =================
   2504 mots à savoir écrire en CE1 et au début du CE2, rangés par son (graphème), dans l'ordre des semaines.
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
 {id:"ou",t:"ou",ex:"loup",say:"o, u, comme dans loup",n:"Le son « ou »"},
 {id:"ch",t:"ch",ex:"chat",say:"c, h, comme dans chat",n:"Le son « ch »"},
 {id:"on",t:"on, om",ex:"mouton",say:"o, n, comme dans mouton",n:"Le son « on » (on, om)"},
 {id:"oi",t:"oi",ex:"roi",say:"o, i, comme dans roi",n:"Le son « oi »"},
 {id:"muet",t:"lettre muette",ex:"petit",say:"la lettre qu’on n’entend pas à la fin du mot, comme le t de petit",n:"La lettre muette à la fin du mot"},
 {id:"an",t:"an, am",ex:"maman",say:"a, n, comme dans maman",n:"Le son « an » écrit an, am"},
 {id:"en",t:"en, em",ex:"vent",say:"e, n, comme dans vent",n:"Le son « an » écrit en, em"},
 {id:"dbl",t:"lettres doubles",ex:"pomme",say:"deux lettres pareilles qui se suivent, comme les deux m de pomme",n:"Les consonnes doubles"},
 {id:"er",t:"er, ez",ex:"panier",say:"e, r, à la fin du mot, comme dans panier",n:"Le son « é » à la fin : er, ez, ier"},
 {id:"erv",t:"verbes en er",ex:"chanter",say:"e, r, à la fin des verbes, comme dans chanter",n:"Les verbes en -er"},
 {id:"è",t:"è",ex:"mère",say:"e accent grave, comme dans mère",n:"L’accent grave : è, à"},
 {id:"ê",t:"ê â î ô û",ex:"tête",say:"l’accent circonflexe, le petit chapeau, comme dans tête",n:"L’accent circonflexe : ê, â, î, ô, û"},
 {id:"ec",t:"e = è",ex:"mer",say:"la lettre e toute seule qui se prononce è, comme dans mer",n:"Le « e » sans accent qui se prononce è"},
 {id:"elle",t:"elle, ette, erre",ex:"belle",say:"e devant deux lettres pareilles, comme dans belle",n:"elle, ette, erre, esse"},
 {id:"ai",t:"ai, ei",ex:"maison",say:"a, i, comme dans maison",n:"Le son « è » écrit ai, ei"},
 {id:"au",t:"au, eau",ex:"bateau",say:"a, u, ou bien e, a, u, comme dans bateau",n:"Le son « o » écrit au, eau"},
 {id:"h",t:"h",ex:"hibou",say:"la lettre h qu’on n’entend pas, comme dans hibou",n:"La lettre h"},
 {id:"in",t:"in, ain, ein, un",ex:"lapin",say:"i, n, comme dans lapin",n:"Le son « in » : in, im, ain, ein, un"},
 {id:"eu",t:"eu, œu",ex:"feu",say:"e, u, comme dans feu",n:"Le son « eu »"},
 {id:"eur",t:"eur, œur",ex:"fleur",say:"e, u, r, comme dans fleur",n:"Le son « eur »"},
 {id:"qu",t:"qu, k",ex:"quatre",say:"q, u, comme dans quatre",n:"Le son « k » écrit qu, k, q"},
 {id:"c",t:"ce, ci, ç",ex:"citron",say:"la lettre c qui chante comme un s, comme dans citron",n:"Le « c » doux : ce, ci, ç"},
 {id:"z",t:"s = z",ex:"rose",say:"la lettre s qui chante comme un z, comme dans rose",n:"Le « s » entre deux voyelles"},
 {id:"ss",t:"ss",ex:"poisson",say:"deux s, comme dans poisson",n:"Le son « s » écrit ss"},
 {id:"ge",t:"ge, gi",ex:"girafe",say:"la lettre g qui chante comme un j, comme dans girafe",n:"Le « g » doux : ge, gi"},
 {id:"gu",t:"gu",ex:"guitare",say:"g, u, comme dans guitare",n:"Le « g » dur : gu"},
 {id:"gn",t:"gn",ex:"montagne",say:"g, n, comme dans montagne",n:"Le son « gn »"},
 {id:"ill",t:"ill, il, y",ex:"fille",say:"i, deux l, comme dans fille",n:"Le son « ill » : ill, il, y"},
 {id:"ph",t:"ph",ex:"photo",say:"p, h, comme dans photo",n:"Le son « f » écrit ph"},
 {id:"ien",t:"ien, oin",ex:"chien",say:"i, e, n, comme dans chien",n:"ien, oin"},
 {id:"tion",t:"tion",ex:"attention",say:"t, i, o, n, comme dans attention",n:"La fin en -tion"},
 {id:"x",t:"x, y, w",ex:"taxi",say:"les lettres x, y et w, comme dans taxi",n:"Les lettres rares : x, y, w"}
];
const MOTS_TXT=`
#base
dans|1||ehi||Le chat dort dans son panier.
avec|1||ei||Je joue avec mon ami.|a.vec
le|1||i||Le chat boit du lait.
la|1||hi||La lune brille dans la nuit.
un|1||i||J'ai un vélo rouge.
de|1||i||Je bois un verre de lait.
il|1||hi||Mon frère rit, il est content.
les|1||i||Les enfants jouent dans la cour.
une|1||i||J'ai vu une étoile filante.|u.ne
et|1||hi||Le chat et le chien jouent.
à|1||hi||Je vais à l'école.
des|1||hi||Il y a des fleurs dans le jardin.
ne|1||i||Je ne veux pas partir.
en|1||hi||Je vais à l'école en vélo.
elle|1||hi||Ma sœur chante, elle est gaie.|el.le
qui|1||i||C'est le chat qui miaule.
je|1||i||Demain, je vais à la piscine.
que|1||i||Je sais que tu es là.
tu|1||i||Tu es mon ami.
du|1||hi||Je mange du pain.
pas|1||i||Il ne faut pas courir ici.
se|1||hi||Le chat se lave la patte.
pour|1||i||Ce cadeau est pour toi.
au|1||hi||Nous allons au parc.
sur|1||hi||Le livre est sur la table.
son|1||hi||Il prend son sac.
ce|1||hi||J'adore ce gâteau.
on|1||hi||On va au parc.
sa|1||hi||Il met sa veste.
par|1||hi||Le chat passe par la fenêtre.
ses|1||hi||Il range ses jouets.
si|1||hi||Je viens si tu veux.
mon|1||i||Voici mon cartable.
vite|1||i||Le lapin court très vite.|vi.te
me|1||i||Tu me prêtes ton crayon ?
ton|1||i||Où est ton manteau ?
te|1||i||Je te donne une carte.
ma|1||i||Voici ma maison.
ta|1||hi||Où est ta trousse ?
mes|1||hi||Je mets mes bottes.
tes|1||hi||Tu as mis tes gants.
car|1||hi||Je mets un manteau car il fait froid.
mal|1||i||J'ai mal au genou.
ni|1||hi||Je n'ai ni faim ni soif.
est|1||hi||Le ciel est bleu.
malgré|1||i||Nous sortons malgré la pluie.|mal.gré
a|1||hi||Mon frère a un vélo.
c'est|1||i||Regarde, c'est mon dessin.
il y a|1||i||Dans mon sac, il y a un livre.
y|1||i||Y comme yoyo.
parmi|3||i||Cherche le chat parmi les chiens.
ami|1||e|🧑‍🤝‍🧑|Mon ami joue avec moi dans la cour.|a.mi
dire|1||||Je veux te dire un secret.|di.re
joli|1||e||Tu as un joli dessin.|jo.li
table|1||e|🪑|Le repas est servi sur la table.|ta.ble
lui|1||||Je lui donne la main.
moto|1||e|🏍️|La moto roule très vite.|mo.to
tarte|1||e|🥧|Mamie prépare une tarte aux pommes.|tar.te
malade|1||e|🤒|Léa est malade, elle reste au lit.|ma.la.de
écrire|1|||✏️|J'apprends à écrire mon prénom.|é.cri.re
lire|1|||📖|J'aime lire des histoires le soir.|li.re
papa|1|||👨|Papa lit une histoire.|pa.pa
ski|1||e|⛷️|Je fais du ski à la montagne.
midi|1||e||À midi, on mange à la cantine.|mi.di
venir|1||||Tu peux venir chez moi.|ve.nir
école|1|||🏫|Je vais à l'école à pied.|é.co.le
animal|1|||🐾|Le chat est mon animal préféré.|a.ni.mal
rapide|1||e||Le guépard est un animal rapide.|ra.pi.de
samedi|1||e||Samedi, on va au marché.|sa.me.di
partir|1||||Le train va partir.|par.tir
arbre|1|||🌳|L'oiseau fait son nid dans l'arbre.|ar.bre
bol|1||e|🥣|Je bois mon chocolat dans un bol.
rue|1||||Je traverse la rue avec maman.
sortir|1||||Le chien veut sortir.|sor.tir
livre|1|||📕|J'ouvre mon livre à la page dix.|li.vre
mardi|1||e||Mardi, c'est le jour de la piscine.|mar.di
rire|1|||😄|Cette blague me fait rire.|ri.re
vélo|1|||🚲|Je fais du vélo dans la rue.|vé.lo
porte|1|||🚪|Ferme la porte, s'il te plaît.|por.te
tortue|1|||🐢|La tortue marche lentement.|tor.tue
ordre|1||||Je range ma chambre en ordre.|or.dre
sac|1|||🎒|Je range mes livres dans mon sac.
avril|1||e||Mon anniversaire est en avril.|a.vril
lune|1||h|🌙|La lune brille la nuit.|lu.ne
barbe|1||e|🧔|Le pirate a une grande barbe.|bar.be
dormir|1|||😴|Le bébé va dormir.|dor.mir
bébé|1|||👶|Le bébé dort dans son lit.|bé.bé
larme|1||e|😢|Une larme coule sur sa joue.|lar.me
vivre|1||||Les poissons ne peuvent pas vivre hors de l'eau.|vi.vre
suite|1||||Je veux connaître la suite de l'histoire.|sui.te
lavabo|1||e|🚰|Je me lave les mains au lavabo.|la.va.bo
suivre|1||||Tu dois suivre le chemin.|sui.vre
tenir|1||||Il faut tenir la corde.|te.nir
devenir|1||||Je veux devenir pilote.|de.ve.nir
votre|1||||Voici votre billet.|vo.tre
salade|1|||🥗|Le lapin mange une salade.|sa.la.de
pluie|1|||🌧️|La pluie tombe sur le toit.
sucre|1|||🍬|Je mets du sucre dans le yaourt.|su.cre
idée|1|||💡|J'ai une bonne idée !|i.dée
revenir|1||||Papa va revenir ce soir.|re.ve.nir
madame|1||||Bonjour madame, comment allez-vous ?|ma.da.me
mur|1||h|🧱|Je peins le mur en bleu.
libre|1||e||L'oiseau est libre dans le ciel.|li.bre
vie|1||||La tortue a une longue vie.
finir|1||||Je dois finir mon dessin.|fi.nir
robe|1|||👗|Ma sœur met sa robe bleue.|ro.be
dame|1||||Une dame promène son chien.|da.me
notre|1||||Voici notre maison.|no.tre
partie|1||h||On fait une partie de cartes.|par.tie
or|1||h|🥇|Le pirate cherche un trésor en or.
farine|1||||Il faut de la farine pour le gâteau.|fa.ri.ne
juste|1||||Ta réponse est juste, bravo !|jus.te
vu|1||eh||J'ai vu un arc-en-ciel ce matin.
été|1|||☀️|En été, il fait chaud.|é.té
plume|1|||🪶|L'oiseau a perdu une plume.|plu.me
liste|1|||📝|Maman écrit la liste des courses.|lis.te
carte|1|||🗺️|Je regarde la carte du trésor.|car.te
forme|1||||Le carré est une forme.|for.me
camarade|1||||Mon camarade de classe est gentil.|ca.ma.ra.de
banane|1|||🍌|Le singe mange une banane.|ba.na.ne
sol|1||h||Le ballon roule sur le sol.
sable|1|||🏖️|Je fais un château de sable.|sa.ble
légume|1|||🥕|La carotte est un légume.|lé.gu.me
triste|1||||Le clown n'est pas triste.|tris.te
fée|1|||🧚|La fée a une baguette magique.
poste|1|||📮|Je mets ma lettre à la poste.|pos.te
futur|1||||Dans le futur, j'irai sur Mars.|fu.tur
numéro|1|||🔢|Quel est ton numéro préféré ?|nu.mé.ro
cartable|1|||🎒|Je range mon cahier dans mon cartable.|car.ta.ble
énorme|1||||La baleine est un animal énorme.|é.nor.me
carnaval|1|||🎭|Je me déguise pour le carnaval.|car.na.val
gare|1|||🚉|Le train arrive à la gare.|ga.re
minute|1||||Attends-moi une minute !|mi.nu.te
zoo|1|||🦁|Au zoo, il y a des lions.
propre|1||||Mes mains sont propres, mon pull est propre.|pro.pre
clé|1||h|🔑|J'ouvre la porte avec la clé.
café|1|||☕|Papa boit un café le matin.|ca.fé
jupe|1|||👗|Rosa porte une jupe à fleurs.|ju.pe
tigre|1|||🐯|Le tigre a des rayures.|ti.gre
os|1|||🦴|Le chien ronge un os.
piste|1||||L'avion roule sur la piste.|pis.te
corde|1||||Je saute à la corde.|cor.de
pie|1|||🐦|La pie est un oiseau noir et blanc.
diable|1||||Un petit diable sort de la boîte.|dia.ble
film|1|||🎬|Nous regardons un film.
cuire|1||||Le gâteau doit cuire au four.|cui.re
lac|1||h||Les canards nagent sur le lac.
cave|1||||Il fait frais dans la cave.|ca.ve
menu|1||||Lis le menu du restaurant.|me.nu
titre|1||||Quel est le titre de ce livre ?|ti.tre
costume|1||||Il porte un costume de pirate.|cos.tu.me
kilo|1|||⚖️|J'achète un kilo de pommes.|ki.lo
sorte|1||||Le kiwi est une sorte de fruit.|sor.te
figure|1||||Je me lave la figure.|fi.gu.re
blé|1|||🌾|La farine est faite avec du blé.
fumée|1||h||La fumée sort de la cheminée.|fu.mée
pipe|1||||Le bonhomme de neige a une pipe en bois.|pi.pe
tulipe|1|||🌷|La tulipe pousse au printemps.|tu.li.pe
réunir|1||||La fête va réunir toute la famille.|réu.nir
nature|1||||J'aime me promener dans la nature.|na.tu.re
pile|1||h|🔋|La pile fait marcher ma lampe.|pi.le
mare|1||||Les grenouilles vivent dans la mare.|ma.re
cabane|1|||🛖|On a construit une cabane dans l'arbre.|ca.ba.ne
parole|1||||Je lève la main pour prendre la parole.|pa.ro.le
parc|1|||🛝|Nous jouons au parc.
série|1||||J'ai une série de dix images.|sé.rie
loto|1||||On joue au loto en famille.|lo.to
navire|1|||🚢|Le navire part sur la mer.|na.vi.re
retenir|1||||Je dois retenir ma leçon.|re.te.nir
nominal|1||||Le chat noir est un groupe nominal.|no.mi.nal
total|1||||Le total fait dix.|to.tal
pli|1||e||Je fais un pli dans la feuille de papier.
mordre|1||||Ce chien ne va pas te mordre.|mor.dre
sortie|1||||Voici la sortie de l'école.|sor.tie
ogre|1|||👹|L'ogre a très faim.|o.gre
purée|1||||Je mange de la purée.|pu.rée
corne|1||||La licorne a une corne.|cor.ne
mamie|1|||👵|Ma mamie me lit une histoire.|ma.mie
piano|1|||🎹|Je joue une chanson au piano.|pia.no
salir|1||||Attention à ne pas salir ton pull.|sa.lir
grave|1||||Ce n'est pas grave.|gra.ve
garde|1||||Le chien monte la garde.|gar.de
épée|1|||🗡️|Le chevalier porte une épée.|é.pée
dictée|1||||J'ai zéro faute à la dictée.|dic.tée
lis|1||h||Je lis une histoire chaque soir.
repartir|1||||Le bus va repartir.|re.par.tir
cru|1||e||Je mange une carotte crue ou un légume cru.
vol|1||||Le vol de l'avion dure une heure.
solide|1||||Ce pont est très solide.|so.li.de
tomate|1|||🍅|La tomate est rouge et ronde.|to.ma.te
zéro|1|||0️⃣|Un, deux, trois… on compte à partir de zéro !|zé.ro
domino|1|||🀄|Je pose un domino sur la table.|do.mi.no
relire|1||||Je dois relire ma phrase.|re.li.re
note|1|||🎵|Elle chante une note de musique.|no.te
crabe|1|||🦀|Le crabe marche de côté.|cra.be
calme|1||||La mer est calme ce matin.|cal.me
formule|1||||Le magicien dit une formule magique.|for.mu.le
vitrine|1||||Je regarde les jouets dans la vitrine.|vi.tri.ne
bocal|1|||🫙|Le poisson nage dans le bocal.|bo.cal
cravate|1|||👔|Papa met une cravate.|cra.va.te
radio|1|||📻|Mamie écoute la radio.|ra.dio
litre|1||||J'achète un litre de lait.|li.tre
rive|1||||Le bateau arrive sur la rive.|ri.ve
télé|1|||📺|On regarde un dessin animé à la télé.|té.lé
postal|1||||J'écris une carte postale, un colis postal.|pos.tal
vide|1||||Mon verre est vide.|vi.de
kimono|1|||🥋|Au judo, on porte un kimono.|ki.mo.no
bal|1||h||Les invités dansent au bal.
épine|1||||La rose a une épine.|é.pi.ne
écriture|1||||Tu as une belle écriture.|é.cri.tu.re
pirate|1|||🏴‍☠️|Le pirate cherche un trésor.|pi.ra.te
tirelire|1||||Je mets une pièce dans ma tirelire.|ti.re.li.re
agréable|1||||Il fait un temps agréable.|a.gréa.ble
capable|1||||Tu es capable de réussir.|ca.pa.ble
judo|1|||🥋|Le mercredi, je fais du judo.|ju.do
métro|1|||🚇|On prend le métro.|mé.tro
canari|1|||🐤|Le canari chante dans sa cage.|ca.na.ri
cacao|1|||🍫|Le chocolat est fait avec du cacao.|ca.cao
étable|1||||La vache dort dans l'étable.|é.ta.ble
tartine|1||||Je mange une tartine de confiture.|tar.ti.ne
olive|1|||🫒|L'olive est verte ou noire.|o.li.ve
article|1||||Je lis un article du journal.|ar.ti.cle
utile|1||||Un parapluie est utile sous la pluie.|u.ti.le
cadre|1|||🖼️|La photo est dans un cadre.|ca.dre
prévenir|1||||Je vais prévenir la maîtresse.|pré.ve.nir
calcul|1||||Je fais un calcul de tête.|cal.cul
punir|1||||Il ne faut pas punir le chat.|pu.nir
rame|1||||Je prends une rame pour avancer en barque.|ra.me
date|1||h|📅|Quelle est la date de ton anniversaire ?|da.te
vitre|1||||La pluie tape sur la vitre.|vi.tre
artiste|1|||🧑‍🎨|L'artiste peint un tableau.|ar.tis.te
obéir|1||||Le chien apprend à obéir à son maître.|o.béir
but|1|||⚽|Le joueur marque un but.
bazar|1||||Quel bazar dans ta chambre !|ba.zar
maladie|1||||Le rhume est une petite maladie.|ma.la.die
mars|1||||Le printemps arrive en mars.
octobre|1||||Les feuilles tombent en octobre.|oc.to.bre
fortune|1||||Le pirate a trouvé une fortune.|for.tu.ne
vue|1||h||De la tour, la vue est belle.
écurie|1||||Le cheval dort dans son écurie.|é.cu.rie
timide|1||||Le petit lapin est timide.|ti.mi.de
mari|1||||Le mari de tata s'appelle Paul.|ma.ri
rare|1||||Ce papillon bleu est très rare.|ra.re
détruire|1||||La vague va détruire le château de sable.|dé.trui.re
produire|1||||La vache peut produire du lait.|pro.dui.re
brave|1||||Le chevalier est brave.|bra.ve
vif|1||||L'écureuil est vif et rapide.
tordre|1||||Il ne faut pas tordre le fil.|tor.dre
dé|1||h|🎲|Je lance le dé et je fais un six.
métal|1||||La clé est en métal.|mé.tal
sud|1||||Les oiseaux partent vers le sud.
cuivre|1||||Ce fil est en cuivre.|cui.vre
pur|1||||L'air de la montagne est pur.
demi|1||||Il est midi et demi.|de.mi
fuir|1||||Le lapin préfère fuir devant le renard.
mine|1||||La mine de mon crayon est cassée.|mi.ne
ruine|1||||Cette vieille tour est en ruine.|rui.ne
arme|1||||L'épée est l'arme du chevalier.|ar.me
matinée|1||||J'ai joué toute la matinée.|ma.ti.née
canapé|1|||🛋️|Le chat dort sur le canapé.|ca.na.pé
duc|1||||Le duc habite dans un château.
villa|1||||Nous louons une villa au bord de la mer.|vil.la
inutile|1||||Il est inutile de crier, je t'entends.|i.nuti.le
vaste|1||||Le désert est vaste.|vas.te
futé|1||e||Le renard est très futé.|fu.té
opéra|1|||🎭|La dame chante à l'opéra.|o.pé.ra
murmure|1||||J'entends le murmure du vent.|mur.mu.re
moka|1||||Le moka est un gâteau au café.|mo.ka
pitié|1||||Le lion a pitié de la souris.|pi.tié
koala|1|||🐨|Le koala dort dans l'arbre.|koa.la
tenue|1||||Je mets ma tenue de sport.|te.nue
cabine|1||||Le pilote est dans la cabine.|ca.bi.ne
promenade|2||e||Nous faisons une promenade dans la forêt.
mode|1||||Ce pull est à la mode.|mo.de
parvenir|1||||Je veux parvenir au sommet.|par.ve.nir
sacré|1||||Ce vieux temple est un lieu sacré.|sa.cré
durée|1||h||La durée du film est une heure.|du.rée
armée|1||h||Le roi a une armée de chevaliers.|ar.mée
miracle|1||||La pluie dans le désert, quel miracle !|mi.ra.cle
folie|1||||Quelle folie de sortir sans manteau en hiver !|fo.lie
lama|1|||🦙|Le lama vit dans les montagnes.|la.ma
uni|1||e||Mon pull est uni, tout bleu.|u.ni
brume|1||||Le matin, la brume cache le lac.|bru.me
fuite|1||||Il y a une fuite d'eau sous l'évier.|fui.te
canal|1||||Le bateau avance sur le canal.|ca.nal
pré|2|||🐄|Les vaches broutent dans le pré.
revue|1||||Je lis une revue sur les animaux.|re.vue
kaki|1||||Le kaki est un fruit orange.|ka.ki
bordure|1||||Je marche sur la bordure du trottoir.|bor.du.re
sabre|1||||Le pirate a un sabre.|sa.bre
drame|1||||Ce n'est pas un drame, on va réparer le vase.|dra.me
dual|1||es||Dual, une syllabe qui rime avec journal.
miam|1||e|😋|Miam, ce gâteau sent très bon !
pal|1||es||Pal, comme le début du mot palais.
plaf|1||e||Plaf ! Le caillou tombe dans l'eau.
tra|1||es||Tra, comme le début du mot travail.
nul|1||||Le score est nul : zéro à zéro.
carabine|1||||À la fête foraine, papa tire à la carabine sur des ballons.|ca.ra.bi.ne
grive|1|||🐦|La grive est un oiseau qui chante.|gri.ve
provenir|1||||Ce bruit doit provenir de la cave.|pro.ve.nir
avenir|1||||Je serai astronaute dans l'avenir.|a.ve.nir
dodo|1|||😴|Le bébé fait dodo.|do.do
zébu|1|||🐂|Le zébu a une bosse.|zé.bu
munir|1||||Il faut se munir d'un parapluie.|mu.nir
polo|1||||Papa porte un polo bleu.|po.lo
fil|2|||🧵|Je couds avec du fil.
réduire|1||||Il faut réduire le bruit.|ré.dui.re
créature|1||||Une drôle de créature vit dans le lac.|créa.tu.re
statue|1|||🗽|Il y a une statue sur la place.|sta.tue
pénible|1||||Ce bruit est pénible.|pé.ni.ble
karaté|1|||🥋|Je fais du karaté le mercredi.|ka.ra.té
cri|2||||J'entends le cri du hibou.
cobra|1|||🐍|Le cobra siffle.|co.bra
astre|1||||Le Soleil est un astre.|as.tre
crocodile|2|||🐊|Le crocodile nage dans la rivière.
matinal|1||||Le coq est très matinal.|ma.ti.nal
étude|1||||Après l'école, je reste à l'étude.|é.tu.de
sale|2||h||Mon pantalon est sale.
culture|1||||La culture du blé demande du soleil.|cul.tu.re
garnir|1||||Je vais garnir la pizza.|gar.nir
tatami|1||||Au judo, on tombe sur le tatami.|ta.ta.mi
marbre|1||||La statue est en marbre.|mar.bre
noble|1||||Le chevalier a un cœur noble.|no.ble
récolte|1||||La récolte des pommes a lieu en automne.|ré.col.te
victime|1||||Le lapin est la victime d'une farce.|vic.ti.me
papi|1|||👴|Papi lit le journal.|pa.pi
tribu|1||||La tribu danse autour du feu.|tri.bu
puma|1|||🐆|Le puma court très vite.|pu.ma
parapluie|2|||☂️|J'ouvre mon parapluie quand il pleut.
rétablir|1||||Il faut rétablir le calme.|ré.ta.blir
bravo|2|||👏|Tu as gagné, bravo !
robuste|1||||Cet arbre est robuste.|ro.bus.te
subir|1||||L'île va subir une grosse tempête.|su.bir
volume|1||||Baisse le volume de la musique.|vo.lu.me
sofa|1|||🛋️|Le chien dort sur le sofa.|so.fa
majuscule|2||||Une phrase commence par une majuscule.
dur|2||||Ce caillou est très dur.
crime|1||||Le détective enquête sur un crime mystérieux.|cri.me
pédalo|1|||🚤|On fait du pédalo sur le lac.|pé.da.lo
acte|1||||Aider un ami est un bel acte.|ac.te
tipi|1|||⛺|Nous dormons dans un tipi.|ti.pi
radar|1|||📡|Le radar voit les avions.|ra.dar
solitude|1||||Le berger aime la solitude de la montagne.|so.li.tu.de
limite|1||||Voici la limite du terrain.|li.mi.te
prime|1||||Le gagnant reçoit une prime.|pri.me
revivre|1||||La pluie fait revivre les plantes.|re.vi.vre
établir|1||||Les oiseaux vont établir leur nid ici.|é.ta.blir
pétale|2||||Un pétale tombe de la fleur.
borne|1||||Une borne marque le bord de la route.|bor.ne
colibri|1|||🐦|Le colibri est un tout petit oiseau.|co.li.bri
rude|1||||L'hiver est rude à la montagne.|ru.de
safari|1|||🦁|Au safari, on voit des lions.|sa.fa.ri
survenir|1||||Un orage peut survenir ce soir.|sur.ve.nir
tutu|1|||🩰|La danseuse a un joli tutu.|tu.tu
volée|1||h||Une volée de moineaux passe dans le ciel.|vo.lée
bobo|1||||J'ai un petit bobo au genou.|bo.bo
motif|1||||Mon pull a un joli motif.|mo.tif
périr|1||||Sans eau, la plante peut périr.|pé.rir
obtenir|2||||Je veux obtenir une médaille.
décrire|2||||Peux-tu décrire ton chien ?
nu|2||||Nu, comme dans nuage.
locomotive|2|||🚂|La locomotive tire le train.
bikini|1||||Elle met son bikini pour nager.|bi.ki.ni
cadavre|1||||En classe, on joue au cadavre exquis avec des dessins.|ca.da.vre
fine|1||||Maman coupe une tranche très fine.|fi.ne
gravité|1|||🍎|La gravité me fait retomber quand je saute.|gra.vi.té
l'une|1||h||L'une des deux sœurs joue du piano.
mini|1||||J'ai une mini voiture.|mi.ni
morne|1||||Le ciel est gris et morne.|mor.ne
multiple|1||||Dix est un multiple de deux.|mul.ti.ple
orbite|1|||🔄|La Lune tourne en orbite autour de la Terre.|or.bi.te
patrie|1||||La France est ma patrie.|pa.trie
piété|1||||La piété est le respect de sa religion.|pié.té
pupitre|1||||L'élève range son livre dans son pupitre.|pu.pi.tre
relatif|1||||Le mot qui est un pronom relatif.|re.la.tif
salami|1|||🥓|Le salami est dans le sandwich.|sa.la.mi
suave|1||||Cette fleur a un parfum suave.|sua.ve
tata|1||||Tata vient dimanche.|ta.ta
tofu|1||||Le tofu est blanc.|to.fu
tram|1|||🚋|Je prends le tram pour aller en ville.
tribunal|1||||Le juge travaille au tribunal.|tri.bu.nal
utilité|1||||Quelle est l'utilité de cet outil ?|u.ti.li.té
va|1||||Mon chat va bien.
formidable|2||||Ce spectacle est formidable !
képi|2||||Le gendarme porte un képi.
public|2||||Le public applaudit les acrobates.
réalité|2||||En réalité, la Terre tourne autour du Soleil.
véritable|2||||C'est un véritable trésor.
vérité|2||||Je dis toujours la vérité.
parti|2||h||Papa est parti au travail ce matin.
redevenir|2||||La grenouille va redevenir un prince.
ministre|2||||Le ministre parle à la radio.
égal|2||||Deux plus deux est égal à quatre.
clown|3||p|🤡|Le clown fait rire les enfants.
fils|3||p||Le roi a un fils.
tricolore|2||||Le drapeau français est tricolore.
abri|3||||Nous sommes à l'abri de la pluie.
faon|3||p|🦌|Le faon est le petit de la biche.
multitude|2||||Il y a une multitude d'étoiles.
épi|3|||🌽|L'épi de blé est doré.
absolu|2||||Dans la bibliothèque, il faut un silence absolu.
favorable|2||||Le vent est favorable pour le bateau.
météorite|2|||☄️|La météorite est tombée du ciel.
poêle|3||ph|🍳|Papa fait des crêpes dans la poêle.
août|3||p||Les vacances sont en août.
album|3||p|📒|Je colle les images dans l'album.
favori|3||||C'est mon jouet favori.
#ou
tout|1|1,2|||J'ai tout mangé.
ouvrir|1|0,2|e||Je vais ouvrir la porte.
courir|1|1,2|e|🏃|J'aime courir dans le jardin.
tour|1|1,2|e|🗼|La princesse habite dans une tour.
vous|1|1,2|||Vous êtes mes amis.
ou|1|0,2|hi||Du thé ou du lait ?
course|1|1,2|e||Le lièvre a perdu la course.
nous|1|1,2|||Demain, nous allons au zoo.
où|1|0,2|h||Où est mon chat ?
jour|1|1,2||🌞|Il fait jour, le soleil se lève.
souris|1|1,2||🐭|La souris mange du fromage.
oui|1|0,2|i||Je réponds oui à ta question.
clou|1|2,2|e||Papa plante un clou.
sous|1|1,2|hi||Le chat se cache sous le lit.
ours|1|0,2||🐻|Un ours dort dans la grotte.
poudre|1|1,2|e||La fée lance de la poudre magique.
route|1|1,2||🛣️|La voiture roule sur la route.
groupe|1|2,2|||Nous travaillons en groupe.
bout|1|1,2|h||Je vois le bout du chemin.
poule|1|1,2||🐔|La poule pond un œuf.
trou|1|2,2||🕳️|La souris entre dans son trou.
joue|1|1,2|||Elle a une joue toute rouge.
journée|1|1,2|||J'ai passé une belle journée.
tous|1|1,2|||Mes amis sont tous venus.
journal|1|1,2||📰|Papi lit le journal.
poupée|1|1,2||🪆|Ma sœur coiffe sa poupée.
cour|1|1,2|h||Les élèves jouent dans la cour.
fou|1|1,2|||Ce clown est un peu fou.
cou|1|1,2|h||La girafe a un long cou.
retour|1|3,2|||Le chat est de retour.
boule|1|1,2|||Je fais une boule de neige.
soupe|1|1,2||🍲|La soupe est bien chaude.
loup|2|1,2|ep|🐺|Le loup hurle à la lune.
roue|1|1,2|h|🛞|Mon vélo a une roue crevée.
four|1|1,2|||Le pain cuit dans le four.
couvrir|1|1,2|||La neige va couvrir le jardin.
douze|1|1,2|||Il y a douze œufs dans la boîte.
boue|1|1,2|h||Le cochon se roule dans la boue.
doute|1|1,2|||Sans aucun doute, c'est lui.
mourir|1|1,2|||Sans eau, la plante va mourir.
boucle|1|1,2|||Elle a une boucle dans les cheveux.
moule|1|1,2|||Je verse la pâte dans le moule.
foule|1|1,2|||Il y a une foule devant le stade.
amour|1|2,2||❤️|Maman me fait un bisou avec amour.
coudre|1|1,2||🪡|Mamie sait coudre un bouton.
coupe|1|1,2||🏆|Le champion gagne la coupe.
coude|1|1,2|||Je me suis cogné le coude.
troupe|1|2,2|||Une troupe de singes joue.
coup|2|1,2|ph||Il tape un coup sur la porte.
foudre|1|1,2||⚡|La foudre tombe pendant l'orage.
double|1|1,2|||Je veux une double part de gâteau.
fournir|1|1,2|||L'arbre va nous fournir de l'ombre.
cagoule|1|3,2|e||Je mets ma cagoule quand il fait froid.
vroum|1|2,2|e|🚗|Vroum, la voiture démarre !
coutume|1|1,2|||C'est la coutume de dire bonjour.
doux|2|1,2|||Mon doudou est très doux.
sourire|2|1,2||😊|Elle a un joli sourire.
court|2|1,2|h||Ce crayon est trop court.
découvrir|2|3,2|||Je veux découvrir le trésor.
toute|1|1,2|||J'ai mangé toute ma soupe.
surtout|2|4,2|i||J'aime les fruits, surtout les fraises.
goutte|2|1,2||💧|Une goutte d'eau tombe.
hibou|2|3,2||🦉|Le hibou se réveille la nuit.
partout|2|4,2|i||J'ai cherché mon chat partout.
lourd|2|1,2|||Ce sac est trop lourd.
toujours|3|1,2|ei||Le chat dort toujours au soleil.
debout|2|3,2|i||Je reste debout dans le bus.
moudre|1|1,2|||Le moulin sert à moudre le blé.
trouble|1|2,2|||L'eau de la mare est trouble.
sou|2|1,2|h||Je n'ai plus un sou.
fourmi|2|1,2||🐜|La fourmi porte une miette.
roux|2|1,2|h||L'écureuil est roux.
nourrir|2|1,2|||Je vais nourrir les poules.
bourse|1|1,2|||La dame range ses pièces dans sa bourse.
outre|1|0,2|||Le voyageur porte une outre remplie d'eau.
cours|2|1,2|h||J'ai un cours de musique le mercredi.
souvenir|2|1,2|||Je garde un bon souvenir des vacances.
jouir|1|1,2|||Je veux jouir du beau temps.
poursuivre|2|1,2|||Le chien adore poursuivre la balle.
parcourir|2|4,2|||Il faut parcourir un long chemin.
bijou|2|3,2||💎|La reine a un bijou en or.
coucou|2|1,2||🐦|Le coucou chante dans la forêt.
sourd|2|1,2|||Mon grand-père est un peu sourd.
redoutable|2|3,2|||Ce dragon est redoutable.
goût|3|1,2|e||Ce gâteau a bon goût.
tournesol|2|1,2||🌻|Le tournesol suit le soleil.
soutenir|2|1,2|||Je viens soutenir mon équipe.
secours|3|3,2|||Les pompiers arrivent au secours.
nourriture|3|1,2|||Les oiseaux cherchent de la nourriture.
coupable|2|1,2|||Qui est le coupable de cette farce ?
fourrure|3|1,2|||L'ours a une épaisse fourrure.
joujou|2|1,2|||Le bébé joue avec son joujou.
outil|3|0,2|p|🔨|Le marteau est un outil.
discours|3|4,2|||Le maire fait un discours.
souffrir|3|1,2|||Le docteur m'aide à ne plus souffrir.
troubadour|3|2,2|e||Le troubadour chante au château.
#ch
chat|1|0,2||🐱|Le chat fait ronron.
tache|1|2,2|eh||J'ai fait une tache sur mon pull.
riche|1|2,2|e||Le roi est très riche.
cheval|1|0,2||🐴|Le cheval galope dans le pré.
vache|1|2,2||🐄|La vache donne du lait.
poche|1|2,2|||J'ai un caillou dans ma poche.
machine|1|2,2|||Cette machine fabrique des bonbons.
niche|1|2,2|||Le chien dort dans sa niche.
marché|1|3,2|h||Nous achetons des fruits au marché.
peluche|1|4,2||🧸|Je dors avec ma peluche.
chacune|1|0,2|||Les filles ont chacune un ballon.
marche|1|3,2|||Attention à la marche !
chocolat|2|0,2|e|🍫|J'aime le chocolat chaud.
cloche|1|3,2||🔔|La cloche de l'école sonne.
brioche|1|4,2|||Je mange une brioche au goûter.
ruche|1|2,2|||Les abeilles vivent dans la ruche.
écharpe|1|1,2||🧣|Je mets mon écharpe en hiver.
proche|1|3,2|||L'école est proche de ma maison.
chute|1|0,2|||La chute d'eau fait beaucoup de bruit.
sacoche|1|4,2|||Le facteur porte une sacoche.
che|1|0,2|es||Che, comme le début du mot cheval.
affiche|2|4,2|||Je colle une affiche sur le mur.
bouche|2|3,2||👄|J'ouvre la bouche chez le dentiste.
charme|1|0,2|||Ce village a beaucoup de charme.
cheminée|2|0,2|||Le feu brûle dans la cheminée.
réfléchir|2|5,2|||Je dois réfléchir avant de répondre.
roche|1|2,2|||La chèvre grimpe sur la roche.
mouche|2|3,2||🪰|Une mouche vole dans la cuisine.
couche|2|3,2|||Le bébé porte une couche.
charité|1|0,2|||Donner un jouet est un acte de charité.
chiffre|2|0,2|||Le chiffre sept porte bonheur.
achat|2|1,2|||J'ai fait un achat au magasin.
chevelure|2|0,2|||La princesse a une longue chevelure.
chou|3|0,2||🥬|La chèvre mange un chou.
moustache|3|6,2||🥸|Papi a une moustache.
reproche|2|5,2|||Maman ne me fait aucun reproche.
cache-cache|3|2,2|||On joue à cache-cache dans le jardin.
charitable|2|0,2|||Cette dame est charitable, elle aide tout le monde.
corniche|2|5,2|||Un pigeon se pose sur la corniche.
brochure|2|3,2|||Je lis une brochure sur le zoo.
#on
bon|1|1,2|eh|🍬|Ce gâteau est très bon.
lion|1|2,2|e|🦁|Le lion est le roi des animaux.
nom|1|1,2|h||Écris ton nom sur ton cahier.
non|1|1,2|hi||Je dis non de la tête.
monde|1|1,2||🌍|Je veux faire le tour du monde.
réponse|1|3,2|||J'ai trouvé la bonne réponse.
bonjour|1|1,2||👋|Je dis bonjour à la maîtresse.
donc|1|1,2|i||Il pleut, donc je prends mon parapluie.
cochon|1|4,2||🐷|Le cochon se roule dans la boue.
avion|1|3,2||✈️|L'avion vole au-dessus des nuages.
conte|1|1,2|h||Mamie me lit un conte.
camion|1|4,2||🚚|Le camion roule sur la route.
carton|1|4,2||📦|Je range mes jouets dans un carton.
dragon|1|4,2||🐉|Le dragon crache du feu.
onze|1|0,2|||Mon frère a onze ans.
bidon|1|3,2|e||Le bidon est plein d'eau.
savon|1|3,2||🧼|Je me lave les mains avec du savon.
salon|1|3,2|||Papa lit dans le salon.
prénom|1|4,2|||Mon prénom commence par une majuscule.
bondir|1|1,2|||Le kangourou peut bondir très haut.
trompe|1|2,2|||L'éléphant a une longue trompe.
pompe|1|1,2|||Je gonfle mon vélo avec une pompe.
violon|1|4,2||🎻|Il joue une jolie musique au violon.
ronde|1|1,2|||Les enfants font une ronde.
balcon|1|4,2|||Il y a des fleurs sur le balcon.
coton|1|3,2|||Mon pull est en coton.
mouton|2|4,2|e|🐑|Le mouton a une laine toute douce.
melon|1|3,2||🍈|En été, on mange du melon.
répondre|2|3,2|||Je lève la main pour répondre.
contenu|1|1,2|||Je vide le contenu de mon sac.
tombe|1|1,2|||La pluie tombe sur le toit.
long|2|1,2|p||Le serpent est très long.
volonté|1|3,2|||Avec de la volonté, tu vas y arriver.
canon|1|3,2|||Le canon à neige fabrique des flocons.
réunion|1|5,2|||Les parents ont une réunion à l'école.
chaton|2|4,2|e|🐱|Le chaton joue avec une pelote.
contre|2|1,2|i||Je pose mon vélo contre le mur.
ballon|2|4,2||🎈|Je lance le ballon à mon ami.
onde|1|0,2|||Le caillou fait une onde sur l'eau.
monstre|2|1,2||👾|Le monstre est en fait très gentil.
pont|2|1,2||🌉|Le train passe sur le pont.
fond|2|1,2|h||Le trésor est au fond de la mer.
patron|1|4,2|||Le patron dirige le magasin.
rond|2|1,2|||Le ballon est rond.
pardon|1|4,2|||Je demande pardon à mon ami.
dont|2|1,2|||Voici le livre dont je parle.
contenir|2|1,2|||Ce bocal peut contenir un litre.
nombre|2|1,2|||Dix est un nombre.
bonbon|2|1,2||🍬|Ce bonbon est à la fraise.
convenir|2|1,2|||Cette date doit convenir à tout le monde.
montre|2|1,2||⌚|Je regarde l'heure sur ma montre.
oncle|2|0,2||👨|Mon oncle est le frère de papa.
ourson|2|4,2||🧸|L'ourson suit sa maman.
confiture|2|1,2|||Je mets de la confiture sur mon pain.
ombre|2|0,2|||Je me repose à l'ombre de l'arbre.
selon|2|3,2|i||Selon moi, il va pleuvoir.
bond|2|1,2|h||Le lapin fait un bond.
bouton|2|4,2|||J'ai perdu un bouton de ma chemise.
union|1|3,2|||L'union fait la force.
flocon|2|4,2||❄️|Un flocon de neige tombe.
conduire|2|1,2|||Maman sait conduire la voiture.
sombre|2|1,2|||La cave est sombre.
front|2|2,2|||J'ai une bosse sur le front.
sinon|2|3,2|i||Dépêche-toi, sinon tu seras en retard.
tronc|2|2,2|||L'écureuil grimpe sur le tronc.
colon|1|3,2|||Le colon cultive une terre nouvelle.
pondre|2|1,2|||La poule va pondre un œuf.
blond|2|2,2|||Mon frère est blond comme les blés.
marron|2|4,2||🌰|Je ramasse un marron sous l'arbre.
fondre|2|1,2|||La glace va fondre au soleil.
profond|2|4,2|||Le lac est très profond.
charbon|2|5,2|||Le charbon est tout noir.
horizon|2|5,2||🌅|Le soleil se couche à l'horizon.
honte|2|1,2|||Il n'y a pas de honte à se tromper.
combat|2|1,2|||Le combat de judo dure trois minutes.
mirliton|2|6,2|e||Je souffle dans un mirliton à la fête.
construire|3|1,2|||Je veux construire une cabane.
convenable|2|1,2|||Mets une tenue convenable pour la fête.
comble|2|1,2|||La salle est comble ce soir.
rompre|2|1,2|||Le fil risque de rompre.
chiffon|3|5,2|||J'essuie la table avec un chiffon.
bouchon|3|5,2|||Je mets le bouchon sur la bouteille.
seconde|3|3,2|p||Attends une seconde !
conduite|2|1,2|||Il a une bonne conduite en classe.
font|2|1,2|h||Ils font un beau dessin.
ont|2|0,2|h||Ils ont un chien.
sont|2|1,2|h||Ils sont amis.
vont|2|1,2|||Les enfants vont à l'école.
compte|3|1,2|h||Je compte jusqu'à dix.
million|3|5,2|p||Il y a un million d'étoiles.
conclure|3|1,2|||Pour conclure, je vous dis merci.
concours|4|1,2|||J'ai gagné le concours de dessin.
second|4|3,2|p||Il arrive second à la course.
confondre|4|1,2|||Il ne faut pas confondre le b et le d.
accomplir|4|3,2|||Le chevalier doit accomplir sa mission.
#oi
avoir|1|2,2|||Je voudrais avoir un chien.
moi|1|1,2|eh||Ce livre est à moi.
pouvoir|1|4,2|||J'aimerais pouvoir voler.
voir|1|1,2|h||Je veux voir la mer.
étoile|1|2,2|e|⭐|Une étoile brille dans le ciel.
vouloir|1|4,2|||Il faut le vouloir pour réussir.
trois|1|2,2|||J'ai trois billes.
toi|1|1,2|h||Ce cadeau est pour toi.
fois|1|1,2|h||Je saute une fois, deux fois.
falloir|1|4,2|||Il va falloir partir bientôt.
savoir|1|3,2|||Je veux savoir nager.
voiture|1|1,2||🚗|Papa conduit la voiture.
devoir|1|3,2|||J'ai un devoir de calcul.
noir|1|1,2|h||Le corbeau est noir.
soir|1|1,2||🌆|Le soir, je lis une histoire.
bois|1|1,2||🪵|La table est en bois.
voix|1|1,2|h||Elle chante d'une belle voix.
roi|1|1,2||👑|Le roi porte une couronne.
croire|1|2,2|||Tu peux me croire.
toile|1|1,2|e|🕸️|L'araignée tisse sa toile.
boire|1|1,2|||Je veux boire de l'eau.
joie|1|1,2|||Je saute de joie.
droite|1|2,2|||Je tourne à droite.
oie|1|0,2||🦢|Une oie blanche nage sur la mare.
soif|1|1,2|||J'ai très soif après la course.
voile|1|1,2||⛵|Le bateau a une grande voile.
poire|1|1,2||🍐|La poire est un fruit sucré.
revoir|1|3,2|||Je suis content de te revoir.
armoire|1|3,2||🚪|Mes habits sont rangés dans l'armoire.
mémoire|1|3,2|||J'ai une bonne mémoire.
valoir|1|3,2|||Ce tableau doit valoir très cher.
histoire|2|4,2|||Papa me lit une histoire.
soirée|1|1,2|||Nous passons la soirée à jouer.
soie|1|1,2|h||Ce ruban est en soie.
foi|1|1,2|h||Il a foi en ses amis.
soi|1|1,2|h||Il faut avoir confiance en soi.
prévoir|1|4,2|||Il faut prévoir un parapluie.
loi|1|1,2|||Tout le monde doit respecter la loi.
froid|2|2,2||🥶|Il fait froid en hiver.
mois|2|1,2|h||Janvier est le premier mois.
parfois|2|4,2|i||Parfois, il neige en avril.
toit|2|1,2|h||Le chat marche sur le toit.
droit|2|2,2|||Tiens-toi bien droit.
poil|2|1,2|h||Mon chien perd un poil ou deux.
moine|1|1,2|||Le moine vit dans un monastère.
noix|2|1,2|h||L'écureuil mange une noix.
miroir|2|3,2||🪞|Je me regarde dans le miroir.
bonsoir|2|4,2|||Je dis bonsoir avant de dormir.
moitié|2|1,2|||Je te donne la moitié de ma pomme.
proie|2|2,2|||L'aigle cherche une proie.
gloire|1|2,2|||Le champion rentre couvert de gloire.
noire|1|1,2|h||La nuit est noire.
poitrine|2|1,2|||Il croise les bras sur sa poitrine.
voie|2|1,2|h||Le train roule sur la voie ferrée.
adroit|2|3,2|||Le jongleur est très adroit.
croix|2|2,2|||Je trace une croix sur la carte.
étroit|2|3,2|||Le chemin est étroit.
soit|2|1,2|hi||Je veux soit une pomme, soit une poire.
boîte|3|1,2|||Je range mes crayons dans une boîte.
doigt|3|1,2|p|☝️|Je montre avec le doigt.
victoire|2|4,2|||Notre équipe fête sa victoire.
pois|3|1,2|h||Je mange des petits pois.
trottoir|3|5,2|||Je marche sur le trottoir.
poids|3|1,2|h||Quel est le poids de ce sac ?
mouvoir|2|4,2|||Le robot peut se mouvoir tout seul.
choix|3|2,2|||Tu as le choix entre deux desserts.
pourvoir|3|5,2|||Il faut pourvoir la cabane en bois.
laboratoire|3|7,2||🧪|La savante travaille dans son laboratoire.
mouchoir|4|5,2|||Je me mouche dans un mouchoir.
#muet
petit|1|4,1|e||Le petit chat dort.
plus|1|3,1|ei||J'ai plus de billes que toi.
alors|1|4,1|ei||Il pleut, alors je rentre.
gros|1|3,1|e||L'éléphant est très gros.
lit|1|2,1|eh|🛏️|Je dors dans mon lit.
mot|1|2,1|h||J'écris un mot sur mon cahier.
ils|1|2,1|h||Mes amis arrivent, ils sont contents.
dos|1|2,1|e|🧍|Je porte mon sac sur le dos.
repas|1|4,1|e||Le repas est prêt.
tapis|1|4,1|e||Le chat dort sur le tapis.
puis|1|3,1|i||Je me lave puis je dors.
nuit|1|3,1||🌃|La nuit, on voit les étoiles.
fort|1|3,1|i||Le vent souffle fort.
rat|1|2,1||🐀|Le rat se cache dans la cave.
part|1|3,1|eh|🍰|Je veux une part de gâteau.
bruit|1|4,1|||J'entends un bruit bizarre.
renard|1|5,1||🦊|Le renard se cache dans le terrier.
pot|1|2,1|h||Je mets la fleur dans un pot.
bord|1|3,1|||Je marche au bord de la mer.
robot|1|4,1||🤖|Le robot range ma chambre.
depuis|1|5,1|i||J'attends depuis une heure.
début|1|4,1|||C'est le début de l'histoire.
bras|1|3,1||💪|Je lève le bras.
fruit|1|4,1||🍎|La pomme est un fruit.
nid|1|2,1|h|🪺|L'oiseau fait son nid.
bas|1|2,1|||Le livre est en bas de la pile.
gris|1|3,1|||Le ciel est gris.
plat|1|3,1|||Les pâtes sont mon plat préféré.
nos|1|2,1|||Voici nos amis.
canard|1|5,1||🦆|Le canard nage sur la mare.
prix|1|3,1|h||Quel est le prix de ce jouet ?
vos|1|2,1|||Rangez vos cahiers.
radis|1|4,1||🌱|Le radis est rose et piquant.
sport|1|4,1|||Le judo est un sport.
jus|1|2,1||🧃|Je bois du jus de pomme.
gras|1|3,1|||Le beurre est gras.
avis|1|3,1|||Quel est ton avis ?
lilas|1|4,1|||Le lilas sent très bon.
produit|1|6,1|||Le fromage est un produit du lait.
ananas|1|5,1||🍍|Je mange un ananas bien sucré.
tas|1|2,1|h||Il y a un tas de feuilles.
soldat|1|5,1|||Le soldat de plomb reste debout.
nord|1|3,1|||Le vent vient du nord.
lézard|1|5,1||🦎|Le lézard dort au soleil.
placard|1|6,1|||Les verres sont dans le placard.
port|1|3,1||⚓|Le bateau rentre au port.
état|1|3,1|||Mon vélo est en bon état.
sabot|1|4,1|||Le cheval lève son sabot.
mort|1|3,1|||Le vieil arbre est mort cet hiver.
regard|1|5,1|||Elle a un regard doux.
as|1|1,1|h||Tu as un très beau vélo.
minuit|1|5,1|||À minuit, tout le monde dort.
éclat|1|4,1|||La fenêtre brille d'un éclat doré.
trop|2|3,1|pi||Ce sac est trop lourd.
dit|1|2,1|||Mon frère dit toujours merci.
sot|1|2,1|h||Il n'est pas sot, il a tout compris.
tard|2|3,1|i||Il est tard, je vais dormir.
lot|1|2,1|||Il a gagné le gros lot.
d'abord|2|6,1|i||D'abord, je me lave les mains.
départ|2|5,1|||Le départ de la course est donné.
retard|2|5,1|||Le train a du retard.
salut|2|4,1|||Salut, comment vas-tu ?
suis|1|3,1|||Je suis content de te voir.
cas|2|2,1|||En cas de pluie, on joue à l'intérieur.
lors|2|3,1|i||Lors de la fête, tout le monde a dansé.
propos|2|5,1|||À propos, as-tu fini ton dessin ?
art|2|2,1||🎨|La peinture est un art.
flot|2|3,1|||Un flot de visiteurs entre dans le musée.
corps|3|4,1|p||Le corps a deux bras.
riz|3|2,1|p|🍚|Je mange du riz.
sirop|3|4,1|p||Je bois un sirop à la menthe.
drap|3|3,1|p||Je change le drap de mon lit.
tabac|3|4,1|p||Le tabac est mauvais pour la santé.
#an
maman|1|3,2||👩|Maman me fait un câlin.
grand|1|2,2|||L'éléphant est très grand.
sans|1|1,2|hi||Je mange mes pâtes sans sauce.
devant|1|3,2|i||Le chien attend devant la porte.
suivant|1|4,2|||Tourne la page, lis le mot suivant.
avant|1|2,2|i||Je me lave les mains avant le repas.
an|1|0,2|h||Ma sœur a un an.
branche|1|2,2|||L'oiseau est sur la branche.
demande|1|3,2|||J'ai une demande pour le père Noël.
plante|1|2,2||🪴|J'arrose la plante verte.
lampe|1|1,2||💡|J'allume la lampe pour lire.
jambe|1|1,2||🦵|Je lève une jambe.
bande|1|1,2|||Je joue avec ma bande de copains.
blanc|2|2,2|ep||Le lapin est tout blanc.
grandir|1|2,2|||Je mange bien pour grandir.
viande|1|2,2|||Le lion mange de la viande.
tante|1|1,2|h|👩|Ma tante est la sœur de maman.
danse|1|1,2||💃|La danse est mon sport préféré.
santé|1|1,2|||Les fruits sont bons pour la santé.
chambre|2|2,2|e||Je range ma chambre.
cantine|1|1,2|||Je mange à la cantine.
volcan|1|4,2||🌋|Le volcan crache de la lave.
tant|2|1,2|hi||J'ai tant de choses à te dire !
roman|1|3,2|||Je lis un roman d'aventure.
tambour|2|1,2||🥁|Il joue du tambour.
dedans|2|3,2|i||J'ouvre la boîte : il y a un cadeau dedans.
jambon|2|1,2|||Je mange du jambon.
manche|2|1,2|||J'ai une tache sur ma manche.
gant|2|1,2||🧤|J'ai perdu un gant.
tranche|2|2,2|||Je coupe une tranche de pain.
planche|2|2,2|||Papa scie une planche.
plan|2|2,2|||Je regarde le plan de la ville.
vivant|2|3,2|||Ce coquillage est encore vivant.
rang|2|1,2|||Mets-toi en rang avec les autres.
chant|3|2,2|eh||J'écoute le chant des oiseaux.
durant|2|3,2|i||Il a plu durant toute la nuit.
méchant|3|4,2|||Le loup n'est pas si méchant.
dimanche|3|3,2|||Dimanche, on se repose.
champ|3|2,2|ph||Les vaches sont dans le champ.
banc|3|1,2|p||Je m'assois sur un banc.
chanson|3|2,2||🎶|Je chante une chanson.
pantalon|3|1,2||👖|Mon pantalon est bleu.
étang|3|2,2|p||Les canards nagent sur l'étang.
courant|3|4,2|||Le courant de la rivière est fort.
franc|3|2,2|p||Il est franc, il dit toujours la vérité.
pantoufle|3|1,2||🥿|Je mets ma pantoufle.
sang|3|1,2|ph||Le sang circule dans le corps.
franchir|3|2,2|||Le cheval va franchir la barrière.
pivotant|3|5,2|e||Je tourne sur un fauteuil pivotant.
blanchir|3|2,2|||La neige va blanchir le jardin.
pourtant|4|5,2|i||Il fait froid, pourtant il y a du soleil.
marchand|4|5,2|||Le marchand vend des fruits.
répandre|3|3,2|||Le vent va répandre les graines.
gourmand|4|5,2|||Mon petit frère est gourmand.
kangourou|4|1,2||🦘|Le kangourou saute très loin.
chantre|3|2,2|||Le chantre chante à l'église.
habitant|4|5,2|||Chaque habitant du village vient à la fête.
topinambour|4|5,2|e||Le topinambour est un légume ancien.
#en
encore|1|0,2|ei||Je veux encore du gâteau.
vent|1|1,2|e|🌬️|Le vent pousse les nuages.
dent|1|1,2|eh|🦷|Ma dent de lait est tombée.
parent|1|3,2|e||Un parent attend devant l'école.
prendre|1|2,2|||Je vais prendre le bus.
entre|1|0,2|i||Je m'assois entre papa et maman.
moment|1|3,2|||Attends un moment.
sentir|1|1,2|||Je peux sentir le parfum des roses.
ensuite|1|0,2|i||Je mange, ensuite je joue.
enfant|2|0,2|e|🧒|L'enfant joue au ballon.
envie|1|0,2|||J'ai envie de jouer dehors.
pendant|2|1,2|ei||Je lis pendant le voyage.
tente|1|1,2|h|⛺|Nous dormons sous la tente.
enfuir|1|0,2|||Le voleur veut s'enfuir.
souvent|2|4,2|ei||Je vais souvent à la piscine.
comment|2|4,2|i||Comment vas-tu ?
mentir|1|1,2|||Il ne faut pas mentir à ses amis.
pensée|1|1,2|h||J'ai une pensée pour ma mamie.
trente|1|2,2|||Il y a trente élèves dans la classe.
étendue|1|2,2|||Le désert est une grande étendue de sable.
dentiste|2|1,2|e||Le dentiste soigne mes dents.
prudent|2|4,2|e||Sois prudent sur la route.
environ|2|0,2|ei||Il y a environ vingt enfants.
rendre|2|1,2|||Je dois rendre ce livre.
endormir|2|0,2|||Une histoire aide à s'endormir.
ventre|2|1,2||🫃|J'ai mal au ventre.
vente|1|1,2|||La vente de gâteaux a lieu samedi.
lent|2|1,2|e||L'escargot est lent.
sens|2|1,2|||J'ai compris le sens de ce mot.
vendre|2|1,2|||Je vais vendre mes vieux jouets.
entrée|2|0,2|h||Je t'attends à l'entrée du parc.
remplir|2|1,2|||Je dois remplir mon verre.
tendre|2|1,2|||Cette viande est tendre.
aventure|2|2,2|||Le pirate part à l'aventure.
aliment|2|4,2|||Le pain est un aliment.
menton|2|1,2|||J'ai du chocolat sur le menton.
empire|1|0,2|||L'empereur règne sur un grand empire.
encre|2|0,2|h||Mon stylo n'a plus d'encre.
élément|2|4,2|||L'eau est un élément de la nature.
étendre|2|2,2|||Je vais étendre le linge au soleil.
violent|2|4,2|||Un vent violent secoue les arbres.
entendre|3|0,2|||Je peux entendre les oiseaux.
temps|3|1,2|ph||Quel temps fait-il ?
pendre|2|1,2|||Je vais pendre mon manteau.
membre|2|1,2|||Je suis membre du club de judo.
comprendre|3|5,2|||Je veux comprendre cette leçon.
attendre|3|3,2|||Je dois attendre mon tour.
content|3|4,2|||Je suis content de te voir.
enveloppe|3|0,2||✉️|Je glisse la lettre dans une enveloppe.
reprendre|3|4,2|||Je veux reprendre du dessert.
immense|3|3,2|||La mer est immense.
rapidement|3|7,2|i||Le lièvre court rapidement.
vendredi|3|1,2|||Le vendredi, je vais à la piscine.
finalement|3|7,2|i||Finalement, il ne pleut pas.
longtemps|4|5,2|epi||J'ai attendu longtemps.
justement|3|6,2|i||Je pensais justement à toi.
surprendre|3|5,2|||Je vais surprendre papa avec un gâteau.
accent|3|3,2|||Le mot école prend un accent.
novembre|3|3,2|||Il fait froid en novembre.
événement|3|6,2|||La fête de l'école est un grand événement.
absolument|3|7,2|i||Il faut absolument mettre ton casque.
tristement|3|7,2|i||Le chien regarde tristement la porte.
défendre|3|3,2|||Le chevalier veut défendre le château.
température|3|1,2||🌡️|La température baisse en hiver.
rarement|3|5,2|i||Il neige rarement ici.
semblable|3|1,2|||Ton dessin est semblable au mien.
prétendre|3|4,2|||Il ose prétendre qu'il sait voler.
également|3|6,2|i||J'aime le rouge et également le bleu.
ensemble|4|0,2|i||Nous jouons ensemble.
différent|4|6,2|||Mon dessin est différent du tien.
vivement|3|5,2|i||Vivement les vacances !
endroit|4|0,2|||Je connais un endroit secret.
apprendre|4|4,2|||Je veux apprendre à nager.
fortement|3|6,2|i||Le vent souffle fortement.
lentement|4|1,2|i||La tortue avance lentement.
entretenir|3|0,2|||Il faut entretenir son vélo.
proprement|3|7,2|i||Je mange proprement.
consentir|3|4,2|||Maman finit par consentir à notre sortie.
rencontre|4|1,2|||J'ai fait la rencontre d'un nouvel ami.
appartement|4|8,2||🏢|Nous habitons dans un appartement.
mouvement|4|6,2|||Fais un mouvement avec ton bras.
profondément|4|9,2|i||Le bébé dort profondément.
compliment|4|7,2|||Merci pour ce compliment.
entreprendre|4|0,2|||Nous allons entreprendre un long voyage.
sentiment|4|1,2|||La joie est un beau sentiment.
entrevoir|4|0,2|||Je peux entrevoir la mer entre les arbres.
attentivement|5|3,2|i||J'écoute attentivement la maîtresse.
#dbl
comme|1|2,2|ei||Il est fort comme un lion.
pomme|1|2,2||🍎|Je croque une pomme rouge.
patte|1|2,2|h|🐾|Le chat lèche sa patte.
salle|1|2,2|h||Nous sommes dans la salle de classe.
année|1|1,2|||Bonne année à tous !
balle|1|2,2|h|🎾|Je lance la balle au chien.
botte|1|2,2||👢|J'ai perdu une botte dans la boue.
pull|1|2,2|||Je mets un pull chaud.
battre|1|2,2|||Je sens mon cœur battre.
panne|1|2,2|||La voiture est en panne.
arrivée|1|1,2|h||Je vois la ligne d'arrivée.
bulle|1|2,2||🫧|Je fais une bulle de savon.
allée|1|1,2|h||Je marche dans l'allée du parc.
offrir|1|1,2|||Je vais offrir un cadeau à maman.
colle|1|2,2|h||Je mets de la colle sur le papier.
nappe|1|2,2|||Je mets la nappe sur la table.
gomme|1|2,2||🧽|J'efface avec ma gomme.
culotte|1|4,2|||Je mets une culotte propre.
grotte|1|3,2|||L'ours dort dans la grotte.
étonné|1|3,2|h||Je suis étonné de te voir ici.
carré|1|2,2||🟦|Un carré a quatre côtés.
bonne|1|2,2|||Cette soupe est très bonne.
somme|1|2,2|||Six est la somme de quatre et deux.
ville|2|2,2|p|🏙️|J'habite en ville.
lionne|1|3,2|e||La lionne protège ses petits.
lutte|1|2,2|||La lutte est un sport.
accord|2|1,2|||Je suis d'accord avec toi.
offre|1|1,2|||Le magasin fait une offre.
coffre|2|2,2|||Le pirate ouvre le coffre.
appartenir|2|1,2|||Ce jouet doit appartenir à Léo.
appétit|2|1,2|||Bon appétit !
carotte|2|4,2||🥕|Le lapin croque une carotte.
flamme|2|3,2||🔥|La flamme de la bougie danse.
commune|1|2,2|||Notre commune a une belle mairie.
immobile|2|1,2|||Le chat reste immobile devant la souris.
marmotte|2|5,2||🦫|La marmotte dort tout l'hiver.
colline|2|2,2|||La maison est en haut de la colline.
bizarre|3|4,2|e||J'entends un bruit bizarre.
rapport|2|2,2|||Ce dessin n'a aucun rapport avec l'histoire.
abattre|2|3,2|||Le bûcheron va abattre un arbre malade.
femme|3|2,2|p|👩|Cette femme est la boulangère.
attitude|2|1,2|||Bravo pour ta belle attitude !
mille|3|2,2|p||Il y a mille étoiles.
colonne|3|4,2|||J'écris les nombres en colonne.
suffire|3|2,2|||Un petit bout va suffire.
football|5|6,2|p|⚽|Je joue au football avec mes amis.
#er
premier|1|5,2|||Je suis le premier de la file.
papier|1|4,2|||Je dessine sur du papier.
panier|1|4,2||🧺|Je mets les pommes dans le panier.
grenier|1|5,2|||Il y a de vieux jouets au grenier.
métier|1|4,2|||Pompier est un beau métier.
tablier|1|5,2|||Je mets un tablier pour cuisiner.
février|1|5,2|||Février est le mois le plus court.
portier|1|5,2|||Le portier ouvre la porte de l'hôtel.
écolier|1|5,2|||L'écolier porte son cartable.
chez|2|2,2|pi||Je vais chez mamie.
pied|2|2,2|p|🦶|J'ai mal au pied.
nez|2|1,2|ph|👃|Le clown a un nez rouge.
cahier|2|4,2||📓|J'écris dans mon cahier.
pompier|2|5,2||🧑‍🚒|Le pompier éteint le feu.
rocher|2|4,2|||Le crabe se cache sous un rocher.
jardinier|2|7,2|||Le jardinier arrose les fleurs.
plumier|1|5,2|||Je range mes crayons dans mon plumier.
millier|2|5,2|||Il y a un millier d'étoiles.
entier|2|4,2|||J'ai mangé le gâteau entier.
sentier|2|5,2|||Le sentier traverse la forêt.
janvier|2|5,2|||L'année commence en janvier.
ouvrier|2|5,2|||L'ouvrier répare la route.
chevalier|3|7,2||🛡️|Le chevalier monte à cheval.
particulier|3|9,2|||Aujourd'hui est un jour particulier.
encrier|3|5,2|||Autrefois, on trempait sa plume dans un encrier.
journalier|3|8,2|||La toilette est un soin journalier.
#erv
regarder|1|6,2|e||J'aime regarder les étoiles.
aller|1|3,2|h||Je veux aller à la plage.
trouver|1|5,2|||Je dois trouver mes clés.
jouer|1|3,2|||Je veux jouer dehors.
arriver|1|5,2|h||Le train va arriver.
donner|1|4,2|||Je vais donner du pain aux canards.
parler|1|4,2|||Le perroquet sait parler.
tomber|1|4,2|||Attention à ne pas tomber.
crier|1|3,2|||Il ne faut pas crier en classe.
recopier|1|6,2|||Je dois recopier ma leçon.
porter|1|4,2|||Je peux porter ce sac.
marcher|1|5,2|h||Le bébé apprend à marcher.
penser|1|4,2|h||Il faut penser à fermer la porte.
monter|1|4,2|||Je veux monter dans l'arbre.
cacher|1|4,2|||Je vais cacher le cadeau.
reculer|1|5,2|e||La voiture doit reculer.
lever|1|3,2|||Il faut lever la main.
préparer|1|6,2|||Papa va préparer le repas.
laver|1|3,2|||Je vais laver mon vélo.
acheter|1|5,2|||Je veux acheter un livre.
voler|1|3,2|h||L'oiseau apprend à voler.
écouter|1|5,2|||J'aime écouter de la musique.
tirer|1|3,2|||Il faut tirer la porte.
jeter|1|3,2|||Je vais jeter ce papier à la poubelle.
garder|1|4,2|||Tu peux garder ce dessin.
former|1|4,2|||Nous allons former un cercle.
avaler|1|4,2|||Il faut bien mâcher avant d'avaler.
réparer|1|5,2|||Papi sait réparer mon vélo.
relier|1|4,2|||Il faut relier les points.
tuer|1|2,2|||Le chevalier refuse de tuer le dragon.
éclater|1|5,2|||Le ballon va éclater.
chanter|2|5,2|e||J'aime chanter sous la douche.
deviner|1|5,2|||Peux-tu deviner mon secret ?
fumer|1|3,2|h||Je vois la cheminée fumer.
entrer|2|4,2|eh||Tu peux entrer.
ramener|1|5,2|||Je vais ramener le livre à la bibliothèque.
durer|1|3,2|h||Le film va durer une heure.
couper|2|4,2|e||Je vais couper le gâteau.
saluer|1|4,2|||Je vais saluer mes voisins.
mener|1|3,2|||Ce chemin va nous mener au lac.
appeler|2|5,2|||Je vais appeler mamie.
prier|1|3,2|||Je vais te prier de parler moins fort.
demander|2|6,2|||Je vais demander de l'aide.
retrouver|2|7,2|||Je veux retrouver mon doudou.
livrer|1|4,2|||Le facteur va livrer un colis.
raconter|2|6,2|||Je vais te raconter une histoire.
attraper|2|6,2|||Je vais attraper le ballon.
rentrer|2|5,2|||Il est tard, il faut rentrer.
habiter|2|5,2|||J'aimerais habiter près de la mer.
ajouter|2|5,2|||Il faut ajouter du sel.
étudier|1|5,2|||J'aime étudier les étoiles.
tourner|2|5,2|||Il faut tourner à gauche.
rouler|2|4,2|||Le ballon va rouler jusqu'à toi.
danser|2|4,2|||J'aime danser avec mes amis.
oublier|2|5,2|||Il ne faut pas oublier ton sac.
attirer|2|5,2|e||Le miel va attirer les abeilles.
promener|2|6,2|||Je vais promener le chien.
lier|1|2,2|||Il faut lier les deux cordes.
relever|2|5,2|||Je vais t'aider à te relever.
préférer|2|6,2|||Tu peux préférer le bleu ou le rouge.
envoler|2|5,2|||L'oiseau va s'envoler.
sonner|2|4,2|||Le réveil va sonner.
enlever|2|5,2|||Je dois enlever mes chaussures.
aboyer|2|4,2|||J'entends le chien aboyer.
occuper|2|5,2|||Je vais m'occuper du chat.
allumer|2|5,2|||Je vais allumer la lampe.
frapper|2|5,2|||Il faut frapper avant d'entrer.
coller|2|4,2|||Je vais coller cette image.
trotter|2|5,2|||Le poney aime trotter.
hurler|2|4,2|||J'entends le loup hurler.
planter|2|5,2|||Je vais planter un arbre.
dominer|1|5,2|||Le château semble dominer la vallée.
répéter|2|5,2|||Peux-tu répéter la question ?
tromper|2|5,2|||Tout le monde peut se tromper.
colorier|2|6,2|||J'aime colorier les dessins.
dévorer|2|5,2|||Le loup veut dévorer son repas.
sécher|2|4,2|||Je mets mon linge à sécher.
retirer|2|5,2|||Je dois retirer mes bottes.
déclarer|2|6,2|||Le roi va déclarer la fête ouverte.
élever|2|4,2|||La fermière sait élever les poules.
gronder|2|5,2|||L'orage commence à gronder.
remuer|2|4,2|||Il faut remuer la soupe.
couler|2|4,2|||L'eau va couler du robinet.
frotter|2|5,2|||Il faut frotter la tache.
filer|2|3,2|||Je vois le lapin filer.
adorer|2|4,2|||Tu vas adorer ce film.
murmurer|2|6,2|||Je vais te murmurer un secret.
secouer|2|5,2|||Il faut secouer la bouteille.
décorer|2|5,2|||Nous allons décorer le sapin.
éviter|2|4,2|||Il faut éviter les flaques.
séparer|2|5,2|||Il faut séparer le blanc et le jaune de l'œuf.
mirer|1|3,2|||La lune vient se mirer dans le lac.
nommer|2|4,2|||Peux-tu nommer trois planètes ?
serrer|2|4,2|||Il faut bien serrer tes lacets.
étonner|2|5,2|h||Ce tour de magie va vous étonner.
marier|2|4,2|||Ma tante va se marier cet été.
étaler|2|4,2|||Je vais étaler la confiture sur ma tartine.
discuter|2|6,2|||Nous aimons discuter à table.
écarter|2|5,2|||Il faut écarter les bras pour garder l'équilibre.
goûter|3|4,2|e||Je veux goûter ce gâteau.
profiter|2|6,2|||Nous allons profiter du soleil.
figurer|2|5,2|||Ton nom doit figurer sur la liste.
amener|2|4,2|||Tu peux amener ton frère à la fête.
tenter|2|4,2|||Je vais tenter ma chance.
calmer|2|4,2|||Une chanson douce peut calmer le bébé.
avouer|2|4,2|||Je dois avouer que j'ai mangé le dernier biscuit.
douter|2|4,2|||Il ne faut pas douter de toi.
compléter|3|7,2|||Il faut compléter la phrase.
réclamer|2|6,2|||Le bébé va réclamer son biberon.
prouver|2|5,2|||Je peux prouver que j'ai raison.
pénétrer|2|6,2|||La lumière peut pénétrer dans la grotte.
louer|2|3,2|||Nous allons louer un bateau.
créer|2|3,2|||J'aime créer des histoires.
lutter|2|4,2|||Les pompiers vont lutter contre le feu.
apporter|3|6,2|||Je vais apporter un gâteau.
montrer|3|5,2|||Je vais te montrer mon dessin.
achever|2|5,2|||Je vais achever mon dessin ce soir.
coucher|3|5,2|||Il est l'heure de se coucher.
continuer|3|7,2|||Je veux continuer à jouer.
mériter|2|5,2|||Tu vas mériter une médaille.
confier|2|5,2|||Je vais te confier un secret.
animer|2|4,2|||Le clown vient animer la fête.
taper|3|3,2|||Il faut taper dans les mains.
sembler|3|5,2|||Ce jeu va te sembler facile.
armer|2|3,2|h||Il faut s'armer de patience.
emporter|3|6,2|||Je vais emporter mon doudou.
retourner|3|7,2|||Je veux retourner au zoo.
calculer|2|6,2|||Je sais calculer de tête.
toucher|3|5,2|||Tu peux toucher le lapin.
envoyer|3|5,2|||Je vais envoyer une lettre.
rappeler|3|6,2|||Je vais rappeler papi.
découper|3|6,2|||Je vais découper une étoile.
fonder|2|4,2|||Ils veulent fonder un club de lecture.
rejeter|2|5,2|||Le pêcheur va rejeter le petit poisson à l'eau.
révéler|2|5,2|||Je vais te révéler un secret.
boucher|3|5,2|||Il faut boucher le trou.
soulever|3|6,2|||Je peux soulever ce carton.
manier|2|4,2|||Le chevalier sait manier son épée.
rapporter|3|7,2|||Le chien va rapporter la balle.
emmener|3|5,2|||Je vais emmener mon frère au parc.
accorder|3|6,2|||Le musicien doit accorder sa guitare.
pencher|3|5,2|||Il ne faut pas se pencher par la fenêtre.
comparer|3|6,2|||Je vais comparer les deux images.
coûter|3|4,2|||Ce jouet doit coûter très cher.
remonter|3|6,2|||Il faut remonter la pente à pied.
affirmer|3|6,2|||Je peux affirmer que c'est vrai.
déchirer|3|6,2|||Attention à ne pas déchirer la page.
supporter|3|7,2|||Je ne peux pas supporter ce bruit.
détacher|3|6,2|||Tu peux détacher ta ceinture.
retomber|3|6,2|||La balle va retomber par terre.
consulter|3|7,2|||Tu peux consulter le dictionnaire.
chavirer|3|6,2|e||La barque risque de chavirer.
considérer|3|8,2|||Il faut considérer toutes les idées.
approcher|4|7,2|||Tu peux approcher sans bruit.
rencontrer|4|8,2|||Je vais rencontrer un nouvel ami.
troubler|3|6,2|||Le bruit peut troubler le sommeil du bébé.
entourer|4|6,2|||Il faut entourer la bonne réponse.
éprouver|3|6,2|||Je viens d'éprouver une grande joie.
souffler|4|6,2|||Je vais souffler mes bougies.
transformer|4|9,2|||La fée va transformer la citrouille.
compter|4|5,2|p||Je sais compter jusqu'à cent.
trembler|4|6,2|||Le froid me fait trembler.
accrocher|4|7,2|||Je vais accrocher mon manteau.
employer|4|6,2|||Il faut employer le bon mot.
dépenser|3|6,2|||Je ne veux pas dépenser tous mes sous.
chuchoter|4|7,2|||Il faut chuchoter à la bibliothèque.
attacher|4|6,2|||Je dois attacher mes lacets.
échapper|4|6,2|||Le chat veut s'échapper.
arracher|4|6,2|||Il faut arracher les mauvaises herbes.
abandonner|4|8,2|||Il ne faut jamais abandonner un animal.
commander|4|7,2|||Nous allons commander une pizza.
contenter|4|7,2|||Il faut se contenter d'une seule part.
étouffer|4|6,2|||Il faut étouffer le feu avec du sable.
envelopper|4|8,2|||Je vais envelopper le cadeau.
condamner|4|7,2|p||Le juge peut condamner le voleur.
contribuer|4|8,2|||Chacun peut contribuer au spectacle.
#è
là|1|1,1|hi||Pose ton sac là.
voilà|1|4,1|i||Voilà mon chat !
père|1|1,1|h|👨|Mon père me porte sur ses épaules.
rivière|1|4,1||🏞️|Les poissons nagent dans la rivière.
déjà|1|3,1|i||J'ai déjà fini mon dessin.
mère|1|1,1|h|👩|Ma mère me fait un bisou.
frère|1|2,1||👦|Mon frère joue avec moi.
après|2|3,1|ei||Je joue après le goûter.
très|2|2,1|hi||Je suis très content.
près|2|2,1|hi||L'école est près de la maison.
colère|2|3,1|||Le dragon est en colère.
lumière|2|4,1||💡|J'allume la lumière.
zèbre|2|1,1||🦓|Le zèbre a des rayures.
modèle|2|3,1|||Je recopie le modèle.
mètre|2|1,1|h||Ce mur mesure un mètre.
là-bas|2|1,1|i||Regarde là-bas, un bateau !
poème|2|2,1|||Je récite un poème.
manière|2|4,1|||Il y a une autre manière de faire.
règle|2|1,1||📏|Je trace un trait avec ma règle.
lièvre|2|2,1||🐇|Le lièvre court très vite.
élève|2|2,1|||Chaque élève a un cahier.
planète|2|4,1||🪐|Mars est une planète rouge.
lèvre|2|1,1|||Je me suis mordu la lèvre.
fidèle|2|3,1|||Le chien est un ami fidèle.
matière|2|4,1|||Le bois est une matière.
siècle|2|2,1|||Un siècle dure cent ans.
chèvre|3|2,1||🐐|La chèvre mange de l'herbe.
dès|3|1,1|i||Je me lève dès que le réveil sonne.
crème|3|2,1|||Je mets de la crème sur ma tarte.
cratère|2|4,1||🕳️|Le cratère est un grand trou sur la Lune.
arrière|3|4,1|||Je m'assois à l'arrière de la voiture.
prière|2|3,1|||Il fait une prière en silence.
problème|3|5,1|||J'ai résolu le problème.
comète|2|3,1||☄️|La comète a une longue queue brillante.
caractère|3|6,1|||Mon chat a un sacré caractère.
poète|3|2,1|||Le poète écrit de beaux vers.
grand-mère|4|7,1|||Ma grand-mère fait des crêpes.
grand-père|4|7,1|||Mon grand-père jardine.
après-midi|4|3,1|||Cet après-midi, je vais au parc.
hélicoptère|4|8,1||🚁|Un hélicoptère passe dans le ciel.
succès|4|4,1|||Le spectacle a un grand succès.
confrère|4|5,1|||Le docteur parle à son confrère.
complètement|5|5,1|i||Le lac est complètement gelé.
#ê
être|1|0,1|||Je veux être pompier.
même|1|1,1|i||Nous avons le même pull.
tête|1|1,1||🙂|J'ai un chapeau sur la tête.
côté|1|1,1|||Assieds-toi à côté de moi.
fête|1|1,1|h|🎉|C'est la fête de mon école.
fenêtre|1|3,1||🪟|J'ouvre la fenêtre.
drôle|1|2,1|||Ce clown est très drôle.
âne|1|0,1||🫏|L'âne a de longues oreilles.
pâte|1|1,1|h||Je prépare la pâte à crêpes.
côte|1|1,1|||Le bateau longe la côte.
forêt|2|3,1||🌲|Les arbres de la forêt sont très hauts.
bête|2|1,1|||La vache est une grosse bête.
âme|1|0,1|||Il n'y a pas une âme dans la rue.
fantôme|2|4,1||👻|Le fantôme dit bouh !
allô|2|3,1|||Allô, c'est mamie ?
rôti|2|1,1|||Papa prépare un rôti.
rêve|2|1,1|||J'ai fait un beau rêve.
île|2|0,1|h|🏝️|Le bateau arrive sur une île.
bâton|2|1,1|||Le chien rapporte le bâton.
dîner|2|1,1|||Le dîner est servi.
tôt|2|1,1|i||Je me lève tôt le matin.
plutôt|2|4,1|i||Je préfère plutôt le chocolat.
arête|2|2,1|||Il y a une arête dans mon poisson.
crêpe|2|2,1||🥞|Je fais sauter une crêpe.
rôle|2|1,1|||Je joue le rôle du roi.
prêt|3|2,1|eh||Je suis prêt à partir.
vêtir|2|1,1|||Il faut vêtir chaudement le bébé.
arrêter|3|3,1|||Le bus va s'arrêter.
tâche|2|1,1|h||Ranger ma chambre est une tâche facile.
sûr|3|1,1|h||Je suis sûr de ma réponse.
pêche|3|1,1||🍑|Je mange une pêche bien mûre.
rêver|3|1,1|||J'aime rêver les yeux ouverts.
tempête|3|4,1|||La tempête secoue les arbres.
chêne|3|2,1|h||Le chêne donne des glands.
flûte|3|2,1|||Je joue de la flûte.
hôpital|3|1,1||🏥|Le docteur travaille à l'hôpital.
brûler|3|2,1|||Attention, le feu peut brûler.
prêter|3|2,1|||Je vais te prêter mon vélo.
théâtre|3|3,1|p|🎭|Nous allons au théâtre.
haïr|2|2,1|||Il ne faut haïr personne.
baptême|3|4,1|p||Le baptême du bébé est dimanche.
tantôt|3|4,1|i||Il fait tantôt chaud, tantôt froid.
vêtement|4|1,1|||Je range chaque vêtement dans l'armoire.
mêler|3|1,1|||Il ne faut pas se mêler des affaires des autres.
sûrement|4|1,1|i||Il va sûrement pleuvoir.
pêcher|4|1,1|||Papi aime pêcher dans la rivière.
bûcheron|4|1,1|||Le bûcheron coupe du bois.
empêcher|5|3,1|||La pluie ne va pas nous empêcher de jouer.
#ec
vert|1|1,1|h||Le sapin est vert.
verbe|1|1,1|||Le mot chanter est un verbe.
vers|1|1,1|hi||Je marche vers la plage.
mer|1|1,1|h|🌊|Je nage dans la mer.
rester|1|1,1|||Je veux rester avec toi.
servir|1|1,1|||Je vais servir le repas.
perdre|1|1,1|||Je ne veux pas perdre mon doudou.
reste|1|1,1|e||Il reste une part de tarte.
dernier|1|1,1|||C'est le dernier jour de la semaine.
lecture|1|1,1|||J'aime la lecture.
bec|1|1,1|||L'oiseau tient un ver dans son bec.
caramel|1|5,1|e||J'adore la crème au caramel.
ferme|1|1,1|||Il y a des vaches à la ferme.
pluriel|1|5,1|||Les chats est au pluriel.
sel|1|1,1|h|🧂|Je mets du sel dans la soupe.
miel|1|2,1||🍯|Les abeilles font le miel.
veste|1|1,1||🧥|Je mets ma veste.
fer|1|1,1|h||Le portail est en fer.
fier|1|2,1|||Je suis fier de mon dessin.
bel|1|1,1|h||Quel bel arbre dans le jardin !
sec|1|1,1|||Mon linge est sec.
merle|1|1,1||🐦|Le merle est un oiseau noir.
liberté|1|3,1|||L'oiseau retrouve sa liberté.
caverne|1|3,1|||L'ours dort dans une caverne.
superbe|1|3,1|||Ce feu d'artifice est superbe.
perdu|1|1,1|||J'ai perdu mon bonnet.
herbe|2|1,1|e|🌿|Le lapin mange de l'herbe.
perle|1|1,1|||Elle porte un collier de perle.
tel|1|1,1|||Je n'ai jamais vu un tel orage.
fermer|2|1,1|e||Il faut fermer la porte.
moderne|1|3,1|||Cette maison est moderne.
personne|2|1,1|||Il n'y a personne dans la cour.
avertir|1|2,1|||Je vais avertir la maîtresse.
hiver|2|3,1|p|❄️|En hiver, il neige.
perte|1|1,1|||La perte de mon doudou me rend triste.
verdure|1|1,1|||J'aime me promener dans la verdure.
vernir|1|1,1|||Papa va vernir la table.
sujet|2|3,1|||Quel est le sujet de la phrase ?
adjectif|2|3,1|||Le mot petit est un adjectif.
objet|2|3,1|||Quel est cet objet ?
travers|2|4,1|||Je passe à travers le bois.
fermier|2|1,1|||Le fermier nourrit ses poules.
secret|2|4,1||🤫|Je te confie un secret.
spectacle|2|2,1|||Nous allons voir un spectacle.
cher|2|2,1|h||Ce jouet est trop cher.
mortel|1|4,1|||Ce champignon est mortel, il ne faut pas le manger.
chef|2|2,1||🧑‍🍳|Le chef prépare un bon plat.
matériel|2|6,1|||Je prépare mon matériel de peinture.
verser|2|1,1|||Je vais verser le lait.
robinet|2|5,1||🚰|Je ferme le robinet.
filet|2|3,1|||Le ballon entre dans le filet.
terme|1|1,1|||Le voyage arrive à son terme.
violet|2|4,1|||Mon stylo est violet.
jet|2|1,1|h||Le jet d'eau monte très haut.
carnet|2|4,1|||J'écris dans mon carnet.
espoir|2|0,1|e||J'ai l'espoir de gagner.
muet|2|2,1|||Le film muet n'a pas de paroles.
espérer|2|0,1|||Il faut espérer qu'il fera beau demain.
appel|2|3,1|||La maîtresse fait l'appel chaque matin.
traverser|3|4,1|e||Je regarde avant de traverser.
chercher|3|2,1|||Je vais chercher mon ballon.
escalier|3|0,1|e||Je monte l'escalier.
perche|2|1,1|||Il saute avec une perche.
cruel|2|3,1|||L'ogre du conte est cruel.
naturel|2|5,1|||Le miel est un produit naturel.
observer|3|3,1|||J'aime observer les fourmis.
terminer|3|1,1|||Je dois terminer mon travail.
proverbe|2|4,1|||Papi connaît un proverbe.
jouet|3|3,1|||Je range chaque jouet.
mercredi|3|1,1|||Le mercredi, je fais du judo.
cabinet|2|5,1|||Le docteur reçoit dans son cabinet.
divers|2|3,1|||Le magasin vend des objets divers.
poulet|3|4,1||🍗|Je mange du poulet.
hier|3|2,1|pi||Hier, j'ai vu un arc-en-ciel.
sept|3|1,1|ph||J'ai sept billes.
escargot|3|0,1||🐌|L'escargot avance tout doucement.
serpent|3|1,1||🐍|Le serpent glisse dans l'herbe.
estrade|2|0,1|||La maîtresse monte sur l'estrade.
réel|2|2,1|||Ce dragon n'est pas réel.
bonnet|3|4,1|||Je mets mon bonnet.
éternel|2|2,1|||Un diamant est presque éternel.
clef|3|2,1|ph||J'ai perdu la clef de la maison.
serviable|2|1,1|||Mon voisin est serviable.
esclave|2|0,1|||Autrefois, un esclave n'était pas libre.
envers|3|3,1|||Ton pull est à l'envers.
percher|3|1,1|||L'oiseau va se percher sur la branche.
couverture|3|4,1|||Je me glisse sous la couverture.
télescope|2|3,1||🔭|Je regarde les étoiles avec un télescope.
sommet|3|4,1||🏔️|Nous arrivons au sommet de la montagne.
ouvert|3|3,1|||Le magasin est ouvert le dimanche.
respirer|3|1,1|||À la montagne, on peut respirer l'air pur.
découverte|3|6,1|||J'ai fait une belle découverte.
estomac|3|0,1|p||J'ai mal à l'estomac.
hôtel|3|3,1||🏨|Nous dormons à l'hôtel pendant les vacances.
ouverture|3|3,1|||L'ouverture du magasin est à neuf heures.
cabestan|3|3,1|e||Les marins tournent le cabestan.
esprit|3|0,1|||Il a l'esprit vif.
aspect|3|3,1|||Ce fruit a un drôle d'aspect.
complet|4|5,1|||Le bus est complet.
recherche|4|4,1|||Je fais une recherche sur les dinosaures.
projet|3|4,1|||Nous avons un projet de cabane.
univers|3|4,1||🌌|L'univers est immense.
orchestre|4|4,1|p|🎼|L'orchestre joue de la musique.
déterminant|4|3,1|||Le mot le est un déterminant.
eh|3|0,1|h||Eh bien, quelle surprise !
enfermer|4|3,1|||Il ne faut pas enfermer les oiseaux.
septembre|4|1,1|||L'école reprend en septembre.
renverser|4|4,1|||Attention à ne pas renverser ton verre.
respecter|4|1,1|||Il faut respecter les règles du jeu.
accepter|4|3,1|||Je suis content d'accepter ton invitation.
respect|4|1,1|||Je parle aux autres avec respect.
correspondre|5|4,1|||J'aime correspondre avec mon cousin.
directement|4|3,1|i||Je rentre directement à la maison.
gouvernement|5|4,1|||Le gouvernement dirige le pays.
#elle
mettre|1|1,3|h||Je vais mettre mon manteau.
lettre|1|1,3||✉️|J'écris une lettre à mamie.
terre|1|1,3|h|🌍|Je plante une graine dans la terre.
elles|2|0,3|h||Mes sœurs chantent, elles sont gaies.
verre|2|1,3|h|🥛|Je bois un verre d'eau.
pierre|2|2,3||🪨|Je ramasse une pierre.
lunette|2|3,3||👓|Il regarde dans la lunette.
pelle|2|1,3|||Je creuse avec ma pelle.
galette|2|3,3|||Je mange la galette des rois.
ennemi|2|0,3|||Le chat est l'ennemi de la souris.
miette|2|2,3|||Il reste une miette de pain.
derrière|3|1,3|i||Le chat se cache derrière le rideau.
belle|2|1,3|eh||Quelle belle fleur !
remettre|3|3,3|||Je dois remettre mes chaussures.
ruelle|2|2,3|||Le chat passe dans la ruelle.
échelle|3|3,3||🪜|Je monte sur l'échelle.
terrible|3|1,3|||J'ai entendu un bruit terrible.
devinette|3|5,3|||Je te pose une devinette.
promettre|3|4,3|||Tu dois promettre de revenir.
effort|3|0,3|||Encore un petit effort et tu y es !
violette|3|4,3|||La violette est une petite fleur.
admettre|3|3,3|||Je dois admettre que tu as raison.
chienne|3|3,3|e||La chienne garde ses chiots.
satellite|3|3,3||🛰️|Le satellite tourne autour de la Terre.
nouvelle|4|4,3|||J'ai une bonne nouvelle.
tellement|4|1,3|i||Je suis tellement content !
permettre|4|4,3|||Maman va me permettre de sortir.
chouette|4|4,3||🦉|La chouette vit la nuit.
toilette|4|4,3|||Le chat fait sa toilette.
trompette|4|5,3||🎺|Il joue de la trompette.
tonnerre|4|4,3|||J'entends le tonnerre.
effet|4|0,3|||Ce tour de magie fait de l'effet.
sonnette|4|4,3|||J'appuie sur la sonnette.
roulette|4|4,3|||Ma valise a une roulette cassée.
fourchette|4|6,3||🍴|Je mange avec une fourchette.
chapelle|4|4,3|||Il y a une chapelle sur la colline.
regretter|4|4,3|||Tu ne vas pas regretter ce voyage.
clochette|4|5,3|||Le chat a une clochette.
soumettre|4|4,3|||Je vais soumettre mon idée à la classe.
naturellement|5|5,3|i||Naturellement, je viens avec toi.
#ai
faire|1|1,2|h||Je vais faire un gâteau.
mais|1|1,2|hi||Je suis petit mais je cours vite.
aimer|1|0,2|||Tu vas aimer ce livre.
jamais|1|3,2|i||Je ne mens jamais.
air|1|0,2|h||Le ballon monte dans l'air.
lait|1|1,2|h|🥛|Le chat boit du lait.
aider|1|0,2|||Je vais aider mon frère.
aile|1|0,2|h||L'oiseau a une aile blanche.
peine|1|1,2|||Mon ami a de la peine.
semaine|1|3,2|||Il y a sept jours dans une semaine.
clair|1|2,2|h||Le ciel est clair ce matin.
laine|1|1,2|h|🧶|Mon pull est en laine.
reine|1|1,2|h|👸|La reine porte une couronne.
plaire|1|2,2|||Ce cadeau va te plaire.
baleine|1|3,2||🐋|La baleine nage dans l'océan.
balai|1|3,2||🧹|La sorcière vole sur un balai.
aide|1|0,2|||J'ai besoin de ton aide.
paire|1|1,2|h||J'ai une paire de bottes neuves.
rayure|1|1,2|||Mon pull a une rayure rouge.
taire|1|1,2|h||Il faut se taire pour écouter.
aigle|1|0,2||🦅|L'aigle vole très haut.
prairie|1|2,2|||Les vaches broutent dans la prairie.
faible|1|1,2|||La lumière de la lampe est faible.
mai|1|1,2|h||Le muguet fleurit en mai.
plaine|1|2,2|||Les chevaux galopent dans la plaine.
maître|2|1,2|h||Le chien suit son maître.
fait|2|1,2|||Il fait beau aujourd'hui.
frais|2|2,2|||Le matin, l'air est frais.
crayon|2|2,2||✏️|J'écris avec un crayon.
payer|2|1,2|||Je vais payer avec mes pièces.
vrai|2|2,2|||C'est vrai, je te le promets.
rayon|2|1,2|||Un rayon de soleil entre par la fenêtre.
épais|2|2,2|||Ce livre est très épais.
claire|1|2,2|h||L'eau de la rivière est claire.
graine|2|2,2||🌱|Je plante une graine.
palais|2|3,2|||Le roi habite dans un palais.
éclair|2|3,2||⚡|Un éclair traverse le ciel.
affaire|2|3,2|||Je range mes affaires, chaque affaire à sa place.
gai|2|1,2|||Ce pinson est gai.
laid|2|1,2|h||Le vilain petit canard n'est pas laid.
j'ai|1|2,2|h||Regarde, j'ai un nouveau vélo.
vraiment|3|2,2|ei||Ce gâteau est vraiment bon.
trait|2|2,2|h||Je trace un trait à la règle.
paix|2|1,2||🕊️|La colombe est le symbole de la paix.
seize|2|1,2|h||Ma cousine a seize ans.
chair|2|2,2|h||La chair de la pêche est sucrée.
capitaine|2|5,2|||Le capitaine dirige le bateau.
treize|2|2,2|||J'ai treize billes.
parfait|2|4,2|||Ton dessin est parfait.
connaître|3|4,2|||J'aimerais connaître ton prénom.
militaire|2|5,2|||Le militaire porte un uniforme.
pays|3|1,2|p||La France est un pays.
satisfaire|2|6,2|||Ce repas va satisfaire tout le monde.
naître|3|1,2|||Un poussin va naître.
haine|2|1,2|||L'amitié est plus forte que la haine.
paraître|3|3,2|||Le soleil va paraître.
secrétaire|2|6,2|||La secrétaire répond au téléphone.
vais|2|1,2|||Je vais à l'école.
éclairer|3|3,2|||La lampe sert à éclairer la chambre.
fontaine|3|4,2||⛲|Je bois à la fontaine.
chaîne|3|2,2|h||Mon vélo a une chaîne toute neuve.
traîner|3|2,2|||Il ne faut pas traîner en chemin.
grammaire|3|5,2|||Je fais un exercice de grammaire.
traiter|3|2,2|||Il faut traiter les animaux avec douceur.
disparaître|4|6,2|||Le magicien fait disparaître la pièce.
reconnaître|4|6,2|||Je peux reconnaître ta voix.
contraire|4|5,2|||Grand est le contraire de petit.
anniversaire|4|8,2||🎂|C'est mon anniversaire !
apparaître|4|5,2|||Une étoile vient d'apparaître.
aimant|3|0,2||🧲|L'aimant attire les trombones.
affaiblir|3|3,2|||Le rhume peut affaiblir le corps.
parfaitement|4|4,2|i||Tu as parfaitement raison.
souhaiter|4|4,2|||Je viens te souhaiter un bon anniversaire.
anglais|4|4,2|||J'apprends l'anglais à l'école.
entraîner|5|4,2|||Le coach va entraîner l'équipe.
#au
beau|1|1,3|eh||Il fait beau ce matin.
aux|1|0,2|h||Je donne du pain aux canards.
autre|1|0,2|||Je veux un autre biscuit.
eau|1|0,3|h|💧|Je bois de l'eau fraîche.
jaune|1|1,2|||Le citron est jaune.
gâteau|1|3,3||🎂|On mange un gâteau au chocolat.
pauvre|1|1,2|||Le pauvre chat a froid.
sauter|1|1,2|||J'aime sauter dans les flaques.
chapeau|1|4,3||🎩|Le magicien sort un lapin de son chapeau.
autour|1|0,2|i||Je cours autour de l'arbre.
nouveau|1|4,3|||J'ai un nouveau cartable.
tableau|1|4,3|||La maîtresse écrit au tableau.
cadeau|1|3,3||🎁|J'ouvre mon cadeau avec joie.
corbeau|1|4,3||🐦‍⬛|Le corbeau est noir.
auto|1|0,2||🚗|L'auto rouge est garée devant la maison.
peau|1|1,3|h||J'ai la peau douce.
seau|1|1,3|h|🪣|Je remplis mon seau de sable.
épaule|1|2,2|||L'oiseau se pose sur mon épaule.
beauté|1|1,3|e||Ce paysage est d'une grande beauté.
autobus|1|0,2||🚌|Je prends un autobus pour aller en ville.
drapeau|1|4,3||🚩|Le drapeau flotte au vent.
rideau|1|3,3||🪟|Ferme le rideau, il fait nuit.
faute|1|1,2|||J'ai corrigé ma faute.
marteau|1|4,3||🔨|Je plante un clou avec un marteau.
chaud|2|2,2|e||Le chocolat est chaud.
bureau|1|3,3||🗄️|Le livre est posé sur le bureau.
aube|1|0,2|||Le coq chante à l'aube.
haut|2|1,2|h||L'avion vole très haut.
fauve|1|1,2|||Le lion est un fauve.
château|2|4,3||🏰|Le roi habite dans un château.
radeau|1|3,3||🛟|Ils traversent la rivière sur un radeau.
bateau|2|3,3||⛵|Le bateau glisse sur la mer.
sauver|2|1,2|||Le pompier va sauver le chat.
beaucoup|3|1,3|epi||J'ai beaucoup de livres.
manteau|2|4,3||🧥|Je mets mon manteau.
taureau|2|1,2||🐂|Le taureau est très fort.
gauche|2|1,2|||J'écris de la main gauche.
couteau|2|4,3||🔪|Je coupe le pain avec un couteau.
moineau|2|4,3||🐦|Le moineau picore des miettes.
noyau|2|3,2|||La cerise a un noyau.
d'autres|2|2,2|||J'ai d'autres idées pour le jeu.
anneau|2|3,3|||Le pirate porte un anneau.
mauve|1|1,2|||Cette fleur est mauve.
crapaud|2|4,2||🐸|Le crapaud saute dans la mare.
sauf|2|1,2|i||Tout le monde est là, sauf Léo.
râteau|2|3,3|||Je ramasse les feuilles avec un râteau.
chameau|2|4,3||🐫|Le chameau traverse le désert.
défaut|2|3,2|||Ce jouet a un petit défaut.
aujourd'hui|3|0,2|pi||Aujourd'hui, il fait beau.
faux|3|1,2|||Ce n'est pas vrai, c'est faux.
mauvais|3|1,2|||Il fait mauvais temps.
au-delà|2|0,2|i||Le village est au-delà de la colline.
autant|3|0,2|i||J'ai autant de billes que toi.
automne|3|0,2|p|🍂|Les feuilles tombent en automne.
autorité|2|0,2|||Le capitaine parle avec autorité.
applaudir|3|4,2|||Le public va applaudir.
troupeau|3|5,3|||Le berger garde son troupeau.
beaux|2|1,3|h||Tes dessins sont très beaux.
eaux|2|0,3|h||Les eaux du lac sont calmes.
haute|2|1,2|||La tour est très haute.
tombeau|2|4,3|||Le tombeau du pharaon est dans la pyramide.
astronaute|3|6,2||🧑‍🚀|L'astronaute flotte dans la station spatiale.
chauffer|4|2,2|e||Je fais chauffer la soupe.
réchauffer|4|4,2|e||Je vais me réchauffer près du feu.
autrefois|4|0,2|i||Autrefois, il n'y avait pas de voiture.
restaurant|4|4,2|||Nous mangeons au restaurant.
là-haut|4|4,2|i||Regarde là-haut, un avion !
auprès|4|0,2|i||Le chat dort auprès du feu.
sauterelle|4|1,2||🦗|La sauterelle saute dans l'herbe.
autrement|4|0,2|i||Essaie de faire autrement.
paupière|4|1,2|||Je ferme une paupière pour faire un clin d'œil.
chaufferie|4|2,2|e||La chaufferie chauffe toute l'école.
fauvette|4|1,2||🐦|La fauvette chante dans le buisson.
chaudement|4|2,2|i||Je m'habille chaudement.
#h
homme|1|0,1|||Un homme promène son chien.
huit|1|0,1|||J'ai huit ans.
huile|1|0,1|||Je mets de l'huile dans la salade.
humide|1|0,1|||Après la pluie, l'herbe est humide.
dehors|2|2,1|ei||Je joue dehors.
habit|2|0,1|||Le clown porte un habit rouge.
habitude|2|0,1|||J'ai l'habitude de lire le soir.
hors|2|0,1|hi||Le poisson saute hors de l'eau.
hélas|2|0,1|||Hélas, il pleut encore.
bonhomme|3|3,1||⛄|Je fais un bonhomme de neige.
thé|3|0,2|ph|🍵|Mamie boit du thé.
rhume|3|1,1|p|🤧|J'ai un gros rhume.
ah|2|1,1|h||Ah, te voilà enfin !
oh|2|1,1|h||Oh, la belle étoile filante !
chorale|3|1,1|p||Je chante dans la chorale.
écho|3|2,1|p||La montagne renvoie l'écho.
hippopotame|4|0,1||🦛|L'hippopotame se baigne.
#in
lapin|1|3,2|e|🐰|Le lapin saute dans le pré.
demain|1|3,3|ei||Demain, je vais au zoo.
jardin|1|4,2||🌷|Les fleurs poussent dans le jardin.
fin|1|1,2|h||C'est la fin de l'histoire.
matin|1|3,2||🌅|Le matin, je prends mon petit-déjeuner.
main|1|1,3||✋|Je lève la main pour parler.
lundi|1|1,2|e||Le lundi, je vais à l'école.
train|1|2,3||🚆|Le train roule vite sur les rails.
pain|1|1,3|h|🍞|Le boulanger fait du bon pain.
plein|1|2,3|||Mon verre est plein d'eau.
enfin|1|3,2|i||Enfin, tu es là !
sapin|1|3,2||🎄|Nous décorons le sapin de Noël.
bain|1|1,3||🛁|Le soir, je prends un bain.
copain|1|3,3|||Mon copain joue avec moi.
féminin|1|5,2|||Le mot table est un nom féminin.
malin|1|3,2|||Le renard est malin.
grain|1|2,3|||Je sème un grain de blé.
nain|1|1,3|||Le nain a un bonnet rouge.
brun|1|2,2|||Mon chien est brun.
brin|1|2,2|||Je cueille un brin d'herbe.
frein|1|2,3|||Je serre le frein de mon vélo.
juin|1|2,2|||L'été commence en juin.
vin|1|1,2|h||Le vin est fait avec du raisin.
afin de|1|2,2|i||Je me couche tôt afin de bien dormir.
gamin|1|3,2|||Un gamin joue au ballon.
lutin|1|3,2||🧝|Un petit lutin se cache dans la forêt.
crainte|1|2,3|||Il avance sans crainte dans le noir.
simple|2|1,2|e||Ce jeu est très simple.
baladin|1|5,2|e||Le baladin jongle sur la place.
baratin|1|5,2|e||Le marchand fait son baratin.
satin|1|3,2|||Sa robe est en satin.
chacun|2|4,2|||Chacun son tour !
chemin|2|4,2|||Ce chemin mène à la forêt.
ainsi|2|0,3|i||Fais ainsi, c'est plus facile.
soudain|2|4,3|i||Soudain, un lapin sort du chapeau.
peinture|2|1,3||🎨|Je fais de la peinture avec mes doigts.
faim|2|1,3|h||J'ai très faim.
grimper|2|2,2|||Le chat aime grimper aux arbres.
peindre|2|1,3|||Je vais peindre un arc-en-ciel.
moulin|2|4,2|||Le moulin tourne avec le vent.
masculin|2|6,2|||Le mot livre est un nom masculin.
aucun|2|3,2|||Je n'ai aucun doute.
inviter|2|0,2|||Je vais inviter mes amis.
infinitif|2|0,2|||Le verbe chanter est à l'infinitif.
insecte|2|0,2||🐞|La fourmi est un insecte.
timbre|2|1,2|||Je colle un timbre sur la lettre.
patin|2|3,2|||J'ai perdu un patin à roulettes.
l'un|1|2,2|||L'un des deux chats est tout noir.
commun|2|4,2|||Nous avons un ami commun.
maintenir|2|1,3|||Il faut maintenir la porte ouverte.
humain|2|3,3|||Le corps humain a plus de deux cents os.
maintenant|3|1,3|i||Maintenant, on range.
saint|2|1,3|h||Demain, on fête un saint.
inconnu|2|0,2|||Un chien inconnu entre dans le jardin.
vaincre|2|1,3|||Le chevalier veut vaincre sa peur.
lendemain|3|6,3|||Le lendemain, il faisait beau.
singulier|3|1,2|||Le chat est au singulier.
intrus|3|0,2|||Cherche l'intrus dans la liste.
éteindre|3|2,3|||Il faut éteindre la lumière.
prochain|3|5,3|||Le prochain train arrive bientôt.
parfum|3|4,2|p|🌸|Cette fleur a un bon parfum.
terrain|3|4,3|||Les enfants jouent sur le terrain de foot.
importer|3|0,2|||Ce magasin veut importer des fruits exotiques.
plaindre|3|2,3|||Tu n'as pas à te plaindre.
craindre|3|2,3|||Tu n'as rien à craindre.
inscrire|3|0,2|||Je vais m'inscrire au judo.
inventer|4|0,2|||J'aime inventer des histoires.
intervenir|3|0,2|||Le pompier doit intervenir vite.
installer|4|0,2|||Je vais installer ma tente.
instrument|4|0,2||🎻|Le violon est un instrument.
instant|4|0,2|||Attends un instant.
sein|3|1,3|h||Je me sens bien au sein de mon équipe.
important|4|0,2|||C'est un jour important.
simplement|4|1,2|i||Dis simplement ce que tu penses.
industrie|3|0,2|||Cette usine est une grande industrie.
atteindre|4|3,3|||Je veux atteindre le sommet.
vingt|4|1,2|ph||J'ai vingt crayons.
pingouin|4|1,2||🐧|Le pingouin glisse sur la glace.
printemps|5|2,2|p|🌸|Les fleurs poussent au printemps.
intérêt|4|0,2|||Je lis ce livre avec intérêt.
inspirer|4|0,2|||Il faut inspirer par le nez.
interrompre|5|0,2|||Il ne faut pas interrompre la maîtresse.
instinct|5|0,2|||Le chat chasse par instinct.
#eu
deux|1|1,2|||J'ai deux mains.
peu|1|1,2|hi||Je veux un peu de lait.
jeudi|1|1,2|e||Le jeudi, je vais à la piscine.
vieux|1|2,2|||Ce château est très vieux.
œuf|1|0,2||🥚|La poule a pondu un œuf.
seul|1|1,2|||Je sais m'habiller tout seul.
bleu|1|2,2|||Le ciel est bleu.
jeu|1|1,2||🎲|Ce jeu est amusant.
feu|1|1,2||🔥|Le feu brûle dans la cheminée.
mieux|1|2,2|i||Je vais mieux aujourd'hui.
milieu|1|4,2|||Je suis au milieu de la cour.
jeune|1|1,2|||Ce jeune chien veut jouer.
neuf|1|1,2|||Mon vélo est tout neuf.
lieu|1|2,2|||Le parc est un lieu calme.
bœuf|1|1,2||🐂|Le bœuf tire la charrette.
dieu|1|2,2|||Dans ce conte, Zeus est un dieu grec.
fleuve|1|2,2|||Le bateau descend le fleuve.
meuble|1|1,2|||L'armoire est un meuble.
peuple|1|1,2|||Le roi salue son peuple.
épreuve|1|3,2|||J'ai réussi la première épreuve.
aveugle|1|2,2|||Le chien guide l'homme aveugle.
œuvre|1|0,2|||Ce tableau est une œuvre d'art.
preuve|1|2,2|||Voici la preuve que j'ai raison.
cheveu|2|4,2||💇|J'ai un cheveu sur mon pull.
eux|2|0,2|||Je joue avec eux.
curieux|2|4,2|||Le chaton est curieux.
creux|2|2,2|||L'écureuil dort dans un arbre creux.
furieux|2|4,2|||Le dragon est furieux.
sérieux|2|4,2|||Sois sérieux une minute.
pleuvoir|3|2,2|||Il va pleuvoir ce soir.
déjeuner|3|3,2|||Le déjeuner est prêt.
nœud|3|1,2||🎀|Je fais un nœud à mes lacets.
joyeux|3|3,2|||Joyeux anniversaire !
affreux|3|4,2|||Ce masque est affreux.
peut|2|1,2|h||Mon chien peut sauter très haut.
veut|2|1,2|||Ma sœur veut un ballon.
monsieur|4|5,2|p|👨|Bonjour monsieur !
nerveux|3|4,2|||Le cheval est nerveux avant la course.
peut-être|4|1,2|i||Il va peut-être neiger.
seulement|4|1,2|i||J'ai seulement une bille.
nombreux|4|5,2|||Les oiseaux sont nombreux, un groupe nombreux.
douloureux|4|7,2|||Mon genou est douloureux.
#eur
leur|1|1,3|h||Je leur donne un bonbon.
peur|1|1,3|||Je n'ai pas peur du noir.
fleur|1|2,3||🌸|Je cueille une fleur pour maman.
heure|1|1,3||🕐|Quelle heure est-il ?
leurs|1|1,3|h||Ils rangent leurs jouets.
couleur|1|4,3||🎨|Le rouge est ma couleur préférée.
sœur|1|1,3||👧|Ma sœur joue avec moi.
cœur|1|1,3||❤️|Je dessine un cœur.
voleur|1|3,3|||Le voleur s'est enfui.
docteur|1|4,3||🩺|Le docteur soigne les malades.
moteur|1|3,3|||Le moteur de la voiture ronronne.
facteur|1|4,3||📬|Le facteur apporte le courrier.
odeur|1|2,3|||J'aime l'odeur du pain chaud.
vapeur|1|3,3|||La vapeur sort de la casserole.
lueur|1|2,3|||Je vois une lueur au loin.
pleurer|2|2,3|||Le bébé va pleurer.
valeur|1|3,3|||Ce trésor a une grande valeur.
sueur|1|2,3|||Après la course, j'ai de la sueur sur le front.
aspirateur|2|7,3|e||Je passe l'aspirateur.
coureur|2|4,3|e||Le coureur franchit la ligne.
porteur|1|4,3|||Le porteur prend ma valise.
joueur|2|3,3|||Chaque joueur lance le dé.
beurre|2|1,4||🧈|Je mets du beurre sur mon pain.
bonheur|2|4,3|||Quel bonheur de te voir !
heureux|3|1,3|e||Je suis heureux de te voir.
humeur|2|3,3|||Je suis de bonne humeur.
amateur|1|4,3|||Papi est un amateur de pêche.
ardeur|1|3,3|||Il travaille avec ardeur.
faveur|1|3,3|||Peux-tu me faire une faveur ?
labeur|1|3,3|||Après un long labeur, le fermier se repose.
mineur|1|3,3|||Le mineur creuse sous la terre.
chaleur|2|4,3|||Quelle chaleur en été !
malheur|2|4,3|||Par malheur, il a commencé à pleuvoir.
menteur|2|4,3|||Pinocchio est un menteur.
ordinateur|2|7,3||💻|Papa écrit sur l'ordinateur.
vendeur|2|4,3|||Le vendeur me montre un jouet.
auteur|2|3,3|h||L'auteur écrit un nouveau livre.
aviateur|2|5,3|||L'aviateur pilote son avion.
intérieur|3|6,3|e||Il fait chaud à l'intérieur.
douleur|2|4,3|||J'ai une douleur au pied.
supérieur|2|6,3|||Neuf est supérieur à sept.
migrateur|2|6,3|||L'hirondelle est un oiseau migrateur.
erreur|3|3,3|||J'ai corrigé mon erreur.
directeur|3|6,3|||Le directeur de l'école nous dit bonjour.
spectateur|3|7,3|||Chaque spectateur applaudit.
procureur|2|6,3|||Le procureur parle au tribunal.
hauteur|3|4,3|h||Quelle est la hauteur de cette tour ?
honneur|3|4,3|||C'est un honneur de vous recevoir.
serviteur|3|6,3|||Le serviteur ouvre la porte du château.
malheureux|4|4,3|e||Le chien est malheureux sans son maître.
demeurer|3|3,3|||Le roi veut demeurer dans son château.
terreur|3|4,3|||Le dragon du conte sème la terreur.
protecteur|3|7,3|||Le chien est le protecteur de la maison.
chanteur|4|5,3|e|🎤|Le chanteur a une belle voix.
grandeur|3|5,3|||Je dessine un chat en vraie grandeur.
profondeur|3|7,3|||Quelle est la profondeur de ce lac ?
pêcheur|4|4,3||🎣|Le pêcheur attrape un poisson.
laboureur|3|6,3|||Le laboureur travaille dans son champ.
inspecteur|4|7,3|||L'inspecteur cherche des indices.
instituteur|4|8,3|||L'instituteur écrit au tableau.
blancheur|4|6,3|||La neige est d'une grande blancheur.
fleurette|4|2,3|||Une fleurette pousse dans le pré.
#qu
chaque|1|3,2|||Je me brosse les dents chaque soir.
quel|1|0,2|h||Quel beau dessin !
quoi|1|0,2|||À quoi penses-tu ?
quatre|1|0,2|||Le chien a quatre pattes.
queue|1|0,2|||Le chien remue la queue.
coq|1|2,1||🐓|Le coq chante le matin.
masque|1|3,2||🎭|Je porte un masque de tigre.
équipe|1|1,2|||Mon équipe a gagné le match.
puisque|1|4,2|i||Je rentre puisque la pluie tombe.
disque|1|3,2|||J'écoute un disque de musique.
flaque|1|3,2|||Je saute dans une flaque d'eau.
marque|1|3,2|||Il y a une marque sur le mur.
barque|1|3,2|||Nous pêchons dans une barque.
quand|2|0,2|hi||Quand il pleut, je prends mon parapluie.
époque|1|3,2|||À l'époque des dinosaures, il n'y avait pas d'humains.
qualité|1|0,2|||La patience est une belle qualité.
quelle|2|0,2|h||Quelle heure est-il ?
liquide|1|2,2|||L'eau est un liquide.
jusque|1|3,2|i||Je cours jusque chez toi.
brique|1|3,2||🧱|Le mur est en brique.
plaque|1|3,2|||Il y a une plaque de glace sur la route.
unique|1|3,2|||Chaque flocon de neige est unique.
pourquoi|3|4,2|ei||Pourquoi le ciel est-il bleu ?
lorsque|2|4,2|i||Je souris lorsque je te vois.
lequel|2|2,2|||Il y a deux gâteaux : lequel veux-tu ?
brusque|1|4,2|||Il fait un geste brusque.
presque|2|4,2|i||J'ai presque fini.
piquer|2|2,2|||L'abeille peut piquer.
risque|1|3,2|||Il y a un risque de pluie.
moquer|2|2,2|||Il ne faut pas se moquer.
croquer|2|3,2|||J'aime croquer une pomme.
requin|2|2,2||🦈|Le requin nage vite.
quinze|2|0,2|||Mon cousin a quinze ans.
marquer|2|3,2|||Je vais marquer un but.
quart|2|0,2|h||Il est midi et quart.
remarque|2|5,2|||La maîtresse fait une remarque.
risquer|2|3,2|||Tu vas risquer de tomber.
pratique|2|5,2|||Ce sac est très pratique.
quatorze|2|0,2|||Il y a quatorze élèves.
question|3|0,2||❓|Je pose une question.
banque|2|3,2|||Maman va à la banque.
est-ce que|3|7,2|i||Est-ce que tu viens jouer ?
quelques|3|0,2|h||J'ai quelques billes.
quelque|3|0,2|h||J'ai vu quelque chose bouger.
fabriquer|3|5,2|||Je vais fabriquer une cabane.
manquer|3|3,2|||Tu vas me manquer.
quitter|3|0,2|||Je dois quitter la maison tôt.
paquet|3|2,2|||J'ouvre un paquet de biscuits.
remarquer|3|5,2|||Tu vas remarquer la différence.
politique|2|6,2|||Le maire fait de la politique.
coquelicot|3|2,2||🌺|Le coquelicot est rouge.
pique-nique|3|2,2|||Nous faisons un pique-nique au parc.
fabrique|2|5,2|||Cette fabrique produit des jouets.
quartier|3|0,2|||J'habite dans un quartier calme.
boutique|3|5,2|||J'achète un jouet dans une boutique.
domestique|3|7,2|||Le chat est un animal domestique.
pratiquer|3|5,2|||J'aime pratiquer le judo.
quarante|3|0,2|||Papa a quarante ans.
bouquet|4|3,2||💐|J'offre un bouquet de fleurs.
indiquer|4|4,2|||Peux-tu m'indiquer le chemin ?
quelqu'un|4|0,2|||Quelqu'un frappe à la porte.
inquiétude|3|2,2|||Maman attend avec inquiétude.
laquelle|4|2,2|||Voici deux pommes : laquelle veux-tu ?
tranquille|4|4,2|p||Le lac est tranquille.
inquiet|4|2,2|||Le chien est inquiet pendant l'orage.
compliqué|4|6,2|e||Ce puzzle est compliqué.
électrique|4|7,2|||J'ai un train électrique.
tandis que|4|7,2|i||Je lis tandis que tu dessines.
auquel|3|2,2|||Voici le jeu auquel je joue le plus.
quant à|4|0,2|i||Quant à moi, je préfère le vélo.
brusquement|4|4,2|i||Le vent se lève brusquement.
attaquer|4|4,2|||Le chat va attaquer la pelote de laine.
inquiéter|4|2,2|||Il ne faut pas t'inquiéter.
aquarium|4|1,2|p|🐠|Le poisson rouge est dans l'aquarium.
pastèque|4|5,2|e|🍉|Je mange une tranche de pastèque.
barquette|4|3,2|||J'achète une barquette de fraises.
perroquet|5|5,2||🦜|Le perroquet répète ce qu'on dit.
tranquillement|5|4,2|i||Le chat dort tranquillement.
bibliothèque|5|9,2||📚|J'emprunte un livre à la bibliothèque.
#c
ciel|1|0,1|e|🌤️|Le ciel est plein d'étoiles.
glace|1|3,1|e|🍦|Je mange une glace à la fraise.
facile|1|2,1|e||Cet exercice est facile.
place|1|3,1|||Je garde une place pour toi.
cela|1|0,1|||Cela me fait plaisir.
voici|1|3,1|i||Voici mon nouveau vélo.
ici|1|1,1|i||Viens ici !
décider|1|2,1|||Tu dois décider tout seul.
celui|1|0,1|||Je prends celui qui est rouge.
piscine|1|2,2||🏊|On nage à la piscine.
cinéma|1|0,1||🎬|Ce soir, nous allons voir un film au cinéma.
force|1|3,1|||Le lion a beaucoup de force.
garçon|2|3,1|e|👦|Le garçon court dans le parc.
police|1|4,1||🚓|La police règle la circulation.
racine|1|2,1|||L'arbre a une grosse racine.
surface|1|5,1|||Le poisson monte à la surface.
ci|1|0,1|hi||Je préfère ce livre-ci.
cette|2|0,1|h||Cette pomme est rouge.
ces|2|0,1|h||J'aime ces bonbons.
ça|2|0,1|h||J'adore ça !
cigale|1|0,1||🦗|La cigale chante l'été.
cinq|2|0,1|h||J'ai cinq doigts.
cet|2|0,1|h||Cet arbre est très vieux.
sorcier|2|3,1||🧙|Le sorcier prépare une potion.
vacances|2|5,1|||Vivement les vacances !
morceau|2|3,1|||Je veux un morceau de gâteau.
cirque|2|0,1||🎪|Nous allons au cirque.
prince|2|4,1||🤴|Le prince monte un cheval blanc.
placer|2|3,1|||Il faut placer les pions.
merci|2|3,1|||Merci pour ce cadeau !
citron|2|0,1||🍋|Le citron est jaune et acide.
silence|2|5,1|||Le silence règne dans la classe.
grâce|2|3,1|i||J'ai réussi grâce à toi.
médecin|2|4,1|||Le médecin soigne les malades.
celui-ci|2|0,1|||Je préfère celui-ci.
pouce|2|3,1||👍|Je lève le pouce.
service|2|5,1|||Peux-tu me rendre un service ?
face|2|2,1|||La boulangerie est en face de l'école.
trace|2|3,1|||Le renard laisse une trace dans la neige.
justice|1|5,1|||Le juge rend la justice.
social|1|2,1|||L'abeille est un insecte social.
ceci|2|0,1|||Prends ceci, c'est pour toi.
source|2|4,1|||L'eau de la source est très fraîche.
espace|2|4,1||🚀|La fusée voyage dans l'espace.
mince|2|3,1|||Cette feuille de papier est très mince.
avancer|3|4,1|e||La file commence à avancer.
avance|2|4,1|||Nous sommes arrivés en avance.
précis|2|3,1|||Donne-moi l'endroit précis du trésor.
commencer|3|6,1|||Le film va commencer.
société|2|2,1||🎲|Nous jouons à un jeu de société.
forcer|2|3,1|||Il ne faut pas forcer la serrure.
absence|2|5,1|||La maîtresse note chaque absence.
céder|2|0,1|||Je vais céder ma place à la vieille dame.
parce que|3|3,1|i||Je ris parce que c'est drôle.
certain|3|0,1|||Je suis certain de ma réponse.
menacer|2|4,1|||Les nuages noirs semblent menacer le pique-nique.
ceux|3|0,1|||Ces gants sont ceux de mon frère.
façon|3|2,1|||J'aime ta façon de dessiner.
recevoir|3|2,1|||Je vais recevoir une lettre.
lancer|3|3,1|||Je vais lancer le ballon.
celle|3|0,1|h||Cette robe est celle de ma sœur.
difficile|3|5,1|||Ce calcul est difficile.
ceinture|3|0,1|||J'attache ma ceinture.
chance|3|4,1||🍀|J'ai de la chance !
pièce|3|3,1||🪙|J'ai trouvé une pièce par terre.
recette|3|2,1|||Je lis la recette du gâteau.
leçon|3|2,1|||J'apprends ma leçon.
scène|3|0,2|||Les acteurs montent sur la scène.
pinceau|3|3,1||🖌️|Je peins avec un pinceau.
ficelle|3|2,1|||J'attache le paquet avec une ficelle.
déplacer|3|5,1|||Il faut déplacer la table.
race|2|2,1|||Le caniche est une race de chien.
précipiter|3|3,1|||Il ne faut pas se précipiter.
rhinocéros|3|5,1||🦏|Le rhinocéros a une corne.
cent|3|0,1|h|💯|Je sais compter jusqu'à cent.
tracer|3|3,1|||Je vais tracer un trait à la règle.
centre|3|0,1|||La fontaine est au centre de la place.
cercle|3|0,1||⭕|Les enfants forment un cercle.
glaçon|3|3,1||🧊|Le glaçon fond dans mon verre.
distance|3|6,1|||Quelle distance sépare la Terre de la Lune ?
enfance|3|5,1|||Mamie me raconte son enfance.
douceur|3|3,1|||Maman me parle avec douceur.
certes|3|0,1|i||C'est difficile, certes, mais tu peux réussir.
remplacer|4|6,1|||Je vais remplacer la pile.
prononcer|4|6,1|||Ce mot est dur à prononcer.
descendre|4|2,2|||Je vais descendre l'escalier.
doucement|4|3,1|i||Je caresse le chat doucement.
science|3|0,2|||La science explique le monde.
apercevoir|4|4,1|||Je peux apercevoir la mer.
cerveau|3|0,1||🧠|Le cerveau commande tout le corps.
principe|3|4,1|||En principe, le train arrive à midi.
décembre|4|2,1|||Noël est en décembre.
précéder|3|3,1|||L'éclair semble précéder le tonnerre.
délicieux|4|4,1|||Ce gâteau est délicieux.
violence|3|6,1|||La violence ne règle aucun problème.
remercier|4|5,1|||Je veux te remercier.
balancer|4|5,1|||J'aime me balancer.
annoncer|4|5,1|||J'ai une bonne nouvelle à annoncer.
enfoncer|4|5,1|||Il faut enfoncer le clou avec un marteau.
espèce|4|4,1|||Le panda est une espèce protégée.
cependant|4|0,1|i||Il pleut, cependant nous sortons.
silencieux|4|5,1|||Le chat est silencieux quand il chasse.
balançoire|4|5,1|||Je fais de la balançoire.
cinquante|4|0,1|||Mamie a cinquante ans.
effacer|4|4,1|||Je vais effacer le tableau.
confiance|4|7,1|||J'ai confiance en toi.
importance|4|8,1|||Ce détail a de l'importance.
précieux|4|3,1||💎|Le diamant est très précieux.
apparence|4|7,1|||En apparence, tout est calme.
cerf-volant|5|0,1||🪁|Mon cerf-volant monte dans le ciel.
français|5|4,1|||Je parle français.
renoncer|4|5,1|||Il ne faut pas renoncer trop vite.
recommencer|5|8,1|||Je vais recommencer mon dessin.
officier|4|4,1|||Un officier commande les marins du navire.
souffrance|4|8,1|||Le docteur soulage la souffrance des malades.
certainement|5|0,1|i||Il va certainement neiger ce soir.
commencement|5|6,1|||Au commencement du film, tout est calme.
circonstance|5|0,1|||Il sourit en toute circonstance.
conscience|5|3,2|||J'ai pris conscience de mon erreur.
#z
poser|1|2,1|e||Tu peux poser ton sac ici.
rose|1|2,1|e|🌹|La rose sent bon.
cuisine|1|3,1|e||Papa prépare le repas dans la cuisine.
chose|1|3,1|||J'ai une chose à te dire.
case|1|2,1|e||J'avance mon pion d'une case.
maison|2|3,1|e|🏠|Ma maison a un toit rouge.
oiseau|2|2,1|e|🐦|L'oiseau chante dans l'arbre.
valise|1|4,1||🧳|Je prépare ma valise.
poésie|1|3,1|||J'apprends une poésie.
vase|1|2,1|||Je mets les fleurs dans un vase.
fusée|1|2,1||🚀|La fusée décolle vers la Lune.
visite|1|2,1|||Mamie vient nous rendre visite.
trésor|1|3,1||💰|Le pirate cache son trésor.
église|1|4,1||⛪|La cloche de l'église sonne.
mesure|1|2,1|||Je mesure la table avec une règle.
rosée|1|2,1|||Le matin, l'herbe est pleine de rosée.
usine|1|1,1||🏭|Cette usine fabrique des voitures.
brise|1|3,1|||Une brise légère souffle.
crise|1|3,1|e||Le bébé fait une crise de larmes.
choisir|2|4,1|||Tu peux choisir un livre.
bise|1|2,1|||Je fais une bise à mamie.
musique|2|2,1||🎵|J'écoute de la musique.
amuser|2|3,1|||Je vais m'amuser au parc.
prison|2|3,1|e||Dans le conte, le voleur va en prison.
chemise|2|5,1||👔|Papa repasse sa chemise.
fraise|2|4,1||🍓|La fraise est rouge et sucrée.
magasin|2|4,1|||J'achète du pain au magasin.
visible|1|2,1|||La lune est visible ce soir.
plaisir|2|4,1|||Quel plaisir de te voir !
museau|2|2,1|||Le chien a le museau humide.
cause|2|3,1|||Je suis en retard à cause de la pluie.
rusé|2|2,1|e||Le renard est rusé.
pelouse|2|5,1|||Je joue sur la pelouse.
remise|1|4,1|||Le vélo est rangé dans la remise.
cerise|2|4,1||🍒|La cerise est rouge et sucrée.
reposer|2|4,1|||Je vais me reposer un peu.
visiter|2|2,1|||Je veux visiter le château.
reprise|1|5,1|||La reprise de l'école est lundi.
saisir|2|3,1|||Il faut saisir la corde à deux mains.
écluse|1|4,1|||Le bateau passe par une écluse.
écraser|2|4,1|||Attention à ne pas écraser les fleurs.
peser|2|2,1|||Je vais peser la farine.
refuser|2|4,1|||Je dois refuser ce bonbon avant le repas.
voisin|3|3,1|e||Mon voisin est gentil.
déposer|2|4,1|||Je vais déposer la lettre à la poste.
briser|2|3,1|||Le ballon peut briser la vitre.
désirer|2|2,1|||Que peux-tu désirer pour ton anniversaire ?
curiosité|2|5,1|||La curiosité aide à apprendre.
ardoise|2|5,1|||J'écris sur mon ardoise.
user|2|1,1|||Marcher beaucoup va user mes chaussures.
voisine|2|3,1|e||Ma voisine a un chat.
télévision|3|6,1||📺|Je regarde la télévision.
utiliser|3|5,1|||Je sais utiliser les ciseaux.
présent|3|3,1|||Tout le monde est présent.
surprise|3|6,1||🎁|J'ai une surprise pour toi !
chaise|3|4,1||🪑|Je m'assois sur la chaise.
désir|2|2,1|||Mon plus grand désir est de voir la mer.
cousin|3|3,1||🧒|Mon cousin vient jouer.
vision|2|2,1|||L'aigle a une vision très précise.
amusant|3|3,1|||Ce jeu est amusant.
révision|3|4,1|||Je fais une révision avant la dictée.
proposer|3|5,1|||Je vais te proposer un jeu.
désert|3|2,1||🏜️|Il fait chaud dans le désert.
raison|3|3,1|||Tu as raison.
nuisible|2|3,1|||Le bruit est nuisible pour les oreilles.
misérable|2|2,1|||La cabane a un air misérable.
oser|3|1,1|||Il faut oser demander.
cuisinier|3|3,1|||Le cuisinier prépare le repas.
creuser|3|4,1|||Le chien aime creuser des trous.
saison|3|3,1|||L'été est ma saison préférée.
blouse|2|4,1|||Le docteur porte une blouse blanche.
fusil|3|2,1|p||Le chasseur porte son fusil sur l'épaule.
raisin|3|3,1||🍇|Je mange du raisin.
miser|2|2,1|||Il faut miser sur le travail d'équipe.
hasard|3|2,1|||J'ai trouvé cette pièce par hasard.
hésiter|3|2,1|||Il ne faut pas hésiter à demander de l'aide.
paysan|3|3,1|||Le paysan cultive son champ.
invisible|3|4,1|||Le fantôme est invisible.
dinosaure|3|4,1||🦕|Le dinosaure est très grand.
désagréable|3|2,1|||Ce bruit est désagréable.
résultat|3|2,1|||Voici le résultat du calcul.
croiser|3|4,1|||Je viens de croiser mon voisin.
visiteur|3|2,1|||Un visiteur arrive au musée.
résister|3|2,1|||Je ne peux pas résister au chocolat.
disposer|3|5,1|||Je vais disposer les assiettes sur la table.
résoudre|3|2,1|||J'aime résoudre des énigmes.
plusieurs|4|3,1|||J'ai plusieurs amis.
causer|3|3,1|||L'orage peut causer des dégâts.
imposer|3|4,1|||L'arbitre doit imposer les règles.
présenter|4|3,1|||Je vais te présenter mon ami.
troisième|4|4,1|||Je suis le troisième de la file.
représenter|4|5,1|||Ce dessin va représenter ma famille.
composer|4|5,1|||Je vais composer une chanson.
accuser|3|4,1|||Il ne faut pas accuser sans preuve.
division|3|4,1|||La division est une opération.
désormais|4|2,1|i||Désormais, je range ma chambre tout seul.
framboise|4|7,1||🍓|Je cueille une framboise.
président|4|3,1|||Le président dirige la réunion.
occasion|4|4,1|||C'est l'occasion de faire la fête.
réserver|4|2,1|||Nous allons réserver une table au restaurant.
présence|4|3,1|||Ta présence me fait plaisir.
désespoir|4|2,1|||Le pirate cherche son trésor avec désespoir.
supposer|4|5,1|||Je peux supposer qu'il va pleuvoir.
heureusement|5|6,1|i||Heureusement, j'ai mon parapluie.
résistance|4|2,1|||Ce pont a une grande résistance.
ciseaux|4|2,1||✂️|Je découpe avec des ciseaux.
mademoiselle|5|7,1|||Bonjour mademoiselle !
#ss
aussi|1|2,2|ei||Moi aussi, je veux jouer.
passer|1|2,2|eh||Je vais passer te voir.
classe|1|3,2|||Je suis dans la classe de CE1.
passé|1|2,2|h||Hier, c'est le passé.
tasse|1|2,2||☕|Je bois dans une tasse.
brosse|1|3,2||🪥|Je prends ma brosse à dents.
poisson|2|3,2||🐟|Le poisson nage dans l'eau.
dessin|2|2,2|||J'ai fait un beau dessin.
asseoir|2|1,2|p||Tu peux t'asseoir ici.
laisser|2|3,2|||Je vais laisser la porte ouverte.
pousser|2|3,2|||Il faut pousser la porte.
casser|2|2,2|||Attention à ne pas casser le verre.
glisser|2|3,2|||J'aime glisser sur le toboggan.
possible|2|2,2|||Tout est possible !
classer|2|3,2|||Je vais classer mes images.
vitesse|2|4,2|||La fusée file à toute vitesse.
caisse|2|3,2|||Je range mes jouets dans une caisse.
réussir|2|3,2|||Je vais réussir ce puzzle.
mousse|2|3,2|||Mon bain est plein de mousse.
casserole|2|2,2|||L'eau bout dans la casserole.
dessus|2|2,2|i||Pose le livre dessus.
chasse|2|3,2|||Nous faisons une chasse au trésor.
tissu|2|2,2|||Ce tissu est très doux.
buisson|2|3,2|||Le lapin se cache dans le buisson.
adresse|2|4,2|||J'écris mon adresse sur l'enveloppe.
trousse|2|4,2|||Je range mes crayons dans ma trousse.
assurer|2|1,2|||Je peux t'assurer que c'est vrai.
bassin|2|2,2|||Les poissons nagent dans le bassin.
dessiner|3|2,2|||J'aime dessiner des animaux.
masse|2|2,2|||Une masse de nuages cache le soleil.
passion|2|2,2|||Le dessin est ma passion.
assez|3|1,2|i||J'ai assez mangé.
chasser|3|3,2|||Le chat aime chasser les souris.
ramasser|3|4,2|||Je vais ramasser des coquillages.
lisser|2|2,2|||L'oiseau aime lisser ses plumes.
ruisseau|3|3,2|||Un ruisseau coule dans le pré.
poussin|3|3,2||🐥|Le poussin sort de son œuf.
impossible|3|4,2|||Rien n'est impossible.
coussin|3|3,2|||Le chat dort sur un coussin.
pâtisserie|3|4,2|||J'achète un gâteau à la pâtisserie.
messe|2|2,2|||La messe a lieu à l'église.
blesser|3|3,2|||Attention à ne pas te blesser.
presser|3|3,2|||Je vais presser une orange.
boisson|3|3,2|||L'eau est ma boisson préférée.
dresser|3|3,2|||Il sait dresser son chien.
rassurer|3|2,2|||Maman sait me rassurer pendant l'orage.
posséder|3|2,2|||J'aimerais posséder un télescope.
dépasser|3|4,2|||La voiture va dépasser le camion.
baisser|3|3,2|||Peux-tu baisser le son de la télé ?
chaussure|4|4,2|e|👟|Je lace ma chaussure.
cesse|3|2,2|||Mon petit frère parle sans cesse.
assister|3|1,2|||Nous allons assister à un concert.
dessert|4|2,2|e||Je mange une glace au dessert.
politesse|3|6,2|||Dire merci est une politesse.
chaussette|4|4,2|e|🧦|J'ai perdu une chaussette.
essayer|4|1,2|||Je vais essayer encore.
discussion|3|5,2|||Nous avons une discussion en classe.
maîtresse|4|6,2|||La maîtresse lit une histoire.
ressembler|4|2,2|||Je veux ressembler à papa.
aussitôt|4|2,2|i||Aussitôt levé, je mange.
assiette|4|1,2||🍽️|Je finis mon assiette.
au-dessus|4|5,2|i||L'avion vole au-dessus des nuages.
chausson|4|4,2|e||Je mets mon chausson droit.
hérisson|4|4,2||🦔|Le hérisson a des piquants.
embrasser|4|5,2|||Je vais embrasser mamie.
chasseur|4|3,2|||Le chasseur d'images photographie les oiseaux.
puissant|4|3,2|||Le moteur de la fusée est puissant.
vaisselle|4|3,2|||Je fais la vaisselle avec papa.
essence|4|1,2|||La voiture a besoin d'essence.
pâtissier|4|4,2|||Le pâtissier fait des gâteaux.
caresser|4|4,2|||J'aime caresser mon chat.
poussière|4|3,2||💨|La poussière vole dans la lumière.
naissance|4|3,2|||Nous fêtons la naissance de ma petite sœur.
nécessaire|4|4,2|||Il est nécessaire de bien dormir.
intéresser|4|6,2|||Ce livre va t'intéresser.
déchausser|4|6,2|e||Il faut se déchausser à l'entrée.
cesser|4|2,2|||La pluie va bientôt cesser.
adresser|4|4,2|||Je vais adresser une lettre à mamie.
professeur|4|5,2|||Le professeur explique la leçon.
jeunesse|4|5,2|||Papi me raconte sa jeunesse.
puissance|4|3,2|||La fusée décolle avec une grande puissance.
repousser|4|5,2|||Le gardien va repousser le ballon.
angoisse|4|5,2|||Avant le spectacle, je ressens un peu d'angoisse.
impression|5|5,2|||J'ai l'impression de voler.
connaissance|5|6,2|||J'ai fait la connaissance d'un nouvel ami.
#ge
rouge|1|3,2|||La tomate est rouge.
neige|1|3,2||❄️|La neige tombe en hiver.
page|1|2,2|||Je tourne la page du livre.
fromage|1|5,2||🧀|La souris aime le fromage.
nuage|1|3,2||☁️|Un nuage cache le soleil.
manger|2|3,1|e||J'aime manger des fraises.
cage|1|2,2|||Le hamster dort dans sa cage.
girafe|1|0,1||🦒|La girafe a un très long cou.
garage|1|4,2|||La voiture est au garage.
plage|1|3,2||🏖️|Je joue sur la plage.
large|1|3,2|||Cette rivière est large.
image|1|3,2|||Je colle une image dans mon cahier.
orage|1|3,2||⛈️|J'entends l'orage gronder.
sage|1|2,2|||Je suis sage comme une image.
gorge|1|3,2|||J'ai mal à la gorge.
tige|1|2,2|||La fleur a une longue tige.
étage|1|3,2|||Nous habitons au troisième étage.
rage|1|2,2|||Le dragon crie de rage.
passage|2|5,2|e||Je laisse le passage aux piétons.
régime|1|2,1|||Le singe tient un régime de bananes.
nager|2|2,1|e|🏊|Je sais nager.
visage|2|4,2|e||Elle a un visage souriant.
mariage|1|5,2|||Je vais au mariage de ma tante.
plumage|1|5,2|||Le perroquet a un beau plumage.
étalage|1|5,2|||Les fruits sont rangés sur l'étalage.
gens|2|0,1|||Les gens attendent le bus.
village|2|5,2|||J'habite dans un petit village.
ramage|1|4,2|||J'écoute le ramage des oiseaux.
juge|1|2,2|||Le juge écoute tout le monde.
voyage|2|4,2|||Nous partons en voyage.
magique|2|2,1||🪄|La fée a une baguette magique.
forge|1|3,2|||Le forgeron travaille dans sa forge.
léger|2|2,1|||Ce sac est léger.
orange|2|4,2||🍊|Je presse une orange pour faire du jus.
singe|2|3,2||🐒|Le singe mange une banane.
âge|2|1,2|||Quel âge as-tu ?
étrange|2|5,2|||J'entends un bruit étrange.
sauvage|2|5,2|||Le lion est un animal sauvage.
geai|2|0,2|eh|🐦|Le geai est un oiseau des bois.
nageur|2|2,1|e||Le nageur plonge dans la piscine.
courage|2|5,2|||Le chevalier a du courage.
agir|2|1,1|||Il faut agir vite.
bougie|2|3,1||🕯️|Je souffle la bougie.
diriger|2|4,1|||Le chef sait diriger son équipe.
région|2|2,1|||J'habite dans une belle région.
horloge|2|5,2||🕰️|L'horloge sonne midi.
agiter|2|1,1|||Il faut agiter la bouteille.
linge|2|3,2|||Je plie le linge propre.
obliger|2|4,1|||Personne ne peut t'obliger à sauter.
pigeon|2|2,2||🕊️|Le pigeon mange des miettes.
genre|2|0,1|||J'aime ce genre de jeu.
geste|2|0,1|||Elle me salue d'un geste de la main.
ranger|3|3,1|e||Je dois ranger ma chambre.
mélange|2|5,2|||Je fais un mélange de couleurs.
ange|2|2,2||👼|Le bébé dort comme un ange.
général|2|0,1|||Le général commande l'armée.
ménagerie|2|4,1|||Il y a un lion dans la ménagerie du cirque.
gibier|2|0,1|||Le renard cherche du gibier.
dégager|2|4,1|||Il faut dégager la neige devant la porte.
personnage|3|8,2|||Le héros est mon personnage préféré.
ouvrage|2|5,2|||Mamie termine son ouvrage de tricot.
usage|2|3,2|||Je fais bon usage de mon temps.
énergie|2|4,1|||Le soleil nous donne de l'énergie.
imaginer|3|3,1|||J'aime imaginer des histoires.
vierge|2|4,2|||Je prends une page vierge.
argent|3|2,1|||La cuillère est en argent.
gerbe|2|0,1|||Le fermier lie une gerbe de blé.
bouger|3|3,1|||Il ne faut pas bouger.
géant|3|0,1||🧌|Le géant fait trembler le sol.
protéger|3|5,1|||Le casque sert à protéger la tête.
manège|3|4,2||🎠|Je fais un tour de manège.
genou|3|0,1||🦵|Je me suis fait mal au genou.
plonger|3|4,1|||J'aime plonger dans la piscine.
juger|2|2,1|||Il ne faut pas juger trop vite.
danger|3|3,1||⚠️|Attention, danger !
neiger|3|3,1|||Il va neiger demain.
belge|2|3,2|||Mon ami belge habite à Bruxelles.
orangeade|3|4,2|e||Je bois une orangeade bien fraîche.
charge|2|4,2|||Le camion porte une lourde charge.
voyager|3|4,1|||J'aime voyager en train.
agent|3|1,1|||Un agent règle la circulation.
siège|3|3,2|||Je m'assois sur mon siège.
gentil|4|0,1|ep||Mon chien est très gentil.
partager|3|5,1|||J'aime partager mon goûter.
paysage|3|5,2|||Quel beau paysage de montagne !
charger|3|4,1|||Il faut charger la batterie du robot.
âgé|3|1,1|||Mon grand-père est âgé de quatre-vingts ans.
davantage|3|7,2|i||Je voudrais jouer davantage.
songer|3|3,1|||Il faut songer à prendre un parapluie.
verger|3|3,1|||Je cueille des pommes dans le verger.
changer|4|4,1|||Je vais me changer.
ombrage|3|5,2|||Ce grand arbre donne de l'ombrage.
engager|3|4,1|||Je vais m'engager dans l'équipe.
dangereux|4|3,1|||Ce chemin est dangereux.
plongeon|4|4,2|e||Il fait un beau plongeon.
bourgeon|4|4,2|e||Un bourgeon pousse sur la branche.
boulanger|4|6,1||🥖|Le boulanger fait du pain.
courageux|4|5,1|||Le pompier est courageux.
chauffage|4|7,2|e||J'allume le chauffage.
allonger|4|5,1|||Je vais m'allonger sur l'herbe.
religion|3|4,1|||Chaque religion a ses fêtes.
forgeron|3|3,1|||Le forgeron tape sur le fer.
voyageur|4|4,1|||Le voyageur porte une valise.
boulangerie|4|6,1|||J'achète du pain à la boulangerie.
mensonge|4|6,2|||Un mensonge finit toujours par se savoir.
étranger|4|5,1|||Il parle une langue d'un pays étranger.
voisinage|4|7,2|||Tout le voisinage vient à la fête.
interroger|5|7,1|||La maîtresse va interroger un élève.
soulagement|5|5,1|||Quel soulagement, j'ai retrouvé mon chat !
changement|5|4,1|||L'automne apporte un changement de couleurs.
intelligence|5|7,1|||Le dauphin est connu pour son intelligence.
#gu
guitare|1|0,2||🎸|Il joue de la guitare.
bague|1|2,2||💍|Maman a une bague dorée.
vague|1|2,2||🌊|Une vague arrive sur la plage.
fatigué|1|4,2|h||Je suis fatigué ce soir.
fatigue|1|4,2|||Je tombe de fatigue.
langue|2|3,2||👅|Je tire la langue.
marguerite|2|3,2||🌼|Je cueille une marguerite.
catalogue|2|6,2|||Je choisis un jouet dans le catalogue.
gueule|2|0,2|||Le lion ouvre sa grande gueule.
ligue|1|2,2|||Les héros forment une ligue.
guêpe|3|0,2||🐝|La guêpe vole autour du gâteau.
naviguer|3|4,2|e||Le marin sait naviguer.
muguet|3|2,2|||J'offre du muguet à maman.
guerre|3|0,2|h||La paix vaut mieux que la guerre.
guère|3|0,2|hi||Il n'y a guère de monde ce matin.
fatiguer|3|4,2|h||Cette longue marche va me fatiguer.
guirlande|3|0,2||🎄|La guirlande brille sur le sapin.
déguiser|4|2,2|||Je vais me déguiser en pirate.
conjuguer|4|5,2|||Je sais conjuguer le verbe chanter.
baguette|4|2,2||🥖|J'achète une baguette.
distinguer|4|6,2|||Je peux distinguer une étoile dans le ciel.
#gn
ligne|1|2,2|||Trace une ligne avec ta règle.
signe|1|2,2|h||Je fais un signe de la main.
signal|1|2,2|||Le train attend le signal.
vigne|1|2,2|||Le raisin pousse sur la vigne.
grogner|2|3,2|e||J'entends l'ours grogner.
montagne|2|5,2||⛰️|Je grimpe en haut de la montagne.
gagner|2|2,2|||Je veux gagner la course.
agneau|2|1,2||🐑|L'agneau suit sa maman.
mignon|2|2,2|||Ce chaton est mignon.
peigne|2|3,2|||Je me coiffe avec un peigne.
guignol|2|3,2|||Guignol fait rire les enfants.
digne|1|2,2|||Ce chevalier est digne de confiance.
épargne|1|4,2|||Je mets mon épargne dans ma tirelire.
signature|2|2,2|||J'écris ma signature en bas.
signer|2|2,2|||Je vais signer mon dessin.
indigne|2|4,2|||Tricher est indigne d'un chevalier.
ignorer|2|1,2|||Tu ne peux pas ignorer cette règle.
campagne|3|5,2|||Mamie habite à la campagne.
magnifique|3|2,2|||Ce coucher de soleil est magnifique.
soigner|3|3,2|||Le docteur va te soigner.
araignée|3|4,2||🕷️|L'araignée tisse sa toile.
grignoter|3|3,2|||La souris aime grignoter du fromage.
rossignol|3|5,2||🐦|Le rossignol chante la nuit.
besogne|2|4,2|||Le fermier finit sa besogne.
compagnie|3|5,2|||Mon chien me tient compagnie.
signifier|3|2,2|||Que peut signifier ce mot ?
champignon|4|6,2||🍄|Un champignon pousse sous l'arbre.
souligner|4|5,2|||Il faut souligner le verbe.
désigner|4|4,2|||Je vais désigner un capitaine.
vignette|4|2,2|||Je colle une vignette dans mon album.
éloigner|4|4,2|||Il faut éloigner le bébé du feu.
compagne|3|5,2|||Elle joue avec sa compagne de classe.
compagnon|4|5,2|||Le chien est un bon compagnon.
oignon|4|2,2|p|🧅|L'oignon fait pleurer.
seigneur|4|3,2|||Le seigneur habite dans le château.
clignotant|4|3,2|e||La voiture met son clignotant.
accompagner|5|7,2|||Je vais t'accompagner à l'école.
renseignement|5|6,2|||Je demande un renseignement.
#ill
fille|1|1,3|e|👧|Cette fille court vite.
soleil|1|4,2|e|☀️|Le soleil nous réchauffe.
feuille|1|3,3||🍃|La feuille tombe de l'arbre.
famille|1|3,3||👨‍👩‍👧|J'aime ma famille.
oreille|1|3,3||👂|J'entends la musique avec mon oreille.
travail|1|5,2|||Le forgeron fait du bon travail.
bille|1|1,3|||J'ai gagné une bille.
paille|1|2,3|||Je bois avec une paille.
taille|1|2,3|||Quelle est ta taille ?
vanille|1|3,3|||J'aime la glace à la vanille.
détail|1|4,2|||Je remarque un détail sur la photo.
œil|2|1,2|p|👁️|Je ferme un œil.
tuyau|2|1,2|||L'eau coule dans le tuyau.
kayak|1|2,1||🛶|On descend la rivière en kayak.
briller|2|2,3|||Je vois une étoile briller.
réveil|2|4,2||⏰|Mon réveil sonne à sept heures.
abeille|2|3,3||🐝|L'abeille butine les fleurs du jardin.
maillot|2|2,3|||Je mets mon maillot de bain.
grille|2|2,3|||La grille du parc est ouverte.
quille|2|2,3||🎳|J'ai renversé une quille.
pareil|2|4,2|||Mon pull est pareil au tien.
veille|2|2,3|||La veille de Noël, je ne dors pas.
bataille|2|4,3|||On fait une bataille de boules de neige.
muraille|2|4,3|||Une muraille entoure le château.
seuil|2|3,2|||Le chat attend sur le seuil de la porte.
papillon|3|3,3||🦋|Le papillon vole de fleur en fleur.
grenouille|3|6,3||🐸|La grenouille saute dans la mare.
travailler|3|5,3|||Je vais travailler à l'école.
écureuil|3|6,2||🐿️|L'écureuil cache des noisettes.
sommeil|3|5,2|||J'ai sommeil.
ennuyer|3|3,2|||Je ne vais pas m'ennuyer.
cueillir|3|3,3|||Je vais cueillir des fleurs.
conseil|3|5,2|||Papi me donne un bon conseil.
caillou|3|2,3|||J'ai un caillou dans ma chaussure.
aiguille|3|4,3||🪡|Mamie coud avec une aiguille.
appuyer|3|3,2|||Il faut appuyer sur le bouton.
billet|3|1,3||🎫|J'ai un billet de train.
yaourt|3|0,1|p|🥛|Je mange un yaourt.
coquille|3|4,3||🐚|L'escargot a une coquille.
juillet|3|2,3|||Je pars en vacances en juillet.
corbeille|3|5,3|||Je mets les fruits dans la corbeille.
vieil|3|3,2|||Un vieil arbre pousse dans la cour.
chenille|3|4,3||🐛|La chenille deviendra papillon.
veiller|3|2,3|||Ce soir, nous allons veiller tard.
recueillir|3|5,3|||Nous allons recueillir un chaton perdu.
réveiller|4|4,3|||Le coq va me réveiller.
fauteuil|4|6,2|||Papi dort dans son fauteuil.
bouteille|4|5,3||🍾|La bouteille est pleine d'eau.
meilleur|4|2,3|||Tu es mon meilleur ami.
fillette|4|1,3|||La fillette saute à la corde.
appareil|4|6,2||📷|Je prends mon appareil photo.
brouillard|4|4,3||🌫️|Le brouillard cache la maison.
mouiller|4|3,3|||La pluie va mouiller mes cheveux.
ailleurs|4|1,3|i||Je cherche ailleurs.
oreiller|4|3,3|||Je pose ma tête sur l'oreiller.
habiller|4|3,3|||Je sais m'habiller tout seul.
essuyer|4|3,2|||Je vais essuyer la table.
surveiller|4|5,3|||Le berger doit surveiller ses moutons.
yeux|3|0,1|p|👀|J'ai les yeux marron.
feuillage|4|3,3||🌿|Le feuillage est vert.
coquillage|4|4,3||🐚|Je ramasse un coquillage sur la plage.
merveille|4|5,3|||Ce gâteau est une merveille.
vieillard|4|3,3|||Le vieillard se promène avec sa canne.
citrouille|4|6,3||🎃|La citrouille est grosse et orange.
merveilleux|5|5,3|||J'ai fait un rêve merveilleux.
#ph
phrase|1|0,2|||J'écris une phrase.
photo|1|0,2||📷|Nous prenons une photo.
phare|1|0,2|||Le phare éclaire la mer.
téléphone|2|4,2||📱|Le téléphone sonne.
phoque|2|0,2||🦭|Le phoque nage dans l'eau froide.
éléphant|3|3,2||🐘|L'éléphant a une longue trompe.
pharmacie|3|0,2||💊|Maman va à la pharmacie.
téléphoner|3|4,2|||Je vais téléphoner à mamie.
dauphin|3|3,2||🐬|Le dauphin saute hors de l'eau.
alphabétique|4|2,2|||Je range les mots par ordre alphabétique.
alphabet|4|2,2|||Je connais l'alphabet.
atmosphère|4|5,2||🌍|L'atmosphère de la Terre nous protège du Soleil.
scaphandre|4|3,2||🧑‍🚀|L'astronaute enfile son scaphandre.
#ien
bien|1|1,3|ei||Je vais très bien.
chien|1|2,3|e|🐶|Le chien remue la queue.
rien|1|1,3|e||Il n'y a rien dans la boîte.
combien|1|4,3|ei||Combien de billes as-tu ?
point|1|1,3|h||Je mets un point à la fin de la phrase.
loin|1|1,3|i||La mer est loin d'ici.
coin|1|1,3|h||Le chat dort dans un coin.
gardien|1|4,3|||Le gardien arrête le ballon.
soin|1|1,3|||Je prends soin de mon chat.
pointe|1|1,3|||Je marche sur la pointe des pieds.
pointu|1|1,3|||Mon crayon est pointu.
foin|1|1,3|||Le cheval mange du foin.
bientôt|2|1,3|i||Je reviens bientôt.
lien|1|1,3|||Il y a un lien entre ces deux images.
moins|2|1,3|i||J'ai moins de billes que toi.
besoin|2|3,3|||J'ai besoin de ton aide.
témoin|1|3,3|||Le témoin raconte ce qu'il a vu.
indien|2|3,3|||Je lis un conte indien.
moyen|2|2,3|||Le vélo est un bon moyen de se déplacer.
mien|2|1,3|||Ce livre est le mien.
moindre|2|1,3|||Le chat sursaute au moindre bruit.
sien|2|1,3|||Ce stylo n'est pas le mien, c'est le sien.
joindre|2|1,3|||Je vais joindre les deux bouts de la ficelle.
poing|3|1,3|ph|✊|Je serre le poing.
rejoindre|3|3,3|||Je vais rejoindre mes amis au parc.
ancien|3|3,3|||Ce château est très ancien.
pharmacien|4|7,3|||Le pharmacien me donne un sirop.
magicien|4|5,3||🎩|Le magicien sort un lapin du chapeau.
#tion
attention|3|5,4|e||Attention à la marche !
action|2|2,4|||Aider un ami est une belle action.
récréation|3|6,4|e||On joue dans la cour à la récréation.
émotion|2|3,4|||La joie est une émotion.
natation|3|4,4|e||La natation est mon sport préféré.
opération|3|5,4|||Je fais une opération.
nation|2|2,4|||La France est une nation.
situation|3|5,4|||Quelle drôle de situation !
dictionnaire|4|3,4|||Je cherche un mot dans le dictionnaire.
collection|4|6,4|||J'ai une collection de cailloux.
salutation|3|6,4|||Il me fait une salutation de la main.
direction|4|5,4|||Je marche dans la bonne direction.
production|3|6,4|||La production de miel est bonne cette année.
information|4|7,4|||Je cherche une information dans un livre.
rédaction|3|5,4|||J'écris une rédaction sur mes vacances.
relation|3|4,4|||Il y a une relation entre ces deux idées.
révolution|3|6,4|||L'invention de la roue fut une révolution.
addition|4|4,4|||Je fais une addition.
condition|4|5,4|||Tu peux sortir à condition de mettre ton manteau.
respiration|4|7,4|||Je retiens ma respiration sous l'eau.
association|4|7,4|e||Papa aide une association du quartier.
position|4|4,4|||Le gardien de but reprend sa position.
destination|4|7,4|||Nous arrivons à destination.
proposition|4|7,4|||J'ai une proposition de jeu.
fonction|4|4,4|||Le cœur a une fonction très importante.
intention|4|5,4|||J'ai l'intention de t'aider.
conversation|5|8,4|||J'ai une conversation avec mon ami.
#x
texte|1|2,1|||Je lis un texte.
six|1|2,1|h||J'ai six ans.
dix|1|2,1|||J'ai dix doigts.
taxi|1|2,1||🚕|Le taxi est jaune.
stylo|1|2,1||🖊️|J'écris avec un stylo bleu.
pyjama|1|1,1||🩳|Je mets mon pyjama le soir.
boxe|1|2,1||🥊|La boxe est un sport.
kiwi|1|2,1||🥝|Le kiwi est vert à l'intérieur.
fixe|1|2,1|||Le phare envoie une lumière fixe.
syllabe|2|1,1|||Le mot chat a une syllabe.
galaxie|1|4,1||🌌|Notre galaxie s'appelle la Voie lactée.
lys|1|1,1|h||Le lys est une fleur blanche.
wagon|2|0,1||🚃|Je monte dans le wagon du train.
fixer|2|2,1|||Je vais fixer le tableau au mur.
exemple|3|1,1|||Je donne un exemple.
exister|3|1,1|||Les dragons ne peuvent pas exister.
exact|3|1,1|||Ton calcul est exact.
tramway|2|4,1|||Le tramway roule sur des rails.
examen|3|1,1|p||Le docteur fait un examen.
cygne|3|1,1|h|🦢|Le cygne nage sur le lac.
exercice|4|1,1|||J'ai fini mon exercice.
type|3|1,1|||Quel type de musique aimes-tu ?
expliquer|4|1,1|||Je vais t'expliquer la règle.
système|3|1,1||🪐|Le système solaire compte huit planètes.
extérieur|4|1,1|e||Je joue à l'extérieur.
deuxième|4|3,1|||Je suis arrivé deuxième.
bicyclette|4|3,1||🚲|Je roule à bicyclette.
examiner|4|1,1|||Le docteur va examiner mon genou.
exprimer|4|1,1|||J'aime exprimer mes idées.
exiger|4|1,1|||Le directeur peut exiger le silence.
oxygène|4|1,1||🫁|Nous respirons l'oxygène de l'air.
soixante|4|3,1|||Papi a soixante ans.
expression|5|1,1|||Avoir un chat dans la gorge est une expression.
exécuter|4|1,1|||Le robot peut exécuter un ordre.
expérience|4|1,1||🧪|Nous faisons une expérience de science.
réflexion|4|5,1|||Après réflexion, je choisis le bleu.
extraordinaire|5|1,1|||Ce spectacle est extraordinaire !
existence|4|1,1|||Les fossiles prouvent l'existence des dinosaures.
exposer|4|1,1|||Je vais exposer mon dessin dans le couloir.
explorateur|5|1,1||🧭|L'explorateur découvre une grotte.
`;
const MOTS=new Map(),SON_MOTS={};
{let son='base';for(const l of MOTS_TXT.split('\n')){if(!l)continue;if(l[0]==='#'){son=l.slice(1);SON_MOTS[son]=[];continue}
 const a=l.split('|');const m={w:a[0],son,d:+a[1],hl:a[2]?a[2].split(',').map(Number):null,fl:a[3],e:a[4],ph:a[5],syl:a[6]||'',i:MOTS.size};MOTS.set(m.w,m);SON_MOTS[son].push(m)}}
const SON_BY=Object.fromEntries(SONS.map((s,i)=>[s.id,Object.assign(s,{i})]));
