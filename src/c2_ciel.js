/* ================= LE VRAI CIEL =================
   « Ce soir dans le vrai ciel » : la Lune, les planètes et la figure du moment, calculées pour la date du jour
   et pour une grande ville (devinée d'après l'heure de la tablette, modifiable ; le choix reste sur la tablette).
   Les figures se tracent étoile par étoile (cielTracer) ; une figure tracée reste allumée sur la carte du ciel de l'enfant.
   Les étoiles viennent de c1_etoiles.js (fichier généré, voir outils/ciel/). Les calculs sont vérifiés dans tests/ciel.test.mjs.
   Précision : mieux qu'un degré pour la Lune et les planètes entre 1950 et 2050. C'est assez pour dire « regarde vers le sud-est ». */

/* ---------- 1. Les calculs (fonctions pures : une date et un lieu en entrée, des angles en sortie) ---------- */
const cRD=Math.PI/180,c360=x=>((x%360)+360)%360,cSin=x=>Math.sin(x*cRD),cCos=x=>Math.cos(x*cRD);
const cielJJ=t=>t/864e5+2440587.5; // jour julien d'un instant en millisecondes
// longitude et latitude sur l'écliptique → [ascension droite, déclinaison], en degrés
function cielEq(l,b,d){const e=23.4393-3.563e-7*(d-2451545),x=cCos(b)*cCos(l),y=cCos(b)*cSin(l)*cCos(e)-cSin(b)*cSin(e),z=cCos(b)*cSin(l)*cSin(e)+cSin(b)*cCos(e);return[c360(Math.atan2(y,x)/cRD),Math.asin(z)/cRD]}
function cielSoleil(d){const n=d-2451545,g=357.528+.9856003*n,l=c360(280.46+.9856474*n+1.915*cSin(g)+.02*cSin(2*g));return{l,eq:cielEq(l,0,d)}}
// la Lune : formules courtes de l'Astronomical Almanac (0,3° près)
function cielLune(d){const T=(d-2451545)/36525,
 l=c360(218.32+481267.881*T+6.29*cSin(135+477198.87*T)-1.27*cSin(259.3-413335.36*T)+.66*cSin(235.7+890534.22*T)+.21*cSin(269.9+954397.74*T)-.19*cSin(357.5+35999.05*T)-.11*cSin(186.5+966404.03*T)),
 b=5.13*cSin(93.3+483202.02*T)+.28*cSin(228.2+960400.89*T)-.28*cSin(318.3+6003.15*T)-.17*cSin(217.6-407332.21*T);
 return{l,b,eq:cielEq(l,b,d)}}
// les planètes : éléments moyens du JPL (valables de 1800 à 2050) : demi-grand axe, excentricité, inclinaison, longitude moyenne, périhélie, nœud, puis leurs variations par siècle
const CIEL_PLA={
 mercure:[.38709927,.20563593,7.00497902,252.2503235,77.45779628,48.33076593,3.7e-7,1.906e-5,-.00594749,149472.67411175,.16047689,-.12534081],
 venus:[.72333566,.00677672,3.39467605,181.9790995,131.60246718,76.67984255,3.9e-6,-4.107e-5,-.0007889,58517.81538729,.00268329,-.27769418],
 terre:[1.00000261,.01671123,-1.531e-5,100.46457166,102.93768193,0,5.62e-6,-4.392e-5,-.01294668,35999.37244981,.32327364,0],
 mars:[1.52371034,.0933941,1.84969142,-4.55343205,-23.94362959,49.55953891,1.847e-5,7.882e-5,-.00813131,19140.30268499,.44441088,-.29257343],
 jupiter:[5.202887,.04838624,1.30439695,34.39644051,14.72847983,100.47390909,-1.1607e-4,-1.3253e-4,-.00183714,3034.74612775,.21252668,.20469106],
 saturne:[9.53667594,.05386179,2.48599187,49.95424423,92.59887831,113.66242448,-.0012506,-5.0991e-4,.00193609,1222.49362201,-.41897216,-.28867794]};
function cielHelio(p,d){const T=(d-2451545)/36525,K=CIEL_PLA[p],v=i=>K[i]+K[i+6]*T,a=v(0),e=v(1),I=v(2),w=v(4),O=v(5),M=c360(v(3)-w),om=w-O;
 let E=M+e/cRD*cSin(M);for(let k=0;k<6;k++)E+=(M-(E-e/cRD*cSin(E)))/(1-e*cCos(E));
 const x=a*(cCos(E)-e),y=a*Math.sqrt(1-e*e)*cSin(E),co=cCos(om),so=cSin(om),cO=cCos(O),sO=cSin(O),ci=cCos(I),si=cSin(I);
 return[(co*cO-so*sO*ci)*x+(-so*cO-co*sO*ci)*y,(co*sO+so*cO*ci)*x+(-so*sO+co*cO*ci)*y,so*si*x+co*si*y]}
function cielPlanete(p,d){const P=cielHelio(p,d),G=cielHelio('terre',d),x=P[0]-G[0],y=P[1]-G[1],z=P[2]-G[2],l=c360(Math.atan2(y,x)/cRD),b=Math.atan2(z,Math.hypot(x,y))/cRD;return{l,b,eq:cielEq(l,b,d)}}
// hauteur au-dessus de l'horizon et direction (0 = nord, 90 = est) d'un point du ciel, pour un lieu et un instant
function cielAltAz(ad,dec,d,lat,lon){const H=280.46061837+360.98564736629*(d-2451545)+lon-ad;
 return[Math.asin(cSin(lat)*cSin(dec)+cCos(lat)*cCos(dec)*cCos(H))/cRD,c360(Math.atan2(-cCos(dec)*cSin(H),cSin(dec)*cCos(lat)-cCos(dec)*cCos(H)*cSin(lat))/cRD)]}
// la phase de la Lune : e = écart Lune-Soleil (0 = nouvelle, 180 = pleine), part = part éclairée de 0 à 1, i = numéro de la phase
function cielPhase(d){const e=c360(cielLune(d).l-cielSoleil(d).l);return{e,part:(1-cCos(e))/2,i:e<12||e>348?0:e<78?1:e<102?2:e<168?3:e<192?4:e<258?5:e<282?6:7}}
const CIEL_PHASE=['nouvelle Lune','premier croissant','premier quartier','Lune gibbeuse','pleine Lune','Lune gibbeuse','dernier quartier','dernier croissant'];
// le coucher du Soleil d'un jour (année, mois de 1 à 12, jour) en un lieu : l'instant en millisecondes, ou null près des pôles
function cielCoucher(a,m,j,lat,lon){const t0=Date.UTC(a,m-1,j,12)-lon*24e4;let av=null;
 for(let k=0;k<=180;k++){const t=t0+k*24e4,d=cielJJ(t),S=cielSoleil(d).eq,h=cielAltAz(S[0],S[1],d,lat,lon)[0];if(av!==null&&av>-.83&&h<=-.83)return t-24e4*(-.83-h)/(av-h);av=h}
 return null}
// « ce soir » : 70 minutes après le coucher du Soleil, arrondi à 5 minutes (le ciel est alors bien noir) ; à défaut, 21 h à l'heure de la tablette
function cielSoir(a,m,j,lat,lon){const c=cielCoucher(a,m,j,lat,lon);return c===null?new Date(a,m-1,j,21).getTime():Math.round((c+42e5)/3e5)*3e5}
const CIEL_DIR=['le nord','le nord-est','l’est','le sud-est','le sud','le sud-ouest','l’ouest','le nord-ouest'];
const cielDir=az=>CIEL_DIR[Math.round(c360(az)/45)%8];
const cielHaut=alt=>alt<12?'tout près de l’horizon':alt<30?'assez bas':alt<55?'à mi-hauteur':alt<75?'haut dans le ciel':'presque au-dessus de ta tête';
const cielPoings=alt=>Math.max(1,Math.round(alt/10)); // un poing fermé, bras tendu, cache environ 10 degrés de ciel
const cielFigEtoiles=id=>[...new Set(CIEL_FIG[id].l.flat())].sort((a,b)=>a-b); // la plus brillante d'abord
// l'ordre dans lequel on touche les étoiles pour tracer une figure : celui des traits ; un trait entre deux étoiles déjà allumées se dessine tout seul
function cielOrdre(id){const vu=new Set(),o=[];CIEL_FIG[id].l.forEach(([a,b])=>{for(const i of vu.has(a)?[b]:[a,b])if(!vu.has(i)){vu.add(i);o.push(i)}});return o}
// où est une figure à un instant : hauteur et direction de son milieu, et combien de ses étoiles sont levées
function cielFigOu(id,d,lat,lon){const E=cielFigEtoiles(id).map(i=>cielAltAz(ETOILES[i][0]/10,ETOILES[i][1]/10,d,lat,lon));let x=0,y=0,alt=0,haut=0;
 E.forEach(([h,z])=>{x+=cCos(z);y+=cSin(z);alt+=h;if(h>5)haut++});return{alt:alt/E.length,az:c360(Math.atan2(y,x)/cRD),haut,n:E.length,max:Math.max(...E.map(e=>e[0])),chef:E[0][0]}}
// le meilleur moment de la soirée pour une figure : dès qu'elle est assez levée, ou dès que son étoile la plus brillante se voit bien (au plus 4 heures après la tombée de la nuit)
function cielFigSoir(id,soir,lat,lon){let best=null;
 for(let k=0;k<=16;k++){const t=soir+k*9e5,o=cielFigOu(id,cielJJ(t),lat,lon);o.t=t;if(o.haut>=Math.ceil(o.n*.75)&&o.max>12||o.chef>8&&o.haut>=Math.ceil(o.n*.4))return o;if(!best||o.haut>best.haut||(o.haut===best.haut&&o.alt>best.alt))best=o}
 return best}
// une étoile ne se lève jamais en un lieu si elle reste sous l'horizon même au plus haut de sa course
const cielJamais=(dec,lat)=>90-Math.abs(lat-dec)<3;

/* ---------- 2. Le lieu : une grande ville, jamais la position de la tablette ---------- */
const CIEL_VILLES=[['paris','Paris',48.86,2.35],['lille','Lille',50.63,3.06],['strasbourg','Strasbourg',48.58,7.75],['rennes','Rennes',48.11,-1.68],['brest','Brest',48.39,-4.49],['nantes','Nantes',47.22,-1.55],['dijon','Dijon',47.32,5.04],['lyon','Lyon',45.76,4.84],['clermont','Clermont-Ferrand',45.78,3.09],['bordeaux','Bordeaux',44.84,-.58],['toulouse','Toulouse',43.6,1.44],['montpellier','Montpellier',43.61,3.88],['marseille','Marseille',43.3,5.37],['nice','Nice',43.7,7.27],['ajaccio','Ajaccio',41.92,8.74],
 ['bruxelles','Bruxelles',50.85,4.35],['luxembourg','Luxembourg',49.61,6.13],['geneve','Genève',46.2,6.14],['lausanne','Lausanne',46.52,6.63],
 ['tanger','Tanger',35.76,-5.83],['rabat','Rabat',34.02,-6.84],['casablanca','Casablanca',33.57,-7.59],['fes','Fès',34.03,-5],['marrakech','Marrakech',31.63,-8],['agadir','Agadir',30.43,-9.6],['alger','Alger',36.75,3.06],['tunis','Tunis',36.8,10.18],['dakar','Dakar',14.72,-17.47],['abidjan','Abidjan',5.36,-4.01],
 ['montreal','Montréal',45.5,-73.57],['quebec','Québec',46.81,-71.21],['fort-de-france','Fort-de-France',14.6,-61.07],['pointe-a-pitre','Pointe-à-Pitre',16.24,-61.53],['cayenne','Cayenne',4.92,-52.31],['saint-denis','Saint-Denis de La Réunion',-20.88,55.45],['noumea','Nouméa',-22.27,166.44],['papeete','Papeete',-17.54,-149.57]];
const CIEL_FUSEAU={'Europe/Brussels':'bruxelles','Europe/Luxembourg':'luxembourg','Europe/Zurich':'geneve','Africa/Casablanca':'casablanca','Africa/Algiers':'alger','Africa/Tunis':'tunis','Africa/Dakar':'dakar','Africa/Abidjan':'abidjan','America/Toronto':'montreal','America/Montreal':'montreal','America/Martinique':'fort-de-france','America/Guadeloupe':'pointe-a-pitre','America/Cayenne':'cayenne','Indian/Reunion':'saint-denis','Pacific/Noumea':'noumea','Pacific/Tahiti':'papeete'};
const cielS=()=>{if(!SAVE.ciel||typeof SAVE.ciel!=='object')SAVE.ciel={};if(!SAVE.ciel.f)SAVE.ciel.f={};return SAVE.ciel};
function cielVille(){const S=cielS();let id=S.v;if(!id){try{id=CIEL_FUSEAU[Intl.DateTimeFormat().resolvedOptions().timeZone]}catch(e){}}return CIEL_VILLES.find(v=>v[0]===id)||CIEL_VILLES[0]}

/* ---------- 3. Les rendez-vous de 2027 et la figure du moment (une par dimanche, celle qu'on voit vraiment ce mois-là) ---------- */
const CIEL_RDV=[
 ['2027-01-22','Super Lune','Ce soir, la pleine Lune est un peu plus proche que d’habitude : on dit une super Lune.'],
 ['2027-02-03','Mercure le soir','Juste après le coucher du Soleil, cherche Mercure, tout près de l’horizon, vers l’ouest.'],
 ['2027-02-04','Voyager 1 à un jour-lumière','Cette nuit, la sonde Voyager 1 est passée à un jour-lumière du Soleil : sa lumière met un jour entier à nous arriver.'],
 ['2027-02-11','Jupiter au plus près','Jupiter est au plus près de la Terre. Elle brille toute la nuit, dans le Lion.'],
 ['2027-02-19','Mars au plus près','Mars est au plus près de la Terre : un point orange qui brille toute la nuit, dans le Lion.'],
 ['2027-02-20','Une éclipse très discrète','Cette nuit, la pleine Lune passe dans la pénombre de la Terre : elle s’assombrit à peine.'],
 ['2027-03-20','Équinoxe de printemps','Aujourd’hui, le jour dure autant que la nuit, partout sur la Terre.'],
 ['2027-04-22','Étoiles filantes : les Lyrides','Cette nuit, des étoiles filantes semblent venir de la Lyre. La Lune, très brillante, en cache beaucoup.'],
 ['2027-05-05','Étoiles filantes de la comète de Halley','Demain, juste avant l’aube, des poussières de la comète de Halley tombent en étoiles filantes. Le ciel sera bien noir.'],
 ['2027-05-20','Lune bleue','Ce soir, c’est la troisième pleine Lune d’un printemps qui en compte quatre. On l’appelle une Lune bleue, mais elle garde sa couleur.'],
 ['2027-05-28','Mercure le soir','Juste après le coucher du Soleil, cherche Mercure, tout près de l’horizon, vers l’ouest.'],
 ['2027-06-21','Solstice d’été','Aujourd’hui, c’est le jour le plus long de l’année dans l’hémisphère nord.'],
 ['2027-08-02','Éclipse de Soleil','La Lune passe devant le Soleil ! L’éclipse est totale au sud de l’Espagne et au nord de l’Afrique, partielle ailleurs en Europe. On ne regarde jamais le Soleil sans lunettes spéciales.'],
 ['2027-08-12','Étoiles filantes : les Perséides','Cette nuit et la suivante, allonge-toi dehors : ce sont les étoiles filantes de l’été.'],
 ['2027-09-05','Voyager 1 a 50 ans','La sonde Voyager 1 est partie il y a 50 ans, le 5 septembre 1977. Elle voyage toujours.']];
const CIEL_SEM=[['2027-01-10','orion'],['2027-01-17','taureau'],['2027-01-24','grand-chien'],['2027-01-31','gemeaux'],['2027-02-07','cocher'],['2027-02-14','hexagone'],['2027-02-21','lion'],['2027-02-28','crabe'],['2027-03-07','grande-ourse'],['2027-03-14','petite-ourse'],['2027-03-21','cassiopee'],['2027-03-28','bouvier'],['2027-04-04','couronne'],['2027-04-11','chevelure'],['2027-04-18','chiens'],['2027-04-25','vierge'],['2027-05-02','hercule'],['2027-05-09','lyre'],['2027-05-16','dragon'],['2027-05-23','scorpion'],['2027-05-30','serpentaire'],['2027-06-06','cygne'],['2027-06-13','sagittaire'],['2027-06-20','triangle-ete']];
const cielFigDuJour=jour=>{let f='triangle-hiver';for(const[d,id]of CIEL_SEM)if(jour>=d)f=id;return f};
const cielJourN=k=>{const p=k.split('-');return Math.round(Date.UTC(+p[0],p[1]-1,+p[2])/864e5)};
// le rendez-vous du jour, ou le prochain s'il tombe dans les 6 jours
function cielRdv(jour){const n=cielJourN(jour);let r=null;for(const R of CIEL_RDV){const dn=cielJourN(R[0])-n;if(dn>=0&&dn<=6&&(!r||dn<r.dans))r={dans:dn,titre:R[1],txt:R[2]}}return r}
// où chercher chaque figure, et une phrase vraie à raconter
const CIEL_TXT={
 'triangle-hiver':['Trois étoiles très brillantes : Sirius en bas, Procyon à gauche, Bételgeuse à droite.','Sirius est l’étoile la plus brillante de tout le ciel.'],
 orion:['Cherche trois étoiles bien alignées : c’est la ceinture d’Orion.','Orion est un chasseur géant. Son épaule orange s’appelle Bételgeuse, son pied bleu s’appelle Rigel.'],
 taureau:['Prolonge la ceinture d’Orion vers la droite : tu arrives à Aldébaran, l’œil rouge du Taureau.','Juste à côté brillent les Pléiades, un petit tas d’étoiles serrées.'],
 'grand-chien':['Prolonge la ceinture d’Orion vers la gauche : tu arrives à Sirius.','Le Grand Chien suit Orion le chasseur. Sirius est l’étoile la plus brillante du ciel.'],
 gemeaux:['Deux étoiles côte à côte, au-dessus d’Orion : Castor et Pollux.','Ce sont deux frères jumeaux. Castor est en réalité six étoiles collées !'],
 cocher:['Très haut dans le ciel d’hiver, une étoile jaune très brillante : Capella.','Capella veut dire « la petite chèvre ». Juste à côté, un petit triangle d’étoiles : on l’appelle les Chevreaux.'],
 hexagone:['Six étoiles très brillantes font un grand rond autour d’Orion.','Elles ont l’air voisines, mais certaines sont bien plus loin que d’autres.'],
 lion:['Cherche un point d’interrogation à l’envers : c’est la tête du Lion. Le point, c’est Régulus.','Régulus veut dire « le petit roi ».'],
 crabe:['Entre les Gémeaux et le Lion, un Y d’étoiles très pâles.','Au milieu se cache la Ruche, un essaim de mille étoiles.'],
 'grande-ourse':['Une grande casserole de sept étoiles, vers le nord.','Reporte cinq fois le bord de la casserole : tu trouves l’étoile Polaire.'],
 'petite-ourse':['Une petite casserole. Le bout de son manche, c’est l’étoile Polaire.','L’étoile Polaire montre toujours le nord.'],
 cassiopee:['Un grand W, de l’autre côté de l’étoile Polaire quand on part de la Grande Ourse.','Cassiopée était une reine très vantarde.'],
 bouvier:['Suis la courbe du manche de la casserole : tu arrives à Arcturus, une étoile orange.','Le Bouvier a la forme d’un cerf-volant.'],
 couronne:['Un petit demi-cercle d’étoiles, à côté du Bouvier.','Son étoile la plus brillante, Alphecca, est surnommée « la Perle ».'],
 chevelure:['Trois étoiles pâles en angle droit, entre le Lion et le Bouvier.','La reine Bérénice a offert ses cheveux pour que son mari revienne de la guerre.'],
 chiens:['Sous le manche de la casserole, deux étoiles seulement.','La plus brillante s’appelle Cor Caroli, « le cœur de Charles ».'],
 vierge:['Suis la courbe du manche de la casserole jusqu’à Arcturus, puis continue tout droit : voilà Spica.','Spica veut dire « l’épi de blé ».'],
 hercule:['Entre Véga et Arcturus, quatre étoiles en carré.','Sur un côté du carré se cache une boule de 300 000 étoiles.'],
 lyre:['Véga, une étoile bleutée très brillante, et un petit losange juste à côté.','Il y a 14 000 ans, c’est Véga qui montrait le nord.'],
 dragon:['Un long serpent d’étoiles, qui se faufile entre la Grande Ourse et la Petite Ourse.','Sa tête est un petit carré d’étoiles, près de Véga.'],
 scorpion:['Bas vers le sud, une étoile rouge : Antarès, le cœur du Scorpion.','Antarès veut dire « le rival de Mars », parce qu’elle est rouge comme Mars.'],
 serpentaire:['Une grande maison d’étoiles, au-dessus du Scorpion.','Le Soleil passe devant le Serpentaire chaque année, au début de décembre.'],
 cygne:['Une grande croix dans la Voie lactée. En haut : Deneb. En bas : Albiréo.','Albiréo est une étoile double : une dorée et une bleue.'],
 sagittaire:['Bas vers le sud, des étoiles en forme de théière.','Derrière la vapeur de la théière se cache le centre de notre galaxie.'],
 'triangle-ete':['Trois étoiles très brillantes, haut dans le ciel d’été : Véga, Deneb et Altaïr.','Elles appartiennent à la Lyre, au Cygne et à l’Aigle.']};

/* ---------- 4. Ce qu'il y a à voir ce soir (rien n'est affiché ici : on prépare les nombres et les phrases) ---------- */
const CIEL_PLAN_N={venus:'Vénus',mars:'Mars',jupiter:'Jupiter',saturne:'Saturne'};
const cielHeure=t=>{const D=new Date(t),h=D.getHours(),m=D.getMinutes();return h||m?h+' h'+(m?' '+String(m).padStart(2,'0'):''):'minuit'};
function cielCeSoir(jour,V){ // jour = « 2027-02-11 », V = une ligne de CIEL_VILLES
 const p=jour.split('-').map(Number),lat=V[2],lon=V[3],soir=cielSoir(p[0],p[1],p[2],lat,lon),d=cielJJ(soir),ph=cielPhase(d),L=cielLune(d).eq,la=cielAltAz(L[0],L[1],d,lat,lon),
  id=cielFigDuJour(jour),fig=cielFigSoir(id,soir,lat,lon),pla=[];
 for(const k in CIEL_PLAN_N){const e=cielPlanete(k,d).eq,a=cielAltAz(e[0],e[1],d,lat,lon);if(a[0]>8)pla.push({k,n:CIEL_PLAN_N[k],alt:a[0],az:a[1],eq:e})}
 pla.sort((a,b)=>(a.k==='venus'?0:a.k==='jupiter'?1:2)-(b.k==='venus'?0:b.k==='jupiter'?1:2));
 // Vénus « étoile du matin » : à l'ouest du Soleil, elle se lève avant lui
 const ev=c360(cielPlanete('venus',d).l-cielSoleil(d).l),matin=ev>180&&ev<340&&!pla.some(P=>P.k==='venus');
 return{jour,soir,d,lat,lon,ph,lune:{alt:la[0],az:la[1],eq:L},pla,matin,id,fig,cache:cielFigEtoiles(id).some(i=>cielJamais(ETOILES[i][1]/10,lat)),rdv:cielRdv(jour)}}
function cielPhrases(C){const F=CIEL_FIG[C.id],T=CIEL_TXT[C.id],out=[];
 const L=C.ph.i===0?'La Lune est nouvelle : on ne la voit pas, et le ciel est bien noir.':`La Lune est ${C.ph.i===4?'pleine':C.ph.i===2||C.ph.i===6?'en '+CIEL_PHASE[C.ph.i]:C.ph.i===3||C.ph.i===5?'gibbeuse, presque ronde':'en '+CIEL_PHASE[C.ph.i]}${C.ph.i===4?'':C.ph.e<180?' : elle grossit soir après soir':' : elle rétrécit soir après soir'}. ${C.lune.alt>4?`Tu la vois vers ${cielDir(C.lune.az)}, ${cielHaut(C.lune.alt)}.`:C.ph.e<180?'Elle est déjà couchée à cette heure.':'Elle se lève plus tard dans la nuit.'}`;
 out.push(L);
 if(C.pla.length===1)out.push(`${C.pla[0].n} brille vers ${cielDir(C.pla[0].az)}, ${cielHaut(C.pla[0].alt)} : une planète ne scintille pas.`);
 else if(C.pla.length)out.push(`${['Deux','Trois','Quatre'][C.pla.length-2]} planètes ce soir : ${C.pla.map(P=>`${P.n} vers ${cielDir(P.az)}, ${cielHaut(P.alt)}`).join(' ; ')}. Une planète ne scintille pas.`);
 if(C.matin)out.push('Vénus, elle, brille le matin : cherche-la vers l’est, avant le lever du Soleil.');
 const f=C.fig,tard=f.t-C.soir>18e5,np=cielPoings(f.alt);
 out.push(`${F.n.charAt(0).toUpperCase()+F.n.slice(1)} : ${f.haut?`${tard?'à partir de '+cielHeure(f.t)+', ':''}regarde vers ${cielDir(f.az)}, ${cielHaut(f.alt)}${f.alt>=12?`, à ${np} poing${np>1?'s':''} au-dessus de l’horizon`:''}.`:'cette figure ne se voit pas ce soir d’ici.'} ${T[0]}${C.cache&&f.haut?' D’ici, une partie reste cachée sous l’horizon.':''}`);
 if(C.rdv)out.push(`${C.rdv.dans===0?'Aujourd’hui':C.rdv.dans===1?'Demain':'Dans '+C.rdv.dans+' jours'} : ${C.rdv.titre}. ${C.rdv.txt}`);
 return out}

/* ---------- 5. Les dessins ---------- */
const CIEL_COUL=['#a9c8ff','#f2f4ff','#fff3c4','#ffc890','#ff9a7a'];
const cielRayon=m=>Math.max(1.1,4.4-m*.085); // m = magnitude × 10
// la Lune avec sa phase (e = écart Lune-Soleil) ; vue depuis l'hémisphère sud, elle est retournée
function cielLuneSVG(x,y,r,e,sud){const k=cCos(e),crois=(e<180)!==!!sud,rx=Math.max(.01,Math.abs(k)*r);
 return`<circle cx="${x}" cy="${y}" r="${r}" fill="#2b3156" stroke="#7d86b8" stroke-width=".6"/><path d="M${x} ${y-r}A${r} ${r} 0 0 ${crois?1:0} ${x} ${y+r}A${rx.toFixed(2)} ${r} 0 0 ${(k>0)===crois?0:1} ${x} ${y-r}Z" fill="#fdf6d8"/>`}
// le ciel du soir, tel qu'on le voit en regardant vers la direction az0 : l'horizon en bas, 170 degrés de large
function cielPanorama(C,allumees){const W=720,H=380,sol=H-34,az0=C.fig.haut?C.fig.az:180,d=cielJJ(C.fig.t),ech=W/170,ey=(sol-16)/Math.max(62,Math.min(88,C.fig.alt+C.fig.n*1.5+30));
 const P=(ad,dec)=>{const a=cielAltAz(ad,dec,d,C.lat,C.lon),dx=((a[1]-az0+540)%360)-180;return a[0]<-1||Math.abs(dx)>86?null:[W/2+dx*ech,sol-a[0]*ey,a[0]]},pe=i=>P(ETOILES[i][0]/10,ETOILES[i][1]/10);
 let s=`<svg viewBox="0 0 ${W} ${H}" class="cielv" role="img" aria-label="Le ciel de ce soir"><defs><linearGradient id="cielg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#070a24"/><stop offset=".75" stop-color="#131a4a"/><stop offset="1" stop-color="#2a2f6c"/></linearGradient></defs><rect width="${W}" height="${H}" rx="16" fill="url(#cielg)"/>`;
 // repères : un poing = 10 degrés
 for(let h=10;h*ey<sol-20;h+=10)s+=`<line x1="0" x2="${W}" y1="${sol-h*ey}" y2="${sol-h*ey}" stroke="#fff" stroke-opacity=".06"/><text x="8" y="${sol-h*ey-3}" font-size="11" fill="#8d95c9">${h/10} ✊</text>`;
 const trait=(id,c,w)=>CIEL_FIG[id].l.map(([a,b])=>{const A=pe(a),B=pe(b);return A&&B?`<line x1="${A[0].toFixed(1)}" y1="${A[1].toFixed(1)}" x2="${B[0].toFixed(1)}" y2="${B[1].toFixed(1)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`:''}).join('');
 (allumees||[]).forEach(id=>{if(id!==C.id&&CIEL_FIG[id])s+=trait(id,'#5b6bb8',1.2)});
 s+=trait(C.id,'#7fe3ff',2.2);
 const noms=[];ETOILES.forEach((E,i)=>{const p=pe(i);if(!p||p[1]>sol)return;s+=`<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${cielRayon(E[2]).toFixed(1)}" fill="${CIEL_COUL[E[3]]}"/>`;if(ETOILE_NOM[i]&&E[2]<=22&&noms.length<7)noms.push([p,ETOILE_NOM[i]])});
 for(const id in CIEL_TACHE){const T=CIEL_TACHE[id],p=P(T.a/10,T.d/10);if(p&&p[1]<sol)s+=`<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="6" fill="#cfe0ff" fill-opacity=".28"/>`}
 noms.forEach(([p,n])=>s+=`<text x="${(p[0]+7).toFixed(1)}" y="${(p[1]+4).toFixed(1)}" font-size="13" fill="#dfe6ff">${n}</text>`);
 C.pla.forEach(Q=>{const p=P(Q.eq[0],Q.eq[1]);if(p&&p[1]<sol)s+=`<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="5.2" fill="${Q.k==='mars'?'#ff8a5c':Q.k==='saturne'?'#f0d890':'#fff8e0'}" stroke="#fff" stroke-opacity=".5"/><text x="${(p[0]+9).toFixed(1)}" y="${(p[1]-7).toFixed(1)}" font-size="14" font-weight="700" fill="#ffe9a8">${Q.n}</text>`});
 const lu=C.ph.i?P(C.lune.eq[0],C.lune.eq[1]):null;if(lu&&lu[1]<sol-4)s+=cielLuneSVG(lu[0].toFixed(1),lu[1].toFixed(1),13,C.ph.e,C.lat<0)+`<text x="${(lu[0]+17).toFixed(1)}" y="${(lu[1]+5).toFixed(1)}" font-size="14" font-weight="700" fill="#fdf6d8">la Lune</text>`;
 // le sol et les directions
 s+=`<path d="M0 ${sol}Q${W/4} ${sol-9} ${W/2} ${sol}T${W} ${sol}V${H}H0Z" fill="#0b0d1c"/>`;
 for(let k=0;k<8;k++){const dx=((k*45-az0+540)%360)-180;if(Math.abs(dx)<=80)s+=`<text x="${(W/2+dx*ech).toFixed(1)}" y="${H-10}" font-size="15" font-weight="700" text-anchor="middle" fill="#ffd66b">${['Nord','Nord-Est','Est','Sud-Est','Sud','Sud-Ouest','Ouest','Nord-Ouest'][k]}</text>`}
 return s+'</svg>'}
// une figure toute seule, le nord en haut : où tombe chaque étoile dans un cadre de W sur H
function cielCadre(id,W,H,marge){const E=cielFigEtoiles(id);let X=0,Y=0,Z=0;E.forEach(i=>{const a=ETOILES[i][0]/10,d=ETOILES[i][1]/10;X+=cCos(d)*cCos(a);Y+=cCos(d)*cSin(a);Z+=cSin(d)});
 const a0=Math.atan2(Y,X)/cRD,d0=Math.atan2(Z,Math.hypot(X,Y))/cRD;
 const pr=(a,d)=>{const c=cSin(d0)*cSin(d)+cCos(d0)*cCos(d)*cCos(a-a0),k=2/(1+c);return[-k*cCos(d)*cSin(a-a0),-k*(cCos(d0)*cSin(d)-cSin(d0)*cCos(d)*cCos(a-a0)),c]};
 let mx=.02,my=.02;E.forEach(i=>{const p=pr(ETOILES[i][0]/10,ETOILES[i][1]/10);mx=Math.max(mx,Math.abs(p[0]));my=Math.max(my,Math.abs(p[1]))});
 const ech=Math.min((W/2-marge)/mx,(H/2-marge)/my);
 return{E,pos:(a,d)=>{const p=pr(a,d);return p[2]<.3?null:[W/2+p[0]*ech,H/2+p[1]*ech]}}}
// la vignette d'une figure (pour la carte du ciel de l'enfant)
function cielVignette(id,allumee){const W=150,H=120,K=cielCadre(id,W,H,16),pe=i=>K.pos(ETOILES[i][0]/10,ETOILES[i][1]/10);
 return`<svg viewBox="0 0 ${W} ${H}" class="cielv"><rect width="${W}" height="${H}" rx="12" fill="${allumee?'#101649':'#1b1d33'}"/>${allumee?CIEL_FIG[id].l.map(([a,b])=>{const A=pe(a),B=pe(b);return`<line x1="${A[0].toFixed(1)}" y1="${A[1].toFixed(1)}" x2="${B[0].toFixed(1)}" y2="${B[1].toFixed(1)}" stroke="#7fe3ff" stroke-width="1.6" stroke-linecap="round"/>`}).join(''):''}${K.E.map(i=>{const p=pe(i);return`<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${(cielRayon(ETOILES[i][2])*.8).toFixed(1)}" fill="${allumee?CIEL_COUL[ETOILES[i][3]]:'#6a6f93'}"/>`}).join('')}</svg>`}

/* ---------- 6. La carte « Ce soir dans le vrai ciel » ---------- */
const cielFerme=()=>{SFX.tap();closeModal();if(state==='menu')showMenu()};
function cielCarte(){
 const S=cielS(),V=cielVille(),C=cielCeSoir(today(),V),ph=cielPhrases(C),F=CIEL_FIG[C.id],vu=!!S.f[C.id];
 $('bParents').classList.add('hide'); // sinon ce bouton du menu recouvre la croix de la carte
 const m=openModal(`<div class="card ciel"><div class="ctop"><span class="tag">🌙 Ce soir dans le vrai ciel</span><button class="say" id="ciSay" aria-label="Écouter">🔊</button><button class="x" id="ciX">✕</button></div>
  ${cielPanorama(C,Object.keys(S.f))}
  <p class="cielv2">Le ciel vers ${cielHeure(C.fig.haut?C.fig.t:C.soir)}, quand on regarde vers ${cielDir(C.fig.haut?C.fig.az:180)}. Un poing fermé, bras tendu : ✊.</p>
  <div class="cielt">${ph.map(t=>`<p>${esc(t)}</p>`).join('')}</div>
  <div class="btns"><button class="btn main" id="ciTr">✏️ ${vu?'Retracer':'Tracer'} ${esc(F.n)}</button><button class="btn" id="ciCol">🗺️ Ma carte du ciel</button></div>
  <p class="cielv2">📍 Ciel calculé pour ${esc(V[1])}. <button class="lien" id="ciV">Changer de ville</button></p></div>`,'ciel');
 const dit=()=>speak(ph.join(' '));dit();
 m.querySelector('#ciSay').onclick=()=>{SFX.tap();dit()};m.querySelector('#ciX').onclick=cielFerme;
 m.querySelector('#ciTr').onclick=()=>{SFX.tap();cielTracer(C.id,{fin:cielCarte})};
 m.querySelector('#ciCol').onclick=()=>{SFX.tap();cielCollection()};
 m.querySelector('#ciV').onclick=()=>{SFX.tap();cielChoixVille()};
}
function cielChoixVille(retour){const cur=cielVille()[0];retour=typeof retour==='function'?retour:cielCarte;
 const m=openModal(`<div class="card ciel"><div class="ctop"><span class="tag">📍 Pour les parents : la grande ville la plus proche</span><button class="x" id="cvX">✕</button></div>
  <p class="instr">Elle sert seulement à calculer le ciel. Ce choix reste sur la tablette.</p>
  <div class="cielvil">${CIEL_VILLES.map(v=>`<button class="seg${v[0]===cur?' sel':''}" data-v="${v[0]}">${esc(v[1])}</button>`).join('')}</div></div>`,'ciel');
 m.querySelector('#cvX').onclick=()=>{SFX.tap();retour()};
 m.querySelector('.cielvil').onclick=e=>{const b=e.target.closest('[data-v]');if(!b)return;SFX.ok();cielS().v=b.dataset.v;save();retour()};
}

/* ---------- 7. Tracer une figure, étoile par étoile ----------
   cielTracer(id,{fin,sansQuestion}) : on relie les étoiles en suivant le modèle en pointillé, dans l'ordre qu'on veut pourvu que le dessin reste d'un seul tenant.
   À la fin la figure s'allume, Bip raconte, puis une question. Les plus jeunes voient toujours quelle étoile toucher ; les grands seulement après 3 secondes
   ou après une erreur. À partir de 8 ans, une figure déjà sur la carte du ciel se retrace de mémoire, sans modèle. */
let cielTr=null;
const CIEL_NOTES=[523,587,659,784,880,1047,1175,1319,1568,1760,2093,2349,2637,3136];
function cielTracer(id,o){o=o||{};const F=CIEL_FIG[id],W=720,H=440,K=cielCadre(id,W,H,70),pe=i=>K.pos(ETOILES[i][0]/10,ETOILES[i][1]/10),petit=AGE()<=6,modele=!(AGE()>=8&&cielS().f[id]),ordre=cielOrdre(id);
 const pos={};K.E.forEach(i=>pos[i]=pe(i));const xy=i=>pos[i][0].toFixed(1)+'" y1="'+pos[i][1].toFixed(1),xy2=i=>pos[i][0].toFixed(1)+'" y2="'+pos[i][1].toFixed(1);
 let fond='';ETOILES.forEach((E,i)=>{if(pos[i])return;const p=pe(i);if(p&&p[0]>4&&p[0]<W-4&&p[1]>4&&p[1]<H-4)fond+=`<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${(cielRayon(E[2])*.9).toFixed(1)}" fill="${CIEL_COUL[E[3]]}" fill-opacity=".38"/>`});
 for(const t in CIEL_TACHE){const T=CIEL_TACHE[t],p=K.pos(T.a/10,T.d/10);if(p&&p[0]>30&&p[0]<W-30&&p[1]>20&&p[1]<H-20)fond+=`<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="9" fill="#cfe0ff" fill-opacity=".22"/><text x="${(p[0]+12).toFixed(1)}" y="${(p[1]+4).toFixed(1)}" font-size="12" fill="#9fb0e8">${T.n}</text>`}
 const patron=modele?F.l.map(([a,b])=>`<line x1="${xy(a)}" x2="${xy2(b)}" stroke="#7f8fd8" stroke-width="1.6" stroke-dasharray="2 7" stroke-linecap="round"/>`).join(''):'';
 const m=openModal(`<div class="card ciel"><div class="ctop"><span class="tag">✏️ Trace ${esc(F.n)}</span><button class="x" id="ctX">✕</button></div>
  <svg viewBox="0 0 ${W} ${H}" class="cielv ctrace" id="ctS"><rect width="${W}" height="${H}" rx="16" fill="#0a0d2c"/>${fond}${patron}<g id="ctL"></g>${K.E.map(i=>`<circle class="cte" data-i="${i}" cx="${pos[i][0].toFixed(1)}" cy="${pos[i][1].toFixed(1)}" r="${(cielRayon(ETOILES[i][2])*1.9+2).toFixed(1)}" fill="${CIEL_COUL[ETOILES[i][3]]}"/>`).join('')}<circle id="ctH" r="22" fill="none" stroke="#ffe27a" stroke-width="3" class="hide"/><g id="ctN"></g></svg>
  <p class="instr" id="ctM">${modele?'Relie les étoiles en suivant les pointillés !':'De mémoire : relie les étoiles !'}</p></div>`,'ciel');
 $('bParents').classList.add('hide');
 const svg=m.querySelector('#ctS'),msg=m.querySelector('#ctM'),halo=m.querySelector('#ctH'),allume=new Set(),faits=new Set();
 const voisine=i=>!allume.size||F.l.some(([a,b])=>a===i&&allume.has(b)||b===i&&allume.has(a));
 // l'étoile conseillée : la première du tracé qui n'est pas allumée et qui touche le dessin
 const cible=()=>{const c=ordre.find(i=>!allume.has(i)&&voisine(i));return c===undefined?null:c};
 const T={id,fini:false,faux:0,get cible(){return cible()},touche:null};
 const traits=()=>F.l.forEach(([a,b],k)=>{if(faits.has(k)||!allume.has(a)||!allume.has(b))return;faits.add(k);const A=pos[a],B=pos[b],L=Math.hypot(B[0]-A[0],B[1]-A[1]).toFixed(0);
  m.querySelector('#ctL').insertAdjacentHTML('beforeend',`<line x1="${xy(a)}" x2="${xy2(b)}" stroke="#7fe3ff" stroke-width="3.4" stroke-linecap="round" stroke-dasharray="${L}" stroke-dashoffset="${L}" class="ctl"/>`)});
 let hintT=0;const montre=()=>{const c=cible();if(c===null||!svg.isConnected||T.fini)return;halo.setAttribute('cx',pos[c][0].toFixed(1));halo.setAttribute('cy',pos[c][1].toFixed(1));halo.classList.remove('hide')};
 const suivant=()=>{clearTimeout(hintT);halo.classList.add('hide');if(petit||!allume.size)montre();else hintT=setTimeout(montre,3000)};
 T.touche=i=>{if(T.fini||!pos[i]||allume.has(i))return false;
  if(!voisine(i)){T.faux++;SFX.no();svg.classList.remove('non');svg.offsetWidth;svg.classList.add('non');msg.textContent='Pas celle-là… pars d’une étoile déjà allumée !';clearTimeout(hintT);montre();return false}
  allume.add(i);const e=svg.querySelector(`.cte[data-i="${i}"]`);if(e)e.classList.add('on');tone(CIEL_NOTES[Math.min(allume.size-1,CIEL_NOTES.length-1)],.35,'triangle',.2);traits();
  if(ETOILE_NOM[i]){m.querySelector('#ctN').insertAdjacentHTML('beforeend',`<text x="${(pos[i][0]+12).toFixed(1)}" y="${(pos[i][1]-10).toFixed(1)}" font-size="15" font-weight="700" fill="#ffe9a8">${ETOILE_NOM[i]}</text>`);msg.textContent=ETOILE_NOM[i].charAt(0).toUpperCase()+ETOILE_NOM[i].slice(1)+' !'}else msg.textContent=allume.size===1?'Bravo ! Et maintenant, la suivante.':pick(['Oui !','Encore une !','Continue !','Bien vu !']);
  if(allume.size===K.E.length)gagne();else suivant();return true};
 svg.addEventListener('pointerdown',ev=>{const r=svg.getBoundingClientRect(),x=(ev.clientX-r.left)*W/r.width,y=(ev.clientY-r.top)*H/r.height;let best=null,bd=1e9;
  // l'étoile la plus proche du doigt ; quand deux étoiles sont très proches, celle qui continue le dessin gagne
  for(const i of K.E){if(allume.has(i))continue;const dd=Math.hypot(pos[i][0]-x,pos[i][1]-y)-(voisine(i)?14:0);if(dd<bd){bd=dd;best=i}}
  if(best!==null&&bd<Math.max(46,46*W/r.width*.6))T.touche(best)});
 function gagne(){T.fini=true;clearTimeout(hintT);halo.classList.add('hide');svg.classList.add('fini');SFX.unlock();const n=K.E.length,S=cielS(),neuf=!S.f[id];
  msg.textContent=`Tu as tracé ${F.n} !`;speak(`Bravo ! Tu as tracé ${F.n}. ${CIEL_TXT[id][1]}`);
  const suite=()=>{if(neuf){S.f[id]=today();SAVE.stars+=5;save();toast('+5 ⭐ '+F.n.charAt(0).toUpperCase()+F.n.slice(1)+' brille sur ta carte du ciel !')}cielTr=null;closeModal();o.fin&&o.fin(id)};
  apresVoix(()=>{if(!m.isConnected||$('modal').dataset.k!=='ciel'||cielTr!==T)return;if(o.sansQuestion)return suite();
   askQ({kind:'m',title:'⭐ '+F.n,M:{txt:'Combien d’étoiles ?',say:`Combien d’étoiles as-tu reliées pour tracer ${F.n} ?`,ans:n,full:`${F.n.charAt(0).toUpperCase()+F.n.slice(1)} : ${n} étoiles !`,cid:'ext'},done:suite})},2600,9000)}
 m.querySelector('#ctX').onclick=()=>{SFX.tap();clearTimeout(hintT);cielTr=null;closeModal();(o.quitte||o.fin||(()=>{if(state==='menu')showMenu()}))(null)};
 cielTr=T;speak(modele?`Trace ${F.n} ! Relie les étoiles en suivant les pointillés.`:`Trace ${F.n}, de mémoire !`);suivant();
}

/* ---------- 8. La carte du ciel de l'enfant : toutes les figures, allumées une fois tracées ---------- */
function cielCollection(){const S=cielS(),jour=today(),ids=['triangle-hiver',...CIEL_SEM.map(x=>x[1])],ouv=id=>!!S.f[id]||id==='triangle-hiver'||CIEL_SEM.some(x=>x[1]===id&&jour>=x[0]),n=ids.filter(id=>S.f[id]).length;
 const m=openModal(`<div class="card ciel"><div class="ctop"><span class="tag">🗺️ Ma carte du ciel · ${n}/${ids.length}</span><button class="x" id="ccX">✕</button></div>
  <h2>${n?'Les figures que je sais tracer':'Trace ta première figure !'}</h2>
  <div class="cielcol">${ids.map(id=>ouv(id)?`<button class="cielf${S.f[id]?' on':''}" data-f="${id}">${cielVignette(id,!!S.f[id])}<b>${esc(CIEL_FIG[id].n)}</b></button>`:`<div class="cielf lock">${cielVignette(id,false)}<b>Bientôt…</b></div>`).join('')}</div></div>`,'ciel');
 m.querySelector('#ccX').onclick=()=>{SFX.tap();cielCarte()};
 m.querySelector('.cielcol').onclick=e=>{const b=e.target.closest('[data-f]');if(!b)return;SFX.tap();cielTracer(b.dataset.f,{fin:cielCollection})};
}
// le bouton du menu brille quand un rendez-vous du ciel tombe aujourd'hui ou demain
function cielBadge(){const r=cielRdv(today());$('mCiel').textContent='🌙 Ciel du soir'+(r&&r.dans<=1?' ✨':'')}
$('mCiel').addEventListener('click',()=>{audioInit();SFX.tap();$('menu').classList.add('hide');cielCarte()});
jeuTest({cielCarte,cielTracer,cielCollection,cielCeSoir,cielPhrases,cielVille,cielS,cielBadge,CIEL_FIG,ETOILES,get cielTr(){return cielTr}});
