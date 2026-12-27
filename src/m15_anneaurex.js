/* ================= JOUR 15 : ANNEAUREX, LE SERPENT QUI AVALE LES PORTES (Saturne) =================
   Personnage original : un long serpent de l’espace violet, rayé d’anneaux dorés, avec une grosse tête ronde,
   de grands yeux, des joues roses et un petit anneau doré qui tourne autour de sa tête. Il nage dans le vide entre les anneaux.
   Gag : il adore passer dans les portes… et il finit toujours par se faire un nœud avec lui-même (« Oh non, encore un nœud ! »).
   Annonce : Bip a accroché des portes dorées dans le ciel pour apprendre à piloter la Comète. « Ssssss… » Anneaurex arrive en
             ondulant, GLOUP ! il avale une porte (une bosse en forme d’anneau descend dans son ventre), veut passer dans une autre,
             se fait un nœud, POP ! se dénoue… puis il avale le turbo de la Comète, qui brillait comme un bonbon (HIC !), et file
             vers sa grotte, à l’ouest.
   Session 1 (on pilote la Comète, librement, dans le ciel des anneaux) :
     🚪 les portes des anneaux : 9 portes à traverser en vol, 3 portes dorées posent une question, puis le cristal au milieu,
     🔄 le looping : passer dans la porte du looping et faire le tour du Gros Glaçon qui flotte (3 loopings, le dernier double),
        une question après chaque looping,
     📡 cache-cache au radar : Anneaurex a eu le hoquet et a recraché 3 portes, cachées dans des blocs de glace qui flottent ;
        le radar de Bip bipe plus vite quand on s’approche (une question par porte retrouvée).
   Session 2 : 3 Anneautins (ses bébés) dorment enroulés en anneaux dans le ciel : passer dedans les réveille (une question
     chacun) ; puis le combat en vol devant sa grotte : 1. passer dans son anneau sans le toucher 2. dans son anneau qui bouge
     3. dans son ressort (trois anneaux à la suite). À chaque fois, il se fait un nœud : on touche le bout de sa queue qui brille.
     Une question par phase.
   Récompense : le turbo de la Comète (et le vol libre autour des anneaux, avec Turbo).
   Vrai fait : Saturne est si légère pour sa taille qu’elle flotterait dans une baignoire géante : elle est moins dense que l’eau. */

/* ---------- Bruitages ---------- */
Object.assign(MSFX,{
 hiss:()=>{noise(.8,.12,5600);sweep('triangle',[900,1300,800],[.3,.7],.04,[3000,5000,2500])},
 gloup:()=>{tone(320,.16,'sine',.32,.4);tone(190,.3,'sine',.32,.45,.13);noise(.2,.06,500,.1)},
 twang:()=>{sweep('triangle',[260,720,240,600],[.18,.4,.65],.13,[700,1800,600,1500]);tone(1300,.2,'sine',.06,.5,.4)},
 radar:f=>{tone(f||900,.07,'sine',.13);tone((f||900)*1.5,.05,'sine',.05,1,.03)},
 zoom:()=>{sweep('sawtooth',[110,420,220],[.3,.9],.08,[400,1600,700]);noise(.9,.09,1900)},
 loop:()=>{[523,659,784,1047,784,659].forEach((f,i)=>tone(f,.16,'triangle',.1,1,i*.09))}
});

/* ---------- Les modèles : Anneaurex et ses bébés (un serpent fait de boules, qui peut suivre un chemin ou prendre une forme) ---------- */
const axV=(x,y,z)=>new THREE.Vector3(x,y,z);

/* ---------- Le monstre ---------- */
const AX=addMonster({id:'anneaurex',day:15,planet:'saturne',n:'Anneaurex',e:'🐍',where:'Saturne · le ciel des anneaux',crysC:0xd9b8ff,crysE:'🚪',
 why:'Il n’était pas méchant : Anneaurex adore passer dans les portes… alors il les avalait pour les garder ! Et le turbo de la Comète brillait comme un gros bonbon orange.',
 fact:'Saturne est si légère pour sa taille qu’elle flotterait dans une baignoire géante remplie d’eau : elle est moins dense que l’eau !',
 factMore:'Saturne est faite surtout d’hydrogène et d’hélium, des gaz très légers. Elle est 95 fois plus lourde que la Terre, mais si grosse que plus de 700 Terres tiendraient dedans.',
 reward:'le turbo de la Comète 🔥 (vole partout autour des anneaux et appuie sur Turbo pour foncer)',
 story:'Anneaurex, le serpent des anneaux, a avalé les portes d’entraînement de Bip… et le turbo de la Comète ! Pilote la Comète dans le ciel des anneaux : réussis les trois épreuves pour trouver les trois cristaux qui ouvrent sa grotte.',
 fightT:'Le combat en vol : 3 phases (passer dans son anneau, dans son anneau qui bouge, dans son ressort), puis toucher le bout de sa queue qui brille',
 wakeT:'Oh ! Anneaurex s’est dénoué tout seul. Passe encore dans son anneau !',
 nextT:['Bravo ! Anneaurex se dénoue : « Pop ! » Attention, il change de truc !','Super ! Phase suivante !'],
 againT:['Ton épée est rechargée ! Passe encore dans son anneau !','Super ! Il se dénoue… recommence !'],
 next:{id:'pixelor',e:'👾',where:'Saturne · les satellites',txt:'Une petite ombre toute carrée saute de satellite en satellite… et quand elle a peur, elle se transforme en pixels ! C’est Pixelor, le lutin des satellites !'}});
AX.s.tr=Object.assign({g:0,lp:0,hd:[false,false,false],kid:[false,false,false]},AX.s.tr||{});
const AXS={asking:false,saidT:0,radarT:0,heat:'',told:false,toldT:0,find:-1,bump:0};
const AXV={on:false,p:axV(0,0,0),yaw:0,vy:0,spd:0,turbo:0,turboCd:0,bank:0,warnT:0,free:false};
// ailleurs que sur Saturne : Bip prévient (une fois par partie) qu’Anneaurex attend sur les anneaux
AX.always=(dt,t)=>{
 if(IS_SAT||AXS.told||state!=='play'||cut||AX.s.friend||AX.s.film||!monAfter(GS)||monCur()||tour.on||boss.on)return;
 AXS.toldT+=dt;if(AXS.toldT>10&&$('modal').classList.contains('hide')){AXS.told=true;MSFX.hiss();
  say('Bip bip ! Un message radio de Saturne : « Sssss… GLOUP ! » Une longue ombre ondule entre les anneaux… Monte dans la Comète et touche Saturne !')}
};
jeuTest({AX,AXS,AXV});
//==== LIEU saturne ==== tout ce qui suit n’est chargé que sur ce monde ; au-dessus : ce qui sert partout (fiche du Bestiaire, cadeau, annonces)
const axG=(x,z,h=0)=>axV(x,H(x,z)+h,z);
const axSide=n=>axV(n.z,0,-n.x).normalize();
function axHoop(N,C,n,r){const s=axSide(n),o=[];for(let i=0;i<N;i++){const a=Math.PI/2+i/(N-1)*Math.PI*2*.92;o.push(C.clone().addScaledVector(s,Math.cos(a)*r).add(axV(0,Math.sin(a)*r,0)))}return o}
function axKnot(N,C,n,sc){const s=axSide(n),o=[];for(let i=0;i<N;i++){const q=i/(N-1)*Math.PI*2*.97;const x=Math.sin(q)+2*Math.sin(2*q),y=Math.cos(q)-2*Math.cos(2*q),z=-Math.sin(3*q);
 o.push(C.clone().addScaledVector(s,x*sc).addScaledVector(n,z*sc).add(axV(0,y*sc,0)))}return o}
function axHelix(N,C,n,r,turns,L){const s=axSide(n),o=[];for(let i=0;i<N;i++){const u=i/(N-1),a=Math.PI/2+u*Math.PI*2*turns;o.push(C.clone().addScaledVector(n,(.5-u)*L).addScaledVector(s,Math.cos(a)*r).add(axV(0,Math.sin(a)*r,0)))}return o}
function axCoil(N,G,sc){// lové par terre, la tête bien droite au-dessus
 const o=[];const top=v=>{const a=v*Math.PI*2*2.4,r=(2.3-1.1*v)*sc;return G.clone().add(axV(Math.cos(a)*r,(.5+v*1.9)*sc,Math.sin(a)*r))};
 const T=top(1),Hd=G.clone().add(axV(0,4.3*sc,.5*sc));
 for(let i=0;i<N;i++){if(i<4){o.push(Hd.clone().lerp(T,i/4));continue}o.push(top((N-1-i)/(N-5)))}return o}
function makeSnake(o={}){
 const N=o.n||40,sp=o.sp||1,R0=o.r||1,g=new THREE.Group();
 const cA=lam(o.col||0x8a5cf0,{flatShading:true}),cB=lam(o.band||0xffc84a,{flatShading:true}),dark=lam(0x17151f),white=lam(0xffffff),pink=lam(0xff8fb8),belly=lam(o.belly||0xd9c8ff);
 const segs=[],rad=[];rad[0]=R0*1.45;
 for(let i=1;i<N;i++){const u=i/(N-1);const r=R0*(1.02-.72*u)+.1*R0;rad[i]=r;const m=new THREE.Mesh(new THREE.SphereGeometry(r,10,8),i%4===2?cB:cA);g.add(m);segs[i]=m}
 const head=new THREE.Group();g.add(head);
 const sk=mesh(new THREE.SphereGeometry(R0*1.45,16,12),cA,0,0,0,head);sk.scale.set(1,.88,1.12);
 mesh(new THREE.SphereGeometry(R0*.95,12,10),belly,0,-R0*.45,R0*.55,head).scale.set(1.1,.5,1);
 for(const s of[-1,1])mesh(new THREE.SphereGeometry(R0*.32,8,6),pink,R0*.95*s,-R0*.2,R0*.9,head).scale.set(1,.6,.5);
 const mouth=mesh(new THREE.SphereGeometry(R0*.7,12,8),dark,0,-R0*.42,R0*1.28,head);mouth.scale.set(1.15,.12,.45);
 const tongue=new THREE.Group();tongue.position.set(0,-R0*.42,R0*1.45);head.add(tongue);
 for(const s of[-1,1]){const t=mesh(new THREE.BoxGeometry(R0*.1,R0*.05,R0*.7),lam(0xff4f7a),s*R0*.08,0,R0*.32,tongue);t.rotation.y=s*.25}tongue.visible=false;
 const eyes=[-1,1].map(s=>{const e=new THREE.Group();e.position.set(R0*.55*s,R0*.55,R0*.95);head.add(e);mesh(new THREE.SphereGeometry(R0*.42,12,10),white,0,0,0,e);
  const p=mesh(new THREE.SphereGeometry(R0*.22,10,8),dark,0,0,R0*.3,e);mesh(new THREE.SphereGeometry(R0*.07,6,6),glowM(0xffffff),R0*.07,R0*.08,R0*.48,e);
  const lid=mesh(new THREE.SphereGeometry(R0*.45,10,8,0,Math.PI*2,0,Math.PI/2),cA,0,0,0,e);lid.rotation.x=-Math.PI/2;lid.visible=false;return{e,p,lid}});
 // son petit anneau doré, comme Saturne
 const crown=new THREE.Mesh(new THREE.TorusGeometry(R0*1.9,R0*.12,6,28),glowM(0xffd23d,.9));crown.rotation.x=Math.PI/2-.35;crown.position.y=R0*.5;head.add(crown);
 const tip=new THREE.Mesh(new THREE.SphereGeometry(R0*.7,12,8),glowM(0xffe14d,.75));g.add(tip);tip.visible=false;
 const stars=new THREE.Group();head.add(stars);stars.position.y=R0*2.2;stars.visible=false;
 for(let i=0;i<4;i++){const st=new THREE.Mesh(starGeo,starMat);st.scale.setScalar(.35*R0);const a=i*Math.PI/2;st.position.set(Math.sin(a)*R0*1.2,0,Math.cos(a)*R0*1.2);stars.add(st)}
 const P=[];for(let i=0;i<N;i++)P.push(axV(0,0,-i*sp));
 const E={g,N,sp,R0,P,rad,segs,head,eyes,mouth,tongue,crown,tip,stars,mode:'trail',trail:P.map(p=>p.clone()),hp:P[0].clone(),tgt:null,k:4,bulge:-1,mo:0,talkT:0,sq:0};
 E.toTrail=()=>{E.trail=E.P.map(p=>p.clone());E.hp=E.P[0].clone();E.mode='trail'};
 E.shape=(arr,k)=>{E.mode='shape';E.tgt=arr;E.k=k||4};
 E.setNow=arr=>{arr.forEach((p,i)=>E.P[i].copy(p));E.toTrail()};
 E.moveHead=p=>{const h=E.trail[0];if(h.distanceToSquared(p)>.05){E.trail.unshift(p.clone());if(E.trail.length>N*5+30)E.trail.length=N*5+30}else h.copy(p)};
 E.swim=(dt,t,to,spd,wig=1)=>{if(E.mode!=='trail')E.toTrail();const h=E.hp;const d=to.clone().sub(h);const L=d.length();if(L>.05)h.addScaledVector(d,Math.min(1,spd*dt/L));
  const dir=d.lengthSq()>1e-4?d.clone().normalize():axV(0,0,1);const s=axSide(axV(dir.x,0,dir.z).lengthSq()>1e-4?axV(dir.x,0,dir.z).normalize():axV(0,0,1));
  E.moveHead(h.clone().addScaledVector(s,Math.sin(t*4.5)*.9*wig*Math.min(1,L/3)).add(axV(0,Math.sin(t*3.1)*.4*wig,0)));return L};
 E.step=dt=>{
  if(E.mode==='shape'&&E.tgt){const k=Math.min(1,dt*E.k);for(let i=0;i<N;i++)E.P[i].lerp(E.tgt[i],k);return}
  const T=E.trail;E.P[0].copy(T[0]);let j=0,acc=0;
  for(let i=1;i<N;i++){const want=i*sp;
   while(j<T.length-1){const L=T[j].distanceTo(T[j+1]);if(acc+L>=want){E.P[i].lerpVectors(T[j],T[j+1],(want-acc)/Math.max(1e-4,L));break}acc+=L;j++}
   if(j>=T.length-1){const a=T[Math.max(0,T.length-2)],b=T[T.length-1];const dd=b.clone().sub(a);if(dd.lengthSq()<1e-6)dd.set(0,0,-1);E.P[i].copy(E.P[i-1]).addScaledVector(dd.normalize(),sp)}}
 };
 E.anim=(dt,t,o={})=>{
  E.sq=Math.max(0,E.sq-dt*2.5);E.talkT=Math.max(0,E.talkT-dt);
  for(let i=1;i<N;i++){let sc=1;if(E.bulge>=0)sc+=.75*Math.exp(-((i-E.bulge)**2)/2.5);if(o.breath)sc*=1+Math.sin(t*2-i*.3)*.04;segs[i].position.copy(E.P[i]);segs[i].scale.setScalar(sc)}
  head.position.copy(E.P[0]);const d=E.P[0].clone().sub(E.P[1]);if(d.lengthSq()>1e-5){d.normalize();head.quaternion.setFromUnitVectors(axV(0,0,1),d)}
  head.scale.set(1+E.sq*.25,1-E.sq*.2,1+E.sq*.25);
  const open=o.mouth!=null?o.mouth:(o.talk||E.talkT>0)?.35+Math.abs(Math.sin(t*12))*.4:0;E.mo=lerp(E.mo,open,Math.min(1,dt*10));mouth.scale.y=.12+E.mo*1.1;
  tongue.visible=E.mo<.1&&!o.sleep&&Math.sin(t*2.3)>.75;tongue.scale.z=.6+Math.abs(Math.sin(t*20))*.5;
  for(const e of eyes){e.lid.visible=!!o.sleep;e.p.position.x=o.dizzy?Math.sin(t*9+e.e.position.x*7)*R0*.12:0;e.p.position.y=o.dizzy?Math.cos(t*9+e.e.position.x*7)*R0*.12:0}
  crown.rotation.z+=dt*(o.dizzy?9:1.5);stars.visible=!!o.dizzy;stars.rotation.y+=dt*3;
  tip.position.copy(E.P[N-1]);tip.visible=!!o.tip;if(o.tip)tip.scale.setScalar(1+Math.sin(t*8)*.25);
 };
 E.anim(0,0);return E;
}
const AXT=AX.s.tr;
const axTrial=()=>!AX.s.film||AX.s.friend?0:!AX.s.crys[0]?1:!AX.s.crys[1]?2:!AX.s.crys[2]?3:0;
// Anneaurex vient le lendemain de Glissouille (ou aussitôt après lui en mode « Rejouer la mission »)
AX.ready=()=>IS_SAT&&WS.intro&&monAfter(GS)&&!tour.on&&!boss.on&&!cine.on;
function axAsk(o,done){askQ(Object.assign({easy:false},o,{done:first=>{SAVE.stars+=first?3:1;updHUD();done&&done(first)}}))}

/* ---------- Le décor (uniquement sur les anneaux de Saturne) ---------- */
const AXW={PAD:[-14,12],LR:[-118,70],AC:[-92,70],CC:[20,-48],BIG:[70,25],ZONE:[-60,-15],
 HIDE:[[-38,-2,17],[-52,12,22],[-76,-8,19],[-45,-30,24],[-70,-36,18],[-90,-18,23],[-60,-56,20],[-30,-44,18]],PIECE:[1,4,6],
 KIDS:[[-50,58,20],[-78,24,24],[-74,98,19]],gates:[],hide:[],kids:[],big:null,lgate:null,crys:null};
const AXF={st:'swim',t:0,C:axV(0,0,0),n:axV(0,0,1),r:6,psd:null,base:axV(0,0,0),sp:axV(0,0,0)};
let AXM=null,AXFL=null,AXFLAME=null,AXTURBO=null,AXFG=null;// le serpent, la Comète qui vole, sa flamme, le turbo du film, la porte du film
const axPad=()=>axG(AXW.PAD[0],AXW.PAD[1]);
const axAC=()=>axG(AXW.AC[0],AXW.AC[1],24);
const axBigC=()=>axG(AXW.BIG[0],AXW.BIG[1],28);
const AX_LR=12;// rayon du looping
function axGateMesh(gold,r=4.5){const g=new THREE.Group();const M=gold?lam(0xffd23d,{emissive:0x8a6a00}):lam(0xbfe9ff,{emissive:0x2a6a9a});
 mesh(new THREE.TorusGeometry(r,.35,10,32),M,0,0,0,g);const gl=new THREE.Mesh(new THREE.TorusGeometry(r,.9,8,32),glowM(gold?0xffd23d:0x9ff3ff,.25));g.add(gl);
 for(let k=0;k<6;k++){const a=k/6*Math.PI*2;const st=new THREE.Mesh(starGeo,starMat);st.scale.setScalar(.5);st.position.set(Math.cos(a)*r,Math.sin(a)*r,0);g.add(st)}
 g.userData.gl=gl;return g}
if(IS_SAT){
 AXM=makeSnake();scene.add(AXM.g);AXM.g.visible=false;
 AX.lair=AXW.lair=makeLair(AXW.LR[0],AXW.LR[1],Math.PI/2,0xd9c6ff);
 // la Comète qui vole : une copie du vaisseau, en plus petit, couchée pour voler le nez devant
 AXFL=new THREE.Group();const sh=shipG.clone();sh.position.set(0,0,-2.05);sh.rotation.set(Math.PI/2,0,0);sh.scale.setScalar(.24);AXFL.add(sh);scene.add(AXFL);AXFL.visible=false;
 AXFLAME=new THREE.Group();AXFLAME.position.z=-2.5;AXFL.add(AXFLAME);
 {const f1=new THREE.Mesh(new THREE.ConeGeometry(.55,1.8,12),glowM(0xffb347,.85));f1.rotation.x=-Math.PI/2;f1.position.z=-.8;AXFLAME.add(f1);
  const f2=new THREE.Mesh(new THREE.ConeGeometry(.3,1.2,10),glowM(0xfff3b0,.95));f2.rotation.x=-Math.PI/2;f2.position.z=-.5;AXFLAME.add(f2)}
 // épreuve 1 : 9 portes sur une grande boucle (les 3 dorées posent une question)
 for(let i=0;i<9;i++){const a=-.36+i/9*Math.PI*2;const x=AXW.CC[0]+Math.sin(a)*48,z=AXW.CC[1]+Math.cos(a)*32;const y=H(x,z)+15+Math.sin(i*1.3)*5;
  const tx=Math.cos(a)*48,tz=-Math.sin(a)*32;const gold=i%3===2;const g=axGateMesh(gold);g.position.set(x,y,z);g.rotation.y=Math.atan2(tx,tz);scene.add(g);
  AXW.gates.push({g,x,y,z,gold,i,c:g.position})}
 {const C=axG(AXW.CC[0],AXW.CC[1],18);const g=new THREE.Group();g.position.copy(C);scene.add(g);
  const c=new THREE.Mesh(new THREE.OctahedronGeometry(1,0),new THREE.MeshLambertMaterial({color:0xd9b8ff,emissive:0x7a4ad0,flatShading:true}));c.scale.y=1.4;g.add(c);
  g.add(new THREE.Mesh(new THREE.SphereGeometry(2,12,8),glowM(0xd9b8ff,.25)));g.visible=false;AXW.crys={g,c,p:C}}
 // épreuve 2 : le Gros Glaçon qui flotte, et la porte du looping
 {const C=axBigC();const m=mesh(new THREE.DodecahedronGeometry(6,1),new THREE.MeshLambertMaterial({color:0xe3f6ff,emissive:0x2a5a78,emissiveIntensity:.4,flatShading:true}),C.x,C.y,C.z,scene);m.scale.set(1,.85,1.1);
  const c=new THREE.Mesh(new THREE.OctahedronGeometry(1,0),new THREE.MeshLambertMaterial({color:0xd9b8ff,emissive:0x7a4ad0,flatShading:true}));c.scale.y=1.4;c.position.copy(C).add(axV(0,6.4,0));c.visible=false;scene.add(c);
  const lg=axGateMesh(true,5);scene.add(lg);lg.visible=false;
  const c2=document.createElement('canvas');c2.width=256;c2.height=64;const x=c2.getContext('2d');x.fillStyle='#1d2350';x.fillRect(0,0,256,64);x.fillStyle='#ffd23d';x.font='700 38px Fredoka,sans-serif';x.textAlign='center';x.fillText('LOOPING',128,46);
  const lab=new THREE.Mesh(new THREE.PlaneGeometry(4.4,1.1),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c2),side:THREE.DoubleSide}));lab.position.y=6.2;lg.add(lab);
  AXW.big={m,C,c};AXW.lgate=lg;
  AXW.stars=[0,1,2].map(()=>{const s=new THREE.Mesh(starGeo,starMat);s.scale.setScalar(1.3);scene.add(s);s.visible=false;return s})}
 // épreuve 3 : les blocs de glace qui flottent (3 cachent une porte recrachée)
 AXW.hide=AXW.HIDE.map(([x,z,h],i)=>{const g=new THREE.Group();g.position.copy(axG(x,z,h));scene.add(g);
  const m=mesh(new THREE.DodecahedronGeometry(2.6+(i%3)*.5,0),new THREE.MeshLambertMaterial({color:0xdff3ff,emissive:0x2a5a78,emissiveIntensity:.35,flatShading:true}),0,0,0,g);m.rotation.set(i,i*2,0);
  const has=AXW.PIECE.indexOf(i);let pc=null;if(has>=0){pc=axGateMesh(true,1.3);pc.visible=false;g.add(pc)}
  return{g,m,pc,has,i,x,z,y:g.position.y,st:'hid',t:0,said:false}});
 // session 2 : les Anneautins endormis, enroulés en anneau dans le ciel
 AXW.kids=AXW.KIDS.map(([x,z,h],i)=>{const C=axG(x,z,h);const K=makeSnake({n:22,r:.55,sp:1,col:[0x5fd3a8,0xff8fb8,0x6fb6ff][i],band:0xffe58a});scene.add(K.g);
  const n=axV(Math.sin(i*2.1),0,Math.cos(i*2.1));K.setNow(axHoop(22,C,n,3.4));K.shape(axHoop(22,C,n,3.4),3);K.anim(0,0,{sleep:1});
  const ring=new THREE.Mesh(new THREE.TorusGeometry(3.4,.9,8,28),glowM(0x9ff3ff,.18));ring.position.copy(C);ring.rotation.y=Math.atan2(n.x,n.z);scene.add(ring);
  return{K,C,n,ring,i,st:'sleep',t:0,to:null}});
 // la porte que le serpent avale dans le film, et le turbo de la Comète (une grosse boule orange qui brille)
 AXFG=axGateMesh(true,3.5);scene.add(AXFG);AXFG.visible=false;
 AXTURBO=new THREE.Group();{const b=new THREE.Mesh(new THREE.SphereGeometry(.9,14,10),glowM(0xff9a3d));AXTURBO.add(b);AXTURBO.add(new THREE.Mesh(new THREE.SphereGeometry(1.6,12,8),glowM(0xffd23d,.3)))}scene.add(AXTURBO);AXTURBO.visible=false;
}

/* ---------- Piloter la Comète ---------- */
function axFlyPose(){if(!AXFL)return;AXFL.up.set(0,1,0);AXFL.position.copy(AXV.p);AXFL.rotation.set(clamp(-AXV.vy*.05,-.6,.6),AXV.yaw,AXV.bank,'YXZ')}
function axHud(on){document.body.classList.toggle('car',on);$('jumpI').textContent=on?'🔥':'⤒';$('jumpL').textContent=on?'Turbo':'Sauter'}
function axTakeoff(free){
 if(AXV.on||!IS_SAT)return;AXV.free=!!free;cut=true;SFX.ignite&&SFX.ignite(true);
 fadeTo(()=>{AXV.on=true;cut=false;shipG.visible=false;hero.g.visible=false;AXFL.visible=true;axHud(true);
  AXV.p.copy(shipG.position).add(axV(0,12,0));const T=axAim()||axG(AXW.CC[0],AXW.CC[1],16);AXV.yaw=Math.atan2(T.x-AXV.p.x,T.z-AXV.p.z);AXV.vy=3;AXV.spd=7;AXV.bank=0;AXV.turbo=0;
  me.p.copy(AXV.p);me.v.set(0,0,0);me.yaw=AXV.yaw;camYaw=AXV.yaw+Math.PI;camPitch=.24;axFlyPose();updCam(0,true);setObjective()},
 ()=>{MSFX.zoom();bigText('Décollage !');
  say(free?'La Comète décolle ! Vole partout autour des anneaux. Le bouton Turbo fait foncer, le bouton Atterrir te ramène au sol.':
   `La Comète décolle ! ${isTouch?'Pousse ton doigt à gauche ou à droite pour tourner, en haut pour monter, en bas pour descendre.':'Les flèches gauche et droite tournent, haut pour monter, bas pour descendre.'} Suis le rayon de lumière !`)});
}
function axLandNow(){
 AXV.on=false;if(AXFL)AXFL.visible=false;shipG.visible=true;hero.g.visible=true;axHud(false);
 const p=axPad();me.p.set(p.x+2.5,0,p.z+2.5);me.p.y=H(me.p.x,me.p.z);me.v.set(0,0,0);me.yaw=Math.atan2(P.ship[0]-me.p.x,P.ship[1]-me.p.z)+Math.PI;camYaw=me.yaw+Math.PI;camPitch=.32;hero.g.position.copy(me.p);hero.g.rotation.set(0,me.yaw,0);
}
function axLand(then){if(!AXV.on)return;cut=true;fadeTo(()=>{cut=false;axLandNow();updCam(0,true);setObjective()},()=>{SFX.land&&SFX.land();then&&then()})}
function axTurbo(){
 if(!AXV.on||state!=='play'||film.on)return;
 if(!AX.s.friend){if(performance.now()>AXS.saidT){AXS.saidT=performance.now()+6000;MSFX.hic();say('Pfft… pas de turbo ! Anneaurex l’a avalé. Il faudra le récupérer dans sa grotte !')}return}
 if(AXV.turboCd>0)return;AXV.turbo=1.6;AXV.turboCd=2.8;SFX.turbo();MSFX.zoom();bigText('Turbo !');
}
$('bJump').addEventListener('pointerdown',()=>{if(AXV.on)axTurbo()});
addEventListener('keydown',e=>{if(AXV.on&&e.code==='Space')axTurbo()});
// le point que la Comète vise un peu toute seule (aide au pilotage, plus forte pour les petits)
function axAim(){
 if(fight.on&&fight.m===AX){if(fight.mode==='stun')return AXM.P[AXM.N-1];if(fight.mode==='act'&&AXF.st==='form')return AXF.C;return null}
 const tr=axTrial();
 if(tr===1)return AXT.g<9?AXW.gates[AXT.g].c:AXW.crys.p;
 if(tr===2)return AXW.lgate.visible?AXW.lgate.position:null;
 if(tr===3)return AXS.find>=0?AXW.hide[AXS.find].g.position:null;
 if(monSession(AX)===2){const K=AXW.kids.find(k=>!AXT.kid[k.i]);return K?K.C:axAC()}
 return null;
}
function axFlyUpd(dt,t){
 const V=AXV,iv=inputVec(),kid=AGE()<=6;me.inv=2;
 V.turboCd-=dt;V.turbo=Math.max(0,V.turbo-dt);AXS.bump=Math.max(0,AXS.bump-dt);
 let turn=-iv.x*(kid?1.5:1.8),climb=iv.y*(kid?7:8.5);
 const A=axAim();
 if(A){const want=Math.atan2(A.x-V.p.x,A.z-V.p.z),d=angDiff(V.yaw,want),far=Math.hypot(A.x-V.p.x,A.z-V.p.z);
  if(Math.abs(d)<1.3&&far<38){turn+=clamp(d*2.4,-1.5,1.5)*(kid?1:.7);if(Math.abs(iv.y)<.35)climb+=clamp((A.y-V.p.y)*1.5,-7,7)*(kid?1:.75)}}
 const R=Math.hypot(V.p.x,V.p.z);
 if(R>140){const want=Math.atan2(-V.p.x,-V.p.z);turn+=clamp(angDiff(V.yaw,want)*2,-2,2);if(t>V.warnT){V.warnT=t+9;say('Demi-tour ! Plus loin, c’est le grand vide de l’espace. Reste près des anneaux.')}}
 V.yaw+=turn*dt;V.bank=lerp(V.bank,clamp(-turn*.35,-.6,.6),Math.min(1,dt*4));V.vy=lerp(V.vy,climb,Math.min(1,dt*3));
 const sT=(kid?11:13)*(V.turbo>0?2:1)*(AXS.bump>0?.45:1);V.spd=lerp(V.spd,sT,Math.min(1,dt*(V.turbo>0?3:1.5)));
 V.p.x+=Math.sin(V.yaw)*V.spd*dt;V.p.z+=Math.cos(V.yaw)*V.spd*dt;V.p.y+=V.vy*dt;
 const gy=H(V.p.x,V.p.z);if(V.p.y<gy+6){V.p.y=gy+6;V.vy=Math.max(0,V.vy)}if(V.p.y>gy+60){V.p.y=gy+60;V.vy=Math.min(0,V.vy)}
 axFlyPose();me.p.copy(V.p);me.yaw=V.yaw;me.v.set(0,0,0);me.ground=false;
 camYaw+=angDiff(camYaw,V.yaw+Math.PI)*Math.min(1,dt*3.5);camPitch=lerp(camPitch,clamp(.24-V.vy*.02,.06,.6),Math.min(1,dt*2));camIdle=0;
 AXFLAME.scale.setScalar((V.turbo>0?1.9:1)*(1+Math.sin(t*30)*.12));
 if(Math.random()<dt*(V.turbo>0?40:10)){const b=AXFL.localToWorld(axV(0,0,-3.6));burst(b,V.turbo>0?0xffd23d:0x9ff3ff,V.turbo>0?5:2,2)}
}

/* ---------- Épreuve 1 : les portes des anneaux ---------- */
function axGatePass(G){
 const gi=G.i;AXT.g=gi+1;save();SFX.ring();burst(G.c.clone(),G.gold?0xffd23d:0x9ff3ff,40,7);SAVE.stars++;updHUD();
 floatText(pick(['Bravo !','En plein dedans !','Wiii !','Super pilote !']),AXV.p.clone().add(axV(0,2.5,0)),'#ffe14d');G.g.visible=false;
 if(G.gold){const n=(gi+1)/3-1;AXS.asking=true;
  axAsk({kind:['m','sp','m'][n],title:`🚪 Les portes des anneaux · porte dorée ${n+1}/3`,intro:'La Comète fait du surplace : réponds, puis ça repart !'},()=>{AXS.asking=false;
   say(AXT.g>=9?'La dernière porte ! Regarde : un cristal est apparu au milieu de la boucle. Fonce dessus !':pick(['Et ça repart ! Suis le rayon jusqu’à la porte suivante.','Bravo ! Porte suivante !']));setObjective()})}
 else if(AXT.g===1)say('Première porte ! Les portes dorées posent une question. Continue !');
 setObjective();
}
function ax1Upd(dt,t){
 const on=axTrial()===1;
 for(const G of AXW.gates){G.g.visible=on&&G.i>=AXT.g||AX.s.friend;G.g.rotation.z+=dt*(G.i===AXT.g?1.5:.3);G.g.userData.gl.material.opacity=on&&G.i===AXT.g?.3+Math.sin(t*6)*.2:.15}
 const C=AXW.crys;C.g.visible=on&&AXT.g>=9;C.c.rotation.y+=dt*2;
 if(!on||!AXV.on||AXS.asking||state!=='play')return;
 if(AXT.g<9){const G=AXW.gates[AXT.g];if(AXV.p.distanceTo(G.c)<5.6)axGatePass(G)}
 else if(AXV.p.distanceTo(C.p)<4.5){say('Le cristal des portes ! Bravo, pilote !');monGiveCrystal(AX,0,C.p.clone(),'Épreuve 2 : le looping ! Vole jusqu’au Gros Glaçon qui flotte, à l’est, et passe dans la porte du looping.')}
}
// en vol libre (ami) : les portes restent pour jouer, une étoile par porte
function axFreeGates(){if(!AX.s.friend||!AXV.on)return;for(const G of AXW.gates){if(AXV.p.distanceTo(G.c)<5.6&&performance.now()>(G.cd||0)){G.cd=performance.now()+4000;SFX.ring();burst(G.c.clone(),0xffd23d,24,5);SAVE.stars++;updHUD()}}}

/* ---------- Épreuve 2 : le looping autour du Gros Glaçon ---------- */
const axLoopDir=k=>{const a=-.6+k*2.1;return axV(Math.sin(a),0,Math.cos(a))};
function axLGatePos(){const B=AXW.big,d=axLoopDir(AX.s.friend?0:AXT.lp);return{p:B.C.clone().add(axV(0,-AX_LR,0)).addScaledVector(d,-11),d}}
function axLoop(){
 const B=AXW.big,d=axLoopDir(AX.s.friend?0:AXT.lp),C=B.C,R=AX_LR,turns=!AX.s.friend&&AXT.lp===2?2:1;AXS.asking=true;
 const side=axSide(d);const pos=th=>C.clone().addScaledVector(d,R*Math.sin(th)).add(axV(0,-R*Math.cos(th),0));
 AXW.stars.forEach((s,i)=>{s.visible=true;s.position.copy(pos((i+1)*Math.PI/2))});MSFX.loop();
 say(turns>1?'Le double looping ! Accroche-toi… Wiiiiii !':'Looping ! Wiiiiii !');
 playFilm([{d:3.4*turns,on(){bigText(turns>1?'Double looping !':'Looping !')},
  upd(k){const th=k*Math.PI*2*turns;const p=pos(th);AXV.p.copy(p);AXFL.position.copy(p);
   const tg=d.clone().multiplyScalar(Math.cos(th)).add(axV(0,Math.sin(th),0));AXFL.up.copy(C.clone().sub(p).normalize());AXFL.lookAt(p.clone().add(tg));
   for(const s of AXW.stars)if(s.visible&&s.position.distanceTo(p)<2.5){s.visible=false;SFX.star();burst(s.position.clone(),0xffd23d,20,4);SAVE.stars++;updHUD()}
   if(Math.random()<.5)burst(AXFL.localToWorld(axV(0,0,-3.4)),0x9ff3ff,2,2)},
  cam:k=>[C.clone().addScaledVector(side,36).add(axV(0,5,0)),C.clone()],snap:true}],
 ()=>{AXW.stars.forEach(s=>s.visible=false);AXV.p.copy(pos(0)).addScaledVector(d,3);AXV.yaw=Math.atan2(d.x,d.z);AXV.vy=0;AXV.spd=9;AXFL.up.set(0,1,0);axFlyPose();updCam(0,true);
  if(AX.s.friend){AXS.asking=false;say('Bravo, pilote !');return}
  const n=AXT.lp;
  axAsk({kind:['sp','m','sp'][n],title:`🔄 Le looping · looping ${n+1}/3`,intro:'Tu as la tête qui tourne ? Réponds, et on continue !'},()=>{AXS.asking=false;AXT.lp=n+1;save();
   if(AXT.lp>=3){B.c.visible=true;MSFX.crack&&MSFX.crack();SFX.crack();burst(B.C.clone().add(axV(0,6,0)),0x9ff3ff,60,8);
    say('Crac ! Le Gros Glaçon se fend… il cachait un cristal !');setTimeout(()=>{B.c.visible=false;monGiveCrystal(AX,1,B.C.clone().add(axV(0,6.4,0)),'Épreuve 3 : cache-cache au radar ! Anneaurex a eu le hoquet et a recraché trois portes. Elles sont cachées dans les blocs de glace qui flottent, à l’ouest. Écoute le radar de Bip !')},1400)}
   else say(`Bravo ! La porte du looping a bougé : fais le tour du Gros Glaçon pour la trouver. Encore ${3-AXT.lp} looping${3-AXT.lp>1?'s':''} !`);setObjective()})});
}
function ax2Upd(dt,t){
 const on=axTrial()===2;const lg=AXW.lgate;lg.visible=on||AX.s.friend;
 if(lg.visible){const L=axLGatePos();lg.position.copy(L.p);lg.rotation.y=Math.atan2(L.d.x,L.d.z);lg.children[0].rotation.z+=dt;lg.userData.gl.material.opacity=.25+Math.sin(t*5)*.15}
 AXW.big.m.rotation.y+=dt*.05;
 if(!lg.visible||!AXV.on||AXS.asking||state!=='play'||film.on)return;
 if(AXV.p.distanceTo(lg.position)<5.8){const L=axLGatePos();if(Math.cos(angDiff(AXV.yaw,Math.atan2(L.d.x,L.d.z)))>-.2)axLoop();
  else if(performance.now()>AXS.saidT){AXS.saidT=performance.now()+5000;say('Oups, à l’envers ! Fais demi-tour : on entre par le côté où brillent les étoiles, en allant vers le Gros Glaçon.')}}
}

/* ---------- Épreuve 3 : cache-cache au radar ---------- */
function axHeat(){let best=null,bd=1e9;for(const B of AXW.hide)if(B.has>=0&&!AXT.hd[B.has]){const d=AXV.on?AXV.p.distanceTo(B.g.position):Math.hypot(me.p.x-B.x,me.p.z-B.z);if(d<bd){bd=d;best=B}}return{B:best,d:bd}}
function axFound(B){
 AXS.asking=true;AXS.find=-1;B.st='pop';B.t=0;B.pc.visible=true;MSFX.hic();SFX.crack();burst(B.g.position.clone(),0xffd23d,50,7);floatText('HIC ! Coucou !',B.g.position.clone().add(axV(0,4,0)),'#ffd23d');
 const n=AXT.hd.filter(Boolean).length;
 say(n===0?'Trouvée ! Une porte recrachée par Anneaurex, toute collante… Pour la décoller du glaçon, réponds à la question !':n===1?'Encore une porte ! Elle sent la réglisse… Ta question :':'La dernière porte ! Une dernière question :');
 setTimeout(()=>axAsk({kind:['m','sp','m'][n],title:`📡 Cache-cache au radar · porte ${n+1}/3`},()=>{AXS.asking=false;AXT.hd[B.has]=true;save();B.st='fly';B.t=0;SFX.unlock();
  const k=AXT.hd.filter(Boolean).length;
  if(k>=3){say('Les trois portes sont retrouvées… et regarde : un cristal était collé dans la dernière !');setTimeout(()=>monGiveCrystal(AX,2,B.g.position.clone().add(axV(0,2,0)),''),1300)}
  else say(`La porte s’envole et retourne à sa place ! Encore ${3-k} porte${3-k>1?'s':''} à trouver. Écoute le radar : plus il bipe vite, plus c’est chaud !`);setObjective()}),1500);
}
function axBlockBump(){if(!AXV.on)return;const B=AXW.big;for(const X of[...AXW.hide.map(h=>({p:h.g.position,r:3.6})),{p:B.C,r:6.5}]){const d=AXV.p.clone().sub(X.p);if(d.length()<X.r){AXV.p.copy(X.p).addScaledVector(d.lengthSq()>1e-4?d.normalize():axV(1,0,0),X.r);AXV.spd*=.5;if(AXS.bump<=0){AXS.bump=.8;SFX.boing();floatText('Boing !',AXV.p.clone().add(axV(0,2.5,0)),'#fff')}}}}
function ax3Upd(dt,t){
 const on=axTrial()===3;
 for(const B of AXW.hide){B.m.rotation.y+=dt*.2;const bob=Math.sin(t*1.1+B.i)*.4;
  if(B.st==='hid'){B.g.position.y=B.y+bob;const near=on&&B.has>=0&&!AXT.hd[B.has]&&AXV.on&&AXV.p.distanceTo(B.g.position)<22;B.m.rotation.z=near?Math.sin(t*14)*.12:0}
  else if(B.st==='pop'){B.t+=dt;B.pc.position.y=Math.min(3.4,B.t*3);B.pc.rotation.y+=dt*3}
  else if(B.st==='fly'){B.t+=dt;B.pc.position.y=3.4+B.t*14;B.pc.rotation.y+=dt*6;if(B.t>2){B.st='done';B.pc.visible=false}}}
 if(!on){AXS.heat='';return}
 const{B,d}=axHeat();if(!B)return;
 AXS.heat=d<12?'Brûlant !':d<25?'Chaud':d<45?'Tiède':'Froid';
 if(AXV.on&&state==='play'&&!AXS.asking){AXS.radarT-=dt;if(AXS.radarT<=0){AXS.radarT=clamp(d/40,.14,1.3);MSFX.radar(d<12?1500:d<25?1200:d<45?950:750)}
  for(const X of AXW.hide){if(X.st!=='hid')continue;const dx=AXV.p.distanceTo(X.g.position);
   if(X===B&&dx<10){AXV.spd=Math.min(AXV.spd,3);axFound(X);return}
   if(X.has<0&&dx<7&&!X.said){X.said=true;floatText('Rien ici… froid !',X.g.position.clone().add(axV(0,3.5,0)),'#9ff3ff');SFX.no()}}
  AXS.find=d<14?AXW.hide.indexOf(B):-1;
  if(Math.random()<dt*.5&&d<25)floatText('HIC !',B.g.position.clone().add(axV(0,3.5,0)),'#ffd23d')}
}

/* ---------- Le film d’annonce (~21 s) ---------- */
function axIntro(){
 const v=axV,E=AXM;const BP=axG(10,9,2.3);const FG=axG(-6,-34,16);const S0=axG(-90,-40,32);const KN=axG(-14,-22,15);const SHIP=shipG.position.clone();const TB=SHIP.clone().add(v(5.5,2.2,4));const OUT=axG(-118,70,10);
 AXFG.visible=true;AXFG.position.copy(FG);AXFG.rotation.set(0,.4,0);AXFG.scale.setScalar(1);AXTURBO.visible=true;AXTURBO.position.copy(TB);
 E.g.visible=true;E.setNow(Array.from({length:E.N},(_,i)=>S0.clone().add(v(-i,0,0))));E.bulge=-1;
 const shout=(p,txt,c='#d9b8ff')=>floatText(txt,p.clone().add(v(0,3,0)),c);let gulp=0,turbo=0;
 for(const G of AXW.gates.slice(0,3))G.g.visible=true;
 playFilm([
  {d:4.6,on(){say('Bip : « Regarde, chevalier ! J’ai accroché des portes dorées dans le ciel des anneaux. Aujourd’hui, tu vas apprendre à piloter la Comète ! »');MSFX.bipr&&MSFX.bipr()},
   upd(k,dt){const t=performance.now()/1000;bip.position.copy(BP).add(v(0,Math.abs(Math.sin(t*5))*.15,0));AXTURBO.scale.setScalar(1+Math.sin(t*6)*.1)},
   cam:k=>[BP.clone().add(v(-4,1.2+k*2,7)),FG.clone().lerp(BP,.35).add(v(0,4,0))],snap:true},
  {d:5,on(){MSFX.hiss();say('« Sssssss… » Qui ondule entre les anneaux ? C’est Anneaurex, le serpent des anneaux ! Il adore les portes… GLOUP ! Il en avale une !');setTimeout(()=>bigText('Anneaurex !'),700)},
   upd(k,dt){const t=performance.now()/1000;const to=FG.clone().add(v(0,0,0));const L=E.swim(dt,t,to,gulp?3:34,1.2);E.step(dt);
    const near=L<9;E.anim(dt,t,{mouth:near&&!gulp?1:0});
    if(L<4&&!gulp){gulp=1;MSFX.gloup();E.sq=1;shout(FG,'GLOUP !','#ffd23d');}
    if(gulp){AXFG.scale.setScalar(Math.max(.01,AXFG.scale.x-dt*3));AXFG.position.lerp(E.P[0],Math.min(1,dt*8));if(AXFG.scale.x<.05)AXFG.visible=false;E.bulge=Math.min(E.N,(E.bulge<0?0:E.bulge)+dt*16)}},
   cam:k=>[FG.clone().add(v(10,3,14)),FG.clone().lerp(E.P[0],.5)],snap:true},
  {d:4.8,on(){say('Miam ! Il veut passer dans une autre porte… il tourne, il tourne… et oh non ! Il s’est fait un nœud avec lui-même !');setTimeout(()=>{MSFX.twang();shout(KN,'Encore un nœud !')},1600);setTimeout(()=>{MSFX.pop();shout(KN,'POP !','#ffe14d')},4000)},
   upd(k,dt){const t=performance.now()/1000;E.bulge=-1;
    if(k<.25){E.swim(dt,t,KN,10)}else if(k<.82){if(E.mode!=='shape')E.shape(axKnot(E.N,KN,v(0,0,1),1.7),3)}else if(E.mode==='shape')E.toTrail();
    if(k>=.82)E.swim(dt,t,KN.clone().add(v(14,4,16)),10);E.step(dt);E.anim(dt,t,{dizzy:k>.35&&k<.82,talk:k>.4&&k<.8})},
   cam:k=>[KN.clone().add(v(-2,4,15)),KN.clone()],snap:true},
  {d:4.4,on(){MSFX.hiss();say('Puis il voit le turbo de la Comète, qui brille comme un gros bonbon orange… GLOUP ! HIC ! Et il file vers sa grotte, à l’ouest !')},
   upd(k,dt){const t=performance.now()/1000;
    if(k<.45){const L=E.swim(dt,t,TB,22);if(L<3&&!turbo){turbo=1;MSFX.gloup();E.sq=1.2;shout(TB,'GLOUP !','#ff9a3d');setTimeout(()=>{MSFX.hic();shout(E.P[0],'HIC !','#ffd23d')},700)}}
    else E.swim(dt,t,OUT,26);
    if(turbo){AXTURBO.position.lerp(E.P[0],Math.min(1,dt*10));AXTURBO.scale.setScalar(Math.max(.01,AXTURBO.scale.x-dt*3));if(AXTURBO.scale.x<.05)AXTURBO.visible=false;E.bulge=Math.min(E.N,(E.bulge<0?0:E.bulge)+dt*14)}
    E.step(dt);E.anim(dt,t,{mouth:!turbo&&k<.4?1:0})},
   cam:k=>[SHIP.clone().add(v(16,9,18)),SHIP.clone().add(v(0,5,0)).lerp(E.P[0],.4)],snap:true},
  {d:2.8,on(){say('Bip : « Le turbo de la Comète ! » Épreuve 1 : les portes des anneaux. Va dans le cercle doré, à côté de la Comète, pour décoller !')},
   upd(k,dt){const t=performance.now()/1000;bip.position.copy(BP).add(v(0,Math.abs(Math.sin(t*12))*.3,0));E.g.visible=false},
   cam:k=>[BP.clone().add(v(-3,1.2,4)),BP.clone().add(v(0,.4,0))],snap:true}
 ],()=>{AXFG.visible=false;AXTURBO.visible=false;E.bulge=-1;AX.s.film=true;save();AX.start();setObjective()});
}
AX.intro=()=>axIntro();

/* ---------- Placement selon l’avancée ---------- */
function axHome(){const L=AXW.lair;return axG(L.front[0]+3,L.front[1]+5)}
function axPlace(){
 if(!IS_SAT)return;const E=AXM;E.g.visible=!!AX.s.film;E.bulge=-1;E.stars.visible=false;if(!AX.s.film)return;
 E.setNow(axCoil(E.N,axHome(),AX.s.friend?.85:1));E.shape(axCoil(E.N,axHome(),AX.s.friend?.85:1),3);
}
AX.start=()=>{
 if(!IS_SAT)return;AXS.asking=false;AXS.find=-1;if(AXV.on)axLandNow();
 for(const B of AXW.hide){const done=B.has>=0&&(AXT.hd[B.has]||AX.s.crys[2]||AX.s.friend);B.st=done?'done':'hid';if(B.pc){B.pc.visible=false;B.pc.position.set(0,0,0)}B.said=false}
 AXW.kids.forEach(K=>{const g=AXT.kid[K.i]||AX.s.friend;K.st=g?'gone':'sleep';K.K.g.visible=!g;K.ring.visible=false;if(!g){K.K.setNow(axHoop(22,K.C,K.n,3.4));K.K.shape(axHoop(22,K.C,K.n,3.4),3)}});
 AXW.big.c.visible=false;AXW.stars.forEach(s=>s.visible=false);
 if(AX.s.friend)AX.lair.openDoor(true);else AX.lair.close();AX.lair.setSlots(monCrys(AX));
 axPlace();
};
AX.busy=()=>!!AXS.asking;// voler n'est pas « occupé » : sinon plus aucune question pendant tout le vol

/* ---------- Session 1 : cibles, carnet, mini-carte ---------- */
AX.trials=()=>[
 {d:AX.s.crys[0],e:'🚪',t:'Les portes des anneaux : pilote la Comète à travers les 9 portes (les dorées posent une question)',p:`${Math.min(9,AXT.g)}/9`},
 {d:AX.s.crys[1],e:'🔄',t:'Le looping : passe dans la porte du looping et fais le tour du Gros Glaçon',p:`${AXT.lp}/3`},
 {d:AX.s.crys[2],e:'📡',t:'Cache-cache au radar : retrouve les 3 portes cachées dans les blocs de glace',p:`${AXT.hd.filter(Boolean).length}/3`}];
const axPadT=txt=>{const p=axPad();return[p.x,p.z,txt]};
AX.target=()=>{
 const tr=axTrial();if(!tr)return null;
 if(!AXV.on)return axPadT(`Épreuve ${tr} : va dans le cercle doré à côté de la Comète pour décoller !`);
 if(tr===1){if(AXT.g<9){const G=AXW.gates[AXT.g];return[G.x,G.z,`Épreuve 1 : passe dans les portes (${AXT.g}/9) — les dorées posent une question`]}const C=AXW.crys.p;return[C.x,C.z,'Épreuve 1 : fonce sur le cristal, au milieu des portes']}
 if(tr===2){const p=AXW.lgate.position;return[p.x,p.z,`Épreuve 2 : passe dans la porte du looping, sous le Gros Glaçon (${AXT.lp}/3)`]}
 return[AXW.ZONE[0],AXW.ZONE[1],`Épreuve 3 · radar : ${AXS.heat||'…'} Cherche les portes cachées dans les blocs de glace (${AXT.hd.filter(Boolean).length}/3)`];
};
AX.target2=()=>{const K=AXW.kids.find(k=>!AXT.kid[k.i]);
 if(!AXV.on)return axPadT('Session 2 : va dans le cercle doré pour décoller avec la Comète !');
 if(K)return[K.C.x,K.C.z,`Session 2 : passe dans l’anneau d’un Anneautin endormi pour le réveiller (${AXT.kid.filter(Boolean).length}/3)`];
 return[AXW.AC[0],AXW.AC[1],'Vole jusqu’à la grotte d’Anneaurex, à l’ouest : il t’attend dans le ciel !']};
AX.map=(c,tx,tz)=>{
 if(!AX.s.film)return;c.font='20px sans-serif';const tr=axTrial();
 if(tr>0&&!AXV.on)c.fillText('🛫',tx(AXW.PAD[0]),tz(AXW.PAD[1]));
 if(tr===1&&AXT.g<9){const G=AXW.gates[AXT.g];c.fillText('🚪',tx(G.x),tz(G.z))}
 if(tr===2)c.fillText('🔄',tx(AXW.BIG[0]),tz(AXW.BIG[1]));
 if(tr===3)c.fillText('📡',tx(AXW.ZONE[0]),tz(AXW.ZONE[1]));
 if(monSession(AX)===2)for(const K of AXW.kids)if(!AXT.kid[K.i])c.fillText('💤',tx(K.C.x),tz(K.C.z));
 c.fillText(AX.s.friend?'😊':'🐍',tx(AXW.LR[0]),tz(AXW.LR[1]));
};
AX.strike=()=>false;

/* ---------- Session 2 : les Anneautins endormis ---------- */
function axKidPass(K){
 if(K.st!=='sleep'||AXS.asking)return;K.st='wake';K.t=0;AXS.asking=true;SFX.ring();MSFX.hiss();burst(K.C.clone(),0x9ff3ff,40,6);
 floatText('Coucou !',K.C.clone().add(axV(0,4.5,0)),'#9ff3ff');const k=AXT.kid.filter(Boolean).length;
 say(k===0?'Tu es passé dans l’anneau d’un Anneautin, le bébé d’Anneaurex ! Il se réveille… Il te laisse passer si tu réponds à sa question.':k===1?'Encore un Anneautin tout endormi ! Sa question :':'Le dernier Anneautin ! Sa question :');
 setTimeout(()=>axAsk({kind:['sp','m','sp'][k],title:`💤 L’Anneautin endormi ${k+1}/3`},()=>{AXS.asking=false;AXT.kid[K.i]=true;save();K.st='bye';K.t=0;K.to=axAC();MSFX.hiss();
  if(AXW.kids.some(x=>!AXT.kid[x.i]))say(`Il file rejoindre son papa en ondulant. Encore ${3-AXT.kid.filter(Boolean).length} Anneautin${3-AXT.kid.filter(Boolean).length>1?'s':''} !`);
  else{SFX.unlock();say('Les trois Anneautins sont réveillés ! Vole jusqu’à la grotte d’Anneaurex, à l’ouest : le grand combat dans le ciel commence !')}setObjective()}),1400);
}
function axKidsUpd(dt,t){
 const on=IS_SAT&&monSession(AX)===2&&!fight.on;
 for(const K of AXW.kids){const nxt=on&&K.st==='sleep';K.K.g.visible=K.st==='wake'||K.st==='bye'||K.st==='sleep'&&monSession(AX)===2;K.ring.visible=nxt;if(nxt)K.ring.material.opacity=.12+Math.sin(t*4+K.i)*.08;
  if(K.st==='sleep'){K.K.step(dt);K.K.anim(dt,t,{sleep:1,breath:1});if(on&&AXV.on&&state==='play'&&!AXS.asking&&AXV.p.distanceTo(K.C)<3.8)axKidPass(K);
   if(on&&Math.random()<dt*.3&&AXV.on&&AXV.p.distanceTo(K.C)<35)floatText('Z z z…',K.C.clone().add(axV(0,4.5,0)),'#fff')}
  else if(K.st==='wake'){K.t+=dt;if(K.t>.6&&K.K.mode==='shape')K.K.toTrail();if(K.K.mode==='trail')K.K.swim(dt,t,K.C.clone().add(axV(0,1.5,0)),2,.6);K.K.step(dt);K.K.anim(dt,t,{happy:1,talk:K.t<1.5})}
  else if(K.st==='bye'){K.t+=dt;K.K.swim(dt,t,K.to,12);K.K.step(dt);K.K.anim(dt,t,{});if(K.t>3){K.st='gone';K.K.g.visible=false;burst(K.K.P[0].clone(),0xffe14d,24,5)}}}
}

/* ---------- Interactions ---------- */
if(IS_SAT){
 ITEMS.push({pos:()=>me.p,r:99,icon:'🛬',label:'Atterrir',cond:()=>AXV.on&&!film.on&&!fight.on&&!AXS.asking,act:()=>axLand(()=>say(AX.s.friend?'Atterrissage parfait ! Touche 🚀 Piloter dans le cercle doré pour revoler.':'Atterrissage réussi ! Retourne dans le cercle doré pour redécoller.'))});
 ITEMS.push({pos:()=>axPad(),r:3.6,icon:'🚀',label:'Piloter',cond:()=>!me.car&&!AXV.on&&AX.s.friend&&!fight.on&&!tour.on,act:()=>axTakeoff(true)});
 ITEMS.push({pos:()=>AXM.P[0],r:7,icon:'🐍',label:'Anneaurex',cond:()=>!me.car&&!AXV.on&&AX.s.film&&!AX.s.friend&&!fight.on&&monSession(AX)===1.5,act:()=>{
  say(`Chut… Anneaurex fait la sieste, enroulé devant sa grotte : « Sssss… pfiou… ». Son repaire s’ouvrira dans ${monWaitMin(AX)} minute${monWaitMin(AX)>1?'s':''}, ou à ta prochaine visite.`);MSFX.snore()}});
 ITEMS.push({pos:()=>AXM.P[0],r:7,icon:'🐍',label:'Anneaurex',cond:()=>!me.car&&!AXV.on&&AX.s.friend&&!fight.on&&!tour.on,act:()=>{
  AXM.sq=1;AXM.talkT=2;MSFX.hiss();
  say(pick(['Anneaurex : « Tu savais ? Saturne est si légère qu’elle flotterait dans une baignoire géante ! Sssss… »','Anneaurex : « Saturne est faite surtout de gaz très légers : de l’hydrogène et de l’hélium ! »','Anneaurex : « Plus de 700 Terres tiendraient dans Saturne ! Et moi, je tiens dans un nœud. »','Anneaurex : « Regarde, je fais un anneau ! … Oh non, un nœud. »','Anneaurex : « Merci de m’avoir appris à passer DANS les portes, pas à les manger ! »']))}});
}

/* ---------- Session 2 : le combat en vol ---------- */
function axForm(ph){// il se met en anneau (ou en ressort), le trou tourné vers la Comète
 const M=AXF,A=axAC();const toP=AXV.p.clone().sub(A);toP.y=0;const n=toP.lengthSq()>1?toP.normalize():axV(1,0,0);
 M.n.copy(n);M.base.copy(A).addScaledVector(axSide(n),(Math.random()-.5)*10).add(axV(0,(Math.random()-.5)*4,0));M.C.copy(M.base);M.r=ph===2?3.4:AGE()<=6?7:6;M.psd=null;M.st='swim';M.t=0;
}
function axShapeFor(ph,t){const M=AXF,E=AXM;
 if(ph===1)M.C.copy(M.base).addScaledVector(axSide(M.n),Math.sin(t*.7)*7).add(axV(0,Math.sin(t*.9)*3,0));
 return ph===2?axHelix(E.N,M.C,M.n,M.r,2,13):axHoop(E.N,M.C,M.n,M.r)}
function axBodyTouch(){const E=AXM;for(let i=0;i<E.N;i+=2)if(AXV.p.distanceTo(E.P[i])<E.rad[i]+1.2)return E.P[i];return null}
function axBump(p){if(AXS.bump>0)return;AXS.bump=1;const d=AXV.p.clone().sub(p);d.y*=.5;AXV.p.addScaledVector(d.normalize(),1.6);SFX.boing();MSFX.hiss();
 floatText(pick(['Boing ! Sans le toucher !','Hé, ça chatouille !','Ssss ! Dans le trou !']),AXV.p.clone().add(axV(0,2.5,0)),'#ffe14d')}
AX.fight={
 pos:()=>fight.mode==='stun'?AXM.P[AXM.N-1]:fight.mode==='act'&&AXF.st==='form'?AXF.C:AXM.P[0],rad:()=>.1,
 hint:()=>fight.mode==='stun'?'Vite, touche le bout de sa queue qui brille !':fight.mode==='q'?'Réponds pour recharger ton épée':fight.mode==='intro'?'Anneaurex sort de sa grotte en ondulant…':AX.fight.phases[fight.ph].hint,
 start(){AX.lair.openDoor();const E=AXM;E.g.visible=true;const L=AX.lair;E.setNow(Array.from({length:E.N},(_,i)=>axV(L.x,L.y+1.5,L.z).add(axV(-i*.3,0,0))));
  AXF.st='intro';AXF.t=0;say('Anneaurex : « Ssssss ! Mes portes ! Mon turbo ! » Il sort de sa grotte en ondulant. Passe dans ses anneaux… mais sans le toucher !',true);MSFX.hiss()},
 stun(on){},
 ouch(){AXM.sq=1.3;MSFX.hiss();burst(AXM.P[AXM.N-1].clone(),0xffe14d,40,7);floatText(pick(['Hi hi, ça chatouille !','Ssss ! Ma queue !','Ouille !']),AXM.P[0].clone().add(axV(0,3,0)),'#d9b8ff')},
 upd(dt,t){
  if(fight.mode==='win')return;const E=AXM,M=AXF;
  if(fight.mode==='intro'){M.t+=dt;const to=axAC();E.swim(dt,t,to,9);E.step(dt);E.anim(dt,t,{talk:M.t<2});if(M.t>4.2){fightPhase()}return}
  if(fight.mode==='stun'||fight.mode==='q'){E.step(dt);E.anim(dt,t,{dizzy:1,tip:fight.mode==='stun'});
   if(Math.random()<dt*.6)floatText(pick(['Oh non, un nœud !','Je suis tout emmêlé…','Ssss… ça tourne…']),E.P[0].clone().add(axV(0,3,0)),'#d9b8ff');
   if(fight.mode==='stun'&&AXV.on&&state==='play'&&AXV.p.distanceTo(E.P[E.N-1])<4.8){fightHit()}return}
  E.step(dt);E.anim(dt,t,{talk:M.st==='swim',breath:1});
 },
 phases:[0,1,2].map(ph=>({
  intro:['Phase 1 : Anneaurex fait un grand anneau avec son corps. Passe dedans avec la Comète, sans le toucher !','Phase 2 : son anneau bouge ! Suis-le et passe dedans.','Phase 3 : il fait un ressort, trois anneaux à la suite ! Passe dans les trois d’un coup.'][ph],
  hint:['Passe dans l’anneau d’Anneaurex, sans le toucher','Passe dans son anneau qui bouge','Passe dans son ressort, tout droit dans le trou'][ph],nope:'Passe dans son anneau !',
  begin(){axForm(ph)},again(){AXM.toTrail();axForm(ph)},
  upd(dt,t){const M=AXF,E=AXM;M.t+=dt;
   if(M.st==='swim'){if(E.swim(dt,t,M.C,14)<2||M.t>4){M.st='form';M.t=0;E.shape(axShapeFor(ph,t),3);MSFX.twang();floatText(ph===2?'Boing-boing !':'Tadaa !',M.C.clone().add(axV(0,M.r+2,0)),'#ffd23d')}return}
   E.tgt=axShapeFor(ph,t);E.k=ph===1?6:3;
   if(!AXV.on||state!=='play')return;
   const rel=AXV.p.clone().sub(M.C),sd=rel.dot(M.n),rad=rel.clone().addScaledVector(M.n,-sd).length();
   if(M.psd!==null&&Math.sign(sd)!==Math.sign(M.psd)&&rad<M.r-.6&&M.t>.8){M.psd=null;
    MSFX.twang();E.sq=1.2;E.shape(axKnot(E.N,M.C,M.n,1.6),4);
    fightStun(pick(['Il te regarde passer… il tourne la tête… et se fait un nœud ! Vite, touche le bout de sa queue qui brille !','Wiii, en plein dedans ! Anneaurex s’est fait un nœud tout seul. Touche sa queue qui brille !']));return}
   M.psd=sd;const b=axBodyTouch();if(b&&rad>M.r-1.4)axBump(b)}})),
 win(done){
  const E=AXM;E.toTrail();burst(E.P[0].clone(),0xd9b8ff,90,9);setTimeout(()=>{bigText('Gagné !');burst(E.P[0].clone(),0xffd23d,60,7)},700);
  AX.s.friend=true;AX.s.date=today();SAVE.stars+=25;save();updHUD();
  say('Anneaurex (tout content) : « Ssss… Tu m’as eu ! Pardon pour les portes… je voulais juste jouer à passer dedans. »',true);
  setTimeout(()=>axRewardFilm(done),4500);
 }
};
AX.fightAsk=onOk=>axAsk({kind:['m','sp','m'][fight.ph],title:'⚡ Recharge ton épée : réponds juste !'},onOk);

/* ---------- Récompense : le turbo de la Comète ---------- */
function axRewardFilm(done){
 const v=axV,E=AXM;const A=axAC();const S=A.clone().add(v(14,0,10));const side=v(1,0,0);let spit=0;
 AXV.p.copy(S);AXV.yaw=Math.atan2(A.x-S.x,A.z-S.z);AXV.vy=0;axFlyPose();AXTURBO.visible=false;AXTURBO.scale.setScalar(1);
 playFilm([
  {d:5,on(){say('Anneaurex se dénoue tout doucement… « Pop ! » Puis il fait un câlin à la Comète, en s’enroulant autour sans serrer.');MSFX.pop()},
   upd(k,dt){const t=performance.now()/1000;E.swim(dt,t,S.clone().add(v(Math.sin(t*2)*4,2+Math.cos(t*2)*2,Math.cos(t*2)*4)),10);E.step(dt);E.anim(dt,t,{happy:1,talk:k<.5})},
   cam:k=>[S.clone().add(v(-10,4,12)),S.clone().add(v(0,1,0))],snap:true},
  {d:5.4,on(){say('« HIC ! » Il recrache le turbo… qui file droit dans la Comète ! Le turbo de la Comète est réparé !');setTimeout(()=>{MSFX.hic();spit=1;AXTURBO.visible=true;AXTURBO.position.copy(E.P[0])},900)},
   upd(k,dt){const t=performance.now()/1000;E.swim(dt,t,S.clone().add(v(-6,3,0)),6);E.step(dt);E.anim(dt,t,{mouth:spit&&k<.4?1:0});
    if(spit===1){AXTURBO.position.lerp(AXFL.localToWorld(v(0,0,-2.6)),Math.min(1,dt*4));if(AXTURBO.position.distanceTo(AXFL.localToWorld(v(0,0,-2.6)))<.8){spit=2;AXTURBO.visible=false;SFX.power();SFX.turbo();bigText('Turbo de la Comète !');burst(AXFL.position.clone(),0xff9a3d,80,8);burst(AXFL.position.clone(),0xffd23d,50,6)}}
    if(spit===2){AXFLAME.scale.setScalar(2+Math.sin(t*30)*.3);if(Math.random()<.6)burst(AXFL.localToWorld(v(0,0,-3.6)),0xffd23d,4,2)}},
   cam:k=>[S.clone().add(v(8,3,-8)),S.clone().lerp(E.P[0],.5)],snap:true},
  {d:4.6,on(){MSFX.zoom();say('Pour te dire merci, Anneaurex fait un grand anneau… et la Comète passe dedans avec le turbo ! Wiiiiz ! Anneaurex est ton ami !')},
   upd(k,dt){const t=performance.now()/1000;const n=v(Math.sin(AXV.yaw),0,Math.cos(AXV.yaw));const C=S.clone().addScaledVector(n,18);
    if(E.mode!=='shape')E.shape(axHoop(E.N,C,n,6),4);E.step(dt);E.anim(dt,t,{happy:1});
    AXV.p.copy(S).addScaledVector(n,k*40);axFlyPose();AXFLAME.scale.setScalar(2);if(Math.random()<.7)burst(AXFL.localToWorld(v(0,0,-3.6)),0xffd23d,4,2)},
   cam:k=>{const n=v(Math.sin(AXV.yaw),0,Math.cos(AXV.yaw));const C=S.clone().addScaledVector(n,18);return[C.clone().addScaledVector(axSide(n),22).add(v(0,4,0)),C]},snap:true}
 ],()=>{AXFLAME.scale.setScalar(1);fadeTo(()=>{axLandNow();fight.on=false;axPlace();AX.lair.openDoor(true);updCam(0,true)},()=>{
  showFriendCard(AX,()=>showTeaser(AX.next,()=>{done();
   say('Anneaurex est ton ami : il t’attend devant sa grotte. Touche 🚀 Piloter dans le cercle doré, à côté de la Comète, pour voler partout avec le turbo !')}))})});
}

/* ---------- Mise à jour ---------- */
let axIdle=0,axSnoreT=0;
AX.upd=(dt,t)=>{
 if(!IS_SAT)return;const E=AXM;
 if(AXV.on&&!film.on&&state==='play'){axFlyUpd(dt,t);axBlockBump();axFreeGates()}
 if(film.on)return;
 ax1Upd(dt,t);ax2Upd(dt,t);ax3Upd(dt,t);axKidsUpd(dt,t);
 const se=monSession(AX);
 // décollage : on entre dans le cercle doré (pendant les épreuves) ; en ami, on touche « Piloter »
 if(AX.s.film&&!AX.s.friend&&!AXV.on&&(se===1||se===2)&&state==='play'&&!cut&&!me.car&&!tour.on&&$('modal').classList.contains('hide')){const p=axPad();if(Math.hypot(me.p.x-p.x,me.p.z-p.z)<3.2)axTakeoff(false)}
 const fon=fight.on&&fight.m===AX;if(fon)return;
 const L=AX.lair;if(!AX.s.friend)L.setSlots(monCrys(AX));L.glow.material.opacity=.18+Math.sin(t*3)*.08;
 if(AX.s.film){E.g.visible=true;E.step(dt);
  if(!AX.s.friend){if(se===1.5){E.anim(dt,t,{sleep:1,breath:1});axSnoreT+=dt;if(axSnoreT>4&&Math.hypot(me.p.x-AXW.LR[0],me.p.z-AXW.LR[1])<40){axSnoreT=0;MSFX.snore();floatText('Sssss… pfiou…',E.P[0].clone().add(axV(0,2.5,0)),'#fff')}}
   else{E.anim(dt,t,{talk:Math.sin(t*.7)>.8,breath:1});if(Math.random()<dt*.08&&Math.hypot(me.p.x-AXW.LR[0],me.p.z-AXW.LR[1])<40){MSFX.hiss();floatText(pick(['Mes portes !','Sssss !','HIC !']),E.P[0].clone().add(axV(0,2.5,0)),'#d9b8ff')}}}
  else{E.anim(dt,t,{happy:1,talk:axIdle<1.2,breath:1});axIdle+=dt;if(axIdle>14&&state==='play'&&Math.hypot(me.p.x-AXW.LR[0],me.p.z-AXW.LR[1])<40){axIdle=0;E.talkT=1.2;MSFX.hiss();floatText(pick(['Ssss !','Un anneau !','HIC !']),E.P[0].clone().add(axV(0,2.5,0)),'#d9b8ff')}}}
 // session 2 : une fois les Anneautins réveillés, le combat commence quand la Comète arrive devant sa grotte
 if(AX.s.film&&!AX.s.friend&&AXV.on&&state==='play'&&!cut&&se===2&&AXT.kid.every(Boolean)&&AXV.p.distanceTo(axAC())<42)fightStart(AX);
};

/* ---------- Boss du jour : Anneaurex rejoint les boss de Saturne (à tour de rôle) ---------- */
AX.daily={n:'Anneaurex',e:'🐍',ball:0xd9b8ff,
 hello:'Anneaurex : « Boss du jour ! Sssss ! Attrape-moi si tu peux ! » Frappe-le quand il s’est fait un nœud !',
 stun:['Anneaurex s’est fait un nœud ! Vite, frappe !','Il est tout emmêlé ! Maintenant !','« Oh non, un nœud ! » Vas-y !'],win:'Anneaurex fait un grand anneau tout content : « Bravo, chevalier ! »',
 hitT:'Frappe Anneaurex, il s’est fait un nœud !',waitT:'Anneaurex : attends qu’il se fasse un nœud',goT:'Va jouer avec Anneaurex, le boss du jour',stepT:'Bats Anneaurex, le boss du jour : frappe-le quand il s’est fait un nœud',
 G:null,make(){if(!this.G){const E=makeSnake({n:26,r:.6,sp:.7});E.setNow(axCoil(26,axV(0,0,0),.7));this.G=E}return this.G},
 upd(dt,t,phase){const E=this.G;if(!E)return;
  const want=phase==='dizzy'?axKnot(E.N,axV(0,2.6,0),axV(0,0,1),.8):axCoil(E.N,axV(0,0,0),.7);if(E.ph!==phase){E.ph=phase;E.shape(want,4)}E.tgt=want;E.step(dt);
  E.anim(dt,t,{dizzy:phase==='dizzy',talk:phase!=='dizzy'&&Math.sin(t*2)>.5});
  if(phase==='spin')E.g.rotation.y+=dt*7;else E.g.rotation.y=Math.atan2(me.p.x-tm.p.x,me.p.z-tm.p.z)}};
jeuTest({AXT,AXW,AXF,get AXM(){return AXM},get axTrial(){return axTrial()},axTakeoff,axLand,axLandNow,axGatePass,axLoop,axFound,axKidPass,axAim,axHeat,axAC,axPad});
