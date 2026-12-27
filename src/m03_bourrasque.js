/* ================= JOUR 3 : BOURRASQUE, LE DRAGON DE POUSSIÈRE (Mars) =================
   Personnage original. Gag : quand il souffle, les Ronchonbots s’envolent comme des cerfs-volants.
   Il vole les lunettes de pilote de Bip : sans elles, Bip ne voit rien dans la tempête.
   Session 1 : 🛬 guider la capsule de ravitaillement dans la tempête (parachute, rétrofusées, pieds),
               🧭 retrouver 3 balises météo à la boussole (Nord, Sud, Est, Ouest, droite, gauche),
               📡 redresser 3 antennes relais avec l’Élan et lire les messages radio.
   Session 2 : 3 portes du vent à couper, puis le combat dans son arène :
               1. trouver le nuage où brillent ses yeux  2. frapper le bout de sa queue  3. souffler sa tornade avec l’Élan.
   Récompense : le coup Tornade (sauter, puis Élan) et des lunettes de pilote. */

/* ---------- Bruitages ---------- */
Object.assign(MSFX,{
 fff:()=>{sweep('sawtooth',[90,180,120,70],[.35,.9,1.5],.16,[300,1400,900,250]);noise(1.6,.26,900);noise(1.2,.12,2600,.2)},
 roar:()=>{sweep('square',[160,95,140,70],[.25,.6,1],.1,[400,900,600,300]);noise(.9,.1,500)},
 wiii:()=>{tone(500,.6,'triangle',.12,2.6);tone(640,.5,'sine',.08,2.4,.15)},
 puff:()=>{noise(.35,.25,700);tone(180,.2,'sine',.1,.6)},
 sneeze:()=>{tone(620,.25,'triangle',.16,1.5);noise(.6,.34,1400,.25);tone(200,.3,'sawtooth',.1,.5,.3)},
 beep:()=>{tone(1320,.09,'square',.06);tone(1760,.12,'square',.06,1,.12)},
 chute:()=>{noise(.5,.2,1800);tone(300,.3,'sine',.12,1.8)},
 rocket:()=>{noise(1.4,.3,420);tone(90,1.2,'sawtooth',.08,.8)},
 thud:()=>{tone(80,.4,'sine',.35,.5);noise(.3,.25,300)}
});

/* ---------- Les lunettes de pilote (Bip, le héros, et celles que Bourrasque vole) ---------- */
function makeGoggles(r){
 const g=new THREE.Group();const lens=new THREE.MeshLambertMaterial({color:0xffb347,emissive:0x7a3a00});
 for(const s of[-1,1]){const l=mesh(new THREE.CylinderGeometry(r*.36,r*.36,r*.18,14),lens,r*.4*s,0,r*.92,g);l.rotation.x=Math.PI/2;
  mesh(new THREE.TorusGeometry(r*.37,r*.07,6,16),lam(0x5a3a1c),r*.4*s,0,r*.98,g)}
 const st=mesh(new THREE.TorusGeometry(r*1.02,r*.06,6,24),lam(0x5a3a1c),0,0,0,g);st.rotation.x=Math.PI/2;
 return g;
}
const bipGog=makeGoggles(.26);bipGog.position.y=.08;bip.add(bipGog);

/* ---------- Le monstre ---------- */
const BR=addMonster({id:'bourrasque',day:3,planet:'mars',n:'Bourrasque',e:'🐉',where:'Mars · le nid des nuages',crysC:0xffc46b,crysE:'🌪️',
 why:'Il n’était pas méchant : il s’ennuyait tout seul dans sa tempête, alors il soufflait sur tout le monde pour jouer.',
 fact:'Sur Mars, certaines tempêtes de poussière couvrent presque toute la planète pendant des semaines.',
 factMore:'En 2018, une tempête géante a caché le Soleil au rover Opportunity : ses panneaux solaires ne recevaient plus assez de lumière, et il ne s’est jamais réveillé.',
 reward:'le coup Tornade (saute, puis Élan) et des lunettes de pilote',
 story:'Bourrasque, le dragon de poussière, a soufflé une tempête sur la base et volé les lunettes de pilote de Bip ! Fais atterrir la capsule, retrouve les balises météo, lis les messages radio, puis va le voir dans son nid de nuages.',
 fightT:'Combats Bourrasque dans son arène : 3 phases (les yeux dans le nuage, la queue, la tornade)',
 wakeT:'Trop tard, il s’est réveillé ! Recommence le même truc.',
 nextT:['Bravo ! Attention, il change de truc !','Super ! Phase suivante !'],
 next:{id:'croquevis',e:'🔩',where:'Mars · près du glisseur',txt:'Une ombre ronde grignote quelque chose… Crunch, crunch ! C’est Croquevis, le mangeur de boulons ! Il aime tant le métal qu’il se colle tout seul au glisseur…'}});
BR.s.tr=Object.assign({cap:0,bea:[false,false,false],relay:[false,false,false],rdone:[false,false,false],radio:0,rset:null,gates:[false,false,false]},BR.s.tr||{});
// le coup Tornade marche partout (même sur la Lune)
const twisters=[];
function spawnTwister(){const f=new THREE.Vector3(Math.sin(me.yaw),0,Math.cos(me.yaw));const g=new THREE.Group();scene.add(g);
 const m=new THREE.MeshBasicMaterial({color:0xffd6a0,transparent:true,opacity:.55,depthWrite:false,side:THREE.DoubleSide});
 for(let k=0;k<3;k++){const c=new THREE.Mesh(new THREE.ConeGeometry(.6+k*.5,1.6,12,1,true),m);c.rotation.x=Math.PI;c.position.y=.8+k*1.2;g.add(c)}
 g.position.copy(me.p);twisters.push({g,f,t:0,hit:new Set(),tour:false});MSFX.fff();floatText('Tornade !',me.p.clone().add(new THREE.Vector3(0,2.6,0)),'#ffd6a0')}
BR.forceAny=p=>{if(hasMove('tornade')&&!me.ground&&!me.car)spawnTwister()};
BR.always=dt=>{
 for(let i=twisters.length-1;i>=0;i--){const w=twisters[i];w.t+=dt;w.g.position.addScaledVector(w.f,dt*10);w.g.position.y=H(w.g.position.x,w.g.position.z);w.g.rotation.y+=dt*14;w.g.scale.setScalar(1+w.t*.4);
  if(Math.random()<dt*14)burst(w.g.position.clone().add(new THREE.Vector3(0,.6,0)),0xd9a066,4,4);
  for(const r of robots){if(!r.alive||r.state==='poof'||w.hit.has(r))continue;if(Math.hypot(r.p.x-w.g.position.x,r.p.z-w.g.position.z)<2.4){w.hit.add(r);hitRobot(r,'force')}}
  if(!w.tour&&tour.on&&Math.hypot(tm.p.x-w.g.position.x,tm.p.z-w.g.position.z)<4){w.tour=true;tourForce(w.g.position.clone())}
  if(w.t>1.8){scene.remove(w.g);twisters.splice(i,1)}}
};

/* ---------- Récompenses : le coup Tornade et les lunettes de pilote ---------- */
if(BR.s.friend&&!SAVE.moves.includes('tornade'))SAVE.moves.push('tornade');// le coup reste acquis, même sur la Lune
MOVES.push({id:'tornade',n:'Tornade',e:'💨',how:'Deviens l’ami de Bourrasque',d:'Saute, puis touche Élan en l’air : une petite tornade part devant toi et emporte les robots !'});
COSTUMES.push({id:'pilote',slot:'face',n:'Lunettes de pilote de Bourrasque',e:'🥽'});
{const gg=makeGoggles(.3);gg.position.set(0,.06,0);hero.head.add(gg);gg.visible=false;cosParts.pilote=gg;}
jeuTest({BR,twisters});
//==== LIEU mars ==== tout ce qui suit n’est chargé que sur ce monde ; au-dessus : ce qui sert partout (fiche du Bestiaire, cadeau, annonces)
// le vent de la tempête : un souffle continu qui suit la force de la tempête
let brWindN=null;
function brWind(k){if(!AC)return;if(!brWindN){const b=AC.createBuffer(1,AC.sampleRate*2,AC.sampleRate),a=b.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1;
  const s=AC.createBufferSource();s.buffer=b;s.loop=true;const f=AC.createBiquadFilter();f.type='bandpass';f.frequency.value=520;f.Q.value=.8;const g=AC.createGain();g.gain.value=0;s.connect(f);f.connect(g);g.connect(master);s.start();brWindN={g,f}}
 brWindN.g.gain.setTargetAtTime(k*.22,AC.currentTime,.4);brWindN.f.frequency.setTargetAtTime(420+Math.sin(performance.now()/900)*160,AC.currentTime,.3)}

/* ---------- Le modèle : un long dragon de poussière (une chaîne de boules qui suit la tête) ---------- */
const BR_SIL=new THREE.MeshBasicMaterial({color:0x1a0f0a});
function makeDragon(n){
 const g=new THREE.Group();const parts=[];
 const skin=new THREE.MeshLambertMaterial({color:0xdc955a,emissive:0x3a1a08,flatShading:true});
 const dark=new THREE.MeshLambertMaterial({color:0xa65a2a,emissive:0x2a1004,flatShading:true});
 const belly=new THREE.MeshLambertMaterial({color:0xf6d6a0,emissive:0x4a2a10});
 const dustM=new THREE.MeshLambertMaterial({color:0xe8b07a,transparent:true,opacity:.22,depthWrite:false});
 const add=(geo,mat,x,y,z,par)=>{const o=mesh(geo,mat,x,y,z,par);parts.push([o,mat]);return o};
 const head=new THREE.Group();g.add(head);
 add(new THREE.SphereGeometry(1.15,16,12),skin,0,0,0,head).scale.set(1,.85,1.1);
 add(new THREE.SphereGeometry(.78,14,10),belly,0,-.28,.95,head).scale.set(1.1,.7,1);
 for(const s of[-1,1])add(new THREE.SphereGeometry(.09,8,6),dark,.26*s,-.05,1.65,head);
 const eyes=[],pupils=[],lids=[];
 for(const s of[-1,1]){const e=new THREE.Mesh(new THREE.SphereGeometry(.34,14,10),glowM(0xfff27a));e.position.set(.52*s,.38,.7);head.add(e);eyes.push(e);
  const pu=new THREE.Mesh(new THREE.SphereGeometry(.15,10,8),new THREE.MeshBasicMaterial({color:0x2a1500}));pu.position.set(0,0,.26);e.add(pu);pupils.push(pu);
  const li=add(new THREE.BoxGeometry(.55,.1,.14),dark,.52*s,.74,.78,head);li.rotation.z=.42*s;lids.push(li);
  const ho=add(new THREE.ConeGeometry(.17,.85,6),dark,.45*s,.95,-.3,head);ho.rotation.set(-.55,0,-.35*s);
  const wh=add(new THREE.CylinderGeometry(.035,.015,1.7,5),belly,.75*s,-.3,1.35,head);wh.rotation.set(.35,0,s*1.15);
  add(new THREE.SphereGeometry(.16,10,8),lam(0xff9ec4),.72*s,-.12,1.02,head)}
 const mouth=add(new THREE.TorusGeometry(.32,.07,6,14,Math.PI),dark,0,-.45,1.55,head);
 const gog=makeGoggles(.6);gog.position.set(0,.98,.05);gog.rotation.x=-.3;head.add(gog);gog.visible=false;
 const stars=new THREE.Group();stars.position.y=1.9;head.add(stars);stars.visible=false;
 for(let i=0;i<4;i++){const s=new THREE.Mesh(starGeo,starMat);s.scale.setScalar(.4);const a=i*Math.PI/2;s.position.set(Math.sin(a)*1.1,0,Math.cos(a)*1.1);stars.add(s)}
 const segs=[];
 for(let i=0;i<n;i++){const k=i/(n-1),r=1-k*.66;const s=new THREE.Group();g.add(s);
  add(new THREE.SphereGeometry(r,12,9),i%2?skin:dark,0,0,0,s).scale.set(1,.9,1.15);
  add(new THREE.SphereGeometry(r*.8,10,8),belly,0,-r*.36,0,s).scale.set(.9,.5,1.1);
  if(i%2===0)add(new THREE.ConeGeometry(r*.33,r*.9,5),dark,0,r*.92,0,s);
  const puff=new THREE.Mesh(new THREE.SphereGeometry(r*1.6,10,8),dustM);s.add(puff);
  segs.push({g:s,r,puff})}
 const tip=new THREE.Group();g.add(tip);
 const tipGlow=new THREE.Mesh(new THREE.OctahedronGeometry(.5),glowM(0xffd23d));tipGlow.scale.y=1.4;tip.add(tipGlow);
 for(let k=0;k<3;k++){const f=add(new THREE.ConeGeometry(.22,.9,4),dark,0,0,0,tip);f.rotation.set(Math.PI/2+.5,k*2.1,0);f.position.set(Math.sin(k*2.1)*.3,.2,Math.cos(k*2.1)*.3)}
 const pts=[];for(let i=0;i<n+2;i++)pts.push(new THREE.Vector3());
 const D={g,head,segs,tip,tipGlow,eyes,pupils,lids,mouth,gog,stars,pts,parts,n,sp:1.35,hp:new THREE.Vector3(),wob:0,drop:false,custom:false,tailLow:false};
 D.sil=on=>parts.forEach(([o,m])=>o.material=on?BR_SIL:m);
 D.mood=f=>{mouth.rotation.z=f?Math.PI:0;mouth.position.y=f?-.36:-.45;lids.forEach(l=>l.visible=!f)};
 D.reset=(p,dir)=>{D.hp.copy(p);for(let i=0;i<pts.length;i++)pts[i].copy(p).addScaledVector(dir,-i*D.sp)};
 const _a=new THREE.Vector3(),_b=new THREE.Vector3();
 D.tipPos=()=>tip.getWorldPosition(new THREE.Vector3());
 D.update=(dt,t,gy)=>{
  if(!D.custom){pts[0].copy(D.hp);for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i];const d=b.distanceTo(a);if(d>D.sp)b.lerp(a,(d-D.sp)/d)}
   if(D.drop&&gy)for(let i=1;i<pts.length;i++){const r=i<=n?segs[i-1].r:.4;const y0=gy(pts[i].x,pts[i].z)+r*.9;pts[i].y+=(y0-pts[i].y)*Math.min(1,dt*4)}
   if(D.tailLow&&gy)for(let i=Math.floor(n*.55);i<pts.length;i++){const k=(i-n*.55)/(pts.length-n*.55);const y0=gy(pts[i].x,pts[i].z)+.7;pts[i].y+=(y0-pts[i].y)*Math.min(1,dt*3*k+.02)}}
  g.updateWorldMatrix(true,false);
  head.position.copy(pts[0]);_a.copy(pts[0]).multiplyScalar(2).sub(pts[1]);head.lookAt(g.localToWorld(_a));
  if(D.wob>0){D.wob-=dt;head.rotation.z+=Math.sin(D.wob*30)*.3*D.wob}
  for(let i=0;i<n;i++){const s=segs[i];s.g.position.copy(pts[i+1]);s.g.position.y+=Math.sin(t*5-i*.7)*.15;_b.copy(pts[i]);s.g.lookAt(g.localToWorld(_b));s.puff.scale.setScalar(1+Math.sin(t*3+i)*.12)}
  tip.position.copy(pts[n+1]);tip.rotation.y+=dt*5;tipGlow.scale.set(1+Math.sin(t*8)*.15,1.4+Math.sin(t*8)*.2,1+Math.sin(t*8)*.15);
  pupils.forEach((p,i)=>{p.position.x=Math.sin(t*6+i*2)*.05;p.position.y=Math.cos(t*4+i)*.05});stars.rotation.y+=dt*4;
 };
 D.mood(false);
 return D;
}
const DR=makeDragon(12);scene.add(DR.g);DR.g.visible=false;
const BT=BR.s.tr;

/* ---------- La tempête (brouillard, poussière qui vole, vent) ---------- */
const brStorm={k:0,tg:0,fog0:scene.fog?{near:scene.fog.near,far:scene.fog.far,col:scene.fog.color.clone()}:null,
 skyH:window.__sky.material.uniforms.h.value.clone(),skyT:window.__sky.material.uniforms.t.value.clone(),col:new THREE.Color(0xa8714a)};
if(IS_MARS){window.__sky.material.uniforms.h.value=brStorm.skyH.clone();window.__sky.material.uniforms.t.value=brStorm.skyT.clone()}
{const n=900,p=new Float32Array(n*3);for(let i=0;i<n;i++){p[i*3]=(Math.random()-.5)*70;p[i*3+1]=Math.random()*30;p[i*3+2]=(Math.random()-.5)*70}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));
 brStorm.pts=new THREE.Points(g,new THREE.PointsMaterial({color:0xd9a066,size:.32,transparent:true,opacity:0,depthWrite:false}));brStorm.pts.frustumCulled=false;scene.add(brStorm.pts);brStorm.pts.visible=false}
function updStorm(dt){
 if(!IS_MARS||!brStorm.fog0)return;const S=brStorm;S.k+=(S.tg-S.k)*Math.min(1,dt*.8);if(Math.abs(S.k-S.tg)<.002)S.k=S.tg;const k=S.k;
 scene.fog.near=lerp(S.fog0.near,16,k);scene.fog.far=lerp(S.fog0.far,95,k);scene.fog.color.copy(S.fog0.col).lerp(S.col,k);
 const u=window.__sky.material.uniforms;u.h.value.copy(S.skyH).lerp(S.col,k*.9);u.t.value.copy(S.skyT).lerp(S.col,k*.9);
 S.pts.visible=k>.02;S.pts.material.opacity=k*.85;
 if(S.pts.visible){const a=S.pts.geometry.attributes.position.array;const c=camera.position;for(let i=0;i<a.length;i+=3){a[i]+=dt*(14+(i%7));a[i+1]-=dt*(.5+(i%5)*.3);a[i+2]+=dt*4;
   if(a[i]>35)a[i]-=70;if(a[i+2]>35)a[i+2]-=70;if(a[i+1]<0)a[i+1]+=30}S.pts.geometry.attributes.position.needsUpdate=true;S.pts.position.set(c.x,c.y-12,c.z)}
 brWind(state==='menu'?0:k);
}

/* ---------- Les Ronchonbots cerfs-volants (le gag) ---------- */
const brKiteLines=[];
function kiteLine(){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(6),3));const l=new THREE.Line(g,new THREE.LineBasicMaterial({color:0xfff2d0}));l.frustumCulled=false;scene.add(l);return l}
function setLine(l,a,b){const p=l.geometry.attributes.position.array;p[0]=a.x;p[1]=a.y;p[2]=a.z;p[3]=b.x;p[4]=b.y;p[5]=b.z;l.geometry.attributes.position.needsUpdate=true}
function kiteRobot(r,dur){if(!r.alive||r.state==='poof'||r.kite>0)return false;r.kite=dur;r.kiteT=0;if(!r.kLine)r.kLine=kiteLine();r.kLine.visible=true;MSFX.wiii();floatText('Wiiii !',r.p.clone().add(new THREE.Vector3(0,3,0)),'#fff2d0');return true}
function updKites(dt,t){
 for(const r of robots){if(!(r.kite>0))continue;
  if(!r.alive||r.state==='poof'){r.kite=0;if(r.kLine)r.kLine.visible=false;continue}
  r.kite-=dt;r.kiteT+=dt;r.spot=.2;if(r.state==='chase')r.state='patrol';
  const up=Math.min(1,r.kiteT/1.2)*Math.min(1,Math.max(0,r.kite)/1.2);const h=up*(5+Math.sin(t*1.7+r.t)*1.2);
  r.g.position.set(r.p.x+Math.sin(t*1.3+r.t)*up*1.5,r.p.y+h,r.p.z+Math.cos(t*1.1+r.t)*up);r.g.rotation.z=Math.sin(t*3+r.t)*.5*up;r.g.rotation.x=up*.4;
  setLine(r.kLine,r.g.position.clone().add(new THREE.Vector3(0,.6,0)),new THREE.Vector3(r.p.x,r.p.y+.1,r.p.z));
  if(r.kite<=0){r.kLine.visible=false;r.g.rotation.set(0,r.yaw,0);SFX.boing();floatText('Boing !',r.p.clone().add(new THREE.Vector3(0,2,0)),'#fff')}}
}
// des robots « pour du faux » (film, tornade) : un modèle qui flotte au bout d’une ficelle
function fakeKites(n,at){const out=[];for(let i=0;i<n;i++){const r=makeRobot();scene.add(r.g);const l=kiteLine();out.push({r,l,a:i/n*Math.PI*2,ph:Math.random()*6,at:at.clone(),up:0})}return out}
function clearFakeKites(list){for(const k of list){scene.remove(k.r.g);scene.remove(k.l);k.l.geometry.dispose()}list.length=0}

/* ---------- Le décor : aire d’atterrissage, balises, antennes, nid, arène, portes du vent ---------- */
const BRW={};
// (rayon de collision ≥ 2,5 : la caméra les contourne au lieu de passer dedans)
const brRock=(x,z,h,r)=>{const m=mesh(new THREE.CylinderGeometry(r*.8,r*1.1,h,7),lam(Math.random()<.5?0xa8471f:0xb9562a,{flatShading:true}),x,H(x,z)+h/2-.6,z,scene);m.rotation.y=Math.random()*3;addCol(x,z,Math.max(2.5,r*1.02));return m};
if(IS_MARS){
 BRW.cp=[-8,-34];BRW.bea=[[-52,-94],[74,14],[-8,100]];BRW.rel=[[-58,-38],[-4,40],[-68,30]];BRW.lp=[-20,-162];
 // aire d’atterrissage
 {const[x,z]=BRW.cp,y=H(x,z);const g=new THREE.Group();g.position.set(x,y,z);scene.add(g);BRW.padG=g;
  mesh(new THREE.CylinderGeometry(4,4.2,.25,28),lam(0x3b2f7a),0,.12,0,g);mesh(new THREE.TorusGeometry(3.4,.14,6,32),glowM(0xffc23d),0,.3,0,g).rotation.x=Math.PI/2;
  const hm=new THREE.Group();hm.position.y=.28;g.add(hm);for(const s of[-1,1])mesh(new THREE.BoxGeometry(.35,.06,2.2),glowM(0xffc23d),s*.75,0,0,hm);mesh(new THREE.BoxGeometry(1.5,.06,.35),glowM(0xffc23d),0,0,0,hm);
  // la capsule (invisible tant qu’elle n’est pas posée)
  const c=new THREE.Group();scene.add(c);BRW.cap=c;
  mesh(new THREE.ConeGeometry(1.1,1.9,16),lam(0xf5efe3),0,1.55,0,c);mesh(new THREE.CylinderGeometry(1.1,1.2,.5,16),lam(0xf08a3c),0,.45,0,c);
  mesh(new THREE.SphereGeometry(.28,10,8),new THREE.MeshBasicMaterial({color:0x7fe3ff}),0,1.4,.85,c);
  for(let k=0;k<3;k++){const a=k*2.1;const l=mesh(new THREE.CylinderGeometry(.06,.06,1.1,6),lam(0x3b2f7a),Math.sin(a)*1,.25,Math.cos(a)*1,c);l.rotation.set(Math.cos(a)*.5,0,-Math.sin(a)*.5)}
  const ch=new THREE.Group();ch.position.y=4.6;c.add(ch);BRW.chute=ch;
  const cm=new THREE.Mesh(new THREE.SphereGeometry(2.6,16,8,0,Math.PI*2,0,Math.PI/2),new THREE.MeshLambertMaterial({color:0xff6f61,side:THREE.DoubleSide}));ch.add(cm);
  for(let k=0;k<4;k++){const a=k*Math.PI/2+.4;const s=mesh(new THREE.CylinderGeometry(.02,.02,3,4),lam(0xffffff),Math.sin(a)*1.3,-1.3,Math.cos(a)*1.3,ch);s.rotation.set(Math.cos(a)*.45,0,-Math.sin(a)*.45)}
  BRW.flame=new THREE.Mesh(new THREE.ConeGeometry(.6,2.2,12),glowM(0xffa23d,.85));BRW.flame.rotation.x=Math.PI;BRW.flame.position.y=-.9;c.add(BRW.flame);
  c.position.set(x,y+.25,z);c.visible=false;BRW.capY=y+.25;addCol(x,z,1.3).off=true;BRW.capCol=COL[COL.length-1]}
 // trois balises météo renversées par le vent
 BRW.beaG=BRW.bea.map(([x0,z0],i)=>{const p={x:x0,z:z0};pushOut(p,2);const x=p.x,z=p.z,y=H(x,z);const g=new THREE.Group();g.position.set(x,y,z);scene.add(g);
  const pole=new THREE.Group();g.add(pole);
  for(let k=0;k<3;k++){const a=k*2.1;const l=mesh(new THREE.CylinderGeometry(.07,.07,1.6,6),lam(0x3b2f7a),Math.sin(a)*.45,.7,Math.cos(a)*.45,pole);l.rotation.set(Math.cos(a)*.3,0,-Math.sin(a)*.3)}
  mesh(new THREE.CylinderGeometry(.1,.1,2.6,8),lam(0xf5efe3),0,2.2,0,pole);
  const cups=new THREE.Group();cups.position.y=3.6;pole.add(cups);for(let k=0;k<3;k++){const a=k*2.1;mesh(new THREE.BoxGeometry(.9,.05,.05),lam(0x3b2f7a),Math.sin(a)*.45,0,Math.cos(a)*.45,cups).rotation.y=a+Math.PI/2;mesh(new THREE.SphereGeometry(.16,8,6,0,Math.PI),lam(0xf08a3c),Math.sin(a)*.9,0,Math.cos(a)*.9,cups)}
  const lamp=new THREE.Mesh(new THREE.SphereGeometry(.3,12,8),new THREE.MeshBasicMaterial({color:0x553322}));lamp.position.y=3.15;pole.add(lamp);
  const beam=new THREE.Mesh(new THREE.CylinderGeometry(.25,.25,40,8,1,true),glowM(0xffa23d,.2));beam.position.y=20;g.add(beam);beam.visible=false;
  addCol(x,z,.7);return{g,pole,cups,lamp,beam,x,z,y,i}});
 // trois antennes relais tordues par le vent
 BRW.relG=BRW.rel.map(([x0,z0],i)=>{const p={x:x0,z:z0};pushOut(p,2);const x=p.x,z=p.z,y=H(x,z);const g=new THREE.Group();g.position.set(x,y,z);scene.add(g);
  mesh(new THREE.BoxGeometry(1.4,.5,1.4),lam(0x3b2f7a),0,.25,0,g);const mast=new THREE.Group();mast.position.y=.5;g.add(mast);
  mesh(new THREE.CylinderGeometry(.12,.16,4,8),lam(0xf5efe3),0,2,0,mast);const dish=mesh(new THREE.SphereGeometry(.9,14,8,0,Math.PI*2,0,Math.PI/2.4),new THREE.MeshLambertMaterial({color:0xf5efe3,side:THREE.DoubleSide}),0,3.9,0,mast);dish.rotation.x=-1.1;
  const led=new THREE.Mesh(new THREE.SphereGeometry(.22,10,8),new THREE.MeshBasicMaterial({color:0x553322}));led.position.y=4.3;mast.add(led);
  addCol(x,z,1);return{g,mast,led,x,z,y,i}});
 // le nid de Bourrasque, son arène et la gorge du vent
 const[lx,lz]=BRW.lp;const fw=new THREE.Vector3(-lx,0,-lz).normalize();/* la gorge s’ouvre vers le vaisseau */BRW.fwd=fw;const sd=new THREE.Vector3(-fw.z,0,fw.x);
 const at=(d,s=0)=>[lx+fw.x*d+sd.x*s,lz+fw.z*d+sd.z*s];BRW.at=at;
 BRW.arena=at(22);BRW.arenaR=17;
 // on dégage les rochers du décor dans l’arène et dans la gorge (pour bien voir le dragon)
 {const inZone=(x,z)=>{const dx=x-lx,dz=z-lz;const d=dx*fw.x+dz*fw.z,l=Math.abs(dx*sd.x+dz*sd.z);return Math.hypot(x-BRW.arena[0],z-BRW.arena[1])<22||d>38&&d<82&&l<9||Math.hypot(dx,dz)<9};
  for(const c of COL)if(inZone(c.x,c.z)&&!c.id)c.off=true;
  const im=scene.children.find(o=>o.isInstancedMesh&&o.count===340);
  if(im){const m=new THREE.Matrix4(),p=new THREE.Vector3(),q=new THREE.Quaternion(),sc=new THREE.Vector3();for(let i=0;i<im.count;i++){im.getMatrixAt(i,m);m.decompose(p,q,sc);if(inZone(p.x,p.z)){sc.set(0,0,0);m.compose(p,q,sc);im.setMatrixAt(i,m)}}im.instanceMatrix.needsUpdate=true}}
 {const y=H(lx,lz);const g=new THREE.Group();g.position.set(lx,y,lz);scene.add(g);BRW.nest=g;
  const m=mesh(new THREE.SphereGeometry(7,14,8,0,Math.PI*2,0,Math.PI/2),lam(0xb05a2c,{flatShading:true}),0,-.6,0,g);m.scale.set(1,.55,1);
  for(let i=0;i<10;i++){const a=i/10*Math.PI*2;const r=mesh(new THREE.ConeGeometry(.9+(i%3)*.3,3.5+(i%4),6),lam(0x8a3a18,{flatShading:true}),Math.sin(a)*6,2.2,Math.cos(a)*6,g);r.rotation.set(Math.cos(a)*.4,0,-Math.sin(a)*.4)}
  addCol(lx,lz,6.5)}
 // le gros nuage de poussière au-dessus du nid (on le voit de loin)
 {const g=new THREE.Group();g.position.set(lx,H(lx,lz)+16,lz);scene.add(g);BRW.cloud=g;BRW.cloudP=[];
  const cm=new THREE.MeshLambertMaterial({color:0xc98a5a,transparent:true,opacity:.55,depthWrite:false});BRW.cloudM=cm;
  for(let i=0;i<14;i++){const s=new THREE.Mesh(new THREE.SphereGeometry(3+Math.random()*2.5,12,8),cm);g.add(s);BRW.cloudP.push({s,a:i/14*Math.PI*2,r:3+Math.random()*6,y:(Math.random()-.5)*4,sp:.3+Math.random()*.4})}
  g.visible=false}
 // la ceinture de rochers de l’arène (ouverte vers le nid et vers la gorge)
 {const[ax,az]=BRW.arena;const back=Math.atan2(-fw.x,-fw.z),front=Math.atan2(fw.x,fw.z);
  for(let i=0;i<46;i++){const a=i/46*Math.PI*2;if(Math.abs(angDiff(a,back))<.6||Math.abs(angDiff(a,front))<.27)continue;brRock(ax+Math.sin(a)*20.5,az+Math.cos(a)*20.5,1.8+((i*7)%3)*.5,1.7)}}
 // la gorge du vent : deux murs de rochers
 for(let d=41;d<=74;d+=3)for(const s of[-1,1]){const[x,z]=at(d,s*6);brRock(x,z,2.6+((d*3)%3)*.5,1.6)}
 // l’arche d’entrée avec ses trois trous pour les cristaux
 {const[x,z]=at(77);const y=H(x,z);const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=Math.atan2(fw.x,fw.z);scene.add(g);BRW.arch=g;
  for(const s of[-1,1]){mesh(new THREE.BoxGeometry(1.6,7,1.6),lam(0x8a3a18,{flatShading:true}),s*5,3.5,0,g);addCol(x+sd.x*s*5,z+sd.z*s*5,1.1)}
  mesh(new THREE.BoxGeometry(11.6,1.4,1.8),lam(0xa8471f,{flatShading:true}),0,7.4,0,g);
  BRW.slots=[-2.4,0,2.4].map(sx=>{const s=new THREE.Mesh(new THREE.OctahedronGeometry(.42),new THREE.MeshLambertMaterial({color:0x6a5a4a,emissive:0x111111}));s.scale.y=1.4;s.position.set(sx,7.4,1);g.add(s);return s})}
 // les trois portes du vent dans la gorge (on les ouvre de l’extérieur vers l’arène : 2, 1, 0)
 BRW.gates=[47,58,69].map((d,i)=>{const[x,z]=at(d);const y=H(x,z);const g=new THREE.Group();g.position.set(x,y,z);scene.add(g);
  const m=new THREE.MeshLambertMaterial({color:0xd9a066,transparent:true,opacity:.5,depthWrite:false,side:THREE.DoubleSide});
  const v1=mesh(new THREE.ConeGeometry(4.8,7,18,1,true),m,0,3.5,0,g);v1.rotation.x=Math.PI;const v2=mesh(new THREE.ConeGeometry(3.4,6,14,1,true),m,0,3,0,g);v2.rotation.x=Math.PI;
  const cols=[-2.6,0,2.6].map(s=>{const[cx,cz]=at(d,s);return addCol(cx,cz,1.7)});
  return{g,v1,v2,cols,x,z,y,i,d,hits:0,open:false,shrink:1}});
 BR.lair={front:BRW.arena};
}
// le chemin de session 1 : où en est-on ?
const brTrial=()=>!BR.s.film||BR.s.friend?0:!BR.s.crys[0]?1:!BR.s.crys[1]?2:!BR.s.crys[2]?3:0;

/* ---------- La boussole (épreuve 2) ---------- */
const brCmp=document.createElement('div');brCmp.id='compass';brCmp.className='hide';
brCmp.innerHTML='<div class="cw"><div class="rose" id="cRose"><b class="n">N</b><b class="e">E</b><b class="s">S</b><b class="o">O</b></div><i id="cNeedle"></i></div><span id="cTxt"></span>';$('hud').appendChild(brCmp);
const DIR8=['le Nord','le Nord-Est','l’Est','le Sud-Est','le Sud','le Sud-Ouest','l’Ouest','le Nord-Ouest'];
// sur la carte, le Nord est en haut (vers -z) et l’Est à droite (vers +x)
const brBearing=(dx,dz)=>{const a=Math.atan2(dx,-dz);return((a%(Math.PI*2))+Math.PI*2)%(Math.PI*2)};
const brDir=(dx,dz)=>DIR8[Math.round(brBearing(dx,dz)/(Math.PI/4))%8];
function brRel(dx,dz){const f=new THREE.Vector3(Math.sin(me.yaw),0,Math.cos(me.yaw));const a=angDiff(Math.atan2(f.x,f.z),Math.atan2(dx,dz));
 return Math.abs(a)<.6?'devant toi':Math.abs(a)>2.4?'derrière toi':a>0?'à ta gauche':'à ta droite'}
function brNextBeacon(){let b=null,bd=1e9;for(const o of BRW.beaG||[]){if(BT.bea[o.i])continue;const d=Math.hypot(o.x-me.p.x,o.z-me.p.z);if(d<bd){bd=d;b=o}}return b}
let brCmpSayT=0,brCmpLast='';
function updCompass(dt){
 const on=brTrial()===2&&state!=='menu'&&!film.on;brCmp.classList.toggle('hide',!on);if(!on)return;
 const b=brNextBeacon();if(!b)return;const dx=b.x-me.p.x,dz=b.z-me.p.z,d=Math.hypot(dx,dz);
 // l’écran regarde vers l’avant de la caméra
 const fx=-Math.sin(camYaw),fz=-Math.cos(camYaw),rx=-fz,rz=fx;const scr=(vx,vz)=>Math.atan2(vx*rx+vz*rz,vx*fx+vz*fz);
 $('cRose').style.transform=`rotate(${scr(0,-1)}rad)`;$('cNeedle').style.transform=`rotate(${scr(dx,dz)}rad)`;
 const dir=brDir(dx,dz);$('cTxt').textContent=`${dir.replace(/^l[ea’] ?/,'').replace(/^’/,'')} · ${Math.round(d)} m`;
 brCmpSayT-=dt;if(state==='play'&&!cut&&(brCmpSayT<=0||dir!==brCmpLast&&brCmpSayT<6)&&d>8){brCmpSayT=AGE()<=6?14:20;brCmpLast=dir;
  say(`Bip : « Sans mes lunettes, je ne vois rien ! La balise ${BT.bea.filter(Boolean).length+1} est vers ${dir}${AGE()<=7?', '+brRel(dx,dz):''}. Regarde la boussole ! »`)}
}

/* ---------- Épreuve 1 : la capsule dans la tempête (garder la capsule au-dessus de l’aire, puis répondre) ---------- */
const CAP_T=[['🪂 Réponds pour ouvrir le parachute !','La capsule tombe dans la tempête ! Garde-la au-dessus de l’aire d’atterrissage avec les flèches.'],
 ['🔥 Réponds pour allumer les rétrofusées !','Le parachute est ouvert ! Mais le vent souffle encore. Garde la capsule au-dessus de l’aire.'],
 ['🦿 Réponds pour sortir les pieds de la capsule !','Les rétrofusées sont allumées ! Dernier palier : garde-la bien au milieu.']];
const brLand={on:false,x:.5,g:0,w:0,wt:0,dir:0};
function openLanding(){
 const step=Math.min(2,BT.cap);let closed=false,qOn=false,last=performance.now();const L=brLand;L.on=true;L.x=step?.5:.25;L.g=0;L.w=0;L.wt=0;L.dir=0;
 const zone=AGE()<=6?.17:.13,need=AGE()<=6?2.4:3,wind=AGE()<=6?.16:AGE()<=8?.22:.28;
 const md=openModal(`<div class="card land"><div class="ctop"><span class="tag">🛬 La capsule · palier ${step+1}/3</span><div style="display:flex;gap:8px"><button class="say" id="lSay">🔊</button><button class="x" id="lX">✕</button></div></div>
  <p class="instr" id="lI">${CAP_T[step][1]}</p>
  <div class="lsky" id="lSky"><div class="lwind" id="lW">💨</div><div class="lcap s${step}" id="lC"><i class="chute"></i><b></b><u class="fire"></u></div><div class="lpad"></div><div class="lzone" style="width:${zone*200}%"></div></div>
  <div class="lbar"><u id="lB"></u></div>
  <div class="btns"><button class="btn lb" id="lL" aria-label="Gauche">◀</button><button class="btn lb" id="lR" aria-label="Droite">▶</button></div></div>`,'land');
 const $l=s=>md.querySelector(s);speak(CAP_T[step][1]);$l('#lSay').onclick=()=>speak(CAP_T[step][1]);
 const close=()=>{if(closed)return;closed=true;L.on=false;removeEventListener('keydown',kd);removeEventListener('keyup',ku);closeModal()};
 $l('#lX').onclick=()=>{SFX.tap();close()};
 const hold=(id,d)=>{const b=$l(id);b.addEventListener('pointerdown',e=>{e.preventDefault();L.dir=d});for(const ev of['pointerup','pointerleave','pointercancel'])b.addEventListener(ev,()=>{if(L.dir===d)L.dir=0})};hold('#lL',-1);hold('#lR',1);
 const kd=e=>{if(e.code==='ArrowLeft'||e.code==='KeyA'||e.code==='KeyQ'){L.dir=-1;e.preventDefault()}if(e.code==='ArrowRight'||e.code==='KeyD'){L.dir=1;e.preventDefault()}};
 const ku=e=>{if((e.code==='ArrowLeft'||e.code==='KeyA'||e.code==='KeyQ')&&L.dir<0)L.dir=0;if((e.code==='ArrowRight'||e.code==='KeyD')&&L.dir>0)L.dir=0};
 addEventListener('keydown',kd);addEventListener('keyup',ku);
 const ask=()=>{qOn=true;close();
  askQ({kind:step===1?'sp':'m',easy:false,title:CAP_T[step][0],done:first=>{SAVE.stars+=first?3:1;BT.cap=step+1;save();updHUD();
   if(step===0)MSFX.chute();else if(step===1)MSFX.rocket();else MSFX.thud();
   if(BT.cap>=3)landingFilm();else{openLanding()}}})};
 const loop=now=>{if(closed||!md.isConnected||$('modal').dataset.k!=='land'){if(!closed){closed=true;L.on=false;removeEventListener('keydown',kd);removeEventListener('keyup',ku)}return}
  const dt=Math.min(.05,(now-last)/1000);last=now;
  if(!qOn){L.wt-=dt;if(L.wt<=0){L.wt=1.6+Math.random()*1.2;L.w=(Math.random()<.5?-1:1)*wind*(.6+Math.random()*.6);if(L.x<.2)L.w=Math.abs(L.w);if(L.x>.8)L.w=-Math.abs(L.w)}
   L.x=clamp(L.x+(L.w+L.dir*.42)*dt,.04,.96);const over=Math.abs(L.x-.5)<zone;L.g=clamp(L.g+(over?dt/need:-dt*.08),0,1);
   $l('#lC').style.left=(L.x*100)+'%';$l('#lC').classList.toggle('ok',over);$l('#lB').style.width=(L.g*100)+'%';$l('#lW').textContent=L.w<0?'⬅️💨':'💨➡️';$l('#lW').style.left=L.w<0?'8%':'auto';$l('#lW').style.right=L.w<0?'auto':'8%';
   if(L.g>=1){SFX.ok();$l('#lI').textContent='Bravo ! Pile au-dessus !';setTimeout(ask,500);qOn=true}}
  requestAnimationFrame(loop)};requestAnimationFrame(loop);
}
// le petit film de l’atterrissage, avec parachute puis flammes
function landingFilm(){
 const[x,z]=BRW.cp,y=BRW.capY;const c=BRW.cap;const v=(a,b,cc)=>new THREE.Vector3(a,b,cc);c.visible=true;BRW.chute.visible=true;BRW.flame.visible=false;c.position.set(x+6,y+45,z-4);
 playFilm([
  {d:3.4,on(){MSFX.chute();say('Le parachute freine la capsule…')},upd(k){c.position.set(x+6*(1-k),y+45-k*27,z-4*(1-k));c.rotation.z=Math.sin(k*12)*.12;BRW.chute.scale.setScalar(.4+Math.min(1,k*3)*.6)},
   cam:()=>[v(x+14,y+6,z+12),c.position.clone()]},
  {d:3.4,on(){BRW.chute.visible=false;BRW.flame.visible=true;MSFX.rocket();say('… puis les rétrofusées s’allument pour se poser tout doucement !')},
   upd(k,dt){c.position.set(x,y+18*(1-k)*(1-k)+.0,z);c.rotation.z=0;BRW.flame.scale.set(1,.8+Math.random()*.5,1);if(Math.random()<dt*14)burst(c.position.clone(),0xffa23d,6,3);if(k>.75&&Math.random()<dt*20)burst(v(x,y+.3,z),0xd9773f,10,6)},
   cam:k=>[v(x+10,y+2.5,z+9),v(x,y+2+6*(1-k),z)]},
  {d:2.6,on(){BRW.flame.visible=false;c.position.set(x,y,z);MSFX.thud();film.shake=.5;burst(v(x,y+.4,z),0xd9773f,40,7);bigText('Atterrissage réussi !');SFX.win();
    say('Atterrissage réussi ! Pour se poser sur Mars, les vrais robots utilisent aussi un parachute, puis des rétrofusées.')},
   cam:k=>[v(x+7-k*2,y+3,z+7),v(x,y+1.2,z)]}
 ],()=>{BRW.chute.visible=false;BRW.flame.visible=false;c.position.set(x,y,z);BRW.capCol.off=false;
  monGiveCrystal(BR,0,v(x,y+3,z),'Épreuve 2 : retrouve les 3 balises météo renversées par le vent. Sans ses lunettes, Bip ne voit rien : regarde la boussole !');setObjective()});
}

/* ---------- Épreuve 2 : les balises météo ---------- */
function fixBeacon(b){
 askQ({kind:b.i===1?'sp':'m',easy:false,title:'🧭 Réponds pour rallumer la balise météo !',done:first=>{SAVE.stars+=first?3:1;BT.bea[b.i]=true;save();updHUD();
  MSFX.beep();burst(new THREE.Vector3(b.x,b.y+3.4,b.z),0xffa23d,40,6);const n=BT.bea.filter(Boolean).length;brStorm.tg=[.75,.55,.4,0][n];
  if(n>=3)monGiveCrystal(BR,1,new THREE.Vector3(b.x,b.y+3,b.z),'Les 3 balises marchent, la tempête se calme ! Épreuve 3 : redresse les 3 antennes relais avec ton Élan et lis les messages radio.');
  else{const nb=brNextBeacon();const dir=nb?brDir(nb.x-me.p.x,nb.z-me.p.z):'';toast(`🧭 Balises : ${n}/3`);say(`La balise s’allume ! Encore ${3-n}. La prochaine est vers ${dir}.`);brCmpSayT=16;brCmpLast=dir;setObjective()}}});
}

/* ---------- Épreuve 3 : les antennes relais et les messages radio (lire, puis écrire le nombre) ---------- */
const RADIO_MSG={
 a:[{m:'Ici la station météo. Le vent a fait tomber 3 antennes.',q:'Combien d’antennes sont tombées ?',a:3,f:'Le vent a fait tomber 3 antennes.'},
  {m:'Bourrasque a 2 yeux jaunes et 4 petites cornes.',q:'Combien de cornes a Bourrasque ?',a:4,f:'Bourrasque a 4 petites cornes.'},
  {m:'Le dragon a fait 5 tours autour de la base.',q:'Combien de tours a fait le dragon ?',a:5,f:'Le dragon a fait 5 tours.'},
  {m:'Il y a 6 nuages de poussière au-dessus du nid.',q:'Combien de nuages y a-t-il ?',a:6,f:'Il y a 6 nuages de poussière.'},
  {m:'Bip a 1 paire de lunettes dans son sac, et 1 dans sa poche.',q:'Combien de paires en tout ?',a:2,f:'1 et 1, ça fait 2 paires.'}],
 b:[{m:'Station météo : la tempête a commencé il y a 8 jours. Elle va encore durer 5 jours.',q:'Combien de jours durera-t-elle en tout ?',a:13,f:'8 jours et 5 jours, ça fait 13 jours.'},
  {m:'La base a 12 lampes. Le vent en a éteint 4.',q:'Combien de lampes sont encore allumées ?',a:8,f:'12 moins 4, ça fait 8 lampes.'},
  {m:'Bourrasque vole à 30 mètres de haut. Puis il monte encore de 20 mètres.',q:'À combien de mètres vole-t-il maintenant ?',a:50,f:'30 plus 20, ça fait 50 mètres.'},
  {m:'Le dragon a 3 nuages. Dans chaque nuage, il cache 2 cailloux.',q:'Combien de cailloux en tout ?',a:6,f:'3 fois 2, ça fait 6 cailloux.'},
  {m:'Il y avait 15 Ronchonbots. 7 se sont envolés comme des cerfs-volants.',q:'Combien sont restés au sol ?',a:8,f:'15 moins 7, ça fait 8 Ronchonbots.'}],
 c:[{m:'Le rover Opportunity roulait sur Mars avec 6 roues. En 2018, une tempête géante a caché le Soleil : ses panneaux solaires n’avaient plus assez de lumière.',q:'Si 4 rovers comme lui roulaient ensemble, combien de roues en tout ?',a:24,f:'4 fois 6, ça fait 24 roues.'},
  {m:'Message de la base : le vent souffle à 60 km/h ce matin. Cet après-midi, il soufflera 25 km/h plus vite.',q:'À combien de km/h soufflera-t-il cet après-midi ?',a:85,f:'60 plus 25, ça fait 85 km/h.'},
  {m:'Bourrasque mesure 40 mètres de long. Sa queue fait la moitié de sa longueur.',q:'Combien de mètres mesure sa queue ?',a:20,f:'La moitié de 40, c’est 20 mètres.'},
  {m:'Une tempête a commencé le 3 du mois. Elle s’est arrêtée le 24.',q:'Combien de jours sont passés entre le 3 et le 24 ?',a:21,f:'24 moins 3, ça fait 21 jours.'},
  {m:'Un capteur compte les grains de sable : 120 le matin, puis 3 fois plus le soir.',q:'Combien de grains le soir ?',a:360,f:'3 fois 120, ça fait 360 grains.'}]};
const radioLv=()=>AGE()<=6?'a':AGE()<=8?'b':'c';
function radioItem(){if(!BT.rset||BT.rset.length<3){BT.rset=shuffle([0,1,2,3,4]).slice(0,3);save()}return RADIO_MSG[radioLv()][BT.rset[Math.min(2,BT.radio)]]}
let brRadioPend=null,brRadioT=0;
function straightenRelay(o){
 BT.relay[o.i]=true;save();MSFX.beep();SFX.unlock();burst(new THREE.Vector3(o.x,o.y+4,o.z),0x7fe3ff,40,6);floatText('Bzzz !',new THREE.Vector3(o.x,o.y+5.5,o.z),'#7fe3ff');
 say('L’antenne est droite ! Un message arrive…');brRadioPend=o;brRadioT=1;
}
function openRadioMsg(o){
 const it=radioItem();const auto=AGE()<=6;const wait=auto?Math.min(5200,1500+it.m.length*60):Math.min(6000,1800+it.m.length*35);
 const md=openModal(`<div class="card radio2"><div class="ctop"><span class="tag">📻 Message radio ${BT.radio+1}/3</span><button class="say" id="rSay" aria-label="Écouter">🔊</button></div>
  <h2>Lis le message de la station météo</h2><div class="rmsg">« ${esc(it.m)} »</div><p class="instr">${auto?'Écoute bien…':'Lis-le bien. Tu peux toucher 🔊 pour l’écouter.'}</p>
  <div class="btns"><button class="btn main" id="rOk" disabled>J’ai lu ! ✓</button></div></div>`,'radio2');
 if(auto)speak(it.m);else speak('Lis le message radio.');md.querySelector('#rSay').onclick=()=>speak(it.m);
 setTimeout(()=>{const b=md.querySelector('#rOk');if(b)b.disabled=false},wait);
 md.querySelector('#rOk').onclick=()=>{SFX.tap();closeModal();
  askQ({kind:'m',M:{txt:it.q,say:it.q,ans:it.a,cid:'ext'},easy:false,title:'📻 Réponds à la station météo',intro:'« '+esc(it.m)+' »',done:first=>{SAVE.stars+=first?3:1;if(!BT.rdone[o.i]){BT.rdone[o.i]=true;BT.radio++}save();updHUD();
   o.led.material.color.setHex(0x52f06b);setTimeout(()=>say(it.f),200);
   if(BT.radio>=3)setTimeout(()=>monGiveCrystal(BR,2,new THREE.Vector3(o.x,o.y+4,o.z),''),2600);
   else setTimeout(()=>{toast(`📡 Messages : ${BT.radio}/3`);say(`Message reçu ! Encore ${3-BT.radio} antenne${3-BT.radio>1?'s':''} à redresser. Suis le rayon.`);setObjective()},2600)}})};
}

/* ---------- Le film d’annonce (~22 s) ---------- */
let brFilmKites=[];
function bourrasqueIntro(){
 const[bx,bz]=P.base,by=H(bx,bz);const v=(x,y,z)=>new THREE.Vector3(x,y,z);const B=v(bx,by,bz);const LP=v(BRW.lp[0],H(...BRW.lp),BRW.lp[1]);
 const far=v(bx+40,by+18,bz-36);let ang=0;const kitesAt=v(bx+10,by,bz+12);
 DR.g.visible=true;DR.sil(true);DR.mood(false);DR.gog.visible=false;DR.drop=false;DR.custom=false;DR.tailLow=false;DR.reset(far,v(1,0,0));bipGog.visible=true;
 brStorm.tg=.7;
 playFilm([
  {d:4.4,on(){say('Bip : « Oh oh… Une tempête de poussière arrive ! Et dedans… deux yeux qui brillent ! »');MSFX.fff()},
   upd(k,dt){ang+=dt*.9;DR.hp.set(bx+30+Math.sin(ang)*14,by+14+Math.sin(ang*2)*3,bz-30+Math.cos(ang)*14);DR.update(dt,performance.now()/1000)},
   cam:()=>[v(bx+12,by+3.5,bz+16),v(bx+28,by+12,bz-28)]},
  {d:5,on(){DR.sil(false);SFX.unlock();bigText('Bourrasque !');MSFX.roar();say('C’est Bourrasque, le dragon de poussière ! Il fait le tour de la base en soufflant.')},
   upd(k,dt){const a=k*Math.PI*1.6+.6;DR.hp.set(bx+Math.sin(a)*13,by+6+Math.sin(k*9)*1.2,bz+Math.cos(a)*13);DR.update(dt,performance.now()/1000);if(Math.random()<dt*10)burst(DR.pts[6].clone(),0xd9a066,6,3)},
   cam:k=>[v(bx+16,by+5,bz+16),DR.hp.clone()]},
  {d:5.2,on(){brFilmKites=fakeKites(4,kitesAt);brFilmKites.forEach(q=>{q.r.g.position.set(q.at.x+Math.sin(q.a)*4,H(q.at.x+Math.sin(q.a)*4,q.at.z+Math.cos(q.a)*4),q.at.z+Math.cos(q.a)*4)});
    DR.reset(v(kitesAt.x-14,by+5,kitesAt.z-6),v(-1,0,0));setTimeout(()=>{MSFX.fff();film.shake=.6;floatText('FFFROUUU !',DR.hp.clone().add(v(0,2.5,0)),'#ffd6a0')},400);
    setTimeout(()=>{MSFX.wiii();say('Il souffle si fort que les Ronchonbots s’envolent… comme des cerfs-volants ! Ha ha !')},1300)},
   upd(k,dt){const t=performance.now()/1000;DR.hp.lerp(v(kitesAt.x-9,by+4.5,kitesAt.z-4),Math.min(1,dt*2));DR.update(dt,t);
    if(k>.12)for(const q of brFilmKites){q.up=Math.min(1,q.up+dt*.8);const gx=q.at.x+Math.sin(q.a)*4,gz=q.at.z+Math.cos(q.a)*4,gy=H(gx,gz);
     q.r.g.position.set(gx+Math.sin(t*1.5+q.ph)*q.up*2+q.up*3,gy+q.up*(6+Math.sin(t*2+q.ph)*1.5),gz+Math.cos(t*1.3+q.ph)*q.up);q.r.g.rotation.z=Math.sin(t*3+q.ph)*.6*q.up;setLine(q.l,q.r.g.position.clone().add(v(0,.6,0)),v(gx,gy+.1,gz))}
    if(k>.1&&Math.random()<dt*18)burst(DR.head.position.clone().add(v(2,0,1)),0xd9a066,8,6)},
   cam:k=>[v(kitesAt.x+9,by+3.5+k*2,kitesAt.z+11),v(kitesAt.x+1,by+3+k*3,kitesAt.z)]},
  {d:4.6,on(){bipGog.visible=true;say('Hé ! Il vole les lunettes de pilote de Bip !');MSFX.roar()},
   upd(k,dt){const t=performance.now()/1000;const bp=v(bx+10,by+2.4,bz+14);bip.position.copy(bp);
    if(k<.45)DR.hp.lerp(bp.clone().add(v(0,.6,0)),Math.min(1,dt*3.2));else{if(bipGog.visible){bipGog.visible=false;DR.gog.visible=true;floatText('Hé ! Mes lunettes !',bp.clone().add(v(0,1.2,0)),'#7fe3ff');SFX.no()}
     DR.hp.lerp(LP.clone().add(v(0,18,0)),Math.min(1,dt*.7))}
    DR.update(dt,t);for(const q of brFilmKites){q.r.g.position.y+=dt*2;setLine(q.l,q.r.g.position.clone().add(v(0,.6,0)),v(q.at.x,q.at.y,q.at.z))}},
   cam:k=>[v(bx+18,by+4,bz+23),k<.5?v(bx+10,by+2.4,bz+14):DR.hp.clone()]},
  {d:3.6,on(){BRW.cloud.visible=true;say('Il file dans son nid de nuages ! Bip ne voit plus rien sans ses lunettes. Épreuve 1 : aide la capsule de ravitaillement à se poser. Suis le rayon !')},
   upd(k,dt){DR.hp.lerp(LP.clone().add(v(0,16,0)),Math.min(1,dt*1.5));DR.update(dt,performance.now()/1000);if(k>.7)DR.g.visible=false},
   cam:()=>[v(bx+30,by+30,bz-20),v(BRW.lp[0],H(...BRW.lp)+12,BRW.lp[1])]}
 ],()=>{clearFakeKites(brFilmKites);DR.sil(false);DR.g.visible=false;bipGog.visible=false;brStorm.tg=0;
  BR.s.film=true;save();BR.start();setObjective();setTimeout(()=>{if(state==='play'&&!cut)say('Épreuve 1 : va sur l’aire d’atterrissage, près de la base, et aide la capsule de ravitaillement à se poser. Suis le rayon !')},300)});
}
BR.ready=()=>IS_MARS&&SV.panels&&WS.intro&&monAfter(GL)&&!tour.on;
BR.intro=()=>bourrasqueIntro();

/* ---------- Placement selon l’avancée ---------- */
BR.start=()=>{
 if(!IS_MARS)return;const fr=BR.s.friend;
 bipGog.visible=!BR.s.film||fr;
 BRW.cap.visible=BR.s.crys[0]||fr;BRW.chute.visible=false;BRW.flame.visible=false;BRW.cap.position.set(BRW.cp[0],BRW.capY,BRW.cp[1]);BRW.capCol.off=!BRW.cap.visible;
 for(const b of BRW.beaG){const ok=BT.bea[b.i]||BR.s.crys[1]||fr||!BR.s.film;b.pole.rotation.z=ok?0:1.25;b.lamp.material.color.setHex(ok&&BR.s.film?0xffa23d:0x553322);b.beam.visible=false}
 for(const o of BRW.relG){const ok=BT.relay[o.i]||BR.s.crys[2]||fr||!BR.s.film;o.mast.rotation.z=ok?0:.95;o.led.material.color.setHex(ok&&BR.s.film&&(BT.rdone[o.i]||BR.s.crys[2]||fr)?0x52f06b:0x553322)}
 for(const G of BRW.gates){G.open=fr||BT.gates[G.i];G.g.visible=!G.open;G.cols.forEach(c=>c.off=G.open);G.hits=0;G.g.scale.setScalar(1)}
 BRW.cloud.visible=BR.s.film;BRW.cloudM.color.setHex(fr?0xfff4e6:0xc98a5a);BRW.cloudM.opacity=fr?.35:.55;
 BRW.slots.forEach((s,i)=>{const on=i<monCrys(BR)||fr;s.material.color.setHex(on?0xffc46b:0x6a5a4a);s.material.emissive.setHex(on?0xa0581a:0x111111)});
 brStorm.tg=brTrial()===2?[.75,.55,.4,0][BT.bea.filter(Boolean).length]:0;brStorm.k=brStorm.tg;
 if(fr){DR.g.visible=true;DR.sil(false);DR.mood(true);DR.gog.visible=false;DR.stars.visible=false;DR.drop=false;DR.custom=false;DR.tailLow=false;const A=brArena();DR.reset(A.clone().add(new THREE.Vector3(0,12,0)),new THREE.Vector3(1,0,0))}
 else DR.g.visible=false;
 if(fr)unlockMove('tornade',true);
};
BR.busy=()=>brLand.on;

/* ---------- Session 1 : cibles, carnet, mini-carte ---------- */
BR.trials=()=>[
 {d:BR.s.crys[0],e:'🛬',t:'Guide la capsule de ravitaillement dans la tempête',p:`${Math.min(3,BT.cap)}/3`},
 {d:BR.s.crys[1],e:'🧭',t:'Retrouve les 3 balises météo avec la boussole',p:`${BT.bea.filter(Boolean).length}/3`},
 {d:BR.s.crys[2],e:'📡',t:'Redresse les antennes relais et lis les messages radio',p:`${Math.min(3,BT.radio)}/3`}];
BR.target=()=>{
 const tr=brTrial();
 if(tr===1)return[BRW.cp[0],BRW.cp[1],`Épreuve 1 : va sur l’aire d’atterrissage pour guider la capsule (${Math.min(3,BT.cap)}/3)`];
 if(tr===2){const b=brNextBeacon();if(b)return[b.x,b.z,`Épreuve 2 : la balise ${BT.bea.filter(Boolean).length+1} est vers ${brDir(b.x-me.p.x,b.z-me.p.z)} : regarde la boussole`]}
 if(tr===3){let o=null,od=1e9;for(const r of BRW.relG){if(BT.rdone[r.i])continue;const d=Math.hypot(r.x-me.p.x,r.z-me.p.z);if(d<od){od=d;o=r}}
  if(o)return[o.x,o.z,BT.relay[o.i]?`Épreuve 3 : touche l’antenne pour lire le message radio (${BT.radio}/3)`:`Épreuve 3 : redresse l’antenne relais avec ton Élan (${BT.radio}/3 messages)`]}
 return null;
};
const brArena=()=>new THREE.Vector3(BRW.arena[0],H(...BRW.arena),BRW.arena[1]);
const brGateNext=()=>BRW.gates.slice().reverse().find(G=>!G.open)||null;
BR.target2=()=>{const G=brGateNext();if(G){const[x,z]=BRW.at(G.d+4);return[x,z,`Session 2 : coupe la porte du vent avec ton épée, puis réponds (${3-BRW.gates.filter(g=>!g.open).length}/3)`]}
 return[BRW.arena[0],BRW.arena[1],'Entre dans l’arène de Bourrasque !']};
BR.map=(c,tx,tz)=>{
 if(!BR.s.film)return;c.font='20px sans-serif';const tr=brTrial();
 if(tr===1)c.fillText('🛬',tx(BRW.cp[0]),tz(BRW.cp[1]));
 if(tr===3)for(const o of BRW.relG)if(!BT.rdone[o.i])c.fillText('📡',tx(o.x),tz(o.z));
 c.fillText(BR.s.friend?'🐉':monSession(BR)===2?'🐉':'💤',tx(BRW.lp[0]),tz(BRW.lp[1]));
};
BR.strike=R=>{
 if(!IS_MARS||monSession(BR)!==2||fight.on||me.monHit)return false;
 for(const G of BRW.gates){if(G.open||G.asking)continue;if(Math.hypot(G.x-me.p.x,G.z-me.p.z)>R+4)continue;
  me.monHit=true;G.hits++;MSFX.puff();burst(new THREE.Vector3(G.x,G.y+2.5,G.z),0xd9a066,30,6);floatText(['Fffft !','Zouuu !','Pfiou !'][G.hits%3],new THREE.Vector3(G.x,G.y+5,G.z),'#ffd6a0');camShake=.2;
  if(G.hits>=3){G.asking=true;say('La porte du vent ralentit ! Réponds pour l’arrêter.');
   setTimeout(()=>askQ({kind:G.i===1?'sp':'m',easy:false,title:'🌪️ Réponds pour arrêter la porte du vent !',done:first=>{G.asking=false;SAVE.stars+=first?3:1;updHUD();G.open=true;BT.gates[G.i]=true;save();
    G.cols.forEach(c=>c.off=true);MSFX.fff();for(let k=0;k<3;k++)setTimeout(()=>burst(new THREE.Vector3(G.x,G.y+1+k*2,G.z),0xffd6a0,30,7),k*150);
    const n=BRW.gates.filter(g=>g.open).length;if(n<3)say(`La porte s’envole en confettis de poussière ! Encore ${3-n}.`);else say('Toutes les portes sont ouvertes ! Entre dans l’arène de Bourrasque… Attention, il t’attend !');setObjective()}}),900)}
  else say(G.hits===1?'Le vent tourne moins vite ! Encore deux coups d’épée.':'Encore un coup !');
  return true}
 return false;
};
BR.force=p=>{
 if(!IS_MARS)return;
 if(brTrial()===3)for(const o of BRW.relG){if(BT.relay[o.i])continue;if(Math.hypot(o.x-p.x,o.z-p.z)<7){straightenRelay(o);return}}
};

/* ---------- Interactions ---------- */
if(IS_MARS){
 ITEMS.push({pos:()=>new THREE.Vector3(BRW.cp[0],0,BRW.cp[1]),r:5,icon:'🛬',label:'Capsule',cond:()=>!me.car&&brTrial()===1&&monCur()===BR,act:()=>openLanding()});
 for(const b of BRW.beaG)ITEMS.push({pos:()=>new THREE.Vector3(b.x,0,b.z),r:3.8,icon:'🧭',label:'Balise',cond:()=>!me.car&&brTrial()===2&&!BT.bea[b.i]&&monCur()===BR,act:()=>fixBeacon(b)});
 for(const o of BRW.relG)ITEMS.push({pos:()=>new THREE.Vector3(o.x,0,o.z),r:4,icon:'📡',label:'Antenne',cond:()=>!me.car&&brTrial()===3&&!BT.rdone[o.i]&&monCur()===BR,act:()=>{if(BT.relay[o.i]){brRadioPend=null;openRadioMsg(o)}else say('Le vent l’a tordue ! Souffle dessus avec ton Élan pour la redresser.')}});
 for(const G of BRW.gates)ITEMS.push({pos:()=>{const[x,z]=BRW.at(G.d+3.5);return new THREE.Vector3(x,0,z)},r:4.5,icon:'🌪️',label:'Porte du vent',cond:()=>!me.car&&!G.open&&BR.s.film&&!BR.s.friend,act:()=>{
  const se=monSession(BR);if(se===2){say('Coupe la porte du vent : frappe-la trois fois avec ton épée !');return}
  if(se===1.5){say(`Chut… Bourrasque fait la sieste dans son nuage. Les portes s’ouvriront dans ${monWaitMin(BR)} minute${monWaitMin(BR)>1?'s':''}, ou à ta prochaine visite.`);MSFX.snore();return}
  say(`Le vent est bien trop fort ! Il faut les trois cristaux de l’arche. Il en manque ${3-monCrys(BR)} : finis les épreuves !`)}});
 ITEMS.push({pos:()=>{const[x,z]=BRW.at(80);return new THREE.Vector3(x,0,z)},r:5,icon:'🐉',label:'Bourrasque',cond:()=>!me.car&&BR.s.friend&&!fight.on&&!tour.on,act:()=>{
  MSFX.roar();DR.wob=.8;
  if(Math.random()<.35){setTimeout(()=>{MSFX.sneeze();for(let k=0;k<3;k++)burst(DR.head.position.clone(),0xd9a066,20,6)},400);say('Bourrasque : « Fff… fff… ATCHOUM ! Oups, encore une petite tempête ! »')}
  else say(pick(['Bourrasque : « Fffrouuu ! Tu savais ? Sur Mars, certaines tempêtes couvrent presque toute la planète pendant des semaines ! »','Bourrasque : « Maintenant, je souffle juste un petit peu… pour faire voler les cerfs-volants ! »','Bourrasque : « Saute, puis utilise ton Élan : c’est ma Tornade ! »','Bourrasque : « Je ne suis plus tout seul dans ma tempête : j’ai des amis ! »']))}});
}

/* ---------- Session 2 : le combat en 3 phases ---------- */
const BF={clouds:[],who:0,eyeT:0,eyeOn:false,blinks:0,ang:0,stunP:new THREE.Vector3(),balls:[],shot:0,torn:new THREE.Vector3(),blow:0,kites:[],introT:0};
const brEyes=new THREE.Group();for(const s of[-1,1]){const e=new THREE.Mesh(new THREE.SphereGeometry(.38,12,8),glowM(0xfff27a));e.position.x=s*.6;brEyes.add(e)}scene.add(brEyes);brEyes.visible=false;
const brCloudM=new THREE.MeshLambertMaterial({color:0xe3ab7a,emissive:0x3a1a08,transparent:true,opacity:.62,depthWrite:false});
function brClearClouds(){for(const c of BF.clouds)scene.remove(c.g);BF.clouds=[];brEyes.visible=false}
function brBuildClouds(){brClearClouds();for(let i=0;i<3;i++){const g=new THREE.Group();scene.add(g);for(let k=0;k<6;k++){const s=new THREE.Mesh(new THREE.SphereGeometry(1.3+Math.random()*.7,12,8),brCloudM);s.position.set((Math.random()-.5)*2.6,(Math.random()-.2)*1.6,(Math.random()-.5)*2.6);g.add(s)}
  BF.clouds.push({g,a:i/3*Math.PI*2+Math.random()*.5,r:7+Math.random()*2.5,bounce:0})}BF.who=Math.floor(Math.random()*3);BF.eyeT=1;BF.eyeOn=false;BF.blinks=0}
function brClearBalls(){for(const b of BF.balls)scene.remove(b.m);BF.balls=[]}
function brShot(){const m=new THREE.Mesh(new THREE.SphereGeometry(.6,12,8),new THREE.MeshLambertMaterial({color:0xd9a066,emissive:0x40220a}));m.position.copy(DR.hp);scene.add(m);
 const v=me.p.clone().add(new THREE.Vector3(0,1,0)).sub(m.position);v.y=0;v.setLength(AGE()<=6?3.6:4.8);BF.balls.push({m,v,life:6});MSFX.puff();floatText('Pfff !',DR.hp.clone().add(new THREE.Vector3(0,2,0)),'#ffd6a0')}
const brGY=(x,z)=>H(x,z);
BR.fight={
 pos:()=>DR.hp,rad:()=>1.9,
 hint:()=>fight.mode==='stun'?'Vite, frappe la tête de Bourrasque avec ton épée !':fight.mode==='q'?'Réponds pour recharger ton épée':fight.mode==='intro'?'Bourrasque sort de son nuage !':BR.fight.phases[fight.ph].hint,
 start(){const A=brArena();DR.g.visible=true;DR.sil(false);DR.mood(false);DR.gog.visible=true;DR.stars.visible=false;DR.drop=false;DR.custom=false;DR.tailLow=false;BF.introT=0;
  DR.reset(new THREE.Vector3(BRW.lp[0],H(...BRW.lp)+16,BRW.lp[1]),BRW.fwd.clone().negate());brStorm.tg=.35;MSFX.roar();
  say('Bourrasque : « Fffrouuu ! Qui ose entrer dans MA tempête ? Je suis le vent le plus fort de Mars ! »',true)},
 stun(on){DR.stars.visible=on;if(on){BF.stunP.copy(DR.hp);BF.stunP.y=H(BF.stunP.x,BF.stunP.z)+1.2;DR.custom=false;DR.tailLow=false;DR.drop=true;brClearBalls()}else DR.drop=false},
 ouch(){MSFX.roar();DR.wob=1;floatText('Aïe !',DR.hp.clone().add(new THREE.Vector3(0,2.6,0)),'#ffd6a0')},
 upd(dt,t){
  const A=brArena();
  if(fight.mode==='intro'){BF.introT+=dt;DR.hp.lerp(A.clone().add(new THREE.Vector3(Math.sin(t)*6,5+BF.introT,Math.cos(t)*6)),Math.min(1,dt*1.2));if(BF.introT>3.6)fightPhase()}
  if(fight.mode==='stun'||fight.mode==='q'){DR.hp.lerp(BF.stunP,Math.min(1,dt*4));if(fight.mode==='stun'&&Math.random()<dt*.9){MSFX.sneeze();floatText('Atchoum !',DR.hp.clone().add(new THREE.Vector3(0,2.4,0)),'#ffd6a0');burst(DR.hp.clone(),0xd9a066,16,4)}}
  // boules de poussière
  for(let i=BF.balls.length-1;i>=0;i--){const b=BF.balls[i];b.life-=dt;b.m.position.addScaledVector(b.v,dt);b.m.position.y=H(b.m.position.x,b.m.position.z)+1+Math.abs(Math.sin(b.life*5))*.4;b.m.rotation.x+=dt*5;
   if(state==='play'&&b.m.position.distanceTo(me.p.clone().add(new THREE.Vector3(0,1,0)))<1.3){bumpHero({p:b.m.position.clone()});burst(b.m.position,0xd9a066,14,3);b.life=0}
   if(b.life<=0){scene.remove(b.m);BF.balls.splice(i,1)}}
  // cerfs-volants de la tornade
  for(const q of BF.kites){q.up=Math.min(1,q.up+dt*.7);q.a+=dt*1.6;const c=BF.torn;const x=c.x+Math.sin(q.a)*5,z=c.z+Math.cos(q.a)*5;q.r.g.position.set(x,H(x,z)+q.up*(4+Math.sin(t*2+q.ph)*1.5),z);q.r.g.rotation.z=Math.sin(t*4+q.ph)*.6;q.r.g.rotation.y+=dt*3;
   setLine(q.l,q.r.g.position.clone().add(new THREE.Vector3(0,.6,0)),new THREE.Vector3(c.x,H(c.x,c.z)+.2,c.z))}
  if(DR.g.visible)DR.update(dt,t,brGY);
 },
 phases:[
  {intro:'Bourrasque se cache dans ses nuages ! Regarde bien où brillent ses yeux, puis frappe ce nuage avec ton épée.',hint:'Frappe le nuage où brillent les yeux de Bourrasque',nope:'Trouve d’abord le bon nuage !',
   begin(){brBuildClouds();DR.g.visible=false;brStorm.tg=.45;DR.hp.set(BRW.lp[0],H(...BRW.lp)-5,BRW.lp[1])},again(){brBuildClouds();DR.g.visible=false;DR.hp.set(BRW.lp[0],H(...BRW.lp)-5,BRW.lp[1])},
   upd(dt,t){const A=brArena();const sp=AGE()<=6?.3:.42;
    for(const c of BF.clouds){c.a+=dt*sp;const x=A.x+Math.sin(c.a)*c.r,z=A.z+Math.cos(c.a)*c.r;c.g.position.set(x,H(x,z)+2.4+Math.sin(t*2+c.a)*.3,z);c.g.rotation.y+=dt*.6;if(c.bounce>0){c.bounce-=dt;c.g.scale.setScalar(1+Math.sin(c.bounce*20)*.15*c.bounce)}}
    BF.eyeT-=dt;if(BF.eyeT<=0){BF.eyeOn=!BF.eyeOn;BF.eyeT=BF.eyeOn?(AGE()<=6?2.6:1.6):1.4;
     if(!BF.eyeOn){BF.blinks++;if(AGE()>=7&&BF.blinks%2===0){BF.who=(BF.who+1+Math.floor(Math.random()*2))%3}}else MSFX.beep()}
    const c=BF.clouds[BF.who];brEyes.visible=BF.eyeOn&&!!c;if(c){brEyes.position.copy(c.g.position);brEyes.position.y+=.4;const d=me.p.clone().sub(c.g.position).setY(0).normalize();brEyes.position.addScaledVector(d,1.6);brEyes.lookAt(me.p.x,brEyes.position.y,me.p.z)}},
   strike(R){let best=null,bd=1e9;BF.clouds.forEach((c,i)=>{const d=Math.hypot(c.g.position.x-me.p.x,c.g.position.z-me.p.z);if(d<R+2.4&&d<bd){bd=d;best=i}});if(best===null)return false;if(me.monHit)return true;me.monHit=true;
    const c=BF.clouds[best];
    if(best===BF.who){const p=c.g.position.clone();brClearClouds();for(let k=0;k<3;k++)burst(p.clone().add(new THREE.Vector3(0,k*.6,0)),0xd9a066,30,7);MSFX.puff();
     DR.g.visible=true;DR.custom=false;DR.reset(p,me.p.clone().sub(p).setY(0).normalize().negate());DR.hp.copy(p);fightStun('Trouvé ! Bourrasque est tout étourdi ! Frappe vite sa tête avec ton épée !')}
    else{c.bounce=1;MSFX.sneeze();burst(c.g.position.clone(),0xd9a066,24,5);floatText('Rien que de la poussière !',c.g.position.clone().add(new THREE.Vector3(0,2.6,0)),'#ffd6a0')}
    return true}},
  {intro:'Il vole autour de toi ! Le bout de sa queue brille : frappe-le avec ton épée quand il passe près de toi.',hint:'Frappe le bout de sa queue qui brille quand il passe près de toi',nope:'Vise le bout de sa queue qui brille !',
   begin(){DR.g.visible=true;DR.custom=false;DR.tailLow=true;DR.drop=false;brStorm.tg=.25;const A=brArena();BF.ang=Math.atan2(DR.hp.x-A.x,DR.hp.z-A.z);BF.shot=3},again(){DR.tailLow=true;DR.drop=false;BF.shot=3},
   upd(dt,t){const A=brArena();BF.ang+=dt*(AGE()<=6?.5:.7);const r=8;const x=A.x+Math.sin(BF.ang)*r,z=A.z+Math.cos(BF.ang)*r;
    DR.hp.lerp(new THREE.Vector3(x,H(x,z)+2.8+Math.sin(BF.ang*3)*.6,z),Math.min(1,dt*4));
    BF.shot-=dt;if(BF.shot<=0&&state==='play'){BF.shot=AGE()<=6?4.5:3.4;brShot()}},
   strike(R){if(me.monHit)return false;
    const tp=DR.tipPos();if(Math.hypot(tp.x-me.p.x,tp.z-me.p.z)<R+1.4){me.monHit=true;burst(tp,0xffd23d,30,6);MSFX.roar();floatText('Aïe, ma queue !',tp.clone().add(new THREE.Vector3(0,1.5,0)),'#ffd23d');
     fightStun('Aïe ! Il s’est pris les pattes dans sa queue et il a le tournis ! Frappe sa tête !');return true}
    let n=0;for(const b of BF.balls){if(b.life<=0)continue;if(Math.hypot(b.m.position.x-me.p.x,b.m.position.z-me.p.z)<R+.8){b.life=0;n++;burst(b.m.position,0xd9a066,14,4);SAVE.stars++;updHUD()}}
    if(n){me.monHit=true;floatText('Pouf !',me.p.clone().add(new THREE.Vector3(0,2.4,0)),'#fff');return true}return false}},
  {intro:'Il se transforme en tornade et emporte les Ronchonbots ! Quand la tornade s’approche, souffle dessus avec ton Élan.',hint:'Quand la tornade s’approche, souffle dessus avec ton Élan',nope:'Utilise ton Élan contre la tornade !',
   begin(){BF.torn.copy(DR.hp);BF.torn.y=H(BF.torn.x,BF.torn.z);BF.blow=0;DR.tailLow=false;DR.custom=true;DR.drop=false;DR.g.visible=true;brStorm.tg=.4;clearFakeKites(BF.kites);BF.kites=fakeKites(3,BF.torn);MSFX.fff();MSFX.wiii()},
   again(){BF.blow=0;DR.custom=true;DR.drop=false;BF.torn.copy(DR.hp);BF.torn.y=H(BF.torn.x,BF.torn.z);if(!BF.kites.length)BF.kites=fakeKites(3,BF.torn);MSFX.fff()},
   upd(dt,t){const A=brArena();const d=me.p.clone().sub(BF.torn).setY(0);const L=d.length();
    if(L>2.2&&state==='play')BF.torn.addScaledVector(d.normalize(),dt*(AGE()<=6?1.8:2.6));
    const o=BF.torn.clone().sub(A).setY(0);if(o.length()>13)BF.torn.copy(A).add(o.setLength(13));BF.torn.y=H(BF.torn.x,BF.torn.z);
    for(let i=0;i<DR.pts.length;i++){const a=t*6+i*.75,r=1+i*.16;DR.pts[i].set(BF.torn.x+Math.sin(a)*r,BF.torn.y+(DR.pts.length-i)*.5+.4,BF.torn.z+Math.cos(a)*r)}
    DR.hp.copy(DR.pts[0]);if(Math.random()<dt*12)burst(BF.torn.clone().add(new THREE.Vector3(0,1,0)),0xd9a066,4,5);
    if(L<2.6&&state==='play'&&me.inv<=0){bumpHero({p:BF.torn.clone()});floatText('Wouuu !',me.p.clone().add(new THREE.Vector3(0,2.4,0)),'#ffd6a0')}},
   force(p){const d=Math.hypot(BF.torn.x-p.x,BF.torn.z-p.z);if(d>10.5){floatText('Plus près !',me.p.clone().add(new THREE.Vector3(0,2.6,0)),'#ffe14d');return}
    const A=brArena();const away=BF.torn.clone().sub(me.p).setY(0).normalize();BF.torn.addScaledVector(away,6);const o=BF.torn.clone().sub(A).setY(0);if(o.length()>13)BF.torn.copy(A).add(o.setLength(13));
    BF.blow++;const need=AGE()<=6?2:3;MSFX.fff();burst(BF.torn.clone().add(new THREE.Vector3(0,2,0)),0xffd6a0,40,7);floatText('Fffffff !',BF.torn.clone().add(new THREE.Vector3(0,5,0)),'#ffd6a0');camShake=.3;
    if(BF.blow>=need){for(const q of BF.kites){burst(q.r.g.position,0xffe14d,20,4);SFX.poof()}clearFakeKites(BF.kites);DR.custom=false;DR.hp.copy(BF.torn).add(new THREE.Vector3(0,1.2,0));
     fightStun('La tornade s’est défaite ! Les Ronchonbots retombent… et Bourrasque a la tête qui tourne. Frappe vite !')}
    else say(`Bravo ! Encore ${need-BF.blow} souffle${need-BF.blow>1?'s':''} !`)}}
 ],
 win(done){
  brClearClouds();brClearBalls();clearFakeKites(BF.kites);DR.stars.visible=false;DR.custom=false;DR.drop=true;DR.tailLow=false;DR.mood(true);MSFX.roar();brStorm.tg=0;
  const p=DR.hp.clone().add(new THREE.Vector3(0,2,0));burst(p,0xff9ec4,50,6);burst(p,0xffd23d,30,5);bigText('Gagné !');
  BR.s.friend=true;BR.s.date=today();SAVE.stars+=25;save();updHUD();giveCostume('pilote');unlockMove('tornade',true);
  say('Bourrasque : « Snif… Pardon ! Je m’ennuyais tout seul dans ma tempête, alors je soufflais pour jouer. Tiens, je rends ses lunettes à Bip ! »',true);
  setTimeout(()=>{DR.gog.visible=false;bipGog.visible=true;floatText('Mes lunettes !',bip.position.clone().add(new THREE.Vector3(0,.8,0)),'#7fe3ff');MSFX.beep()},3500);
  setTimeout(()=>{fadeTo(()=>{const A=brArena();me.p.copy(A);me.p.y=H(A.x,A.z);me.v.set(0,0,0);hero.g.position.copy(me.p);DR.drop=false;DR.reset(A.clone().add(new THREE.Vector3(0,1.5,3)),BRW.fwd.clone().negate());
    BRW.cloudM.color.setHex(0xfff4e6);BRW.cloudM.opacity=.35;for(const G of BRW.gates){G.open=true;G.g.visible=false;G.cols.forEach(c=>c.off=true)}},()=>rideFilm(done))},6800);
 }
};
// le vol sur le dos de Bourrasque (le « wow » de la récompense)
function rideFilm(done){
 const A=brArena();const v=(x,y,z)=>new THREE.Vector3(x,y,z);const C=v(60,0,-30);let a0=Math.atan2(A.x-C.x,A.z-C.z),ang=a0;const R=Math.hypot(A.x-C.x,A.z-C.z);
 const seat=()=>{const p=DR.pts[2];hero.g.position.copy(p).add(v(0,.7,0));hero.g.rotation.set(0,Math.atan2(DR.pts[0].x-DR.pts[3].x,DR.pts[0].z-DR.pts[3].z),0);hero.legL.rotation.x=hero.legR.rotation.x=-1.2;hero.armL.rotation.x=-2.6};
 playFilm([
  {d:3.6,on(){say('Bourrasque : « Accroche-toi, chevalier ! Je t’emmène faire un tour ! »',true);MSFX.fff()},
   upd(k,dt){DR.hp.lerp(A.clone().add(v(0,4+k*20,0)).addScaledVector(BRW.fwd,k*15),Math.min(1,dt*2));DR.update(dt,performance.now()/1000);seat()},
   cam:k=>[A.clone().add(v(10,4+k*14,10)),DR.hp.clone()]},
  {d:6,on(){SFX.win();bigText('On vole !');say('Waouh ! On vole au-dessus de Mars ! Regarde la base, le vaisseau et le canyon, tout en bas !')},
   upd(k,dt){ang+=dt*.55;const x=C.x+Math.sin(ang)*R,z=C.z+Math.cos(ang)*R;DR.hp.lerp(v(x,Math.max(H(x,z),0)+26+Math.sin(k*8)*2,z),Math.min(1,dt*2.5));DR.update(dt,performance.now()/1000);seat();if(Math.random()<dt*8)burst(DR.pts[8].clone(),0xffd6a0,6,3)},
   cam:k=>{const b=DR.pts[6];const h=DR.hp;return[b.clone().add(b.clone().sub(h).setY(0).setLength(6)).add(v(0,4,0)),h.clone().add(h.clone().sub(b).setY(0).setLength(10))]}},
  {d:3.6,on(){say('Bourrasque : « Merci, chevalier ! Maintenant, je souffle juste un petit peu… pour faire voler les cerfs-volants ! »',true)},
   upd(k,dt){const T=A.clone().add(v(0,2,0)).addScaledVector(BRW.fwd,10);DR.hp.lerp(T,Math.min(1,dt*1.6));DR.update(dt,performance.now()/1000);seat()},
   cam:()=>[A.clone().addScaledVector(BRW.fwd,24).add(v(4,6,0)),A.clone().addScaledVector(BRW.fwd,10).add(v(0,2,0))]}
 ],()=>{const A2=brArena().addScaledVector(BRW.fwd,13);me.p.set(A2.x,H(A2.x,A2.z),A2.z);me.v.set(0,0,0);me.yaw=Math.atan2(-BRW.fwd.x,-BRW.fwd.z);camYaw=me.yaw+Math.PI;hero.g.position.copy(me.p);
  DR.reset(brArena().add(new THREE.Vector3(0,12,0)),new THREE.Vector3(1,0,0));
  showFriendCard(BR,()=>showTeaser(BR.next,()=>{done();showUnlock('tornade');say('Bourrasque vole maintenant au-dessus de son nid. Essaie ta Tornade : saute, puis utilise ton Élan ! Et certains jours, il viendra jouer au boss du jour.')}))});
}

/* ---------- Mise à jour ---------- */
let brKiteT=8;
BR.upd=(dt,t)=>{
 if(!IS_MARS)return;
 updStorm(dt);updKites(dt,t);updCompass(dt);
 if(brRadioPend){brRadioT-=dt;if(brRadioT<=0&&state==='play'&&!cut&&$('modal').classList.contains('hide')){const o=brRadioPend;brRadioPend=null;if(!BT.rdone[o.i])openRadioMsg(o)}}
 // nuage du nid
 if(BRW.cloud.visible){for(const c of BRW.cloudP){c.a+=dt*c.sp;c.s.position.set(Math.sin(c.a)*c.r,c.y+Math.sin(t+c.a)*.6,Math.cos(c.a)*c.r)}BRW.cloud.rotation.y+=dt*.1}
 // balises, antennes, portes
 for(const b of BRW.beaG){const ok=BT.bea[b.i]||BR.s.crys[1]||BR.s.friend||!BR.s.film;b.pole.rotation.z+=((ok?0:1.25)-b.pole.rotation.z)*Math.min(1,dt*3);b.cups.rotation.y+=dt*(ok?6:.5);
  if(ok&&BR.s.film)b.lamp.material.color.setHex(Math.sin(t*4+b.i)>0?0xffa23d:0xffe0a0);b.beam.visible=brTrial()===2&&BT.bea[b.i]}
 for(const o of BRW.relG){const ok=BT.relay[o.i]||BR.s.crys[2]||BR.s.friend||!BR.s.film;o.mast.rotation.z+=((ok?0:.95)-o.mast.rotation.z)*Math.min(1,dt*3)}
 for(const G of BRW.gates){if(!G.g.visible)continue;if(G.open){G.shrink=Math.max(0,G.shrink-dt*2);G.g.scale.setScalar(Math.max(.01,G.shrink));if(G.shrink<=0)G.g.visible=false;continue}
  const sp=(monSession(BR)===2?6-G.hits*1.6:8);G.v1.rotation.y+=dt*sp;G.v2.rotation.y-=dt*sp*1.3;G.g.scale.set(1,1+Math.sin(t*3+G.i)*.05,1)}
 if(!BR.s.friend&&!fight.on)BRW.slots.forEach((s,i)=>{const on=i<monCrys(BR);s.material.color.setHex(on?0xffc46b:0x6a5a4a);s.material.emissive.setHex(on?0xa0581a:0x111111)});
 // la boussole remplace le rayon : Bip ne voit plus rien dans la tempête
 const tr=brTrial();if(tr===2&&!film.on){beam.visible=false;arrow.visible=false}else if(!film.on)beam.visible=true;
 if(!film.on&&!fight.on)brStorm.tg=tr===2?[.75,.55,.4,0][BT.bea.filter(Boolean).length]:0;
 if(tr===2&&!film.on&&state==='play'){brKiteT-=dt;if(brKiteT<=0){brKiteT=16;for(const r of robots){if(r.alive&&r.state!=='poof'&&!(r.kite>0)&&Math.hypot(r.p.x-me.p.x,r.p.z-me.p.z)<38){if(kiteRobot(r,9)){say(pick(['Ha ha ! Le vent fait voler un Ronchonbot comme un cerf-volant !','Regarde ! Un Ronchonbot cerf-volant !']));break}}}}}
 // session 2 : on entre dans l’arène
 if(BR.s.film&&!BR.s.friend&&!fight.on&&state==='play'&&!cut&&monSession(BR)===2&&BRW.gates.every(G=>G.open)){const A=brArena();if(Math.hypot(me.p.x-A.x,me.p.z-A.z)<13)fightStart(BR)}
 if(film.on||fight.on)return;
 // Bourrasque ami : il fait des boucles au-dessus de son nid
 if(BR.s.friend){const A=brArena();const a=t*.4;DR.hp.lerp(new THREE.Vector3(A.x+Math.sin(a)*10,A.y+11+Math.sin(a*2)*2,A.z+Math.cos(a)*10),Math.min(1,dt*2));DR.update(dt,t,brGY)}
};

/* ---------- Boss du jour : Bourrasque rejoint le Professeur Tourbillon et Glouglou (à tour de rôle) ---------- */
BR.daily={n:'Bourrasque',e:'🐉',ball:0xd9a066,
 hello:'Bourrasque : « Fffrouuu ! Aujourd’hui, c’est moi le boss du jour ! » Attends qu’il ait le tournis, puis frappe !',
 stun:['Il s’est emmêlé dans sa queue ! Vite, frappe !','Il a le tournis ! Maintenant !','Il s’est arrêté, vas-y !'],win:'Bourrasque s’envole en riant : « Fffrouuu, c’était trop drôle ! »',
 hitT:'Frappe Bourrasque, il a le tournis !',waitT:'Bourrasque : attends qu’il ait le tournis',goT:'Va jouer avec Bourrasque, le boss du jour',stepT:'Bats Bourrasque, le boss du jour : frappe-le quand il a le tournis',
 G:null,make(){if(!this.G){const D=makeDragon(8);D.mood(true);D.custom=true;D.g.scale.setScalar(.6);this.G=D}return this.G},
 upd(dt,t,phase){const D=this.G;if(!D)return;D.stars.visible=phase==='dizzy';const sp=phase==='dizzy'?1:phase==='flee'?12:6;
  for(let i=0;i<D.pts.length;i++){const a=t*sp+i*.8,r=1.2+i*.22;D.pts[i].set(Math.sin(a)*r,(D.pts.length-i)*.55+1,Math.cos(a)*r)}D.update(dt,t)}};
jeuTest({BT,BRW,DR,BF,brLand,brStorm,kiteRobot,get brTrial(){return brTrial()}});
