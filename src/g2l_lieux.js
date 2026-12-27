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
jeuTest({LIEU,LIEUX_PAQUETS});
