// Construit par outils/construire.mjs à partir de src/ (commentaires retirés) : ne pas modifier à la main. Lieu « soleil ».
export default async function(NOYAU){
const {lieuRaconte}=NOYAU;

lieuRaconte({
 histoire:'La station Parasol tourne tout près du Soleil, à l’abri d’un bouclier géant. Les monstres du Soleil ont trop chaud, trop froid ou le hoquet… deviens leur ami !',
 bienvenue:[
  `Bip bip ! Bienvenue à la station Parasol${NOYAU.SAVE.name?', '+NOYAU.SAVE.name:''} ! Ce grand disque noir, là-haut, c’est notre parasol. Derrière lui, le Soleil est énorme. On ne le regarde jamais en face : ici, on reste à l’ombre !`,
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
}
