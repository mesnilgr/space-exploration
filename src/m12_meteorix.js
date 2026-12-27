/* ================= JOUR 12 : MÉTÉORIX, LA PLUIE DE CAILLOUX VIVANTE (la Lune) =================
   Personnage original : une grosse boule de roche grise, couverte de petits cratères, avec des fissures orange qui
   brillent, deux grands yeux, des sourcils en cailloux et une queue de feu quand elle fonce. Elle traîne derrière elle
   une ribambelle de Caillounets, ses petits cailloux vivants.
   Gag : chaque caillou crie « Pardon ! » en tombant (ils sont très polis… mais très maladroits).
   Annonce : Bip montre ses trois dômes-serres (des fraises de l’espace !). Une pluie de Caillounets tombe :
             « Pardon ! Pardon ! ». Puis BOUM : Météorix atterrit, gobe les trois piles des boucliers des dômes
             (HIPS ! un caillou ressort : « Pardon ! ») et file en roulant vers son cratère, au sud-est.
   Session 1 : 🛡️ le dôme 1 : renvoyer au ciel, à l’épée, les Caillounets qui tombent (3 questions),
               🕳️ le dôme 2 : souffler la poussière de 3 champs de cratères tout neufs, les compter, puis décoincer
                  le Caillounet planté la tête en bas,
               🔋 le dôme 3 : programmer le droïde porte-pile, rattraper le Caillounet qui file avec la pile,
                  écrire le mot de passe du bouclier, et regarder les cailloux rebondir dessus (BOING ! Pardon !).
   Session 2 : 3 Caillounets gardiens à renvoyer comme au tennis (une question chacun), puis le combat dans son
               cratère, comme au tennis, de plus en plus vite : 1. la renvoyer une fois  2. un échange : la renvoyer
               deux fois de suite  3. deux Caillounets d’abord, puis elle. Une question par phase.
   Récompense : la raquette-épée (à porter) et un morceau de météorite pour la base de Mars.
   Vrai fait : les cratères de la Lune viennent de météorites tombées pendant des milliards d’années ; sans air,
               rien ne les freine, et sans vent ni pluie, les cratères restent. */

/* ---------- Bruitages ---------- */
Object.assign(MSFX,{
 pardon:()=>{tone(1250,.09,'square',.05,1.15);tone(950,.16,'square',.05,.8,.1)},
 whoosh:()=>{sweep('sawtooth',[900,240],[.7],.08,[2400,500]);noise(.8,.12,1600)},
 boom:()=>{tone(48,1.2,'sine',.34,.6);noise(1,.32,260);noise(.5,.2,900,.05)},
 pong:()=>{tone(620,.08,'square',.12,1.3);tone(1240,.12,'sine',.12,.7,.02);noise(.05,.15,3400)},
 rumble:()=>{noise(.7,.1,380);tone(70,.6,'sine',.09,.8)},
 hips:()=>{tone(500,.07,'square',.1,2.4);tone(900,.1,'sine',.08,.5,.08)},
 meteo:()=>{sweep('triangle',[300,520,260,600],[.2,.45,.7],.12,[900,1500,800,1700]);tone(180,.4,'sawtooth',.05,.7,.1)},
 shieldUp:()=>{[262,330,392,523,659].forEach((f,i)=>tone(f,.35,'sine',.12,1.02,i*.08));noise(.5,.05,5200,.3)}
});

/* ---------- Le monstre ---------- */
const MX=addMonster({id:'meteorix',day:12,planet:'lune',n:'Météorix',e:'☄️',where:'La Lune · les trois dômes, au sud-est',crysC:0xffb36b,crysE:'☄️',
 why:'Elle n’était pas méchante : Météorix voulait juste quelqu’un pour jouer à la balle ! Mais à force de tomber du ciel, elle bousculait tout… et elle disait « Pardon ! » à chaque fois.',
 fact:'Les cratères de la Lune ont été creusés par des météorites tombées pendant des milliards d’années. Sur la Lune, il n’y a pas d’air pour les freiner : même les petits cailloux arrivent jusqu’au sol.',
 factMore:'Sur la Terre, l’air freine les petits cailloux de l’espace et les fait briller très fort : ce sont les étoiles filantes. Et comme il n’y a ni vent ni pluie sur la Lune, ses cratères restent là pendant des millions d’années.',
 reward:'la raquette-épée 🏓 (à porter) et un morceau de météorite pour la base de Mars',
 story:'Météorix, la pluie de cailloux vivante, a gobé les piles des boucliers des trois dômes de Bip ! Sans bouclier, les Caillounets tombent dessus en criant « Pardon ! ». Protège les dômes, puis va jouer au tennis avec elle dans son cratère !',
 fightT:'Le tennis du cratère : 3 phases (la renvoyer, un échange, deux Caillounets puis elle)',
 wakeT:'Oh ! Météorix a fini d’avoir le tournis. Recommence le même truc !',
 nextT:['Bravo ! Météorix rigole… et elle va plus vite !','Super ! Elle perd quelques cailloux… « Pardon ! »'],
 againT:['Ton épée est rechargée ! Encore une fois !','Super ! Recommence le même truc !'],
 next:{id:'echo',e:'🦜',where:'La Lune · la base de Grisaille',txt:'Une ombre avec des plumes… elle répète tout ce qu’on dit… « tout ce qu’on dit ! » C’est Écho, le perroquet qui répète tout !'}});
MX.s.tr=Object.assign({d1:0,q1:0,field:[false,false,false],cnt:[false,false,false],droid:false,pile:false,pw:false,shield:false,gate:[false,false,false]},MX.s.tr||{});

/* ---------- Le décor (uniquement sur la Lune) ---------- */
const MXW={D:[[110,-56],[132,-80],[108,-102]],F:[[146,-64],[150,-92],[124,-106]],A:[150,-120],LR:[171,-99],CH:[94,-114],FV:[116,-78],domes:[],fields:[],gates:[]};

/* ---------- Récompenses : la raquette-épée et le morceau de météorite ---------- */
COSTUMES.push({id:'raquette',slot:'hand',n:'Raquette-épée de Météorix',e:'🏓'});
{const g=new THREE.Group();g.position.y=1.5;const fm=lam(0xff8a3d,{emissive:0x5a2208});
 const rim=mesh(new THREE.TorusGeometry(.3,.045,8,24),fm,0,0,0,g);
 const net=new THREE.Mesh(new THREE.CircleGeometry(.29,20),new THREE.MeshBasicMaterial({color:0xfff4d6,transparent:true,opacity:.35,side:THREE.DoubleSide}));g.add(net);
 for(let k=-2;k<=2;k++){mesh(new THREE.BoxGeometry(.012,.56,.012),lam(0xfff4d6),k*.11,0,0,g);mesh(new THREE.BoxGeometry(.56,.012,.012),lam(0xfff4d6),0,k*.11,0,g)}
 g.rotation.y=Math.PI/2;hero.saber.add(g);cosParts.raquette=g;g.visible=Q.cos.hand==='raquette'}
function mxRockObj(s){const g=new THREE.Group();const r=mesh(new THREE.DodecahedronGeometry(.55*s,1),lam(0x55505c,{flatShading:true}),0,0,0,g);r.scale.set(1.2,.9,1);
 for(let i=0;i<4;i++){const c=new THREE.Mesh(new THREE.BoxGeometry(.04*s,.04*s,.4*s),glowM(0xff8a3d));c.position.set(Math.sin(i*1.6)*.5*s,Math.cos(i*2.1)*.3*s,Math.cos(i*1.6)*.5*s);c.lookAt(0,0,0);g.add(c)}return g}
// le morceau de météorite, exposé à côté de la base de Mars
if(IS_MARS){const bx=-29,bz=-18;const g=new THREE.Group();g.position.set(bx,H(bx,bz),bz);scene.add(g);
 mesh(new THREE.CylinderGeometry(.7,.85,1,10),lam(0xe9edf5),0,.5,0,g);const rk=mxRockObj(1.1);rk.position.y=1.55;g.add(rk);
 const gl=new THREE.Mesh(new THREE.SphereGeometry(1,12,8),glowM(0xffb36b,.18));gl.position.y=1.55;g.add(gl);
 g.visible=MX.s.friend;const col=addCol(bx,bz,.9);col.off=!MX.s.friend;MXW.marsRock={g,rk};
 ITEMS.push({pos:()=>g.position,r:3.5,icon:'☄️',label:'Morceau de météorite',cond:()=>MX.s.friend&&!me.car,act:()=>{SFX.tap();
  say('Le morceau de météorite de Météorix ! Une météorite, c’est un caillou de l’espace tombé sur une planète ou une lune. Sur la Lune, sans air pour les freiner, elles ont creusé des milliers de cratères.')}})}
MX.always=(dt,t)=>{if(MXW.marsRock){MXW.marsRock.rk.rotation.y+=dt*.4}};
jeuTest({MX,MXW});
//==== LIEU lune ==== tout ce qui suit n’est chargé que sur ce monde ; au-dessus : ce qui sert partout (fiche du Bestiaire, cadeau, annonces)

/* ---------- Les modèles : un Caillounet, ou Météorix elle-même ---------- */
function makeCaillou(o={}){
 const g=new THREE.Group();const B=new THREE.Group();B.position.y=.55;g.add(B);
 const rock=lam(o.col||0x8d8996,{flatShading:true}),rock2=lam(0x6f6b78,{flatShading:true}),white=lam(0xffffff),dark=lam(0x1c1a24),glow=glowM(0xff9a3d,.9);
 const body=mesh(new THREE.IcosahedronGeometry(.5,1),rock,0,0,0,B);
 for(let i=0;i<4;i++){const a=i*1.7,b=(i%2?.4:-.2);const d=mesh(new THREE.CircleGeometry(.11+(i%2)*.05,8),rock2,Math.sin(a)*.47*Math.cos(b),Math.sin(b)*.47,Math.cos(a)*.47*Math.cos(b),B);d.lookAt(d.position.clone().multiplyScalar(3))}
 const face=new THREE.Group();face.position.z=.4;B.add(face);
 const eyes=[-1,1].map(s=>{const e=new THREE.Group();e.position.set(.16*s,.1,.05);face.add(e);const w=mesh(new THREE.SphereGeometry(.13,10,8),white,0,0,0,e);w.scale.z=.6;
  const p=mesh(new THREE.SphereGeometry(.065,8,6),dark,0,0,.07,e);return{e,w,p}});
 const mouth=mesh(new THREE.TorusGeometry(.07,.025,6,10,Math.PI),dark,0,-.12,.08,face);mouth.rotation.z=Math.PI;
 const feet=[-1,1].map(s=>mesh(new THREE.SphereGeometry(.12,8,6),rock2,.18*s,-.5,.05,B));
 const tail=new THREE.Mesh(new THREE.ConeGeometry(.42,2.2,10,1,true),glow);tail.position.y=1.5;g.add(tail);tail.visible=false;
 const K={g,B,body,face,eyes,mouth,feet,tail,sq:0};
 K.anim=(dt,t,o={})=>{
  K.sq=Math.max(0,K.sq-dt*3);B.scale.set(1+K.sq*.3,1-K.sq*.35,1+K.sq*.3);
  tail.visible=!!o.fall;tail.scale.set(1,1+Math.sin(t*30)*.15,1);
  B.rotation.x=o.upside?Math.PI:o.spin?B.rotation.x+dt*12:0;B.rotation.z=o.wiggle?Math.sin(t*14)*.25:0;
  feet.forEach((f,i)=>{f.position.y=-.5+(o.wiggle?Math.sin(t*16+i*Math.PI)*.12:0)});
  const sq=o.scared?1.4:1;for(const e of eyes){e.w.scale.setScalar(sq);e.w.scale.z=.6;e.p.position.x=o.dizzy?Math.sin(t*9+e.e.position.x*9)*.04:0}
  mouth.scale.setScalar(o.pardon?1.7:1);mouth.rotation.z=o.pardon||o.happy?Math.PI:0;
 };
 return K;
}
function makeMeteorix(){
 const g=new THREE.Group();const B=new THREE.Group();B.position.y=1.1;g.add(B);
 const rock=lam(0xa8a3b2,{flatShading:true}),rock2=lam(0x837e8e,{flatShading:true}),white=lam(0xffffff),dark=lam(0x1c1a24),brow=lam(0xb3aebb,{flatShading:true}),pink=lam(0xff8fb1),crack=glowM(0xff8a3d);
 const ball=new THREE.Group();B.add(ball);
 mesh(new THREE.DodecahedronGeometry(1.05,1),rock,0,0,0,ball);
 // petits cratères et fissures de feu sur sa roche
 for(let i=0;i<11;i++){const u=(i*.618+.1)%1,a=i*2.4;const y=u*2-1,r=Math.sqrt(1-y*y);if(y>.1&&Math.abs(Math.sin(a))<.5&&Math.cos(a)>0)continue;
  const p=new THREE.Vector3(Math.cos(a)*r,y,Math.sin(a)*r).multiplyScalar(1.03);const d=mesh(new THREE.CircleGeometry(.14+(i%3)*.06,10),rock2,p.x,p.y,p.z,ball);d.lookAt(p.clone().multiplyScalar(3))}
 for(let i=0;i<6;i++){const a=i*1.05+.4,b=(i%3-1)*.5;const c=new THREE.Mesh(new THREE.BoxGeometry(.05,.05,.5),crack);const p=new THREE.Vector3(Math.cos(a)*Math.cos(b),Math.sin(b),Math.sin(a)*Math.cos(b)).multiplyScalar(1.06);
  if(p.z>.55&&Math.abs(p.x)<.6)continue;c.position.copy(p);c.lookAt(p.clone().multiplyScalar(2));c.rotateZ(i);c.rotateY(Math.PI/2);ball.add(c)}
 // le visage
 const face=new THREE.Group();face.position.z=.88;ball.add(face);
 const eyes=[-1,1].map(s=>{const e=new THREE.Group();e.position.set(.34*s,.22,.05);face.add(e);const w=mesh(new THREE.SphereGeometry(.26,14,10),white,0,0,0,e);w.scale.z=.6;
  const p=mesh(new THREE.SphereGeometry(.12,10,8),dark,0,-.02,.14,e);mesh(new THREE.SphereGeometry(.04,6,6),glowM(0xffffff),.05,.04,.22,e);return{e,w,p}});
 const brows=[-1,1].map(s=>{const b=mesh(new THREE.BoxGeometry(.42,.12,.16),brow,.34*s,.56,.04,face);b.rotation.z=-.25*s;return b});
 const mouth=mesh(new THREE.TorusGeometry(.2,.06,6,14,Math.PI),dark,0,-.25,.12,face);mouth.rotation.z=Math.PI;
 const tongue=mesh(new THREE.SphereGeometry(.1,8,6),pink,0,-.36,.12,face);tongue.visible=false;
 const arms=[-1,1].map(s=>mesh(new THREE.DodecahedronGeometry(.28,0),rock2,1.05*s,-.25,.2,B));
 const feet=[-1,1].map(s=>mesh(new THREE.DodecahedronGeometry(.3,0),rock2,.45*s,-1.05,.15,B));
 // la queue de feu (quand elle fonce ou qu’elle tombe du ciel)
 const tail=new THREE.Group();g.add(tail);tail.position.y=1.1;tail.visible=false;
 const t1=new THREE.Mesh(new THREE.ConeGeometry(.95,4.6,14,1,true),glowM(0xff7a2a,.75));t1.rotation.x=-Math.PI/2;t1.position.z=-2.6;tail.add(t1);
 const t2=new THREE.Mesh(new THREE.ConeGeometry(.6,3.2,12,1,true),glowM(0xffe07a,.8));t2.rotation.x=-Math.PI/2;t2.position.z=-1.9;tail.add(t2);
 const stars=new THREE.Group();stars.position.y=2.9;g.add(stars);stars.visible=false;
 for(let i=0;i<4;i++){const s=new THREE.Mesh(starGeo,starMat);s.scale.setScalar(.35);const a=i*Math.PI/2;s.position.set(Math.sin(a)*1.2,0,Math.cos(a)*1.2);stars.add(s)}
 const M={g,B,ball,face,eyes,brows,mouth,tongue,arms,feet,tail,stars,sq:0,shake:0,rollA:0};
 M.anim=(dt,t,o={})=>{
  M.sq=Math.max(0,M.sq-dt*2.5);M.shake=Math.max(0,M.shake-dt);
  if(o.roll){M.rollA+=dt*o.roll;ball.rotation.x=M.rollA}else{M.rollA=0;ball.rotation.x*=.85}
  tail.visible=!!o.fire;if(o.fire){tail.rotation.set(o.fireUp?-Math.PI/2:0,0,0);t1.scale.set(1,1+Math.sin(t*25)*.12,1);t2.material.opacity=.6+Math.sin(t*31)*.2}
  feet.forEach((f,i)=>{f.visible=!o.roll;f.position.y=-1.05+(o.walk?Math.max(0,Math.sin(t*10+i*Math.PI))*.15:0)});arms.forEach((a,i)=>{a.visible=!o.roll;a.position.y=-.25+(o.happy?Math.abs(Math.sin(t*8+i))*.35:0)});
  B.position.y=1.1+(o.hop?Math.abs(Math.sin(t*o.hop))*.7:0);
  B.rotation.z=o.dizzy?Math.sin(t*5)*.25:M.shake>0?Math.sin(t*40)*.25*M.shake:0;
  B.scale.set(1+M.sq*.25,1-M.sq*.3,1+M.sq*.25);
  const sl=o.sleep?.15:o.dizzy?.6:1;for(const e of eyes){e.w.scale.y=sl;e.p.scale.y=sl;e.p.position.x=o.dizzy?Math.sin(t*8+e.e.position.x*9)*.07:0}
  brows.forEach((b,i)=>{b.rotation.z=(i?1:-1)*(o.grumpy?-.35:o.happy?.35:.25)*(i?1:1)*(i?-1:1);b.position.y=.56+(o.happy?.06:0)});
  mouth.scale.setScalar(o.shout?1.8:1);mouth.rotation.z=o.happy||o.shout?Math.PI:0;tongue.visible=!!o.shout;
  stars.visible=!!o.dizzy;stars.rotation.y+=dt*3;
 };
 return M;
}
const MXT=MX.s.tr;
const mxTrial=()=>!MX.s.film||MX.s.friend?0:!MX.s.crys[0]?1:!MX.s.crys[1]?2:!MX.s.crys[2]?3:0;
function mxAsk(o,done){askQ(Object.assign({easy:false},o,{done:first=>{SAVE.stars+=first?3:1;updHUD();done&&done(first)}}))}
const mxV=(x,y,z)=>new THREE.Vector3(x,y,z);
const mxG=(x,z)=>mxV(x,H(x,z),z);
const mxNear=(p,r)=>Math.hypot(me.p.x-p[0],me.p.z-p[1])<r;
const mxHD=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
const MXS={rocks:[],asking:false,spawnT:2,lands:0,saidHint:false,active:false,kid:null,pileK:null,shieldT:0,testRocks:[]};
const MXF={p:new THREE.Vector3(),home:new THREE.Vector3(),st:'wait',t:0,dir:new THREE.Vector3(),spd:6,air:0,miss:0,rally:0,queue:[],decoy:null,introT:0,hold:0,said:{}};
let MXM=null;
const mxAC=()=>mxG(MXW.A[0],MXW.A[1]);
function mxDome(i){// un petit dôme de verre avec des fraisiers, et son bouclier
 const[x,z]=MXW.D[i];const g=new THREE.Group();g.position.copy(mxG(x,z));scene.add(g);
 const glass=new THREE.Mesh(new THREE.SphereGeometry(4,28,14,0,Math.PI*2,0,Math.PI/2),new THREE.MeshLambertMaterial({color:0xcfefff,transparent:true,opacity:.25,depthWrite:false,side:THREE.DoubleSide}));g.add(glass);
 mesh(new THREE.TorusGeometry(4,.25,8,36),lam(0xf5efe3),0,.2,0,g).rotation.x=Math.PI/2;
 for(let k=0;k<4;k++){const r=new THREE.Mesh(new THREE.TorusGeometry(4,.05,6,20,Math.PI/2),lam(0xf5efe3));r.rotation.set(0,k*Math.PI/2,Math.PI/2);g.add(r)}
 mesh(new THREE.CylinderGeometry(2.6,2.6,.35,16),lam(0x6b4a2e),0,.18,0,g);
 for(let k=0;k<5;k++){const a=k*1.25;const px=Math.sin(a)*1.6,pz=Math.cos(a)*1.6;mesh(new THREE.ConeGeometry(.45,.9,6),lam(0x3fae5a,{flatShading:true}),px,.75,pz,g);
  mesh(new THREE.SphereGeometry(.16,8,6),lam(0xff3b4e,{emissive:0x400010}),px+.25,.6,pz,g);mesh(new THREE.SphereGeometry(.13,8,6),lam(0xff3b4e,{emissive:0x400010}),px-.2,.7,pz-.15,g)}
 const lamp=new THREE.Mesh(new THREE.SphereGeometry(.3,10,8),new THREE.MeshBasicMaterial({color:0xff5a4f}));lamp.position.y=4.2;g.add(lamp);
 const sh=new THREE.Mesh(new THREE.SphereGeometry(5.4,28,16,0,Math.PI*2,0,Math.PI/2),new THREE.MeshBasicMaterial({color:0x7fe3ff,transparent:true,opacity:.18,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending}));g.add(sh);sh.visible=false;
 const ring=new THREE.Mesh(new THREE.RingGeometry(6.2,7,36),glowM(0x7fe3ff,.4));ring.rotation.x=-Math.PI/2;ring.position.y=.08;g.add(ring);ring.visible=false;
 addCol(x,z,4.3);
 return{g,glass,lamp,sh,ring,i,x,z,y:g.position.y,flash:0,wob:0};
}
if(IS_MOON){
 {const inZ=(x,z)=>MXW.D.some(([a,b])=>Math.hypot(x-a,z-b)<11)||MXW.F.some(([a,b])=>Math.hypot(x-a,z-b)<9)||Math.hypot(x-MXW.A[0],z-MXW.A[1])<20||Math.hypot(x-MXW.LR[0],z-MXW.LR[1])<9||Math.hypot(x-MXW.CH[0],z-MXW.CH[1])<14||Math.hypot(x-MXW.FV[0],z-MXW.FV[1])<12;
  for(const c of COL)if(inZ(c.x,c.z)&&!c.id)c.off=true;
  for(const im of scene.children.filter(o=>o.isInstancedMesh&&o.count===340)){const m=new THREE.Matrix4(),p=new THREE.Vector3(),q=new THREE.Quaternion(),sc=new THREE.Vector3();let ch=false;
   for(let i=0;i<im.count;i++){im.getMatrixAt(i,m);m.decompose(p,q,sc);if(sc.x>0&&inZ(p.x,p.z)){sc.set(0,0,0);m.compose(p,q,sc);im.setMatrixAt(i,m);ch=true}}if(ch)im.instanceMatrix.needsUpdate=true}}
 MXM=makeMeteorix();MXM.g.scale.setScalar(1.6);scene.add(MXM.g);MXM.g.visible=false;
 MXW.lair=makeLair(MXW.LR[0],MXW.LR[1],Math.atan2(MXW.A[0]-MXW.LR[0],MXW.A[1]-MXW.LR[1]),0xd8c2a8);MX.lair=MXW.lair;
 MXW.domes=[0,1,2].map(mxDome);
 // épreuve 2 : les trois champs de cratères tout neufs, cachés sous la poussière
 MXW.fields=MXW.F.map(([x,z],i)=>{const g=new THREE.Group();g.position.copy(mxG(x,z));scene.add(g);
  const cloud=new THREE.Group();g.add(cloud);const puffs=[];
  for(let j=0;j<9;j++){const s=new THREE.Mesh(new THREE.SphereGeometry(1.6+(j%3)*.4,10,8),new THREE.MeshLambertMaterial({color:0xa6a29a,transparent:true,opacity:.88,flatShading:true}));
   s.position.set(Math.sin(j*1.9)*(j%2?3.4:2),1.1+Math.abs(Math.cos(j*2.3))*1.1,Math.cos(j*1.9)*(j%2?3.4:2));cloud.add(s);puffs.push(s)}
  const holes=new THREE.Group();g.add(holes);
  return{g,cloud,puffs,holes,i,x,z,st:'dust',pop:0,M:null,kid:null,asking:false,kidY:0}});
 // épreuve 3 : la borne du bouclier, devant le dôme 3
 {const[x,z]=MXW.D[2];const toC=mxV(MXW.FV[0]-x,0,MXW.FV[1]-z).normalize();const px=x+toC.x*6.4,pz=z+toC.z*6.4;const g=new THREE.Group();g.position.copy(mxG(px,pz));scene.add(g);
  mesh(new THREE.BoxGeometry(1.4,1.6,1),lam(0xe9edf5),0,.8,0,g);const scr=new THREE.Mesh(new THREE.PlaneGeometry(1,.6),new THREE.MeshBasicMaterial({color:0x7fe3ff}));scr.position.set(0,1.2,.51);g.add(scr);
  const slot=mesh(new THREE.BoxGeometry(.5,.3,.5),lam(0x3b2f7a),0,1.75,0,g);
  const pile=new THREE.Group();pile.position.y=2.15;g.add(pile);mesh(new THREE.CylinderGeometry(.22,.22,.6,12),lam(0x52d36b,{emissive:0x174a20}),0,0,0,pile);mesh(new THREE.CylinderGeometry(.1,.1,.12,8),lam(0xdddddd),0,.36,0,pile);pile.visible=false;
  g.rotation.y=Math.atan2(toC.x,toC.z);addCol(px,pz,1);
  const ring=new THREE.Mesh(new THREE.RingGeometry(1.6,2.1,28),glowM(0x7fe3ff,.45));ring.rotation.x=-Math.PI/2;ring.position.y=.08;g.add(ring);
  MXW.con={g,scr,pile,ring,x:px,z:pz}}
 // la pile volée (le Caillounet qui file avec)
 {const K=makeCaillou({col:0x9a96a3});K.g.visible=false;scene.add(K.g);const pile=new THREE.Group();mesh(new THREE.CylinderGeometry(.18,.18,.5,12),lam(0x52d36b,{emissive:0x174a20}),0,0,0,pile);pile.position.set(0,1.25,0);pile.rotation.z=.4;K.g.add(pile);
  MXS.pileK={K,p:new THREE.Vector3(),v:new THREE.Vector3(),air:0,vy:0,t:0,asking:false}}
 // session 2 : les trois Caillounets gardiens, sur le chemin du cratère
 {const A=MXW.A;const base=Math.atan2(MXW.FV[0]-A[0],MXW.FV[1]-A[1]);
  MXW.gates=[-.55,0,.55].map((da,i)=>{const a=base+da;const x=A[0]+Math.sin(a)*17,z=A[1]+Math.cos(a)*17;const K=makeCaillou({col:0x9d93a8});K.g.scale.setScalar(1.6);K.g.position.copy(mxG(x,z));scene.add(K.g);K.g.visible=false;
   const ring=new THREE.Mesh(new THREE.RingGeometry(1.5,2,24),glowM(0xffb36b,.45));ring.rotation.x=-Math.PI/2;ring.position.copy(mxG(x,z)).add(mxV(0,.08,0));scene.add(ring);ring.visible=false;
   return{K,ring,i,x,z,home:mxG(x,z),b:{p:mxG(x,z),st:'idle',dir:new THREE.Vector3(),spd:4,t:0,air:0},asking:false,cool:0}})}
 // l’anneau vert « Maintenant ! » autour du chevalier quand une balle arrive
 {const r=new THREE.Mesh(new THREE.RingGeometry(4.3,4.9,36),glowM(0x52d36b,.5));r.rotation.x=-Math.PI/2;scene.add(r);r.visible=false;MXW.zone=r}
}

/* ---------- Une balle qui roule vers le chevalier (gardiens et combat) ---------- */
const mxSlow=()=>AGE()<=6?.55:AGE()<=8?.7:.8;// au ralenti lunaire quand elle arrive près de toi
function mxServe(b,spd){const d=mxV(me.p.x-b.p.x,0,me.p.z-b.p.z);if(d.lengthSq()<.01)d.set(1,0,0);b.dir.copy(d.normalize());b.st='serve';b.t=0;b.spd=spd;b.air=0;MSFX.whoosh()}
// renvoie 'miss' (elle t’a bousculé), 'past' (elle est passée) ou rien
function mxBallUpd(b,dt,rad,hold){
 if(b.st!=='serve')return null;b.t+=dt;const d=mxHD(b.p,me.p);
 // elle rectifie un peu sa course vers toi (les petits ont toujours une vraie chance)
 const to=mxV(me.p.x-b.p.x,0,me.p.z-b.p.z);if(to.lengthSq()>.01&&d>3)b.dir.lerp(to.normalize(),Math.min(1,dt*.8)).normalize();
 let sp=b.spd*(d<7?mxSlow():1);if(hold&&d<5.2)sp=0;// aide : elle s’arrête devant toi
 b.p.addScaledVector(b.dir,sp*dt);b.p.y=H(b.p.x,b.p.z);b.air=Math.abs(Math.sin(b.t*3.2))*.6;
 if(d<rad+.7&&me.p.y-b.p.y<2.6)return'miss';
 if(b.t>9)return'past';
 return null;
}
const mxInZone=(b,rad)=>b.st==='serve'&&mxHD(b.p,me.p)<reach()+rad+1.3;
function mxBump(from){// la balle te bouscule tout doucement (jamais de cœur perdu)
 const d=me.p.clone().sub(from);d.y=0;if(d.lengthSq()<.01)d.set(1,0,0);d.normalize();me.v.x=d.x*7;me.v.z=d.z*7;me.v.y=4;me.ground=false;
 MSFX.pardon();floatText(pick(['Pardon !','Oups, pardon !','Pouf ! Pardon !']),me.p.clone().add(mxV(0,2.6,0)),'#ffb36b');burst(me.p.clone().add(mxV(0,1,0)),0xa6a29a,24,4);
}

/* ---------- Épreuve 1 : le dôme 1, renvoyer les Caillounets au ciel ---------- */
const MX1_NEED=6;// trois questions : après 2, 4 et 6 cailloux renvoyés
const mx1Fall=()=>(AGE()<=6?6.6:AGE()<=8?5.4:4.6)*(MXS.lands>=3?1.3:1);
function mx1Spawn(){
 const D=MXW.domes[0];const toMe=Math.atan2(me.p.x-D.x,me.p.z-D.z);const a=toMe+(Math.random()-.5)*1.6,r=5.5+Math.random()*2;
 const x=D.x+Math.sin(a)*r,z=D.z+Math.cos(a)*r;const K=makeCaillou();K.g.scale.setScalar(1.3);scene.add(K.g);
 const ring=new THREE.Mesh(new THREE.RingGeometry(.9,1.3,24),glowM(0xff5a4f,.5));ring.rotation.x=-Math.PI/2;ring.position.copy(mxG(x,z)).add(mxV(0,.08,0));scene.add(ring);
 const c={K,ring,p:mxG(x,z),y:24,T:mx1Fall(),t:0,st:'fall',vy:0,vx:0,vz:0};K.g.position.copy(c.p).add(mxV(0,c.y,0));MXS.rocks.push(c);MSFX.whoosh();
 if(Math.random()<.5)setTimeout(()=>{if(c.st==='fall')floatText('Pardon ! Pardon !',c.K.g.position.clone().add(mxV(0,1.5,0)),'#ffb36b')},700);
}
function mx1Clear(){for(const c of MXS.rocks){scene.remove(c.K.g);scene.remove(c.ring)}MXS.rocks.length=0}
function mx1Return(c){
 if(c.st!=='fall')return;c.st='up';c.t=0;c.vy=16;const o=c.p.clone().sub(MXW.domes[0].g.position);o.y=0;o.normalize();c.vx=o.x*5;c.vz=o.z*5;
 SFX.hit();MSFX.pong();MSFX.pardon();c.K.sq=1;burst(c.K.g.position.clone(),0xffb36b,30,6);burst(c.K.g.position.clone(),0x9ff3ff,16,4);
 floatText(Q.cos.hand==='raquette'?'PONG ! Pardon !':pick(['Pardon !','Désolé ! Pardon !','Pardoooon !']),c.K.g.position.clone().add(mxV(0,1.8,0)),'#ffb36b');scene.remove(c.ring);
 MXT.d1++;save();MXS.lands=0;setObjective();
 if(MXT.d1%2===0&&MXT.q1<MXT.d1/2)mx1Question();
 else if(MXT.d1===1)say('Bravo ! Il repart dans le ciel en criant « Pardon ! ». Continue !');
}
function mx1Question(){
 MXS.asking=true;const n=MXT.q1;
 setTimeout(()=>{for(const c of MXS.rocks)if(c.st==='fall'){c.st='up';c.vy=10;c.vx=0;c.vz=0;scene.remove(c.ring)}
  say(n===0?'Super ! Les Caillounets s’arrêtent pour souffler… Une question pour recharger ton épée !':n===1?'Encore deux renvoyés ! Une question !':'Le ciel est calme… Dernière question pour le dôme 1 !');
  setTimeout(()=>mxAsk({kind:['m','sp','m'][n],title:`🛡️ Le dôme 1 · question ${n+1}/3`},()=>{MXS.asking=false;MXT.q1=n+1;save();MXS.spawnT=2.2;
   if(MXT.q1>=3)mx1Done();else say(`Les Caillounets reviennent ! Encore ${MX1_NEED-MXT.d1} à renvoyer.`);setObjective()}),1400)},700);
}
function mx1Done(){
 mx1Clear();const D=MXW.domes[0];D.sh.visible=true;MSFX.shieldUp();
 say('Les Caillounets, tout penauds, te rendent la pile du dôme 1 : « Pardon ! » Le bouclier se rallume !');
 monGiveCrystal(MX,0,D.g.position.clone().add(mxV(0,5,0)),'Épreuve 2 : au dôme 2, des cailloux sont tombés et ont fait des cratères tout neufs. Souffle la poussière et compte-les !');
}
function mx1Upd(dt,t){
 const on=mxTrial()===1&&MXT.q1<3;const D=MXW.domes[0];
 MXS.active=on&&mxNear(MXW.D[0],24)&&state==='play'&&!cut&&!me.car;
 if(MXS.active&&!MXS.asking&&MXT.q1<3){
  MXS.spawnT-=dt;const max=AGE()<=6?1:2;
  if(Math.floor(MXT.d1/2)>MXT.q1){mx1Question();return}
  if(MXT.d1<MX1_NEED&&MXS.spawnT<=0&&MXS.rocks.filter(c=>c.st==='fall').length<max){mx1Spawn();MXS.spawnT=AGE()<=6?2.4:1.8}
  if(!MXS.saidHint){MXS.saidHint=true;say('Les Caillounets tombent sur le dôme ! Mets-toi sous le cercle rouge et frappe le caillou avec ton épée quand il arrive tout près !')}}
 for(let i=MXS.rocks.length-1;i>=0;i--){const c=MXS.rocks[i];c.t+=dt;const K=c.K;
  if(c.st==='fall'){const k=Math.min(1,c.t/c.T);c.y=24*(1-k);K.g.position.copy(c.p).add(mxV(0,c.y,0));K.anim(dt,t,{fall:1,scared:c.y<6,pardon:c.y<4});K.g.rotation.y+=dt*2;
   c.ring.material.opacity=.25+k*.5;c.ring.scale.setScalar(1.2-k*.4);
   if(c.y<5&&!c.said){c.said=1;floatText('Pardon !',K.g.position.clone().add(mxV(0,1.4,0)),'#ffb36b');MSFX.pardon()}
   if(k>=1){c.st='land';c.t=0;scene.remove(c.ring);MSFX.rumble();burst(c.p.clone().add(mxV(0,.4,0)),0xa6a29a,26,5);D.flash=1;D.wob=1;MXS.lands++;
    floatText(pick(['Pouc ! Pardon !','Oups ! Pardon !','Toc ! Pardon !']),c.p.clone().add(mxV(0,2,0)),'#ffb36b');
    if(MXS.lands===2)say('Oups ! Celui-là est tombé. Ce n’est pas grave ! Cours sous le cercle rouge et frappe quand le caillou arrive en bas.')}}
  else if(c.st==='up'){c.vy-=4*dt;K.g.position.x+=c.vx*dt;K.g.position.z+=c.vz*dt;K.g.position.y+=c.vy*dt;K.anim(dt,t,{spin:1,pardon:1});if(c.t>3.5){scene.remove(K.g);MXS.rocks.splice(i,1)}}
  else{K.anim(dt,t,{dizzy:1,pardon:1});K.g.position.copy(c.p);if(c.t>1.4){K.g.position.y+=(c.t-1.4)*6;K.g.position.x+=(c.t-1.4)*3}if(c.t>3){scene.remove(K.g);MXS.rocks.splice(i,1)}}}
 D.flash=Math.max(0,D.flash-dt*2);D.glass.material.opacity=.25+D.flash*.35;D.wob=Math.max(0,D.wob-dt*3);D.glass.scale.set(1+Math.sin(D.wob*30)*D.wob*.03,1,1);
}
function mx1Strike(R){
 let best=null,bd=1e9;for(const c of MXS.rocks){if(c.st!=='fall')continue;const d=Math.hypot(c.p.x-me.p.x,c.p.z-me.p.z),h=c.y+c.p.y-me.p.y;if(d<R+1.6&&h<5.5&&d<bd){bd=d;best=c}}
 if(best){mx1Return(best);return true}return false;
}

/* ---------- Épreuve 2 : les cratères tout neufs du dôme 2 ---------- */
function mxCountQ(i){// un champ de cratères selon l’âge (les mêmes groupes sont dessinés dans la question)
 const a=AGE();let groups,txt,say_,full;
 if(a<=5){const n=rint(3,5);groups=[n];txt='Combien de cratères ?';say_='Compte les cratères tout neufs. Combien y en a-t-il ?';full=`Il y a ${n} cratères ! Un caillou, un cratère.`}
 else if(a<=6){const n=rint(5,8);groups=[n];txt='Combien de cratères ?';say_='Compte bien les cratères tout neufs. Combien y en a-t-il ?';full=`Il y a ${n} cratères ! Un caillou, un cratère.`}
 else if(a<=8){const g=a<=7?rint(2,3):rint(3,4),k=a<=7?rint(2,4):rint(3,5);groups=Array(g).fill(k);txt=`${g} groupes de ${k} : combien ?`;say_=`Il y a ${g} groupes de ${k} cratères. Combien de cratères en tout ?`;full=`${g} groupes de ${k}, ça fait ${g*k} cratères !`}
 else{const r=rint(3,5),c=rint(4,6);groups=Array(r).fill(c);txt=`${r} rangées de ${c} : combien ?`;say_=`Les cratères font ${r} rangées de ${c}. Combien de cratères en tout ?`;full=`${r} rangées de ${c}, ${r} fois ${c}, ça fait ${r*c} cratères !`}
 const ans=groups.reduce((s,x)=>s+x,0);
 return{txt,say:say_,ans,dots:groups,full,cid:'ext'};
}
function mxBuildHoles(f){// dessine les cratères du champ : en vrac, en groupes ou en rangées
 while(f.holes.children.length)f.holes.remove(f.holes.children[0]);const G=f.M.dots;const pts=[];
 if(G.length===1){const n=G[0];for(let k=0;k<n;k++){const a=k/n*Math.PI*2+.3,r=n<=5?2.4:k%2?3.6:2;pts.push([Math.sin(a)*r,Math.cos(a)*r])}}
 else if(AGE()>=9){const r=G.length,c=G[0];for(let i=0;i<r;i++)for(let j=0;j<c;j++)pts.push([(j-(c-1)/2)*1.9,(i-(r-1)/2)*1.9])}
 else{const g=G.length,k=G[0];for(let i=0;i<g;i++){const a=i/g*Math.PI*2,cx=Math.sin(a)*3.6,cz=Math.cos(a)*3.6;for(let j=0;j<k;j++){const b=j/k*Math.PI*2;pts.push([cx+Math.sin(b)*(k>1?.95:0),cz+Math.cos(b)*(k>1?.95:0)])}}}
 const rimM=lam(0xb9b5ae,{flatShading:true}),holeM=new THREE.MeshBasicMaterial({color:0x26242c}),glow=glowM(0xffb36b,.55);
 pts.forEach(([x,z],k)=>{const wx=f.x+x,wz=f.z+z,y=H(wx,wz)-f.g.position.y;const c=new THREE.Group();c.position.set(x,y+.05,z);f.holes.add(c);
  const rim=mesh(new THREE.TorusGeometry(.42,.13,6,14),rimM,0,0,0,c);rim.rotation.x=Math.PI/2;
  const h=new THREE.Mesh(new THREE.CircleGeometry(.4,14),holeM);h.rotation.x=-Math.PI/2;h.position.y=.02;c.add(h);
  const gl=new THREE.Mesh(new THREE.RingGeometry(.55,.72,18),glow);gl.rotation.x=-Math.PI/2;gl.position.y=.04;c.add(gl)});
 f.center=pts[Math.floor(pts.length/2)];
}
const mxFieldNext=()=>MXW.fields.find(f=>!MXT.field[f.i])||null;
function mxFieldHit(f){
 if(!f||f.asking||MXT.field[f.i]||mxTrial()!==2||f!==mxFieldNext())return;
 if(f.st==='dust'){// la poussière s’envole : les cratères apparaissent
  f.st='open';f.pop=1;f.asking=true;MSFX.sneeze();MSFX.rumble();burst(f.g.position.clone().add(mxV(0,1.5,0)),0xa6a29a,70,8);floatText('Pfffou !',f.g.position.clone().add(mxV(0,4.5,0)),'#fff');
  f.M=mxCountQ(f.i);mxBuildHoles(f);
  const K=makeCaillou();K.g.scale.setScalar(1.1);K.g.position.copy(mxG(f.x+f.center[0],f.z+f.center[1])).add(mxV(0,.15,0));scene.add(K.g);f.kid=K;
  say(f.i===0?'Des cratères tout neufs ! Chaque caillou qui tombe fait un cratère. Et regarde au milieu : un Caillounet planté la tête en bas, les pieds en l’air ! Hi hi ! Compte les cratères.':f.i===1?'Encore des cratères ! Et encore un Caillounet coincé la tête en bas ! Compte bien.':'Le dernier champ de cratères ! Compte-les.');
  setTimeout(()=>MSFX.haha&&MSFX.haha(),1600);
  setTimeout(()=>mxAsk({kind:'m',M:f.M,title:`🕳️ Les cratères ${f.i+1}/3`},()=>{f.asking=false;f.st='kid';MXT.cnt[f.i]=true;save();
   say('Maintenant, tire le Caillounet de son trou : un petit coup d’épée !');setObjective()}),3600);
  return}
 if(f.st==='kid'){// on décoince le Caillounet
  f.st='done';MXT.field[f.i]=true;save();const K=f.kid;f.kidT=0.01;MSFX.plop?MSFX.plop():MSFX.pop();MSFX.pardon();K.sq=1;
  burst(K.g.position.clone().add(mxV(0,.6,0)),0xffb36b,30,5);floatText('Plop ! Pardon… et merci !',K.g.position.clone().add(mxV(0,2.4,0)),'#ffb36b');
  if(mxFieldNext())say('Plop ! Il est libre ! Il dit « Pardon… et merci ! ». Va au champ de cratères suivant.');
  else{const D=MXW.domes[1];D.sh.visible=true;MSFX.shieldUp();
   setTimeout(()=>{say('Les Caillounets décoincés te rendent la pile du dôme 2 ! Le bouclier se rallume.');
    monGiveCrystal(MX,1,D.g.position.clone().add(mxV(0,5,0)),'Épreuve 3 : au dôme 3, le bouclier n’a plus de pile. Va à la borne bleue devant le dôme !')},900)}
  setObjective()}
}
function mxFieldsUpd(dt,t){
 const on=mxTrial()===2;
 for(const f of MXW.fields){
  const show=on||f.st!=='dust'&&!MXT.field[f.i];
  if(f.pop>0){f.pop=Math.max(0,f.pop-dt*1.1);f.cloud.scale.setScalar(1+(1-f.pop)*1.6);f.puffs.forEach(p=>p.material.opacity=.88*f.pop)}
  f.cloud.visible=on&&f.st==='dust'||f.pop>0;if(f.cloud.visible&&f.st==='dust'){f.cloud.scale.setScalar(1);f.puffs.forEach((p,j)=>{p.material.opacity=.88;p.position.y=1.1+Math.abs(Math.cos(j*2.3))*1.1+Math.sin(t*1.4+j)*.15})}
  f.holes.visible=f.st!=='dust'&&(on||MX.s.friend||MX.s.crys[1]);
  if(f.kid){const K=f.kid;if(f.kidT){f.kidT+=dt;K.anim(dt,t,{spin:1,pardon:1});K.g.position.y+=dt*(8-f.kidT*4);K.g.position.x+=dt*2;if(f.kidT>2.6){scene.remove(K.g);f.kid=null}}
   else K.anim(dt,t,{upside:1,wiggle:1})}
  void show;
 }
}

/* ---------- Épreuve 3 : le bouclier du dôme 3 ---------- */
function mx3Console(){
 if(mxTrial()!==3||MXT.droid||MXS.asking||performance.now()<(MXS.conT||0)||!$('modal').classList.contains('hide'))return;MXS.conT=performance.now()+3000;SFX.tap();
 say('La borne du bouclier ! La pile de secours est de l’autre côté du champ de cailloux. Programme le droïde porte-pile pour aller la chercher !');
 setTimeout(()=>openDroid(()=>{MXT.droid=true;save();SFX.unlock();burst(MXW.con.g.position.clone().add(mxV(0,2,0)),0x7fe3ff,40,6);mx3Steal();setObjective()},'🔋 Le droïde porte-pile'),1600);
}
function mx3Steal(){// le gag : un Caillounet tombe pile sur la pile… et repart avec !
 const P=MXS.pileK;const C=MXW.con;P.p.copy(mxG(C.x,C.z)).add(mxV(1.5,0,1.5));P.v.set(0,0,0);P.air=6;P.vy=-1;P.t=0;P.K.g.visible=true;P.K.g.scale.setScalar(1.3);
 C.pile.visible=true;floatText('La pile !',C.g.position.clone().add(mxV(0,3.2,0)),'#52d36b');
 say('Le droïde a rapporté la pile ! Oh non… un Caillounet tombe dessus… « Pardon ! »… et il repart avec la pile en rebondissant ! Rattrape-le avec ton épée !');
 setTimeout(()=>{C.pile.visible=false;MSFX.pardon();floatText('Pardon !',C.g.position.clone().add(mxV(0,3,0)),'#ffb36b')},1500);
}
const mx3Spd=()=>AGE()<=6?3:AGE()<=8?3.8:4.4;
function mx3PileUpd(dt,t){
 const P=MXS.pileK;if(!P)return;const on=mxTrial()===3&&MXT.droid&&!MXT.pile;P.K.g.visible=on||P.asking;if(!P.K.g.visible)return;
 if(P.p.lengthSq()<1)P.p.copy(mxG(MXW.CH[0],MXW.CH[1]));
 if(!P.asking&&state==='play'){
  const dx=P.p.x-me.p.x,dz=P.p.z-me.p.z,d=Math.hypot(dx,dz);let ax=0,az=0;
  if(d<9&&d>.01){ax=dx/d;az=dz/d}else{P.t+=dt;ax=Math.sin(P.t*.5)*.5;az=Math.cos(P.t*.4)*.5}
  const hx=P.p.x-MXW.CH[0],hz=P.p.z-MXW.CH[1],hr=Math.hypot(hx,hz);if(hr>12){ax-=hx/hr*1.6;az-=hz/hr*1.6}
  const sp=d<9?mx3Spd():1.3;P.v.x+=(ax*sp-P.v.x)*Math.min(1,dt*2.5);P.v.z+=(az*sp-P.v.z)*Math.min(1,dt*2.5);P.p.x+=P.v.x*dt;P.p.z+=P.v.z*dt;P.p.y=H(P.p.x,P.p.z);
  P.vy-=4*dt;P.air+=P.vy*dt;if(P.air<=0){P.air=0;P.vy=d<9?3:1.5;P.K.sq=.6;if(d<12&&Math.random()<.35){MSFX.pardon();floatText('Pardon !',P.p.clone().add(mxV(0,2.6,0)),'#ffb36b')}}}
 P.K.g.position.copy(P.p);P.K.g.position.y+=P.air;const sp=Math.hypot(P.v.x,P.v.z);if(sp>.3)P.K.g.rotation.y=Math.atan2(P.v.x,P.v.z);
 P.K.anim(dt,t,{pardon:P.asking||P.air>1,happy:P.asking});
}
function mx3Catch(){
 const P=MXS.pileK;if(P.asking||MXT.pile||!MXT.droid||mxTrial()!==3)return;P.asking=true;P.v.set(0,0,0);P.air=0;
 SFX.hit();MSFX.pardon();P.K.sq=1;burst(P.p.clone().add(mxV(0,1,0)),0xffb36b,30,5);floatText('Attrapé ! Pardon !',P.p.clone().add(mxV(0,3,0)),'#ffb36b');
 say('Attrapé ! Le Caillounet dit « Pardon ! ». Il te rend la pile si tu réponds à sa question.');
 setTimeout(()=>mxAsk({kind:'m',title:'🔋 La question du Caillounet'},()=>{P.asking=false;MXT.pile=true;save();MSFX.pardon();
  const K=P.K;let k=0;const fly=()=>{k+=.016;K.g.position.y+=.25;K.g.position.x+=.1;if(k<1.6)requestAnimationFrame(fly);else K.g.visible=false};fly();
  say('Il te rend la pile ! Maintenant, retourne à la borne : il faut écrire le mot de passe du bouclier.');setObjective()}),1300);
}
function mx3Password(){
 if(mxTrial()!==3||!MXT.pile||MXT.pw||MXS.asking)return;MXS.asking=true;MXW.con.pile.visible=true;SFX.tap();
 say('Tu remets la pile dans la borne. Clic ! Le bouclier demande son mot de passe : écris le mot !');
 setTimeout(()=>mxAsk({kind:'sp',title:'🔑 Le mot de passe du bouclier'},()=>{MXS.asking=false;MXT.pw=true;save();mx3Shield();setObjective()}),1500);
}
function mx3Shield(){// le bouclier s’allume, et les cailloux rebondissent dessus : BOING ! Pardon !
 const D=MXW.domes[2];D.sh.visible=true;D.sh.scale.setScalar(.01);MSFX.shieldUp();MXS.shieldT=0.01;
 say('Le bouclier s’allume ! Regarde… les Caillounets tombent dessus et rebondissent : BOING ! Pardon ! BOING ! Pardon !');
 MXS.testRocks=[0,1,2].map(k=>{const K=makeCaillou();K.g.scale.setScalar(1.2);const a=k*2.1;K.g.position.copy(D.g.position).add(mxV(Math.sin(a)*2,22+k*6,Math.cos(a)*2));scene.add(K.g);return{K,a,vy:-7,st:'fall',t:0}});
 setTimeout(()=>{MXT.shield=true;save();monGiveCrystal(MX,2,D.g.position.clone().add(mxV(0,5,0)),'')},6500);
}
function mx3ShieldUpd(dt,t){
 const D=MXW.domes[2];if(MXS.shieldT>0&&MXS.shieldT<1){MXS.shieldT=Math.min(1,MXS.shieldT+dt*.8);D.sh.scale.setScalar(MXS.shieldT)}
 for(let i=MXS.testRocks.length-1;i>=0;i--){const r=MXS.testRocks[i];r.t+=dt;const K=r.K;
  if(r.st==='fall'){K.g.position.y+=r.vy*dt;K.anim(dt,t,{fall:1,scared:1});if(K.g.position.y<D.y+5.6){r.st='up';r.vy=11;MSFX.boingp?MSFX.boingp():SFX.boing();MSFX.pardon();burst(K.g.position.clone(),0x7fe3ff,30,5);floatText('BOING ! Pardon !',K.g.position.clone().add(mxV(0,1.6,0)),'#7fe3ff')}}
  else{r.vy-=4*dt;K.g.position.y+=r.vy*dt;K.g.position.x+=Math.sin(r.a)*4*dt;K.g.position.z+=Math.cos(r.a)*4*dt;K.anim(dt,t,{spin:1,pardon:1});if(r.t>6){scene.remove(K.g);MXS.testRocks.splice(i,1)}}}
}

/* ---------- Le film d’annonce (~21 s) ---------- */
function meteorixIntro(){
 const v=mxV;const M=MXM;const C=mxG(MXW.FV[0],MXW.FV[1]);const Ds=MXW.domes.map(d=>d.g.position.clone());
 const BP=C.clone().add(v(-3,2.3,4));const toC=v(C.x-Ds[0].x,0,C.z-Ds[0].z).normalize();
 const LAND=C.clone().add(v(3,0,-2));LAND.y=H(LAND.x,LAND.z);const OUT=mxAC();
 const fall=[];const addFall=(x,z,delay)=>{const K=makeCaillou();K.g.scale.setScalar(1.2);K.g.position.set(x,H(x,z)+26,z);scene.add(K.g);K.g.visible=false;fall.push({K,x,z,delay,y:26,done:false})};
 Ds.forEach((d,i)=>{addFall(d.x+5,d.z+3,.2+i*.7);addFall(d.x-4,d.z+4,.6+i*.7)});
 M.g.visible=false;M.g.scale.setScalar(1.6);M.g.position.copy(LAND).add(v(-30,60,20));
 let mAir=true,piles=0;MXW.domes.forEach(d=>{d.sh.visible=true;d.sh.scale.setScalar(1)});
 const shout=(p,txt)=>floatText(txt,p.clone().add(v(0,1.6,0)),'#ffb36b');
 playFilm([
  {d:4.4,on(){say('Bip : « Regarde, chevalier ! Mes trois dômes-serres, avec leurs boucliers ! Dedans, je fais pousser des fraises de l’espace ! »');MSFX.bipr&&MSFX.bipr()},
   upd(k,dt){const t=performance.now()/1000;bip.position.copy(BP).add(v(0,Math.abs(Math.sin(t*5))*.15,0))},
   cam:k=>{const a=Math.atan2(toC.x,toC.z)+.4+k*.5;return[C.clone().add(v(Math.sin(a)*24,9-k*2,Math.cos(a)*24)),C.clone().add(v(0,1.5,0))]},snap:true},
  {d:4.6,on(){say('Oh ! Des petits cailloux tombent du ciel… et ils crient « Pardon ! Pardon ! » en tombant ! Ha ha !');setTimeout(()=>MSFX.haha&&MSFX.haha(),2200)},
   upd(k,dt){const t=performance.now()/1000;bip.position.copy(BP).add(v(0,Math.abs(Math.sin(t*7))*.2,0));const tt=k*4.6;
    for(const f of fall){if(f.done||tt<f.delay)continue;f.K.g.visible=true;f.y-=dt*14;f.K.g.position.y=H(f.x,f.z)+Math.max(0,f.y);f.K.anim(dt,t,{fall:1,scared:1,pardon:1});
     if(f.y<9&&!f.said){f.said=1;shout(f.K.g.position,'Pardon !');MSFX.pardon()}
     if(f.y<=0){f.done=true;burst(f.K.g.position.clone(),0xa6a29a,20,4);MSFX.rumble();f.K.g.visible=false;shout(f.K.g.position,'Pouc ! Pardon !')}}},
   cam:k=>[C.clone().add(v(-14,6,18)),C.clone().add(v(0,6+k*3,0))],snap:true},
  {d:4.6,on(){MSFX.whoosh();say('Et là… une GROSSE boule de feu ! BOUM ! C’est Météorix, la pluie de cailloux vivante !');setTimeout(()=>{mAir=false;MSFX.boom();camShake=1;film.shake=1;bigText('Météorix !');
    burst(LAND.clone().add(v(0,1,0)),0xa6a29a,90,10);burst(LAND.clone().add(v(0,1,0)),0xff8a3d,50,8);setTimeout(()=>MSFX.meteo(),600)},1700)},
   upd(k,dt){const t=performance.now()/1000;M.g.visible=true;
    if(mAir){const q=Math.min(1,k/.37);M.g.position.copy(LAND.clone().add(v(-30*(1-q),60*(1-q),20*(1-q))));M.g.rotation.y=Math.atan2(30,-20);M.anim(dt,t,{roll:12,fire:1})}
    else{M.g.position.copy(LAND);M.g.rotation.y=Math.atan2(BP.x-LAND.x,BP.z-LAND.z);M.anim(dt,t,{shout:k>.6,happy:k>.6,hop:k>.6?3:0})}bip.position.copy(BP)},
   cam:k=>[LAND.clone().add(v(-10,4,12)),LAND.clone().add(v(0,2.5+(1-Math.min(1,k*2.7))*20,0))],snap:true},
  {d:4.8,on(){say('« Je veux JOUER ! » Elle saute sur les dômes… et elle gobe les piles des boucliers ! GLOUPS ! GLOUPS ! GLOUPS !');
    [0,1,2].forEach(i=>setTimeout(()=>{MXW.domes[i].sh.visible=false;piles++;MSFX.hips();burst(Ds[i].clone().add(v(0,5,0)),0x7fe3ff,30,5);floatText('Gloups !',Ds[i].clone().add(v(0,7,0)),'#7fe3ff')},700+i*1100));
    setTimeout(()=>{MSFX.hips();shout(M.g.position.clone().add(v(0,3,0)),'HIPS ! … Pardon !');MSFX.pardon()},4100)},
   upd(k,dt){const t=performance.now()/1000;const i=Math.min(2,Math.floor(k*3.2));const to=Ds[i].clone().add(v(0,5.6,0));M.g.position.lerp(to,Math.min(1,dt*4));
    M.anim(dt,t,{hop:4,happy:1,shout:k>.85});M.g.rotation.y+=dt*3;bip.position.copy(BP).add(v(0,Math.abs(Math.sin(t*9))*.2,0))},
   cam:k=>[C.clone().add(v(15,9,15)),M.g.position.clone().lerp(C,.3).add(v(0,1.5,0))],snap:true},
  {d:3.4,on(){MSFX.whoosh();say('Bip : « Mes boucliers ! » Elle file en roulant vers son cratère, au sud-est. Épreuve 1 : protège le premier dôme des Caillounets !')},
   upd(k,dt){const t=performance.now()/1000;const d=OUT.clone().sub(M.g.position);d.y=0;if(d.length()>1)M.g.position.addScaledVector(d.normalize(),dt*16);M.g.position.y=H(M.g.position.x,M.g.position.z);
    M.g.rotation.y=Math.atan2(d.x,d.z);M.anim(dt,t,{roll:14,fire:1});if(Math.random()<dt*10)burst(M.g.position.clone().add(v(0,.4,0)),0xa6a29a,4,2);bip.position.copy(BP)},
   cam:k=>[C.clone().add(v(-6,7,10)),M.g.position.clone().add(v(0,2,0))]}
 ],()=>{for(const f of fall)scene.remove(f.K.g);MX.s.film=true;save();MX.start();setObjective()});
}
MX.ready=()=>IS_MOON&&WS.intro&&monAfter(PO)&&!tour.on&&!boss.on&&!cine.on;
MX.intro=()=>meteorixIntro();

/* ---------- Placement selon l’avancée ---------- */
function mxPlace(){
 if(!IS_MOON)return;const C=MXM;C.g.scale.setScalar(1.6);C.stars.visible=false;
 if(!MX.s.film){C.g.visible=false;return}
 C.g.visible=true;const L=MXW.lair;const p=new THREE.Vector3(L.front[0],0,L.front[1]);
 if(MX.s.friend){p.addScaledVector(L.fwd,3).add(new THREE.Vector3(L.fwd.z*4,0,-L.fwd.x*4));C.g.scale.setScalar(1.15)}
 p.y=H(p.x,p.z);C.g.position.copy(p);C.g.rotation.y=Math.atan2(L.fwd.x,L.fwd.z);
}
function mxShields(){if(!IS_MOON)return;MXW.domes.forEach(d=>{d.sh.scale.setScalar(1);d.sh.visible=!MX.s.film||MX.s.friend||!!MX.s.crys[d.i]})}
MX.start=()=>{
 if(!IS_MOON)return;const L=MXW.lair;
 mx1Clear();MXS.asking=false;MXS.spawnT=2;MXS.lands=0;MXS.saidHint=false;MXS.shieldT=0;
 for(const r of MXS.testRocks)scene.remove(r.K.g);MXS.testRocks=[];
 MXW.fields.forEach(f=>{f.asking=false;f.pop=0;if(f.kid){scene.remove(f.kid.g);f.kid=null}f.kidT=0;
  if(MXT.field[f.i]){f.st='done';if(!f.M){f.M=mxCountQ(f.i);mxBuildHoles(f)}}
  else if(MXT.cnt[f.i]){f.st='kid';f.M=f.M||mxCountQ(f.i);mxBuildHoles(f);const K=makeCaillou();K.g.scale.setScalar(1.1);K.g.position.copy(mxG(f.x+f.center[0],f.z+f.center[1])).add(mxV(0,.15,0));scene.add(K.g);f.kid=K}
  else f.st='dust'});
 const P=MXS.pileK;P.asking=false;P.p.set(0,0,0);P.v.set(0,0,0);P.air=0;P.vy=0;
 MXW.con.pile.visible=MXT.pw||MX.s.friend;
 MXW.gates.forEach(G=>{G.asking=false;G.cool=0;G.b.st='idle';G.b.p.copy(G.home)});
 mxClearFight();mxShields();
 if(MX.s.friend)L.openDoor(true);else L.close();L.setSlots(monCrys(MX));
 mxPlace();
};
MX.busy=()=>!!(MXS.asking||MXS.active||MXW.fields.some(f=>f.asking)||(MXS.pileK&&MXS.pileK.asking)||MXW.gates.some(G=>G.asking||G.b.st==='serve'));

/* ---------- Session 1 : cibles, carnet, mini-carte ---------- */
MX.trials=()=>[
 {d:MX.s.crys[0],e:'🛡️',t:'Le dôme 1 : renvoie au ciel, à l’épée, les Caillounets qui tombent',p:`${Math.min(MXT.d1,MX1_NEED)}/${MX1_NEED}`},
 {d:MX.s.crys[1],e:'🕳️',t:'Le dôme 2 : souffle la poussière, compte les cratères tout neufs et décoince les Caillounets',p:`${MXT.field.filter(Boolean).length}/3`},
 {d:MX.s.crys[2],e:'🔋',t:'Le dôme 3 : programme le droïde, rattrape la pile et écris le mot de passe du bouclier',p:`${(MXT.droid?1:0)+(MXT.pile?1:0)+(MXT.pw?1:0)}/3`}];
MX.target=()=>{
 const tr=mxTrial();
 if(tr===1)return[MXW.D[0][0],MXW.D[0][1],`Épreuve 1 : protège le dôme 1, renvoie les Caillounets à l’épée (${Math.min(MXT.d1,MX1_NEED)}/${MX1_NEED})`];
 if(tr===2){const f=mxFieldNext();if(!f)return null;return[f.x,f.z,f.st==='kid'?'Épreuve 2 : décoince le Caillounet planté la tête en bas (un coup d’épée)':`Épreuve 2 : souffle la poussière (épée ou Élan) et compte les cratères (${MXT.field.filter(Boolean).length}/3)`]}
 if(tr===3){const C=MXW.con;if(!MXT.droid)return[C.x,C.z,'Épreuve 3 : va à la borne bleue du dôme 3 et frappe-la : programme le droïde'];
  if(!MXT.pile){const p=MXS.pileK.p.lengthSq()>1?MXS.pileK.p:mxG(MXW.CH[0],MXW.CH[1]);return[p.x,p.z,'Épreuve 3 : rattrape le Caillounet qui file avec la pile (un coup d’épée)']}
  return[C.x,C.z,MXT.pw?'Épreuve 3 : regarde le bouclier !':'Épreuve 3 : retourne à la borne et écris le mot de passe']}
 return null;
};
const mxGateNext=()=>MXW.gates.find(G=>!MXT.gate[G.i])||null;
MX.target2=()=>{const G=mxGateNext();if(G)return[G.x,G.z,`Session 2 : renvoie le Caillounet gardien comme au tennis (${MXT.gate.filter(Boolean).length}/3)`];
 return[MXW.A[0],MXW.A[1],'Descends au milieu du cratère : Météorix veut jouer au tennis !']};
MX.map=(c,tx,tz)=>{
 if(!MX.s.film)return;c.font='20px sans-serif';const tr=mxTrial();
 if(tr===1)c.fillText('🛡️',tx(MXW.D[0][0]),tz(MXW.D[0][1]));
 if(tr===2){const f=mxFieldNext();if(f)c.fillText(f.st==='dust'?'☁️':'🕳️',tx(f.x),tz(f.z))}
 if(tr===3){if(MXT.droid&&!MXT.pile){const p=MXS.pileK.p;c.fillText('🔋',tx(p.x||MXW.CH[0]),tz(p.z||MXW.CH[1]))}else c.fillText('🔋',tx(MXW.con.x),tz(MXW.con.z))}
 if(monSession(MX)===2)for(const G of MXW.gates)if(!MXT.gate[G.i])c.fillText('🪨',tx(G.x),tz(G.z));
 c.fillText(MX.s.friend?'😊':'☄️',tx(MXW.LR[0]),tz(MXW.LR[1]));
};

/* ---------- Session 2 : les trois Caillounets gardiens (on apprend le tennis) ---------- */
function mxGateReturn(G){
 const b=G.b;b.st='ret';b.t=0;G.asking=true;SFX.hit();MSFX.pong();MSFX.pardon();G.K.sq=1;burst(b.p.clone().add(mxV(0,1,0)),0xffb36b,30,6);
 floatText(Q.cos.hand==='raquette'?'PONG ! Pardon !':'Renvoyé ! Pardon !',b.p.clone().add(mxV(0,3,0)),'#ffb36b');const k=MXT.gate.filter(Boolean).length;
 say(k===0?'Renvoyé, comme au tennis ! Le Caillounet atterrit tout étourdi… Il te laisse passer si tu réponds.':'Bien renvoyé ! Une question pour passer.');
 setTimeout(()=>mxAsk({kind:['sp','m','sp'][k],title:`🪨 Le Caillounet gardien ${k+1}/3`},()=>{G.asking=false;MXT.gate[G.i]=true;save();b.st='bye';b.t=0;MSFX.pardon();
  floatText('Merci ! Pardon !',G.K.g.position.clone().add(mxV(0,3,0)),'#ffb36b');
  say(mxGateNext()?`Il roule se ranger au bord du cratère. Encore ${3-MXT.gate.filter(Boolean).length} gardien${3-MXT.gate.filter(Boolean).length>1?'s':''} !`:'Les trois gardiens sont passés ! Descends au milieu du cratère : Météorix t’attend pour jouer au tennis !');setObjective()}),1600);
}
function mxGatesUpd(dt,t){
 const on=IS_MOON&&monSession(MX)===2&&!fight.on;let anyZone=false;
 for(const G of MXW.gates){const done=MXT.gate[G.i];G.K.g.visible=on&&(!done||G.b.st==='bye');G.ring.visible=on&&!done;if(!G.K.g.visible)continue;const b=G.b;
  if(b.st==='idle'){G.cool-=dt;b.p.lerp(G.home,Math.min(1,dt*3));G.K.anim(dt,t,{happy:1});G.K.g.rotation.y=Math.atan2(me.p.x-b.p.x,me.p.z-b.p.z);
   if(G.cool<=0&&!done&&G===mxGateNext()&&state==='play'&&!cut&&!me.car&&mxHD(G.home,me.p)<11&&$('modal').classList.contains('hide')){
    if(!G.said){G.said=1;say(MXT.gate.every(x=>!x)?'Un Caillounet gardien ! Il va rouler vers toi : frappe-le avec ton épée quand il entre dans le cercle vert, comme au tennis !':'Attention, il roule vers toi ! Frappe quand il est dans le cercle vert !')}
    mxServe(b,AGE()<=6?3.6:4.6)}}
  else if(b.st==='serve'){const r=mxBallUpd(b,dt,.9,G.miss>=3);G.K.anim(dt,t,{spin:1,scared:mxHD(b.p,me.p)<5});G.K.g.rotation.y=Math.atan2(b.dir.x,b.dir.z);if(mxInZone(b,.9))anyZone=true;
   if(r){if(r==='miss'){mxBump(b.p);G.miss=(G.miss||0)+1;if(G.miss===2)say('Presque ! Attends qu’il entre dans le cercle vert, puis frappe !')}b.st='back';b.t=0}}
  else if(b.st==='back'){b.p.lerp(G.home,Math.min(1,dt*1.5));b.p.y=H(b.p.x,b.p.z);G.K.anim(dt,t,{pardon:1});if(mxHD(b.p,G.home)<.6){b.st='idle';G.cool=2}}
  else if(b.st==='ret'){b.t+=dt;const q=Math.min(1,b.t/1.6);G.K.g.position.copy(b.p);G.K.g.position.y=b.p.y+Math.sin(q*Math.PI)*5;G.K.anim(dt,t,{spin:q<1,dizzy:q>=1,pardon:1});if(q<1)b.p.lerp(G.home,dt*1.2);b.p.y=H(b.p.x,b.p.z);continue}
  else if(b.st==='bye'){b.t+=dt;const A=mxAC();const d=A.clone().sub(b.p);d.y=0;const side=mxV(d.z,0,-d.x).normalize();b.p.addScaledVector(side,dt*4);b.p.y=H(b.p.x,b.p.z);G.K.anim(dt,t,{spin:1,happy:1});if(b.t>2.4){G.K.g.visible=false}}
  G.K.g.position.copy(b.p);G.K.g.position.y+=b.air||0}
 return anyZone;
}

/* ---------- Coups d’épée pendant les épreuves ---------- */
MX.strike=R=>{
 if(!IS_MOON||me.monHit||fight.on)return false;const tr=mxTrial();
 if(tr===1&&!MXS.asking&&mx1Strike(R)){me.monHit=true;return true}
 if(tr===2){const f=mxFieldNext();if(f&&!f.asking){const c=f.st==='kid'&&f.kid?f.kid.g.position:f.g.position;if(Math.hypot(c.x-me.p.x,c.z-me.p.z)<R+(f.st==='dust'?3.2:1.4)){me.monHit=true;mxFieldHit(f);return true}}}
 if(tr===3){const C=MXW.con;if(Math.hypot(C.x-me.p.x,C.z-me.p.z)<R+1.6){if(!MXT.droid){me.monHit=true;mx3Console();return true}if(MXT.pile&&!MXT.pw){me.monHit=true;mx3Password();return true}}
  const P=MXS.pileK;if(MXT.droid&&!MXT.pile&&!P.asking&&Math.hypot(P.p.x-me.p.x,P.p.z-me.p.z)<R+1.4&&Math.abs(P.p.y+P.air-me.p.y)<3.5){me.monHit=true;mx3Catch();return true}}
 if(monSession(MX)===2){for(const G of MXW.gates)if(!MXT.gate[G.i]&&!G.asking&&mxInZone(G.b,.9)){me.monHit=true;mxGateReturn(G);return true}}
 return false;
};
// l’Élan souffle aussi la poussière des cratères
MX.force=p=>{if(!IS_MOON||fight.on)return;if(mxTrial()===2){const f=mxFieldNext();if(f&&f.st==='dust'&&!f.asking&&Math.hypot(f.x-p.x,f.z-p.z)<10)mxFieldHit(f)}};

/* ---------- Interactions ---------- */
if(IS_MOON){
 ITEMS.push({pos:()=>MXM.g.position,r:6,icon:'☄️',label:'Météorix',cond:()=>!me.car&&MX.s.film&&!MX.s.friend&&!fight.on&&monSession(MX)===1.5,act:()=>{
  say(`Chut… Météorix fait la sieste, roulée en boule. Son cratère s’ouvrira dans ${monWaitMin(MX)} minute${monWaitMin(MX)>1?'s':''}, ou à ta prochaine visite.`);MSFX.snore()}});
 ITEMS.push({pos:()=>MXM.g.position,r:6,icon:'☄️',label:'Météorix',cond:()=>!me.car&&MX.s.friend&&!fight.on&&!tour.on&&MXM.g.visible,act:()=>{
  MXM.sq=1;MSFX.meteo();
  say(pick(['Météorix : « Tu savais ? Sur la Terre, l’air fait briller les petits cailloux de l’espace : ce sont les étoiles filantes ! »','Météorix : « Sur la Lune, pas d’air pour me freiner : PAF, je tombe jusqu’au sol ! Pardon ! »','Météorix : « Les cratères de la Lune restent des millions d’années : il n’y a ni vent ni pluie pour les effacer ! »','Météorix : « On rejoue au tennis demain ? PONG ! »','Météorix : « Pardon pour les piles de Bip… je voulais juste jouer à la balle ! »']))}});
 ITEMS.push({pos:()=>MXW.con.g.position,r:3.5,icon:'🔋',label:'Borne du bouclier',cond:()=>!me.car&&mxTrial()===3&&(!MXT.droid||MXT.pile&&!MXT.pw)&&!MXS.asking,act:()=>{if(!MXT.droid)mx3Console();else mx3Password()}});
}

/* ---------- Session 2 : le combat dans le cratère, comme au tennis ---------- */
function mxClearFight(){MXF.st='wait';MXF.t=0;MXF.air=0;MXF.rally=0;MXF.queue=[];if(MXF.decoy){scene.remove(MXF.decoy.K.g);MXF.decoy=null}if(MXW.zone)MXW.zone.visible=false}
const mxRad=()=>1.15*1.6;
const mxBaseSpd=()=>AGE()<=6?5:AGE()<=8?6.2:7.2;
function mxPhaseSpd(){return mxBaseSpd()*[1,1.25,1.45][fight.ph]*(MXF.miss>=2?.8:1)}
function mxFightServe(){// elle (ou un Caillounet en phase 3) roule vers toi
 const P=fight.ph;MXF.t=0;
 if(P===2&&MXF.queue.length){const K=makeCaillou();K.g.scale.setScalar(1.5);scene.add(K.g);const b={p:MXF.home.clone(),dir:new THREE.Vector3(),st:'idle',spd:0,t:0,air:0};
  mxServe(b,mxPhaseSpd()*1.05);MXF.decoy={K,b};MXF.queue.shift();MXF.st='decoy';MSFX.pardon();floatText('À toi, Caillounet !',MXF.home.clone().add(mxV(0,5,0)),'#ffb36b');return}
 const b={p:MXF.p,dir:MXF.dir,st:'idle',spd:0,t:0,air:0};MXF.ball=b;mxServe(b,mxPhaseSpd());MXF.st='serve';MSFX.meteo();
}
function mxFightMiss(){mxBump(MXF.p);MXF.miss++;MXF.st='back';MXF.t=0;MXF.rally=0;
 if(MXF.miss===1)say('Pouf ! Pardon ! Frappe-la quand elle entre dans le cercle vert autour de toi !');else if(MXF.miss===3)say('Elle va plus doucement maintenant. Attends le cercle vert… et frappe !')}
MX.fight={
 pos:()=>MXF.p,rad:()=>mxRad(),
 hint:()=>fight.mode==='stun'?'Vite, frappe Météorix : elle a le tournis !':fight.mode==='q'?'Réponds pour recharger ton épée':fight.mode==='intro'?'Météorix roule vers le milieu du cratère…':MX.fight.phases[fight.ph].hint,
 start(){const L=MXW.lair;L.openDoor();MXM.g.visible=true;MXF.p.set(L.front[0],0,L.front[1]);MXF.p.y=H(MXF.p.x,MXF.p.z);MXF.home.copy(mxAC());MXF.introT=0;MXF.air=0;MXF.miss=0;
  say('Météorix : « Enfin quelqu’un pour jouer ! On fait un tennis ? Je suis la balle ! » Renvoie-la avec ton épée !',true);MSFX.meteo()},
 stun(on){if(on){MXF.st='stun';MXF.air=0;if(MXW.zone)MXW.zone.visible=false}},
 ouch(){MXM.sq=1.2;MXM.shake=1;MSFX.meteo();MSFX.pardon();burst(MXF.p.clone().add(mxV(0,2,0)),0xa6a29a,50,7);burst(MXF.p.clone().add(mxV(0,2,0)),0xff8a3d,24,5);floatText(pick(['Pardon !','Aïe, pardon !','Hi hi ! Pardon !']),MXF.p.clone().add(mxV(0,5,0)),'#ffb36b')},
 upd(dt,t){
  if(fight.mode==='win')return;const C=MXM;
  if(fight.mode==='intro'){MXF.introT+=dt;const d=MXF.home.clone().sub(MXF.p);d.y=0;if(d.length()>.5){MXF.p.addScaledVector(d.normalize(),dt*6);C.g.rotation.y=Math.atan2(d.x,d.z)}MXF.p.y=H(MXF.p.x,MXF.p.z);
   C.g.position.copy(MXF.p);C.anim(dt,t,{roll:8});if(MXF.introT>4)fightPhase();return}
  const st=fight.mode==='stun'||fight.mode==='q';
  if(st){MXF.air=Math.max(0,MXF.air-dt*4);C.g.position.copy(MXF.p);C.anim(dt,t,{dizzy:1,happy:1});if(Math.random()<dt*.6)floatText(pick(['Pardon…','Ça tourne…','Hi hi…']),MXF.p.clone().add(mxV(0,5,0)),'#ffb36b');if(MXW.zone)MXW.zone.visible=false;return}
  C.g.position.copy(MXF.p);C.g.position.y+=MXF.air;
  const rolling=MXF.st==='serve'||MXF.st==='ret'||MXF.st==='back';
  if(!rolling)C.g.rotation.y+=angDiff(C.g.rotation.y,Math.atan2(me.p.x-MXF.p.x,me.p.z-MXF.p.z))*Math.min(1,dt*4);
  else if(MXF.st==='serve')C.g.rotation.y=Math.atan2(MXF.dir.x,MXF.dir.z);
  C.anim(dt,t,{roll:rolling?12:0,fire:MXF.st==='serve',grumpy:MXF.st==='wait',hop:MXF.st==='wait'?3:0,shout:MXF.st==='ret'});
  // l’anneau vert « Maintenant ! »
  const zb=MXF.st==='serve'?MXF.ball:MXF.st==='decoy'&&MXF.decoy?MXF.decoy.b:null;const inZ=zb&&mxInZone(zb,zb===MXF.ball?mxRad():.9);
  if(MXW.zone){MXW.zone.visible=!!zb;if(zb){MXW.zone.position.set(me.p.x,H(me.p.x,me.p.z)+.1,me.p.z);MXW.zone.material.opacity=inZ?.7+Math.sin(t*20)*.2:.22;MXW.zone.material.color.setHex(inZ?0x52d36b:0x9ff3ff)}}
 },
 phases:[
  {intro:'Phase 1 : Météorix roule vers toi comme une balle ! Quand elle entre dans le cercle vert, frappe-la avec ton épée pour la renvoyer !',hint:'Renvoie Météorix avec ton épée (cercle vert !)',nope:'Renvoie-la quand elle roule vers toi !',
   begin(){MXF.st='wait';MXF.t=0;MXF.rally=0},again(){MXF.st='wait';MXF.t=0;MXF.rally=0},
   strike:R=>mxFightReturn(),upd(dt,t){mxFightUpd(dt,t,1)}},
  {intro:'Phase 2 : un échange ! Elle va plus vite, et elle te la renvoie : frappe-la deux fois de suite !',hint:'Renvoie Météorix deux fois de suite',nope:'Attends qu’elle revienne vers toi !',
   begin(){MXF.st='wait';MXF.t=0;MXF.rally=0;say('Elle va plus vite ! Renvoie-la deux fois de suite !')},again(){MXF.st='wait';MXF.t=0;MXF.rally=0},
   strike:R=>mxFightReturn(),upd(dt,t){mxFightUpd(dt,t,2)}},
  {intro:'Phase 3 : encore plus vite ! Elle envoie d’abord deux Caillounets, puis elle fonce elle-même. Renvoie tout !',hint:'Renvoie les Caillounets, puis Météorix',nope:'Renvoie ce qui roule vers toi !',
   begin(){MXF.st='wait';MXF.t=0;MXF.rally=0;MXF.queue=[1,1]},again(){MXF.st='wait';MXF.t=0;MXF.rally=0;MXF.queue=[1,1]},
   strike:R=>mxFightReturn(),upd(dt,t){mxFightUpd(dt,t,1)}}
 ],
 win(done){
  mxClearFight();MXM.sq=1.6;MSFX.meteo();camShake=.5;const hp=MXF.p.clone().add(mxV(0,3,0));burst(hp,0xa6a29a,90,9);
  setTimeout(()=>{bigText('Gagné !');burst(hp,0xffd23d,60,7)},700);
  MX.s.friend=true;MX.s.date=today();SAVE.stars+=25;giveCostume('raquette');save();updHUD();mxShields();
  say('Météorix (toute contente) : « Pardon, Chevalier ! Je voulais juste quelqu’un pour jouer à la balle. Personne ne me la renvoyait… Toi, si ! »',true);
  setTimeout(()=>fadeTo(()=>{if(me.car)mount(false);const A=mxAC();me.p.copy(A.clone().add(mxV(5,0,0)));me.p.y=H(me.p.x,me.p.z);me.v.set(0,0,0);me.yaw=-Math.PI/2;hero.g.position.copy(me.p);hero.g.rotation.y=me.yaw},()=>mxRewardFilm(done)),7000);
 }
};
function mxFightReturn(){// un coup d’épée pendant le combat : on renvoie ce qui arrive dans le cercle vert
 if(MXF.st==='decoy'&&MXF.decoy&&mxInZone(MXF.decoy.b,.9)){const D=MXF.decoy;D.b.st='ret';D.b.t=0;SFX.hit();MSFX.pong();MSFX.pardon();D.K.sq=1;burst(D.b.p.clone().add(mxV(0,1,0)),0xffb36b,30,6);
  floatText(Q.cos.hand==='raquette'?'PONG ! Pardon !':'Renvoyé ! Pardon !',D.b.p.clone().add(mxV(0,3,0)),'#ffb36b');return true}
 if(MXF.st!=='serve'||!mxInZone(MXF.ball,mxRad()))return false;
 MXF.st='ret';MXF.t=0;MXF.from=MXF.p.clone();SFX.hit();MSFX.pong();MXM.sq=1;burst(MXF.p.clone().add(mxV(0,1.5,0)),0xff8a3d,40,7);burst(MXF.p.clone().add(mxV(0,1.5,0)),0x9ff3ff,20,5);camShake=.25;
 floatText(Q.cos.hand==='raquette'?'PONG !':pick(['Renvoyée !','PONG !','Bien joué !']),MXF.p.clone().add(mxV(0,4,0)),'#9ff3ff');MXF.rally++;return true;
}
function mxFightUpd(dt,t,need){
 MXF.t+=dt;
 if(MXF.st==='wait'){MXF.p.lerp(MXF.home,Math.min(1,dt*2));MXF.p.y=H(MXF.p.x,MXF.p.z);if(MXF.t>(AGE()<=6?2:1.5))mxFightServe();return}
 if(MXF.st==='serve'){const r=mxBallUpd(MXF.ball,dt,mxRad(),MXF.miss>=4);if(r)mxFightMiss();return}
 if(MXF.st==='decoy'){const D=MXF.decoy;const b=D.b;D.K.g.position.copy(b.p);D.K.g.position.y+=b.air;
  if(b.st==='serve'){const r=mxBallUpd(b,dt,.9,MXF.miss>=4);D.K.anim(dt,t,{spin:1,fall:1,scared:1});if(r){if(r==='miss')mxBump(b.p);b.st='gone';b.t=0}}
  else{b.t+=dt;D.K.anim(dt,t,{spin:1,pardon:1});D.K.g.position.y+=b.t*b.t*4;if(b.st==='ret')D.K.g.position.addScaledVector(mxV(MXF.home.x-b.p.x,0,MXF.home.z-b.p.z).normalize(),b.t*6);
   if(b.t>1.4){scene.remove(D.K.g);MXF.decoy=null;MXF.st='wait';MXF.t=AGE()<=6?.6:.9}}
  return}
 if(MXF.st==='back'){const d=MXF.home.clone().sub(MXF.p);d.y=0;if(d.length()>.6){MXF.p.addScaledVector(d.normalize(),dt*7)}else{MXF.st='wait';MXF.t=0;if(fight.ph===2)MXF.queue=[1,1]}MXF.p.y=H(MXF.p.x,MXF.p.z);return}
 if(MXF.st==='ret'){const q=Math.min(1,MXF.t/1.5);MXF.p.lerpVectors(MXF.from,MXF.home,q);MXF.p.y=H(MXF.p.x,MXF.p.z);MXF.air=Math.sin(q*Math.PI)*6;
  if(q>=1){MXF.air=0;
   if(MXF.rally>=need){burst(MXF.p.clone(),0xa6a29a,60,8);camShake=.4;MSFX.boom();fightStun('BOUM ! Elle s’écrase au fond du cratère… elle a le tournis ! Vite, frappe-la !')}
   else{MSFX.meteo();floatText('À moi !',MXF.p.clone().add(mxV(0,5,0)),'#ffb36b');say('Elle te la renvoie ! Encore une fois !');const b=MXF.ball;mxServe(b,mxPhaseSpd()*1.1);MXF.st='serve'}}}
}
// la question de la phase (au niveau normal de l’enfant)
MX.fightAsk=onOk=>mxAsk({kind:fight.ph===1?'sp':'m',title:'⚡ Recharge ton épée : réponds juste !'},onOk);
function showMeteorite(then){
 const md=openModal(`<div class="card fact friend"><div class="ctop"><span class="tag">☄️ Nouveau trophée !</span><button class="say" id="sSay">🔊</button></div>
  <div class="fcard"><div class="emo" style="font-size:86px">🪨</div>
  <h2>Un morceau de météorite</h2><p>Météorix t’offre un de ses cailloux. Il est exposé à côté de ta base, sur Mars !</p><p>Et sa raquette-épée 🏓 est dans ta garde-robe 👕 : PONG !</p><p class="rew">Montre-le à tes parents !</p></div>
  <div class="btns"><button class="btn main" id="sOk">Super ! ✓</button></div></div>`,'fcard');
 const txt='Nouveau trophée : un morceau de météorite ! Il est exposé à côté de ta base, sur Mars. Et la raquette-épée est dans ta garde-robe. Montre-le à tes parents !';
 speak(txt);md.querySelector('#sSay').onclick=()=>speak(txt);md.querySelector('#sOk').onclick=()=>{SFX.ok();closeModal();then&&then()};
}
function mxRewardFilm(done){
 const v=mxV;const C=MXM;const A=mxAC();
 const CP=A.clone().add(v(-1.5,0,0));CP.y=H(CP.x,CP.z);C.g.visible=true;C.g.position.copy(CP);C.g.rotation.y=Math.atan2(me.p.x-CP.x,me.p.z-CP.z);C.g.scale.setScalar(1.6);
 const bpos=()=>me.p.clone().add(v(0,2.4,1));let gave=false;let rock=null;
 playFilm([
  {d:5,on(){say('Météorix recrache les trois piles : PTOU, PTOU, PTOU ! « Pardon, Bip ! » Les boucliers des dômes se rallument !');[0,1,2].forEach(i=>setTimeout(()=>{MSFX.hips();burst(C.g.position.clone().add(v(0,3,0)),0x52d36b,30,6);floatText('Ptou !',C.g.position.clone().add(v(0,4+i*.5,0)),'#52d36b')},800+i*700))},
   upd(k,dt){const t=performance.now()/1000;C.anim(dt,t,{happy:1,shout:Math.sin(t*6)>.5});bip.position.copy(bpos()).add(v(0,Math.abs(Math.sin(t*8))*.2,0))},
   cam:k=>{const m=CP.clone().lerp(me.p,.5);return[m.clone().add(v(0,5,-10)),m.add(v(0,1.8,0))]},snap:true},
  {d:5.4,on(){SFX.power();say('Elle te donne sa raquette-épée… et un de ses cailloux : un vrai morceau de météorite pour ta base de Mars !');
    setTimeout(()=>{gave=true;rock=mxRockObj(.6);rock.position.copy(me.p).add(v(.8,1.6,.6));scene.add(rock);MSFX.pardon();floatText('Cadeau ! Pardon !',C.g.position.clone().add(v(0,4.5,0)),'#ffb36b')},1600)},
   upd(k,dt){const t=performance.now()/1000;C.anim(dt,t,{happy:1,hop:4});bip.position.copy(bpos());if(rock)rock.rotation.y+=dt*2},
   cam:k=>[me.p.clone().add(v(-3.5,2.2,3.5)),me.p.clone().add(v(0,1.6,0))],snap:true},
  {d:4,on(){SFX.win();bigText('Météorix est ton amie !');setTimeout(()=>{MSFX.meteo();burst(C.g.position.clone().add(v(0,3,0)),0xffe14d,50,6)},900)},
   upd(k,dt){const t=performance.now()/1000;C.anim(dt,t,{happy:1,hop:5});bip.position.copy(bpos())},
   cam:k=>[CP.clone().add(v(-7,4+k*2,6)),CP.clone().add(v(0,2,0))],snap:true}
 ],()=>{if(rock)scene.remove(rock);applyCostumes();mxPlace();
  showMeteorite(()=>showFriendCard(MX,()=>showTeaser(MX.next,()=>{done();
   say(WS.boss?'Météorix est ton amie : elle joue devant son cratère, au sud-est. Les dômes de Bip ont leurs boucliers. Essaie ta raquette-épée !':'Météorix est ton amie ! Il reste à trouver les trois cristaux de lune pour éteindre le bouclier du Capitaine Grisaille.')})))});
}

/* ---------- Mise à jour ---------- */
let mxIdle=0,mxSnoreT=0;
MX.upd=(dt,t)=>{
 if(!IS_MOON)return;const C=MXM;
 if(film.on)return;
 mx1Upd(dt,t);mxFieldsUpd(dt,t);mx3PileUpd(dt,t);mx3ShieldUpd(dt,t);
 const gz=mxGatesUpd(dt,t);if(!fight.on&&MXW.zone){MXW.zone.visible=monSession(MX)===2&&MXW.gates.some(G=>G.b.st==='serve');if(MXW.zone.visible){MXW.zone.position.set(me.p.x,H(me.p.x,me.p.z)+.1,me.p.z);MXW.zone.material.opacity=gz?.7+Math.sin(t*20)*.2:.22;MXW.zone.material.color.setHex(gz?0x52d36b:0x9ff3ff)}}
 const tr=mxTrial();const Cn=MXW.con;Cn.ring.visible=tr===3&&(!MXT.droid||MXT.pile&&!MXT.pw);Cn.ring.material.opacity=.3+Math.sin(t*5)*.15;Cn.scr.material.color.setHex(MXT.pw||MX.s.friend?0x52d36b:tr===3?(Math.sin(t*6)>0?0xff5a4f:0x7fe3ff):0x7fe3ff);
 MXW.domes.forEach(d=>{d.lamp.material.color.setHex(d.sh.visible?0x52d36b:Math.sin(t*6+d.i)>0?0xff5a4f:0x551515);d.ring.visible=tr===1&&d.i===0;if(d.ring.visible)d.ring.material.opacity=.25+Math.sin(t*4)*.12;
  if(d.sh.visible)d.sh.material.opacity=.14+Math.sin(t*2+d.i)*.05});
 if(fight.on)return;
 const L=MXW.lair;if(!MX.s.friend)L.setSlots(monCrys(MX));L.glow.material.opacity=.18+Math.sin(t*3)*.08;
 if(MX.s.film&&!MX.s.friend){const se=monSession(MX);C.g.visible=true;
  if(se===1.5){C.anim(dt,t,{sleep:1});mxSnoreT+=dt;if(mxSnoreT>4&&mxNear(MXW.LR,40)){mxSnoreT=0;MSFX.snore();floatText('Z z z…',C.g.position.clone().add(mxV(0,4,0)),'#fff')}}
  else{C.anim(dt,t,{hop:2.5,grumpy:1});if(Math.random()<dt*.1&&mxNear(MXW.LR,40)){MSFX.meteo();floatText(pick(['On joue ?','Pardon !','Personne ne joue avec moi…']),C.g.position.clone().add(mxV(0,4,0)),'#ffb36b')}}}
 else if(MX.s.friend){C.anim(dt,t,{happy:1,hop:mxNear(MXW.LR,25)?3:0});mxIdle+=dt;if(mxIdle>14&&state==='play'&&mxNear(MXW.LR,40)){mxIdle=0;MSFX.meteo();floatText(pick(['Coucou !','On joue ?','PONG !']),C.g.position.clone().add(mxV(0,4,0)),'#ffb36b')}}
 // session 2 : une fois les gardiens passés, le combat commence au milieu du cratère
 if(MX.s.film&&!MX.s.friend&&state==='play'&&!cut&&monSession(MX)===2&&!mxGateNext()&&!me.car&&mxNear(MXW.A,12))fightStart(MX);
};

/* ---------- Boss du jour : Météorix rejoint les boss de la Lune (à tour de rôle) ---------- */
MX.daily={n:'Météorix',e:'☄️',ball:0xffb36b,
 hello:'Météorix : « Pardon ! Aujourd’hui, c’est moi le boss du jour ! » Frappe-la quand elle a le tournis !',
 stun:['Météorix a le tournis ! Vite, frappe !','Elle est tout étourdie ! Maintenant !','Pardon… elle tourne ! Vas-y !'],win:'Météorix fait une pluie d’étoiles filantes : « Pardon… et bravo, Chevalier ! »',
 hitT:'Frappe Météorix, elle a le tournis !',waitT:'Météorix : attends qu’elle ait le tournis',goT:'Va jouer avec Météorix, le boss du jour',stepT:'Bats Météorix, le boss du jour : frappe-la quand elle a le tournis',
 G:null,make(){if(!this.G){const C=makeMeteorix();C.g.scale.setScalar(.9);this.G=C}return this.G},
 upd(dt,t,phase){const C=this.G;if(!C)return;C.anim(dt,t,{dizzy:phase==='dizzy',roll:phase==='spin'||phase==='flee'?10:0,fire:phase==='spin',happy:phase==='dizzy'});
  if(phase==='spin')C.g.rotation.y+=dt*9;else C.g.rotation.y=Math.atan2(me.p.x-tm.p.x,me.p.z-tm.p.z)}};
jeuTest({MXT,MXS,MXF,get MXM(){return MXM},get mxTrial(){return mxTrial()},mx1Return,mx1Question,mx1Spawn,mxFieldHit,mxFieldNext,mx3Console,mx3Catch,mx3Password,mxGateReturn,mxGateNext,mxFightReturn,mxServe,mxInZone});
