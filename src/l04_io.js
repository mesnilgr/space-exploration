/* ================= IO, LA LUNE VOLCANIQUE DE JUPITER (jour 23, 31 décembre 2026) =================
   Quatrième lieu sur gabarit (voir src/l00_lieux.js). Io est une vraie lune : la Comète se pose sur son sol jaune.
   Dans le ciel noir : Jupiter, énorme, avec ses bandes et sa Grande Tache rouge, et Europe, la petite lune blanche (jour 22).
   Le sol : jaune vif, avec des taches rouge-brun et des coulées de lave noires (la NASA dit qu'Io est jaune vif, à cause du soufre
   et de la roche fondue). Des volcans partout : le monstre du jour en apporte quelques-uns de plus (src/m23_volcanix.js).
   Dans le jeu, la lave ne fait jamais de mal : on rebondit, les fesses qui fument. Sur la vraie Io, personne ne pourrait marcher.
   La pesanteur d'Io est proche de celle de notre Lune (Io est un peu plus grande) : grav 7 (6.5 sur la Lune dans le jeu).
   Les zones plates : la plaine de lave (épreuve 1), les pierres des suites (épreuve 2), les trois petits volcans (épreuve 3),
   puis le repaire de Volcanix et son arène.
   Faits relus le 31 décembre 2026 sur les pages « Io: Facts » (science.nasa.gov/jupiter/jupiter-moons/io/facts)
   et « Io » (science.nasa.gov/jupiter/jupiter-moons/io) de la NASA, et « Io in True Color » (APOD, 11 décembre 2022). */
lieuDef('io',{
 nom:'Io',titre:'Io',sur:'sur Io',de:'d’Io',em:'🌋',
 cap:'Cap sur Io, la lune volcanique de Jupiter ! Attention, ça fume.',
 mission:'Mission Io : la lune des volcans !',
 // jour 23 du premier plan : la bille s'ouvre le jour de la release
 ouvre:'2026-12-31',charge:['Arrivée sur Io…','linear-gradient(#2a1206,#e8c84a)'],
 // une nouvelle petite bille jaune, rangée après Jupiter (juste après Europe)
 gal:{n:'Io',le:'Io',c:'#e8d25a',s:30,avant:'Saturne'},
 // pas d'air (seulement une atmosphère très mince) : un ciel noir étoilé, un petit Soleil
 ciel:['#1e1408','#030205'],brume:[0x1a1008,300,1300],hemi:[0xfff0c8,0x7a4a20,1],soleil:[0xfff2dc,2],disque:[5,0xfff6dc],etoiles:true,
 astres:[
  {r:230,pos:[380,360,-620],c:['#ecd9b8','#c98d5a','#f5ead6','#b7744a','#dcc19a'],penche:-.08},// Jupiter, encore plus grosse que depuis Europe
  {plat:true,r:17,pos:[318,260,-536],c:'#c4502f'},// sa Grande Tache rouge, posée sur le disque de Jupiter
  {r:9,pos:[-520,430,-480],c:['#efe6d6','#c9b49a','#f7f1e6']}// Europe, la lune de glace
 ],
 // le sol : jaune soufre, jaune clair, taches rouge-brun, coulées noires
 sol:['#d9b93a','#f2e27a','#9a3a1c','#2a1a12'],carte:'#e0c85a',roches:[150,0x5a3a22],relief:.8,crateres:[[120,30,14],[-125,-30,12],[20,135,10]],grav:7,
 // la plaine de lave, les pierres des suites, les trois petits volcans, le repaire et son arène
 plats:[[-45,-90,30],[85,-40,18],[-95,40,20],[62,105,30]],
 balises:[[-28,-22],[30,-24],[-40,22],[130,-90],[-140,-60],[10,-140],[-60,120],[140,40]],
 robots:[[110,-110],[-110,-110],[-130,110],[130,-10],[0,80]]
});
//==== LIEU io ====
lieuRaconte({
 histoire:'Io, une lune de Jupiter, est couverte de volcans. L’un d’eux éternue des nuages jaunes… C’est Volcanix, le cracheur de soufre, et il a chipé le thermos de chocolat chaud de Bip !',
 bienvenue:[
  `Bip bip ! Bienvenue sur Io${SAVE.name?', '+SAVE.name:''} ! C’est une lune de Jupiter, toute jaune. Regarde Jupiter, comme elle est énorme !`,
  'Ici, il y a des volcans partout ! Dans le jeu, la lave ne fait pas mal : on rebondit. Explore et lis les balises bleues !'],
 faits:[
  {t:'La reine des volcans',e:'🌋',s:'Io est le monde le plus volcanique de tout le système solaire.',m:'Elle a des centaines de volcans. Certains sont si forts qu’on les voit parfois depuis la Terre, avec de grands télescopes.'},
  {t:'Des fontaines de lave',e:'🔥',s:'Certains volcans d’Io lancent des fontaines de lave très haut.',m:'Ces fontaines montent à des dizaines de kilomètres de haut !'},
  {t:'Une lune jaune',e:'🟡',s:'Io est jaune vif. Ses couleurs viennent du soufre et de la roche fondue.',m:'Son atmosphère est très mince. Elle est faite surtout d’un gaz de soufre : le dioxyde de soufre.'},
  {t:'Presque comme la Lune',e:'🌕',s:'Io est juste un peu plus grande que notre Lune.',m:'Elle est environ quatre fois moins large que la Terre. C’est la troisième plus grande lune de Jupiter.'},
  {t:'Tirée de tous côtés',e:'🧲',s:'Jupiter tire très fort sur Io. Europe et Ganymède la tirent aussi.',m:'Son sol monte et descend jusqu’à 100 mètres ! Les plus grandes marées de la Terre font environ 18 mètres.'},
  {t:'Près de Jupiter',e:'🪐',s:'Io tourne autour de Jupiter, à 422 000 kilomètres d’elle.',m:'Jupiter lui arrache environ une tonne de matière chaque seconde.'},
  {t:'Une découverte de 1610',e:'🔭',s:'Le savant Galilée a découvert Io le 8 janvier 1610.',m:'En 1979, la sonde Voyager 1 a vu pour la première fois ses volcans en éruption.'},
  {t:'Presque pas de cratères',e:'✨',s:'Io n’a pas de grands cratères de météorites.',m:'Ses volcans la recouvrent sans arrêt de nouvelle roche, plus vite que les cailloux de l’espace ne la creusent.'}]
});
