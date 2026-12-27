/* ================= CAMÉRA, CARTE, BOUCLE ================= */
const camPos=new THREE.Vector3(),camLook=new THREE.Vector3();
function updCam(dt,snap){
 const tgt=(me.car?car.p:me.p).clone();tgt.y+=me.car?1.8:1.5;
 const moving=me.car?Math.abs(car.spd)>2:Math.hypot(me.v.x,me.v.z)>1;
 camIdle+=dt;
 if(me.car){camYaw+=angDiff(camYaw,car.yaw+Math.PI)*Math.min(1,dt*(drag.id!==null?0:2.6))}
 else if(moving&&camIdle>1.6&&drag.id===null){camYaw+=angDiff(camYaw,me.yaw+Math.PI)*Math.min(1,dt*.9)}
 const d=AXV.on?12.5:BMB.on?10:me.car?10.5:7.6,pt=me.car?Math.max(.22,camPitch*.8):camPitch;
 const want=new THREE.Vector3(tgt.x+Math.sin(camYaw)*Math.cos(pt)*d,tgt.y+Math.sin(pt)*d,tgt.z+Math.cos(camYaw)*Math.cos(pt)*d);
 for(const c of COL){if(c.off||c.r<2.5)continue;const dx=want.x-c.x,dz=want.z-c.z,dd=Math.hypot(dx,dz),m=c.r+1.2;if(dd<m&&dd>1e-3&&want.y<H(c.x,c.z)+(c.id==='ship'?17:9)){want.x=c.x+dx/dd*m;want.z=c.z+dz/dd*m}}
 const gh=H(want.x,want.z)+1;if(want.y<gh)want.y=gh;
 if(boss.on&&boss.phase!=='flee'&&!me.car){const mid=boss.p.clone().add(tgt).multiplyScalar(.5);tgt.lerp(mid,.25);}
 if(snap){camPos.copy(want);camLook.copy(tgt)}else{camPos.lerp(want,Math.min(1,dt*7));camLook.lerp(tgt,Math.min(1,dt*10))}
 camera.position.copy(camPos);camera.lookAt(camLook);if(camShake>0){camera.position.x+=(Math.random()-.5)*camShake;camera.position.y+=(Math.random()-.5)*camShake}
 sun.position.set(tgt.x+60,tgt.y+90,tgt.z+40);sun.target.position.copy(tgt);
 skyGroup.position.set(camera.position.x,0,camera.position.z);window.__sky.position.copy(camera.position);
}
const mapC=$('map').getContext('2d');
function drawMap(){
 const c=mapC,W=264,R=W/2,sc=R/110;const o=me.car?car.p:me.p;
 c.clearRect(0,0,W,W);c.save();c.beginPath();c.arc(R,R,R,0,Math.PI*2);c.clip();c.fillStyle=onTitan()?'#dca25e':onEnc()?'#eef7ff':WV('#e9a777','#a9aab2','#8cc85a','#d6e8f7');c.fillRect(0,0,W,W);
 const tx=x=>R+(x-o.x)*sc,tz=z=>R+(z-o.z)*sc;
 if(IS_EARTH){c.fillStyle='#ecdca6';c.fillRect(tx(104),0,W,W);c.fillStyle='#3f9fe6';c.fillRect(tx(140),0,W,W)}
 if(HAS_RACE){c.strokeStyle='rgba(255,236,200,.9)';c.lineWidth=10;c.beginPath();RACE_SAMPLES.forEach((p,i)=>i?c.lineTo(tx(p.x),tz(p.z)):c.moveTo(tx(p.x),tz(p.z)));c.stroke()}
 c.fillStyle='#6c5a8e';c.beginPath();c.arc(tx(P.ship[0]),tz(P.ship[1]),14,0,7);c.fill();c.font='22px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('🚀',tx(P.ship[0]),tz(P.ship[1]));
 c.strokeStyle='#5b4a8f';c.lineWidth=4;c.beginPath();c.arc(tx(P.camp[0]),tz(P.camp[1]),20*sc,0,7);c.stroke();
 c.font='20px sans-serif';for(const d of dcrys)if(d.g.visible)c.fillText('💠',tx(d.x),tz(d.z));if(tour.on)c.fillText(tourD()?tourD().e:'🌪️',tx(tm.p.x),tz(tm.p.z));monMap(c,tx,tz);c.font='22px sans-serif';
 earthMap(c,tx,tz);
 if(IS_MARS){c.font='20px sans-serif';if(Q.pip<2)c.fillText('🤖',tx(pip.p.x),tz(pip.p.z));for(const w of wheels)if(w.g.visible)c.fillText('🛞',tx(w.g.position.x),tz(w.g.position.z));
  for(const l of lumis)if(lumiSt(l.i)===0)c.fillText('✨',tx(l.home.x),tz(l.home.z));if(lumiCount(1))c.fillText('🪺',tx(nest.x),tz(nest.z));
  for(const ch of chests)if(!Q.chests.includes(ch.id)&&Math.hypot(ch.x-o.x,ch.z-o.z)<60)c.fillText('🧰',tx(ch.x),tz(ch.z));c.font='22px sans-serif'}
 for(const b of beacons)if(!WS.facts.includes(b.i)){c.fillStyle='#38d9f5';c.beginPath();c.arc(tx(b.g.position.x),tz(b.g.position.z),6,0,7);c.fill()}
 for(const r of robots)if(r.alive){c.fillStyle='#fff';c.beginPath();c.arc(tx(r.p.x),tz(r.p.z),5,0,7);c.fill();c.strokeStyle='#3b2f7a';c.lineWidth=2;c.stroke()}
 if(!me.car&&IS_MARS){c.fillText('🛵',tx(car.p.x),tz(car.p.z))}
 const ob=objTarget();const ox=tx(ob[0]),oz=tz(ob[1]);const t=performance.now()/300;
 const inside=Math.hypot(ox-R,oz-R)<R-14;const px=inside?ox:R+(ox-R)/Math.hypot(ox-R,oz-R)*(R-14),pz=inside?oz:R+(oz-R)/Math.hypot(ox-R,oz-R)*(R-14);
 c.fillStyle='#ff6f9f';c.beginPath();c.arc(px,pz,9+Math.sin(t)*2,0,7);c.fill();c.strokeStyle='#fff';c.lineWidth=3;c.stroke();
 c.translate(R,R);c.rotate(-(me.car?car.yaw:me.yaw)+Math.PI);c.fillStyle='#26214d';c.beginPath();c.moveTo(0,-14);c.lineTo(10,10);c.lineTo(0,5);c.lineTo(-10,10);c.closePath();c.fill();c.strokeStyle='#fff';c.lineWidth=3;c.stroke();
 c.restore();
}
let mapT=0,objT=0;
function updWorld(dt,t){
 for(const c of crystals){c.m.rotation.y+=dt*1.5;c.g.position.y+=Math.sin(t*2)*.004}
 for(const s of pickups)if(s.m.visible)s.m.rotation.y+=dt*2.4;
 if(IS_SAT){SAT_CHUNKS.rotation.y+=dt*.012;for(const c of SAT_CHUNKS.children)c.rotation.x+=dt*.08}
 for(const b of beacons){const n=!WS.facts.includes(b.i);b.top.material.color.setHex(n?0x38d9f5:0x9a8fbf);b.h.visible=n;b.h.scale.setScalar(1+Math.sin(t*3+b.i)*.15)}
 // Bip suit le héros
 const base=(me.car?car.p:me.p);const bt=new THREE.Vector3(base.x+Math.cos(me.yaw)*-.9,base.y+(me.car?3.1:2.3)+Math.sin(t*3)*.12,base.z-Math.sin(me.yaw)*-.9);
 bip.position.lerp(bt,Math.min(1,dt*5));bip.lookAt(camera.position.x,bip.position.y,camera.position.z);
 // objectif
 const ob=objTarget();const gy=H(ob[0],ob[1]);beam.position.set(ob[0],gy+45,ob[1]);beam.material.opacity=.2+Math.sin(t*3)*.07;
 const dx=ob[0]-base.x,dz=ob[1]-base.z,dd=Math.hypot(dx,dz);arrow.visible=dd>9&&!cut;
 arrow.position.set(base.x+dx/dd*(me.car?4:2.6),base.y+(me.car?.9:.45)+Math.sin(t*4)*.08,base.z+dz/dd*(me.car?4:2.6));arrow.rotation.set(0,0,0);arrow.lookAt(base.x+dx/dd*4,arrow.position.y,base.z+dz/dd*4);arrow.rotateX(Math.PI/2);
 // bouton interagir
 const it=nearest();if(it!==curItem){curItem=it;$('bAct').classList.toggle('dim',!it);$('bAct').classList.toggle('ready',!!it);$('actI').textContent=it?it.icon:'✋';$('actL').textContent=it?it.label:'Interagir'}
}
let last=performance.now(),lastRender=0;
addEventListener('resize',()=>{menuStill=3});
function loop(now){
 requestAnimationFrame(loop);const dt=Math.min(.05,(now-last)/1000);last=now;const t=now/1000;
 if(state==='play'||state==='modal'&&!$('quiz').classList.contains('hide')&&race.on){
  if(state==='play'||race.on){updHero(dt);updRobots(dt);updBoss(dt);updRace(dt)}
 }
 if(state!=='menu'){updWorld(dt,t);updFX(dt);updMoon(dt,t);updEarth(dt,t);updSurvival(dt,t);updQuests(dt,t);updTour(dt,t);updMonsters(dt,t);updMoves(state==='play'?dt:0);updUnlockQueue();mapT-=dt;if(mapT<=0){mapT=.1;drawMap()}objT-=dt;if(objT<=0){objT=.5;setObjective()}}
 else{ // menu : caméra qui tourne autour du vaisseau
  if(menuStill<=0)return; // image fixe : rien ne se dessine derrière le menu, la tablette reste entièrement libre pour les boutons
  menuStill--;const d=34;camera.position.set(Math.sin(camYaw)*d,H(0,0)+12,Math.cos(camYaw)*d);camera.lookAt(0,H(0,0)+8,0);
  animHero(dt,0);updFX(dt);for(const c of crystals)c.m.rotation.y+=dt*1.5;
  skyGroup.position.set(camera.position.x,0,camera.position.z);window.__sky.position.copy(camera.position);sun.position.set(60,90,40);sun.target.position.set(0,0,0);
 }
 if(state!=='menu'){if(cine.on)updCine(dt);else if(film.on)updFilm(dt);else updCam(dt,false)}
 if(!me.car&&eng&&AC)eng.g.gain.setTargetAtTime(0,AC.currentTime,.1);
 // menu ou fenêtre ouverte (question, carnet…) : le décor derrière est redessiné moins souvent,
 // pour que la tablette reste libre et que les boutons répondent tout de suite
 const calm=state==='menu'||state==='modal';
 if(calm&&state!=='menu'&&now-lastRender<140)return;lastRender=now;
 renderer.render(scene,camera);
}

/* ---------- Démarrage ---------- */
function startGame(){
 $('menu').classList.add('hide');$('bParents').classList.add('hide');
 fadeTo(()=>{
  state='play';$('hud').classList.remove('hide');$('acts').classList.remove('hide');if(isTouch)$('stickHint').classList.remove('hide');
  me.hearts=maxHearts();setSaberColor(SAVE.color||0);if(IS_MARS)svPanelsDisplay();applyCostumes();pipShow();chestShow();lumiShow();earthShow();monStart();if(dailyStart())setTimeout(()=>{const m=monCur();if(state==='film'||m&&!m.s.film&&m.ready())return;/* le film du monstre du jour passe d'abord : pas d'annonce ce jour-là, comme avant */quandCalme(()=>say(`Nouveau jour sur ${WV('Mars','la Lune','la Terre','Saturne')} ! Trois cristaux du jour sont apparus, et ${pickDailySkin()?pickDailySkin().daily.n+' veut jouer au boss du jour':'le Professeur Tourbillon prépare un mauvais coup'}. Suis le rayon vert !`),60000)/* (quand Bip a fini de parler) */},IS_MOON?8500:7000);checkUnlocks(true);applyPowers();resetRobots();placeCrystals();
  if(IS_MARS&&SAVE.door){door.g.position.y=-5.4;door.col.off=true;door.scr.material.color.setHex(0x52f06b)}
  if(WS.crys[0]){cage.open=true;cage.bars.position.y=4.2;cage.col.off=true}
  me.p.copy(H0);me.p.y=H(me.p.x,me.p.z);me.yaw=YAW0;camYaw=YAW0+Math.PI;camPitch=.32;me.car=false;car.col.off=!IS_MARS;car.col.x=car.p.x;car.col.z=car.p.z;document.body.classList.remove('car');updCam(0,true);updHUD();setObjective();
 },()=>{
  SFX.ignite();
  const arrived=SAVE.justTraveled;if(arrived){SAVE.justTraveled=false;save()}
  if(IS_EARTH){
   const talk=()=>{if(!WS.intro){WS.intro=true;save();cut=true;
     say(`Bip bip ! Bienvenue sur la Terre${SAVE.name?', '+SAVE.name:''}, notre maison ! Ici, la gravité est plus forte que sur Mars : tu sautes moins haut. Essaie !`);
     setTimeout(()=>{cut=false},6000);// chaque phrase attend que la précédente soit finie, et le carnet de mission s'ouvre quand Bip a fini
     apresVoix(()=>{say('Oh non ! Les Ronchonbots ont suivi la Comète jusqu’ici. Ils ont caché trois cristaux, sali la plage et fait fuir les abeilles. Suis le rayon de lumière !');quandCalme(()=>showMission(),120000)},5000,14000);
    }else say(WS.boss?'La Terre est libre ! Les bébés tortues et les arbres de la colline t’attendent.':'On continue sur la Terre ! Suis le rayon de lumière.')};
   const landQ=()=>askQ({title:'🛬 Atterrissage réussi ! Question du contrôle au sol',done:first=>{SAVE.stars+=first?3:1;save();updHUD();talk()}});
   if(arrived||!WS.intro)startCine('land',landQ);else talk();
   return;
  }
  if(IS_SAT){
   const talk=()=>{if(!WS.intro){WS.intro=true;save();cut=true;
     say(`Bip bip ! Bienvenue sur les anneaux de Saturne${SAVE.name?', '+SAVE.name:''} ! On est posés sur un énorme bloc de glace : les anneaux sont faits de milliards de morceaux de glace et de roche. Attention, ça glisse !`);
     setTimeout(()=>{cut=false},6500);
     apresVoix(()=>say(satCall()?'Regarde Saturne, là-haut, avec ses anneaux ! Et… tu entends ? Quelque chose glisse sur la glace !':'Regarde Saturne, là-haut ! Explore les anneaux et lis les balises bleues. Un monstre arrive bientôt…'),5500,18000);
    }else say(satCall()?'On continue sur les anneaux de Saturne ! Suis le rayon de lumière.':'Les anneaux de Saturne ! Suis le rayon de lumière.')};
   const landQ=()=>askQ({title:'🛬 Atterrissage sur les anneaux ! Question du contrôle au sol',done:first=>{SAVE.stars+=first?3:1;save();updHUD();talk()}});
   if(arrived||!WS.intro)startCine('land',landQ);else talk();
   return;
  }
  if(IS_MOON){
   const talk=()=>{if(!WS.intro){WS.intro=true;save();cut=true;
     say(`Bip bip ! Bienvenue sur la Lune${SAVE.name?', '+SAVE.name:''} ! Ici, tu sautes six fois plus haut que sur la Terre. Essaie !`);
     setTimeout(()=>{cut=false},5500);
     apresVoix(()=>say('Le Capitaine Grisaille s’est caché dans sa base, derrière un bouclier. Trouve les trois cristaux de lune qui l’alimentent !'),4500,12000);
    }else say(WS.boss?'La Lune est libre ! Explore et trouve les balises bleues.':'On continue sur la Lune ! Suis le rayon de lumière.')};
   const landQ=()=>askQ({title:'🛬 Atterrissage réussi ! Question du contrôle au sol',done:first=>{SAVE.stars+=first?3:1;save();updHUD();talk()}});
   if(arrived||!WS.intro)startCine('land',landQ);else talk();
   return;
  }
  if(arrived){startCine('land',()=>askQ({title:'🛬 Atterrissage réussi ! Question du contrôle au sol',done:first=>{SAVE.stars+=first?3:1;save();updHUD();say('Bip ! De retour sur Mars.')}}));return}
  if(!WS.intro){WS.intro=true;save();cut=true;
   say(`Bip bip ! Bienvenue sur Mars${SAVE.name?', '+SAVE.name:''} ! Les Ronchonbots ont volé les trois cristaux de notre vaisseau.`);
   setTimeout(()=>{cut=false},6500);
   // le carnet de mission s'ouvre quand Bip a fini sa phrase ; le conseil pour marcher attend que le carnet soit refermé (il coupait sa lecture)
   quandCalme(()=>{if(!Q.seenBrief){Q.seenBrief=true;save();showMission(true)}quandCalme(()=>say((isTouch?'Pose ton doigt à gauche pour marcher. ':'Avance avec Z Q S D ou W A S D. ')+(SV.panels?'Suis le rayon de lumière !':'D’abord, souffle la poussière des panneaux solaires de la base avec ton Élan !')))});
  }else say(WS.boss?'Mars est libre ! Explore et trouve les balises bleues.':'On continue la mission ! Suis le rayon de lumière.');
 });
}
// Les clés de l'ancienne version restent compatibles
if(!SAVE.sp)SAVE.sp={lv:-1,ok:{},err:{}};
setSaberColor(SAVE.color||0);
me.p.set(6,H(6,10),10);me.yaw=-.5;hero.g.position.copy(me.p);hero.g.rotation.y=me.yaw;
placeCrystals();
sp.g.position.copy(car.p);sp.g.position.y+=.6;sp.g.rotation.y=-.6;car.yaw=-.6;
publishShared(true);
// on prépare les images avant d'afficher le menu (sinon la tablette se fige juste quand l'enfant veut appuyer)
await rest();
try{await Promise.race([renderer.compileAsync(scene,camera),new Promise(r=>setTimeout(r,5000))])}catch(e){}
await rest();
$('loading').classList.add('hide');document.body.classList.remove('boot');$('play').classList.remove('wait');showMenu();
requestAnimationFrame(loop);__boot.ready=true;
// après un voyage, on reprend directement la partie sur le nouveau monde
if(SAVE.justTraveled&&SAVE.age)setTimeout(startGame,300);
// l'enfant a déjà appuyé pendant la construction : on part tout de suite
else if(__boot.want)playStart();
window.__game={get ask(){return askCur},GY,GYT,GYW,GYS,GYF,GYM,get gyTrial(){return gyTrial()},gyGo,gyHome,gyTurn,gyBeam,gyUncork,gyFlocQ,gyOrdre,gyBoost,gyTurns,onEnc,encH,enC,ENCE,TB,TBT,TBW,TBS,TBF,TB1,TB2,TB3,TBH,get TBM(){return TBM},get tbTrial(){return tbTrial()},tb1Hit,tb2Wake,tb3Hit,tbKidWake,tbKidNext,tbCountQ,tbMotif,tbParty,tbHush,BM,BMT,BMW,BMS,BMF,BMB,BMR,get BMM(){return BMM},get bmTrial(){return bmTrial()},bmGo,bmHome,bmCrewSet,bmPuffBlow,bmPour,bmBoard,bmSail,onTitan,titanH,TITAN,PX,PXT,PXW,PXS,PXF,get PXM(){return PXM},PXSAT,get pxTrial(){return pxTrial()},px1Hit,px1Setup,px2Setup,px3Dig,px3Next,pxWallHit,pxWallNext,pxHide,pxCellPos,pxCellOf,pxGeo,pxSymQ,pxFire,PX_FX,MOTS,SONS,SON_MOTS,spInit,spPick,spNote,spNext,spCeil,spAttend,sonCur,sonSet,sonStats,wEtat,wordStats,showSons,dayIdx,vegPicker,AX,AXT,AXW,AXS,AXV,AXF,get AXM(){return AXM},get axTrial(){return axTrial()},axTakeoff,axLand,axLandNow,axGatePass,axLoop,axFound,axKidPass,axAim,axHeat,axAC,axPad,reportText,showReport,renderer,scene,camera,say,GS,GST,GSW,GSS,GSF,get GSM(){return GSM},get glTrial(){return glTrial()},gl1Q,gl2Hit,gl3Start,glGateHit,glGateNext,glCatch,glLugePark,satOpen,satCall,satShipHint,showGalaxy,get camYaw(){return camYaw},SAT_SLIDE,glFree,EC,ECT,ECW,ECS,ECF,get ECM(){return ECM},get ecTrial(){return ecTrial()},ec1Catch,ec2Open,ec3Act,ec3Catch,ecGateHit,ecGateNext,ecPillarHit,ecExpect,ecShowAlbum,ecReviewWord,ecReviewMath,ecStickers,MX,MXT,MXW,MXS,MXF,get MXM(){return MXM},get mxTrial(){return mxTrial()},mx1Return,mx1Question,mx1Spawn,mxFieldHit,mxFieldNext,mx3Console,mx3Catch,mx3Password,mxGateReturn,mxGateNext,mxFightReturn,mxServe,mxInZone,applyCostumes,COSTUMES,giveCostume,PO,POT,POW,POC,POK,POF,get POM(){return POM},get POKM(){return POKM},poMoundHit,poOpenMsg,poCloudHit,poPlaqueHit,poKidHit,poPadHit,poHopNext,get poTrial(){return poTrial()},get poStuckKid(){return poStuckKid},PH,PHT,PHW,PHC,PHF,get PHM(){return PHM},phStoneHit,phCircHit,phCircSetup,phPageCatch,phMirror,phMirLight,phQ,get phTrial(){return phTrial()},CX,CXT,CXW,CXM,CXF,CXR,cxCatchWheel,cxPincouHit,cxConsole,cxRaceStart,cxRaceFinish,cxShell,cxLaunch,cxQ,cxPark,mount,get cxTrial(){return cxTrial()},CU,CUT,CUW,CUM,CUF,DM,cuCatchBubble,cuDrumOut,cuPadHit,cuRelayWake,cuSilPop,cuPoke,cuFound,cuRadioQ,get cuTrial(){return cuTrial()},MR,MRT,MRW,MRM,MRF,mrRace,mrRaceStart,mrRaceWin,mrCatchMsg,mrSpawnMsg,mrPump,mrShoo,mrMiniHit,mrNoseTry,mrRunnerPoof,mrQ,get mrTrial(){return mrTrial()},get mrMsg(){return MRW.msg},RF,RT,RFW,RFM,RFF,rfFz,get rfShard(){return rfShard},get rfTrial(){return rfTrial()},rfCatch,rfLaunchShard,rfSnore,rfPlant,rfOnTop,WS,Q,earth,earthTarget,crystals,getCrystal,MG,MT,MGW,MGM,MF,mgSimon,mgYarn,get mgTrial(){return mgTrial()},lightLamp,mgStoneUp,mgSeq,get droidWin(){return droidCur},CR,CT,CRW,CRM,CF,crRace,crPiece,get crTrial(){return crTrial()},get crHoldPip(){return crHoldPip},pipRadar,crRaceStart,openCage2,parents,MONS_:MONS,monReplay,BR,BT,BRW,DR,BF,brLand,brStorm,twisters,kiteRobot,get brTrial(){return brTrial()},travel,askQ,H,MONS,fight,film,monCur,monSession,fightStart,fightHit,endFilm,showBestiaire,pickDailySkin,get tourSkin(){return tourSkin},GL,GG,GLW,GT,ICE,ig,F3,iceHit,openMelter,openSerre,makeFlashQ,today,tour,tm,dcrys,get DLY(){return DLY},dailyStart,startTour,tourHit,lumis,nest,flashQuestion,get flashT(){return flashT},set flashT(v){flashT=v},Q,pip,chests,pads,wheels,Music,SV,panels,base,get humGain(){return humN?humN.g.gain.value:0},get cut(){return cut},get cineOn(){return cine.on},PLATS,moon,COL,hero,setCam(y){camYaw=y;camIdle=0},grantPower,unlockMove,PW,boomr,hasMove,SAVE,me,car,robots,boss,race,get state(){return state},set state(v){state=v},startGame,openSpell,openQuiz,openDroid,getCrystal,campCleared,startBoss,act,mount,keys,P,door,RACE_SAMPLES,rings,bossSaberHit,openFact};
