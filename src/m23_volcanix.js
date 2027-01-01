/* ================= JOUR 23 : VOLCANIX, LE CRACHEUR DE SOUFRE (Io, la lune volcanique de Jupiter) =================
   Personnage original : Volcanix, un gros rocher rond, rouge-brun, avec des fissures orange qui brillent, un petit volcan sur la tête
   (sa cheminée fume des nuages jaunes), un gros nez rond et de toutes petites jambes. Il fait « A… a… ATCHOUM ! ».
   Gag : il éternue des nuages jaunes qui sentent l'œuf pourri (c'est pour rire !) ; Bip en ressort tout jaune, l'antenne tordue.
   Il chipe le thermos de chocolat chaud de Bip (« Mmm, du chaud ! ») et file dans son volcan.
   Le lieu : src/l04_io.js. Dans le jeu, la lave ne fait jamais mal : on rebondit, les fesses qui fument.
   Session 1 :
     🟡 la plaine de lave (pas un gabarit) : sauter de pierre en pierre sur le lac de lave ; trois pierres dorées, une question chacune ;
        certaines pierres s'enfoncent un moment (dès 7 ans) ; tomber dans la lave fait rebondir (fesses qui fument), sans jamais perdre
     🔢 les pierres qui comptent (gabarit 'ordre') : les toucher dans l'ordre, elles comptent de 2 en 2, de 5 en 5… ; la question de la
        manche demande le nombre suivant de la suite (il n'est sur aucune pierre)
     🌋 les volcans qui grondent (pas un gabarit) : trois petits volcans grondent dans un ordre ; les frapper dans le même ordre (mémoire)
   Session 2 : trois Fumerons (ses petits nuages jaunes) qui s'échappent (une question chacun), puis le combat en 3 phases autour de son
   volcan : boucher ses petits volcans avec des rochers dans le bon ordre
     1. du plus petit nombre au plus grand
     2. celui qui gronde, avant qu'il crache
     3. du plus grand nombre au plus petit, en évitant les gouttes de lave molle (cercles rouges)
   Chaque fois, la pression monte dans son nez : ATCHOUM ! Il a le tournis, on le touche.
   Récompense : la combinaison anti-chaleur (garde-robe, emplacement « suit », sur tous les mondes ; jamais mise d'office).
   Vrai fait : Io est le monde le plus volcanique du système solaire, avec des centaines de volcans.
   Faits relus le 31 décembre 2026 sur la page « Io: Facts » de la NASA (science.nasa.gov/jupiter/jupiter-moons/io/facts). */

/* ---------- Bruitages ---------- */
Object.assign(MSFX,{
 vxAtch:()=>{tone(520,.25,'triangle',.16,1.6);noise(.6,.4,1400,.28);tone(180,.4,'sawtooth',.12,.5,.3)},
 vxGrond:()=>{sweep('sawtooth',[55,80,50],[.4,.8],.18,[200,400,150]);noise(.8,.12,300)},
 vxPlok:()=>{tone(180,.15,'sine',.3,.6);noise(.12,.25,900);tone(120,.2,'sine',.2,.5,.08)},
 vxPfff:()=>{noise(.5,.18,2400);tone(300,.3,'sine',.06,.5)},
 vxLave:()=>{tone(260,.12,'sine',.16,2.5);tone(390,.1,'sine',.12,2,.08);noise(.25,.1,600)}
});

/* ---------- La fiche (le noyau sait qu'il attend sur Io grâce à « apres ») ---------- */
const VX=addMonster({id:'volcanix',day:23,planet:'io',apres:'abyssou',appel:'« A… a… ATCHOUM ! » Sur Io, quelqu’un éternue des nuages jaunes.',
 n:'Volcanix',e:'🌋',where:'Io · la lune volcanique de Jupiter',crysC:0xffb03d,crysE:'🌋',
 fact:'Io est le monde le plus volcanique du système solaire : elle a des centaines de volcans.',
 reward:'la combinaison anti-chaleur 🧥 (dans ta garde-robe)',
 next:{id:'aimantor',e:'🧲',where:'Ganymède · la plus grande lune de Jupiter',txt:'Clong ! Cling ! Sur Ganymède, la plus grande lune de Jupiter, un géant attire toutes les casseroles de la base… C’est Aimantor, le géant magnétique !'}});
VX.s.tr=Object.assign({p:0,e2:0,m:0,fum:[false,false,false]},VX.s.tr||{});

/* ---------- Récompense : la combinaison anti-chaleur, argentée avec une ceinture orange, sur tous les mondes ---------- */
COSTUMES.push({id:'antichaleur',slot:'suit',n:'Combinaison anti-chaleur de Volcanix',e:'🧥'});
{const arg=lam(0xd8dce4,{emissive:0x3a3a44}),or=lam(0xff9a2e,{emissive:0x5a2a00}),parts=[];
 const add=(par,geo,mat,x,y,z)=>{const m=mesh(geo,mat,x,y,z,par);parts.push(m);return m};
 add(hero.torso,new THREE.CapsuleGeometry(.33,.4,4,10),arg,0,.38,0);
 add(hero.torso,new THREE.TorusGeometry(.34,.06,6,18),or,0,.16,0).rotation.x=Math.PI/2;
 for(const L of[hero.legL,hero.legR])add(L,new THREE.CapsuleGeometry(.15,.5,4,8),arg,0,-.38,0);
 for(const A of[hero.armL,hero.armR])add(A,new THREE.CapsuleGeometry(.11,.42,4,8),arg,0,-.28,0);
 add(hero.head,new THREE.TorusGeometry(.32,.05,6,18),or,0,-.02,0).rotation.x=Math.PI/2;
 const g=new THREE.Group();cosParts.antichaleur=g;
 // les morceaux suivent la visibilité du groupe (ils sont attachés au héros, pas au groupe)
 Object.defineProperty(g,'visible',{get(){return this._v},set(v){this._v=v;for(const p of parts)p.visible=v}});g.visible=Q.cos.suit==='antichaleur'}
jeuTest({VX});
//==== LIEU io ==== tout ce qui suit n’est chargé que sur Io ; au-dessus : ce qui sert partout (fiche, cadeau)
Object.assign(VX,{
 why:'Il n’était pas méchant : Volcanix avait le nez qui chatouille à cause de ses nuages jaunes. Il voulait juste un chocolat chaud pour se consoler !',
 factMore:'Certains volcans d’Io lancent des fontaines de lave à des dizaines de kilomètres de haut. Jupiter, Europe et Ganymède la tirent sans arrêt de tous les côtés.',
 story:'Volcanix, un rocher grognon qui éternue des nuages jaunes, a chipé le thermos de chocolat chaud de Bip ! La plaine de lave, les pierres qui comptent et les volcans qui grondent donnent les trois cristaux qui ouvrent son volcan.',
 fightT:'Le combat des volcans : 3 phases (boucher dans l’ordre, boucher celui qui gronde, boucher à l’envers en évitant la lave), puis le toucher quand il a le tournis',
 wakeT:'Volcanix a repris son souffle ! Recommence le même truc.',
 nextT:['ATCHOUM ! Bravo ! Attention, il change de truc !','Super ! Dernière phase : à l’envers, et attention aux gouttes de lave !'],
 againT:['Ton épée est rechargée ! Ses volcans se débouchent… recommence !','Super ! Encore une fois !']});
const vxV=(x,y,z)=>new THREE.Vector3(x,y,z);
const vxG=(x,z,h=0)=>vxV(x,H(x,z)+h,z);
// les places : LAC la plaine de lave (et son rayon), S1 et G1 le départ et l'arrivée des pierres, T2 les pierres qui comptent,
// T3 les trois petits volcans, FV le volcan du film (près de la Comète), LR son repaire, AR l'arène devant le repaire
const VXW={LAC:[-45,-90],LR:23,S1:[-30,-66],G1:[-60,-114],T2:[85,-40],T3:[-95,40],FV:[38,-52],LR2:[70,126],AR:[58,98],stones:[],mini:[],vols:[],kids:[]};
const VXT=VX.s.tr;
const VXS={asking:false,ecoute:false,parle:false,parle3:false,bT:0,cd:0};
const VXM={on:false,seq:[],k:0,miss:0,joue:false,t0:0};// la mémoire des volcans (épreuve 3)
const VXF={p:vxV(0,0,0),st:'',t:0,ord:[],k:0,gr:-1,grT:0,bomb:[],bT:0};
const vxTrial=()=>!VX.s.film||VX.s.friend?0:!VX.s.crys[0]?1:!VX.s.crys[1]?2:!VX.s.crys[2]?3:0;
const vxLv=()=>AGE()<=6?0:AGE()<=8?1:2;
const vxNb=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ');

/* ---------- Les questions (sans image : essais dans tests/volcanix.test.mjs) ---------- */
// une suite de nombres qui avancent toujours du même pas : les termes vont sur les pierres, la question demande le suivant
function vxSuite(lv,i){
 const k=(i+rint(0,9))%3;let pas,a;
 if(lv===0){if(k===0){pas=1;a=rint(1,5)}else if(k===1){pas=2;a=rint(1,3)*2}else{pas=10;a=10}}
 else if(lv===1){if(k===0){pas=2;a=rint(1,20)}else if(k===1){pas=5;a=rint(1,8)*5}else{pas=10;a=rint(1,9)}}
 else{if(k===0){pas=25;a=rint(1,4)*25}else if(k===1){pas=100;a=rint(1,4)*100+rint(1,9)*10}else{pas=rint(6,9);a=rint(10,40)}}
 const n=lv===0?4:5,t=[];for(let j=0;j<n;j++)t.push(a+j*pas);const ans=a+n*pas,L=t.map(vxNb).join(', ');
 return{termes:t,pas,M:{txt:`${L}, … ?`,say:`${t.join(', ')}. Quel nombre vient après ?`,ans,full:`On avance de ${pas} en ${pas} : après ${t[n-1]}, c’est ${ans} !`,cid:'ext'}};
}
// une question d'épreuve : calcul ('m', choisi par Bip, ou M donné) ou mot choisi par le moteur ('sp'), au niveau normal de l'enfant
function vxAsk(kind,title,done,M){VXS.asking=true;const o={kind,easy:false,title};if(M){o.kind='m';o.M=M}
 askQ(Object.assign(o,{done:first=>{VXS.asking=false;SAVE.stars+=first?3:1;updHUD();done&&done(first)}}))}

/* ---------- Les nuages jaunes : des images toujours face à la caméra ---------- */
const VX_TN=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');
 for(const[px,py,r]of[[64,70,40],[40,62,28],[88,60,30],[56,44,26],[80,82,24]]){const g=x.createRadialGradient(px,py,2,px,py,r);g.addColorStop(0,'rgba(255,240,120,.95)');g.addColorStop(.7,'rgba(240,210,60,.7)');g.addColorStop(1,'rgba(220,180,40,0)');x.fillStyle=g;x.beginPath();x.arc(px,py,r,0,Math.PI*2);x.fill()}
 return new THREE.CanvasTexture(c)})(),VXN=[];
function vxNuage(pos,o={}){let b=VXN.find(x=>!x.on);if(!b){if(VXN.length>=60)return null;const s=new THREE.Sprite(new THREE.SpriteMaterial({map:VX_TN,transparent:true,depthWrite:false}));scene.add(s);b={s,on:false};VXN.push(b)}
 Object.assign(b,{on:true,t:0,life:o.life||2.4,v:o.v||vxV((Math.random()-.5)*.8,1.2+Math.random(),(Math.random()-.5)*.8),sz:o.sz||1.4});b.s.position.copy(pos);b.s.visible=true;b.s.scale.setScalar(b.sz*.5);return b}
function vxNuagesUpd(dt){for(const b of VXN){if(!b.on)continue;b.t+=dt;b.s.position.addScaledVector(b.v,dt);const k=b.t/b.life;b.s.scale.setScalar(b.sz*(.5+k));b.s.material.opacity=k>.6?(1-k)*2.5:1;if(k>=1){b.on=false;b.s.visible=false}}}
function vxNuagesClear(){for(const b of VXN){b.on=false;b.s.visible=false}}
// le gag : un éternuement jaune (un gros nuage, un son, et « Pouah ! »)
function vxAtchoum(p,dir,txt){MSFX.vxAtch();for(let i=0;i<10;i++)vxNuage(p.clone().add(vxV(0,.5,0)),{sz:1.6+Math.random()*1.4,v:dir.clone().multiplyScalar(4+Math.random()*3).add(vxV((Math.random()-.5)*2,Math.random()*1.5,(Math.random()-.5)*2)),life:2.6});if(txt)floatText(txt,p.clone().add(vxV(0,3,0)),'#ffe14d')}

/* ---------- Les modèles ---------- */
function makeVolcanix(o={}){
 const g=new THREE.Group(),B=new THREE.Group();g.add(B);
 const roc=lam(o.col||0x8a3a22,{emissive:0x2a0a04,flatShading:true}),feu=glowM(0xff9a2e),noir=lam(0x1a1010),blanc=lam(0xffffff,{emissive:0x8a8a8a}),nez=lam(0xffb03d,{emissive:0x6a3000});
 const corps=new THREE.Group();corps.position.y=1.9;B.add(corps);
 const body=mesh(new THREE.DodecahedronGeometry(1.7,1),roc,0,0,0,corps);body.scale.set(1.1,.95,1);
 // les fissures de lave qui brillent
 const cracks=[];for(let i=0;i<10;i++){const a=i*2.4,y=-.8+(i%5)*.4;const c=mesh(new THREE.BoxGeometry(.1,.5+(i%3)*.2,.06),feu,Math.sin(a)*1.75,y,Math.cos(a)*1.65,corps);c.rotation.set(0,a,(i%2?.5:-.4));cracks.push(c)}
 // le petit volcan sur la tête, avec sa lave
 const tete=new THREE.Group();tete.position.y=1.5;corps.add(tete);
 mesh(new THREE.CylinderGeometry(.45,1,1.1,10,1,true),roc,0,.4,0,tete);const lave=mesh(new THREE.CircleGeometry(.44,14),feu,0,.94,0,tete);lave.rotation.x=-Math.PI/2;
 // les yeux, le gros nez, la bouche
 const eyes=[-1,1].map(s=>{const w=mesh(new THREE.SphereGeometry(.36,14,12),blanc,.6*s,.5,1.4,corps);w.scale.z=.6;const p=mesh(new THREE.SphereGeometry(.17,10,8),noir,.6*s,.5,1.6,corps);
  const sour=mesh(new THREE.BoxGeometry(.5,.1,.1),noir,.6*s,.92,1.42,corps);sour.rotation.z=-.3*s;return{p,s,sour}});
 const pif=mesh(new THREE.SphereGeometry(.42,14,12),nez,0,0,1.75,corps);
 const smile=mesh(new THREE.TorusGeometry(.4,.08,6,14,Math.PI),noir,0,-.55,1.5,corps);smile.rotation.z=Math.PI;
 const bouche=mesh(new THREE.SphereGeometry(.28,12,8),noir,0,-.55,1.5,corps);bouche.visible=false;
 const bras=[-1,1].map(s=>{const A=new THREE.Group();A.position.set(1.75*s,-.1,0);corps.add(A);mesh(new THREE.SphereGeometry(.42,10,8),roc,.25*s,-.25,0,A);return A});
 const pieds=[-1,1].map(s=>mesh(new THREE.SphereGeometry(.45,10,8),roc,.75*s,.35,.2,B));
 const stars=new THREE.Group();stars.position.y=5;g.add(stars);stars.visible=false;for(let i=0;i<4;i++){const s=new THREE.Mesh(starGeo,starMat);s.scale.setScalar(.45);const a=i*Math.PI/2;s.position.set(Math.sin(a)*1.4,0,Math.cos(a)*1.4);stars.add(s)}
 const E={g,B,corps,tete,sq:0,talkT:0,gonfle:0};
 E.anim=(dt,t,o={})=>{
  E.sq=Math.max(0,E.sq-dt*2.5);E.talkT=Math.max(0,E.talkT-dt);const talk=o.talk||E.talkT>0;
  corps.position.y=1.9+(o.hop?Math.abs(Math.sin(t*7))*.8:Math.sin(t*2)*.08);B.rotation.z=o.dizzy?Math.sin(t*5)*.25:Math.sin(t*1.3)*.05;
  const gf=1+E.gonfle*.25;corps.scale.set(gf+E.sq*.2,gf-E.sq*.22,gf+E.sq*.2);pif.scale.setScalar(1+E.gonfle*.6+(o.sniff?Math.abs(Math.sin(t*9))*.25:0));
  bras.forEach((A,i)=>{A.rotation.z=(i?1:-1)*(o.hop?.6+Math.sin(t*14)*.4:Math.sin(t*2+i)*.2)});pieds.forEach((p,i)=>{p.position.z=.2+(o.hop?Math.sin(t*14+i*3)*.35:0)});
  bouche.visible=!!o.atch;smile.visible=!o.atch;smile.scale.y=talk&&!o.atch?.6+Math.abs(Math.sin(t*12))*.8:1;
  for(const c of cracks)c.material.opacity=1;lave.scale.setScalar(1+Math.sin(t*4)*.1);
  for(const e of eyes){e.p.position.x=.6*e.s+(o.dizzy?Math.sin(t*9+e.s)*.1:0);e.p.position.y=.5+(o.dizzy?Math.cos(t*9+e.s)*.1:0);e.sour.rotation.z=(o.content?.3:-.3)*e.s}
  stars.visible=!!o.dizzy;stars.rotation.y+=dt*3};
 E.anim(0,0);return E;
}
// le thermos de chocolat chaud de Bip (il le chipe, puis le rend)
function makeThermos(){const g=new THREE.Group();mesh(new THREE.CylinderGeometry(.22,.22,.8,12),lam(0x5b6fd6,{emissive:0x1a2a6a}),0,0,0,g);mesh(new THREE.CylinderGeometry(.24,.24,.2,12),lam(0xff6f61),0,.48,0,g);
 const f=mesh(new THREE.SphereGeometry(.12,8,6),glowM(0xffffff,.5),0,.75,0,g);g.userData.f=f;return g}
// un volcan : un cône de roche, un cratère qui brille, une étiquette, un rocher-bouchon (caché tant qu'il n'est pas bouché)
function makeVolcan(r,h,col=0xff7a2e){const g=new THREE.Group(),roc=lam(0x4a2a1c,{flatShading:true});
 mesh(new THREE.CylinderGeometry(r*.35,r,h,12,1,true),roc,0,h/2,0,g);const cr=mesh(new THREE.CircleGeometry(r*.34,14),glowM(col),0,h-.05,0,g);cr.rotation.x=-Math.PI/2;
 const halo=mesh(new THREE.SphereGeometry(r*.45,12,8),glowM(col,.25),0,h,0,g);
 const bouchon=mesh(new THREE.DodecahedronGeometry(r*.4,0),lam(0x6a6a72,{flatShading:true}),0,h+.1,0,g);bouchon.visible=false;
 return{g,cr,halo,bouchon,h,col,lab:null,tr:0}}
const vxVolCol=(V,c)=>{V.cr.material.color.setHex(c);V.halo.material.color.setHex(c)};

/* ---------- Le décor ---------- */
let VXM3=null,VXTH=null,VXFV=null,VXLAVE=null,VXE2=null;
{
 // le lac de lave et ses pierres : en zigzag du départ à l'arrivée ; les dorées (3, 7, 11) posent une question
 const c=vxG(...VXW.LAC);VXLAVE=new THREE.Mesh(new THREE.CircleGeometry(VXW.LR,48),new THREE.MeshLambertMaterial({color:0x2a1a12,emissive:0x000000}));VXLAVE.rotation.x=-Math.PI/2;VXLAVE.position.copy(c).add(vxV(0,.06,0));scene.add(VXLAVE);
 const N=12;for(let i=0;i<N;i++){const k=(i+.5)/N,x=lerp(VXW.S1[0],VXW.G1[0],k)+(i%2?2.4:-2.4),z=lerp(VXW.S1[1],VXW.G1[1],k);const d=i===3||i===7||i===11,G=new THREE.Group();G.position.copy(vxG(x,z));scene.add(G);
  const pi=mesh(new THREE.CylinderGeometry(1.9,2.1,.5,10),d?lam(0xffc23d,{emissive:0x5a3a00}):lam(0x3a3a40,{flatShading:true}),0,.25,0,G);
  let tag=null;if(d){tag=gabEtiquette('⭐',{taille:.6});tag.position.y=2.2;G.add(tag)}
  // on se tient debout sur une pierre (comme sur les mesas) ; une pierre sous la lave ne porte plus
  const pl={x,z,r:1.9,top:-999};PLATS.push(pl);
  VXW.stones.push({G,x,z,i,d,gold:d?[3,7,11].indexOf(i):-1,tag,sink:i%3===1,y:0,pl})}
 // les trois petits volcans de la mémoire (rouge, jaune, bleu : trois couleurs et trois notes)
 [[0xff4a3d,220],[0xffd23d,330],[0x4ab8ff,440]].forEach(([col,f],i)=>{const a=i/3*Math.PI*2,x=VXW.T3[0]+Math.sin(a)*7,z=VXW.T3[1]+Math.cos(a)*7,V=makeVolcan(2.2,3,col);V.g.position.copy(vxG(x,z));scene.add(V.g);addCol(x,z,2);
  Object.assign(V,{x,z,i,f});VXW.mini.push(V)});
 // le volcan du film, près de la Comète
 VXFV=makeVolcan(4,5);VXFV.g.position.copy(vxG(...VXW.FV));scene.add(VXFV.g);addCol(VXW.FV[0],VXW.FV[1],3.4);
 // le repaire de Volcanix (une grotte couleur de braise) et les petits volcans de l'arène
 {const f=Math.atan2(VXW.AR[0]-VXW.LR2[0],VXW.AR[1]-VXW.LR2[1]);VX.lair=VXW.lair=makeLair(VXW.LR2[0],VXW.LR2[1],f,0xd8653a)}
 VXW.vols=[0,1,2,3].map(i=>{const a=i/4*Math.PI*2+.4,x=VXW.AR[0]+Math.sin(a)*9.5,z=VXW.AR[1]+Math.cos(a)*9.5,V=makeVolcan(1.8,2.6);V.g.position.copy(vxG(x,z));scene.add(V.g);V.g.visible=false;Object.assign(V,{x,z,i,v:0,b:false});return V});
 VXM3=makeVolcanix();scene.add(VXM3.g);VXM3.g.visible=false;
 VXTH=makeThermos();scene.add(VXTH);VXTH.visible=false;
 // les trois Fumerons, ses petits nuages jaunes (session 2)
 VXW.kids=[0,1,2].map(i=>{const g=new THREE.Group();const s=new THREE.Sprite(new THREE.SpriteMaterial({map:VX_TN,transparent:true,depthWrite:false}));s.scale.setScalar(2.2);g.add(s);
  for(const k of[-1,1]){mesh(new THREE.SphereGeometry(.16,8,6),lam(0xffffff,{emissive:0x888888}),.32*k,.15,.6,g);mesh(new THREE.SphereGeometry(.08,6,5),lam(0x1a1010),.32*k,.15,.72,g)}
  g.visible=false;scene.add(g);return{g,i,a:i*2.1,st:'run',t:0,dir:1}});
 // 🔢 les pierres qui comptent (gabarit 'ordre') : le nombre suivant de la suite n'est sur aucune pierre
 VXE2=gabEpreuve({mode:'ordre',centre:VXW.T2,rayon:8,n:3,nom:'Les pierres qui comptent',icone:'🔢',couleur:0xff8a3d,fait:()=>VXT.e2,note:i=>{VXT.e2=i+1},
  bonne:d=>{const b=VXE2.B.find(x=>x.d===d);if(b)vxNuage(b.g.position.clone().add(vxV(0,2.6,0)),{sz:1})},
  fin:()=>{say('Toutes les pierres ont compté ! Et regarde : un cristal sort de la dernière.');const p=me.p.clone().add(vxV(0,2.5,0));
   setTimeout(()=>monGiveCrystal(VX,1,p,'Épreuve 3 : les volcans qui grondent. Suis le rayon, et écoute bien !'),1300)},
  manche:i=>{const S=vxSuite(vxLv(),i);return{bornes:shuffle(S.termes.map(v=>({lab:vxNb(v),v}))),consigne:`${i?'Encore des pierres !':'Ces pierres comptent toutes seules !'} Touche-les avec ton épée dans l’ordre, du plus petit au plus grand. Elles avancent de ${S.pas} en ${S.pas} !`,
   court:'du plus petit au plus grand',question:{kind:'m',easy:false,M:S.M,title:'🔢 Quel nombre vient après ?'}}}});
}
// occupé seulement pendant une question, ou pendant une courte manche de mémoire (25 s au plus, pour ne pas oublier la suite) : jamais pendant une épreuve entière
VX.busy=()=>VXS.asking||VXS.ecoute||(VXM.on&&performance.now()-VXM.t0<25000)||!!(VXE2&&VXE2.occupe());

/* ---------- Le film d'annonce (~21 s) ---------- */
function vxIntro(){
 const v=vxV,E=VXM3,C=VXFV.g.position.clone(),t0=()=>performance.now()/1000;const B0=C.clone().add(v(5,2.4,5));let pop=0,atch=0,vol=0;
 playFilm([
  {d:5,on(){VXTH.visible=true;say('Bip bip ! Nous sommes sur Io, une lune de Jupiter. Il y a des volcans partout ! Mmm… un bon chocolat chaud. Tu entends ? Le volcan gronde !');setTimeout(()=>film.on&&MSFX.vxGrond(),2600)},
   upd(k,dt){const t=t0();bip.position.copy(B0).add(v(0,Math.sin(t*3)*.12,0));bip.lookAt(C.x,bip.position.y,C.z);VXTH.position.copy(bip.position).add(v(.5,-.1,.3));
    if(k>.5&&Math.random()<dt*6)vxNuage(C.clone().add(v(0,5,0)),{sz:1.2});if(k>.6)film.shake=.15;vxNuagesUpd(dt)},
   cam:k=>[C.clone().add(v(13-k*2,3+k*2,12)),C.clone().add(v(-200,180,-320))],snap:true},
  {d:5.5,on(){E.g.visible=true;E.talkT=3;SFX.crack();camShake=.4;say('BOUM ! Qui sort du volcan ? C’est Volcanix, le cracheur de soufre ! Il a un petit volcan sur la tête !');setTimeout(()=>film.on&&bigText('Volcanix !'),1200)},
   upd(k,dt){const t=t0();const q=Math.min(1,k*2.2);E.g.position.copy(C).add(v(0,5-3+q*3+Math.sin(q*Math.PI)*4,0));E.g.rotation.y=Math.atan2(B0.x-C.x,B0.z-C.z);E.anim(dt,t,{talk:k>.4});
    if(!pop&&q>=1){pop=1;burst(C.clone().add(v(0,6,0)),0xff9a2e,50,8);film.shake=.4}if(Math.random()<dt*4)vxNuage(E.tete.getWorldPosition(v()).add(v(0,1,0)),{sz:.9});vxNuagesUpd(dt);bip.position.copy(B0)},
   cam:k=>[C.clone().add(v(7,7,10)),C.clone().add(v(0,7,0))],snap:true},
  {d:6,on(){say('Oh ! Son nez chatouille… A… a… ATCHOUM ! Un gros nuage jaune sur Bip ! Pouah, ça sent l’œuf pourri !')},
   upd(k,dt){const t=t0();E.anim(dt,t,{sniff:k<.4,atch:k>.4&&k<.6});E.gonfle=k<.4?k*1.5:Math.max(0,E.gonfle-dt*3);
    if(!atch&&k>.42){atch=1;vxAtchoum(E.g.position.clone().add(v(0,2,1)),v(B0.x-C.x,0,B0.z-C.z).normalize(),'ATCHOUM !');film.shake=.5}
    if(atch){bip.position.copy(B0).add(v(Math.sin(t*30)*.08,0,0));bip.rotation.z=Math.sin(t*6)*.3;if(k>.7&&Math.random()<dt*3)floatText(pick(['Keuh keuh !','Pouah !']),bip.position.clone().add(v(0,1.2,0)),'#ffe14d')}vxNuagesUpd(dt)},
   cam:k=>[C.clone().lerp(B0,.5).add(v(6,4,8)),C.clone().lerp(B0,.5).add(v(0,3,0))],snap:true},
  {d:5,on(){bip.rotation.z=0;say('Hé ! Il a pris mon thermos de chocolat chaud ! « Mmm, du chaud ! » Il file dans son volcan, tout là-bas. Il faut le suivre !')},
   upd(k,dt){const t=t0(),L=VXW.lair;if(k<.4){E.anim(dt,t,{talk:1,content:1});const q=clamp((k-.1)/.25,0,1);VXTH.position.lerpVectors(B0.clone().add(v(.5,-.1,.3)),E.g.position.clone().add(v(1.9,2,.6)),q);
     if(q>=1&&!vol){vol=1;SFX.star();floatText('Mon chocolat !',bip.position.clone().add(v(0,1.2,0)),'#ffe14d')}}
    else{E.anim(dt,t,{hop:1});const q=(k-.4)/.6;E.g.position.copy(C).add(v(0,2,0)).lerp(vxG(C.x+8,C.z+12),q);E.g.position.y+=Math.abs(Math.sin(q*12))*1.5;E.g.rotation.y=Math.atan2(L.x-C.x,L.z-C.z);
     VXTH.position.copy(E.g.position).add(v(1.9,2,.6));if(Math.random()<dt*6)vxNuage(E.g.position.clone().add(v(0,4,0)),{sz:.8})}
    bip.position.copy(B0).add(v(0,Math.abs(Math.sin(t*(vol?10:3)))*.25,0));vxNuagesUpd(dt)},
   cam:k=>[C.clone().add(v(14,6,14)),E.g.position.clone().add(v(0,2,0))],snap:false}
 ],()=>{VXTH.visible=false;bip.rotation.z=0;vxNuagesClear();VX.s.film=true;save();VX.start();updCam(0,true);setObjective();
  setTimeout(()=>say('Épreuve 1 : la plaine de lave ! Saute de pierre en pierre jusqu’aux pierres dorées. Dans le jeu, la lave ne fait pas mal : elle fait juste rebondir !'),800)});
}
VX.intro=()=>vxIntro();

/* ---------- Placement selon l'avancée ---------- */
const vxHomeP=()=>{const L=VXW.lair;return vxG(L.front[0]-L.fwd.z*6,L.front[1]+L.fwd.x*6)};
VX.start=()=>{
 VXS.asking=false;VXS.ecoute=false;VXS.parle=false;VXS.parle3=false;VXM.on=false;VXM.joue=false;if(fight.on&&fight.m===VX)return;vxNuagesClear();
 VXW.kids.forEach(k=>{k.st=VXT.fum[k.i]?'gone':'run';k.g.visible=false});
 VXW.vols.forEach(V=>{V.g.visible=false;V.bouchon.visible=false;if(V.lab)V.lab.visible=false});VXFV.g.visible=true;
 VXM3.g.visible=false;VXM3.g.scale.setScalar(1);VXM3.gonfle=0;VXM3.g.position.copy(vxHomeP());
 vxLaveEtat();const L=VX.lair;L.setSlots(monCrys(VX));if(VX.s.friend||monSession(VX)===2)L.openDoor(true);else L.close();
};

/* ---------- 🟡 Épreuve 1 : la plaine de lave ---------- */
// la lave n'est chaude que pendant l'épreuve (avant : une croûte noire ; après : elle a refroidi) : les cristaux du jour restent toujours faciles à prendre
const vxLaveChaude=()=>vxTrial()===1;
function vxLaveEtat(){const ch=vxLaveChaude();VXLAVE.material.color.setHex(ch?0xff6a1e:0x2a1a12);VXLAVE.material.emissive.setHex(ch?0xc83a08:0x000000);for(const s of VXW.stones){s.G.visible=ch;if(s.tag)s.tag.visible=ch&&s.gold===VXT.p}}
// une pierre qui s'enfonce (dès 7 ans) : 3 s en haut, puis un moment sous la lave
const vxSous=(s,t)=>s.sink&&vxLv()>0&&(t%4.2)>(vxLv()===1?3.2:2.8);
function vxSurPierre(p,t){for(const s of VXW.stones)if(s.pl.top>-99&&p.y>=s.pl.top-.15&&Math.hypot(p.x-s.x,p.z-s.z)<2.4)return s;return null}
// tomber dans la lave : on rebondit vers la pierre la plus proche, les fesses qui fument (jamais de cœur perdu)
function vxRebond(t){let b=null,bd=1e9;for(const s of VXW.stones){if(vxSous(s,t))continue;const d=Math.hypot(me.p.x-s.x,me.p.z-s.z);if(d<bd){bd=d;b=s}}
 const dx=b?b.x-me.p.x:0,dz=b?b.z-me.p.z:0,d=Math.hypot(dx,dz)||1;me.v.set(dx/d*Math.min(7,bd*1.6),7.5,dz/d*Math.min(7,bd*1.6));me.ground=false;VXS.cd=.9;
 MSFX.vxLave();SFX.boing();for(let i=0;i<5;i++)burst(me.p.clone().add(vxV(0,.8,0)),i%2?0x888888:0xff9a2e,8,3);
 floatText(pick(['Aïe aïe, les fesses qui fument !','Ouille, c’est chaud !','Boing ! Ça chauffe !']),me.p.clone().add(vxV(0,2.4,0)),'#ff9a2e');
 VXS.bT++;if(VXS.bT===3)say('Saute ! Touche le bouton de saut pour aller de pierre en pierre.')}
function vxLaveUpd(dt,t){
 const c=VXLAVE.position;if(vxLaveChaude())VXLAVE.material.emissive.setHex(Math.sin(t*3)>0?0xc83a08:0xb03006);
 const ch=vxLaveChaude();for(const s of VXW.stones){const y=ch&&vxSous(s,t)?-.7:0;s.y=lerp(s.y,y,Math.min(1,dt*6));s.G.position.y=c.y-.06+s.y;s.pl.top=ch&&s.y>-.3?c.y-.06+s.y+.5:-999;if(s.tag)s.tag.position.y=2.2+Math.sin(t*2+s.i)*.1}
 if(!vxLaveChaude()||me.car||film.on||VXS.asking)return;VXS.cd=Math.max(0,VXS.cd-dt);
 const dl=Math.hypot(me.p.x-c.x,me.p.z-c.z),sur=vxSurPierre(me.p,t);
 if(me.ground&&dl<VXW.LR&&me.p.y<c.y+.3&&!sur&&VXS.cd<=0)vxRebond(t);
 // la pierre dorée qu'on attend : une question
 if(me.ground&&sur&&sur.gold===VXT.p){VXS.asking=true;SFX.star();burst(sur.G.position.clone().add(vxV(0,1,0)),0xffc23d,30,5);if(sur.tag)sur.tag.visible=false;
  say(['Une pierre dorée ! Elle te pose une question :','Deuxième pierre dorée ! Sa question :','La dernière pierre dorée ! Une question, et le cristal est à toi !'][VXT.p]);
  setTimeout(()=>vxAsk(['m','sp','m'][VXT.p],`🟡 La plaine de lave : pierre dorée ${VXT.p+1}/3`,()=>{VXT.p++;save();setObjective();vxLaveEtat();
   if(VXT.p<3){say(`Bravo ! Continue de sauter jusqu’à la pierre dorée suivante. Encore ${3-VXT.p} !`);return}
   const p=sur.G.position.clone().add(vxV(0,2.5,0));say('PSCHHHH ! La lave refroidit : elle devient de la roche noire. Et voilà le cristal !');MSFX.vxPfff();for(let i=0;i<14;i++)vxNuage(vxG(c.x+(Math.random()-.5)*30,c.z+(Math.random()-.5)*30,.5),{sz:2,life:3});
   setTimeout(()=>{monGiveCrystal(VX,0,p,'Épreuve 2 : les pierres qui comptent. Suis le rayon !');vxLaveEtat()},1200)}),900)}
}

/* ---------- 🌋 Épreuve 3 : les volcans qui grondent (mémoire) ---------- */
const vxMemLong=()=>[[2,3,3],[3,4,4],[4,5,5]][vxLv()][Math.min(2,VXT.m)];
function vxMemJoue(){
 VXM.joue=true;VXS.ecoute=true;VXM.k=0;const pas=[1.1,.9,.75][vxLv()];
 VXM.seq.forEach((i,j)=>setTimeout(()=>{if(!VXM.on)return;const V=VXW.mini[i];V.tr=.6;MSFX.vxGrond();tone(V.f,.35,'triangle',.18,1);vxNuage(V.g.position.clone().add(vxV(0,3.4,0)),{sz:1.4})},(.6+j*pas)*1000));
 setTimeout(()=>{if(!VXM.on)return;VXM.joue=false;VXS.ecoute=false;say(pick(['À toi ! Frappe les volcans dans le même ordre.','À toi de jouer : le même ordre !']))},(.9+VXM.seq.length*pas)*1000)}
function vxMemManche(){VXM.on=true;VXM.joue=true;VXM.t0=performance.now();VXM.miss=0;// (on ne frappe pas avant d'avoir vu la suite)
 VXM.seq=[];for(let j=0;j<vxMemLong();j++){let i=rint(0,2);if(j&&i===VXM.seq[j-1]&&Math.random()<.6)i=(i+1)%3;VXM.seq.push(i)}
 say(VXT.m?'Écoute et regarde bien : une nouvelle suite !':'Les trois petits volcans de Volcanix vont gronder, l’un après l’autre. Regarde bien, et retiens l’ordre !');setTimeout(()=>{if(VXM.on)vxMemJoue()},1800)}
function vxMemFrappe(V){
 if(!VXM.on||VXM.joue||VXS.asking)return;const ok=VXM.seq[VXM.k]===V.i;V.tr=.4;tone(V.f,.3,'triangle',.18,1);
 if(!ok){VXM.miss++;vxAtchoum(V.g.position.clone().add(vxV(0,3,0)),vxV(me.p.x-V.x,0,me.p.z-V.z).normalize(),'Pouah ! Pas celui-là !');
  say(VXM.miss>=2?'Pas grave ! Je te montre encore, et le bon volcan brillera.':'Pas grave ! Écoute encore une fois.');VXM.k=0;VXM.joue=true;VXM.t0=performance.now();setTimeout(()=>{if(VXM.on)vxMemJoue()},1700);return}
 VXM.k++;burst(V.g.position.clone().add(vxV(0,3,0)),V.col,18,4);floatText(String(VXM.k),V.g.position.clone().add(vxV(0,4.2,0)),'#fff');
 if(VXM.k<VXM.seq.length)return;
 // la suite est juste : une question
 VXM.on=false;VXS.asking=true;SFX.ok();bigText('Bravo !');const n=VXT.m;setTimeout(()=>vxAsk(['sp','m','sp'][n],`🌋 Les volcans qui grondent ${n+1}/3`,()=>{VXT.m=n+1;save();setObjective();
  if(VXT.m<3){say('Bravo ! Une autre suite, un peu plus longue…');setTimeout(()=>{if(vxTrial()===3)vxMemManche()},1500);return}
  say('Les trois volcans font la fête : PFFF, PFFF, PFFF ! Ils lancent un cristal !');for(const V of VXW.mini)vxNuage(V.g.position.clone().add(vxV(0,3.4,0)),{sz:2});const p=me.p.clone().add(vxV(0,2.5,0));setTimeout(()=>monGiveCrystal(VX,2,p,''),1300)}),700)}
const vxMiniNear=R=>{let b=null,bd=1e9;for(const V of VXW.mini){const d=Math.hypot(me.p.x-V.x,me.p.z-V.z);if(d<R+2.4&&d<bd){bd=d;b=V}}return b};

/* ---------- Session 2 : les Fumerons qui s'échappent ---------- */
const vxKidNext=()=>{let b=null,bd=1e9;for(const k of VXW.kids){if(k.st!=='run')continue;const d=k.g.position.distanceTo(me.p);if(d<bd){bd=d;b=k}}return b};
function vxCatch(k){
 if(k.st!=='run'||VXS.asking)return;VXS.asking=true;me.monHit=true;k.st='ask';MSFX.pop();SFX.hit();const n=VXT.fum.filter(Boolean).length;floatText('Attrapé !',k.g.position.clone().add(vxV(0,1.6,0)),'#ffe14d');
 say(n===0?'Tu as attrapé un Fumeron, un petit nuage de Volcanix ! Il rentre chez lui si tu réponds à sa question :':n===1?'Encore un Fumeron ! Sa question :':'Le dernier Fumeron ! Sa question :');
 setTimeout(()=>vxAsk(['sp','m','sp'][n],`💨 Le Fumeron ${n+1}/3`,()=>{VXT.fum[k.i]=true;save();k.st='fly';k.t=0;SFX.star();const r=3-VXT.fum.filter(Boolean).length;
  if(r)say(`Le Fumeron s’envole vers le volcan ! Encore ${r} à attraper.`);else{SFX.unlock();say('Tous les Fumerons sont rentrés ! Va devant le volcan de Volcanix : il veut jouer.')}setObjective()}),1200);
}
function vxKidsUpd(dt,t){
 const s2=monSession(VX)===2&&!fight.on;
 for(const k of VXW.kids){k.t+=dt;const g=k.g;
  if(k.st==='run'){g.visible=s2;if(!s2)continue;const near=Math.hypot(g.position.x-me.p.x,g.position.z-me.p.z);if(near<6&&k.t>1.5){k.dir=-k.dir;k.t=0}
   k.a+=k.dir*(near<9?[.4,.55,.7][vxLv()]:.28)*dt;g.position.copy(vxG(VXW.AR[0]+Math.cos(k.a)*12,VXW.AR[1]-3+Math.sin(k.a)*9,1.6+Math.abs(Math.sin(t*3+k.i))*1.2))}
  else if(k.st==='ask')g.visible=true;
  else if(k.st==='fly'){const L=VXW.lair;g.position.x=lerp(g.position.x,L.front[0],dt*1.3);g.position.z=lerp(g.position.z,L.front[1],dt*1.3);g.position.y+=dt*2;if(k.t>2.4){k.st='gone';g.visible=false}}
  else g.visible=false}
}

/* ---------- Cibles, carnet, mini-carte ---------- */
VX.trials=()=>[
 {d:VX.s.crys[0],e:'🟡',t:'La plaine de lave : saute de pierre en pierre jusqu’aux pierres dorées',p:`${VXT.p}/3`},
 {d:VX.s.crys[1],e:'🔢',t:'Les pierres qui comptent : touche-les dans l’ordre',p:`${VXT.e2}/3`},
 {d:VX.s.crys[2],e:'🌋',t:'Les volcans qui grondent : frappe-les dans le même ordre',p:`${VXT.m}/3`}];
VX.target=()=>{const tr=vxTrial();if(!tr)return null;
 if(tr===1){const s=VXW.stones.find(x=>x.gold===VXT.p);if(!s)return null;// (les trois pierres faites : le cristal arrive)
 const loin=Math.hypot(me.p.x-VXW.LAC[0],me.p.z-VXW.LAC[1])>VXW.LR+6;return loin?[VXW.S1[0],VXW.S1[1],`Épreuve 1 · ${VX.trials()[0].t} (${VXT.p}/3)`]:[s.x,s.z,`Épreuve 1 · saute jusqu’à la pierre dorée (${VXT.p}/3)`]}
 if(tr===2)return VXE2.cible()||[VXW.T2[0],VXW.T2[1],`Épreuve 2 · ${VX.trials()[1].t} (${VXT.e2}/3)`];
 return[VXW.T3[0],VXW.T3[1],`Épreuve 3 · ${VX.trials()[2].t} (${VXT.m}/3)`]};
VX.target2=()=>{const k=vxKidNext();
 return k?[k.g.position.x,k.g.position.z,`Session 2 : attrape les Fumerons avec ton épée (${VXT.fum.filter(Boolean).length}/3)`]:[VXW.AR[0],VXW.AR[1],'Va devant le volcan de Volcanix : le combat des volcans commence !']};
VX.map=(c,tx,tz)=>{
 if(!VX.s.film)return;c.font='18px sans-serif';const tr=vxTrial();
 if(tr===1){const s=VXW.stones.find(x=>x.gold===VXT.p);if(s)c.fillText('⭐',tx(s.x),tz(s.z))}
 else if(tr===2){if(VXE2.actif)VXE2.carte(c,tx,tz);else c.fillText('🔢',tx(VXW.T2[0]),tz(VXW.T2[1]))}
 else if(tr===3)c.fillText('🌋',tx(VXW.T3[0]),tz(VXW.T3[1]));
 if(monSession(VX)===2)for(const k of VXW.kids)if(k.st==='run'&&k.g.visible)c.fillText('💨',tx(k.g.position.x),tz(k.g.position.z));
 c.font='20px sans-serif';c.fillText(VX.s.friend?'😊':'🌋',tx(VXW.LR2[0]),tz(VXW.LR2[1]))};
VX.strike=R=>{
 if(me.monHit||fight.on||VXS.asking)return false;const tr=vxTrial();
 if(tr===2&&VXE2.frappe(R))return true;
 if(tr===3&&VXM.on){const V=vxMiniNear(R);if(V){me.monHit=true;vxMemFrappe(V);return true}}
 if(monSession(VX)===2){const k=vxKidNext();if(k&&k.g.visible&&Math.hypot(k.g.position.x-me.p.x,k.g.position.z-me.p.z)<R+1.8){vxCatch(k);return true}}
 return false};

/* ---------- Le combat des volcans ---------- */
function vxCamFade(){if(VXM3.g.visible)VXM3.g.visible=camera.position.distanceTo(VXM3.g.position.clone().add(vxV(0,2,0)))>4.2}
const vxNbVol=()=>vxLv()?4:3;
// les petits volcans de l'arène, avec ou sans nombre ; tous débouchés
function vxVolsPrets(nombres){const n=vxNbVol(),lv=vxLv();const pris=new Set();
 VXW.vols.forEach((V,i)=>{V.g.visible=i<n;V.b=false;V.bouchon.visible=false;V.tr=0;vxVolCol(V,0xff7a2e);if(V.lab){V.g.remove(V.lab);V.lab.userData.jette();V.lab=null}
  if(i<n&&nombres){let x;do{x=lv===0?rint(1,9):lv===1?rint(10,99):rint(100,999)}while(pris.has(x));pris.add(x);V.v=x;V.lab=gabEtiquette(vxNb(x),{taille:.8});V.lab.position.y=V.h+2;V.g.add(V.lab)}})}
const vxVolsOn=()=>VXW.vols.filter((V,i)=>i<vxNbVol());
// boucher un volcan : un rocher tombe dedans, PLOK
function vxBouche(V){V.b=true;V.bouchon.visible=true;V.bouchon.position.y=V.h+4;V.tr=0;vxVolCol(V,0x555560);if(V.lab)V.lab.visible=false;MSFX.vxPlok();SFX.hit();burst(V.g.position.clone().add(vxV(0,V.h,0)),0x9a9aa2,20,4);
 floatText(pick(['PLOK !','Bouché !','PLOK, bien fait !']),V.g.position.clone().add(vxV(0,V.h+2.5,0)),'#ffe14d');VXM3.gonfle=Math.min(1,VXM3.gonfle+.3)}
// tous bouchés : la pression monte dans son nez… ATCHOUM ! Il a le tournis
function vxPlein(){VXF.st='atch';VXF.t=0;VXM3.gonfle=1;say('La pression monte dans le nez de Volcanix… A… a…',true)}
function vxVolNear(R){let b=null,bd=1e9;for(const V of vxVolsOn()){if(V.b)continue;const d=Math.hypot(me.p.x-V.x,me.p.z-V.z);if(d<R+2.4&&d<bd){bd=d;b=V}}return b}
function vxRate(V,txt){V.tr=.5;vxAtchoum(V.g.position.clone().add(vxV(0,V.h,0)),vxV(me.p.x-V.x,0,me.p.z-V.z).normalize(),txt);VXF.miss=(VXF.miss||0)+1;
 if(VXF.miss===2)say(fight.ph===0?'Regarde bien les nombres : commence par le plus petit !':'Regarde bien les nombres : commence par le plus grand !',true)}
// phases 1 et 3 : l'ordre des nombres (sens 1 : du plus petit ; sens -1 : du plus grand)
function vxOrdreFrappe(R,sens){if(VXF.st!=='act'||me.monHit)return false;const V=vxVolNear(R);if(!V)return false;me.monHit=true;
 const reste=vxVolsOn().filter(x=>!x.b).map(x=>x.v),bon=sens>0?Math.min(...reste):Math.max(...reste);
 if(V.v===bon){vxBouche(V);VXF.miss=0;if(vxVolsOn().every(x=>x.b))vxPlein()}else vxRate(V,'Pouah ! Pas celui-là !');return true}
// phase 2 : un volcan gronde ; on le bouche avant qu'il crache
function vxGrondeSuivant(){const r=vxVolsOn().filter(x=>!x.b);if(!r.length)return;let V=r[rint(0,r.length-1)];if(r.length>1&&V===VXF.gr)V=r.find(x=>x!==V);VXF.gr=V;VXF.grT=[6,4.5,3.5][vxLv()];MSFX.vxGrond()}
// phase 3 : des gouttes de lave molle tombent près du chevalier (un cercle rouge prévient) ; elles font juste rebondir
function vxBombe(){let b=VXF.bomb.find(x=>!x.on);if(!b){const ring=new THREE.Mesh(new THREE.RingGeometry(1.3,1.8,24),glowM(0xff4a3d,.7));ring.rotation.x=-Math.PI/2;scene.add(ring);
  const ball=new THREE.Mesh(new THREE.SphereGeometry(.7,12,8),glowM(0xff9a2e));scene.add(ball);b={ring,ball,on:false};VXF.bomb.push(b)}
 const a=Math.random()*6.28,r=Math.random()*3;b.p=vxG(me.p.x+Math.sin(a)*r,me.p.z+Math.cos(a)*r);b.on=true;b.t=0;b.ring.position.copy(b.p).add(vxV(0,.12,0));b.ring.visible=true;b.ball.visible=true}
function vxBombesUpd(dt){for(const b of VXF.bomb){if(!b.on)continue;b.t+=dt;const k=b.t/1.5;b.ball.position.copy(b.p).add(vxV(0,14*(1-k),0));b.ring.scale.setScalar(1.2-k*.4);
 if(k>=1){b.on=false;b.ring.visible=false;b.ball.visible=false;burst(b.p.clone().add(vxV(0,.5,0)),0xff9a2e,22,5);MSFX.vxLave();
  if(Math.hypot(me.p.x-b.p.x,me.p.z-b.p.z)<1.9&&me.p.y<b.p.y+2){me.v.set((me.p.x-b.p.x)*3,6.5,(me.p.z-b.p.z)*3);me.ground=false;SFX.boing();floatText('Aïe, les fesses qui fument !',me.p.clone().add(vxV(0,2.4,0)),'#ff9a2e')}}}}
const vxBombesOff=()=>{for(const b of VXF.bomb){b.on=false;b.ring.visible=false;b.ball.visible=false}};
VX.fight={
 pos:()=>VXF.p,rad:()=>2.6,
 hint:()=>fight.mode==='stun'?'Vite, touche Volcanix : il a le tournis !':fight.mode==='q'?'Réponds pour recharger ton épée':fight.mode==='intro'?'Volcanix sort de son volcan…':VX.fight.phases[fight.ph].hint,
 start(){VX.lair.openDoor();VXM3.g.visible=true;VXM3.g.scale.setScalar(1.15);VXF.p.copy(vxHomeP());VXF.t=0;VXF.st='';VXM3.gonfle=0;
  say('Volcanix : « Grrr ! Mes volcans, mon chocolat ! Si tu veux le thermos, bouche mes petits volcans… dans le bon ordre ! »',true);VXM3.talkT=3;MSFX.vxGrond()},
 stun(on){},
 ouch(){VXM3.sq=1.4;burst(VXF.p.clone().add(vxV(0,2,0)),0xff9a2e,40,7);floatText(pick(['Ouille, ça chatouille !','Atchi !','Pouf !']),VXF.p.clone().add(vxV(0,5,0)),'#ffe14d')},
 upd(dt,t){
  if(fight.mode==='win')return;const E=VXM3;vxNuagesUpd(dt);
  for(const V of VXW.vols){if(!V.g.visible)continue;V.tr=Math.max(0,V.tr-dt);V.g.rotation.z=V.tr>0?Math.sin(t*40)*.06:0;
   if(V.b&&V.bouchon.position.y>V.h+.1)V.bouchon.position.y=Math.max(V.h+.1,V.bouchon.position.y-dt*14);if(!V.b&&Math.random()<dt*.6)vxNuage(V.g.position.clone().add(vxV(0,V.h+.5,0)),{sz:.8})}
  if(fight.mode==='intro'){VXF.t+=dt;VXF.p.lerp(vxG(...VXW.AR),Math.min(1,dt*1.2));E.g.visible=true;E.g.position.copy(VXF.p);E.g.rotation.y=Math.atan2(me.p.x-VXF.p.x,me.p.z-VXF.p.z);E.anim(dt,t,{talk:VXF.t<2,hop:VXF.t<2.6});
   if(VXF.t>3.4){SFX.crack();camShake=.3;fightPhase()}return}
  E.g.visible=true;E.g.position.copy(VXF.p);
  if(fight.mode==='stun'||fight.mode==='q'){E.anim(dt,t,{dizzy:1});E.gonfle=Math.max(0,E.gonfle-dt);E.g.rotation.y+=dt*1.5;vxBombesOff();vxCamFade();return}
  E.g.rotation.y=Math.atan2(me.p.x-VXF.p.x,me.p.z-VXF.p.z);
  if(VXF.st==='atch'){VXF.t+=dt;E.anim(dt,t,{sniff:VXF.t<1.2,atch:VXF.t>1.2});if(VXF.t>1.2&&!VXF.dit){VXF.dit=true;vxAtchoum(E.g.position.clone().add(vxV(0,3,0)),vxV(0,1,0),'ATCHOUM !');camShake=.4;E.gonfle=0;
    fightStun('ATCHOUM ! Volcanix a éternué si fort qu’il a le tournis… Vite, touche-le !')}return}
  E.anim(dt,t,{talk:Math.sin(t*.9)>.7});vxCamFade()},// (collé à la caméra, il s'efface pour ne pas cacher les volcans)
 phases:[
  {intro:'Phase 1 : chaque petit volcan a un nombre. Frappe-les avec ton épée, du plus petit nombre au plus grand : un rocher les bouche !',hint:'Bouche les volcans du plus petit nombre au plus grand',nope:'Bouche d’abord ses volcans !',
   begin(){VXF.st='act';VXF.dit=false;VXF.miss=0;vxVolsPrets(true)},again(){VXF.st='act';VXF.dit=false;vxVolsPrets(true)},
   strike(R){return vxOrdreFrappe(R,1)},upd(dt,t){}},
  {intro:'Phase 2 : un volcan gronde et tremble ! Bouche-le vite, avant qu’il crache son nuage jaune.',hint:'Bouche le volcan qui gronde',nope:'Bouche d’abord le volcan qui gronde !',
   begin(){VXF.st='act';VXF.dit=false;vxVolsPrets(false);VXF.gr=null;setTimeout(()=>{if(fight.on)vxGrondeSuivant()},1500)},again(){VXF.st='act';VXF.dit=false;vxVolsPrets(false);VXF.gr=null;setTimeout(()=>{if(fight.on)vxGrondeSuivant()},1500)},
   strike(R){if(VXF.st!=='act'||me.monHit)return false;const V=vxVolNear(R);if(!V)return false;me.monHit=true;
    if(V===VXF.gr){vxBouche(V);VXF.gr=null;if(vxVolsOn().every(x=>x.b))vxPlein();else setTimeout(()=>{if(fight.on&&fight.mode==='act')vxGrondeSuivant()},900)}else vxRate(V,'Pas lui : celui qui tremble !');return true},
   upd(dt,t){const V=VXF.gr;if(VXF.st!=='act'||!V)return;V.tr=.2;vxVolCol(V,Math.sin(t*16)>0?0xffe14d:0xff4a3d);VXF.grT-=dt;
    if(VXF.grT<=0){vxVolCol(V,0xff7a2e);vxNuage(V.g.position.clone().add(vxV(0,V.h,0)),{sz:3});vxNuage(V.g.position.clone().add(vxV(0,V.h+1,0)),{sz:2.4});MSFX.vxPfff();floatText('PFFF ! Trop tard !',V.g.position.clone().add(vxV(0,V.h+2.5,0)),'#ffe14d');VXF.gr=null;setTimeout(()=>{if(fight.on&&fight.mode==='act')vxGrondeSuivant()},1200)}}},
  {intro:'Phase 3 : à l’envers ! Bouche les volcans du plus grand nombre au plus petit. Et attention : des gouttes de lave molle tombent dans les cercles rouges !',hint:'Du plus grand nombre au plus petit, et évite les cercles rouges',nope:'Bouche d’abord ses volcans !',
   begin(){VXF.st='act';VXF.dit=false;VXF.miss=0;VXF.bT=2;vxVolsPrets(true)},again(){VXF.st='act';VXF.dit=false;VXF.bT=2;vxVolsPrets(true)},
   strike(R){return vxOrdreFrappe(R,-1)},upd(dt,t){if(VXF.st!=='act')return;VXF.bT-=dt;if(VXF.bT<=0){VXF.bT=[3.2,2.4,1.9][vxLv()];vxBombe()}vxBombesUpd(dt)}}
 ],
 win(done){
  vxBombesOff();burst(VXF.p.clone().add(vxV(0,2,0)),0xffb03d,90,9);setTimeout(()=>bigText('Gagné !'),700);
  VX.s.friend=true;VX.s.date=today();SAVE.stars+=25;save();updHUD();
  say('Volcanix (tout doux) : « Atchi… Pardon, chevalier. Mon nez chatouillait, et je voulais juste un chocolat chaud pour me consoler ! »',true);setTimeout(()=>vxRewardFilm(done),4800);
 }
};
VX.fightAsk=onOk=>vxAsk(['m','sp','m'][fight.ph],'⚔️ Recharge ton épée : réponds juste !',onOk);
function vxRewardFilm(done){
 const v=vxV,E=VXM3,K=vxG(...VXW.AR),t0=()=>performance.now()/1000,KP=vxG(VXW.AR[0]-4,VXW.AR[1]-5);let f1=0,f2=0,co=null;
 E.g.visible=true;E.gonfle=0;E.g.position.copy(K);me.p.copy(KP);me.v.set(0,0,0);hero.g.position.copy(KP);VXTH.visible=true;VXW.vols.forEach(V=>V.g.visible=false);
 playFilm([
  {d:6,on(){say('Volcanix rend le thermos à Bip… et Bip lui verse un peu de chocolat chaud. « Mmm ! Merci ! »',true)},
   upd(k,dt){const t=t0();E.anim(dt,t,{talk:1,content:k>.5});bip.position.copy(KP).add(v(1,2.3,1));const q=clamp((k-.2)/.3,0,1);VXTH.position.lerpVectors(E.g.position.clone().add(v(1.9,2,.6)),bip.position.clone().add(v(.5,-.1,.3)),q);
    if(q>=1&&!f1){f1=1;SFX.star();floatText('Mon chocolat !',bip.position.clone().add(v(0,1.4,0)),'#ffe14d')}vxNuagesUpd(dt)},
   cam:k=>[K.clone().add(v(-6,4,-9)),K.clone().add(v(0,2.5,0))],snap:true},
  {d:6,on(){say('Oh ! Son nez chatouille encore… ATCHOUM ! Et dans le nuage jaune, il y a un cadeau : la combinaison anti-chaleur ! Elle est dans ta garde-robe.')},
   upd(k,dt){const t=t0();E.anim(dt,t,{sniff:k<.3,atch:k>.3&&k<.45,content:k>.5});
    if(!f2&&k>.32){f2=1;vxAtchoum(E.g.position.clone().add(v(0,2,1)),v(KP.x-K.x,0,KP.z-K.z).normalize(),'ATCHOUM !');co=new THREE.Group();mesh(new THREE.CapsuleGeometry(.5,.8,4,10),lam(0xd8dce4,{emissive:0x3a3a44}),0,0,0,co);
     mesh(new THREE.TorusGeometry(.52,.08,6,18),lam(0xff9a2e,{emissive:0x5a2a00}),0,-.2,0,co).rotation.x=Math.PI/2;scene.add(co);SFX.power()}
    if(co){co.position.copy(K.clone().lerp(KP,Math.min(1,(k-.32)*2))).add(v(0,2.5+Math.sin(t*3)*.2,0));co.rotation.y+=dt*2;if(k>.8&&co.visible){co.visible=false;SFX.crystal();burst(hero.g.position.clone().add(v(0,1.5,0)),0xd8dce4,60,6);floatText('🧥 La combinaison anti-chaleur !',hero.g.position.clone().add(v(0,3,0)),'#ffe14d')}}vxNuagesUpd(dt)},
   cam:k=>[K.clone().lerp(KP,.5).add(v(-7,4,-6)),K.clone().lerp(KP,.5).add(v(0,2,0))],snap:true}
 ],()=>{if(co){scene.remove(co);co=null}VXTH.visible=false;vxNuagesClear();fight.on=false;
  // le cadeau va dans la garde-robe, sans être mis d'office
  {const prev=Q.cos.suit||null;giveCostume('antichaleur');Q.cos.suit=prev;applyCostumes();save()}
  VX.start();VX.lair.openDoor(true);
  showFriendCard(VX,()=>showTeaser(VX.next,()=>{done();say('Volcanix est ton ami ! Mets ta combinaison anti-chaleur dans ta garde-robe 👕, puis va lui faire un câlin tout chaud.')}))});
}

/* ---------- Interactions ---------- */
ITEMS.push({pos:()=>VXM3.g.position,r:6,icon:'🌋',label:'Volcanix',cond:()=>!me.car&&!!VX.s.film&&!VX.s.friend&&!fight.on&&monSession(VX)===1.5,act:()=>{
 say(`Chut… Volcanix fait la sieste devant son volcan, avec le thermos de Bip. Son repaire s’ouvrira dans ${monWaitMin(VX)} minute${monWaitMin(VX)>1?'s':''}, ou à ta prochaine visite.`);MSFX.snore()}});
ITEMS.push({pos:()=>VXM3.g.position,r:6,icon:'🤗',label:'Câlin',cond:()=>!me.car&&VX.s.friend&&!fight.on&&!tour.on&&VXM3.g.visible,act:()=>{VXM3.sq=1;VXM3.talkT=2;
 if(Q.cos.suit==='antichaleur'){SFX.win();burst(me.p.clone().add(vxV(0,2,0)),0xff9a2e,50,6);for(let i=0;i<6;i++)vxNuage(VXM3.g.position.clone().add(vxV(0,4,0)),{sz:1});say('Volcanix : « Un câlin tout chaud ! Avec ta combinaison, tu n’as même pas chaud. Merci, chevalier ! »',true)}
 else say(pick(['Volcanix : « Je suis un peu trop chaud pour un câlin… Mets ta combinaison anti-chaleur, dans ta garde-robe ! »','Volcanix : « Tu savais ? Io a des centaines de volcans ! Certains lancent de la lave à des dizaines de kilomètres de haut ! »']),true)}});

/* ---------- Mise à jour ---------- */
VX.upd=(dt,t)=>{
 if(film.on)return;vxNuagesUpd(dt);vxLaveUpd(dt,t);const tr=vxTrial();
 if(tr===1&&!VXS.parle&&state==='play'&&!cut&&Math.hypot(me.p.x-VXW.S1[0],me.p.z-VXW.S1[1])<12){VXS.parle=true;say('Voici la plaine de lave ! Saute de pierre en pierre. Les pierres dorées te posent une question. Tu tombes ? Pas grave : tu rebondis !')}
 if(tr===2&&!VXE2.actif&&!VXS.asking&&state==='play'&&!cut&&Math.hypot(me.p.x-VXW.T2[0],me.p.z-VXW.T2[1])<24)VXE2.ouvre();
 if(VXE2.actif)VXE2.upd(dt,t);
 if(tr===3&&!VXM.on&&!VXS.asking&&state==='play'&&!cut&&$('modal').classList.contains('hide')&&Math.hypot(me.p.x-VXW.T3[0],me.p.z-VXW.T3[1])<14)vxMemManche();
 // s'éloigner arrête la manche (elle recommence au retour)
 if(VXM.on&&!VXM.joue&&Math.hypot(me.p.x-VXW.T3[0],me.p.z-VXW.T3[1])>22){VXM.on=false;say('La suite des volcans s’arrête. Reviens près d’eux pour recommencer !')}
 // les petits volcans de la mémoire : ils tremblent quand ils grondent ; après deux erreurs, le bon volcan brille
 for(const V of VXW.mini){V.tr=Math.max(0,V.tr-dt);V.g.rotation.z=V.tr>0?Math.sin(t*40)*.07:0;const aide=VXM.on&&!VXM.joue&&VXM.miss>=2&&VXM.seq[VXM.k]===V.i;V.halo.scale.setScalar(V.tr>0||aide?1.8+Math.sin(t*9)*.3:1)}
 if(!VX.s.friend&&VX.s.film&&Math.random()<dt*.5)vxNuage(VXFV.g.position.clone().add(vxV(0,5.2,0)),{sz:1.4});
 vxKidsUpd(dt,t);
 if(fight.on&&fight.m===VX)return;const L=VX.lair,M=VXM3;if(!VX.s.friend)L.setSlots(monCrys(VX));L.glow.material.opacity=.18+Math.sin(t*3)*.08;
 M.g.visible=!!VX.s.film;if(!M.g.visible)return;
 const near=me.p.distanceTo(M.g.position)<30,se=monSession(VX),c=vxHomeP();M.g.position.copy(c);
 if(VX.s.friend){M.g.rotation.y=Math.atan2(me.p.x-c.x,me.p.z-c.z);M.anim(dt,t,{content:1,talk:near&&Math.sin(t*.7)>.6});if(near&&Math.random()<dt*.6)vxNuage(M.tete.getWorldPosition(vxV()).add(vxV(0,1,0)),{sz:.9})}
 else if(se===1.5){M.anim(dt,t,{});if(near&&Math.random()<dt*.3){MSFX.snore();floatText('Z z z…',M.g.position.clone().add(vxV(0,5,0)),'#fff')}}
 else{M.g.rotation.y=Math.sin(t*.5)*.8;M.anim(dt,t,{talk:Math.sin(t*.9)>.7});if(near&&Math.random()<dt*.15){vxAtchoum(M.g.position.clone().add(vxV(0,2.5,1.5)),vxV(Math.sin(M.g.rotation.y),0,Math.cos(M.g.rotation.y)),'Atchoum !')}}
 if(VX.s.film&&!VX.s.friend&&state==='play'&&!cut&&se===2&&!vxKidNext()&&!VXS.asking&&!VXW.kids.some(k=>k.st==='fly'||k.st==='ask')&&Math.hypot(me.p.x-VXW.AR[0],me.p.z-VXW.AR[1])<12)fightStart(VX);
};

/* ---------- Boss du jour : Volcanix rejoint les boss d'Io (à tour de rôle avec le Professeur Tourbillon) ---------- */
VX.daily={n:'Volcanix',e:'🌋',ball:0xff9a2e,
 hello:'Volcanix sort de son volcan : « Boss du jour ! A… a… ATCHOUM ! » Touche-le quand il a le tournis !',
 stun:['Volcanix a le tournis ! Vite, touche-le !','Il éternue encore : maintenant !','Plein de nuages jaunes : vas-y !'],win:'Volcanix fait un petit nuage jaune en forme d’étoile : « Bravo, chevalier ! »',
 hitT:'Touche Volcanix, il a le tournis !',waitT:'Volcanix : attends qu’il ait le tournis',goT:'Va jouer avec Volcanix, le boss du jour',stepT:'Bats Volcanix, le boss du jour : touche-le quand il a le tournis',
 G:null,make(){if(!this.G){const E=makeVolcanix();E.g.scale.setScalar(.65);this.G=E}return this.G},
 upd(dt,t,phase){const E=this.G;if(!E)return;E.anim(dt,t,{dizzy:phase==='dizzy',talk:phase!=='dizzy'&&Math.sin(t*2)>.5,hop:phase==='spin'});
  if(phase==='spin')E.g.rotation.y+=dt*9;else E.g.rotation.y=Math.atan2(me.p.x-tm.p.x,me.p.z-tm.p.z)}};
jeuTest({VXT,VXW,VXF,VXS,VXM,get VXM3(){return VXM3},get VXE2(){return VXE2},get vxTrial(){return vxTrial()},vxSuite,vxAsk,vxMemManche,vxMemFrappe,vxCatch,vxRebond,vxBouche,vxVolsOn,vxPlein});
