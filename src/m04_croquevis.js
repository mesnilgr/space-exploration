/* ================= JOUR 4 : CROQUEVIS, LE MANGEUR DE BOULONS (Mars) =================
   Personnage original. Gag : il est si aimanté qu’il se colle tout seul à la carcasse du glisseur (et aux poteaux de métal).
   Il croque le radar de Pip et recrache les trois pièces partout.
   Session 1 : 🔍 cache-cache : trouver la pièce cachée dans les tas de ferraille, avec le détecteur de Bip (chaud / froid),
               🤖 la cage de Croquevis : mot de passe, programmer le droïde, puis attraper la pièce qui s’enfuit,
               🏁 la course avec Pip à travers les arches, jusqu’à la dernière pièce.
   Session 2 : 3 tours de Ronchonbots collés par ses aimants, puis le combat devant sa casse :
               1. couper ses 3 aimants  2. l’esquiver : il fonce et se colle au poteau  3. le faire tourner comme une toupie avec l’Élan.
   Récompense : le radar à glace de Pip, et Pip qui danse et klaxonne. */

/* ---------- Bruitages ---------- */
Object.assign(MSFX,{
 crunch:()=>{noise(.09,.3,2600);noise(.08,.26,1800,.12);noise(.1,.3,2200,.25);tone(180,.08,'square',.06,.7,.05)},
 clang:()=>{tone(1250,.7,'triangle',.16,.98);tone(1870,.5,'sine',.1,.99,.01);tone(310,.35,'square',.07,.6);noise(.12,.25,4200)},
 clonk:()=>{tone(620,.25,'square',.09,.6);noise(.1,.2,2400)},
 zing:()=>{sweep('sawtooth',[300,1400,700,1800],[.2,.45,.8],.07,[900,3000,1500,3600])},
 whirr:()=>{sweep('square',[120,420,900],[.4,.9],.06,[400,1400,2400]);noise(.8,.08,3200)},
 honk:()=>{tone(392,.22,'square',.12,1);tone(494,.22,'square',.1,1);tone(392,.26,'square',.12,1,.3);tone(494,.26,'square',.1,1,.3)},
 detect:f=>{tone(f||1400,.06,'sine',.12)},
 magnet:()=>{sweep('sine',[90,140,90],[.5,1],.09,[200,500,200])},
 burpB:()=>{sweep('sawtooth',[110,70,50],[.3,.6],.3,[300,500,200]);noise(.5,.14,300);for(let i=0;i<4;i++)tone(900+i*240,.08,'triangle',.08,1,.35+i*.07)},
 tick:()=>tone(880,.09,'square',.08)
});

/* ---------- Le monstre ---------- */
const CR=addMonster({id:'croquevis',day:4,planet:'mars',n:'Croquevis',e:'🔩',where:'Mars · la casse aux boulons',crysC:0xffd27a,crysE:'🔩',
 why:'Il n’était pas méchant : il avait tout le temps faim de métal, et quand il a le ventre vide, il devient grognon !',
 fact:'Mars est rouge à cause de la rouille : sa poussière contient beaucoup de fer rouillé.',
 factMore:'Les rovers roulent très lentement pour ne pas se coincer dans le sable : le rover Curiosity avance au plus à environ 4 centimètres par seconde.',
 reward:'le radar à glace de Pip, et Pip qui danse et klaxonne',
 story:'Croquevis, le mangeur de boulons, a croqué le radar de Pip et recraché les pièces partout ! Trouve la pièce cachée dans la ferraille, ouvre sa cage avec le droïde, fais la course avec Pip, puis va le voir dans sa casse.',
 fightT:'Combats Croquevis devant sa casse : 3 phases (les aimants, la charge collante, la toupie)',
 wakeT:'Trop tard, il s’est réveillé ! Recommence le même truc.',
 nextT:['Bravo ! Attention, il change de truc !','Super ! Phase suivante !'],
 next:{id:'magmatou',e:'🐈',where:'Mars · le tunnel de lave',txt:'Une ombre de chat se faufile dans un tunnel tout chaud… Miaou ! Et des pelotes de laine qui fument ! C’est Magmatou, le chat de lave…'}});
CR.s.tr=Object.assign({pile:[0,0,0],pileQ:[false,false,false],found:0,cage:0,race:0,towers:[false,false,false]},CR.s.tr||{});
jeuTest({CR});
//==== LIEU mars ==== tout ce qui suit n’est chargé que sur ce monde ; au-dessus : ce qui sert partout (fiche du Bestiaire, cadeau, annonces)

/* ---------- Le modèle : une boule de métal rouillée avec un gros aimant sur la tête ---------- */
const CR_SIL=new THREE.MeshBasicMaterial({color:0x14121c});
function makeHorse(s,par){// un aimant en fer à cheval (rouge, bouts argentés)
 const g=new THREE.Group();if(par)par.add(g);
 const red=lam(0xe23b4e),sil=lam(0xe9edf5);
 const u=mesh(new THREE.TorusGeometry(.5*s,.17*s,8,16,Math.PI),red,0,0,0,g);u.rotation.z=Math.PI;
 for(const k of[-1,1]){mesh(new THREE.CylinderGeometry(.17*s,.17*s,.35*s,10),red,.5*s*k,.15*s,0,g);mesh(new THREE.CylinderGeometry(.175*s,.175*s,.22*s,10),sil,.5*s*k,.42*s,0,g)}
 return g;
}
function makeCroq(){
 const g=new THREE.Group();const body=new THREE.Group();body.position.y=1.15;g.add(body);const parts=[];
 const add=(geo,mat,x,y,z,par)=>{const o=mesh(geo,mat,x,y,z,par||body);parts.push([o,mat]);return o};
 const metal=new THREE.MeshLambertMaterial({color:0x8e98ab,emissive:0x141820,flatShading:true});
 const rust=new THREE.MeshLambertMaterial({color:0xc0622a,emissive:0x3a1404,flatShading:true});
 const dark=lam(0x3b2f7a),white=lam(0xffffff);
 const ball=add(new THREE.IcosahedronGeometry(1.15,1),metal,0,0,0);
 for(let i=0;i<7;i++){const a=i*2.4,b=(i%3-1)*.6;add(new THREE.SphereGeometry(.28+(i%2)*.1,8,6),rust,Math.sin(a)*1.02*Math.cos(b),Math.sin(b)*1.02,Math.cos(a)*1.02*Math.cos(b))}
 // rivets
 for(let i=0;i<10;i++){const a=i/10*Math.PI*2;add(new THREE.SphereGeometry(.08,6,4),lam(0xd9dde8),Math.sin(a)*1.13,-.15,Math.cos(a)*1.13)}
 // les yeux (gros et ronds)
 const eyes=[],pupils=[];
 for(const s of[-1,1]){const e=add(new THREE.SphereGeometry(.34,14,10),white,.42*s,.55,.82);eyes.push(e);
  const pu=new THREE.Mesh(new THREE.SphereGeometry(.15,10,8),new THREE.MeshBasicMaterial({color:0x1a1530}));pu.position.set(0,0,.25);e.add(pu);pupils.push(pu)}
 const brows=[-1,1].map(s=>{const b=add(new THREE.BoxGeometry(.42,.09,.1),dark,.42*s,.95,.9);b.rotation.z=-.35*s;return b});
 // la bouche et ses dents-boulons
 const mouth=new THREE.Group();mouth.position.set(0,-.22,1.0);body.add(mouth);
 const lip=add(new THREE.TorusGeometry(.48,.09,6,16,Math.PI),dark,0,0,0,mouth);lip.rotation.z=Math.PI;
 const inside=new THREE.Mesh(new THREE.CircleGeometry(.44,16,Math.PI,Math.PI),new THREE.MeshBasicMaterial({color:0x2a0f1a}));inside.position.z=.02;mouth.add(inside);
 for(let i=0;i<4;i++){add(new THREE.BoxGeometry(.13,.15,.08),lam(0xf5efe3),-.27+i*.18,-.06,.06,mouth)}
 // le gros aimant sur la tête
 const horse=makeHorse(1.05,body);horse.position.set(0,1.25,0);horse.rotation.y=Math.PI/2;
 horse.traverse(o=>{if(o.isMesh)parts.push([o,o.material])});
 // quatre petites pattes à roulettes
 const feet=[];for(const[x,z]of[[-.6,.5],[.6,.5],[-.6,-.5],[.6,-.5]]){const f=add(new THREE.CylinderGeometry(.24,.24,.2,12),dark,x,-1.02,z);f.rotation.z=Math.PI/2;feet.push(f)}
 // étoiles de tournis
 const stars=new THREE.Group();stars.position.y=3.2;g.add(stars);stars.visible=false;
 for(let i=0;i<5;i++){const s=new THREE.Mesh(starGeo,starMat);s.scale.setScalar(.42);const a=i*Math.PI*2/5;s.position.set(Math.sin(a)*1.2,0,Math.cos(a)*1.2);stars.add(s)}
 const glow=new THREE.Mesh(new THREE.SphereGeometry(1.6,14,10),glowM(0xff4d4d,.0));glow.position.y=1.15;g.add(glow);
 const C={g,body,ball,eyes,pupils,brows,mouth,horse,feet,stars,glow,parts,wob:0,chew:0};
 C.sil=on=>parts.forEach(([o,m])=>o.material=on?CR_SIL:m);
 C.mood=f=>{brows.forEach((b,i)=>{b.rotation.z=(f?.25:-.35)*(i?1:-1);b.position.y=f?1.02:.95});lip.rotation.z=f?0:Math.PI;lip.position.y=f?-.12:0};
 C.anim=(dt,t,o={})=>{
  C.chew=Math.max(0,C.chew-dt);const ch=C.chew>0?Math.abs(Math.sin(t*16))*.25:0;mouth.scale.set(1,1+ch*2,1);
  if(C.wob>0){C.wob-=dt;body.rotation.z=Math.sin(C.wob*35)*.3*C.wob}else body.rotation.z*=.9;
  body.position.y=1.15+(o.hop?Math.abs(Math.sin(t*9))*.35:Math.sin(t*3)*.05);
  pupils.forEach((p,i)=>{p.position.x=Math.sin(t*(o.dizzy?9:2)+i*2)*.07;p.position.y=Math.cos(t*(o.dizzy?7:1.6)+i)*.06});
  feet.forEach(f=>f.rotation.x+=dt*(o.roll||0)*4);stars.visible=!!o.dizzy;stars.rotation.y+=dt*4;
 };
 C.mood(false);
 return C;
}
const CRM=makeCroq();scene.add(CRM.g);CRM.g.visible=false;
const CT=CR.s.tr;
const crTrial=()=>!CR.s.film||CR.s.friend?0:!CR.s.crys[0]?1:!CR.s.crys[1]?2:!CR.s.crys[2]?3:0;

/* ---------- Le radar de Pip (volé, puis rendu en radar à glace) ---------- */
const pipRadar=new THREE.Group();
{const dishM=new THREE.MeshLambertMaterial({color:0xe9edf5,side:THREE.DoubleSide});pipRadar.userData.dishM=dishM;
 mesh(new THREE.CylinderGeometry(.04,.04,.4,6),lam(0x3b2f7a),0,.2,0,pipRadar);
 const d=mesh(new THREE.SphereGeometry(.38,14,8,0,Math.PI*2,0,Math.PI/2.6),dishM,0,.42,0,pipRadar);d.rotation.x=-1.1;pipRadar.userData.dish=d;
 const tip=new THREE.Mesh(new THREE.SphereGeometry(.07,8,6),glowM(0x7fe3ff));tip.position.set(0,.62,.2);pipRadar.add(tip);pipRadar.userData.tip=tip;
 if(IS_MARS&&pip.head){pipRadar.position.set(.28,.3,-.05);pip.head.add(pipRadar)}}
function pipRadarLook(){if(!IS_MARS)return;const fr=CR.s.friend;pipRadar.visible=!CR.s.film||fr;pipRadar.userData.dishM.color.setHex(fr?0xffd23d:0xe9edf5);pipRadar.userData.dishM.emissive.setHex(fr?0x5a3a00:0x000000);pipRadar.scale.setScalar(fr?1.35:1)}

/* ---------- Le décor : tas de ferraille, cage, arches de course, casse, tours, poteaux ---------- */
const CRW={};
const junkM=[0x8e98ab,0xc0622a,0x5d6475,0xb7bfcc,0xa8471f];
function makeJunk(par,n,r){// un petit tas de ferraille : boîtes, tuyaux, roues, ressorts
 for(let i=0;i<n;i++){const a=i*2.39,d=Math.sqrt(i/n)*r,c=lam(junkM[i%5],{flatShading:true});let o;
  if(i%4===0)o=mesh(new THREE.BoxGeometry(.9,.6,.7),c,0,0,0,par);else if(i%4===1){o=mesh(new THREE.CylinderGeometry(.22,.22,1.4,8),c,0,0,0,par);o.rotation.z=1.3}
  else if(i%4===2)o=mesh(new THREE.TorusGeometry(.42,.14,6,12),lam(0x2a2540),0,0,0,par);else o=mesh(new THREE.CylinderGeometry(.35,.35,.5,6),c,0,0,0,par);
  o.position.set(Math.sin(a)*d,.3+(1-d/r)*1.1*Math.random()+.1,Math.cos(a)*d);o.rotation.y=a;o.rotation.x+=Math.random()*.6}
}
if(IS_MARS){
 CRW.piles=[[58,-22],[104,-4],[84,30]];CRW.cage=[36,-14];CRW.lp=[132,-36];
 CRW.arches=[[50,-4],[66,12],[92,18],[112,-6],[104,-32],[80,-28],[58,-12]];// 0 = départ, la dernière = la ligne d’arrivée
 // trois tas de ferraille (un cache la pièce : on ne sait pas lequel !)
 CRW.pileG=CRW.piles.map(([x0,z0],i)=>{const p={x:x0,z:z0};pushOut(p,2.5);const x=p.x,z=p.z,y=H(x,z);const g=new THREE.Group();g.position.set(x,y,z);scene.add(g);
  const heap=new THREE.Group();g.add(heap);makeJunk(heap,16,1.8);
  const lid=new THREE.Group();lid.position.y=1.6;g.add(lid);mesh(new THREE.CylinderGeometry(.9,1.1,.25,10),lam(0xb7bfcc,{flatShading:true}),0,0,0,lid);
  const q=new THREE.Mesh(new THREE.SphereGeometry(.28,10,8),glowM(0xffd27a));q.position.y=.35;lid.add(q);
  const col=addCol(x,z,1.7);return{g,heap,lid,q,x,z,y,i,col,hits:0,asking:false,wob:0}});
 // la cage de Croquevis (pièce n° 2) et sa console
 {const[x,z]=CRW.cage,y=H(x,z);const g=new THREE.Group();g.position.set(x,y,z);scene.add(g);CRW.cageG=g;
  mesh(new THREE.CylinderGeometry(2.1,2.3,.3,16),lam(0x5d6475),0,.15,0,g);
  const bars=new THREE.Group();g.add(bars);CRW.bars=bars;
  for(let i=0;i<12;i++){const a=i/12*Math.PI*2;mesh(new THREE.CylinderGeometry(.08,.08,2.8,6),lam(0x8e98ab),Math.sin(a)*1.9,1.7,Math.cos(a)*1.9,bars)}
  mesh(new THREE.TorusGeometry(1.9,.1,6,24),lam(0xc0622a),0,3.1,0,bars).rotation.x=Math.PI/2;
  const lock=makeHorse(.7,bars);lock.position.set(0,3.4,0);
  const piece=new THREE.Group();g.add(piece);CRW.piece2=piece;piece.position.y=1.2;
  {const d=mesh(new THREE.SphereGeometry(.6,14,8,0,Math.PI*2,0,Math.PI/2.4),new THREE.MeshLambertMaterial({color:0xe9edf5,side:THREE.DoubleSide}),0,0,0,piece);d.rotation.x=-1.2;
   const h=new THREE.Mesh(new THREE.SphereGeometry(1,12,8),glowM(0xffd27a,.22));piece.add(h)}
  const con=new THREE.Group();con.position.set(-3.2,0,2.4);g.add(con);CRW.con=[x-3.2,z+2.4];
  mesh(new THREE.BoxGeometry(1.1,1.1,.7),lam(0x3b2f7a),0,.55,0,con);const scr=new THREE.Mesh(new THREE.PlaneGeometry(.8,.5),new THREE.MeshBasicMaterial({color:0xff6f61}));scr.position.set(0,.85,.36);con.add(scr);CRW.scr=scr;
  CRW.cageCol=addCol(x,z,2.2);addCol(x-3.2,z+2.4,.7);}
 // les arches de la course avec Pip
 CRW.archG=CRW.arches.map(([x0,z0],i)=>{const p={x:x0,z:z0};pushOut(p,3);const x=p.x,z=p.z,y=H(x,z);const g=new THREE.Group();g.position.set(x,y,z);scene.add(g);
  const nx=CRW.arches[Math.min(CRW.arches.length-1,i+1)],pv=CRW.arches[Math.max(0,i-1)];g.rotation.y=Math.atan2(nx[0]-pv[0],nx[1]-pv[1])+Math.PI/2;
  const m=new THREE.MeshLambertMaterial({color:i===CRW.arches.length-1?0xffd23d:i===0?0x52f06b:0x38d9f5,emissive:0x0a2030});
  const a=mesh(new THREE.TorusGeometry(3.4,.3,8,24,Math.PI),m,0,0,0,g);a.rotation.y=Math.PI/2;
  for(const s of[-1,1]){const f=mesh(new THREE.BoxGeometry(.06,.7,1),lam(i%2?0xff6f61:0xffc23d),0,3.6,s*2.6,g);f.position.y=2.6}
  return{g,m,x,z,y,i}});
 CRW.finish=new THREE.Group();scene.add(CRW.finish);{const e=CRW.archG[CRW.archG.length-1];CRW.finish.position.set(e.x,e.y,e.z);
  const pc=new THREE.Group();pc.position.y=1.4;CRW.finish.add(pc);CRW.piece3=pc;mesh(new THREE.CylinderGeometry(.06,.06,1.2,6),lam(0xe9edf5),0,0,0,pc);
  const t=new THREE.Mesh(new THREE.SphereGeometry(.16,10,8),glowM(0x7fe3ff));t.position.y=.66;pc.add(t);pc.add(new THREE.Mesh(new THREE.SphereGeometry(.9,12,8),glowM(0xffd27a,.2)))}
 // la casse de Croquevis : son repaire, une arène entourée de ferraille et de poteaux de métal
 const[lx,lz]=CRW.lp;CRW.lair=makeLair(lx,lz,Math.atan2(-lx,-lz),0xb7bfcc);CR.lair=CRW.lair;const L=CRW.lair;
 const fw=L.fwd,sd=new THREE.Vector3(-fw.z,0,fw.x);CRW.fwd=fw;
 const at=(d,s=0)=>[lx+fw.x*d+sd.x*s,lz+fw.z*d+sd.z*s];CRW.at=at;
 CRW.arena=at(17);CRW.arenaR=13;
 {const[ax,az]=CRW.arena;const inZone=(x,z)=>Math.hypot(x-ax,z-az)<18||(()=>{const dx=x-lx,dz=z-lz;const d=dx*fw.x+dz*fw.z,l=Math.abs(dx*sd.x+dz*sd.z);return d>28&&d<52&&l<7})();
  for(const c of COL)if(inZone(c.x,c.z)&&!c.id&&c!==L.col)c.off=true;
  const im=scene.children.find(o=>o.isInstancedMesh&&o.count===340);
  if(im){const m=new THREE.Matrix4(),p=new THREE.Vector3(),q=new THREE.Quaternion(),sc=new THREE.Vector3();for(let i=0;i<im.count;i++){im.getMatrixAt(i,m);m.decompose(p,q,sc);if(inZone(p.x,p.z)){sc.set(0,0,0);m.compose(p,q,sc);im.setMatrixAt(i,m)}}im.instanceMatrix.needsUpdate=true}}
 // une ceinture de ferraille autour de l’arène (ouverte vers la casse et vers la base)
 {const[ax,az]=CRW.arena;const back=Math.atan2(-fw.x,-fw.z),front=Math.atan2(fw.x,fw.z);
  for(let i=0;i<30;i++){const a=i/30*Math.PI*2;if(Math.abs(angDiff(a,back))<.55||Math.abs(angDiff(a,front))<.4)continue;const x=ax+Math.sin(a)*16,z=az+Math.cos(a)*16;
   const g=new THREE.Group();g.position.set(x,H(x,z),z);scene.add(g);makeJunk(g,7,1.3);addCol(x,z,1.6)}}
 // six poteaux de métal (phase 2 : il fonce et se colle dessus)
 CRW.posts=[];{const[ax,az]=CRW.arena;for(let i=0;i<6;i++){const a=i/6*Math.PI*2+.3;const x=ax+Math.sin(a)*13.2,z=az+Math.cos(a)*13.2;const g=new THREE.Group();g.position.set(x,H(x,z),z);scene.add(g);
  mesh(new THREE.CylinderGeometry(.45,.55,4.2,10),lam(0xb7bfcc),0,2.1,0,g);mesh(new THREE.TorusGeometry(.5,.1,6,14),lam(0xe23b4e),0,3.6,0,g).rotation.x=Math.PI/2;
  const sp=new THREE.Mesh(new THREE.SphereGeometry(.25,8,6),glowM(0x7fe3ff));sp.position.y=4.4;g.add(sp);addCol(x,z,.6);CRW.posts.push({g,x,z,a})}}
 // trois tours de Ronchonbots collés les uns aux autres par les aimants de Croquevis
 CRW.towers=[32,39,46].map((d,i)=>{const[x,z]=at(d,i===1?2.2:-2.2);const y=H(x,z);const g=new THREE.Group();g.position.set(x,y,z);scene.add(g);
  const bots=[0,1,2].map(k=>{const r=makeRobot();r.g.position.y=k*1.5;r.g.rotation.y=k*.7;g.add(r.g);return r});
  const mg=makeHorse(1,g);mg.position.y=4.9;
  const col=addCol(x,z,1.3);return{g,bots,mg,x,z,y,i,d,col,hits:0,asking:false,wob:0,fly:0}});
}
const crArena=()=>new THREE.Vector3(CRW.arena[0],H(...CRW.arena),CRW.arena[1]);
const crTowerNext=()=>CRW.towers.slice().reverse().find(T=>!CT.towers[T.i])||null;

/* ---------- Le détecteur de Bip (épreuve 1 : chaud / froid) ---------- */
const crDet=document.createElement('div');crDet.id='crDet';crDet.className='hide';
crDet.innerHTML='<b>📡</b><div class="dbar"><i id="crDetI"></i></div><span id="crDetT"></span>';$('hud').appendChild(crDet);
function crPileNear(){let b=null,bd=1e9;for(const o of CRW.pileG||[]){if(CT.pile[o.i])continue;const d=Math.hypot(o.x-me.p.x,o.z-me.p.z);if(d<bd){bd=d;b=o}}return[b,bd]}
let crDetT=0,crDetSay=12,crDetLast='';
function updDetector(dt){
 const on=crTrial()===1&&state!=='menu'&&!film.on;crDet.classList.toggle('hide',!on);if(!on)return;
 const[b,d]=crPileNear();if(!b)return;const k=clamp(1-(d-3)/70,0,1);
 const lab=d<8?'🔥 Brûlant !':d<20?'🥵 Chaud !':d<40?'🙂 Tiède':'🧊 Froid';$('crDetT').textContent=lab;
 $('crDetI').style.width=(k*100)+'%';$('crDetI').style.background=d<8?'#ff3d3d':d<20?'#ff9b3d':d<40?'#ffd23d':'#7fe3ff';
 if(state!=='play'||cut)return;
 crDetT-=dt;if(crDetT<=0){crDetT=lerp(1.6,.18,k);MSFX.detect(800+k*900)}
 crDetSay-=dt;const word=lab.split(' ')[1];
 if(crDetSay<=0||word!==crDetLast&&crDetSay<8&&d<40){crDetSay=AGE()<=6?14:20;crDetLast=word;
  const dir=AGE()<=7&&d>8?' C’est '+brRel(b.x-me.p.x,b.z-me.p.z)+'.':'';
  say(d<8?'Bip : « Bip-bip-bip ! Ça brûle ! Frappe le tas de ferraille avec ton épée ! »':`Bip : « ${d<20?'Chaud, chaud !':d<40?'Tiède…':'Froid, brrr !'} Écoute mon détecteur : plus il bipe vite, plus tu es près.${dir} »`)}
}

/* ---------- Épreuve 1 : les tas de ferraille ---------- */
const CR_FINDS=[{e:'🧦',t:'Une vieille chaussette en métal !',s:'Ha ha ! C’est la chaussette de Croquevis… en métal ! Pas de pièce ici.'},
 {e:'🥪',t:'Un sandwich aux boulons !',s:'Beurk ! Un sandwich aux boulons, le goûter de Croquevis ! Pas de pièce ici.'}];
function openPile(o){
 o.asking=true;say('Le tas de ferraille bouge ! Réponds pour le soulever.');
 setTimeout(()=>askQ({kind:o.i===1?'sp':'m',easy:false,title:'🔍 Réponds pour soulever le tas de ferraille !',done:first=>{o.asking=false;SAVE.stars+=first?3:1;updHUD();
  CT.pile[o.i]=1;CT.found++;save();MSFX.clonk();const p=new THREE.Vector3(o.x,o.y+1.5,o.z);burst(p,0xb7bfcc,40,7);burst(p,0xc0622a,20,5);
  o.lid.visible=false;o.heap.scale.set(1,.45,1);
  if(CT.found>=3){bigText('La pièce !');monGiveCrystal(CR,0,p.clone().add(new THREE.Vector3(0,1.5,0)),'Le récepteur du radar de Pip ! Épreuve 2 : la cage de Croquevis, près du vaisseau. Il faut un mot de passe et le droïde. Suis le rayon !')}
  else{const f=CR_FINDS[CT.found-1];floatText(f.e+' '+f.t,p.clone().add(new THREE.Vector3(0,2,0)),'#ffd27a');SFX.boing();say(f.s+' Le détecteur cherche encore… Écoute-le !');crDetSay=9;toast(`🔍 Tas fouillés : ${CT.found}/3`)}
  setObjective()}}),700);
}

/* ---------- Épreuve 2 : la cage (mot de passe, droïde, pièce qui s’enfuit) ---------- */
const crPiece={on:false,a:0,t:0};
function openCage2(){
 if(CT.cage===0){askQ({kind:'sp',easy:false,title:'🔐 Écris le mot de passe de la console',intro:'Croquevis a fermé sa cage avec un mot de passe : un mot à écrire !',done:first=>{SAVE.stars+=first?3:1;CT.cage=1;save();updHUD();
   CRW.scr.material.color.setHex(0xffd23d);MSFX.detect(1500);say('La console s’allume ! Maintenant, programme le droïde pour qu’il aille débrancher l’aimant de la cage. Touche la console.');setObjective()}});return}
 if(CT.cage===1){openDroid(()=>{CT.cage=2;save();cageOpen();},'Cage de Croquevis');return}
}
function cageOpen(){
 CRW.scr.material.color.setHex(0x52f06b);SFX.open();MSFX.clang();CRW.cageCol.off=true;const t0=performance.now();
 const an=()=>{const k=Math.min(1,(performance.now()-t0)/1400);CRW.bars.position.y=k*4.4;CRW.bars.rotation.y=k*1.5;if(k<1)requestAnimationFrame(an);else CRW.bars.visible=false};an();
 crPiece.on=true;crPiece.a=0;crPiece.t=0;
 setTimeout(()=>say('La cage s’ouvre… Oh ! La parabole a des petites dents de Croquevis : elle s’enfuit en roulant ! Attrape-la !'),900);setObjective();
}
function catchPiece(){
 crPiece.on=false;const p=CRW.piece2.getWorldPosition(new THREE.Vector3());SFX.boing();floatText('Attrapée !',p.clone().add(new THREE.Vector3(0,1.5,0)),'#ffd27a');
 askQ({kind:'m',easy:false,title:'🔩 Réponds pour revisser la parabole',done:first=>{SAVE.stars+=first?3:1;CT.cage=3;save();updHUD();CRW.piece2.visible=false;
  monGiveCrystal(CR,1,p.clone().add(new THREE.Vector3(0,1,0)),'La parabole ! Épreuve 3 : Pip veut faire la course jusqu’à la dernière pièce. Va le voir à la ligne de départ, à côté de la première arche verte !')}});
}

/* ---------- Épreuve 3 : la course avec Pip ---------- */
const crRace={on:false,next:1,pipP:0,t:0,count:0,paused:false,asked:false,slow:0};
const archPos=i=>{const a=CRW.archG[Math.min(i,CRW.archG.length-1)];return new THREE.Vector3(a.x,a.y,a.z)};
function pipAlong(prog){const i=Math.min(CRW.archG.length-2,Math.floor(prog)),k=clamp(prog-i,0,1);const a=archPos(i),b=archPos(i+1);const p=a.lerp(b,k);p.y=H(p.x,p.z);return p}
function crRaceStart(){
 if(crRace.on)return;crRace.on=true;crRace.next=1;crRace.pipP=0;crRace.count=3.6;crRace.paused=false;crRace.asked=false;crRace.slow=0;CT.race++;save();
 say('Pip : « Bip-bop ! On fait la course jusqu’à la dernière pièce ! Passe dans toutes les arches. Prêt ? »');MSFX.honk();setObjective();
}
function crRaceStop(msg){crRace.on=false;crRace.paused=false;if(msg)say(msg);setObjective()}
function updRace3(dt,t){
 if(!crRace.on)return;
 if(state!=='play'||cut)return;// la course s’arrête pendant les questions
 if(crRace.count>0){const before=Math.ceil(crRace.count);crRace.count-=dt;const now=Math.ceil(crRace.count);
  if(now!==before&&now>0&&now<=3){bigText(String(now));MSFX.tick()}if(crRace.count<=0){bigText('Partez !');SFX.go&&SFX.go();MSFX.honk()}return}
 // Pip roule : il ralentit s’il est trop en avance, accélère un peu s’il est loin derrière (jamais frustrant)
 const heroProg=crRace.next-1+clamp(1-me.p.distanceTo(archPos(crRace.next))/Math.max(1,archPos(crRace.next-1).distanceTo(archPos(crRace.next))),0,1);
 let sp=AGE()<=6?4.4:AGE()<=8?5.2:5.9;const lead=crRace.pipP-heroProg;if(lead>.45)sp*=.35;else if(lead>.15)sp*=.7;else if(lead<-1)sp*=1.25;if(crRace.slow>0){crRace.slow-=dt;sp*=.3}
 const seg=Math.min(CRW.archG.length-2,Math.floor(crRace.pipP));const len=archPos(seg).distanceTo(archPos(seg+1));crRace.pipP=Math.min(CRW.archG.length-1.05,crRace.pipP+sp*dt/len);
 // l’arche suivante
 const a=archPos(crRace.next);
 if(Math.hypot(me.p.x-a.x,me.p.z-a.z)<4.2){const A=CRW.archG[crRace.next];burst(a.clone().add(new THREE.Vector3(0,3,0)),0x38d9f5,30,6);SFX.ring&&SFX.ring();SAVE.stars++;updHUD();
  if(crRace.next>=CRW.archG.length-1){crRaceWin();return}
  crRace.next++;
  if(crRace.next===3&&!crRace.asked){crRace.asked=true;crRace.paused=true;askQ({kind:'m',easy:false,title:'🏁 Turbo ! Réponds pour foncer',done:first=>{crRace.paused=false;SAVE.stars+=first?3:1;updHUD();crRace.slow=first?4:2;bigText('Turbo !');SFX.turbo&&SFX.turbo();say('Turbo ! Pip a le hoquet de klaxon : fonce !');MSFX.honk()}})}}
 // trop loin : on recommence plus tard
 if(me.p.distanceTo(a)>75)crRaceStop('Pip : « Tu t’es perdu ? Je t’attends à la ligne de départ ! »');
}
function crRaceWin(){
 crRace.on=false;const pipWon=crRace.pipP>=CRW.archG.length-1.2;bigText('Gagné !');SFX.win();MSFX.honk();
 const p=archPos(CRW.archG.length-1);burst(p.clone().add(new THREE.Vector3(0,2,0)),0xffd23d,50,8);
 say(pipWon?'Pip : « Égalité ! Bip-bop ! Tu cours aussi vite qu’un rover… euh, bien plus vite ! Prends la pièce ! »':'Pip : « Bravo, tu as gagné ! Moi, je roule lentement, comme les vrais rovers. Prends l’antenne ! »');
 setTimeout(()=>askQ({kind:'sp',easy:false,title:'📡 Réponds pour visser l’antenne du radar',done:first=>{SAVE.stars+=first?3:1;updHUD();CRW.piece3.visible=false;
  monGiveCrystal(CR,2,p.clone().add(new THREE.Vector3(0,2,0)),'')}}),2400);
}

/* ---------- Le film d’annonce (~21 s) ---------- */
function croqIntro(){
 const v=(x,y,z)=>new THREE.Vector3(x,y,z);const[px,pz]=pip.home;const py=H(px,pz);const PP=v(px,py,pz);
 const C=CRM;C.g.visible=true;C.sil(true);C.mood(false);const far=v(px+30,0,pz+14);far.y=H(far.x,far.z);C.g.position.copy(far);
 crHoldPip=PP.clone();pipRadar.visible=true;pipRadar.userData.dish.rotation.z=0;
 const pieces=[0,1,2].map(i=>{const m=new THREE.Mesh(new THREE.OctahedronGeometry(.35),glowM(0xffd27a));m.visible=false;scene.add(m);return m});
 const roll=(to,dt,k)=>{const d=to.clone().sub(C.g.position);d.y=0;const L=d.length();if(L>.05){C.g.rotation.y=Math.atan2(d.x,d.z);C.g.position.addScaledVector(d.normalize(),Math.min(L,dt*k))}C.g.position.y=H(C.g.position.x,C.g.position.z)};
 const cp=()=>car.p.clone();
 playFilm([
  {d:4,on(){say('Bip : « Regarde ! Pip a un radar tout neuf. Il tourne, il tourne… Mais… tu entends ? Crunch… crunch… »');MSFX.crunch()},
   upd(k,dt){const t=performance.now()/1000;pipRadar.rotation.y=t*3;if(Math.random()<dt*1.2)MSFX.crunch();roll(PP.clone().add(v(9,0,4)),dt,3);C.anim(dt,t,{roll:3})},
   cam:k=>[PP.clone().add(v(-4,2.6,6.5)),PP.clone().add(v(2,1.2,0))]},
  {d:4.6,on(){C.sil(false);SFX.unlock();bigText('Croquevis !');MSFX.burpB();say('C’est Croquevis, le mangeur de boulons ! Il adore le métal… et il a TRÈS faim !')},
   upd(k,dt){const t=performance.now()/1000;roll(PP.clone().add(v(2.6,0,1.2)),dt,2.5);C.chew=1;C.anim(dt,t,{hop:k>.5,roll:2})},
   cam:k=>[PP.clone().add(v(7,2.4,7)),C.g.position.clone().add(v(0,1.3,0))],snap:true},
  {d:4.6,on(){setTimeout(()=>{MSFX.crunch();pipRadar.visible=false;C.chew=2;floatText('Mon radar !',PP.clone().add(v(0,2.6,0)),'#7fe3ff');SFX.no()},900);
    setTimeout(()=>{MSFX.burpB();C.wob=.8;pieces.forEach((m,i)=>{m.visible=true;m.position.copy(C.g.position).add(v(0,2,0));m.userData.v=v(Math.sin(i*2.1)*7,9,Math.cos(i*2.1)*7)})},2200);
    say('Oh non ! Il croque le radar de Pip… Et BURP ! Il recrache les pièces partout !')},
   upd(k,dt){const t=performance.now()/1000;C.anim(dt,t,{});pieces.forEach(m=>{if(!m.visible)return;m.userData.v.y-=dt*12;m.position.addScaledVector(m.userData.v,dt);m.rotation.y+=dt*6;if(k>.95)m.visible=false})},
   cam:k=>[PP.clone().add(v(5,3+k*3,7)),PP.clone().add(v(1.5,1.6+k*2,0))]},
  {d:4.4,on(){const c=cp();C.g.position.set(c.x+9,0,c.z+5);C.g.position.y=H(C.g.position.x,C.g.position.z);C.sil(false);
    say('Il s’enfuit en roulant… et CLANG ! Il est tellement aimanté qu’il se colle tout seul au glisseur ! Ha ha !')},
   upd(k,dt){const t=performance.now()/1000;const c=cp();
    if(k<.35)roll(c.clone().add(v(1.6,0,.6)),dt,9);
    else if(!C.stuck){C.stuck=true;MSFX.clang();film.shake=.5;floatText('CLANG !',c.clone().add(v(0,3,0)),'#ffd27a');burst(c.clone().add(v(1,1.5,0)),0xffd27a,30,6)}
    if(C.stuck&&k<.8){C.g.position.set(c.x+1.9,c.y+.4+Math.sin(t*20)*.05,c.z+.2);C.g.rotation.y=Math.atan2(5.1,7.3);C.body.rotation.z=.5+Math.sin(t*14)*.25;C.eyes.forEach(e=>e.scale.setScalar(1.25))}
    if(k>=.8){if(C.stuck){C.stuck=false;C.eyes.forEach(e=>e.scale.setScalar(1));MSFX.zing();floatText('Plop !',C.g.position.clone().add(v(0,3,0)),'#fff')}roll(c.clone().add(v(14,0,-6)),dt,10)}
    C.anim(dt,t,{roll:6})},
   cam:k=>{const c=cp();return[c.clone().add(v(7,3.2,7.5)),c.clone().add(v(1.4,1.2,0))]},snap:true},
  {d:3.6,on(){say('Il file dans sa casse, tout là-bas ! Épreuve 1 : la première pièce est cachée dans un tas de ferraille. Écoute mon détecteur : chaud ou froid !')},
   upd(k,dt){const t=performance.now()/1000;const L=CRW.lair;C.g.position.set(L.front[0],0,L.front[1]);C.g.position.y=H(...L.front);C.anim(dt,t,{roll:6})},
   cam:()=>{const L=CRW.lair;return[new THREE.Vector3(L.x,L.y,L.z).addScaledVector(L.fwd,34).add(v(0,16,0)),new THREE.Vector3(L.x,L.y+3,L.z)]},snap:true}
 ],()=>{pieces.forEach(m=>scene.remove(m));C.stuck=false;C.sil(false);C.body.rotation.z=0;crHoldPip=null;
  CR.s.film=true;save();CR.start();setObjective();crDetSay=6;
  setTimeout(()=>{if(state==='play'&&!cut)say('Épreuve 1 : la pièce est cachée dans un des tas de ferraille. Plus le détecteur bipe vite, plus tu es près !')},300)});
}
let crHoldPip=null;// pendant le film et la course, Pip est placé ici
function crReleasePip(){crHoldPip=null;if(Q.pip<2&&pip.home){pip.p.set(pip.home[0],H(...pip.home),pip.home[1]);pip.g.position.copy(pip.p)}}
CR.ready=()=>IS_MARS&&SV.panels&&WS.intro&&monAfter(BR)&&!tour.on;
CR.intro=()=>croqIntro();

/* ---------- Placement selon l’avancée ---------- */
function crPlace(){
 if(!IS_MARS)return;const L=CRW.lair,fr=CR.s.friend;
 if(fr){CRM.g.visible=true;CRM.mood(true);CRM.g.scale.setScalar(1);const h=L.front;CRM.g.position.set(h[0]+L.fwd.x*2,0,h[1]+L.fwd.z*2);CRM.g.position.y=H(CRM.g.position.x,CRM.g.position.z);CRM.g.rotation.y=L.face}
 else if(CR.s.film){CRM.g.visible=true;CRM.mood(false);CRM.g.scale.setScalar(1);CRM.g.position.set(L.x+L.fwd.x*4.8,L.y,L.z+L.fwd.z*4.8);CRM.g.rotation.y=L.face}
 else CRM.g.visible=false;
 CRM.stars.visible=false;CRM.body.rotation.set(0,0,0);
}
CR.start=()=>{
 if(!IS_MARS)return;const fr=CR.s.friend,L=CRW.lair;
 pipRadarLook();
 for(const o of CRW.pileG){const op=CT.pile[o.i]||CR.s.crys[0]||fr||!CR.s.film;o.lid.visible=!op;o.heap.scale.set(1,op&&CR.s.film?.45:1,1);o.hits=0;o.asking=false}
 const cOpen=CT.cage>=2||CR.s.crys[1]||fr||!CR.s.film;CRW.bars.visible=!cOpen;CRW.bars.position.y=0;CRW.bars.rotation.y=0;CRW.cageCol.off=cOpen;
 CRW.scr.material.color.setHex(cOpen?0x52f06b:CT.cage>=1?0xffd23d:0xff6f61);
 CRW.piece2.visible=CR.s.film&&!CR.s.crys[1]&&!fr;CRW.piece2.position.set(0,1.2,0);crPiece.on=CR.s.film&&!fr&&CT.cage===2&&!CR.s.crys[1];
 CRW.piece3.visible=CR.s.film&&!CR.s.crys[2]&&!fr;crRace.on=false;
 for(const a of CRW.archG)a.g.visible=crTrial()===3;CRW.finish.visible=crTrial()===3;
 for(const T of CRW.towers){const d=CT.towers[T.i]||fr;T.g.visible=CR.s.film&&!d;T.col.off=!T.g.visible;T.hits=0;T.asking=false;T.fly=0;T.bots.forEach((r,k)=>{r.g.position.set(0,k*1.5,0);r.g.rotation.set(0,k*.7,0)})}
 if(fr)L.openDoor(true);else L.close();L.setSlots(monCrys(CR));crPlace();
};
CR.busy=()=>crRace.on;

/* ---------- Session 1 : cibles, carnet, mini-carte ---------- */
CR.trials=()=>[
 {d:CR.s.crys[0],e:'🔍',t:'Cache-cache : trouve la pièce cachée dans un tas de ferraille (écoute le détecteur)',p:`${CT.found}/3`},
 {d:CR.s.crys[1],e:'🤖',t:'Ouvre la cage de Croquevis : mot de passe, droïde, puis attrape la pièce',p:`${Math.min(3,CT.cage)}/3`},
 {d:CR.s.crys[2],e:'🏁',t:'Fais la course avec Pip jusqu’à la dernière pièce',p:''}];
CR.target=()=>{
 const tr=crTrial();
 if(tr===1){const[b]=crPileNear();if(b)return[b.x,b.z,`Épreuve 1 : cherche la pièce dans les tas de ferraille, écoute le détecteur (${CT.found}/3)`]}
 if(tr===2){if(crPiece.on){const p=CRW.piece2.getWorldPosition(new THREE.Vector3());return[p.x,p.z,'Épreuve 2 : attrape la parabole qui s’enfuit !']}
  return[CRW.con[0],CRW.con[1],CT.cage===0?'Épreuve 2 : écris le mot de passe sur la console de la cage':'Épreuve 2 : touche la console et programme le droïde']}
 if(tr===3){if(crRace.on){const a=archPos(crRace.next);return[a.x,a.z,crRace.count>0?'Prêt ? La course va commencer !':`Passe dans l’arche ${crRace.next}/${CRW.archG.length-1} avant Pip !`]}
  const s=archPos(0);return[s.x,s.z,'Épreuve 3 : va voir Pip à la ligne de départ pour la course']}
 return null;
};
CR.target2=()=>{const T=crTowerNext();if(T)return[T.x,T.z,`Session 2 : décolle la tour de Ronchonbots avec ton épée (${CT.towers.filter(Boolean).length}/3)`];
 return[CRW.arena[0],CRW.arena[1],'Entre dans la casse de Croquevis !']};
CR.map=(c,tx,tz)=>{
 if(!CR.s.film)return;c.font='20px sans-serif';const tr=crTrial();
 if(tr===2)c.fillText(crPiece.on?'📡':'🔐',tx(CRW.cage[0]),tz(CRW.cage[1]));
 if(tr===3){const s=crRace.on?archPos(crRace.next):archPos(0);c.fillText('🏁',tx(s.x),tz(s.z))}
 if(monSession(CR)===2)for(const T of CRW.towers)if(!CT.towers[T.i])c.fillText('🤖',tx(T.x),tz(T.z));
 c.fillText(CR.s.friend||monSession(CR)===2?'🔩':'💤',tx(CRW.lp[0]),tz(CRW.lp[1]));
};
CR.strike=R=>{
 if(!IS_MARS||me.monHit||fight.on)return false;
 if(crTrial()===1)for(const o of CRW.pileG){if(CT.pile[o.i]||o.asking)continue;if(Math.hypot(o.x-me.p.x,o.z-me.p.z)>R+2.2)continue;
  me.monHit=true;o.hits++;o.wob=.6;MSFX.clonk();burst(new THREE.Vector3(o.x,o.y+1.4,o.z),0xb7bfcc,20,5);floatText(['Clonk !','Bing !','Dzoing !'][o.hits%3],new THREE.Vector3(o.x,o.y+3.2,o.z),'#ffd27a');camShake=.15;
  if(o.hits>=2)openPile(o);else say('Le tas a bougé ! Encore un coup d’épée.');return true}
 if(monSession(CR)===2)for(const T of CRW.towers){if(CT.towers[T.i]||T.asking)continue;if(Math.hypot(T.x-me.p.x,T.z-me.p.z)>R+2)continue;
  me.monHit=true;T.hits++;T.wob=.7;SFX.boing();burst(new THREE.Vector3(T.x,T.y+2.5,T.z),0xd9d4ea,24,5);floatText(['Boing !','Oups !','Wobble !'][T.hits%3],new THREE.Vector3(T.x,T.y+5.6,T.z),'#fff');camShake=.15;
  if(T.hits>=2){T.asking=true;say('Les Ronchonbots sont tout collés ! Réponds pour les décoller.');
   setTimeout(()=>askQ({kind:T.i===1?'sp':'m',easy:false,title:'🧲 Réponds pour décoller les Ronchonbots !',done:first=>{T.asking=false;SAVE.stars+=first?3:1;updHUD();CT.towers[T.i]=true;save();
    T.fly=.01;T.col.off=true;MSFX.zing();burst(T.mg.getWorldPosition(new THREE.Vector3()),0xe23b4e,30,6);
    const n=CT.towers.filter(Boolean).length;say(n<3?`Les Ronchonbots se décollent : « Youpi, merci ! » Encore ${3-n} tour${3-n>1?'s':''}.`:'Toutes les tours sont décollées ! Entre dans la casse… Croquevis t’attend !');setObjective()}}),800)}
  else say('La tour vacille ! Encore un coup.');return true}
 return false;
};

/* ---------- Interactions ---------- */
if(IS_MARS){
 ITEMS.push({pos:()=>new THREE.Vector3(CRW.con[0],0,CRW.con[1]),r:3.4,icon:'🔐',label:'Console',cond:()=>!me.car&&crTrial()===2&&CT.cage<2&&monCur()===CR,act:openCage2});
 for(const o of CRW.pileG)ITEMS.push({pos:()=>new THREE.Vector3(o.x,0,o.z),r:3.6,icon:'🔍',label:'Ferraille',cond:()=>!me.car&&crTrial()===1&&!CT.pile[o.i]&&!o.asking&&monCur()===CR,act:()=>say('Frappe le tas de ferraille deux fois avec ton épée pour voir ce qu’il cache !')});
 ITEMS.push({pos:()=>new THREE.Vector3(CRW.lair.front[0],0,CRW.lair.front[1]),r:6,icon:'🔩',label:'Casse',cond:()=>!me.car&&CR.s.film&&!CR.s.friend&&!fight.on,act:()=>{
  const se=monSession(CR);if(se===2){say(crTowerNext()?'Décolle d’abord les trois tours de Ronchonbots, devant la casse !':'Entre dans l’arène de ferraille : Croquevis arrive !');return}
  if(se===1.5){say(`Chut… Croquevis fait la sieste, la bouche pleine de boulons. Sa casse s’ouvrira dans ${monWaitMin(CR)} minute${monWaitMin(CR)>1?'s':''}, ou à ta prochaine visite.`);MSFX.snore();return}
  say(`La porte de la casse a trois trous pour des cristaux. Il en manque ${3-monCrys(CR)} : finis les épreuves !`)}});
 ITEMS.push({pos:()=>CRM.g.position,r:4.2,icon:'🔩',label:'Croquevis',cond:()=>!me.car&&CR.s.friend&&!fight.on&&!tour.on,act:()=>{
  CRM.wob=.8;CRM.chew=1.2;MSFX.crunch();
  if(Math.random()<.35){setTimeout(()=>{MSFX.burpB();for(let k=0;k<3;k++)burst(CRM.g.position.clone().add(new THREE.Vector3(0,2,0)),0xb7bfcc,16,5)},500);say('Croquevis : « Crunch crunch… BURP ! Oh pardon ! Des boulons à la confiture, c’est mon dessert préféré ! »')}
  else say(pick(['Croquevis : « Tu savais ? Mars est rouge à cause de la rouille ! Miam, de la rouille… »','Croquevis : « Je ne mange plus les radars. Juste les vieux boulons tout rouillés ! »','Croquevis : « Attention, ne laisse pas le glisseur près de moi… CLANG ! Trop tard, je suis collé ! »','Croquevis : « Les rovers roulent tout doucement pour ne pas se coincer. Moi, je roule très vite ! »']))}});
 // Pip : la course (épreuve 3), puis sa danse et son klaxon une fois Croquevis devenu ami
 const pi=ITEMS.find(it=>it.label==='Pip');
 if(pi){const orig=pi.act;pi.act=()=>{
  if(crTrial()===3&&monCur()===CR){if(!crRace.on)crRaceStart();return}
  if(CR.s.friend){if(Q.pip>=2){pipDance(true);return}pipDance(false);orig();return}
  orig()}}
}
let pipDanceT=0;
function pipDance(talk){
 pipDanceT=2.6;MSFX.honk();floatText('Pouet pouet !',pip.p.clone().add(new THREE.Vector3(0,2.6,0)),'#ffd23d');wave(pip.p.clone(),0x7fe3ff);
 if(talk)say(pick(['Pip : « Pouet pouet ! Mon radar à glace sent de la glace cachée sous le sol de Mars ! Les vrais radars autour de Mars en ont trouvé beaucoup. »','Pip : « Bip-bop, je danse ! Merci de m’avoir rendu mon radar ! »','Pip : « Pouet ! Les vrais rovers roulent tout doucement… mais ils peuvent danser ? Moi oui ! »']));
}

/* ---------- Session 2 : le combat en 3 phases ---------- */
const CF={p:new THREE.Vector3(),mags:[],pull:null,ch:null,blow:0,spin:0,bolts:[],shot:0,introT:0,stunP:new THREE.Vector3(),ang:0};
{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(6),3));CF.pull=new THREE.Line(g,new THREE.LineBasicMaterial({color:0x7fe3ff}));CF.pull.frustumCulled=false;CF.pull.visible=false;scene.add(CF.pull)}
function crClearMags(){for(const m of CF.mags)scene.remove(m.g);CF.mags=[]}
function crMakeMags(){crClearMags();const n=3;for(let i=0;i<n;i++){const g=makeHorse(1.3);scene.add(g);CF.mags.push({g,a:i/n*Math.PI*2})}}
function crClearBolts(){for(const b of CF.bolts)scene.remove(b.m);CF.bolts=[]}
function crBolt(){const m=new THREE.Group();mesh(new THREE.CylinderGeometry(.35,.35,.3,6),lam(0xb7bfcc,{flatShading:true}),0,0,0,m);mesh(new THREE.CylinderGeometry(.12,.12,.9,6),lam(0x8e98ab),0,.4,0,m);
 m.position.copy(CF.p).add(new THREE.Vector3(0,1.2,0));scene.add(m);const v=me.p.clone().sub(CF.p);v.y=0;v.setLength(AGE()<=6?3.4:4.4);CF.bolts.push({m,v,life:5.5});MSFX.clonk();floatText('Ptoui !',CF.p.clone().add(new THREE.Vector3(0,3,0)),'#ffd27a')}
const crClampArena=(p,r)=>{const A=crArena();const o=p.clone().sub(A).setY(0);if(o.length()>r)p.copy(A).add(o.setLength(r));p.y=H(p.x,p.z);return p};
CR.fight={
 pos:()=>CF.p,rad:()=>1.9,
 hint:()=>fight.mode==='stun'?'Vite, frappe Croquevis avec ton épée !':fight.mode==='q'?'Réponds pour recharger ton épée':fight.mode==='intro'?'Croquevis sort de sa casse !':CR.fight.phases[fight.ph].hint,
 start(){const L=CRW.lair;L.openDoor();CRM.g.visible=true;CRM.mood(false);CRM.g.scale.setScalar(1.25);CF.p.set(L.x+L.fwd.x*4.8,L.y,L.z+L.fwd.z*4.8);CF.introT=0;MSFX.burpB();
  say('Croquevis : « Crunch ! Qui vient dans MA casse ? Ton épée a l’air délicieuse… Je vais l’aimanter ! »',true)},
 stun(on){CRM.stars.visible=on;CF.rolling=false;if(on){CF.stunP.copy(CF.p);crClearBolts();CF.pull.visible=false}},
 ouch(){MSFX.clang();CRM.wob=1;floatText('Aïe !',CF.p.clone().add(new THREE.Vector3(0,3.4,0)),'#ffd27a')},
 upd(dt,t){
  const A=crArena();
  if(fight.mode==='intro'){CF.introT+=dt;CF.p.lerp(A,Math.min(1,dt*.9));CF.p.y=H(CF.p.x,CF.p.z);if(CF.introT>3.4)fightPhase()}
  if(fight.mode==='stun'||fight.mode==='q'){if(Math.random()<dt*.8){floatText(pick(['Tout tourne…','Crunch ?','Oh là là…']),CF.p.clone().add(new THREE.Vector3(0,3.6,0)),'#ffd27a')}}
  // boulons crachés
  for(let i=CF.bolts.length-1;i>=0;i--){const b=CF.bolts[i];b.life-=dt;b.m.position.addScaledVector(b.v,dt);b.m.position.y=H(b.m.position.x,b.m.position.z)+.6+Math.abs(Math.sin(b.life*6))*.6;b.m.rotation.x+=dt*7;b.m.rotation.z+=dt*5;
   if(state==='play'&&b.m.position.distanceTo(me.p.clone().add(new THREE.Vector3(0,.8,0)))<1.2){bumpHero({p:b.m.position.clone()});burst(b.m.position,0xb7bfcc,12,3);b.life=0}
   if(b.life<=0){scene.remove(b.m);CF.bolts.splice(i,1)}}
  // le modèle suit la position du combat
  CRM.g.position.copy(CF.p);if(fight.mode!=='stun'&&fight.mode!=='q'&&!(fight.ph===2&&fight.mode==='act')){const d=me.p.clone().sub(CF.p);CRM.g.rotation.y+=angDiff(CRM.g.rotation.y,Math.atan2(d.x,d.z))*Math.min(1,dt*5)}
  CRM.anim(dt,t,{dizzy:fight.mode==='stun'||fight.mode==='q',roll:CF.rolling?8:0,hop:fight.mode==='intro'});
 },
 phases:[
  {intro:'Croquevis aimante ton épée : il t’attire vers lui ! Coupe ses trois aimants rouges avec ton épée quand ils passent près de toi.',hint:'Coupe les aimants rouges qui tournent autour de Croquevis',nope:'Coupe d’abord ses aimants !',
   begin(){crMakeMags();MSFX.magnet()},again(){crMakeMags();MSFX.magnet()},
   upd(dt,t){const sp=AGE()<=6?.55:.8;
    for(const m of CF.mags){m.a+=dt*sp;m.g.position.set(CF.p.x+Math.sin(m.a)*4.2,CF.p.y+1.6+Math.sin(t*3+m.a)*.3,CF.p.z+Math.cos(m.a)*4.2);m.g.rotation.y=m.a+Math.PI/2;m.g.rotation.z=Math.sin(t*4+m.a)*.2}
    // l’épée est attirée : le chevalier glisse doucement vers Croquevis
    const d=CF.p.clone().sub(me.p);d.y=0;const L=d.length();
    if(state==='play'&&L>3.2&&L<22){me.p.addScaledVector(d.normalize(),dt*(AGE()<=6?.9:1.4));CF.pull.visible=true;const a=CF.pull.geometry.attributes.position.array;
     const h=me.p.clone().add(new THREE.Vector3(Math.sin(me.yaw)*.6,1.2,Math.cos(me.yaw)*.6));const c=CF.p.clone().add(new THREE.Vector3(0,2.6,0));a[0]=h.x;a[1]=h.y;a[2]=h.z;a[3]=c.x;a[4]=c.y;a[5]=c.z;CF.pull.geometry.attributes.position.needsUpdate=true;
     if(Math.random()<dt*6)burst(h,0x7fe3ff,3,2)}else CF.pull.visible=false;},
   strike(R){let best=null,bd=1e9;for(const m of CF.mags){const d=Math.hypot(m.g.position.x-me.p.x,m.g.position.z-me.p.z);if(d<R+1.6&&d<bd){bd=d;best=m}}
    if(!best)return false;if(me.monHit)return true;me.monHit=true;
    const p=best.g.position.clone();scene.remove(best.g);CF.mags.splice(CF.mags.indexOf(best),1);MSFX.clonk();MSFX.zing();burst(p,0xe23b4e,30,6);burst(p,0xe9edf5,16,4);floatText('Clonk !',p.clone().add(new THREE.Vector3(0,1.5,0)),'#ffd27a');camShake=.2;
    if(!CF.mags.length){CF.pull.visible=false;fightStun('Plus d’aimants ! Croquevis a le tournis. Frappe-le vite avec ton épée !')}
    else say(`Bravo ! Encore ${CF.mags.length} aimant${CF.mags.length>1?'s':''} !`);
    return true}},
  {intro:'Il fonce sur toi en roulant ! Quand il devient rouge, saute de côté : il va se coller tout seul à un poteau de métal !',hint:'Esquive Croquevis quand il fonce : il se colle au poteau',nope:'Esquive-le d’abord !',
   begin(){CF.ch={st:'wind',t:0,first:true};CRM.g.scale.setScalar(1.25)},again(){CF.ch={st:'wind',t:0};const A=crArena();CF.p.lerp(A,.35);CF.p.y=H(CF.p.x,CF.p.z)},
   upd(dt,t){const ch=CF.ch;if(!ch)return;ch.t+=dt;const A=crArena();
    if(ch.st==='wind'){const w=AGE()<=6?2.6:1.8;CRM.glow.material.opacity=(Math.sin(t*14)>0?.35:.12)*Math.min(1,ch.t/w);CRM.wob=Math.max(CRM.wob,.15);CF.rolling=false;
     if(ch.t>w&&state==='play'){ch.st='go';ch.t=0;const d=me.p.clone().sub(CF.p);d.y=0;if(d.length()<.1)d.set(1,0,0);ch.dir=d.normalize();
      // le bout de la course : le bord de l’arène, juste devant un poteau
      const o=CF.p.clone().sub(A).setY(0);const b=o.dot(ch.dir),c=o.lengthSq()-12*12;const s=-b+Math.sqrt(Math.max(0,b*b-c));ch.end=CF.p.clone().addScaledVector(ch.dir,s);
      let best=CRW.posts[0],bd=1e9;for(const P of CRW.posts){const dd=Math.hypot(P.x-ch.end.x,P.z-ch.end.z);if(dd<bd){bd=dd;best=P}}ch.post=best;const pp=new THREE.Vector3(best.x,0,best.z);const toC=A.clone().sub(pp).setY(0).setLength(1.5);ch.end=pp.add(toC);ch.end.y=H(ch.end.x,ch.end.z);
      const d2=ch.end.clone().sub(CF.p);d2.y=0;ch.dir=d2.normalize();MSFX.whirr();floatText('Vrrooum !',CF.p.clone().add(new THREE.Vector3(0,3,0)),'#ff6f61');if(ch.first){ch.first=false;say('Attention, il fonce ! Saute de côté !')}}}
    else if(ch.st==='go'){CRM.glow.material.opacity=.25;CF.rolling=true;const spd=AGE()<=6?7:9.5;const rem=ch.end.clone().sub(CF.p).setY(0);const L=rem.length();
     CF.p.addScaledVector(ch.dir,Math.min(L,spd*dt));CF.p.y=H(CF.p.x,CF.p.z);CRM.g.rotation.y=Math.atan2(ch.dir.x,ch.dir.z);CRM.body.rotation.x+=dt*spd*.8;
     if(state==='play'&&me.inv<=0&&Math.hypot(me.p.x-CF.p.x,me.p.z-CF.p.z)<1.9){bumpHero({p:CF.p.clone()});floatText('Bonk !',me.p.clone().add(new THREE.Vector3(0,2.4,0)),'#fff')}
     if(L<.3){CF.rolling=false;CRM.glow.material.opacity=0;CRM.body.rotation.x=0;MSFX.clang();camShake=.45;const pp=new THREE.Vector3(ch.post.x,H(ch.post.x,ch.post.z)+2,ch.post.z);burst(pp,0xffd27a,40,7);floatText('CLANG ! Collé !',pp.clone().add(new THREE.Vector3(0,2.5,0)),'#ffd27a');
      CRM.g.rotation.y=Math.atan2(ch.post.x-CF.p.x,ch.post.z-CF.p.z);CF.ch=null;fightStun('Clang ! Il s’est collé tout seul au poteau de métal ! Frappe-le vite !')}}},
   strike(){return false}},
  {intro:'Il crache des boulons ! Approche-toi et utilise ton Élan pour le faire tourner comme une toupie, jusqu’à ce qu’il ait le tournis.',hint:'Fais tourner Croquevis comme une toupie avec ton Élan',nope:'Utilise ton Élan pour le faire tourner !',
   begin(){CF.blow=0;CF.spin=0;CF.shot=2;CF.ang=Math.atan2(CF.p.x-crArena().x,CF.p.z-crArena().z)},again(){CF.blow=0;CF.spin=0;CF.shot=2},
   upd(dt,t){const A=crArena();CF.ang+=dt*(AGE()<=6?.3:.42);const x=A.x+Math.sin(CF.ang)*6,z=A.z+Math.cos(CF.ang)*6;CF.p.lerp(new THREE.Vector3(x,H(x,z),z),Math.min(1,dt*2));CF.rolling=true;
    CF.spin=Math.max(0,CF.spin-dt*.6);CRM.g.rotation.y+=dt*(1.5+CF.spin*9);
    CF.shot-=dt;if(CF.shot<=0&&state==='play'){CF.shot=AGE()<=6?5.6:4.2;crBolt()}},
   force(p){const d=Math.hypot(CF.p.x-p.x,CF.p.z-p.z);if(d>9.5){floatText('Plus près !',me.p.clone().add(new THREE.Vector3(0,2.6,0)),'#ffe14d');return}
    CF.blow++;CF.spin=2.2;const need=AGE()<=6?2:3;MSFX.whirr();MSFX.zing();burst(CF.p.clone().add(new THREE.Vector3(0,1.5,0)),0x7fe3ff,40,7);floatText('Ziiing !',CF.p.clone().add(new THREE.Vector3(0,3.6,0)),'#7fe3ff');camShake=.25;
    const away=CF.p.clone().sub(me.p).setY(0).normalize();CF.p.addScaledVector(away,3);crClampArena(CF.p,11);
    if(CF.blow>=need){CF.rolling=false;crClearBolts();fightStun('Il tourne comme une toupie… et il a le tournis ! Frappe-le vite !')}
    else say(`Il tourne ! Encore ${need-CF.blow} Élan${need-CF.blow>1?'s':''} !`)}}
 ],
 win(done){
  crClearMags();crClearBolts();CF.pull.visible=false;CRM.glow.material.opacity=0;CRM.stars.visible=false;CRM.mood(true);CRM.g.scale.setScalar(1);MSFX.burpB();
  const p=CF.p.clone().add(new THREE.Vector3(0,2,0));burst(p,0xff9ec4,50,6);burst(p,0xffd27a,30,5);bigText('Gagné !');
  CR.s.friend=true;CR.s.date=today();SAVE.stars+=25;save();updHUD();
  say('Croquevis : « Crunch… Pardon ! J’avais tellement faim de métal… et le ventre vide, ça me rend grognon ! Je rends le radar de Pip. Et je l’ai même amélioré ! »',true);
  setTimeout(()=>{fadeTo(()=>{const A=crArena();me.p.copy(A).addScaledVector(CRW.fwd,6);me.p.y=H(me.p.x,me.p.z);me.v.set(0,0,0);hero.g.position.copy(me.p);
    CF.p.copy(A);CF.p.y=H(A.x,A.z);CRM.g.position.copy(CF.p);crHoldPip=A.clone().add(new THREE.Vector3(CRW.fwd.z*3,0,-CRW.fwd.x*3));crHoldPip.y=H(crHoldPip.x,crHoldPip.z);
    for(const T of CRW.towers){T.g.visible=false;T.col.off=true}},()=>crRewardFilm(done))},6000);
 }
};
// le radar à glace de Pip et sa danse (le « wow » de la récompense)
function crRewardFilm(done){
 const v=(x,y,z)=>new THREE.Vector3(x,y,z);const PP=crHoldPip.clone();const C=CF.p.clone();
 const pieces=[0,1,2].map(i=>{const m=new THREE.Mesh(new THREE.OctahedronGeometry(.3),glowM(0xffd27a));m.position.copy(C).add(v(0,2.4,0));scene.add(m);return m});
 pipRadar.visible=false;
 playFilm([
  {d:4.2,on(){MSFX.burpB();CRM.wob=.8;say('Croquevis recrache les trois pièces… et hop ! Elles s’envolent sur la tête de Pip !')},
   upd(k,dt){const t=performance.now()/1000;CRM.anim(dt,t,{});pieces.forEach((m,i)=>{const q=Math.min(1,k*1.3);m.position.lerpVectors(C.clone().add(v(0,2.4,0)),PP.clone().add(v(0,1.9,0)),q);m.position.y+=Math.sin(q*Math.PI)*4+Math.sin(t*6+i)*.2;m.rotation.y+=dt*6});
    if(k>.8&&pieces[0].visible){pieces.forEach(m=>{m.visible=false;scene.remove(m)});CR.s.friend=true;pipRadarLook();pipRadar.visible=true;SFX.crystal();burst(PP.clone().add(v(0,2,0)),0xffd23d,40,6);bigText('Radar à glace !')}},
   cam:k=>[PP.clone().lerp(C,.5).add(v(CRW.fwd.x*9,4,CRW.fwd.z*9)),PP.clone().lerp(C,.5).add(v(0,1.6,0))],snap:true},
  {d:5.2,on(){pipDanceT=5;MSFX.honk();setTimeout(()=>MSFX.honk(),1500);setTimeout(()=>{wave(PP.clone(),0x7fe3ff);MSFX.detect(1700)},2400);floatText('Pouet pouet !',PP.clone().add(v(0,2.8,0)),'#ffd23d');
    say('Pip danse et klaxonne ! Pouet pouet ! Son radar à glace peut sentir la glace cachée sous le sol, comme les vrais radars qui tournent autour de Mars.')},
   upd(k,dt){const t=performance.now()/1000;CRM.anim(dt,t,{hop:true})},
   cam:k=>[PP.clone().add(v(Math.sin(k*2)*5+2,2.4,Math.cos(k*2)*5+2)),PP.clone().add(v(0,1,0))]}
 ],()=>{pieces.forEach(m=>scene.remove(m));crReleasePip();pipRadarLook();crPlace();
  showFriendCard(CR,()=>showTeaser(CR.next,()=>{done();say('Croquevis vit maintenant dans sa casse. Va voir Pip : il danse et klaxonne ! Et certains jours, Croquevis viendra jouer au boss du jour.')}))});
}

/* ---------- Mise à jour ---------- */
let crZ=0,crIdle=0,crHonkT=20;
CR.upd=(dt,t)=>{
 if(!IS_MARS)return;
 updDetector(dt);updRace3(dt,t);
 const tr=crTrial();
 // le détecteur remplace le rayon pendant le cache-cache (sauf pour les plus petits, qui gardent la flèche)
 if(tr===1&&!film.on){beam.visible=false;if(AGE()>6)arrow.visible=false}
 // tas de ferraille
 for(const o of CRW.pileG){if(o.wob>0){o.wob-=dt;o.heap.rotation.z=Math.sin(o.wob*30)*.12*o.wob}if(o.lid.visible){o.lid.rotation.y+=dt*.5;o.q.material.opacity=1;o.lid.position.y=1.6+(tr===1?Math.abs(Math.sin(t*2.4+o.i))*.15:0)}}
 // la pièce qui s’enfuit (épreuve 2)
 if(crPiece.on&&CRW.piece2.visible){crPiece.t+=dt;crPiece.a+=dt*(AGE()<=6?.7:1.05);const r=Math.min(6,crPiece.t*2.5);CRW.piece2.position.set(Math.sin(crPiece.a)*r,.8+Math.abs(Math.sin(t*7))*.5,Math.cos(crPiece.a)*r);CRW.piece2.rotation.y+=dt*5;
  if(state==='play'&&!cut&&crPiece.t>1.5){const p=CRW.piece2.getWorldPosition(new THREE.Vector3());if(Math.hypot(p.x-me.p.x,p.z-me.p.z)<2)catchPiece()}}
 else if(CRW.piece2.visible){CRW.piece2.rotation.y+=dt*1.5}
 if(CRW.piece3.visible){CRW.piece3.rotation.y+=dt*2;CRW.piece3.position.y=1.4+Math.sin(t*2)*.15}
 // arches : la prochaine brille
 if(tr===3)for(const a of CRW.archG){a.g.visible=true;const nxt=crRace.on&&a.i===crRace.next;a.m.emissive.setHex(nxt&&Math.sin(t*8)>0?0x7a5a00:a.i<(crRace.on?crRace.next:0)?0x0a3a10:0x0a2030)}
 else if(CRW.archG[0].g.visible){for(const a of CRW.archG)a.g.visible=false;CRW.finish.visible=false}
 // Pip : sur la ligne de départ pendant l’épreuve 3, il roule pendant la course, il danse une fois ami
 if(!film.on){if(tr===3&&monCur()===CR){crHoldPip=crRace.on&&crRace.count<=0?pipAlong(crRace.pipP):(()=>{const s=archPos(0).add(new THREE.Vector3(-2.5,0,2));s.y=H(s.x,s.z);return s})()}else if(!fight.on&&crHoldPip&&tr!==3&&!CR.s.friend)crReleasePip()}
 if(crHoldPip){pip.p.copy(crHoldPip);pip.g.position.copy(pip.p);if(crRace.on&&crRace.count<=0&&state==='play'){const nx=pipAlong(crRace.pipP+.05);pip.g.rotation.y=Math.atan2(nx.x-pip.p.x,nx.z-pip.p.z);pip.wheelM.forEach(w=>w.rotation.x+=dt*14);
   pip.g.position.y+=Math.abs(Math.sin(t*(Q.pip>=2?8:14)))*(Q.pip>=2?.06:.18)}}
 if(pipDanceT>0){pipDanceT-=dt;pip.g.rotation.y+=dt*9;pip.g.position.y+=Math.abs(Math.sin(t*10))*.4;pip.head.rotation.z=Math.sin(t*12)*.3;if(pipDanceT<=0)pip.head.rotation.z=0}
 if(CR.s.friend&&pipRadar.visible){pipRadar.rotation.y+=dt*2.5;pipRadar.userData.tip.material.color.setHex(Math.sin(t*5)>0?0x7fe3ff:0xffffff)}
 if(CR.s.friend&&Q.pip>=2&&state==='play'&&!me.car){crHonkT-=dt;if(crHonkT<=0){crHonkT=30+Math.random()*20;pipDance(false)}}
 // tours de Ronchonbots
 for(const T of CRW.towers){if(!T.g.visible)continue;if(T.wob>0){T.wob-=dt}T.bots.forEach((r,k)=>{if(T.fly>0)return;r.g.rotation.z=Math.sin(t*3+k)*.08+(T.wob>0?Math.sin(T.wob*30)*.2*T.wob:0)});T.mg.rotation.y+=dt*2;
  if(T.fly>0){T.fly+=dt;T.bots.forEach((r,k)=>{const a=k*2.1+T.i;r.g.position.set(Math.sin(a)*T.fly*5,k*1.5+T.fly*6-T.fly*T.fly*3,Math.cos(a)*T.fly*5);r.g.rotation.x+=dt*8});T.mg.position.y=4.9+T.fly*10;
   if(T.fly>1.3){T.g.visible=false;T.bots.forEach(r=>burst(r.g.getWorldPosition(new THREE.Vector3()),0xffe14d,16,5));SFX.poof&&SFX.poof()}}}
 // la casse
 const L=CRW.lair;if(!CR.s.friend&&!fight.on)L.setSlots(monCrys(CR));L.glow.material.opacity=.18+Math.sin(t*3)*.08;
 if(CR.s.film&&!CR.s.friend&&!fight.on&&state==='play'&&!cut&&monSession(CR)===2&&!crTowerNext()){const A=crArena();if(Math.hypot(me.p.x-A.x,me.p.z-A.z)<12)fightStart(CR)}
 if(film.on||fight.on)return;
 // Croquevis grignote dans sa casse (endormi), ou joue devant, une fois ami
 if(CR.s.film&&!CR.s.friend){CRM.anim(dt,t,{});crZ-=dt;const d=Math.hypot(me.p.x-L.x,me.p.z-L.z);if(crZ<=0&&d<34&&state==='play'){crZ=2.8;const sl=monSession(CR)<2;floatText(sl?'Z z z… crunch':'Crunch !',CRM.g.position.clone().add(new THREE.Vector3(0,4,0)),'#ffd27a');CRM.chew=.8;if(d<20)sl?MSFX.snore():MSFX.crunch()}}
 else if(CR.s.friend){crIdle+=dt;const a=t*.5;const h=L.front;const x=h[0]+L.fwd.x*2+Math.sin(a)*2,z=h[1]+L.fwd.z*2+Math.cos(a)*2;const pp=CRM.g.position;
  CRM.g.rotation.y+=angDiff(CRM.g.rotation.y,Math.atan2(x-pp.x,z-pp.z))*Math.min(1,dt*3);pp.set(x,H(x,z),z);CRM.anim(dt,t,{roll:2});
  if(crIdle>12&&state==='play'&&Math.hypot(me.p.x-pp.x,me.p.z-pp.z)<24){crIdle=0;CRM.chew=1.2;MSFX.crunch();floatText(pick(['Crunch crunch !','Miam, un boulon !','Burp ! Pardon !']),pp.clone().add(new THREE.Vector3(0,3.6,0)),'#ffd27a')}}
};

/* ---------- Boss du jour : Croquevis rejoint le Professeur Tourbillon et ses amis (à tour de rôle) ---------- */
CR.daily={n:'Croquevis',e:'🔩',ball:0xb7bfcc,
 hello:'Croquevis : « Crunch ! Aujourd’hui, c’est moi le boss du jour ! Tu ne m’attraperas pas ! » Attends qu’il ait le tournis, puis frappe !',
 stun:['Il s’est collé tout seul ! Vite, frappe !','Il a le tournis ! Maintenant !','Clang ! Il est coincé, vas-y !'],win:'Croquevis roule en riant : « Crunch crunch, c’était trop drôle ! »',
 hitT:'Frappe Croquevis, il a le tournis !',waitT:'Croquevis : attends qu’il ait le tournis',goT:'Va jouer avec Croquevis, le boss du jour',stepT:'Bats Croquevis, le boss du jour : frappe-le quand il a le tournis',
 G:null,make(){if(!this.G){const C=makeCroq();C.mood(true);C.g.scale.setScalar(.9);this.G=C}return this.G},
 upd(dt,t,phase){const C=this.G;if(!C)return;C.anim(dt,t,{dizzy:phase==='dizzy',roll:phase==='spin'?6:0,hop:phase==='flee'});
  if(phase==='spin')C.g.rotation.y+=dt*10;else C.g.rotation.y=Math.atan2(me.p.x-tm.p.x,me.p.z-tm.p.z);
  if(phase==='dizzy'&&Math.random()<dt*1){MSFX.clonk();floatText('Clang !',tm.p.clone().add(new THREE.Vector3(0,4.5,0)),'#ffd27a')}}};
pipRadarLook();
jeuTest({CT,CRW,CRM,CF,crRace,crPiece,get crTrial(){return crTrial()},get crHoldPip(){return crHoldPip},pipRadar,crRaceStart,openCage2});
