/* ================= EUROPE, LA LUNE DE GLACE DE JUPITER (jour 22, 30 décembre 2026) =================
   Troisième lieu sur gabarit (voir src/l00_lieux.js). Europe est une vraie lune : la Comète se pose sur sa glace.
   Dans le ciel noir : Jupiter, énorme, avec ses bandes et sa Grande Tache rouge, et Io, la lune jaune (jour 23).
   Le sol : de la glace blanche, rayée de longues fissures brun-rouge (on les voit sur les photos des sondes). Ça glisse.
   Dessous, il y a sans doute un océan d'eau salée : personne ne l'a jamais vu. Dans le jeu, on y descend en forant la glace
   (src/m22_abyssou.js) ; cet océan-là est imaginé, et Bip le dit.
   La pesanteur d'Europe est un peu plus faible que celle de notre Lune : grav 5.3 (6.5 sur la Lune dans le jeu).
   Le côté sud (z de 72 à 152) est une grande zone plate : c'est là que le jeu dessine le fond de l'océan quand on plonge.
   Faits relus le 30 décembre 2026 sur la page « Europa: Facts » de la NASA (science.nasa.gov/jupiter/jupiter-moons/europa/europa-facts)
   et la page « Europa Clipper Mission Timeline » (science.nasa.gov/mission/europa-clipper/mission-timeline). */
lieuDef('europe',{
 nom:'Europe',titre:'Europe',sur:'sur Europe',de:'d’Europe',em:'🧊',
 cap:'Cap sur Europe, la lune de glace de Jupiter ! Sous sa glace se cache un océan.',
 mission:'Mission Europe : l’océan sous la glace !',
 // jour 22 du premier plan : la bille s'ouvre le jour de la release
 ouvre:'2026-12-30',charge:['Arrivée sur Europe…','linear-gradient(#0a1830,#a9c8de)'],
 // une nouvelle petite bille blanche, rangée juste après Jupiter
 gal:{n:'Europe',le:'Europe',c:'#e6dccd',s:30,avant:'Saturne'},
 // pas d'air : un ciel noir étoilé ; le Soleil est petit (Jupiter et ses lunes sont cinq fois plus loin du Soleil que la Terre)
 ciel:['#141a33','#020308'],brume:[0x0b1022,300,1300],hemi:[0xdde8ff,0x6a5a50,.95],soleil:[0xfff6e8,1.9],disque:[5,0xfff6dc],etoiles:true,
 astres:[
  {r:200,pos:[-420,330,-640],c:['#ecd9b8','#c98d5a','#f5ead6','#b7744a','#dcc19a'],penche:.05},// Jupiter, énorme
  {plat:true,r:15,pos:[-319,199,-518],c:'#c4502f'},// sa Grande Tache rouge, posée sur le disque de Jupiter
  {r:12,pos:[380,420,-520],c:['#e8d25a','#d9a83a','#f2e48a'],halo:'#fff2a0'}// Io, la lune jaune
 ],
 // la glace : blanc bleuté, taches beiges, et les fissures brun-rouge
 sol:['#cfd9df','#f2f6f8','#b8a690','#9a4a2c'],carte:'#dfe6ea',roches:[140,0xe6eef4],relief:.5,crateres:[[95,-95,12]],grav:5.3,glisse:true,
 // la foreuse (près de la Comète), et la grande zone plate du fond de l'océan
 plats:[[0,-46,12],[0,112,40]],
 balises:[[-34,-20],[36,-22],[-70,20],[80,10],[-110,-70],[120,-80],[-30,-120],[60,-120]],
 robots:[[110,-110],[-110,-110],[-130,40],[130,30],[-60,-70]]
});
//==== LIEU europe ====
lieuRaconte({
 histoire:'Europe, la lune de glace de Jupiter, cache sans doute un océan sous sa glace. Quelqu’un y fait des bulles en forme de cœur… et il a chipé la lampe de Bip !',
 bienvenue:[
  `Bip bip ! Bienvenue sur Europe${SAVE.name?', '+SAVE.name:''} ! C’est une lune de Jupiter. Regarde comme Jupiter est énorme dans le ciel !`,
  'Le sol est de la glace : attention, ça glisse ! Et dessous, il y a sans doute un océan. Explore et lis les balises bleues !'],
 faits:[
  {t:'Une lune de glace',e:'🧊',s:'Europe est une lune de Jupiter. Elle est couverte de glace.',m:'En 1972, des savants ont vu avec un télescope que sa surface est faite surtout de glace d’eau.'},
  {t:'Un peu plus petite',e:'🌕',s:'Europe est un peu plus petite que notre Lune.',m:'Elle mesure environ 3 100 kilomètres de large : à peu près les neuf dixièmes de notre Lune.'},
  {t:'Un océan caché',e:'🌊',s:'Sous sa glace, Europe cache sans doute un océan d’eau salée, tout autour de la lune.',m:'Les savants le pensent grâce aux mesures de la sonde Galileo. Personne ne l’a encore vu.'},
  {t:'Beaucoup d’eau',e:'💧',s:'Cet océan contiendrait peut-être deux fois plus d’eau que tous les océans de la Terre.',m:'Pourtant, Europe est environ quatre fois moins large que la Terre !'},
  {t:'Une glace épaisse',e:'⛏️',s:'Les savants pensent que la glace d’Europe est épaisse de 15 à 25 kilomètres.',m:'Dessous, l’océan serait profond de 60 à 150 kilomètres. Dans le jeu, le trou est bien plus court !'},
  {t:'Des fissures géantes',e:'〰️',s:'La glace d’Europe est rayée de longues fissures, souvent larges de 1 à 2 kilomètres.',m:'Certaines fissures sont longues de milliers de kilomètres.'},
  {t:'Le tour de Jupiter',e:'🪐',s:'Europe fait le tour de Jupiter en trois jours et demi.',m:'Elle montre toujours la même face à Jupiter, comme notre Lune avec la Terre.'},
  {t:'Une sonde en route',e:'🛰️',s:'La sonde Europa Clipper est partie de la Terre le 14 octobre 2024.',m:'Elle doit arriver près de Jupiter en 2030, puis passer près d’Europe des dizaines de fois.'}]
});
