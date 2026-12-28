/* ================= LES LIEUX SUR GABARIT =================
   Un lieu de plus (une station près du Soleil, Mercure, une lune de Jupiter…) sans toucher au moteur : une fiche et un paquet.
   - La fiche, lieuDef('soleil',{…}), dit à quoi le lieu ressemble : ciel, lumière, sol, gravité, astres dans le ciel, zones plates.
     Elle est dans le noyau (au-dessus de la ligne « //==== LIEU soleil ==== » du fichier src/l01_soleil.js), car le décor se construit
     avant l'arrivée du paquet. Elle reste petite : que des nombres et des couleurs.
   - Le paquet du lieu (sous cette ligne, et sous celle de ses monstres) apporte ses balises, son histoire et ses monstres : lieuRaconte({…}).
   Le moteur traite un lieu comme un monde de l'espace sans camp ni cristaux de mission, à la façon des anneaux de Saturne :
   ce sont ses monstres qui font l'aventure. IS_SAT y est vrai ; SAT (les vrais anneaux de Saturne) y est faux ; ICI est sa fiche.
   Sur Mars, la Lune, la Terre et Saturne, ICI vaut null et rien ne change. */
const LIEUX_DEF=Object.create(null);
// les valeurs d'une fiche quand elle ne dit rien : un bloc de roche grise sous un ciel noir étoilé, où l'on saute haut
const LIEU_DEFAUT={
 em:'🪐',                                    // l'image du lieu dans les textes
 ciel:['#18203f','#02030a'],                 // couleur du ciel à l'horizon, puis au zénith
 brume:[0x0b1022,280,1300],                  // couleur, début et fin de la brume (plus c'est près, plus l'air est épais)
 hemi:[0xd6ecff,0x52648c,.85],               // lumière du ciel, lumière du sol, force
 soleil:[0xffffff,2.3],                      // couleur et force de la lumière du Soleil
 disque:[8,0xffffff],                        // rayon et couleur du petit Soleil dans le ciel (rayon 0 : pas de Soleil visible)
 etoiles:true,                               // des étoiles dans le ciel (non sous une atmosphère épaisse)
 astres:[],                                  // les grands objets du ciel, voir lieuCiel dans g1_world.js
 sol:['#8f939c','#b9bdc6','#5d616b','#d2d6de'],// le sol : couleur de base, couleur claire, taches sombres, veines
 carte:'#b9bdc6',                            // le fond de la petite carte ronde
 roches:[260,0x8a8e98],                      // nombre de rochers et leur couleur
 blocs:null,                                 // [nombre, couleur] : des blocs qui flottent au-dessus du sol (astéroïdes, glaçons)
 relief:1,                                   // 1 : des bosses douces ; 0 : presque plat ; 2 : bien vallonné
 bord:34,                                    // hauteur du rebord qui ferme le lieu
 crateres:[],                                // [x, z, rayon]
 plats:[],                                   // [x, z, rayon] : les zones plates (repaires, épreuves) ; celle du vaisseau est ajoutée
 sansRoche:[],                               // [x, z, rayon] : zones sans rochers, en plus des zones plates
 grav:6.5,                                   // la pesanteur : 6.5 comme sur la Lune (on saute haut), 15 sur Mars, 22 sur la Terre
 glisse:false,                               // le sol glisse comme la glace des anneaux
 nf:8,                                       // nombre de balises bleues : le paquet doit apporter autant de faits
 balises:null,                               // [x, z] des balises, sinon les places habituelles
 robots:null,                                // [x, z] des Ronchonbots qui se promènent, sinon les places habituelles
 musique:null                                // la liste des morceaux, sinon celle de l'espace
};
const LIEU_TEXTES=['nom','titre','sur','de','cap','mission','ouvre','charge','gal'];
// Déclare un lieu. Son nom de code : 2 à 12 lettres minuscules ou chiffres, sans accent (« io », « europe », « ceinture »).
// Textes obligatoires : nom (« la station Parasol »), titre (« Station Parasol »), sur (« sur la station Parasol »),
// de (« de la station Parasol »), cap (la phrase de Bip au décollage), mission (le sous-titre du menu), ouvre (date AAAA-MM-JJ à partir
// de laquelle la galaxie le montre), charge ([texte, fond] de l'écran d'arrivée), gal ({n,c,s,avant,le,zone} : sa bille dans « Ma galaxie » ;
// n : le nom écrit sous la bille, différent pour chaque lieu ; ce peut être une planète déjà dessinée et sans aventure, comme « Mercure » ;
// c, s : sa couleur et sa taille ; avant : le nom de la bille devant laquelle elle se range ; le : son nom dans une phrase, « le Soleil »,
// quand il faut un article ; zone : le chapitre de la galaxie où elle se range, « Le système solaire » si la fiche ne dit rien).
const LIEU_BILLES_PRISES=['Mars','Lune','Terre','Saturne'];// ces billes mènent déjà à un monde : un lieu ne peut pas les reprendre
function lieuDef(id,fiche){
 if(!/^[a-z][a-z0-9]{1,11}$/.test(id))throw new Error(`lieuDef : « ${id} » n'est pas un nom de lieu (2 à 12 lettres minuscules ou chiffres, sans accent)`);
 if(['mars','lune','terre','saturne'].includes(id)||LIEUX_DEF[id])throw new Error('lieuDef : nom de lieu déjà pris : '+id);
 for(const k of LIEU_TEXTES)if(fiche[k]==null)throw new Error(`lieuDef ${id} : il manque « ${k} »`);
 for(const k in fiche)if(!(k in LIEU_DEFAUT)&&!LIEU_TEXTES.includes(k))throw new Error(`lieuDef ${id} : « ${k} » n'existe pas dans une fiche de lieu`);
 if(!/^\d{4}-\d\d-\d\d$/.test(fiche.ouvre))throw new Error(`lieuDef ${id} : la date « ouvre » s'écrit AAAA-MM-JJ`);
 if(!fiche.gal.n||LIEU_BILLES_PRISES.includes(fiche.gal.n)||Object.keys(LIEUX_DEF).some(k=>LIEUX_DEF[k].gal.n===fiche.gal.n))throw new Error(`lieuDef ${id} : la bille « ${fiche.gal.n} » est déjà prise dans la galaxie (gal.n doit être différent pour chaque lieu)`);
 // faits, histoire et bienvenue arrivent avec le paquet (lieuRaconte) : le noyau ne porte que le décor
 return LIEUX_DEF[id]=Object.assign({},LIEU_DEFAUT,fiche,{id,faits:[],histoire:'',bienvenue:['','']});
}
const lieuxListe=()=>Object.keys(LIEUX_DEF).map(id=>LIEUX_DEF[id]).sort((a,b)=>a.ouvre<b.ouvre?-1:a.ouvre>b.ouvre?1:0);
