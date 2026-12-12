/* ================= JOUR 2 : GLOUGLOU, LA LIMACE MANGE-GLACE (Mars) =================
   Personnage original. Gag : elle rote des bulles gelées.
   Session 1 : 🧊 casser des blocs de glace dans 3 cratères (frapper le bloc qui porte la bonne réponse),
               ⚙️ faire tourner le fondoir (rythme + questions), 🌱 faire pousser la serre (besoins des plantes + orthographe).
   Session 2 : combat dans sa grotte de glace — 1. couper ses bulles  2. la faire éternuer avec l’Élan  3. couper ses pailles pour la dégonfler.
   Récompense : l’arrosoir-canon (déguisement : l’Élan arrose) et une tomate géante à la serre. */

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

/* ---------- Le monstre ---------- */
const GL=addMonster({id:'glouglou',day:2,planet:'mars',n:'Glouglou',e:'🐌',where:'Mars · la grotte de glace',crysC:0x9ff3ff,crysE:'🧊',
 why:'Elle n’était pas méchante : elle avait juste très soif, et la soif la rend grognonne.',
 fact:'Il y a de la glace sous le sol de Mars. Et une plante a besoin de lumière, d’eau et de chaleur pour pousser.',
 factMore:'En 2008, l’atterrisseur Phoenix a gratté le sol près du pôle Nord de Mars : juste dessous, il a trouvé de la glace d’eau.',
 reward:'l’arrosoir-canon (ton Élan arrose tout !) et une tomate géante à la serre',
 story:'Glouglou, la limace mange-glace, a bu toute l’eau de la base et avalé la graine de tomate géante ! Refais de l’eau pour la base, puis va la voir dans sa grotte de glace.',
 fightT:'Combats Glouglou dans sa grotte : 3 phases (bulles, éternuement, pailles)',
 next:{id:'bourrasque',e:'🐉',where:'Mars · dans la tempête',txt:'Une ombre géante tourne dans la poussière… Elle fait « Fffrouuuu ! ». C’est Bourrasque, le dragon de poussière ! Quand il souffle, les Ronchonbots s’envolent comme des cerfs-volants…'}});
GL.s.tr=Object.assign({ice:[0,0,0],melt:0,serre:0,needs:false},GL.s.tr||{});
const GT=GL.s.tr;
const GG=makeGlouglou();scene.add(GG.g);GG.g.visible=false;

/* ---------- Le décor : réservoir, fondoir, serre, grotte, cratères ---------- */
const GLW={};// positions et objets
if(!IS_MOON){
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
if(!IS_MOON){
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
function iceBanner(on){const e=$('monQ');e.classList.toggle('hide',!on);if(on)e.innerHTML=`<span>🧊 Frappe le bon bloc : <b>${esc(qText(ig.Q))}</b></span><button aria-label="Écouter">🔊</button>`}
$('monQ').addEventListener('click',()=>{if(ig.on&&ig.Q)speak(ig.Q.say)});
function iceNext(){
 const C=ICE[ig.i];const Q=mNext();ig.Q=Q;ig.first=true;ig.wrong=0;
 const vals=shuffle([Q.ans,...shuffle(Q.opts.filter(o=>Math.abs(o-Q.ans)>1e-6)).slice(0,2)]);
 C.blocks.forEach((b,k)=>{b.v=vals[k];b.hint=false;b.g.visible=true;b.m.scale.set(.01,.01,.01);setLabel(b,fr(vals[k]))});
 iceBanner(true);speak(`Frappe le bloc de glace qui a la bonne réponse. ${Q.say}`);setObjective();
}
function iceStart(i){ig.on=true;ig.i=i;iceNext()}
function iceStop(){ig.on=false;iceBanner(false);if(ig.i>=0)ICE[ig.i].blocks.forEach(b=>{setLabel(b,'?');b.hint=false});ig.i=-1;setObjective()}
function iceHit(b){
 const C=ICE[ig.i];
 if(Math.abs(b.v-ig.Q.ans)<1e-6){
  MSFX.ice();SFX.ok();const p=new THREE.Vector3(b.x,b.y+1.2,b.z);burst(p,0xdff8ff,40,7);burst(p,0x9ff3ff,20,5);floatText('Crac !',p.clone().add(new THREE.Vector3(0,2.2,0)),'#9ff3ff');camShake=.25;
  mResult(ig.Q,ig.first);const gain=ig.first?3:1;SAVE.stars+=gain;updHUD();b.g.visible=false;
  GT.ice[C.i]++;save();
  if(GT.ice[C.i]<2){say(pick(['Bravo ! Encore un bloc !','Exact ! Un autre calcul !','Super visée ! Encore un !']));setTimeout(()=>{if(ig.on&&ig.i===C.i)iceNext()},1500);return}
  // cratère terminé : un gros glaçon pour la base
  C.blocks.forEach(o=>{if(o.g.visible){burst(new THREE.Vector3(o.x,o.y+1.2,o.z),0xdff8ff,26,6)}o.g.visible=false});ig.on=false;iceBanner(false);ig.i=-1;
  const n=GT.ice.filter(v=>v>=2).length;toast(`🧊 Glace : ${n}/3 cratères`);
  if(n>=3)monGiveCrystal(GL,0,me.p.clone().add(new THREE.Vector3(0,1.5,0)),'Assez de glace pour la base ! Épreuve 2 : va au fondoir, près de la base, pour la faire fondre.');
  else{SFX.crystal();say(`Un gros glaçon pour la base ! Encore ${3-n} cratère${3-n>1?'s':''}. Suis le rayon.`);setObjective()}
 }else{MSFX.bong();b.wob=1;ig.first=false;ig.wrong++;floatText('Bong !',new THREE.Vector3(b.x,b.y+3,b.z),'#ffe14d');
  if(ig.wrong>=2)C.blocks.forEach(o=>o.hint=Math.abs(o.v-ig.Q.ans)<1e-6);
  speak(ig.wrong>=2?'Regarde le bloc qui brille !':'Bong ! Pas ce bloc-là. '+ig.Q.say)}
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
 $m('#mX').onclick=()=>{SFX.tap();close()};
 const ask=()=>{const Qd=makeFlashQ(round%2?'sp':'m');qOn=Qd;let first=true;$m('#mGo').classList.add('hide');
  $m('#mQ').innerHTML=`<p class="instr">Le fondoir chauffe ! Réponds pour faire fondre la glace :</p><div class="qq${Qd.q.length>16?' long':''}">${esc(Qd.q)}</div><div class="fopts">${Qd.opts.map(o=>`<button class="fopt" data-o="${esc(o)}">${esc(o)}</button>`).join('')}</div>`;speak(Qd.say);
  $m('#mQ .fopts').onclick=e=>{const b=e.target.closest('.fopt');if(!b||b.disabled)return;
   if(b.dataset.o===Qd.ans){b.classList.add('yes');SFX.ok();MSFX.drip();flashResult(Qd,first);SAVE.stars+=first?3:1;save();updHUD();
    setTimeout(()=>{if(closed)return;round++;GT.melt=round;hits=0;qOn=false;save();$m('#mQ').innerHTML='';$m('#mGo').classList.remove('hide');draw();
     if(round>=4){close();meltDone()}else speak(`Manche ${round+1} ! La roue tourne plus vite.`)},700)}
   else{b.classList.add('no');b.disabled=true;first=false;SFX.no();speak(Qd.k==='m'?'Presque ! Essaie encore.':'Regarde bien les lettres. Essaie encore.')}}};
 const tap=()=>{if(qOn||closed)return;const a=((ang%360)+360)%360,d=Math.min(a,360-a);
  if(d<=Z){hits++;MSFX.crank();setTimeout(MSFX.drip,120);draw();const w=md.querySelector('.wheel');w.classList.remove('kick');w.offsetWidth;w.classList.add('kick');$m('#mI').textContent=pick(['Bravo !','En plein dans le vert !','Ça fond !']);
   if(hits>=3)ask()}
  else{SFX.no();$m('#mI').textContent=a<180?'Trop tard ! Attends que la flèche revienne au vert.':'Trop tôt ! Attends le vert.'}};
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
function vegPicker(){const lv=spLv(),L=SPELL_LV[lv];const list=L.mode==='first'?VEG.first:L.mode==='syl'?VEG.syl:lv<=2?VEG.l1:lv<=4?VEG.l2:VEG.l3;let pool=shuffle(list);return()=>{if(!pool.length)pool=shuffle(list);return pool.pop()}}
function openSerre(){
 if(!GT.needs){
  const OPTS=[['lum','☀️','La lumière',1],['eau','💧','L’eau',1],['chal','🌡️','La chaleur',1],['bon','🍬','Des bonbons',0,'Des bonbons ? Ha ha ! Les plantes ne mangent pas de bonbons !'],['tele','📺','La télé',0,'La télé ? Les plantes ne regardent pas la télé, voyons !'],['chau','🧦','Des chaussettes',0,'Des chaussettes ? Les plantes n’ont pas de pieds !']];
  const got=new Set();let first=true;
  const md=openModal(`<div class="card"><div class="ctop"><span class="tag">🌱 La serre · épreuve 3</span><button class="say" id="nS">🔊</button></div>
   <h2>De quoi une plante a-t-elle besoin ?</h2><p class="instr">Touche les trois bonnes réponses pour allumer la serre.</p>
   <div class="needs">${shuffle(OPTS).map(o=>`<button class="need" data-n="${o[0]}"><em>${o[1]}</em>${o[2]}</button>`).join('')}</div><div class="btns"><button class="btn main hide" id="nGo">🌱 Planter les graines !</button></div></div>`,'needs');
  const q='De quoi une plante a-t-elle besoin pour pousser ? Touche les trois bonnes réponses.';speak(q);md.querySelector('#nS').onclick=()=>speak(q);
  md.querySelector('.needs').onclick=e=>{const b=e.target.closest('.need');if(!b||b.disabled)return;const o=OPTS.find(x=>x[0]===b.dataset.n);
   if(o[3]){b.classList.add('yes');b.disabled=true;got.add(o[0]);SFX.ok();if(o[0]==='lum')GLW.lamp.material.color.setHex(0xfff1b8);if(o[0]==='chal')GLW.heat.material.emissive.setHex(0xff5a1f);
    if(got.size>=3){const s=first?4:2;SAVE.stars+=s;GT.needs=true;save();updHUD();speak('Bravo ! De la lumière, de l’eau et de la chaleur : c’est ce qu’il faut aux plantes. Maintenant, écris le nom des légumes pour les faire pousser !');md.querySelector('#nGo').classList.remove('hide')}
    else speak(o[2]+' ! Oui !')}
   else{b.classList.add('no');b.disabled=true;first=false;MSFX.bong();speak(o[4])}};
  md.querySelector('#nGo').onclick=()=>{SFX.tap();closeModal();serreSpell()};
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
  {d:5,on(){GG.sil(false);burst(GG.p.clone().add(v(0,2,0)),0x9ff3ff,50,7);SFX.unlock();bigText('Glouglou !');MSFX.glou();setTimeout(MSFX.slurp,900);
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
  GL.s.film=true;save();GL.start();setObjective();setTimeout(()=>{if(state==='play'&&!cut)say('Il faut refaire de l’eau pour la base ! Épreuve 1 : casse les blocs de glace dans les cratères. Suis le rayon !')},300)});
}
GL.ready=()=>!IS_MOON&&SV.panels&&WS.intro;
GL.intro=()=>glouglouIntro();

/* ---------- Placement selon l’avancée ---------- */
function ggPlace(){
 if(IS_MOON)return;const L=GLW.lair;
 if(GL.s.friend){GG.g.visible=true;GG.mood(true);GG.scT=GG.sc=.8;GG.seed.visible=false;GG.p.set(GLW.home[0],0,GLW.home[1]);GG.p.y=H(GG.p.x,GG.p.z);GG.stars.visible=false;GG.flip(false)}
 else if(GL.s.film){GG.g.visible=true;GG.mood(false);GG.scT=GG.sc=1.15;GG.seed.visible=true;GG.p.set(L.x+L.fwd.x*4.6,0,L.z+L.fwd.z*4.6);GG.p.y=L.y;GG.yaw=L.face}
 else GG.g.visible=false;
}
GL.start=()=>{
 if(IS_MOON)return;const L=GLW.lair;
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
if(!IS_MOON){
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
   if(state==='play'&&b.m.position.distanceTo(me.p.clone().add(new THREE.Vector3(0,1,0)))<1.3){MSFX.pop();burst(b.m.position,0xdff8ff,14,4);floatText('Brrr !',me.p.clone().add(new THREE.Vector3(0,2.4,0)),'#9ff3ff');bumpHero({p:b.m.position.clone()});b.life=0}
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
    F3.shot-=dt;if(F3.shot<=0&&F3.bub.length<4&&state==='play'){F3.shot=AGE()<=6?2.5:1.8;MSFX.burp();GG.wob=.4;floatText('Burp !',GG.p.clone().add(new THREE.Vector3(0,4.6,0)),'#9ff3ff');
     const m=new THREE.Mesh(new THREE.SphereGeometry(.75,16,12),new THREE.MeshLambertMaterial({color:0xe6fbff,emissive:0x4a9ac0,transparent:true,opacity:.7}));m.position.copy(ggMouth());scene.add(m);
     const v=me.p.clone().sub(m.position).setY(0).setLength(AGE()<=6?2.2:3);v.applyAxisAngle(new THREE.Vector3(0,1,0),(Math.random()-.5)*.6);F3.bub.push({m,v,life:10})}},
   strike(R){let n=0;for(const b of F3.bub){if(b.life<=0)continue;const d=Math.hypot(b.m.position.x-me.p.x,b.m.position.z-me.p.z);if(d<R+1){b.life=0;n++;MSFX.pop();burst(b.m.position,0xdff8ff,20,5);floatText('Pop !',b.m.position.clone().add(new THREE.Vector3(0,1,0)),'#fff');SAVE.stars++;updHUD()}}
    if(!n)return false;F3.popped+=n;const need=AGE()<=6?3:4;
    if(F3.popped>=need){clearBubbles();fightStun('Hic ! À force de roter, elle a le hoquet ! Vite, frappe Glouglou avec ton épée !')}else floatText(`${F3.popped}/${need}`,GG.p.clone().add(new THREE.Vector3(0,5.5,0)),'#ffe14d');return true}},
  {intro:'Maintenant elle glisse partout sur sa bave ! Quand elle passe près de toi, souffle la poussière de Mars sur son nez avec ton Élan.',hint:'Quand Glouglou passe près de toi, utilise ton Élan',nope:'Ça glisse ! Utilise ton Élan',
   begin(){GG.scT=1.15;F3.ang=Math.atan2(GG.p.x-GLW.arena[0],GG.p.z-GLW.arena[1])},again(){},
   upd(dt,t){const A=arenaV();F3.ang+=dt*(AGE()<=6?.5:.72);const r=6+3*Math.sin(F3.ang*1.7);const tx=A.x+Math.sin(F3.ang)*r,tz=A.z+Math.cos(F3.ang)*r;
    const ny=Math.atan2(tx-GG.p.x,tz-GG.p.z);GG.p.x+=(tx-GG.p.x)*Math.min(1,dt*4);GG.p.z+=(tz-GG.p.z)*Math.min(1,dt*4);GG.p.y=H(GG.p.x,GG.p.z);GG.yaw+=angDiff(GG.yaw,ny)*Math.min(1,dt*6);
    F3.slT-=dt;if(F3.slT<=0){F3.slT=.35;const s=new THREE.Mesh(new THREE.CircleGeometry(.9,14),new THREE.MeshBasicMaterial({color:0x9ff3ff,transparent:true,opacity:.5,depthWrite:false}));s.rotation.x=-Math.PI/2;s.position.set(GG.p.x,GG.p.y+.06,GG.p.z);scene.add(s);F3.slime.push({m:s,l:6})}},
   force(p){const d=Math.hypot(GG.p.x-p.x,GG.p.z-p.z);
    if(d<10.5){MSFX.sneeze();camShake=.5;const n=ggMouth();burst(n,0xd9773f,40,6);burst(n,0xf0b07c,20,4);floatText('ATCHOUM !',GG.p.clone().add(new THREE.Vector3(0,5,0)),'#ffb36b');GG.flip(true);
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
    floatText('Pfffrt !',GG.p.clone().add(new THREE.Vector3(0,4.5,0)),'#fff');SAVE.stars++;updHUD();
    if(!F3.res.length){F3.fly=AGE()<=6?2.6:3.2;MSFX.pfff();setTimeout(MSFX.pfff,1200);say('Pffffrrrrt ! Elle se dégonfle comme un ballon !')}
    else say(`Encore ${F3.res.length} paille${F3.res.length>1?'s':''} !`);return true}}
 ],
 win(done){
  clearBubbles();clearRes();GG.stars.visible=false;GG.flip(false);GG.scT=.8;GG.mood(true);MSFX.glou();
  const p=GG.p.clone().add(new THREE.Vector3(0,3,0));burst(p,0xff9ec4,50,6);burst(p,0xffd23d,30,5);bigText('Gagné !');
  GL.s.friend=true;GL.s.date=today();SAVE.stars+=25;save();updHUD();giveCostume('arrosoir');
  say('Glouglou : « Snif… Pardon ! J’avais si soif et si chaud… Quand j’ai soif, je deviens grognonne. Tiens, je te rends la graine de tomate géante ! »',true);
  setTimeout(()=>{fadeTo(()=>{const[hx,hz]=GLW.loc(.5,9.5);me.p.set(hx,0,hz);me.p.y=H(hx,hz);me.v.set(0,0,0);me.yaw=Math.atan2(GLW.tomP[0]-hx,GLW.tomP[1]-hz);camYaw=me.yaw+Math.PI;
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
  {d:2.4,on(){GLW.tom.scale.setScalar(1);SFX.win();bigText('Tomate géante !');burst(T.clone().add(v(0,2,0)),0xe8323f,40,7);say('Waouh ! Une tomate géante, aussi grande que toi !')},
   upd(k,dt){animGG(GG,dt,performance.now()/1000,false)},cam:()=>[v(cx,T.y+5,cz),T.clone().add(v(0,1.4,0))]}
 ],()=>{GLW.tom.scale.setScalar(1);showFriendCard(GL,()=>showTeaser(GL.next,()=>{say('Glouglou habite maintenant près de la serre. Et certains jours, elle viendra jouer au boss du jour !');done()}))});
}

/* ---------- Mise à jour ---------- */
let ggZ=0,ggIdle=0;
GL.upd=(dt,t)=>{
 if(IS_MOON)return;
 // eau du réservoir, plantes, tomate
 const wt=!GL.s.film?1:GL.s.crys[1]||GL.s.friend?1:Math.max(.04,GT.melt/4*.9);if(!film.on)GLW.water.scale.y+=(wt-GLW.water.scale.y)*Math.min(1,dt*1.5);
 GLW.plants.forEach((p,i)=>{const tg=GT.serre>i||GL.s.crys[2]?1:.01;const s=p.scale.x+(tg-p.scale.x)*Math.min(1,dt*2.5);p.scale.setScalar(s)});
 GLW.crank.rotation.x+=dt*(GL.s.film&&GL.s.crys[0]&&!GL.s.crys[1]?1.5:0);
 // blocs de glace
 for(const C of ICE)for(const b of C.blocks){if(!b.g.visible)continue;const s=b.m.scale.x+(1-b.m.scale.x)*Math.min(1,dt*6);b.m.scale.set(s,s*1.15,s);
  if(b.wob>0){b.wob-=dt;b.m.rotation.z=Math.sin(b.wob*40)*.25*b.wob}b.mat.emissive.setHex(b.hint&&Math.sin(t*10)>0?0xffd23d:0x2a6a8a);b.lab.position.y=3.3+Math.sin(t*2+b.k)*.12}
 if(GL.s.film&&!GL.s.crys[0]&&state==='play'&&!me.car){
  if(!ig.on){for(const C of ICE)if(GT.ice[C.i]<2&&Math.hypot(me.p.x-C.cx,me.p.z-(C.cz+5))<13){iceStart(C.i);break}}
  else{const C=ICE[ig.i];if(Math.hypot(me.p.x-C.cx,me.p.z-(C.cz+5))>24)iceStop()}}
 if(ig.on&&me.car)iceStop();
 // la grotte
 const L=GLW.lair;if(!GL.s.friend&&!fight.on)L.setSlots(monCrys(GL));L.glow.material.opacity=.18+Math.sin(t*3)*.08;
 if(GL.s.film&&!GL.s.friend&&!fight.on&&state==='play'&&!cut&&monSession(GL)===2&&Math.hypot(me.p.x-L.front[0],me.p.z-L.front[1])<7)fightStart(GL);
 if(film.on||fight.on)return;
 // Glouglou endormie dans sa grotte, ou amie près de la serre
 if(GL.s.film&&!GL.s.friend){animGG(GG,dt,t,false);ggZ-=dt;const d=Math.hypot(me.p.x-L.x,me.p.z-L.z);if(ggZ<=0&&d<32&&state==='play'){ggZ=2.6;floatText('Z z z',GG.p.clone().add(new THREE.Vector3(0,4.5,0)),'#bff3ff');if(d<18)MSFX.snore()}}
 else if(GL.s.friend){ggIdle+=dt;const a=t*.35;const tx=GLW.home[0]+Math.sin(a)*1.6,tz=GLW.home[1]+Math.cos(a*1.3)*1.2;GG.yaw+=angDiff(GG.yaw,Math.atan2(tx-GG.p.x,tz-GG.p.z))*Math.min(1,dt*2);GG.p.x=tx;GG.p.z=tz;GG.p.y=H(tx,tz);animGG(GG,dt,t,true);
  if(ggIdle>14&&state==='play'&&Math.hypot(me.p.x-GG.p.x,me.p.z-GG.p.z)<22){ggIdle=0;MSFX.burp();GG.wob=.5;floatText('Burp !',GG.p.clone().add(new THREE.Vector3(0,3.6,0)),'#9ff3ff');for(let i=0;i<3;i++)ggBubble(ggMouth(),new THREE.Vector3((Math.random()-.5)*2,2+Math.random()*2,(Math.random()-.5)*2),2.4,.25+Math.random()*.25)}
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

/* ---------- Récompense : l’arrosoir-canon (déguisement) ---------- */
COSTUMES.push({id:'arrosoir',slot:'back',n:'Arrosoir-canon de Glouglou',e:'🚿'});
{const a=new THREE.Group();a.position.set(0,.55,-.34);a.scale.setScalar(.5);
 mesh(new THREE.CylinderGeometry(.42,.48,.8,14),lam(0x3fbf6a),0,0,0,a);const sp=mesh(new THREE.CylinderGeometry(.07,.11,.9,8),lam(0x3fbf6a),.55,.25,0,a);sp.rotation.z=-1;
 mesh(new THREE.CylinderGeometry(.18,.12,.12,10),lam(0xffc23d),.92,.55,0,a).rotation.z=-1;mesh(new THREE.TorusGeometry(.3,.06,6,14,Math.PI),lam(0x2f9a4a),0,.45,0,a);
 hero.torso.add(a);a.visible=false;cosParts.arrosoir=a;}
