/* ================= CHAQUE JOUR : CRISTAUX DU JOUR + PROFESSEUR TOURBILLON ================= */
// Une fois une planète libérée, elle redevient une petite aventure chaque jour :
// 3 cristaux du jour apparaissent (chacun gardé par une question), puis le Professeur Tourbillon
// (méchant inventé pour le jeu) arrive. Le battre « libère la planète pour aujourd’hui ».
const dayKey=d=>{d=d||new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const today=()=>window.__day||dayKey();
const yesterdayOf=k=>{const [y,m,d]=k.split('-').map(Number);return dayKey(new Date(y,m-1,d-1))};
if(!WS.daily||typeof WS.daily!=='object')WS.daily={};
const DLY=WS.daily;DLY.crys=DLY.crys||[false,false,false];
const dailyOn=()=>!!WS.boss||IS_SAT&&monFriends(WORLD).length>0;// la planète a déjà été libérée une fois (Saturne : dès le premier monstre ami)
function dailyRoll(){// nouveau jour : nouveaux cristaux, Tourbillon revient
 if(!dailyOn())return false;const k=today();if(DLY.day===k)return false;
 DLY.day=k;DLY.crys=[false,false,false];DLY.boss=false;save();return true;
}
function seeded(str){let h=1779033703^str.length;for(let i=0;i<str.length;i++){h=Math.imul(h^str.charCodeAt(i),3432918353);h=h<<13|h>>>19}
 return()=>{h=Math.imul(h^h>>>16,2246822507);h=Math.imul(h^h>>>13,3266489909);h^=h>>>16;return(h>>>0)/4294967296}}
const DAILY_CAND=IS_SAT?[[40,-30],[-50,-20],[60,60],[-80,40],[140,100],[-30,-130],[130,-40],[-130,-30],[-60,150],[100,120],[-150,40],[10,-140]]:IS_EARTH?[[40,-30],[-50,-30],[60,60],[-90,20],[30,90],[-20,-90],[90,-60],[-110,-80],[-40,120],[70,20],[-130,40],[10,-140]]:IS_MOON?[[40,-30],[-50,-60],[90,40],[-90,60],[30,80],[-20,-90],[120,-60],[-120,20],[70,-110],[-60,120],[100,100],[-140,-80]]
 :[[40,-20],[-60,30],[90,20],[-30,-60],[60,-90],[-100,10],[120,60],[-70,-100],[30,70],[140,-40],[-130,-60],[0,-110]];
const tour={on:false,phase:'',hp:0,t:0,balls:[]};
const dcrys=[];
const ARENA=IS_MOON?[25,-25]:IS_EARTH?[30,-24]:[P.boss[0],P.boss[1]];
{
 // trois cristaux (couleurs du jour)
 const geo=new THREE.OctahedronGeometry(.6);
 for(let i=0;i<3;i++){const g=new THREE.Group();scene.add(g);g.visible=false;
  const c=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({color:0x8affc1,emissive:0x1f8a5a}));c.scale.set(1,1.5,1);c.position.y=1.3;g.add(c);
  const bub=new THREE.Mesh(new THREE.SphereGeometry(1.3,18,12),new THREE.MeshLambertMaterial({color:0xbff7ff,transparent:true,opacity:.28,emissive:0x2a6a7a}));bub.position.y=1.3;g.add(bub);
  mesh(new THREE.CylinderGeometry(.9,1.1,.35,12),lam(WV(0x7a3a1c,0x8c8ca0,0x6b4423)),0,.17,0,g);
  const beam=new THREE.Mesh(new THREE.CylinderGeometry(.3,.3,30,8,1,true),glowM(0x8affc1,.18));beam.position.y=15;g.add(beam);
  dcrys.push({i,g,c,bub,beam,x:0,z:0,y:0})}
}
function placeDaily(){
 const r=seeded(today()+WORLD);const cand=DAILY_CAND.slice();
 const picks=[];while(picks.length<3&&cand.length){const k=Math.floor(r()*cand.length);picks.push(cand.splice(k,1)[0])}
 // sur Mars, un jour sur deux, un cristal se cache en haut d’une mesa (avec son tremplin)
 const mt=!IS_MOON&&r()<.5&&MESAS.length>1?MESAS.slice().sort((a,b)=>a.h-b.h)[r()<.5?0:1]:null;
 dcrys.forEach((d,i)=>{let x,z,y;if(i===2&&mt){x=mt.x+1.2;z=mt.z;y=mt.top}else{const p={x:picks[i][0],z:picks[i][1]};pushOut(p,1.6);x=p.x;z=p.z;y=H(x,z)}
  d.x=x;d.z=z;d.y=y;d.g.position.set(x,y,z)});
}
function dailyShow(){const on=dailyOn()&&DLY.day===today();dcrys.forEach(d=>d.g.visible=on&&!DLY.crys[d.i])}
const dailyN=()=>DLY.crys.filter(Boolean).length;
function takeDaily(d){
 flashQuestion('jour',()=>{DLY.crys[d.i]=true;save();SFX.crystal();burst(d.g.position.clone().add(new THREE.Vector3(0,1.3,0)),0x8affc1,40,6);d.g.visible=false;
  SAVE.stars+=4;updHUD();const n=dailyN();
  if(n<3){say(`Cristal du jour ${n} sur 3 ! Encore ${3-n}. Suis le rayon vert.`)}
  else{bigText('3 cristaux !');setTimeout(()=>{say(pickDailySkin()?`Les trois cristaux du jour brillent… ${pickDailySkin().daily.n} arrive : aujourd’hui, c’est le boss du jour !`:'Les trois cristaux du jour brillent… Oh non ! Le Professeur Tourbillon arrive pour les voler !');startTour()},700)}
  setObjective()});
}

/* ---------- Le Professeur Tourbillon ---------- */
const tm={};
{
 const g=new THREE.Group();scene.add(g);g.visible=false;tm.g=g;
 const cone=new THREE.Group();g.add(cone);tm.cone=cone;
 mesh(new THREE.ConeGeometry(1.9,3.4,14,1,true),new THREE.MeshLambertMaterial({color:IS_MOON||IS_SAT?0x9fb3d9:0xd9a066,side:THREE.DoubleSide,transparent:true,opacity:.85}),0,1.7,0,cone).rotation.x=Math.PI;
 for(let i=0;i<3;i++){const r=new THREE.Mesh(new THREE.TorusGeometry(.9+i*.45,.08,6,20),lam(0x7a5bd6));r.rotation.x=Math.PI/2;r.position.y=.8+i*.9;cone.add(r)}
 const body=new THREE.Group();body.position.y=3.6;g.add(body);tm.body=body;
 mesh(new THREE.SphereGeometry(1.15,18,14),lam(0x6a4bc4),0,0,0,body);
 for(const s of[-1,1]){mesh(new THREE.CylinderGeometry(.34,.34,.2,16),lam(0xffc23d),.42*s,.25,.95,body).rotation.x=Math.PI/2;
  tm['eye'+s]=new THREE.Mesh(new THREE.CircleGeometry(.2,14),new THREE.MeshBasicMaterial({color:0x7fe3ff}));tm['eye'+s].position.set(.42*s,.25,1.06);body.add(tm['eye'+s])}
 mesh(new THREE.BoxGeometry(.7,.12,.1),lam(0x26214d),0,-.35,1.08,body);// moustache
 const hat=new THREE.Group();hat.position.y=1.2;body.add(hat);mesh(new THREE.CylinderGeometry(.5,.6,.5,14),lam(0x26214d),0,0,0,hat);
 tm.prop=new THREE.Group();tm.prop.position.y=.4;hat.add(tm.prop);for(let i=0;i<2;i++){const b=mesh(new THREE.BoxGeometry(2.2,.06,.3),lam(0xff6f61),0,0,0,tm.prop);b.rotation.y=i*Math.PI/2}
 tm.dizzy=new THREE.Group();tm.dizzy.position.y=2.1;body.add(tm.dizzy);tm.dizzy.visible=false;
 for(let i=0;i<4;i++){const s=new THREE.Mesh(starGeo,starMat);s.scale.setScalar(.35);const a=i*Math.PI/2;s.position.set(Math.sin(a)*1,0,Math.cos(a)*1);tm.dizzy.add(s)}
 tm.p=new THREE.Vector3(ARENA[0],H(...ARENA),ARENA[1]);
}
const tourHP=()=>AGE()<=6?3:4;
// Boss du jour : le Professeur Tourbillon, puis à tour de rôle les monstres de la planète devenus amis
let tourSkin=null;
function pickDailySkin(){const fr=monFriends(WORLD).filter(m=>m.daily);if(!fr.length)return null;const all=[null,...fr];const d=Math.floor(Date.parse(today()+'T12:00:00Z')/864e5);return all[((d%all.length)+all.length)%all.length]}
const tourD=()=>tourSkin?tourSkin.daily:null;
const tourName=()=>tourD()?tourD().n:'Professeur Tourbillon';
function tourBar(){const b=$('tbar');b.classList.toggle('hide',!tour.on);$('tHp').textContent='💚'.repeat(tour.hp)+'🤍'.repeat(tourHP()-tour.hp)}
function startTour(){
 if(tour.on)return;tourSkin=pickDailySkin();const sk=tourD();
 tm.cone.visible=tm.body.visible=!sk;for(const m of MONS)if(m.daily&&m.daily.G)m.daily.G.g.visible=false;if(sk){const G=sk.make();if(G.g.parent!==tm.g)tm.g.add(G.g);G.g.visible=true}
 $('tbar').firstChild.textContent=(sk?sk.e+' '+sk.n:'🌪️ Professeur Tourbillon')+' ';
 tour.on=true;tour.hp=tourHP();tour.phase='arrive';tour.t=0;tour.ang=0;tm.g.visible=true;
 tm.p.set(ARENA[0],H(...ARENA)+25,ARENA[1]);Music.boss(true);SFX.boss();tourBar();setObjective();
 setTimeout(()=>say(sk?sk.hello:'Professeur Tourbillon : « Ha ha ! Je vais tout faire tourner, même tes cristaux ! » Attends qu’il ait le tournis, puis frappe avec ton épée ou ton Élan !',true),1600);
}
function tourHit(){
 if(!tour.on||tour.phase!=='dizzy')return false;
 tour.hp--;tourBar();SFX.crack();burst(tm.p.clone().add(new THREE.Vector3(0,3.6,0)),0x8affc1,30,6);camShake=.4;
 floatText(tour.hp>0?'Touché !':'Gagné !',tm.p.clone().add(new THREE.Vector3(0,6,0)),'#8affc1');
 if(tour.hp<=0){tourWin();return true}
 tour.phase='recover';tour.t=0;tm.dizzy.visible=false;
 // Bip trouve un point faible… à condition de répondre juste
 if((tourHP()-tour.hp)%2===1)setTimeout(()=>{if(tour.on&&state==='play')flashQuestion('tour',()=>say(pick(['Bravo ! Ton épée est rechargée !','Exact ! Encore un effort !','Super ! Il commence à fatiguer !'])))},700);
 return true;
}
function tourWin(){
 tour.phase='flee';tour.t=0;tm.dizzy.visible=false;for(const b of tour.balls)scene.remove(b.m);tour.balls=[];
 DLY.boss=true;const prev=DLY.last;DLY.streak=prev===yesterdayOf(today())?(DLY.streak||0)+1:prev===today()?(DLY.streak||1):1;DLY.last=today();
 SAVE.stars+=15;save();updHUD();Music.boss(false);SFX.win();
 setTimeout(()=>{bigText('Planète libérée !');say(`${tourD()?tourD().win:'Le Professeur Tourbillon s’envole en tournoyant !'} ${ICI?'C’est gagné '+ICI.sur:WV('Mars','La Lune','La Terre','Saturne')+' est libérée'} pour aujourd’hui. ${DLY.streak>1?`Ça fait ${DLY.streak} jours de suite, bravo !`:''} Reviens demain : de nouveaux cristaux apparaîtront !`)},500);
 setTimeout(()=>{tour.on=false;tm.g.visible=false;tourBar();setObjective()},3500);
}
function tourStrike(R,f){// appelé par les coups d’épée
 for(const b of tour.balls){if(b.dead)continue;const d=b.m.position.clone().sub(me.p);d.y=0;if(d.length()<R+.6){b.dead=true;burst(b.m.position,0xd9a066,12,3);SAVE.stars++;updHUD()}}
 if(!tour.on||tour.phase==='arrive'||tour.phase==='flee')return;const d=tm.p.clone().sub(me.p);d.y=0;const L=d.length();if(L>R+2.4)return;
 if(tour.phase==='dizzy'){if(!me.tourHit){me.tourHit=true;tourHit()}}
 else if(!me.tourHit){me.tourHit=true;floatText('Il tourne trop vite !',tm.p.clone().add(new THREE.Vector3(0,5.5,0)),'#ffe14d')}
}
function tourForce(c){if(tour.on&&tour.phase==='dizzy'&&Math.hypot(c.x-tm.p.x,c.z-tm.p.z)<9)tourHit();
 for(const b of tour.balls)if(!b.dead&&b.m.position.distanceTo(c)<9){b.dead=true;burst(b.m.position,0xd9a066,12,3)}}
function updTour(dt,t){
 for(const d of dcrys){if(!d.g.visible)continue;d.c.rotation.y+=dt*2;d.c.position.y=1.3+Math.sin(t*2+d.i)*.15;d.bub.scale.setScalar(1+Math.sin(t*3+d.i)*.04)}
 if(me.atk<=0)me.tourHit=false;
 if(!tour.on)return;
 tour.t+=dt;tm.prop.rotation.y+=dt*20;const gy=H(tm.p.x,tm.p.z);
 if(tour.phase==='arrive'){tm.p.y=lerp(tm.p.y,gy+.3,Math.min(1,dt*1.5));tm.cone.rotation.y+=dt*6;if(tour.t>3){tour.phase='spin';tour.t=0;tour.shot=1.5}}
 else if(tour.phase==='spin'){
  // il tourne autour de l’arène et lance des boules de poussière, lentes, qu’on peut couper à l’épée
  tour.ang+=dt*(.45+.08*(tourHP()-tour.hp));const R=8;tm.p.x=ARENA[0]+Math.sin(tour.ang)*R;tm.p.z=ARENA[1]+Math.cos(tour.ang)*R;tm.p.y=gy+.3+Math.abs(Math.sin(t*3))*.3;
  tm.cone.rotation.y+=dt*16;tour.shot-=dt;
  if(tour.shot<=0&&state==='play'&&Math.hypot(me.p.x-tm.p.x,me.p.z-tm.p.z)<40){tour.shot=AGE()<=6?2.8:2.1;
   const m=new THREE.Mesh(new THREE.SphereGeometry(.55,12,8),new THREE.MeshLambertMaterial({color:tourD()?tourD().ball:IS_MOON||IS_SAT?0xc9d6f0:0xd9a066,emissive:0x40220a}));m.position.copy(tm.p).add(new THREE.Vector3(0,2.2,0));scene.add(m);
   const v=me.p.clone().add(new THREE.Vector3(0,1,0)).sub(m.position);v.y=0;v.setLength(AGE()<=6?5:6.5);tour.balls.push({m,v,life:5})}
  if(tour.t>(AGE()<=6?6:7.5)){tour.phase='dizzy';tour.t=0;tm.dizzy.visible=true;say(pick(tourD()?tourD().stun:['Il a le tournis ! Vite, frappe !','Maintenant ! Il est tout étourdi !','Vas-y, il ne tourne plus !']))}}
 else if(tour.phase==='dizzy'){tm.cone.rotation.y+=dt*1.5;tm.body.rotation.z=Math.sin(t*5)*.25;tm.dizzy.rotation.y+=dt*4;if(tour.t>(AGE()<=6?5:3.8)){tour.phase='spin';tour.t=0;tm.dizzy.visible=false;tm.body.rotation.z=0}}
 else if(tour.phase==='recover'){tm.cone.rotation.y+=dt*10;tm.body.rotation.z=0;if(tour.t>1.5&&state==='play'){tour.phase='spin';tour.t=0}}
 else if(tour.phase==='flee'){tm.cone.rotation.y+=dt*30;tm.p.y+=dt*(4+tour.t*6);tm.p.x+=dt*6}
 tm.g.position.copy(tm.p);tm.body.rotation.y=Math.atan2(me.p.x-tm.p.x,me.p.z-tm.p.z);if(tourD())tourD().upd(dt,t,tour.phase);
 for(const b of tour.balls){b.life-=dt;b.m.position.addScaledVector(b.v,dt);b.m.position.y=H(b.m.position.x,b.m.position.z)+1+Math.abs(Math.sin(b.life*5))*.5;b.m.rotation.x+=dt*5;
  if(!b.dead&&state==='play'&&b.m.position.distanceTo(me.p.clone().add(new THREE.Vector3(0,1,0)))<1.2){b.dead=true;bumpHero({p:b.m.position.clone()});burst(b.m.position,0xd9a066,14,3)}
  if(b.life<=0)b.dead=true;if(b.dead)scene.remove(b.m)}
 tour.balls=tour.balls.filter(b=>!b.dead);
}
for(const d of dcrys)ITEMS.push({pos:()=>new THREE.Vector3(d.x,0,d.z),r:2.8,icon:'💠',label:'Cristal du jour',cond:()=>d.g.visible&&!me.car&&Math.abs(me.p.y-d.y)<2.6,act:()=>takeDaily(d)});
function dailyTarget(){
 if(!dailyOn()||DLY.day!==today()||DLY.boss)return null;
 if(tour.on)return[tm.p.x,tm.p.z,tourD()?(tour.phase==='dizzy'?tourD().hitT:tourD().waitT):tour.phase==='dizzy'?'Frappe le Professeur Tourbillon, il a le tournis !':'Professeur Tourbillon : attends qu’il ait le tournis'];
 const left=dcrys.filter(d=>!DLY.crys[d.i]);if(!left.length){const sk=pickDailySkin();return[ARENA[0],ARENA[1],sk?sk.daily.goT:'Va affronter le Professeur Tourbillon']}
 left.sort((a,b)=>Math.hypot(a.x-me.p.x,a.z-me.p.z)-Math.hypot(b.x-me.p.x,b.z-me.p.z));
 return[left[0].x,left[0].z,`Mission du jour : trouve les cristaux verts (${dailyN()}/3)`];
}
function dailyStart(){// au lancement de la partie
 const fresh=dailyRoll();placeDaily();dailyShow();
 if(dailyOn()&&DLY.day===today()&&!DLY.boss&&dailyN()>=3)setTimeout(()=>{if(!tour.on)startTour()},4000);
 return fresh;
}
function dailyJournalHTML(){
 if(!dailyOn())return'';const done=DLY.boss&&DLY.day===today();
 return`<h2 style="font-size:22px;margin-top:4px">Mission du jour${DLY.streak>1?` · 🔥 ${DLY.streak} jours de suite`:''}</h2><div class="steps">
  <div class="step${dailyN()>=3?' done':''}${!done&&dailyN()<3?' cur':''}"><em>💠</em><span>Trouve les 3 cristaux du jour (chacun cache une question)</span><b>${dailyN()}/3</b></div>
  <div class="step${done?' done':''}${!done&&dailyN()>=3?' cur':''}"><em>${pickDailySkin()?pickDailySkin().daily.e:'🌪️'}</em><span>${pickDailySkin()?pickDailySkin().daily.stepT:'Bats le Professeur Tourbillon : frappe-le quand il a le tournis'}</span><b>${done?'✓':''}</b></div></div>
  ${done?'<p class="instr">Planète libérée pour aujourd’hui ! Reviens demain pour de nouveaux cristaux.</p>':''}`;
}
