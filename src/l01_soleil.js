/* ================= LA STATION PARASOL, TOUT PRÈS DU SOLEIL (semaine du 11 janvier 2027) =================
   Premier lieu sur gabarit (voir src/l00_lieux.js). On ne peut pas se poser sur le Soleil : la Comète se pose sur une station inventée,
   un gros rocher noir qui reste à l'ombre d'un bouclier géant, le « parasol ». Dans le ciel, le parasol cache le Soleil : on ne voit
   que sa couronne de lumière, comme pendant une éclipse. C'est dit dans le jeu : la station est inventée, la sonde Parker est vraie.
   Ses monstres (semaine 1 de la saison 2) : Tachou, Coronette, Éruptor, Photonin, Monsieur Tout, puis l'Œuf le samedi.
   Faits relus le 27 décembre 2026 sur les pages « Sun » et « Parker Solar Probe » de Wikipédia (en anglais). */
lieuDef('soleil',{
 nom:'la station Parasol',titre:'Station Parasol',sur:'sur la station Parasol',de:'de la station Parasol',em:'☀️',
 cap:'Cap sur le Soleil ! Pas de panique : on se pose sur la station Parasol, bien à l’ombre.',
 mission:'Mission Parasol : tout près du Soleil, bien à l’ombre !',
 ouvre:'2027-01-11',charge:['Arrivée à la station Parasol…','linear-gradient(#050203,#7a3410)'],
 gal:{n:'Soleil',le:'le Soleil',c:'#ffc531',s:74,avant:'Mercure'},
 ciel:['#3b1606','#050203'],brume:[0x1c0a04,260,1200],hemi:[0xffd9a0,0x4a2a1a,1.25],soleil:[0xfff1c8,2.6],disque:[0,0xffffff],
 // le Soleil, énorme, et devant lui le parasol : il ne laisse passer que la couronne
 astres:[{plat:true,r:300,pos:[560,90,-760],c:'#ffd866',halo:'#ff9a2e'},{plat:true,r:262,pos:[504,81,-684],c:'#120a07'}],
 sol:['#4a3f3a','#6b5a4e','#2b2422','#ff8a3c'],carte:'#6b5a4e',roches:[220,0x3a302c],relief:.8,
 // cinq places pour les repaires et les épreuves de la semaine
 plats:[[-70,-60,16],[70,-70,16],[95,30,16],[-20,110,18],[-100,50,16]]
});
//==== LIEU soleil ====
lieuRaconte({
 histoire:'La station Parasol tourne tout près du Soleil, à l’abri d’un bouclier géant. Les monstres du Soleil ont trop chaud, trop froid ou le hoquet… deviens leur ami !',
 bienvenue:[
  `Bip bip ! Bienvenue à la station Parasol${SAVE.name?', '+SAVE.name:''} ! Ce grand disque noir, là-haut, c’est notre parasol. Derrière lui, le Soleil est énorme. On ne le regarde jamais en face : ici, on reste à l’ombre !`,
  'La station Parasol est inventée pour le jeu. Mais une vraie sonde, Parker, s’approche du Soleil derrière un bouclier. Explore et lis les balises bleues !'],
 faits:[
  {t:'Notre étoile',e:'⭐',s:'Le Soleil est une étoile, comme celles qu’on voit la nuit. C’est la plus proche de nous.',m:'Les autres étoiles sont si loin qu’on ne voit que de petits points de lumière.'},
  {t:'Une boule de gaz brûlant',e:'🔥',s:'Le Soleil n’a pas de sol : c’est une énorme boule de gaz très chaud.',m:'On ne peut pas s’y poser. C’est pour cela que, dans le jeu, la Comète se pose sur une station inventée.'},
  {t:'Énorme !',e:'🌍',s:'On pourrait aligner 109 Terres d’un bord à l’autre du Soleil.',m:'Et il faudrait plus d’un million de Terres pour le remplir.'},
  {t:'Très, très chaud',e:'🌡️',s:'À la surface du Soleil, il fait environ 5 500 degrés.',m:'Au centre, il fait environ 15 millions de degrés.'},
  {t:'Jamais en face',e:'🕶️',s:'On ne regarde jamais le Soleil en face : sa lumière abîme les yeux.',m:'Même des lunettes de soleil ne suffisent pas. Pour une éclipse, il faut des lunettes spéciales.'},
  {t:'Huit minutes de voyage',e:'💡',s:'La lumière du Soleil met un peu plus de 8 minutes pour arriver jusqu’à la Terre.',m:'Elle parcourt environ 150 millions de kilomètres.'},
  {t:'Un très vieux monsieur',e:'🎂',s:'Le Soleil a environ 4 milliards et demi d’années.',m:'Il brillera encore pendant des milliards d’années.'},
  {t:'La sonde Parker',e:'🛰️',s:'La sonde Parker est l’engin qui s’est le plus approché du Soleil : à environ 6 millions de kilomètres.',m:'Elle se protège derrière un bouclier, comme un parasol. C’est aussi l’engin le plus rapide jamais construit : 690 000 kilomètres par heure.'}]
});
