/* ================= JOUR 14 : GLISSOUILLE, LE PHOQUE DES ANNEAUX (Saturne) =================
   Personnage original : un gros phoque tout rond, bleu lavande à taches, ventre blanc, grands yeux noirs,
   moustaches, et un petit bonnet de laine rouge à pompon. Il adore glisser sur le ventre… mais il rate tous ses virages.
   Gag : il glisse, veut tourner… et BONG ! il fonce tout droit dans un bloc de glace (ou SPLOUF, la tête dans la neige,
         les nageoires qui gigotent).
   Annonce : Bip montre Saturne et sa luge toute neuve. « Wiiiiz ! » Glissouille arrive en glissant sur le ventre,
             rate son virage (BONG !), voit la luge, la prend… rate encore son virage (SPLOUF !) et file vers sa grotte.
   Session 1 (les anneaux de Saturne) :
     🧊 les blocs flottants : sauter de bloc de glace en bloc de glace jusqu’au cristal ; 3 blocs gelés posent une
        question, puis les blocs suivants montent ; un Ronchonbot pris dans un glaçon s’en va en glissant sur les fesses,
     ⚖️ les tours en équilibre : 3 tours de glace qui se balancent ; les frapper quand elles sont bien droites (lumière
        verte) pour les geler, une question chacune, et l’éclat de cristal glisse jusqu’à toi,
     🛷 la luge géante : glisser sur le ventre, comme Glissouille, tout le long de la colline de glace, à travers les portes
        de neige (3 portes dorées posent une question), puis SPLOUF dans la neige molle.
   Session 2 : 3 congères où dorment les Glissounets (une question chacune ; la luge de Bip est sous la dernière), puis la
     course-poursuite en luge sur la piste de glace : 1. le rattraper (il rate son virage : BONG) 2. éviter ses boules de
     neige 3. le pousser dans la neige molle (SPLOUF). Une question par phase.
   Récompense : la luge de Bip (pour glisser partout sur les anneaux) et la combinaison scintillante.
   Vrai fait : les anneaux de Saturne sont faits de milliards de morceaux de glace et de roche, du grain de poussière
               à la taille d’une maison ; ils sont immenses mais très fins (souvent une dizaine de mètres d’épaisseur). */

/* ---------- Bruitages ---------- */
Object.assign(MSFX,{
 whee:()=>{sweep('triangle',[500,900,1300],[.25,.6],.14,[1200,2400,3000]);noise(.6,.06,5200)},
 bonk:()=>{tone(140,.35,'sine',.38,.45);tone(90,.4,'square',.08,.5,.02);noise(.18,.2,900)},
 splouf:()=>{noise(.55,.32,700);tone(320,.3,'sine',.14,.4);noise(.4,.12,2600,.12)},
 arf:()=>{sweep('square',[420,620,380],[.09,.22],.09,[900,1500,800]);sweep('square',[430,640,390],[.09,.22],.07,[900,1500,800])},
 brr:()=>{for(let i=0;i<6;i++)tone(220+(i%2)*60,.05,'square',.06,1,i*.05)},
 crack:()=>{noise(.2,.3,4200);tone(1700,.12,'triangle',.12,.6);tone(2300,.1,'triangle',.08,.5,.05)},
 freeze:()=>{[1568,1976,2349,2637].forEach((f,i)=>tone(f,.25,'sine',.09,1,i*.06));noise(.3,.08,6000)},
 swish:()=>{noise(.3,.1,3800);tone(900,.2,'sine',.05,.4)}
});

/* ---------- Le monstre ---------- */
const GS=addMonster({id:'glissouille',day:14,planet:'saturne',n:'Glissouille',e:'🦭',where:'Saturne · les anneaux de glace',crysC:0x9fe0ff,crysE:'🧊',
 why:'Il n’était pas méchant : Glissouille voulait juste ne plus rater ses virages ! Avec la luge de Bip, il pensait enfin réussir… mais il a fini la tête dans la neige.',
 fact:'Les anneaux de Saturne sont faits de milliards de morceaux de glace et de roche : certains sont petits comme un grain de poussière, d’autres gros comme une maison !',
 factMore:'Les grands anneaux mesurent plus de 250 000 kilomètres d’un bord à l’autre, mais ils sont très fins : souvent une dizaine de mètres d’épaisseur seulement. La sonde Cassini les a photographiés de tout près.',
 reward:'la luge de Bip 🛷 (pour glisser partout sur les anneaux) et la combinaison scintillante ✨',
 story:'Glissouille, le phoque des anneaux, a pris la luge toute neuve de Bip ! Réussis les trois épreuves des anneaux de Saturne pour trouver les trois cristaux qui ouvrent sa grotte de glace.',
 fightT:'La course-poursuite en luge : 3 phases (le rattraper, éviter ses boules de neige, le pousser dans la neige molle)',
 wakeT:'Oh ! Glissouille est reparti en glissant. Rattrape-le encore !',
 nextT:['Bravo ! Glissouille se secoue : « Brrr ! » Il repart plus vite !','Super ! Phase suivante : attention à lui !'],
 againT:['Ton épée est rechargée ! Rattrape-le encore !','Super ! Il repart en glissant : fonce !'],
 next:{id:'anneaurex',e:'🐍',where:'Saturne · les anneaux',txt:'Une longue ombre qui ondule entre les anneaux… elle avale les portes ! Et elle se fait des nœuds toute seule. C’est Anneaurex, le serpent des anneaux !'}});
GS.s.tr=Object.assign({b:0,bq:0,tw:[false,false,false],sl:0,best:0,gate:[false,false,false]},GS.s.tr||{});
// Glissouille vient dès qu’Écho est ami (aussi en mode « Rejouer la mission », sur la Lune comme sur Saturne)
// Saturne s’ouvre quand Écho devient ami : Glissouille, le premier monstre de Saturne, y attend tout de suite
// (avant, il n’arrivait que le lendemain : on arrivait sur une Saturne sans monstre)
const glChain=()=>EC.s.friend;
// fin de « Rejouer la mission » sur la Lune (Écho de nouveau ami) : les monstres de Saturne suivent aussi, l’un après l’autre
if(EC.s.friend&&SAVE.mon.replay&&SAVE.mon.replay.lune&&!GS.s.friend)SAVE.mon.replay=Object.assign({},SAVE.mon.replay,{saturne:true});
function satOpen(){return EC.s.friend||!!SAVE.saturne.intro||monFriends('saturne').length>0}
function satCall(){return glChain()&&!GS.s.friend}
function gsLockCar(){return SAT&&fight.on&&(fight.m===GS||!!(fight.m.lugeLock&&fight.m.lugeLock()))}// (aussi Madame Grêlon, phase 3)
const GSS={asking:false,saidT:0,slide:null,splT:0,emptyT:0,robo:null,hintT:0,told:false,toldT:0};
// ailleurs que sur Saturne : Bip montre la Comète quand Glissouille attend
function satShipHint(){if(SAT||!WS.boss||!satCall()||monCur()||tour.on||fight.on)return null;/* seulement sur une planète déjà libérée : sinon sa mission garde le rayon */return[P.ship[0],P.ship[1],'Une ombre glisse sur Saturne ! Monte dans la Comète : cap sur Saturne']}
function satTarget(){
 if(boss.on)return[boss.p.x,boss.p.z,'Casse le bouclier du Capitaine Grisaille'];
 for(const b of beacons)if(!WS.facts.includes(b.i))return[b.g.position.x,b.g.position.z,`Les anneaux de Saturne : trouve les balises bleues (${WS.facts.length}/${WFACTS.length})`];
 if(GS.s.friend&&!me.car)return[car.p.x,car.p.z,'Glisse partout sur les anneaux avec ta luge !'];
 return[P.ship[0],P.ship[1],'Monte dans la Comète pour voir ta galaxie'];
}

/* ---------- Récompenses : la luge et la combinaison scintillante ---------- */
COSTUMES.push({id:'scintillante',slot:'suit',n:'Combinaison scintillante de Glissouille',e:'✨'});
{const g=new THREE.Group();const cols=[0xffffff,0xbfe9ff,0xe7d2ff,0xfff3b0];
 const add=(par,x,y,z,k)=>{const s=new THREE.Mesh(new THREE.OctahedronGeometry(.045,0),glowM(cols[k%4],.95));s.position.set(x,y,z);par.add(s);return s};
 const parts=[];for(let k=0;k<26;k++){const a=k*2.4,y=.05+(k%9)*.09;parts.push(add(hero.torso,Math.sin(a)*.31,y,Math.cos(a)*.31,k))}
 for(const L of[hero.legL,hero.legR])for(let k=0;k<6;k++){const a=k*2.1;parts.push(add(L,Math.sin(a)*.14,-.15-k*.1,Math.cos(a)*.14,k))}
 for(const A of[hero.armL,hero.armR])for(let k=0;k<4;k++){const a=k*2.3;parts.push(add(A,Math.sin(a)*.1,-.1-k*.12,Math.cos(a)*.1,k+1))}
 const shell=new THREE.Mesh(new THREE.CapsuleGeometry(.32,.4,4,10),new THREE.MeshLambertMaterial({color:0xcfe8ff,transparent:true,opacity:.35,emissive:0x3a5a9a,depthWrite:false}));shell.position.y=.38;hero.torso.add(shell);
 g.userData.parts=parts;g.userData.shell=shell;cosParts.scintillante=g;g.visible=false;
 // les paillettes suivent la visibilité du groupe (elles sont attachées au héros, pas au groupe)
 Object.defineProperty(g,'visible',{get(){return this._v},set(v){this._v=v;for(const p of parts)p.visible=v;shell.visible=v}});g.visible=false;}
// ailleurs que sur Saturne : Bip prévient (une fois par partie) que Glissouille attend sur les anneaux
GS.always=(dt,t)=>{
 if(SAT||GSS.told||state!=='play'||cut||!satCall()||monCur()||tour.on||boss.on)return;
 GSS.toldT+=dt;if(GSS.toldT>10&&$('modal').classList.contains('hide')){GSS.told=true;MSFX.arf();setObjective();
  say('Bip bip ! Un message radio de Saturne : « Wiiiiz… BONG ! » Une ombre glisse sur les anneaux… Monte dans la Comète et touche Saturne !')}
};
jeuTest({GS,GSS,satOpen,satCall,satShipHint});
//==== LIEU saturne ==== tout ce qui suit n’est chargé que sur ce monde ; au-dessus : ce qui sert partout (fiche du Bestiaire, cadeau, annonces)

/* ---------- Les modèles : Glissouille, ses bébés les Glissounets, la luge ---------- */
function makeSeal(o={}){
 const g=new THREE.Group();const B=new THREE.Group();B.position.y=.9;g.add(B);
 const body=lam(o.col||0xa9b6e6,{flatShading:true}),belly=lam(0xf2f5ff),spot=lam(o.spot||0x8292c8),dark=lam(0x17151f),white=lam(0xffffff),hatM=lam(o.hat||0xff5a4f),pom=lam(0xfff7ea);
 const torso=mesh(new THREE.SphereGeometry(.9,18,14),body,0,0,0,B);torso.scale.set(1,.82,1.35);
 mesh(new THREE.SphereGeometry(.78,16,12),belly,0,-.3,.12,B).scale.set(.92,.55,1.2);
 for(const[x,y,z,r]of[[.35,.55,-.2,.16],[-.25,.6,.2,.12],[.05,.62,-.6,.14],[-.45,.4,-.5,.1],[.5,.3,.4,.09]])mesh(new THREE.SphereGeometry(r,8,6),spot,x,y,z,B).scale.y=.4;
 const head=new THREE.Group();head.position.set(0,.5,1.02);B.add(head);
 mesh(new THREE.SphereGeometry(.58,16,12),body,0,0,0,head);
 for(const s of[-1,1])mesh(new THREE.SphereGeometry(.2,10,8),white,.13*s,-.14,.45,head);
 mesh(new THREE.SphereGeometry(.1,8,6),dark,0,-.02,.57,head);
 const mouth=mesh(new THREE.SphereGeometry(.09,8,6),lam(0xff8fa8),0,-.3,.46,head);mouth.scale.set(1,.4,.6);
 for(const s of[-1,1])for(let k=0;k<3;k++){const w=mesh(new THREE.CylinderGeometry(.008,.008,.5,4),dark,.32*s,-.12+k*.06-.06,.5,head);w.rotation.z=Math.PI/2+(k-1)*.18*s}
 const eyes=[-1,1].map(s=>{const e=new THREE.Group();e.position.set(.22*s,.13,.43);head.add(e);const p=mesh(new THREE.SphereGeometry(.14,12,10),dark,0,0,0,e);
  mesh(new THREE.SphereGeometry(.045,6,6),glowM(0xffffff),.04,.05,.11,e);const lid=mesh(new THREE.SphereGeometry(.15,10,8,0,Math.PI*2,0,Math.PI/2),body,0,0,0,e);lid.rotation.x=-Math.PI/2;lid.visible=false;return{e,p,lid}});
 // le petit bonnet de laine à pompon
 const hat=new THREE.Group();hat.position.set(.05,.42,-.05);hat.rotation.set(-.25,0,-.3);head.add(hat);
 mesh(new THREE.ConeGeometry(.36,.55,14),hatM,0,.22,0,hat);mesh(new THREE.TorusGeometry(.33,.07,6,16),pom,0,0,0,hat).rotation.x=Math.PI/2;const pp=mesh(new THREE.SphereGeometry(.12,10,8),pom,0,.52,0,hat);
 const fl=[-1,1].map(s=>{const f=new THREE.Group();f.position.set(.78*s,-.32,.45);B.add(f);const m=mesh(new THREE.SphereGeometry(.38,10,8),body,.18*s,-.05,0,f);m.scale.set(.85,.22,.55);return f});
 const tail=new THREE.Group();tail.position.set(0,-.3,-1.15);B.add(tail);
 const tf=[-1,1].map(s=>{const t=mesh(new THREE.SphereGeometry(.34,10,8),body,.22*s,0,-.25,tail);t.scale.set(.7,.18,1);t.rotation.y=-.5*s;return t});
 const stars=new THREE.Group();stars.position.y=2.4;g.add(stars);stars.visible=false;
 for(let i=0;i<4;i++){const st=new THREE.Mesh(starGeo,starMat);st.scale.setScalar(.3);const a=i*Math.PI/2;st.position.set(Math.sin(a)*1,0,Math.cos(a)*1);stars.add(st)}
 const E={g,B,head,eyes,fl,tail,hat,pp,mouth,stars,sq:0,shake:0,talkT:0};
 E.talk=(s=1.2)=>{E.talkT=s};
 E.anim=(dt,t,o={})=>{
  E.sq=Math.max(0,E.sq-dt*2.5);E.shake=Math.max(0,E.shake-dt);E.talkT=Math.max(0,E.talkT-dt);
  B.position.y=.9+(o.waddle?Math.abs(Math.sin(t*o.waddle))*.35:0)+(o.slide?-.12+Math.sin(t*9)*.03:0);
  B.rotation.x=o.stuck?1.75:o.slide?.12:0;B.position.z=o.stuck?.4:0;if(o.stuck)B.position.y=.55;
  B.rotation.z=o.dizzy?Math.sin(t*5)*.25:E.shake>0?Math.sin(t*40)*.3*E.shake:o.waddle?Math.sin(t*o.waddle*.5)*.15:0;
  head.rotation.z=o.dizzy?Math.sin(t*4)*.25:o.happy?Math.sin(t*6)*.15:0;head.rotation.x=o.slide?-.25:0;
  const flap=o.slide?-1.1:o.happy?Math.sin(t*14)*.6:o.waddle?Math.sin(t*o.waddle)*.4:Math.sin(t*2)*.08;
  fl[0].rotation.set(0,o.slide?.6:0,-.2-flap*(o.slide?0:1));fl[1].rotation.set(0,o.slide?-.6:0,.2+flap*(o.slide?0:1));if(o.slide)fl.forEach(f=>f.rotation.x=0);
  tail.rotation.x=o.stuck?Math.sin(t*22)*.5:Math.sin(t*3)*.12;tail.rotation.y=o.stuck?Math.sin(t*17)*.4:0;
  B.scale.set(1+E.sq*.22,1-E.sq*.25,1+E.sq*.22);
  const talking=o.talk||E.talkT>0;mouth.scale.y=talking?.4+Math.abs(Math.sin(t*14))*.9:.4;
  for(const e of eyes){e.lid.visible=!!(o.sleep||o.dizzy&&Math.sin(t*3)>.5);e.p.position.x=o.dizzy?Math.sin(t*8+e.e.position.x*9)*.04:0}
  pp.position.y=.52+Math.abs(Math.sin(t*(o.slide?14:4)))*.05;
  stars.visible=!!o.dizzy;stars.rotation.y+=dt*3;
 };
 return E;
}
function makeLuge(gold){
 const g=new THREE.Group();const red=lam(gold?0xffc23d:0xff5a4f,{flatShading:true}),run=lam(gold?0xff8a3d:0xffd23d),inner=lam(0x3b2f7a);
 const tub=mesh(new THREE.CapsuleGeometry(.55,1.3,6,12),red,0,0,0,g);tub.rotation.x=Math.PI/2;tub.scale.set(1,1,.62);
 mesh(new THREE.BoxGeometry(.8,.1,1.5),inner,0,.24,-.1,g);
 const nose=mesh(new THREE.TorusGeometry(.45,.12,8,14,Math.PI),red,0,.05,1.05,g);nose.rotation.y=Math.PI/2;nose.rotation.z=Math.PI/2;
 for(const s of[-1,1]){mesh(new THREE.BoxGeometry(.08,.06,2.6),run,.48*s,-.48,0,g);const c=mesh(new THREE.TorusGeometry(.25,.04,6,10,Math.PI/2),run,.48*s,-.23,1.3,g);c.rotation.y=Math.PI/2;
  for(const z of[-.8,.8])mesh(new THREE.CylinderGeometry(.04,.04,.4,5),run,.48*s,-.3,z,g);
  const st=new THREE.Mesh(starGeo,starMat);st.scale.setScalar(.35);st.position.set(.57*s,.05,.1);st.rotation.y=Math.PI/2*s;g.add(st)}
 return g;
}
const GST=GS.s.tr;
const glTrial=()=>!GS.s.film||GS.s.friend?0:!GS.s.crys[0]?1:!GS.s.crys[1]?2:!GS.s.crys[2]?3:0;
const glV=(x,y,z)=>new THREE.Vector3(x,y,z);
const glG=(x,z)=>glV(x,H(x,z),z);
const glNear=(p,r)=>Math.hypot(me.p.x-p[0],me.p.z-p[1])<r;
const glFree=()=>state==='play'&&!cut&&!me.car&&$('modal').classList.contains('hide');
// une question au niveau normal de l’enfant (les épreuves du monstre ne sont pas « faciles »)
function glAsk(o,done){askQ(Object.assign({easy:false},o,{done:first=>{SAVE.stars+=first?3:1;updHUD();done&&done(first)}}))}

/* ---------- Le décor (uniquement sur les anneaux de Saturne) ---------- */
const GSW={LR:[-30,120],A:[40,90],RX:24,RZ:16,TW:[[-8,-82],[9,-79],[1,-97]],DR:[[14,52],[22,66],[10,78]],PILE:[76,90],
 B:[[-44,-56],[-50,-62],[-56,-69],[-62,-75],[-68,-80],[-74,-86],[-80,-92]],blocks:[],towers:[],drifts:[],gates:[],crashB:[],kids:[]};
const GSF={p:new THREE.Vector3(),a:0,mode:'loop',t:0,from:new THREE.Vector3(),to:new THREE.Vector3(),pile:false,balls:[],shot:0,spd:0};
let GSM=null,GSC=null;// Glissouille, et la luge du film
const glBH=i=>(AGE()<=6?.78:1)*[1.4,2.7,4,5.3,6.5,7.7,8.9][i];
let glCurve=null,glSL=0;
if(IS_SAT){
 GSM=makeSeal();GSM.g.scale.setScalar(1.4);scene.add(GSM.g);GSM.g.visible=false;
 GS.lair=GSW.lair=makeLair(GSW.LR[0],GSW.LR[1],Math.PI,0xbfe6ff);
 GSC=makeLuge();scene.add(GSC);GSC.visible=false;
 const iceM=new THREE.MeshLambertMaterial({color:0xdff3ff,emissive:0x2a5a78,emissiveIntensity:.35,flatShading:true});
 // épreuve 1 : les blocs de glace flottants
 GSW.blocks=GSW.B.map(([x,z],i)=>{const GY=H(x,z);const g=new THREE.Group();scene.add(g);
  const rk=mesh(new THREE.DodecahedronGeometry(2.8,0),iceM,0,-1.1,0,g);rk.scale.set(1,.42,1);rk.rotation.y=i;
  const q=i===1||i===3||i===5;const ring=new THREE.Mesh(new THREE.TorusGeometry(2.5,.1,6,24),glowM(q?0xffd23d:0x9ff3ff,.55));ring.rotation.x=Math.PI/2;ring.position.y=-1.4;g.add(ring);
  let fl=null;if(q){fl=new THREE.Group();g.add(fl);fl.position.y=1.3;for(let k=0;k<3;k++){const b=mesh(new THREE.BoxGeometry(.12,1.1,.12),glowM(0xffe58a,.9),0,0,0,fl);b.rotation.z=k*Math.PI/3}}
  const P={x,z,r:2.7,top:-1e9};PLATS.push(P);return{g,rk,ring,fl,P,i,x,z,GY,top:GY+glBH(i),q,rise:-1}});
 // le cristal, en équilibre sur un petit pic de glace au sommet du dernier bloc
 {const L=GSW.blocks[6];const g=new THREE.Group();L.g.add(g);mesh(new THREE.ConeGeometry(.35,1,6),iceM,0,.5,0,g);
  const c=new THREE.Mesh(new THREE.OctahedronGeometry(.6,0),new THREE.MeshLambertMaterial({color:0x9fe0ff,emissive:0x3aa6d0,flatShading:true}));c.scale.y=1.4;c.position.y=1.7;g.add(c);
  const gl=new THREE.Mesh(new THREE.SphereGeometry(1.2,12,8),glowM(0x9fe0ff,.25));gl.position.y=1.7;g.add(gl);GSW.bcrys={g,c,gl}}
 // le Ronchonbot pris dans un glaçon (sur le bloc 3)
 {const R=makeRobot();const g=new THREE.Group();g.add(R.g);R.g.scale.setScalar(.9);
  const cube=new THREE.Mesh(new THREE.BoxGeometry(1.7,1.9,1.7),new THREE.MeshLambertMaterial({color:0xcfefff,transparent:true,opacity:.45,emissive:0x2a5a78,depthWrite:false}));cube.position.y=.9;g.add(cube);
  GSW.blocks[3].g.add(g);g.position.set(1.2,0,-.6);GSS.robo={g,R,cube,st:'frozen',t:0,v:glV(0,0,0)}}
 // épreuve 2 : les tours de glace en équilibre
 GSW.towers=GSW.TW.map(([x,z],i)=>{const base=new THREE.Group();base.position.copy(glG(x,z));scene.add(base);
  mesh(new THREE.CylinderGeometry(1.7,1.9,.4,12),lam(0x8ea4c0),0,.2,0,base);
  const piv=new THREE.Group();piv.position.y=.4;base.add(piv);let y=0;const sz=[1.5,1.25,1.05,.85];
  sz.forEach((s,k)=>{const b=mesh(new THREE.BoxGeometry(s,s*.9,s),iceM,0,y+s*.45,0,piv);b.rotation.y=k*.5;y+=s*.9});
  const sh=new THREE.Mesh(new THREE.OctahedronGeometry(.45,0),new THREE.MeshLambertMaterial({color:0x9fe0ff,emissive:0x3aa6d0,flatShading:true}));sh.scale.y=1.4;sh.position.y=y+.7;piv.add(sh);
  const top=new THREE.Mesh(new THREE.SphereGeometry(.9,12,8),glowM(0xff6f61,.3));top.position.y=y+.7;piv.add(top);
  const ring=new THREE.Mesh(new THREE.RingGeometry(2.1,2.6,28),glowM(0x52f06b,.4));ring.rotation.x=-Math.PI/2;ring.position.y=.06;base.add(ring);
  addCol(x,z,1.5);return{base,piv,sh,top,ring,x,z,i,ph:i*2.1,amp:.32,boost:0,st:'sway',t:0,ang:0,H:y}});
 // épreuve 3 : la luge géante (la piste qui descend la colline de glace)
 const pts=SAT_SLIDE.map(([x,z])=>glV(x,H(x,z),z));glCurve=new THREE.CatmullRomCurve3(pts);glSL=glCurve.getLength();
 {const st=glG(...SAT_SLIDE[0]);const ring=new THREE.Mesh(new THREE.RingGeometry(2.2,2.9,30),glowM(0xffd23d,.5));ring.rotation.x=-Math.PI/2;ring.position.copy(st).add(glV(0,.1,0));scene.add(ring);GSW.slideRing=ring;
  const c=document.createElement('canvas');c.width=512;c.height=96;const x=c.getContext('2d');x.fillStyle='#1d2350';x.fillRect(0,0,512,96);x.fillStyle='#ffd23d';x.font='700 52px Fredoka,sans-serif';x.textAlign='center';x.fillText('LA LUGE GÉANTE',256,66);
  const a=new THREE.Group();a.position.copy(st);const tg=glCurve.getTangentAt(.02);a.rotation.y=Math.atan2(tg.x,tg.z);scene.add(a);
  for(const s of[-1,1])mesh(new THREE.BoxGeometry(.5,5.5,.5),iceM,3.6*s,2.75,0,a);
  const lab=new THREE.Mesh(new THREE.PlaneGeometry(7.6,1.4),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c)}));lab.position.set(0,5.6,0);a.add(lab);const lab2=lab.clone();lab2.rotation.y=Math.PI;a.add(lab2);GSW.slideArch=a}
 const GF=[.14,.29,.44,.59,.74,.88],GLAT=[-2.2,2,-2.4,2.2,-2,0];
 GSW.gates=GF.map((f,i)=>{const p=glCurve.getPointAt(f),tg=glCurve.getTangentAt(f);const yaw=Math.atan2(tg.x,tg.z);const rx=-Math.cos(yaw),rz=Math.sin(yaw);const gx=p.x+rx*GLAT[i],gz=p.z+rz*GLAT[i];
  const g=new THREE.Group();g.position.copy(glG(gx,gz));g.rotation.y=yaw;scene.add(g);const gold=i%2===1;const M=gold?lam(0xffd23d,{emissive:0x7a5a00}):iceM;
  for(const s of[-1,1])mesh(new THREE.CylinderGeometry(.22,.28,3.2,8),M,2*s,1.6,0,g);const top=mesh(new THREE.TorusGeometry(2,.2,8,20,Math.PI),M,0,3.1,0,g);
  const fl=new THREE.Mesh(new THREE.SphereGeometry(.5,10,8),glowM(gold?0xffd23d:0x9ff3ff,.6));fl.position.y=4.3;g.add(fl);
  return{g,fl,f,lat:GLAT[i],gold,i,done:false}});
 {const e=glG(SAT_SLIDE[6][0]+1,SAT_SLIDE[6][1]+8);const pile=mesh(new THREE.SphereGeometry(4,16,10,0,Math.PI*2,0,Math.PI/2),lam(0xffffff),e.x,e.y-.4,e.z,scene);pile.scale.y=.7;GSW.pileEnd={m:pile,p:e}}
 // session 2 : les congères (un Glissounet dort dans chacune)
 GSW.drifts=GSW.DR.map(([x,z],i)=>{const g=new THREE.Group();g.position.copy(glG(x,z));scene.add(g);
  const m=mesh(new THREE.SphereGeometry(2.2,14,10,0,Math.PI*2,0,Math.PI/2),lam(0xffffff),0,-.2,0,g);m.scale.set(1.2,.85,1);
  const K=makeSeal({col:[0xc9d6ff,0xffd0e6,0xcff7e0][i],hat:[0x52d36b,0x4fa8ff,0xffd23d][i]});K.g.scale.setScalar(.45);K.g.visible=false;g.add(K.g);
  const ring=new THREE.Mesh(new THREE.RingGeometry(2.8,3.3,28),glowM(0x9ff3ff,.45));ring.rotation.x=-Math.PI/2;ring.position.y=.08;g.add(ring);ring.visible=false;
  const col=addCol(x,z,2);return{g,m,K,ring,col,x,z,i,st:'snow',t:0,asking:false}});
 // la piste de glace de la course-poursuite, les blocs où il se cogne, et le gros tas de neige molle
 {const[ax,az]=GSW.A;const n=64;const pos=[];for(let k=0;k<=n;k++){const a=k/n*Math.PI*2;const x=ax+Math.sin(a)*GSW.RX,z=az+Math.cos(a)*GSW.RZ;pos.push(glV(x,H(x,z)+.08,z))}
  const tr=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pos,true),128,2.6,4,true),new THREE.MeshBasicMaterial({color:0xbfe9ff,transparent:true,opacity:.35,depthWrite:false}));tr.scale.y=.05;tr.position.y=0;
  GSW.track=new THREE.Group();scene.add(GSW.track);
  for(let k=0;k<n;k+=2){const a=k/n*Math.PI*2;for(const s of[.82,1.18]){const x=ax+Math.sin(a)*GSW.RX*s,z=az+Math.cos(a)*GSW.RZ*s;const d=new THREE.Mesh(new THREE.SphereGeometry(.22,6,4),glowM(0x9ff3ff,.6));d.position.copy(glG(x,z)).add(glV(0,.15,0));GSW.track.add(d)}}
  for(let k=0;k<6;k++){const a=k/6*Math.PI*2+.5;if(Math.abs(angDiff(a,Math.PI/2))<.6)continue;const x=ax+Math.sin(a)*GSW.RX*1.55,z=az+Math.cos(a)*GSW.RZ*1.55;
   const b=mesh(new THREE.DodecahedronGeometry(1.7,0),iceM,x,H(x,z)+1.1,z,scene);b.scale.set(1,1.3,1);addCol(x,z,1.5);GSW.crashB.push({x,z,b})}
  const[px,pz]=GSW.PILE;const pile=mesh(new THREE.SphereGeometry(4.2,16,10,0,Math.PI*2,0,Math.PI/2),lam(0xffffff),px,H(px,pz)-.3,pz,scene);pile.scale.y=.75;GSW.pile=pile;
  const c=document.createElement('canvas');c.width=256;c.height=64;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,256,64);x.fillStyle='#4fa8ff';x.font='700 30px Fredoka,sans-serif';x.textAlign='center';x.fillText('NEIGE MOLLE',128,44);
  const sign=new THREE.Group();sign.position.copy(glG(px-5,pz+4));scene.add(sign);mesh(new THREE.CylinderGeometry(.08,.08,2.4,6),lam(0x8a6a4a),0,1.2,0,sign);
  const pl=new THREE.Mesh(new THREE.PlaneGeometry(2,.5),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),side:THREE.DoubleSide}));pl.position.y=2.3;sign.add(pl);sign.rotation.y=-Math.PI/2}
 // la luge (le véhicule) : le glisseur, habillé en luge
 sp.body.children.forEach(c=>c.visible=false);sp.under.visible=false;const LG=makeLuge();LG.position.y=-.05;sp.body.add(LG);GSW.luge=LG;sp.g.visible=false;
 // le petit tas de neige du film (SPLOUF)
 {const m=mesh(new THREE.SphereGeometry(2.2,14,10,0,Math.PI*2,0,Math.PI/2),lam(0xffffff),36,H(36,-2)-.2,-2,scene);m.scale.y=.7}
 // le bloc du film, où il se cogne
 {const b=mesh(new THREE.DodecahedronGeometry(1.6,0),iceM,30,H(30,-28)+1,-28,scene);b.scale.set(1,1.4,1);addCol(30,-28,1.4);GSW.filmB=[30,-28]}
}

/* ---------- Épreuve 1 : les blocs flottants ---------- */
function glBlocksSet(){// les blocs déjà montés, d’après la progression
 const up=GS.s.crys[0]||GS.s.friend?7:2+GST.bq*2;
 GSW.blocks.forEach(B=>{const on=B.i<Math.min(7,up)&&(glTrial()>=1||GS.s.crys[0]||GS.s.friend);B.g.visible=on;B.P.top=on?B.top:-1e9;B.rise=-1;B.g.position.set(B.x,on?B.top:B.GY-3,B.z);if(B.fl)B.fl.visible=on&&B.i===GST.bq*2+1&&glTrial()===1})}
function glRaise(i){const B=GSW.blocks[i];if(!B)return;B.g.visible=true;B.rise=0;B.g.position.set(B.x,B.GY-3,B.z);MSFX.crack();burst(glG(B.x,B.z).add(glV(0,1,0)),0x9ff3ff,30,6)}
function gl1Q(B){
 if(GSS.asking||glTrial()!==1)return;GSS.asking=true;const n=GST.bq;MSFX.freeze();
 say(n===0?'Ce bloc doré est gelé ! Réponds à la question pour faire monter les blocs suivants.':n===1?'Un bloc gelé… et un Ronchonbot coincé dans un glaçon ! Réponds pour le décoincer.':'Le dernier bloc gelé ! Encore une question, et le cristal est à toi !');
 setTimeout(()=>glAsk({kind:['m','sp','m'][n],title:`🧊 Les blocs flottants · bloc gelé ${n+1}/3`},()=>{GSS.asking=false;GST.bq=n+1;save();if(B.fl)B.fl.visible=false;
  if(n===1&&GSS.robo&&GSS.robo.st==='frozen'){GSS.robo.st='slide';GSS.robo.t=0;MSFX.crack();burst(GSS.robo.g.getWorldPosition(glV(0,0,0)).add(glV(0,1,0)),0xcfefff,40,6);
   setTimeout(()=>{MSFX.whee();say('Le glaçon se casse… et le Ronchonbot glisse sur les fesses : « Wiiiiii ! » Ha ha ! Il est parti tout au bout des anneaux !')},400)}
  else say(GST.bq>=3?'Bravo ! Le dernier bloc monte : le cristal t’attend tout en haut, en équilibre. Saute !':'Bravo ! Les blocs suivants montent. Saute de bloc en bloc !');
  glRaise(n*2+2);if(n<2)setTimeout(()=>glRaise(n*2+3),500);
  if(GSW.blocks[GST.bq*2+1]&&GSW.blocks[GST.bq*2+1].fl)GSW.blocks[GST.bq*2+1].fl.visible=GST.bq<3;setObjective()}),1700);
}
function gl1Upd(dt,t){
 const on=glTrial()===1;
 for(const B of GSW.blocks){if(B.rise>=0){B.rise+=dt/1.3;const k=Math.min(1,B.rise),e=1-Math.pow(1-k,3);B.g.position.y=lerp(B.GY-3,B.top,e);if(k>=1){B.rise=-1;B.P.top=B.top}}
  else if(B.g.visible)B.g.position.y=B.top+Math.sin(t*1.2+B.i)*.04;
  B.ring.material.opacity=(B.q&&on&&B.i===GST.bq*2+1?.5+Math.sin(t*5)*.3:.35);if(B.fl)B.fl.rotation.y+=dt*2}
 const C=GSW.bcrys;if(C){C.g.visible=!GS.s.crys[0];C.c.rotation.y+=dt*2;C.g.rotation.z=Math.sin(t*2.2)*.18;C.gl.material.opacity=.2+Math.sin(t*4)*.08}
 const R=GSS.robo;if(R){if(R.st==='frozen'){R.R.eyeM.color.setHex(Math.sin(t*2)>.7?0x333344:0xfff2b0);R.R.pu.position.x=Math.sin(t*1.3)*.1}
  else if(R.st==='slide'){R.t+=dt;R.cube.visible=false;R.g.position.x+=dt*7;R.g.position.z+=dt*3;R.g.position.y=Math.max(-1.3,R.g.position.y-dt*3);R.g.rotation.y+=dt*9;R.R.b.rotation.x=-.6;if(R.t>3.2){R.st='gone';R.g.visible=false;burst(R.g.getWorldPosition(glV(0,0,0)),0xffe14d,24,5)}}}
 if(!on||GSS.asking||!glFree())return;
 const n=GST.bq;
 if(n<3){const B=GSW.blocks[n*2+1];if(B.rise<0&&B.g.visible&&me.ground&&Math.abs(me.p.y-B.top)<.25&&Math.hypot(me.p.x-B.x,me.p.z-B.z)<B.P.r+.4)gl1Q(B)}
 else{const B=GSW.blocks[6];if(B.rise<0&&Math.abs(me.p.y-B.top)<1.2&&Math.hypot(me.p.x-B.x,me.p.z-B.z)<B.P.r+.6){
  say('Le cristal ! Il était en équilibre sur son pic de glace. Bravo !');monGiveCrystal(GS,0,glV(B.x,B.top+1.7,B.z),'Épreuve 2 : les tours de glace en équilibre, à l’est des blocs. Frappe-les quand elles sont bien droites !')}}
 // tombé : Bip encourage, jamais de chute dangereuse
 if(me.ground&&me.p.y<H(me.p.x,me.p.z)+.3&&glNear(GSW.B[3],16)&&GST.bq>0&&performance.now()>GSS.saidT){GSS.saidT=performance.now()+15000;say('Wiii, ça glisse ! Pas grave : remonte par le premier bloc, tout près du sol.')}
}

/* ---------- Épreuve 2 : les tours en équilibre ---------- */
const glTowerOk=T=>Math.abs(T.ang)<T.amp*(AGE()<=6?.45:.36);
function gl2Hit(T){
 if(!T||GSS.asking||GST.tw[T.i]||glTrial()!==2||T.st!=='sway')return;
 if(!glTowerOk(T)&&!(performance.now()-(T.okAt||0)<500)){T.boost=1.5;// un peu de tolérance : le coup d’épée part un instant après l’appui
 MSFX.swish();if(performance.now()>GSS.saidT){GSS.saidT=performance.now()+5000;floatText('Ouh là là !',T.base.position.clone().add(glV(0,T.H+2,0)),'#ffe14d');
   say('Ouh là là, elle penche ! Attends que la tour soit bien droite : la lumière devient verte. Là, frappe !')}return}
 T.st='frozen';T.ang=0;GSS.asking=true;MSFX.freeze();SFX.hit();burst(T.base.position.clone().add(glV(0,T.H*.6,0)),0x9ff3ff,46,7);floatText('Gel !',T.base.position.clone().add(glV(0,T.H+2,0)),'#9ff3ff');
 const n=GST.tw.filter(Boolean).length;
 say(n===0?'Gel ! La tour ne bouge plus. Pour faire descendre l’éclat de cristal, réponds à la question !':n===1?'Gelée ! Encore une question :':'La dernière tour est gelée ! Dernière question :');
 setTimeout(()=>glAsk({kind:['m','sp','m'][n],title:`⚖️ Les tours en équilibre · tour ${n+1}/3`},()=>{GSS.asking=false;GST.tw[T.i]=true;save();T.st='give';T.t=0;MSFX.whee();
  const k=GST.tw.filter(Boolean).length;
  if(k>=3){say('Les trois éclats glissent jusqu’à toi… et se collent ensemble : un cristal !');setTimeout(()=>monGiveCrystal(GS,1,me.p.clone().add(glV(0,2,0)),'Épreuve 3 : la luge géante ! Monte en haut de la colline de glace, juste à côté, et glisse sur le ventre comme Glissouille.'),1300)}
  else say(`L’éclat de cristal glisse le long de la tour jusqu’à toi ! Encore ${3-k} tour${3-k>1?'s':''} : attends qu’elle soit bien droite.`);setObjective()}),1400);
}
function gl2Upd(dt,t){
 const on=glTrial()===2;
 for(const T of GSW.towers){const done=GST.tw[T.i]||GS.s.crys[1]||GS.s.friend;T.boost=Math.max(0,T.boost-dt);
  if(T.st==='sway'&&!done){const w=AGE()<=6?.95:1.1;T.ang=T.amp*(1+T.boost*.4)*Math.sin(t*w+T.ph);T.piv.rotation.z=T.ang;T.piv.rotation.x=T.ang*.3}
  else{T.piv.rotation.z=lerp(T.piv.rotation.z,0,Math.min(1,dt*6));T.piv.rotation.x=0}
  const ok=on&&!done&&T.st==='sway'&&glTowerOk(T);if(ok)T.okAt=performance.now();
  T.top.material.color.setHex(done?0x9ff3ff:ok?0x52f06b:0xff6f61);T.top.material.opacity=done?.15:.3+(ok?.2:0);T.ring.visible=ok;T.sh.visible=!done||T.st==='give';T.sh.rotation.y+=dt*2;
  if(T.st==='give'){T.t+=dt;const k=Math.min(1,T.t/1.2);const from=glV(0,T.H+.7,0);const loc=T.piv.worldToLocal(me.p.clone().add(glV(0,1.4,0)));T.sh.position.lerpVectors(from,loc,k);if(k>=1){T.st='done';T.sh.visible=false;SFX.crystal&&SFX.crystal();burst(me.p.clone().add(glV(0,1.6,0)),0x9fe0ff,30,5)}}
  if(done&&T.st==='sway')T.st='done'}
}

/* ---------- Épreuve 3 : la luge géante (on glisse sur le ventre) ---------- */
function gl3Start(){
 if(GSS.slide||glTrial()!==3)return;cut=true;me.v.set(0,0,0);GSW.gates.forEach(G=>G.done=false);
 GSS.slide={s:0,lx:0,v:0,cd:2.6,gi:0,q:0,ok:0,end:0};MSFX.arf();
 say('Allonge-toi sur le ventre, comme Glissouille ! Pousse à gauche ou à droite pour passer dans les portes. 3… 2… 1…');setTimeout(()=>{if(GSS.slide)bigText('Wiiiii !')},2200);
}
function glPose(lying){const h=hero;h.g.rotation.order=lying?'YXZ':'XYZ';if(!lying){h.g.rotation.set(0,me.yaw,0);return}
 h.legL.rotation.x=h.legR.rotation.x=0;h.armL.rotation.x=h.armR.rotation.x=-2.9;h.armL.rotation.z=.2;h.armR.rotation.z=-.2;h.hips.rotation.x=0;h.torso.rotation.y=0}
function gl3Upd(dt,t){
 const S=GSS.slide;if(!S)return;
 if(S.end>0){// SPLOUF : planté la tête dans la neige, les pieds qui gigotent
  S.end+=dt;const P=GSW.pileEnd.p;const h=hero;me.p.set(P.x,P.y,P.z);me.v.set(0,0,0);camPitch=lerp(camPitch,.28,dt*3);h.g.rotation.order='YXZ';h.g.rotation.set(Math.PI*.92,me.yaw,0);h.g.position.set(P.x,P.y+3.3,P.z);h.legL.rotation.x=Math.sin(t*18)*.6;h.legR.rotation.x=-Math.sin(t*18)*.6;
  if(S.end>2.6){GSS.slide=null;cut=false;glPose(false);me.p.copy(glG(P.x-1,P.z-5.5));me.v.set(0,0,0);burst(P.clone().add(glV(0,2,0)),0xffffff,40,6);MSFX.brr();
   say('Ha ha ! Tu étais planté dans la neige comme une carotte ! Et regarde ce qui brille dans la neige…');
   setTimeout(()=>monGiveCrystal(GS,2,P.clone().add(glV(0,2.5,0)),''),900)}
  return}
 if(state!=='play'){return}
 const iv=inputVec();
 if(S.cd>0){S.cd-=dt;S.lx=0}
 else{const f0=Math.min(.999,S.s/glSL),f1=Math.min(1,(S.s+1.5)/glSL);const y0=glCurve.getPointAt(f0).y,y1=glCurve.getPointAt(f1).y;const slope=(y0-y1)/1.5;
  const vmax=AGE()<=6?13:16;const want=clamp(8+slope*26,8,vmax);S.v=lerp(S.v,want,Math.min(1,dt*1.6));S.s+=S.v*dt;S.lx=clamp(S.lx+iv.x*7.5*dt,-4.5,4.5);
  if(Math.random()<dt*14)burst(me.p.clone().add(glV(0,.2,0)),0xffffff,3,2)}
 const f=Math.min(1,S.s/glSL);const p=glCurve.getPointAt(f),tg=glCurve.getTangentAt(Math.min(.999,f));const yaw=Math.atan2(tg.x,tg.z);const rx=-Math.cos(yaw),rz=Math.sin(yaw);
 const x=p.x+rx*S.lx,z=p.z+rz*S.lx;me.p.set(x,H(x,z),z);me.yaw=yaw;me.v.set(0,0,0);me.ground=true;
 const h=hero;glPose(true);h.g.rotation.set(Math.PI*.47,yaw,-S.lx*.04);h.g.position.set(x,H(x,z)+.32,z);h.armL.rotation.x=h.armR.rotation.x=-2.9+Math.sin(t*10)*.1;
 camYaw+=angDiff(camYaw,yaw+Math.PI+.45)*Math.min(1,dt*4);camPitch=lerp(camPitch,.62,dt*2);camIdle=0;// vu d’un peu au-dessus et de côté : on voit bien qu’il glisse sur le ventre
 if(S.cd<=0&&Math.random()<dt*1.5)MSFX.swish();
 // les portes de neige
 const G=GSW.gates[S.gi];
 if(G&&S.s/glSL>=G.f){S.gi++;const okG=Math.abs(S.lx-G.lat)<2.2;G.done=true;
  if(okG){S.ok++;SAVE.stars++;updHUD();SFX.ring();burst(G.g.position.clone().add(glV(0,3,0)),G.gold?0xffd23d:0x9ff3ff,30,5);floatText(pick(['Bravo !','En plein dedans !','Wiii !']),me.p.clone().add(glV(0,2.4,0)),'#ffe14d')}
  else floatText('Raté… pas grave !',me.p.clone().add(glV(0,2.4,0)),'#fff');
  if(G.gold){const n=S.q;S.q++;GSS.asking=true;
   glAsk({kind:['sp','m','sp'][n],title:`🛷 La luge géante · porte dorée ${n+1}/3`,intro:'La luge s’arrête une seconde : réponds, puis ça repart !'},()=>{GSS.asking=false;say(n<2?'Et ça repart ! Wiiii !':'Dernière descente… attention, il y a de la neige molle tout en bas !')})}}
 if(S.s>=glSL){S.end=.01;MSFX.splouf();camShake=.5;burst(GSW.pileEnd.p.clone().add(glV(0,2,0)),0xffffff,70,8);floatText('SPLOUF !',GSW.pileEnd.p.clone().add(glV(0,4,0)),'#9ff3ff');GST.sl++;GST.best=Math.max(GST.best,S.ok);save();
  say(`SPLOUF ! Tout droit dans la neige molle ! ${S.ok>=5?'Et tu es passé dans presque toutes les portes !':S.ok>=3?`${S.ok} portes réussies, bravo !`:''}`)}
}

/* ---------- Le film d’annonce (~21 s) ---------- */
function glissIntro(){
 const v=glV,E=GSM;const BP=glG(20,-17).add(v(0,2.3,0));const CB=GSW.filmB;const CBp=glG(CB[0],CB[1]);
 const S0=glG(72,-46);const HIT=CBp.clone().add(v(2.2,0,-1.2));const SP=glG(36,-2);const OUT=glG(-20,60);
 const L=GSC;L.visible=true;let grab=false;E.g.visible=true;E.g.scale.setScalar(1.4);E.g.position.copy(S0);E.g.rotation.y=Math.atan2(HIT.x-S0.x,HIT.z-S0.z);
 const lugeAt=()=>grab?E.g.position.clone().add(v(0,.55,0)):BP.clone().add(v(1.4,-1.75,.4));
 const shout=(p,txt,c='#9ff3ff')=>floatText(txt,p.clone().add(v(0,3,0)),c);const SAT=window.__saturn;
 playFilm([
  {d:4.6,on(){say('Bip : « Regarde, chevalier ! Saturne et ses anneaux ! Et j’ai apporté une luge toute neuve pour glisser sur la glace ! »');MSFX.bipr&&MSFX.bipr()},
   upd(k,dt){const t=performance.now()/1000;bip.position.copy(BP).add(v(0,Math.abs(Math.sin(t*5))*.15,0));L.position.copy(lugeAt());L.rotation.set(0,t*.6,0);E.g.position.copy(S0)},
   cam:k=>{const dir=(SAT?SAT.getWorldPosition(v(0,0,0)).sub(BP):v(-360,330,-760)).normalize();const flat=v(dir.x,0,dir.z).normalize();const side=v(-flat.z,0,flat.x);
    return[BP.clone().addScaledVector(flat,-9+k*1.5).addScaledVector(side,2.2).add(v(0,.2,0)),BP.clone().addScaledVector(dir,9).add(v(0,-1.5,0))]},snap:true},
  {d:5,on(){MSFX.whee();say('« Wiiiiiz ! » Qui arrive en glissant sur le ventre ? C’est Glissouille, le phoque des anneaux ! Il veut tourner… il rate son virage !');setTimeout(()=>bigText('Glissouille !'),900)},
   upd(k,dt){const t=performance.now()/1000;const q=Math.min(1,k/.6);
    if(q<1){E.g.position.lerpVectors(S0,HIT,q*q*.4+q*.6);E.anim(dt,t,{slide:1,talk:1});if(Math.random()<dt*25)burst(E.g.position.clone(),0xffffff,4,2)}
    else{if(!E.hit){E.hit=1;MSFX.bonk();E.sq=1.4;camShake=.6;film.shake=.6;burst(HIT.clone().add(v(0,1.5,0)),0x9ff3ff,40,7);shout(HIT,'BONG !','#ffe14d')}E.anim(dt,t,{dizzy:1})}
    bip.position.copy(BP);L.position.copy(lugeAt())},
   cam:k=>[CBp.clone().add(v(9,3,10)),E.g.position.clone().add(v(0,1,0))],snap:true},
  {d:4.6,on(){MSFX.brr();say('Glissouille : « Brrr ! Ce bloc n’était pas là hier… Oh ! Une luge ! Avec ça, je ne raterai plus jamais mes virages ! »');setTimeout(()=>{MSFX.arf();shout(E.g.position,'Une luuuge !')},1800)},
   upd(k,dt){const t=performance.now()/1000;const to=BP.clone().add(v(2.5,-2.3,1.5));if(k>.35){const d=to.clone().sub(E.g.position);d.y=0;if(d.length()>.3)E.g.position.addScaledVector(d.normalize(),dt*5);E.g.rotation.y=Math.atan2(d.x,d.z)}
    E.g.position.y=H(E.g.position.x,E.g.position.z);E.anim(dt,t,k<.35?{dizzy:1}:{waddle:9,talk:1,happy:k>.8});bip.position.copy(BP).add(v(0,Math.abs(Math.sin(t*9))*.2,0));L.position.copy(lugeAt())},
   cam:k=>{const m=E.g.position.clone().lerp(BP,.5);return[m.clone().add(v(-6,3,7)),m.add(v(0,.5,0))]},snap:true},
  {d:4.4,on(){grab=true;MSFX.whee();say('Il saute sur la luge… « Wiiiii ! » et il rate encore son virage ! SPLOUF, la tête dans la neige ! Puis il repart vers sa grotte de glace, au nord.');setTimeout(()=>{MSFX.splouf();burst(SP.clone().add(v(0,1,0)),0xffffff,60,7);shout(SP,'SPLOUF !')},1500)},
   upd(k,dt){const t=performance.now()/1000;
    if(k<.34){const q=k/.34;E.g.position.lerpVectors(BP.clone().add(v(2.5,-2.3,1.5)),SP,q);E.g.rotation.y=Math.atan2(SP.x-E.g.position.x,SP.z-E.g.position.z)||E.g.rotation.y;E.anim(dt,t,{slide:1})}
    else if(k<.7){E.g.position.copy(SP);E.anim(dt,t,{stuck:1})}
    else{const d=OUT.clone().sub(E.g.position);d.y=0;E.g.position.addScaledVector(d.normalize(),dt*16);E.g.position.y=H(E.g.position.x,E.g.position.z);E.g.rotation.y=Math.atan2(d.x,d.z);E.anim(dt,t,{slide:1})}
    L.position.copy(lugeAt());L.rotation.set(0,E.g.rotation.y,0);bip.position.copy(BP)},
   cam:k=>[SP.clone().add(v(-8,4,-6)),E.g.position.clone().add(v(0,.8,0))],snap:true},
  {d:2.8,on(){say('Bip : « Ma luge ! » Épreuve 1 : les blocs de glace flottants, à l’ouest. Saute de bloc en bloc !')},
   upd(k,dt){const t=performance.now()/1000;bip.position.copy(BP).add(v(0,Math.abs(Math.sin(t*12))*.3,0));L.visible=false;E.g.visible=false},
   cam:k=>[BP.clone().add(v(-3,1.2,4)),BP.clone().add(v(0,.4,0))],snap:true}
 ],()=>{L.visible=false;E.hit=0;GS.s.film=true;save();GS.start();setObjective()});
}
GS.ready=()=>IS_SAT&&WS.intro&&glChain()&&!tour.on&&!boss.on&&!cine.on;
GS.intro=()=>glissIntro();

/* ---------- Placement selon l’avancée ---------- */
function glHome(){const L=GSW.lair;const p=new THREE.Vector3(L.front[0],0,L.front[1]).add(new THREE.Vector3(L.fwd.z*-4,0,L.fwd.x*4));p.y=H(p.x,p.z);return p}
function glPlace(){
 if(!IS_SAT)return;const E=GSM;E.g.scale.setScalar(1.4);E.stars.visible=false;
 if(!GS.s.film){E.g.visible=false;return}
 E.g.visible=true;const p=glHome();if(GS.s.friend)E.g.scale.setScalar(1.1);E.g.position.copy(p);E.g.rotation.y=GSW.lair.face;
}
function glLugePark(){// où attend la luge : sous la dernière congère pendant la session 2, puis près de la Comète
 if(!IS_SAT)return;const fr=GS.s.friend;const show=fr||monSession(GS)===2&&GST.gate[2];sp.g.visible=show;car.col.off=!show;
 if(me.car)return;const at=fr?[P.speeder[0],P.speeder[1]]:[GSW.DR[2][0]+3.5,GSW.DR[2][1]+1];car.p.set(at[0],H(at[0],at[1])+.6,at[1]);car.yaw=fr?-.6:Math.PI/2;car.spd=0;car.air=false;
 car.col.x=car.p.x;car.col.z=car.p.z;sp.g.position.copy(car.p);sp.g.rotation.set(0,car.yaw,0);sp.body.rotation.set(0,0,0)}
GS.start=()=>{
 if(!IS_SAT)return;const L=GSW.lair;
 GSS.asking=false;if(GSS.slide){GSS.slide=null;cut=false;glPose(false)}
 glBlocksSet();if(GSS.robo){const R=GSS.robo;R.st=GST.bq>=2||GS.s.crys[0]||GS.s.friend?'gone':'frozen';R.g.visible=R.st==='frozen';R.cube.visible=true;R.g.position.set(1.2,0,-.6);R.g.rotation.set(0,0,0)}
 GSW.towers.forEach(T=>{T.st=GST.tw[T.i]||GS.s.crys[1]||GS.s.friend?'done':'sway';T.boost=0;T.sh.position.set(0,T.H+.7,0)});
 GSW.drifts.forEach(D=>{D.asking=false;const g=GST.gate[D.i]||GS.s.friend;D.st=g?'gone':'snow';D.g.visible=!g;D.col.off=g;D.K.g.visible=false;D.m.visible=true});
 glClearFight();
 if(GS.s.friend)L.openDoor(true);else L.close();L.setSlots(monCrys(GS));
 glPlace();glLugePark();
};
GS.busy=()=>!!(GSS.asking||GSS.slide||GSW.drifts.some(D=>D.asking));

/* ---------- Session 1 : cibles, carnet, mini-carte ---------- */
GS.trials=()=>[
 {d:GS.s.crys[0],e:'🧊',t:'Les blocs flottants : saute de bloc en bloc jusqu’au cristal (les blocs dorés posent une question)',p:`${GST.bq}/3`},
 {d:GS.s.crys[1],e:'⚖️',t:'Les tours en équilibre : frappe chaque tour quand elle est bien droite (lumière verte)',p:`${GST.tw.filter(Boolean).length}/3`},
 {d:GS.s.crys[2],e:'🛷',t:'La luge géante : glisse sur le ventre à travers les portes de neige',p:''}];
GS.target=()=>{
 const tr=glTrial();
 if(tr===1){if(GST.bq>=3){const B=GSW.blocks[6];return[B.x,B.z,'Épreuve 1 : saute jusqu’au cristal, tout en haut des blocs']}
  const B=GSW.blocks[GST.bq*2+1];const onB=me.p.y>H(me.p.x,me.p.z)+.5;return[B.x,B.z,onB?`Épreuve 1 : saute sur le bloc doré (${GST.bq}/3)`:`Épreuve 1 : saute sur les blocs de glace flottants (${GST.bq}/3)`]}
 if(tr===2){const T=GSW.towers.find(x=>!GST.tw[x.i]);return T?[T.x,T.z,`Épreuve 2 : frappe la tour quand la lumière est verte (${GST.tw.filter(Boolean).length}/3)`]:null}
 if(tr===3){if(GSS.slide)return[GSW.pileEnd.p.x,GSW.pileEnd.p.z,'Glisse ! Pousse à gauche ou à droite pour passer dans les portes'];const[x,z]=SAT_SLIDE[0];return[x,z,'Épreuve 3 : monte en haut de la colline de glace, dans le cercle doré']}
 return null;
};
const glGateNext=()=>GSW.drifts.find(D=>!GST.gate[D.i])||null;
GS.target2=()=>{const D=glGateNext();if(D)return[D.x,D.z,`Session 2 : frappe la congère où dort un Glissounet (${GST.gate.filter(Boolean).length}/3)`];
 if(!me.car)return[car.p.x,car.p.z,'Monte sur la luge de Bip !'];
 return[GSW.A[0],GSW.A[1],'Fonce sur la piste de glace : Glissouille veut sa revanche !']};
GS.map=(c,tx,tz)=>{
 if(!GS.s.film)return;c.font='20px sans-serif';const tr=glTrial();
 if(tr===1){const B=GSW.blocks[Math.min(6,GST.bq*2+1)];c.fillText('🧊',tx(B.x),tz(B.z))}
 if(tr===2)for(const T of GSW.towers)if(!GST.tw[T.i])c.fillText('⚖️',tx(T.x),tz(T.z));
 if(tr===3)c.fillText('🛷',tx(SAT_SLIDE[0][0]),tz(SAT_SLIDE[0][1]));
 if(monSession(GS)===2){for(const D of GSW.drifts)if(!GST.gate[D.i])c.fillText('💤',tx(D.x),tz(D.z));if(sp.g.visible&&!me.car)c.fillText('🛷',tx(car.p.x),tz(car.p.z))}
 if(GS.s.friend&&sp.g.visible&&!me.car)c.fillText('🛷',tx(car.p.x),tz(car.p.z));
 c.fillText(GS.s.friend?'😊':'🦭',tx(GSW.LR[0]),tz(GSW.LR[1]));
};

/* ---------- Session 2 : les congères des Glissounets ---------- */
function glGateHit(D){
 if(!D||D.asking||GST.gate[D.i]||D!==glGateNext()||monSession(GS)!==2)return;D.asking=true;D.st='pop';D.t=0;SFX.hit();MSFX.splouf();
 burst(D.g.position.clone().add(glV(0,1.5,0)),0xffffff,50,7);D.m.visible=false;D.K.g.visible=true;D.K.g.position.set(0,0,0);D.K.sq=1;MSFX.arf();
 floatText('Coucou !',D.g.position.clone().add(glV(0,2.6,0)),'#9ff3ff');const k=GST.gate.filter(Boolean).length;
 say(k===0?'Un Glissounet, le bébé de Glissouille ! Il dormait dans la neige. Il te laisse passer si tu réponds à sa question.':k===1?'Encore un Glissounet tout ébouriffé ! Sa question :':'Le dernier Glissounet… il dormait sur quelque chose ! Sa question d’abord :');
 setTimeout(()=>glAsk({kind:['sp','m','sp'][k],title:`💤 La congère du Glissounet ${k+1}/3`},()=>{D.asking=false;GST.gate[D.i]=true;save();D.st='bye';D.t=0;MSFX.whee();D.col.off=true;
  floatText('Wiiii !',D.g.position.clone().add(glV(0,2.6,0)),'#9ff3ff');
  if(glGateNext())say(`Il s’en va en glissant sur le ventre. Encore ${3-GST.gate.filter(Boolean).length} congère${3-GST.gate.filter(Boolean).length>1?'s':''} !`);
  else{glLugePark();burst(car.p.clone().add(glV(0,1,0)),0xffd23d,50,6);SFX.unlock();say('La luge de Bip était cachée sous la neige ! Monte dessus et fonce sur la piste de glace : Glissouille t’attend pour une course-poursuite !')}
  setObjective()}),1800);
}
function glGatesUpd(dt,t){
 const on=IS_SAT&&monSession(GS)===2&&!fight.on;
 for(const D of GSW.drifts){const done=GST.gate[D.i];D.ring.visible=on&&!done&&D===glGateNext();if(D.ring.visible)D.ring.material.opacity=.3+Math.sin(t*4)*.15;
  if(D.st==='snow'){D.m.scale.set(1.2+Math.sin(t*2+D.i)*.03,.85+Math.sin(t*2+D.i)*.04,1);if(on&&!done&&Math.random()<dt*.3&&glNear([D.x,D.z],25))floatText('Z z z…',D.g.position.clone().add(glV(0,2.6,0)),'#fff')}
  else if(D.st==='pop'){D.t+=dt;D.K.g.rotation.y=Math.atan2(me.p.x-D.x,me.p.z-D.z);D.K.anim(dt,t,{waddle:8,talk:D.t<1.5,happy:1})}
  else if(D.st==='bye'){D.t+=dt;D.K.g.position.z+=dt*6;D.K.g.position.x+=dt*2;D.K.anim(dt,t,{slide:1});if(D.t>2.6){D.st='gone';D.g.visible=false}}}
}

/* ---------- Coups d’épée et Élan pendant les épreuves ---------- */
GS.strike=R=>{
 if(!IS_SAT||me.monHit||fight.on)return false;const tr=glTrial();
 if(tr===2){let best=null,bd=1e9;for(const T of GSW.towers){if(GST.tw[T.i])continue;const d=Math.hypot(T.x-me.p.x,T.z-me.p.z);if(d<R+2.4&&d<bd){bd=d;best=T}}if(best){me.monHit=true;gl2Hit(best);return true}}
 if(monSession(GS)===2){const D=glGateNext();if(D&&!D.asking&&Math.hypot(D.x-me.p.x,D.z-me.p.z)<R+2.6){me.monHit=true;glGateHit(D);return true}}
 return false;
};
GS.force=p=>{if(!IS_SAT||fight.on||GSS.asking)return;if(glTrial()===2){for(const T of GSW.towers)if(!GST.tw[T.i]&&Math.hypot(T.x-p.x,T.z-p.z)<7){gl2Hit(T);return}}};

/* ---------- Interactions ---------- */
if(IS_SAT){
 ITEMS.push({pos:()=>GSM.g.position,r:6,icon:'🦭',label:'Glissouille',cond:()=>!me.car&&GS.s.film&&!GS.s.friend&&!fight.on&&monSession(GS)===1.5,act:()=>{
  say(`Chut… Glissouille fait la sieste sur le ventre, devant sa grotte. Il ronfle : « Rrrr… pfiou… ». Son repaire s’ouvrira dans ${monWaitMin(GS)} minute${monWaitMin(GS)>1?'s':''}, ou à ta prochaine visite.`);MSFX.snore()}});
 ITEMS.push({pos:()=>GSM.g.position,r:6,icon:'🦭',label:'Glissouille',cond:()=>!me.car&&GS.s.friend&&!fight.on&&!tour.on&&GSM.g.visible,act:()=>{
  GSM.sq=1;GSM.talk(2);MSFX.arf();
  say(pick(['Glissouille : « Tu savais ? Les anneaux de Saturne sont faits de milliards de morceaux de glace et de roche ! »','Glissouille : « Certains glaçons des anneaux sont gros comme une maison… et d’autres petits comme un grain de poussière ! »','Glissouille : « Les anneaux sont immenses, mais tout fins : souvent une dizaine de mètres d’épaisseur ! »','Glissouille : « Regarde, je tourne ! Je tourne ! … BONG. Bon, presque. »','Glissouille : « Merci de m’avoir appris à freiner avec la neige molle ! »']))}});
 ITEMS.push({pos:()=>car.p,r:4,icon:'🛷',label:'Luge',cond:()=>!me.car&&sp.g.visible&&!fight.on,act:()=>mount(true)});
}

/* ---------- Session 2 : la course-poursuite en luge ---------- */
function glClearFight(){for(const b of GSF.balls)scene.remove(b.m);GSF.balls=[];GSF.mode='loop';GSF.t=0;GSF.pile=false;GSF.shot=0}
const glLoopP=a=>glG(GSW.A[0]+Math.sin(a)*GSW.RX,GSW.A[1]+Math.cos(a)*GSW.RZ);
const glSpd=()=>(AGE()<=6?9:AGE()<=8?10.5:12)+fight.ph*1.2;
function glCatch(){// il panique et rate son virage
 const M=GSF;M.from.copy(M.p);M.t=0;MSFX.whee();
 if(fight.ph===2){M.to.copy(glG(GSW.PILE[0]-1,GSW.PILE[1]));M.mode='toPile';say('Il panique… et fonce tout droit vers la neige molle !')}
 else{let best=null,bd=1e9;const fw=glLoopP(M.a+.3).sub(M.p).normalize();for(const B of GSW.crashB){const d=glV(B.x-M.p.x,0,B.z-M.p.z);const L=d.length();const sc=L-d.normalize().dot(fw)*12;if(sc<bd){bd=sc;best=B}}
  M.to.copy(glG(best.x,best.z)).add(glV(M.p.x-best.x,0,M.p.z-best.z).normalize().multiplyScalar(2.4));M.mode='crash';say(pick(['Il veut tourner… il rate son virage !','Oh oh… il ne sait pas freiner !']))}
}
GS.fight={
 pos:()=>GSF.p,rad:()=>1.6,
 hint:()=>fight.mode==='stun'?'Vite, fonce sur Glissouille avec ta luge : il a le tournis !':fight.mode==='q'?'Réponds pour recharger ton épée':fight.mode==='intro'?'Glissouille sort de sa grotte en glissant…':GS.fight.phases[fight.ph].hint,
 start(){GSW.lair.openDoor();GSM.g.visible=true;GSM.g.scale.setScalar(1.4);GSF.p.copy(glHome());glClearFight();GSF.mode='intro';GSF.t=0;
  let a0=0,bd=1e9;for(let k=0;k<24;k++){const a=k/24*Math.PI*2;const d=glLoopP(a).distanceTo(GSF.p);if(d<bd){bd=d;a0=a}}GSF.a=a0;GSF.from.copy(GSF.p);
  say('Glissouille : « Ma luuuge ! Rends-moi ma luge ! » Il sort de sa grotte en glissant sur le ventre. Rattrape-le avec ta luge !',true);MSFX.arf()},
 stun(on){},
 ouch(){GSM.sq=1.3;GSM.shake=1;MSFX.arf();burst(GSF.p.clone().add(glV(0,1.5,0)),0x9ff3ff,40,7);floatText(pick(['Ouille !','Pouic !','Ma moustache !']),GSF.p.clone().add(glV(0,3.6,0)),'#9ff3ff')},
 upd(dt,t){
  if(fight.mode==='win')return;const E=GSM,M=GSF;
  for(const b of M.balls){b.life-=dt;b.m.position.addScaledVector(b.v,dt);b.m.position.y=H(b.m.position.x,b.m.position.z)+.5;b.m.rotation.x+=dt*8;
   if(!b.dead&&me.car&&b.m.position.distanceTo(car.p)<2){b.dead=true;car.spd*=.3;car.yaw+=(Math.random()<.5?-1:1)*1.1;MSFX.splouf();burst(car.p.clone().add(glV(0,1,0)),0xffffff,30,5);floatText('Pouf ! De la neige !',car.p.clone().add(glV(0,2.6,0)),'#fff')}
   if(b.life<=0)b.dead=true;if(b.dead)scene.remove(b.m)}
  M.balls=M.balls.filter(b=>!b.dead);
  if(fight.mode==='intro'){M.t+=dt;const to=glLoopP(M.a);M.p.lerpVectors(M.from,to,Math.min(1,M.t/4));M.p.y=H(M.p.x,M.p.z);E.g.position.copy(M.p);E.g.rotation.y=Math.atan2(to.x-M.from.x,to.z-M.from.z);E.anim(dt,t,{slide:1,talk:M.t<1.5});
   if(Math.random()<dt*20)burst(M.p.clone(),0xffffff,3,2);if(M.t>4.2){M.mode='loop';fightPhase()}return}
  if(fight.mode==='stun'||fight.mode==='q'){E.g.position.copy(M.p);E.anim(dt,t,M.pile?{stuck:1}:{dizzy:1});
   if(Math.random()<dt*.6)floatText(M.pile?pick(['Mmmf !','Glub ?','Au secours, j’ai froid au nez !']):pick(['Brrr…','Ça tourne…','BONG…']),M.p.clone().add(glV(0,3.4,0)),'#9ff3ff');
   if(fight.mode==='stun'&&me.car&&Math.abs(car.spd)>2.5&&car.p.distanceTo(M.p)<4.4){car.spd=-5;fightHit()}return}
  if(M.mode==='back'){M.t+=dt;const to=glLoopP(M.a);M.p.lerpVectors(M.from,to,Math.min(1,M.t/1.4));M.p.y=H(M.p.x,M.p.z);E.g.position.copy(M.p);E.anim(dt,t,{waddle:9});if(M.t>1.4){M.mode='loop';M.pile=false}return}
 },
 phases:[0,1,2].map(ph=>({
  intro:['Phase 1 : la course-poursuite ! Rattrape Glissouille avec ta luge : quand tu es tout près, il rate son virage !','Phase 2 : il lance des boules de neige derrière lui ! Évite-les et rattrape-le encore.','Phase 3 : la neige molle ! Rattrape-le : il va paniquer et foncer tête la première dans le gros tas de neige.'][ph],
  hint:['Rattrape Glissouille avec ta luge','Évite les boules de neige et rattrape-le','Rattrape-le : direction la neige molle !'][ph],nope:'Avec ta luge !',
  begin(){GSF.from.copy(GSF.p);GSF.mode='back';GSF.t=0;GSF.pile=false;GSF.shot=2.5},again(){GSF.from.copy(GSF.p);GSF.mode='back';GSF.t=0;GSF.pile=false;GSF.shot=2.5},
  upd(dt,t){const M=GSF,E=GSM;
   if(M.mode==='loop'){M.a+=glSpd()*dt/20;M.p.copy(glLoopP(M.a));const nx=glLoopP(M.a+.05);E.g.position.copy(M.p);E.g.rotation.y=Math.atan2(nx.x-M.p.x,nx.z-M.p.z);E.anim(dt,t,{slide:1,talk:Math.sin(t*1.3)>.7});
    if(Math.random()<dt*16)burst(M.p.clone(),0xffffff,3,2);if(Math.random()<dt*.25)MSFX.whee();
    if(ph===1&&state==='play'){M.shot-=dt;if(M.shot<=0&&me.car&&car.p.distanceTo(M.p)<30){M.shot=AGE()<=6?2.6:1.9;const m=new THREE.Mesh(new THREE.SphereGeometry(.6,10,8),lam(0xffffff));m.position.copy(M.p).add(glV(0,.6,0));scene.add(m);
     const v=car.p.clone().sub(m.position);v.y=0;v.setLength(AGE()<=6?7:9);M.balls.push({m,v,life:4.5});MSFX.arf();floatText('Boule de neige !',M.p.clone().add(glV(0,3,0)),'#fff')}}
    if(state==='play'&&me.car&&car.p.distanceTo(M.p)<(AGE()<=6?6:5))glCatch();
    if(me.car&&car.p.distanceTo(M.p)<2.6){car.spd*=.5;const d=car.p.clone().sub(M.p);d.y=0;car.p.addScaledVector(d.normalize(),.5)}return}
   if(M.mode==='crash'||M.mode==='toPile'){M.t+=dt;const k=Math.min(1,M.t/.9);M.p.lerpVectors(M.from,M.to,k);M.p.y=H(M.p.x,M.p.z);E.g.position.copy(M.p);E.g.rotation.y=Math.atan2(M.to.x-M.from.x,M.to.z-M.from.z);E.anim(dt,t,{slide:1});
    if(k>=1){if(M.mode==='toPile'){M.pile=true;MSFX.splouf();camShake=.5;burst(M.p.clone().add(glV(0,1.5,0)),0xffffff,70,8);floatText('SPLOUF !',M.p.clone().add(glV(0,4,0)),'#9ff3ff');
       fightStun('SPLOUF ! Glissouille est planté la tête dans la neige molle, les nageoires qui gigotent ! Vite, fonce sur lui avec ta luge !')}
     else{MSFX.bonk();E.sq=1.4;camShake=.5;burst(M.p.clone().add(glV(0,1.5,0)),0x9ff3ff,46,7);floatText('BONG !',M.p.clone().add(glV(0,4,0)),'#ffe14d');
       fightStun('BONG ! Il a raté son virage et s’est cogné dans un bloc de glace ! Il a le tournis : vite, fonce sur lui avec ta luge !')}}}
  }})),
 win(done){
  glClearFight();GSM.sq=1.6;MSFX.arf();camShake=.5;const hp=GSF.p.clone().add(glV(0,2.5,0));burst(hp,0x9ff3ff,90,9);
  setTimeout(()=>{bigText('Gagné !');burst(hp,0xffd23d,60,7)},700);
  GS.s.friend=true;GS.s.date=today();SAVE.stars+=25;save();updHUD();
  say('Glissouille (tout content) : « Arf arf ! Tu m’as eu ! Pardon pour la luge… Je voulais juste ne plus rater mes virages. »',true);
  setTimeout(()=>fadeTo(()=>{if(me.car)mount(false);const A=glG(GSW.A[0]-8,GSW.A[1]-6);me.p.copy(A);me.v.set(0,0,0);me.yaw=Math.atan2(8,6);hero.g.position.copy(me.p);hero.g.rotation.set(0,me.yaw,0);
   GSF.p.copy(glG(GSW.A[0]-3,GSW.A[1]-2));GSM.g.position.copy(GSF.p);GSM.g.rotation.y=Math.atan2(me.p.x-GSF.p.x,me.p.z-GSF.p.z)},()=>glRewardFilm(done)),6000);
 }
};
GS.fightAsk=onOk=>glAsk({kind:['m','sp','m'][fight.ph],title:'⚡ Recharge ton épée : réponds juste !'},onOk);
function glRewardFilm(done){
 const v=glV,E=GSM;const CP=GSF.p.clone();E.g.visible=true;E.g.scale.setScalar(1.4);
 const bpos=()=>me.p.clone().add(v(0,2.4,1));
 playFilm([
  {d:5,on(){say('Glissouille rend la luge à Bip : « Pardon, Bip ! » Bip lui fait un câlin… et lui montre comment freiner : on pose les mains dans la neige !');MSFX.arf();setTimeout(()=>MSFX.ding&&MSFX.ding(),1500)},
   upd(k,dt){const t=performance.now()/1000;E.anim(dt,t,{happy:1,talk:k<.6,waddle:k>.5?6:0});bip.position.copy(bpos()).add(v(0,Math.abs(Math.sin(t*8))*.2,0))},
   cam:k=>{const m=CP.clone().lerp(me.p,.5);return[m.clone().add(v(-7,3.5,7)),m.add(v(0,1.4,0))]},snap:true},
  {d:5.4,on(){SFX.power();giveCostume('scintillante');say(`Glissouille secoue ses nageoires : une pluie de poussière de glace des anneaux… et ${SAVE.name?esc(SAVE.name)+' porte':'tu portes'} la combinaison scintillante !`);setTimeout(()=>{bigText('Combinaison scintillante !');SFX.win();burst(me.p.clone().add(v(0,2,0)),0xdff2ff,80,7);burst(me.p.clone().add(v(0,2,0)),0xffd23d,40,6)},1300)},
   upd(k,dt){const t=performance.now()/1000;E.anim(dt,t,{happy:1,talk:k>.4});bip.position.copy(bpos());if(Math.random()<dt*20)burst(me.p.clone().add(v((Math.random()-.5)*2,2.5+Math.random(),(Math.random()-.5)*2)),0xffffff,3,1.5);
    hero.g.rotation.y+=dt*2.2},
   cam:k=>[me.p.clone().add(v(-3.5,2.2,3.5)),me.p.clone().add(v(0,1.3,0))],snap:true},
  {d:4,on(){MSFX.whee();say('Et Bip te donne sa luge : « Garde-la ! Glisse partout sur les anneaux, et appuie sur Turbo pour foncer ! » Glissouille est ton ami !')},
   upd(k,dt){const t=performance.now()/1000;E.anim(dt,t,{slide:1});E.g.position.copy(CP.clone().add(v(Math.sin(t*1.5)*4,0,Math.cos(t*1.5)*4)));E.g.position.y=H(E.g.position.x,E.g.position.z);E.g.rotation.y=t*1.5+Math.PI/2;bip.position.copy(bpos())},
   cam:k=>[CP.clone().add(v(-8,4+k*2,6)),CP.clone().add(v(0,1,0))],snap:true}
 ],()=>{hero.g.rotation.set(0,me.yaw,0);glPlace();glLugePark();
  showFriendCard(GS,()=>showTeaser(GS.next,()=>{done();
   say('Glissouille est ton ami : il t’attend devant sa grotte de glace. Ta luge est près de la Comète : glisse partout sur les anneaux ! Et regarde ta combinaison scintillante dans ta garde-robe.')}))});
}

/* ---------- Mise à jour ---------- */
let glIdle=0,glSnoreT=0;
GS.upd=(dt,t)=>{
 if(!IS_SAT)return;const E=GSM;
 if(me.car&&!film.on){hero.g.position.y=car.p.y-.05;hero.hips.position.y=.62}// assis dans la luge (plus bas que sur le glisseur)
 if(film.on)return;
 gl1Upd(dt,t);gl2Upd(dt,t);gl3Upd(dt,t);glGatesUpd(dt,t);
 GSW.slideRing.visible=glTrial()===3&&!GSS.slide;GSW.slideRing.material.opacity=.35+Math.sin(t*4)*.15;
 GSW.gates.forEach(G=>{G.fl.scale.setScalar(1+Math.sin(t*4+G.i)*.15);G.g.visible=glTrial()===3||GS.s.friend||GST.sl>0});
 GSW.track.visible=monSession(GS)>=2;
 if(glTrial()===3&&!GSS.slide&&glFree()&&!GSS.asking&&glNear(SAT_SLIDE[0],3.2)&&!GS.s.crys[2])gl3Start();
 const fon=fight.on&&fight.m===GS;
 if(fon)return;
 const L=GSW.lair;if(!GS.s.friend)L.setSlots(monCrys(GS));L.glow.material.opacity=.18+Math.sin(t*3)*.08;
 if(GS.s.film&&!GS.s.friend){const se=monSession(GS);E.g.visible=true;E.g.scale.setScalar(1.4);
  if(se===1.5){E.anim(dt,t,{sleep:1});glSnoreT+=dt;if(glSnoreT>4&&glNear(GSW.LR,40)){glSnoreT=0;MSFX.snore();floatText('Rrrr… pfiou…',E.g.position.clone().add(glV(0,3.4,0)),'#fff')}}
  else{E.anim(dt,t,{waddle:3,talk:Math.sin(t*.7)>.8});if(Math.random()<dt*.1&&glNear(GSW.LR,40)){MSFX.arf();floatText(pick(['Ma luge !','Arf arf !','Je tourne… BONG !']),E.g.position.clone().add(glV(0,3.4,0)),'#9ff3ff')}}}
 else if(GS.s.friend){E.anim(dt,t,{happy:glNear(GSW.LR,20),waddle:glNear(GSW.LR,25)?4:0,talk:glIdle<1.2});glIdle+=dt;if(glIdle>14&&state==='play'&&glNear(GSW.LR,40)){glIdle=0;GSM.talk(1.2);MSFX.arf();floatText(pick(['Arf arf !','Wiii !','Je sais freiner !']),E.g.position.clone().add(glV(0,3.4,0)),'#9ff3ff')}}
 // session 2 : une fois les congères passées, la course commence quand on arrive en luge sur la piste
 if(GS.s.film&&!GS.s.friend&&state==='play'&&!cut&&monSession(GS)===2&&!glGateNext()&&me.car&&Math.hypot(car.p.x-GSW.A[0],car.p.z-GSW.A[1])<38)fightStart(GS);
 if(monSession(GS)===2&&GST.gate[2]&&!sp.g.visible)glLugePark();
};

/* ---------- Boss du jour : Glissouille rejoint les boss de Saturne (à tour de rôle) ---------- */
GS.daily={n:'Glissouille',e:'🦭',ball:0xffffff,
 hello:'Glissouille : « Boss du jour ! Arf arf ! Attrape-moi si tu peux ! » Frappe-le quand il a le tournis !',
 stun:['Glissouille a raté son virage : BONG ! Vite, frappe !','Il a le tournis ! Maintenant !','« Ça tourne… » Vas-y !'],win:'Glissouille glisse sur le ventre en faisant des ronds : « Bravo, chevalier ! »',
 hitT:'Frappe Glissouille, il a le tournis !',waitT:'Glissouille : attends qu’il ait le tournis',goT:'Va jouer avec Glissouille, le boss du jour',stepT:'Bats Glissouille, le boss du jour : frappe-le quand il a le tournis',
 G:null,make(){if(!this.G){const E=makeSeal();E.g.scale.setScalar(1);this.G=E}return this.G},
 upd(dt,t,phase){const E=this.G;if(!E)return;E.anim(dt,t,{dizzy:phase==='dizzy',slide:phase==='spin'||phase==='flee',talk:phase!=='dizzy'&&Math.sin(t*2)>.5});
  if(phase==='spin')E.g.rotation.y+=dt*7;else E.g.rotation.y=Math.atan2(me.p.x-tm.p.x,me.p.z-tm.p.z)}};
jeuTest({GST,GSW,GSF,get GSM(){return GSM},get glTrial(){return glTrial()},gl1Q,gl2Hit,gl3Start,glGateHit,glGateNext,glCatch,glLugePark,glFree});
