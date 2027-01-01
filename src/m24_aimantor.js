/* ================= JOUR 24 : AIMANTOR, LE GÉANT MAGNÉTIQUE (Ganymède, la plus grande lune de Jupiter) =================
   Personnage original : Aimantor, un grand géant de fer gris-bleu, tout carré, avec un gros aimant en fer à cheval sur la tête
   (un bout rouge, le pôle Nord, et un bout bleu, le pôle Sud), des sourcils en limaille et de grosses mains rondes.
   Il fait « CLANG ! CLANG ! » en marchant.
   Gag : son aimant attire toutes les casseroles de la base de Bip (CLANG, CLANG, CLANG !) ; une casserole se colle sur son nez,
   et Bip lui-même s'envole et reste collé sur son ventre, l'antenne qui gigote (« Je suis collé ! »). POP, il retombe.
   Aimantor part avec la marmite de soupe de Bip et file dans sa grotte.
   Le lieu : src/l05_ganymede.js.
   Session 1 :
     🧭 la boussole folle (pas un gabarit) : près du fer d'Aimantor, la boussole de Bip ne montre plus le Nord… elle montre les
        casseroles cachées ! On la suit, on frappe le sol où elle tourne en rond : CLANG, une casserole sort (une question chacune) ;
        Bip dit aussi où elle est : au Nord, au Sud, à l'Est ou à l'Ouest
     🧲 les aimants qui collent (gabarit 'choisir') : ne toucher que ce qu'un aimant attire (le fer : vis, trombone, clou…),
        puis les nombres qui suivent la règle ; une question par manche
     🚩 la course des pôles (pas un gabarit, une course) : quatre drapeaux, Nord (rouge), Sud (bleu), Est (jaune), Ouest (vert) ;
        Bip crie une direction, on court au bon drapeau avant la fin du chrono ; trop tard : une casserole sur la tête (CLANG !),
        jamais de punition ; une question après chaque manche
   Session 2 : trois Aimantins (ses petits aimants qui trottinent) à attraper (une question chacun), puis le combat en 3 phases :
     1. l'épée attirée : quand son aimant est rouge, il attire le chevalier (et l'épée !) ; on frappe quand il devient bleu
     2. les casseroles : des casseroles tournent autour de lui ; les frapper pour qu'elles se collent sur sa tête… il ne voit plus rien
     3. retourner son aimant : l'aimant tourne sur sa tête ; frapper quand le bout rouge regarde le chevalier, en évitant les
        casseroles qui tombent dans les cercles rouges (elles font juste rebondir)
   Récompense : les gants aimants (garde-robe, emplacement « gants », sur tous les mondes ; jamais mis d'office) :
   avec eux, les étoiles viennent toutes seules dans les mains, de loin.
   Vrai fait : Ganymède, la plus grande lune du système solaire, est la seule lune connue qui a son propre champ magnétique.
   Faits relus le 1er janvier 2027 sur la page « Ganymede: Facts » de la NASA (science.nasa.gov/jupiter/jupiter-moons/ganymede/facts).
   Science du jeu, vraie aussi : un aimant attire le fer (et l'acier), pas le bois, le papier ni le plastique ; un aimant a deux pôles ;
   près d'un gros morceau de fer, une boussole ne montre plus bien le Nord. */

/* ---------- Bruitages ---------- */
Object.assign(MSFX,{
 amClang:()=>{for(const[f,v]of[[523,.16],[1187,.12],[1741,.08],[2963,.05]])tone(f*(.9+Math.random()*.2),.5,'triangle',v,.99);noise(.08,.18,4000)},
 amHum:()=>{tone(110,.5,'sawtooth',.06,1.02);tone(220,.5,'sine',.08,1.01)},
 amBoing:()=>{sweep('sine',[220,520,180],[.12,.35],.2,[900,1800,600]);tone(660,.12,'triangle',.08,1.5,.05)},
 amBip:()=>{tone(1320,.06,'sine',.12,1)},
 amFlip:()=>{sweep('square',[300,900,400,1100],[.1,.2,.3],.07,[900,2400,1100,2600]);tone(880,.2,'sine',.12,1.4,.15)}
});

/* ---------- La fiche (le noyau sait qu'il attend sur Ganymède grâce à « apres ») ---------- */
const AM=addMonster({id:'aimantor',day:24,planet:'ganymede',apres:'volcanix',appel:'« CLANG ! CLANG ! » Sur Ganymède, toutes les casseroles s’envolent.',
 n:'Aimantor',e:'🧲',where:'Ganymède · la plus grande lune de Jupiter',crysC:0xff5a5a,crysE:'🧲',
 fact:'Ganymède, la plus grande lune du système solaire, est la seule lune connue qui a son propre champ magnétique.',
 reward:'les gants aimants 🧤 : les étoiles viennent toutes seules dans tes mains, sur toutes les planètes',
 next:{id:'roulette',e:'🎡',where:'Jupiter · la station Nimbus',txt:'Tic, tic, tic… Sur la station Nimbus, au-dessus de Jupiter, une grande roue tourne toute seule. Qui veut jouer ? C’est Roulette, le monstre de la chance !'}});
AM.s.tr=Object.assign({c:0,e2:0,p:0,kid:[false,false,false]},AM.s.tr||{});

/* ---------- Récompense : les gants aimants, rouges et bleus, sur tous les mondes ---------- */
COSTUMES.push({id:'gantsaimants',slot:'gants',n:'Gants aimants d’Aimantor (attirent les étoiles)',e:'🧤'});
{const parts=[],g=new THREE.Group();
 [[hero.armL,0xe23b4e],[hero.armR,0x3d7bff]].forEach(([A,col])=>{const G=new THREE.Group();G.position.y=-.58;A.add(G);
  mesh(new THREE.SphereGeometry(.16,10,8),lam(col,{emissive:0x220a0a}),0,0,0,G);mesh(new THREE.TorusGeometry(.14,.045,6,14),lam(0xd8dce4),0,.13,0,G).rotation.x=Math.PI/2;parts.push(G)});
 cosParts.gantsaimants=g;
 // les morceaux suivent la visibilité du groupe (ils sont attachés aux bras du héros, pas au groupe)
 Object.defineProperty(g,'visible',{get(){return this._v},set(v){this._v=v;for(const p of parts)p.visible=v}});g.visible=Q.cos.gants==='gantsaimants'}
// le pouvoir des gants, partout : les étoiles proches (9 m) glissent vers le chevalier à pied ; il les prend comme d'habitude
const AM_ATTIRE=9;
AM.always=dt=>{
 if(Q.cos.gants!=='gantsaimants'||state!=='play'||me.car||!pickups.length)return;
 for(const s of pickups){if(!s.m.visible)continue;const dx=me.p.x-s.m.position.x,dz=me.p.z-s.m.position.z,d=Math.hypot(dx,dz);
  if(d>AM_ATTIRE||d<.3)continue;const k=Math.min(1,dt*3.2);s.m.position.x+=dx*k;s.m.position.z+=dz*k;s.m.position.y+=(me.p.y+1.2-s.m.position.y)*k}};
jeuTest({AM,AM_ATTIRE});
//==== LIEU ganymede ==== tout ce qui suit n’est chargé que sur Ganymède ; au-dessus : ce qui sert partout (fiche, cadeau)
Object.assign(AM,{
 why:'Il n’était pas méchant : Aimantor ne sait pas arrêter son aimant ! Tout se colle à lui, et il voulait juste goûter une bonne soupe chaude.',
 factMore:'Son champ magnétique fait briller des aurores près de ses pôles. Sous sa glace, Ganymède cache sans doute un océan d’eau salée.',
 story:'Aimantor, un géant de fer grognon, a attiré toutes les casseroles de Bip… et il est parti avec la marmite de soupe ! La boussole folle, les aimants qui collent et la course des pôles donnent les trois cristaux qui ouvrent sa grotte.',
 fightT:'Le combat de l’aimant : 3 phases (frapper quand son aimant est bleu, lui coller les casseroles sur la tête, retourner son aimant), puis le toucher quand il a le tournis',
 wakeT:'Aimantor a rallumé son aimant ! Recommence le même truc.',
 nextT:['CLANG ! Bravo ! Attention, il change de truc !','Super ! Dernière phase : retourne son aimant, et attention aux casseroles qui tombent !'],
 againT:['Ton épée est rechargée ! Recommence !','Super ! Encore une fois !']});
const amV=(x,y,z)=>new THREE.Vector3(x,y,z);
const amG=(x,z,h=0)=>amV(x,H(x,z)+h,z);
// les places : T1 la chasse aux casseroles, T2 les aimants qui collent, T3 la course des pôles, FV le film (près de la Comète),
// LR2 son repaire, AR l'arène devant le repaire
const AMW={T1:[-55,-85],T2:[88,-42],T3:[-92,48],FV:[24,-30],LR2:[70,126],AR:[58,98],cach:[],flags:[],kids:[],orb:[],chute:[]};
const AMT=AM.s.tr;
const AMS={asking:false,parle:false,bT:0,dirT:0};
const AMP={on:false,seq:[],k:0,t:0,lim:0,t0:0,tard:0};// la course des pôles (épreuve 3)
const AMF={p:amV(0,0,0),st:'',t:0,k:0,pol:0,polT:0,miss:0,a:0,dit:false,cT:0};
const amTrial=()=>!AM.s.film||AM.s.friend?0:!AM.s.crys[0]?1:!AM.s.crys[1]?2:!AM.s.crys[2]?3:0;
const amLv=()=>AGE()<=6?0:AGE()<=8?1:2;
// sur la carte et dans le jeu, le Nord est vers -z et l'Est vers +x (comme pour Bourrasque)
function amDir(dx,dz){return Math.abs(dx)>Math.abs(dz)?(dx>0?'à l’Est':'à l’Ouest'):(dz<0?'au Nord':'au Sud')}

/* ---------- Les questions (sans image : essais dans tests/aimantor.test.mjs) ---------- */
// ce qu'un aimant attire : le fer et l'acier ; pas le bois, le papier, le plastique, le tissu, le verre, les fruits
const AM_FER=['🔩 vis','📎 trombone','🧷 épingle','🔧 clé','🪛 tournevis','⚙️ roue'];
const AM_PAS=['🪵 bois','🍎 pomme','🎈 ballon','🧸 nounours','📄 papier','🪶 plume','🧦 chaussette','🥛 verre'];
function amTire(bons,faux,n){const nb=n===4?2:rint(2,3),B=shuffle(bons.slice()).slice(0,nb).map(lab=>({lab,bon:true})),F=shuffle(faux.slice()).slice(0,n-nb).map(lab=>({lab,bon:false}));return shuffle(B.concat(F))}
// une manche : des objets (manches 1 et 3), ou des nombres qui suivent une règle (manche 2)
function amManche(lv,i){
 const n=lv===0?4:5;
 if(i!==1)return{bornes:amTire(AM_FER,AM_PAS,n),consigne:`${i?'Encore des objets !':'Un aimant n’attire pas tout !'} Touche avec ton épée seulement ce que l’aimant attire : les objets en fer. Laisse les autres.`,court:'seulement les objets en fer',regle:'fer'};
 const R=[['plus grands que 5','plus grand que 5',x=>x>5,1,9],['pairs','pair',x=>x%2===0,1,20],['de la table de 5','dans la table de 5',x=>x%5===0,10,99]][lv];
 const de=(a,b,f)=>{const r=[];for(let x=a;x<=b;x++)if(x!==5&&f(x))r.push(x);return r};
 const bornes=amTire(de(R[3],R[4],R[2]).map(String),de(R[3],R[4],x=>!R[2](x)).map(String),n).map(b=>({lab:b.lab,bon:b.bon,v:Number(b.lab)}));
 return{bornes,consigne:`Maintenant, l’aimant n’attire que les nombres ${R[0]} ! Touche seulement les bornes dont le nombre est ${R[1]}.`,court:'les nombres '+R[0],regle:R[0],test:R[2]};
}
// une question d'épreuve : calcul ('m', choisi par Bip) ou mot choisi par le moteur ('sp'), au niveau normal de l'enfant
function amAsk(kind,title,done){AMS.asking=true;
 askQ({kind,easy:false,title,done:first=>{AMS.asking=false;SAVE.stars+=first?3:1;updHUD();done&&done(first)}})}
// la course des pôles : la suite des directions (jamais deux fois la même de suite), et le temps pour courir
const AM_POLES=[{k:'N',n:'le Nord',c:0xff4a4a,dx:0,dz:-1,co:'rouge'},{k:'S',n:'le Sud',c:0x3d7bff,dx:0,dz:1,co:'bleu'},{k:'E',n:'l’Est',c:0xffd23d,dx:1,dz:0,co:'jaune'},{k:'O',n:'l’Ouest',c:0x52d06b,dx:-1,dz:0,co:'vert'}];
function amSuite(lv,depart){const n=lv===0?3:4,s=[];let pr=depart;for(let j=0;j<n;j++){let i;do{i=rint(0,3)}while(i===pr);s.push(i);pr=i}return s}
const amChrono=lv=>[10,8,6.5][lv];

/* ---------- Les modèles ---------- */
function makeAimantor(o={}){
 const g=new THREE.Group(),B=new THREE.Group();g.add(B);
 const fer=lam(o.col||0x6d7b90,{emissive:0x2a3342,flatShading:true}),fonce=lam(0x4a5566,{emissive:0x161c26,flatShading:true}),noir=lam(0x141418),blanc=lam(0xffffff,{emissive:0x8a8a8a});
 // l'aimant : une matière à lui (on change sa couleur pendant le combat ; lam() partage les matières)
 const rouge=new THREE.MeshLambertMaterial({color:0xe23b4e,emissive:0x400a10}),bleu=new THREE.MeshLambertMaterial({color:0x3d7bff,emissive:0x0a1a40});
 const corps=new THREE.Group();corps.position.y=3.2;B.add(corps);
 mesh(new THREE.BoxGeometry(3.4,3.2,2.4),fer,0,0,0,corps);
 // des rivets sur le ventre (et un gros écrou en nombril : c'est pour rire)
 for(let i=0;i<6;i++)mesh(new THREE.SphereGeometry(.14,6,5),fonce,(i%3-1)*1.1,i<3?1.1:-1.1,1.22,corps);
 mesh(new THREE.CylinderGeometry(.32,.32,.2,6),fonce,0,-.5,1.24,corps).rotation.x=Math.PI/2;
 // sur son ventre, un grand rond qui a la couleur de son aimant (on le voit même quand la tête sort de l'écran)
 const badgeM=new THREE.MeshBasicMaterial({color:0xff5a5a}),badge=new THREE.Mesh(new THREE.CircleGeometry(.62,20),badgeM);badge.position.set(0,.35,1.23);corps.add(badge);
 const tete=new THREE.Group();tete.position.y=2.5;corps.add(tete);
 mesh(new THREE.BoxGeometry(2.2,1.8,2),fer,0,0,0,tete);
 const eyes=[-1,1].map(s=>{mesh(new THREE.SphereGeometry(.34,14,12),blanc,.55*s,.15,1.02,tete);const p=mesh(new THREE.SphereGeometry(.16,10,8),noir,.55*s,.15,1.3,tete);
  const sour=mesh(new THREE.BoxGeometry(.7,.16,.16),noir,.55*s,.62,1.05,tete);return{p,s,sour}});
 const bouche=mesh(new THREE.BoxGeometry(1,.16,.1),noir,0,-.48,1.02,tete);
 // le gros aimant en fer à cheval, sur la tête : il peut tourner (phase 3)
 const aim=new THREE.Group();aim.position.y=1.35;tete.add(aim);
 const arc=mesh(new THREE.TorusGeometry(.75,.28,8,16,Math.PI),rouge,0,.75,0,aim);arc.rotation.z=0;
 const bR=mesh(new THREE.BoxGeometry(.56,.75,.56),rouge,-.75,.35,0,aim),bB=mesh(new THREE.BoxGeometry(.56,.75,.56),bleu,.75,.35,0,aim);
 const pR=mesh(new THREE.BoxGeometry(.58,.2,.58),lam(0xd8dce4),-.75,-.05,0,aim),pB=mesh(new THREE.BoxGeometry(.58,.2,.58),lam(0xd8dce4),.75,-.05,0,aim);
 const halo=new THREE.Mesh(new THREE.SphereGeometry(1.5,12,8),glowM(0xff5a5a,.18));halo.position.y=.5;aim.add(halo);
 const bras=[-1,1].map(s=>{const A=new THREE.Group();A.position.set(2.1*s,1,0);corps.add(A);mesh(new THREE.BoxGeometry(.9,2.4,.9),fer,0,-1.1,0,A);mesh(new THREE.SphereGeometry(.65,10,8),fonce,0,-2.5,0,A);return A});
 const jambes=[-1,1].map(s=>{const J=mesh(new THREE.BoxGeometry(1.1,1.8,1.1),fonce,.85*s,.9,0,B);return J});
 const stars=new THREE.Group();stars.position.y=8.2;g.add(stars);stars.visible=false;for(let i=0;i<4;i++){const s=new THREE.Mesh(starGeo,starMat);s.scale.setScalar(.5);const a=i*Math.PI/2;s.position.set(Math.sin(a)*1.6,0,Math.cos(a)*1.6);stars.add(s)}
 const E={g,B,corps,tete,aim,halo,rouge,bleu,sq:0,talkT:0};
 E.signe=c=>{badgeM.color.setHex(c);halo.material.color.setHex(c)};
 // pôle 0 : rouge (il attire) ; 1 : bleu (le bon moment)
 E.pole=p=>{E.signe(p?0x3d7bff:0xff5a5a);rouge.emissive.setHex(p?0x200408:0x7a1420);bleu.emissive.setHex(p?0x2a50c0:0x0a1a40)};
 E.anim=(dt,t,o={})=>{
  E.sq=Math.max(0,E.sq-dt*2.5);E.talkT=Math.max(0,E.talkT-dt);const talk=o.talk||E.talkT>0;
  corps.position.y=3.2+(o.hop?Math.abs(Math.sin(t*6))*.6:Math.sin(t*2)*.06);B.rotation.z=o.dizzy?Math.sin(t*5)*.2:Math.sin(t*1.2)*.04;
  corps.scale.set(1+E.sq*.15,1-E.sq*.15,1+E.sq*.15);
  bras.forEach((A,i)=>{A.rotation.x=o.walk?Math.sin(t*6+i*3)*.6:0;A.rotation.z=(i?1:-1)*(o.up?2.4:o.hop?.6+Math.sin(t*12)*.3:.12+Math.sin(t*1.5+i)*.08)});
  jambes.forEach((J,i)=>{J.rotation.x=o.walk?Math.sin(t*6+i*3)*.5:0});
  bouche.scale.set(talk?.7+Math.abs(Math.sin(t*12))*.4:1,talk?1+Math.abs(Math.sin(t*12))*2:1,1);
  for(const e of eyes){e.p.position.x=.55*e.s+(o.dizzy?Math.sin(t*9+e.s)*.1:0);e.p.position.y=.15+(o.dizzy?Math.cos(t*9+e.s)*.1:0);e.sour.rotation.z=(o.content?.25:-.25)*e.s}
  halo.scale.setScalar(1+Math.sin(t*5)*.1);stars.visible=!!o.dizzy;stars.rotation.y+=dt*3};
 E.pole(0);E.anim(0,0);return E;
}
// une casserole (en fer : l'aimant l'attire !)
function makeCasserole(s=1){const g=new THREE.Group(),m=lam(0xb9c2cc,{emissive:0x1a1e24});mesh(new THREE.CylinderGeometry(.45*s,.38*s,.42*s,14,1,true),m,0,0,0,g);
 mesh(new THREE.CircleGeometry(.38*s,14),m,0,-.21*s,0,g).rotation.x=Math.PI/2;mesh(new THREE.BoxGeometry(.9*s,.08*s,.14*s),lam(0x2a2a30),.85*s,.12*s,0,g);return g}
// la marmite de soupe de Bip (il la chipe, puis la rend)
function makeMarmite(){const g=new THREE.Group();mesh(new THREE.CylinderGeometry(.5,.45,.55,14),lam(0xe0662f,{emissive:0x3a1000}),0,0,0,g);
 const soupe=mesh(new THREE.CircleGeometry(.46,14),glowM(0x9ad84a),0,.28,0,g);soupe.rotation.x=-Math.PI/2;for(const s of[-1,1])mesh(new THREE.TorusGeometry(.12,.04,6,10),lam(0x2a2a30),.55*s,.15,0,g);return g}
// un drapeau de la course des pôles : un mât, une toile de couleur et sa lettre
function makeDrapeau(P){const g=new THREE.Group();mesh(new THREE.CylinderGeometry(.09,.09,4,8),lam(0xd8dce4),0,2,0,g);
 const toile=mesh(new THREE.BoxGeometry(1.5,1,.06),glowM(P.c),.78,3.4,0,g);const lab=gabEtiquette(P.k,{taille:.9});lab.position.y=5.2;g.add(lab);
 const rond=mesh(new THREE.RingGeometry(2,2.5,24),glowM(P.c,.55),0,.1,0,g);rond.rotation.x=-Math.PI/2;return{g,toile,rond,lab}}

/* ---------- Le décor ---------- */
let AMM3=null,AMMA=null,AMBO=null,AME2=null,AMAUR=null;
{
 // l'aurore verte dans le ciel, vers le Nord (le champ magnétique de Ganymède fait briller des aurores près de ses pôles)
 {const c=document.createElement('canvas');c.width=64;c.height=128;const x=c.getContext('2d');const gr=x.createLinearGradient(0,0,0,128);
  gr.addColorStop(0,'rgba(120,255,170,0)');gr.addColorStop(.35,'rgba(140,255,180,.55)');gr.addColorStop(.8,'rgba(90,230,200,.35)');gr.addColorStop(1,'rgba(80,200,255,0)');x.fillStyle=gr;x.fillRect(0,0,64,128);
  // des rideaux plus ou moins clairs, puis les bords gauche et droit qui s'effacent (pas de coupure nette dans le ciel)
  x.globalCompositeOperation='destination-out';for(let i=0;i<64;i+=4){x.fillStyle=`rgba(0,0,0,${.15+.35*Math.abs(Math.sin(i*.7))})`;x.fillRect(i,0,2,128)}
  const tx=new THREE.CanvasTexture(c);tx.wrapS=THREE.RepeatWrapping;tx.repeat.x=3;
  const c2=document.createElement('canvas');c2.width=128;c2.height=4;const y=c2.getContext('2d');const gh=y.createLinearGradient(0,0,128,0);gh.addColorStop(0,'#000');gh.addColorStop(.25,'#fff');gh.addColorStop(.75,'#fff');gh.addColorStop(1,'#000');y.fillStyle=gh;y.fillRect(0,0,128,4);
  AMAUR=new THREE.Mesh(new THREE.CylinderGeometry(620,620,170,48,1,true,Math.PI*.78,Math.PI*.44),new THREE.MeshBasicMaterial({map:tx,alphaMap:new THREE.CanvasTexture(c2),transparent:true,side:THREE.DoubleSide,depthWrite:false,fog:false,blending:THREE.AdditiveBlending}));
  AMAUR.position.set(0,190,0);scene.add(AMAUR)}
 // les casseroles cachées de la boussole folle : trois places autour de l'épreuve, tournées au hasard à chaque visite
 {const a0=Math.random()*6.28;[[9,.2],[16,2.3],[13,4.3]].forEach(([r,a],i)=>{const x=AMW.T1[0]+Math.sin(a0+a)*r,z=AMW.T1[1]+Math.cos(a0+a)*r,C=makeCasserole(1.3);C.position.copy(amG(x,z,.3));C.visible=false;scene.add(C);
  const tas=mesh(new THREE.SphereGeometry(1.1,10,6,0,Math.PI*2,0,Math.PI/2),lam(0x6e675c,{flatShading:true}),0,0,0);tas.position.copy(amG(x,z,-.2));tas.scale.y=.45;scene.add(tas);
  AMW.cach.push({x,z,i,C,tas,t:0})})}
 // la boussole de Bip, au-dessus du chevalier pendant l'épreuve 1 (l'aiguille rouge montre la casserole la plus proche)
 {const g=new THREE.Group();const d=new THREE.Mesh(new THREE.CylinderGeometry(.75,.75,.12,20),lam(0xffe9b0,{emissive:0x3a2a00}));g.add(d);
  mesh(new THREE.TorusGeometry(.75,.08,6,20),lam(0xffc23d),0,.06,0,g).rotation.x=Math.PI/2;
  const ai=new THREE.Group();ai.position.y=.12;g.add(ai);mesh(new THREE.ConeGeometry(.14,.65,6),glowM(0xff3a3a),0,0,.34,ai).rotation.x=Math.PI/2;mesh(new THREE.ConeGeometry(.14,.65,6),lam(0xffffff),0,0,-.34,ai).rotation.x=-Math.PI/2;
  g.visible=false;scene.add(g);AMBO={g,ai}}
 // les quatre drapeaux de la course des pôles
 AMW.flags=AM_POLES.map(P=>{const D=makeDrapeau(P);const x=AMW.T3[0]+P.dx*13,z=AMW.T3[1]+P.dz*13;D.g.position.copy(amG(x,z));scene.add(D.g);return Object.assign(D,{x,z,P})});
 // le repaire d'Aimantor (une grotte gris fer) et ses casseroles qui tournent pendant le combat
 {const f=Math.atan2(AMW.AR[0]-AMW.LR2[0],AMW.AR[1]-AMW.LR2[1]);AM.lair=AMW.lair=makeLair(AMW.LR2[0],AMW.LR2[1],f,0x8a96a8)}
 AMW.orb=[0,1,2,3].map(i=>{const C=makeCasserole(1.2);C.visible=false;scene.add(C);return{C,i,a:i/4*Math.PI*2,colle:false,vole:0}});
 AMM3=makeAimantor();scene.add(AMM3.g);AMM3.g.visible=false;
 AMMA=makeMarmite();scene.add(AMMA);AMMA.visible=false;
 // les trois Aimantins, ses petits aimants en fer à cheval qui trottinent (session 2)
 AMW.kids=[0,1,2].map(i=>{const g=new THREE.Group();const r=new THREE.MeshLambertMaterial({color:0xe23b4e,emissive:0x400a10});
  mesh(new THREE.TorusGeometry(.5,.2,8,14,Math.PI),r,0,.6,0,g);mesh(new THREE.BoxGeometry(.4,.5,.4),r,-.5,.35,0,g);mesh(new THREE.BoxGeometry(.4,.5,.4),lam(0x3d7bff),.5,.35,0,g);
  for(const k of[-1,1]){mesh(new THREE.SphereGeometry(.13,8,6),lam(0xffffff,{emissive:0x888888}),.22*k,.95,.18,g);mesh(new THREE.SphereGeometry(.06,6,5),lam(0x141418),.22*k,.95,.29,g)}
  g.visible=false;scene.add(g);return{g,i,a:i*2.1,st:'run',t:0,dir:1}});
 // 🧲 les aimants qui collent (gabarit 'choisir') : le fer, puis des nombres qui suivent une règle, puis le fer encore
 AME2=gabEpreuve({mode:'choisir',centre:AMW.T2,rayon:7,n:3,nom:'Les aimants qui collent',icone:'🧲',couleur:0xff5a5a,fait:()=>AMT.e2,note:i=>{AMT.e2=i+1},
  bonne:d=>{const b=AME2.B.find(x=>x.d===d);if(b){MSFX.amClang();floatText('CLING !',b.g.position.clone().add(amV(0,4.2,0)),'#ffd23d')}},
  fin:()=>{say('Tout ce qui est en fer a collé à l’aimant ! Et regarde : un cristal est collé dessus, lui aussi.');const p=me.p.clone().add(amV(0,2.5,0));
   setTimeout(()=>monGiveCrystal(AM,1,p,'Épreuve 3 : la course des pôles. Suis le rayon jusqu’aux quatre drapeaux !'),1300)},
  manche:i=>{const M=amManche(amLv(),i);M.question={kind:i===1?'m':'sp',easy:false,title:'🧲 Les aimants qui collent'};return M}});
}
// occupé seulement pendant une question, ou pendant une manche de la course des pôles (30 s au plus) : jamais pendant une épreuve entière
AM.busy=()=>AMS.asking||(AMP.on&&performance.now()-AMP.t0<30000)||!!(AME2&&AME2.occupe());

/* ---------- Le film d'annonce (~21 s) ---------- */
function amIntro(){
 const v=amV,E=AMM3,C=amG(...AMW.FV),t0=()=>performance.now()/1000;const B0=C.clone().add(v(-6,2.2,-6));
 // devant lui (il regarde Bip) et sur le côté : pour coller les casseroles et Bip sur son ventre, pas dans son dos
 const F=v(B0.x-C.x,0,B0.z-C.z).normalize(),S=v(F.z,0,-F.x),colle=(a,h,s)=>E.g.position.clone().addScaledVector(F,a).addScaledVector(S,s).add(v(0,h,0));
 // la petite cuisine de Bip : trois casseroles et la marmite, posées près de la Comète
 const cuis=[0,1,2].map(i=>{const k=makeCasserole(1);k.position.copy(C).add(v(-8+i*1.3,.4,-3));scene.add(k);return k});let pop=0,fait=0,bipC=0,vol=0;
 AMMA.visible=true;AMMA.position.copy(C).add(v(-5,.4,-4));
 playFilm([
  {d:5,on(){say('Bip bip ! Bienvenue sur Ganymède ! Je fais une bonne soupe chaude dans ma marmite. Et regarde le ciel : une aurore verte ! Oh… le sol tremble ?');setTimeout(()=>{if(film.on){MSFX.amHum();camShake=.2}},3200)},
   upd(k,dt){const t=t0();bip.position.copy(B0).add(v(0,Math.sin(t*3)*.12,0));bip.lookAt(AMMA.position.x,bip.position.y,AMMA.position.z);if(k>.7)film.shake=.15},
   cam:k=>[C.clone().add(v(-14+k*3,4,6)),C.clone().add(v(-40,120,-500))],snap:true},
  {d:5.5,on(){E.g.visible=true;E.talkT=3;SFX.crack();camShake=.4;say('BOUM ! Un géant sort de la glace ! C’est Aimantor, le géant magnétique ! Il a un gros aimant sur la tête !');setTimeout(()=>film.on&&bigText('Aimantor !'),1200)},
   upd(k,dt){const t=t0();const q=Math.min(1,k*1.8);E.g.position.copy(C).add(v(0,-7+q*7,0));E.g.rotation.y=Math.atan2(B0.x-C.x,B0.z-C.z);E.anim(dt,t,{talk:k>.4,up:k>.5});
    if(!pop&&q>=1){pop=1;burst(C.clone().add(v(0,2,0)),0xc4c2bc,60,8);film.shake=.4;MSFX.amClang()}bip.position.copy(B0)},
   cam:k=>[C.clone().add(v(-11,6,-7)),C.clone().add(v(0,5,0))],snap:true},
  {d:6,on(){say('Son aimant s’allume… CLANG ! CLANG ! CLANG ! Toutes les casseroles de Bip volent vers lui ! Et… Bip aussi ! « Au secours, je suis collé ! »');MSFX.amHum()},
   upd(k,dt){const t=t0();E.anim(dt,t,{content:k>.5,talk:k>.6});E.halo.scale.setScalar(1.4+Math.sin(t*20)*.2);
    cuis.forEach((K,i)=>{const q=clamp((k-.08-i*.08)/.2,0,1);const cible=i===1?colle(1.6,5.7,0):colle(1.4,4.4,-1.2+i*1.2);K.position.lerp(cible,q*q);K.rotation.z+=dt*8*(1-q);if(q>=1&&!(fait&(1<<i))){fait|=1<<i;MSFX.amClang();floatText('CLANG !',K.position.clone().add(v(0,1,0)),'#ffd23d')}});
    const qb=clamp((k-.45)/.15,0,1);if(qb<1)bip.position.copy(B0).lerp(colle(1.8,3.3,0),qb*qb);
    else{if(!bipC){bipC=1;MSFX.amClang();camShake=.3}bip.position.copy(colle(1.8,3.3,0));bip.rotation.z=Math.sin(t*18)*.25;if(Math.random()<dt*.7)floatText(pick(['Je suis collé !','Au secours !']),bip.position.clone().add(v(0,1.2,0)),'#9ff3ff')}},
   cam:k=>[C.clone().add(v(-13,6,-9)),C.clone().add(v(-2,4,-1))],snap:true},
  {d:5,on(){bip.rotation.z=0;MSFX.pop();say('POP ! Bip retombe sur les fesses. Hé ! Il prend ma marmite de soupe ! Il file dans sa grotte, tout là-bas. Il faut le suivre !')},
   upd(k,dt){const t=t0(),L=AMW.lair;const qb=clamp(k/.2,0,1);bip.position.copy(colle(1.8,3.3,0)).lerp(B0,qb);bip.position.y+=Math.sin(qb*Math.PI)*1.5;
    if(k<.4){E.anim(dt,t,{talk:1,content:1});const q=clamp((k-.15)/.25,0,1);AMMA.position.lerpVectors(C.clone().add(v(-5,.4,-4)),E.g.position.clone().add(v(2.4,1.6,.8)),q);
     if(q>=1&&!vol){vol=1;SFX.star();floatText('Ma soupe !',B0.clone().add(v(0,1.2,0)),'#9ad84a')}}
    else{E.anim(dt,t,{walk:1});const q=(k-.4)/.6;E.g.position.copy(C).lerp(amG(C.x+10,C.z+14),q);E.g.rotation.y=Math.atan2(L.x-C.x,L.z-C.z);AMMA.position.copy(E.g.position).add(v(2.4,1.6,.8));
     if(Math.random()<dt*3)MSFX.amClang()}},
   cam:k=>[C.clone().add(v(-14,7,-6)),E.g.position.clone().add(v(0,3,0))],snap:false}
 ],()=>{for(const K of cuis)scene.remove(K);AMMA.visible=false;bip.rotation.z=0;AM.s.film=true;save();AM.start();updCam(0,true);setObjective();
  setTimeout(()=>say('Épreuve 1 : la boussole folle ! Près du fer d’Aimantor, ma boussole ne montre plus le Nord… elle montre les casseroles cachées ! Suis son aiguille rouge.'),800)});
}
AM.intro=()=>amIntro();

/* ---------- Placement selon l'avancée ---------- */
const amHomeP=()=>{const L=AMW.lair;return amG(L.front[0]-L.fwd.z*7,L.front[1]+L.fwd.x*7)};
AM.start=()=>{
 AMS.asking=false;AMS.parle=false;AMP.on=false;if(fight.on&&fight.m===AM)return;
 AMW.kids.forEach(k=>{k.st=AMT.kid[k.i]?'gone':'run';k.g.visible=false});
 AMW.orb.forEach(o=>{o.C.visible=false;o.colle=false});amChuteOff();AMBO.g.visible=false;
 // les casseroles déjà trouvées restent hors du sol ; les autres sont cachées sous leur tas
 AMW.cach.forEach(c=>{const f=c.i<AMT.c;c.C.visible=f;c.tas.visible=!f});
 AMM3.g.visible=false;AMM3.g.scale.setScalar(1);AMM3.pole(0);AMM3.aim.rotation.y=0;AMM3.g.position.copy(amHomeP());
 const L=AM.lair;L.setSlots(monCrys(AM));if(AM.s.friend||monSession(AM)===2)L.openDoor(true);else L.close();
 for(const D of AMW.flags){D.rond.visible=false}
};

/* ---------- 🧭 Épreuve 1 : la boussole folle ---------- */
// la casserole qu'on cherche : dans l'ordre (la 1re, puis la 2e, puis la 3e)
const amCach=()=>AMW.cach.find(c=>c.i===AMT.c)||null;
function amBoussoleUpd(dt,t){
 const c=amCach(),on=amTrial()===1&&!!c&&state==='play'&&!me.car&&!film.on;AMBO.g.visible=on&&!AMS.asking;if(!on)return;
 AMBO.g.position.copy(me.p).add(amV(0,3.3+Math.sin(t*3)*.08,0));const dx=c.x-me.p.x,dz=c.z-me.p.z,d=Math.hypot(dx,dz);
 // tout près de la casserole, l'aiguille tourne en rond ; sinon elle la montre
 if(d<3.2)AMBO.ai.rotation.y+=dt*9;else AMBO.ai.rotation.y=Math.atan2(dx,dz);
 // un petit bip, de plus en plus rapide quand on s'approche
 AMS.bT-=dt;if(AMS.bT<=0&&d<40){AMS.bT=clamp(d/14,.18,1.6);MSFX.amBip()}
 // Bip dit aussi la direction (Nord, Sud, Est, Ouest), de temps en temps
 AMS.dirT-=dt;if(AMS.dirT<=0&&d>6&&d<60&&!AMS.asking&&!voixParle()){AMS.dirT=14;say(`La casserole est ${amDir(dx,dz)} ! Suis l’aiguille rouge.`)}
 c.tas.rotation.y+=dt*(d<3.2?4:0)}
function amCreuse(c){
 AMS.asking=true;c.tas.visible=false;c.C.visible=true;c.C.position.copy(amG(c.x,c.z,.3));MSFX.amClang();SFX.hit();burst(amG(c.x,c.z,.8),0xc4c2bc,30,5);bigText('CLANG !');
 const n=AMT.c;say(['Une casserole de Bip ! Elle était cachée sous la glace. Elle te pose une question :','Deuxième casserole ! Sa question :','La dernière casserole ! Une question, et le cristal est à toi !'][n]);
 setTimeout(()=>amAsk(['m','sp','m'][n],`🧭 La boussole folle : casserole ${n+1}/3`,()=>{AMT.c=n+1;save();setObjective();AMS.dirT=3;
  if(AMT.c<3){say(`Bravo ! La boussole cherche la casserole suivante. Encore ${3-AMT.c} !`);return}
  say('Les trois casseroles ! Ma boussole se calme… elle montre de nouveau le Nord. Et voilà le cristal !');const p=c.C.position.clone().add(amV(0,2.5,0));
  setTimeout(()=>monGiveCrystal(AM,0,p,'Épreuve 2 : les aimants qui collent. Suis le rayon !'),1200)}),900)}

/* ---------- 🚩 Épreuve 3 : la course des pôles ---------- */
function amPoleNear(){let b=-1,bd=1e9;AMW.flags.forEach((D,i)=>{const d=Math.hypot(me.p.x-D.x,me.p.z-D.z);if(d<bd){bd=d;b=i}});return b}
function amAppel(){const P=AM_POLES[AMP.seq[AMP.k]],lv=amLv();AMP.t=0;AMP.lim=amChrono(lv)+(AMP.tard?3:0);AMW.flags.forEach((D,i)=>D.rond.visible=i===AMP.seq[AMP.k]&&(lv===0||AMP.tard>0));
 MSFX.amBoing();bigText(P.k+' !');say(lv===0?`Cours au drapeau ${P.co} : ${P.n} !`:`Cours vers ${P.n} !`,true)}
function amCourse(){if(AMP.on)return;AMP.on=true;AMP.t0=performance.now();AMP.k=0;AMP.tard=0;AMP.seq=amSuite(amLv(),amPoleNear());
 say(AMT.p?'Nouvelle manche ! Écoute bien la direction…':'La course des pôles ! Quatre drapeaux : le Nord en rouge, le Sud en bleu, l’Est en jaune, l’Ouest en vert. Je crie une direction, et tu cours au bon drapeau !');
 setTimeout(()=>{if(AMP.on)amAppel()},AMT.p?1500:5200)}
function amCourseUpd(dt,t){
 for(const D of AMW.flags){D.toile.rotation.y=Math.sin(t*3+D.x)*.3;if(D.rond.visible)D.rond.scale.setScalar(1+Math.sin(t*6)*.08)}
 if(!AMP.on||AMS.asking||AMP.lim<=0)return;AMP.t+=dt;const D=AMW.flags[AMP.seq[AMP.k]];
 if(Math.hypot(me.p.x-D.x,me.p.z-D.z)<3){// arrivé au bon drapeau
  AMP.lim=0;AMP.tard=0;D.rond.visible=false;SFX.star();burst(D.g.position.clone().add(amV(0,3.5,0)),D.P.c,26,5);floatText(pick(['Bravo !','Bien joué !','Super !']),D.g.position.clone().add(amV(0,6,0)),'#fff');AMP.k++;
  if(AMP.k<AMP.seq.length){setTimeout(()=>{if(AMP.on)amAppel()},1100);return}
  // la manche est finie : une question
  AMP.on=false;AMS.asking=true;SFX.ok();bigText('Bravo !');const n=AMT.p;setTimeout(()=>amAsk(['m','sp','m'][n],`🚩 La course des pôles ${n+1}/3`,()=>{AMT.p=n+1;save();setObjective();
   if(AMT.p<3){say('Bravo ! Encore une manche, un peu plus longue…');setTimeout(()=>{if(amTrial()===3)amCourse()},1800);return}
   say('Les quatre drapeaux dansent ! Tu connais le Nord, le Sud, l’Est et l’Ouest. Un cristal tombe du drapeau rouge !');const p=AMW.flags[0].g.position.clone().add(amV(0,3,0));setTimeout(()=>monGiveCrystal(AM,2,p,''),1300)}),800);return}
 // trop tard : une casserole tombe sur la tête (CLANG !), puis on recommence la même direction avec plus de temps
 if(AMP.t>AMP.lim){AMP.lim=0;AMP.tard++;const c=makeCasserole(1);c.position.copy(me.p).add(amV(0,2.2,0));scene.add(c);MSFX.amClang();floatText('CLANG ! Sur la tête !',me.p.clone().add(amV(0,3.4,0)),'#ffd23d');
  say(`Oups, trop lent ! Pas grave : ${AM_POLES[AMP.seq[AMP.k]].n}, c’est le drapeau ${AM_POLES[AMP.seq[AMP.k]].co}. Encore une fois, avec plus de temps !`);setTimeout(()=>{scene.remove(c);if(AMP.on)amAppel()},2600)}}

/* ---------- Session 2 : les Aimantins qui trottinent ---------- */
const amKidNext=()=>{let b=null,bd=1e9;for(const k of AMW.kids){if(k.st!=='run')continue;const d=k.g.position.distanceTo(me.p);if(d<bd){bd=d;b=k}}return b};
function amCatch(k){
 if(k.st!=='run'||AMS.asking)return;AMS.asking=true;me.monHit=true;k.st='ask';MSFX.amClang();SFX.hit();const n=AMT.kid.filter(Boolean).length;floatText('CLING ! Attrapé !',k.g.position.clone().add(amV(0,1.8,0)),'#ffd23d');
 say(n===0?'Tu as attrapé un Aimantin, un petit aimant d’Aimantor ! Il rentre chez lui si tu réponds à sa question :':n===1?'Encore un Aimantin ! Sa question :':'Le dernier Aimantin ! Sa question :');
 setTimeout(()=>amAsk(['sp','m','sp'][n],`🧲 L’Aimantin ${n+1}/3`,()=>{AMT.kid[k.i]=true;save();k.st='fly';k.t=0;SFX.star();const r=3-AMT.kid.filter(Boolean).length;
  if(r)say(`L’Aimantin trottine vers la grotte ! Encore ${r} à attraper.`);else{SFX.unlock();say('Tous les Aimantins sont rentrés ! Va devant la grotte d’Aimantor : il veut jouer.')}setObjective()}),1200);
}
function amKidsUpd(dt,t){
 const s2=monSession(AM)===2&&!fight.on;
 for(const k of AMW.kids){k.t+=dt;const g=k.g;
  if(k.st==='run'){g.visible=s2;if(!s2)continue;const near=Math.hypot(g.position.x-me.p.x,g.position.z-me.p.z);if(near<6&&k.t>1.5){k.dir=-k.dir;k.t=0}
   k.a+=k.dir*(near<9?[.4,.55,.7][amLv()]:.28)*dt;g.position.copy(amG(AMW.AR[0]+Math.cos(k.a)*12,AMW.AR[1]-3+Math.sin(k.a)*9,Math.abs(Math.sin(t*9+k.i))*.4));g.rotation.y=k.a*k.dir+Math.PI/2}
  else if(k.st==='ask')g.visible=true;
  else if(k.st==='fly'){const L=AMW.lair;g.position.x=lerp(g.position.x,L.front[0],dt*1.3);g.position.z=lerp(g.position.z,L.front[1],dt*1.3);g.position.y=H(g.position.x,g.position.z)+Math.abs(Math.sin(k.t*9))*.5;if(k.t>2.4){k.st='gone';g.visible=false}}
  else g.visible=false}
}

/* ---------- Cibles, carnet, mini-carte ---------- */
AM.trials=()=>[
 {d:AM.s.crys[0],e:'🧭',t:'La boussole folle : suis l’aiguille rouge jusqu’aux casseroles cachées',p:`${AMT.c}/3`},
 {d:AM.s.crys[1],e:'🧲',t:'Les aimants qui collent : touche seulement ce que l’aimant attire',p:`${AMT.e2}/3`},
 {d:AM.s.crys[2],e:'🚩',t:'La course des pôles : cours au drapeau que Bip crie',p:`${AMT.p}/3`}];
AM.target=()=>{const tr=amTrial();if(!tr)return null;
 if(tr===1){const c=amCach();if(!c)return null;// (les trois casseroles trouvées : le cristal arrive)
  // le rayon mène à l'épreuve ; là, c'est la boussole qui guide
  const loin=Math.hypot(me.p.x-AMW.T1[0],me.p.z-AMW.T1[1])>34;return loin?[AMW.T1[0],AMW.T1[1],`Épreuve 1 · ${AM.trials()[0].t} (${AMT.c}/3)`]:[AMW.T1[0],AMW.T1[1],`Épreuve 1 · suis l’aiguille rouge de la boussole (${AMT.c}/3)`]}
 if(tr===2)return AME2.cible()||[AMW.T2[0],AMW.T2[1],`Épreuve 2 · ${AM.trials()[1].t} (${AMT.e2}/3)`];
 if(AMP.on&&AMP.lim>0){const D=AMW.flags[AMP.seq[AMP.k]];return amLv()===0||AMP.tard?[D.x,D.z,`Cours vers ${D.P.n} (drapeau ${D.P.co})`]:[AMW.T3[0],AMW.T3[1],`Cours vers ${D.P.n} !`]}
 return[AMW.T3[0],AMW.T3[1],`Épreuve 3 · ${AM.trials()[2].t} (${AMT.p}/3)`]};
AM.target2=()=>{const k=amKidNext();
 return k?[k.g.position.x,k.g.position.z,`Session 2 : attrape les Aimantins avec ton épée (${AMT.kid.filter(Boolean).length}/3)`]:[AMW.AR[0],AMW.AR[1],'Va devant la grotte d’Aimantor : le combat de l’aimant commence !']};
AM.map=(c,tx,tz)=>{
 if(!AM.s.film)return;c.font='18px sans-serif';const tr=amTrial();
 if(tr===1)c.fillText('🧭',tx(AMW.T1[0]),tz(AMW.T1[1]));// (la casserole, elle, n'est pas sur la carte : c'est la boussole qui la trouve)
 else if(tr===2){if(AME2.actif)AME2.carte(c,tx,tz);else c.fillText('🧲',tx(AMW.T2[0]),tz(AMW.T2[1]))}
 else if(tr===3)for(const D of AMW.flags){c.fillStyle='#'+D.P.c.toString(16).padStart(6,'0');c.fillText(D.P.k,tx(D.x)-5,tz(D.z)+6)}
 if(monSession(AM)===2)for(const k of AMW.kids)if(k.st==='run'&&k.g.visible)c.fillText('🧲',tx(k.g.position.x),tz(k.g.position.z));
 c.font='20px sans-serif';c.fillText(AM.s.friend?'😊':'🧲',tx(AMW.LR2[0]),tz(AMW.LR2[1]))};
AM.strike=R=>{
 if(me.monHit||fight.on||AMS.asking)return false;const tr=amTrial();
 if(tr===1){const c=amCach();if(c&&Math.hypot(me.p.x-c.x,me.p.z-c.z)<R+2.2){me.monHit=true;amCreuse(c);return true}}
 if(tr===2&&AME2.frappe(R))return true;
 if(monSession(AM)===2){const k=amKidNext();if(k&&k.g.visible&&Math.hypot(k.g.position.x-me.p.x,k.g.position.z-me.p.z)<R+1.8){amCatch(k);return true}}
 return false};

/* ---------- Le combat de l'aimant ---------- */
function amCamFade(){if(AMM3.g.visible)AMM3.g.visible=camera.position.distanceTo(AMM3.g.position.clone().add(amV(0,3,0)))>5}
const amNeed=()=>amLv()?3:2;
// phase 1 : son aimant change de couleur ; rouge, il attire le chevalier (et l'épée) ; bleu, c'est le moment de frapper
function amAttire(dt){const dx=AMF.p.x-me.p.x,dz=AMF.p.z-me.p.z,d=Math.hypot(dx,dz);if(d<5.5||me.car)return;const k=Math.min(d-5.5,[1.2,1.8,2.4][amLv()]*dt);me.p.x+=dx/d*k;me.p.z+=dz/d*k}
function amPres(R){return Math.hypot(me.p.x-AMF.p.x,me.p.z-AMF.p.z)<R+4.2}
function amBon(txt){AMF.k++;AMM3.sq=1.2;MSFX.amBoing();burst(AMF.p.clone().add(amV(0,5,0)),0x3d7bff,30,6);floatText(txt,AMF.p.clone().add(amV(0,8,0)),'#9ff3ff');camShake=.25}
function amRate(txt){AMF.miss++;MSFX.amClang();floatText(txt,me.p.clone().add(amV(0,3,0)),'#ffd23d');
 if(AMF.miss===2)say(fight.ph===0?'Attends que son aimant devienne bleu, puis frappe !':'Attends que le bout rouge de l’aimant te regarde, puis frappe !',true)}
// phase 2 : les casseroles qui tournent autour de lui ; on les frappe, elles se collent sur sa tête
function amOrbPos(o){return AMF.p.clone().add(amV(Math.sin(o.a)*6.5,2+Math.sin(o.a*2)*.6,Math.cos(o.a)*6.5))}
function amOrbOn(n){AMW.orb.forEach((o,i)=>{o.C.visible=i<n;o.colle=false;o.vole=0;o.a=i/n*Math.PI*2})}
// phase 3 : des casseroles tombent près du chevalier (un cercle rouge prévient) ; elles font juste rebondir
function amChute(){let b=AMW.chute.find(x=>!x.on);if(!b){const ring=new THREE.Mesh(new THREE.RingGeometry(1.3,1.8,24),glowM(0xff4a3d,.7));ring.rotation.x=-Math.PI/2;scene.add(ring);
  const C=makeCasserole(1.1);scene.add(C);b={ring,C,on:false};AMW.chute.push(b)}
 const a=Math.random()*6.28,r=Math.random()*3;b.p=amG(me.p.x+Math.sin(a)*r,me.p.z+Math.cos(a)*r);b.on=true;b.t=0;b.ring.position.copy(b.p).add(amV(0,.12,0));b.ring.visible=true;b.C.visible=true}
function amChuteUpd(dt){for(const b of AMW.chute){if(!b.on)continue;b.t+=dt;const k=b.t/1.5;b.C.position.copy(b.p).add(amV(0,14*(1-k)+.3,0));b.C.rotation.x+=dt*6;b.ring.scale.setScalar(1.2-k*.4);
 if(k>=1){b.on=false;b.ring.visible=false;b.C.visible=false;MSFX.amClang();burst(b.p.clone().add(amV(0,.5,0)),0xc4c2bc,18,4);
  if(Math.hypot(me.p.x-b.p.x,me.p.z-b.p.z)<1.9&&me.p.y<b.p.y+2){me.v.set((me.p.x-b.p.x)*3,6.5,(me.p.z-b.p.z)*3);me.ground=false;SFX.boing();floatText('CLANG ! Boing !',me.p.clone().add(amV(0,2.4,0)),'#ffd23d')}}}}
function amChuteOff(){for(const b of AMW.chute){b.on=false;b.ring.visible=false;b.C.visible=false}}
// l'aimant qui tourne : le bout rouge regarde-t-il le chevalier ? (fenêtre plus large pour les petits)
function amVise(){const a=AMM3.aim.rotation.y+AMM3.g.rotation.y,dir=Math.atan2(me.p.x-AMF.p.x,me.p.z-AMF.p.z);
 // le bout rouge est à -x de l'aimant : sa direction dans le monde est l'angle a - π/2
 let d=(a-Math.PI/2)-dir;d=Math.atan2(Math.sin(d),Math.cos(d));return Math.abs(d)<[.75,.55,.42][amLv()]}
function amFinPhase(txt){AMF.st='stun';fightStun(txt)}
// un grand anneau au sol autour de lui, de la couleur de son aimant : on voit le bon moment même de tout près
let AMRING=null;
function amRing(on){if(!AMRING){AMRING=new THREE.Mesh(new THREE.RingGeometry(4.6,5.3,40),new THREE.MeshBasicMaterial({color:0xff5a5a,transparent:true,opacity:.6,depthWrite:false}));AMRING.rotation.x=-Math.PI/2;scene.add(AMRING)}
 AMRING.visible=on;if(on){AMRING.position.copy(AMF.p).add(amV(0,.15,0));AMRING.material.color.copy(AMM3.halo.material.color)}}
AM.fight={
 pos:()=>AMF.p,rad:()=>3,
 hint:()=>fight.mode==='stun'?'Vite, touche Aimantor : il a le tournis !':fight.mode==='q'?'Réponds pour recharger ton épée':fight.mode==='intro'?'Aimantor sort de sa grotte…':AM.fight.phases[fight.ph].hint,
 start(){AM.lair.openDoor();AMM3.g.visible=true;AMM3.g.scale.setScalar(.85);AMF.p.copy(amHomeP());AMF.t=0;AMF.st='';AMM3.pole(0);
  say('Aimantor : « Grrr ! Ma soupe, mes casseroles ! Tout colle à moi, et je ne sais pas arrêter mon aimant ! Approche, si tu l’oses ! »',true);AMM3.talkT=3;MSFX.amHum()},
 stun(on){},
 ouch(){AMM3.sq=1.4;MSFX.amClang();burst(AMF.p.clone().add(amV(0,4,0)),0xffd23d,40,7);floatText(pick(['CLANG !','Ouille, ça chatouille !','Bzzz !']),AMF.p.clone().add(amV(0,8,0)),'#ffd23d')},
 upd(dt,t){
  if(fight.mode==='win')return;const E=AMM3;
  if(fight.mode==='intro'){AMF.t+=dt;AMF.p.lerp(amG(...AMW.AR),Math.min(1,dt*1.2));E.g.visible=true;E.g.position.copy(AMF.p);E.g.rotation.y=Math.atan2(me.p.x-AMF.p.x,me.p.z-AMF.p.z);E.anim(dt,t,{talk:AMF.t<2,walk:AMF.t<2.6});
   if(AMF.t>3.4){SFX.crack();camShake=.3;fightPhase()}return}
  E.g.visible=true;E.g.position.copy(AMF.p);
  // les casseroles collées sur sa tête (phase 2) restent là tant qu'il a le tournis
  for(const o of AMW.orb){if(!o.C.visible)continue;if(o.colle){const h=AMF.p.clone().add(amV(-1.4+o.i*.95,8.2+(o.i%2)*.5,.6));o.vole=Math.min(1,o.vole+dt*2.5);o.C.position.lerp(h,o.vole);o.C.rotation.z=.4*(o.i%2?1:-1)}}
  if(fight.mode==='stun'||fight.mode==='q'){amRing(false);E.anim(dt,t,{dizzy:1});E.g.rotation.y+=dt*1.5;amChuteOff();amCamFade();return}
  E.g.rotation.y=Math.atan2(me.p.x-AMF.p.x,me.p.z-AMF.p.z);E.anim(dt,t,{talk:Math.sin(t*.9)>.7});amRing(fight.mode==='act'&&fight.ph!==1);amCamFade()},// (collé à la caméra, il s'efface pour ne pas tout cacher)
 phases:[
  {intro:'Phase 1 : quand son aimant est rouge, il t’attire ! Quand il devient bleu, vite, frappe-le avec ton épée !',hint:'Frappe Aimantor quand son aimant est bleu',nope:'Attends que son aimant soit bleu !',
   begin(){AMF.st='act';AMF.k=0;AMF.miss=0;AMF.pol=0;AMF.polT=[3.5,3,2.6][amLv()];AMM3.pole(0);amOrbOn(0)},again(){AMF.st='act';AMF.k=0;AMF.pol=0;AMF.polT=3;AMM3.pole(0)},
   strike(R){if(AMF.st!=='act'||me.monHit||!amPres(R))return false;me.monHit=true;
    if(AMF.pol===1){amBon(pick(['BOING ! Repoussé !','Bien vu, il est bleu !']));if(AMF.k>=amNeed())amFinPhase('Aimantor est tout secoué, il a le tournis… Vite, touche-le !')}
    else{amRate('CLING ! Ton épée est collée !');AMM3.talkT=1.5}return true},
   upd(dt,t){if(AMF.st!=='act')return;AMF.polT-=dt;if(AMF.polT<=0){AMF.pol=1-AMF.pol;AMM3.pole(AMF.pol);AMF.polT=AMF.pol?[2.6,2,1.6][amLv()]:[3.5,3,2.6][amLv()];if(AMF.pol){SFX.tap();floatText('Bleu !',AMF.p.clone().add(amV(0,9,0)),'#6fa8ff')}else MSFX.amHum()}
    if(AMF.pol===0){amAttire(dt);if(Math.random()<dt*2)floatText('Bzzz…',me.p.clone().add(amV(0,2.6,0)),'#ff8a8a')}}},
  {intro:'Phase 2 : des casseroles tournent autour de lui ! Frappe-les quand elles passent devant toi : elles vont se coller sur sa tête.',hint:'Frappe les casseroles qui tournent autour d’Aimantor',nope:'Frappe d’abord les casseroles qui tournent !',
   begin(){AMF.st='act';AMF.miss=0;AMM3.pole(0);amOrbOn(amLv()?4:3)},again(){AMF.st='act';amOrbOn(amLv()?4:3)},
   strike(R){if(AMF.st!=='act'||me.monHit)return false;let b=null,bd=1e9;for(const o of AMW.orb){if(!o.C.visible||o.colle)continue;const d=o.C.position.distanceTo(me.p.clone().add(amV(0,1.5,0)));if(d<R+1.8&&d<bd){bd=d;b=o}}
    if(!b)return false;me.monHit=true;b.colle=true;b.vole=0;MSFX.amClang();floatText('CLANG ! Sur sa tête !',b.C.position.clone().add(amV(0,1.5,0)),'#ffd23d');
    if(AMW.orb.every(o=>!o.C.visible||o.colle)){AMM3.talkT=2;setTimeout(()=>{if(fight.on)amFinPhase('« Hé ! Je ne vois plus rien avec toutes ces casseroles ! » Il a le tournis… Vite, touche-le !')},700)}return true},
   upd(dt,t){if(AMF.st!=='act')return;const sp=[.55,.75,.95][amLv()];for(const o of AMW.orb){if(!o.C.visible||o.colle)continue;o.a+=sp*dt;o.C.position.copy(amOrbPos(o));o.C.rotation.y+=dt*3}}},
  {intro:'Phase 3 : son aimant tourne sur sa tête ! Frappe quand le bout rouge te regarde : il va se retourner. Et attention aux casseroles qui tombent dans les cercles rouges !',hint:'Frappe quand le bout rouge de l’aimant te regarde ; évite les cercles rouges',nope:'Attends que le bout rouge te regarde !',
   begin(){AMF.st='act';AMF.k=0;AMF.miss=0;AMF.cT=2;AMM3.pole(0);amOrbOn(0)},again(){AMF.st='act';AMF.k=0;AMF.cT=2;amOrbOn(0)},
   strike(R){if(AMF.st!=='act'||me.monHit||!amPres(R))return false;me.monHit=true;
    if(amVise()){amBon(pick(['Retourné ! Il se repousse tout seul !','FLIP ! Bien joué !']));MSFX.amFlip();AMM3.aim.rotation.y+=Math.PI;if(AMF.k>=amNeed())amFinPhase('L’aimant d’Aimantor s’est retourné : il se repousse tout seul et tourne comme une toupie ! Vite, touche-le !')}
    else amRate('CLING ! Pas encore : attends le bout rouge !');return true},
   upd(dt,t){if(AMF.st!=='act')return;AMM3.aim.rotation.y+=[.9,1.2,1.6][amLv()]*dt;const v=amVise();AMM3.signe(v?0xffe14d:0xff5a5a);if(v&&!AMF.vu)MSFX.amBip();AMF.vu=v;
    AMF.cT-=dt;if(AMF.cT<=0){AMF.cT=[3.2,2.4,1.9][amLv()];amChute()}amChuteUpd(dt)}}
 ],
 win(done){
  amChuteOff();amRing(false);AMW.orb.forEach(o=>o.C.visible=false);burst(AMF.p.clone().add(amV(0,4,0)),0x9ff3ff,90,9);setTimeout(()=>bigText('Gagné !'),700);
  AM.s.friend=true;AM.s.date=today();SAVE.stars+=25;save();updHUD();AMM3.pole(1);
  say('Aimantor (tout doux) : « Pardon, chevalier. Je ne sais pas arrêter mon aimant : tout se colle à moi ! Et je voulais juste goûter ta soupe… »',true);setTimeout(()=>amRewardFilm(done),4800);
 }
};
AM.fightAsk=onOk=>amAsk(['m','sp','m'][fight.ph],'⚔️ Recharge ton épée : réponds juste !',onOk);
function amRewardFilm(done){
 const v=amV,E=AMM3,K=amG(...AMW.AR),t0=()=>performance.now()/1000,KP=amG(AMW.AR[0]-5,AMW.AR[1]-6);let f1=0,f2=0,ga=null;
 E.g.visible=true;E.g.position.copy(K);E.aim.rotation.y=0;me.p.copy(KP);me.v.set(0,0,0);hero.g.position.copy(KP);AMMA.visible=true;
 playFilm([
  {d:6,on(){say('Aimantor rend la marmite à Bip… et Bip lui sert un bol de soupe chaude. « Slurp ! Merci ! » Toutes ses casseroles se décollent : CLING, CLANG !',true)},
   upd(k,dt){const t=t0();E.anim(dt,t,{talk:1,content:k>.5});bip.position.copy(KP).add(v(1.2,2.3,1));const q=clamp((k-.15)/.3,0,1);AMMA.position.lerpVectors(E.g.position.clone().add(v(2.4,1.6,.8)),bip.position.clone().add(v(.5,-.4,.3)),q);
    if(q>=1&&!f1){f1=1;SFX.star();MSFX.amClang();floatText('Ma soupe !',bip.position.clone().add(v(0,1.4,0)),'#9ad84a')}},
   cam:k=>[K.clone().add(v(-7,5,-10)),K.clone().add(v(0,3.5,0))],snap:true},
  {d:6,on(){say('Pour te dire merci, Aimantor te donne un cadeau : les gants aimants ! Avec eux, les étoiles viennent toutes seules dans tes mains. Ils sont dans ta garde-robe.')},
   upd(k,dt){const t=t0();E.anim(dt,t,{content:1,up:k<.3});
    if(!f2&&k>.25){f2=1;ga=new THREE.Group();mesh(new THREE.SphereGeometry(.4,10,8),lam(0xe23b4e),-.5,0,0,ga);mesh(new THREE.SphereGeometry(.4,10,8),lam(0x3d7bff),.5,0,0,ga);scene.add(ga);SFX.power()}
    if(ga){ga.position.copy(K.clone().lerp(KP,Math.min(1,(k-.25)*2))).add(v(0,3+Math.sin(t*3)*.2,0));ga.rotation.y+=dt*2;if(k>.8&&ga.visible){ga.visible=false;SFX.crystal();burst(hero.g.position.clone().add(v(0,1.5,0)),0xd8dce4,60,6);floatText('🧤 Les gants aimants !',hero.g.position.clone().add(v(0,3,0)),'#ffd23d')}}},
   cam:k=>[K.clone().lerp(KP,.5).add(v(-8,5,-7)),K.clone().lerp(KP,.5).add(v(0,2.5,0))],snap:true}
 ],()=>{if(ga){scene.remove(ga);ga=null}AMMA.visible=false;fight.on=false;
  // le cadeau va dans la garde-robe, sans être mis d'office
  {const prev=Q.cos.gants||null;giveCostume('gantsaimants');Q.cos.gants=prev;applyCostumes();save()}
  AM.start();AM.lair.openDoor(true);
  showFriendCard(AM,()=>showTeaser(AM.next,()=>{done();say('Aimantor est ton ami ! Mets tes gants aimants dans ta garde-robe 👕 : les étoiles viendront toutes seules dans tes mains.')}))});
}

/* ---------- Interactions ---------- */
ITEMS.push({pos:()=>AMM3.g.position,r:7,icon:'🧲',label:'Aimantor',cond:()=>!me.car&&!!AM.s.film&&!AM.s.friend&&!fight.on&&monSession(AM)===1.5,act:()=>{
 say(`Chut… Aimantor fait la sieste devant sa grotte, avec la marmite de Bip. Sa grotte s’ouvrira dans ${monWaitMin(AM)} minute${monWaitMin(AM)>1?'s':''}, ou à ta prochaine visite.`);MSFX.snore()}});
ITEMS.push({pos:()=>AMM3.g.position,r:7,icon:'🤗',label:'Câlin',cond:()=>!me.car&&AM.s.friend&&!fight.on&&!tour.on&&AMM3.g.visible,act:()=>{AMM3.sq=1;AMM3.talkT=2;
 if(Q.cos.gants==='gantsaimants'){SFX.win();MSFX.amClang();burst(me.p.clone().add(amV(0,2,0)),0x3d7bff,50,6);say('Aimantor : « CLING ! Avec tes gants aimants, on reste collés pour un gros câlin ! Merci, chevalier ! »',true)}
 else say(pick(['Aimantor : « Attention, tout se colle à moi ! Mets tes gants aimants, dans ta garde-robe, pour un câlin CLING ! »','Aimantor : « Tu savais ? Ganymède est la seule lune qui a son propre aimant géant ! Il fait briller des aurores. »','Aimantor : « Un aimant attire le fer : les clous, les trombones, les casseroles… Mais pas le bois ni le papier ! »']),true)}});

/* ---------- Mise à jour ---------- */
AM.upd=(dt,t)=>{
 if(film.on)return;AMAUR.material.map.offset.x=(t*.01)%1;AMAUR.material.opacity=.75+Math.sin(t*.7)*.25;
 const tr=amTrial();amBoussoleUpd(dt,t);amCourseUpd(dt,t);
 if(tr===1&&!AMS.parle&&state==='play'&&!cut&&Math.hypot(me.p.x-AMW.T1[0],me.p.z-AMW.T1[1])<30){AMS.parle=true;AMS.dirT=6;say('Regarde ma boussole, au-dessus de ta tête : son aiguille rouge montre une casserole cachée. Quand l’aiguille tourne en rond, frappe le petit tas de glace avec ton épée !')}
 if(tr===2&&!AME2.actif&&!AMS.asking&&state==='play'&&!cut&&Math.hypot(me.p.x-AMW.T2[0],me.p.z-AMW.T2[1])<24)AME2.ouvre();
 if(AME2.actif)AME2.upd(dt,t);
 if(tr===3&&!AMP.on&&!AMS.asking&&state==='play'&&!cut&&$('modal').classList.contains('hide')&&Math.hypot(me.p.x-AMW.T3[0],me.p.z-AMW.T3[1])<11)amCourse();
 // s'éloigner beaucoup arrête la manche (elle recommence au retour)
 if(AMP.on&&Math.hypot(me.p.x-AMW.T3[0],me.p.z-AMW.T3[1])>40){AMP.on=false;AMW.flags.forEach(D=>D.rond.visible=false);say('La course des pôles s’arrête. Reviens au milieu des drapeaux pour recommencer !')}
 for(const D of AMW.flags)D.g.visible=tr===3||AM.s.friend;
 amKidsUpd(dt,t);
 if(fight.on&&fight.m===AM)return;const L=AM.lair,M=AMM3;if(!AM.s.friend)L.setSlots(monCrys(AM));L.glow.material.opacity=.18+Math.sin(t*3)*.08;
 M.g.visible=!!AM.s.film;if(!M.g.visible)return;
 const near=me.p.distanceTo(M.g.position)<30,se=monSession(AM),c=amHomeP();M.g.position.copy(c);
 if(AM.s.friend){M.g.rotation.y=Math.atan2(me.p.x-c.x,me.p.z-c.z);M.pole(1);M.anim(dt,t,{content:1,talk:near&&Math.sin(t*.7)>.6})}
 else if(se===1.5){M.anim(dt,t,{});if(near&&Math.random()<dt*.3){MSFX.snore();floatText('Z z z…',M.g.position.clone().add(amV(0,8,0)),'#fff')}}
 else{M.g.rotation.y=Math.sin(t*.5)*.8;M.anim(dt,t,{talk:Math.sin(t*.9)>.7});if(near&&Math.random()<dt*.15){MSFX.amClang();floatText(pick(['CLANG !','Encore une casserole !']),M.g.position.clone().add(amV(0,8,0)),'#ffd23d')}}
 if(AM.s.film&&!AM.s.friend&&state==='play'&&!cut&&se===2&&!amKidNext()&&!AMS.asking&&!AMW.kids.some(k=>k.st==='fly'||k.st==='ask')&&Math.hypot(me.p.x-AMW.AR[0],me.p.z-AMW.AR[1])<12)fightStart(AM);
};

/* ---------- Boss du jour : Aimantor rejoint les boss de Ganymède (à tour de rôle avec le Professeur Tourbillon) ---------- */
AM.daily={n:'Aimantor',e:'🧲',ball:0x8a96a8,
 hello:'Aimantor arrive : « Boss du jour ! CLANG ! CLANG ! » Touche-le quand il a le tournis !',
 stun:['Aimantor a le tournis ! Vite, touche-le !','Son aimant s’éteint : maintenant !','Plein de casseroles sur sa tête : vas-y !'],win:'Aimantor fait tourner une casserole sur son doigt : « Bravo, chevalier ! »',
 hitT:'Touche Aimantor, il a le tournis !',waitT:'Aimantor : attends qu’il ait le tournis',goT:'Va jouer avec Aimantor, le boss du jour',stepT:'Bats Aimantor, le boss du jour : touche-le quand il a le tournis',
 G:null,make(){if(!this.G){const E=makeAimantor();E.g.scale.setScalar(.5);this.G=E}return this.G},
 upd(dt,t,phase){const E=this.G;if(!E)return;E.anim(dt,t,{dizzy:phase==='dizzy',talk:phase!=='dizzy'&&Math.sin(t*2)>.5,hop:phase==='spin'});
  if(phase==='spin')E.g.rotation.y+=dt*9;else E.g.rotation.y=Math.atan2(me.p.x-tm.p.x,me.p.z-tm.p.z)}};
jeuTest({AMT,AMW,AMF,AMS,AMP,get AMM3(){return AMM3},get AME2(){return AME2},get amTrial(){return amTrial()},amManche,amSuite,amAsk,amCreuse,amCourse,amCatch,amVise,amDir,AM_POLES,AM_FER,AM_PAS});
