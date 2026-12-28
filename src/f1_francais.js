/* ================= LE CARNET DE FRANÇAIS =================
   Sept notions de français, chacune avec son échelle de la grande section (0) au CM2 (5), à part de l'orthographe :
   les mots à l'endroit, la dictée de Bip, le pluriel, les mots savants, les mots jumeaux (a / à, et / est…), les temps, les contraires.
   Une question de français se tape au clavier des lettres, comme un mot : fraQ('pluriel') la fabrique, askQ({kind:'fr',F:fraQ('pluriel')}) la pose.
   Après une première erreur, Bip donne l'aide de la notion (F.aide : la règle, ou l'astuce « essaie avec avait ») ; après la deuxième, le modèle à recopier.
   Les réussites sont comptées à part (SAVE.fra) : elles ne touchent ni aux mots de la semaine, ni aux statistiques d'orthographe.
   Tant qu'aucun monstre n'a offert une notion (fraOuvre('envers')), rien ne change dans le jeu. Ensuite, Bip la ressort de temps en temps (fraAuto).
   fraLibre({…}) fait écrire une phrase libre (un mot gentil, sa propre question) : elle est gardée pour les parents, sans bonne ni mauvaise réponse. */
const FRA=['envers','phrase','pluriel','savant','jumeaux','temps','contraire'];
const FRA_NOM={envers:['🔁','Les mots à l’endroit'],phrase:['✏️','La dictée de Bip'],pluriel:['🍒','Un, des : le pluriel'],savant:['🧩','Les mots savants'],jumeaux:['👂','Les mots jumeaux'],temps:['🕰️','Hier, aujourd’hui, demain'],contraire:['↔️','Les contraires']};
// le nom de chaque marche (GS, CP, CE1, CE2, CM1, CM2), pour les parents et pour l'annonce d'un nouveau défi
const FRA_NIV={
 envers:['Deux lettres','Trois lettres','Quatre lettres','Cinq lettres','Six ou sept lettres','Les mots longs'],
 phrase:['Le tout petit mot qui manque','Le mot qui manque','Une phrase de trois mots','Les accords','Des phrases plus longues','Les pièges'],
 pluriel:['Un ou des','On ajoute un s','Les mots en eau, et ceux qui ne changent pas','Les mots en al, en eu, en ou','Les exceptions','Le nom et l’adjectif'],
 savant:['Le petit mot caché','Le mot caché à la fin','Les mots de la même famille','Bi, tri, quadri : les nombres cachés','Coller deux morceaux','Le sens des morceaux'],
 jumeaux:['Les tout petits mots','Les petits mots','a ou à, et ou est','on ou ont, son ou sont','ou ou où, ce ou se, la ou là','c’est ou s’est, peu ou peut, ça ou sa'],
 temps:['Hier ou demain','Passé, présent, futur','Le présent','Le futur et l’imparfait','Le passé composé et les futurs spéciaux','Le passé simple et les accords'],
 contraire:['Choisir le contraire','Écrire le contraire','Des contraires plus durs','Avec in, im, mal, dé','Avec il, ir, dés','Les contraires savants']};
const fraMaj=t=>t.charAt(0).toUpperCase()+t.slice(1);
// une phrase dont un mot est remplacé par le trou « ＿ » (le mot entier, pas un morceau d'un autre mot)
const fraCache=(ph,mot)=>ph.replace(new RegExp('(^|[^a-zàâäçéèêëîïôöùûüœ])('+mot+')(?![a-zàâäçéèêëîïôöùûüœ])','i'),'$1＿');

/* ---------- Les mots à l'endroit ---------- */
const FRA_ENVERS=[
 ['la','le','un','tu','il','on','et','ou','du','au','ma','ta','sa','si'],
 ['ami','bol','sac','lac','mur','rue','nez','feu','jeu','lit','riz','dos','bus','fil','roi','vol'],
 ['lune','mars','ciel','chat','lion','vélo','moto','nuit','jour','bleu','vert','rose','noir','tour','loup','bras'],
 ['robot','fusée','terre','astre','glace','neige','pluie','nuage','sabre','pomme','lapin','avion','livre','tigre','sable','monde'],
 ['soleil','étoile','comète','planète','galaxie','cratère','cristal','orbite','anneau','lumière','volcan','espace','tempête','silence','voyage','mission'],
 ['télescope','astéroïde','satellite','dinosaure','astronaute','chevalier','poussière','atmosphère','aventure','montagne','mammouth','papillon','éléphant','triangle','chocolat','équipage']];

/* ---------- La dictée de Bip ---------- */
// GS et CP : [la phrase, le mot à écrire]
const FRA_TROUS=[
 [['La lune brille.','la'],['Le robot dort.','le'],['Bip a un ami.','un'],['Tu as un vélo.','tu'],['Il est petit.','il'],['Papa et maman.','et'],['Je bois du lait.','du'],['Tu vas au lit.','au'],['On joue avec Bip.','on'],['Je vois la lune.','je']],
 [['Le chat dort.','chat'],['La lune brille.','lune'],['Bip a un vélo.','vélo'],['Le sac est rouge.','sac'],['Le robot rit.','rit'],['Mon ami joue.','joue'],['Il a un ami.','ami'],['Une robe rose.','robe'],['Le roi est là.','roi'],['Le mur est haut.','mur'],['La moto roule.','moto'],['Papa lit.','papa']]];
// du CE1 au CM2 : la phrase entière
const FRA_DICTEES=[
 ['Le chat dort.','La lune brille.','Bip a un ami.','Le robot rit.','Je vois Mars.','Il fait nuit.','Tu as un vélo.','La fusée vole.','Mon ami joue.','Le ciel est bleu.','Je suis un robot.','Papa lit un livre.'],
 ['Les étoiles brillent.','Les robots dorment.','Mes amis jouent.','Les chats sont petits.','Tu regardes la Lune.','Nous voyons une comète.','Les fusées volent vite.','Il y a des cratères.','Elles sont dans le ciel.','Le Soleil est une étoile.','Vous avez un sabre.','Les nuits sont froides.'],
 ['Les planètes tournent.','Nous avons vu Saturne.','La comète a une queue.','Les astronautes flottent.','Mars est une planète rouge.','Ils ont marché sur la Lune.','Les anneaux sont en glace.','Vous regardez les étoiles.','Les sondes vont très loin.','Jupiter a beaucoup de lunes.','Le robot roule sur Mars.','Nous sommes des chevaliers.'],
 ['Ils ont vu la comète.','Elle a mangé à midi.','Les étoiles sont nées.','Nous sommes arrivés.','Elles sont parties.','Les sondes sont arrivées.','Il a plu toute la nuit.','Bip et moi avons gagné.','C’est à toi de jouer.','On a vu des cratères.','Où est passée la Lune ?','Ces cristaux sont à nous.']];

/* ---------- Le pluriel ---------- */
// [le nom, son image, masculin ou féminin]
const FRA_NOMS=[['chat','🐱','m'],['chien','🐶','m'],['lapin','🐰','m'],['robot','🤖','m'],['vélo','🚲','m'],['livre','📖','m'],['lune','🌙','f'],['fusée','🚀','f'],['étoile','⭐','f'],['pomme','🍎','f'],['moto','🏍️','f'],['fleur','🌸','f']];
// à partir du CE1 : [au singulier, le pluriel à écrire, la règle]
const FRA_PLURIELS=[null,null,
 [['un bateau','bateaux','eau'],['un gâteau','gâteaux','eau'],['un chapeau','chapeaux','eau'],['un oiseau','oiseaux','eau'],['un anneau','anneaux','eau'],['un vaisseau','vaisseaux','eau'],['un cadeau','cadeaux','eau'],['un château','châteaux','eau'],['une souris','souris','inv'],['un nez','nez','inv'],['un bras','bras','inv'],['une noix','noix','inv'],['un tapis','tapis','inv'],['un bus','bus','inv'],['une planète','planètes','s'],['un cratère','cratères','s'],['une comète','comètes','s'],['un nuage','nuages','s']],
 [['un cheval','chevaux','al'],['un journal','journaux','al'],['un animal','animaux','al'],['un signal','signaux','al'],['un cristal','cristaux','al'],['un bocal','bocaux','al'],['un métal','métaux','al'],['un feu','feux','eu'],['un jeu','jeux','eu'],['un cheveu','cheveux','eu'],['un trou','trous','ou'],['un clou','clous','ou'],['un bisou','bisous','ou'],['un kangourou','kangourous','ou'],['un bijou','bijoux','oux'],['un caillou','cailloux','oux'],['un chou','choux','oux'],['un genou','genoux','oux'],['un hibou','hiboux','oux'],['un pou','poux','oux']],
 [['un bal','bals','als'],['un carnaval','carnavals','als'],['un festival','festivals','als'],['un chacal','chacals','als'],['un détail','détails','ail'],['un rail','rails','ail'],['un portail','portails','ail'],['un éventail','éventails','ail'],['un épouvantail','épouvantails','ail'],['un travail','travaux','aux'],['un vitrail','vitraux','aux'],['un corail','coraux','aux'],['un pneu','pneus','eus'],['un bleu','bleus','eus'],['un landau','landaus','aus'],['un joujou','joujoux','oux'],['un total','totaux','al'],['un hôpital','hôpitaux','al']],
 [['un œil','yeux','irr'],['un ciel','cieux','irr'],['un monsieur','messieurs','irr'],['madame','mesdames','irr'],['un trou noir','trous noirs','grp'],['une étoile filante','étoiles filantes','grp'],['une planète géante','planètes géantes','grp'],['un animal marin','animaux marins','grp'],['un caillou lunaire','cailloux lunaires','grp'],['un anneau brillant','anneaux brillants','grp'],['un journal local','journaux locaux','grp'],['un feu bleu','feux bleus','grp'],['un cheval blanc','chevaux blancs','grp'],['un cristal vert','cristaux verts','grp'],['un vaisseau spatial','vaisseaux spatiaux','grp'],['un bijou doré','bijoux dorés','grp']]];
const FRA_REGLES={s:'Au pluriel, on ajoute un s à la fin du mot.',inv:'Ce mot finit déjà par s, x ou z : il ne change pas au pluriel.',eau:'Les mots en eau prennent un x au pluriel.',al:'Les mots en al font aux au pluriel.',eu:'Les mots en eu prennent un x au pluriel.',ou:'Les mots en ou prennent un s au pluriel.',
 oux:'Bijou, caillou, chou, genou, hibou, joujou, pou : ces sept mots prennent un x.',als:'C’est une exception : bal, carnaval, festival et chacal prennent un s.',ail:'Les mots en ail prennent un s au pluriel.',aux:'C’est une exception : travail, vitrail et corail font aux au pluriel.',
 eus:'C’est une exception : pneu et bleu prennent un s.',aus:'C’est une exception : landau prend un s.',irr:'Ce pluriel est spécial : il faut le connaître par cœur.',grp:'Le nom et l’adjectif se mettent tous les deux au pluriel.'};

/* ---------- Les mots savants ---------- */
// GS : [le grand mot, le petit mot caché au début, un indice] ; CP : le petit mot est caché à la fin
const FRA_CACHES=[
 [['chaton','chat','c’est un animal qui miaule'],['ourson','ours','c’est un gros animal poilu'],['lionceau','lion','c’est le roi des animaux'],['lunette','lune','elle brille la nuit'],['dentiste','dent','elle est dans ta bouche'],['laitier','lait','il est blanc et on le boit'],['fleuriste','fleur','elle sent bon'],['nuageux','nuage','il flotte dans le ciel'],
  ['montagne','mont','c’est une petite montagne'],['tablette','table','on mange dessus'],['poulette','poule','elle pond des œufs'],['vachette','vache','elle donne du lait'],['sacoche','sac','on met ses affaires dedans'],['chevalier','cheval','on monte dessus au galop'],['robotique','robot','c’est une machine, comme Bip']],
 [['bonjour','jour'],['bonsoir','soir'],['minuit','nuit'],['parapluie','pluie'],['autobus','bus'],['bonhomme','homme'],['soucoupe','coupe'],['arc-en-ciel','ciel'],['chauve-souris','souris'],['passeport','port'],['grand-père','père'],['portefeuille','feuille']]];
// CE1 : [la phrase à trou, le mot de la même famille]
const FRA_FAMILLES=[['Lundi est le jour de la ＿.','Lune'],['Mardi est le jour de la planète ＿.','Mars'],['Mercredi est le jour de la planète ＿.','Mercure'],['Jeudi est le jour de la planète ＿.','Jupiter'],['Vendredi est le jour de la planète ＿.','Vénus'],
 ['Atterrir, c’est se poser sur la ＿.','terre'],['Alunir, c’est se poser sur la ＿.','Lune'],['Amerrir, c’est se poser sur la ＿.','mer'],['Solaire vient du mot ＿.','soleil'],['Étoilé vient du mot ＿.','étoile'],['Nuageux vient du mot ＿.','nuage'],['Neigeux vient du mot ＿.','neige'],['Venteux vient du mot ＿.','vent'],['Volcanique vient du mot ＿.','volcan'],['Terrestre vient du mot ＿.','terre'],['Marin vient du mot ＿.','mer']];
// CE2 : [la phrase à trou, le nombre en lettres, ce que veut dire le morceau]
const FRA_NOMBRES=[['Un tricycle a ＿ roues.','trois','tri veut dire trois'],['Une bicyclette a ＿ roues.','deux','bi veut dire deux'],['Un triangle a ＿ côtés.','trois','tri veut dire trois'],['Un quadrilatère a ＿ côtés.','quatre','quadri veut dire quatre'],['Un pentagone a ＿ côtés.','cinq','penta veut dire cinq'],['Un hexagone a ＿ côtés.','six','hexa veut dire six'],['Un octogone a ＿ côtés.','huit','octo veut dire huit'],['Un décagone a ＿ côtés.','dix','déca veut dire dix'],
 ['Un tricératops a ＿ cornes.','trois','tri veut dire trois'],['Un bipède marche sur ＿ pieds.','deux','bi veut dire deux'],['Un quadrupède marche sur ＿ pattes.','quatre','quadru veut dire quatre'],['Dans un kilomètre, il y a ＿ mètres.','mille','kilo veut dire mille'],['Un trio, c’est ＿ musiciens.','trois','tri veut dire trois'],['Un duo, c’est ＿ musiciens.','deux','duo veut dire deux'],['Un octopode, comme la pieuvre, a ＿ bras.','huit','octo veut dire huit'],['Un hexapode, comme la fourmi, a ＿ pattes.','six','hexa veut dire six']];
// CM : [le mot, [premier morceau, son sens], [second morceau, son sens], ce que le mot veut dire]
const FRA_RACINES=[
 ['télescope',['télé','loin'],['scope','regarder'],'L’instrument pour regarder loin'],['microscope',['micro','petit'],['scope','regarder'],'L’instrument pour regarder ce qui est tout petit'],
 ['thermomètre',['thermo','chaleur'],['mètre','mesure'],'L’instrument qui mesure la chaleur'],['chronomètre',['chrono','temps'],['mètre','mesure'],'L’instrument qui mesure le temps'],
 ['astronaute',['astro','étoile'],['naute','marin'],'Le marin des étoiles'],['cosmonaute',['cosmo','univers'],['naute','marin'],'Le marin de l’univers'],
 ['téléphone',['télé','loin'],['phone','voix'],'L’appareil qui porte la voix au loin'],['microphone',['micro','petit'],['phone','voix'],'L’appareil qui grossit les petites voix'],
 ['photographie',['photo','lumière'],['graphie','écrire'],'L’art d’écrire avec la lumière'],['géographie',['géo','Terre'],['graphie','écrire'],'La science qui décrit la Terre'],
 ['dinosaure',['dino','terrible'],['saure','lézard'],'Le terrible lézard'],['hélicoptère',['hélico','spirale'],['ptère','aile'],'L’aile en spirale'],
 ['hippopotame',['hippo','cheval'],['potame','fleuve'],'Le cheval du fleuve'],['rhinocéros',['rhino','nez'],['céros','corne'],'La corne sur le nez'],
 ['kilomètre',['kilo','mille'],['mètre','mesure'],'Mille mètres'],['polygone',['poly','plusieurs'],['gone','angle'],'La figure à plusieurs angles'],
 ['hexagone',['hexa','six'],['gone','angle'],'La figure à six angles'],['hémisphère',['hémi','moitié'],['sphère','boule'],'La moitié d’une boule']];

/* ---------- Les mots jumeaux ---------- */
// GS et CP : de petits mots dictés dans leur phrase, [la phrase, le mot]
const FRA_OUTILS=[
 [['Bip a un sabre.','a'],['Papa et maman.','et'],['On joue dehors.','on'],['Un chat ou un chien ?','ou'],['Il se cache.','se'],['Ce robot est drôle.','ce'],['Bip range sa lampe.','sa'],['La Lune brille.','la'],['Aube a faim.','a'],['Le jour et la nuit.','et']],
 [['Le chat est gris.','est'],['Ils ont faim.','ont'],['Bip range son sabre.','son'],['Les étoiles sont loin.','sont'],['Regarde ces étoiles !','ces'],['Bip aime ses amis.','ses'],['Mes amis arrivent.','mes'],['Il est petit, mais fort.','mais'],['La Lune est ronde.','est'],['Les robots ont gagné.','ont'],['Pip cherche son ami.','son'],['Ils sont contents.','sont']]];
// à partir du CE1 : {c : les deux jumeaux, aide : l'astuce, p : [la phrase à trou, le bon mot]…}
const FRA_JUMEAUX=[null,null,
 [{c:['a','à'],aide:'Essaie de dire « avait » à la place. Si la phrase reste juste, c’est a, sans accent.',p:[['Bip ＿ un sabre.','a'],['Il va ＿ la base.','à'],['Elle ＿ faim.','a'],['Je pense ＿ toi.','à'],['Le robot ＿ froid.','a'],['On joue ＿ cache-cache.','à'],['Aube ＿ trois amis.','a'],['Bip parle ＿ Pip.','à'],['Il ＿ un vélo rouge.','a'],['Je vais ＿ l’école.','à']]},
  {c:['et','est'],aide:'Essaie de dire « était » à la place. Si la phrase reste juste, c’est est.',p:[['Bip ＿ un robot.','est'],['Bip ＿ Pip jouent.','et'],['La Lune ＿ ronde.','est'],['Le jour ＿ la nuit se suivent.','et'],['Mars ＿ rouge.','est'],['Un chat ＿ un chien jouent.','et'],['Il ＿ tard.','est'],['Papa ＿ maman arrivent.','et'],['Le ciel ＿ bleu.','est'],['Le Soleil ＿ une étoile.','est']]}],
 [{c:['on','ont'],aide:'Essaie de dire « il » à la place : si la phrase reste juste, c’est on. Avec « avaient », c’est ont.',p:[['＿ joue dehors.','on'],['Ils ＿ faim.','ont'],['Les robots ＿ gagné.','ont'],['＿ a vu une comète.','on'],['Elles ＿ trois cristaux.','ont'],['Ce soir, ＿ regarde la Lune.','on'],['Mes amis ＿ un vaisseau.','ont'],['Demain, ＿ ira sur Mars.','on']]},
  {c:['son','sont'],aide:'Essaie de dire « étaient » à la place. Si la phrase reste juste, c’est sont.',p:[['Bip range ＿ sabre.','son'],['Les étoiles ＿ loin.','sont'],['Ils ＿ contents.','sont'],['Pip cherche ＿ ami.','son'],['Les planètes ＿ rondes.','sont'],['Elle met ＿ casque.','son'],['Où ＿ mes cristaux ?','sont'],['Le robot perd ＿ boulon.','son']]}],
 [{c:['ou','où'],aide:'Essaie de dire « ou bien » à la place. Si la phrase reste juste, c’est ou, sans accent.',p:[['Tu veux une pomme ＿ une poire ?','ou'],['＿ est Bip ?','où'],['Je ne sais pas ＿ il va.','où'],['On va sur Mars ＿ sur la Lune ?','ou'],['＿ vas-tu ?','où'],['Fromage ＿ dessert ?','ou'],['Voici la base ＿ je dors.','où'],['Rouge ＿ bleu ?','ou']]},
  {c:['ce','se'],aide:'Devant un nom, c’est ce. Devant un verbe, c’est se.',p:[['＿ robot est drôle.','ce'],['Il ＿ cache.','se'],['Elle ＿ lève tôt.','se'],['＿ soir, on sort.','ce'],['Bip ＿ promène.','se'],['Regarde ＿ cratère !','ce'],['Le chat ＿ lave.','se'],['＿ cristal brille.','ce']]},
  {c:['la','là'],aide:'Là, avec un accent, montre un endroit : essaie de dire « ici » à la place.',p:[['Bip est ＿.','là'],['＿ Lune brille.','la'],['Pose le cristal ＿.','là'],['＿ fusée décolle.','la'],['Viens par ＿ !','là'],['Regarde ＿ comète !','la'],['Qui est ＿ ?','là'],['C’est ＿ que je dors.','là']]}],
 [{c:['c’est','s’est'],aide:'Essaie de dire « cela est » à la place. Si la phrase reste juste, c’est c’est, avec un c.',p:[['＿ une comète !','c’est'],['Il ＿ trompé.','s’est'],['Elle ＿ levée tôt.','s’est'],['＿ trop tard.','c’est'],['Bip ＿ caché.','s’est'],['＿ mon ami.','c’est'],['Le robot ＿ arrêté.','s’est'],['＿ la plus grosse planète.','c’est']]},
  {c:['peu','peut'],aide:'Essaie de dire « pouvait » à la place. Si la phrase reste juste, c’est peut.',p:[['Il ＿ venir.','peut'],['J’ai ＿ de temps.','peu'],['On ＿ voir Mars ce soir.','peut'],['Il mange ＿.','peu'],['Bip ＿ voler.','peut'],['Il y a ＿ d’air sur Mars.','peu'],['Elle ＿ t’aider.','peut'],['Un ＿ de patience !','peu']]},
  {c:['ça','sa'],aide:'Essaie de dire « cela » à la place. Si la phrase reste juste, c’est ça.',p:[['＿ fusée est prête.','sa'],['＿ brille !','ça'],['Regarde ＿ !','ça'],['Il prend ＿ lampe.','sa'],['＿ sent bon.','ça'],['Aube cherche ＿ maison.','sa'],['J’adore ＿ !','ça'],['Bip met ＿ cape.','sa']]},
  {c:['mes','mais'],aide:'Mes, ce sont les miens. Mais veut dire « pourtant ».',p:[['＿ amis arrivent.','mes'],['Il est petit, ＿ fort.','mais'],['J’ai perdu ＿ gants.','mes'],['Je veux bien, ＿ pas ce soir.','mais'],['Voici ＿ cristaux.','mes'],['C’est loin, ＿ c’est beau.','mais'],['＿ parents dorment.','mes'],['Il pleut, ＿ on sort.','mais']]}]];

/* ---------- Les temps ---------- */
// GS : [la phrase à trou, hier ou demain]
const FRA_HIER=[['＿, j’ai vu la Lune.','hier'],['＿, je verrai Mars.','demain'],['＿, on a joué.','hier'],['＿, on jouera.','demain'],['＿, il a plu.','hier'],['＿, il pleuvra.','demain'],['＿, j’ai mangé une pomme.','hier'],['＿, je mangerai une poire.','demain'],['＿, Bip a dormi.','hier'],['＿, Bip dormira.','demain']];
// des verbes réguliers en er, sans piège : [le verbe, la suite de la phrase, « avoir » si le passé composé se fait avec avoir]
const FRA_VERBES=[['regarder','la Lune',1],['jouer','avec Bip',1],['chanter','une chanson',1],['sauter','très haut',1],['danser','sur la Lune',1],['marcher','sur Mars',1],['parler','à Bip',1],['chercher','un cristal',1],['trouver','un trésor',1],['voler','dans le ciel',1],['compter','les étoiles',1],['dessiner','une comète',1],['porter','un casque',1],['rêver','de Saturne',1],['tourner','autour du Soleil',1],['écouter','la musique',1],['aimer','les étoiles',1],
 ['arriver','sur Mars',0],['entrer','dans la base',0],['tomber','dans le sable',0],['monter','dans la fusée',0],['rester','dans la fusée',0]];
const FRA_SUJETS=['je','tu','il','nous','vous','ils'];
const FRA_FIN={present:['e','es','e','ons','ez','ent'],futur:['ai','as','a','ons','ez','ont'],imparfait:['ais','ais','ait','ions','iez','aient']};
const FRA_ETRE=['suis','es','est','sommes','êtes','sont'],FRA_AVOIR=['ai','as','a','avons','avez','ont'];
// les futurs qui changent de radical : [le verbe, le radical du futur, la suite de la phrase]
const FRA_FUTURS=[['être','ser','sur Mars'],['avoir','aur','un vaisseau'],['aller','ir','sur la Lune'],['faire','fer','un gâteau'],['voir','verr','une comète'],['venir','viendr','avec Bip'],['pouvoir','pourr','voler']];
// « je » devient « j’ » devant une voyelle
const fraSujet=(p,suite)=>p===0&&/^[aeiouyéèêàâîôûh]/.test(suite)?'j’':FRA_SUJETS[p]+' ';

/* ---------- Les contraires ---------- */
// GS et CP : [le mot, son contraire, un mot qui n'est pas le contraire]
const FRA_CONTRAIRES=[['grand','petit','beau'],['chaud','froid','rond'],['jour','nuit','lune'],['haut','bas','loin'],['oui','non','et'],['dur','mou','sec'],['plein','vide','lourd'],['rapide','lent','fort'],['ouvert','fermé','cassé'],['propre','sale','beau'],['gentil','méchant','petit'],['long','court','rond'],['mouillé','sec','froid'],['lourd','léger','rouge']];
// CE1 à CM2 : [le mot, son contraire, l'aide]
const FRA_OPPOSES=[null,null,
 [['monter','descendre'],['ouvrir','fermer'],['entrer','sortir'],['avant','après'],['dedans','dehors'],['dessus','dessous'],['premier','dernier'],['début','fin'],['gagner','perdre'],['allumer','éteindre'],['jeune','vieux'],['vrai','faux'],['facile','difficile'],['tôt','tard'],['toujours','jamais'],['plus','moins'],['beaucoup','peu'],['arriver','partir'],['pousser','tirer'],['rire','pleurer']],
 [['possible','impossible','im'],['visible','invisible','in'],['connu','inconnu','in'],['utile','inutile','in'],['juste','injuste','in'],['pair','impair','im'],['parfait','imparfait','im'],['prudent','imprudent','im'],['patient','impatient','im'],['mobile','immobile','im'],['heureux','malheureux','mal'],['adroit','maladroit','mal'],['chance','malchance','mal'],['honnête','malhonnête','mal'],['faire','défaire','dé'],['coller','décoller','dé'],['brancher','débrancher','dé'],['boucher','déboucher','dé'],['plier','déplier','dé'],['bloquer','débloquer','dé']],
 [['lisible','illisible','il'],['légal','illégal','il'],['logique','illogique','il'],['régulier','irrégulier','ir'],['réel','irréel','ir'],['responsable','irresponsable','ir'],['ordre','désordre','dés'],['accord','désaccord','dés'],['agréable','désagréable','dés'],['obéir','désobéir','dés'],['habiller','déshabiller','dés'],['espoir','désespoir','dés'],['normal','anormal','a'],['habité','inhabité','in'],['attentif','inattentif','in'],['égal','inégal','in'],['exact','inexact','in'],['apparaître','disparaître','dis']],
 [['matière','antimatière'],['majuscule','minuscule'],['maximum','minimum'],['intérieur','extérieur'],['supérieur','inférieur'],['inclure','exclure'],['augmenter','diminuer'],['accélérer','ralentir'],['construire','détruire'],['attirer','repousser'],['transparent','opaque'],['avancer','reculer'],['croissant','décroissant'],['absent','présent'],['autoriser','interdire'],['multiplier','diviser'],['additionner','soustraire'],['horizontal','vertical'],['positif','négatif'],['nord','sud']]];
// « le contraire d’obéir », mais « le contraire de haut » et « de oui »
const fraDe=m=>(/^[aeiuyéèêàâîôûoh]/.test(m)&&m!=='haut'&&m!=='oui'?'d’':'de ')+m;
const FRA_PREFIXES={im:'Ajoute im devant le mot : devant m, b ou p, in devient im.',in:'Ajoute in devant le mot.',mal:'Ajoute mal devant le mot.','dé':'Ajoute dé devant le mot.',il:'Devant la lettre l, in devient il : ajoute il devant le mot.',ir:'Devant la lettre r, in devient ir : ajoute ir devant le mot.','dés':'Devant une voyelle ou un h muet, dé devient dés : ajoute dés devant le mot.',a:'Ajoute seulement la lettre a devant le mot.',dis:'Remplace le début du mot : ap devient dis.'};

/* ---------- Les questions : une échelle de 0 (GS) à 5 (CM2) par notion ----------
   Une question : {txt : la consigne ou la phrase, avec « ＿ » à la place de ce qu'il faut écrire ; say : ce que dit Bip ; rep : la réponse ;
   full : la phrase dite après la réponse ; aide : l'aide après une première erreur ; modele : des lettres montrées en gros (le mot à l'envers) ;
   choix : des étiquettes à choisir ; cases : le nombre de cases quand les étiquettes n'ont pas la même longueur ; donne : nombre de lettres offertes ;
   legende : des morceaux de mots et leur sens ; note : un petit rappel (« verbe : jouer ») ; long : vrai pour une question longue (jamais posée à la volée)} */
const FRA_GEN={
 envers(lv){const w=pick(FRA_ENVERS[lv]),petit=lv<=1;
  return{txt:petit?'Remets les lettres à l’endroit.':'Ce mot est à l’envers. Écris-le à l’endroit.',modele:[...w].reverse().join(''),
   say:petit?`Bip a écrit le mot ${w} à l’envers ! Remets les lettres à l’endroit : ${w}.`:'Ce mot est écrit à l’envers ! Lis-le de droite à gauche, et écris-le à l’endroit.',
   rep:w,full:`${fraMaj(w)} !`,aide:`Commence par la dernière lettre. C’est le mot ${w}.`}},
 phrase(lv){
  if(lv<=1){const[ph,mot]=pick(FRA_TROUS[lv]);return{txt:fraCache(ph,mot),say:`Écoute la phrase : ${ph} Écris le mot qui manque : ${mot}.`,rep:/^＿/.test(fraCache(ph,mot))?fraMaj(mot):mot,full:ph,aide:`Écoute encore : ${ph} Le mot qui manque est ${mot}.`}}
  const ph=pick(FRA_DICTEES[lv-2]);
  return{txt:'Écris la phrase que dit Bip.',say:`Écris la phrase : ${ph}`,rep:ph,full:ph,long:true,aide:`Écoute encore, mot par mot : ${ph.replace(/[.!?]/g,'').trim().split(' ').join(', ')}.${lv>=3?' Pense aux lettres muettes à la fin des mots.':''}`}},
 pluriel(lv){
  if(lv<=0){const[n,e,g]=pick(FRA_NOMS),un=g==='f'?'une':'un',plus=Math.random()<.5;
   return{txt:plus?`${e}${e}${e}  ＿ ${n}s`:`${e}  ＿ ${n}`,choix:[un,'des'],cases:3,say:`Regarde l’image. ${g==='f'?'Une seule':'Un seul'}, ou plusieurs ? Écris ${un}, ou des.`,rep:plus?'des':un,full:plus?`Des ${n}s.`:`${fraMaj(un)} ${n}.`,
    aide:plus?`Il y en a plusieurs : on dit des ${n}s.`:`Il y en a ${g==='f'?'une seule':'un seul'} : on dit ${un} ${n}.`}}
  if(lv===1){const[n,e,g]=pick(FRA_NOMS),un=g==='f'?'une':'un';
   return{txt:`${e} ${un} ${n}  →  ${e}${e} des ＿`,say:`${fraMaj(un)} ${n}. Quand il y en a plusieurs, on dit des ${n}s. Écris ${n}s, au pluriel.`,rep:n+'s',full:`Des ${n}s.`,aide:FRA_REGLES.s}}
  const[sing,plur,regle]=pick(FRA_PLURIELS[lv]),art=/^une? /.test(sing);
  return{txt:`${sing}  →  ${art?'des ':''}＿`,say:`${fraMaj(sing)}. Comment l’écrit-on au pluriel ?`,rep:plur,full:`${art?'Des ':''}${art?plur:fraMaj(plur)}.`,aide:FRA_REGLES[regle],...(regle==='grp'?{long:true}:{})}},
 savant(lv){
  if(lv<=0){const[grand,petit,indice]=pick(FRA_CACHES[0]);return{txt:'Quel petit mot se cache dedans ?',modele:grand,say:`Dans ${grand}, un petit mot se cache : ${indice}. Écris-le.`,rep:petit,full:`Dans ${grand}, il y a ${petit}.`,aide:`Regarde le début du mot. C’est ${petit}.`}}
  if(lv===1){const[grand,petit]=pick(FRA_CACHES[1]);return{txt:'Quel petit mot se cache à la fin ?',modele:grand,say:`Dans ${grand}, un petit mot se cache à la fin. Écris-le.`,rep:petit,full:`Dans ${grand}, il y a ${petit}.`,aide:`Regarde la fin du mot. C’est ${petit}.`}}
  if(lv===2){const[ph,mot]=pick(FRA_FAMILLES);return{txt:ph,say:`${ph.replace(/＿\.$/,'…')} Trouve le mot qui manque : il est de la même famille.`,rep:mot,full:ph.replace('＿',mot),aide:`Cherche un mot qui ressemble. Il commence par la lettre ${mot[0].toLowerCase()}.`}}
  if(lv===3){const[ph,mot,sens]=pick(FRA_NOMBRES);return{txt:ph,say:`${ph.replace('＿','combien de')} Écris le nombre en lettres.`.replace('.',' ?'),rep:mot,full:`${ph.replace('＿',mot)} Car ${sens}.`,aide:`Regarde le début du mot : ${sens}.`}}
  // « télescope » ne s'écrit pas comme télé + scope : on ne le fait jamais coller, on demande seulement le sens d'un morceau qu'on voit dans le mot
  const colle=x=>x[1][0]+x[2][0]===x[0],sens=lv===5&&Math.random()<.5,R=pick(FRA_RACINES.filter(x=>sens||colle(x))),[mot,a,b,def]=R,leg=x=>`${x[0]} = ${x[1]}`;
  const autre=pick(FRA_RACINES.filter(x=>x!==R&&![a[0],b[0]].includes(x[1][0])&&![a[0],b[0]].includes(x[2][0]))),trois=()=>shuffle([leg(a),leg(b),leg(pick([autre[1],autre[2]]))]);
  if(sens){const q=pick([a,b].filter(x=>mot.includes(x[0])));
   return{txt:`Dans ${mot}, « ${q[0]} » veut dire ＿.`,legende:trois(),say:`Dans le mot ${mot}, que veut dire le morceau ${q[0]} ? Cherche sur les étiquettes.`,rep:q[1],full:`Dans ${mot}, ${q[0]} veut dire ${q[1]}.`,aide:`Trouve l’étiquette qui commence par ${q[0]}.`}}
  return{txt:`${def} : ＿`,legende:lv===4?[leg(a),leg(b)]:trois(),say:`${def}. ${lv===4?'Colle les deux morceaux':'Choisis les deux bons morceaux, et colle-les'} pour écrire le mot.`,rep:mot,full:`${fraMaj(mot)} : ${a[0]} veut dire ${a[1]}, et ${b[0]} veut dire ${b[1]}.`,aide:`D’abord ${a[0]}, ensuite ${b[0]}.`}},
 jumeaux(lv){
  if(lv<=1){const[ph,mot]=pick(FRA_OUTILS[lv]),txt=fraCache(ph,mot);return{txt,say:`Écoute la phrase : ${ph} Écris le petit mot qui manque : ${mot}.`,rep:/^＿/.test(txt)?fraMaj(mot):mot,full:ph,aide:`Écoute encore : ${ph} Le mot qui manque est ${mot}.`}}
  const J=pick(FRA_JUMEAUX[lv]),[ph,mot]=pick(J.p),entiere=ph.replace('＿',mot),phrase=/^＿/.test(ph)?fraMaj(entiere):entiere,libre=J.c[0].length!==J.c[1].length;
  return{txt:ph,choix:J.c,...(libre?{cases:Math.max(J.c[0].length,J.c[1].length)}:{}),say:`${phrase} Regarde les deux étiquettes, et écris le bon mot.`,rep:/^＿/.test(ph)?fraMaj(mot):mot,full:phrase,aide:J.aide}},
 temps(lv){
  if(lv<=0){const[ph,mot]=pick(FRA_HIER),phrase=fraMaj(ph.replace('＿',mot));return{txt:ph,choix:['hier','demain'],cases:6,say:`${ph.replace('＿, ','').replace(/^./,c=>c.toUpperCase())} C’était hier, ou ce sera demain ? Écris le bon mot.`,rep:fraMaj(mot),full:phrase,aide:mot==='hier'?'C’est déjà fini : c’était hier.':'Ce n’est pas encore arrivé : ce sera demain.'}}
  const[v,suite,avoir]=pick(FRA_VERBES),rad=v.slice(0,-2),p=rint(0,5),S=fraSujet(p,v),conj=(t,q)=>t==='futur'?v+FRA_FIN.futur[q]:rad+FRA_FIN[t][q];
  // une phrase à compléter : avant le trou, la réponse, après le trou
  const Q=(avant,rep,apres,quoi,aide,extra)=>{const txt=`${avant}＿${apres}`;return{txt:fraMaj(txt),note:`verbe : ${v}`,say:`${fraMaj(avant+rep+apres)} Écris le verbe ${v} ${quoi}.`,rep,full:fraMaj(avant+rep+apres),aide,...extra}};
  if(lv===1){const[w,sw]=pick(FRA_VERBES.filter(x=>x[2])),rw=w.slice(0,-2),t=pick(['passé','présent','futur']),ph=t==='passé'?`Hier, j’ai ${rw}é ${sw}.`:t==='présent'?`Maintenant, ${fraSujet(0,w)}${rw}e ${sw}.`:`Demain, ${fraSujet(0,w)}${w}ai ${sw}.`;
   return{txt:ph,choix:['passé','présent','futur'],cases:7,say:`${ph} Est-ce le passé, le présent, ou le futur ? Écris le bon mot.`,rep:t,full:`${ph} C’est le ${t}.`,aide:'Hier, c’est le passé. Maintenant, c’est le présent. Demain, c’est le futur.'}}
  const fin=(t,q)=>`Avec ${FRA_SUJETS[q]}, le verbe finit par ${[...FRA_FIN[t][q]].join(', ')}.`;
  if(lv===2){const r=Math.random();
   if(r<.2)return{...Q(`Maintenant, ${fraSujet(p,FRA_ETRE[p])}`,FRA_ETRE[p],' sur la Lune.','',''),note:'verbe : être',say:`${fraMaj(`maintenant, ${fraSujet(p,FRA_ETRE[p])}${FRA_ETRE[p]} sur la Lune.`)} Écris le verbe être au présent.`,aide:`Le verbe être : je suis, tu es, il est, nous sommes, vous êtes, ils sont.`};
   if(r<.4)return{...Q(`Maintenant, ${fraSujet(p,FRA_AVOIR[p])}`,FRA_AVOIR[p],' un sabre.','',''),note:'verbe : avoir',say:`${fraMaj(`maintenant, ${fraSujet(p,FRA_AVOIR[p])}${FRA_AVOIR[p]} un sabre.`)} Écris le verbe avoir au présent.`,aide:`Le verbe avoir : j’ai, tu as, il a, nous avons, vous avez, ils ont.`};
   return Q(`Maintenant, ${S}`,conj('present',p),` ${suite}.`,'au présent',fin('present',p))}
  if(lv===3)return Math.random()<.6?Q(`Demain, ${S}`,conj('futur',p),` ${suite}.`,'au futur',`Au futur, on garde tout le verbe, ${v}, et on ajoute ${[...FRA_FIN.futur[p]].join(', ')}.`):Q(`Autrefois, ${S}`,conj('imparfait',p),` ${suite}.`,'à l’imparfait',fin('imparfait',p));
  if(lv===4){if(Math.random()<.5){const[vb,r2,s2]=pick(FRA_FUTURS),rep=r2+FRA_FIN.futur[p],av=`Demain, ${fraSujet(p,rep)}`;
    return{txt:fraMaj(`${av}＿ ${s2}.`),note:`verbe : ${vb}`,say:`${fraMaj(`${av}${rep} ${s2}.`)} Écris le verbe ${vb} au futur.`,rep,full:fraMaj(`${av}${rep} ${s2}.`),aide:`Au futur, le verbe ${vb} change : il commence par ${r2}.`}}
   const[v2,s2]=pick(FRA_VERBES.filter(x=>x[2])),aux=FRA_AVOIR[p],av=`Hier, ${fraSujet(p,aux)}${aux} `,rep=v2.slice(0,-2)+'é';
   return{txt:fraMaj(`${av}＿ ${s2}.`),note:`verbe : ${v2}`,say:`${fraMaj(`${av}${rep} ${s2}.`)} Écris le verbe ${v2} au passé composé.`,rep,full:fraMaj(`${av}${rep} ${s2}.`),aide:'Essaie de dire « vendu » à la place. Si la phrase reste juste, le verbe finit par é, avec un accent.'}}
  if(Math.random()<.5){const plur=Math.random()<.5,rep=rad+(plur?'èrent':'a');
   return{txt:`Ce jour-là, ${plur?'ils':'il'} ＿ ${suite}.`,note:`verbe : ${v}`,say:`Ce jour-là, ${plur?'ils':'il'} ${rep} ${suite}. Écris le verbe ${v} au passé simple.`,rep,full:`Ce jour-là, ${plur?'ils':'il'} ${rep} ${suite}.`,aide:plur?'Au passé simple, avec ils, le verbe finit par è, r, e, n, t.':'Au passé simple, avec il, le verbe finit par a.'}}
  const[v2,s2]=pick(FRA_VERBES.filter(x=>!x[2])),k=rint(0,3),suj=['il','elle','ils','elles'][k],rep=v2.slice(0,-2)+['é','ée','és','ées'][k],av=`Hier, ${suj} ${k<2?'est':'sont'} `;
  return{txt:fraMaj(`${av}＿ ${s2}.`),note:`verbe : ${v2}`,say:`${fraMaj(`${av}${rep} ${s2}.`)} Écris le verbe ${v2}, et pense à l’accord.`,rep,full:fraMaj(`${av}${rep} ${s2}.`),aide:'Avec être, le verbe s’accorde : un e pour elle, un s quand ils sont plusieurs.'}},
 contraire(lv){
  if(lv<=1){const C=pick(FRA_CONTRAIRES),sens=Math.random()<.5,mot=sens?C[0]:C[1],rep=sens?C[1]:C[0];
   if(lv<=0){const faux=C[2]===rep?C[0]:C[2],choix=shuffle([rep,faux]);return{txt:`Le contraire ${fraDe(mot)} : ＿`,choix,cases:Math.max(rep.length,faux.length),say:`Le contraire ${fraDe(mot)}, c’est ${choix[0]}, ou c’est ${choix[1]} ? Écris le bon mot.`,rep,full:`Le contraire ${fraDe(mot)}, c’est ${rep}.`,aide:`${fraMaj(mot)} et ${rep} sont des contraires.`}}
   return{txt:`Le contraire ${fraDe(mot)} : ＿`,donne:1,say:`Quel est le contraire ${fraDe(mot)} ? La première lettre est écrite.`,rep,full:`Le contraire ${fraDe(mot)}, c’est ${rep}.`,aide:`${fraMaj(mot)} et ${rep} sont des contraires.`}}
  const[mot,rep,pre]=pick(FRA_OPPOSES[lv]);
  return{txt:`Le contraire ${fraDe(mot)} : ＿`,say:`Quel est le contraire ${fraDe(mot)} ?${pre&&pre!=='dis'?' Ajoute un petit morceau devant le mot.':''}`,rep,full:`Le contraire ${fraDe(mot)}, c’est ${rep}.`,
   aide:pre?FRA_PREFIXES[pre]:`Le mot commence par la lettre ${rep[0]}, et il a ${rep.length} lettres.`}}};

/* ---------- La progression, à part de l'orthographe ---------- */
const fraS=()=>{const S=SAVE.fra&&typeof SAVE.fra==='object'?SAVE.fra:(SAVE.fra={});S.i=S.i&&typeof S.i==='object'?S.i:{};if(!Array.isArray(S.ecrits))S.ecrits=[];return S};
const fraDepart=()=>Math.max(0,M_CEIL[AGE()]-1),fraTop=()=>Math.min(5,M_CEIL[AGE()]+1);
// la fiche d'une notion : n (marche), s (réussites de suite), m (erreurs de suite), ok, err, o (jour où elle a été offerte)
function fraI(id){const S=fraS(),I=S.i[id]||(S.i[id]={n:fraDepart(),s:0,m:0,ok:0,err:0});I.n=Math.max(0,Math.min(I.n|0,fraTop()));return I}
const fraOuverts=()=>{const S=fraS();return FRA.filter(id=>S.i[id]&&S.i[id].o)};
function fraOuvre(id){if(!FRA.includes(id))return false;const I=fraI(id);if(I.o)return false;I.o=today();save();return true}
function fraAge(){const S=fraS();for(const id in S.i){S.i[id].n=fraDepart();S.i[id].s=0;S.i[id].m=0}}
const fraRecent=[];
// une question : fraQ('pluriel'), ou fraQ() pour une notion déjà offerte ; lv impose une marche (pour un monstre qui présente la notion)
function fraQ(id,lv){if(!FRA.includes(id)){const o=fraOuverts();id=pick(o.length?o:FRA)}const n=Number.isInteger(lv)?Math.max(0,Math.min(5,lv)):fraI(id).n;let F;
 for(let k=0;k<8;k++){F=FRA_GEN[id](n);if(!fraRecent.includes(id+F.txt+F.rep))break}
 fraRecent.push(id+F.txt+F.rep);if(fraRecent.length>8)fraRecent.shift();F.fra=id;F.lv=n;return F}
// la phrase du jour, quand le plan l'écrit entre guillemets : askQ({kind:'fr',F:fraDictee('J’ai trouvé une planète.','planète')}).
// Aux deux premières marches, l'enfant n'écrit qu'un mot (le plus court, puis « mot » ou le dernier) ; ensuite, la phrase entière.
// Une phrase de plus de 28 signes, ou qui ne se tape pas au clavier du jeu, rend une dictée ordinaire : jamais de carte impossible.
function fraDictee(ph,mot){
 ph=String(ph||'').replace(/'/g,'’').replace(/\s+/g,' ').trim();
 const tape=c=>'abcdefghijklmnopqrstuvwxyzéèêëàâîïôùûçœ'.includes(c),n=fraI('phrase').n,
  mots=ph.replace(/[.!?,]/g,' ').split(' ').filter(m=>m&&[...m.toLowerCase()].every(tape));
 if(ph.length<4||ph.length>28||!mots.length||!/[.!?]$/.test(ph)||![...ph.toLowerCase()].every(c=>tape(c)||' ’-.!?,'.includes(c)))return fraQ('phrase');
 let F;
 if(n<=1){const m=n<=0?mots.slice().sort((a,b)=>a.length-b.length)[0]:mots.includes(mot)?mot:mots[mots.length-1],t=fraCache(ph,m);
  F={txt:t,say:`Écoute la phrase : ${ph} Écris le mot qui manque : ${m}.`,rep:/^＿/.test(t)?fraMaj(m):m,full:ph,aide:`Écoute encore : ${ph} Le mot qui manque est ${m}.`}}
 else F={txt:'Écris la phrase que dit Bip.',say:`Écris la phrase : ${ph}`,rep:ph,full:ph,long:true,aide:`Écoute encore, mot par mot : ${ph.replace(/[.!?,]/g,'').trim().split(' ').join(', ')}.${n>=3?' Pense aux lettres muettes à la fin des mots.':''}`};
 F.fra='phrase';F.lv=n;return F}
// de temps en temps, à la place d'un mot, Bip ressort une notion déjà offerte, la moins vue d'abord ; court : jamais de phrase entière à la volée
function fraAuto(court){let o=fraOuverts();if(court)o=o.filter(id=>id!=='phrase'||fraI(id).n<2);if(!o.length||Math.random()>=.15)return null;const S=fraS(),vus=id=>S.i[id].ok+S.i[id].err,id=Math.random()<.6?o.slice().sort((a,b)=>vus(a)-vus(b))[0]:pick(o);
 for(let k=0;k<6;k++){const F=fraQ(id);if(!court||!F.long)return F}return null}
// trois réussites de suite du premier coup : la marche suivante ; deux erreurs de suite : la marche d'avant. Jamais au-dessus du plafond de l'âge.
function fraResult(F,first){const I=fraI(F.fra),ici=F.lv===I.n;
 if(first){I.ok++;I.m=0;if(ici&&++I.s>=3&&I.n<fraTop()){I.n++;I.s=0;setTimeout(()=>toast(`🎉 ${FRA_NOM[F.fra][0]} Nouveau défi : ${FRA_NIV[F.fra][I.n]}`),900)}}
 else{I.err++;I.s=0;if(ici&&++I.m>=2&&I.n>0){I.n--;I.m=0}}
 save()}

/* ---------- La carte : des cases, le clavier des lettres ---------- */
const fraLettre=c=>/[a-zàâäéèêëîïôöùûüçœ]/.test(c);
// les cases d'une réponse : une par lettre (maj : écrite en majuscule) ; espaces, apostrophes, traits d'union et ponctuation sont déjà écrits
function fraCases(F){if(F.cases)return Array.from({length:F.cases},(_,i)=>({ch:'',v:'',maj:!i&&F.rep[0]!==F.rep[0].toLowerCase()}));
 const C=[...F.rep.replace(/'/g,'’')].map(c0=>{const c=c0.toLowerCase();return fraLettre(c)?{ch:c,v:'',maj:c0!==c}:{ch:c0,v:c0,fixed:true}});
 for(let i=0,n=0;i<C.length&&n<(F.donne||0);i++)if(!C[i].fixed){C[i].v=C[i].ch;C[i].lock=C[i].given=true;n++}
 return C}
// ce qu'il faut avoir tapé : les lettres, en minuscules
const fraBut=F=>F.cases?[...F.rep.toLowerCase()].filter(fraLettre).join(''):[...F.rep.replace(/'/g,'’')].map(c=>c.toLowerCase()).join('');
function askFra(o){
 const F=o.F||fraQ(),cells=fraCases(F),libre=!!F.cases,but=fraBut(F),accents=/[^a-z]/.test([...(F.choix||[]),F.rep].join('').toLowerCase().replace(/[^a-zàâäéèêëîïôöùûüçœ]/g,''));
 const texte=t=>esc(t).replace(/＿/g,'<u>＿＿＿</u>');
 // les cases, groupées par mot pour qu'un mot ne soit jamais coupé en fin de ligne
 const boxes=()=>{let h='',mot='';const ferme=()=>{if(mot){h+=`<span class="amot">${mot}</span>`;mot=''}};
  cells.forEach((c,i)=>{if(c.fixed&&c.ch===' '){ferme();h+='<i class="aesp"></i>'}else mot+=`<div class="abox${c.fixed?' fixed':''}${c.maj?' maj':''}" data-i="${i}">${esc(c.v)}</div>`});ferme();return h};
 const m=askShell(o,`<p class="sonl">${FRA_NOM[F.fra][0]} ${esc(FRA_NOM[F.fra][1])}</p>${F.modele?`<div class="fram">${[...F.modele].map(c=>`<b>${esc(c)}</b>`).join('')}</div>`:''}
  ${F.legende?`<div class="frac leg">${F.legende.map(c=>`<span>${esc(c)}</span>`).join('')}</div>`:''}<p class="fraq">${texte(F.txt)}${F.note?` <small>(${esc(F.note)})</small>`:''}</p>
  ${F.choix?`<div class="frac">${F.choix.map(c=>`<span>${esc(c)}</span>`).join('')}</div>`:''}<div class="acopy hide" id="aCopy"></div><div class="aboxes${cells.length>14?' serre':''}" id="aB">${boxes()}</div>
  <div class="kb wait" id="aKb">${KB_ROWS.map((r,ri)=>ri===3&&!accents?'':`<div class="krow">${[...r].map(c=>`<button class="key" data-k="${c}">${c}</button>`).join('')}${ri===2?'<button class="key del" data-k="⌫">⌫</button><button class="key ok inl" data-k="✓" disabled>✓</button>':''}</div>`).join('')}
   <div class="krow okrow"><button class="key ok wide" data-k="✓" disabled>✓ Vérifier</button></div></div>`);
 const card=m.querySelector('.card.ask');card.classList.add('fra');const $a=s=>card.querySelector(s)||document.createElement('div');
 const S={tries:0,copy:false,shown:false,busy:false,done:false,taps:[],dizzy:0,frappe:0};
 askCur={kind:'fr',ans:but,F,libre,get shown(){return S.shown}};
 const saisi=()=>libre?cells.map(c=>c.v).join(''):cells.map(c=>c.v.toLowerCase()).join('');
 const draw=()=>{card.querySelectorAll('.abox').forEach(b=>{const c=cells[+b.dataset.i];b.textContent=c.v;b.classList.toggle('on',!!c.v&&!c.fixed);b.classList.toggle('good',!!(c.given||c.lock)||S.done&&!!c.v)});
  const nx=cells.findIndex(c=>!c.v);card.querySelectorAll('.abox').forEach(b=>b.classList.toggle('next',+b.dataset.i===nx));card.querySelectorAll('.key.ok').forEach(b=>b.disabled=libre?!cells[0].v:nx>=0)};
 const show=()=>{if(S.shown||!card.isConnected)return;S.shown=true;$a('#aKb').classList.remove('wait');draw()};
 const dis=()=>speak(F.say);dis();setTimeout(show,Math.min(3600,900+F.say.length*40));$a('#aSay').onclick=()=>{SFX.tap();dis()};
 const spam=()=>{const now=performance.now();if(now<S.dizzy)return true;S.taps=S.taps.filter(t=>now-t<500);S.taps.push(now);
  if(!S.shown&&S.taps.length>=3){S.dizzy=now+2000;S.taps=[];$a('#aMsg').textContent='😵‍💫 Oh là là, tu as le tournis ! Écoute d’abord Bip…';speak('Écoute d’abord !');setTimeout(()=>{if(card.isConnected&&!S.shown)$a('#aMsg').textContent=''},2000);return true}
  return!S.shown};
 const vide=tout=>{cells.forEach(c=>{if(!c.fixed&&(tout?!c.given:!c.lock))c.v='';if(tout&&!c.given)c.lock=false});card.querySelectorAll('.abox').forEach(b=>b.classList.remove('bad',...(tout?['good']:[])));S.busy=false;draw()};
 const check=()=>{if(S.busy||S.done||(libre?!cells[0].v:cells.some(c=>!c.v)))return;
  if(saisi()===but){S.done=true;card.querySelectorAll('.abox').forEach(b=>{if(cells[+b.dataset.i].v)b.classList.add('good')});card.querySelectorAll('.key').forEach(b=>b.disabled=true);SFX.ok();burstDom();
   const okFirst=S.tries===0&&!S.copy;fraResult(F,okFirst);$a('#aMsg').textContent=okFirst?'Bravo !':'Bien joué !';speak((okFirst?pick(['Bravo ! ','Parfait ! ','Super ! ']):'Bien joué ! ')+F.full);askFinish(m,o,okFirst,{k:'fr',F},kh);return}
  SFX.no();S.busy=true;
  if(S.copy){$a('#aMsg').textContent='Regarde bien le modèle et recopie-le.';setTimeout(()=>{if(card.isConnected)vide(true)},1300);return}
  S.tries++;
  // les bonnes lettres restent (vertes), les autres partent ; avec des étiquettes de longueurs différentes, tout repart
  if(!libre)card.querySelectorAll('.abox').forEach(b=>{const c=cells[+b.dataset.i];if(c.fixed)return;const ok=c.v.toLowerCase()===c.ch;b.classList.add(ok?'good':'bad');if(ok)c.lock=true});
  if(S.tries>=2){S.copy=true;card.classList.add('copy');const cp=$a('#aCopy');cp.textContent=F.rep.replace(/'/g,'’');cp.classList.remove('hide');$a('#aMsg').textContent='Voici la réponse. Recopie-la lettre par lettre.';speak(`Voici la réponse : ${F.rep}${/[.!?]$/.test(F.rep)?'':'.'} Recopie-la.`);
   setTimeout(()=>{if(card.isConnected)vide(true)},1800);return}
  $a('#aMsg').textContent=F.aide||'Les lettres vertes sont justes. Corrige les autres !';speak('Presque ! '+(F.aide||'Les lettres vertes sont justes. Corrige les autres.'));
  setTimeout(()=>{if(card.isConnected)vide(libre)},1700)};
 const key=k=>{if(S.done||S.busy)return;if(spam())return;
  if(k==='✓'){check();return}
  if(k==='⌫'){for(let i=cells.length-1;i>=0;i--){const c=cells[i];if(c.v&&!c.fixed&&!c.lock){c.v='';break}}SFX.tap();draw();return}
  const i=cells.findIndex(c=>!c.v);if(i<0)return;cells[i].v=k;SFX.tap();draw();const t=performance.now(),vite=t-S.frappe<180;S.frappe=t;if(!vite)direLettre(k);
  if(!libre&&cells.every(c=>c.v)&&but.length<=3)setTimeout(check,250)};
 $a('#aKb').addEventListener('pointerdown',e=>{const b=e.target.closest('.key');if(!b||b.disabled)return;e.preventDefault();key(b.dataset.k)});
 const kh=e=>{if(!card.isConnected||$('modal').dataset.k!=='flash'){removeEventListener('keydown',kh);return}
  if(e.key==='Backspace'){e.preventDefault();key('⌫')}else if(e.key==='Enter')key('✓');else if(e.key.length===1&&/[a-zàâéèêëîïôùûçœ]/i.test(e.key))key(e.key.toLowerCase())};
 addEventListener('keydown',kh);
}

/* ---------- Écrire librement : un mot gentil, sa propre question ---------- */
// o : {titre, consigne (écrite), dit (parlée), garde : l'étiquette montrée aux parents, min, max, fin : texte => …}. Rien n'est juste ou faux : la phrase est gardée dans SAVE.fra.ecrits.
function fraLibre(o){o=o||{};const max=o.max||48,min=o.min||2;let t='';
 const m=openModal(`<div class="card ask fra"><div class="ctop"><span class="tag">${esc(o.titre||'✍️ À toi d’écrire')}</span><button class="say" id="aSay" aria-label="Écouter">🔊</button></div>
  <p class="fraq">${esc(o.consigne||'Écris ce que tu veux.')}</p><div class="fral" id="fL"></div>
  <div class="kb" id="aKb">${KB_ROWS.map((r,ri)=>`<div class="krow">${[...r].map(c=>`<button class="key" data-k="${c}">${c}</button>`).join('')}${ri===2?'<button class="key" data-k="’">’</button><button class="key" data-k="?">?</button><button class="key del" data-k="⌫">⌫</button>':''}</div>`).join('')}
   <div class="krow"><button class="key wide" data-k=" ">espace</button><button class="key ok wide" data-k="✓" disabled>✓ J’ai fini</button></div></div><p class="amsg" id="aMsg"></p></div>`,'libre');
 const L=m.querySelector('#fL'),ok=m.querySelector('.key.ok'),dis=()=>speak(o.dit||o.consigne||'Écris ce que tu veux.');
 const draw=()=>{L.textContent=t?fraMaj(t):'';L.classList.toggle('vide',!t);ok.disabled=t.replace(/[^a-zàâäéèêëîïôöùûüçœ]/g,'').length<min};
 const key=k=>{if(k==='✓'){if(ok.disabled)return;removeEventListener('keydown',kh);const S=fraS(),texte=fraMaj(t.trim());S.ecrits.push({j:today(),q:String(o.garde||o.titre||'').slice(0,60),t:texte});while(S.ecrits.length>30)S.ecrits.shift();save();
    SFX.ok();closeModal();o.fin&&o.fin(texte);return}
  if(k==='⌫')t=t.slice(0,-1);else if(t.length<max&&!(k===' '&&(!t||t.endsWith(' '))))t+=k;SFX.tap();draw()};
 m.querySelector('#aKb').addEventListener('pointerdown',e=>{const b=e.target.closest('.key');if(!b||b.disabled)return;e.preventDefault();key(b.dataset.k)});
 const kh=e=>{if(!L.isConnected||$('modal').dataset.k!=='libre'){removeEventListener('keydown',kh);return}
  if(e.key==='Backspace'){e.preventDefault();key('⌫')}else if(e.key==='Enter')key('✓');else if(e.key===' '){e.preventDefault();key(' ')}else if(e.key==="'"||e.key==='’')key('’');else if(e.key==='?')key('?');else if(e.key.length===1&&/[a-zàâéèêëîïôùûçœ]/i.test(e.key))key(e.key.toLowerCase())};
 addEventListener('keydown',kh);m.querySelector('#aSay').onclick=()=>{SFX.tap();dis()};dis();draw()}

/* ---------- Le carnet, pour s'entraîner ---------- */
function fraCarnet(retour){const o=fraOuverts();retour=typeof retour==='function'?retour:()=>{if(state==='menu')showMenu()};$('bParents').classList.add('hide');
 const m=openModal(`<div class="card"><div class="ctop"><span class="tag">📒 Le carnet de français · ${o.length} sur ${FRA.length}</span><button class="x" id="fcX">✕</button></div>
  <h2>Les pages de Bip</h2>
  <div class="arche mesb">${FRA.map(id=>o.includes(id)?`<button class="mesi" data-i="${id}"><em>${FRA_NOM[id][0]}</em><b>${FRA_NOM[id][1]}</b><br>${FRA_NIV[id][fraI(id).n]}</button>`:`<div class="vide"><em>${FRA_NOM[id][0]}</em>?</div>`).join('')}</div>
  <p class="instr">Touche une page pour t’entraîner : trois questions, sans chrono.</p></div>`,'carnet');
 m.querySelector('#fcX').onclick=()=>{SFX.tap();closeModal();retour()};
 m.querySelectorAll('.mesi').forEach(b=>b.onclick=()=>{SFX.tap();const id=b.dataset.i;let i=0;
  const suite=()=>{if(i>=3)return fraCarnet(retour);askQ({kind:'fr',F:fraQ(id),title:`${FRA_NOM[id][0]} ${FRA_NOM[id][1]}`,prog:[i,3],done:()=>{i++;setTimeout(suite,450)}})};closeModal();suite()});
}
jeuTest({FRA,FRA_GEN,FRA_NOM,FRA_NIV,fraQ,fraDictee,fraOuvre,fraOuverts,fraAuto,fraResult,fraI,fraS,fraAge,fraLibre,fraCarnet,askFra});
