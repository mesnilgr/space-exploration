// Fichier construit par outils/construire.mjs à partir de src/ : ne pas le modifier à la main.
// Lieu « mars » : ce code n’est chargé que lorsque le chevalier est sur ce monde.
export default async function(NOYAU){
const {$,AGE,BR,COL,CR,GL,GRAV,H,IS_MARS,ITEMS,MG,MR,MSFX,M_CONCEPTS,P,PLATS,Q,RACE_SAMPLES,RF,SPELL_LV,SV,THREE,WS,addCol,angDiff,arrow,askQ,beam,bigText,bip,bipGog,bumpHero,burst,camera,car,clamp,closeModal,esc,fadeTo,fight,fightPhase,fightStart,fightStun,film,flame,floatText,giveCostume,glowM,hero,jeuTest,lam,lerp,mIdx,mNext,makeBoss,makeGoggles,makeLair,makePilotHelmet,makeRobot,me,mesh,monAfter,monCrys,monCur,monGiveCrystal,monSession,monWaitMin,mount,mrRace,mrTrial,openDroid,openModal,openSpell,pads,pick,pip,playFilm,pushOut,race,rings,rint,robots,save,say,scene,setObjective,shipG,showFriendCard,showTeaser,showUnlock,shuffle,sp,spCeil,spLv,speak,starGeo,starMat,tm,toast,today,tour,unlockMove,updHUD,wave}=NOYAU;

/* ---------------- src/m02_glouglou.js ---------------- */
/* ---------- Le modèle (réutilisé pour le combat, l’amie et le boss du jour) ---------- */
const GG_SIL=new THREE.MeshBasicMaterial({color:0x0a0812});
function makeGlouglou(){
 const g=new THREE.Group(),body=new THREE.Group();g.add(body);const parts=[];
 const skin=new THREE.MeshLambertMaterial({color:0x7fd0ff,emissive:0x15405a}),belly=new THREE.MeshLambertMaterial({color:0xdaf7ff,emissive:0x2a5a70});
 const add=(geo,mat,x,y,z,par=body)=>{const o=mesh(geo,mat,x,y,z,par);parts.push([o,mat]);return o};
 const tr=add(new THREE.CapsuleGeometry(1,2.4,8,16),skin,0,1.05,-.2);tr.rotation.x=Math.PI/2;tr.scale.set(1.15,1,.85);
 add(new THREE.SphereGeometry(1.1,16,10),belly,0,.45,0).scale.set(1.05,.35,1.9);
 add(new THREE.SphereGeometry(1.05,18,14),skin,0,1.55,1.7);
 const pupils=[],brows=[];
 for(const s of[-1,1]){const st=add(new THREE.CylinderGeometry(.11,.15,1.2,8),skin,.42*s,2.55,1.85);st.rotation.z=-.28*s;
  const eye=new THREE.Group();eye.position.set(.6*s,3.2,1.95);body.add(eye);
  const w=new THREE.MeshLambertMaterial({color:0xffffff});add(new THREE.SphereGeometry(.34,14,10),w,0,0,0,eye);
  const pu=add(new THREE.SphereGeometry(.15,10,8),new THREE.MeshBasicMaterial({color:0x1a1530}),0,0,.24,eye);pupils.push(pu);
  const br=add(new THREE.BoxGeometry(.42,.09,.1),lam(0x1d4a66),.6*s,3.62,2.05);br.rotation.z=.45*s;brows.push(br);
  add(new THREE.SphereGeometry(.18,10,8),lam(0xff9ec4),.78*s,1.35,2.5)}
 const mouth=add(new THREE.TorusGeometry(.36,.08,8,16,Math.PI),lam(0x1d2a4a),0,1.25,2.72);
 const cry=new THREE.MeshLambertMaterial({color:0xf2fdff,emissive:0x4a9ac0,flatShading:true});
 [[.1,2.05,.9,.42],[-.15,2.0,.15,.36],[.12,1.95,-.6,.4],[-.05,1.85,-1.35,.3]].forEach(([x,y,z,r])=>{const c=add(new THREE.OctahedronGeometry(r),cry,x,y,z);c.scale.y=1.5;c.rotation.z=x})
 const seed=new THREE.Mesh(new THREE.SphereGeometry(.32,12,10),glowM(0xffd23d));seed.position.set(0,1.1,-.3);body.add(seed);seed.visible=false;
 const stars=new THREE.Group();stars.position.y=4.2;body.add(stars);stars.visible=false;
 for(let i=0;i<4;i++){const s=new THREE.Mesh(starGeo,starMat);s.scale.setScalar(.4);const a=i*Math.PI/2;s.position.set(Math.sin(a)*1.1,0,Math.cos(a)*1.1);stars.add(s)}
 const G={g,body,parts,pupils,brows,mouth,seed,stars,sc:1,scT:1,p:new THREE.Vector3(),yaw:0,wob:0};
 G.sil=on=>parts.forEach(([o,m])=>o.material=on?GG_SIL:m);
 G.flip=on=>{body.rotation.z=on?Math.PI*.85:0;body.position.y=on?2.1*G.sc:0};
 G.mood=friend=>{mouth.rotation.z=friend?Math.PI:0;mouth.position.y=friend?1.35:1.25;brows.forEach(b=>b.visible=!friend)};
 G.mood(false);
 return G;
}
function animGG(G,dt,t,moving){
 G.sc+=(G.scT-G.sc)*Math.min(1,dt*3);const w=Math.sin(t*(moving?9:3.5))*(moving?.07:.04);
 G.body.scale.set(G.sc*(1-w*.5),G.sc*(1+w),G.sc*(1+w*.6));G.pupils.forEach((p,i)=>{p.position.x=Math.sin(t*7+i*2)*.06;p.position.y=Math.cos(t*5+i)*.05});
 if(G.wob>0){G.wob-=dt;G.body.rotation.z=Math.sin(G.wob*30)*.15*G.wob}
 G.stars.rotation.y+=dt*4;G.g.position.copy(G.p);G.g.rotation.y=G.yaw;
}
const GT=GL.s.tr;
const GG=makeGlouglou();scene.add(GG.g);GG.g.visible=false;

/* ---------- Le décor : réservoir, fondoir, serre, grotte, cratères ---------- */
const GLW={};// positions et objets
if(IS_MARS){
 const B=P.base;GLW.tank=[-38,-24];GLW.melt=[-30,-30];GLW.gh=[-47,10];GLW.lp=[-128,42];
 // réservoir d’eau de la base
 {const[x,z]=GLW.tank,y=H(x,z);const g=new THREE.Group();g.position.set(x,y,z);scene.add(g);GLW.tankG=g;GLW.tankY=y;
  mesh(new THREE.CylinderGeometry(1.75,1.85,.4,20),lam(0x3b2f7a),0,.2,0,g);
  g.add(new THREE.Mesh(new THREE.CylinderGeometry(1.7,1.7,3.4,20,1,true),new THREE.MeshLambertMaterial({color:0xcfefff,transparent:true,opacity:.3,depthWrite:false,side:THREE.DoubleSide})).translateY(2.1));
  const wg=new THREE.CylinderGeometry(1.55,1.55,3.2,20);wg.translate(0,1.6,0);const w=new THREE.Mesh(wg,new THREE.MeshLambertMaterial({color:0x3aa6ff,emissive:0x0a3a70,transparent:true,opacity:.85}));w.position.y=.4;g.add(w);GLW.water=w;
  mesh(new THREE.TorusGeometry(1.72,.1,6,24),lam(0xf5efe3),0,3.8,0,g).rotation.x=Math.PI/2;mesh(new THREE.TorusGeometry(1.72,.1,6,24),lam(0xf5efe3),0,2.1,0,g).rotation.x=Math.PI/2;
  // le sachet de graines de tomate géante, posé sur une caisse
  const cr=new THREE.Group();cr.position.set(x+2.8,y,z-1.4);scene.add(cr);mesh(new THREE.BoxGeometry(1,.8,1),lam(0xb58a4a),0,.4,0,cr);
  GLW.seed=new THREE.Mesh(new THREE.SphereGeometry(.3,12,10),glowM(0xffd23d));GLW.seed.position.set(0,1.05,0);cr.add(GLW.seed);GLW.seedP=new THREE.Vector3(x+2.8,y+1,z-1.4);
  addCol(x,z,1.9);}
 // le fondoir
 {const[x,z]=GLW.melt,y=H(x,z);const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=Math.atan2(B[0]-x,B[1]-z);scene.add(g);GLW.meltG=g;
  mesh(new THREE.CylinderGeometry(1.3,1.55,2.2,16),lam(0xf08a3c),0,1.1,0,g);mesh(new THREE.ConeGeometry(1.5,1,16,1,true),lam(0xf5efe3),0,2.7,0,g).rotation.x=Math.PI;
  mesh(new THREE.CylinderGeometry(.9,.9,.12,16),new THREE.MeshBasicMaterial({color:0x9ff3ff}),0,2.25,0,g);
  const wh=new THREE.Group();wh.position.set(1.65,1.3,0);wh.rotation.z=Math.PI/2;g.add(wh);GLW.crank=wh;
  mesh(new THREE.TorusGeometry(.8,.1,8,20),lam(0x3b2f7a),0,0,0,wh).rotation.x=Math.PI/2;for(let i=0;i<3;i++){const b=mesh(new THREE.BoxGeometry(1.6,.08,.12),lam(0xffc23d),0,0,0,wh);b.rotation.y=i*Math.PI/3}
  GLW.meltIce=new THREE.Group();g.add(GLW.meltIce);for(let i=0;i<5;i++){mesh(new THREE.BoxGeometry(.7,.7,.7),new THREE.MeshLambertMaterial({color:0xe6fbff,emissive:0x3a7a9a,transparent:true,opacity:.9}),-1.9+(i%2)*.75,.35+(i>2?.7:0),-.6+(i%3)*.6,GLW.meltIce)}
  addCol(x,z,1.7);}
 // la serre
 {const[x,z]=GLW.gh,y=H(x,z);const g=new THREE.Group();g.position.set(x,y,z);const face=Math.atan2(B[0]-x,B[1]-z);g.rotation.y=face;scene.add(g);GLW.ghG=g;GLW.ghY=y;
  const loc=(lx,lz)=>{const v=new THREE.Vector3(lx,0,lz).applyAxisAngle(new THREE.Vector3(0,1,0),face);return[x+v.x,z+v.z]};GLW.loc=loc;
  g.add(new THREE.Mesh(new THREE.BoxGeometry(7,3.2,5),new THREE.MeshLambertMaterial({color:0xd6fff0,transparent:true,opacity:.22,depthWrite:false,side:THREE.DoubleSide})).translateY(1.6));
  for(const[px,pz]of[[-3.5,-2.5],[3.5,-2.5],[-3.5,2.5],[3.5,2.5]])mesh(new THREE.BoxGeometry(.18,3.3,.18),lam(0xf5efe3),px,1.65,pz,g);
  mesh(new THREE.BoxGeometry(7.2,.16,5.2),lam(0xf5efe3),0,3.25,0,g);
  const PL=[[0xe23b4e,'sphere'],[0xf08a3c,'cone'],[0x5bc85b,'sphere'],[0x8a4bd6,'egg']];GLW.plants=[];
  [-2.4,-.8,.8,2.4].forEach((bx,i)=>{mesh(new THREE.BoxGeometry(1.3,.45,3.6),lam(0x7a4a2a),bx,.22,0,g);
   const pg=new THREE.Group();pg.position.set(bx,.45,0);g.add(pg);for(let k=-1;k<=1;k++){const st=mesh(new THREE.ConeGeometry(.22,.9,6),lam(0x3fbf6a),0,.45,k*1.1,pg);
    const[c,sh]=PL[i];const v=sh==='cone'?mesh(new THREE.ConeGeometry(.22,.8,8),lam(c),0,.15,k*1.1+.3,pg):mesh(new THREE.SphereGeometry(.32,12,8),lam(c),0,.75,k*1.1,pg);if(sh==='cone')v.rotation.x=Math.PI;if(sh==='egg')v.scale.y=1.5}
   pg.scale.setScalar(.01);GLW.plants.push(pg)});
  GLW.lamp=new THREE.Mesh(new THREE.SphereGeometry(.45,12,8),new THREE.MeshBasicMaterial({color:0x555566}));GLW.lamp.position.set(0,2.8,0);g.add(GLW.lamp);
  GLW.heat=mesh(new THREE.BoxGeometry(.8,.6,.5),new THREE.MeshLambertMaterial({color:0x666677,emissive:0x000000}),-3,.3,1.8,g);
  // la tomate géante (récompense), devant la serre
  const tg=new THREE.Group();const[tx,tz]=loc(3.6,4.6);tg.position.set(tx,H(tx,tz),tz);scene.add(tg);GLW.tom=tg;GLW.tomP=[tx,tz];
  const tb=mesh(new THREE.SphereGeometry(1.15,24,16),new THREE.MeshLambertMaterial({color:0xe8323f,emissive:0x400a0a}),0,1.05,0,tg);tb.scale.y=.88;
  for(let i=0;i<5;i++){const l=mesh(new THREE.ConeGeometry(.2,.9,5),lam(0x2f9a4a),Math.sin(i*1.26)*.35,2,Math.cos(i*1.26)*.35,tg);l.rotation.set(Math.cos(i*1.26)*1.2,0,-Math.sin(i*1.26)*1.2)}
  mesh(new THREE.CylinderGeometry(.08,.1,.4,6),lam(0x2f9a4a),0,2.1,0,tg);tg.scale.setScalar(.01);tg.visible=false;
  GLW.home=loc(-5.5,7.5);
  addCol(x,z,4.2);}
 // la grotte de glace, tournée vers la base
 GLW.lair=makeLair(GLW.lp[0],GLW.lp[1],Math.atan2(B[0]-GLW.lp[0],B[1]-GLW.lp[1]),0xbff3ff);GL.lair=GLW.lair;
 {const L=GLW.lair;GLW.arena=[L.x+L.fwd.x*17,L.z+L.fwd.z*17];}
}
// les blocs de glace des cratères
const ICE=[];
const labelTex=txt=>{const c=document.createElement('canvas');c.width=256;c.height=128;const x=c.getContext('2d');x.font='700 84px Fredoka,sans-serif';x.textAlign='center';x.textBaseline='middle';x.lineWidth=14;x.strokeStyle='#3b2f7a';x.strokeText(txt,128,66);x.fillStyle='#fff';x.fillText(txt,128,66);return new THREE.CanvasTexture(c)};
if(IS_MARS){
 [[-60,110],[120,40],[40,-140]].forEach(([cx,cz],i)=>{const blocks=[];
  for(let k=0;k<3;k++){const x=cx-4.5+k*4.5,z=cz+5,y=H(x,z);const g=new THREE.Group();g.position.set(x,y,z);scene.add(g);
   const mat=new THREE.MeshLambertMaterial({color:0xdff8ff,emissive:0x2a6a8a,transparent:true,opacity:.9,flatShading:true});
   const m=mesh(new THREE.DodecahedronGeometry(1.25,0),mat,0,1.1,0,g);m.scale.set(1,1.15,1);
   const lab=new THREE.Sprite(new THREE.SpriteMaterial({map:labelTex('?'),transparent:true,depthTest:false}));lab.scale.set(3,1.5,1);lab.position.y=3.3;lab.renderOrder=8;g.add(lab);
   blocks.push({g,m,mat,lab,x,z,y,v:null,wob:0,hint:false,k})}
  ICE.push({i,cx,cz,blocks})});
}
const ig={on:false,i:-1,Q:null,first:true,wrong:0};
function qText(Q){if(Q.dots){if(Q.txt==='Combien ?')return'Combien de points ? '+Q.dots.map(n=>'●'.repeat(n)).join(' ');return Q.dots.map(n=>'●'.repeat(n)).join(' + ')+' = ?'}return Q.txt+(Q.txt.includes('?')?'':' = ?')}
function setLabel(b,txt){const old=b.lab.material.map;b.lab.material.map=labelTex(txt);b.lab.material.needsUpdate=true;old&&old.dispose()}
function iceBanner(on){const e=$('monQ');e.classList.toggle('hide',!on);if(on)e.innerHTML=`<span>🧊 Frappe un bloc de glace avec ton épée, puis écris la réponse au clavier</span><button aria-label="Écouter">🔊</button>`}
$('monQ').addEventListener('click',()=>{if(ig.on)speak('Frappe un bloc de glace avec ton épée. Écris la réponse du calcul pour le casser !')});
function iceNext(){
 const C=ICE[ig.i];ig.Q=null;ig.busy=false;
 C.blocks.forEach(b=>{b.v=null;b.hint=false;b.g.visible=true;b.m.scale.set(.01,.01,.01);setLabel(b,'?')});
 iceBanner(true);speak('Frappe un bloc de glace avec ton épée. Écris la réponse du calcul pour le casser !');setObjective();
}
function iceStart(i){ig.on=true;ig.i=i;iceNext()}
function iceStop(){ig.on=false;iceBanner(false);if(ig.i>=0)ICE[ig.i].blocks.forEach(b=>{setLabel(b,'?');b.hint=false});ig.i=-1;setObjective()}
function iceHit(b){
 if(ig.busy)return;ig.busy=true;MSFX.bong();b.wob=1;const C=ICE[ig.i];const Q=mNext(true);ig.Q=Q;setLabel(b,qText(Q).replace(' = ?','').replace('?',''));
 askQ({kind:'m',M:Q,title:'🧊 Écris la réponse pour casser la glace !',done:first=>{ig.busy=false;if(!ig.on||ig.i!==C.i)return;
  MSFX.ice();const p=new THREE.Vector3(b.x,b.y+1.2,b.z);burst(p,0xdff8ff,40,7);burst(p,0x9ff3ff,20,5);floatText('Crac !',p.clone().add(new THREE.Vector3(0,2.2,0)),'#9ff3ff');NOYAU.camShake=.25;
  const gain=first?3:1;NOYAU.SAVE.stars+=gain;updHUD();b.g.visible=false;
  GT.ice[C.i]++;save();
  if(GT.ice[C.i]<2){say(pick(['Bravo ! Encore un bloc !','Exact ! Frappe un autre bloc !','Super ! Encore un !']));return}
  // cratère terminé : un gros glaçon pour la base
  C.blocks.forEach(o=>{if(o.g.visible){burst(new THREE.Vector3(o.x,o.y+1.2,o.z),0xdff8ff,26,6)}o.g.visible=false});ig.on=false;iceBanner(false);ig.i=-1;
  const n=GT.ice.filter(v=>v>=2).length;toast(`🧊 Glace : ${n}/3 cratères`);
  if(n>=3)monGiveCrystal(GL,0,me.p.clone().add(new THREE.Vector3(0,1.5,0)),'Assez de glace pour la base ! Épreuve 2 : va au fondoir, près de la base, pour la faire fondre.');
  else{NOYAU.SFX.crystal();say(`Un gros glaçon pour la base ! Encore ${3-n} cratère${3-n>1?'s':''}. Suis le rayon.`);setObjective()}}});
}

/* ---------- Épreuve 2 : le fondoir (rythme + questions) ---------- */
function openMelter(){
 let round=GT.melt,hits=0,ang=0,last=performance.now(),qOn=false,closed=false;
 const Z=AGE()<=6?40:AGE()<=8?31:25;const spd=()=>(AGE()<=6?95:130)+round*(AGE()<=6?22:32)+hits*8;
 const md=openModal(`<div class="card melt"><div class="ctop"><span class="tag">⚙️ Le fondoir · manche <span id="mR"></span>/4</span><div style="display:flex;gap:8px"><button class="say" id="mS">🔊</button><button class="x" id="mX">✕</button></div></div>
  <h2>Fais tourner le fondoir !</h2><p class="instr" id="mI">Touche « Tourner » quand la flèche passe dans le vert.</p>
  <div class="mrow"><div class="wheel" style="background:conic-gradient(from -${Z}deg,#3fbf6a 0 ${2*Z}deg,#ffe7c2 ${2*Z}deg 360deg)"><div class="needle" id="mN"></div><i></i></div>
  <div class="tank2"><u id="mT"></u><span>💧</span></div></div><div class="cubes" id="mC"></div><div id="mQ"></div>
  <button class="btn main" id="mGo">🔄 Tourner !</button></div>`,'melt');
 const $m=s=>md.querySelector(s);
 const draw=()=>{$m('#mR').textContent=Math.min(4,round+1);$m('#mC').textContent='💧'.repeat(hits)+'🧊'.repeat(3-hits);$m('#mT').style.height=Math.round((round*3+hits)/12*100)+'%'};draw();
 const intro='Fais tourner le fondoir pour transformer la glace en eau. Touche Tourner quand la flèche passe dans le vert !';speak(intro);$m('#mS').onclick=()=>speak(qOn?qOn.say:intro);
 const close=()=>{if(closed)return;closed=true;removeEventListener('keydown',kh);closeModal()};
 $m('#mX').onclick=()=>{NOYAU.SFX.tap();close()};
 const ask=()=>{qOn=true;close();
  askQ({kind:round%2?'sp':'m',title:'⚙️ Le fondoir chauffe ! Réponds pour faire fondre la glace',done:first=>{MSFX.drip();NOYAU.SAVE.stars+=first?3:1;GT.melt=round+1;save();updHUD();
   if(GT.melt>=4)meltDone();else{openMelter();speak(`Manche ${GT.melt+1} ! La roue tourne plus vite.`)}}})};
 const tap=()=>{if(qOn||closed)return;const a=((ang%360)+360)%360,d=Math.min(a,360-a);
  if(d<=Z){hits++;MSFX.crank();setTimeout(MSFX.drip,120);draw();const w=md.querySelector('.wheel');w.classList.remove('kick');w.offsetWidth;w.classList.add('kick');$m('#mI').textContent=pick(['Bravo !','En plein dans le vert !','Ça fond !']);
   if(hits>=3)ask()}
  else{NOYAU.SFX.no();$m('#mI').textContent=a<180?'Trop tard ! Attends que la flèche revienne au vert.':'Trop tôt ! Attends le vert.'}};
 $m('#mGo').onclick=tap;const kh=e=>{if(e.code==='Space'||e.code==='Enter'){e.preventDefault();tap()}};addEventListener('keydown',kh);
 const loop=now=>{if(closed||!md.isConnected||$('modal').dataset.k!=='melt'){closed=true;removeEventListener('keydown',kh);return}const dt=Math.min(.05,(now-last)/1000);last=now;if(!qOn)ang+=spd()*dt;$m('#mN').style.transform=`rotate(${ang}deg)`;requestAnimationFrame(loop)};requestAnimationFrame(loop);
}
function meltDone(){
 const p=new THREE.Vector3(GLW.tank[0],GLW.tankY+3,GLW.tank[1]);for(let k=0;k<4;k++)setTimeout(()=>burst(p,0x6fd3ff,24,5),k*200);MSFX.splash();GLW.meltIce.visible=false;
 monGiveCrystal(GL,1,new THREE.Vector3(GLW.melt[0],H(...GLW.melt)+2.5,GLW.melt[1]),'Le réservoir est plein d’eau ! Épreuve 3 : va à la serre et fais pousser des légumes.');
}

/* ---------- Épreuve 3 : la serre (besoins des plantes + noms de légumes) ---------- */
const VEG={first:[['tomate','🍅'],['carotte','🥕'],['radis','🌱'],['salade','🥬'],['poivron','🫑'],['navet','🌱']],
 syl:[['tomate','🍅','to|ma|te'],['salade','🥬','sa|la|de'],['radis','🌱','ra|dis'],['patate','🥔','pa|ta|te'],['navet','🌱','na|vet'],['carotte','🥕','ca|rot|te']],
 l1:[['radis','🌱'],['navet','🌱'],['tomate','🍅'],['salade','🥬'],['patate','🥔'],['chou','🥬']],
 l2:[['carotte','🥕'],['poireau','🥬'],['haricot','🫘'],['poivron','🫑'],['courgette','🥒'],['citrouille','🎃']],
 l3:[['aubergine','🍆'],['concombre','🥒'],['épinard','🥬'],['potiron','🎃'],['betterave','🟣'],['artichaut','🌿']]};
// les légumes à écrire suivent la difficulté des mots de l'enfant (spCeil, edu_sons.js)
function vegPicker(){const lv=spLv(),L=SPELL_LV[lv];const c=spCeil(),list=L.mode==='first'?VEG.first:L.mode==='syl'?VEG.syl:c<=1?VEG.l1:c<=3?VEG.l2:VEG.l3;let pool=shuffle(list);return()=>{if(!pool.length)pool=shuffle(list);return pool.pop()}}
function openSerre(){
 if(!GT.needs){
  const OPTS=[['lum','☀️','La lumière',1],['eau','💧','L’eau',1],['chal','🌡️','La chaleur',1],['bon','🍬','Des bonbons',0,'Des bonbons ? Ha ha ! Les plantes ne mangent pas de bonbons !'],['tele','📺','La télé',0,'La télé ? Les plantes ne regardent pas la télé, voyons !'],['chau','🧦','Des chaussettes',0,'Des chaussettes ? Les plantes n’ont pas de pieds !']];
  const got=new Set();let first=true;
  const md=openModal(`<div class="card"><div class="ctop"><span class="tag">🌱 La serre · épreuve 3</span><button class="say" id="nS">🔊</button></div>
   <h2>De quoi une plante a-t-elle besoin ?</h2><p class="instr">Touche les trois bonnes réponses pour allumer la serre.</p>
   <div class="needs">${shuffle(OPTS).map(o=>`<button class="need" data-n="${o[0]}"><em>${o[1]}</em>${o[2]}</button>`).join('')}</div><div class="btns"><button class="btn main hide" id="nGo">🌱 Planter les graines !</button></div></div>`,'needs');
  const q='De quoi une plante a-t-elle besoin pour pousser ? Touche les trois bonnes réponses.';speak(q);md.querySelector('#nS').onclick=()=>speak(q);
  md.querySelector('.needs').onclick=e=>{const b=e.target.closest('.need');if(!b||b.disabled)return;const o=OPTS.find(x=>x[0]===b.dataset.n);
   if(o[3]){b.classList.add('yes');b.disabled=true;got.add(o[0]);NOYAU.SFX.ok();if(o[0]==='lum')GLW.lamp.material.color.setHex(0xfff1b8);if(o[0]==='chal')GLW.heat.material.emissive.setHex(0xff5a1f);
    if(got.size>=3){const s=first?4:2;NOYAU.SAVE.stars+=s;GT.needs=true;save();updHUD();speak('Bravo ! De la lumière, de l’eau et de la chaleur : c’est ce qu’il faut aux plantes. Maintenant, écris le nom des légumes pour les faire pousser !');md.querySelector('#nGo').classList.remove('hide')}
    else speak(o[2]+' ! Oui !')}
   else{b.classList.add('no');b.disabled=true;first=false;MSFX.bong();speak(o[4])}};
  md.querySelector('#nGo').onclick=()=>{NOYAU.SFX.tap();closeModal();serreSpell()};
  return;
 }
 serreSpell();
}
function serreSpell(){
 const left=Math.max(1,4-GT.serre);const pk=vegPicker();
 openSpell(left,'La serre de la base','Écris le nom du légume pour le faire pousser !',()=>{
  for(let k=0;k<3;k++)setTimeout(()=>{burst(new THREE.Vector3(GLW.gh[0],GLW.ghY+2.5,GLW.gh[1]),[0x5bc85b,0xffd23d,0xff6f9f][k],30,6);MSFX.grow()},k*350);
  monGiveCrystal(GL,2,new THREE.Vector3(GLW.gh[0],GLW.ghY+3,GLW.gh[1]),'')},
  {pick:pk,each:()=>{GT.serre=Math.min(4,GT.serre+1);save()}});
}

/* ---------- Le film d’annonce (~20 s) ---------- */
const filmBubbles=[];
function ggBubble(pos,v,life,size){const m=new THREE.Mesh(new THREE.SphereGeometry(size||.6,14,10),new THREE.MeshLambertMaterial({color:0xe6fbff,emissive:0x4a9ac0,transparent:true,opacity:.75}));m.position.copy(pos);scene.add(m);const b={m,v,life};filmBubbles.push(b);return b}
function updFilmBubbles(dt){for(let i=filmBubbles.length-1;i>=0;i--){const b=filmBubbles[i];b.life-=dt;b.m.position.addScaledVector(b.v,dt);b.v.y-=1.2*dt;b.m.rotation.y+=dt*2;if(b.life<=0){burst(b.m.position,0xdff8ff,8,3);scene.remove(b.m);b.m.geometry.dispose();filmBubbles.splice(i,1)}}}
function ggMouth(){return GG.p.clone().add(new THREE.Vector3(Math.sin(GG.yaw)*2.8*GG.sc,1.4*GG.sc,Math.cos(GG.yaw)*2.8*GG.sc))}
function glouglouIntro(){
 const[tx,tz]=GLW.tank,ty=GLW.tankY;const T=new THREE.Vector3(tx,ty,tz);const S0=new THREE.Vector3(tx-2,0,tz-16);S0.y=H(S0.x,S0.z);
 const nearT=new THREE.Vector3(tx-.3,0,tz-5.6);nearT.y=H(nearT.x,nearT.z);const seedP=GLW.seedP;const LP=new THREE.Vector3(GLW.lp[0],0,GLW.lp[1]);
 let run=null;const v=(x,y,z)=>new THREE.Vector3(x,y,z);
 GG.g.visible=true;GG.sil(true);GG.mood(false);GG.sc=GG.scT=1;GG.seed.visible=false;GG.p.copy(S0);GG.yaw=Math.atan2(tx-S0.x,tz-S0.z);GLW.water.scale.y=1;GLW.seed.visible=true;
 playFilm([
  {d:4.2,on(){say('Bip : « Chut ! Tu entends ? Quelque chose arrive vers la base… »');MSFX.glou()},
   upd(k,dt){GG.p.lerpVectors(S0,nearT,Math.min(1,k*1.15));GG.p.y=H(GG.p.x,GG.p.z);animGG(GG,dt,performance.now()/1000,true)},
   cam:()=>[v(tx+9,ty+4.5,tz-7),v((tx+S0.x)/2,ty+1.2,(tz+S0.z)/2)]},
  {d:5,on(){GG.sil(false);burst(GG.p.clone().add(v(0,2,0)),0x9ff3ff,50,7);NOYAU.SFX.unlock();bigText('Glouglou !');MSFX.glou();setTimeout(MSFX.slurp,900);
    say('C’est Glouglou, la limace mange-glace ! Elle aspire toute l’eau de la base !')},
   upd(k,dt){GLW.water.scale.y=Math.max(.04,1-k);GG.scT=1+k*.7;animGG(GG,dt,performance.now()/1000,false)},
   cam:()=>[v(tx+6.5,ty+2.6,tz-2.4),v(tx-.3,ty+2.2,tz-4)]},
  {d:4.6,on(){MSFX.burp();film.shake=.7;floatText('BUUURP !',GG.p.clone().add(v(0,5,0)),'#9ff3ff');
    for(let i=0;i<10;i++)ggBubble(ggMouth(),v((Math.random()-.5)*4,3+Math.random()*3,(Math.random()-.5)*4),3+Math.random(),.35+Math.random()*.4);
    setTimeout(()=>say('Elle rote des bulles gelées ! Beurk !'),500)},
   upd(k,dt){updFilmBubbles(dt);GG.wob=Math.max(GG.wob,k<.3?.6:0);animGG(GG,dt,performance.now()/1000,false)},
   cam:k=>[v(tx+8+k*2,ty+3.4+k,tz-2+k),v(tx-.3,ty+2.8,tz-4)]},
  {d:5.2,on(){run={a:GG.p.clone()};say('Oh non ! Elle avale la graine de tomate géante… et elle file dans sa grotte de glace !')},
   upd(k,dt){updFilmBubbles(dt);const t=performance.now()/1000;
    if(k<.25){GG.p.lerpVectors(run.a,v(seedP.x-1.6,0,seedP.z),k/.25);GG.yaw+=angDiff(GG.yaw,Math.atan2(seedP.x-GG.p.x,seedP.z-GG.p.z))*Math.min(1,dt*6)}
    else{if(GLW.seed.visible){GLW.seed.visible=false;GG.seed.visible=true;MSFX.slurp();floatText('Miam !',GG.p.clone().add(v(0,5,0)),'#ffd23d');run.b=GG.p.clone()}
     const dir=LP.clone().sub(run.b).setY(0).normalize();GG.p.copy(run.b).addScaledVector(dir,(k-.25)*55);GG.yaw+=angDiff(GG.yaw,Math.atan2(dir.x,dir.z))*Math.min(1,dt*5)}
    GG.p.y=H(GG.p.x,GG.p.z);animGG(GG,dt,t,true)},
   cam:k=>{const p=GG.p;return[v(p.x+7,p.y+5+k*3,p.z+8),v(p.x,p.y+1.6,p.z)]}},
  {d:3.6,on(){say('Il faut refaire de l’eau pour la base ! Épreuve 1 : casse les blocs de glace dans les cratères. Suis le rayon !')},
   upd(k,dt){updFilmBubbles(dt);if(k>.5)GG.g.visible=false},
   cam:()=>[v(tx-14,ty+26,tz+14),v(GLW.lp[0],H(...GLW.lp)+3,GLW.lp[1])]}
 ],()=>{for(const b of filmBubbles)scene.remove(b.m);filmBubbles.length=0;GG.sil(false);GLW.seed.visible=false;GLW.water.scale.y=.04;
  GL.s.film=true;save();GL.start();setObjective();setTimeout(()=>{if(NOYAU.state==='play'&&!NOYAU.cut)say('Il faut refaire de l’eau pour la base ! Épreuve 1 : casse les blocs de glace dans les cratères. Suis le rayon !')},300)});
}
GL.ready=()=>IS_MARS&&SV.panels&&WS.intro;
GL.intro=()=>glouglouIntro();

/* ---------- Placement selon l’avancée ---------- */
function ggPlace(){
 if(!IS_MARS)return;const L=GLW.lair;
 if(GL.s.friend){GG.g.visible=true;GG.mood(true);GG.scT=GG.sc=.8;GG.seed.visible=false;GG.p.set(GLW.home[0],0,GLW.home[1]);GG.p.y=H(GG.p.x,GG.p.z);GG.stars.visible=false;GG.flip(false)}
 else if(GL.s.film){GG.g.visible=true;GG.mood(false);GG.scT=GG.sc=1.15;GG.seed.visible=true;GG.p.set(L.x+L.fwd.x*4.6,0,L.z+L.fwd.z*4.6);GG.p.y=L.y;GG.yaw=L.face}
 else GG.g.visible=false;
}
GL.start=()=>{
 if(!IS_MARS)return;const L=GLW.lair;
 GLW.water.scale.y=!GL.s.film||GL.s.crys[1]||GL.s.friend?1:Math.max(.04,GT.melt/4*.9);GLW.seed.visible=!GL.s.film;
 GLW.meltIce.visible=GL.s.crys[0]&&!GL.s.crys[1];GLW.plants.forEach((p,i)=>p.scale.setScalar(GT.serre>i||GL.s.crys[2]?1:.01));
 GLW.lamp.material.color.setHex(GT.needs?0xfff1b8:0x555566);GLW.heat.material.emissive.setHex(GT.needs?0xff5a1f:0x000000);
 GLW.tom.visible=GL.s.friend;GLW.tom.scale.setScalar(GL.s.friend?1:.01);
 if(GL.s.friend)L.openDoor(true);else L.close();L.setSlots(monCrys(GL));ggPlace();
 for(const C of ICE)C.blocks.forEach(b=>{b.g.visible=GL.s.film&&!GL.s.crys[0]&&GT.ice[C.i]<2;b.m.scale.setScalar(1);setLabel(b,'?')});ig.on=false;ig.i=-1;iceBanner(false);
};
GL.busy=()=>ig.on;

/* ---------- Session 1 : cibles, carnet, mini-carte ---------- */
GL.trials=()=>{const n=GT.ice.filter(v=>v>=2).length;return[
 {d:GL.s.crys[0],e:'🧊',t:'Casse les blocs de glace dans 3 cratères : frappe le bloc qui porte la bonne réponse',p:`${n}/3`},
 {d:GL.s.crys[1],e:'⚙️',t:'Fais tourner le fondoir pour changer la glace en eau',p:`${GT.melt}/4`},
 {d:GL.s.crys[2],e:'🌱',t:'Fais pousser la serre : les besoins des plantes, puis le nom des légumes',p:`${GT.serre}/4`}]};
GL.target=()=>{
 if(!GL.s.crys[0]){if(ig.on){const C=ICE[ig.i];return[C.cx,C.cz+5,`Frappe le bloc qui porte la bonne réponse (${GT.ice[C.i]}/2)`]}
  const left=ICE.filter(C=>GT.ice[C.i]<2).sort((a,b)=>Math.hypot(a.cx-me.p.x,a.cz-me.p.z)-Math.hypot(b.cx-me.p.x,b.cz-me.p.z));
  if(left.length)return[left[0].cx,left[0].cz+5,`Épreuve 1 : casse les blocs de glace dans les cratères (${3-left.length}/3)`]}
 if(!GL.s.crys[1])return[GLW.melt[0],GLW.melt[1],'Épreuve 2 : fais tourner le fondoir, près de la base'];
 if(!GL.s.crys[2])return[GLW.gh[0],GLW.gh[1],'Épreuve 3 : fais pousser les légumes de la serre'];
 return null;
};
GL.map=(c,tx,tz)=>{
 if(!GL.s.film)return;c.font='20px sans-serif';const se=monSession(GL);
 if(se===1){if(!GL.s.crys[0])for(const C of ICE)if(GT.ice[C.i]<2)c.fillText('🧊',tx(C.cx),tz(C.cz+5));
  if(GL.s.crys[0]&&!GL.s.crys[1])c.fillText('⚙️',tx(GLW.melt[0]),tz(GLW.melt[1]));if(GL.s.crys[1]&&!GL.s.crys[2])c.fillText('🌱',tx(GLW.gh[0]),tz(GLW.gh[1]))}
 if(!GL.s.friend)c.fillText(se===2?'🐌':'💤',tx(GLW.lp[0]),tz(GLW.lp[1]));else c.fillText('🐌',tx(GG.p.x),tz(GG.p.z));
};
GL.strike=R=>{
 if(!ig.on||me.monHit)return false;const C=ICE[ig.i];const f=new THREE.Vector3(Math.sin(me.yaw),0,Math.cos(me.yaw));let best=null,bd=1e9;
 for(const b of C.blocks){if(!b.g.visible)continue;const d=new THREE.Vector3(b.x-me.p.x,0,b.z-me.p.z);const L=d.length();if(L>R+1.2)continue;if(L>1.6&&d.normalize().dot(f)<-.1)continue;if(L<bd){bd=L;best=b}}
 if(!best)return false;me.monHit=true;iceHit(best);return true;
};

/* ---------- Interactions ---------- */
if(IS_MARS){
 ITEMS.push({pos:()=>new THREE.Vector3(GLW.melt[0],0,GLW.melt[1]),r:3.6,icon:'⚙️',label:'Fondoir',cond:()=>!me.car&&GL.s.film&&!GL.s.friend,act:()=>{
  if(GL.s.crys[1]){say('Le réservoir de la base est plein d’eau. Bravo !');return}
  if(!GL.s.crys[0]){say('Le fondoir est vide ! Il faut d’abord de la glace : casse les blocs de glace dans les cratères.');return}
  openMelter()}});
 ITEMS.push({pos:()=>{const[x,z]=GLW.loc(0,3);return new THREE.Vector3(x,0,z)},r:4.2,icon:'🌱',label:'Serre',cond:()=>!me.car&&GL.s.film,act:()=>{
  if(GL.s.friend){say(pick(['La serre est pleine de légumes, et la tomate géante brille au soleil !','Les plantes ont besoin de lumière, d’eau et de chaleur. Ici, elles ont tout !']));return}
  if(GL.s.crys[2]){say('Les légumes poussent bien ! Maintenant, il faut aller voir Glouglou dans sa grotte.');return}
  if(!GL.s.crys[1]){say(GL.s.crys[0]?'La serre a besoin d’eau ! Fais d’abord tourner le fondoir.':'La serre a besoin d’eau, mais Glouglou a tout bu ! Commence par casser les blocs de glace des cratères.');return}
  openSerre()}});
 ITEMS.push({pos:()=>new THREE.Vector3(GLW.lair.front[0],0,GLW.lair.front[1]),r:6,icon:'🧊',label:'Grotte',cond:()=>!me.car&&GL.s.film&&!GL.s.friend&&!fight.on,act:()=>{
  const se=monSession(GL);if(se===2){fightStart(GL);return}
  if(se===1.5){say(`Chut… Glouglou ronfle. Son repaire s’ouvrira dans ${monWaitMin(GL)} minute${monWaitMin(GL)>1?'s':''}, ou à ta prochaine visite.`);MSFX.snore();return}
  say(`La porte de glace a trois trous pour des cristaux. Il en manque ${3-monCrys(GL)} : finis les épreuves !`)}});
 ITEMS.push({pos:()=>GG.p,r:4,icon:'🐌',label:'Glouglou',cond:()=>!me.car&&GL.s.friend&&!fight.on,act:()=>{
  MSFX.glou();GG.wob=.8;
  if(Math.random()<.4){setTimeout(()=>{MSFX.burp();floatText('BUUURP !',GG.p.clone().add(new THREE.Vector3(0,4,0)),'#9ff3ff');for(let i=0;i<5;i++)ggBubble(ggMouth(),new THREE.Vector3((Math.random()-.5)*3,2.5+Math.random()*2,(Math.random()-.5)*3),2.5,.3+Math.random()*.3)},500);say('Glouglou : « Gloup ! … BUUURP ! Oups, pardon ! »')}
  else say(pick(['Glouglou : « Gloup ! Tu savais ? Sous le sol de Mars, il y a de la glace. Miam ! »','Glouglou : « Les plantes ont besoin de lumière, d’eau et de chaleur. Et moi, de câlins ! »','Glouglou : « Ma tomate géante est la plus belle de Mars ! »','Glouglou : « Quand j’ai soif, je deviens grognonne. Maintenant, je bois juste un petit peu ! »']))}});
}

/* ---------- Session 2 : le combat en 3 phases ---------- */
const F3={bub:[],popped:0,shot:0,ang:0,slime:[],slT:0,res:[],cut:0,fly:0,introT:0};
const arenaV=()=>new THREE.Vector3(GLW.arena[0],H(...GLW.arena),GLW.arena[1]);
function clearBubbles(){for(const b of F3.bub){scene.remove(b.m);b.m.geometry.dispose()}F3.bub=[]}
function clearRes(){for(const r of F3.res){scene.remove(r.blk);scene.remove(r.straw)}F3.res=[]}
function buildRes(){clearRes();F3.cut=0;const A=arenaV();
 for(let i=0;i<3;i++){const a=i*Math.PI*2/3+.5;const x=A.x+Math.sin(a)*9.5,z=A.z+Math.cos(a)*9.5,y=H(x,z);
  const blk=mesh(new THREE.BoxGeometry(1.8,1.8,1.8),new THREE.MeshLambertMaterial({color:0x6fd3ff,emissive:0x1a5a8a,transparent:true,opacity:.85}),x,y+.9,z,scene);
  const straw=new THREE.Mesh(new THREE.CylinderGeometry(.14,.14,1,8),lam(0xff6f9f));scene.add(straw);F3.res.push({x,z,y,blk,straw,a})}}
function placeStraws(){const m=ggMouth();for(const r of F3.res){const e=new THREE.Vector3(r.x,r.y+1.8,r.z);const d=e.clone().sub(m);const L=d.length();r.straw.position.copy(m).addScaledVector(d,.5);r.straw.scale.set(1,L,1);r.straw.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize())}}
GL.fight={
 pos:()=>GG.p,rad:()=>2.4*GG.sc,
 hint:()=>fight.mode==='stun'?'Vite, frappe Glouglou avec ton épée !':fight.mode==='q'?'Réponds pour recharger ton épée':fight.mode==='intro'?'Glouglou sort de sa grotte !':GL.fight.phases[fight.ph].hint,
 start(){const L=GLW.lair;L.setSlots(3);L.openDoor();F3.introT=0;clearBubbles();clearRes();GG.g.visible=true;GG.mood(false);GG.scT=1.3;GG.seed.visible=true;
  GG.p.set(L.x+L.fwd.x*4.6,L.y,L.z+L.fwd.z*4.6);MSFX.glou();
  say('Glouglou : « Gloups ! Qui réveille Glouglou ? Toute cette eau est à MOI ! »',true)},
 stun(on){GG.stars.visible=on;if(!on){GG.flip(false);GG.body.rotation.x=0}},
 ouch(){MSFX.glou();GG.wob=1},
 upd(dt,t){
  const A=arenaV();
  if(fight.mode==='intro'){F3.introT+=dt;GG.p.lerp(A,Math.min(1,dt*.9));GG.p.y=H(GG.p.x,GG.p.z);GG.yaw+=angDiff(GG.yaw,Math.atan2(me.p.x-GG.p.x,me.p.z-GG.p.z))*Math.min(1,dt*3);if(F3.introT>3.6)fightPhase()}
  if(fight.mode==='stun'){GG.yaw+=dt*.8;if(fight.ph===1)GG.flip(true);if(Math.random()<dt*1.3){MSFX.hic();floatText('Hic !',GG.p.clone().add(new THREE.Vector3(0,4.5,0)),'#fff')}}
  else if(fight.mode!=='act'&&fight.mode!=='intro')GG.yaw+=angDiff(GG.yaw,Math.atan2(me.p.x-GG.p.x,me.p.z-GG.p.z))*Math.min(1,dt*3);
  // bulles gelées
  for(let i=F3.bub.length-1;i>=0;i--){const b=F3.bub[i];b.life-=dt;b.m.position.x+=b.v.x*dt;b.m.position.z+=b.v.z*dt;b.m.position.y=H(b.m.position.x,b.m.position.z)+1.4+Math.sin(t*3+i)*.3;b.m.rotation.y+=dt;
   if(NOYAU.state==='play'&&b.m.position.distanceTo(me.p.clone().add(new THREE.Vector3(0,1,0)))<1.3){MSFX.pop();burst(b.m.position,0xdff8ff,14,4);floatText('Brrr !',me.p.clone().add(new THREE.Vector3(0,2.4,0)),'#9ff3ff');bumpHero({p:b.m.position.clone()});b.life=0}
   if(b.life<=0){scene.remove(b.m);b.m.geometry.dispose();F3.bub.splice(i,1)}}
  // traces de bave
  for(let i=F3.slime.length-1;i>=0;i--){const s=F3.slime[i];s.l-=dt;s.m.material.opacity=Math.max(0,s.l/6)*.5;if(s.l<=0){scene.remove(s.m);s.m.geometry.dispose();s.m.material.dispose();F3.slime.splice(i,1)}}
  if(F3.res.length)placeStraws();
  animGG(GG,dt,t,fight.ph===1&&fight.mode==='act');
 },
 phases:[
  {intro:'Glouglou est toute gonflée d’eau et rote des bulles gelées ! Coupe ses bulles avec ton épée.',hint:'Coupe les bulles gelées de Glouglou avec ton épée',nope:'Trop gonflée !',
   begin(){GG.scT=1.3;F3.popped=0;F3.shot=1.4},again(){F3.popped=0;F3.shot=1.2;GG.scT=1.3},
   upd(dt){const A=arenaV();GG.p.lerp(A,Math.min(1,dt));GG.p.y=H(GG.p.x,GG.p.z);GG.yaw+=angDiff(GG.yaw,Math.atan2(me.p.x-GG.p.x,me.p.z-GG.p.z))*Math.min(1,dt*3);
    F3.shot-=dt;if(F3.shot<=0&&F3.bub.length<4&&NOYAU.state==='play'){F3.shot=AGE()<=6?2.5:1.8;MSFX.burp();GG.wob=.4;floatText('Burp !',GG.p.clone().add(new THREE.Vector3(0,4.6,0)),'#9ff3ff');
     const m=new THREE.Mesh(new THREE.SphereGeometry(.75,16,12),new THREE.MeshLambertMaterial({color:0xe6fbff,emissive:0x4a9ac0,transparent:true,opacity:.7}));m.position.copy(ggMouth());scene.add(m);
     const v=me.p.clone().sub(m.position).setY(0).setLength(AGE()<=6?2.2:3);v.applyAxisAngle(new THREE.Vector3(0,1,0),(Math.random()-.5)*.6);F3.bub.push({m,v,life:10})}},
   strike(R){let n=0;for(const b of F3.bub){if(b.life<=0)continue;const d=Math.hypot(b.m.position.x-me.p.x,b.m.position.z-me.p.z);if(d<R+1){b.life=0;n++;MSFX.pop();burst(b.m.position,0xdff8ff,20,5);floatText('Pop !',b.m.position.clone().add(new THREE.Vector3(0,1,0)),'#fff');NOYAU.SAVE.stars++;updHUD()}}
    if(!n)return false;F3.popped+=n;const need=AGE()<=6?3:4;
    if(F3.popped>=need){clearBubbles();fightStun('Hic ! À force de roter, elle a le hoquet ! Vite, frappe Glouglou avec ton épée !')}else floatText(`${F3.popped}/${need}`,GG.p.clone().add(new THREE.Vector3(0,5.5,0)),'#ffe14d');return true}},
  {intro:'Maintenant elle glisse partout sur sa bave ! Quand elle passe près de toi, souffle la poussière de Mars sur son nez avec ton Élan.',hint:'Quand Glouglou passe près de toi, utilise ton Élan',nope:'Ça glisse ! Utilise ton Élan',
   begin(){GG.scT=1.15;F3.ang=Math.atan2(GG.p.x-GLW.arena[0],GG.p.z-GLW.arena[1])},again(){},
   upd(dt,t){const A=arenaV();F3.ang+=dt*(AGE()<=6?.5:.72);const r=6+3*Math.sin(F3.ang*1.7);const tx=A.x+Math.sin(F3.ang)*r,tz=A.z+Math.cos(F3.ang)*r;
    const ny=Math.atan2(tx-GG.p.x,tz-GG.p.z);GG.p.x+=(tx-GG.p.x)*Math.min(1,dt*4);GG.p.z+=(tz-GG.p.z)*Math.min(1,dt*4);GG.p.y=H(GG.p.x,GG.p.z);GG.yaw+=angDiff(GG.yaw,ny)*Math.min(1,dt*6);
    F3.slT-=dt;if(F3.slT<=0){F3.slT=.35;const s=new THREE.Mesh(new THREE.CircleGeometry(.9,14),new THREE.MeshBasicMaterial({color:0x9ff3ff,transparent:true,opacity:.5,depthWrite:false}));s.rotation.x=-Math.PI/2;s.position.set(GG.p.x,GG.p.y+.06,GG.p.z);scene.add(s);F3.slime.push({m:s,l:6})}},
   force(p){const d=Math.hypot(GG.p.x-p.x,GG.p.z-p.z);
    if(d<10.5){MSFX.sneeze();NOYAU.camShake=.5;const n=ggMouth();burst(n,0xd9773f,40,6);burst(n,0xf0b07c,20,4);floatText('ATCHOUM !',GG.p.clone().add(new THREE.Vector3(0,5,0)),'#ffb36b');GG.flip(true);
     fightStun('Atchoum ! Elle a éternué et elle est tombée sur le dos ! Frappe-la vite avec ton épée !')}
    else floatText('Plus près !',me.p.clone().add(new THREE.Vector3(0,2.6,0)),'#ffe14d')}},
  {intro:'Oh ! Elle aspire l’eau avec trois pailles et elle regonfle ! Coupe les pailles avec ton épée pour la dégonfler.',hint:'Coupe les trois pailles de Glouglou avec ton épée',nope:'Coupe d’abord ses pailles !',
   begin(){GG.scT=1.45;F3.fly=0;GG.flip(false);buildRes();F3.slT=2},
   again(){GG.scT=1.45;F3.fly=0;buildRes();say('Elle regonfle avec de nouvelles pailles ! Coupe-les encore !')},
   upd(dt,t){const A=arenaV();
    if(F3.fly>0){F3.fly-=dt;const k=F3.fly;GG.p.set(A.x+Math.sin(t*5)*5*Math.min(1,k),A.y+.3+Math.abs(Math.sin(t*7))*3*Math.min(1,k),A.z+Math.cos(t*4)*5*Math.min(1,k));GG.yaw+=dt*14;GG.scT=1;
     if(Math.random()<dt*8)burst(GG.p.clone().add(new THREE.Vector3(0,1,0)),0x9ff3ff,4,2);
     if(F3.fly<=0){GG.p.copy(A);fightStun('Elle s’est dégonflée comme un ballon ! Frappe-la vite avec ton épée !')}return}
    GG.p.lerp(A,Math.min(1,dt*2));GG.p.y=A.y;GG.yaw+=angDiff(GG.yaw,Math.atan2(me.p.x-GG.p.x,me.p.z-GG.p.z))*Math.min(1,dt*2);
    if(F3.res.length){GG.scT=Math.min(1.75,GG.scT+dt*.03);F3.slT-=dt;if(F3.slT<=0){F3.slT=3;MSFX.slurp();floatText('Slurp !',GG.p.clone().add(new THREE.Vector3(0,5,0)),'#6fd3ff')}}},
   strike(R){if(F3.fly>0||!F3.res.length)return false;let hit=null;for(const r of F3.res){const d=Math.hypot(r.x-me.p.x,r.z-me.p.z);const mid=r.straw.position;const dm=Math.hypot(mid.x-me.p.x,mid.z-me.p.z);if(d<R+1.5||dm<R+.6){hit=r;break}}
    if(!hit||me.monHit)return!!hit;me.monHit=true;
    MSFX.pfff();MSFX.ice();burst(new THREE.Vector3(hit.x,hit.y+1,hit.z),0x6fd3ff,30,6);scene.remove(hit.blk);scene.remove(hit.straw);F3.res.splice(F3.res.indexOf(hit),1);F3.cut++;GG.scT=Math.max(1.1,GG.scT-.3);GG.wob=.8;
    floatText('Pfffrt !',GG.p.clone().add(new THREE.Vector3(0,4.5,0)),'#fff');NOYAU.SAVE.stars++;updHUD();
    if(!F3.res.length){F3.fly=AGE()<=6?2.6:3.2;MSFX.pfff();setTimeout(MSFX.pfff,1200);say('Pffffrrrrt ! Elle se dégonfle comme un ballon !')}
    else say(`Encore ${F3.res.length} paille${F3.res.length>1?'s':''} !`);return true}}
 ],
 win(done){
  clearBubbles();clearRes();GG.stars.visible=false;GG.flip(false);GG.scT=.8;GG.mood(true);MSFX.glou();
  const p=GG.p.clone().add(new THREE.Vector3(0,3,0));burst(p,0xff9ec4,50,6);burst(p,0xffd23d,30,5);bigText('Gagné !');
  GL.s.friend=true;GL.s.date=today();NOYAU.SAVE.stars+=25;save();updHUD();giveCostume('arrosoir');
  say('Glouglou : « Snif… Pardon ! J’avais si soif et si chaud… Quand j’ai soif, je deviens grognonne. Tiens, je te rends la graine de tomate géante ! »',true);
  setTimeout(()=>{fadeTo(()=>{const[hx,hz]=GLW.loc(.5,9.5);me.p.set(hx,0,hz);me.p.y=H(hx,hz);me.v.set(0,0,0);me.yaw=Math.atan2(GLW.tomP[0]-hx,GLW.tomP[1]-hz);NOYAU.camYaw=me.yaw+Math.PI;
    GG.p.set(GLW.home[0],0,GLW.home[1]);GG.p.y=H(GG.p.x,GG.p.z);GG.seed.visible=false;GLW.tom.visible=true;GLW.tom.scale.setScalar(.01);GLW.lair.openDoor(true);},
   ()=>rewardFilm(done))},6500);
 }
};
function rewardFilm(done){
 const T=new THREE.Vector3(GLW.tomP[0],H(...GLW.tomP),GLW.tomP[1]);const v=(x,y,z)=>new THREE.Vector3(x,y,z);const[cx,cz]=GLW.loc(8,10);
 playFilm([
  {d:3,on(){say('Glouglou plante la graine… et l’arrose avec l’arrosoir-canon !');MSFX.splash();GG.yaw=Math.atan2(T.x-GG.p.x,T.z-GG.p.z)},
   upd(k,dt){if(Math.random()<dt*10)burst(T.clone().add(v(0,.5,0)),0x6fd3ff,8,3);animGG(GG,dt,performance.now()/1000,false)},cam:()=>[v(cx,T.y+3.5,cz),T.clone().add(v(0,1,0))]},
  {d:4.5,on(){MSFX.grow();setTimeout(MSFX.grow,1200)},
   upd(k,dt){GLW.tom.scale.setScalar(Math.max(.01,k<.8?k/.8:1+Math.sin((k-.8)*30)*.04));if(Math.random()<dt*12)burst(T.clone().add(v(0,1+k*1.5,0)),pick([0xffd23d,0x5bc85b,0xff6f9f]),6,3);animGG(GG,dt,performance.now()/1000,false)},
   cam:k=>[v(cx,T.y+3.5+k*1.5,cz),T.clone().add(v(0,1+k,0))]},
  {d:2.4,on(){GLW.tom.scale.setScalar(1);NOYAU.SFX.win();bigText('Tomate géante !');burst(T.clone().add(v(0,2,0)),0xe8323f,40,7);say('Waouh ! Une tomate géante, aussi grande que toi !')},
   upd(k,dt){animGG(GG,dt,performance.now()/1000,false)},cam:()=>[v(cx,T.y+5,cz),T.clone().add(v(0,1.4,0))]}
 ],()=>{GLW.tom.scale.setScalar(1);showFriendCard(GL,()=>showTeaser(GL.next,()=>{say('Glouglou habite maintenant près de la serre. Et certains jours, elle viendra jouer au boss du jour !');done()}))});
}

/* ---------- Mise à jour ---------- */
let ggZ=0,ggIdle=0;
GL.upd=(dt,t)=>{
 if(!IS_MARS)return;
 // eau du réservoir, plantes, tomate
 const wt=!GL.s.film?1:GL.s.crys[1]||GL.s.friend?1:Math.max(.04,GT.melt/4*.9);if(!film.on)GLW.water.scale.y+=(wt-GLW.water.scale.y)*Math.min(1,dt*1.5);
 GLW.plants.forEach((p,i)=>{const tg=GT.serre>i||GL.s.crys[2]?1:.01;const s=p.scale.x+(tg-p.scale.x)*Math.min(1,dt*2.5);p.scale.setScalar(s)});
 GLW.crank.rotation.x+=dt*(GL.s.film&&GL.s.crys[0]&&!GL.s.crys[1]?1.5:0);
 // blocs de glace
 for(const C of ICE)for(const b of C.blocks){if(!b.g.visible)continue;const s=b.m.scale.x+(1-b.m.scale.x)*Math.min(1,dt*6);b.m.scale.set(s,s*1.15,s);
  if(b.wob>0){b.wob-=dt;b.m.rotation.z=Math.sin(b.wob*40)*.25*b.wob}b.mat.emissive.setHex(b.hint&&Math.sin(t*10)>0?0xffd23d:0x2a6a8a);b.lab.position.y=3.3+Math.sin(t*2+b.k)*.12}
 if(GL.s.film&&!GL.s.crys[0]&&NOYAU.state==='play'&&!me.car){
  if(!ig.on){for(const C of ICE)if(GT.ice[C.i]<2&&Math.hypot(me.p.x-C.cx,me.p.z-(C.cz+5))<13){iceStart(C.i);break}}
  else{const C=ICE[ig.i];if(Math.hypot(me.p.x-C.cx,me.p.z-(C.cz+5))>24)iceStop()}}
 if(ig.on&&me.car)iceStop();
 // la grotte
 const L=GLW.lair;if(!GL.s.friend&&!fight.on)L.setSlots(monCrys(GL));L.glow.material.opacity=.18+Math.sin(t*3)*.08;
 if(GL.s.film&&!GL.s.friend&&!fight.on&&NOYAU.state==='play'&&!NOYAU.cut&&monSession(GL)===2&&Math.hypot(me.p.x-L.front[0],me.p.z-L.front[1])<7)fightStart(GL);
 if(film.on||fight.on)return;
 // Glouglou endormie dans sa grotte, ou amie près de la serre
 if(GL.s.film&&!GL.s.friend){animGG(GG,dt,t,false);ggZ-=dt;const d=Math.hypot(me.p.x-L.x,me.p.z-L.z);if(ggZ<=0&&d<32&&NOYAU.state==='play'){ggZ=2.6;floatText('Z z z',GG.p.clone().add(new THREE.Vector3(0,4.5,0)),'#bff3ff');if(d<18)MSFX.snore()}}
 else if(GL.s.friend){ggIdle+=dt;const a=t*.35;const tx=GLW.home[0]+Math.sin(a)*1.6,tz=GLW.home[1]+Math.cos(a*1.3)*1.2;GG.yaw+=angDiff(GG.yaw,Math.atan2(tx-GG.p.x,tz-GG.p.z))*Math.min(1,dt*2);GG.p.x=tx;GG.p.z=tz;GG.p.y=H(tx,tz);animGG(GG,dt,t,true);
  if(ggIdle>14&&NOYAU.state==='play'&&Math.hypot(me.p.x-GG.p.x,me.p.z-GG.p.z)<22){ggIdle=0;MSFX.burp();GG.wob=.5;floatText('Burp !',GG.p.clone().add(new THREE.Vector3(0,3.6,0)),'#9ff3ff');for(let i=0;i<3;i++)ggBubble(ggMouth(),new THREE.Vector3((Math.random()-.5)*2,2+Math.random()*2,(Math.random()-.5)*2),2.4,.25+Math.random()*.25)}
  updFilmBubbles(dt)}
};

/* ---------- Boss du jour : Glouglou rejoint le Professeur Tourbillon (à tour de rôle) ---------- */
GL.daily={n:'Glouglou',e:'🐌',ball:0xdff8ff,
 hello:'Glouglou : « Gloup ! Aujourd’hui, c’est moi le boss du jour ! Attrape-moi si tu peux ! » Attends qu’elle ait le hoquet, puis frappe !',
 stun:['Elle a le hoquet ! Vite, frappe !','Hic ! Maintenant !','Elle s’est arrêtée, vas-y !'],win:'Glouglou rit et repart en glissant : « Gloup gloup, c’était trop drôle ! »',
 hitT:'Frappe Glouglou, elle a le hoquet !',waitT:'Glouglou : attends qu’elle ait le hoquet',goT:'Va jouer avec Glouglou, le boss du jour',stepT:'Bats Glouglou, le boss du jour : frappe-la quand elle a le hoquet',
 G:null,make(){if(!this.G){this.G=makeGlouglou();this.G.mood(true);this.G.sc=this.G.scT=.9;this.G.g.position.set(0,0,0)}return this.G},
 upd(dt,t,phase){const G=this.G;if(!G)return;G.stars.visible=phase==='dizzy';G.g.rotation.y=Math.atan2(me.p.x-tm.p.x,me.p.z-tm.p.z);G.sc+=(G.scT-G.sc)*Math.min(1,dt*3);
  const w=Math.sin(t*(phase==='spin'?9:3.5))*.06;G.body.scale.set(G.sc*(1-w*.5),G.sc*(1+w),G.sc*(1+w*.6));G.stars.rotation.y+=dt*4;
  if(phase==='dizzy'&&Math.random()<dt*1.2){MSFX.hic();floatText('Hic !',tm.p.clone().add(new THREE.Vector3(0,4.5,0)),'#fff')}}};
jeuTest({vegPicker,GG,GLW,GT,ICE,ig,F3,iceHit,openMelter,openSerre});

/* ---------------- src/m03_bourrasque.js ---------------- */
// le vent de la tempête : un souffle continu qui suit la force de la tempête
let brWindN=null;
function brWind(k){if(!NOYAU.AC)return;if(!brWindN){const b=NOYAU.AC.createBuffer(1,NOYAU.AC.sampleRate*2,NOYAU.AC.sampleRate),a=b.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1;
  const s=NOYAU.AC.createBufferSource();s.buffer=b;s.loop=true;const f=NOYAU.AC.createBiquadFilter();f.type='bandpass';f.frequency.value=520;f.Q.value=.8;const g=NOYAU.AC.createGain();g.gain.value=0;s.connect(f);f.connect(g);g.connect(NOYAU.master);s.start();brWindN={g,f}}
 brWindN.g.gain.setTargetAtTime(k*.22,NOYAU.AC.currentTime,.4);brWindN.f.frequency.setTargetAtTime(420+Math.sin(performance.now()/900)*160,NOYAU.AC.currentTime,.3)}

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
 brWind(NOYAU.state==='menu'?0:k);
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
  if(r.kite<=0){r.kLine.visible=false;r.g.rotation.set(0,r.yaw,0);NOYAU.SFX.boing();floatText('Boing !',r.p.clone().add(new THREE.Vector3(0,2,0)),'#fff')}}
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
 const on=brTrial()===2&&NOYAU.state!=='menu'&&!film.on;brCmp.classList.toggle('hide',!on);if(!on)return;
 const b=brNextBeacon();if(!b)return;const dx=b.x-me.p.x,dz=b.z-me.p.z,d=Math.hypot(dx,dz);
 // l’écran regarde vers l’avant de la caméra
 const fx=-Math.sin(NOYAU.camYaw),fz=-Math.cos(NOYAU.camYaw),rx=-fz,rz=fx;const scr=(vx,vz)=>Math.atan2(vx*rx+vz*rz,vx*fx+vz*fz);
 $('cRose').style.transform=`rotate(${scr(0,-1)}rad)`;$('cNeedle').style.transform=`rotate(${scr(dx,dz)}rad)`;
 const dir=brDir(dx,dz);$('cTxt').textContent=`${dir.replace(/^l[ea’] ?/,'').replace(/^’/,'')} · ${Math.round(d)} m`;
 brCmpSayT-=dt;if(NOYAU.state==='play'&&!NOYAU.cut&&(brCmpSayT<=0||dir!==brCmpLast&&brCmpSayT<6)&&d>8){brCmpSayT=AGE()<=6?14:20;brCmpLast=dir;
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
 $l('#lX').onclick=()=>{NOYAU.SFX.tap();close()};
 const hold=(id,d)=>{const b=$l(id);b.addEventListener('pointerdown',e=>{e.preventDefault();L.dir=d});for(const ev of['pointerup','pointerleave','pointercancel'])b.addEventListener(ev,()=>{if(L.dir===d)L.dir=0})};hold('#lL',-1);hold('#lR',1);
 const kd=e=>{if(e.code==='ArrowLeft'||e.code==='KeyA'||e.code==='KeyQ'){L.dir=-1;e.preventDefault()}if(e.code==='ArrowRight'||e.code==='KeyD'){L.dir=1;e.preventDefault()}};
 const ku=e=>{if((e.code==='ArrowLeft'||e.code==='KeyA'||e.code==='KeyQ')&&L.dir<0)L.dir=0;if((e.code==='ArrowRight'||e.code==='KeyD')&&L.dir>0)L.dir=0};
 addEventListener('keydown',kd);addEventListener('keyup',ku);
 const ask=()=>{qOn=true;close();
  askQ({kind:step===1?'sp':'m',easy:false,title:CAP_T[step][0],done:first=>{NOYAU.SAVE.stars+=first?3:1;BT.cap=step+1;save();updHUD();
   if(step===0)MSFX.chute();else if(step===1)MSFX.rocket();else MSFX.thud();
   if(BT.cap>=3)landingFilm();else{openLanding()}}})};
 const loop=now=>{if(closed||!md.isConnected||$('modal').dataset.k!=='land'){if(!closed){closed=true;L.on=false;removeEventListener('keydown',kd);removeEventListener('keyup',ku)}return}
  const dt=Math.min(.05,(now-last)/1000);last=now;
  if(!qOn){L.wt-=dt;if(L.wt<=0){L.wt=1.6+Math.random()*1.2;L.w=(Math.random()<.5?-1:1)*wind*(.6+Math.random()*.6);if(L.x<.2)L.w=Math.abs(L.w);if(L.x>.8)L.w=-Math.abs(L.w)}
   L.x=clamp(L.x+(L.w+L.dir*.42)*dt,.04,.96);const over=Math.abs(L.x-.5)<zone;L.g=clamp(L.g+(over?dt/need:-dt*.08),0,1);
   $l('#lC').style.left=(L.x*100)+'%';$l('#lC').classList.toggle('ok',over);$l('#lB').style.width=(L.g*100)+'%';$l('#lW').textContent=L.w<0?'⬅️💨':'💨➡️';$l('#lW').style.left=L.w<0?'8%':'auto';$l('#lW').style.right=L.w<0?'auto':'8%';
   if(L.g>=1){NOYAU.SFX.ok();$l('#lI').textContent='Bravo ! Pile au-dessus !';setTimeout(ask,500);qOn=true}}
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
  {d:2.6,on(){BRW.flame.visible=false;c.position.set(x,y,z);MSFX.thud();film.shake=.5;burst(v(x,y+.4,z),0xd9773f,40,7);bigText('Atterrissage réussi !');NOYAU.SFX.win();
    say('Atterrissage réussi ! Pour se poser sur Mars, les vrais robots utilisent aussi un parachute, puis des rétrofusées.')},
   cam:k=>[v(x+7-k*2,y+3,z+7),v(x,y+1.2,z)]}
 ],()=>{BRW.chute.visible=false;BRW.flame.visible=false;c.position.set(x,y,z);BRW.capCol.off=false;
  monGiveCrystal(BR,0,v(x,y+3,z),'Épreuve 2 : retrouve les 3 balises météo renversées par le vent. Sans ses lunettes, Bip ne voit rien : regarde la boussole !');setObjective()});
}

/* ---------- Épreuve 2 : les balises météo ---------- */
function fixBeacon(b){
 askQ({kind:b.i===1?'sp':'m',easy:false,title:'🧭 Réponds pour rallumer la balise météo !',done:first=>{NOYAU.SAVE.stars+=first?3:1;BT.bea[b.i]=true;save();updHUD();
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
 BT.relay[o.i]=true;save();MSFX.beep();NOYAU.SFX.unlock();burst(new THREE.Vector3(o.x,o.y+4,o.z),0x7fe3ff,40,6);floatText('Bzzz !',new THREE.Vector3(o.x,o.y+5.5,o.z),'#7fe3ff');
 say('L’antenne est droite ! Un message arrive…');brRadioPend=o;brRadioT=1;
}
function openRadioMsg(o){
 const it=radioItem();const auto=AGE()<=6;const wait=auto?Math.min(5200,1500+it.m.length*60):Math.min(6000,1800+it.m.length*35);
 const md=openModal(`<div class="card radio2"><div class="ctop"><span class="tag">📻 Message radio ${BT.radio+1}/3</span><button class="say" id="rSay" aria-label="Écouter">🔊</button></div>
  <h2>Lis le message de la station météo</h2><div class="rmsg">« ${esc(it.m)} »</div><p class="instr">${auto?'Écoute bien…':'Lis-le bien. Tu peux toucher 🔊 pour l’écouter.'}</p>
  <div class="btns"><button class="btn main" id="rOk" disabled>J’ai lu ! ✓</button></div></div>`,'radio2');
 if(auto)speak(it.m);else speak('Lis le message radio.');md.querySelector('#rSay').onclick=()=>speak(it.m);
 setTimeout(()=>{const b=md.querySelector('#rOk');if(b)b.disabled=false},wait);
 md.querySelector('#rOk').onclick=()=>{NOYAU.SFX.tap();closeModal();
  askQ({kind:'m',M:{txt:it.q,say:it.q,ans:it.a,cid:'ext'},easy:false,title:'📻 Réponds à la station météo',intro:'« '+esc(it.m)+' »',done:first=>{NOYAU.SAVE.stars+=first?3:1;if(!BT.rdone[o.i]){BT.rdone[o.i]=true;BT.radio++}save();updHUD();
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
  {d:5,on(){DR.sil(false);NOYAU.SFX.unlock();bigText('Bourrasque !');MSFX.roar();say('C’est Bourrasque, le dragon de poussière ! Il fait le tour de la base en soufflant.')},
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
    if(k<.45)DR.hp.lerp(bp.clone().add(v(0,.6,0)),Math.min(1,dt*3.2));else{if(bipGog.visible){bipGog.visible=false;DR.gog.visible=true;floatText('Hé ! Mes lunettes !',bp.clone().add(v(0,1.2,0)),'#7fe3ff');NOYAU.SFX.no()}
     DR.hp.lerp(LP.clone().add(v(0,18,0)),Math.min(1,dt*.7))}
    DR.update(dt,t);for(const q of brFilmKites){q.r.g.position.y+=dt*2;setLine(q.l,q.r.g.position.clone().add(v(0,.6,0)),v(q.at.x,q.at.y,q.at.z))}},
   cam:k=>[v(bx+18,by+4,bz+23),k<.5?v(bx+10,by+2.4,bz+14):DR.hp.clone()]},
  {d:3.6,on(){BRW.cloud.visible=true;say('Il file dans son nid de nuages ! Bip ne voit plus rien sans ses lunettes. Épreuve 1 : aide la capsule de ravitaillement à se poser. Suis le rayon !')},
   upd(k,dt){DR.hp.lerp(LP.clone().add(v(0,16,0)),Math.min(1,dt*1.5));DR.update(dt,performance.now()/1000);if(k>.7)DR.g.visible=false},
   cam:()=>[v(bx+30,by+30,bz-20),v(BRW.lp[0],H(...BRW.lp)+12,BRW.lp[1])]}
 ],()=>{clearFakeKites(brFilmKites);DR.sil(false);DR.g.visible=false;bipGog.visible=false;brStorm.tg=0;
  BR.s.film=true;save();BR.start();setObjective();setTimeout(()=>{if(NOYAU.state==='play'&&!NOYAU.cut)say('Épreuve 1 : va sur l’aire d’atterrissage, près de la base, et aide la capsule de ravitaillement à se poser. Suis le rayon !')},300)});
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
  me.monHit=true;G.hits++;MSFX.puff();burst(new THREE.Vector3(G.x,G.y+2.5,G.z),0xd9a066,30,6);floatText(['Fffft !','Zouuu !','Pfiou !'][G.hits%3],new THREE.Vector3(G.x,G.y+5,G.z),'#ffd6a0');NOYAU.camShake=.2;
  if(G.hits>=3){G.asking=true;say('La porte du vent ralentit ! Réponds pour l’arrêter.');
   setTimeout(()=>askQ({kind:G.i===1?'sp':'m',easy:false,title:'🌪️ Réponds pour arrêter la porte du vent !',done:first=>{G.asking=false;NOYAU.SAVE.stars+=first?3:1;updHUD();G.open=true;BT.gates[G.i]=true;save();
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
   if(NOYAU.state==='play'&&b.m.position.distanceTo(me.p.clone().add(new THREE.Vector3(0,1,0)))<1.3){bumpHero({p:b.m.position.clone()});burst(b.m.position,0xd9a066,14,3);b.life=0}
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
    BF.shot-=dt;if(BF.shot<=0&&NOYAU.state==='play'){BF.shot=AGE()<=6?4.5:3.4;brShot()}},
   strike(R){if(me.monHit)return false;
    const tp=DR.tipPos();if(Math.hypot(tp.x-me.p.x,tp.z-me.p.z)<R+1.4){me.monHit=true;burst(tp,0xffd23d,30,6);MSFX.roar();floatText('Aïe, ma queue !',tp.clone().add(new THREE.Vector3(0,1.5,0)),'#ffd23d');
     fightStun('Aïe ! Il s’est pris les pattes dans sa queue et il a le tournis ! Frappe sa tête !');return true}
    let n=0;for(const b of BF.balls){if(b.life<=0)continue;if(Math.hypot(b.m.position.x-me.p.x,b.m.position.z-me.p.z)<R+.8){b.life=0;n++;burst(b.m.position,0xd9a066,14,4);NOYAU.SAVE.stars++;updHUD()}}
    if(n){me.monHit=true;floatText('Pouf !',me.p.clone().add(new THREE.Vector3(0,2.4,0)),'#fff');return true}return false}},
  {intro:'Il se transforme en tornade et emporte les Ronchonbots ! Quand la tornade s’approche, souffle dessus avec ton Élan.',hint:'Quand la tornade s’approche, souffle dessus avec ton Élan',nope:'Utilise ton Élan contre la tornade !',
   begin(){BF.torn.copy(DR.hp);BF.torn.y=H(BF.torn.x,BF.torn.z);BF.blow=0;DR.tailLow=false;DR.custom=true;DR.drop=false;DR.g.visible=true;brStorm.tg=.4;clearFakeKites(BF.kites);BF.kites=fakeKites(3,BF.torn);MSFX.fff();MSFX.wiii()},
   again(){BF.blow=0;DR.custom=true;DR.drop=false;BF.torn.copy(DR.hp);BF.torn.y=H(BF.torn.x,BF.torn.z);if(!BF.kites.length)BF.kites=fakeKites(3,BF.torn);MSFX.fff()},
   upd(dt,t){const A=brArena();const d=me.p.clone().sub(BF.torn).setY(0);const L=d.length();
    if(L>2.2&&NOYAU.state==='play')BF.torn.addScaledVector(d.normalize(),dt*(AGE()<=6?1.8:2.6));
    const o=BF.torn.clone().sub(A).setY(0);if(o.length()>13)BF.torn.copy(A).add(o.setLength(13));BF.torn.y=H(BF.torn.x,BF.torn.z);
    for(let i=0;i<DR.pts.length;i++){const a=t*6+i*.75,r=1+i*.16;DR.pts[i].set(BF.torn.x+Math.sin(a)*r,BF.torn.y+(DR.pts.length-i)*.5+.4,BF.torn.z+Math.cos(a)*r)}
    DR.hp.copy(DR.pts[0]);if(Math.random()<dt*12)burst(BF.torn.clone().add(new THREE.Vector3(0,1,0)),0xd9a066,4,5);
    if(L<2.6&&NOYAU.state==='play'&&me.inv<=0){bumpHero({p:BF.torn.clone()});floatText('Wouuu !',me.p.clone().add(new THREE.Vector3(0,2.4,0)),'#ffd6a0')}},
   force(p){const d=Math.hypot(BF.torn.x-p.x,BF.torn.z-p.z);if(d>10.5){floatText('Plus près !',me.p.clone().add(new THREE.Vector3(0,2.6,0)),'#ffe14d');return}
    const A=brArena();const away=BF.torn.clone().sub(me.p).setY(0).normalize();BF.torn.addScaledVector(away,6);const o=BF.torn.clone().sub(A).setY(0);if(o.length()>13)BF.torn.copy(A).add(o.setLength(13));
    BF.blow++;const need=AGE()<=6?2:3;MSFX.fff();burst(BF.torn.clone().add(new THREE.Vector3(0,2,0)),0xffd6a0,40,7);floatText('Fffffff !',BF.torn.clone().add(new THREE.Vector3(0,5,0)),'#ffd6a0');NOYAU.camShake=.3;
    if(BF.blow>=need){for(const q of BF.kites){burst(q.r.g.position,0xffe14d,20,4);NOYAU.SFX.poof()}clearFakeKites(BF.kites);DR.custom=false;DR.hp.copy(BF.torn).add(new THREE.Vector3(0,1.2,0));
     fightStun('La tornade s’est défaite ! Les Ronchonbots retombent… et Bourrasque a la tête qui tourne. Frappe vite !')}
    else say(`Bravo ! Encore ${need-BF.blow} souffle${need-BF.blow>1?'s':''} !`)}}
 ],
 win(done){
  brClearClouds();brClearBalls();clearFakeKites(BF.kites);DR.stars.visible=false;DR.custom=false;DR.drop=true;DR.tailLow=false;DR.mood(true);MSFX.roar();brStorm.tg=0;
  const p=DR.hp.clone().add(new THREE.Vector3(0,2,0));burst(p,0xff9ec4,50,6);burst(p,0xffd23d,30,5);bigText('Gagné !');
  BR.s.friend=true;BR.s.date=today();NOYAU.SAVE.stars+=25;save();updHUD();giveCostume('pilote');unlockMove('tornade',true);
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
  {d:6,on(){NOYAU.SFX.win();bigText('On vole !');say('Waouh ! On vole au-dessus de Mars ! Regarde la base, le vaisseau et le canyon, tout en bas !')},
   upd(k,dt){ang+=dt*.55;const x=C.x+Math.sin(ang)*R,z=C.z+Math.cos(ang)*R;DR.hp.lerp(v(x,Math.max(H(x,z),0)+26+Math.sin(k*8)*2,z),Math.min(1,dt*2.5));DR.update(dt,performance.now()/1000);seat();if(Math.random()<dt*8)burst(DR.pts[8].clone(),0xffd6a0,6,3)},
   cam:k=>{const b=DR.pts[6];const h=DR.hp;return[b.clone().add(b.clone().sub(h).setY(0).setLength(6)).add(v(0,4,0)),h.clone().add(h.clone().sub(b).setY(0).setLength(10))]}},
  {d:3.6,on(){say('Bourrasque : « Merci, chevalier ! Maintenant, je souffle juste un petit peu… pour faire voler les cerfs-volants ! »',true)},
   upd(k,dt){const T=A.clone().add(v(0,2,0)).addScaledVector(BRW.fwd,10);DR.hp.lerp(T,Math.min(1,dt*1.6));DR.update(dt,performance.now()/1000);seat()},
   cam:()=>[A.clone().addScaledVector(BRW.fwd,24).add(v(4,6,0)),A.clone().addScaledVector(BRW.fwd,10).add(v(0,2,0))]}
 ],()=>{const A2=brArena().addScaledVector(BRW.fwd,13);me.p.set(A2.x,H(A2.x,A2.z),A2.z);me.v.set(0,0,0);me.yaw=Math.atan2(-BRW.fwd.x,-BRW.fwd.z);NOYAU.camYaw=me.yaw+Math.PI;hero.g.position.copy(me.p);
  DR.reset(brArena().add(new THREE.Vector3(0,12,0)),new THREE.Vector3(1,0,0));
  showFriendCard(BR,()=>showTeaser(BR.next,()=>{done();showUnlock('tornade');say('Bourrasque vole maintenant au-dessus de son nid. Essaie ta Tornade : saute, puis utilise ton Élan ! Et certains jours, il viendra jouer au boss du jour.')}))});
}

/* ---------- Mise à jour ---------- */
let brKiteT=8;
BR.upd=(dt,t)=>{
 if(!IS_MARS)return;
 updStorm(dt);updKites(dt,t);updCompass(dt);
 if(brRadioPend){brRadioT-=dt;if(brRadioT<=0&&NOYAU.state==='play'&&!NOYAU.cut&&$('modal').classList.contains('hide')){const o=brRadioPend;brRadioPend=null;if(!BT.rdone[o.i])openRadioMsg(o)}}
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
 if(tr===2&&!film.on&&NOYAU.state==='play'){brKiteT-=dt;if(brKiteT<=0){brKiteT=16;for(const r of robots){if(r.alive&&r.state!=='poof'&&!(r.kite>0)&&Math.hypot(r.p.x-me.p.x,r.p.z-me.p.z)<38){if(kiteRobot(r,9)){say(pick(['Ha ha ! Le vent fait voler un Ronchonbot comme un cerf-volant !','Regarde ! Un Ronchonbot cerf-volant !']));break}}}}}
 // session 2 : on entre dans l’arène
 if(BR.s.film&&!BR.s.friend&&!fight.on&&NOYAU.state==='play'&&!NOYAU.cut&&monSession(BR)===2&&BRW.gates.every(G=>G.open)){const A=brArena();if(Math.hypot(me.p.x-A.x,me.p.z-A.z)<13)fightStart(BR)}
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

/* ---------------- src/m04_croquevis.js ---------------- */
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
 const on=crTrial()===1&&NOYAU.state!=='menu'&&!film.on;crDet.classList.toggle('hide',!on);if(!on)return;
 const[b,d]=crPileNear();if(!b)return;const k=clamp(1-(d-3)/70,0,1);
 const lab=d<8?'🔥 Brûlant !':d<20?'🥵 Chaud !':d<40?'🙂 Tiède':'🧊 Froid';$('crDetT').textContent=lab;
 $('crDetI').style.width=(k*100)+'%';$('crDetI').style.background=d<8?'#ff3d3d':d<20?'#ff9b3d':d<40?'#ffd23d':'#7fe3ff';
 if(NOYAU.state!=='play'||NOYAU.cut)return;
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
 setTimeout(()=>askQ({kind:o.i===1?'sp':'m',easy:false,title:'🔍 Réponds pour soulever le tas de ferraille !',done:first=>{o.asking=false;NOYAU.SAVE.stars+=first?3:1;updHUD();
  CT.pile[o.i]=1;CT.found++;save();MSFX.clonk();const p=new THREE.Vector3(o.x,o.y+1.5,o.z);burst(p,0xb7bfcc,40,7);burst(p,0xc0622a,20,5);
  o.lid.visible=false;o.heap.scale.set(1,.45,1);
  if(CT.found>=3){bigText('La pièce !');monGiveCrystal(CR,0,p.clone().add(new THREE.Vector3(0,1.5,0)),'Le récepteur du radar de Pip ! Épreuve 2 : la cage de Croquevis, près du vaisseau. Il faut un mot de passe et le droïde. Suis le rayon !')}
  else{const f=CR_FINDS[CT.found-1];floatText(f.e+' '+f.t,p.clone().add(new THREE.Vector3(0,2,0)),'#ffd27a');NOYAU.SFX.boing();say(f.s+' Le détecteur cherche encore… Écoute-le !');crDetSay=9;toast(`🔍 Tas fouillés : ${CT.found}/3`)}
  setObjective()}}),700);
}

/* ---------- Épreuve 2 : la cage (mot de passe, droïde, pièce qui s’enfuit) ---------- */
const crPiece={on:false,a:0,t:0};
function openCage2(){
 if(CT.cage===0){askQ({kind:'sp',easy:false,title:'🔐 Écris le mot de passe de la console',intro:'Croquevis a fermé sa cage avec un mot de passe : un mot à écrire !',done:first=>{NOYAU.SAVE.stars+=first?3:1;CT.cage=1;save();updHUD();
   CRW.scr.material.color.setHex(0xffd23d);MSFX.detect(1500);say('La console s’allume ! Maintenant, programme le droïde pour qu’il aille débrancher l’aimant de la cage. Touche la console.');setObjective()}});return}
 if(CT.cage===1){openDroid(()=>{CT.cage=2;save();cageOpen();},'Cage de Croquevis');return}
}
function cageOpen(){
 CRW.scr.material.color.setHex(0x52f06b);NOYAU.SFX.open();MSFX.clang();CRW.cageCol.off=true;const t0=performance.now();
 const an=()=>{const k=Math.min(1,(performance.now()-t0)/1400);CRW.bars.position.y=k*4.4;CRW.bars.rotation.y=k*1.5;if(k<1)requestAnimationFrame(an);else CRW.bars.visible=false};an();
 crPiece.on=true;crPiece.a=0;crPiece.t=0;
 setTimeout(()=>say('La cage s’ouvre… Oh ! La parabole a des petites dents de Croquevis : elle s’enfuit en roulant ! Attrape-la !'),900);setObjective();
}
function catchPiece(){
 crPiece.on=false;const p=CRW.piece2.getWorldPosition(new THREE.Vector3());NOYAU.SFX.boing();floatText('Attrapée !',p.clone().add(new THREE.Vector3(0,1.5,0)),'#ffd27a');
 askQ({kind:'m',easy:false,title:'🔩 Réponds pour revisser la parabole',done:first=>{NOYAU.SAVE.stars+=first?3:1;CT.cage=3;save();updHUD();CRW.piece2.visible=false;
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
 if(NOYAU.state!=='play'||NOYAU.cut)return;// la course s’arrête pendant les questions
 if(crRace.count>0){const before=Math.ceil(crRace.count);crRace.count-=dt;const now=Math.ceil(crRace.count);
  if(now!==before&&now>0&&now<=3){bigText(String(now));MSFX.tick()}if(crRace.count<=0){bigText('Partez !');NOYAU.SFX.go&&NOYAU.SFX.go();MSFX.honk()}return}
 // Pip roule : il ralentit s’il est trop en avance, accélère un peu s’il est loin derrière (jamais frustrant)
 const heroProg=crRace.next-1+clamp(1-me.p.distanceTo(archPos(crRace.next))/Math.max(1,archPos(crRace.next-1).distanceTo(archPos(crRace.next))),0,1);
 let sp=AGE()<=6?4.4:AGE()<=8?5.2:5.9;const lead=crRace.pipP-heroProg;if(lead>.45)sp*=.35;else if(lead>.15)sp*=.7;else if(lead<-1)sp*=1.25;if(crRace.slow>0){crRace.slow-=dt;sp*=.3}
 const seg=Math.min(CRW.archG.length-2,Math.floor(crRace.pipP));const len=archPos(seg).distanceTo(archPos(seg+1));crRace.pipP=Math.min(CRW.archG.length-1.05,crRace.pipP+sp*dt/len);
 // l’arche suivante
 const a=archPos(crRace.next);
 if(Math.hypot(me.p.x-a.x,me.p.z-a.z)<4.2){const A=CRW.archG[crRace.next];burst(a.clone().add(new THREE.Vector3(0,3,0)),0x38d9f5,30,6);NOYAU.SFX.ring&&NOYAU.SFX.ring();NOYAU.SAVE.stars++;updHUD();
  if(crRace.next>=CRW.archG.length-1){crRaceWin();return}
  crRace.next++;
  if(crRace.next===3&&!crRace.asked){crRace.asked=true;crRace.paused=true;askQ({kind:'m',easy:false,title:'🏁 Turbo ! Réponds pour foncer',done:first=>{crRace.paused=false;NOYAU.SAVE.stars+=first?3:1;updHUD();crRace.slow=first?4:2;bigText('Turbo !');NOYAU.SFX.turbo&&NOYAU.SFX.turbo();say('Turbo ! Pip a le hoquet de klaxon : fonce !');MSFX.honk()}})}}
 // trop loin : on recommence plus tard
 if(me.p.distanceTo(a)>75)crRaceStop('Pip : « Tu t’es perdu ? Je t’attends à la ligne de départ ! »');
}
function crRaceWin(){
 crRace.on=false;const pipWon=crRace.pipP>=CRW.archG.length-1.2;bigText('Gagné !');NOYAU.SFX.win();MSFX.honk();
 const p=archPos(CRW.archG.length-1);burst(p.clone().add(new THREE.Vector3(0,2,0)),0xffd23d,50,8);
 say(pipWon?'Pip : « Égalité ! Bip-bop ! Tu cours aussi vite qu’un rover… euh, bien plus vite ! Prends la pièce ! »':'Pip : « Bravo, tu as gagné ! Moi, je roule lentement, comme les vrais rovers. Prends l’antenne ! »');
 setTimeout(()=>askQ({kind:'sp',easy:false,title:'📡 Réponds pour visser l’antenne du radar',done:first=>{NOYAU.SAVE.stars+=first?3:1;updHUD();CRW.piece3.visible=false;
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
  {d:4.6,on(){C.sil(false);NOYAU.SFX.unlock();bigText('Croquevis !');MSFX.burpB();say('C’est Croquevis, le mangeur de boulons ! Il adore le métal… et il a TRÈS faim !')},
   upd(k,dt){const t=performance.now()/1000;roll(PP.clone().add(v(2.6,0,1.2)),dt,2.5);C.chew=1;C.anim(dt,t,{hop:k>.5,roll:2})},
   cam:k=>[PP.clone().add(v(7,2.4,7)),C.g.position.clone().add(v(0,1.3,0))],snap:true},
  {d:4.6,on(){setTimeout(()=>{MSFX.crunch();pipRadar.visible=false;C.chew=2;floatText('Mon radar !',PP.clone().add(v(0,2.6,0)),'#7fe3ff');NOYAU.SFX.no()},900);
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
  setTimeout(()=>{if(NOYAU.state==='play'&&!NOYAU.cut)say('Épreuve 1 : la pièce est cachée dans un des tas de ferraille. Plus le détecteur bipe vite, plus tu es près !')},300)});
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
  me.monHit=true;o.hits++;o.wob=.6;MSFX.clonk();burst(new THREE.Vector3(o.x,o.y+1.4,o.z),0xb7bfcc,20,5);floatText(['Clonk !','Bing !','Dzoing !'][o.hits%3],new THREE.Vector3(o.x,o.y+3.2,o.z),'#ffd27a');NOYAU.camShake=.15;
  if(o.hits>=2)openPile(o);else say('Le tas a bougé ! Encore un coup d’épée.');return true}
 if(monSession(CR)===2)for(const T of CRW.towers){if(CT.towers[T.i]||T.asking)continue;if(Math.hypot(T.x-me.p.x,T.z-me.p.z)>R+2)continue;
  me.monHit=true;T.hits++;T.wob=.7;NOYAU.SFX.boing();burst(new THREE.Vector3(T.x,T.y+2.5,T.z),0xd9d4ea,24,5);floatText(['Boing !','Oups !','Wobble !'][T.hits%3],new THREE.Vector3(T.x,T.y+5.6,T.z),'#fff');NOYAU.camShake=.15;
  if(T.hits>=2){T.asking=true;say('Les Ronchonbots sont tout collés ! Réponds pour les décoller.');
   setTimeout(()=>askQ({kind:T.i===1?'sp':'m',easy:false,title:'🧲 Réponds pour décoller les Ronchonbots !',done:first=>{T.asking=false;NOYAU.SAVE.stars+=first?3:1;updHUD();CT.towers[T.i]=true;save();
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
   if(NOYAU.state==='play'&&b.m.position.distanceTo(me.p.clone().add(new THREE.Vector3(0,.8,0)))<1.2){bumpHero({p:b.m.position.clone()});burst(b.m.position,0xb7bfcc,12,3);b.life=0}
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
    if(NOYAU.state==='play'&&L>3.2&&L<22){me.p.addScaledVector(d.normalize(),dt*(AGE()<=6?.9:1.4));CF.pull.visible=true;const a=CF.pull.geometry.attributes.position.array;
     const h=me.p.clone().add(new THREE.Vector3(Math.sin(me.yaw)*.6,1.2,Math.cos(me.yaw)*.6));const c=CF.p.clone().add(new THREE.Vector3(0,2.6,0));a[0]=h.x;a[1]=h.y;a[2]=h.z;a[3]=c.x;a[4]=c.y;a[5]=c.z;CF.pull.geometry.attributes.position.needsUpdate=true;
     if(Math.random()<dt*6)burst(h,0x7fe3ff,3,2)}else CF.pull.visible=false;},
   strike(R){let best=null,bd=1e9;for(const m of CF.mags){const d=Math.hypot(m.g.position.x-me.p.x,m.g.position.z-me.p.z);if(d<R+1.6&&d<bd){bd=d;best=m}}
    if(!best)return false;if(me.monHit)return true;me.monHit=true;
    const p=best.g.position.clone();scene.remove(best.g);CF.mags.splice(CF.mags.indexOf(best),1);MSFX.clonk();MSFX.zing();burst(p,0xe23b4e,30,6);burst(p,0xe9edf5,16,4);floatText('Clonk !',p.clone().add(new THREE.Vector3(0,1.5,0)),'#ffd27a');NOYAU.camShake=.2;
    if(!CF.mags.length){CF.pull.visible=false;fightStun('Plus d’aimants ! Croquevis a le tournis. Frappe-le vite avec ton épée !')}
    else say(`Bravo ! Encore ${CF.mags.length} aimant${CF.mags.length>1?'s':''} !`);
    return true}},
  {intro:'Il fonce sur toi en roulant ! Quand il devient rouge, saute de côté : il va se coller tout seul à un poteau de métal !',hint:'Esquive Croquevis quand il fonce : il se colle au poteau',nope:'Esquive-le d’abord !',
   begin(){CF.ch={st:'wind',t:0,first:true};CRM.g.scale.setScalar(1.25)},again(){CF.ch={st:'wind',t:0};const A=crArena();CF.p.lerp(A,.35);CF.p.y=H(CF.p.x,CF.p.z)},
   upd(dt,t){const ch=CF.ch;if(!ch)return;ch.t+=dt;const A=crArena();
    if(ch.st==='wind'){const w=AGE()<=6?2.6:1.8;CRM.glow.material.opacity=(Math.sin(t*14)>0?.35:.12)*Math.min(1,ch.t/w);CRM.wob=Math.max(CRM.wob,.15);CF.rolling=false;
     if(ch.t>w&&NOYAU.state==='play'){ch.st='go';ch.t=0;const d=me.p.clone().sub(CF.p);d.y=0;if(d.length()<.1)d.set(1,0,0);ch.dir=d.normalize();
      // le bout de la course : le bord de l’arène, juste devant un poteau
      const o=CF.p.clone().sub(A).setY(0);const b=o.dot(ch.dir),c=o.lengthSq()-12*12;const s=-b+Math.sqrt(Math.max(0,b*b-c));ch.end=CF.p.clone().addScaledVector(ch.dir,s);
      let best=CRW.posts[0],bd=1e9;for(const P of CRW.posts){const dd=Math.hypot(P.x-ch.end.x,P.z-ch.end.z);if(dd<bd){bd=dd;best=P}}ch.post=best;const pp=new THREE.Vector3(best.x,0,best.z);const toC=A.clone().sub(pp).setY(0).setLength(1.5);ch.end=pp.add(toC);ch.end.y=H(ch.end.x,ch.end.z);
      const d2=ch.end.clone().sub(CF.p);d2.y=0;ch.dir=d2.normalize();MSFX.whirr();floatText('Vrrooum !',CF.p.clone().add(new THREE.Vector3(0,3,0)),'#ff6f61');if(ch.first){ch.first=false;say('Attention, il fonce ! Saute de côté !')}}}
    else if(ch.st==='go'){CRM.glow.material.opacity=.25;CF.rolling=true;const spd=AGE()<=6?7:9.5;const rem=ch.end.clone().sub(CF.p).setY(0);const L=rem.length();
     CF.p.addScaledVector(ch.dir,Math.min(L,spd*dt));CF.p.y=H(CF.p.x,CF.p.z);CRM.g.rotation.y=Math.atan2(ch.dir.x,ch.dir.z);CRM.body.rotation.x+=dt*spd*.8;
     if(NOYAU.state==='play'&&me.inv<=0&&Math.hypot(me.p.x-CF.p.x,me.p.z-CF.p.z)<1.9){bumpHero({p:CF.p.clone()});floatText('Bonk !',me.p.clone().add(new THREE.Vector3(0,2.4,0)),'#fff')}
     if(L<.3){CF.rolling=false;CRM.glow.material.opacity=0;CRM.body.rotation.x=0;MSFX.clang();NOYAU.camShake=.45;const pp=new THREE.Vector3(ch.post.x,H(ch.post.x,ch.post.z)+2,ch.post.z);burst(pp,0xffd27a,40,7);floatText('CLANG ! Collé !',pp.clone().add(new THREE.Vector3(0,2.5,0)),'#ffd27a');
      CRM.g.rotation.y=Math.atan2(ch.post.x-CF.p.x,ch.post.z-CF.p.z);CF.ch=null;fightStun('Clang ! Il s’est collé tout seul au poteau de métal ! Frappe-le vite !')}}},
   strike(){return false}},
  {intro:'Il crache des boulons ! Approche-toi et utilise ton Élan pour le faire tourner comme une toupie, jusqu’à ce qu’il ait le tournis.',hint:'Fais tourner Croquevis comme une toupie avec ton Élan',nope:'Utilise ton Élan pour le faire tourner !',
   begin(){CF.blow=0;CF.spin=0;CF.shot=2;CF.ang=Math.atan2(CF.p.x-crArena().x,CF.p.z-crArena().z)},again(){CF.blow=0;CF.spin=0;CF.shot=2},
   upd(dt,t){const A=crArena();CF.ang+=dt*(AGE()<=6?.3:.42);const x=A.x+Math.sin(CF.ang)*6,z=A.z+Math.cos(CF.ang)*6;CF.p.lerp(new THREE.Vector3(x,H(x,z),z),Math.min(1,dt*2));CF.rolling=true;
    CF.spin=Math.max(0,CF.spin-dt*.6);CRM.g.rotation.y+=dt*(1.5+CF.spin*9);
    CF.shot-=dt;if(CF.shot<=0&&NOYAU.state==='play'){CF.shot=AGE()<=6?5.6:4.2;crBolt()}},
   force(p){const d=Math.hypot(CF.p.x-p.x,CF.p.z-p.z);if(d>9.5){floatText('Plus près !',me.p.clone().add(new THREE.Vector3(0,2.6,0)),'#ffe14d');return}
    CF.blow++;CF.spin=2.2;const need=AGE()<=6?2:3;MSFX.whirr();MSFX.zing();burst(CF.p.clone().add(new THREE.Vector3(0,1.5,0)),0x7fe3ff,40,7);floatText('Ziiing !',CF.p.clone().add(new THREE.Vector3(0,3.6,0)),'#7fe3ff');NOYAU.camShake=.25;
    const away=CF.p.clone().sub(me.p).setY(0).normalize();CF.p.addScaledVector(away,3);crClampArena(CF.p,11);
    if(CF.blow>=need){CF.rolling=false;crClearBolts();fightStun('Il tourne comme une toupie… et il a le tournis ! Frappe-le vite !')}
    else say(`Il tourne ! Encore ${need-CF.blow} Élan${need-CF.blow>1?'s':''} !`)}}
 ],
 win(done){
  crClearMags();crClearBolts();CF.pull.visible=false;CRM.glow.material.opacity=0;CRM.stars.visible=false;CRM.mood(true);CRM.g.scale.setScalar(1);MSFX.burpB();
  const p=CF.p.clone().add(new THREE.Vector3(0,2,0));burst(p,0xff9ec4,50,6);burst(p,0xffd27a,30,5);bigText('Gagné !');
  CR.s.friend=true;CR.s.date=today();NOYAU.SAVE.stars+=25;save();updHUD();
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
    if(k>.8&&pieces[0].visible){pieces.forEach(m=>{m.visible=false;scene.remove(m)});CR.s.friend=true;pipRadarLook();pipRadar.visible=true;NOYAU.SFX.crystal();burst(PP.clone().add(v(0,2,0)),0xffd23d,40,6);bigText('Radar à glace !')}},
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
  if(NOYAU.state==='play'&&!NOYAU.cut&&crPiece.t>1.5){const p=CRW.piece2.getWorldPosition(new THREE.Vector3());if(Math.hypot(p.x-me.p.x,p.z-me.p.z)<2)catchPiece()}}
 else if(CRW.piece2.visible){CRW.piece2.rotation.y+=dt*1.5}
 if(CRW.piece3.visible){CRW.piece3.rotation.y+=dt*2;CRW.piece3.position.y=1.4+Math.sin(t*2)*.15}
 // arches : la prochaine brille
 if(tr===3)for(const a of CRW.archG){a.g.visible=true;const nxt=crRace.on&&a.i===crRace.next;a.m.emissive.setHex(nxt&&Math.sin(t*8)>0?0x7a5a00:a.i<(crRace.on?crRace.next:0)?0x0a3a10:0x0a2030)}
 else if(CRW.archG[0].g.visible){for(const a of CRW.archG)a.g.visible=false;CRW.finish.visible=false}
 // Pip : sur la ligne de départ pendant l’épreuve 3, il roule pendant la course, il danse une fois ami
 if(!film.on){if(tr===3&&monCur()===CR){crHoldPip=crRace.on&&crRace.count<=0?pipAlong(crRace.pipP):(()=>{const s=archPos(0).add(new THREE.Vector3(-2.5,0,2));s.y=H(s.x,s.z);return s})()}else if(!fight.on&&crHoldPip&&tr!==3&&!CR.s.friend)crReleasePip()}
 if(crHoldPip){pip.p.copy(crHoldPip);pip.g.position.copy(pip.p);if(crRace.on&&crRace.count<=0&&NOYAU.state==='play'){const nx=pipAlong(crRace.pipP+.05);pip.g.rotation.y=Math.atan2(nx.x-pip.p.x,nx.z-pip.p.z);pip.wheelM.forEach(w=>w.rotation.x+=dt*14);
   pip.g.position.y+=Math.abs(Math.sin(t*(Q.pip>=2?8:14)))*(Q.pip>=2?.06:.18)}}
 if(pipDanceT>0){pipDanceT-=dt;pip.g.rotation.y+=dt*9;pip.g.position.y+=Math.abs(Math.sin(t*10))*.4;pip.head.rotation.z=Math.sin(t*12)*.3;if(pipDanceT<=0)pip.head.rotation.z=0}
 if(CR.s.friend&&pipRadar.visible){pipRadar.rotation.y+=dt*2.5;pipRadar.userData.tip.material.color.setHex(Math.sin(t*5)>0?0x7fe3ff:0xffffff)}
 if(CR.s.friend&&Q.pip>=2&&NOYAU.state==='play'&&!me.car){crHonkT-=dt;if(crHonkT<=0){crHonkT=30+Math.random()*20;pipDance(false)}}
 // tours de Ronchonbots
 for(const T of CRW.towers){if(!T.g.visible)continue;if(T.wob>0){T.wob-=dt}T.bots.forEach((r,k)=>{if(T.fly>0)return;r.g.rotation.z=Math.sin(t*3+k)*.08+(T.wob>0?Math.sin(T.wob*30)*.2*T.wob:0)});T.mg.rotation.y+=dt*2;
  if(T.fly>0){T.fly+=dt;T.bots.forEach((r,k)=>{const a=k*2.1+T.i;r.g.position.set(Math.sin(a)*T.fly*5,k*1.5+T.fly*6-T.fly*T.fly*3,Math.cos(a)*T.fly*5);r.g.rotation.x+=dt*8});T.mg.position.y=4.9+T.fly*10;
   if(T.fly>1.3){T.g.visible=false;T.bots.forEach(r=>burst(r.g.getWorldPosition(new THREE.Vector3()),0xffe14d,16,5));NOYAU.SFX.poof&&NOYAU.SFX.poof()}}}
 // la casse
 const L=CRW.lair;if(!CR.s.friend&&!fight.on)L.setSlots(monCrys(CR));L.glow.material.opacity=.18+Math.sin(t*3)*.08;
 if(CR.s.film&&!CR.s.friend&&!fight.on&&NOYAU.state==='play'&&!NOYAU.cut&&monSession(CR)===2&&!crTowerNext()){const A=crArena();if(Math.hypot(me.p.x-A.x,me.p.z-A.z)<12)fightStart(CR)}
 if(film.on||fight.on)return;
 // Croquevis grignote dans sa casse (endormi), ou joue devant, une fois ami
 if(CR.s.film&&!CR.s.friend){CRM.anim(dt,t,{});crZ-=dt;const d=Math.hypot(me.p.x-L.x,me.p.z-L.z);if(crZ<=0&&d<34&&NOYAU.state==='play'){crZ=2.8;const sl=monSession(CR)<2;floatText(sl?'Z z z… crunch':'Crunch !',CRM.g.position.clone().add(new THREE.Vector3(0,4,0)),'#ffd27a');CRM.chew=.8;if(d<20)sl?MSFX.snore():MSFX.crunch()}}
 else if(CR.s.friend){crIdle+=dt;const a=t*.5;const h=L.front;const x=h[0]+L.fwd.x*2+Math.sin(a)*2,z=h[1]+L.fwd.z*2+Math.cos(a)*2;const pp=CRM.g.position;
  CRM.g.rotation.y+=angDiff(CRM.g.rotation.y,Math.atan2(x-pp.x,z-pp.z))*Math.min(1,dt*3);pp.set(x,H(x,z),z);CRM.anim(dt,t,{roll:2});
  if(crIdle>12&&NOYAU.state==='play'&&Math.hypot(me.p.x-pp.x,me.p.z-pp.z)<24){crIdle=0;CRM.chew=1.2;MSFX.crunch();floatText(pick(['Crunch crunch !','Miam, un boulon !','Burp ! Pardon !']),pp.clone().add(new THREE.Vector3(0,3.6,0)),'#ffd27a')}}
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

/* ---------------- src/m05_magmatou.js ---------------- */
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
 setTimeout(()=>askQ({kind:MG_KINDS[Lp.i],easy:false,title:'💡 Réponds pour allumer le cristal lumineux !',done:first=>{Lp.asking=false;NOYAU.SAVE.stars+=first?3:1;updHUD();
  Lp.lit=true;MT.lamp=Lp.i+1;save();Lp.mat.color.setHex(0xffe9a8);Lp.mat.emissive.setHex(0xff9a2a);Lp.halo.material.opacity=.35;MSFX.chime(Lp.i*2);NOYAU.SFX.crystal();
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
 if(inP&&me.ground&&me.p.y<MGW.lavaY+.35&&NOYAU.state==='play'&&mgOuchT<=0){mgOuchT=1;
  const back=mgSafe&&!mgInPool(mgSafe.x,mgSafe.z)||mgSafe&&mgSafe.y>MGW.lavaY+.4?mgSafe.clone():new THREE.Vector3(MGW.pool.x0-2,0,28);
  const p=me.p.clone();burst(p.clone().add(new THREE.Vector3(0,.6,0)),0x777777,22,4);burst(p,0xff7a1a,20,5);MSFX.sizzle();NOYAU.SFX.boing();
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
 for(let i=mgYarn.length-1;i>=0;i--){const y=mgYarn[i];y.life-=dt;if(NOYAU.state!=='play'&&!y.back)continue;
  y.m.position.addScaledVector(y.v,dt);const gy=H(y.m.position.x,y.m.position.z);y.m.position.y=y.back?y.m.position.y:gy+.45;y.m.rotation.x+=dt*y.v.length()*1.5;
  if(Math.random()<dt*5)burst(y.m.position.clone().add(new THREE.Vector3(0,.5,0)),0x8a8a8a,2,1.2);
  if(y.back){// renvoyée par l’épée : elle file vers Magmatou
   const tgt=MF.p.clone().add(new THREE.Vector3(0,1.4,0));const d=tgt.clone().sub(y.m.position);y.v.copy(d.setLength(16));y.m.position.y+=(tgt.y-y.m.position.y)*Math.min(1,dt*4);
   if(y.m.position.distanceTo(tgt)<1.6){scene.remove(y.m);mgYarn.splice(i,1);mgTangle();continue}}
  else if(NOYAU.state==='play'&&me.inv<=0&&Math.hypot(y.m.position.x-me.p.x,y.m.position.z-me.p.z)<1.1&&me.p.y<gy+1.6){// pas de cœur perdu : juste une poussée
   const d=me.p.clone().sub(y.m.position).setY(0).setLength(7);me.v.x=d.x;me.v.z=d.z;me.v.y=4;me.ground=false;me.inv=.9;NOYAU.SFX.boing();floatText(pick(['Pouf !','Pfiou, ça chauffe !','Boing !']),me.p.clone().add(new THREE.Vector3(0,2.3,0)),'#fff');y.life=0}
  if(y.life<=0){burst(y.m.position,0xffa04d,10,3);scene.remove(y.m);mgYarn.splice(i,1)}}
}
function mgYarnStrike(R){
 for(const y of mgYarn){if(y.back)continue;const d=Math.hypot(y.m.position.x-me.p.x,y.m.position.z-me.p.z);if(d>R+1.1)continue;
  me.monHit=true;if(fight.on&&fight.ph===1&&fight.mode==='act'){y.back=true;y.life=4;NOYAU.SFX.hit();floatText('Renvoyée !',y.m.position.clone().add(new THREE.Vector3(0,1.2,0)),'#ffd27a');NOYAU.camShake=.2;return true}
  y.life=0;NOYAU.SFX.poof();NOYAU.SAVE.stars++;updHUD();floatText('Pouf ! +1 ⭐',y.m.position.clone().add(new THREE.Vector3(0,1.2,0)),'#ffd27a');return true}
 return false;
}
const mgDoorNext=()=>MGW.doors.find(D=>MT.door<=D.i)||null;
function openDoorQ(D){
 D.asking=true;if(!D.seq){D.seq=mgSeq();mgDrawDoor(D,false)}
 say(D.i===0?'Une porte avec une énigme de Magmatou : une suite de nombres ! Trouve le nombre qui vient ensuite.':'Encore une suite magique ! Regarde bien comment les nombres changent.');
 setTimeout(()=>askQ({kind:'m',M:D.seq,easy:false,title:`🔢 Énigme de la porte ${D.i+1}/3`,intro:'Regarde la porte : quel nombre vient ensuite ?',done:first=>{D.asking=false;NOYAU.SAVE.stars+=first?3:1;updHUD();
  mgSeqMiss=first?0:mgSeqMiss+1;MT.door=D.i+1;save();mgDrawDoor(D,true);
  setTimeout(()=>say(`${D.seq.seq.concat(D.seq.ans).join(', ')} : ${D.seq.rule} !`),200);
  setTimeout(()=>mgDoorDown(D),1600);setObjective()}}),900);
}
function mgDoorDown(D,instant){D.cols.forEach(c=>c.off=true);if(instant){D.g.visible=false;return}
 MSFX.door();NOYAU.camShake=.3;burst(new THREE.Vector3(D.x,D.y+1,D.z),0xb08a7a,40,6);const t0=performance.now();
 const an=()=>{const k=Math.min(1,(performance.now()-t0)/1500);D.g.position.y=D.y-k*4.6;if(k<1)requestAnimationFrame(an);else{D.g.visible=false;
  if(D.i===2){const p=new THREE.Vector3(D.x,D.y+2.2,D.z-3);monGiveCrystal(MG,1,p,'Les trois portes sont ouvertes ! Épreuve 3 : le coffre rare, dans la salle au bout du couloir. Regarde bien les fissures qui brillent !')}
  else say(`La porte s’enfonce dans le sol ! Encore ${2-D.i} porte${2-D.i>1?'s':''}. Attention aux pelotes qui sortent de la chatière !`)}};an()}
let mgYarnT=3;
function mgDoorsUpd(dt){
 if(mgTrial()!==2||NOYAU.state!=='play'||NOYAU.cut)return;const D=mgDoorNext();if(!D||D.asking)return;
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
 if(!mgSimon.on||!mgSimon.show||NOYAU.state!=='play')return;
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
 else{mgSimon.fails++;mgSimon.on=false;MSFX.hiss();NOYAU.SFX.no();floatText('Pfff…',new THREE.Vector3(best.x,H(best.x,best.z)+2,best.z),'#9a8fbf');
  say('Pfff… La lave redurcit ! Ce n’était pas le bon ordre. On recommence, regarde bien.');mgSimon.pend=true;setTimeout(()=>{mgSimon.pend=false;if(mgTrial()===3)mgSimonStart()},3200)}
 return true;
}
function mgSimonWin(){
 const[x,z]=MGW.chest;const p=new THREE.Vector3(x,H(x,z)+1.4,z);NOYAU.SFX.crystal();burst(p,0xff7a1a,40,7);NOYAU.camShake=.3;
 MGW.crustM.scale.multiplyScalar(MT.chest===0?.8:.5);MSFX.stone();
 mgSimon.pend=true;const first=MT.chest===0;say(first?'Crac ! La croûte se fend. Le coffre a un premier cadenas : réponds !':'Crac ! La croûte éclate ! Dernier cadenas du coffre : réponds !');
 setTimeout(()=>askQ({kind:first?'sp':'m',easy:false,title:first?'🔐 Premier cadenas du coffre rare':'🔐 Dernier cadenas du coffre rare',done:ok=>{NOYAU.SAVE.stars+=ok?3:1;updHUD();MT.chest++;save();
  if(MT.chest>=2){mgSimon.pend=false;mgChestOpen()}else{say('Le premier cadenas s’ouvre ! Encore une suite de fissures, un peu plus longue.');setTimeout(()=>{mgSimon.pend=false;if(mgTrial()===3&&MT.chest<2)mgSimonStart()},2600)}
  setObjective()}}),1500);
}
function mgChestOpen(instant){
 MGW.crustM.visible=false;MGW.chestCol.r=1.2;
 if(instant){MGW.lid.rotation.x=-1.6;return}
 const t0=performance.now();NOYAU.SFX.open();const an=()=>{const k=Math.min(1,(performance.now()-t0)/900);MGW.lid.rotation.x=-1.6*k;if(k<1)requestAnimationFrame(an)};an();
 const[x,z]=MGW.chest;const p=new THREE.Vector3(x,H(x,z)+2.2,z);setTimeout(()=>{burst(p,0xc77dff,50,8);burst(p,0xffd27a,40,7);NOYAU.SAVE.stars+=10;updHUD();floatText('+10 ⭐',p.clone().add(new THREE.Vector3(0,1.5,0)),'#ffd23d');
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
     if(yv.t>=1&&!mgYarnBip){mgYarnBip=yarn;yarn.scale.setScalar(.75);floatText('Bip-pouf !',b.clone().add(v(0,1,0)),'#ffa04d');NOYAU.SFX.boing()}
     if(mgYarnBip){yarn.position.copy(bip.position).add(v(0,.42,0));if(Math.random()<dt*8)burst(yarn.position.clone().add(v(0,.4,0)),0x8a8a8a,2,1)}}},
   cam:k=>[HP.clone().addScaledVector(f,-5).addScaledVector(side,3).add(v(0,2.6,0)),HP.clone().addScaledVector(side,.8).add(v(0,1.4,0))]},
  {d:4,on(){say('Hé ! Il prend le casque doré dans sa gueule et il file vers l’est !');MSFX.meow();NOYAU.SFX.no()},
   upd(k,dt){const t=performance.now()/1000;const to=HP.clone().add(v(30,0,6));run(to,dt,k<.2?0:11);mgHelmet.position.copy(C.g.position).add(v(0,1.9,0)).addScaledVector(new THREE.Vector3(Math.sin(C.g.rotation.y),0,Math.cos(C.g.rotation.y)),1.5);C.anim(dt,t,{run:1})},
   cam:k=>[HP.clone().addScaledVector(f,-5).add(v(0,3.4,0)),C.g.position.clone().add(v(0,1.2,0))]},
  {d:3.8,on(){say('Il se cache dans un tunnel de lave secret ! Bip t’emmène à l’entrée. Épreuve 1 : traverse la rivière de lave en sautant de pierre en pierre.')},
   upd(k,dt){const t=performance.now()/1000;C.g.position.set(176,MGW.lavaY,28);C.g.rotation.y=Math.PI/2;mgHelmet.position.set(177.6,MGW.lavaY+1.9,28);C.anim(dt,t,{run:1});
    C.g.position.x=168+k*16;mgHelmet.position.x=C.g.position.x+1.5;C.g.position.y=MGW.lavaY+Math.abs(Math.sin(k*18))*1.2},
   cam:k=>[v(146,MGW.lavaY+7,36),v(168,MGW.lavaY+1,28)],snap:true}
 ],()=>{scene.remove(hole);mgHelmet.visible=false;C.sil(false);MG.s.film=true;save();
  // Bip emmène le chevalier (et le glisseur) à l’entrée du tunnel
  fadeTo(()=>{const ex=147,ez=28;me.p.set(ex,H(ex,ez),ez);me.v.set(0,0,0);me.yaw=Math.PI/2;NOYAU.camYaw=me.yaw+Math.PI;hero.g.position.copy(me.p);
   car.p.set(140,H(140,32)+.6,32);car.yaw=Math.PI/2;car.spd=0;car.col.x=car.p.x;car.col.z=car.p.z;sp.g.position.copy(car.p);sp.g.rotation.set(0,car.yaw,0);MG.start();setObjective()},
   ()=>{setTimeout(()=>{if(NOYAU.state==='play'&&!NOYAU.cut)say('Épreuve 1 : frappe le cristal lumineux sur la pierre avec ton épée. Attention : la lave, ça chauffe les fesses !')},300)});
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
 if(tr===2){const D=mgDoorNext();if(D&&!D.asking&&Math.abs(me.p.z-D.z)<R+1.6&&Math.abs(me.p.x-D.x)<7){me.monHit=true;NOYAU.SFX.hit();burst(D.paw.getWorldPosition(new THREE.Vector3()),0xffa04d,24,5);floatText('Bong !',new THREE.Vector3(D.x,D.y+4.6,D.z+.6),'#ffd27a');openDoorQ(D);return true}}
 if(tr===3&&mgSimonStrike(R))return true;
 if(monSession(MG)===2)for(const o of MGW.ices){if(MT.ice[o.i]||o.asking||!o.g.visible)continue;if(Math.hypot(o.x-me.p.x,o.z-me.p.z)>R+1.8)continue;
  me.monHit=true;o.hits++;o.wob=.6;MSFX.cold();burst(new THREE.Vector3(o.x,o.y+1.2,o.z),0xe6fbff,26,5);floatText(['Crac !','Brrr !','Tchac !'][o.hits%3],new THREE.Vector3(o.x,o.y+2.8,o.z),'#9ff3ff');NOYAU.camShake=.12;
  if(o.hits>=2){o.asking=true;say('Le bloc de neige carbonique se fend ! Réponds pour le ramasser.');
   setTimeout(()=>askQ({kind:o.i===1?'sp':'m',easy:false,title:'❄️ Réponds pour ramasser la neige carbonique !',done:first=>{o.asking=false;NOYAU.SAVE.stars+=first?3:1;updHUD();MT.ice[o.i]=true;save();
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
 if(!fight.on||fight.ph!==1||fight.mode!=='act')return;MF.ret++;const need=AGE()<=6?1:2;NOYAU.SFX.hit();burst(MF.p.clone().add(new THREE.Vector3(0,1.4,0)),0xffa04d,30,6);MGM.wob=.8;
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
    MF.wait-=dt;if(MF.wait<=0&&NOYAU.state==='play'){let n;do n=Math.floor(Math.random()*5);while(n===MF.perch);MF.perch=n;const P=MGW.perches[n];MF.jump={a:MF.p.clone(),b:new THREE.Vector3(P.x,P.y,P.z),t:0,d:.9};MSFX.meow();floatText('Hop !',MF.p.clone().add(new THREE.Vector3(0,3,0)),'#ffa04d')}},
   force(p){if(MF.jump){floatText('Trop tard, il saute !',me.p.clone().add(new THREE.Vector3(0,2.6,0)),'#ffe14d');return}
    const d=Math.hypot(MF.p.x-p.x,MF.p.z-p.z);if(d>10){floatText('Plus près !',me.p.clone().add(new THREE.Vector3(0,2.6,0)),'#ffe14d');return}
    MF.cool++;const need=AGE()<=6?2:3;MGM.setCool(MF.cool/need);MSFX.brr();burst(MF.p.clone().add(new THREE.Vector3(0,1.5,0)),0xeefaff,40,7);floatText('Brrr !',MF.p.clone().add(new THREE.Vector3(0,3.4,0)),'#9ff3ff');MF.wait+=1;
    if(MF.cool>=need){MSFX.atchoum();for(let k=0;k<3;k++)burst(MF.p.clone().add(new THREE.Vector3(0,2,0)),0xffffff,20,5);fightStun('Brrr ! Il est tout gelé… ATCHOUM ! Il éternue des flocons ! Frappe-le vite !')}
    else say(`Il frissonne ! Encore ${need-MF.cool} Élan${need-MF.cool>1?'s':''} !`)}},
  {intro:'Il tousse et crache des pelotes de laine fumantes ! Renvoie-les-lui avec ton épée : il va s’emmêler dedans.',hint:'Renvoie les pelotes à Magmatou avec ton épée',nope:'Renvoie-lui d’abord une pelote !',
   begin(){MF.ret=0;MF.shot=1.5;MGM.setCool(0);const A=mgArena();MF.p.lerp(A,.6);MF.p.y=H(MF.p.x,MF.p.z)},again(){MF.ret=0;MF.shot=1.5;MGM.mood(false)},
   upd(dt,t){const A=mgArena();const tgt=A.clone().add(new THREE.Vector3(Math.sin(t*.4)*3,0,Math.cos(t*.4)*3));MF.p.lerp(tgt,Math.min(1,dt*.8));MF.p.y=H(MF.p.x,MF.p.z);
    MF.shot-=dt;if(MF.shot<=0&&NOYAU.state==='play'&&mgYarn.filter(y=>!y.back).length<2){MF.shot=AGE()<=6?4.2:3.2;MSFX.cough();MGM.wob=.4;
     setTimeout(()=>{if(!fight.on||fight.ph!==1||fight.mode!=='act')return;const p=MF.p.clone().add(new THREE.Vector3(0,.5,0));const d=me.p.clone().sub(p);p.addScaledVector(d.clone().setY(0).normalize(),1.8);
      mgSpawnYarn(p,d,AGE()<=6?3.4:4.4);floatText('PTOU !',p.clone().add(new THREE.Vector3(0,2,0)),'#ffa04d')},600)}},
   strike(R){return mgYarnStrike(R)}},
  {intro:'Il court en rond ! Quand il s’arrête pour faire sa toilette, attrape le bout de sa queue qui brille : frappe-le avec ton épée !',hint:'Frappe le bout de sa queue quand il fait sa toilette',nope:'Attrape d’abord sa queue !',
   begin(){MF.grab=0;MF.lick=false;MF.lickT=3;const A=mgArena();MF.ang=Math.atan2(MF.p.x-A.x,MF.p.z-A.z)},again(){MF.grab=0;MF.lick=false;MF.lickT=2.5},
   upd(dt,t){const A=mgArena();MF.lickT-=dt;
    if(MF.lick){if(MF.lickT<=0){MF.lick=false;MF.lickT=AGE()<=6?3:3.6;floatText('Zoum !',MF.p.clone().add(new THREE.Vector3(0,3,0)),'#ffa04d')}}
    else{MF.ang+=dt*(AGE()<=6?.45:.6);const x=A.x+Math.sin(MF.ang)*7,z=A.z+Math.cos(MF.ang)*7;MF.p.lerp(new THREE.Vector3(x,H(x,z),z),Math.min(1,dt*3));MGM.g.rotation.y=MF.ang+Math.PI/2;
     if(MF.lickT<=0&&NOYAU.state==='play'){MF.lick=true;MF.lickT=AGE()<=6?4.5:3.4;floatText('Slurp, slurp…',MF.p.clone().add(new THREE.Vector3(0,3,0)),'#ffd27a')}}
    MGM.tip.material.opacity=MF.lick?.5+Math.sin(t*12)*.3:.25},
   strike(R){const tp=MGM.tail[6].getWorldPosition(new THREE.Vector3());const d=Math.hypot(tp.x-me.p.x,tp.z-me.p.z);if(d>R+1.4)return false;if(me.monHit)return true;me.monHit=true;
    if(!MF.lick){floatText('Trop vite !',tp.clone().add(new THREE.Vector3(0,1.5,0)),'#ffe14d');return true}
    MF.grab++;const need=AGE()<=6?1:2;MSFX.meow();burst(tp,0xff9a3a,30,6);floatText('Attrapée !',tp.clone().add(new THREE.Vector3(0,1.5,0)),'#ffd27a');NOYAU.camShake=.2;MF.lick=false;MF.lickT=1.5;
    if(MF.grab>=need){MGM.mood(true);setTimeout(()=>MSFX.mrrr(),300);fightStun('Hi hi hi ! Ça le chatouille ! Il se roule par terre en riant. Frappe-le vite !')}
    else say('Il saute en l’air : Miaou ! Encore une fois, quand il refait sa toilette.');return true}}
 ],
 win(done){
  mgClearYarn();MGM.stars.visible=false;MGM.mood(true);MGM.setCool(0);MGM.g.scale.setScalar(1);MSFX.mrrr();
  const p=MF.p.clone().add(new THREE.Vector3(0,2,0));burst(p,0xff9ec4,50,6);burst(p,0xffa04d,30,5);bigText('Gagné !');
  MG.s.friend=true;MG.s.date=today();NOYAU.SAVE.stars+=25;save();updHUD();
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
    if(k>.92&&mgHelmet.visible){mgHelmet.visible=false;giveCostume('pilotedor');NOYAU.SFX.crystal();burst(K().add(v(0,2.2,0)),0xffd23d,60,7);bigText('Casque doré !')}},
   cam:k=>[K().lerp(C,.5).add(v(MGW.fwd.x*-8,4,MGW.fwd.z*-8)).add(v(MGW.fwd.z*4,0,-MGW.fwd.x*4)),K().lerp(C,.5).add(v(0,1.8,0))],snap:true},
  {d:5,on(){NOYAU.SFX.win();for(let i=0;i<4;i++)setTimeout(()=>{const q=K().add(v(Math.sin(i*1.7)*4,6+i,Math.cos(i*1.7)*4));burst(q,[0xffd23d,0xff7a1a,0xc77dff,0x9ff3ff][i],60,9);NOYAU.SFX.poof()},i*700);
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
 if(tr===3&&!mgSimon.on&&!mgSimon.pend&&MT.chest<2&&NOYAU.state==='play'&&!NOYAU.cut&&Math.hypot(me.p.x-MGW.chest[0],me.p.z-MGW.chest[1])<6.5)mgSimonStart();
 // les blocs de neige carbonique fument
 for(const o of MGW.ices){if(!o.g.visible)continue;o.mist.scale.set(1+Math.sin(t*2+o.i)*.1,.5,1+Math.cos(t*2+o.i)*.1);if(o.wob>0){o.wob-=dt;o.b.rotation.z=Math.sin(o.wob*30)*.1*o.wob}}
 // le repaire
 const L=MGW.lair;if(!MG.s.friend&&!fight.on)L.setSlots(monCrys(MG));L.glow.material.opacity=.18+Math.sin(t*3)*.08;
 MGW.perches.forEach((P,i)=>P.top.material.opacity=.5+Math.sin(t*2+i)*.2);
 if(MG.s.film&&!MG.s.friend&&!fight.on&&NOYAU.state==='play'&&!NOYAU.cut&&monSession(MG)===2&&!mgIceNext()){const A=mgArena();if(Math.hypot(me.p.x-A.x,me.p.z-A.z)<12)fightStart(MG)}
 if(film.on||fight.on)return;
 // Magmatou fait la sieste devant son repaire (en boule), ou joue devant, une fois ami
 if(MG.s.film&&!MG.s.friend){MGM.anim(dt,t,{curl:true});mgZ-=dt;const d=Math.hypot(me.p.x-L.x,me.p.z-L.z);if(mgZ<=0&&d<34&&NOYAU.state==='play'){mgZ=2.8;const sl=monSession(MG)<2;floatText(sl?'Ron… ron… z z z':'Miaou ?',MGM.g.position.clone().add(new THREE.Vector3(0,3.4,0)),'#ffa04d');if(d<20)sl?MSFX.mrrr():MSFX.meow()}}
 else if(MG.s.friend){mgIdle+=dt;const a=t*.45;const h=L.front;const x=h[0]+L.fwd.x*2+Math.sin(a)*2.2,z=h[1]+L.fwd.z*2+Math.cos(a)*2.2;const pp=MGM.g.position;
  MGM.g.rotation.y+=angDiff(MGM.g.rotation.y,Math.atan2(x-pp.x,z-pp.z))*Math.min(1,dt*3);pp.set(x,H(x,z),z);MGM.anim(dt,t,{run:.5});
  if(mgIdle>12&&NOYAU.state==='play'&&Math.hypot(me.p.x-pp.x,me.p.z-pp.z)<24){mgIdle=0;MSFX.mrrr();floatText(pick(['Ron ron !','Miaou !','Keuh… PTOU ! Oups.']),pp.clone().add(new THREE.Vector3(0,3.2,0)),'#ffa04d')}}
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

/* ---------------- src/m06_ronflor.js ---------------- */
/* ---------- Le modèle : un géant en pyjama étoilé, avec un bonnet de nuit ---------- */
const RF_SIL=new THREE.MeshBasicMaterial({color:0x14121c});
function makeRonflor(){
 const g=new THREE.Group();const lie=new THREE.Group();g.add(lie);const B=new THREE.Group();lie.add(B);const parts=[];
 const pj=new THREE.MeshLambertMaterial({color:0x6a5acd,flatShading:true}),skin=new THREE.MeshLambertMaterial({color:0x9fd8c8,flatShading:true});
 const add=(geo,mat,x,y,z,par)=>{const o=mesh(geo,mat,x,y,z,par||B);parts.push([o,mat]);return o};
 const legs=[-1,1].map(s=>{const l=new THREE.Group();l.position.set(1*s,1.9,0);B.add(l);add(new THREE.CylinderGeometry(.75,.8,1.9,10),pj,0,-.95,0,l);add(new THREE.SphereGeometry(.85,10,8),skin,0,-1.85,.35,l).scale.set(1,.6,1.4);return l});
 const torso=add(new THREE.SphereGeometry(2.5,16,12),pj,0,3.6,0);torso.scale.set(1,1.08,.95);
 const dotM=new THREE.MeshBasicMaterial({color:0xffe14d});
 for(let i=0;i<9;i++){const a=-1+i*.25,b=Math.sin(i*2.1)*.7;const st=new THREE.Mesh(starGeo,dotM);st.scale.setScalar(.22);st.position.set(Math.sin(a)*2.3,3.6+b*1.6,Math.cos(a)*2.25);st.lookAt(0,3.6+b*1.6,9);torso.parent.add(st);parts.push([st,dotM])}
 const arms=[-1,1].map(s=>{const a=new THREE.Group();a.position.set(2.35*s,4.7,0);B.add(a);add(new THREE.CylinderGeometry(.55,.6,2.6,10),pj,0,-1.3,0,a);add(new THREE.SphereGeometry(.7,10,8),skin,0,-2.7,0,a);a.rotation.z=.25*s;return a});
 const head=new THREE.Group();head.position.set(0,6.9,0);B.add(head);
 add(new THREE.SphereGeometry(1.65,16,12),skin,0,0,0,head);
 for(const s of[-1,1])add(new THREE.SphereGeometry(.42,8,6),skin,1.6*s,0,0,head);
 const nose=add(new THREE.SphereGeometry(.5,12,8),new THREE.MeshLambertMaterial({color:0xff9aa8}),0,-.05,1.6,head);
 const lids=[-1,1].map(s=>{const l=add(new THREE.TorusGeometry(.32,.07,6,12,Math.PI),lam(0x2a2040),.6*s,.45,1.45,head);l.rotation.z=Math.PI;return l});
 const eyes=[-1,1].map(s=>{const e=new THREE.Mesh(new THREE.SphereGeometry(.38,12,8),lam(0xffffff));e.position.set(.6*s,.45,1.38);head.add(e);const p=new THREE.Mesh(new THREE.SphereGeometry(.17,8,6),new THREE.MeshBasicMaterial({color:0x1a1030}));p.position.set(0,0,.3);e.add(p);e.visible=false;parts.push([e,e.material]);return e});
 const mouth=add(new THREE.SphereGeometry(.38,12,8),new THREE.MeshBasicMaterial({color:0x5a1a3a}),0,-.75,1.45,head);mouth.scale.set(1,.35,.5);
 // le bonnet de nuit, avec son pompon
 const cap=new THREE.Group();cap.position.set(0,1.1,-.2);cap.rotation.x=-.5;head.add(cap);
 add(new THREE.ConeGeometry(1.45,3,12),new THREE.MeshLambertMaterial({color:0xe23b4e,flatShading:true}),0,1.4,0,cap);
 add(new THREE.TorusGeometry(1.45,.32,8,18),lam(0xfff4e0),0,0,0,cap).rotation.x=Math.PI/2;
 const pom=add(new THREE.SphereGeometry(.5,10,8),lam(0xfff4e0),0,3,0,cap);
 const stars=new THREE.Group();stars.position.y=2.6;head.add(stars);stars.visible=false;
 for(let i=0;i<5;i++){const s=new THREE.Mesh(starGeo,starMat);s.scale.setScalar(.5);const a=i*Math.PI*2/5;s.position.set(Math.sin(a)*1.6,0,Math.cos(a)*1.6);stars.add(s)}
 const nb=new THREE.Mesh(new THREE.SphereGeometry(1,14,10),new THREE.MeshLambertMaterial({color:0xbfe9ff,emissive:0x2a5a78,transparent:true,opacity:.55}));nb.position.set(0,-.2,2.2);nb.scale.setScalar(.01);nb.visible=false;head.add(nb);
 const C={g,lie,B,legs,arms,head,torso,nose,lids,eyes,mouth,cap,pom,stars,nb,parts,pj,skin,wob:0,lieK:0,open:0};
 C.sil=on=>parts.forEach(([o,m])=>o.material=on?RF_SIL:m);
 C.setLie=k=>{C.lieK=k;lie.rotation.x=-Math.PI/2*k;lie.position.y=2.35*k;B.position.y=-3.6*k};
 C.setEyes=k=>{C.open=k;eyes.forEach(e=>{e.visible=k>0;e.scale.set(1,Math.max(.15,k),1)});lids.forEach(l=>l.visible=k<.99)};
 C.anim=(dt,t,o={})=>{
  if(C.wob>0){C.wob-=dt;B.rotation.z=Math.sin(C.wob*25)*.12*C.wob}else B.rotation.z*=.9;
  const br=o.snore!=null?o.snore:(.5+.5*Math.sin(t*1.6));// respiration : le ventre gonfle
  torso.scale.set(1+br*.06,1.08+br*.05,.95+br*.12);mouth.scale.set(1,.25+(o.yawn?1.4:br*.5),.5);
  const w=o.walk?t*3.2:0;legs.forEach((l,i)=>l.rotation.x=o.walk?Math.sin(w+(i?Math.PI:0))*.45:0);
  arms.forEach((a,i)=>{const s=i?1:-1;if(o.sleepwalk){a.rotation.x=-1.45+Math.sin(t*2+i)*.06;a.rotation.z=.08*s}else if(o.hug){a.rotation.x=-1.2;a.rotation.z=-.55*s}else if(o.wave&&i){a.rotation.x=0;a.rotation.z=2.4+Math.sin(t*7)*.35}else{a.rotation.x=o.walk?-Math.sin(w+(i?Math.PI:0))*.35:0;a.rotation.z=.25*s}});
  B.position.y=-3.6*C.lieK+(o.walk?Math.abs(Math.sin(w))*.25:0)+(o.hop?Math.abs(Math.sin(t*7))*.8:0);
  cap.rotation.z=Math.sin(t*1.3)*.15;
  eyes.forEach((e,i)=>{e.children[0].position.x=o.dizzy?Math.sin(t*9+i*2)*.12:0});
  stars.visible=!!o.dizzy;stars.rotation.y+=dt*3;
 };
 C.setLie(0);C.setEyes(0);
 return C;
}
const RFM=makeRonflor();scene.add(RFM.g);RFM.g.visible=false;

/* ---------- Le gros coussin de Bip (volé, puis rendu : coussin-trampoline de la base) ---------- */
function makeCushion(s){
 const g=new THREE.Group();const m=new THREE.MeshLambertMaterial({color:0xff8fc8,flatShading:true});
 const c=mesh(new THREE.SphereGeometry(1.2*s,16,10),m,0,.45*s,0,g);c.scale.set(1.25,.42,1.25);
 for(const[x,z]of[[-1,-1],[1,-1],[-1,1],[1,1]])mesh(new THREE.SphereGeometry(.18*s,8,6),lam(0xffe14d),x*1.05*s,.45*s,z*1.05*s,g);
 const st=new THREE.Mesh(starGeo,starMat);st.scale.setScalar(.35*s);st.position.y=.95*s;st.rotation.x=-Math.PI/2;g.add(st);
 return g;
}
const rfCush=makeCushion(1.3);scene.add(rfCush);rfCush.visible=false;
const RT=RF.s.tr;
const rfTrial=()=>!RF.s.film||RF.s.friend?0:!RF.s.crys[0]?1:!RF.s.crys[1]?2:!RF.s.crys[2]?3:0;

/* ---------- Le décor : le volcan en trois étages, les tremplins, le sommet ---------- */
const RFW={V:[-148,4],tiers:[],pads:[],rocks:[],stones:[],spots:[],robots:[],zs:[],rings:[]};
const rfAt=(a,r,y)=>new THREE.Vector3(RFW.V[0]+Math.sin(a)*r,y,RFW.V[1]+Math.cos(a)*r);
if(IS_MARS){
 const[vx,vz]=RFW.V;
 // on enlève les rochers naturels autour du volcan
 {const inZ=(x,z)=>Math.hypot(x-vx,z-vz)<40;for(const c of COL)if(inZ(c.x,c.z)&&!c.id)c.off=true;
  const im=scene.children.find(o=>o.isInstancedMesh&&o.count===340);
  if(im){const m=new THREE.Matrix4(),p=new THREE.Vector3(),q=new THREE.Quaternion(),sc=new THREE.Vector3();for(let i=0;i<im.count;i++){im.getMatrixAt(i,m);m.decompose(p,q,sc);if(inZ(p.x,p.z)){sc.set(0,0,0);m.compose(p,q,sc);im.setMatrixAt(i,m)}}im.instanceMatrix.needsUpdate=true}}
 let y0=-1e9,ymin=1e9;for(let a=0;a<Math.PI*2;a+=.2)for(let r=0;r<=29;r+=3){const h=H(vx+Math.sin(a)*r,vz+Math.cos(a)*r);y0=Math.max(y0,h);ymin=Math.min(ymin,h)}
 RFW.y0=y0;
 const cols=[0x9a3d1e,0xa8471f,0xb9562a],tops=[0xc8693a,0xd07848,0xd98a5a];
 [[27,3.5],[19,8],[13.5,12.5]].forEach(([r,h],i)=>{const top=y0+h,bot=ymin-3;const g=new THREE.Group();g.position.set(vx,0,vz);scene.add(g);
  const cyl=mesh(new THREE.CylinderGeometry(r,r+1.6,top-bot,12+i*2),lam(cols[i],{flatShading:true}),0,(top+bot)/2,0,g);cyl.rotation.y=i*.3;
  const lid=new THREE.Mesh(new THREE.CircleGeometry(r-.05,12+i*2),lam(tops[i],{flatShading:true}));lid.rotation.x=-Math.PI/2;lid.rotation.z=i*.3;lid.position.y=top+.02;lid.receiveShadow=true;g.add(lid);
  const col=addCol(vx,vz,r+.2);col.top=top;PLATS.push({x:vx,z:vz,r:r-.3,top});
  // coulées de lave froide (décor) sur la paroi
  for(let k=0;k<5;k++){const a=k*1.3+i;const st=mesh(new THREE.BoxGeometry(1.2,h>5?4.6:4.4,.3),lam(0x5a2a1a,{flatShading:true}),Math.sin(a)*(r+.75),top-2.2,Math.cos(a)*(r+.75),g);st.rotation.y=a}
  RFW.tiers.push({r,top,g})});
 // le cratère : un bord de rochers et de la vapeur
 const T3=RFW.tiers[2];
 {const rim=mesh(new THREE.TorusGeometry(13.2,.7,6,24),lam(0x8a3418,{flatShading:true}),vx,T3.top+.2,vz,scene);rim.rotation.x=Math.PI/2;
  RFW.steam=[];for(let i=0;i<6;i++){const s=new THREE.Mesh(new THREE.SphereGeometry(1.2,10,8),glowM(0xffffff,.0));s.position.set(vx,T3.top+1,vz);scene.add(s);RFW.steam.push({m:s,t:i*.4,v:new THREE.Vector3()})}}
 // tremplins en spirale (un par étage), chacun bloqué par une pierre ponce
 RFW.ang=[Math.PI/2,Math.PI/2+1.7,Math.PI/2+3.4];
 const padR=[31,23,16],landR=[23,16,9.5];
 RFW.ang.forEach((a,i)=>{const p0=rfAt(a,padR[i],0);const y=i===0?H(p0.x,p0.z):RFW.tiers[i-1].top;
  const g=new THREE.Group();g.position.set(p0.x,y,p0.z);scene.add(g);
  mesh(new THREE.CylinderGeometry(1.4,1.6,.35,20),lam(0x3b2f7a),0,.17,0,g);const top=new THREE.Mesh(new THREE.CylinderGeometry(1.2,1.2,.08,20),glowM(0x52f06b));top.position.y=.38;g.add(top);
  for(let k=0;k<3;k++){const r=new THREE.Mesh(new THREE.TorusGeometry(.9+k*.25,.04,6,24),glowM(0x52f06b,.4));r.rotation.x=Math.PI/2;r.position.y=.6+k*.5;g.add(r)}
  const L=rfAt(a+(i===2?0:.12),landR[i],RFW.tiers[i].top);
  const pad={x:p0.x,z:p0.z,y,g,top,target:{x:L.x,z:L.z,y:L.y},cd:1e9,rf:i};pads.push(pad);
  // la pierre ponce (légère, pleine de trous)
  const rg=new THREE.Group();rg.position.set(p0.x,y,p0.z);scene.add(rg);
  const rm=new THREE.MeshLambertMaterial({color:0xd8c3a5,flatShading:true});const rk=mesh(new THREE.DodecahedronGeometry(1.5,0),rm,0,1.4,0,rg);
  for(let k=0;k<7;k++){const h=new THREE.Mesh(new THREE.SphereGeometry(.22,6,5),lam(0x6a5040));const aa=k*.9;h.position.set(Math.sin(aa)*1.3,.4+Math.cos(aa*1.7)*.8,Math.cos(aa)*1.3);rk.add(h)}
  const rcol=addCol(p0.x,p0.z,1.6);if(i>0)rcol.top=y+2.8;
  RFW.pads.push(pad);RFW.rocks.push({g:rg,rk,col:rcol,x:p0.x,z:p0.z,y,i,asking:false,wob:0})});
 RFW.landTop=rfAt(RFW.ang[2],9.5,T3.top);
 // Ronflor dort au centre, la tête tournée vers ce côté
 RFW.aH=RFW.ang[2]+1.25;
 // les trois capteurs du sismomètre (épreuve 3), de plus en plus près de sa tête
 RFW.spots=[[RFW.aH-.55,11.6],[RFW.aH-.3,9.4],[RFW.aH-.1,7.4]].map(([a,r],i)=>{const p=rfAt(a,r,T3.top);const g=new THREE.Group();g.position.copy(p);scene.add(g);
  const ring=new THREE.Mesh(new THREE.TorusGeometry(1.4,.08,6,24),glowM(0x52f06b,.8));ring.rotation.x=Math.PI/2;ring.position.y=.08;g.add(ring);
  const disc=new THREE.Mesh(new THREE.CircleGeometry(1.35,20),new THREE.MeshBasicMaterial({color:0x52f06b,transparent:true,opacity:.15,depthWrite:false}));disc.rotation.x=-Math.PI/2;disc.position.y=.05;g.add(disc);
  const sen=new THREE.Group();g.add(sen);sen.visible=false;
  mesh(new THREE.SphereGeometry(.55,14,8,0,Math.PI*2,0,Math.PI/2),lam(0xd9dde8),0,.25,0,sen);mesh(new THREE.CylinderGeometry(.75,.8,.25,14),lam(0xb58a4a),0,.12,0,sen);
  const led=new THREE.Mesh(new THREE.SphereGeometry(.12,8,6),glowM(0x52f06b));led.position.set(0,.85,0);sen.add(led);
  return{g,ring,disc,sen,led,x:p.x,z:p.z,i}});
 // l’écran du sismomètre (au-dessus du dernier capteur)
 {const cv=document.createElement('canvas');cv.width=256;cv.height=96;const tex=new THREE.CanvasTexture(cv);
  const scr=new THREE.Mesh(new THREE.PlaneGeometry(2.8,1.05),new THREE.MeshBasicMaterial({map:tex,transparent:true,side:THREE.DoubleSide}));
  const s3=RFW.spots[2];scr.position.set(s3.x,T3.top+2.6,s3.z);scr.visible=false;scene.add(scr);RFW.scr={m:scr,cv,tex,hist:new Array(64).fill(0)}}
 // les pierres chantantes (session 2) : une par étage
 RFW.stones=[[RFW.ang[0]+.7,23.5,0],[RFW.ang[1]+.7,16.5,1],[RFW.ang[2]-1.1,10.5,2]].map(([a,r,t],i)=>{const p=rfAt(a,r,RFW.tiers[t].top);const g=new THREE.Group();g.position.copy(p);scene.add(g);
  const m=new THREE.MeshLambertMaterial({color:0x7a6a9a,emissive:0x1a1030,flatShading:true});const s=mesh(new THREE.OctahedronGeometry(.9,0),m,0,1.1,0,g);s.scale.y=1.6;
  const halo=new THREE.Mesh(new THREE.SphereGeometry(1.5,12,8),glowM(0xc77dff,0));halo.position.y=1.2;g.add(halo);
  const col=addCol(p.x,p.z,.9);col.top=p.y+2.5;
  return{g,s,m,halo,x:p.x,z:p.z,y:p.y,i,asking:false,wob:0}});
 // la pierre-carillon (phase 1 du combat), devant sa tête
 {const p=rfAt(RFW.aH,9.2,T3.top);const g=new THREE.Group();g.position.copy(p);scene.add(g);g.visible=false;
  const m=new THREE.MeshLambertMaterial({color:0xffd27a,emissive:0x5a3a00,flatShading:true});mesh(new THREE.CylinderGeometry(.9,1.1,1.2,8),m,0,.6,0,g);
  const ring=new THREE.Mesh(new THREE.TorusGeometry(1,.09,6,28),glowM(0xffe14d,.9));ring.rotation.x=Math.PI/2;ring.position.y=1.25;g.add(ring);
  RFW.bell={g,m,ring,x:p.x,z:p.z,y:p.y}}
 // la bulle de sommeil (le « repaire ») : les trois cristaux la font éclater
 {const g=new THREE.Group();g.position.set(vx,T3.top,vz);scene.add(g);
  const bub=new THREE.Mesh(new THREE.SphereGeometry(7,20,14),new THREE.MeshLambertMaterial({color:0xc9b8ff,emissive:0x3a2a6a,transparent:true,opacity:.28,depthWrite:false}));bub.position.y=2.5;g.add(bub);
  const slots=[-1,0,1].map(k=>{const s=new THREE.Mesh(new THREE.OctahedronGeometry(.45),new THREE.MeshLambertMaterial({color:0x6a7a8a,emissive:0x111111}));s.scale.y=1.4;g.add(s);return{s,k}});
  const glow=new THREE.Mesh(new THREE.SphereGeometry(1.4,12,8),glowM(0xc77dff,.25));glow.position.y=10;g.add(glow);
  const col=addCol(vx,vz,7.2);col.top=T3.top+9;
  const fr=RFW.landTop;const L={g,door:g,slab:bub,slots:slots.map(o=>o.s),glow,x:vx,z:vz,y:T3.top,face:RFW.ang[2],fwd:new THREE.Vector3(Math.sin(RFW.ang[2]),0,Math.cos(RFW.ang[2])),col,front:[fr.x,fr.z],open:false};
  L.setSlots=n=>slots.forEach((o,i)=>{o.s.material.color.setHex(i<n?0xffd27a:0x6a7a8a);o.s.material.emissive.setHex(i<n?0xa05a10:0x111111)});
  L.openDoor=instant=>{if(L.open&&!instant)return;L.open=true;col.off=true;if(instant){g.visible=false;return}
   MSFX.bubble();NOYAU.SFX.poof();burst(new THREE.Vector3(vx,T3.top+3,vz),0xc9b8ff,80,10);burst(new THREE.Vector3(vx,T3.top+3,vz),0xffffff,40,7);
   const t0=performance.now();const an=()=>{const k=Math.min(1,(performance.now()-t0)/500);bub.scale.setScalar(1+k*.3);bub.material.opacity=.28*(1-k);if(k<1)requestAnimationFrame(an);else g.visible=false};an()};
  L.close=()=>{L.open=false;col.off=false;g.visible=true;bub.scale.setScalar(1);bub.material.opacity=.28};
  RFW.lair=L;RF.lair=L}
 // des Ronchonbots endormis autour du volcan : ils sautent à chaque ronflement (le gag !)
 [[RFW.ang[0]-.35,34,-1],[RFW.ang[0]+.4,36,-1],[RFW.ang[0]+1.2,24,0],[RFW.ang[1]+1.1,23,0],[RFW.ang[1]+1.2,16,1],[RFW.ang[2]+2.6,40,-1]].forEach(([a,r,t],i)=>{
  const p=rfAt(a,r,0);p.y=t<0?H(p.x,p.z):RFW.tiers[t].top;const R=makeRobot();R.g.position.copy(p);R.g.rotation.y=a+Math.PI+(i%2?.4:-.4);scene.add(R.g);
  RFW.robots.push({R,p,base:p.y,vy:0,air:false,i})});
 // le coussin-trampoline de la base (récompense)
 {const bx=-24,bz=-21;const g=makeCushion(2);g.position.set(bx,H(bx,bz),bz);scene.add(g);g.visible=false;
  const pl={x:bx,z:bz,r:2.6,top:-999};PLATS.push(pl);RFW.tramp={g,pl,x:bx,z:bz,y:H(bx,bz),cd:0,sq:0}}
}
const T3top=()=>RFW.tiers[2].top;
const rfOnTop=()=>Math.hypot(me.p.x-RFW.V[0],me.p.z-RFW.V[1])<RFW.tiers[2].r+.3&&me.p.y>T3top()-1.2;
const rfNear=r=>Math.hypot(me.p.x-RFW.V[0],me.p.z-RFW.V[1])<r;
const rfCenter=()=>new THREE.Vector3(RFW.V[0],T3top(),RFW.V[1]);

/* ---------- Le grand ronflement (toutes les quelques secondes) ---------- */
let rfSnoreT=4;
function rfRobotsHop(k){for(const o of RFW.robots){if(!o.air){o.air=true;o.vy=(5+Math.random()*3)*k;if(Math.random()<.45)floatText(pick(['Waaah !','Bip ?!','Hiii !','Boing !']),o.p.clone().add(new THREE.Vector3(0,2.2,0)),'#fff')}}}
function rfSteam(n){for(const s of RFW.steam.slice(0,n)){s.t=0;s.m.position.set(RFW.V[0]+(Math.random()-.5)*3,T3top()+1,RFW.V[1]+(Math.random()-.5)*3);s.v.set((Math.random()-.5)*1.5,3+Math.random()*2,(Math.random()-.5)*1.5);s.m.scale.setScalar(.6)}}
function rfSnore(){
 const d=Math.hypot(me.p.x-RFW.V[0],me.p.z-RFW.V[1]);if(d<90)MSFX.ronf();rfSteam(6);rfRobotsHop(1);
 const c=rfCenter().add(new THREE.Vector3(0,6,0));if(d<120)floatText('RRRON… PSCHHH !',c,'#ffd27a');
 if(d<70){NOYAU.camShake=Math.max(NOYAU.camShake,d<36?.5:.25)}
 // les secousses font sauter le chevalier (sans jamais de mal)
 if(d<31&&me.ground&&NOYAU.state==='play'&&!me.car&&!(rfTrial()===3&&rfOnTop())){me.v.y=Math.max(me.v.y,5);me.ground=false;floatText('Hop !',me.p.clone().add(new THREE.Vector3(0,2.3,0)),'#ffd27a');
  if(!RT.shakeSaid){RT.shakeSaid=true;save();setTimeout(()=>say('Ouh là ! Quand Ronflor ronfle, tout le volcan tremble… et les Ronchonbots sautent en l’air ! Ha ha !'),400)}}
 if(rfTrial()===2&&!rfShard&&RT.shards<3&&d<75)setTimeout(rfLaunchShard,500);
}

/* ---------- Épreuve 1 : l’escalade (3 tremplins, 3 pierres ponces) ---------- */
const RF_K1=['m','sp','m'],RF_K3=['sp','m','m'],RF_KN=['m','sp','m'];
function rfRockHit(o){
 o.asking=true;o.wob=.5;NOYAU.SFX.hit();burst(new THREE.Vector3(o.x,o.y+1.4,o.z),0xd8c3a5,24,5);floatText('Toc !',new THREE.Vector3(o.x,o.y+3.4,o.z),'#ffd27a');
 say(o.i===0?'Une pierre ponce bloque le tremplin ! Elle est pleine de petits trous, c’est de la lave refroidie. Réponds pour la pousser !':'Encore une pierre ponce sur le tremplin ! Réponds pour la faire rouler.');
 setTimeout(()=>askQ({kind:RF_K1[o.i],easy:false,title:`🦘 Pierre ponce ${o.i+1}/3 : réponds pour libérer le tremplin !`,done:first=>{o.asking=false;NOYAU.SAVE.stars+=first?3:1;updHUD();
  RT.pads=o.i+1;save();rfRockRoll(o);setObjective()}}),900);
}
function rfRockRoll(o,instant){
 const pad=RFW.pads[o.i];o.col.off=true;if(instant){o.g.visible=false;pad.cd=0;return}
 const out=new THREE.Vector3(o.x-RFW.V[0],0,o.z-RFW.V[1]).normalize();const p0=o.g.position.clone();const t0=performance.now();MSFX.stone();
 const an=()=>{const k=Math.min(1,(performance.now()-t0)/1300);o.g.position.copy(p0).addScaledVector(out,k*9);const gy=k<.35?o.y:H(o.g.position.x,o.g.position.z);o.g.position.y=lerp(o.g.position.y,gy,.3)+Math.abs(Math.sin(k*12))*(1-k)*1.2;o.rk.rotation.x+=.25;o.rk.rotation.z+=.1;
  if(k<1)requestAnimationFrame(an);else{burst(o.g.position.clone().add(new THREE.Vector3(0,1,0)),0xd8c3a5,30,5);NOYAU.SFX.poof();o.g.visible=false}};an();
 floatText('Boum, badaboum !',p0.clone().add(new THREE.Vector3(0,3,0)),'#ffd27a');
 setTimeout(()=>{pad.cd=0;burst(new THREE.Vector3(pad.x,pad.y+.6,pad.z),0x52f06b,30,5);NOYAU.SFX.unlock();
  say(o.i<2?'Le tremplin est libre ! Saute dessus pour monter à l’étage suivant.':'Le dernier tremplin est libre ! Saute jusqu’au sommet du volcan !')},700);
}

/* ---------- Épreuve 2 : les éclats de cristal qui s’enfuient ---------- */
let rfShard=null;
function rfMakeShard(){const g=new THREE.Group();const m=new THREE.MeshLambertMaterial({color:0xffd27a,emissive:0xa05a10,flatShading:true});
 for(let k=0;k<3;k++){const c=mesh(new THREE.OctahedronGeometry(.32+k*.06),m,(k-1)*.28,.3+k*.1,0,g);c.scale.y=1.7;c.rotation.z=(k-1)*.4}
 const h=new THREE.Mesh(new THREE.SphereGeometry(1.1,10,8),glowM(0xffd27a,.3));h.position.y=.4;g.add(h);
 // de petits pieds qui courent (c’est un éclat très peureux !)
 for(const s of[-1,1])mesh(new THREE.SphereGeometry(.14,6,5),lam(0x3b2f7a),.2*s,-.15,0,g);
 return g}
function rfLaunchShard(){
 if(rfShard||rfTrial()!==2||RT.shards>=3)return;
 const a0=Math.atan2(me.p.x-RFW.V[0],me.p.z-RFW.V[1]);const a=a0+(Math.random()-.5)*1.6;const r=37+Math.random()*7;
 const to=rfAt(a,r,0);to.y=H(to.x,to.z);const from=rfCenter().add(new THREE.Vector3(0,2,0));
 const g=rfMakeShard();g.position.copy(from);scene.add(g);rfShard={g,from,to,t:0,st:'fly',hop:0};MSFX.ptou&&MSFX.ptou();burst(from,0xffd27a,30,6);
 floatText('Pschhh… un éclat !',from.clone().add(new THREE.Vector3(0,3,0)),'#ffd27a');
 if(RT.shards===0)say('Le ronflement a fait sauter un éclat de cristal ! Il s’enfuit sur ses petits pieds… Attrape-le !');
}
function rfShardUpd(dt){
 const S=rfShard;if(!S)return;
 if(S.st==='fly'){S.t=Math.min(1,S.t+dt/1.8);S.g.position.lerpVectors(S.from,S.to,S.t);S.g.position.y+=Math.sin(S.t*Math.PI)*12;S.g.rotation.y+=dt*8;if(S.t>=1){S.st='run';burst(S.g.position.clone(),0xd8a070,20,4);NOYAU.SFX.boing()}return}
 if(NOYAU.state!=='play')return;
 const p=S.g.position;const dx=p.x-me.p.x,dz=p.z-me.p.z,d=Math.hypot(dx,dz);
 S.hop+=dt*10;
 if(d<8&&d>.01){const sp=AGE()<=6?2.3:3.3;let nx=p.x+dx/d*sp*dt,nz=p.z+dz/d*sp*dt;
  // il reste autour du volcan
  const rx=nx-RFW.V[0],rz=nz-RFW.V[1],rr=Math.hypot(rx,rz);const rc=clamp(rr,34,52);nx=RFW.V[0]+rx/rr*rc;nz=RFW.V[1]+rz/rr*rc;
  if(rr>51.5||rr<34.5){const t=new THREE.Vector3(-rz/rr,0,rx/rr);const sg=t.x*dx+t.z*dz>0?1:-1;nx+=t.x*sg*sp*dt;nz+=t.z*sg*sp*dt}
  p.x=nx;p.z=nz;S.g.rotation.y=Math.atan2(dx,dz);if(Math.random()<dt*2)floatText(pick(['Hiii !','Pas moi !','Zoum !']),p.clone().add(new THREE.Vector3(0,1.8,0)),'#ffd27a')}
 p.y=H(p.x,p.z)+.3+Math.abs(Math.sin(S.hop))*(d<8?.5:.15);
 if(d<1.7&&Math.abs(me.p.y-p.y)<2.6)rfCatch();
}
function rfCatch(){
 const S=rfShard;if(!S)return;rfShard=null;const p=S.g.position.clone();scene.remove(S.g);NOYAU.SFX.crystal();burst(p,0xffd27a,40,6);
 RT.shards++;save();const n=RT.shards;floatText(`Attrapé ! ${n}/3`,p.clone().add(new THREE.Vector3(0,2,0)),'#ffd27a');
 const fin=()=>{if(RT.shards>=3)monGiveCrystal(RF,1,me.p.clone().add(new THREE.Vector3(0,1.5,0)),'Les trois éclats se recollent : un cristal ! Épreuve 3 : remonte au sommet et pose le sismomètre de Bip près de la tête de Ronflor.');
  else say(`Bravo ! Encore ${3-n} éclat${3-n>1?'s':''}. Reste près du volcan : au prochain ronflement, un autre va sauter !`);setObjective()};
 if(n===1){fin();return}
 say(n===2?'Tu l’as attrapé ! Il gigote… Réponds pour le calmer.':'Le dernier éclat ! Réponds pour le recoller aux autres.');
 setTimeout(()=>askQ({kind:n===2?'sp':'m',easy:false,title:`💎 Éclat de cristal ${n}/3`,done:first=>{NOYAU.SAVE.stars+=first?3:1;updHUD();fin()}}),800);
}

/* ---------- Épreuve 3 : le sismomètre (avancer seulement pendant qu’il ronfle) ---------- */
const rfFz={ph:'snore',t:0,ref:null,grace:0};
const rfSnoreDur=()=>AGE()<=6?3.8:3,rfEyeDur=()=>AGE()<=6?1.6:2.2,rfTol=()=>AGE()<=6?1.1:.65;
function rfFreezeUpd(dt){
 const active=rfTrial()===3&&rfOnTop()&&RT.sis<3&&!rfFz.asking;
 if(!active||NOYAU.state!=='play'||NOYAU.cut){if(rfFz.ph==='eye'){rfFz.ph='snore';rfFz.t=0;RFM.setEyes(0)}return}
 rfFz.t+=dt;rfFz.grace=Math.max(0,rfFz.grace-dt);
 if(rfFz.ph==='snore'){if(rfFz.t>rfSnoreDur()&&rfFz.grace<=0){rfFz.ph='eye';rfFz.t=0;rfFz.ref=null;RFM.setEyes(.55);MSFX.hmm();
   floatText('… ?',RFM.head.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0,2.5,0)),'#ffe14d');
   if(!RT.eyeSaid){RT.eyeSaid=true;save();say('Chut ! Il ouvre un œil : ne bouge plus ! Tu avances seulement quand il ronfle.')}}}
 else{
  // un petit temps pour s’arrêter (l’élan du chevalier), puis on ne bouge plus
  if(rfFz.t<(AGE()<=6?.7:.45)||!rfFz.ref)rfFz.ref=me.p.clone();
  else if(Math.hypot(me.p.x-rfFz.ref.x,me.p.z-rfFz.ref.z)>rfTol()){rfCaught();return}
  if(rfFz.t>rfEyeDur()){rfFz.ph='snore';rfFz.t=0;RFM.setEyes(0);MSFX.ronf();rfSteam(3);rfRobotsHop(.7);floatText('RRRON…',rfCenter().add(new THREE.Vector3(0,6,0)),'#ffd27a')}}
}
function rfCaught(){
 rfFz.ph='snore';rfFz.t=0;rfFz.grace=1.5;RFM.setEyes(0);MSFX.pfou();
 const hp=RFM.head.getWorldPosition(new THREE.Vector3());const dir=me.p.clone().sub(hp).setY(0);if(dir.length()<.1)dir.set(1,0,0);dir.normalize();
 const r=Math.hypot(me.p.x-RFW.V[0],me.p.z-RFW.V[1]);const push=r>10.5?1.5:4.2;
 me.v.set(dir.x*push,6.5,dir.z*push);me.ground=false;me.padFly=.85;burst(me.p.clone().add(new THREE.Vector3(0,1,0)),0xffffff,30,5);
 floatText('PFFFOU !',me.p.clone().add(new THREE.Vector3(0,2.6,0)),'#fff');
 say(pick(['Ronflor : « Mmmh… qui est là ? PFFFOU ! » Il t’a soufflé dessus en dormant ! Ne bouge pas quand il ouvre un œil.','Oups, il t’a vu bouger ! PFFFOU ! Attends le prochain ronflement pour avancer.']));
}
function rfPlant(S){
 rfFz.asking=true;S.sen.visible=true;S.sen.scale.setScalar(.01);MSFX.bipbip();NOYAU.SFX.hit();burst(new THREE.Vector3(S.x,T3top()+.5,S.z),0x52f06b,24,4);
 const t0=performance.now();const an=()=>{const k=Math.min(1,(performance.now()-t0)/500);S.sen.scale.setScalar(k);if(k<1)requestAnimationFrame(an)};an();
 say(S.i===0?'Bip pose un capteur du sismomètre, comme la sonde InSight ! Réponds pour l’allumer.':'Encore un capteur ! Réponds pour l’allumer.');
 setTimeout(()=>askQ({kind:RF_K3[S.i],easy:false,title:`📈 Capteur ${S.i+1}/3 du sismomètre`,done:first=>{rfFz.asking=false;rfFz.ph='snore';rfFz.t=0;rfFz.grace=2;NOYAU.SAVE.stars+=first?3:1;updHUD();
  RT.sis=S.i+1;save();MSFX.bipbip();S.ring.material.opacity=.2;
  if(RT.sis>=3){RFW.scr.m.visible=true;MSFX.quake();NOYAU.camShake=.3;
   setTimeout(()=>monGiveCrystal(RF,2,new THREE.Vector3(S.x,T3top()+2,S.z),''),900);
   setTimeout(()=>say('Regarde l’écran : chaque ronflement fait une vague ! La vraie sonde InSight a enregistré des séismes sur Mars, avec un sismomètre comme celui-ci.'),300)}
  else say('Le capteur s’allume ! Avance vers le suivant… seulement quand il ronfle.');setObjective()}}),700);
}
function rfDrawScreen(t){
 const S=RFW.scr;if(!S||!S.m.visible)return;const c=S.cv.getContext('2d');
 S.hist.push(rfFz.ph==='snore'||RF.s.friend?Math.sin(t*20)*(.3+.7*Math.max(0,Math.sin(t*1.7)))*(Math.random()*.4+.6):Math.random()*.08);S.hist.shift();
 c.fillStyle='#10142a';c.fillRect(0,0,256,96);c.strokeStyle='#52f06b';c.lineWidth=3;c.beginPath();S.hist.forEach((v,i)=>{const x=i*4,y=48-v*38;i?c.lineTo(x,y):c.moveTo(x,y)});c.stroke();
 c.fillStyle='#9ff3a0';c.font='700 15px sans-serif';c.fillText('SÉISMES',8,18);S.tex.needsUpdate=true;
}

/* ---------- Le film d’annonce (~22 s) ---------- */
const rfFilmBots=[];
function ronflorIntro(){
 const v=(x,y,z)=>new THREE.Vector3(x,y,z);const C=RFM;
 const f=new THREE.Vector3(Math.sin(me.yaw),0,Math.cos(me.yaw));const side=new THREE.Vector3(f.z,0,-f.x);
 const HP=me.p.clone().addScaledVector(f,5).addScaledVector(side,1.5);HP.y=H(HP.x,HP.z);
 const GP=HP.clone().addScaledVector(f,30).addScaledVector(side,-8);GP.y=H(GP.x,GP.z);
 rfCush.visible=true;rfCush.position.copy(HP);rfCush.rotation.set(0,0,0);rfCush.scale.setScalar(1);
 C.g.visible=false;C.sil(true);C.setLie(0);C.setEyes(0);C.g.scale.setScalar(1);C.g.position.copy(GP);C.g.rotation.y=Math.atan2(HP.x-GP.x,HP.z-GP.z);
 for(let i=0;i<3;i++){const R=makeRobot();const p=HP.clone().addScaledVector(side,-4+i*3.2).addScaledVector(f,-1+i);p.y=H(p.x,p.z);R.g.position.copy(p);R.g.rotation.y=Math.atan2(me.p.x-p.x,me.p.z-p.z);scene.add(R.g);rfFilmBots.push({R,base:p.y,vy:0,air:false,cap:false})}
 const hopBots=k=>{for(const b of rfFilmBots)if(!b.cap){b.air=true;b.vy=(6+Math.random()*3)*k}};
 const updBots=dt=>{for(const b of rfFilmBots){if(b.cap){const cp=C.pom.getWorldPosition(new THREE.Vector3());b.R.g.position.copy(cp).add(v(0,-.3,0));continue}if(b.air){b.vy-=15*dt;b.R.g.position.y+=b.vy*dt;b.R.g.rotation.x+=dt*6;if(b.R.g.position.y<=b.base){b.R.g.position.y=b.base;b.air=false;b.R.g.rotation.x=0}}}};
 const snore=()=>{MSFX.ronf();film.shake=.45;hopBots(1);floatText('RRRON… PSCHHH !',C.g.position.clone().add(v(0,9.5,0)),'#ffd27a')};
 const walk=(to,dt,sp)=>{const d=to.clone().sub(C.g.position);d.y=0;const L=d.length();if(L>.1){C.g.rotation.y+=angDiff(C.g.rotation.y,Math.atan2(d.x,d.z))*Math.min(1,dt*3);C.g.position.addScaledVector(d.normalize(),Math.min(L,dt*sp))}C.g.position.y=H(C.g.position.x,C.g.position.z)};
 let snored=0;
 playFilm([
  {d:4.4,on(){say('Bip : « Regarde mon gros coussin tout neuf ! Parfait pour une petite sieste… » RRRON… PSCHHH ! « Hein ? Qu’est-ce que c’est que ce bruit ? »');setTimeout(snore,2600)},
   upd(k,dt){const t=performance.now()/1000;rfCush.rotation.y=Math.sin(t)*.2;updBots(dt)},
   cam:k=>[HP.clone().addScaledVector(f,-6).addScaledVector(side,-3).add(v(0,2.8,0)),HP.clone().add(v(0,1,0))]},
  {d:5.2,on(){C.g.visible=true;snored=0;setTimeout(()=>{C.sil(false);bigText('Ronflor !');NOYAU.SFX.boing();burst(C.g.position.clone().add(v(0,7,0)),0xc77dff,50,8)},1200);
    say('Un géant en pyjama marche… en dormant ! C’est Ronflor ! À chaque ronflement, les Ronchonbots sautent en l’air !')},
   upd(k,dt){const t=performance.now()/1000;walk(HP,dt,3.2);C.anim(dt,t,{walk:1,sleepwalk:1});updBots(dt);
    if(k>.55&&!snored){snored=1;snore();const b=rfFilmBots[1];setTimeout(()=>{b.cap=true;floatText('Coucou !',C.pom.getWorldPosition(new THREE.Vector3()).add(v(0,1.2,0)),'#fff')},900)}},
   cam:k=>[HP.clone().addScaledVector(f,-9).addScaledVector(side,5).add(v(0,3,0)),C.g.position.clone().add(v(0,5,0))],snap:true},
  {d:4.6,on(){say('Il attrape le coussin de Bip… et il le serre comme un doudou ! Un Ronchonbot est coincé sur son bonnet ! Ha ha !')},
   upd(k,dt){const t=performance.now()/1000;walk(HP.clone().addScaledVector(f,1.5),dt,2.5);C.anim(dt,t,{walk:k<.3?1:0,hug:k>.35});updBots(dt);
    if(k>.35){const c=C.g.position.clone().add(v(0,4.4,0)).addScaledVector(new THREE.Vector3(Math.sin(C.g.rotation.y),0,Math.cos(C.g.rotation.y)),2.4);rfCush.position.lerp(c,Math.min(1,dt*5));rfCush.rotation.x=-1.2}},
   cam:k=>[C.g.position.clone().addScaledVector(f,-11).addScaledVector(side,-4).add(v(0,4,0)),C.g.position.clone().add(v(0,4.5,0))]},
  {d:4,on(){say('Hé, rends-le ! Mais il repart en dormant vers son volcan, à l’ouest…');NOYAU.SFX.no();setTimeout(snore,1500)},
   upd(k,dt){const t=performance.now()/1000;const away=C.g.position.clone().add(v(-30,0,-3));walk(away,dt,k<.15?0:4.2);C.anim(dt,t,{walk:1,hug:1});updBots(dt);
    const c=C.g.position.clone().add(v(0,4.4,0)).addScaledVector(new THREE.Vector3(Math.sin(C.g.rotation.y),0,Math.cos(C.g.rotation.y)),2.4);rfCush.position.copy(c)},
   cam:k=>[HP.clone().addScaledVector(f,-6).add(v(0,4,0)),C.g.position.clone().add(v(0,4,0))]},
  {d:4,on(){const T=RFW.tiers[2];C.g.position.set(RFW.V[0],T.top,RFW.V[1]);C.g.rotation.y=RFW.aH+Math.PI;C.setLie(1);
    const hp=rfAt(RFW.aH,3.2,T.top+1.2);rfCush.position.copy(hp);rfCush.rotation.set(0,0,0);
    for(const b of rfFilmBots){scene.remove(b.R.g)}rfFilmBots.length=0;
    say('Il s’endort au sommet de son volcan, tout près d’Olympus Mons. Épreuve 1 : grimpe jusqu’en haut avec les tremplins !');setTimeout(()=>{MSFX.ronf();rfSteam(6);rfRobotsHop(1)},1200)},
   upd(k,dt){const t=performance.now()/1000;C.anim(dt,t,{})},
   cam:k=>{const V=rfCenter();const a=RFW.ang[0]+.3+k*.5;return[V.clone().add(v(Math.sin(a)*55,14+k*4,Math.cos(a)*55)),V.clone().add(v(0,2,0))]},snap:true}
 ],()=>{for(const b of rfFilmBots)scene.remove(b.R.g);rfFilmBots.length=0;C.sil(false);RF.s.film=true;save();
  fadeTo(()=>{const p=rfAt(RFW.ang[0],40,0);me.p.set(p.x,H(p.x,p.z),p.z);me.v.set(0,0,0);me.yaw=RFW.ang[0]+Math.PI;NOYAU.camYaw=me.yaw+Math.PI;hero.g.position.copy(me.p);
   const cp=rfAt(RFW.ang[0]+.25,45,0);car.p.set(cp.x,H(cp.x,cp.z)+.6,cp.z);car.yaw=me.yaw;car.spd=0;car.col.x=car.p.x;car.col.z=car.p.z;sp.g.position.copy(car.p);sp.g.rotation.set(0,car.yaw,0);RF.start();setObjective()},
   ()=>{setTimeout(()=>{if(NOYAU.state==='play'&&!NOYAU.cut)say('Épreuve 1 : une pierre ponce bloque le premier tremplin. Frappe-la avec ton épée !')},300)});
 });
}
RF.ready=()=>IS_MARS&&SV.panels&&WS.intro&&monAfter(MG)&&!tour.on;
RF.intro=()=>ronflorIntro();

/* ---------- Placement selon l’avancée ---------- */
function rfPlace(){
 if(!IS_MARS)return;const fr=RF.s.friend;const C=RFM;C.g.scale.setScalar(1);C.stars.visible=false;C.nb.visible=false;C.B.rotation.set(0,0,0);
 if(fr){C.g.visible=true;C.sil(false);C.setLie(0);C.setEyes(1);const p=rfAt(RFW.aH,1,T3top());C.g.position.copy(p);C.g.rotation.y=RFW.ang[2];
  rfCush.visible=false}
 else if(RF.s.film){C.g.visible=true;C.sil(false);C.setLie(1);C.setEyes(0);C.g.position.set(RFW.V[0],T3top(),RFW.V[1]);C.g.rotation.y=RFW.aH+Math.PI;
  rfCush.visible=true;rfCush.position.copy(rfAt(RFW.aH,3.2,T3top()+1.2));rfCush.rotation.set(0,0,0);rfCush.scale.setScalar(1)}
 else{C.g.visible=false;rfCush.visible=false}
}
RF.start=()=>{
 if(!IS_MARS)return;const fr=RF.s.friend,L=RFW.lair;const started=RF.s.film&&!fr;
 const pd=fr||!RF.s.film||RF.s.crys[0]?3:RT.pads;
 RFW.rocks.forEach(o=>{o.asking=false;o.g.position.set(o.x,o.y,o.z);const gone=o.i<pd;o.g.visible=!gone;o.col.off=gone;RFW.pads[o.i].cd=gone?0:1e9});
 if(!RF.s.film&&!fr)RFW.rocks.forEach(o=>{o.g.visible=true;o.col.off=false});
 if(rfShard){scene.remove(rfShard.g);rfShard=null}
 const sd=fr||!RF.s.film||RF.s.crys[2]?3:RT.sis;
 RFW.spots.forEach(S=>{S.sen.visible=S.i<sd&&(started||fr);S.sen.scale.setScalar(1);S.ring.material.opacity=S.i<sd?.2:.8;S.g.visible=started||fr});
 RFW.scr.m.visible=(started&&RF.s.crys[2])||fr;rfFz.ph='snore';rfFz.t=0;rfFz.asking=false;
 RFW.stones.forEach(o=>{o.asking=false;o.g.visible=true;const on=RT.notes[o.i]&&!fr;o.m.color.setHex(on?0xffd27a:0x7a6a9a);o.m.emissive.setHex(on?0x7a4a10:0x1a1030)});
 RFW.bell.g.visible=false;rfClearZ();rfClearRings();
 if(fr)L.openDoor(true);else L.close();L.setSlots(monCrys(RF));
 const T=RFW.tramp;T.g.visible=fr;T.pl.top=fr?T.y+1.15:-999;
 rfPlace();
};
RF.busy=()=>!!(rfFz.asking||(rfTrial()===3&&rfOnTop()));

/* ---------- Session 1 : cibles, carnet, mini-carte ---------- */
const rfStoneNext=()=>RFW.stones.find(o=>!RT.notes[o.i])||null;
RF.trials=()=>[
 {d:RF.s.crys[0],e:'🦘',t:'Grimpe sur le volcan : libère les 3 tremplins (pierres ponces)',p:`${Math.min(3,RT.pads)}/3`},
 {d:RF.s.crys[1],e:'💎',t:'Attrape les 3 éclats de cristal qui s’enfuient',p:`${Math.min(3,RT.shards)}/3`},
 {d:RF.s.crys[2],e:'📈',t:'Pose les 3 capteurs du sismomètre (bouge seulement quand il ronfle)',p:`${Math.min(3,RT.sis)}/3`}];
RF.target=()=>{
 const tr=rfTrial();const far=!rfNear(48);
 if(tr===1){if(RT.pads<3){const o=RFW.rocks[RT.pads];return[o.x,o.z,far?'Épreuve 1 : va au volcan de Ronflor, à l’ouest':`Épreuve 1 : frappe la pierre ponce qui bloque le tremplin (${RT.pads}/3)`]}
  // tous les tremplins sont libres : on vise le prochain tremplin selon l’étage
  const lv=me.p.y>RFW.tiers[1].top-.8?2:me.p.y>RFW.tiers[0].top-.8?1:0;const pd=RFW.pads[lv];return[pd.x,pd.z,'Saute de tremplin en tremplin jusqu’au sommet !']}
 if(tr===2){if(rfShard&&rfShard.st==='run')return[rfShard.g.position.x,rfShard.g.position.z,`Épreuve 2 : attrape l’éclat de cristal ! (${RT.shards}/3)`];
  const p=rfAt(Math.atan2(me.p.x-RFW.V[0],me.p.z-RFW.V[1]),39,0);return[p.x,p.z,`Épreuve 2 : reste au pied du volcan, un éclat va sauter au prochain ronflement (${RT.shards}/3)`]}
 if(tr===3){if(!rfOnTop()){const lv=me.p.y>RFW.tiers[1].top-.8?2:me.p.y>RFW.tiers[0].top-.8?1:0;const pd=RFW.pads[lv];return[pd.x,pd.z,'Épreuve 3 : remonte au sommet avec les tremplins']}
  const S=RFW.spots[Math.min(2,RT.sis)];return[S.x,S.z,rfFz.ph==='eye'?'Ne bouge plus ! Il a ouvert un œil…':`Avance pendant qu’il ronfle, puis frappe dans le cercle vert (${RT.sis}/3)`]}
 return null;
};
RF.target2=()=>{const o=rfStoneNext();if(o){if(o.i>0&&me.p.y<RFW.tiers[o.i-1].top-.8){const pd=RFW.pads[0];return[pd.x,pd.z,`Session 2 : monte sur le volcan et trouve les pierres chantantes (${RT.notes.filter(Boolean).length}/3)`]}
  return[o.x,o.z,`Session 2 : frappe la pierre chantante, une note de la berceuse (${RT.notes.filter(Boolean).length}/3)`]}
 if(!rfOnTop()){const lv=me.p.y>RFW.tiers[1].top-.8?2:me.p.y>RFW.tiers[0].top-.8?1:0;const pd=RFW.pads[lv];return[pd.x,pd.z,'Monte au sommet du volcan : réveille Ronflor en douceur !']}
 return[RFW.V[0],RFW.V[1],'Approche-toi de Ronflor pour le réveiller !']};
RF.map=(c,tx,tz)=>{
 if(!RF.s.film)return;c.font='20px sans-serif';const tr=rfTrial();
 if(tr===1&&RT.pads<3){const o=RFW.rocks[RT.pads];c.fillText('🦘',tx(o.x),tz(o.z))}
 if(tr===2&&rfShard)c.fillText('💎',tx(rfShard.g.position.x),tz(rfShard.g.position.z));
 if(tr===3){const S=RFW.spots[Math.min(2,RT.sis)];c.fillText('📈',tx(S.x),tz(S.z))}
 if(monSession(RF)===2){const o=rfStoneNext();if(o)c.fillText('🎵',tx(o.x),tz(o.z))}
 c.fillText(RF.s.friend||monSession(RF)===2?'😴':'💤',tx(RFW.V[0]),tz(RFW.V[1]));
};
function rfStoneHit(o){
 o.asking=true;o.wob=.6;MSFX.note(o.i*2);NOYAU.SFX.hit();burst(new THREE.Vector3(o.x,o.y+1.4,o.z),0xc77dff,30,5);floatText('♪ ♫',new THREE.Vector3(o.x,o.y+3.4,o.z),'#e0c8ff');
 say(o.i===0?'Une pierre chantante ! Elle garde une note de la berceuse de Ronflor. Réponds pour la libérer !':'Encore une note de la berceuse ! Réponds pour la libérer.');
 setTimeout(()=>askQ({kind:RF_KN[o.i],easy:false,title:`🎵 Note ${o.i+1}/3 de la berceuse`,done:first=>{o.asking=false;NOYAU.SAVE.stars+=first?3:1;updHUD();RT.notes[o.i]=true;save();
  o.m.color.setHex(0xffd27a);o.m.emissive.setHex(0x7a4a10);for(let k=0;k<3;k++)setTimeout(()=>MSFX.note(o.i*2+k),k*220);
  const p=new THREE.Vector3(o.x,o.y+2,o.z);burst(p,0xffd27a,40,6);wave(p,0xc77dff);
  const n=RT.notes.filter(Boolean).length;say(n<3?`Bip garde la note dans sa boîte à musique. ${n} sur 3 ! Monte à l’étage suivant.`:'La berceuse est complète ! Monte au sommet : on va réveiller Ronflor tout doucement.');setObjective()}}),800);
}
RF.strike=R=>{
 if(!IS_MARS||me.monHit||fight.on)return false;
 const tr=rfTrial();
 if(tr===1&&RT.pads<3){const o=RFW.rocks[RT.pads];if(!o.asking&&Math.hypot(o.x-me.p.x,o.z-me.p.z)<R+1.9&&Math.abs(me.p.y-o.y)<2.5){me.monHit=true;rfRockHit(o);return true}}
 if(tr===3&&RT.sis<3&&!rfFz.asking&&rfOnTop()){const S=RFW.spots[RT.sis];if(Math.hypot(S.x-me.p.x,S.z-me.p.z)<1.7){me.monHit=true;rfPlant(S);return true}}
 if(monSession(RF)===2){const o=rfStoneNext();if(o&&!o.asking&&Math.hypot(o.x-me.p.x,o.z-me.p.z)<R+1.6&&Math.abs(me.p.y-o.y)<2.5){me.monHit=true;rfStoneHit(o);return true}}
 return false;
};

/* ---------- Interactions ---------- */
if(IS_MARS){
 ITEMS.push({pos:()=>{const S=RFW.spots[Math.min(2,RT.sis)];return new THREE.Vector3(S.x,0,S.z)},r:1.6,icon:'📈',label:'Poser',cond:()=>!me.car&&rfTrial()===3&&RT.sis<3&&!rfFz.asking&&rfOnTop()&&monCur()===RF,act:()=>rfPlant(RFW.spots[RT.sis])});
 ITEMS.push({pos:()=>new THREE.Vector3(RFW.lair.front[0],0,RFW.lair.front[1]),r:4,icon:'😴',label:'Ronflor',cond:()=>!me.car&&RF.s.film&&!RF.s.friend&&!fight.on&&rfOnTop()&&monSession(RF)!==1,act:()=>{
  const se=monSession(RF);if(se===2){say(rfStoneNext()?'Il dort trop fort ! Il faut d’abord les trois notes de la berceuse, dans les pierres chantantes du volcan.':'Approche-toi : on le réveille en douceur !');return}
  say(`Chut… Ronflor dort dans sa bulle de sommeil. Elle éclatera dans ${monWaitMin(RF)} minute${monWaitMin(RF)>1?'s':''}, ou à ta prochaine visite.`);MSFX.ronf()}});
 ITEMS.push({pos:()=>RFM.g.position,r:6,icon:'😴',label:'Ronflor',cond:()=>!me.car&&RF.s.friend&&!fight.on&&!tour.on&&rfOnTop(),act:()=>{
  RFM.wob=.6;MSFX.yawn();
  say(pick(['Ronflor : « Ahhh… bien dormi ! Tu savais ? Olympus Mons, le plus haut volcan du système solaire, est sur Mars. Environ 22 kilomètres de haut ! »','Ronflor : « Quand je ronfle, le sol tremble. La sonde InSight a écouté les vrais séismes de Mars ! »','Ronflor : « Ton coussin-trampoline t’attend à la base. Boiiing ! »','Ronflor : « RRRON… Oh pardon, je m’étais rendormi debout. »']))}});
}

/* ---------- Session 2 : le réveil en douceur, en 3 phases ---------- */
const RFF={introT:0,beat:0,beatHit:false,streak:0,ringT:0,jumped:0,bub:0,bubT:0,zT:0,popped:0,sleepy:0,said:false};
function rfZ(){const g=new THREE.Group();const m=glowM(0xc9b8ff,.95);
 const a=new THREE.Mesh(new THREE.BoxGeometry(.9,.18,.18),m);a.position.y=.45;g.add(a);const b=new THREE.Mesh(new THREE.BoxGeometry(.9,.18,.18),m);b.position.y=-.45;g.add(b);
 const c=new THREE.Mesh(new THREE.BoxGeometry(1.15,.18,.18),m);c.rotation.z=.9;g.add(c);return g}
function rfClearZ(){for(const z of RFW.zs)scene.remove(z.g);RFW.zs.length=0}
function rfClearRings(){for(const r of RFW.rings)scene.remove(r.m);RFW.rings.length=0}
const rfBellPer=()=>AGE()<=6?1.9:1.55;
const rfBellOk=()=>{const k=RFF.beat/rfBellPer();return AGE()<=6?(k>.55||k<.2):(k>.68||k<.14)};
RF.fight={
 pos:()=>rfCenter(),rad:()=>4.4,
 hint:()=>fight.mode==='stun'?'Vite, chatouille-lui le nez avec ton épée !':fight.mode==='q'?'Réponds pour recharger ton épée':fight.mode==='intro'?'La bulle de sommeil éclate…':RF.fight.phases[fight.ph].hint,
 start(){const L=RFW.lair;L.openDoor();RFM.g.visible=true;RFM.setLie(1);RFM.setEyes(0);RFF.introT=0;NOYAU.Music.boss(true);
  rfCush.visible=true;say('La bulle de sommeil éclate ! Ronflor dort toujours… On va le réveiller tout en douceur, sans lui faire peur.',true)},
 stun(on){RFM.stars.visible=false;RFM.setEyes(on?1:0);if(on){RFM.nb.visible=false;rfClearZ();rfClearRings();RFW.bell.g.visible=false;MSFX.yawn()}},
 ouch(){MSFX.sneeze();RFM.wob=1;floatText(pick(['Hi hi hi !','Ça chatouille !','Atchoum… hi hi !']),RFM.head.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0,2.5,0)),'#ffd27a')},
 upd(dt,t){
  if(fight.mode==='intro'){RFF.introT+=dt;if(RFF.introT>3)fightPhase()}
  const st=fight.mode==='stun'||fight.mode==='q';
  if(st&&Math.random()<dt*.7)floatText(pick(['Mmmh… ?','Hein… c’est le matin ?','Bâââille…']),RFM.head.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0,2.6,0)),'#ffd27a');
  RFM.anim(dt,t,{yawn:st&&Math.sin(t*2)>.3,snore:st?.3:null});
 },
 phases:[
  {intro:'Phase 1 : joue sa berceuse ! Frappe la pierre-carillon pile quand le cercle doré la touche. Chaque bonne note le berce… et il ouvre les yeux.',hint:'Frappe la pierre-carillon quand le cercle la touche',nope:'Joue d’abord la berceuse sur la pierre-carillon !',
   begin(){RFF.beat=0;RFF.beatHit=false;RFF.streak=0;RFW.bell.g.visible=true},again(){RFF.beat=0;RFF.beatHit=false;RFF.streak=0;RFW.bell.g.visible=true},
   upd(dt,t){const B=RFW.bell;const per=rfBellPer();const prev=RFF.beat;RFF.beat=(RFF.beat+dt)%per;if(RFF.beat<prev){RFF.beatHit=false;MSFX.drip&&MSFX.drip()}
    const k=RFF.beat/per;B.ring.scale.setScalar(lerp(3.4,1,k));B.ring.material.opacity=.4+k*.6;B.m.emissive.setHex(rfBellOk()?0xb07a10:0x5a3a00)},
   strike(R){const B=RFW.bell;if(Math.hypot(B.x-me.p.x,B.z-me.p.z)>R+1.8)return false;me.monHit=true;const need=AGE()<=6?3:4;
    if(RFF.beatHit)return true;
    if(rfBellOk()){RFF.beatHit=true;RFF.streak++;MSFX.note(RFF.streak*2-1);burst(new THREE.Vector3(B.x,B.y+1.6,B.z),0xffe14d,24,5);floatText(['♪','♪ ♫','♪ ♫ ♪','♫ ♪ ♫ ♪'][Math.min(3,RFF.streak-1)],new THREE.Vector3(B.x,B.y+3,B.z),'#ffd27a');
     if(RFF.streak>=need){B.g.visible=false;for(let i=0;i<4;i++)setTimeout(()=>MSFX.note(7-i),i*200);fightStun('Quelle jolie berceuse ! Il sourit… et ouvre les yeux, tout endormi. Chatouille-lui le nez avec ton épée !')}
     else if(RFF.streak===1)say(`Bonne note ! Encore ${need-1}, toujours en rythme.`)}
    else{RFF.streak=Math.max(0,RFF.streak-1);NOYAU.SFX.no();floatText('Trop tôt !',new THREE.Vector3(B.x,B.y+3,B.z),'#ffe14d');if(!RFF.said){RFF.said=true;say('Trop tôt ! Attends que le cercle doré touche la pierre, puis frappe.')}}
    return true}},
  {intro:'Phase 2 : il ronfle fort ! Chaque ronflement fait une onde par terre : saute par-dessus. Ensuite, éclate sa bulle de nez avec ton épée !',hint:'Saute par-dessus les ondes, puis éclate la bulle de nez',nope:'Saute d’abord par-dessus les ondes de ronflement !',
   begin(){RFF.ringT=1.5;RFF.jumped=0;RFF.bub=0;RFM.nb.visible=false;rfClearRings()},again(){RFF.ringT=2;RFF.jumped=0;RFF.bub=0;RFM.nb.visible=false;rfClearRings()},
   upd(dt,t){const need=AGE()<=6?2:3;const C=rfCenter();const top=T3top();
    if(RFF.bub>0){RFF.bubT+=dt;const s=Math.min(1.3,.2+RFF.bubT*.6)*(1+Math.sin(t*5)*.08);RFM.nb.scale.setScalar(s);if(RFF.bubT>8){RFF.bub=0;RFM.nb.visible=false;RFF.jumped=need-1;MSFX.ronf();say('Oh, la bulle a éclaté toute seule… Il ronfle encore ! Saute par-dessus une onde de plus.')}return}
    RFF.ringT-=dt;if(RFF.ringT<=0&&NOYAU.state==='play'&&RFW.rings.length<2){RFF.ringT=AGE()<=6?4.2:3.4;MSFX.ronf();RFM.wob=.4;NOYAU.camShake=.25;
     const m=new THREE.Mesh(new THREE.TorusGeometry(1,.18,6,40),glowM(0xffb86b,.9));m.rotation.x=Math.PI/2;m.position.set(C.x,top+.25,C.z);scene.add(m);RFW.rings.push({m,r:4.6,last:4.6});floatText('RRRON !',C.clone().add(new THREE.Vector3(0,6,0)),'#ffd27a')}
    for(let i=RFW.rings.length-1;i>=0;i--){const o=RFW.rings[i];o.last=o.r;o.r+=dt*(AGE()<=6?4.5:5.5);o.m.scale.setScalar(o.r);o.m.material.opacity=.9*(1-(o.r-4.6)/10);
     const dh=Math.hypot(me.p.x-C.x,me.p.z-C.z);
     if(NOYAU.state==='play'&&dh>o.last&&dh<=o.r&&Math.abs(me.p.y-top)<4){
      if(me.p.y>top+.45){RFF.jumped++;NOYAU.SFX.ok();floatText('Hop ! Bien sauté !',me.p.clone().add(new THREE.Vector3(0,2.4,0)),'#52f06b');
       if(RFF.jumped>=need){rfClearRings();RFF.bub=1;RFF.bubT=0;RFM.nb.visible=true;MSFX.bubble();say('Regarde : une bulle de nez ! Vite, éclate-la avec ton épée !')}}
      else{me.v.y=6.5;me.ground=false;NOYAU.SFX.boing();floatText('Boiing ! Saute !',me.p.clone().add(new THREE.Vector3(0,2.4,0)),'#fff')}}
     if(o.r>14.5){scene.remove(o.m);RFW.rings.splice(i,1)}}},
   strike(R){if(!RFF.bub)return false;const hp=RFM.nb.getWorldPosition(new THREE.Vector3());if(Math.hypot(hp.x-me.p.x,hp.z-me.p.z)>R+2.6)return false;me.monHit=true;
    RFF.bub=0;RFM.nb.visible=false;MSFX.popz();NOYAU.SFX.poof();burst(hp,0xbfe9ff,50,7);floatText('POP !',hp.clone().add(new THREE.Vector3(0,1.5,0)),'#bfe9ff');NOYAU.camShake=.25;
    fightStun('POP ! La bulle éclate sur son nez ! Il sursaute et ouvre les yeux. Chatouille-lui le nez, vite !');return true}},
  {intro:'Phase 3 : il bâille et des Z s’envolent… S’ils montent jusqu’au ciel, il se rendort ! Éclate les Z avec ton épée.',hint:'Éclate les Z avant qu’ils s’envolent',nope:'Éclate d’abord les Z !',
   begin(){RFF.zT=1;RFF.popped=0;RFF.sleepy=0;rfClearZ()},again(){RFF.zT=1.2;RFF.popped=0;RFF.sleepy=0;rfClearZ()},
   upd(dt,t){const top=T3top();RFF.zT-=dt;
    if(RFF.zT<=0&&NOYAU.state==='play'&&RFW.zs.length<4){RFF.zT=AGE()<=6?1.7:1.3;const hp=RFM.head.getWorldPosition(new THREE.Vector3());const g=rfZ();g.position.copy(hp).add(new THREE.Vector3(0,.5,0));scene.add(g);
     const a=Math.random()*Math.PI*2;RFW.zs.push({g,v:new THREE.Vector3(Math.sin(a)*1.3,AGE()<=6?.25:.3,Math.cos(a)*1.3),ph:Math.random()*6});MSFX.snore()}
    for(let i=RFW.zs.length-1;i>=0;i--){const z=RFW.zs[i];if(NOYAU.state==='play'){z.g.position.addScaledVector(z.v,dt);const C=rfCenter();const dx=z.g.position.x-C.x,dz=z.g.position.z-C.z;if(Math.hypot(dx,dz)>12.5){z.v.x*=-.6;z.v.z*=-.6}}
     z.g.rotation.y=Math.sin(t*2+z.ph)*.6;z.g.position.y+=Math.sin(t*3+z.ph)*.004;
     if(z.g.position.y>top+6.8){scene.remove(z.g);RFW.zs.splice(i,1);RFF.sleepy++;floatText('z z z…',z.g.position.clone(),'#c9b8ff');
      if(RFF.sleepy>=4){RFF.sleepy=0;RFF.popped=Math.max(0,RFF.popped-1);MSFX.ronf();say('Trop de Z se sont envolés… il se rendort un peu ! Éclate-les plus vite.')}}}},
   strike(R){let best=null,bd=1e9;for(const z of RFW.zs){const d=Math.hypot(z.g.position.x-me.p.x,z.g.position.z-me.p.z);if(d<R+1.3&&Math.abs(z.g.position.y-(me.p.y+1.2))<3.8&&d<bd){bd=d;best=z}}
    if(!best)return false;me.monHit=true;scene.remove(best.g);RFW.zs.splice(RFW.zs.indexOf(best),1);MSFX.popz();burst(best.g.position.clone(),0xc9b8ff,24,5);
    RFF.popped++;const need=AGE()<=6?4:5;floatText(`Pop ! ${RFF.popped}/${need}`,best.g.position.clone().add(new THREE.Vector3(0,1,0)),'#e0c8ff');
    if(RFF.popped>=need){rfClearZ();fightStun('Plus aucun Z ! Ronflor s’étire… il est presque réveillé ! Une dernière chatouille sur le nez !')}
    return true}}
 ],
 win(done){
  rfClearZ();rfClearRings();RFW.bell.g.visible=false;RFM.nb.visible=false;RFM.stars.visible=false;RFM.setEyes(1);MSFX.yawn();
  const p=rfCenter().add(new THREE.Vector3(0,4,0));burst(p,0xffd27a,60,7);burst(p,0xc77dff,40,6);bigText('Réveillé !');
  RF.s.friend=true;RF.s.date=today();NOYAU.SAVE.stars+=25;save();updHUD();
  say('Ronflor : « Ahhhhh… Quel bon dodo ! Oh ? Le coussin de Bip ? Oh là là, j’ai encore marché en dormant ! Pardon ! Je vais en faire un super trampoline pour ta base ! »',true);
  setTimeout(()=>{fadeTo(()=>{rfPlace();rfCush.visible=false;const T=RFW.tramp;me.p.set(T.x+5,H(T.x+5,T.z+3),T.z+3);me.v.set(0,0,0);me.yaw=Math.atan2(T.x-me.p.x,T.z-me.p.z);hero.g.position.copy(me.p)},()=>rfRewardFilm(done))},6500);
 }
};
// le coussin-trampoline arrive à la base (le « wow » de la récompense)
function rfRewardFilm(done){
 const v=(x,y,z)=>new THREE.Vector3(x,y,z);const T=RFW.tramp;const TP=v(T.x,T.y,T.z);
 T.g.visible=true;T.g.scale.setScalar(.01);
 playFilm([
  {d:3.6,on(){NOYAU.SFX.unlock();say('Pouf ! Le coussin de Ronflor atterrit à côté de la base… il devient un coussin-trampoline géant !')},
   upd(k,dt){T.g.scale.setScalar(Math.min(1,k*1.6)*(1+Math.sin(k*20)*.08*(1-k)));if(Math.random()<dt*10)burst(TP.clone().add(v(0,1.5,0)),0xff8fc8,6,4)},
   cam:k=>[TP.clone().add(v(9,5,9)),TP.clone().add(v(0,1,0))],snap:true},
  {d:5,on(){T.pl.top=T.y+1.15;NOYAU.SFX.win();say('Saute dessus : BOIIING ! On rebondit jusqu’au ciel ! Bip fait aussi des bonds en riant.');
    for(let i=0;i<4;i++)setTimeout(()=>{NOYAU.SFX.boing();burst(TP.clone().add(v(0,6+i,0)),[0xff8fc8,0xffd23d,0xc77dff,0x9ff3ff][i],50,8)},i*900)},
   upd(k,dt){const t=performance.now()/1000;me.p.set(T.x,T.y+1.15+Math.abs(Math.sin(t*2.6))*7,T.z);hero.g.position.copy(me.p);hero.g.rotation.y=t*2},
   cam:k=>[TP.clone().add(v(Math.sin(k*2)*12,6,Math.cos(k*2)*12)),TP.clone().add(v(0,4,0))]}
 ],()=>{me.p.set(T.x+4,H(T.x+4,T.z),T.z);me.v.set(0,0,0);hero.g.position.copy(me.p);
  showFriendCard(RF,()=>showTeaser(RF.next,()=>{done();say('Ronflor est maintenant ton ami : il fait la sieste au sommet de son volcan. Et certains jours, il viendra jouer au boss du jour !')}))});
}

/* ---------- Mise à jour ---------- */
let rfIdle=0,rfStoneSaid=false;
RF.upd=(dt,t)=>{
 if(!IS_MARS)return;
 const tr=rfTrial();const C=RFM;
 // les Ronchonbots endormis retombent (et se rendorment)
 for(const o of RFW.robots){if(o.air){o.vy-=GRAV*dt;o.R.g.position.y+=o.vy*dt;o.R.g.rotation.x+=dt*5;if(o.R.g.position.y<=o.base){o.R.g.position.y=o.base;o.air=false;o.R.g.rotation.x=0;burst(o.R.g.position.clone(),0xe08a57,6,2)}}else o.R.b.position.y=.86+Math.sin(t*1.5+o.i)*.03}
 for(const s of RFW.steam){s.t+=dt;if(s.t<2.5){s.m.position.addScaledVector(s.v,dt);s.m.scale.setScalar(.6+s.t*1.2);s.m.material.opacity=.35*(1-s.t/2.5)}else s.m.material.opacity=0}
 RFW.rocks.forEach(o=>{if(o.wob>0){o.wob-=dt;o.rk.rotation.z=Math.sin(o.wob*30)*.15*o.wob}if(o.g.visible&&tr===1&&o.i===RT.pads)o.rk.material.emissive.setHex(Math.sin(t*5)>0?0x3a2a10:0)});
 RFW.stones.forEach(o=>{const on=monSession(RF)===2&&!RT.notes[o.i];o.halo.material.opacity=on?.25+Math.sin(t*4+o.i)*.1:0;o.s.rotation.y+=dt*(on?1.5:.3);if(o.wob>0){o.wob-=dt;o.s.rotation.z=Math.sin(o.wob*30)*.2*o.wob}});
 RFW.spots.forEach(S=>{if(S.sen.visible)S.led.material.color.setHex(Math.sin(t*6+S.i)>0?0x52f06b:0x1a5a2a);if(tr===3&&S.i===RT.sis)S.ring.material.color.setHex(rfFz.ph==='eye'?0xff6f61:0x52f06b)});
 rfDrawScreen(t);
 // le coussin-trampoline de la base
 {const T=RFW.tramp;T.cd-=dt;if(T.g.visible){T.sq=Math.max(0,T.sq-dt*3);T.g.scale.set(1+T.sq*.15,1-T.sq*.35,1+T.sq*.15);
  if(RF.s.friend&&NOYAU.state==='play'&&!me.car&&T.cd<=0&&me.ground&&Math.hypot(me.p.x-T.x,me.p.z-T.z)<2.6&&me.p.y>T.y+.6){T.cd=.5;T.sq=1;me.v.y=Math.sqrt(2*GRAV*13);me.ground=false;NOYAU.SFX.boing();burst(me.p.clone(),0xff8fc8,24,5);floatText(pick(['BOIIING !','Youpiii !','Jusqu’au ciel !']),me.p.clone().add(new THREE.Vector3(0,2.4,0)),'#ff8fc8')}}}
 if(film.on)return;
 rfShardUpd(dt);
 // l’épreuve 1 est finie quand on arrive au sommet
 if(tr===1&&RT.pads>=3&&rfOnTop()&&NOYAU.state==='play'&&!NOYAU.cut){RT.top=true;monGiveCrystal(RF,0,me.p.clone().add(new THREE.Vector3(0,1.6,0)),'Tu es au sommet du volcan ! Épreuve 2 : chaque ronflement fait sauter un éclat de cristal. Il s’enfuit au pied du volcan : attrape-le !');rfSnoreT=Math.min(rfSnoreT,3)}
 rfFreezeUpd(dt);
 if(fight.on)return;
 const L=RFW.lair;if(!RF.s.friend)L.setSlots(monCrys(RF));L.glow.material.opacity=.18+Math.sin(t*3)*.08;L.slots.forEach((s,i)=>{const a=t*.6+i*2.1;s.position.set(Math.sin(a)*4,8.5+Math.sin(t*2+i)*.3,Math.cos(a)*4);s.rotation.y+=dt*2});
 // le grand ronflement régulier (sauf pendant l’épreuve du sismomètre au sommet)
 if(RF.s.film&&!RF.s.friend&&NOYAU.state==='play'&&!NOYAU.cut&&!(tr===3&&rfOnTop())){rfSnoreT-=dt;if(rfSnoreT<=0){rfSnoreT=AGE()<=6?7:8;rfSnore()}}
 // il dort au sommet, ou il fait coucou une fois ami
 if(RF.s.film&&!RF.s.friend){const ph=(t%2.6)/2.6;C.anim(dt,t,{snore:tr===3&&rfOnTop()?(rfFz.ph==='snore'?.5+.5*Math.sin(rfFz.t*4):0):ph})}
 else if(RF.s.friend){C.anim(dt,t,{wave:rfNear(30)});rfIdle+=dt;if(rfIdle>14&&NOYAU.state==='play'&&rfNear(40)){rfIdle=0;MSFX.yawn();floatText(pick(['Coucou !','Bâââille…','RRRON… oh, pardon !']),C.head.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0,2.5,0)),'#ffd27a')}}
 // session 2 : une fois les trois notes, on arrive au sommet et le réveil commence
 if(RF.s.film&&!RF.s.friend&&NOYAU.state==='play'&&!NOYAU.cut&&monSession(RF)===2){
  if(!rfStoneNext()&&rfOnTop()&&Math.hypot(me.p.x-RFW.V[0],me.p.z-RFW.V[1])<12.5)fightStart(RF);
  else if(!rfStoneSaid&&rfNear(40)){rfStoneSaid=true;say('Le repaire est ouvert ! Mais Ronflor dort trop fort. Trouve les 3 pierres chantantes du volcan : elles gardent les notes de sa berceuse.')}}
};

/* ---------- Boss du jour : Ronflor rejoint le Professeur Tourbillon et ses amis (à tour de rôle) ---------- */
RF.daily={n:'Ronflor',e:'😴',ball:0xc77dff,
 hello:'Ronflor : « Bâââille… Aujourd’hui, c’est moi le boss du jour ! Mais je suis un peu endormi… » Attends qu’il ait le tournis, puis frappe !',
 stun:['Il s’est endormi debout ! Vite, frappe !','Il bâille très fort ! Maintenant !','RRRON… il ronfle ! Vas-y !'],win:'Ronflor rit en bâillant : « Hi hi, quel bon réveil ! »',
 hitT:'Frappe Ronflor, il dort debout !',waitT:'Ronflor : attends qu’il ait le tournis',goT:'Va jouer avec Ronflor, le boss du jour',stepT:'Bats Ronflor, le boss du jour : frappe-le quand il a le tournis',
 G:null,make(){if(!this.G){const C=makeRonflor();C.setEyes(1);C.g.scale.setScalar(.42);this.G=C}return this.G},
 upd(dt,t,phase){const C=this.G;if(!C)return;C.setEyes(phase==='dizzy'?.35:1);C.anim(dt,t,{dizzy:phase==='dizzy',walk:phase==='spin'||phase==='flee'?1:0,hop:phase==='flee',yawn:phase==='dizzy'&&Math.sin(t*2)>0});
  if(phase==='spin')C.g.rotation.y+=dt*10;else C.g.rotation.y=Math.atan2(me.p.x-tm.p.x,me.p.z-tm.p.z);
  if(phase==='dizzy'&&Math.random()<dt*1){MSFX.snore();floatText('Z z z…',tm.p.clone().add(new THREE.Vector3(0,4.5,0)),'#c9b8ff')}}};
jeuTest({RT,RFW,RFM,RFF,rfFz,get rfShard(){return rfShard},get rfTrial(){return rfTrial()},rfCatch,rfLaunchShard,rfSnore,rfPlant,rfOnTop});

/* ---------------- src/m07_megaronchon.js ---------------- */
/* ---------- Le modèle : une tour de Ronchonbots, la couronne et le gros nez tout en haut ---------- */
const MR_SIL=new THREE.MeshBasicMaterial({color:0x14121c});
const MR_PH=1.05;// hauteur d’un étage (un Ronchonbot)
function makeTower(n){
 const g=new THREE.Group();const pivot=new THREE.Group();g.add(pivot);const pieces=[];const parts=[];
 for(let i=0;i<n;i++){const R=makeRobot();R.g.position.set(0,i*MR_PH,0);const ry=i%2?.3:-.3;R.g.rotation.y=ry;pivot.add(R.g);
  pieces.push({R,i,slot:i,ry,st:'stack',tw:null})}
 const top=pieces[n-1].R;
 const crown=new THREE.Group();crown.position.set(0,1.42,0);top.g.add(crown);const gold=lam(0xffc23d);
 mesh(new THREE.CylinderGeometry(.42,.5,.24,10),gold,0,0,0,crown);
 for(let k=0;k<5;k++){const a=k*Math.PI*2/5;mesh(new THREE.ConeGeometry(.11,.34,6),gold,Math.sin(a)*.42,.26,Math.cos(a)*.42,crown);mesh(new THREE.SphereGeometry(.07,6,5),lam(0xff6f9f),Math.sin(a)*.42,.45,Math.cos(a)*.42,crown)}
 const nose=mesh(new THREE.SphereGeometry(.27,12,8),lam(0xff6f61),0,.92,.7,top.g);
 // deux Ronchonbots font les bras, accrochés au milieu de la tour
 const arms=[-1,1].map(s=>{const R=makeRobot();R.g.scale.setScalar(.8);R.g.rotation.z=-1.1*s;R.g.rotation.y=s*.4;pivot.add(R.g);return R});
 const stars=new THREE.Group();pivot.add(stars);stars.visible=false;
 for(let i=0;i<5;i++){const s=new THREE.Mesh(starGeo,starMat);s.scale.setScalar(.5);const a=i*Math.PI*2/5;s.position.set(Math.sin(a)*1.4,0,Math.cos(a)*1.4);stars.add(s)}
 g.traverse(o=>{if(o.isMesh)parts.push([o,o.material])});
 const C={g,pivot,pieces,top,crown,nose,arms,stars,parts,n,wob:0,bend:0,t:0};
 C.sil=on=>parts.forEach(([o,m])=>o.material=on?MR_SIL:m);
 C.count=()=>pieces.filter(p=>p.st==='stack').length;
 C.height=()=>C.count()*MR_PH;
 C.headPos=()=>{const tp=pieces.filter(p=>p.st==='stack').sort((a,b)=>b.slot-a.slot)[0]||pieces[0];return tp.R.g.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0,1.1,0))};
 // remettre la tour debout avec k étages (le haut, avec sa couronne, reste toujours au sommet)
 C.reset=k=>{k=k==null?n:k;let s=0;pieces.forEach((p,i)=>{p.tw=null;const on=i>=n-k;p.st=on?'stack':'gone';p.R.g.visible=on;if(on){p.slot=s++;p.R.g.position.set(0,p.slot*MR_PH,0);p.R.g.rotation.set(0,p.ry,0)}});
  C.bend=0;pivot.rotation.set(0,0,0);arms.forEach(a=>a.g.visible=true)};
 const tween=(p,to,rx,d,h,after)=>{p.tw={a:p.R.g.position.clone(),b:to,ra:p.R.g.rotation.x,rb:rx,t:0,d,h,after}};
 // un étage s’envole (« Wiii ! ») : ceux du dessus redescendent d’un cran
 C.pop=()=>{const st=pieces.filter(p=>p.st==='stack').sort((a,b)=>a.slot-b.slot);if(st.length<=1)return null;const p=st[Math.min(1,st.length-2)];const sl=p.slot;
  p.st='fly';const a=Math.random()*Math.PI*2;tween(p,new THREE.Vector3(Math.sin(a)*9,p.slot*MR_PH+4,Math.cos(a)*9),Math.PI*3,1.1,5,()=>{p.st='gone';p.R.g.visible=false});
  for(const q of st)if(q.slot>sl)q.slot--;return p};
 // la tour s’écroule (à partir de l’étage k) : les robots tombent en tas autour
 C.collapse=(from=0)=>{pivot.rotation.set(0,0,0);C.bend=0;arms.forEach(a=>a.g.visible=false);
  pieces.filter(p=>p.st==='stack'&&p.slot>=from).forEach((p,j)=>{p.st='fall';const a=j*2.4+Math.random(),r=1.6+Math.random()*2.6;tween(p,new THREE.Vector3(Math.sin(a)*r,.05,Math.cos(a)*r),Math.PI/2*(j%2?1:-1),.7+j*.05,2.5,null)})};
 // … et se rempile (dans le désordre, c’est le gag)
 C.restack=(upside)=>{const st=pieces.filter(p=>p.st==='stack');let s=st.length;
  pieces.filter(p=>p.st==='fall').forEach((p,j)=>{p.st='stack';p.slot=s++;tween(p,new THREE.Vector3(0,p.slot*MR_PH,0),upside&&j===1?Math.PI:0,.6+j*.12,1.5,null)});arms.forEach(a=>a.g.visible=true)};
 C.anim=(dt,t,o={})=>{
  C.t+=dt;const k=C.count();
  if(C.wob>0)C.wob=Math.max(0,C.wob-dt);
  C.bend+=((o.bend||0)-C.bend)*Math.min(1,dt*4);
  pivot.rotation.x=C.bend+(o.dizzy?Math.sin(t*5)*.08:0);pivot.rotation.z=Math.sin(t*2.1)*(.03+C.wob*.25)*(k/8)+(o.lean||0);
  for(const p of pieces){
   if(p.tw){p.tw.t+=dt;const q=Math.min(1,p.tw.t/p.tw.d);p.R.g.position.lerpVectors(p.tw.a,p.tw.b,q);p.R.g.position.y+=Math.sin(q*Math.PI)*p.tw.h;p.R.g.rotation.x=lerp(p.tw.ra,p.tw.rb,q);
    if(q>=1){const f=p.tw.after;p.tw=null;f&&f()}continue}
   if(p.st==='stack'){const y=p.slot*MR_PH;p.R.g.position.y+=(y-p.R.g.position.y)*Math.min(1,dt*8);p.R.g.position.x=Math.sin(t*3+p.slot*.7)*.05*p.slot*(1+C.wob*3);p.R.g.position.z=0;
    p.R.b.rotation.z=Math.sin(t*6+p.slot)*.06;if(o.walk){const s=Math.sin(t*9+p.slot);p.R.fL.position.z=.04+s*.12;p.R.fR.position.z=.04-s*.12}
    p.R.eyeM.color.setHex(o.dizzy?0x9ff3ff:o.happy?0xfff2b0:0xffb35c);p.R.brow.rotation.z=o.happy?-.1:.4}
   else if(p.st==='fall'){p.R.b.rotation.z=Math.sin(t*8+p.i)*.2}
  }
  const mid=Math.max(1,Math.floor(k/2))*MR_PH;arms.forEach((a,i)=>{const s=i?1:-1;a.g.position.set(.95*s,mid,0);a.g.rotation.z=-1.1*s+(o.wave?Math.sin(t*7+i)*.5:Math.sin(t*2+i)*.1)+(o.hold?.7*s:0);a.eyeM.color.setHex(o.happy?0xfff2b0:0xffb35c)});
  stars.visible=!!o.dizzy;stars.position.y=C.height()+1.6;stars.rotation.y+=dt*3;
  C.nose.scale.setScalar(o.sniff?1+Math.abs(Math.sin(t*10))*.35:1);
 };
 C.reset(n);
 return C;
}
const MR_N=()=>AGE()<=6?8:12;
const MRM=makeTower(12);scene.add(MRM.g);MRM.g.visible=false;

/* ---------- Bidons de carburant (volés, puis rendus) ---------- */
function makeCan(){const g=new THREE.Group();const m=lam(0x52f06b,{emissive:0x1a6a2a});
 mesh(new THREE.CylinderGeometry(.42,.42,.9,12),m,0,.45,0,g);mesh(new THREE.CylinderGeometry(.2,.2,.18,10),lam(0xffc23d),0,.98,0,g);
 mesh(new THREE.TorusGeometry(.43,.05,6,16),lam(0x2a7a3a),0,.3,0,g).rotation.x=Math.PI/2;mesh(new THREE.TorusGeometry(.43,.05,6,16),lam(0x2a7a3a),0,.65,0,g).rotation.x=Math.PI/2;return g}
const MRT=MR.s.tr;

/* ---------- Questions : remplir en comptant, compter les robots qui restent (au niveau de l’enfant) ---------- */
function mrLv(){const c=M_CONCEPTS[mIdx()];return c?c.lv:0}
function mrQ(kind,a){
 const lv=mrLv();const Q=(txt,say,ans,full,x)=>Object.assign({txt,say,ans,full,cid:'ext'},x||{});
 if(kind==='tank'){const i=a||0;
  if(lv===0){if(i===1){const n=rint(2,7);return Q(`${n} + 1`,`Le réservoir a ${n} bidons. On en ajoute 1. Combien de bidons ?`,n+1,`${n} plus 1, ça fait ${n+1} bidons !`,{dots:[n,1]})}
   if(i===2){const x=rint(1,3),y=rint(1,5-x);return Q(`${x} + ${y}`,`${x} bidons, plus ${y} bidons. Combien en tout ?`,x+y,`${x} plus ${y}, ça fait ${x+y} bidons !`,{dots:[x,y]})}
   const n=rint(3,8);return Q('Combien ?','Compte les bidons de carburant. Combien y en a-t-il ?',n,`Il y a ${n} bidons !`,{dots:[n]})}
  if(lv===1){if(i===1){const x=rint(2,8);return Q(`${x} + ? = 10`,`Il faut 10 bidons pour remplir le réservoir. Il y en a déjà ${x}. Combien en manque-t-il ?`,10-x,`${x} plus ${10-x}, ça fait 10 : il manquait ${10-x} bidons !`)}
   const x=rint(2,8),y=rint(1,10-x);return Q(`${x} + ${y}`,`Le réservoir a ${x} bidons. On en verse ${y} de plus. Combien de bidons ?`,x+y,`${x} plus ${y}, ça fait ${x+y} bidons !`)}
  if(lv===2){if(i===1){const n=pick([2,5,10]),b=rint(2,9);return Q(`${b} × ${n}`,`${b} caisses de ${n} bidons. Combien de bidons en tout ?`,b*n,`${b} fois ${n}, ça fait ${b*n} bidons !`)}
   const x=rint(2,5)*10+rint(0,5),y=rint(1,3)*10+rint(0,4);return Q(`${x} + ${y}`,`Le réservoir a ${x} litres. On en verse ${y}. Combien de litres ?`,x+y,`${x} plus ${y}, ça fait ${x+y} litres !`)}
  if(lv===3){if(i===1){const n=pick([3,4]),b=rint(3,9);return Q(`${b} × ${n}`,`${b} caisses de ${n} bidons. Combien de bidons en tout ?`,b*n,`${b} fois ${n}, ça fait ${b*n} bidons !`)}
   const need=pick([50,60,70,80]),x=rint(1,3)*10+rint(1,9);return Q(`${need} − ${x}`,`Il faut ${need} litres. Il y en a déjà ${x}. Combien en manque-t-il ?`,need-x,`${need} moins ${x}, ça fait ${need-x} : il manquait ${need-x} litres !`)}
  if(lv===4){if(i===1){const b=rint(6,9),k=rint(3,9);return Q(`${k} × ${b}`,`${k} caisses de ${b} bidons. Combien de bidons en tout ?`,k*b,`${k} fois ${b}, ça fait ${k*b} bidons !`)}
   const b=rint(3,6),k=rint(3,9);return Q(`${b*k} ÷ ${b}`,`On partage ${b*k} bidons dans ${b} réservoirs, autant dans chacun. Combien par réservoir ?`,k,`${b*k} divisé par ${b}, ça fait ${k} bidons par réservoir !`)}
  if(i===1){const n=rint(12,48);return Q(`${n} × 10`,`Chaque bidon contient 10 litres. Combien de litres dans ${n} bidons ?`,n*10,`${n} fois 10, ça fait ${n*10} litres !`)}
  const x=rint(6,9),y=rint(6,9);return Q(`${x} × ${y}`,`${x} caisses de ${y} bidons. Combien de bidons en tout ?`,x*y,`${x} fois ${y}, ça fait ${x*y} bidons !`)}
 // la tour : a = {before, gone} (les vrais robots de la tour pour les petits)
 const b=a&&a.before||8,g=Math.max(1,Math.min(b-1,a&&a.gone||1)),r=b-g;
 if(lv===0)return Q('Combien ?','Compte les robots encore debout dans la tour. Combien en reste-t-il ?',r,`Il reste ${r} robots !`,{dots:[r]});
 if(lv===1)return Q(`${b} − ${g}`,`La tour avait ${b} robots. ${g} ${g>1?'sont tombés':'est tombé'}. Combien en reste-t-il ?`,r,`${b} moins ${g}, ça fait ${r} : il reste ${r} robots !`);
 if(lv===2){if(Math.random()<.5){const n=pick([2,5,10]),k=rint(2,9);return Q(`${k} × ${n}`,`Le fort a ${k} tours de ${n} robots. Combien de robots en tout ?`,k*n,`${k} fois ${n}, ça fait ${k*n} robots !`)}
  const x=rint(4,9)*10+rint(5,9),y=rint(1,3)*10+rint(0,4);return Q(`${x} − ${y}`,`Il y avait ${x} robots dans toutes les tours. ${y} sont tombés. Combien en reste-t-il ?`,x-y,`${x} moins ${y}, ça fait ${x-y} : il reste ${x-y} robots !`)}
 if(lv===3){if(Math.random()<.5){const n=pick([3,4]),k=rint(3,9);return Q(`${k} × ${n}`,`Le fort a ${k} tours de ${n} robots. Combien de robots en tout ?`,k*n,`${k} fois ${n}, ça fait ${k*n} robots !`)}
  const x=rint(5,9)*10+rint(0,4),y=rint(1,4)*10+rint(5,9);return Q(`${x} − ${y}`,`Il y avait ${x} robots dans toutes les tours. ${y} sont tombés. Combien en reste-t-il ?`,x-y,`${x} moins ${y}, ça fait ${x-y} : il reste ${x-y} robots !`)}
 if(lv===4){if(Math.random()<.5){const n=rint(6,9),k=rint(3,9);return Q(`${k} × ${n}`,`Le fort a ${k} tours de ${n} robots. Combien de robots en tout ?`,k*n,`${k} fois ${n}, ça fait ${k*n} robots !`)}
  const n=rint(6,9),k=rint(3,9);return Q(`${n*k} ÷ ${n}`,`${n*k} robots se rangent en ${n} rangées égales. Combien de robots par rangée ?`,k,`${n*k} divisé par ${n}, ça fait ${k} robots par rangée !`)}
 const x=rint(3,9),y=rint(3,9);return Q(`${x} × ${y}`,`Le fort a ${x} tours de ${y} robots. Combien de robots en tout ?`,x*y,`${x} fois ${y}, ça fait ${x*y} robots !`);
}
// une question de la tour, au niveau normal de l’enfant (aussi pour recharger l’épée pendant le combat)
function mrAskTower(title,info,done){askQ({kind:'m',M:mrQ('tower',info),easy:false,title,done:first=>{NOYAU.SAVE.stars+=first?3:1;updHUD();done&&done(first)}})}

/* ---------- Le décor : le fort, l’arène, la course, les réservoirs ---------- */
const MRW={T:[108,-112],drops:[],pumps:[],tanks:[],guards:[],minis:[],bolts:[],runners:[],msg:null,holo:null};
if(IS_MARS){
 const[tx,tz]=MRW.T;const face=Math.atan2(-tx,-tz);const fwd=new THREE.Vector3(Math.sin(face),0,Math.cos(face));const side=new THREE.Vector3(fwd.z,0,-fwd.x);
 MRW.fwd=fwd;MRW.side=side;
 const at=(f,s)=>[tx+fwd.x*f+side.x*s,tz+fwd.z*f+side.z*s];
 MRW.A=at(19,0);MRW.Z3=at(24,-4);MRW.miniP=[at(33,-8),at(37,0),at(33,8)];
 // on enlève les rochers naturels autour du fort, de l’arène et des réservoirs
 const TK=[[-10,9],[-12.5,-2],[-8,-12]];MRW.TK=TK;
 {const inZ=(x,z)=>Math.hypot(x-tx-fwd.x*20,z-tz-fwd.z*20)<34||TK.some(([a,b])=>Math.hypot(x-a,z-b)<4.5);for(const c of COL)if(inZ(c.x,c.z)&&!c.id)c.off=true;
  const im=scene.children.find(o=>o.isInstancedMesh&&o.count===340);
  if(im){const m=new THREE.Matrix4(),p=new THREE.Vector3(),q=new THREE.Quaternion(),sc=new THREE.Vector3();for(let i=0;i<im.count;i++){im.getMatrixAt(i,m);m.decompose(p,q,sc);if(inZ(p.x,p.z)){sc.set(0,0,0);m.compose(p,q,sc);im.setMatrixAt(i,m)}}im.instanceMatrix.needsUpdate=true}}
 // le fort des Ronchonbots : une grotte de ferraille violette, avec des drapeaux
 MRW.lair=makeLair(tx,tz,face,0x8f86b3);MR.lair=MRW.lair;
 for(const s of[-1,1]){const[fx,fz]=at(4,s*7.5);const fy=H(fx,fz);mesh(new THREE.CylinderGeometry(.12,.12,9),lam(0x3b2f7a),fx,fy+4.5,fz,scene);
  const fl=mesh(new THREE.BoxGeometry(2.4,1.4,.08),lam(0xf08a3c),fx+side.x*1.2*s,fy+8.2,fz+side.z*1.2*s,scene);fl.rotation.y=face+Math.PI/2}
 // l’arène : un cercle de bidons vides (décor)
 {const[ax,az]=MRW.A;const ring=new THREE.Mesh(new THREE.TorusGeometry(13,.25,6,48),glowM(0xffc23d,.5));ring.rotation.x=Math.PI/2;ring.position.set(ax,H(ax,az)+.15,az);scene.add(ring);MRW.ring=ring;ring.visible=false}
 MRW.tcol=addCol(MRW.A[0],MRW.A[1],1.8);MRW.tcol.off=true;
 // les 3 petites tours (session 2)
 MRW.minis=MRW.miniP.map(([x,z],i)=>{const C=makeTower(AGE()<=6?4:6);C.crown.visible=false;C.g.position.set(x,H(x,z),z);C.g.rotation.y=face+Math.PI;C.g.scale.setScalar(.85);scene.add(C.g);const col=addCol(x,z,1.2);return{C,x,z,i,col,asking:false,done:false}});
 // la course du carburant : départ, gouttes, stations, arrivée (le long du canyon)
 const RS=RACE_SAMPLES;MRW.S0=6;MRW.S1=142;
 const arch=(k,col,txt)=>{const s=RS[k],n=RS[Math.min(RS.length-1,k+3)];const a=new THREE.Group();a.position.set(s.x,s.y,s.z);a.lookAt(n.x,s.y,n.z);scene.add(a);
  for(const x of[-5.5,5.5])mesh(new THREE.BoxGeometry(.7,6,.7),lam(0x3b2f7a),x,3,0,a);mesh(new THREE.BoxGeometry(11.5,1.1,.5),lam(col),0,6.2,0,a);
  if(txt){const c=document.createElement('canvas');c.width=512;c.height=64;const x=c.getContext('2d');x.fillStyle='#fff';x.font='700 40px Fredoka,sans-serif';x.textAlign='center';x.fillText(txt,256,46);
   const lab=new THREE.Mesh(new THREE.PlaneGeometry(10.6,1.2),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),transparent:true}));lab.position.set(0,6.2,.27);a.add(lab);const l2=lab.clone();l2.rotation.y=Math.PI;l2.position.z=-.27;a.add(l2)}
  a.visible=false;return a};
 MRW.startA=arch(MRW.S0,0x52f06b,'COURSE DU CARBURANT');MRW.endA=arch(MRW.S1,0xffffff,'ARRIVÉE');
 MRW.pumps=[44,84,120].map((k,i)=>{const a=arch(k,0xffc23d,'⛽ STATION '+(i+1));const s=RS[k];return{a,k,x:s.x,z:s.z,i,done:false}});
 for(let k=0;k<10;k++){const s=RS[16+k*12];const m=new THREE.Mesh(new THREE.SphereGeometry(.55,12,10),glowM(0x52f06b,.9));m.scale.y=1.4;m.position.set(s.x+Math.sin(k*1.7)*2,s.y+1.6,s.z+Math.cos(k*1.3)*2);m.visible=false;scene.add(m);MRW.drops.push({m,k,on:false})}
 // les réservoirs de la Comète
 MRW.tanks=TK.map(([x,z],i)=>{const y=H(x,z);const g=new THREE.Group();g.position.set(x,y,z);scene.add(g);g.rotation.y=Math.atan2(-x,-z);
  mesh(new THREE.CylinderGeometry(1.3,1.4,.4,16),lam(0x5b4a8f),0,.2,0,g);
  const glass=new THREE.Mesh(new THREE.CylinderGeometry(1.1,1.1,3,18,1,true),new THREE.MeshLambertMaterial({color:0xcfefff,transparent:true,opacity:.35,depthWrite:false,side:THREE.DoubleSide}));glass.position.y=1.9;g.add(glass);
  mesh(new THREE.CylinderGeometry(1.18,1.18,.25,18),lam(0xbfc6d6),0,3.45,0,g);
  const fuel=mesh(new THREE.CylinderGeometry(1.02,1.02,1,18),new THREE.MeshLambertMaterial({color:0x52f06b,emissive:0x1a6a2a,transparent:true,opacity:.85}),0,.4,0,g);fuel.scale.y=.02;
  // la pompe et son bouton
  const pump=new THREE.Group();pump.position.set(1.9,0,0);g.add(pump);mesh(new THREE.BoxGeometry(.8,1.6,.7),lam(0xf08a3c),0,.8,0,pump);
  const btn=new THREE.Mesh(new THREE.SphereGeometry(.26,12,8),glowM(0x888888));btn.position.set(0,1.75,0);pump.add(btn);
  const col=addCol(x,z,1.5);const pp=new THREE.Vector3(1.9,0,0).applyAxisAngle(new THREE.Vector3(0,1,0),g.rotation.y);
  return{g,glass,fuel,btn,x,z,y,i,col,px:x+pp.x,pz:z+pp.z,lvl:0,asking:false}});
 // Ronchonbots assis sur les réservoirs
 MRW.guards=[];MRW.tanks.forEach(T=>{const n=AGE()<=6?1:2;for(let j=0;j<n;j++){const R=makeRobot();R.g.position.set(T.x+(n>1?(j?.5:-.5):0),T.y+3.6,T.z);R.g.rotation.y=Math.atan2(-T.x,-T.z)+(j?.5:-.5);scene.add(R.g);MRW.guards.push({R,T,j,st:'sit',tw:null,home:R.g.position.clone()})}});
 // le Capitaine Grisaille en hologramme (messages secrets)
 {const B=makeBoss();const hm=new THREE.MeshBasicMaterial({color:0x5fd3ff,transparent:true,opacity:.62,depthWrite:false});
  B.g.traverse(o=>{if(o.isMesh)o.material=hm});B.shield.visible=false;B.dizzy.visible=false;B.g.scale.setScalar(.45);B.g.visible=false;scene.add(B.g);
  const board=new THREE.Mesh(new THREE.BoxGeometry(5.5,.25,1.6),hm);board.position.y=.2;board.visible=false;B.g.add(board);B.board=board;MRW.holo=B}
}
const mrA=()=>new THREE.Vector3(MRW.A[0],H(MRW.A[0],MRW.A[1]),MRW.A[1]);
const mrNear=(p,r)=>Math.hypot(me.p.x-p[0],me.p.z-p[1])<r;

/* ---------- Le chronomètre de la course ---------- */
const mrChrono=document.createElement('div');mrChrono.id='mrChrono';
mrChrono.style.cssText='position:fixed;top:66px;left:50%;transform:translateX(-50%);z-index:30;background:rgba(38,33,77,.85);color:#fff;font:700 24px Fredoka,sans-serif;padding:6px 18px;border-radius:18px;border:3px solid #52f06b;display:none;pointer-events:none;white-space:nowrap';
document.body.appendChild(mrChrono);
const mrTarget=()=>AGE()<=6?85:AGE()<=8?70:60;
function mrRaceStart(){
 if(mrRace.on||race.on)return;mrRace.on=true;mrRace.t=0;mrRace.next=0;mrRace.drops=0;mrRace.cd=3.2;mrRace.asking=false;mrRace.last=0;
 MRW.drops.forEach(d=>{d.on=true;d.m.visible=true});MRW.pumps.forEach(P=>{P.done=false;P.a.visible=true});MRW.endA.visible=true;if(!NOYAU.SAVE.race)rings.forEach(r=>r.m.visible=false);
 car.spd=0;mrChrono.style.display='block';mrChrono.textContent='⏱️ 3';NOYAU.SFX.go();bigText('3… 2… 1…');
 say(`La course du carburant ! Attrape les gouttes vertes et passe dans les 3 stations dorées. Arrive avant ${mrTarget()} secondes pour la médaille d’or !`);setObjective();
}
function mrRaceStop(msg){mrRace.on=false;mrRace.asking=false;mrChrono.style.display='none';MRW.drops.forEach(d=>{d.on=false;d.m.visible=false});MRW.pumps.forEach(P=>P.a.visible=false);MRW.endA.visible=false;if(!NOYAU.SAVE.race&&!race.on)rings.forEach(r=>r.m.visible=true);if(msg)say(msg);setObjective()}
function mrRaceUpd(dt){
 if(!mrRace.on)return;
 if(!me.car||NOYAU.state==='menu'){mrRaceStop('La course s’arrête : tu es descendu du glisseur. Remonte et repasse sous l’arche verte quand tu veux !');return}
 if(NOYAU.state!=='play'||NOYAU.cut)return;
 if(mrRace.cd>0){const c0=Math.ceil(mrRace.cd);mrRace.cd-=dt;car.spd=0;const c1=Math.ceil(mrRace.cd);if(c1!==c0){if(c1>0){mrChrono.textContent='⏱️ '+c1;MSFX.tick()}else{mrChrono.textContent='⏱️ 0 s';bigText('Partez !');NOYAU.SFX.go()}}return}
 mrRace.t+=dt;mrChrono.textContent=`⏱️ ${Math.floor(mrRace.t)} s · 💧 ${mrRace.drops}/10`;mrChrono.style.borderColor=mrRace.t<mrTarget()?'#52f06b':'#ffc23d';
 for(const d of MRW.drops)if(d.on&&d.m.position.distanceTo(car.p)<3.4){d.on=false;d.m.visible=false;mrRace.drops++;MSFX.drip();burst(d.m.position.clone(),0x52f06b,16,4);floatText('+1 💧',d.m.position.clone().add(new THREE.Vector3(0,1.4,0)),'#52f06b')}
 for(const P of MRW.pumps)if(!P.done&&Math.hypot(car.p.x-P.x,car.p.z-P.z)<7){P.done=true;P.a.visible=false;mrRace.asking=true;car.spd*=.3;NOYAU.SFX.ring();MRT.pumps=Math.max(MRT.pumps,P.i+1);
  say(P.i===0?'Station 1 ! Le chrono s’arrête pendant la question. Réponds pour faire le plein de turbo !':`Station ${P.i+1} ! Réponds pour le turbo.`);
  setTimeout(()=>askQ({kind:['m','sp','m'][P.i],easy:false,title:`⛽ Station ${P.i+1}/3 : réponds pour le turbo !`,done:first=>{mrRace.asking=false;NOYAU.SAVE.stars+=first?3:1;updHUD();car.turbo=1.6;NOYAU.SFX.turbo();bigText('Turbo !');save()}}),500)}
 // trop loin de la piste : on arrête doucement
 let bd=1e9;for(let k=0;k<RACE_SAMPLES.length;k+=3){const p=RACE_SAMPLES[k];bd=Math.min(bd,Math.hypot(p.x-car.p.x,p.z-car.p.z))}
 if(bd>45){mrRaceStop('Oups, tu es sorti du canyon ! La course recommence sous l’arche verte quand tu veux.');return}
 const e=RACE_SAMPLES[MRW.S1];if(Math.hypot(car.p.x-e.x,car.p.z-e.z)<7)mrRaceWin();
}
function mrRaceWin(){
 const t=Math.round(mrRace.t),gold=mrRace.t<mrTarget(),n=mrRace.drops;MRT.drops=Math.max(MRT.drops,n);MRT.best=MRT.best?Math.min(MRT.best,t):t;
 mrRaceStop();car.spd=0;NOYAU.SAVE.stars+=gold?10:4;updHUD();NOYAU.SFX.win();bigText(gold?'Médaille d’or !':'Arrivée !');
 for(let i=0;i<3;i++)setTimeout(()=>burst(car.p.clone().add(new THREE.Vector3(0,4+i,0)),[0x52f06b,0xffc23d,0x9ff3ff][i],40,7),i*300);
 const msg=`${gold?'Médaille d’or ! ':'Bravo, tu es arrivé ! '}${t} secondes, et ${n} goutte${n>1?'s':''} de carburant sur 10.`;
 monGiveCrystal(MR,0,car.p.clone().add(new THREE.Vector3(0,2,0)),msg+' Épreuve 2 : retourne à la Comète et remplis ses 3 réservoirs. Attention, des Ronchonbots sont assis dessus !');
}

/* ---------- Épreuve 2 : les réservoirs (chasser les Ronchonbots, puis remplir en comptant) ---------- */
function mrGuardsOn(i){return MRW.guards.filter(G=>G.T.i===i&&G.st==='sit')}
function mrShoo(G,how){
 if(G.st!=='sit')return;G.st='fly';const p0=G.R.g.position.clone();const d=new THREE.Vector3(MRW.T[0]-p0.x,0,MRW.T[1]-p0.z).normalize();
 G.tw={a:p0,b:p0.clone().addScaledVector(d,30).add(new THREE.Vector3(0,6,0)),t:0};MSFX.wiii();burst(p0.clone().add(new THREE.Vector3(0,1,0)),0xffe14d,24,5);
 floatText(pick(['Wiiii !','Pas mon bidon !','Au secours, Méga-Ronchon !','Bip bip ?!']),p0.clone().add(new THREE.Vector3(0,2.2,0)),'#ffe14d');
 const T=G.T;if(!mrGuardsOn(T.i).length){MRT.guards[T.i]=true;save();setTimeout(()=>{if(mrTrial()===2)say(how==='force'?'Whoosh ! Le réservoir est libre. Frappe le bouton de la pompe pour le remplir !':'Le réservoir est libre ! Frappe le bouton de la pompe pour le remplir.')},500)}
 else if(how!=='force')say('Encore un Ronchonbot sur ce réservoir ! Ton Élan peut les souffler tous d’un coup.');
 setObjective();
}
function mrPump(T){
 if(T.asking||MRT.tanks[T.i])return;if(mrGuardsOn(T.i).length){say('Des Ronchonbots sont assis sur ce réservoir ! Fais-les s’envoler avec ton épée ou ton Élan.');return}
 T.asking=true;NOYAU.SFX.hit();burst(T.btn.getWorldPosition(new THREE.Vector3()),0xffc23d,20,4);
 const k=MRT.tanks.filter(Boolean).length;
 say(k===0?'La pompe marche ! Pour remplir le réservoir, il faut compter les bidons. Réponds !':'Encore un réservoir ! Réponds pour le remplir.');
 setTimeout(()=>askQ({kind:'m',M:mrQ('tank',T.i),easy:false,title:`⛽ Réservoir ${k+1}/3 : compte bien !`,done:first=>{T.asking=false;NOYAU.SAVE.stars+=first?3:1;updHUD();
  MRT.tanks[T.i]=true;save();MSFX.glug();T.lvl=.001;
  for(let j=0;j<5;j++)setTimeout(()=>{const c=makeCan();const p=T.g.position.clone().add(new THREE.Vector3((Math.random()-.5)*3,4.5,(Math.random()-.5)*3));c.position.copy(p);scene.add(c);
   const t0=performance.now();const an=()=>{const q=Math.min(1,(performance.now()-t0)/600);c.position.lerpVectors(p,T.g.position.clone().add(new THREE.Vector3(0,3.6,0)),q);c.rotation.z+=.2;if(q<1)requestAnimationFrame(an);else{scene.remove(c);burst(T.g.position.clone().add(new THREE.Vector3(0,3.6,0)),0x52f06b,8,3)}};an()},j*180);
  const n=MRT.tanks.filter(Boolean).length;
  if(n>=3)setTimeout(()=>monGiveCrystal(MR,1,T.g.position.clone().add(new THREE.Vector3(0,4,0)),'Les trois réservoirs sont pleins ! Épreuve 3 : va au fort de Méga-Ronchon, à l’est du camp. Ses Ronchonbots messagers cachent les messages secrets du Capitaine Grisaille…'),1400);
  else setTimeout(()=>say(`Glou glou glou ! Réservoir plein. Encore ${3-n} réservoir${3-n>1?'s':''} !`),1300);setObjective()}}),700);
}

/* ---------- Épreuve 3 : les messagers et le secret de Grisaille ---------- */
const MR_MSGS=['« Message secret numéro 1 : Ronchonbots, empilez-vous tous… jusqu’au ciel ! »','« Message secret numéro 2 : et prenez le carburant de la Comète. Chut, c’est un secret ! »','« Message secret numéro 3 : mon grand secret, c’est… » Oh ! Le message est bloqué. Réponds pour le débloquer !'];
function mrMakeMsg(){const R=makeRobot();R.g.scale.setScalar(.85);const disc=new THREE.Mesh(new THREE.CylinderGeometry(.42,.42,.12,16),glowM(0x7fe3ff));disc.position.set(0,1.95,0);R.g.add(disc);
 const halo=new THREE.Mesh(new THREE.SphereGeometry(1.1,12,8),glowM(0x7fe3ff,.25));halo.position.y=1.9;R.g.add(halo);return{R,disc}}
function mrSpawnMsg(){
 if(MRW.msg||mrTrial()!==3||MRT.msgs>=3)return;const o=mrMakeMsg();const A=mrA();o.R.g.position.copy(A);scene.add(o.R.g);
 MRW.msg={...o,p:A.clone(),hop:0,st:'run',t:0};floatText('Un messager !',A.clone().add(new THREE.Vector3(0,4,0)),'#7fe3ff');MSFX.holo();
}
function mrMsgUpd(dt){
 const M=MRW.msg;if(!M||M.st!=='run'||NOYAU.state!=='play'||NOYAU.cut)return;
 const p=M.p;const dx=p.x-me.p.x,dz=p.z-me.p.z,d=Math.hypot(dx,dz);M.hop+=dt*10;M.t+=dt;
 const[cx,cz]=MRW.Z3;
 if(d<9&&d>.01){const sp=AGE()<=6?2.4:3.4;let nx=p.x+dx/d*sp*dt,nz=p.z+dz/d*sp*dt;
  const rx=nx-cx,rz=nz-cz,rr=Math.hypot(rx,rz);if(rr>22){const t=new THREE.Vector3(-rz/rr,0,rx/rr);const sg=t.x*dx+t.z*dz>0?1:-1;nx=cx+rx/rr*22+t.x*sg*sp*dt;nz=cz+rz/rr*22+t.z*sg*sp*dt}
  p.x=nx;p.z=nz;M.R.g.rotation.y=Math.atan2(dx,dz);if(Math.random()<dt*1.5)floatText(pick(['Pas mon message !','Hiii !','Top secret !']),p.clone().add(new THREE.Vector3(0,2.6,0)),'#7fe3ff')}
 else if(d>=9){const t=M.t*.6;const tx=cx+Math.sin(t)*10,tz=cz+Math.cos(t*1.3)*8;const ex=tx-p.x,ez=tz-p.z,ed=Math.hypot(ex,ez);if(ed>.3){p.x+=ex/ed*1.6*dt;p.z+=ez/ed*1.6*dt;M.R.g.rotation.y=Math.atan2(ex,ez)}}
 p.y=H(p.x,p.z);M.R.g.position.set(p.x,p.y+Math.abs(Math.sin(M.hop))*.35,p.z);M.R.fL.position.z=.04+Math.sin(M.hop)*.15;M.R.fR.position.z=.04-Math.sin(M.hop)*.15;M.disc.rotation.y+=dt*4;
 if(d<1.9&&!me.car)mrCatchMsg();
}
function mrCatchMsg(){
 const M=MRW.msg;if(!M||M.st!=='run')return;M.st='caught';const p=M.p.clone();const i=MRT.msgs;
 NOYAU.SFX.hit();burst(p.clone().add(new THREE.Vector3(0,1.5,0)),0x7fe3ff,30,6);floatText('Attrapé !',p.clone().add(new THREE.Vector3(0,2.8,0)),'#7fe3ff');MSFX.holo();
 const H0g=MRW.holo;H0g.g.visible=true;H0g.g.position.copy(p).add(new THREE.Vector3(0,2.2,0));H0g.g.rotation.y=Math.atan2(me.p.x-p.x,me.p.z-p.z);H0g.board.visible=false;
 say('Le messager lâche son disque… Un hologramme du Capitaine Grisaille ! '+MR_MSGS[i],true);
 setTimeout(()=>{scene.remove(M.R.g);MRW.msg=null;
  askQ({kind:i===1?'m':'sp',easy:false,title:`📼 Message secret ${i+1}/3`,done:first=>{NOYAU.SAVE.stars+=first?3:1;updHUD();H0g.g.visible=false;MRT.msgs=i+1;save();
   if(MRT.msgs>=3)mrSecretFilm();else{say(`Message ${i+1} sur 3 ! Un autre messager sort du fort… attrape-le !`);setTimeout(mrSpawnMsg,1500)}setObjective()}})},4200);
}
// le petit film du secret de Grisaille
function mrSecretFilm(){
 const v=(x,y,z)=>new THREE.Vector3(x,y,z);const B=MRW.holo;const A=mrA();const P0=A.clone().addScaledVector(MRW.side,-6).add(v(0,3,0));
 B.g.visible=true;B.g.scale.setScalar(1);B.g.position.copy(P0);B.board.visible=true;B.g.rotation.set(0,Math.atan2(MRW.fwd.x,MRW.fwd.z),0);
 const cam=k=>[P0.clone().addScaledVector(MRW.fwd,14).addScaledVector(MRW.side,4).add(v(0,2+k,0)),P0.clone().add(v(0,2.5,0))];
 playFilm([
  {d:5.5,on(){MSFX.holo();say('Grisaille : « Mon grand secret… c’est que je voulais des tempêtes de poussière… pour faire du SURF ! Youhouuu ! »',true)},
   upd(k,dt){const t=performance.now()/1000;B.g.position.y=P0.y+Math.sin(t*3)*.6;B.g.rotation.z=Math.sin(t*2.4)*.25;B.g.position.addScaledVector(MRW.side,Math.sin(t*1.5)*.04)},cam,snap:true},
  {d:4.5,on(){say('« Alors j’ai dit aux Ronchonbots : empilez-vous jusqu’aux nuages et attrapez une tempête pour moi ! Oh… oh… OUPS ! »',true)},
   upd(k,dt){const t=performance.now()/1000;if(k<.6){B.g.rotation.z=Math.sin(t*9)*.5}else{B.g.rotation.z=lerp(B.g.rotation.z,Math.PI*.9,dt*5);B.g.position.y=lerp(B.g.position.y,P0.y-1.5,dt*4);if(!B.fell){B.fell=1;MSFX.tumble();floatText('Patatras !',P0.clone().add(v(0,4,0)),'#7fe3ff')}}},cam},
  {d:4.5,on(){B.fell=0;B.g.visible=false;say('Bip : « Ha ha ! Le Capitaine Grisaille voulait juste faire du surf ! Et Méga-Ronchon a pris le carburant pour s’envoler dans les étoiles… »')},
   upd(k,dt){const t=performance.now()/1000;MRM.anim(dt,t,{happy:1})},cam:k=>[A.clone().addScaledVector(MRW.fwd,22).add(v(0,6,0)),A.clone().add(v(0,5,0))],snap:true}
 ],()=>{B.g.visible=false;B.g.scale.setScalar(.45);B.g.rotation.set(0,0,0);B.board.visible=false;
  monGiveCrystal(MR,2,mrA().add(new THREE.Vector3(0,3,0)),'')});
}

/* ---------- Le film d’annonce (~21 s) ---------- */
const mrFilmCans=[];
function megaIntro(){
 const v=(x,y,z)=>new THREE.Vector3(x,y,z);const C=MRM;const S=shipG.position.clone();
 const CP=S.clone().add(v(9,0,7));CP.y=H(CP.x,CP.z);// les bidons, au pied de la Comète
 const GP=S.clone().add(v(40,0,-22));GP.y=H(GP.x,GP.z);
 for(let i=0;i<3;i++){const c=makeCan();const p=CP.clone().add(v((i-1)*1.1,0,(i%2)*.8));p.y=H(p.x,p.z);c.position.copy(p);c.scale.setScalar(1.3);scene.add(c);mrFilmCans.push(c)}
 C.reset(MR_N());C.g.visible=false;C.sil(true);C.g.position.copy(GP);C.g.rotation.y=Math.atan2(CP.x-GP.x,CP.z-GP.z);C.g.scale.setScalar(1);
 const walk=(to,dt,sp)=>{const d=to.clone().sub(C.g.position);d.y=0;const L=d.length();if(L>.2){C.g.rotation.y+=angDiff(C.g.rotation.y,Math.atan2(d.x,d.z))*Math.min(1,dt*3);C.g.position.addScaledVector(d.normalize(),Math.min(L,dt*sp))}C.g.position.y=H(C.g.position.x,C.g.position.z)};
 let stomp=0,sneezed=0;
 playFilm([
  {d:4.4,on(){say('Bip : « Les bidons de carburant sont prêts ! Bientôt, la Comète pourra décoller vers la Lune… » BOUM… BOUM… « Hein ? La terre tremble ! »');setTimeout(()=>{MSFX.stomp();film.shake=.3},2300);setTimeout(()=>{MSFX.stomp();film.shake=.35},3300)},
   upd(k,dt){mrFilmCans.forEach((c,i)=>c.rotation.y+=dt*(.5+i*.2))},
   cam:k=>[CP.clone().add(v(-7,3,8)),CP.clone().add(v(0,1,0))]},
  {d:5,on(){C.g.visible=true;setTimeout(()=>{C.sil(false);bigText('Méga-Ronchon !');NOYAU.SFX.boing();burst(C.g.position.clone().add(v(0,C.height()+1,0)),0xffc23d,50,8);MSFX.giggle()},1300);
    say('Une tour géante… faite de tous les Ronchonbots empilés ! C’est Méga-Ronchon, avec sa couronne et son gros nez rouge !')},
   upd(k,dt){const t=performance.now()/1000;walk(CP.clone().add(v(3,0,-3)),dt,4.5);C.anim(dt,t,{walk:1});stomp+=dt;if(stomp>.8){stomp=0;MSFX.stomp();film.shake=.25}},
   cam:k=>[CP.clone().add(v(-10,4,12)),C.g.position.clone().add(v(0,5,0))],snap:true},
  {d:5.2,on(){say('Il attrape les bidons… mais son nez le chatouille… ATCHOUUUM ! La tour s’écroule en tas !');setTimeout(()=>{MSFX.atchoum();film.shake=.6},1500);
    setTimeout(()=>{C.collapse(1);MSFX.tumble();floatText('ATCHOUUUM !',C.g.position.clone().add(v(0,6,0)),'#ff6f61')},2100);setTimeout(()=>{MSFX.giggle();C.restack(true);floatText('Oups… on se rempile !',C.g.position.clone().add(v(0,7,0)),'#fff')},3700)},
   upd(k,dt){const t=performance.now()/1000;C.anim(dt,t,{sniff:k>.1&&k<.32,hold:k<.35,lean:k>.22&&k<.3?-.25:0});
    if(k<.3)mrFilmCans.forEach((c,i)=>{const hp=C.arms[i%2].g.getWorldPosition(new THREE.Vector3());c.position.lerp(hp.add(v(0,-.4,0)),Math.min(1,dt*4))})},
   cam:k=>[C.g.position.clone().add(v(-8,5,9)),C.g.position.clone().add(v(0,4,0))]},
  {d:3.6,on(){say('Un robot est même à l’envers, les pieds en l’air ! Ha ha ! Et Méga-Ronchon file vers son fort, à l’est, avec le carburant !');NOYAU.SFX.no()},
   upd(k,dt){const t=performance.now()/1000;const away=C.g.position.clone().add(v(30,0,-30));walk(away,dt,k<.2?0:7);C.anim(dt,t,{walk:k>.2,hold:1});
    mrFilmCans.forEach((c,i)=>{const hp=C.arms[i%2].g.getWorldPosition(new THREE.Vector3());c.position.copy(hp.add(v(0,-.4-i*.3,0)))});stomp+=dt;if(stomp>.5){stomp=0;MSFX.stomp()}},
   cam:k=>[CP.clone().add(v(-6,4,6)),C.g.position.clone().add(v(0,4,0))]},
  {d:3.6,on(){for(const c of mrFilmCans)scene.remove(c);mrFilmCans.length=0;C.reset(MR_N());C.g.visible=true;C.sil(false);C.g.position.copy(mrA());C.g.rotation.y=Math.atan2(MRW.fwd.x,MRW.fwd.z);
    say('Le voilà devant son fort. Épreuve 1 : monte sur le glisseur et gagne la course du carburant dans le canyon !')},
   upd(k,dt){const t=performance.now()/1000;C.anim(dt,t,{hold:1})},
   cam:k=>{const A=mrA();const a=Math.atan2(MRW.fwd.x,MRW.fwd.z)+.5-k*.5;return[A.clone().add(v(Math.sin(a)*40,12+k*3,Math.cos(a)*40)),A.clone().add(v(0,5,0))]},snap:true}
 ],()=>{for(const c of mrFilmCans)scene.remove(c);mrFilmCans.length=0;C.sil(false);MR.s.film=true;save();MR.start();
  fadeTo(()=>{const sp0=P.speeder;car.p.set(sp0[0],H(...sp0)+.6,sp0[1]);car.yaw=Math.atan2(RACE_SAMPLES[MRW.S0].x-sp0[0],RACE_SAMPLES[MRW.S0].z-sp0[1]);car.spd=0;car.col.x=car.p.x;car.col.z=car.p.z;sp.g.position.copy(car.p);sp.g.rotation.set(0,car.yaw,0);
   if(me.car)mount(false);me.p.set(sp0[0]-2,0,sp0[1]-2);me.p.y=H(me.p.x,me.p.z);me.v.set(0,0,0);me.yaw=Math.atan2(car.p.x-me.p.x,car.p.z-me.p.z);NOYAU.camYaw=me.yaw+Math.PI;hero.g.position.copy(me.p);setObjective()},
   ()=>{setTimeout(()=>{if(NOYAU.state==='play'&&!NOYAU.cut)say('Monte sur le glisseur orange, puis va jusqu’à l’arche verte du canyon !')},300)});
 });
}
MR.ready=()=>IS_MARS&&SV.panels&&WS.intro&&monAfter(RF)&&!tour.on&&!race.on;
MR.intro=()=>megaIntro();

/* ---------- Placement selon l’avancée ---------- */
function mrPlace(){
 if(!IS_MARS)return;const C=MRM;const fr=MR.s.friend;C.g.scale.setScalar(1);
 if(!MR.s.film){C.g.visible=false;MRW.tcol.off=true;return}
 C.g.visible=true;C.sil(false);const A=mrA();C.g.position.copy(A);C.g.rotation.y=Math.atan2(MRW.fwd.x,MRW.fwd.z);
 if(!fight.on)C.reset(fr?MR_N():MR_N());MRW.tcol.off=false;MRW.tcol.r=fr?1.8:1.8;
}
MR.start=()=>{
 if(!IS_MARS)return;const fr=MR.s.friend,L=MRW.lair;const st=MR.s.film&&!fr;
 if(mrRace.on)mrRaceStop();MRW.startA.visible=st&&!MR.s.crys[0];
 // réservoirs : pleins si l’épreuve est faite (ou ami)
 MRW.tanks.forEach(T=>{const full=fr||MR.s.crys[1]||MRT.tanks[T.i];T.lvl=full?1:0;T.fuel.scale.y=full?2.9:.02;T.fuel.position.y=full?.4+1.45:.41;T.g.visible=MR.s.film||fr;T.col.off=!T.g.visible;T.asking=false});
 MRW.guards.forEach(G=>{const on=st&&!MR.s.crys[1]&&!MRT.guards[G.T.i];G.st=on?'sit':'gone';G.tw=null;G.R.g.visible=on;G.R.g.position.copy(G.home)});
 if(MRW.msg){scene.remove(MRW.msg.R.g);MRW.msg=null}MRW.holo.g.visible=false;
 MRW.minis.forEach(o=>{o.done=fr||MRT.mini[o.i];o.asking=false;o.C.reset(o.C.n);o.C.g.visible=st&&!o.done;o.col.off=!o.C.g.visible});
 mrClearFight();
 if(fr)L.openDoor(true);else L.close();L.setSlots(monCrys(MR));
 mrPlace();
};
MR.busy=()=>!!(mrRace.on||MRW.tanks.some(T=>T.asking)||(MRW.msg&&MRW.msg.st==='caught')||MRW.minis.some(o=>o.asking));

/* ---------- Session 1 : cibles, carnet, mini-carte ---------- */
const mrTankNext=()=>MRW.tanks.find(T=>!MRT.tanks[T.i])||null;
const mrMiniNext=()=>MRW.minis.find(o=>!MRT.mini[o.i])||null;
MR.trials=()=>[
 {d:MR.s.crys[0],e:'⏱️',t:'La course du carburant : en glisseur dans le canyon, attrape les gouttes et passe les 3 stations',p:MRT.best?`${MRT.best} s`:''},
 {d:MR.s.crys[1],e:'⛽',t:'Remplis les 3 réservoirs de la Comète (chasse les Ronchonbots, puis compte)',p:`${MRT.tanks.filter(Boolean).length}/3`},
 {d:MR.s.crys[2],e:'📼',t:'Attrape les 3 messagers : le secret du Capitaine Grisaille',p:`${Math.min(3,MRT.msgs)}/3`}];
MR.target=()=>{
 const tr=mrTrial();
 if(tr===1){if(mrRace.on){if(mrRace.cd>0)return[car.p.x,car.p.z,'Prêt ? 3… 2… 1…'];const P0=MRW.pumps.find(P=>!P.done);
   if(P0)return[P0.x,P0.z,`Fonce vers la station ${P0.i+1} ! (💧 ${mrRace.drops}/10)`];const e=RACE_SAMPLES[MRW.S1];return[e.x,e.z,'Fonce jusqu’à l’arrivée !']}
  if(!me.car)return[car.p.x,car.p.z,'Épreuve 1 : monte sur le glisseur orange pour la course du carburant'];
  const s=RACE_SAMPLES[MRW.S0];return[s.x,s.z,'Épreuve 1 : passe sous l’arche verte du canyon pour commencer la course']}
 if(tr===2){const T=mrTankNext();if(!T)return null;if(mrGuardsOn(T.i).length)return[T.x,T.z,`Épreuve 2 : fais s’envoler les Ronchonbots assis sur le réservoir (${MRT.tanks.filter(Boolean).length}/3)`];
  return[T.px,T.pz,`Épreuve 2 : frappe le bouton de la pompe pour remplir le réservoir (${MRT.tanks.filter(Boolean).length}/3)`]}
 if(tr===3){if(MRW.msg&&MRW.msg.st==='run'&&mrNear(MRW.Z3,60))return[MRW.msg.p.x,MRW.msg.p.z,`Épreuve 3 : attrape le messager ! (${MRT.msgs}/3)`];
  return[MRW.Z3[0],MRW.Z3[1],`Épreuve 3 : va au fort de Méga-Ronchon, à l’est du camp (${MRT.msgs}/3)`]}
 return null;
};
MR.target2=()=>{const o=mrMiniNext();if(o)return[o.x,o.z,`Session 2 : fais tomber les petites tours devant le fort (${MRT.mini.filter(Boolean).length}/3)`];
 return[MRW.A[0],MRW.A[1],'Entre dans l’arène : fais tomber Méga-Ronchon !']};
MR.map=(c,tx,tz)=>{
 if(!MR.s.film)return;c.font='20px sans-serif';const tr=mrTrial();
 if(tr===1&&!mrRace.on){const s=RACE_SAMPLES[MRW.S0];c.fillText('🏁',tx(s.x),tz(s.z))}
 if(tr===1&&mrRace.on){for(const P of MRW.pumps)if(!P.done)c.fillText('⛽',tx(P.x),tz(P.z))}
 if(tr===2)for(const T of MRW.tanks)if(!MRT.tanks[T.i])c.fillText('⛽',tx(T.x),tz(T.z));
 if(tr===3&&MRW.msg)c.fillText('📼',tx(MRW.msg.p.x),tz(MRW.msg.p.z));
 if(monSession(MR)===2)for(const o of MRW.minis)if(!MRT.mini[o.i])c.fillText('🤖',tx(o.x),tz(o.z));
 c.fillText(MR.s.friend?'🤖':'😤',tx(MRW.A[0]),tz(MRW.A[1]));
};

/* ---------- Session 2 : les petites tours (combien de robots restent ?) ---------- */
function mrMiniHit(o){
 o.asking=true;const C=o.C;const n=C.count();const gone=Math.max(1,Math.min(n-1,Math.round(n*(.3+Math.random()*.35))));
 NOYAU.SFX.hit();MSFX.tumble();NOYAU.camShake=.25;
 C.collapse(n-gone);floatText('Wiii !',o.C.g.position.clone().add(new THREE.Vector3(0,3,0)),'#ffe14d');
 say(o.i===0?`Badaboum ! ${gone>1?gone+' robots sont tombés':'Un robot est tombé'}. Combien en reste-t-il dans la petite tour ? Réponds pour la faire tomber toute entière !`:'Badaboum ! Combien en reste-t-il ? Réponds pour la faire tomber !');
 setTimeout(()=>mrAskTower(`🤖 Petite tour ${MRT.mini.filter(Boolean).length+1}/3`,{before:n,gone},()=>{o.asking=false;MRT.mini[o.i]=true;save();
  C.collapse(0);MSFX.giggle();burst(C.g.position.clone().add(new THREE.Vector3(0,2,0)),0xffe14d,40,6);bigText('Strike !');o.col.off=true;
  setTimeout(()=>{o.C.g.visible=false;burst(o.C.g.position.clone().add(new THREE.Vector3(0,1,0)),0x9ff3ff,30,5);NOYAU.SFX.poof()},1600);
  const k=MRT.mini.filter(Boolean).length;say(k<3?`Toute la petite tour est tombée ! Les robots rigolent et s’en vont. Encore ${3-k} !`:'Les trois petites tours sont tombées ! Méga-Ronchon est furieux… Entre dans l’arène !');setObjective()}),1200);
}
MR.strike=R=>{
 if(!IS_MARS||me.monHit||fight.on)return false;const tr=mrTrial();
 if(tr===2){for(const G of MRW.guards)if(G.st==='sit'&&Math.hypot(G.home.x-me.p.x,G.home.z-me.p.z)<R+1.9){me.monHit=true;mrShoo(G,'sword');return true}
  const T=mrTankNext();if(T&&Math.hypot(T.px-me.p.x,T.pz-me.p.z)<R+1.4){me.monHit=true;mrPump(T);return true}}
 if(tr===3&&MRW.msg&&MRW.msg.st==='run'&&Math.hypot(MRW.msg.p.x-me.p.x,MRW.msg.p.z-me.p.z)<R+1.4){me.monHit=true;mrCatchMsg();return true}
 if(monSession(MR)===2){const o=mrMiniNext();if(o&&!o.asking&&Math.hypot(o.x-me.p.x,o.z-me.p.z)<R+1.8){me.monHit=true;mrMiniHit(o);return true}}
 return false;
};
MR.force=p=>{
 if(!IS_MARS)return;const tr=mrTrial();
 if(tr===2){let any=false;for(const G of MRW.guards)if(G.st==='sit'&&Math.hypot(G.home.x-p.x,G.home.z-p.z)<8.5){mrShoo(G,'force');any=true}}
 if(monSession(MR)===2&&!fight.on){const o=mrMiniNext();if(o&&!o.asking&&Math.hypot(o.x-p.x,o.z-p.z)<8)mrMiniHit(o)}
};

/* ---------- Interactions ---------- */
if(IS_MARS){
 ITEMS.push({pos:()=>{const T=mrTankNext()||MRW.tanks[0];return new THREE.Vector3(T.px,0,T.pz)},r:2.6,icon:'⛽',label:'Remplir',cond:()=>!me.car&&mrTrial()===2&&!!mrTankNext()&&!mrTankNext().asking&&monCur()===MR,act:()=>mrPump(mrTankNext())});
 ITEMS.push({pos:()=>new THREE.Vector3(MRW.A[0],0,MRW.A[1]),r:5,icon:'🤖',label:'Méga-Ronchon',cond:()=>!me.car&&MR.s.film&&!MR.s.friend&&!fight.on&&monSession(MR)===1.5,act:()=>{
  say(`Chut… Méga-Ronchon fait la sieste, tous ses robots ronflent en chœur. Son fort s’ouvrira dans ${monWaitMin(MR)} minute${monWaitMin(MR)>1?'s':''}, ou à ta prochaine visite.`);MSFX.snore()}});
 ITEMS.push({pos:()=>MRM.g.position,r:5,icon:'🤖',label:'Méga-Ronchon',cond:()=>!me.car&&MR.s.friend&&!fight.on&&!tour.on&&MRM.g.visible,act:()=>{
  MRM.wob=1;MSFX.giggle();
  say(pick(['Méga-Ronchon : « Bip bip ! Tu savais ? Pour quitter Mars, une fusée doit aller à environ 5 kilomètres par seconde. Sur Terre, il en faut 11 ! »','Méga-Ronchon : « On s’empile pour voir les étoiles. Un jour, on ira sur la Lune avec toi ! »','Méga-Ronchon : « At… at… ATCHOUM ! Oh pardon, ça chatouille d’être tout en haut ! »','Méga-Ronchon : « Bravo, Chevalier ! Tu as vu la Comète décoller ? Quel bruit ! »']))}});
}

/* ---------- Session 2 : le combat, en 3 phases ---------- */
const MRF={introT:0,bendT:0,bent:0,bolts:0,boltT:0,run:0,runT:0,up:0,said:false};
function mrClearFight(){for(const b of MRW.bolts)scene.remove(b.g);MRW.bolts.length=0;for(const r of MRW.runners)scene.remove(r.R.g);MRW.runners.length=0;MRW.ring&&(MRW.ring.visible=false)}
function mrBolt(){const g=new THREE.Group();const m=lam(0xbfc6d6,{flatShading:true});mesh(new THREE.CylinderGeometry(.5,.5,.35,6),m,0,0,0,g).rotation.x=Math.PI/2;mesh(new THREE.CylinderGeometry(.18,.18,1.4,8),lam(0x8e98ab),0,0,0,g).rotation.z=Math.PI/2;
 const h=new THREE.Mesh(new THREE.SphereGeometry(.9,10,8),glowM(0xffe14d,.25));g.add(h);return g}
let mrBeforeHit=0;
MR.fight={
 pos:()=>mrA(),rad:()=>1.9,
 hint:()=>fight.mode==='stun'?'Vite, frappe la tour avec ton épée !':fight.mode==='q'?'Réponds pour recharger ton épée':fight.mode==='intro'?'Méga-Ronchon sort de son fort…':MR.fight.phases[fight.ph].hint,
 start(){const L=MRW.lair;L.openDoor();MRM.g.visible=true;MRM.reset(MR_N());MRF.introT=0;MRW.ring.visible=true;NOYAU.Music.boss(true);
  say('Méga-Ronchon : « Grrr ! Ce carburant est à nous ! On veut voir les étoiles ! » Fais tomber la tour, robot par robot !',true)},
 stun(on){if(on){mrClearFight();MRW.ring.visible=true;MRM.bend=0;MSFX.giggle()}},
 ouch(){mrBeforeHit=MRM.count();const pc=MRM.pop();const n2=MR_N()>8&&MRM.count()>2?MRM.pop():null;MSFX.wiii();MSFX.clang();MRM.wob=1;
  floatText(pick(['Wiiii !','Bip bip bip !','Oh là là !']),MRM.headPos().add(new THREE.Vector3(0,1,0)),'#ffe14d')},
 upd(dt,t){
  if(fight.mode==='intro'){MRF.introT+=dt;if(MRF.introT>3)fightPhase()}
  const st=fight.mode==='stun'||fight.mode==='q';const P=MRF;
  if(fight.mode!=='stun'&&fight.mode!=='q'){const A=mrA();MRM.g.rotation.y+=angDiff(MRM.g.rotation.y,Math.atan2(me.p.x-A.x,me.p.z-A.z))*Math.min(1,dt*2)}
  MRM.anim(dt,t,{dizzy:st,bend:fight.ph===0&&fight.mode==='act'?P.bent:0,sniff:fight.ph===0&&P.bent>.5});
  if(st&&Math.random()<dt*.6)floatText(pick(['Ça tourne…','Bip… bip…','Hi hi hi !']),MRM.headPos().add(new THREE.Vector3(0,1,0)),'#ffe14d');
 },
 phases:[
  {intro:'Phase 1 : quand Méga-Ronchon se penche vers toi, souffle sur son gros nez avec ton Élan (ou chatouille-le avec ton épée) !',hint:'Quand il se penche : Élan ou épée sur son nez',nope:'Attends qu’il se penche, puis vise son nez !',
   begin(){MRF.bendT=0;MRF.bent=0},again(){MRF.bendT=0;MRF.bent=0},
   // il reste droit, se penche vers toi en grognant, reste penché (c’est le moment !), puis se redresse
   upd(dt,t){const wait=AGE()<=6?2.2:2,down=AGE()<=6?3.2:2.5,per=wait+1+down+.8;const prev=MRF.bendT;MRF.bendT=(MRF.bendT+dt)%per;const ph=MRF.bendT;
    if(prev<wait&&ph>=wait){MSFX.stomp();floatText('Grrr… je me penche !',MRM.headPos(),'#ffb35c')}
    MRF.bent=ph<wait?0:ph<wait+1?(ph-wait)*1.15:ph<wait+1+down?1.15:Math.max(0,1.15-(ph-wait-1-down)*1.5)},
   force(p){mrNoseTry(p,8)},strike(R){return mrNoseTry(me.p,R+2.2)}},
  {intro:'Phase 2 : il lance des boulons-boomerangs ! Frappe-les avec ton épée pour les lui renvoyer.',hint:'Renvoie les boulons avec ton épée',nope:'Renvoie-lui d’abord ses boulons !',
   begin(){MRF.bolts=0;MRF.boltT=1.5;mrClearFight();MRW.ring.visible=true},again(){MRF.bolts=0;MRF.boltT=1.8;mrClearFight();MRW.ring.visible=true},
   upd(dt,t){const A=mrA();MRF.boltT-=dt;const need=AGE()<=6?2:3;
    if(MRF.boltT<=0&&NOYAU.state==='play'&&MRW.bolts.filter(b=>b.st==='go').length<1){MRF.boltT=AGE()<=6?3.6:2.8;const g=mrBolt();const from=A.clone().add(new THREE.Vector3(0,MRM.height()*.6,0));g.position.copy(from);scene.add(g);
     const to=me.p.clone();const d=to.clone().sub(from);d.y=0;const L=d.length()||1;const sp=AGE()<=6?6:7.5;MRW.bolts.push({g,st:'go',v:new THREE.Vector3(d.x/L*sp,0,d.z/L*sp),t:0,life:L/sp+1.6,y0:from.y,dur:L/sp});MSFX.whoosh?MSFX.whoosh():NOYAU.SFX.swing(.6);floatText('Boulon !',from.clone(),'#bfc6d6')}
    for(let i=MRW.bolts.length-1;i>=0;i--){const b=MRW.bolts[i];b.t+=dt;b.g.rotation.x+=dt*14;
     if(b.st==='go'){b.g.position.addScaledVector(b.v,dt);const gy=H(b.g.position.x,b.g.position.z)+1;const q=Math.min(1,b.t/b.dur);b.g.position.y=lerp(b.y0,gy,q)+Math.sin(q*Math.PI)*2.5;
      if(NOYAU.state==='play'&&b.g.position.distanceTo(me.p.clone().add(new THREE.Vector3(0,1,0)))<1.1&&me.inv<=0){me.v.x=b.v.x*1.2;me.v.z=b.v.z*1.2;me.v.y=5;me.ground=false;me.inv=1;NOYAU.SFX.boing();floatText('Boing !',me.p.clone().add(new THREE.Vector3(0,2.2,0)),'#fff');scene.remove(b.g);MRW.bolts.splice(i,1);
       if(!MRF.said){MRF.said=true;say('Boing ! Frappe le boulon avec ton épée juste avant qu’il arrive !')}continue}
      if(b.t>b.life){burst(b.g.position.clone(),0xbfc6d6,10,3);scene.remove(b.g);MRW.bolts.splice(i,1)}}
     else{const tgt=A.clone().add(new THREE.Vector3(0,MRM.height()*.5,0));const d=tgt.sub(b.g.position);const L=d.length();b.g.position.addScaledVector(d.normalize(),Math.min(L,dt*18));
      if(L<1.5){scene.remove(b.g);MRW.bolts.splice(i,1);MRF.bolts++;MSFX.clang();MRM.wob=.8;burst(b.g.position.clone(),0xffe14d,30,6);floatText(`Bonk ! ${MRF.bolts}/${need}`,MRM.headPos(),'#ffe14d');
       if(MRF.bolts>=need)fightStun('Bonk ! Méga-Ronchon a la tête qui tourne ! Vite, frappe la tour avec ton épée !');else if(MRF.bolts===1)say('Bien renvoyé ! Encore '+(need-1)+' !')}}}},
   strike(R){let best=null,bd=1e9;for(const b of MRW.bolts){if(b.st!=='go')continue;const d=Math.hypot(b.g.position.x-me.p.x,b.g.position.z-me.p.z);if(d<R+1.6&&d<bd){bd=d;best=b}}
    if(!best)return false;me.monHit=true;best.st='back';NOYAU.SFX.hit();burst(best.g.position.clone(),0x9ff3ff,20,5);floatText('Renvoyé !',best.g.position.clone().add(new THREE.Vector3(0,1.2,0)),'#9ff3ff');return true}},
  {intro:'Phase 3 : des petits Ronchonbots courent pour remonter sur la tour ! Touche-les avant qu’ils grimpent dessus.',hint:'Arrête les petits robots avant qu’ils remontent',nope:'Arrête d’abord les petits robots qui courent !',
   begin(){MRF.run=0;MRF.runT=.8;MRF.up=0;mrClearFight();MRW.ring.visible=true},again(){MRF.run=0;MRF.runT=1;MRF.up=0;mrClearFight();MRW.ring.visible=true},
   upd(dt,t){const A=mrA();MRF.runT-=dt;const need=AGE()<=6?4:5;
    if(MRF.runT<=0&&NOYAU.state==='play'&&MRW.runners.length<(AGE()<=6?2:3)){MRF.runT=AGE()<=6?2.4:1.8;const R=makeRobot();const a=Math.random()*Math.PI*2;const p=A.clone().add(new THREE.Vector3(Math.sin(a)*11,0,Math.cos(a)*11));p.y=H(p.x,p.z);R.g.position.copy(p);scene.add(R.g);
     MRW.runners.push({R,p,hop:Math.random()*6});floatText('J’arrive !',p.clone().add(new THREE.Vector3(0,2.2,0)),'#ffb35c')}
    for(let i=MRW.runners.length-1;i>=0;i--){const r=MRW.runners[i];r.hop+=dt*9;if(NOYAU.state==='play'){const d=A.clone().sub(r.p);d.y=0;const L=d.length();const sp=AGE()<=6?1.7:2.2;if(L>.1)r.p.addScaledVector(d.normalize(),Math.min(L,dt*sp));r.p.y=H(r.p.x,r.p.z);r.R.g.rotation.y=Math.atan2(d.x,d.z);
      if(L<2.2){scene.remove(r.R.g);MRW.runners.splice(i,1);MRF.up++;MRM.wob=.5;MSFX.giggle();floatText('Hop ! Remonté !',MRM.headPos(),'#ffb35c');
       if(MRF.up>=3){MRF.up=0;MRF.run=Math.max(0,MRF.run-1);say('Trois robots sont remontés… Touche-les plus vite, avant qu’ils arrivent à la tour !')}continue}}
     r.R.g.position.set(r.p.x,r.p.y+Math.abs(Math.sin(r.hop))*.3,r.p.z);r.R.fL.position.z=.04+Math.sin(r.hop)*.15;r.R.fR.position.z=.04-Math.sin(r.hop)*.15;
     if(NOYAU.state==='play'&&Math.hypot(r.p.x-me.p.x,r.p.z-me.p.z)<1.4)mrRunnerPoof(r)}},
   strike(R){let best=null,bd=1e9;for(const r of MRW.runners){const d=Math.hypot(r.p.x-me.p.x,r.p.z-me.p.z);if(d<R+1.3&&d<bd){bd=d;best=r}}if(!best)return false;me.monHit=true;mrRunnerPoof(best);return true},
   force(p){for(const r of[...MRW.runners])if(Math.hypot(r.p.x-p.x,r.p.z-p.z)<8)mrRunnerPoof(r)}}
 ],
 win(done){
  mrClearFight();MRW.ring.visible=false;MRM.reset(MR_N());MRM.collapse(0);MSFX.atchoum();NOYAU.camShake=.6;MRW.tcol.off=true;
  setTimeout(()=>{MSFX.tumble();floatText('ATCHOUUUUM !',mrA().add(new THREE.Vector3(0,5,0)),'#ff6f61');bigText('Badaboum !')},600);
  setTimeout(()=>{MSFX.giggle();burst(mrA().add(new THREE.Vector3(0,2,0)),0xffe14d,60,7);burst(mrA().add(new THREE.Vector3(0,2,0)),0x52f06b,40,6)},1500);
  MR.s.friend=true;MR.s.date=today();NOYAU.SAVE.stars+=25;NOYAU.SAVE.rang='chevalier';save();updHUD();
  say('Méga-Ronchon (dans le tas) : « Hi hi hi ! Pardon, Chevalier… On voulait juste voir les étoiles de tout près ! Tiens, on te rend le carburant. Et on vient voir la Comète décoller ! »',true);
  setTimeout(()=>{MRM.reset(MR_N());fadeTo(()=>{const S=shipG.position;me.p.set(S.x+12,0,S.z+12);me.p.y=H(me.p.x,me.p.z);me.v.set(0,0,0);me.yaw=Math.atan2(S.x-me.p.x,S.z-me.p.z);hero.g.position.copy(me.p);if(me.car)mount(false)},()=>mrRewardFilm(done))},7000);
 }
};
function mrNoseTry(p,r){
 if(fight.mode!=='act'||fight.ph!==0||MRF.bent<.85)return false;const h=MRM.headPos();if(Math.hypot(h.x-p.x,h.z-p.z)>r)return false;me.monHit=true;
 MRF.bent=0;MRF.bendT=0;MSFX.atchoum();NOYAU.camShake=.5;setTimeout(()=>{MSFX.tumble();burst(h.clone(),0xffffff,40,6)},600);
 floatText('ATCHOUUUM !',h.clone().add(new THREE.Vector3(0,1.5,0)),'#ff6f61');fightStun('ATCHOUM ! Il a éternué si fort que la tour tremble ! Vite, frappe-la avec ton épée !');return true}
function mrRunnerPoof(r){const i=MRW.runners.indexOf(r);if(i<0)return;MRW.runners.splice(i,1);scene.remove(r.R.g);NOYAU.SFX.poof();burst(r.p.clone().add(new THREE.Vector3(0,1,0)),0xffe14d,24,5);
 MRF.run++;const need=AGE()<=6?4:5;floatText(`Pouf ! ${MRF.run}/${need}`,r.p.clone().add(new THREE.Vector3(0,2,0)),'#ffe14d');
 if(MRF.run>=need)fightStun('Plus personne pour remonter ! La tour vacille… Frappe-la avec ton épée !')}
// la question de la phase : combien de robots restent dans la tour ? (niveau normal de l’enfant)
MR.fightAsk=onOk=>{const b=mrBeforeHit||MRM.count()+1,g=Math.max(1,b-MRM.count());mrAskTower('⚡ Recharge ton épée : combien de robots ?',{before:b,gone:g},onOk)};

/* ---------- La récompense : le décollage filmé et le rang de Chevalier ---------- */
function mrRewardFilm(done){
 const v=(x,y,z)=>new THREE.Vector3(x,y,z);const S=shipG.position.clone();const y0=S.y;const C=MRM;
 const TP=S.clone().add(v(14,0,-8));TP.y=H(TP.x,TP.z);C.g.visible=true;C.g.position.copy(TP);C.g.rotation.y=Math.atan2(S.x-TP.x,S.z-TP.z);C.reset(MR_N());MRW.tcol.off=true;
 const fws=()=>{for(let i=0;i<5;i++)setTimeout(()=>{MSFX.fw();burst(S.clone().add(v((Math.random()-.5)*30,22+Math.random()*14,(Math.random()-.5)*30)),[0xff6f9f,0xffd23d,0x52f06b,0x9ff3ff,0xc77dff][i],60,10)},i*450)};
 playFilm([
  {d:4.4,on(){say('Les Ronchonbots versent le carburant dans la Comète. Glou glou glou ! Le plein est fait !');MSFX.glug();setTimeout(MSFX.glug,1200);
    MRW.tanks.forEach(T=>{T.fuel.scale.y=2.9;T.fuel.position.y=1.85})},
   upd(k,dt){const t=performance.now()/1000;C.anim(dt,t,{happy:1,wave:1});if(Math.random()<dt*6){const T=MRW.tanks[Math.floor(Math.random()*3)];burst(T.g.position.clone().add(v(0,3.6,0)),0x52f06b,6,3)}},
   cam:k=>[S.clone().add(v(-18,6,16)),S.clone().add(v(0,4,0))],snap:true},
  {d:3.6,on(){say('Vol d’essai ! Trois… deux… un…');bigText('3');MSFX.tick();setTimeout(()=>{bigText('2');MSFX.tick()},1100);setTimeout(()=>{bigText('1');MSFX.tick()},2200)},
   upd(k,dt){const t=performance.now()/1000;C.anim(dt,t,{happy:1})},
   cam:k=>[S.clone().add(v(22,4,20)),S.clone().add(v(0,10,0))],snap:true},
  {d:5,on(){flame.visible=true;NOYAU.SFX.rumble&&NOYAU.SFX.rumble(1);NOYAU.SFX.turbo();bigText('Décollage !');say('DÉCOLLAGE ! La Comète s’envole vers le ciel de Mars !')},
   upd(k,dt){const t=performance.now()/1000;const q=Math.max(0,k*5-.4);shipG.position.y=y0+q*q*2.2;flame.scale.set(1+Math.sin(t*40)*.08,1+Math.sin(t*33)*.15,1);
    if(k<.4&&Math.random()<.6)burst(v(S.x+(Math.random()-.5)*8,y0+.5,S.z+(Math.random()-.5)*8),0xe08a57,6,4);C.anim(dt,t,{happy:1,wave:1});film.shake=k<.5?.3:.1},
   cam:k=>[S.clone().add(v(26,3,24)),v(S.x,shipG.position.y+8,S.z)]},
  {d:4.6,on(){fws();say('Elle monte, elle monte… Pour quitter Mars, il faut aller à environ 5 kilomètres par seconde ! Sur la Terre, il en faut 11.')},
   upd(k,dt){const t=performance.now()/1000;shipG.position.y+=dt*(14+k*20);flame.scale.set(1+Math.sin(t*40)*.08,1.3+Math.sin(t*33)*.15,1)},
   cam:k=>[v(S.x+30,y0+30+k*30,S.z+40),v(S.x,shipG.position.y,S.z)]},
  {d:5.6,on(){flame.visible=false;NOYAU.SFX.rumble&&NOYAU.SFX.rumble(0);shipG.position.y=y0;NOYAU.SFX.win();bigText('Chevalier !');fws();setTimeout(fws,2300);
    say(`La Comète revient se poser : elle est prête pour la Lune ! Et pour ton courage, ${NOYAU.SAVE.name?esc(NOYAU.SAVE.name)+', tu deviens':'tu deviens'} Chevalier des Étoiles ! Bravo !`)},
   upd(k,dt){const t=performance.now()/1000;C.anim(dt,t,{happy:1,wave:1});hero.g.position.copy(me.p);hero.g.rotation.y=me.yaw;hero.armR.rotation.x=-2.6;hero.armR.rotation.z=Math.sin(t*6)*.2},
   cam:k=>{const a=me.yaw+Math.PI*.85+k*.6;return[me.p.clone().add(v(Math.sin(a)*7,3,Math.cos(a)*7)),me.p.clone().add(v(0,1.4,0))]},snap:true}
 ],()=>{flame.visible=false;NOYAU.SFX.rumble&&NOYAU.SFX.rumble(0);shipG.position.y=y0;mrPlace();
  showFriendCard(MR,()=>showTeaser(MR.next,()=>{done();
   say(WS.boss?'Méga-Ronchon est ton ami : il garde son fort, à l’est. La Comète a le plein : quand tu veux, monte dedans pour aller sur la Lune !':'Méga-Ronchon est ton ami ! Pour partir sur la Lune, il reste à retrouver les trois cristaux de Mars et à battre le Capitaine Grisaille.')}))});
}

/* ---------- Mise à jour ---------- */
let mrIdle=0,mrMsgT=0,mrSnoreT=0;
MR.upd=(dt,t)=>{
 if(!IS_MARS)return;const tr=mrTrial();const C=MRM;
 // les gardiens qui s’envolent
 for(const G of MRW.guards){if(G.st==='fly'&&G.tw){G.tw.t+=dt;const q=Math.min(1,G.tw.t/1.4);G.R.g.position.lerpVectors(G.tw.a,G.tw.b,q);G.R.g.position.y+=Math.sin(q*Math.PI)*6;G.R.g.rotation.x+=dt*10;if(q>=1){G.st='gone';G.R.g.visible=false}}
  else if(G.st==='sit'){G.R.b.rotation.z=Math.sin(t*2+G.j)*.1;G.R.eyeM.color.setHex(Math.hypot(G.home.x-me.p.x,G.home.z-me.p.z)<10?0xffb35c:0xfff2b0)}}
 MRW.tanks.forEach(T=>{const want=MRT.tanks[T.i]||MR.s.friend?1:0;if(T.lvl<want){T.lvl=Math.min(1,T.lvl+dt*.6)}const s=Math.max(.02,(T.lvl>0?T.lvl:0)*2.9);if(Math.abs(T.fuel.scale.y-s)>.01&&T.lvl>0){T.fuel.scale.y=s;T.fuel.position.y=.4+s/2}
  T.btn.material.color.setHex(tr===2&&!MRT.tanks[T.i]&&!mrGuardsOn(T.i).length?(Math.sin(t*6)>0?0xffe14d:0xff6f61):MRT.tanks[T.i]?0x52f06b:0x888888)});
 for(const d of MRW.drops)if(d.m.visible){d.m.rotation.y+=dt*2;d.m.position.y+=Math.sin(t*3+d.k)*.01}
 MRW.startA.visible=tr===1&&!mrRace.on;
 if(film.on)return;
 mrRaceUpd(dt);
 if(tr===1&&!mrRace.on&&me.car&&!race.on&&NOYAU.state==='play'&&!NOYAU.cut){const s=RACE_SAMPLES[MRW.S0];if(Math.hypot(car.p.x-s.x,car.p.z-s.z)<8)mrRaceStart()}
 if(tr===3){mrMsgUpd(dt);if(!MRW.msg&&MRT.msgs<3&&mrNear(MRW.Z3,45)){mrMsgT+=dt;if(mrMsgT>1.2){mrMsgT=0;mrSpawnMsg();if(MRT.msgs===0)say('Regarde ! Un Ronchonbot messager sort du fort avec un disque qui brille. Attrape-le !')}}}
 // les petites tours rigolent
 MRW.minis.forEach(o=>{if(o.C.g.visible)o.C.anim(dt,t,{})});
 if(fight.on)return;
 const L=MRW.lair;if(!MR.s.friend)L.setSlots(monCrys(MR));L.glow.material.opacity=.18+Math.sin(t*3)*.08;
 if(MR.s.film&&!MR.s.friend){const se=monSession(MR);C.anim(dt,t,{hold:se<2,dizzy:false});
  if(se===1.5){mrSnoreT+=dt;if(mrSnoreT>4&&mrNear(MRW.A,40)){mrSnoreT=0;MSFX.snore();floatText('Z z z…',C.headPos(),'#c9b8ff')}}
  else if(Math.random()<dt*.15&&mrNear(MRW.A,35))floatText(pick(['Grrr !','C’est notre carburant !','On veut les étoiles !']),C.headPos(),'#ffb35c')}
 else if(MR.s.friend){C.anim(dt,t,{happy:1,wave:mrNear(MRW.A,25)});mrIdle+=dt;if(mrIdle>15&&NOYAU.state==='play'&&mrNear(MRW.A,40)){mrIdle=0;MRM.wob=.6;MSFX.giggle();floatText(pick(['Coucou Chevalier !','At… atchoum !','Bip bip !']),C.headPos(),'#fff')}}
 // session 2 : une fois les petites tours tombées, on entre dans l’arène
 if(MR.s.film&&!MR.s.friend&&NOYAU.state==='play'&&!NOYAU.cut&&monSession(MR)===2&&!mrMiniNext()&&mrNear(MRW.A,14)&&!me.car)fightStart(MR);
};

/* ---------- Boss du jour : Méga-Ronchon rejoint le Professeur Tourbillon et ses amis (à tour de rôle) ---------- */
MR.daily={n:'Méga-Ronchon',e:'🤖',ball:0x52f06b,
 hello:'Méga-Ronchon : « Bip bip ! Aujourd’hui, c’est nous le boss du jour ! » Attends que la tour ait le tournis, puis frappe !',
 stun:['La tour a le tournis ! Vite, frappe !','ATCHOUM ! Il a éternué ! Maintenant !','Les robots se cognent ! Vas-y !'],win:'Méga-Ronchon s’écroule en riant : « Hi hi, bien joué, Chevalier ! »',
 hitT:'Frappe Méga-Ronchon, il a le tournis !',waitT:'Méga-Ronchon : attends qu’il ait le tournis',goT:'Va jouer avec Méga-Ronchon, le boss du jour',stepT:'Bats Méga-Ronchon, le boss du jour : frappe-le quand il a le tournis',
 G:null,make(){if(!this.G){const C=makeTower(5);C.g.scale.setScalar(.6);this.G=C}return this.G},
 upd(dt,t,phase){const C=this.G;if(!C)return;C.anim(dt,t,{dizzy:phase==='dizzy',walk:phase==='spin'||phase==='flee',happy:phase==='dizzy'});
  if(phase==='spin')C.g.rotation.y+=dt*10;else C.g.rotation.y=Math.atan2(me.p.x-tm.p.x,me.p.z-tm.p.z);
  if(phase==='dizzy'&&Math.random()<dt*.8){MSFX.giggle();floatText('Hi hi !',tm.p.clone().add(new THREE.Vector3(0,4,0)),'#ffe14d')}}};
jeuTest({MRT,MRW,MRM,MRF,mrRaceStart,mrRaceWin,mrCatchMsg,mrSpawnMsg,mrPump,mrShoo,mrMiniHit,mrNoseTry,mrRunnerPoof,mrQ,get mrMsg(){return MRW.msg}});
}
