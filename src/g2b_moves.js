/* ================= COUPS D'ÉPÉE, POUVOIRS SPÉCIAUX ================= */
if(!Array.isArray(SAVE.moves))SAVE.moves=[];
const MOVES=[
 {id:'combo',n:'Coup et revers',e:'⚔️',how:'Dès le début',d:'Touche Épée deux fois de suite : un coup, puis un revers.'},
 {id:'spin',n:'Tourbillon',e:'🌪️',how:'Libère le camp des Ronchonbots',d:'Touche Épée trois fois de suite : tu tournes comme une toupie et tu touches tout autour de toi !'},
 {id:'dive',n:'Frappe-éclair',e:'⚡',how:'Trouve un premier cristal',d:'Saute, puis touche Épée en l’air : tu fais un salto et le sol tremble en faisant une onde de choc !'},
 {id:'boom',n:'Épée boomerang',e:'🪃',how:'Trouve deux cristaux',d:'Touche Épée quatre fois de suite : ton épée s’envole, fait une boucle et revient dans ta main !'},
 {id:'star',n:'Pluie d’étoiles',e:'🌠',how:'Fais fuir le Capitaine Grisaille',d:'Ton Élan devient plus grand et fait tomber une pluie d’étoiles tout autour de toi !'},
 {id:'twin',n:'Double lame',e:'✨',how:'Gagne 150 étoiles',d:'Ton épée s’allume des deux côtés : tous tes coups touchent plus loin !'},
 {id:'comet',n:'Saut comète',e:'☄️',how:'Libère la Lune',d:'Saute, puis saute encore en l’air : un double saut avec une traînée d’étoiles !'}
];
const hasMove=id=>id==='combo'||SAVE.moves.includes(id);
const unlockQ=[];
function unlockMove(id,silent){if(hasMove(id))return;SAVE.moves.push(id);save();applyPowers();if(!silent)unlockQ.push({id,at:performance.now()+2600})}
function checkUnlocks(silent,withStar){
 if(SAVE.camp)unlockMove('spin',silent);
 const n=SAVE.crys.filter(Boolean).length;if(n>=1)unlockMove('dive',silent);if(n>=2)unlockMove('boom',silent);
 if(SAVE.boss&&(withStar||silent))unlockMove('star',silent);
 if(SAVE.lune&&SAVE.lune.boss&&(withStar||silent))unlockMove('comet',silent);if(SAVE.stars>=150)unlockMove('twin',silent);
}
function updUnlockQueue(){
 if(!unlockQ.length||state!=='play'||cut||!$('quiz').classList.contains('hide')||!$('modal').classList.contains('hide')||boss.phase==='flee'||voixParle())return;// (et jamais par-dessus une phrase de Bip)
 if(monFilmWait>0)return;// le film du monstre du jour va commencer : il passe d'abord
 if(performance.now()<unlockQ[0].at)return;showUnlock(unlockQ.shift().id);
}
function showUnlock(id){
 const M=MOVES.find(m=>m.id===id);SFX.unlock();
 const m=openModal(`<div class="card unlock"><div class="rays"></div><span class="tag">Nouveau coup !</span><div class="emo">${M.e}</div><h2>${M.n}</h2><p class="instr">${M.d}</p>
  <div class="btns"><button class="btn main" id="uOk">Essayer !</button></div></div>`,'unlock');
 speak(`Nouveau coup : ${M.n} ! ${M.d}`);m.querySelector('#uOk').onclick=()=>{SFX.tap();closeModal()};
}
function showMoves(){
 const n=MOVES.filter(M=>hasMove(M.id)).length;
 const m=openModal(`<div class="card" style="width:min(860px,100%)"><div class="ctop"><span class="tag">Mes coups · ${n}/${MOVES.length}</span><button class="x" id="mvX">✕</button></div>
  <h2>Mes coups d'épée</h2><div class="album moves">${MOVES.map(M=>hasMove(M.id)?`<div><em>${M.e}</em><b>${M.n}</b>${M.d}</div>`:`<div class="lock"><em>🔒</em><b>${M.n}</b>Pour l'avoir : ${M.how.toLowerCase()}.</div>`).join('')}</div>
  <h2 style="font-size:22px;margin-top:12px">Pouvoirs spéciaux</h2><p class="instr">Réussis un défi (un mot, un calcul, le droïde) pour gagner un pouvoir pendant quelques secondes !</p>
  <div class="pwlist">${Object.values(POWERS).map(P=>`<span>${P.e} <b>${P.n}</b><small>${P.d}</small></span>`).join('')}</div></div>`,'moves');
 m.querySelector('#mvX').onclick=()=>{SFX.tap();closeModal();if(state==='menu')showMenu()};
}

/* ---------- Pouvoirs temporaires ---------- */
const POWERS={
 giant:{n:'Épée géante',e:'🗡️',d:'Ton épée devient immense.'},
 rainbow:{n:'Épée arc-en-ciel',e:'🌈',d:'Chaque coup lance une vague de lumière.'},
 speed:{n:'Bottes fusées',e:'👟',d:'Tu cours et sautes plus vite.'},
 mega:{n:'Méga Élan',e:'🌀',d:'Ton Élan se recharge tout de suite.'}
};
const PW={};let lastPower='',powT=0;
const pw=id=>PW[id]>0;
const forceCd=()=>pw('mega')?.6:3;
function grantPower(sec){
 const ids=Object.keys(POWERS).filter(k=>k!==lastPower);const id=pick(ids);lastPower=id;PW[id]=Math.max(PW[id]||0,sec);SFX.power();applyPowers();updPowerUI();
 setTimeout(()=>{bigText(POWERS[id].e+' '+POWERS[id].n);say(`Bravo ! Pouvoir spécial : ${POWERS[id].n}, pendant ${sec} secondes !`)},450);
}
function updPowers(dt){
 let ch=false;for(const k in PW){if(PW[k]>0){PW[k]-=dt;if(PW[k]<=0){PW[k]=0;ch=true;toast(POWERS[k].e+' Pouvoir terminé')}}}
 powT-=dt;if(powT<=0||ch){powT=.25;updPowerUI()}if(ch)applyPowers();
 if(pw('rainbow'))hero.glowMat.color.setHSL((performance.now()/700)%1,1,.6);
 if(pw('speed')&&!me.car&&me.ground&&Math.hypot(me.v.x,me.v.z)>6&&Math.random()<dt*16)burst(me.p.clone().add(new THREE.Vector3(0,.15,0)),0xff8a3c,3,1.5);
}
function applyPowers(){
 const s=pw('giant')?2.3:1,w=pw('giant')?1.5:1;
 for(const b of[hero.blade,hero.gl,hero.blade2,hero.gl2]){b.scale.set(w,s,w)}
 hero.blade.position.y=hero.gl.position.y=.17+.55*s;hero.blade2.position.y=hero.gl2.position.y=-.17-.55*s;
 hero.blade2.visible=hero.gl2.visible=hasMove('twin');
 if(!pw('rainbow'))setSaberColor(SAVE.color||0);
 boomr.g&&boomr.g.scale.setScalar(s>1?1.6:1);
}
function updPowerUI(){$('pw').innerHTML=Object.keys(PW).filter(pw).map(k=>`<span class="pwp${PW[k]<5?' end':''}">${POWERS[k].e} ${Math.ceil(PW[k])}</span>`).join('')}

/* ---------- Traînée lumineuse de l'épée ---------- */
const TRN=16;const trPos=new Float32Array(TRN*6),trCol=new Float32Array(TRN*6);
const trailGeo=new THREE.BufferGeometry();trailGeo.setAttribute('position',new THREE.BufferAttribute(trPos,3));trailGeo.setAttribute('color',new THREE.BufferAttribute(trCol,3));
{const ix=[];for(let i=0;i<TRN-1;i++){const a=i*2;ix.push(a,a+1,a+2,a+1,a+3,a+2)}trailGeo.setIndex(ix)}
const trail=new THREE.Mesh(trailGeo,new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide}));trail.frustumCulled=false;scene.add(trail);
const trHist=[];let trailOn=0;const _v1=new THREE.Vector3(),_v2=new THREE.Vector3(),_c=new THREE.Color();
function updTrail(dt){
 const active=(me.atk>0&&me.mv&&me.mv!=='boom')||boomr.on;trailOn=active?1:Math.max(0,trailOn-dt*5);
 const b=boomr.on?boomr.blade:hero.blade;b.updateWorldMatrix(true,false);
 const s=b.scale.y;b.localToWorld(_v1.set(0,-.1,0));b.localToWorld(_v2.set(0,.56,0));
 trHist.unshift([_v1.clone(),_v2.clone()]);if(trHist.length>TRN)trHist.pop();
 _c.copy(hero.glowMat.color);
 for(let i=0;i<TRN;i++){const p=trHist[Math.min(i,trHist.length-1)];const k=Math.pow(1-i/TRN,1.6)*trailOn*.6;
  trPos.set([p[0].x,p[0].y,p[0].z,p[1].x,p[1].y,p[1].z],i*6);trCol.set([_c.r*k*.15,_c.g*k*.15,_c.b*k*.15,_c.r*k,_c.g*k,_c.b*k],i*6)}
 trailGeo.attributes.position.needsUpdate=true;trailGeo.attributes.color.needsUpdate=true;
}

/* ---------- Attaques ---------- */
const MV_DUR={slash:.34,back:.34,spin:.55,boom:.34,dive:1};
let camShake=0;
const fwdV=()=>new THREE.Vector3(Math.sin(me.yaw),0,Math.cos(me.yaw));
const reach=()=>(pw('giant')?5.2:3)+(hasMove('twin')?.8:0);
function startSaber(){
 if(me.atk>0){me.queued=true;return}
 const now=performance.now()/1000;let mv;
 if(!me.ground&&hasMove('dive')&&me.p.y-H(me.p.x,me.p.z)>.7)mv='dive';
 else{const seq=['slash','back'];if(hasMove('spin'))seq.push('spin');if(hasMove('boom'))seq.push('boom');
  me.chain=(now-me.lastEnd<.6)?me.chain+1:0;mv=seq[me.chain%seq.length];if(mv==='boom'&&boomr.on)mv='slash'}
 me.mv=mv;me.atk=me.atkDur=MV_DUR[mv];me.hitSet.clear();me.bossHit=false;me.monHit=false;me.tourHit=false;me.hitDone=false;me.diveT=0;
 const f=fwdV();
 if(mv==='slash'||mv==='back'){SFX.swing(mv==='back'?1.18:1);if(pw('rainbow'))crescent(f)}
 else if(mv==='spin'){SFX.spin();floatText('Tourbillon !',me.p.clone().add(new THREE.Vector3(0,2.6,0)),'#9ff3ff');if(pw('rainbow'))for(let k=0;k<4;k++)crescent(f.clone().applyAxisAngle(new THREE.Vector3(0,1,0),k*Math.PI/2))}
 else if(mv==='boom'){SFX.swing(.8)}
 else if(mv==='dive'){me.v.y=5;SFX.dive();floatText('Frappe-éclair !',me.p.clone().add(new THREE.Vector3(0,2.6,0)),'#ffe14d')}
}
function strike(R,cone){
 const f=fwdV();
 for(const r of robots){if(!r.alive||r.state==='poof'||me.hitSet.has(r))continue;const d=r.p.clone().sub(me.p);d.y=0;const L=d.length();
  if(L<R&&(!cone||L<1||d.normalize().dot(f)>.1)){me.hitSet.add(r);hitRobot(r,'saber')}}
 if(boss.on&&!me.bossHit&&boss.phase!=='arrive'&&boss.phase!=='flee'){const d=boss.p.clone().sub(me.p);d.y=0;const L=d.length();if(L<R+2.4&&(!cone||d.normalize().dot(f)>-.3)){me.bossHit=true;bossSaberHit()}}
 tourStrike(R);monStrike(R,cone);
}
function updAttack(dt){
 if(me.atk<=0)return;
 if(me.mv==='dive'){me.diveT+=dt;if(me.v.y<0)me.v.y-=GRAV*2.4*dt;if(me.ground||me.diveT>3){slam();me.atk=0}}
 else{me.atk-=dt;const k=1-me.atk/me.atkDur;
  if((me.mv==='slash'||me.mv==='back')&&!me.hitDone&&k>.3){me.hitDone=true;strike(reach(),true)}
  else if(me.mv==='spin'&&k>.08)strike(reach()+.4,false);
  else if(me.mv==='boom'&&!me.hitDone&&k>.5){me.hitDone=true;throwBoom()}}
 if(me.atk<=0){me.atk=0;me.mv='';me.lastEnd=performance.now()/1000;if(me.queued){me.queued=false;startSaber()}}
}
function slam(){
 const R=pw('giant')?7.5:5.2;SFX.slam();camShake=.45;
 wave(me.p,hero.glowMat.color.getHex());setTimeout(()=>wave(me.p,0xffe14d),90);burst(me.p.clone().add(new THREE.Vector3(0,.3,0)),0xe08a57,26,6);burst(me.p.clone().add(new THREE.Vector3(0,.5,0)),hero.glowMat.color.getHex(),20,5);
 me.hitSet.clear();me.bossHit=false;strike(R,false);
}
function animAttack(h,dt){
 const k=me.atkDur?1-me.atk/me.atkDur:0;h.hips.rotation.x=0;
 switch(me.mv){
  case'slash':h.armR.rotation.x=-2.6+k*3.2;h.armR.rotation.z=-.3+k*.9;h.torso.rotation.y=-.6+k*1.1;h.saber.rotation.set(Math.PI*.7,0,0);break;
  case'back':h.armR.rotation.x=-1.45;h.armR.rotation.z=1.5-k*2.7;h.torso.rotation.y=.9-k*1.8;h.saber.rotation.set(Math.PI*.85,0,0);break;
  case'spin':h.g.rotation.y=me.yaw+k*Math.PI*2;h.armR.rotation.x=-.15;h.armR.rotation.z=1.45;h.armL.rotation.z=-1.1;h.torso.rotation.y=0;h.saber.rotation.set(Math.PI,0,0);break;
  case'boom':h.armR.rotation.x=-2.8+k*3.4;h.armR.rotation.z=.2;h.torso.rotation.y=-.5+k*.9;h.saber.rotation.set(Math.PI*.7,0,0);break;
  case'dive':h.hips.rotation.x=Math.min(1,me.diveT/.45)*Math.PI*2;h.armR.rotation.x=-3;h.armR.rotation.z=0;h.armL.rotation.x=-3;h.saber.rotation.set(0,0,0);h.legL.rotation.x=h.legR.rotation.x=-1.1;break;
 }
}

/* ---------- Épée boomerang ---------- */
const boomr={on:false,t:0,g:null,blade:null,spin:0,whir:0,f:new THREE.Vector3(),r:new THREE.Vector3(),pos:new THREE.Vector3(),bossHit:false};
{const g=new THREE.Group();const hilt=new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,.3,10),lam(0xbfc6d6));g.add(hilt);
 const b=new THREE.Mesh(new THREE.CylinderGeometry(.04,.045,1.1,10),hero.bladeM);b.position.y=.72;g.add(b);const gl=new THREE.Mesh(new THREE.CylinderGeometry(.1,.11,1.2,12),hero.glowMat);gl.position.y=.72;g.add(gl);
 const b2=b.clone(),g2=gl.clone();b2.position.y=g2.position.y=-.72;g.add(b2,g2);g.visible=false;scene.add(g);boomr.g=g;boomr.blade=b;}
function throwBoom(){
 boomr.on=true;boomr.t=0;boomr.bossHit=false;boomr.f.copy(fwdV());boomr.r.set(Math.cos(me.yaw),0,-Math.sin(me.yaw));
 hero.saber.visible=false;boomr.g.visible=true;boomr.hit=new Set();SFX.swing(.7);floatText('Boomerang !',me.p.clone().add(new THREE.Vector3(0,2.6,0)),'#9ff3ff');
}
function updBoom(dt){
 if(!boomr.on)return;boomr.t+=dt/1.25;const s=Math.min(1,boomr.t);
 const D=pw('giant')?10:7.5;
 boomr.pos.copy(me.p).add(new THREE.Vector3(0,1.2,0)).addScaledVector(boomr.f,Math.sin(Math.PI*s)*D).addScaledVector(boomr.r,Math.sin(2*Math.PI*s)*2.4);
 boomr.spin+=dt*24;boomr.g.position.copy(boomr.pos);boomr.g.rotation.set(Math.PI/2,0,boomr.spin);
 boomr.whir-=dt;if(boomr.whir<=0){boomr.whir=.13;SFX.whir()}
 const R=pw('giant')?2.8:1.9;
 for(const r of robots){if(!r.alive||r.state==='poof'||boomr.hit.has(r))continue;if(Math.hypot(r.p.x-boomr.pos.x,r.p.z-boomr.pos.z)<R){boomr.hit.add(r);hitRobot(r,'boom')}}
 if(boss.on&&!boomr.bossHit&&(boss.phase==='shield'||boss.phase==='dizzy')&&Math.hypot(boss.p.x-boomr.pos.x,boss.p.z-boomr.pos.z)<3.6){boomr.bossHit=true;bossSaberHit()}
 if(s>=1){boomr.on=false;boomr.g.visible=false;hero.saber.visible=true;SFX.ignite(.6)}
}

/* ---------- Vagues arc-en-ciel ---------- */
const waves=[];const crescentGeo=new THREE.TorusGeometry(1.3,.15,6,20,Math.PI);
function crescent(dir){
 const m=new THREE.Mesh(crescentGeo,new THREE.MeshBasicMaterial({color:hero.glowMat.color.clone(),transparent:true,opacity:.9,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));
 m.rotation.order='YXZ';m.rotation.set(Math.PI/2,Math.atan2(dir.x,dir.z),0);m.position.copy(me.p).add(new THREE.Vector3(0,1.1,0)).addScaledVector(dir,1);
 scene.add(m);waves.push({m,d:dir.clone(),t:0,hit:new Set(),bossHit:false});
}
function updWaves(dt){
 for(let i=waves.length-1;i>=0;i--){const w=waves[i];w.t+=dt;w.m.position.addScaledVector(w.d,15*dt);w.m.scale.setScalar(1+w.t*1.5);w.m.material.opacity=.9*(1-w.t/.8);
  w.m.material.color.setHSL((performance.now()/500+w.t)%1,1,.6);
  for(const r of robots){if(!r.alive||r.state==='poof'||w.hit.has(r))continue;if(Math.hypot(r.p.x-w.m.position.x,r.p.z-w.m.position.z)<1.6+w.t*2){w.hit.add(r);hitRobot(r,'saber')}}
  if(boss.on&&!w.bossHit&&boss.phase==='dizzy'&&Math.hypot(boss.p.x-w.m.position.x,boss.p.z-w.m.position.z)<3.4){w.bossHit=true;bossSaberHit()}
  if(w.t>.8){scene.remove(w.m);w.m.material.dispose();waves.splice(i,1)}}
}

/* ---------- Pluie d'étoiles ---------- */
const fallers=[];const fallMat=new THREE.MeshBasicMaterial({color:0xffe14d});
function starRain(){
 for(let i=0;i<12;i++){const a=Math.random()*Math.PI*2,d=3+Math.random()*7.5;const x=me.p.x+Math.sin(a)*d,z=me.p.z+Math.cos(a)*d;
  const m=new THREE.Mesh(starGeo,fallMat);m.scale.setScalar(1.6);m.position.set(x,H(x,z)+14+Math.random()*8,z);scene.add(m);fallers.push({m,v:16+Math.random()*8})}
}
function updFallers(dt){
 for(let i=fallers.length-1;i>=0;i--){const f=fallers[i];f.m.position.y-=f.v*dt;f.m.rotation.y+=dt*8;f.m.rotation.x+=dt*5;
  const gy=H(f.m.position.x,f.m.position.z);
  if(f.m.position.y<=gy+.3){scene.remove(f.m);fallers.splice(i,1);burst(f.m.position,0xffe14d,14,4);SFX.star();
   for(const r of robots){if(r.alive&&r.state!=='poof'&&Math.hypot(r.p.x-f.m.position.x,r.p.z-f.m.position.z)<2.6)hitRobot(r,'star')}}}
}
function updMoves(dt){updPowers(dt);updBoom(dt);updWaves(dt);updFallers(dt);updTrail(dt);camShake=Math.max(0,camShake-dt*1.6);
 const hum=state==='play'&&!me.car&&!cut;const int=boomr.on?.6:me.atk>0&&me.mv?(me.mv==='spin'?1:me.mv==='dive'?.8:Math.sin(Math.PI*(1-me.atk/me.atkDur))*.9):0;
 SFX.hum(hum&&int>.05,int);// l'épée ne bourdonne que quand elle bouge
}
