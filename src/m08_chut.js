/* ================= JOUR 8 : CHUT, LE VOLEUR DE SONS (la Lune) =================
   Personnage original : une petite boule de poils lavande avec deux oreilles-paraboles géantes,
   un doigt toujours sur la bouche (« Chhhut ! ») et un bocal plein d’air où il garde les sons qu’il attrape.
   Gag : il aspire le rire de Bip… et Bip rit en silence (il se secoue, mais rien ne sort !).
   Annonce : Chut aspire le rire de Bip, le « ding » de la Comète et le « bip » de la radio, puis file vers son cratère, au nord.
   Session 1 : 🫧 les bulles de sons : 3 bulles tombées dans 3 cratères ; sauter dedans, écouter le mot et l’écrire,
               🥁 le dôme à air : frapper le tambour gris dehors (rien, pas d’air !), puis rejouer les sons dans le dôme,
               📻 les antennes radio : réveiller 3 antennes (un Rebondobot dort dessus) et lire leurs messages (calcul).
   Session 2 : 3 bulles de silence à éclater, puis le combat dans son cratère (Chut est invisible) :
               1. suivre ses empreintes jusqu’à lui (il éternue de surprise)  2. trouver le tas de poussière où il se cache
               3. lui renvoyer les sons qu’il lance avec l’épée. Une question par phase.
   Récompense : le casque radio de Chut (déguisement) et une nouvelle voix rigolote pour Bip quand on le porte.
   Vrai fait : le son a besoin d’air pour voyager ; dehors, sur la Lune, il n’y a pas d’air : c’est le silence total. */

/* ---------- Bruitages ---------- */
Object.assign(MSFX,{
 chut:()=>{noise(1.1,.2,5200);noise(.9,.1,3000,.1)},
 ding:()=>{tone(1318,1.1,'sine',.2,1);tone(2637,.6,'sine',.06,1,.01);tone(1975,.8,'triangle',.05,1,.02)},
 bipr:()=>{tone(880,.09,'square',.07);tone(1175,.12,'square',.07,1,.14)},
 boingc:()=>{tone(420,.5,'sine',.25,.3);tone(210,.35,'triangle',.08,.5,.05)},
 hihi:()=>{[1050,1250,1100,1350].forEach((f,i)=>tone(f,.09,'square',.05,1.3,i*.12))},
 haha:()=>{for(let i=0;i<7;i++){tone(520+(i%2)*90+i*12,.13,'square',.07,1.4,i*.17);noise(.08,.08,2400,i*.17)}},
 suck:()=>{sweep('sine',[1400,300],[.7],.12,[3000,600]);noise(.7,.1,1800)},
 achou:()=>{tone(700,.3,'triangle',.14,1.6);noise(.6,.32,1600,.32);tone(260,.3,'sawtooth',.08,.6,.34)},
 crackle:()=>{for(let i=0;i<6;i++)noise(.05,.1,3000+Math.random()*2000,i*.07);tone(660,.2,'sine',.05,1.2,.45)},
 popbig:()=>{tone(700,.12,'sine',.3,2.6);noise(.15,.3,5000);[880,1175,1568].forEach((f,i)=>tone(f,.15,'triangle',.08,1,.1+i*.06))}
});

/* ---------- Le monstre ---------- */
const CU=addMonster({id:'chut',day:8,planet:'lune',n:'Chut',e:'🤫',where:'La Lune · le cratère silencieux, au nord',crysC:0xc9b8ff,crysE:'🫧',
 why:'Il n’était pas méchant : dehors, sur la Lune, Chut n’entend jamais rien. Il voulait juste écouter des sons… alors il les gardait dans son bocal plein d’air !',
 fact:'Le son a besoin d’air pour voyager. Sur la Lune, il n’y a presque pas d’air : dehors, c’est le silence total, même si une fusée décolle juste à côté !',
 factMore:'Les astronautes se parlaient avec des radios : les ondes radio, elles, traversent le vide. Dans leur casque et dans leur vaisseau, il y a de l’air : là, on peut entendre.',
 reward:'le casque radio de Chut 🎧 (avec, Bip a une voix rigolote !)',
 story:'Chut, le voleur de sons, a aspiré le rire de Bip ! Rattrape les bulles de sons, rejoue les sons dans le dôme à air, réveille les antennes radio, puis trouve Chut dans son cratère… même s’il est invisible !',
 fightT:'Trouve Chut dans son cratère : 3 phases (ses empreintes, la poussière, les sons renvoyés)',
 wakeT:'Pfiou… Chut est redevenu invisible ! Recommence le même truc.',
 nextT:['Bravo ! Chut éternue encore… mais il redevient invisible !','Super ! Ses oreilles tremblent : encore un effort !'],
 next:{id:'cratator',e:'🦀',where:'La Lune · la course des cratères',txt:'Dans un grand cratère, deux grosses pinces claquent… clac clac ! Quelqu’un se pince son propre derrière… Aïe ! C’est Cratator…'}});
CU.s.tr=Object.assign({bub:[false,false,false],drum:false,round:0,relay:[false,false,false],sil:[false,false,false]},CU.s.tr||{});

/* ---------- Les messages radio : petits problèmes lunaires (au niveau de l’enfant) ---------- */
function cuLv(){const c=M_CONCEPTS[mIdx()];return c?c.lv:0}

/* ---------- Le casque radio de Chut (déguisement) : avec, Bip a une voix rigolote ---------- */
COSTUMES.push({id:'casqueradio',slot:'hat',n:'Casque radio de Chut (voix rigolote de Bip)',e:'🎧'});
{const g=new THREE.Group();const band=mesh(new THREE.TorusGeometry(.33,.045,6,20,Math.PI),lam(0x8f86b3),0,.05,0,g);band.rotation.z=0;
 for(const s of[-1,1]){const cup=mesh(new THREE.CylinderGeometry(.15,.15,.12,14),lam(0xc9b8ff),.33*s,.02,0,g);cup.rotation.z=Math.PI/2;mesh(new THREE.CylinderGeometry(.1,.1,.13,12),lam(0x26214d),.34*s,.02,0,g).rotation.z=Math.PI/2}
 const ant=mesh(new THREE.CylinderGeometry(.015,.015,.4),lam(0x3b2f7a),.34,.25,0,g);mesh(new THREE.SphereGeometry(.05,8,6),glowM(0xff6fb3),.34,.46,0,g);
 const mic=mesh(new THREE.CylinderGeometry(.015,.015,.32),lam(0x3b2f7a),-.3,-.12,.14,g);mic.rotation.x=1.2;mesh(new THREE.SphereGeometry(.045,8,6),lam(0x26214d),-.22,-.15,.29,g);
 hero.head.add(g);cosParts.casqueradio=g;g.visible=Q.cos.hat==='casqueradio'}
const cuFunnyVoice=()=>Q.cos&&Q.cos.hat==='casqueradio';
// déc. 2026 : le casque avait été mis d'office et rendait toute la voix aiguë ; on l'enlève une fois (il reste dans la garde-robe)
if(!Q.voiceFix){if(Q.cos.hat==='casqueradio'){Q.cos.hat=null;save()}Q.voiceFix=true}
jeuTest({CU});
//==== LIEU lune ==== tout ce qui suit n’est chargé que sur ce monde ; au-dessus : ce qui sert partout (fiche du Bestiaire, cadeau, annonces)
// les trois sons volés : 0 le « ding » de la Comète, 1 le « bip » de la radio, 2 le « boing » des Rebondobots
const CU_SND=[()=>MSFX.ding(),()=>MSFX.bipr(),()=>MSFX.boingc()];
const CU_COL=[0xffc23d,0x38d9f5,0xff6fb3];
const CU_SNDN=['le « ding » de la Comète','le « bip » de la radio','le « boing » des Rebondobots'];

/* ---------- Le modèle : boule de poils lavande, oreilles-paraboles, doigt sur la bouche, bocal à sons ---------- */
const CU_SIL=new THREE.MeshBasicMaterial({color:0x14121c});
function makeChut(){
 const g=new THREE.Group();const B=new THREE.Group();B.position.y=1.05;g.add(B);const parts=[];
 const M=(c,o={})=>new THREE.MeshLambertMaterial(Object.assign({color:c,transparent:true},o));
 const fur=M(0xbdb4ea,{emissive:0x2e2850}),belly=M(0xece6ff,{emissive:0x3a3550}),pink=M(0xffa8cf,{side:THREE.DoubleSide}),dark=M(0x26214d),white=M(0xffffff),foot=M(0x8f86b3);
 const add=(geo,mat,x,y,z,par)=>{const o=mesh(geo,mat,x,y,z,par||B);parts.push([o,mat]);return o};
 const body=add(new THREE.SphereGeometry(.85,18,14),fur,0,0,0);body.scale.set(1,.95,.95);
 for(let i=0;i<12;i++){const a=i*2.39,y=Math.sin(i*1.7)*.55;const r=Math.sqrt(Math.max(.1,.72-y*y));add(new THREE.SphereGeometry(.2,8,6),fur,Math.sin(a)*r,y,Math.cos(a)*r*.9)}
 add(new THREE.SphereGeometry(.55,14,10),belly,0,-.18,.48).scale.set(1,1,.5);
 // les oreilles-paraboles
 const ears=[-1,1].map(s=>{const e=new THREE.Group();e.position.set(.55*s,.72,0);e.rotation.z=-.5*s;B.add(e);
  add(new THREE.CylinderGeometry(.07,.09,.45,6),fur,0,.2,0,e);
  const d=add(new THREE.SphereGeometry(.62,16,8,0,Math.PI*2,0,Math.PI/2.3),fur,0,.62,0,e);d.material.side=THREE.DoubleSide;d.rotation.x=-1.2;
  const di=add(new THREE.SphereGeometry(.5,14,8,0,Math.PI*2,0,Math.PI/2.4),pink,0,.6,.05,e);di.rotation.x=-1.2;
  add(new THREE.SphereGeometry(.08,8,6),pink,0,.52,.3,e);return e});
 // les yeux (un peu grognons) et la bouche en « o »
 const eyes=[-1,1].map(s=>{const w=add(new THREE.SphereGeometry(.19,12,10),white,.27*s,.22,.7);const p=add(new THREE.SphereGeometry(.095,10,8),dark,.27*s,.22,.86);
  const lid=add(new THREE.SphereGeometry(.2,12,8,0,Math.PI*2,0,Math.PI/2),fur,.27*s,.24,.71);lid.rotation.x=-.5;return{w,p,lid}});
 const mouth=add(new THREE.TorusGeometry(.08,.035,6,14),M(0xd44a7a),0,-.12,.82);
 // le bras droit fait « chut » (doigt sur la bouche), le bras gauche tient le bocal
 const armR=new THREE.Group();armR.position.set(.62,-.05,.25);B.add(armR);add(new THREE.CapsuleGeometry(.11,.45,4,8),fur,0,.2,0,armR);
 const finger=add(new THREE.CapsuleGeometry(.05,.16,4,6),belly,0,.52,0,armR);
 const armL=new THREE.Group();armL.position.set(-.66,-.15,.2);B.add(armL);add(new THREE.CapsuleGeometry(.11,.4,4,8),fur,0,-.18,0,armL);armL.rotation.z=-.6;
 const feet=[-1,1].map(s=>{const f=add(new THREE.SphereGeometry(.24,10,8),foot,.34*s,-.86,.12);f.scale.set(1,.5,1.4);return f});
 add(new THREE.SphereGeometry(.2,8,6),fur,0,-.25,-.85);
 // le bocal (toujours visible, même quand Chut devient invisible)
 const jar=new THREE.Group();jar.position.set(-.95,-.2,.35);B.add(jar);
 const glass=new THREE.Mesh(new THREE.CylinderGeometry(.34,.34,.72,16,1,true),new THREE.MeshLambertMaterial({color:0xcfefff,transparent:true,opacity:.35,depthWrite:false,side:THREE.DoubleSide}));jar.add(glass);
 mesh(new THREE.CylinderGeometry(.36,.36,.12,16),lam(0x8f86b3),0,.4,0,jar);mesh(new THREE.CylinderGeometry(.34,.34,.06,16),lam(0xcfefff,{transparent:true,opacity:.5}),0,-.36,0,jar);
 const snd=CU_COL.map((c,i)=>{const s=new THREE.Mesh(new THREE.SphereGeometry(.11,10,8),glowM(c));s.position.set(Math.sin(i*2.1)*.15,-.15+i*.15,Math.cos(i*2.1)*.15);jar.add(s);return s});
 const laugh=new THREE.Mesh(new THREE.SphereGeometry(.13,10,8),glowM(0xfff27a));laugh.position.set(0,.18,0);jar.add(laugh);
 const stars=new THREE.Group();stars.position.y=2.3;g.add(stars);stars.visible=false;
 for(let i=0;i<4;i++){const s=new THREE.Mesh(starGeo,starMat);s.scale.setScalar(.35);const a=i*Math.PI/2;s.position.set(Math.sin(a)*.9,0,Math.cos(a)*.9);stars.add(s)}
 parts.forEach(([o,m])=>{m.userData.op=1});
 const C={g,B,ears,eyes,mouth,armR,armL,finger,feet,jar,snd,laugh,stars,parts,vis:1,hop:0,t:0,sq:0};
 C.sil=on=>parts.forEach(([o,m])=>o.material=on?CU_SIL:m);
 C.setVis=v=>{C.vis=v;for(const[o,m]of parts){if(o.material!==CU_SIL){m.opacity=v;m.depthWrite=v>.95}o.visible=v>.02}};
 C.jarSnd=n=>{snd.forEach((s,i)=>s.visible=i<n)};
 C.anim=(dt,t,o={})=>{
  C.t+=dt;C.sq=Math.max(0,C.sq-dt*2.5);
  const hop=o.hop?Math.abs(Math.sin(t*o.hop)):0;B.position.y=1.05+hop*(o.hopH||.8);
  B.scale.set(1+C.sq*.25,1-C.sq*.3,1+C.sq*.25);B.rotation.z=o.dizzy?Math.sin(t*5)*.18:Math.sin(t*1.7)*.04;B.rotation.x=o.sneeze?-.3*Math.sin(Math.min(1,C.sq)*Math.PI):0;
  ears.forEach((e,i)=>{const s=i?1:-1;e.rotation.z=-.5*s+Math.sin(t*(o.listen?9:2)+i)*(o.listen?.18:.06);e.rotation.x=o.listen?-.25:0});
  const lid=o.sleep?.9:o.happy?-.4:o.dizzy?.4:.15;eyes.forEach(e=>{e.lid.rotation.x=-.5+lid;e.p.position.x=e.w.position.x+(o.dizzy?Math.sin(t*8)*.05:0)});
  armR.rotation.x=o.wave?-2.4+Math.sin(t*8)*.4:o.shh===false?-.2:-2.3;armR.rotation.z=o.wave?-.6:.35;armR.rotation.y=o.wave?0:-.5;
  mouth.scale.setScalar(o.happy?1.6:o.sneeze?2:1);
  stars.visible=!!o.dizzy;stars.rotation.y+=dt*3;
  snd.forEach((s,i)=>{s.position.y=-.15+i*.15+Math.sin(t*3+i)*.05});laugh.position.y=.18+Math.sin(t*4)*.06;
  feet.forEach((f,i)=>{f.position.z=.12+(o.walk?Math.sin(t*10+i*Math.PI)*.15:0)});
 };
 return C;
}
const CUM=makeChut();CUM.g.scale.setScalar(1.25);scene.add(CUM.g);CUM.g.visible=false;

/* ---------- Les empreintes de Chut (trois doigts, elles brillent un peu) ---------- */
const CU_PRINT_TEX=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');x.fillStyle='#fff';
 x.beginPath();x.ellipse(32,40,13,16,0,0,Math.PI*2);x.fill();for(const[a,b]of[[16,18],[32,11],[48,18]]){x.beginPath();x.arc(a,b,7,0,Math.PI*2);x.fill()}return new THREE.CanvasTexture(c)})();
const cuPrints=[];
for(let i=0;i<30;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(.55,.55),new THREE.MeshBasicMaterial({map:CU_PRINT_TEX,color:0xc9b8ff,transparent:true,opacity:0,depthWrite:false}));m.rotation.x=-Math.PI/2;m.visible=false;scene.add(m);cuPrints.push({m,life:0})}
let cuPrintI=0,cuPrintSide=1;
function cuPrint(x,z,yaw,life=9){const P=cuPrints[cuPrintI++%cuPrints.length];cuPrintSide*=-1;const ox=Math.cos(yaw)*.22*cuPrintSide,oz=-Math.sin(yaw)*.22*cuPrintSide;
 P.m.position.set(x+ox,H(x+ox,z+oz)+.06,z+oz);P.m.rotation.set(-Math.PI/2,0,yaw);P.m.visible=true;P.life=life;P.max=life}
function cuPrintsUpd(dt){for(const P of cuPrints){if(!P.m.visible)continue;P.life-=dt;P.m.material.opacity=Math.max(0,Math.min(.95,P.life/P.max*1.3));if(P.life<=0)P.m.visible=false}}
function cuPrintsClear(){for(const P of cuPrints){P.m.visible=false;P.life=0}}

/* ---------- Bulles (sons, silence, sons lancés) ---------- */
const cuNoteTex=(txt,col)=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');x.font='700 84px Fredoka,sans-serif';x.textAlign='center';x.lineWidth=8;x.strokeStyle='#3b2f7a';x.strokeText(txt,64,94);x.fillStyle=col;x.fillText(txt,64,94);return new THREE.CanvasTexture(c)};
function cuBubble(col,r,txt){const g=new THREE.Group();
 const s=new THREE.Mesh(new THREE.SphereGeometry(r,20,14),new THREE.MeshLambertMaterial({color:col,emissive:col,emissiveIntensity:.25,transparent:true,opacity:.42,depthWrite:false}));g.add(s);
 const h=new THREE.Mesh(new THREE.SphereGeometry(r*.18,8,6),glowM(0xffffff,.8));h.position.set(-r*.4,r*.45,r*.55);g.add(h);
 const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:cuNoteTex(txt||'♪','#'+col.toString(16).padStart(6,'0')),transparent:true,depthWrite:false}));sp.scale.setScalar(r*1.3);g.add(sp);
 return{g,s,sp}}
const CUT=CU.s.tr;
const cuTrial=()=>!CU.s.film||CU.s.friend?0:!CU.s.crys[0]?1:!CU.s.crys[1]?2:!CU.s.crys[2]?3:0;
function cuRadioQ(i){
 const lv=cuLv();const Q=(txt,say,ans,full,x)=>Object.assign({txt,say,ans,full,cid:'ext'},x||{});
 if(lv===0){if(i===1){const n=rint(2,7);return Q(`${n} + 1`,`Message radio : Bip a vu ${n} cratères. Puis encore 1. Combien de cratères ?`,n+1,`${n} plus 1, ça fait ${n+1} cratères !`,{dots:[n,1]})}
  if(i===2){const x=rint(1,3),y=rint(1,5-x);return Q(`${x} + ${y}`,`Message radio : ${x} Rebondobots, plus ${y} Rebondobots. Combien en tout ?`,x+y,`${x} plus ${y}, ça fait ${x+y} Rebondobots !`,{dots:[x,y]})}
  const n=rint(3,8);return Q('Combien ?','Message radio : compte les empreintes de Chut. Combien y en a-t-il ?',n,`Il y a ${n} empreintes !`,{dots:[n]})}
 if(lv===1){if(i===1){const x=rint(2,8);return Q(`${x} + ? = 10`,`Message radio : il faut 10 sons pour remplir le bocal de Chut. Il en a déjà ${x}. Combien en manque-t-il ?`,10-x,`${x} plus ${10-x}, ça fait 10 : il en manquait ${10-x} !`)}
  if(i===2){const a=rint(4,10),b=rint(1,a-1);return Q(`${a} − ${b}`,`Message radio : ${a} bulles de sons flottaient. ${b} ont éclaté. Combien en reste-t-il ?`,a-b,`${a} moins ${b}, ça fait ${a-b} bulles !`)}
  const a=rint(2,8),b=rint(1,10-a);return Q(`${a} + ${b}`,`Message radio : Chut a fait ${a} empreintes, puis ${b}. Combien d’empreintes en tout ?`,a+b,`${a} plus ${b}, ça fait ${a+b} empreintes !`)}
 if(lv===2){if(i===1){const n=pick([2,5,10]),k=rint(2,9);return Q(`${k} × ${n}`,`Message radio : ${k} bocaux de ${n} sons. Combien de sons en tout ?`,k*n,`${k} fois ${n}, ça fait ${k*n} sons !`)}
  const x=rint(2,5)*10+rint(0,5),y=rint(1,3)*10+rint(0,4);return Q(`${x} + ${y}`,`Message radio : la Comète est à ${x} mètres. Bip avance encore de ${y} mètres. Combien de mètres en tout ?`,x+y,`${x} plus ${y}, ça fait ${x+y} mètres !`)}
 if(lv===3){if(i===1){const n=pick([3,4]),k=rint(3,9);return Q(`${k} × ${n}`,`Message radio : ${k} bocaux de ${n} sons. Combien de sons en tout ?`,k*n,`${k} fois ${n}, ça fait ${k*n} sons !`)}
  const x=rint(5,9)*10+rint(0,4),y=rint(1,4)*10+rint(5,9);return Q(`${x} − ${y}`,`Message radio : il y avait ${x} bulles de sons. ${y} ont éclaté. Combien en reste-t-il ?`,x-y,`${x} moins ${y}, ça fait ${x-y} bulles !`)}
 if(lv===4){if(i===1){const k=rint(2,9);return Q(`${k*6} ÷ 6`,`Message radio : sur la Lune, on pèse 6 fois moins que sur la Terre. Un robot pèse ${k*6} kilos sur la Terre. Combien sur la Lune ?`,k,`${k*6} divisé par 6, ça fait ${k} : ${k} kilos sur la Lune !`)}
  const n=rint(6,9),k=rint(3,9);return Q(`${k} × ${n}`,`Message radio : ${k} cratères avec ${n} bulles chacun. Combien de bulles en tout ?`,k*n,`${k} fois ${n}, ça fait ${k*n} bulles !`)}
 if(i===1){const k=rint(4,15);return Q(`${k*6} ÷ 6`,`Message radio : sur la Lune, on pèse 6 fois moins que sur la Terre. Un astronaute et sa combinaison pèsent ${k*6} kilos sur la Terre. Combien sur la Lune ?`,k,`${k*6} divisé par 6, ça fait ${k} : ${k} kilos sur la Lune !`)}
 const x=rint(6,9),y=rint(6,9);return Q(`${x} × ${y}`,`Message radio : ${x} antennes envoient chacune ${y} messages. Combien de messages en tout ?`,x*y,`${x} fois ${y}, ça fait ${x*y} messages !`);
}
// une question d’épreuve, au niveau normal de l’enfant
function cuAsk(o,done){askQ(Object.assign({easy:false},o,{done:first=>{SAVE.stars+=first?3:1;updHUD();done&&done(first)}}))}
// le gag qui revient : Bip essaie de rire… et rien ne sort
function cuSilentLaugh(){if(CU.s.friend)return;MSFX.chut();floatText('🤭 …',bip.position.clone().add(new THREE.Vector3(0,.7,0)),'#fff27a');cuBipShake=1.4}
let cuBipShake=0;

/* ---------- Le décor (uniquement sur la Lune) ---------- */
const CUW={T:[-22,153],B:[[-30,40,7],[40,30,6],[95,-5,8]],D:[-42,-8],RL:[[20,62],[-52,64],[-8,108]],bubs:[],pads:[],relays:[],sils:[],shots:[],piles:[]};
if(IS_MOON){
 const[tx,tz]=CUW.T;const face=Math.atan2(-tx,-tz);const fwd=new THREE.Vector3(Math.sin(face),0,Math.cos(face));const side=new THREE.Vector3(fwd.z,0,-fwd.x);
 CUW.fwd=fwd;CUW.side=side;CUW.A=[tx+fwd.x*17,tz+fwd.z*17];
 // on enlève les rochers autour de l’arène, du dôme et des antennes
 {const inZ=(x,z)=>Math.hypot(x-CUW.A[0],z-CUW.A[1])<22||Math.hypot(x-tx,z-tz)<10||Math.hypot(x-CUW.D[0],z-CUW.D[1])<15||CUW.RL.some(([a,b])=>Math.hypot(x-a,z-b)<5);
  for(const c of COL)if(inZ(c.x,c.z)&&!c.id)c.off=true;
  for(const im of scene.children.filter(o=>o.isInstancedMesh&&o.count===340)){const m=new THREE.Matrix4(),p=new THREE.Vector3(),q=new THREE.Quaternion(),sc=new THREE.Vector3();let ch=false;
   for(let i=0;i<im.count;i++){im.getMatrixAt(i,m);m.decompose(p,q,sc);if(sc.x>0&&inZ(p.x,p.z)){sc.set(0,0,0);m.compose(p,q,sc);im.setMatrixAt(i,m);ch=true}}if(ch)im.instanceMatrix.needsUpdate=true}}
 // le repaire : une grotte gris lavande au bord du cratère
 CUW.lair=makeLair(tx,tz,face,0xa59fc8);CU.lair=CUW.lair;
 {const[ax,az]=CUW.A;const ring=new THREE.Mesh(new THREE.TorusGeometry(11,.22,6,48),glowM(0xc9b8ff,.5));ring.rotation.x=Math.PI/2;ring.position.set(ax,H(ax,az)+.2,az);scene.add(ring);ring.visible=false;CUW.ring=ring}
 // épreuve 1 : les bulles de sons, une dans chaque cratère
 CUW.bubs=CUW.B.map(([x,z,r],i)=>{const b=cuBubble(CU_COL[i],.95,'♪');scene.add(b.g);b.g.visible=false;
  const halo=new THREE.Mesh(new THREE.RingGeometry(1.1,1.5,24),glowM(CU_COL[i],.4));halo.rotation.x=-Math.PI/2;scene.add(halo);halo.visible=false;
  return{...b,halo,i,cx:x,cz:z,cr:r,p:new THREE.Vector3(x,H(x,z)+2,z),a:i*2,asking:false}});
 // épreuve 2 : le dôme à air, ses trois tambours, et le tambour gris dehors
 {const[dx,dz]=CUW.D;const dy=H(dx,dz);const g=new THREE.Group();g.position.set(dx,dy,dz);scene.add(g);CUW.dome=g;
  const sh=new THREE.Mesh(new THREE.SphereGeometry(8,32,16,0,Math.PI*2,0,Math.PI/2),new THREE.MeshLambertMaterial({color:0xbfe9ff,transparent:true,opacity:.17,depthWrite:false,side:THREE.DoubleSide}));g.add(sh);CUW.domeSh=sh;
  mesh(new THREE.TorusGeometry(8,.3,8,40),lam(0xf5efe3),0,.15,0,g).rotation.x=Math.PI/2;
  for(let k=0;k<6;k++){const a=k*Math.PI/3;const rib=new THREE.Mesh(new THREE.TorusGeometry(8,.06,4,24,Math.PI/2),lam(0xe6f2ff));rib.position.set(0,0,0);rib.rotation.set(0,a,Math.PI/2);g.add(rib)}
  const toShip=Math.atan2(-dx,-dz);CUW.domeDir=new THREE.Vector3(Math.sin(toShip),0,Math.cos(toShip));
  const sign=document.createElement('canvas');sign.width=512;sign.height=96;{const x=sign.getContext('2d');x.fillStyle='#26214d';x.fillRect(0,0,512,96);x.font='700 50px Fredoka,sans-serif';x.textAlign='center';x.fillStyle='#bfe9ff';x.fillText('DÔME À AIR',256,64)}
  const lab=new THREE.Mesh(new THREE.PlaneGeometry(5,.95),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(sign)}));lab.position.copy(CUW.domeDir.clone().multiplyScalar(7.6)).add(new THREE.Vector3(0,4.2,0));lab.rotation.y=toShip;g.add(lab);
  CUW.pads=[0,1,2].map(i=>{const a=toShip+Math.PI+(i-1)*1.05;const x=dx+Math.sin(a)*3.6,z=dz+Math.cos(a)*3.6;const pg=new THREE.Group();pg.position.set(x,H(x,z),z);scene.add(pg);
   mesh(new THREE.CylinderGeometry(.95,1,.7,16),lam(0x5b4a8f),0,.35,0,pg);const top=new THREE.Mesh(new THREE.CylinderGeometry(.88,.88,.08,16),new THREE.MeshLambertMaterial({color:CU_COL[i],emissive:CU_COL[i],emissiveIntensity:.15}));top.position.y=.74;pg.add(top);
   const ic=new THREE.Sprite(new THREE.SpriteMaterial({map:cuNoteTex(['🔔','📻','🌀'][i],'#fff'),transparent:true}));ic.scale.setScalar(1.1);ic.position.y=1.8;pg.add(ic);
   const col=addCol(x,z,1);return{g:pg,top,i,x,z,col,fl:0}});
  const ox=dx+CUW.domeDir.x*11.5,oz=dz+CUW.domeDir.z*11.5;const og=new THREE.Group();og.position.set(ox,H(ox,oz),oz);scene.add(og);
  mesh(new THREE.CylinderGeometry(.95,1,.7,16),lam(0x6e6f78),0,.35,0,og);const otop=mesh(new THREE.CylinderGeometry(.88,.88,.08,16),lam(0xbfc6d6),0,.74,0,og);
  CUW.drumOut={g:og,top:otop,x:ox,z:oz,col:addCol(ox,oz,1)}}
 // épreuve 3 : les antennes radio, couchées sur des rochers, un Rebondobot dort dessus
 CUW.relays=CUW.RL.map(([x,z],i)=>{const y=H(x,z);const hgt=AGE()<=6?1.5:2.4;const rock=mesh(new THREE.DodecahedronGeometry(2,0),lam(0x8e8f96,{flatShading:true}),x,y+hgt-1.65,z,scene);rock.scale.set(1.2,.8,1.2);
  const top=y+hgt;PLATS.push({x,z,r:2.2,top});const col=addCol(x,z,2.1);col.top=top;
  const a=new THREE.Group();a.position.set(x,top,z);scene.add(a);const mast=new THREE.Group();a.add(mast);mast.rotation.z=Math.PI/2*.92;
  mesh(new THREE.CylinderGeometry(.08,.12,2.6,8),lam(0xbfc6d6),0,1.3,0,mast);const dish=mesh(new THREE.SphereGeometry(.7,14,8,0,Math.PI*2,0,Math.PI/2.6),new THREE.MeshLambertMaterial({color:0xf5efe3,side:THREE.DoubleSide}),0,2.6,0,mast);dish.rotation.x=Math.PI*.75;
  const lamp=new THREE.Mesh(new THREE.SphereGeometry(.2,10,8),new THREE.MeshBasicMaterial({color:0x444455}));lamp.position.set(0,2.95,0);mast.add(lamp);
  const R=makeRobot();R.g.position.set(x+.6,top,z+.2);R.g.rotation.y=i*2;scene.add(R.g);
  return{x,z,top,i,rock,col,a,mast,dish,lamp,R,home:R.g.position.clone(),st:'sleep',tw:null,up:0,asking:false}});
 // session 2 : les bulles de silence, autour de l’arène
 CUW.sils=[0,1,2].map(i=>{const ang=Math.atan2(fwd.x,fwd.z)+(i-1)*1.25;const x=CUW.A[0]+Math.sin(ang)*14,z=CUW.A[1]+Math.cos(ang)*14;
  const b=cuBubble(0x9a96b8,1.35,'…');scene.add(b.g);b.g.visible=false;const h=AGE()<=6?2.1:3.4;return{...b,i,x,z,h,asking:false}});
 // les tas de poussière (phase 2 du combat)
 CUW.piles=[0,1,2,3].map(i=>{const a=i*Math.PI/2+.6;const x=CUW.A[0]+Math.sin(a)*7,z=CUW.A[1]+Math.cos(a)*7;const m=mesh(new THREE.SphereGeometry(1.4,12,8,0,Math.PI*2,0,Math.PI/2),lam(0xa9aab2,{flatShading:true}),x,H(x,z)-.1,z,scene);
  m.scale.set(1,.7,1);m.visible=false;return{m,x,z,i,wob:0,flat:0}});
}
const cuA=()=>new THREE.Vector3(CUW.A[0],H(CUW.A[0],CUW.A[1]),CUW.A[1]);
const cuNear=(p,r)=>Math.hypot(me.p.x-p[0],me.p.z-p[1])<r;
const cuInDome=()=>IS_MOON&&Math.hypot(me.p.x-CUW.D[0],me.p.z-CUW.D[1])<7.2;

/* ---------- Épreuve 1 : les bulles de sons dans les cratères ---------- */
const cuBubNext=()=>{let best=null,bd=1e9;for(const b of CUW.bubs){if(CUT.bub[b.i])continue;const d=Math.hypot(b.p.x-me.p.x,b.p.z-me.p.z);if(d<bd){bd=d;best=b}}return best};
function cuCatchBubble(b){
 if(!b||b.asking||CUT.bub[b.i])return;b.asking=true;const n=CUT.bub.filter(Boolean).length;
 MSFX.popbig();burst(b.p.clone(),CU_COL[b.i],40,6);b.g.visible=false;b.halo.visible=false;setTimeout(()=>CU_SND[b.i](),250);
 floatText(['Ding !','Bip bip !','Boing !'][b.i],b.p.clone().add(new THREE.Vector3(0,1.6,0)),'#'+CU_COL[b.i].toString(16).padStart(6,'0'));
 say(n===0?`Pop ! La bulle rend ${CU_SNDN[b.i]}… et un mot volé ! Écoute bien le mot, puis écris-le pour le libérer.`:`Pop ! ${CU_SNDN[b.i].replace(/^le/,'Le')} est libre ! Écoute le mot et écris-le.`);
 setTimeout(()=>cuAsk({kind:'sp',title:`🫧 Bulle de son ${n+1}/3 : écris le mot entendu`},()=>{b.asking=false;CUT.bub[b.i]=true;save();
  const k=CUT.bub.filter(Boolean).length;
  if(k>=3)monGiveCrystal(CU,0,me.p.clone().add(new THREE.Vector3(0,2,0)),'Les trois sons sont libres ! Épreuve 2 : va au dôme à air, à l’ouest de la Comète. D’abord, frappe le tambour gris, dehors… et écoute bien !');
  else{say(`Bravo ! Encore ${3-k} bulle${3-k>1?'s':''} de son. Suis le rayon jusqu’au cratère suivant !`);if(k===1)setTimeout(()=>{if(state==='play'&&!cut){say('Bip : « Hi hi… » Oh ! J’essaie de rire, mais mon rire est encore dans le bocal de Chut !');cuSilentLaugh()}},4500)}
  setObjective()}),1700);
}
function cuBubUpd(dt,t){
 const on=cuTrial()===1;
 for(const b of CUW.bubs){const show=on&&!CUT.bub[b.i]&&!b.asking;b.g.visible=show;b.halo.visible=show;if(!show)continue;
  const low=AGE()<=6;const hh=low?1.7:3.3;
  // elle flotte en rond dans son cratère ; si le chevalier approche, elle s’éloigne un peu (mais reste dans le cratère)
  const dx=b.p.x-me.p.x,dz=b.p.z-me.p.z,d=Math.hypot(dx,dz);
  if(d<6&&d>.01&&state==='play'){const sp=low?1.1:1.8;b.p.x+=dx/d*sp*dt;b.p.z+=dz/d*sp*dt}else{b.a+=dt*.35;const tx=b.cx+Math.sin(b.a)*b.cr*.45,tz=b.cz+Math.cos(b.a)*b.cr*.45;b.p.x+=(tx-b.p.x)*Math.min(1,dt*.5);b.p.z+=(tz-b.p.z)*Math.min(1,dt*.5)}
  const rx=b.p.x-b.cx,rz=b.p.z-b.cz,rr=Math.hypot(rx,rz),lim=b.cr*.8+1;if(rr>lim){b.p.x=b.cx+rx/rr*lim;b.p.z=b.cz+rz/rr*lim}
  b.p.y=H(b.p.x,b.p.z)+hh+Math.sin(t*2+b.i)*.35;b.g.position.copy(b.p);b.g.rotation.y+=dt;b.s.scale.setScalar(1+Math.sin(t*4+b.i)*.05);
  b.halo.position.set(b.p.x,H(b.p.x,b.p.z)+.08,b.p.z);b.halo.scale.setScalar(1+Math.sin(t*3)*.1);
  if(state==='play'&&!cut&&!me.car&&b.p.distanceTo(me.p.clone().add(new THREE.Vector3(0,1,0)))<1.85)cuCatchBubble(b);
  if(Math.random()<dt*.25&&d<30)floatText('♪',b.p.clone().add(new THREE.Vector3(0,1.2,0)),'#'+CU_COL[b.i].toString(16).padStart(6,'0'))}
}

/* ---------- Épreuve 2 : le dôme à air (dehors pas de son ; dedans, on rejoue les sons dans l’ordre) ---------- */
const DM={on:false,seq:[],step:0,play:-1,pt:0,listen:false,asking:false,said:false,wait:0};
const cuSeqLen=()=>{const r=Math.min(2,CUT.round);return AGE()<=6?[2,3,3][r]:AGE()<=8?[3,4,4][r]:[3,4,5][r]};
function cuDrumOut(){
 const D=CUW.drumOut;burst(D.g.position.clone().add(new THREE.Vector3(0,1,0)),0xbfc6d6,16,3);D.top.position.y=.6;setTimeout(()=>D.top.position.y=.74,180);
 floatText('… (rien !)',D.g.position.clone().add(new THREE.Vector3(0,2.2,0)),'#bfc6d6');
 if(!CUT.drum){CUT.drum=true;save();say('Tu as tapé fort… et rien ! Dehors, sur la Lune, il n’y a pas d’air. Et le son a besoin d’air pour voyager ! Entre dans le dôme : dedans, il y a de l’air.');setObjective()}
 else say('Toujours rien dehors : pas d’air, pas de son ! Entre dans le dôme.');
}
function cuPadFlash(i,snd=true){const P=CUW.pads[i];P.fl=.45;if(snd)CU_SND[i]();burst(P.g.position.clone().add(new THREE.Vector3(0,1.1,0)),CU_COL[i],14,3)}
function cuDomeStart(){
 DM.on=true;DM.listen=false;DM.step=0;const L=cuSeqLen();DM.seq=[];for(let k=0;k<L;k++){let v=rint(0,2);if(k>0&&v===DM.seq[k-1]&&Math.random()<.6)v=(v+1)%3;DM.seq.push(v)}
 DM.play=-1;DM.pt=1.6;
 say(CUT.round===0?`Dedans, il y a de l’air : on entend les sons ! Écoute bien la suite de ${L} sons de Chut, puis frappe les tambours dans le même ordre.`:`Manche ${CUT.round+1} sur 3 : écoute ${L} sons…`);setObjective();
}
function cuDomeReplay(msg){DM.listen=false;DM.step=0;DM.play=-1;DM.pt=1.8;if(msg)say(msg)}
function cuPadHit(i){
 if(!DM.on||!DM.listen||DM.asking)return;cuPadFlash(i);const P=CUW.pads[i];P.top.position.y=.62;setTimeout(()=>P.top.position.y=.74,160);
 if(i!==DM.seq[DM.step]){SFX.no();floatText('Oups !',P.g.position.clone().add(new THREE.Vector3(0,2.6,0)),'#ffb35c');cuDomeReplay('Oups ! Ce n’était pas ce tambour-là. Écoute encore une fois…');return}
 DM.step++;floatText(`${DM.step}/${DM.seq.length}`,P.g.position.clone().add(new THREE.Vector3(0,2.6,0)),'#fff');
 if(DM.step<DM.seq.length)return;
 DM.listen=false;DM.on=false;DM.wait=2;CUT.round++;save();SFX.ok();bigText(`Manche ${CUT.round}/3 !`);for(const Q of CUW.pads)burst(Q.g.position.clone().add(new THREE.Vector3(0,1.5,0)),CU_COL[Q.i],18,4);
 const r=CUT.round;
 if(r===1){DM.asking=true;say('Bravo, tu as bien écouté ! Une question pour gonfler le dôme encore plus…');setTimeout(()=>cuAsk({kind:'m',title:'🥁 Le dôme à air : réponds !'},()=>{DM.asking=false;DM.wait=1}),1500)}
 else if(r===2){say('Super ! Manche 3, la plus longue…')}
 else{DM.asking=true;say('Les trois manches ! Dernière question, et le dôme est à toi.');setTimeout(()=>cuAsk({kind:'sp',title:'🥁 Le dôme à air : écris le mot !'},()=>{DM.asking=false;DM.on=false;DM.wait=99;
  monGiveCrystal(CU,1,CUW.dome.position.clone().add(new THREE.Vector3(0,3,0)),'Le dôme chante ! Épreuve 3 : réveille les trois antennes radio vers le nord. Dehors on n’entend rien… mais la radio, elle, voyage dans le vide !');setObjective()}),1500)}
}
function cuDomeUpd(dt,t){
 if(!IS_MOON)return;const tr=cuTrial();
 CUW.pads.forEach(P=>{P.fl=Math.max(0,P.fl-dt);P.top.material.emissiveIntensity=P.fl>0?1:(tr===2&&DM.listen?.25+Math.sin(t*4+P.i)*.1:.12)});
 CUW.domeSh.material.opacity=.14+(tr===2?Math.sin(t*2)*.03:0);
 if(tr!==2){DM.on=false;return}
 if(state!=='play'||cut)return;
 const inside=cuInDome();if(DM.wait>0)DM.wait-=dt;
 if(!DM.on&&!DM.asking&&DM.wait<=0&&CUT.round<3&&CUT.drum&&inside)cuDomeStart();
 if(DM.on&&!inside&&!DM.asking){DM.on=false;DM.listen=false;say('Tu es sorti du dôme : dehors, on n’entend plus les sons ! Reviens dedans pour continuer.');setObjective();return}
 if(!CUT.drum&&inside&&!DM.said){DM.said=true;say('Attends ! D’abord, frappe le tambour gris dehors, devant le dôme. Écoute bien ce qui se passe…')}
 if(DM.on&&!DM.listen&&!DM.asking){DM.pt-=dt;if(DM.pt<=0){DM.play++;if(DM.play<DM.seq.length){cuPadFlash(DM.seq[DM.play]);DM.pt=AGE()<=6?1:.8}else{DM.listen=true;DM.step=0;say('À toi ! Frappe les tambours avec ton épée, dans le même ordre.')}}}
}

/* ---------- Épreuve 3 : les antennes radio ---------- */
const cuRelayNext=()=>{let best=null,bd=1e9;for(const R of CUW.relays){if(CUT.relay[R.i])continue;const d=Math.hypot(R.x-me.p.x,R.z-me.p.z);if(d<bd){bd=d;best=R}}return best};
function cuRelayWake(R,how){
 if(R.st!=='sleep'||R.asking||CUT.relay[R.i])return;R.st='fly';R.asking=true;const p0=R.R.g.position.clone();const a=Math.random()*Math.PI*2;
 R.tw={a:p0,b:new THREE.Vector3(R.x+Math.sin(a)*14,H(R.x+Math.sin(a)*14,R.z+Math.cos(a)*14),R.z+Math.cos(a)*14),t:0};SFX.boing();MSFX.boingc();
 floatText(pick(['Boiiing !','Hein ? Quoi ?','Je n’entendais rien !']),p0.clone().add(new THREE.Vector3(0,2.2,0)),'#ffe14d');
 const k=CUT.relay.filter(Boolean).length;
 say(k===0?'Le Rebondobot dormait sur l’antenne : il n’a rien entendu, dehors il n’y a pas d’air ! L’antenne se redresse… Un message radio arrive !':'L’antenne se redresse… Krrr… un message radio !');
 setTimeout(()=>{MSFX.crackle();R.up=.001},700);
 setTimeout(()=>cuAsk({kind:'m',M:cuRadioQ(R.i),title:`📻 Antenne ${k+1}/3 : message radio`,intro:'Krrr… La radio voyage même dans le vide de l’espace !'},()=>{R.asking=false;CUT.relay[R.i]=true;save();MSFX.bipr();
  const n=CUT.relay.filter(Boolean).length;
  if(n>=3)setTimeout(()=>monGiveCrystal(CU,2,new THREE.Vector3(R.x,R.top+3,R.z),''),600);
  else say(`Message reçu ! Encore ${3-n} antenne${3-n>1?'s':''}. Saute sur le rocher suivant !`);setObjective()}),2600);
}

/* ---------- Le film d’annonce (~21 s) ---------- */
let cuLaughB=null;
function chutIntro(){
 const v=(x,y,z)=>new THREE.Vector3(x,y,z);const C=CUM;const HP=me.p.clone();const yaw=me.yaw;
 const fw=v(Math.sin(yaw),0,Math.cos(yaw)),sd=v(fw.z,0,-fw.x);
 const CP=HP.clone().addScaledVector(fw,7).addScaledVector(sd,3);CP.y=H(CP.x,CP.z);// Chut arrive ici
 const RIM=HP.clone().addScaledVector(fw,16).addScaledVector(sd,6);RIM.y=H(RIM.x,RIM.z);
 C.g.visible=false;C.sil(true);C.setVis(1);C.g.position.copy(RIM);C.g.rotation.y=Math.atan2(HP.x-RIM.x,HP.z-RIM.z);C.jarSnd(0);C.laugh.visible=false;
 const bp=()=>HP.clone().addScaledVector(sd,-1.1).add(v(0,2.4,0));
 cuLaughB=new THREE.Mesh(new THREE.SphereGeometry(.28,12,10),glowM(0xfff27a));cuLaughB.visible=false;scene.add(cuLaughB);
 let hopT=0,sucked=false;
 const hopTo=(to,dt,sp)=>{const d=to.clone().sub(C.g.position);d.y=0;const L=d.length();if(L>.2){C.g.rotation.y+=angDiff(C.g.rotation.y,Math.atan2(d.x,d.z))*Math.min(1,dt*4);C.g.position.addScaledVector(d.normalize(),Math.min(L,dt*sp))}C.g.position.y=H(C.g.position.x,C.g.position.z)};
 playFilm([
  {d:4.4,on(){say('Bip : « Tu connais la blague ? Pourquoi la Lune ne prend jamais de dessert ? Parce qu’elle est déjà pleine ! Hi hi hi ! Ha ha ha ! »');setTimeout(MSFX.hihi,2600);setTimeout(MSFX.haha,3200)},
   upd(k,dt){const t=performance.now()/1000;bip.position.copy(bp()).add(v(0,Math.abs(Math.sin(t*9))*.15,0));bip.rotation.z=Math.sin(t*12)*.15},
   cam:k=>[HP.clone().addScaledVector(fw,-4).addScaledVector(sd,4).add(v(0,2.6,0)),bp().add(v(0,-.6,0))],snap:true},
  {d:4.6,on(){C.g.visible=true;MSFX.chut();film.shake=.1;setTimeout(()=>{C.sil(false);bigText('Chut !');MSFX.chut();burst(C.g.position.clone().add(v(0,2.5,0)),0xc9b8ff,40,6)},1500);
    say('Chhhhhut ! Une petite boule de poils avec des oreilles géantes… C’est Chut, le voleur de sons !')},
   upd(k,dt){const t=performance.now()/1000;hopTo(CP,dt,k<.35?0:4.5);C.anim(dt,t,{hop:k>.35?5:0,hopH:1.1,listen:1});bip.position.copy(bp());bip.rotation.z=0},
   cam:k=>[CP.clone().addScaledVector(fw,-6).addScaledVector(sd,-5).add(v(0,3,0)),C.g.position.clone().add(v(0,1.6,0))],snap:true},
  {d:5.4,on(){say('Il ouvre son bocal… SLURP ! Il aspire le rire de Bip !');setTimeout(()=>{if(!cuLaughB)return;/* film passé entre-temps */MSFX.suck();sucked=true;cuLaughB.visible=true;cuLaughB.position.copy(bp())},900);
    setTimeout(()=>{say('Bip : « Hi hi… » … Oh non ! Je ris… et rien ne sort ! Je ris en silence !');floatText('🤭 … … …',bp().add(v(0,.8,0)),'#fff27a');MSFX.chut()},3000)},
   upd(k,dt){const t=performance.now()/1000;C.anim(dt,t,{listen:1,shh:false});const jp=C.jar.getWorldPosition(v(0,0,0));
    if(sucked&&cuLaughB.visible){cuLaughB.position.lerp(jp,Math.min(1,dt*3));if(cuLaughB.position.distanceTo(jp)<.4){cuLaughB.visible=false;C.laugh.visible=true;burst(jp,0xfff27a,20,3)}}
    const sh=k>.55;bip.position.copy(bp()).add(v(sh?Math.sin(t*40)*.08:0,sh?Math.abs(Math.sin(t*14))*.2:0,0));bip.rotation.z=sh?Math.sin(t*20)*.3:0},
   cam:k=>{const m=CP.clone().lerp(bp(),.5);return[m.clone().addScaledVector(fw,-5).addScaledVector(sd,-3.5).add(v(0,.8,0)),m.add(v(0,.6,0))]},snap:true},
  {d:3.8,on(){say('Il aspire aussi le « ding » de la Comète et le « bip » de la radio… puis il file en sautant comme un kangourou ! Oh, des bulles de sons tombent dans les cratères !');MSFX.suck();
    setTimeout(()=>{C.jarSnd(3);MSFX.hihi()},700)},
   upd(k,dt){const t=performance.now()/1000;const dir=v(CUW.A[0]-CP.x,0,CUW.A[1]-CP.z).normalize();
    hopTo(CP.clone().addScaledVector(dir,40),dt,k<.2?0:9);C.anim(dt,t,{hop:k>.2?4:0,hopH:2.2});bip.position.copy(bp());bip.rotation.z=Math.sin(t*20)*.2;
    if(k>.3&&Math.random()<dt*3)burst(C.g.position.clone().add(v(0,2,0)),pick(CU_COL),8,3)},
   cam:k=>[HP.clone().addScaledVector(fw,-3).add(v(0,4,0)),C.g.position.clone().add(v(0,1.5,0))]},
  {d:3.4,on(){C.setVis(1);C.g.position.copy(cuA().addScaledVector(CUW.fwd,-4));C.g.rotation.y=Math.atan2(CUW.fwd.x,CUW.fwd.z);C.jarSnd(3);C.laugh.visible=true;
    say('Le voilà dans son cratère, au nord. Épreuve 1 : attrape les trois bulles de sons dans les cratères !')},
   upd(k,dt){const t=performance.now()/1000;C.anim(dt,t,{listen:1})},
   cam:k=>{const A=cuA();const a=Math.atan2(CUW.fwd.x,CUW.fwd.z)+.4-k*.4;return[A.clone().add(v(Math.sin(a)*30,11+k*3,Math.cos(a)*30)),A.clone().addScaledVector(CUW.fwd,-4).add(v(0,2,0))]},snap:true}
 ],()=>{if(cuLaughB){scene.remove(cuLaughB);cuLaughB=null}C.sil(false);bip.rotation.z=0;CU.s.film=true;save();CU.start();setObjective();
  setTimeout(()=>{if(state==='play'&&!cut)say('Suis le rayon de lumière jusqu’au premier cratère. Les bulles flottent : saute dedans pour les attraper !')},400)});
}
CU.ready=()=>IS_MOON&&WS.intro&&monAfter(MR)&&!tour.on&&!boss.on&&!cine.on;
CU.intro=()=>chutIntro();

/* ---------- Placement selon l’avancée ---------- */
function cuPlace(){
 if(!IS_MOON)return;const C=CUM;const fr=CU.s.friend;C.g.scale.setScalar(1.25);C.sil(false);C.setVis(1);C.stars.visible=false;
 if(!CU.s.film){C.g.visible=false;return}
 C.g.visible=true;C.jarSnd(fr?0:3);C.laugh.visible=!fr;
 const p=fr?cuA().addScaledVector(CUW.fwd,-3).addScaledVector(CUW.side,3):cuA().addScaledVector(CUW.fwd,-4);p.y=H(p.x,p.z);C.g.position.copy(p);C.g.rotation.y=Math.atan2(CUW.fwd.x,CUW.fwd.z);
}
CU.start=()=>{
 if(!IS_MOON)return;const fr=CU.s.friend,L=CUW.lair;const st=CU.s.film&&!fr;
 CUW.bubs.forEach(b=>{b.asking=false;b.g.visible=false;b.halo.visible=false});
 DM.on=false;DM.listen=false;DM.asking=false;
 CUW.relays.forEach(R=>{const done=fr||CU.s.crys[2]||CUT.relay[R.i];R.st=done?'gone':'sleep';R.tw=null;R.asking=false;R.R.g.visible=!done&&(CU.s.film||!fr);R.R.g.position.copy(R.home);R.R.g.rotation.x=0;
  R.up=done?1:0;R.mast.rotation.z=done?0:Math.PI/2*.92;R.lamp.material.color.setHex(done?0x52f06b:0x444455)});
 CUW.sils.forEach(b=>{b.asking=false;b.g.visible=false});
 cuClearFight();cuPrintsClear();
 if(fr)L.openDoor(true);else L.close();L.setSlots(monCrys(CU));
 cuPlace();
};
CU.busy=()=>!!(CUW.bubs.some(b=>b.asking)||DM.asking||(DM.on&&!DM.listen)||CUW.relays.some(R=>R.asking)||CUW.sils.some(b=>b.asking));

/* ---------- Session 1 : cibles, carnet, mini-carte ---------- */
CU.trials=()=>[
 {d:CU.s.crys[0],e:'🫧',t:'Attrape les 3 bulles de sons dans les cratères et écris les mots entendus',p:`${CUT.bub.filter(Boolean).length}/3`},
 {d:CU.s.crys[1],e:'🥁',t:'Le dôme à air : le tambour gris dehors (silence !), puis rejoue les sons dedans',p:`${Math.min(3,CUT.round)}/3`},
 {d:CU.s.crys[2],e:'📻',t:'Réveille les 3 antennes radio et lis leurs messages',p:`${CUT.relay.filter(Boolean).length}/3`}];
CU.target=()=>{
 const tr=cuTrial();
 if(tr===1){const b=cuBubNext();if(!b)return null;return[b.p.x,b.p.z,`Épreuve 1 : attrape la bulle de son (saute dedans !) (${CUT.bub.filter(Boolean).length}/3)`]}
 if(tr===2){if(!CUT.drum)return[CUW.drumOut.x,CUW.drumOut.z,'Épreuve 2 : frappe le tambour gris devant le dôme… et écoute bien !'];
  if(DM.on&&DM.listen)return[CUW.D[0],CUW.D[1],`Frappe les tambours dans le même ordre (${DM.step}/${DM.seq.length})`];
  if(DM.on)return[CUW.D[0],CUW.D[1],'Écoute bien la suite de sons…'];
  return[CUW.D[0],CUW.D[1],`Épreuve 2 : entre dans le dôme à air et rejoue les sons (${Math.min(3,CUT.round)}/3)`]}
 if(tr===3){const R=cuRelayNext();if(!R)return null;return[R.x,R.z,`Épreuve 3 : saute sur le rocher et réveille le Rebondobot qui dort sur l’antenne (${CUT.relay.filter(Boolean).length}/3)`]}
 return null;
};
const cuSilNext=()=>CUW.sils.find(b=>!CUT.sil[b.i])||null;
CU.target2=()=>{const b=cuSilNext();if(b)return[b.x,b.z,`Session 2 : éclate les bulles de silence autour du cratère (${CUT.sil.filter(Boolean).length}/3)`];
 return[CUW.A[0],CUW.A[1],'Descends dans le cratère : trouve Chut, même s’il est invisible !']};
CU.map=(c,tx,tz)=>{
 if(!CU.s.film)return;c.font='20px sans-serif';const tr=cuTrial();
 if(tr===1)for(const b of CUW.bubs)if(!CUT.bub[b.i])c.fillText('🫧',tx(b.p.x),tz(b.p.z));
 if(tr===2)c.fillText('🥁',tx(CUW.D[0]),tz(CUW.D[1]));
 if(tr===3)for(const R of CUW.relays)if(!CUT.relay[R.i])c.fillText('📻',tx(R.x),tz(R.z));
 if(monSession(CU)===2)for(const b of CUW.sils)if(!CUT.sil[b.i])c.fillText('💭',tx(b.x),tz(b.z));
 c.fillText(CU.s.friend?'😊':'🤫',tx(CUW.A[0]),tz(CUW.A[1]));
};

/* ---------- Session 2 : les bulles de silence ---------- */
function cuSilPop(b){
 if(b.asking||CUT.sil[b.i])return;b.asking=true;const k0=CUT.sil.filter(Boolean).length;
 MSFX.popbig();burst(b.g.position.clone(),0xc9b8ff,50,7);burst(b.g.position.clone(),0xffffff,20,5);b.g.visible=false;camShake=.2;
 floatText('POP !',b.g.position.clone().add(new THREE.Vector3(0,1.8,0)),'#fff');
 say(k0===0?'POP ! Une bulle de silence ! Dedans, Chut cachait des sons tout neufs. Réponds pour les libérer !':'POP ! Réponds pour libérer les sons !');
 setTimeout(()=>cuAsk({kind:['m','sp','m'][k0],title:`💭 Bulle de silence ${k0+1}/3`},()=>{b.asking=false;CUT.sil[b.i]=true;save();MSFX.ding();
  const k=CUT.sil.filter(Boolean).length;say(k<3?`Les sons reviennent ! Encore ${3-k} bulle${3-k>1?'s':''} de silence.`:'Plus de bulles de silence ! Chut s’est caché dans son cratère… Descends, et ouvre grand les yeux : il est invisible !');setObjective()}),1300);
}
function cuSilUpd(dt,t){
 const on=monSession(CU)===2&&!fight.on;
 for(const b of CUW.sils){const show=on&&!CUT.sil[b.i]&&!b.asking;b.g.visible=show;if(!show)continue;
  b.g.position.set(b.x+Math.sin(t*.7+b.i)*.8,H(b.x,b.z)+b.h+Math.sin(t*1.6+b.i)*.3,b.z+Math.cos(t*.6+b.i)*.8);b.s.scale.setScalar(1+Math.sin(t*3+b.i)*.06);
  if(state==='play'&&!cut&&!me.car&&b.g.position.distanceTo(me.p.clone().add(new THREE.Vector3(0,1,0)))<2.3)cuSilPop(b)}
}

/* ---------- Les coups d’épée et l’Élan pendant les épreuves ---------- */
CU.strike=R=>{
 if(!IS_MOON||me.monHit||fight.on)return false;const tr=cuTrial();
 if(tr===1){for(const b of CUW.bubs)if(b.g.visible&&Math.hypot(b.p.x-me.p.x,b.p.z-me.p.z)<R+1.1&&Math.abs(b.p.y-(me.p.y+1))<2.2){me.monHit=true;cuCatchBubble(b);return true}}
 if(tr===2){const D=CUW.drumOut;if(Math.hypot(D.x-me.p.x,D.z-me.p.z)<R+1.4){me.monHit=true;cuDrumOut();return true}
  if(cuInDome()&&DM.on){let best=null,bd=1e9;for(const P of CUW.pads){const d=Math.hypot(P.x-me.p.x,P.z-me.p.z);if(d<R+1.3&&d<bd){bd=d;best=P}}
   if(best){me.monHit=true;if(DM.listen)cuPadHit(best.i);else floatText('Écoute d’abord !',best.g.position.clone().add(new THREE.Vector3(0,2.4,0)),'#ffe14d');return true}}}
 if(tr===3){for(const Rl of CUW.relays)if(Rl.st==='sleep'&&Math.hypot(Rl.x-me.p.x,Rl.z-me.p.z)<R+2&&me.p.y>Rl.top-1.2){me.monHit=true;cuRelayWake(Rl,'sword');return true}}
 if(monSession(CU)===2){for(const b of CUW.sils)if(b.g.visible&&Math.hypot(b.g.position.x-me.p.x,b.g.position.z-me.p.z)<R+1.4&&Math.abs(b.g.position.y-(me.p.y+1))<2.6){me.monHit=true;cuSilPop(b);return true}}
 return false;
};
CU.force=p=>{
 if(!IS_MOON)return;const tr=cuTrial();
 if(tr===3)for(const Rl of CUW.relays)if(Rl.st==='sleep'&&Math.hypot(Rl.x-p.x,Rl.z-p.z)<7){cuRelayWake(Rl,'force');break}
};

/* ---------- Interactions ---------- */
if(IS_MOON){
 ITEMS.push({pos:()=>new THREE.Vector3(CUW.drumOut.x,0,CUW.drumOut.z),r:2.8,icon:'🥁',label:'Taper',cond:()=>!me.car&&cuTrial()===2&&monCur()===CU,act:()=>cuDrumOut()});
 ITEMS.push({pos:()=>CUM.g.position,r:5,icon:'🤫',label:'Chut',cond:()=>!me.car&&CU.s.film&&!CU.s.friend&&!fight.on&&monSession(CU)===1.5,act:()=>{
  say(`Chhhut… Chut fait la sieste, les oreilles repliées. Son cratère s’ouvrira dans ${monWaitMin(CU)} minute${monWaitMin(CU)>1?'s':''}, ou à ta prochaine visite.`);MSFX.snore()}});
 ITEMS.push({pos:()=>CUM.g.position,r:5,icon:'🤫',label:'Chut',cond:()=>!me.car&&CU.s.friend&&!fight.on&&!tour.on&&CUM.g.visible,act:()=>{
  CUM.sq=1;const i=rint(0,2);setTimeout(()=>CU_SND[i](),300);
  say(pick(['Chut : « Chhhut… écoute ! Dehors, sur la Lune, il n’y a pas d’air : le son ne peut pas voyager. Alors je garde mes sons dans mon bocal plein d’air ! »','Chut : « Tu sais pourquoi les astronautes ont une radio ? Parce que dehors, sur la Lune, ils ne s’entendraient pas, même en criant ! »','Chut : « Pardon pour le rire de Bip ! C’était le plus joli son de toute la Lune… »','Chut : « Mets mon casque radio : Bip aura une voix toute rigolote ! »']))}});
}

/* ---------- Session 2 : le combat, en 3 phases (Chut est invisible) ---------- */
const CUF={grace:0,p:new THREE.Vector3(),yaw:0,vis:1,want:1,goal:null,step:0,giggle:0,pile:-1,hid:false,shotT:0,back:0,flash:0,introT:0,said:false};
function cuClearFight(){for(const s of CUW.shots)scene.remove(s.b.g);CUW.shots.length=0;CUW.piles.forEach(P=>{P.m.visible=false});if(CUW.ring)CUW.ring.visible=false}
function cuWalk(dt,to,sp){const d=to.clone().sub(CUF.p);d.y=0;const L=d.length();if(L>.15){const s=Math.min(L,dt*sp);CUF.p.addScaledVector(d.normalize(),s);CUF.yaw+=angDiff(CUF.yaw,Math.atan2(d.x,d.z))*Math.min(1,dt*6);CUF.step+=s;
  if(CUF.step>.8){CUF.step=0;cuPrint(CUF.p.x,CUF.p.z,CUF.yaw)}}CUF.p.y=H(CUF.p.x,CUF.p.z);return L}
const cuRandIn=(r)=>{const A=cuA();const a=Math.random()*Math.PI*2,d=Math.sqrt(Math.random())*r;return A.add(new THREE.Vector3(Math.sin(a)*d,0,Math.cos(a)*d))};
function cuFound(txt){
 // il éternue de surprise : un nuage de poussière, et on le voit !
 CUF.want=1;CUF.vis=1;CUM.setVis(1);CUM.sq=1.3;MSFX.achou();camShake=.3;
 const hp=CUF.p.clone().add(new THREE.Vector3(0,1.5,0));burst(hp,0xd8d8e0,50,6);burst(hp,0xc9b8ff,20,4);floatText('ATCHOU-CHUT !',hp.clone().add(new THREE.Vector3(0,2,0)),'#c9b8ff');
 fightStun(txt);
}
function cuShot(){const i=rint(0,2);const b=cuBubble(CU_COL[i],.55,['🔔','📻','🌀'][i]);const from=CUF.p.clone().add(new THREE.Vector3(0,2.2,0));b.g.position.copy(from);scene.add(b.g);
 const d=me.p.clone().sub(from);d.y=0;const L=d.length()||1;const sp=AGE()<=6?5:6.5;CUW.shots.push({b,i,st:'go',v:new THREE.Vector3(d.x/L*sp,0,d.z/L*sp),t:0,dur:L/sp,life:L/sp+1.6,y0:from.y});CU_SND[i]();
 floatText(['Ding !','Bip !','Boing !'][i],from.clone().add(new THREE.Vector3(0,.8,0)),'#'+CU_COL[i].toString(16).padStart(6,'0'))}
const cuPileWithChut=()=>CUW.piles[CUF.pile];
function cuPoke(P){
 P.flat=.6;burst(new THREE.Vector3(P.x,H(P.x,P.z)+1,P.z),0xc0c0c8,30,5);SFX.poof();
 if(P.i===CUF.pile&&CUF.hid){CUF.hid=false;CUF.p.set(P.x,H(P.x,P.z),P.z);cuFound('Il était caché dans la poussière ! Elle le chatouille : ATCHOU ! Vite, frappe Chut avec ton épée !');return}
 floatText(pick(['Pouf ! Personne…','Vide !','Raté, pas ici !']),new THREE.Vector3(P.x,H(P.x,P.z)+2.4,P.z),'#d8d8e0');
}
CU.fight={
 pos:()=>CUF.p,rad:()=>1.25,
 hint:()=>fight.mode==='stun'?'Vite, frappe Chut avec ton épée !':fight.mode==='q'?'Réponds pour recharger ton épée':fight.mode==='intro'?'Chut sort de sa grotte…':CU.fight.phases[fight.ph].hint,
 start(){const L=CUW.lair;L.openDoor();CUM.g.visible=true;CUM.setVis(1);CUM.jarSnd(3);CUM.laugh.visible=true;CUF.p.copy(cuA().addScaledVector(CUW.fwd,-13));CUF.yaw=Math.atan2(CUW.fwd.x,CUW.fwd.z);CUF.introT=0;CUW.ring.visible=true;
  say('Chut : « Chhhut ! Mes sons sont à moi ! Tu ne me trouveras jamais… » Il devient invisible !',true)},
 stun(on){if(on){CUW.shots.forEach(s=>scene.remove(s.b.g));CUW.shots.length=0}},
 ouch(){CUM.sq=1;MSFX.hihi();floatText(pick(['Aïe, mes oreilles !','Hi hi, ça chatouille !','Chhh… pas juste !']),CUF.p.clone().add(new THREE.Vector3(0,3.4,0)),'#c9b8ff')},
 upd(dt,t){
  if(fight.mode==='win')return;
  const C=CUM;const st=fight.mode==='stun'||fight.mode==='q';
  if(fight.mode==='intro'){CUF.introT+=dt;cuWalk(dt,cuA(),3);if(CUF.introT>4)fightPhase()}
  if(st)CUF.want=1;
  CUF.vis+=(CUF.want-CUF.vis)*Math.min(1,dt*4);if(CUF.flash>0){CUF.flash-=dt;C.setVis(Math.max(CUF.vis,.85))}else C.setVis(CUF.vis<.03?0:CUF.vis);
  C.g.position.copy(CUF.p);if(st){C.g.rotation.y+=angDiff(C.g.rotation.y,Math.atan2(me.p.x-CUF.p.x,me.p.z-CUF.p.z))*Math.min(1,dt*3)}else C.g.rotation.y=CUF.yaw;
  C.g.visible=!(fight.ph===1&&CUF.hid&&fight.mode==='act');
  C.anim(dt,t,{dizzy:st,walk:!st,hop:0,listen:!st,sneeze:C.sq>0});
  C.jar.visible=st||fight.ph===2||CUF.vis>.5;
  if(st&&Math.random()<dt*.6)floatText(pick(['Atchou…','Ça tourne…','Chhh…']),CUF.p.clone().add(new THREE.Vector3(0,3.2,0)),'#c9b8ff');
  // les tas de poussière (phase 2)
  CUW.piles.forEach(P=>{P.flat=Math.max(0,P.flat-dt);const w=P.i===CUF.pile&&CUF.hid&&fight.mode==='act'?P.wob:0;P.m.scale.set(1+w*.12,.7*(1-P.flat*.6)+w*.15,1+w*.12)});
  // les sons lancés (phase 3)
  for(let i=CUW.shots.length-1;i>=0;i--){const s=CUW.shots[i];s.t+=dt;s.b.g.rotation.y+=dt*3;
   if(s.st==='go'){s.b.g.position.addScaledVector(s.v,dt);const gy=H(s.b.g.position.x,s.b.g.position.z)+1;const q=Math.min(1,s.t/s.dur);s.b.g.position.y=lerp(s.y0,gy,q)+Math.sin(q*Math.PI)*2;
    if(state==='play'&&s.b.g.position.distanceTo(me.p.clone().add(new THREE.Vector3(0,1,0)))<1.1&&me.inv<=0){me.v.x=s.v.x*1.2;me.v.z=s.v.z*1.2;me.v.y=4;me.ground=false;me.inv=1;CU_SND[s.i]();
     floatText('Boing !',me.p.clone().add(new THREE.Vector3(0,2.2,0)),'#fff');burst(s.b.g.position.clone(),CU_COL[s.i],20,4);scene.remove(s.b.g);CUW.shots.splice(i,1);
     if(!CUF.said){CUF.said=true;say('Boing ! Frappe le son avec ton épée juste avant qu’il arrive, pour le renvoyer à Chut !')}continue}
    if(s.t>s.life){burst(s.b.g.position.clone(),CU_COL[s.i],10,3);scene.remove(s.b.g);CUW.shots.splice(i,1)}}
   else{const tgt=CUF.p.clone().add(new THREE.Vector3(0,1.5,0));const d=tgt.sub(s.b.g.position);const L=d.length();s.b.g.position.addScaledVector(d.normalize(),Math.min(L,dt*16));
    if(L<1.3){scene.remove(s.b.g);CUW.shots.splice(i,1);CUF.back++;CUF.flash=1;CU_SND[s.i]();burst(CUF.p.clone().add(new THREE.Vector3(0,1.6,0)),CU_COL[s.i],30,6);const need=AGE()<=6?2:3;
     floatText(`Paf ! ${CUF.back}/${need}`,CUF.p.clone().add(new THREE.Vector3(0,3.4,0)),'#'+CU_COL[s.i].toString(16).padStart(6,'0'));
     if(CUF.back>=need&&fight.mode==='act')cuFound('Ses propres sons lui chatouillent les oreilles : ATCHOU ! Vite, frappe Chut avec ton épée !');else if(CUF.back===1)say(`Touché ! On l’a vu ! Encore ${need-1} !`)}}}
 },
 phases:[
  {intro:'Phase 1 : Chut est invisible ! Mais ses pieds laissent des empreintes qui brillent. Suis-les et attrape-le !',hint:'Suis les empreintes qui brillent jusqu’à Chut',nope:'Il est invisible ! Suis ses empreintes…',
   begin(){CUF.want=0;CUF.goal=cuRandIn(9);CUF.grace=2;cuClearFight();CUW.ring.visible=true},again(){CUF.want=0;CUF.goal=cuRandIn(9);CUF.grace=2.6;CUW.ring.visible=true},
   upd(dt,t){const d=Math.hypot(me.p.x-CUF.p.x,me.p.z-CUF.p.z);const A=cuA();if(CUF.grace>0)CUF.grace-=dt;
    if(d<6&&d>.01){// il s’enfuit doucement (plus lent que le chevalier)
     const sp=CUF.grace>0?4.6:AGE()<=6?1.9:2.5;const away=new THREE.Vector3(CUF.p.x-me.p.x,0,CUF.p.z-me.p.z).normalize();let to=CUF.p.clone().addScaledVector(away,3);
     const r=Math.hypot(to.x-A.x,to.z-A.z);if(r>9.5){const tg=new THREE.Vector3(-(to.z-A.z),0,to.x-A.x).normalize();to=A.clone().add(new THREE.Vector3(to.x-A.x,0,to.z-A.z).setLength(9)).addScaledVector(tg,(Math.sin(CUF.yaw)>0?1:-1)*3)}
     cuWalk(dt,to,sp)}
    else{if(!CUF.goal||cuWalk(dt,CUF.goal,1.5)<.5)CUF.goal=cuRandIn(9)}
    CUF.giggle-=dt;if(CUF.giggle<=0){CUF.giggle=AGE()<=6?3:4.5;if(d<25){MSFX.hihi();floatText('hi hi…',CUF.p.clone().add(new THREE.Vector3(0,2.6,0)),'#c9b8ff')}}
    if(d<2.5&&state==='play'&&CUF.grace<=0)cuFound('Tu l’as trouvé ! Surpris, il éternue de la poussière : ATCHOU ! On le voit ! Vite, frappe-le avec ton épée !')}},
  {intro:'Phase 2 : Chut se cache dans un tas de poussière ! Regarde quel tas bouge, puis frappe-le avec ton épée ou souffle dessus avec ton Élan.',hint:'Trouve le tas de poussière qui bouge et frappe-le',nope:'Il se cache dans un tas de poussière !',
   begin(){cuClearFight();CUW.ring.visible=true;CUW.piles.forEach(P=>{P.m.visible=true;P.flat=0});this.again()},
   again(){CUF.want=0;CUF.hid=false;CUW.piles.forEach(P=>P.m.visible=true);let k;do{k=rint(0,3)}while(k===CUF.pile&&Math.random()<.85);CUF.pile=k;CUF.giggle=1.5},
   upd(dt,t){const P=cuPileWithChut();if(!P)return;
    if(!CUF.hid){if(cuWalk(dt,new THREE.Vector3(P.x,0,P.z),3.2)<.6){CUF.hid=true;burst(new THREE.Vector3(P.x,H(P.x,P.z)+1,P.z),0xc0c0c8,14,3)}}
    else{CUF.p.set(P.x,H(P.x,P.z),P.z);CUF.giggle-=dt;P.wob=Math.max(0,P.wob-dt*1.5);if(CUF.giggle<=0){CUF.giggle=AGE()<=6?1.8:2.6;P.wob=1;MSFX.hihi();floatText('hi hi…',new THREE.Vector3(P.x,H(P.x,P.z)+2.2,P.z),'#c9b8ff')}}},
   strike(R){let best=null,bd=1e9;for(const P of CUW.piles){const d=Math.hypot(P.x-me.p.x,P.z-me.p.z);if(d<R+1.6&&d<bd){bd=d;best=P}}if(!best)return false;me.monHit=true;cuPoke(best);return true},
   force(p){for(const P of CUW.piles)if(Math.hypot(P.x-p.x,P.z-p.z)<7.5){cuPoke(P);if(fight.mode!=='act')break}}},
  {intro:'Phase 3 : Chut te lance les sons de son bocal ! Frappe-les avec ton épée pour les lui renvoyer.',hint:'Renvoie les sons à Chut avec ton épée',nope:'Renvoie-lui d’abord ses sons !',
   begin(){cuClearFight();CUW.ring.visible=true;CUF.want=0;CUF.back=0;CUF.shotT=1.5;CUF.goal=null},again(){CUF.want=0;CUF.back=0;CUF.shotT=1.8;CUW.shots.forEach(s=>scene.remove(s.b.g));CUW.shots.length=0},
   upd(dt,t){const A=cuA();const a=t*.35;cuWalk(dt,A.clone().add(new THREE.Vector3(Math.sin(a)*8,0,Math.cos(a)*8)),3);
    CUF.shotT-=dt;if(CUF.shotT<=0&&state==='play'&&!CUW.shots.some(s=>s.st==='go')){CUF.shotT=AGE()<=6?3.4:2.6;cuShot()}},
   strike(R){let best=null,bd=1e9;for(const s of CUW.shots){if(s.st!=='go')continue;const d=Math.hypot(s.b.g.position.x-me.p.x,s.b.g.position.z-me.p.z);if(d<R+1.6&&d<bd){bd=d;best=s}}
    if(!best)return false;me.monHit=true;best.st='back';SFX.hit();burst(best.b.g.position.clone(),0x9ff3ff,20,5);floatText('Renvoyé !',best.b.g.position.clone().add(new THREE.Vector3(0,1.2,0)),'#9ff3ff');return true}}
 ],
 win(done){
  cuClearFight();CUF.want=1;CUM.setVis(1);CUM.sq=1.6;MSFX.achou();camShake=.6;cuPrintsClear();
  const hp=CUF.p.clone().add(new THREE.Vector3(0,2,0));burst(hp,0xd8d8e0,80,8);
  setTimeout(()=>{floatText('ATCHOUUU-CHUT !',hp.clone().add(new THREE.Vector3(0,2.5,0)),'#c9b8ff');bigText('Trouvé !');MSFX.popbig()},500);
  // le bocal s’ouvre : tous les sons s’envolent… et le rire de Bip revient !
  setTimeout(()=>{CUM.jarSnd(0);CUM.laugh.visible=false;[0,1,2].forEach(i=>setTimeout(()=>{CU_SND[i]();burst(hp.clone().add(new THREE.Vector3(0,1+i*.5,0)),CU_COL[i],40,7)},i*450))},1500);
  setTimeout(()=>{MSFX.haha();burst(bip.position.clone(),0xfff27a,50,5);floatText('HA HA HA !',bip.position.clone().add(new THREE.Vector3(0,.8,0)),'#fff27a');cuBipShake=3},3200);
  CU.s.friend=true;CU.s.date=today();SAVE.stars+=25;{const prevHat=Q.cos.hat;giveCostume('casqueradio');Q.cos.hat=prevHat;applyCostumes()}// le casque va dans la garde-robe, sans être mis d'office
  save();updHUD();
  say('Chut (tout poussiéreux) : « Atchou… Pardon, Chevalier ! Dehors, sur la Lune, je n’entends jamais rien. Je voulais juste écouter de jolis sons… Tiens, je te les rends tous ! »',true);
  setTimeout(()=>say('Bip : « HA HA HA ! Hi hi hi ! Mon rire est revenu ! Ha ha… je n’arrive plus à m’arrêter ! HA HA HA ! »'),5200);
  setTimeout(()=>fadeTo(()=>{const A=cuA();me.p.copy(A.clone().addScaledVector(CUW.fwd,3));me.p.y=H(me.p.x,me.p.z);me.v.set(0,0,0);me.yaw=Math.atan2(-CUW.fwd.x,-CUW.fwd.z);hero.g.position.copy(me.p);hero.g.rotation.y=me.yaw},()=>cuRewardFilm(done)),10500);
 }
};
// la question de la phase (au niveau normal de l’enfant) : épeler, calculer, épeler
CU.fightAsk=onOk=>cuAsk({kind:['sp','m','sp'][fight.ph]||'m',title:'⚡ Recharge ton épée : réponds juste !'},onOk);

/* ---------- La récompense : le rire de Bip revient, le casque radio ---------- */
function cuRewardFilm(done){
 const v=(x,y,z)=>new THREE.Vector3(x,y,z);const C=CUM;const A=cuA();
 const CP=A.clone().addScaledVector(CUW.fwd,-1.5);CP.y=H(CP.x,CP.z);C.g.visible=true;C.setVis(1);C.g.position.copy(CP);C.g.rotation.y=Math.atan2(me.p.x-CP.x,me.p.z-CP.z);C.jarSnd(0);C.laugh.visible=false;
 const bpos=()=>me.p.clone().add(v(-.9,2.4,0));
 playFilm([
  {d:5,on(){MSFX.haha();say('Bip : « Ha ha ha ! Merci, Chut ! Écoute, chevalier : sur la Lune, dehors, on n’entendrait même pas mon rire. Il n’y a pas d’air ! Mais avec la radio, si ! »')},
   upd(k,dt){const t=performance.now()/1000;C.anim(dt,t,{happy:1,wave:1,hop:3,hopH:.5});bip.position.copy(bpos()).add(v(0,Math.abs(Math.sin(t*9))*.25,0));bip.rotation.z=Math.sin(t*12)*.25},
   cam:k=>{const m=CP.clone().lerp(me.p,.5);return[m.clone().addScaledVector(CUW.fwd,7).addScaledVector(CUW.side,4).add(v(0,3,0)),m.add(v(0,1.4,0))]},snap:true},
  {d:5.2,on(){applyCostumes();burst(me.p.clone().add(v(0,2,0)),0xc9b8ff,40,5);SFX.power();say('Chut te donne son casque radio ! Quand tu le portes, Bip a une voix toute rigolote. Écoute !');
    setTimeout(()=>speak('Bip bip ! Coucou ! Je parle comme une souris de l’espace !'),3300)},
   upd(k,dt){const t=performance.now()/1000;C.anim(dt,t,{happy:1});hero.g.position.copy(me.p);bip.position.copy(bpos());bip.rotation.z=0},
   cam:k=>{const a=me.yaw+Math.PI*.15+k*.5;return[me.p.clone().add(v(Math.sin(a)*4.5,2.4,Math.cos(a)*4.5)),me.p.clone().add(v(0,1.6,0))]},snap:true},
  {d:3.6,on(){SFX.win();bigText('Chut est ton ami !');[0,1,2].forEach(i=>setTimeout(()=>{CU_SND[i]();burst(CP.clone().add(v(0,3+i,0)),CU_COL[i],40,7)},i*500))},
   upd(k,dt){const t=performance.now()/1000;C.anim(dt,t,{happy:1,wave:1});bip.position.copy(bpos())},
   cam:k=>[A.clone().addScaledVector(CUW.fwd,16).add(v(0,7,0)),CP.clone().add(v(0,1.5,0))],snap:true}
 ],()=>{bip.rotation.z=0;cuPlace();
  showFriendCard(CU,()=>showTeaser(CU.next,()=>{done();
   say(WS.boss?'Chut est ton ami : il écoute la Lune près de son cratère. Mets son casque radio dans ta garde-robe pour la voix rigolote de Bip !':'Chut est ton ami ! Il reste à trouver les trois cristaux de lune pour éteindre le bouclier du Capitaine Grisaille.')}))});
}

/* ---------- Mise à jour ---------- */
let cuIdle=0,cuSnoreT=0;
CU.upd=(dt,t)=>{
 if(!IS_MOON)return;const tr=cuTrial();const C=CUM;
 cuPrintsUpd(dt);
 if(cuBipShake>0){cuBipShake-=dt;bip.position.y+=Math.abs(Math.sin(t*16))*.06;bip.rotation.z=Math.sin(t*24)*.25*Math.min(1,cuBipShake);if(cuBipShake<=0)bip.rotation.z=0}
 // les Rebondobots des antennes : ils ronflent… et s’envolent
 for(const R of CUW.relays){if(R.st==='fly'&&R.tw){R.tw.t+=dt;const q=Math.min(1,R.tw.t/1.6);R.R.g.position.lerpVectors(R.tw.a,R.tw.b,q);R.R.g.position.y+=Math.sin(q*Math.PI)*7;R.R.g.rotation.x+=dt*8;if(q>=1){R.st='gone';R.R.g.visible=false;burst(R.tw.b.clone().add(new THREE.Vector3(0,1,0)),0xffe14d,20,4);SFX.poof()}}
  else if(R.st==='sleep'){R.R.b.rotation.z=Math.sin(t*1.5+R.i)*.15;R.R.eyeM.color.setHex(0x8a86a0);if(tr===3&&Math.random()<dt*.3&&cuNear([R.x,R.z],30))floatText('Z z z',R.R.g.position.clone().add(new THREE.Vector3(0,2.2,0)),'#c9b8ff')}
  if(R.up>0&&R.up<1){R.up=Math.min(1,R.up+dt*.9);R.mast.rotation.z=Math.PI/2*.92*(1-R.up)}
  R.lamp.material.color.setHex(CUT.relay[R.i]||CU.s.friend?0x52f06b:R.up>0?(Math.sin(t*10)>0?0xffe14d:0x444455):0x444455);
  if(R.up>=1)R.dish.rotation.z=Math.sin(t*.8+R.i)*.3}
 if(film.on)return;
 cuBubUpd(dt,t);cuDomeUpd(dt,t);cuSilUpd(dt,t);
 if(fight.on)return;
 const L=CUW.lair;if(!CU.s.friend)L.setSlots(monCrys(CU));L.glow.material.opacity=.18+Math.sin(t*3)*.08;
 if(CU.s.film&&!CU.s.friend){const se=monSession(CU);C.setVis(1);C.g.visible=true;
  if(se===1.5){C.anim(dt,t,{sleep:1});cuSnoreT+=dt;if(cuSnoreT>4&&cuNear(CUW.A,40)){cuSnoreT=0;MSFX.snore();floatText('Z z z…',C.g.position.clone().add(new THREE.Vector3(0,3.2,0)),'#c9b8ff')}}
  else{C.anim(dt,t,{listen:1});if(Math.random()<dt*.15&&cuNear(CUW.A,35)){MSFX.chut();floatText(pick(['Chhhut !','Mes sons !','Hi hi…']),C.g.position.clone().add(new THREE.Vector3(0,3.2,0)),'#c9b8ff')}}}
 else if(CU.s.friend){C.anim(dt,t,{happy:1,wave:cuNear(CUW.A,25),listen:1});cuIdle+=dt;if(cuIdle>15&&state==='play'&&cuNear(CUW.A,40)){cuIdle=0;C.sq=.8;CU_SND[rint(0,2)]();floatText(pick(['Coucou !','Écoute ça !','Chhh… hi hi !']),C.g.position.clone().add(new THREE.Vector3(0,3.2,0)),'#fff')}}
 // session 2 : une fois les bulles de silence éclatées, on descend dans le cratère
 if(CU.s.film&&!CU.s.friend&&state==='play'&&!cut&&monSession(CU)===2&&!cuSilNext()&&cuNear(CUW.A,10)&&!me.car)fightStart(CU);
};

/* ---------- Boss du jour : Chut rejoint le Professeur Tourbillon sur la Lune (à tour de rôle) ---------- */
CU.daily={n:'Chut',e:'🤫',ball:0xc9b8ff,
 hello:'Chut : « Chhhut ! Aujourd’hui, c’est moi le boss du jour ! » Attends qu’il ait le tournis, puis frappe !',
 stun:['Chut a le tournis ! Vite, frappe !','ATCHOU ! Il a éternué ! Maintenant !','Ses oreilles tournent ! Vas-y !'],win:'Chut s’envole en riant : « Hi hi, bien joué, Chevalier ! »',
 hitT:'Frappe Chut, il a le tournis !',waitT:'Chut : attends qu’il ait le tournis',goT:'Va jouer avec Chut, le boss du jour',stepT:'Bats Chut, le boss du jour : frappe-le quand il a le tournis',
 G:null,make(){if(!this.G){const C=makeChut();C.g.scale.setScalar(1.3);C.jarSnd(3);C.laugh.visible=false;this.G=C}return this.G},
 upd(dt,t,phase){const C=this.G;if(!C)return;C.anim(dt,t,{dizzy:phase==='dizzy',hop:phase==='spin'||phase==='flee'?5:0,hopH:.9,happy:phase==='dizzy',listen:phase==='spin'});
  if(phase==='spin')C.g.rotation.y+=dt*9;else C.g.rotation.y=Math.atan2(me.p.x-tm.p.x,me.p.z-tm.p.z);
  if(phase==='dizzy'&&Math.random()<dt*.8){MSFX.hihi();floatText('Hi hi !',tm.p.clone().add(new THREE.Vector3(0,4,0)),'#c9b8ff')}}};
jeuTest({CUT,CUW,CUM,CUF,DM,cuCatchBubble,cuDrumOut,cuPadHit,cuRelayWake,cuSilPop,cuPoke,cuFound,cuRadioQ,get cuTrial(){return cuTrial()}});
