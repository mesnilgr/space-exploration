/* ================= LIEUX : LE CODE D’UN MONDE N’EST CHARGÉ QUE SUR CE MONDE =================
   Le jeu est construit en deux sortes de fichiers (voir outils/construire.mjs) :
     index.html                      la page et le noyau : tout ce qui sert partout ;
     lieux/<lieu>.<empreinte>.js     le paquet d’un lieu (mars, lune, saturne…) : ses monstres, leurs épreuves, leurs décors.
   Dans un fichier source, tout ce qui suit la ligne « //==== LIEU <lieu> ==== » part dans le paquet de ce lieu. Ce qui est
   au-dessus reste dans le noyau : la fiche du Bestiaire, le cadeau du monstre, ses annonces sur les autres mondes.
   LIEUX_PAQUETS (écrit par la construction) donne le fichier de chaque lieu ; son nom change dès que son contenu change. */
const LIEU={charge:false,panne:false};
// Le paquet n’arrive pas (jeu mis à jour entre-temps, ou connexion coupée) : on recharge la page une fois, puis on propose un bouton.
function lieuPanne(){
 LIEU.panne=true;let note=false;const fichier=location.protocol==='file:';
 // (ouvert comme simple fichier, un navigateur refuse de charger le paquet : il faut un petit serveur, voir le README)
 if(!fichier)try{const d=+sessionStorage.getItem('etoiles.recharge')||0;if(Date.now()-d>60000){sessionStorage.setItem('etoiles.recharge',String(Date.now()));note=true}}catch(e){}
 if(note){location.reload();return}
 const l=$('loading');if(!l)return;l.classList.remove('hide');document.body.classList.remove('boot');$('menu').classList.add('hide');// (le message prend tout l’écran, à la place du menu)
 l.innerHTML='<div style="text-align:center;padding:0 24px">Ce monde n’arrive pas à se charger.<br><span style="font-size:.7em">'+(fichier?'Le jeu est ouvert comme un fichier : lance un petit serveur (voir le README) ou joue en ligne.':'Vérifie la connexion, puis touche le bouton.')+'</span><br><button id="lieuRe" style="margin-top:18px;font:700 26px Fredoka,sans-serif;padding:14px 30px;border:0;border-radius:22px;background:#ffd23d;color:#26214d">🔄 Réessayer</button></div>';
 $('lieuRe').addEventListener('click',()=>location.reload());
}
async function chargerLieu(noyau){
 const f=LIEUX_PAQUETS[WORLD];if(!f){LIEU.charge=true;return}
 let paquet=null;
 try{paquet=await import('./'+f)}
 catch(e){await new Promise(r=>setTimeout(r,900));try{paquet=await import('./'+f+'?essai=2')}catch(e2){}}
 if(!paquet){lieuPanne();await new Promise(()=>{})}// le jeu ne démarre pas sans son monde
 await paquet.default(noyau);LIEU.charge=true;
}
/* ---------- Les lieux sur gabarit : où aller, et qui appelle ---------- */
// sur un lieu sur gabarit, hors monstre : les balises bleues, puis la Comète
function lieuTarget(){
 if(boss.on)return[boss.p.x,boss.p.z,'Casse le bouclier du Capitaine Grisaille'];
 for(const b of beacons)if(!WS.facts.includes(b.i))return[b.g.position.x,b.g.position.z,`${ICI.titre} : trouve les balises bleues (${WS.facts.length}/${WFACTS.length})`];
 return[P.ship[0],P.ship[1],'Monte dans la Comète pour voir ta galaxie'];
}
// un monstre attend sur un autre lieu, ouvert : {L, m}, sinon null
function lieuAppel(){for(const L of lieuxListe()){if(L.id===WORLD||!lieuOuvert(L.id))continue;const m=monAttend(L.id);if(m)return{L,m}}return null}
// le rayon ramène à la Comète, seulement quand rien ne presse ici (planète libérée ou monde de l'espace, aucun monstre en cours sur place)
function lieuShipHint(){if(!(IS_SAT||WS.boss)||monCur()||tour.on||fight.on)return null;const a=lieuAppel();return a?[P.ship[0],P.ship[1],`${a.m.e} ${a.m.n} t’attend ${a.L.sur} : monte dans la Comète !`]:null}
// Bip le dit une fois par partie, après dix secondes de calme
const LIEU_ANN={dit:false,t:0};
function lieuAnnonce(dt){
 if(LIEU_ANN.dit||state!=='play'||cut||tour.on||boss.on||fight.on||race.on||monCur()||!(IS_SAT||WS.boss))return;
 const a=lieuAppel();if(!a){LIEU_ANN.t=0;return}
 LIEU_ANN.t+=dt;if(LIEU_ANN.t>10&&$('modal').classList.contains('hide')&&!voixParle()){LIEU_ANN.dit=true;say(`Bip bip ! Un message ${a.L.de} : ${a.m.appel||a.m.n+' t’attend !'} Monte dans la Comète et touche ${a.L.gal.le||a.L.gal.n} dans ta galaxie.`);setObjective()}
}
jeuTest({LIEU,LIEUX_PAQUETS,LIEUX_DEF,get ICI(){return ICI},lieuOuvert,lieuAppel,lieuShipHint,lieuTarget,lieuAnnonce,LIEU_ANN,lieuRaconte,SAT});
