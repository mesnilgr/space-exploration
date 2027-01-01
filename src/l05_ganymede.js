/* ================= GANYMÈDE, LA PLUS GRANDE LUNE DE JUPITER (jour 24, 1er janvier 2027) =================
   Cinquième lieu sur gabarit (voir src/l00_lieux.js). Ganymède est une vraie lune : la Comète se pose sur sa glace.
   Dans le ciel noir : Jupiter, grosse mais un peu plus petite que depuis Io et Europe (Ganymède est plus loin d'elle, à environ
   1,07 million de kilomètres), et deux petites lunes : Io (jaune) et Europe (blanche).
   Le sol : la NASA dit qu'environ 40 % de Ganymède est sombre et plein de cratères, et 60 % plus clair, rayé de sillons.
   Ici : une glace gris-brun, des taches sombres et des veines claires (les sillons), quelques grands cratères plats.
   Ganymède est la seule lune connue qui a son propre champ magnétique : il fait briller des aurores près de ses pôles.
   Le monstre du jour (src/m24_aimantor.js) en accroche une, verte, dans le ciel.
   La pesanteur : un peu plus faible que sur notre Lune (environ 1,4 m/s² contre 1,6) : grav 5.7 (6.5 sur la Lune dans le jeu).
   Les zones plates : la chasse aux casseroles (épreuve 1), les aimants qui collent (épreuve 2), la course des pôles (épreuve 3),
   puis le repaire d'Aimantor et son arène.
   Faits relus le 1er janvier 2027 sur la page « Ganymede: Facts » de la NASA (science.nasa.gov/jupiter/jupiter-moons/ganymede/facts). */
lieuDef('ganymede',{
 nom:'Ganymède',titre:'Ganymède',sur:'sur Ganymède',de:'de Ganymède',em:'🧲',
 cap:'Cap sur Ganymède, la plus grande lune de tout le système solaire !',
 mission:'Mission Ganymède : la lune aimantée !',
 // jour 24 du premier plan : la bille s'ouvre le jour de la release
 ouvre:'2027-01-01',charge:['Arrivée sur Ganymède…','linear-gradient(#0a1020,#8fa3b8)'],
 // une nouvelle bille gris-bleu, un peu plus grosse que celles d'Io et d'Europe (c'est la plus grande lune), rangée juste après Io
 gal:{n:'Ganymède',le:'Ganymède',c:'#9aa6b4',s:34,avant:'Saturne'},
 // presque pas d'air (une atmosphère très mince d'oxygène) : un ciel noir étoilé, un petit Soleil
 ciel:['#121a2a','#02030a'],brume:[0x0e1422,300,1300],hemi:[0xdde8ff,0x4a4a58,.95],soleil:[0xfff4e6,2.1],disque:[5,0xfff6dc],etoiles:true,
 astres:[
  {r:170,pos:[420,330,-640],c:['#ecd9b8','#c98d5a','#f5ead6','#b7744a','#dcc19a'],penche:-.08},// Jupiter, un peu plus petite que depuis Io
  {plat:true,r:12,pos:[371,268,-567],c:'#c4502f'},// sa Grande Tache rouge, posée sur le disque de Jupiter
  {r:7,pos:[-480,400,-520],c:['#e8d25a','#c98a3a','#f2e27a']},// Io, la lune jaune
  {r:6,pos:[-300,470,-600],c:['#efe6d6','#c9b49a','#f7f1e6']}// Europe, la lune de glace
 ],
 // le sol : gris-brun, gris clair (les sillons), taches sombres, veines claires
 sol:['#8d8679','#c4c2bc','#4f4a42','#e2e4e6'],carte:'#a9a49a',roches:[170,0x6e675c],relief:.9,crateres:[[125,20,16],[-130,-20,13],[20,-140,12],[-20,140,10]],grav:5.7,
 // la chasse aux casseroles, les aimants qui collent, la course des pôles, le repaire et son arène
 plats:[[-55,-85,28],[88,-42,16],[-92,48,20],[62,105,30]],
 balises:[[-28,-22],[30,-24],[-40,22],[130,-95],[-140,-55],[10,-145],[-60,125],[140,45]],
 robots:[[110,-110],[-110,-110],[-130,110],[130,-10],[0,80]]
});
//==== LIEU ganymede ====
lieuRaconte({
 histoire:'Ganymède, la plus grande lune de Jupiter, a son propre aimant géant. Quelqu’un y attire toutes les casseroles… C’est Aimantor, le géant magnétique, et il est parti avec la marmite de soupe de Bip !',
 bienvenue:[
  `Bip bip ! Bienvenue sur Ganymède${SAVE.name?', '+SAVE.name:''} ! C’est la plus grande lune de tout le système solaire. Elle est même plus grande que la planète Mercure !`,
  'Regarde le ciel : Jupiter, et deux petites lunes, Io et Europe. Ici, il fait très, très froid. Explore et lis les balises bleues !'],
 faits:[
  {t:'La plus grande lune',e:'🏆',s:'Ganymède est la plus grande lune de tout le système solaire.',m:'Elle est plus grande que la planète Mercure et que Pluton. Elle mesure environ 5 260 kilomètres de large.'},
  {t:'Une lune aimantée',e:'🧲',s:'Ganymède est la seule lune connue qui a son propre champ magnétique, comme un aimant géant.',m:'La sonde Galileo l’a découvert en 1996. Ce champ magnétique se trouve à l’intérieur de celui de Jupiter.'},
  {t:'Des aurores',e:'🌌',s:'Son champ magnétique fait briller des aurores près de ses pôles nord et sud.',m:'Le télescope Hubble a vu ces aurores se balancer quand le champ magnétique de Jupiter change.'},
  {t:'Un océan caché',e:'🌊',s:'Sous sa glace, Ganymède cache sans doute un océan d’eau salée.',m:'Sa croûte de glace ferait environ 150 kilomètres d’épaisseur. Cet océan aurait plus d’eau que toute la surface de la Terre.'},
  {t:'Sombre et clair',e:'🌗',s:'Une partie du sol de Ganymède est sombre et pleine de cratères. Le reste est plus clair.',m:'Le sol clair est rayé de longs sillons. Certains montent à environ 700 mètres de haut.'},
  {t:'Un cœur de fer',e:'⚙️',s:'Au centre de Ganymède, il y a un cœur de fer. Autour : de la roche, puis de la glace.',m:'Le sol sur lequel tu marches est le haut de cette couche de glace.'},
  {t:'Un tour en une semaine',e:'🪐',s:'Ganymède fait le tour de Jupiter en un peu plus de 7 jours.',m:'Elle est à environ 1 070 000 kilomètres de Jupiter. Elle lui montre toujours la même face, comme la Lune à la Terre.'},
  {t:'Une découverte de 1610',e:'🔭',s:'Le savant Galilée a découvert Ganymède le 7 janvier 1610.',m:'En 2021, la sonde Juno est passée tout près et a photographié son sol.'}]
});
