# Chevaliers des Étoiles : Mars et la Lune

Jeu d'aventure 3D pour enfants de 5 à 11 ans, qui tourne dans le navigateur (three.js). Un jeune chevalier des étoiles explore Mars, fait disparaître des robots rigolos en pluie d'étoiles avec son épée de lumière, pilote un glisseur et récupère trois cristaux en épelant des mots, en programmant un droïde et en résolvant des calculs. La difficulté s'adapte à l'âge.

- Vue à la troisième personne, sans violence ni arme à feu
- Orthographe (7 niveaux), calcul (GS à CM2), programmation (4 niveaux)
- 6 coups d'épée à débloquer, 4 pouvoirs temporaires
- Faits réels sur Mars, espace parents protégé
- Tactile (joystick + gros boutons) et clavier (ZQSD/WASD, Espace, F, R, E)

## Jouer

En ligne : https://mesnilgr.github.io/space-exploration/ (avec GitHub Pages activé sur la branche `main`, dossier racine).

En local : ouvrir `index.html` dans un navigateur récent. Le fichier est autonome : three.js et les polices viennent d'un CDN.

## Construire

Le jeu est écrit en plusieurs fichiers dans `src/`, assemblés en un seul `index.html` à la racine (servi tel quel par GitHub Pages) :

```sh
./build.sh
```

| Fichier | Contenu |
| --- | --- |
| `src/head.html` | Styles et structure de la page |
| `src/edu.js` | Contenu pédagogique : mots, calculs, puzzles du droïde, faits sur Mars |
| `src/g1_world.js` | Rendu, terrain, modèles 3D, effets |
| `src/g2_play.js` | Lieux, robots, boss, course, héros, mission |
| `src/g2b_moves.js` | Coups d'épée, pouvoirs, boomerang, traînée |
| `src/g2m_lune.js` | La Lune : antenne radio, rochers flottants, base de Grisaille, empreintes, voyages |
| `src/g2s_survie.js` | Survie sur Mars : base, panneaux solaires, réserve d'oxygène, carnet de survie |
| `src/g2c_shared.js` | Progrès partagés avec les autres jeux (`mesnil.progres`) |
| `src/g3_ui.js` | Sons, voix, épreuves, menus, espace parents |
| `src/g2q_quetes.js` | Carnet de mission, questions éclair, Pip, coffres, déguisements, tremplins, Lumis |
| `src/g2d_jour.js` | Mission du jour : cristaux du jour et boss du jour (Professeur Tourbillon, puis les monstres amis à tour de rôle) |
| `src/m00_monstres.js` | Monstres du jour : système commun (film d’annonce, sessions, repaire, combat en 3 phases, Bestiaire, teaser) |
| `src/m02_glouglou.js` | Jour 2 : Glouglou, la limace mange-glace |
| `src/m03_bourrasque.js` | Jour 3 : Bourrasque, le dragon de poussière (tempête, boussole, messages radio, coup Tornade) |
| `src/m04_croquevis.js` | Jour 4 : Croquevis, le mangeur de boulons (détecteur chaud/froid, cage et droïde, course avec Pip, radar à glace) |
| `src/m05_magmatou.js` | Jour 5 : Magmatou, le chat de lave (tunnel de lave secret : rivière de lave et cristaux lumineux, portes aux suites de nombres, coffre rare à mémoire ; neige carbonique ; casque de pilote doré) |
| `src/m06_ronflor.js` | Jour 6 : Ronflor, le géant qui dort dans son volcan (volcan à trois étages et tremplins, éclats de cristal qui s’enfuient, sismomètre « 1, 2, 3, Ronflor ! », berceuse en rythme, ondes de ronflement, Z à éclater ; coussin-trampoline de la base) |
| `src/m07_megaronchon.js` | Jour 7 : Méga-Ronchon, la tour de tous les Ronchonbots (course du carburant chronométrée, réservoirs de la Comète à remplir en comptant, messagers et secret du Capitaine Grisaille, petites tours ; rang de Chevalier et décollage filmé) |
| `src/m08_chut.js` | Jour 8 : Chut, le voleur de sons, premier monstre de la Lune (bulles de sons dans les cratères, dôme à air et tambour silencieux, antennes radio ; combat contre un monstre invisible : empreintes, tas de poussière, sons renvoyés ; casque radio et voix rigolote de Bip) |
| `src/m09_cratator.js` | Jour 9 : Cratator, le crabe des cratères (roues qui rebondissent au ralenti, Pinçous et pilote automatique, course des cratères en buggy avec tremplins et chronos ; carapaces et joute en buggy ; le buggy lunaire) |
| `src/m10_phasou.js` | Jour 10 : Phasou, le monstre qui change de forme (pierres de phase dont le cristal n’apparaît qu’à la pleine lune, cercle des phases à remettre dans l’ordre, pages du calendrier qui flottent ; miroirs du cratère ; lampe-lune) |
| `src/m11_poussieron.js` | Jour 11 : Poussiéron, le mouton de poussière (site du premier pas : messages radio de la Terre et miroir laser, empreintes et nuages de poussière, plaque, Poussinet au sismomètre ; trampolines lunaires ; sticker du premier pas et coup Rebond) |
| `src/m12_meteorix.js` | Jour 12 : Météorix, la pluie de cailloux vivante (trois dômes-serres : Caillounets à renvoyer au ciel, champs de cratères tout neufs à compter, droïde porte-pile et mot de passe du bouclier ; gardiens et combat « tennis » dans son cratère ; raquette-épée et morceau de météorite à la base de Mars) |
| `src/g4_loop.js` | Caméra, mini-carte, boucle de jeu, démarrage |

La progression est sauvegardée dans le `localStorage` du navigateur (clé `etoiles.save`).

## Progrès partagés avec les autres jeux

Les jeux publiés sur `mesnilgr.github.io` partagent la mémoire du navigateur. Chacun écrit sa partie d'un résumé commun sous la clé `mesnil.progres`, et peut lire celle des autres. Rien ne quitte l'appareil.

```json
{ "v": 1, "age": 7, "maj": 1796856792375,
  "jeux": {
    "spelling-empires":       { "nom": "Spelling Empires",   "maj": 0, "mots":    { "fr:grenouille": { "mot": "grenouille", "lang": "fr", "ok": 1, "rate": 3 } } },
    "course-des-dragons":     { "nom": "Course des Dragons", "maj": 0, "calculs": { "7×8": { "txt": "7 × 8 = ?", "say": "7 fois 8 ?", "ans": 56, "ok": 1, "rate": 4 } } },
    "chevaliers-des-etoiles": { "nom": "Chevaliers des Étoiles", "maj": 0, "mots": {}, "calculs": {} } } }
```

Chevaliers des Étoiles reprend un mot ou un calcul quand il a été raté au moins une fois ailleurs et pas encore réussi deux fois ici : environ un cadenas sur trois et une question de calcul sur trois. Il propose aussi l'âge déjà connu, et l'espace parents affiche ce qui vient des autres jeux.

## Les mondes

Le jeu charge un seul monde à la fois, d'après la sauvegarde (`world` : `mars` ou `lune`). On voyage avec la Comète depuis la carte de la galaxie, une fois Mars libérée.

- **Mars** : base de survie (nettoyer les panneaux solaires avec l'Élan, réserve d'oxygène qui se remplit dans le dôme), camp des Ronchonbots et cadenas (orthographe), porte de la falaise (programmation du droïde), course du canyon (calcul), boss.
- **La Lune** : gravité six fois plus faible, Terre dans le ciel, empreintes qui restent. Camp des Rebondobots et cadenas (orthographe), antenne radio (lecture : messages à comprendre, 5 niveaux), rochers flottants à gravir en sautant, boss en scaphandre. Nouveau coup : le Saut comète (double saut).

La progression de Mars reste à la racine de la sauvegarde ; celle de la Lune est dans `lune`.

## Quêtes, questions éclair et mission du jour

- **Carnet de mission** (📜) : l’histoire, les étapes cochées et les quêtes en cours.
- **Question éclair** : Bip pose une petite question de calcul ou d’orthographe toutes les 45 secondes de jeu actif (adaptée au niveau réglé).
- **Quêtes bonus sur Mars** : Pip le petit rover et ses 3 roues, 5 coffres au trésor (déguisements, garde-robe 👕), tremplins jusqu’au sommet des mesas, 6 Lumis perdus à rassurer (une question chacun) et à ramener au nid.
- **Mission du jour** : sur chaque planète déjà libérée, 3 cristaux du jour apparaissent chaque jour (chacun gardé par une question), puis le **Professeur Tourbillon** arrive : on le frappe quand il a le tournis, avec une question entre chaque coup. Le battre libère la planète pour la journée ; les jours de suite sont comptés.

## Un monstre par jour

Chaque release apporte un monstre (personnage original) dans son propre fichier `src/mNN_nom.js`, branché sur le système commun de `src/m00_monstres.js` :

1. **L’annonce** : un petit film d’environ 20 secondes (bouton « Passer ») où Bip montre la silhouette du monstre, son cri et sa bêtise ; il vole quelque chose et file dans son repaire.
2. **Session 1** : trois épreuves différentes, chacune avec 2 à 4 questions de calcul, d’orthographe ou de lecture au niveau de l’enfant, toujours séparées par de l’action ; chaque épreuve donne un cristal.
3. **Session 2** : le repaire s’ouvre une fois les trois cristaux trouvés, au retour suivant (jeu rouvert au moins 30 min plus tard) ou après 15 min de jeu sur la session 1. Combat en 3 phases, chacune avec son truc ; une seule question par phase recharge l’épée (après le premier coup).
4. **Ami** : le monstre était juste grognon. Carte du Bestiaire 🐾 (avec un vrai fait scientifique), récompense, puis il rejoint les boss du jour de sa planète, à tour de rôle avec le Professeur Tourbillon.
5. **Teaser** : Bip montre l’ombre du monstre suivant.

La progression est dans `mon` (un objet par monstre) ; les anciennes sauvegardes reçoivent des valeurs par défaut. Depuis le jour 8, les monstres arrivent aussi sur la Lune : Chut vient le lendemain de Méga-Ronchon, dès qu’on se pose sur la Lune, et rejoint le Professeur Tourbillon comme boss du jour de la Lune. Cratator arrive le lendemain de Chut (aussitôt après lui en mode « Rejouer la mission ») ; son buggy lunaire reprend le pilotage du glisseur, avec des sauts au ralenti sur les tremplins. Phasou arrive le lendemain de Cratator (aussitôt après lui en mode « Rejouer la mission ») ; sa boule change de phase grâce à une petite matière qui éclaire une moitié de la sphère, comme le Soleil éclaire la Lune. Poussiéron arrive le lendemain de Phasou (aussitôt après lui en mode « Rejouer la mission ») ; son coup Rebond fait rebondir le chevalier après une Frappe-éclair, avec une deuxième onde de choc. Météorix arrive le lendemain de Poussiéron (aussitôt après lui en mode « Rejouer la mission ») ; sa raquette-épée se porte sur l’épée (nouvel emplacement « main » de la garde-robe), et son morceau de météorite est exposé à côté de la base de Mars.

| Jour | Monstre | Session 1 | Session 2 | Récompense | On apprend |
| --- | --- | --- | --- | --- | --- |
| 2 | 🐌 **Glouglou**, la limace mange-glace (Mars). Gag : elle rote des bulles gelées | Casser des blocs de glace dans 3 cratères en frappant le bloc qui porte la bonne réponse ; faire tourner le fondoir en rythme ; faire pousser la serre (besoins des plantes, noms de légumes) | Dans sa grotte de glace : couper ses bulles gelées, la faire éternuer avec l’Élan, couper ses trois pailles pour la dégonfler | Arrosoir-canon (déguisement : l’Élan arrose) et tomate géante à la serre | Il y a de la glace sous le sol de Mars ; une plante a besoin de lumière, d’eau et de chaleur |
| 3 | 🐉 **Bourrasque**, le dragon de poussière (Mars). Gag : quand il souffle, les Ronchonbots s’envolent comme des cerfs-volants ; il vole les lunettes de pilote de Bip | Guider la capsule de ravitaillement dans la tempête (parachute, rétrofusées, pieds) ; retrouver 3 balises météo à la boussole (Nord, Sud, Est, Ouest, droite, gauche) ; redresser 3 antennes relais avec l’Élan et lire les messages radio (la réponse s’écrit) | Couper 3 portes du vent, puis dans son arène : trouver le nuage où brillent ses yeux, frapper le bout de sa queue, souffler sa tornade avec l’Élan ; vol sur son dos | Coup Tornade (sauter, puis Élan) et lunettes de pilote (déguisement) | Certaines tempêtes de Mars couvrent presque toute la planète pendant des semaines ; on se pose sur Mars avec un parachute puis des rétrofusées |
| 4 | 🔩 **Croquevis**, le mangeur de boulons (Mars). Gag : il est si aimanté qu’il se colle tout seul au glisseur (et aux poteaux de métal) ; il croque le radar de Pip et recrache les pièces partout | Cache-cache dans 3 tas de ferraille avec le détecteur de Bip (chaud, froid, bips de plus en plus rapides) ; la cage : mot de passe à écrire, droïde à programmer, puis attraper la parabole qui s’enfuit ; course avec Pip à travers 6 arches jusqu’à la dernière pièce | Décoller 3 tours de Ronchonbots collés par ses aimants, puis devant sa casse : couper ses 3 aimants (il attire l’épée), l’esquiver quand il fonce pour qu’il se colle au poteau, le faire tourner comme une toupie avec l’Élan | Radar à glace de Pip (doré), Pip qui danse et klaxonne | Mars est rouge à cause de la rouille de sa poussière ; les rovers roulent très lentement (Curiosity : environ 4 cm par seconde au plus) |
| 5 | 🐈 **Magmatou**, le chat de lave (tunnel de lave secret, à l’est de Mars). Gag : il tousse… et PTOU ! il crache des pelotes de laine fumantes, même sur la tête de Bip ; tomber dans la lave fait fumer les fesses (sans jamais perdre de cœur) | Traverser la rivière de lave en sautant de pierre en pierre et allumer 3 cristaux lumineux (chacun fait sortir les pierres suivantes) ; ouvrir 3 portes aux énigmes (suites de nombres gravées, selon l’âge) en évitant les pelotes qui sortent de la chatière ; ouvrir le coffre rare en frappant les fissures dans l’ordre où elles brillent (deux fois) | Ramasser 3 blocs de neige carbonique dans la grotte froide, puis dans sa salle chaude : le refroidir avec l’Élan quand il bondit de rocher en rocher, lui renvoyer ses pelotes pour qu’il s’emmêle, attraper le bout de sa queue quand il fait sa toilette | Casque de pilote doré (déguisement) | Mars a de vrais tunnels creusés par d’anciennes coulées de lave (on voit les trous de leur plafond depuis l’espace) ; aux pôles de Mars, le gaz carbonique de l’air gèle en neige carbonique, bien plus froide que la glace d’eau |
| 6 | 😴 **Ronflor**, le géant somnambule en pyjama étoilé (volcan à l’ouest de Mars, près d’Olympus Mons). Gag : à chaque ronflement (RRRON… PSCHHH !), le volcan tremble et les Ronchonbots sautent en l’air ; l’un d’eux reste coincé sur son bonnet de nuit. Il prend le gros coussin tout neuf de Bip comme un doudou | Escalader le volcan : 3 tremplins bloqués par des pierres ponces (une question chacune) ; attraper 3 éclats de cristal que les ronflements font sauter et qui s’enfuient sur leurs petits pieds ; poser 3 capteurs du sismomètre près de sa tête en avançant seulement quand il ronfle (s’il ouvre un œil, on ne bouge plus, sinon PFFFOU !) | 3 pierres chantantes (les notes de sa berceuse), puis le réveil en douceur au sommet : jouer la berceuse en rythme sur la pierre-carillon, sauter par-dessus les ondes de ronflement puis éclater sa bulle de nez, éclater les Z avant qu’ils s’envolent | Coussin-trampoline géant à côté de la base | Olympus Mons est le plus haut volcan du système solaire (environ 22 km) ; la sonde InSight a enregistré plus de 1 300 séismes sur Mars |
| 7 | 🤖 **Méga-Ronchon**, la tour de tous les Ronchonbots, avec une couronne et un gros nez rouge (fort à l’est du camp). Gag : la tour éternue (ATCHOUUUM !), s’écroule en tas et se rempile dans le désordre, un robot à l’envers ; il vole les bidons de carburant de la Comète | Course du carburant : course du canyon chronométrée en glisseur (10 gouttes, 3 stations avec une question, chrono arrêté pendant la question, médaille d’or sous le temps cible) ; remplir les 3 réservoirs de la Comète : faire s’envoler les Ronchonbots assis dessus (épée ou Élan), puis compter les bidons (petits problèmes au niveau de l’enfant) ; attraper 3 Ronchonbots messagers : messages secrets du Capitaine Grisaille en hologramme, puis son secret en petit film (il voulait des tempêtes pour faire du surf) | 3 petites tours à faire tomber (combien de robots restent ?), puis devant le fort : le faire éternuer quand il se penche (Élan ou épée sur le nez), renvoyer ses boulons-boomerangs à l’épée, empêcher les petits robots de remonter ; une question par phase : combien de robots reste-t-il ? | Rang de Chevalier des Étoiles (affiché dans le menu) et décollage filmé de la Comète avec le plein | Pour quitter Mars, il faut environ 5 km par seconde, contre environ 11 sur la Terre ; sur Mars, on pèse environ deux fois et demie moins |
| 8 | 🤫 **Chut**, le voleur de sons (la Lune, cratère au nord de la Comète). Gag : il aspire le rire de Bip avec son bocal… et Bip rit en silence (il se secoue, mais rien ne sort !) ; il vole aussi le « ding » de la Comète et le « bip » de la radio | Attraper 3 bulles de sons qui flottent dans 3 cratères (sauter dedans), écouter le mot et l’écrire ; le dôme à air : frapper le tambour gris dehors (aucun son : pas d’air !), puis dans le dôme rejouer les suites de sons de Chut sur 3 tambours (3 manches) ; réveiller 3 antennes radio (un Rebondobot dort dessus) et résoudre leurs messages radio | 3 bulles de silence à éclater, puis dans son cratère, contre Chut devenu invisible : suivre ses empreintes qui brillent jusqu’à lui (il éternue de surprise), trouver le tas de poussière qui bouge, lui renvoyer à l’épée les sons qu’il lance ; une question par phase | Casque radio de Chut (déguisement) : quand on le porte, Bip a une voix rigolote ; le rire de Bip revient | Le son a besoin d’air pour voyager : dehors, sur la Lune, c’est le silence total ; les astronautes se parlent par radio, car les ondes radio traversent le vide |
| 9 | 🦀 **Cratator**, le crabe des cratères (la Lune, grand cratère à l’est). Gag : il claque des pinces… et se pince son propre derrière (« AÏE ! »), puis fait un saut géant au ralenti ; un pansement apparaît | Rattraper 3 roues du buggy qui rebondissent au ralenti (une question de longueurs chacune) ; chasser à l’épée les 2 Pinçous, ses bébés crabes (un mot pincé à écrire chacun), puis programmer le pilote automatique (droïde) ; la course des cratères en buggy : 8 anneaux, 3 tremplins (sauts au ralenti), 3 chronos (questions de durées), médaille d’or ou d’argent | Retourner 3 vieilles carapaces sur la pente du cratère (une question chacune), puis la joute en buggy : esquiver ses pinces quand il fonce (bande rouge), tourner autour de lui jusqu’au tournis, sauter par-dessus ses pinces avec un tremplin vert ; une question par phase | Le buggy lunaire, pour rouler partout sur la Lune (turbo et sauts au ralenti) | Sur la Lune, on pèse environ 6 fois moins que sur la Terre : on saute haut et on retombe lentement ; en 1971 et 1972, des astronautes ont roulé sur la Lune avec le Rover lunaire |
| 10 | 🌗 **Phasou**, le monstre qui change de forme (la Lune, grand cratère à l’ouest). Gag : il se fait tout fin en croissant pour se cacher dans un trou… et reste coincé, les petits pieds qui gigotent (PLOP !) ; il avale la lumière de la lampe de Bip | Frapper 3 pierres de phase pile à la pleine lune pour attraper leur éclat de cristal (une question chacune) ; le cercle des phases : frapper les lunes dans l’ordre, de la nouvelle lune à la pleine lune, puis dans l’autre sens quand la Lune décroît (un mot, puis une énigme de calendrier) ; attraper en sautant 3 pages du calendrier qui flottent au ralenti dans son cratère (énigmes de calendrier) | Nettoyer 3 miroirs poussiéreux (une question chacun), puis dans le cratère : allumer un miroir quand Phasou passe dans son rayon, allumer le miroir juste en face du trou où il est coincé, allumer les trois miroirs en même temps quand il flotte dans le ciel ; une question par phase | La lampe-lune (déguisement : une petite lune au-dessus de l’épaule qui éclaire la nuit) | La Lune fait le tour de ses phases en environ 29 jours et demi ; elle ne brille pas toute seule, c’est le Soleil qui l’éclaire |
| 11 | 🐑 **Poussiéron**, le mouton de poussière (la Lune, site du premier pas puis cratère au sud). Gag : il colle à tout ! En roulant sur le site, le miroir laser, la plaque et le sismomètre se collent sur sa laine… puis Bip, qui tourne avec lui la tête en bas ; POP, Bip est décollé, mais son antenne reste collée | Le miroir laser : 3 messages radio de la Terre à lire (drapeau de couleur à 5-6 ans, phrase à 7-8 ans, petite devinette à 9 ans et plus) pour trouver le bon tas de poussière, puis le laser part vers la Terre ; les empreintes du premier pas : souffler 3 nuages de poussière (un Poussinet se colle sur le casque : sauter deux fois), puis lire la plaque (l’année, ou combien d’années depuis 1969) ; attraper en 3 coups d’épée le Poussinet qui s’est sauvé avec le sismomètre | 3 trampolines lunaires à dépoussiérer, puis dans son cratère : se cacher derrière un trampoline pour qu’il roule dessus (BOING), le pousser sur un trampoline avec l’épée ou l’Élan, sauter (sur un trampoline) et le frapper en l’air ; une question par phase | Sticker du premier pas (juillet 1969), écusson à porter, et le coup Rebond | Premiers pas sur la Lune en juillet 1969 ; des miroirs posés là servent encore à mesurer la distance Terre-Lune au laser (aller-retour de la lumière : environ 2,5 secondes) ; la poussière de Lune colle à tout |
| 12 | ☄️ **Météorix**, la pluie de cailloux vivante (la Lune, trois dômes-serres au sud-est, puis son cratère). Gag : chaque caillou crie « Pardon ! » en tombant ; elle gobe les piles des boucliers des dômes (HIPS ! Pardon !) ; un Caillounet reste planté la tête en bas, les pieds qui gigotent | Le dôme 1 : renvoyer au ciel, à l’épée, les Caillounets qui tombent (cercle rouge, 6 cailloux, 3 questions) ; le dôme 2 : souffler la poussière de 3 champs de cratères tout neufs et les compter (en vrac à 5-6 ans, en groupes à 7-8 ans, en rangées à 9 ans et plus), puis décoincer le Caillounet ; le dôme 3 : programmer le droïde porte-pile, rattraper le Caillounet qui file avec la pile, écrire le mot de passe du bouclier, puis les cailloux rebondissent sur le bouclier (BOING ! Pardon !) | 3 Caillounets gardiens à renvoyer comme au tennis (une question chacun), puis le tennis dans son cratère : la renvoyer quand elle entre dans le cercle vert, un échange (deux fois de suite, plus vite), deux Caillounets puis elle ; une question par phase ; elle ralentit si on la rate | Raquette-épée (à porter) et morceau de météorite exposé à la base de Mars | Les cratères de la Lune viennent de météorites tombées pendant des milliards d’années ; sans air, rien ne les freine (sur la Terre, l’air les fait briller : les étoiles filantes) ; sans vent ni pluie, les cratères restent |

## Répondre au clavier

Plus de réponses à choisir au premier essai : toutes les questions s'écrivent (`src/g3k_clavier.js`).
- **Calcul** : pavé numérique, comme dans la Course des Dragons. Trois essais au clavier ; ensuite seulement 4 choix, puis 2 ; au 5e raté, la réponse est montrée et lue.
- **Orthographe** : une case par lettre et un clavier AZERTY avec accents, comme dans Spelling Empire. Les bonnes lettres restent en vert ; après 3 essais, le mot est montré et il faut le recopier.
- Le clavier ne s'allume qu'après la lecture de la question ; taper au hasard donne le tournis 2 secondes.
- Juste milieu (12 déc.) : question éclair toutes les 75 s ; au plus une question « moment » (glisseur, robots) par minute ; plus de question en descendant du glisseur ni après chaque coup sur Grisaille ; Tourbillon une question un coup sur deux. Questions rapides un niveau plus bas avec des mots courts ; 2 essais au clavier puis l'aide ; première lettre donnée jusqu'à 8 ans ; on redescend d'un niveau après 3 erreurs sur 5.
- Messages radio de la Lune : les réponses n'apparaissent qu'après le temps de lecture, et une erreur bloque 2,5 secondes.

## La Terre (16 déc. 2026)

Troisième monde, ouvert dès que Mars est libérée (galaxie depuis le vaisseau, ou espace parents) : `src/g2t_terre.js`.
- Monde : prairie, forêt, plage et mer à l'est, phare, ciel bleu et nuages ; gravité plus forte (on saute moins haut que sur Mars).
- Mission principale : camp des Ronchonbots dans la forêt (cadenas), plage à nettoyer (9 déchets à trier : poubelle jaune = emballages et papiers, verte = verre, marron = compost), jardin des abeilles (5 fleurs à planter, chacune avec une question), puis le Capitaine Grisaille en vacances (chapeau de paille, bouée canard).
- Missions bonus : 4 bébés tortues à guider jusqu'à la mer (récompense : masque et tuba), 4 arbres à planter sur la colline, 8 balises de faits sur la Terre, mission du jour avec le Professeur Tourbillon.
- Dans le code : `IS_MARS`, `IS_MOON`, `IS_EARTH` et `WV(mars, lune, terre)` ; les fonctions propres à Mars (base de survie, Pip, coffres, Lumis, monstres) testent `IS_MARS`.
