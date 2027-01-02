/* ================= LA STATION NIMBUS, AU-DESSUS DES NUAGES DE JUPITER (jour 21, 29 décembre 2026) =================
   Deuxième lieu sur gabarit (voir src/l00_lieux.js). Jupiter est une planète de gaz : elle n'a pas de vrai sol, on ne peut pas s'y poser.
   La Comète se pose donc sur une station inventée, un grand radeau volant qui flotte au-dessus des nuages. C'est dit dans le jeu :
   la station est inventée ; Jupiter, sa Grande Tache rouge et ses lunes sont vraies.
   Dans le ciel : la Grande Tache rouge au loin (un grand disque rouge orangé), Io (jaune) et Europe (blanche), les lunes des jours suivants.
   On y pèse plus lourd que sur la Terre : la pesanteur est la plus forte du jeu (on saute un peu moins haut).
   Monstres : le Grand Orage (jour 21), puis Roulette (jour 25, src/m25_roulette.js). Europe, Io et Ganymède auront leur propre lieu.
   Faits relus le 29 décembre 2026 sur la page « Facts about Jupiter » de l'ESA (esa.int, mission Juice) et la page « Jupiter Facts »
   de la NASA (science.nasa.gov/jupiter/facts). */
lieuDef('jupiter',{
 nom:'la station Nimbus',titre:'Station Nimbus',sur:'sur la station Nimbus',de:'de la station Nimbus',em:'⛈️',
 cap:'Cap sur Jupiter ! On ne peut pas s’y poser : on se pose sur la station Nimbus, au-dessus des nuages.',
 mission:'Mission Nimbus : au-dessus des nuages de Jupiter !',
 // jour 21 du premier plan : la bille s'ouvre le jour de la release
 ouvre:'2026-12-29',charge:['Arrivée à la station Nimbus…','linear-gradient(#3a2412,#d99a5c)'],
 // Jupiter est déjà dessinée dans « Ma galaxie » : sa bille devient ce lieu
 gal:{n:'Jupiter',le:'Jupiter'},
 // un ciel épais, couleur crème et caramel, sans étoiles ; le Soleil est petit (Jupiter est cinq fois plus loin que la Terre)
 ciel:['#ebbd86','#5a3420'],brume:[0xdca46a,170,860],hemi:[0xffe8c8,0x8a5a3a,1.15],soleil:[0xfff0d8,2],disque:[6,0xfff6dc],etoiles:false,
 astres:[
  {plat:true,r:130,pos:[-320,140,-860],c:'#c4502f',halo:'#ea8a55'},// la Grande Tache rouge, au loin
  {r:20,pos:[430,390,-640],c:['#e8d25a','#d9a83a','#f2e48a'],halo:'#fff2a0'},// Io, la lune jaune
  {r:16,pos:[-560,430,-470],c:['#efe6d6','#c9b49a','#f7f1e6']}// Europe, la lune de glace
 ],
 // le pont de la station : crème, avec des veines rouille comme les bandes de Jupiter
 sol:['#e2bf93','#f4e2c6','#b98458','#c65a36'],carte:'#ecd2ad',roches:[70,0xf2e6d2],blocs:[36,0xf6ead6],relief:.35,grav:28,
 // la piste des nuages (grande), les paratonnerres, les nuages des Orageons, le repaire
 // puis (jour 25) la grande roue de Roulette, ses dés, ses gobelets et son repaire
 plats:[[0,-95,40],[90,25,16],[-85,55,18],[62,108,16],[-95,-75,17],[100,-75,14],[-45,100,14],[124,58,20]],
 balises:[[-22,-24],[30,-26],[-40,20],[120,-40],[-120,-60],[140,-90],[-10,140],[-150,70]],
 robots:[[110,-110],[-110,-110],[-130,110],[120,130],[20,70]]
});
//==== LIEU jupiter ====
lieuRaconte({
 histoire:'La station Nimbus flotte au-dessus des nuages de Jupiter, la plus grosse planète. Un orage grognon gronde et fait des éclairs partout… deviens son ami !',
 bienvenue:[
  `Bip bip ! Bienvenue à la station Nimbus${SAVE.name?', '+SAVE.name:''} ! Jupiter est faite de gaz : on ne peut pas s’y poser. Alors on flotte au-dessus de ses nuages !`,
  'La station Nimbus est inventée pour le jeu. Mais Jupiter, sa Grande Tache rouge et ses lunes sont vraies. Explore et lis les balises bleues !'],
 faits:[
  {t:'La plus grosse planète',e:'🪐',s:'Jupiter est la plus grosse planète du système solaire.',m:'Plus de 1 300 Terres tiendraient dans une boule de la taille de Jupiter.'},
  {t:'Pas de sol',e:'☁️',s:'Jupiter est une géante faite surtout de gaz : elle n’a pas de vrai sol.',m:'Son air est fait surtout d’hydrogène et d’hélium. C’est pour cela que, dans le jeu, la station est inventée.'},
  {t:'La Grande Tache rouge',e:'🌀',s:'La Grande Tache rouge est une énorme tempête, plus grande que la Terre.',m:'Elle souffle depuis plusieurs siècles. Elle rétrécit un peu, mais elle reste plus grande que notre planète.'},
  {t:'Un vent terrible',e:'💨',s:'Dans la Grande Tache rouge, le vent souffle à environ 680 kilomètres par heure.',m:'C’est bien plus rapide qu’une voiture sur l’autoroute, et même qu’un train très rapide.'},
  {t:'Une journée courte',e:'⏰',s:'Sur Jupiter, une journée dure moins de 10 heures.',m:'C’est la planète qui tourne le plus vite sur elle-même. Ses journées sont les plus courtes du système solaire.'},
  {t:'Une longue année',e:'📅',s:'Jupiter met environ 12 ans à faire le tour du Soleil.',m:'Un enfant de 12 ans sur la Terre n’aurait qu’un an sur Jupiter !'},
  {t:'Tout est plus lourd',e:'🏋️',s:'Sur Jupiter, tout pèserait environ deux fois et demie plus lourd que sur la Terre.',m:'Dans le jeu aussi, sur la station, tu sautes un peu moins haut.'},
  {t:'Les quatre grandes lunes',e:'🌕',s:'Io, Europe, Ganymède et Callisto sont les quatre plus grosses lunes de Jupiter.',m:'La sonde Juice doit arriver près de Jupiter en 2031 pour étudier ses lunes glacées.'}]
});
