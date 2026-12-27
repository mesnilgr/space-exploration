/* ================= QUÊTES ET COLLECTIONS : CARNET DE MISSION, PIP, COFFRES, DÉGUISEMENTS, TREMPLINS ================= */
if(!SAVE.q||typeof SAVE.q!=='object')SAVE.q={};
SAVE.q=Object.assign({wheels:[false,false,false],pip:0,chests:[],cos:{own:[],hat:null,back:null,face:null},seenBrief:false},SAVE.q);
const Q=SAVE.q;
for(const m of MESAS)PLATS.push({x:m.x,z:m.z,r:m.r,top:m.top});// on peut marcher sur les mesas

/* ---------- Déguisements (personnages et objets originaux) ---------- */
const COSTUMES=[
 {id:'casque',slot:'hat',n:'Casque doré',e:'⛑️'},{id:'couronne',slot:'hat',n:'Couronne d’étoiles',e:'👑'},{id:'antennes',slot:'hat',n:'Antennes de Pip',e:'📡'},
 {id:'cape',slot:'back',n:'Cape de comète',e:'🦸'},{id:'lunettes',slot:'face',n:'Lunettes cœur',e:'😍'},{id:'echarpe',slot:'back',n:'Écharpe arc-en-ciel',e:'🌈'}
];
const cosParts={};
{
 const gold=lam(0xffc23d),pink=lam(0xff6f9f),red=lam(0xe23b4e);
 const casque=new THREE.Group();mesh(new THREE.SphereGeometry(.36,16,10,0,Math.PI*2,0,Math.PI/2),gold,0,.02,0,casque);mesh(new THREE.BoxGeometry(.08,.1,.5),lam(0xff6f61),0,.34,-.02,casque);hero.head.add(casque);cosParts.casque=casque;
 const cour=new THREE.Group();mesh(new THREE.TorusGeometry(.24,.05,6,18),gold,0,.32,0,cour).rotation.x=Math.PI/2;
 for(let i=0;i<5;i++){const a=i*Math.PI*2/5;const st=new THREE.Mesh(starGeo,starMat);st.scale.setScalar(.22);st.position.set(Math.sin(a)*.24,.42,Math.cos(a)*.24);st.rotation.y=a;cour.add(st)}hero.head.add(cour);cosParts.couronne=cour;
 const ant=new THREE.Group();for(const s of[-1,1]){const c=mesh(new THREE.CylinderGeometry(.02,.02,.45),lam(0x3b2f7a),.13*s,.48,0,ant);c.rotation.z=-.3*s;mesh(new THREE.SphereGeometry(.07,10,8),glowM(s<0?0x52f06b:0xff6f9f),.2*s,.7,0,ant)}hero.head.add(ant);cosParts.antennes=ant;
 const cape=new THREE.Group();cape.position.set(0,.78,-.24);const cm=mesh(new THREE.BoxGeometry(.62,.9,.04),red,0,-.45,0,cape);hero.torso.add(cape);cosParts.cape=cape;cosParts.capeM=cm;
 const lun=new THREE.Group();for(const s of[-1,1])mesh(new THREE.TorusGeometry(.07,.025,6,12),pink,.11*s,.03,.29,lun);mesh(new THREE.BoxGeometry(.08,.02,.02),pink,0,.04,.29,lun);hero.head.add(lun);cosParts.lunettes=lun;
 const ech=new THREE.Group();ech.position.set(.1,.74,-.18);const cols=[0xff6f61,0xffc23d,0x52f06b,0x38d9f5,0xc77dff];cols.forEach((c,i)=>mesh(new THREE.BoxGeometry(.16,.04,.16),lam(c),0,0,-.08-i*.15,ech));hero.torso.add(ech);cosParts.echarpe=ech;
}
function applyCostumes(){
 for(const c of COSTUMES)cosParts[c.id].visible=Q.cos[c.slot]===c.id;// emplacements : hat, back, face, hand (raquette-épée)
 hero.tail.visible=Q.cos.back!=='echarpe';
}
function giveCostume(id){if(!Q.cos.own.includes(id)){Q.cos.own.push(id);const c=COSTUMES.find(x=>x.id===id);Q.cos[c.slot]=id;applyCostumes();save()}}
function showWardrobe(){
 const m=openModal(`<div class="card" style="width:min(820px,100%)"><div class="ctop"><span class="tag">Ma garde-robe · ${Q.cos.own.length}/${COSTUMES.length}</span><button class="x" id="wX">✕</button></div>
  <h2>Déguise ton chevalier</h2><p class="instr">Touche un objet pour le mettre ou l’enlever. Les objets cachés se trouvent dans les coffres et auprès de Pip.</p>
  <div class="album wardrobe">${COSTUMES.map(c=>{const own=Q.cos.own.includes(c.id),on=Q.cos[c.slot]===c.id;return own?`<button class="wcard${on?' on':''}" data-c="${c.id}"><em>${c.e}</em><b>${c.n}</b>${on?'Porté ✓':'Toucher pour porter'}</button>`:`<div class="lock"><em>🔒</em><b>Objet caché</b>Trouve-le dans un coffre</div>`}).join('')}</div></div>`,'wardrobe');
 m.querySelector('#wX').onclick=()=>{SFX.tap();closeModal();if(state==='menu')showMenu()};
 m.querySelector('.wardrobe').onclick=e=>{const b=e.target.closest('[data-c]');if(!b)return;const c=COSTUMES.find(x=>x.id===b.dataset.c);Q.cos[c.slot]=Q.cos[c.slot]===c.id?null:c.id;applyCostumes();save();SFX.tap();showWardrobe()};
}

/* ---------- Pip, le petit rover qui a perdu ses roues (Mars) ---------- */
const pip={};const wheels=[];
const WHEEL_POS=[[30,-30],[-62,-22],[16,58]];
if(IS_MARS){
 const g=new THREE.Group();scene.add(g);pip.g=g;pip.home=[-22,-22];pip.p=new THREE.Vector3(pip.home[0],H(...pip.home),pip.home[1]);g.position.copy(pip.p);
 mesh(new THREE.BoxGeometry(1.3,.55,1.7),lam(0xf5efe3),0,.75,0,g);mesh(new THREE.BoxGeometry(1.32,.12,1.72),lam(0xf08a3c),0,.55,0,g);
 const head=new THREE.Group();head.position.set(0,1.45,.55);g.add(head);mesh(new THREE.CylinderGeometry(.05,.05,.6),lam(0x3b2f7a),0,-.25,0,head);
 mesh(new THREE.BoxGeometry(.8,.42,.36),lam(0x3b2f7a),0,.12,0,head);pip.eyes=[-1,1].map(s=>{const e=new THREE.Mesh(new THREE.CircleGeometry(.11,14),new THREE.MeshBasicMaterial({color:0x7fe3ff}));e.position.set(.18*s,.14,.19);head.add(e);return e});
 pip.head=head;pip.wheelM=[];
 for(let i=0;i<6;i++){const s=i<3?-1:1,k=i%3;const w=mesh(new THREE.CylinderGeometry(.28,.28,.2,14),lam(0x26214d),.72*s,.3,-.55+k*.55,g);w.rotation.z=Math.PI/2;pip.wheelM.push(w)}
 pip.panel=mesh(new THREE.BoxGeometry(1.1,.04,.8),new THREE.MeshLambertMaterial({color:0x1d3f8f,emissive:0x0a1a40}),0,1.08,-.35,g);
 // les roues perdues brillent, éparpillées
 WHEEL_POS.forEach((pp,i)=>{const w=new THREE.Group();w.position.set(pp[0],H(...pp)+.7,pp[1]);scene.add(w);const m=mesh(new THREE.CylinderGeometry(.42,.42,.24,16),lam(0x26214d),0,0,0,w);m.rotation.z=Math.PI/2;
  mesh(new THREE.CylinderGeometry(.18,.18,.26,10),lam(0xffc23d),0,0,0,w).rotation.z=Math.PI/2;const h=new THREE.Mesh(new THREE.SphereGeometry(.9,12,8),glowM(0xffc23d,.22));w.add(h);wheels.push({g:w,i})});
}
const pipWheels=()=>Q.wheels.filter(Boolean).length;
function pipShow(){if(!IS_MARS)return;const n=pipWheels()+(Q.pip>=2?3:0);pip.wheelM.forEach((w,i)=>w.visible=Q.pip>=2||i<3||i<3+pipWheels());wheels.forEach(w=>w.g.visible=Q.pip>=1&&!Q.wheels[w.i]&&Q.pip<2)}
function talkPip(){
 if(Q.pip===0){Q.pip=1;save();pipShow();say('Pip le petit rover : « Bip-bop… La tempête m’a arraché trois roues ! Je ne peux plus rouler. Tu veux bien les retrouver ? Elles brillent en doré ! »');setObjective();return}
 if(Q.pip===1){const n=pipWheels();
  if(n<3){say(`Pip : « Tu as trouvé ${n} roue${n>1?'s':''} sur 3. Encore ${3-n} ! Regarde la carte : elles brillent en doré. »`);return}
  Q.pip=2;SAVE.stars+=10;save();pipShow();SFX.win();bigText('Pip roule !');burst(pip.p.clone().add(new THREE.Vector3(0,1.5,0)),0xffc23d,40,6);
  giveCostume('antennes');setTimeout(()=>say('Pip : « Youpi, je roule à nouveau ! Tiens, mes antennes de secours, elles t’iront très bien. Et je te suis partout ! »'),400);setObjective();return}
 say(pick(['Pip : « Bip-bop ! On fait la course ? »','Pip : « Tu savais ? Les vrais rovers roulent très lentement pour ne pas se coincer. »','Pip : « J’adore tes déguisements ! »','Pip : « Sur Mars, une journée dure 24 heures et 37 minutes. Bip ! »']));
}
function updPip(dt,t){
 if(!IS_MARS)return;
 for(const w of wheels){if(!w.g.visible)continue;w.g.rotation.y+=dt*2;w.g.position.y+=Math.sin(t*3+w.i)*.004;
  if(state==='play'&&Math.hypot(me.p.x-w.g.position.x,me.p.z-w.g.position.z)<1.8&&Math.abs(me.p.y-w.g.position.y)<2.5){Q.wheels[w.i]=true;save();SFX.crystal();burst(w.g.position,0xffc23d,24,5);w.g.visible=false;
   const n=pipWheels();toast(`🛞 Roue de Pip : ${n}/3`);if(n===3)say('Les trois roues ! Rapporte-les à Pip, près de la base.');setObjective()}}
 // Pip triste, puis réparé : il suit le héros à distance
 if(Q.pip>=2&&!me.car){const tx=me.p.x-Math.sin(me.yaw)*3.2,tz=me.p.z-Math.cos(me.yaw)*3.2;const d=Math.hypot(tx-pip.p.x,tz-pip.p.z);
  if(d>40){pip.p.set(tx,0,tz)}else if(d>.6){const sp=Math.min(16,d*2);pip.p.x+=(tx-pip.p.x)/d*sp*dt;pip.p.z+=(tz-pip.p.z)/d*sp*dt;pip.g.rotation.y=Math.atan2(tx-pip.p.x,tz-pip.p.z);pip.wheelM.forEach(w=>w.rotation.x+=dt*sp*3)}}
 pip.p.y=H(pip.p.x,pip.p.z);pip.g.position.set(pip.p.x,pip.p.y+(Q.pip>=2?Math.abs(Math.sin(t*6))*.05:0),pip.p.z);
 pip.head.rotation.x=Q.pip>=2?Math.sin(t*2)*.1:.35;pip.eyes.forEach(e=>e.material.color.setHex(Q.pip>=2?0x7fe3ff:0x6a7c8a));
}

/* ---------- Coffres au trésor ---------- */
const chests=[];
function chestSpots(){
 if(!IS_MARS)return[];
 const m=MESAS.slice().sort((a,b)=>a.h-b.h)[0];
 return[{id:'vaisseau',x:-7,z:-15,c:'casque'},{id:'cratere',x:120,z:40,c:'couronne'},{id:'falaise',x:-104,z:-18,c:'lunettes'},
  m?{id:'mesa',x:m.x,z:m.z,y:m.top,c:'cape',mesa:m}:{id:'mesa',x:60,z:120,c:'cape'},{id:'camp',x:92,z:-74,c:'echarpe'}];
}
for(const sp of chestSpots()){
 const g=new THREE.Group();const y=sp.y!=null?sp.y:H(sp.x,sp.z);g.position.set(sp.x,y,sp.z);g.rotation.y=Math.atan2(-sp.x,-sp.z);scene.add(g);
 mesh(new THREE.BoxGeometry(1.4,.8,.9),lam(0x8a5a32),0,.4,0,g);mesh(new THREE.BoxGeometry(1.46,.12,.96),lam(0xffc23d),0,.55,0,g);
 const lid=new THREE.Group();lid.position.set(0,.8,-.45);g.add(lid);mesh(new THREE.BoxGeometry(1.4,.3,.9),lam(0x9b6a3c),0,.15,.45,lid);mesh(new THREE.BoxGeometry(.24,.24,.1),lam(0xffc23d),0,.06,.92,lid);
 const glow=new THREE.Mesh(new THREE.SphereGeometry(1.3,12,8),glowM(0xffe14d,.18));glow.position.y=.6;g.add(glow);
 chests.push({...sp,y,g,lid,glow});
}
function chestShow(){for(const c of chests){const open=Q.chests.includes(c.id);c.lid.rotation.x=open?-1.9:0;c.glow.visible=!open}}
function openChest(c){
 if(Q.chests.includes(c.id))return;Q.chests.push(c.id);SAVE.stars+=8;save();SFX.crystal();burst(c.g.position.clone().add(new THREE.Vector3(0,1.2,0)),0xffe14d,40,6);
 const t0=performance.now();const anim=()=>{const k=Math.min(1,(performance.now()-t0)/700);c.lid.rotation.x=-1.9*k;if(k<1)requestAnimationFrame(anim)};anim();c.glow.visible=false;
 giveCostume(c.c);const co=COSTUMES.find(x=>x.id===c.c);bigText('Trésor !');setTimeout(()=>say(`Un coffre au trésor ! Tu as gagné : ${co.n}. Tu le portes déjà ! Change de déguisement dans ta garde-robe.`),300);updHUD();
}
/* ---------- Tremplins : on rebondit très haut ; celui des mesas vise le sommet ---------- */
const pads=[];
function addPad(x,z,target){const y=H(x,z);const g=new THREE.Group();g.position.set(x,y,z);scene.add(g);
 mesh(new THREE.CylinderGeometry(1.4,1.6,.35,20),lam(0x3b2f7a),0,.17,0,g);const top=new THREE.Mesh(new THREE.CylinderGeometry(1.2,1.2,.08,20),glowM(0x52f06b));top.position.y=.38;g.add(top);
 for(let i=0;i<3;i++){const r=new THREE.Mesh(new THREE.TorusGeometry(.9+i*.25,.04,6,24),glowM(0x52f06b,.4));r.rotation.x=Math.PI/2;r.position.y=.6+i*.5;g.add(r)}
 pads.push({x,z,y,g,top,target,cd:0})}
if(IS_MARS){
 const mc=chests.find(c=>c.mesa);if(mc){const m=mc.mesa;const a=Math.atan2(-m.x,-m.z);addPad(m.x+Math.sin(a)*(m.r+5),m.z+Math.cos(a)*(m.r+5),{x:m.x,z:m.z,y:m.top})}
 addPad(-20,-36,null);addPad(60,-40,null);addPad(-70,10,null);
}
function updPads(dt,t){
 for(const p of pads){p.cd-=dt;p.g.children.slice(2).forEach((r,i)=>{r.position.y=.6+((t*1.2+i*.33)%1)*1.6;r.material.opacity=.4*(1-((t*1.2+i*.33)%1))});
  if(state!=='play'||me.car||p.cd>0)continue;
  if(Math.hypot(me.p.x-p.x,me.p.z-p.z)<1.3&&me.p.y<p.y+.6){p.cd=1.2;SFX.boing();burst(new THREE.Vector3(p.x,p.y+.5,p.z),0x52f06b,20,5);
   if(p.target){// trajectoire calculée pour atterrir pile au sommet
    const up=p.target.y-me.p.y+4.5,vy=Math.sqrt(2*GRAV*Math.max(4,up)),tUp=vy/GRAV,tDown=Math.sqrt(2*Math.max(.5,me.p.y+Math.max(4,up)-p.target.y)/GRAV),T=tUp+tDown;
    me.v.set((p.target.x-me.p.x)/T,vy,(p.target.z-me.p.z)/T);me.padFly=T}
   else{me.v.y=Math.sqrt(2*GRAV*9);me.padFly=0}
   me.ground=false;floatText('Boing !',me.p.clone().add(new THREE.Vector3(0,2.2,0)),'#52f06b')}}
 if(me.padFly>0){me.padFly-=dt;if(me.ground)me.padFly=0}
}
/* ---------- Interactions ---------- */
if(IS_MARS){
 ITEMS.push({pos:()=>pip.p,r:3.4,icon:'🤖',label:'Pip',cond:()=>!me.car,act:talkPip});
 for(const c of chests)ITEMS.push({pos:()=>new THREE.Vector3(c.x,0,c.z),r:2.6,icon:'🧰',label:'Coffre',cond:()=>!me.car&&!Q.chests.includes(c.id)&&Math.abs(me.p.y-c.y)<2.5,act:()=>openChest(c)});
}
/* ---------- Carnet de mission ---------- */
function missionSteps(){
 if(IS_EARTH)return[
  {d:WS.crys[0],t:'Libère le camp des Ronchonbots dans la forêt et ouvre le cadenas (cristal bleu)',e:'🌲'},
  {d:WS.crys[1],t:'Nettoie la plage : ramasse les 9 déchets et trie-les dans la bonne poubelle (cristal rose)',e:'♻️'},
  {d:WS.crys[2],t:'Plante 5 fleurs pour faire revenir les abeilles (cristal doré)',e:'🐝'},
  {d:WS.boss,t:'Fais partir le Capitaine Grisaille, en vacances près du vaisseau',e:'🏖️'}];
 if(ICI){const M=MONS.filter(m=>m.planet===WORLD),n=M.filter(m=>m.s.friend).length;return[
  {d:M.length>0&&n>=M.length,t:M.length?`Deviens l’ami des monstres ${ICI.de} (${n}/${M.length})`:'Un monstre arrive bientôt…',e:ICI.em},
  {d:WS.facts.length>=WFACTS.length,t:`Lis les balises bleues ${ICI.de}`,e:'💬'}]}
 if(IS_SAT)return[
  {d:monFriends('saturne').length>0,t:'Deviens l’ami de Glissouille, le phoque des anneaux',e:'🦭'},
  {d:WS.facts.length>=WFACTS.length,t:'Lis les balises bleues des anneaux',e:'💬'}];
 if(!IS_MARS)return[
  {d:WS.crys[0],t:'Libère le camp des Rebondobots et ouvre le cadenas',e:'💎'},{d:WS.crys[1],t:'Répare l’antenne en lisant les messages radio',e:'📻'},
  {d:WS.crys[2],t:'Saute de rocher en rocher jusqu’au cristal',e:'🪨'},{d:WS.boss,t:'Rattrape le Capitaine Grisaille dans sa base',e:'🛡️'}];
 return[
  {d:SV.panels,t:'Allume la base : souffle la poussière des panneaux solaires avec ton Élan',e:'☀️'},
  {d:WS.crys[0],t:'Libère le camp des Ronchonbots et ouvre le cadenas magique (cristal bleu)',e:'💎'},
  {d:WS.crys[1],t:'Programme le droïde pour ouvrir la porte de la falaise (cristal rose)',e:'🤖'},
  {d:WS.crys[2],t:'Gagne la course du canyon avec le glisseur (cristal doré)',e:'🛵'},
  {d:WS.boss,t:'Fais fuir le Capitaine Grisaille, au vaisseau',e:'🚀'}];
}
function showMission(first){
 const steps=missionSteps(),cur=steps.findIndex(s=>!s.d);
 let story=ICI?ICI.histoire:IS_SAT?'Bienvenue sur les anneaux de Saturne : des milliards de blocs de glace qui tournent autour de la planète. Des monstres grognons vivent ici… deviens leur ami !':IS_EARTH?'Retour à la maison ! Mais les Ronchonbots ont suivi la Comète jusqu’à la Terre : ils ont caché trois cristaux, sali la plage et fait fuir les abeilles. Répare tout ça !'
  :!IS_MARS?'Le Capitaine Grisaille s’est caché sur la Lune, dans une base protégée par un bouclier. Trois cristaux de lune alimentent ce bouclier : trouve-les pour l’éteindre !'
  :'Pendant une tempête, les Ronchonbots ont volé les trois cristaux de la Comète. Sans eux, impossible de redécoller ! Retrouve-les, un par un.';
 const lq=!IS_MARS?'':`<div class="step${lumiCount(2)>=lumis.length?' done':''}${WS.boss&&lumiCount(2)<lumis.length?' cur':''}"><em>✨</em><span>Retrouve les ${lumis.length} Lumis perdus et ramène-les au nid doré (réponds à leur question pour les rassurer)</span><b>${lumiCount(2)}/${lumis.length}</b></div>`;
 if(cur<0&&IS_MARS)story='Mars est libre ! Mais la tempête a dispersé les Lumis, de petites créatures de lumière. Ils ont peur et se cachent partout : à toi de les rassurer et de les ramener chez eux.';
 const side=IS_EARTH?`<h2 style="font-size:22px;margin-top:10px">${WS.boss?'Nouvelles missions':'Missions bonus'}</h2><div class="steps">
  <div class="step${turtleN()>=4?' done':''}"><em>🐢</em><span>Guide les bébés tortues jusqu’à la mer</span><b>${turtleN()}/4</b></div>
  <div class="step${treeN()>=4?' done':''}"><em>🌳</em><span>Plante les arbres de la colline</span><b>${treeN()}/4</b></div>
  <div class="step${WS.facts.length>=WFACTS.length?' done':''}"><em>💬</em><span>Lis les balises bleues</span><b>${WS.facts.length}/${WFACTS.length}</b></div></div>`:!IS_MARS?'':`<h2 style="font-size:22px;margin-top:10px">${WS.boss?'Nouvelles quêtes':'Quêtes bonus'}</h2><div class="steps">${lq}
  <div class="step${Q.pip>=2?' done':''}"><em>🛞</em><span>Aide Pip, le petit rover, à retrouver ses roues${Q.pip===1?` (${pipWheels()}/3)`:''}</span><b>${Q.pip>=2?'✓':Q.pip===1?'En cours':'Va le voir près de la base'}</b></div>
  <div class="step${Q.chests.length>=chests.length?' done':''}"><em>🧰</em><span>Trouve les coffres au trésor cachés</span><b>${Q.chests.length}/${chests.length}</b></div>
  <div class="step${WS.facts.length>=WFACTS.length?' done':''}"><em>💬</em><span>Lis les balises bleues</span><b>${WS.facts.length}/${WFACTS.length}</b></div></div>`;
 const m=openModal(`<div class="card mission"><div class="ctop"><span class="tag">Carnet de mission</span><div style="display:flex;gap:8px"><button class="say" id="mSay">🔊</button><button class="x" id="mX">✕</button></div></div>
  <h2>${ICI?'Mission '+ICI.titre:WV('Mission Mars','Mission Lune','Mission Terre','Mission Saturne')}</h2>${monJournalHTML()}<p class="instr">${story}</p>${dailyJournalHTML()}
  ${cur<0?`<div class="steps"><div class="step done"><em>🏆</em><span>Mission principale terminée : bravo !</span><b>✓</b></div></div>`:''}<div class="steps"${cur<0?' style="display:none"':''}>${steps.map((s,i)=>`<div class="step${s.d?' done':''}${i===cur?' cur':''}"><em>${s.d?'✅':s.e}</em><span>${s.t}</span><b>${s.d?'✓':i===cur?'Maintenant':''}</b></div>`).join('')}</div>
  ${side}<div class="btns"><button class="btn" id="mW">👕 Ma garde-robe</button><button class="btn" id="mB">🐾 Bestiaire</button><button class="btn main" id="mOk">${first?'C’est parti !':'OK'}</button></div></div>`,'mission');
 const dtx=dailyOn()&&DLY.day===today()&&!DLY.boss?`Mission du jour : trouve les trois cristaux verts, puis bats ${pickDailySkin()?pickDailySkin().daily.n:'le Professeur Tourbillon'}.`:'';const mtx=monJournalSay();
 const txt=mtx?mtx+(dtx?' '+dtx:''):dtx?dtx:cur>=0?story+' Maintenant : '+steps[cur].t+'.':(ICI?`Mission ${ICI.de} terminée pour l’instant, bravo !`:IS_SAT?'Mission des anneaux terminée pour l’instant, bravo !':IS_EARTH?'La Terre est libre ! Missions bonus : guide les bébés tortues jusqu’à la mer et plante les arbres de la colline.':!IS_MARS?'Mission terminée, bravo !':'Mission principale terminée, bravo ! Nouvelle quête : retrouve les Lumis perdus. Ils ont peur : réponds à leur question pour les rassurer.');parler(txt);m.querySelector('#mSay').onclick=()=>parler(txt);
 const close=()=>{SFX.tap();closeModal()};m.querySelector('#mX').onclick=close;m.querySelector('#mOk').onclick=close;m.querySelector('#mW').onclick=()=>{SFX.tap();closeModal();state='play';showWardrobe()};m.querySelector('#mB').onclick=()=>{SFX.tap();closeModal();state='play';showBestiaire()};
}
function questTarget(){
 if(!IS_MARS)return null;
 if(Q.pip===1&&pipWheels()===3)return[pip.p.x,pip.p.z,'Rapporte les trois roues à Pip, près de la base'];
 if(lumiCount(1))return lumiTarget();// des Lumis te suivent : le rayon montre le nid
 if(!WS.boss)return null;
 // mission principale finie : le rayon propose les quêtes à faire
 const lt=lumiTarget();if(lt)return lt;
 if(Q.pip===0)return[pip.p.x,pip.p.z,'Quête : parle à Pip, le petit rover'];
 if(Q.pip===1){const w=wheels.find(w=>!Q.wheels[w.i]);if(w)return[w.g.position.x,w.g.position.z,`Quête : retrouve les roues de Pip (${pipWheels()}/3)`]}
 const c=chests.filter(c=>!Q.chests.includes(c.id)).sort((a,b)=>Math.hypot(a.x-me.p.x,a.z-me.p.z)-Math.hypot(b.x-me.p.x,b.z-me.p.z))[0];
 if(c)return[c.x,c.z,`Quête : trouve les coffres au trésor (${Q.chests.length}/${chests.length})`];
 return null;
}
function updQuests(dt,t){updFlash(dt);if(!IS_MARS)return;updPip(dt,t);updPads(dt,t);updLumis(dt,t);for(const c of chests)if(c.glow.visible)c.glow.scale.setScalar(1+Math.sin(t*3)*.12)}

/* ================= QUESTION ÉCLAIR : au moins une petite question par minute de jeu ================= */
const FLASH_EVERY=60;// secondes de jeu actif sans question, au plus (à pied, sur un glisseur, une luge, un buggy, ou en vol)
const FLASH_ATTENTE=10;// … plus ce délai au maximum, pour ne pas couper Bip ni un saut ou un turbo
let flashT=0;
function misspell(w){// fautes plausibles, pour « Quel mot est bien écrit ? »
 const R=[[/mm/,'m'],[/nn/,'n'],[/ll/,'l'],[/tt/,'t'],[/ss/,'s'],[/rr/,'r'],[/pp/,'p'],[/([aeiou])s([aeiou])/,'$1ss$2'],[/([aeiou])m([aeiou])/,'$1mm$2'],[/([aeiou])l([aeiou])/,'$1ll$2'],
  [/é/,'e'],[/è/,'é'],[/ê/,'è'],[/au/,'o'],[/eau/,'o'],[/o/,'au'],[/an/,'en'],[/en/,'an'],[/on/,'om'],[/qu/,'k'],[/c([aou])/,'k$1'],[/ph/,'f'],[/f/,'ph'],[/ain/,'in'],[/ai/,'è'],[/oi/,'oa'],[/ou/,'u'],[/gu/,'g'],[/ge/,'je'],[/s$/,''],[/t$/,''],[/d$/,''],[/x$/,'s'],[/e$/,''],[/h/,'']];
 const out=new Set();for(const [re,rep] of shuffle(R.slice())){if(re.test(w)){const v=w.replace(re,rep);if(v!==w&&v.length>1)out.add(v)}if(out.size>=3)break}
 while(out.size<2)out.add(w+(out.size?'e':'s'));return[...out];
}
function flashQuestion(src,onOk,kind){
 // src : 'lumi', 'jour', 'tour', 'mon', 'coup' ou 'bip' (question éclair). La réponse s'écrit au clavier.
 const title=src==='lumi'?'Le Lumi a peur… Réponds pour le rassurer !':src==='jour'?'💠 Cristal du jour : réponds pour ouvrir la bulle':src==='tour'||src==='mon'||src==='coup'?'⚡ Recharge ton épée : réponds juste !':'⚡ Question éclair de Bip';
 askQ({title,kind,done:first=>{const gain=first?3:1;SAVE.stars+=gain;save();updHUD();floatText(`+${gain} ⭐`,me.p.clone().add(new THREE.Vector3(0,2.4,0)),'#ffd23d');
  if(onOk)onOk(first);else if(first&&Math.random()<.5)grantPower(10);else say(pick(['Bravo !','Super, tu es un vrai chevalier !','Exact !','Bien joué !']))}});
}
// Une petite question à choix (calcul ou orthographe, au niveau réglé) : kind 'm', 'sp' ou rien (au hasard)
function flashResult(Qd,first){if(Qd.k==='m')mResult(Qd.M,first);else if(SPELL_LV[spLv()].mode==='letters')spResult(Qd.w,first)}
function makeFlashQ(kind){
 const L=SPELL_LV[spLv()];const doSpell=kind?kind==='sp':Math.random()<.5;let Qd;
 if(doSpell){const w=spNext();
  if(L.mode==='first'||L.mode==='syl'){const l0=w[0][0].toLowerCase();const opts=shuffle([l0,...shuffle('abcdefgilmnoprstuv'.split('').filter(c=>c!==l0)).slice(0,2)]);
   Qd={k:'sp',w,q:`${w[1]} Par quelle lettre commence « ${w[0]} » ?`,say:`Par quelle lettre commence le mot ${w[0]} ?`,opts:opts.map(o=>o.toUpperCase()),ans:l0.toUpperCase()}}
  else{const wrong=misspell(w[0]).slice(0,AGE()<=7?1:2);Qd={k:'sp',w,q:`${w[1]} Quel mot est bien écrit ?`,say:`Quel mot est bien écrit : ${w[0]} ?`,opts:shuffle([w[0],...wrong]),ans:w[0]}}}
 else{const M=mNext();const opts=shuffle([M.ans,...M.opts.filter(o=>o!==M.ans).slice(0,AGE()<=6?1:2)]);
  Qd={k:'m',M,q:M.dots&&M.txt==='Combien ?'?'Combien ? '+M.dots.map(n=>'●'.repeat(n)).join(' '):M.txt+(M.txt.includes('?')?'':' = ?'),say:M.say,opts:opts.map(o=>Number.isInteger(o)?String(o):fr(o)),ans:Number.isInteger(M.ans)?String(M.ans):fr(M.ans)}}
 return Qd;
}
function updFlash(dt){
 // le temps passé à conduire ou à voler compte aussi ; il ne s'arrête que là où d'autres questions arrivent (course, boss, combat, épreuve en cours)
 if(state!=='play'||cut||race.on||boss.on||cine.on||monBusy())return;
 flashT+=dt;if(flashT<FLASH_EVERY)return;
 const vol=AXV.on,eau=BMB.on;
 if(flashT<FLASH_EVERY+FLASH_ATTENTE&&(voixParle()||me.car&&car.air||vol&&AXV.turbo>0))return;
 if(vol||eau||me.car)flashQuestion('bip',()=>say(vol?pick(['Bravo, pilote ! On repart !','Bien joué ! La Comète repart !']):pick(['Bravo ! En route !','Bien joué ! On repart !'])),'sp');// un mot à écrire, puis ça repart
 else flashQuestion('bip');
}

/* ================= NOUVELLE QUÊTE : LES LUMIS PERDUS ================= */
// Les Lumis sont de petites créatures de lumière (inventées pour le jeu). La tempête les a dispersés.
if(!Array.isArray(Q.lumi))Q.lumi=[];// 0 perdu, 1 te suit, 2 rentré au nid
const lumis=[];const nest={x:-30,z:-2};
const LUMI_SPOTS=[[48,-12],[-48,38],[110,-20],[-85,-60],[70,95],[150,60]];
if(IS_MARS){
 // un des Lumis est perché sur une seconde mesa, avec son propre tremplin
 const ms=MESAS.slice().sort((a,b)=>a.h-b.h);const m2=ms[1];
 if(m2){LUMI_SPOTS[5]=[m2.x,m2.z,m2.top];const a=Math.atan2(-m2.x,-m2.z);addPad(m2.x+Math.sin(a)*(m2.r+5),m2.z+Math.cos(a)*(m2.r+5),{x:m2.x,z:m2.z,y:m2.top})}
 const ny=H(nest.x,nest.z);const ng=new THREE.Group();ng.position.set(nest.x,ny,nest.z);scene.add(ng);nest.g=ng;nest.y=ny;
 mesh(new THREE.TorusGeometry(1.6,.45,8,20),lam(0xb9562a),0,.3,0,ng).rotation.x=Math.PI/2;mesh(new THREE.CylinderGeometry(1.5,1.2,.3,20),lam(0x7a3a1c),0,.15,0,ng);
 nest.halo=new THREE.Mesh(new THREE.CylinderGeometry(1.4,1.4,6,20,1,true),glowM(0xfff27a,.12));nest.halo.position.y=3;ng.add(nest.halo);
 const COLS=[0xfff27a,0x7fe3ff,0xff9ed2,0x9dff8a,0xffb36b,0xc9a2ff];
 LUMI_SPOTS.forEach((sp,i)=>{const p={x:sp[0],z:sp[1]};pushOut(p,1.2);const y=sp[2]!=null?sp[2]:H(p.x,p.z);
  const g=new THREE.Group();scene.add(g);const body=new THREE.Mesh(new THREE.SphereGeometry(.42,16,12),new THREE.MeshBasicMaterial({color:COLS[i]}));g.add(body);
  g.add(new THREE.Mesh(new THREE.SphereGeometry(.8,12,8),glowM(COLS[i],.25)));
  for(const s of[-1,1]){const e=new THREE.Mesh(new THREE.SphereGeometry(.07,8,6),new THREE.MeshBasicMaterial({color:0x26214d}));e.position.set(.14*s,.08,.37);g.add(e)}
  const pos=new THREE.Vector3(p.x,y+1.1,p.z);g.position.copy(pos);lumis.push({i,g,home:pos.clone(),p:pos.clone(),c:COLS[i],ph:i*1.3})});
}
const lumiSt=i=>Q.lumi[i]||0;
const lumiCount=v=>lumis.filter(l=>lumiSt(l.i)===v).length;
function lumiShow(){for(const l of lumis){if(lumiSt(l.i)===0)l.p.copy(l.home);l.g.visible=true}nest.halo&&(nest.halo.visible=lumiCount(2)<lumis.length)}
function calmLumi(l){
 flashQuestion('lumi',()=>{Q.lumi[l.i]=1;save();SFX.crystal();burst(l.p,l.c,26,4);
  const home=lumiCount(2),f=lumiCount(1);say(`Le Lumi n’a plus peur, il te suit ! Ramène-le au nid doré près de la base. (${home+f}/${lumis.length})`);setObjective()});
}
function lumiHomeAll(){
 const n=lumiCount(1);if(!n)return;for(const l of lumis)if(lumiSt(l.i)===1)Q.lumi[l.i]=2;SAVE.stars+=5*n;save();updHUD();SFX.win();burst(new THREE.Vector3(nest.x,nest.y+2,nest.z),0xfff27a,40,6);
 const h=lumiCount(2);
 if(h>=lumis.length){if(!COSTUMES.find(c=>c.id==='aureole'))0;giveCostume('aureole');bigText('Tous les Lumis sont rentrés !');
  setTimeout(()=>say('Merci, chevalier ! Tous les Lumis sont à la maison. Ils t’offrent une auréole de lumière : regarde ta garde-robe !'),500)}
 else say(`${n>1?n+' Lumis rentrent':'Un Lumi rentre'} au nid ! Encore ${lumis.length-h} à retrouver.`);
 lumiShow();setObjective();
}
function updLumis(dt,t){
 let k=0;
 for(const l of lumis){const st=lumiSt(l.i);
  if(st===0){l.p.copy(l.home);l.p.y+=Math.sin(t*2+l.ph)*.25;// il tremble de peur
   l.g.position.copy(l.p);l.g.position.x+=Math.sin(t*30)*.04;l.g.rotation.y=Math.atan2(me.p.x-l.p.x,me.p.z-l.p.z)}
  else if(st===1){k++;const a=t*1.5+k*1.1,tx=me.p.x+Math.sin(a)*1.6,tz=me.p.z+Math.cos(a)*1.6,ty=me.p.y+2+Math.sin(t*3+k)*.3;
   const d=Math.hypot(tx-l.p.x,tz-l.p.z);if(d>30)l.p.set(tx,ty,tz);else{l.p.x+=(tx-l.p.x)*Math.min(1,dt*4);l.p.z+=(tz-l.p.z)*Math.min(1,dt*4);l.p.y+=(ty-l.p.y)*Math.min(1,dt*4)}l.g.position.copy(l.p)}
  else{const a=t*.8+l.i*1.05;l.g.position.set(nest.x+Math.sin(a)*1.3,nest.y+1.4+Math.sin(t*2+l.i)*.3,nest.z+Math.cos(a)*1.3)}
 }
 if(state==='play'&&lumiCount(1)&&Math.hypot(me.p.x-nest.x,me.p.z-nest.z)<4.5)lumiHomeAll();
}
if(IS_MARS){
 for(const l of lumis)ITEMS.push({pos:()=>l.home,r:3,icon:'✨',label:'Lumi',cond:()=>!me.car&&lumiSt(l.i)===0&&Math.abs(me.p.y+1.1-l.home.y)<2.6,act:()=>calmLumi(l)});
 COSTUMES.push({id:'aureole',slot:'hat',n:'Auréole des Lumis',e:'😇'});
 const au=new THREE.Mesh(new THREE.TorusGeometry(.26,.05,8,24),glowM(0xfff27a));au.rotation.x=Math.PI/2;au.position.y=.62;hero.head.add(au);cosParts.aureole=au;
}
function lumiTarget(){
 if(!lumis.length||lumiCount(2)>=lumis.length)return null;
 if(lumiCount(1))return[nest.x,nest.z,`Ramène ${lumiCount(1)>1?'les Lumis':'le Lumi'} au nid doré (${lumiCount(2)}/${lumis.length} rentrés)`];
 let best=null,bd=1e9;for(const l of lumis)if(lumiSt(l.i)===0){const d=Math.hypot(l.home.x-me.p.x,l.home.z-me.p.z);if(d<bd){bd=d;best=l}}
 return best?[best.home.x,best.home.z,`Nouvelle quête : retrouve les Lumis perdus (${lumiCount(2)}/${lumis.length})`]:null;
}
