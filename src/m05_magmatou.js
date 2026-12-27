/* ================= JOUR 5 : MAGMATOU, LE CHAT DE LAVE (Mars) =================
   Personnage original. Gag : il tousse… et PTOU ! il crache des pelotes de laine fumantes (une atterrit sur la tête de Bip).
   Il vole le casque de pilote doré que Bip avait préparé pour le chevalier, et file dans le tunnel de lave secret.
   Session 1 : 🌋 la rivière de lave : sauter de pierre en pierre et allumer 3 cristaux lumineux (chacun fait monter les pierres suivantes),
               🔢 les portes aux énigmes : des suites de nombres gravées dans la pierre, et des pelotes qui sortent de la chatière,
               🧰 le coffre rare : retenir l’ordre des fissures qui brillent, deux fois, pour casser la croûte de lave.
   Session 2 : 3 blocs de neige carbonique à ramasser dans la grotte froide, puis le combat dans la salle chaude :
               1. il bondit de rocher en rocher : le refroidir avec l’Élan (neige carbonique)  2. renvoyer ses pelotes : il s’emmêle
               3. attraper sa queue quand il fait sa toilette (ça le chatouille).
   Récompense : le casque de pilote doré (déguisement). Vrai fait : Mars a de vrais tunnels creusés par d’anciennes coulées de lave. */

/* ---------- Bruitages ---------- */
Object.assign(MSFX,{
 meow:()=>{sweep('triangle',[520,900,640],[.25,.62],.2,[1200,2600,1400]);tone(1040,.3,'sine',.05,.7,.1)},
 mrrr:()=>{for(let i=0;i<10;i++)tone(58+(i%2)*6,.11,'sawtooth',.05,1,i*.1)},
 hiss:()=>{noise(.55,.22,5200)},
 cough:()=>{noise(.12,.3,700);tone(180,.1,'square',.06,.6);noise(.12,.3,650,.25);tone(170,.1,'square',.06,.6,.25)},
 ptou:()=>{sweep('sine',[260,1100],[.18],.22,[700,2400]);noise(.12,.2,2400,.12)},
 sizzle:()=>{noise(.7,.16,6500);noise(.3,.1,3000,.2)},
 rumble:()=>{tone(48,1.3,'sine',.32,.7);noise(1.1,.22,140);noise(.6,.12,400,.5)},
 blub:()=>{tone(140+Math.random()*60,.18,'sine',.14,1.8)},
 chime:i=>{const f=[523,659,784,988,1175][((i%5)+5)%5];tone(f,.45,'triangle',.18,1);tone(f*2,.25,'sine',.05,1,.02)},
 brr:()=>{for(let i=0;i<7;i++)tone(320+(i%2)*90,.06,'square',.06,1,i*.07)},
 cold:()=>{noise(.5,.24,7200);tone(1900,.3,'sine',.07,.5);tone(2600,.2,'triangle',.05,.6,.08)},
 atchoum:()=>{tone(620,.25,'triangle',.14,1.5);noise(.5,.3,3200,.25);tone(240,.3,'sawtooth',.1,.5,.28)},
 stone:()=>{noise(.35,.2,260);tone(90,.35,'sine',.2,.6)},
 door:()=>{noise(1.2,.2,180);tone(60,1.2,'sine',.22,.8)}
});

/* ---------- Le monstre ---------- */
const MG=addMonster({id:'magmatou',day:5,planet:'mars',n:'Magmatou',e:'🐈',where:'Mars · le tunnel de lave',crysC:0xffa04d,crysE:'🔥',
 why:'Il n’était pas méchant : il avait froid aux pattes ! Il voulait juste un coin tout chaud et brillant pour faire la sieste.',
 fact:'Mars a de vrais tunnels creusés par d’anciennes coulées de lave. Depuis l’espace, on voit les trous de leur plafond, comme des puits.',
 factMore:'La lave coulait comme une rivière : le dessus a refroidi et durci, la lave dessous a continué de couler… et a laissé un long tunnel vide. Un jour, des astronautes pourraient s’y abriter.',
 reward:'le casque de pilote doré (un déguisement à porter)',
 story:'Magmatou, le chat de lave, a volé le casque de pilote doré que Bip t’avait préparé ! Traverse la rivière de lave, résous les énigmes des portes, ouvre le coffre rare, puis va le voir dans sa salle chaude.',
 fightT:'Combats Magmatou dans sa salle chaude : 3 phases (les rochers, les pelotes, la queue)',
 wakeT:'Trop tard, il s’est réchauffé ! Recommence le même truc.',
 nextT:['Bravo ! Attention, il change de truc !','Super ! Phase suivante !'],
 next:{id:'ronflor',e:'😴',where:'Mars · Olympus Mons',txt:'Une ombre géante dort dans le plus grand volcan… RRRON… PSCHHH ! À chaque ronflement, les robots sautent en l’air ! C’est Ronflor…'}});
MG.s.tr=Object.assign({lamp:0,door:0,chest:0,ice:[false,false,false],lavaSaid:false},MG.s.tr||{});

/* ---------- Le casque de pilote doré (volé, puis rendu : un déguisement) ---------- */
function makePilotHelmet(s){
 const g=new THREE.Group();const gold=new THREE.MeshLambertMaterial({color:0xffc23d,emissive:0x5a3a00});
 mesh(new THREE.SphereGeometry(.38*s,16,10,0,Math.PI*2,0,Math.PI/1.8),gold,0,0,0,g);
 const vis=new THREE.Mesh(new THREE.SphereGeometry(.4*s,14,8,-.9,1.8,Math.PI/3.2,Math.PI/5),new THREE.MeshLambertMaterial({color:0x2a8ab8,emissive:0x0a3a5a,transparent:true,opacity:.85,side:THREE.DoubleSide}));vis.rotation.y=Math.PI/2;g.add(vis);
 mesh(new THREE.BoxGeometry(.08*s,.06*s,.62*s),lam(0xe23b4e),0,.36*s,0,g);
 for(const k of[-1,1]){const w=mesh(new THREE.BoxGeometry(.04*s,.16*s,.3*s),gold,.38*s*k,.08*s,-.04*s,g);w.rotation.z=.4*k}
 const st=new THREE.Mesh(starGeo,starMat);st.scale.setScalar(.12*s);st.position.set(0,.22*s,.33*s);g.add(st);
 return g;
}
COSTUMES.push({id:'pilotedor',slot:'hat',n:'Casque de pilote doré de Magmatou',e:'🪖'});
{const h=makePilotHelmet(1);h.position.set(0,.02,0);hero.head.add(h);h.visible=false;cosParts.pilotedor=h;}
jeuTest({MG});
//==== LIEU mars ==== tout ce qui suit n’est chargé que sur ce monde ; au-dessus : ce qui sert partout (fiche du Bestiaire, cadeau, annonces)

/* ---------- Le modèle : un chat de roche noire avec des fissures de lave ---------- */
const MG_SIL=new THREE.MeshBasicMaterial({color:0x14121c});
function makeMagma(){
 const g=new THREE.Group();const body=new THREE.Group();body.position.y=1.05;g.add(body);const parts=[];
 const rock=new THREE.MeshLambertMaterial({color:0x3b2224,emissive:0x2a0804,flatShading:true});
 const crack=new THREE.MeshBasicMaterial({color:0xff7a1a});
 const add=(geo,mat,x,y,z,par)=>{const o=mesh(geo,mat,x,y,z,par||body);parts.push([o,mat]);return o};
 const torso=add(new THREE.SphereGeometry(1,14,10),rock,0,0,0);torso.scale.set(.85,.8,1.25);
 // fissures de lave sur le dos
 for(let i=0;i<6;i++){const c=add(new THREE.BoxGeometry(.09,.06,.55),crack,Math.sin(i*1.7)*.45,.72-Math.abs(i-2.5)*.05,-.7+i*.28);c.rotation.y=Math.sin(i*2.3)*.7}
 const head=new THREE.Group();head.position.set(0,.75,1.05);body.add(head);
 add(new THREE.SphereGeometry(.68,14,10),rock,0,0,0,head);
 const ears=[];for(const s of[-1,1]){const e=add(new THREE.ConeGeometry(.24,.5,4),rock,.38*s,.58,-.05,head);e.rotation.z=-.3*s;ears.push(e);add(new THREE.ConeGeometry(.12,.24,4),crack,.4*s,.72,.02,head).rotation.z=-.3*s}
 const eyes=[],pupils=[];
 for(const s of[-1,1]){const e=add(new THREE.SphereGeometry(.2,12,8),lam(0xffe14d),.26*s,.12,.52,head);e.scale.set(1,1.15,.7);eyes.push(e);
  const pu=new THREE.Mesh(new THREE.BoxGeometry(.06,.24,.05),new THREE.MeshBasicMaterial({color:0x1a1020}));pu.position.set(0,0,.17);e.add(pu);pupils.push(pu)}
 const brows=[-1,1].map(s=>{const b=add(new THREE.BoxGeometry(.3,.07,.08),lam(0x2a1a20),.27*s,.38,.55,head);b.rotation.z=-.4*s;return b});
 add(new THREE.SphereGeometry(.11,8,6),lam(0xff8aa8),0,-.05,.66,head);
 const mouth=add(new THREE.TorusGeometry(.13,.035,6,12,Math.PI),lam(0x2a1a20),0,-.2,.6,head);mouth.rotation.z=Math.PI;
 // moustaches de feu
 for(const s of[-1,1])for(let k=0;k<3;k++){const w=add(new THREE.BoxGeometry(.55,.025,.025),crack,.42*s,-.06+(k-1)*.07,.55,head);w.rotation.z=(k-1)*.18*s;w.rotation.y=-.25*s}
 // pattes
 const legs=[];for(const[x,z]of[[-.45,.7],[.45,.7],[-.45,-.7],[.45,-.7]]){const l=add(new THREE.CylinderGeometry(.17,.2,.7,8),rock,x,-.7,z);legs.push(l);add(new THREE.SphereGeometry(.2,8,6),rock,x,-1.02,z+.08)}
 // la queue : une chaîne de boules, le bout brille (phase 3 : on l’attrape)
 const tail=[];for(let i=0;i<7;i++){const t=add(new THREE.SphereGeometry(.17-i*.008,8,6),i===6?crack:rock,0,.2,-1.25-i*.28);tail.push(t)}
 const tip=new THREE.Mesh(new THREE.SphereGeometry(.45,12,8),glowM(0xff9a3a,.35));tail[6].add(tip);
 const stars=new THREE.Group();stars.position.y=2.9;g.add(stars);stars.visible=false;
 for(let i=0;i<5;i++){const s=new THREE.Mesh(starGeo,starMat);s.scale.setScalar(.4);const a=i*Math.PI*2/5;s.position.set(Math.sin(a)*1.2,0,Math.cos(a)*1.2);stars.add(s)}
 const frost=new THREE.Mesh(new THREE.SphereGeometry(1.7,14,10),glowM(0x9fe8ff,0));frost.position.y=1.1;frost.scale.set(1,.9,1.4);g.add(frost);
 const C={g,body,head,ears,eyes,pupils,brows,mouth,legs,tail,tip,stars,frost,crack,rock,parts,wob:0,cool:0,lick:0,curl:false};
 C.sil=on=>parts.forEach(([o,m])=>o.material=on?MG_SIL:m);
 C.mood=f=>{brows.forEach((b,i)=>{b.rotation.z=(f?.2:-.4)*(i?1:-1);b.position.y=f?.44:.38});mouth.rotation.z=f?0:Math.PI;mouth.position.y=f?-.16:-.2};
 C.setCool=k=>{C.cool=clamp(k,0,1);crack.color.setHex(0xff7a1a).lerp(new THREE.Color(0x9fe8ff),C.cool);rock.color.setHex(0x3b2224).lerp(new THREE.Color(0x8a96a8),C.cool*.8);rock.emissive.setHex(0x2a0804).lerp(new THREE.Color(0x1a2a3a),C.cool);frost.material.opacity=C.cool*.35};
 C.anim=(dt,t,o={})=>{
  if(C.wob>0){C.wob-=dt;body.rotation.z=Math.sin(C.wob*35)*.25*C.wob}else body.rotation.z*=.9;
  const run=o.run||0;body.position.y=1.05+(o.hop?Math.abs(Math.sin(t*8))*.4:Math.sin(t*2.6)*.04)+(run?Math.abs(Math.sin(t*14))*.15:0);
  torso.scale.y=.8+Math.sin(t*2.2)*.03;
  legs.forEach((l,i)=>{l.rotation.x=run?Math.sin(t*14+(i%2?Math.PI:0)+(i>1?1.2:0))*.6:0});
  tail.forEach((s,i)=>{const w=Math.sin(t*(o.dizzy?7:3)-i*.6)*(.12+i*.06)*(o.curl?0:1);s.position.x=w*i*.35;s.position.y=.2+i*(o.curl?.05:.1)+(o.curl?Math.sin(i*.9)*.5:0)});
  pupils.forEach((p,i)=>{p.position.x=Math.sin(t*(o.dizzy?9:1.5)+i*2)*.05;p.scale.x=o.dizzy?2.5:1});
  head.rotation.x=o.lick?.45+Math.sin(t*12)*.12:0;head.rotation.y=o.lick?.5:0;
  if(o.shiver){g.position.x+=(Math.random()-.5)*.08;g.position.z+=(Math.random()-.5)*.08}
  stars.visible=!!o.dizzy;stars.rotation.y+=dt*4;
 };
 C.mood(false);C.setCool(0);
 return C;
}
const MGM=makeMagma();scene.add(MGM.g);MGM.g.visible=false;
const MT=MG.s.tr;
const mgTrial=()=>!MG.s.film||MG.s.friend?0:!MG.s.crys[0]?1:!MG.s.crys[1]?2:!MG.s.crys[2]?3:0;

/* ---------- Le décor : tunnel de lave (rivière, portes, salle du coffre), salle chaude, grotte froide ---------- */
const MGW={stones:[],lamps:[],doors:[],cracks:[],ices:[],perches:[]};
if(IS_MARS){
 MGW.zone=[144,200,-32,38];
 // on enlève les rochers naturels de la zone
 {const[x0,x1,z0,z1]=MGW.zone;const inZ=(x,z)=>x>x0&&x<x1&&z>z0&&z<z1;
  for(const c of COL)if(inZ(c.x,c.z)&&!c.id)c.off=true;
  const im=scene.children.find(o=>o.isInstancedMesh&&o.count===340);
  if(im){const m=new THREE.Matrix4(),p=new THREE.Vector3(),q=new THREE.Quaternion(),sc=new THREE.Vector3();for(let i=0;i<im.count;i++){im.getMatrixAt(i,m);m.decompose(p,q,sc);if(inZ(p.x,p.z)){sc.set(0,0,0);m.compose(p,q,sc);im.setMatrixAt(i,m)}}im.instanceMatrix.needsUpdate=true}}
 // murs de basalte (une seule géométrie instanciée)
 const wallP=[];
 for(let x=147;x<=197;x+=2.7)wallP.push([x,34.5]);// mur nord du tunnel, jusqu’au coin
 for(let x=147;x<=183;x+=2.7)wallP.push([x,21.5]);// mur sud du tunnel (ouvert vers le couloir)
 for(let z=19;z>=-3;z-=2.7)wallP.push([183.5,z]);// couloir des portes, côté ouest
 for(let z=32;z>=-3;z-=2.7)wallP.push([197,z]);// couloir des portes, côté est
 // la salle du coffre : un cercle ouvert au nord (couloir) et à l’ouest (vers la salle chaude)
 MGW.chest=[190,-10];for(let i=0;i<16;i++){const a=i/16*Math.PI*2;if(Math.abs(angDiff(a,0))<.5||Math.abs(angDiff(a,-Math.PI/2))<.5)continue;wallP.push([190+Math.sin(a)*7.2,-10+Math.cos(a)*7.2])}
 {const im=new THREE.InstancedMesh(new THREE.DodecahedronGeometry(1,0),lam(0x3a2a2e,{flatShading:true}),wallP.length);im.castShadow=im.receiveShadow=true;
  const m=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler(),s=new THREE.Vector3(),v=new THREE.Vector3();
  wallP.forEach(([x,z],i)=>{const k=1.5+((i*37)%10)/12;e.set(i*.7,i*1.3,i*.4);q.setFromEuler(e);s.set(k,k*(1.4+((i*13)%5)/6),k);v.set(x,H(x,z)+k*.6,z);m.compose(v,q,s);im.setMatrixAt(i,m);addCol(x,z,k*1.05)});
  scene.add(im);MGW.walls=im}
 // arches du plafond du tunnel (le reste du plafond s’est effondré : on voit le ciel par les trous)
 MGW.ribs=[];for(const x of[151,160,169,178,190]){const z=x===190?28:28;const g=new THREE.Group();g.position.set(x,H(x,z),z);scene.add(g);
  const r=mesh(new THREE.TorusGeometry(6.6,.75,6,14,Math.PI),lam(0x3a2a2e,{flatShading:true}),0,0,0,g);r.rotation.y=Math.PI/2;
  for(let k=0;k<3;k++){const c=new THREE.Mesh(new THREE.BoxGeometry(.12,.12,1.4),glowM(0xff7a1a,.8));const a=.5+k*1.05;c.position.set(.5,Math.sin(a)*6.6,Math.cos(a)*6.6);g.add(c)}MGW.ribs.push(g)}
 // la rivière de lave et ses pierres
 MGW.pool={x0:153.5,x1:178.5,z0:22.6,z1:33.4};
 {const P=MGW.pool;let mx=-1e9;for(let x=P.x0;x<=P.x1;x+=1)for(let z=P.z0;z<=P.z1;z+=1)mx=Math.max(mx,H(x,z));MGW.lavaY=mx+.15;
  const lava=new THREE.Mesh(new THREE.BoxGeometry(P.x1-P.x0,3,P.z1-P.z0),new THREE.MeshBasicMaterial({color:0xff5a14}));lava.position.set((P.x0+P.x1)/2,MGW.lavaY-1.5,(P.z0+P.z1)/2);scene.add(lava);MGW.lava=lava;
  // la croûte qui flotte et les bulles
  MGW.crust=[];for(let i=0;i<9;i++){const c=new THREE.Mesh(new THREE.CircleGeometry(.6+(i%3)*.35,7),lam(0x5a2a1a,{flatShading:true}));c.rotation.x=-Math.PI/2;c.position.set(P.x0+2+i*2.6,MGW.lavaY+.03,P.z0+1.5+((i*7)%9));scene.add(c);MGW.crust.push(c)}
  MGW.bub=[];for(let i=0;i<5;i++){const b=new THREE.Mesh(new THREE.SphereGeometry(.35,10,6),glowM(0xffb04d,.9));b.visible=false;scene.add(b);MGW.bub.push({m:b,t:Math.random()*3})}
}
 const young=AGE()<=6;
 const SX=[157,161.6,166.2,170.8,175.4],SZ=[27,29.6,26.8,29.4,27.2];
 MGW.stones=SX.map((x,i)=>{const z=SZ[i];const r=young?1.5:1.3;const top=MGW.lavaY+.75+(i%2)*.35;
  const g=new THREE.Group();g.position.set(x,top,z);scene.add(g);
  const s=mesh(new THREE.CylinderGeometry(r,r*1.15,1.6,8),lam(0x4a3a3e,{flatShading:true}),0,-.8,0,g);
  const ring=new THREE.Mesh(new THREE.TorusGeometry(r,.07,6,20),glowM(0xffb04d,.7));ring.rotation.x=Math.PI/2;ring.position.y=-.02;g.add(ring);
  const pl={x,z,r,top:-999};PLATS.push(pl);return{g,x,z,r,top,pl,i,up:0}});
 // les trois cristaux lumineux (sur les pierres 1, 3 et 4)
 MGW.lamps=[1,3,4].map((si,i)=>{const S=MGW.stones[si];const g=new THREE.Group();g.position.set(S.x+(i===2?0:.5),0,S.z-.6);S.g.add(g);g.position.set(i===2?0:.5,0,-.6);
  const mat=new THREE.MeshLambertMaterial({color:0x8a6a7a,emissive:0x221018,flatShading:true});
  for(let k=0;k<3;k++){const c=mesh(new THREE.OctahedronGeometry(.32+k*.08),mat,(k-1)*.32,.45+k*.12,0,g);c.scale.y=1.8;c.rotation.z=(k-1)*.35}
  const halo=new THREE.Mesh(new THREE.SphereGeometry(1.3,12,8),glowM(0xffd27a,0));halo.position.y=.7;g.add(halo);
  return{g,mat,halo,si,i,lit:false}});
 // le cristal de la première épreuve sort d’une bulle de lave, sur la berge est
 MGW.c1=[181,28];
 // les portes aux énigmes (couloir nord-sud)
 MGW.doors=[20,11,2].map((z,i)=>{const x=190.25,y=H(x,z);const g=new THREE.Group();g.position.set(x,y,z);scene.add(g);
  const slab=mesh(new THREE.BoxGeometry(12.6,4.4,1),lam(0x5a4246,{flatShading:true}),0,2.2,0,g);
  const cv=document.createElement('canvas');cv.width=512;cv.height=160;const tex=new THREE.CanvasTexture(cv);
  const face=new THREE.Mesh(new THREE.PlaneGeometry(7,2.2),new THREE.MeshBasicMaterial({map:tex,transparent:true}));face.position.set(0,2.6,.52);g.add(face);
  const paw=new THREE.Group();paw.position.set(0,1,.55);g.add(paw);const pm=glowM(0xffa04d);
  mesh(new THREE.SphereGeometry(.34,10,8),pm,0,0,0,paw).scale.set(1,.8,.3);for(let k=0;k<4;k++)mesh(new THREE.SphereGeometry(.13,8,6),pm,(k-1.5)*.24,.36+Math.abs(k-1.5)*-.05,0,paw).scale.z=.3;
  const flap=mesh(new THREE.BoxGeometry(1.4,1.1,1.1),lam(0x2a1a20),3.8,.55,.05,g);// la chatière (d’où sortent les pelotes)
  const cols=[-5.4,-2.7,0,2.7,5.4].map(dx=>addCol(x+dx,z,1.45));
  return{g,slab,tex,cv,face,paw,flap,cols,x,z,y,i,seq:null,asking:false,down:0}});
 // la salle du coffre rare et ses quatre fissures
 {const[x,z]=MGW.chest,y=H(x,z);const g=new THREE.Group();g.position.set(x,y,z);scene.add(g);MGW.chestG=g;
  const box=new THREE.Group();g.add(box);mesh(new THREE.BoxGeometry(1.8,1.1,1.2),lam(0x7b4bb3),0,.55,0,box);
  const lid=new THREE.Group();lid.position.set(0,1.1,-.6);box.add(lid);mesh(new THREE.CylinderGeometry(.6,.6,1.8,12,1,false,0,Math.PI),lam(0x8f5fd0),0,0,.6,lid).rotation.z=Math.PI/2;MGW.lid=lid;
  for(const s of[-1,1])mesh(new THREE.BoxGeometry(.16,1.2,1.25),lam(0xffc23d),s*.75,.6,0,box);mesh(new THREE.BoxGeometry(.34,.34,.1),lam(0xffe14d),0,.85,.62,box);
  const crust=new THREE.Mesh(new THREE.DodecahedronGeometry(1.7,1),new THREE.MeshLambertMaterial({color:0x3a2a2e,emissive:0x2a0800,flatShading:true,transparent:true,opacity:.96}));crust.position.y=.9;crust.scale.set(1.2,1,1);g.add(crust);MGW.crustM=crust;
  for(let k=0;k<6;k++){const c=new THREE.Mesh(new THREE.BoxGeometry(.09,.09,1.6),glowM(0xff7a1a));c.position.set(Math.sin(k)*1.2,.6+k*.25,Math.cos(k*1.3)*.9);c.rotation.set(k,k*2,0);crust.add(c)}
  const glow=new THREE.Mesh(new THREE.SphereGeometry(2.3,14,10),glowM(0xc77dff,.15));glow.position.y=1;g.add(glow);MGW.chestGlow=glow;
  MGW.chestCol=addCol(x,z,1.7);
  MGW.cracks=[0,1,2,3].map(i=>{const a=i/4*Math.PI*2+Math.PI/4;const cx=x+Math.sin(a)*3.6,cz=z+Math.cos(a)*3.6;const cg=new THREE.Group();cg.position.set(cx,H(cx,cz)+.06,cz);scene.add(cg);
   const col=[0xff5a5a,0xffa04d,0xffe14d,0xfff4e0][i];const m=new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.35});
   for(let k=0;k<3;k++){const b=new THREE.Mesh(new THREE.PlaneGeometry(.22,1.6-k*.3),m);b.rotation.x=-Math.PI/2;b.rotation.z=(k-1)*.9;cg.add(b)}
   const disc=new THREE.Mesh(new THREE.CircleGeometry(1.3,20),new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.12,depthWrite:false}));disc.rotation.x=-Math.PI/2;disc.position.y=-.02;cg.add(disc);
   const beam=new THREE.Mesh(new THREE.CylinderGeometry(.55,.75,4,12,1,true),glowM(col,0));beam.position.y=2;cg.add(beam);
   return{g:cg,m,disc,beam,x:cx,z:cz,i,flash:0}})}
 // la salle chaude (repaire + arène) et la grotte froide (neige carbonique)
 MGW.lp=[155,-8];
 {const[lx,lz]=MGW.lp;const face=Math.atan2(167.4-lx,3.6-lz);MGW.lair=makeLair(lx,lz,face,0x5a3036);MG.lair=MGW.lair;const L=MGW.lair;
  L.g.traverse(o=>{if(o.isMesh&&o.material&&o.material.emissive&&o.material!==L.slab.material&&!L.slots.includes(o)){o.material.color.setHex(0x4a3236);o.material.emissive.setHex(0x3a0a00)}});
  L.slab.material.color.setHex(0xff9a4d);L.slab.material.emissive.setHex(0x8a2a00);L.glow.material.color.setHex(0xff7a1a);
  MGW.fwd=L.fwd;MGW.arena=[lx+L.fwd.x*17,lz+L.fwd.z*17];
  const[ax,az]=MGW.arena;const back=Math.atan2(-L.fwd.x,-L.fwd.z);
  for(let i=0;i<12;i++){const a=i/12*Math.PI*2;if(Math.abs(angDiff(a,back))<.45)continue;if(Math.abs(angDiff(a,Math.atan2(190-ax,-10-az)))<.4)continue;if(Math.abs(angDiff(a,Math.PI))<.45)continue;
   const x=ax+Math.sin(a)*15.5,z=az+Math.cos(a)*15.5;const s=1.4+(i%3)*.4;const r=mesh(new THREE.DodecahedronGeometry(s,0),lam(0x3a2a2e,{flatShading:true}),x,H(x,z)+s*.4,z,scene);r.scale.y=1.5;addCol(x,z,s)}
  // cinq rochers chauds (phase 1 : il bondit de l’un à l’autre)
  for(let i=0;i<5;i++){const a=i/5*Math.PI*2+.4;const x=ax+Math.sin(a)*8.5,z=az+Math.cos(a)*8.5;const y=H(x,z);const g=new THREE.Group();g.position.set(x,y,z);scene.add(g);
   mesh(new THREE.CylinderGeometry(1.1,1.5,1.5,7),lam(0x4a3236,{flatShading:true}),0,.75,0,g);const top=new THREE.Mesh(new THREE.CircleGeometry(1,7),new THREE.MeshBasicMaterial({color:0xff7a1a,transparent:true,opacity:.7}));top.rotation.x=-Math.PI/2;top.position.y=1.52;g.add(top);
   addCol(x,z,1.25);MGW.perches.push({g,top,x,z,y:y+1.5,i})}}
 // la grotte froide : trois blocs de neige carbonique, à l’ombre
 MGW.ices=[[150,-26],[164,-28],[178,-25]].map(([x,z],i)=>{const y=H(x,z);const g=new THREE.Group();g.position.set(x,y,z);scene.add(g);
  const m=new THREE.MeshLambertMaterial({color:0xf4fbff,emissive:0x4a7a9a,flatShading:true,transparent:true,opacity:.95});
  const b=mesh(new THREE.DodecahedronGeometry(1.1,0),m,0,.9,0,g);b.scale.set(1.2,1,1.1);mesh(new THREE.DodecahedronGeometry(.6,0),m,.9,.4,.5,g);
  const mist=new THREE.Mesh(new THREE.SphereGeometry(1.9,12,8),glowM(0xdff6ff,.18));mist.position.y=.7;mist.scale.y=.5;g.add(mist);
  const col=addCol(x,z,1.3);return{g,b,mist,col,x,z,y,i,hits:0,asking:false,wob:0}});
 // une petite ombre fraîche : un rocher en surplomb au-dessus des blocs
 {const o=mesh(new THREE.BoxGeometry(34,1.2,7),lam(0x3a2a2e,{flatShading:true}),164,H(164,-31)+5.2,-31,scene);o.rotation.z=.04;for(const x of[149,179]){mesh(new THREE.BoxGeometry(2.2,5.4,2.2),lam(0x3a2a2e,{flatShading:true}),x,H(x,-32)+2.7,-32,scene);addCol(x,-32,1.4)}}
}
const mgArena=()=>new THREE.Vector3(MGW.arena[0],H(...MGW.arena),MGW.arena[1]);
const mgIceNext=()=>MGW.ices.find(o=>!MT.ice[o.i])||null;
const mgInPool=(x,z)=>{const P=MGW.pool;return x>P.x0&&x<P.x1&&z>P.z0&&z<P.z1};
const mgHelmet=makePilotHelmet(2.2);scene.add(mgHelmet);mgHelmet.visible=false;

/* ---------- Les suites de nombres (épreuve 2), selon l’âge ---------- */
let mgSeqMiss=0;
function mgSeq(){
 const a=AGE()-(mgSeqMiss>=2?1:0);const R=n=>Math.floor(Math.random()*n);
 let st,start,op='+';
 if(a<=5){st=1;start=1+R(5)}
 else if(a<=6){st=pick([1,1,2]);start=st===2?2*R(4):1+R(10)}
 else if(a<=7){st=pick([2,5,10,-1]);start=st===10?10*(1+R(3)):st===5?5*R(3):st<0?9+R(8):2*R(5)}
 else if(a<=8){st=pick([2,3,5,10,-2,-5]);start=st===-5?40+5*R(4):st===-2?20+2*R(5):st===10?10*R(5)+3*(R(2)):st*(1+R(4))}
 else{const k=R(5);if(k===0){op='×';st=2;start=pick([1,2,3,5])}else if(k===1){st=pick([25,50]);start=st*R(4)}else if(k===2){st=pick([-3,-4,-7]);start=40+R(20)}else{st=pick([3,4,6,9,11]);start=R(20)}}
 const L=AGE()<=6?3:4;const seq=[start];for(let i=1;i<=L;i++)seq.push(op==='×'?seq[i-1]*st:seq[i-1]+st);
 const ans=seq.pop();const rule=op==='×'?'on multiplie par 2 à chaque fois':st>0?`on ajoute ${st} à chaque fois`:`on enlève ${-st} à chaque fois`;
 return{txt:seq.join(', ')+', ?',say:`Suite magique : ${seq.join(', ')}… Combien vient ensuite ?`,ans,cid:'ext',seq,rule,opts:null};
}
function mgDrawDoor(D,solved){
 const c=D.cv.getContext('2d');c.clearRect(0,0,512,160);c.fillStyle='rgba(40,20,24,.85)';c.beginPath();c.roundRect?c.roundRect(6,6,500,148,26):c.rect(6,6,500,148);c.fill();
 c.strokeStyle='#ffa04d';c.lineWidth=6;c.stroke();c.font='700 64px Fredoka,sans-serif';c.textAlign='center';c.textBaseline='middle';
 const t=D.seq?(solved?D.seq.seq.concat(D.seq.ans).join(' · '):D.seq.seq.join(' · ')+' · ?'):'🐾';c.fillStyle=solved?'#9ff3a0':'#ffd27a';c.fillText(t,256,84);D.tex.needsUpdate=true;
}

/* ---------- Épreuve 1 : la rivière de lave et les cristaux lumineux ---------- */
const MG_KINDS=['m','sp','m'];
function mgStoneUp(i,instant){const S=MGW.stones[i];if(!S||S.up)return;S.up=1;
 if(instant){S.g.position.y=S.top;S.pl.top=S.top;S.g.visible=true;return}
 S.g.visible=true;const t0=performance.now();MSFX.stone();burst(new THREE.Vector3(S.x,MGW.lavaY+.3,S.z),0xff7a1a,24,5);
 const an=()=>{const k=Math.min(1,(performance.now()-t0)/1100);S.g.position.y=lerp(MGW.lavaY-1.7,S.top,1-(1-k)*(1-k));if(k<1)requestAnimationFrame(an);else S.pl.top=S.top};an()}
function mgStonesFor(n){return n<=0?2:n===1?4:5}// pierres levées après n cristaux allumés
function lightLamp(Lp){
 Lp.asking=true;say('Le cristal lumineux tremble ! Réponds pour l’allumer.');
 setTimeout(()=>askQ({kind:MG_KINDS[Lp.i],easy:false,title:'💡 Réponds pour allumer le cristal lumineux !',done:first=>{Lp.asking=false;SAVE.stars+=first?3:1;updHUD();
  Lp.lit=true;MT.lamp=Lp.i+1;save();Lp.mat.color.setHex(0xffe9a8);Lp.mat.emissive.setHex(0xff9a2a);Lp.halo.material.opacity=.35;MSFX.chime(Lp.i*2);SFX.crystal();
  const p=Lp.g.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0,1,0));burst(p,0xffd27a,46,7);wave(p,0xffa04d);
  if(Lp.i<2){const from=mgStonesFor(Lp.i),to=mgStonesFor(Lp.i+1);for(let k=from;k<to;k++)setTimeout(()=>mgStoneUp(k),400+(k-from)*500);
   say(Lp.i===0?'Le cristal s’allume… et des pierres sortent de la lave ! Saute dessus jusqu’au cristal suivant.':'Encore des pierres ! Va jusqu’au dernier cristal lumineux.')}
  else{const[x,z]=MGW.c1;const pc=new THREE.Vector3(x,H(x,z)+1.6,z);MSFX.blub();setTimeout(()=>{burst(pc,0xff7a1a,50,8);MSFX.ptou();monGiveCrystal(MG,0,pc,'Le premier cristal sort d’une bulle de lave ! Épreuve 2 : les portes aux énigmes, dans le couloir au bout du tunnel. Suis le rayon !')},700)}
  setObjective()}}),700);
}
// tomber dans la lave : jamais de mal, juste les fesses qui chauffent
let mgSafe=null,mgOuchT=0;
function mgLava(dt){
 if(me.car||!MGW.pool)return;mgOuchT-=dt;
 const inP=mgInPool(me.p.x,me.p.z);
 if(me.ground&&(!inP||me.p.y>MGW.lavaY+.4))mgSafe=me.p.clone();
 if(inP&&me.ground&&me.p.y<MGW.lavaY+.35&&state==='play'&&mgOuchT<=0){mgOuchT=1;
  const back=mgSafe&&!mgInPool(mgSafe.x,mgSafe.z)||mgSafe&&mgSafe.y>MGW.lavaY+.4?mgSafe.clone():new THREE.Vector3(MGW.pool.x0-2,0,28);
  const p=me.p.clone();burst(p.clone().add(new THREE.Vector3(0,.6,0)),0x777777,22,4);burst(p,0xff7a1a,20,5);MSFX.sizzle();SFX.boing();
  floatText(pick(['Ouille, ça chauffe !','Aïe, mes fesses !','Pschhh !']),p.clone().add(new THREE.Vector3(0,2.4,0)),'#ffa04d');
  me.p.copy(back);me.p.y=Math.max(back.y||0,H(back.x,back.z))+.3;me.v.set(0,6.5,0);me.ground=false;
  if(!MT.lavaSaid){MT.lavaSaid=true;save();say('Ouille ! La lave, ça chauffe les fesses ! Bip t’a rattrapé. Saute de pierre en pierre avec le bouton Sauter.')}
  else if(Math.random()<.4)say(pick(['Pschhh ! Tes fesses fument ! Saute un peu plus loin.','Hop, Bip te rattrape ! Essaie encore.']))}
}

/* ---------- Épreuve 2 : les portes aux énigmes ---------- */
const mgYarn=[];
function mgMakeYarn(){const g=new THREE.Group();const m=lam(pick([0xff6f61,0xffa04d,0xc77dff]));mesh(new THREE.SphereGeometry(.45,10,8),m,0,0,0,g);
 for(let k=0;k<3;k++){const t=mesh(new THREE.TorusGeometry(.46,.05,5,14),lam(0xfff4e0),0,0,0,g);t.rotation.set(k*1.1,k*.7,0)}return g}
function mgSpawnYarn(from,dir,spd,back){const m=mgMakeYarn();m.position.copy(from);scene.add(m);const v=dir.clone().setY(0).setLength(spd);mgYarn.push({m,v,life:6,back:!!back});MSFX.ptou()}
function mgClearYarn(){for(const y of mgYarn)scene.remove(y.m);mgYarn.length=0}
function mgYarnUpd(dt){
 for(let i=mgYarn.length-1;i>=0;i--){const y=mgYarn[i];y.life-=dt;if(state!=='play'&&!y.back)continue;
  y.m.position.addScaledVector(y.v,dt);const gy=H(y.m.position.x,y.m.position.z);y.m.position.y=y.back?y.m.position.y:gy+.45;y.m.rotation.x+=dt*y.v.length()*1.5;
  if(Math.random()<dt*5)burst(y.m.position.clone().add(new THREE.Vector3(0,.5,0)),0x8a8a8a,2,1.2);
  if(y.back){// renvoyée par l’épée : elle file vers Magmatou
   const tgt=MF.p.clone().add(new THREE.Vector3(0,1.4,0));const d=tgt.clone().sub(y.m.position);y.v.copy(d.setLength(16));y.m.position.y+=(tgt.y-y.m.position.y)*Math.min(1,dt*4);
   if(y.m.position.distanceTo(tgt)<1.6){scene.remove(y.m);mgYarn.splice(i,1);mgTangle();continue}}
  else if(state==='play'&&me.inv<=0&&Math.hypot(y.m.position.x-me.p.x,y.m.position.z-me.p.z)<1.1&&me.p.y<gy+1.6){// pas de cœur perdu : juste une poussée
   const d=me.p.clone().sub(y.m.position).setY(0).setLength(7);me.v.x=d.x;me.v.z=d.z;me.v.y=4;me.ground=false;me.inv=.9;SFX.boing();floatText(pick(['Pouf !','Pfiou, ça chauffe !','Boing !']),me.p.clone().add(new THREE.Vector3(0,2.3,0)),'#fff');y.life=0}
  if(y.life<=0){burst(y.m.position,0xffa04d,10,3);scene.remove(y.m);mgYarn.splice(i,1)}}
}
function mgYarnStrike(R){
 for(const y of mgYarn){if(y.back)continue;const d=Math.hypot(y.m.position.x-me.p.x,y.m.position.z-me.p.z);if(d>R+1.1)continue;
  me.monHit=true;if(fight.on&&fight.ph===1&&fight.mode==='act'){y.back=true;y.life=4;SFX.hit();floatText('Renvoyée !',y.m.position.clone().add(new THREE.Vector3(0,1.2,0)),'#ffd27a');camShake=.2;return true}
  y.life=0;SFX.poof();SAVE.stars++;updHUD();floatText('Pouf ! +1 ⭐',y.m.position.clone().add(new THREE.Vector3(0,1.2,0)),'#ffd27a');return true}
 return false;
}
const mgDoorNext=()=>MGW.doors.find(D=>MT.door<=D.i)||null;
function openDoorQ(D){
 D.asking=true;if(!D.seq){D.seq=mgSeq();mgDrawDoor(D,false)}
 say(D.i===0?'Une porte avec une énigme de Magmatou : une suite de nombres ! Trouve le nombre qui vient ensuite.':'Encore une suite magique ! Regarde bien comment les nombres changent.');
 setTimeout(()=>askQ({kind:'m',M:D.seq,easy:false,title:`🔢 Énigme de la porte ${D.i+1}/3`,intro:'Regarde la porte : quel nombre vient ensuite ?',done:first=>{D.asking=false;SAVE.stars+=first?3:1;updHUD();
  mgSeqMiss=first?0:mgSeqMiss+1;MT.door=D.i+1;save();mgDrawDoor(D,true);
  setTimeout(()=>say(`${D.seq.seq.concat(D.seq.ans).join(', ')} : ${D.seq.rule} !`),200);
  setTimeout(()=>mgDoorDown(D),1600);setObjective()}}),900);
}
function mgDoorDown(D,instant){D.cols.forEach(c=>c.off=true);if(instant){D.g.visible=false;return}
 MSFX.door();camShake=.3;burst(new THREE.Vector3(D.x,D.y+1,D.z),0xb08a7a,40,6);const t0=performance.now();
 const an=()=>{const k=Math.min(1,(performance.now()-t0)/1500);D.g.position.y=D.y-k*4.6;if(k<1)requestAnimationFrame(an);else{D.g.visible=false;
  if(D.i===2){const p=new THREE.Vector3(D.x,D.y+2.2,D.z-3);monGiveCrystal(MG,1,p,'Les trois portes sont ouvertes ! Épreuve 3 : le coffre rare, dans la salle au bout du couloir. Regarde bien les fissures qui brillent !')}
  else say(`La porte s’enfonce dans le sol ! Encore ${2-D.i} porte${2-D.i>1?'s':''}. Attention aux pelotes qui sortent de la chatière !`)}};an()}
let mgYarnT=3;
function mgDoorsUpd(dt){
 if(mgTrial()!==2||state!=='play'||cut)return;const D=mgDoorNext();if(!D||D.asking)return;
 D.paw.scale.setScalar(1+Math.abs(Math.sin(performance.now()/300))*.25);
 const d=Math.hypot(me.p.x-D.x,me.p.z-D.z);mgYarnT-=dt;
 if(d<20&&me.p.z>D.z+1.5&&mgYarnT<=0){mgYarnT=AGE()<=6?5.5:3.8;const fp=D.flap.getWorldPosition(new THREE.Vector3());fp.z+=1;fp.x+=(Math.random()-.5)*1;
  mgSpawnYarn(fp,new THREE.Vector3((me.p.x-fp.x)*.25,0,1),AGE()<=6?3.2:4.2);floatText('Keuh… PTOU !',fp.clone().add(new THREE.Vector3(0,1.6,0)),'#ffa04d')}
}

/* ---------- Épreuve 3 : le coffre rare (retenir l’ordre des fissures) ---------- */
const mgSimon={pend:false,on:false,seq:[],pos:0,show:false,t:0,step:0,fails:0,cool:0};
function mgSimonLen(){return(AGE()<=6?3:AGE()<=8?4:5)+(MT.chest>=1?1:0)-Math.min(2,mgSimon.fails>=2?1+(mgSimon.fails>=4?1:0):0)}
function mgSimonStart(){
 const n=Math.max(2,mgSimonLen());const s=[];for(let i=0;i<n;i++){let k;do k=Math.floor(Math.random()*4);while(i&&k===s[i-1]);s.push(k)}
 Object.assign(mgSimon,{on:true,seq:s,pos:0,show:true,t:-1.2,step:-1});
 say(MT.chest===0?'Le coffre rare est pris dans la lave froide ! Regarde bien l’ordre des fissures qui brillent… puis frappe-les avec ton épée dans le même ordre.':'Encore une fois, un peu plus long ! Regarde bien…');setObjective();
}
function mgCrackFlash(i,long){const C=MGW.cracks[i];C.flash=long?.75:.45;MSFX.chime(i);burst(new THREE.Vector3(C.x,H(C.x,C.z)+.6,C.z),[0xff5a5a,0xffa04d,0xffe14d,0xfff4e0][i],14,4)}
function mgSimonUpd(dt){
 for(const C of MGW.cracks){C.flash=Math.max(0,C.flash-dt);const on=C.flash>0;C.m.opacity=on?1:mgTrial()===3?.6:.25;C.disc.material.opacity=on?.7:mgTrial()===3?.3:.1;C.beam.material.opacity=on?.55*Math.min(1,C.flash*4):0;C.g.scale.setScalar(on?1.15:1)}
 if(!mgSimon.on||!mgSimon.show||state!=='play')return;
 mgSimon.t+=dt;const gap=AGE()<=6?1.1:.85;
 const st=Math.floor(mgSimon.t/gap);if(mgSimon.t>=0&&st!==mgSimon.step&&st<mgSimon.seq.length){mgSimon.step=st;mgCrackFlash(mgSimon.seq[st],true)}
 if(mgSimon.t>=mgSimon.seq.length*gap+.3){mgSimon.show=false;say('À toi ! Frappe les fissures dans le même ordre.')}
}
function mgSimonStrike(R){
 if(!mgSimon.on||mgSimon.show)return false;let best=null,bd=1e9;
 for(const C of MGW.cracks){const d=Math.hypot(C.x-me.p.x,C.z-me.p.z);if(d<R+1.3&&d<bd){bd=d;best=C}}
 if(!best)return false;me.monHit=true;mgCrackFlash(best.i);
 if(best.i===mgSimon.seq[mgSimon.pos]){mgSimon.pos++;floatText(['Un !','Deux !','Trois !','Quatre !','Cinq !','Six !'][mgSimon.pos-1]||'Oui !',new THREE.Vector3(best.x,H(best.x,best.z)+2,best.z),'#ffd27a');
  if(mgSimon.pos>=mgSimon.seq.length){mgSimon.on=false;mgSimon.fails=0;mgSimonWin()}}
 else{mgSimon.fails++;mgSimon.on=false;MSFX.hiss();SFX.no();floatText('Pfff…',new THREE.Vector3(best.x,H(best.x,best.z)+2,best.z),'#9a8fbf');
  say('Pfff… La lave redurcit ! Ce n’était pas le bon ordre. On recommence, regarde bien.');mgSimon.pend=true;setTimeout(()=>{mgSimon.pend=false;if(mgTrial()===3)mgSimonStart()},3200)}
 return true;
}
function mgSimonWin(){
 const[x,z]=MGW.chest;const p=new THREE.Vector3(x,H(x,z)+1.4,z);SFX.crystal();burst(p,0xff7a1a,40,7);camShake=.3;
 MGW.crustM.scale.multiplyScalar(MT.chest===0?.8:.5);MSFX.stone();
 mgSimon.pend=true;const first=MT.chest===0;say(first?'Crac ! La croûte se fend. Le coffre a un premier cadenas : réponds !':'Crac ! La croûte éclate ! Dernier cadenas du coffre : réponds !');
 setTimeout(()=>askQ({kind:first?'sp':'m',easy:false,title:first?'🔐 Premier cadenas du coffre rare':'🔐 Dernier cadenas du coffre rare',done:ok=>{SAVE.stars+=ok?3:1;updHUD();MT.chest++;save();
  if(MT.chest>=2){mgSimon.pend=false;mgChestOpen()}else{say('Le premier cadenas s’ouvre ! Encore une suite de fissures, un peu plus longue.');setTimeout(()=>{mgSimon.pend=false;if(mgTrial()===3&&MT.chest<2)mgSimonStart()},2600)}
  setObjective()}}),1500);
}
function mgChestOpen(instant){
 MGW.crustM.visible=false;MGW.chestCol.r=1.2;
 if(instant){MGW.lid.rotation.x=-1.6;return}
 const t0=performance.now();SFX.open();const an=()=>{const k=Math.min(1,(performance.now()-t0)/900);MGW.lid.rotation.x=-1.6*k;if(k<1)requestAnimationFrame(an)};an();
 const[x,z]=MGW.chest;const p=new THREE.Vector3(x,H(x,z)+2.2,z);setTimeout(()=>{burst(p,0xc77dff,50,8);burst(p,0xffd27a,40,7);SAVE.stars+=10;updHUD();floatText('+10 ⭐',p.clone().add(new THREE.Vector3(0,1.5,0)),'#ffd23d');
  monGiveCrystal(MG,2,p,'')},700);
}

/* ---------- Le film d’annonce (~21 s) ---------- */
let mgYarnBip=null;
function magmaIntro(){
 const v=(x,y,z)=>new THREE.Vector3(x,y,z);const C=MGM;
 const f=new THREE.Vector3(Math.sin(me.yaw),0,Math.cos(me.yaw));const side=new THREE.Vector3(f.z,0,-f.x);
 const HP=me.p.clone().addScaledVector(f,4.5);HP.y=H(HP.x,HP.z);
 const crackP=HP.clone().addScaledVector(side,5).addScaledVector(f,3);crackP.y=H(crackP.x,crackP.z);
 const hole=new THREE.Mesh(new THREE.CircleGeometry(1.6,16),new THREE.MeshBasicMaterial({color:0xff6a1a}));hole.rotation.x=-Math.PI/2;hole.position.copy(crackP).add(v(0,.06,0));hole.scale.setScalar(.01);scene.add(hole);
 mgHelmet.visible=true;mgHelmet.scale.setScalar(1);mgHelmet.position.copy(HP).add(v(0,.5,0));mgHelmet.rotation.set(0,0,0);
 C.g.visible=false;C.sil(true);C.mood(false);C.setCool(0);C.g.scale.setScalar(1);
 const yarn=mgMakeYarn();yarn.visible=false;scene.add(yarn);let yv=null;
 const run=(to,dt,k)=>{const d=to.clone().sub(C.g.position);d.y=0;const L=d.length();if(L>.05){C.g.rotation.y=Math.atan2(d.x,d.z);C.g.position.addScaledVector(d.normalize(),Math.min(L,dt*k))}C.g.position.y=H(C.g.position.x,C.g.position.z)};
 playFilm([
  {d:4.2,on(){say('Bip : « Surprise ! Je t’ai préparé un casque de pilote tout doré ! Tu l’essaies ? … Mais… le sol tremble ! »');MSFX.rumble();film.shake=.25},
   upd(k,dt){const t=performance.now()/1000;mgHelmet.rotation.y=t*1.2;mgHelmet.position.y=HP.y+.5+Math.sin(t*3)*.1;if(k>.55){hole.scale.setScalar(Math.min(1,(k-.55)*3));film.shake=.3;if(Math.random()<dt*14)burst(crackP.clone().add(v(0,.3,0)),0xff7a1a,4,4)}},
   cam:k=>[HP.clone().addScaledVector(f,-6).addScaledVector(side,-2).add(v(0,2.6,0)),HP.clone().add(v(0,.8,0))]},
  {d:4.6,on(){C.g.visible=true;C.g.position.copy(crackP).add(v(0,-1.5,0));MSFX.rumble();setTimeout(()=>{C.sil(false);MSFX.meow();bigText('Magmatou !');burst(crackP.clone().add(v(0,1.5,0)),0xff7a1a,50,8)},1300);
    say('Un chat de lave saute de la fissure ! C’est Magmatou ! Il adore tout ce qui est chaud… et tout ce qui brille.')},
   upd(k,dt){const t=performance.now()/1000;const j=Math.min(1,k*2.2);C.g.position.set(crackP.x,crackP.y-1.5+Math.sin(j*Math.PI)*4+j*1.5,crackP.z);C.g.rotation.y=Math.atan2(HP.x-crackP.x,HP.z-crackP.z);C.anim(dt,t,{hop:k>.5});if(k>.6)C.g.position.y=H(crackP.x,crackP.z)},
   cam:k=>[crackP.clone().addScaledVector(side,6).addScaledVector(f,-4).add(v(0,2.2,0)),crackP.clone().add(v(0,1.4,0))],snap:true},
  {d:4.8,on(){say('Il renifle le casque… Keuh, keuh… PTOU ! Il crache une pelote de laine fumante… sur la tête de Bip ! Ha ha !');MSFX.cough();
    setTimeout(()=>{MSFX.ptou();yarn.visible=true;yarn.position.copy(C.g.position).add(v(0,2,0));const bp=bip.position.clone();yv={from:yarn.position.clone(),to:bp,t:0}},1400)},
   upd(k,dt){const t=performance.now()/1000;run(HP.clone().addScaledVector(side,1.6),dt,3);C.anim(dt,t,{run:k<.3?1:0,lick:k>.7});
    if(yv){yv.t=Math.min(1,yv.t+dt*1.6);const b=bip.position.clone().add(v(0,.45,0));yarn.position.lerpVectors(yv.from,b,yv.t);yarn.position.y+=Math.sin(yv.t*Math.PI)*2.5;yarn.rotation.x+=dt*9;
     if(yv.t>=1&&!mgYarnBip){mgYarnBip=yarn;yarn.scale.setScalar(.75);floatText('Bip-pouf !',b.clone().add(v(0,1,0)),'#ffa04d');SFX.boing()}
     if(mgYarnBip){yarn.position.copy(bip.position).add(v(0,.42,0));if(Math.random()<dt*8)burst(yarn.position.clone().add(v(0,.4,0)),0x8a8a8a,2,1)}}},
   cam:k=>[HP.clone().addScaledVector(f,-5).addScaledVector(side,3).add(v(0,2.6,0)),HP.clone().addScaledVector(side,.8).add(v(0,1.4,0))]},
  {d:4,on(){say('Hé ! Il prend le casque doré dans sa gueule et il file vers l’est !');MSFX.meow();SFX.no()},
   upd(k,dt){const t=performance.now()/1000;const to=HP.clone().add(v(30,0,6));run(to,dt,k<.2?0:11);mgHelmet.position.copy(C.g.position).add(v(0,1.9,0)).addScaledVector(new THREE.Vector3(Math.sin(C.g.rotation.y),0,Math.cos(C.g.rotation.y)),1.5);C.anim(dt,t,{run:1})},
   cam:k=>[HP.clone().addScaledVector(f,-5).add(v(0,3.4,0)),C.g.position.clone().add(v(0,1.2,0))]},
  {d:3.8,on(){say('Il se cache dans un tunnel de lave secret ! Bip t’emmène à l’entrée. Épreuve 1 : traverse la rivière de lave en sautant de pierre en pierre.')},
   upd(k,dt){const t=performance.now()/1000;C.g.position.set(176,MGW.lavaY,28);C.g.rotation.y=Math.PI/2;mgHelmet.position.set(177.6,MGW.lavaY+1.9,28);C.anim(dt,t,{run:1});
    C.g.position.x=168+k*16;mgHelmet.position.x=C.g.position.x+1.5;C.g.position.y=MGW.lavaY+Math.abs(Math.sin(k*18))*1.2},
   cam:k=>[v(146,MGW.lavaY+7,36),v(168,MGW.lavaY+1,28)],snap:true}
 ],()=>{scene.remove(hole);mgHelmet.visible=false;C.sil(false);MG.s.film=true;save();
  // Bip emmène le chevalier (et le glisseur) à l’entrée du tunnel
  fadeTo(()=>{const ex=147,ez=28;me.p.set(ex,H(ex,ez),ez);me.v.set(0,0,0);me.yaw=Math.PI/2;camYaw=me.yaw+Math.PI;hero.g.position.copy(me.p);
   car.p.set(140,H(140,32)+.6,32);car.yaw=Math.PI/2;car.spd=0;car.col.x=car.p.x;car.col.z=car.p.z;sp.g.position.copy(car.p);sp.g.rotation.set(0,car.yaw,0);MG.start();setObjective()},
   ()=>{setTimeout(()=>{if(state==='play'&&!cut)say('Épreuve 1 : frappe le cristal lumineux sur la pierre avec ton épée. Attention : la lave, ça chauffe les fesses !')},300)});
  setTimeout(()=>{if(mgYarnBip){burst(mgYarnBip.position,0xffa04d,16,3);scene.remove(mgYarnBip);mgYarnBip=null}},9000)});
}
MG.ready=()=>IS_MARS&&SV.panels&&WS.intro&&monAfter(CR)&&!tour.on;
MG.intro=()=>magmaIntro();

/* ---------- Placement selon l’avancée ---------- */
function mgPlace(){
 if(!IS_MARS)return;const L=MGW.lair,fr=MG.s.friend;
 MGM.setCool(0);MGM.g.scale.setScalar(1);MGM.stars.visible=false;MGM.body.rotation.set(0,0,0);
 if(fr){MGM.g.visible=true;MGM.mood(true);MGM.sil(false);const h=L.front;MGM.g.position.set(h[0]+L.fwd.x*2,0,h[1]+L.fwd.z*2);MGM.g.position.y=H(MGM.g.position.x,MGM.g.position.z);MGM.g.rotation.y=L.face}
 else if(MG.s.film){MGM.g.visible=true;MGM.mood(false);MGM.sil(false);MGM.g.position.set(L.x+L.fwd.x*4.8,L.y,L.z+L.fwd.z*4.8);MGM.g.rotation.y=L.face}
 else MGM.g.visible=false;
}
MG.start=()=>{
 if(!IS_MARS)return;const fr=MG.s.friend,L=MGW.lair,done1=MG.s.crys[0]||fr||!MG.s.film;
 const nUp=done1?MGW.stones.length:mgStonesFor(MT.lamp);
 MGW.stones.forEach((S,i)=>{S.up=0;S.pl.top=-999;S.g.position.y=MGW.lavaY-1.7;S.g.visible=false;if(i<nUp)mgStoneUp(i,true)});
 MGW.lamps.forEach(Lp=>{Lp.asking=false;Lp.lit=done1||MT.lamp>Lp.i;Lp.mat.color.setHex(Lp.lit?0xffe9a8:0x8a6a7a);Lp.mat.emissive.setHex(Lp.lit?0xff9a2a:0x221018);Lp.halo.material.opacity=Lp.lit?.3:0});
 const done2=MG.s.crys[1]||fr||!MG.s.film;
 MGW.doors.forEach(D=>{D.asking=false;D.seq=null;D.g.position.y=D.y;const down=done2||MT.door>D.i;D.g.visible=!down;D.cols.forEach(c=>c.off=down);mgDrawDoor(D,false)});
 const done3=MG.s.crys[2]||fr||!MG.s.film;mgSimon.on=false;mgSimon.pend=false;
 MGW.crustM.visible=!done3;MGW.crustM.scale.set(1.2,1,1).multiplyScalar(MT.chest>=1&&!done3?.8:1);MGW.chestCol.r=1.7;MGW.lid.rotation.x=0;if(done3&&MG.s.film)mgChestOpen(true);
 MGW.ices.forEach(o=>{o.g.visible=fr||!MT.ice[o.i];o.col.off=!o.g.visible;o.hits=0;o.asking=false});
 mgClearYarn();if(fr)L.openDoor(true);else L.close();L.setSlots(monCrys(MG));mgPlace();
};
MG.busy=()=>mgSimon.on||mgSimon.pend;

/* ---------- Session 1 : cibles, carnet, mini-carte ---------- */
MG.trials=()=>[
 {d:MG.s.crys[0],e:'🌋',t:'Traverse la rivière de lave et allume les 3 cristaux lumineux',p:`${Math.min(3,MT.lamp)}/3`},
 {d:MG.s.crys[1],e:'🔢',t:'Ouvre les 3 portes aux énigmes (des suites de nombres)',p:`${Math.min(3,MT.door)}/3`},
 {d:MG.s.crys[2],e:'🧰',t:'Ouvre le coffre rare : frappe les fissures dans le bon ordre',p:`${Math.min(2,MT.chest)}/2`}];
MG.target=()=>{
 const tr=mgTrial();
 if(tr===1){const Lp=MGW.lamps[Math.min(2,MT.lamp)];const p=Lp.g.getWorldPosition(new THREE.Vector3());
  return[p.x,p.z,me.p.x<145||me.p.x>184||Math.abs(me.p.z-28)>7?'Épreuve 1 : va au tunnel de lave, à l’est, et traverse la rivière de lave':`Épreuve 1 : saute de pierre en pierre et frappe le cristal lumineux (${MT.lamp}/3)`]}
 if(tr===2){const D=mgDoorNext();if(D)return[D.x,D.z+2,`Épreuve 2 : frappe la patte sur la porte et trouve la suite (${MT.door}/3)`]}
 if(tr===3)return[MGW.chest[0],MGW.chest[1],mgSimon.on?(mgSimon.show?'Regarde bien l’ordre des fissures…':'Frappe les fissures dans le même ordre'):`Épreuve 3 : ouvre le coffre rare (${MT.chest}/2)`];
 return null;
};
MG.target2=()=>{const o=mgIceNext();if(o)return[o.x,o.z,`Session 2 : ramasse la neige carbonique de la grotte froide (${MT.ice.filter(Boolean).length}/3)`];
 return[MGW.arena[0],MGW.arena[1],'Entre dans la salle chaude de Magmatou !']};
MG.map=(c,tx,tz)=>{
 if(!MG.s.film)return;c.font='20px sans-serif';const tr=mgTrial();
 if(tr===1){const Lp=MGW.lamps[Math.min(2,MT.lamp)];const p=Lp.g.getWorldPosition(new THREE.Vector3());c.fillText('💡',tx(p.x),tz(p.z))}
 if(tr===2){const D=mgDoorNext();if(D)c.fillText('🔢',tx(D.x),tz(D.z))}
 if(tr===3)c.fillText('🧰',tx(MGW.chest[0]),tz(MGW.chest[1]));
 if(monSession(MG)===2)for(const o of MGW.ices)if(!MT.ice[o.i])c.fillText('❄️',tx(o.x),tz(o.z));
 c.fillText(MG.s.friend||monSession(MG)===2?'🐈':'💤',tx(MGW.lp[0]),tz(MGW.lp[1]));
};
MG.strike=R=>{
 if(!IS_MARS||me.monHit||fight.on)return false;
 if(mgYarnStrike(R))return true;
 const tr=mgTrial();
 if(tr===1){const Lp=MGW.lamps[MT.lamp];if(Lp&&!Lp.asking){const p=Lp.g.getWorldPosition(new THREE.Vector3());if(Math.hypot(p.x-me.p.x,p.z-me.p.z)<R+1.7&&Math.abs(me.p.y-(p.y))<2.5){me.monHit=true;lightLamp(Lp);return true}}}
 if(tr===2){const D=mgDoorNext();if(D&&!D.asking&&Math.abs(me.p.z-D.z)<R+1.6&&Math.abs(me.p.x-D.x)<7){me.monHit=true;SFX.hit();burst(D.paw.getWorldPosition(new THREE.Vector3()),0xffa04d,24,5);floatText('Bong !',new THREE.Vector3(D.x,D.y+4.6,D.z+.6),'#ffd27a');openDoorQ(D);return true}}
 if(tr===3&&mgSimonStrike(R))return true;
 if(monSession(MG)===2)for(const o of MGW.ices){if(MT.ice[o.i]||o.asking||!o.g.visible)continue;if(Math.hypot(o.x-me.p.x,o.z-me.p.z)>R+1.8)continue;
  me.monHit=true;o.hits++;o.wob=.6;MSFX.cold();burst(new THREE.Vector3(o.x,o.y+1.2,o.z),0xe6fbff,26,5);floatText(['Crac !','Brrr !','Tchac !'][o.hits%3],new THREE.Vector3(o.x,o.y+2.8,o.z),'#9ff3ff');camShake=.12;
  if(o.hits>=2){o.asking=true;say('Le bloc de neige carbonique se fend ! Réponds pour le ramasser.');
   setTimeout(()=>askQ({kind:o.i===1?'sp':'m',easy:false,title:'❄️ Réponds pour ramasser la neige carbonique !',done:first=>{o.asking=false;SAVE.stars+=first?3:1;updHUD();MT.ice[o.i]=true;save();
    burst(new THREE.Vector3(o.x,o.y+1,o.z),0xffffff,40,7);MSFX.cold();o.g.visible=false;o.col.off=true;const n=MT.ice.filter(Boolean).length;
    say(n<3?`Bip range la neige carbonique dans ton sac. ${n} sur 3 ! Brrr ! Aux pôles de Mars, il fait si froid que le gaz carbonique de l’air gèle : c’est la neige carbonique, bien plus froide que la glace d’eau !`:'Ton sac est plein de neige carbonique ! Maintenant, ton Élan souffle du froid. Entre dans la salle chaude de Magmatou !');setObjective()}}),700)}
  else say('Le bloc a bougé ! Encore un coup d’épée.');return true}
 return false;
};

/* ---------- Interactions ---------- */
if(IS_MARS){
 ITEMS.push({pos:()=>new THREE.Vector3(MGW.chest[0],0,MGW.chest[1]+4.5),r:5,icon:'🧰',label:'Coffre',cond:()=>!me.car&&mgTrial()===3&&monCur()===MG&&!mgSimon.on,act:()=>mgSimonStart()});
 ITEMS.push({pos:()=>new THREE.Vector3(MGW.lair.front[0],0,MGW.lair.front[1]),r:6,icon:'🐈',label:'Repaire',cond:()=>!me.car&&MG.s.film&&!MG.s.friend&&!fight.on,act:()=>{
  const se=monSession(MG);if(se===2){say(mgIceNext()?'Il fait trop chaud ici ! Ramasse d’abord la neige carbonique de la grotte froide.':'Entre dans la salle chaude : Magmatou arrive !');return}
  if(se===1.5){say(`Chut… Magmatou ronronne dans le casque doré. Son repaire s’ouvrira dans ${monWaitMin(MG)} minute${monWaitMin(MG)>1?'s':''}, ou à ta prochaine visite.`);MSFX.mrrr();return}
  say(`La porte du repaire a trois trous pour des cristaux. Il en manque ${3-monCrys(MG)} : finis les épreuves du tunnel !`)}});
 ITEMS.push({pos:()=>MGM.g.position,r:4.2,icon:'🐈',label:'Magmatou',cond:()=>!me.car&&MG.s.friend&&!fight.on&&!tour.on,act:()=>{
  MGM.wob=.6;MSFX.mrrr();
  if(Math.random()<.35){MSFX.cough();setTimeout(()=>{const p=MGM.g.position.clone().add(new THREE.Vector3(0,1.4,0));mgSpawnYarn(p,new THREE.Vector3(Math.sin(MGM.g.rotation.y),0,Math.cos(MGM.g.rotation.y)),2.5);floatText('PTOU !',p.clone().add(new THREE.Vector3(0,1.4,0)),'#ffa04d')},700);say('Magmatou : « Keuh keuh… PTOU ! Oh pardon ! Encore une pelote de laine. Elle est toute chaude, tu la veux ? »')}
  else say(pick(['Magmatou : « Ron ron… Tu savais ? Mars a de vrais tunnels creusés par la lave, il y a très longtemps. C’est ma maison ! »','Magmatou : « Brrr ! La neige carbonique, c’est trop froid pour mes pattes ! »','Magmatou : « Le casque doré te va très bien. Je l’avais juste gardé au chaud… »','Magmatou : « Miaou ! Sur Mars, la lave ne coule plus depuis très longtemps. Moi, je suis la dernière petite flamme ! »']))}});
}

/* ---------- Session 2 : le combat en 3 phases ---------- */
const MF={p:new THREE.Vector3(),jump:null,perch:0,cool:0,shot:0,ret:0,ang:0,lickT:0,lick:false,grab:0,introT:0,snowT:0};
function mgTangle(){
 if(!fight.on||fight.ph!==1||fight.mode!=='act')return;MF.ret++;const need=AGE()<=6?1:2;SFX.hit();burst(MF.p.clone().add(new THREE.Vector3(0,1.4,0)),0xffa04d,30,6);MGM.wob=.8;
 floatText('Emmêlé !',MF.p.clone().add(new THREE.Vector3(0,3.4,0)),'#ffd27a');
 if(MF.ret>=need){mgClearYarn();MGM.mood(false);fightStun('Il est tout emmêlé dans sa propre laine ! Ha ha ! Frappe-le vite !')}
 else say(`Bravo ! Encore ${need-MF.ret} pelote à lui renvoyer !`);
}
function mgSnow(p){// l’Élan souffle de la neige carbonique (une fois le sac rempli)
 for(let k=0;k<3;k++)burst(p.clone().add(new THREE.Vector3(0,.8+k*.4,0)),0xeefaff,18,6+k);MSFX.cold();
}
MG.forceAny=p=>{if(IS_MARS&&MT.ice.every(Boolean)&&!MG.s.friend&&fight.on&&fight.m===MG)mgSnow(p)};
MG.fight={
 pos:()=>MF.p,rad:()=>1.8,
 hint:()=>fight.mode==='stun'?'Vite, frappe Magmatou avec ton épée !':fight.mode==='q'?'Réponds pour recharger ton épée':fight.mode==='intro'?'Magmatou sort de son repaire !':MG.fight.phases[fight.ph].hint,
 start(){const L=MGW.lair;L.openDoor();MGM.g.visible=true;MGM.mood(false);MGM.setCool(0);MGM.g.scale.setScalar(1.3);MF.p.set(L.x+L.fwd.x*4.8,L.y,L.z+L.fwd.z*4.8);MF.introT=0;MSFX.meow();
  mgHelmet.visible=true;mgHelmet.scale.setScalar(1);
  say('Magmatou : « Miaou ! Qui vient dans MA salle chaude ? Ce casque brillant, c’est mon lit maintenant ! »',true)},
 stun(on){MGM.stars.visible=on;if(on){mgClearYarn();MF.jump=null}},
 ouch(){MSFX.meow();MGM.wob=1;floatText('Miaou !',MF.p.clone().add(new THREE.Vector3(0,3.2,0)),'#ffd27a')},
 upd(dt,t){
  const A=mgArena();
  if(fight.mode==='intro'){MF.introT+=dt;MF.p.lerp(A,Math.min(1,dt*.9));MF.p.y=H(MF.p.x,MF.p.z);if(MF.introT>3.4)fightPhase()}
  if((fight.mode==='stun'||fight.mode==='q')&&Math.random()<dt*.8)floatText(pick(['Brrr…','Miaou ?','Tout tourne…']),MF.p.clone().add(new THREE.Vector3(0,3.4,0)),'#ffd27a');
  mgYarnUpd(dt);
  // le casque doré est posé dans la salle, Magmatou le surveille
  mgHelmet.position.set(A.x-MGW.fwd.x*3,A.y+.55,A.z-MGW.fwd.z*3);mgHelmet.rotation.y+=dt;
  MGM.g.position.copy(MF.p);
  const st=fight.mode==='stun'||fight.mode==='q';
  if(!st&&!(fight.ph===2&&fight.mode==='act')){const d=me.p.clone().sub(MF.p);MGM.g.rotation.y+=angDiff(MGM.g.rotation.y,Math.atan2(d.x,d.z))*Math.min(1,dt*5)}
  MGM.anim(dt,t,{dizzy:st,run:fight.ph===2&&fight.mode==='act'&&!MF.lick?1:0,hop:fight.mode==='intro',lick:MF.lick&&fight.mode==='act',curl:st&&fight.ph===2,shiver:st&&fight.ph===0});
 },
 phases:[
  {intro:'Magmatou bondit de rocher chaud en rocher chaud ! Approche-toi et souffle la neige carbonique avec ton Élan pour le refroidir.',hint:'Refroidis Magmatou avec ton Élan quand il est sur un rocher',nope:'Refroidis-le d’abord avec ton Élan !',
   begin(){MF.cool=0;MF.perch=0;MF.jump=null;MF.wait=AGE()<=6?3.2:2.4;MGM.setCool(0)},again(){MF.cool=0;MF.jump=null;MF.wait=2;MGM.setCool(0)},
   upd(dt,t){MGM.setCool(Math.max(0,MGM.cool-dt*.05));
    if(MF.jump){MF.jump.t+=dt/MF.jump.d;const k=Math.min(1,MF.jump.t);MF.p.lerpVectors(MF.jump.a,MF.jump.b,k);MF.p.y+=Math.sin(k*Math.PI)*3.5;if(k>=1){MF.jump=null;MF.wait=AGE()<=6?3.4:2.5;MSFX.stone();burst(MF.p.clone().add(new THREE.Vector3(0,.3,0)),0xff7a1a,16,4)}return}
    MF.wait-=dt;if(MF.wait<=0&&state==='play'){let n;do n=Math.floor(Math.random()*5);while(n===MF.perch);MF.perch=n;const P=MGW.perches[n];MF.jump={a:MF.p.clone(),b:new THREE.Vector3(P.x,P.y,P.z),t:0,d:.9};MSFX.meow();floatText('Hop !',MF.p.clone().add(new THREE.Vector3(0,3,0)),'#ffa04d')}},
   force(p){if(MF.jump){floatText('Trop tard, il saute !',me.p.clone().add(new THREE.Vector3(0,2.6,0)),'#ffe14d');return}
    const d=Math.hypot(MF.p.x-p.x,MF.p.z-p.z);if(d>10){floatText('Plus près !',me.p.clone().add(new THREE.Vector3(0,2.6,0)),'#ffe14d');return}
    MF.cool++;const need=AGE()<=6?2:3;MGM.setCool(MF.cool/need);MSFX.brr();burst(MF.p.clone().add(new THREE.Vector3(0,1.5,0)),0xeefaff,40,7);floatText('Brrr !',MF.p.clone().add(new THREE.Vector3(0,3.4,0)),'#9ff3ff');MF.wait+=1;
    if(MF.cool>=need){MSFX.atchoum();for(let k=0;k<3;k++)burst(MF.p.clone().add(new THREE.Vector3(0,2,0)),0xffffff,20,5);fightStun('Brrr ! Il est tout gelé… ATCHOUM ! Il éternue des flocons ! Frappe-le vite !')}
    else say(`Il frissonne ! Encore ${need-MF.cool} Élan${need-MF.cool>1?'s':''} !`)}},
  {intro:'Il tousse et crache des pelotes de laine fumantes ! Renvoie-les-lui avec ton épée : il va s’emmêler dedans.',hint:'Renvoie les pelotes à Magmatou avec ton épée',nope:'Renvoie-lui d’abord une pelote !',
   begin(){MF.ret=0;MF.shot=1.5;MGM.setCool(0);const A=mgArena();MF.p.lerp(A,.6);MF.p.y=H(MF.p.x,MF.p.z)},again(){MF.ret=0;MF.shot=1.5;MGM.mood(false)},
   upd(dt,t){const A=mgArena();const tgt=A.clone().add(new THREE.Vector3(Math.sin(t*.4)*3,0,Math.cos(t*.4)*3));MF.p.lerp(tgt,Math.min(1,dt*.8));MF.p.y=H(MF.p.x,MF.p.z);
    MF.shot-=dt;if(MF.shot<=0&&state==='play'&&mgYarn.filter(y=>!y.back).length<2){MF.shot=AGE()<=6?4.2:3.2;MSFX.cough();MGM.wob=.4;
     setTimeout(()=>{if(!fight.on||fight.ph!==1||fight.mode!=='act')return;const p=MF.p.clone().add(new THREE.Vector3(0,.5,0));const d=me.p.clone().sub(p);p.addScaledVector(d.clone().setY(0).normalize(),1.8);
      mgSpawnYarn(p,d,AGE()<=6?3.4:4.4);floatText('PTOU !',p.clone().add(new THREE.Vector3(0,2,0)),'#ffa04d')},600)}},
   strike(R){return mgYarnStrike(R)}},
  {intro:'Il court en rond ! Quand il s’arrête pour faire sa toilette, attrape le bout de sa queue qui brille : frappe-le avec ton épée !',hint:'Frappe le bout de sa queue quand il fait sa toilette',nope:'Attrape d’abord sa queue !',
   begin(){MF.grab=0;MF.lick=false;MF.lickT=3;const A=mgArena();MF.ang=Math.atan2(MF.p.x-A.x,MF.p.z-A.z)},again(){MF.grab=0;MF.lick=false;MF.lickT=2.5},
   upd(dt,t){const A=mgArena();MF.lickT-=dt;
    if(MF.lick){if(MF.lickT<=0){MF.lick=false;MF.lickT=AGE()<=6?3:3.6;floatText('Zoum !',MF.p.clone().add(new THREE.Vector3(0,3,0)),'#ffa04d')}}
    else{MF.ang+=dt*(AGE()<=6?.45:.6);const x=A.x+Math.sin(MF.ang)*7,z=A.z+Math.cos(MF.ang)*7;MF.p.lerp(new THREE.Vector3(x,H(x,z),z),Math.min(1,dt*3));MGM.g.rotation.y=MF.ang+Math.PI/2;
     if(MF.lickT<=0&&state==='play'){MF.lick=true;MF.lickT=AGE()<=6?4.5:3.4;floatText('Slurp, slurp…',MF.p.clone().add(new THREE.Vector3(0,3,0)),'#ffd27a')}}
    MGM.tip.material.opacity=MF.lick?.5+Math.sin(t*12)*.3:.25},
   strike(R){const tp=MGM.tail[6].getWorldPosition(new THREE.Vector3());const d=Math.hypot(tp.x-me.p.x,tp.z-me.p.z);if(d>R+1.4)return false;if(me.monHit)return true;me.monHit=true;
    if(!MF.lick){floatText('Trop vite !',tp.clone().add(new THREE.Vector3(0,1.5,0)),'#ffe14d');return true}
    MF.grab++;const need=AGE()<=6?1:2;MSFX.meow();burst(tp,0xff9a3a,30,6);floatText('Attrapée !',tp.clone().add(new THREE.Vector3(0,1.5,0)),'#ffd27a');camShake=.2;MF.lick=false;MF.lickT=1.5;
    if(MF.grab>=need){MGM.mood(true);setTimeout(()=>MSFX.mrrr(),300);fightStun('Hi hi hi ! Ça le chatouille ! Il se roule par terre en riant. Frappe-le vite !')}
    else say('Il saute en l’air : Miaou ! Encore une fois, quand il refait sa toilette.');return true}}
 ],
 win(done){
  mgClearYarn();MGM.stars.visible=false;MGM.mood(true);MGM.setCool(0);MGM.g.scale.setScalar(1);MSFX.mrrr();
  const p=MF.p.clone().add(new THREE.Vector3(0,2,0));burst(p,0xff9ec4,50,6);burst(p,0xffa04d,30,5);bigText('Gagné !');
  MG.s.friend=true;MG.s.date=today();SAVE.stars+=25;save();updHUD();
  say('Magmatou : « Ron ron… Pardon ! J’avais si froid aux pattes. Ce casque brillant était tout chaud, alors j’ai dormi dedans. Je te le rends ! »',true);
  setTimeout(()=>{fadeTo(()=>{const A=mgArena();me.p.copy(A).addScaledVector(MGW.fwd,5);me.p.y=H(me.p.x,me.p.z);me.v.set(0,0,0);hero.g.position.copy(me.p);me.yaw=Math.atan2(-MGW.fwd.x,-MGW.fwd.z);
    MF.p.copy(A);MF.p.y=H(A.x,A.z);MGM.g.position.copy(MF.p)},()=>mgRewardFilm(done))},6000);
 }
};
// le casque doré revient (le « wow » de la récompense)
function mgRewardFilm(done){
 const v=(x,y,z)=>new THREE.Vector3(x,y,z);const C=MF.p.clone();const K=()=>me.p.clone();
 mgHelmet.visible=true;mgHelmet.position.copy(C).add(v(0,2.6,0));mgHelmet.scale.setScalar(1.6);
 playFilm([
  {d:4.4,on(){MSFX.mrrr();say('Magmatou souffle sur le casque : il brille encore plus fort… et hop ! Il s’envole vers toi !')},
   upd(k,dt){const t=performance.now()/1000;MGM.anim(dt,t,{hop:k<.4});const h=K().add(v(0,2.15,0));const q=clamp((k-.3)/.6,0,1);mgHelmet.position.lerpVectors(C.clone().add(v(0,2.6,0)),h,q);mgHelmet.position.y+=Math.sin(q*Math.PI)*3;mgHelmet.rotation.y+=dt*8;mgHelmet.scale.setScalar(lerp(1.6,.45,q));
    if(Math.random()<dt*10)burst(mgHelmet.position.clone(),0xffd23d,4,3);
    if(k>.92&&mgHelmet.visible){mgHelmet.visible=false;giveCostume('pilotedor');SFX.crystal();burst(K().add(v(0,2.2,0)),0xffd23d,60,7);bigText('Casque doré !')}},
   cam:k=>[K().lerp(C,.5).add(v(MGW.fwd.x*-8,4,MGW.fwd.z*-8)).add(v(MGW.fwd.z*4,0,-MGW.fwd.x*4)),K().lerp(C,.5).add(v(0,1.8,0))],snap:true},
  {d:5,on(){SFX.win();for(let i=0;i<4;i++)setTimeout(()=>{const q=K().add(v(Math.sin(i*1.7)*4,6+i,Math.cos(i*1.7)*4));burst(q,[0xffd23d,0xff7a1a,0xc77dff,0x9ff3ff][i],60,9);SFX.poof()},i*700);
    say('Tu as le casque de pilote doré ! Tu le portes déjà. Magmatou ronronne : ron ron… Change de déguisement dans ta garde-robe.')},
   upd(k,dt){const t=performance.now()/1000;MGM.anim(dt,t,{hop:true});hero.g.rotation.y=me.yaw+Math.sin(t*3)*.2},
   cam:k=>{const h=K();return[h.clone().add(v(Math.sin(k*1.8+me.yaw)*4.5,2.2,Math.cos(k*1.8+me.yaw)*4.5)),h.clone().add(v(0,1.7,0))]}}
 ],()=>{mgHelmet.visible=false;mgPlace();
  showFriendCard(MG,()=>showTeaser(MG.next,()=>{done();say('Magmatou vit maintenant dans sa salle chaude, au bout du tunnel de lave. Et certains jours, il viendra jouer au boss du jour !')}))});
}

/* ---------- Mise à jour ---------- */
let mgZ=0,mgIdle=0,mgBubT=0;
MG.upd=(dt,t)=>{
 if(!IS_MARS)return;
 const tr=mgTrial();
 if(!film.on)mgLava(dt);
 // la lave bouillonne
 MGW.crust.forEach((c,i)=>{c.position.x+=Math.sin(t*.3+i)*dt*.3;c.rotation.z+=dt*.05});
 mgBubT-=dt;for(const b of MGW.bub){b.t-=dt;if(b.t<=0){b.t=1.5+Math.random()*3;const P=MGW.pool;b.m.position.set(lerp(P.x0+1,P.x1-1,Math.random()),MGW.lavaY,lerp(P.z0+1,P.z1-1,Math.random()));b.m.visible=true;b.m.scale.setScalar(.2);if(Math.hypot(b.m.position.x-me.p.x,b.m.position.z-me.p.z)<22&&Math.random()<.5)MSFX.blub()}
  if(b.m.visible){const s=b.m.scale.x+dt*.9;b.m.scale.setScalar(s);if(s>1.1){b.m.visible=false;burst(b.m.position.clone(),0xffa04d,5,2)}}}
 MGW.lava.material.color.setHSL(.05+Math.sin(t*1.3)*.012,1,.5+Math.sin(t*2.1)*.04);
 // cristaux lumineux : le prochain clignote
 MGW.lamps.forEach(Lp=>{if(!Lp.lit){const nx=tr===1&&Lp.i===MT.lamp;Lp.mat.emissive.setHex(nx&&Math.sin(t*5)>0?0x6a3a10:0x221018)}else Lp.halo.material.opacity=.25+Math.sin(t*3+Lp.i)*.08;Lp.g.rotation.y+=dt*.6});
 mgDoorsUpd(dt);if(!fight.on)mgYarnUpd(dt);mgSimonUpd(dt);
 // la salle du coffre : la suite de fissures commence quand on entre
 if(tr===3&&!mgSimon.on&&!mgSimon.pend&&MT.chest<2&&state==='play'&&!cut&&Math.hypot(me.p.x-MGW.chest[0],me.p.z-MGW.chest[1])<6.5)mgSimonStart();
 // les blocs de neige carbonique fument
 for(const o of MGW.ices){if(!o.g.visible)continue;o.mist.scale.set(1+Math.sin(t*2+o.i)*.1,.5,1+Math.cos(t*2+o.i)*.1);if(o.wob>0){o.wob-=dt;o.b.rotation.z=Math.sin(o.wob*30)*.1*o.wob}}
 // le repaire
 const L=MGW.lair;if(!MG.s.friend&&!fight.on)L.setSlots(monCrys(MG));L.glow.material.opacity=.18+Math.sin(t*3)*.08;
 MGW.perches.forEach((P,i)=>P.top.material.opacity=.5+Math.sin(t*2+i)*.2);
 if(MG.s.film&&!MG.s.friend&&!fight.on&&state==='play'&&!cut&&monSession(MG)===2&&!mgIceNext()){const A=mgArena();if(Math.hypot(me.p.x-A.x,me.p.z-A.z)<12)fightStart(MG)}
 if(film.on||fight.on)return;
 // Magmatou fait la sieste devant son repaire (en boule), ou joue devant, une fois ami
 if(MG.s.film&&!MG.s.friend){MGM.anim(dt,t,{curl:true});mgZ-=dt;const d=Math.hypot(me.p.x-L.x,me.p.z-L.z);if(mgZ<=0&&d<34&&state==='play'){mgZ=2.8;const sl=monSession(MG)<2;floatText(sl?'Ron… ron… z z z':'Miaou ?',MGM.g.position.clone().add(new THREE.Vector3(0,3.4,0)),'#ffa04d');if(d<20)sl?MSFX.mrrr():MSFX.meow()}}
 else if(MG.s.friend){mgIdle+=dt;const a=t*.45;const h=L.front;const x=h[0]+L.fwd.x*2+Math.sin(a)*2.2,z=h[1]+L.fwd.z*2+Math.cos(a)*2.2;const pp=MGM.g.position;
  MGM.g.rotation.y+=angDiff(MGM.g.rotation.y,Math.atan2(x-pp.x,z-pp.z))*Math.min(1,dt*3);pp.set(x,H(x,z),z);MGM.anim(dt,t,{run:.5});
  if(mgIdle>12&&state==='play'&&Math.hypot(me.p.x-pp.x,me.p.z-pp.z)<24){mgIdle=0;MSFX.mrrr();floatText(pick(['Ron ron !','Miaou !','Keuh… PTOU ! Oups.']),pp.clone().add(new THREE.Vector3(0,3.2,0)),'#ffa04d')}}
};

/* ---------- Boss du jour : Magmatou rejoint le Professeur Tourbillon et ses amis (à tour de rôle) ---------- */
MG.daily={n:'Magmatou',e:'🐈',ball:0xff7a1a,
 hello:'Magmatou : « Miaou ! Aujourd’hui, c’est moi le boss du jour ! Attrape-moi si tu peux ! » Attends qu’il ait le tournis, puis frappe !',
 stun:['Il fait sa toilette ! Vite, frappe !','Il a le tournis ! Maintenant !','Il s’est emmêlé dans sa laine, vas-y !'],win:'Magmatou ronronne en riant : « Ron ron, c’était trop drôle ! »',
 hitT:'Frappe Magmatou, il a le tournis !',waitT:'Magmatou : attends qu’il ait le tournis',goT:'Va jouer avec Magmatou, le boss du jour',stepT:'Bats Magmatou, le boss du jour : frappe-le quand il a le tournis',
 G:null,make(){if(!this.G){const C=makeMagma();C.mood(true);C.g.scale.setScalar(.9);this.G=C}return this.G},
 upd(dt,t,phase){const C=this.G;if(!C)return;C.anim(dt,t,{dizzy:phase==='dizzy',run:phase==='spin'||phase==='flee'?1:0,hop:phase==='flee'});
  if(phase==='spin')C.g.rotation.y+=dt*10;else C.g.rotation.y=Math.atan2(me.p.x-tm.p.x,me.p.z-tm.p.z);
  if(phase==='dizzy'&&Math.random()<dt*1){MSFX.meow();floatText('Miaou ?',tm.p.clone().add(new THREE.Vector3(0,4.5,0)),'#ffa04d')}}};
jeuTest({MT,MGW,MGM,MF,mgSimon,mgYarn,get mgTrial(){return mgTrial()},lightLamp,mgStoneUp,mgSeq});
