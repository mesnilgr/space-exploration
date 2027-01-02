/* ================= MONSTRES DU JOUR : SYSTÈME COMMUN =================
   Chaque monstre (personnage original) vit dans son propre fichier (m02_glouglou.js…) et s’enregistre avec addMonster(def).
   - L’annonce : un petit film (~20 s) joué une seule fois.
   - Session 1 : trois épreuves, un cristal chacune ; les trois cristaux ouvrent le repaire.
   - Session 2 : le repaire s’ouvre au retour suivant (jeu rouvert au moins 30 min plus tard) ou après 15 min de jeu
     sur la session 1, jamais plus tard (une fois les trois cristaux trouvés). Combat en 3 phases, une question recharge l’épée.
   - Le monstre devient ami : carte du Bestiaire (vrai fait scientifique), récompense, puis il rejoint les boss du jour.
   - Le teaser : Bip montre l’ombre du monstre suivant. */
if(!SAVE.mon||typeof SAVE.mon!=='object')SAVE.mon={};
const MONS=[];
const MON_S2_PLAY=15*60,MON_S2_GAP=30*60*1000;
function addMonster(def){
 const s=SAVE.mon[def.id]=Object.assign({film:false,crys:[false,false,false],tr:{},play:0,ret:false,lair:false,ph:0,friend:false,date:null},SAVE.mon[def.id]||{});
 def.s=s;MONS.push(def);
 // un monstre dont la fiche dit « apres » (l'identifiant du monstre d'avant, ou null pour le tout premier) n'a pas besoin d'écrire son ready()
 if(def.apres!==undefined&&!def.ready)def.ready=()=>monPret(def);
 return def;
}
// Avec « apres » dans la fiche, le noyau sait qui attend où sans charger le paquet : la galaxie l'affiche, et Bip appelle depuis les autres mondes.
const monParId=id=>MONS.find(m=>m.id===id)||null;
const monPret=m=>!m.s.friend&&(m.apres==null||monAfter(monParId(m.apres)));
// le monstre qui attend sur ce monde : le premier pas encore ami, s'il a dit « apres » et que son tour est venu
const monAttend=pl=>{const m=MONS.find(x=>x.planet===pl&&!x.s.friend);return m&&m.apres!==undefined&&monPret(m)?m:null};
const monCur=()=>MONS.find(m=>m.planet===WORLD&&!m.s.friend)||null;
// « Rejouer la mission » : les monstres de la planète reviennent, l’un à la suite de l’autre (sans attendre le lendemain,
// et le repaire s’ouvre dès les trois cristaux). Les récompenses déjà gagnées sont gardées.
const monReplay=()=>!!(SAVE.mon.replay&&SAVE.mon.replay[WORLD]);
// À utiliser dans le ready() d’un monstre : le précédent est ami depuis hier… ou tout de suite en mode « rejouer ».
const monAfter=prev=>!!prev&&prev.s.friend&&(prev.s.date!==today()||monReplay());
function monResetPlanet(pl){
 for(const m of MONS)if(m.planet===pl){SAVE.mon[m.id]={};}
 SAVE.mon.replay=Object.assign({},SAVE.mon.replay,{[pl]:true});
}
const monFriends=pl=>MONS.filter(m=>m.s.friend&&(!pl||m.planet===pl));
const monCrys=m=>m.s.crys.filter(Boolean).length;
const monLairOpen=m=>monCrys(m)>=3&&(m.s.play>=MON_S2_PLAY||m.s.ret||monReplay());
// 0 : pas encore annoncé · 1 : épreuves · 1.5 : cristaux trouvés, le monstre fait la sieste · 2 : repaire ouvert · 3 : ami
function monSession(m){if(!m)return 0;if(m.s.friend)return 3;if(!m.s.film)return 0;if(monCrys(m)<3)return 1;return monLairOpen(m)?2:1.5}
const monWaitMin=m=>Math.max(1,Math.ceil((MON_S2_PLAY-m.s.play)/60));
function monGiveCrystal(m,i,pos,txt){
 if(m.s.crys[i])return;m.s.crys[i]=true;SAVE.stars+=10;save();updHUD();SFX.crystal();burst(pos.clone(),m.crysC||0x9ff3ff,50,8);bigText('Cristal !');
 const n=monCrys(m);toast(`${m.crysE||'💎'} Cristal ${n}/3`);
 setTimeout(()=>{if(n<3)say(txt);else if(monLairOpen(m))say(`Les trois cristaux ! Ils ouvrent la grotte de ${m.n}. Suis le rayon jusqu’à son repaire !`);
  else say(`Les trois cristaux ! Mais chut… ${m.n} fait la sieste dans son repaire. Il s’ouvrira dans ${monWaitMin(m)} minute${monWaitMin(m)>1?'s':''}, ou à ta prochaine visite. En attendant, explore et réponds aux questions de Bip !`)},500);
 setObjective();
}

/* ---------- Bruitages des monstres ---------- */
const MSFX={
 glou:()=>{tone(260,.2,'sine',.28,.55);tone(200,.22,'sine',.28,.55,.22);tone(150,.45,'sine',.3,.45,.46);noise(.3,.06,500,.1)},
 burp:()=>{sweep('sawtooth',[95,62,44],[.35,.75],.34,[320,520,180]);noise(.7,.18,260);tone(70,.6,'square',.06,.7,.1)},
 slurp:()=>{sweep('square',[260,900,500,1100],[.4,.7,1.1],.06,[600,2200,900,2400]);noise(1.1,.07,3200)},
 pop:()=>{tone(900+Math.random()*300,.08,'sine',.22,2.2);noise(.07,.16,4200)},
 sneeze:()=>{tone(520,.3,'triangle',.18,1.6);noise(.55,.36,2600,.3);tone(220,.35,'sawtooth',.12,.5,.32)},
 pfff:()=>{sweep('sawtooth',[150,230,110,270,90],[.3,.65,1,1.5],.2,[300,1000,380,1100,200]);noise(1.6,.12,700)},
 ice:()=>{noise(.28,.32,5200);tone(1900,.16,'triangle',.12,.6);tone(2500,.12,'triangle',.1,.5,.06)},
 bong:()=>{tone(170,.4,'sine',.32,.7);tone(340,.22,'triangle',.1,.7)},
 snore:()=>{sweep('sawtooth',[70,95,70],[.6,1.1],.06,[200,400,200])},
 grow:()=>{[392,494,587,784,988,1175].forEach((f,i)=>tone(f,.3,'sine',.13,1.2,i*.11))},
 crank:()=>{noise(.08,.22,1500);tone(260,.09,'square',.07,1.4)},
 drip:()=>{tone(1500,.14,'sine',.16,.4)},
 hic:()=>{tone(700,.1,'square',.08,1.8)},
 splash:()=>{noise(.4,.22,1800);tone(600,.2,'sine',.1,.5)}
};

/* ---------- Petit film (annonce, récompense) : une suite de plans avec la caméra ---------- */
const film={on:false,t:0,i:-1,shots:null,end:null,cam:new THREE.Vector3(),look:new THREE.Vector3(),snap:false,shake:0};
function playFilm(shots,end){
 film.on=true;film.t=0;film.i=-1;film.shots=shots;film.end=end;film.cam.copy(camera.position);
 const d=new THREE.Vector3();camera.getWorldDirection(d);film.look.copy(camera.position).addScaledVector(d,10);
 cut=true;if(state==='play')state='film';document.body.classList.add('cine');$('filmSkip').classList.remove('hide');$('bubble').classList.add('hide');
}
function endFilm(){
 if(!film.on)return;film.on=false;cut=false;if(state==='film')state='play';document.body.classList.remove('cine');$('filmSkip').classList.add('hide');
 camPos.copy(camera.position);camLook.copy(film.look);const e=film.end;film.end=null;film.shots=null;e&&e();
}
function updFilm(dt){
 let sh=film.shots[film.i];film.t+=dt;
 // Le film attend que Bip ait fini sa phrase avant de passer au plan suivant (6 s au plus) : aucune explication n'est coupée par la suivante.
 while(film.i<0||film.t>=sh.d&&!(voixParle()&&film.t<sh.d+6)){if(film.i>=0)film.t=Math.min(film.t-sh.d,dt);film.i++;if(film.i>=film.shots.length){endFilm();return}sh=film.shots[film.i];film.snap=!!sh.snap;sh.on&&sh.on()}
 const k=Math.min(1,film.t/sh.d);sh.upd&&sh.upd(k,dt);const[p,l]=sh.cam(k);
 if(film.snap){film.cam.copy(p);film.look.copy(l);film.snap=false}else{film.cam.lerp(p,Math.min(1,dt*2.6));film.look.lerp(l,Math.min(1,dt*3.5))}
 film.shake=Math.max(0,film.shake-dt*1.5);
 camera.position.copy(film.cam);if(film.shake>0){camera.position.x+=(Math.random()-.5)*film.shake;camera.position.y+=(Math.random()-.5)*film.shake}camera.lookAt(film.look);
 sun.position.set(film.look.x+60,film.look.y+90,film.look.z+40);sun.target.position.copy(film.look);skyGroup.position.set(camera.position.x,0,camera.position.z);window.__sky.position.copy(camera.position);
}
$('filmSkip').addEventListener('click',()=>{if(film.on){SFX.tap();endFilm()}});

/* ---------- Repaire : une grotte avec trois emplacements de cristaux et une porte ---------- */
function makeLair(x,z,face,col){
 const y=H(x,z);const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=face;scene.add(g);
 const iceM=new THREE.MeshLambertMaterial({color:col,emissive:0x2a5a78,flatShading:true});
 const mound=mesh(new THREE.SphereGeometry(7,14,10,0,Math.PI*2,0,Math.PI/2),iceM,0,-.4,0,g);mound.scale.set(1,.9,1);
 for(let i=0;i<9;i++){const a=i/9*Math.PI*2;const sp=mesh(new THREE.ConeGeometry(.8+(i%3)*.3,3+(i%4),6),iceM,Math.sin(a)*5.6,2+(i%3)*.6,Math.cos(a)*5.6,g);sp.rotation.set(Math.cos(a)*.5,0,-Math.sin(a)*.5)}
 const arch=mesh(new THREE.TorusGeometry(2.7,.55,8,20,Math.PI),iceM,0,.2,6.2,g);
 const hole=new THREE.Mesh(new THREE.CircleGeometry(2.6,24,0,Math.PI),new THREE.MeshBasicMaterial({color:0x10142a}));hole.position.set(0,.2,6.25);g.add(hole);
 const door=new THREE.Group();door.position.set(0,0,6.5);g.add(door);
 const slab=mesh(new THREE.BoxGeometry(5,3.2,.6),new THREE.MeshLambertMaterial({color:0xe6fbff,emissive:0x3a7a9a,transparent:true,opacity:.92}),0,1.6,0,door);
 const slots=[-1.4,0,1.4].map(sx=>{const s=new THREE.Mesh(new THREE.OctahedronGeometry(.36),new THREE.MeshLambertMaterial({color:0x6a7a8a,emissive:0x111111}));s.scale.y=1.4;s.position.set(sx,2.2,.4);door.add(s);return s});
 const glow=new THREE.Mesh(new THREE.SphereGeometry(1.6,14,10),glowM(col,.25));glow.position.set(0,1.6,.6);door.add(glow);
 const fwd=new THREE.Vector3(Math.sin(face),0,Math.cos(face));
 const L={g,door,slab,slots,glow,x,z,y,face,fwd,col:addCol(x,z,6.4),front:[x+fwd.x*9,z+fwd.z*9],open:false};
 L.setSlots=n=>L.slots.forEach((s,i)=>{s.material.color.setHex(i<n?0x9ff3ff:0x6a7a8a);s.material.emissive.setHex(i<n?0x3aa6d0:0x111111)});
 L.openDoor=instant=>{if(L.open&&!instant)return;L.open=true;if(instant){door.visible=false;return}SFX.open();MSFX.ice();burst(door.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0,1.6,0)),0x9ff3ff,60,7);
  const t0=performance.now();const an=()=>{const k=Math.min(1,(performance.now()-t0)/1400);slab.scale.y=1-k;slab.position.y=1.6*(1-k);if(k<1)requestAnimationFrame(an);else door.visible=false};an()};
 L.close=()=>{L.open=false;door.visible=true;slab.scale.y=1;slab.position.y=1.6};
 return L;
}

/* ---------- Combat en 3 phases (chaque phase a son truc ; une question recharge l’épée entre deux coups) ---------- */
const fight={on:false,m:null,ph:0,hits:0,mode:'',t:0};
const fightNeed=()=>2;
function fightBar(){const b=$('mbar');const on=fight.on&&fight.mode!=='win';b.classList.toggle('hide',!on);if(!on)return;const m=fight.m,need=fightNeed(),tot=3*need,done=fight.ph*need+fight.hits;
 $('mbN').textContent=`${m.e} ${m.n} · phase ${fight.ph+1}/3`;$('mbHp').textContent='💙'.repeat(tot-done)+'🤍'.repeat(done)}
function fightStart(m){
 if(fight.on)return;fight.on=true;fight.m=m;fight.ph=Math.min(2,m.s.ph||0);fight.hits=0;fight.mode='intro';fight.t=0;Music.boss(true);SFX.boss();
 m.fight.start();fightBar();setObjective();
}
function fightPhase(){const m=fight.m,P=m.fight.phases[fight.ph];fight.hits=0;fight.mode='act';fight.t=0;m.s.ph=fight.ph;save();P.begin();fightBar();say(P.intro,true);setObjective()}
function fightStun(txt){if(!fight.on||fight.mode!=='act')return;fight.mode='stun';fight.t=0;fight.m.fight.stun(true);say(txt);setObjective()}
// Juste milieu : une seule question par phase (après le premier coup), pas après chaque coup.
function fightHit(){
 if(!fight.on||fight.mode!=='stun')return false;const m=fight.m;fight.hits++;fight.mode='q';fight.t=0;m.fight.stun(false);
 SFX.crack();SFX.hit();const hp=m.fight.pos().clone().add(new THREE.Vector3(0,2.5,0));burst(hp,0x9ff3ff,40,7);burst(hp,0xffe14d,24,5);camShake=.4;
 floatText(pick(['Pouic !','Gloups !','Touché !','Splotch !']),hp.clone().add(new THREE.Vector3(0,2.5,0)),'#9ff3ff');fightBar();m.fight.ouch&&m.fight.ouch();
 const last=fight.hits>=fightNeed();
 if(last&&fight.ph>=2){fightWin();return true}
 if(last){setTimeout(()=>{if(!fight.on)return;fight.ph++;say(pick(m.nextT||['Bravo ! Attention, elle change de truc !','Super ! Phase suivante !']));setTimeout(()=>{if(fight.on)fightPhase()},1600)},900);return true}
 // un monstre peut poser sa propre question (au niveau normal de l’enfant) : m.fightAsk(onOk)
 setTimeout(()=>{if(!fight.on)return;const ok=()=>{if(!fight.on)return;
  fight.mode='act';fight.t=0;m.fight.phases[fight.ph].again();say(pick(m.againT||['Ton épée est rechargée ! Encore une fois !','Super ! Recommence le même truc !']))};
  if(m.fightAsk)m.fightAsk(ok);else flashQuestion('mon',ok)},800);
 return true;
}
function fightWin(){const m=fight.m;fight.mode='win';Music.boss(false);SFX.win();fightBar();m.s.ph=0;save();m.fight.win(()=>{fight.on=false;fight.m=null;fightBar();setObjective()})}
function fightUpd(dt,t){
 if(!fight.on)return;fight.t+=dt;const m=fight.m;
 if(fight.mode==='stun'&&fight.t>(AGE()<=6?8:6)){fight.mode='act';fight.t=0;m.fight.stun(false);m.fight.phases[fight.ph].again();say(m.wakeT||'Trop tard, elle s’est réveillée ! Recommence le même truc.')}
 if(fight.mode==='act')m.fight.phases[fight.ph].upd(dt,t);
 m.fight.upd(dt,t);
 // on ne traverse pas le monstre
 const p=m.fight.pos(),r=m.fight.rad();const dx=me.p.x-p.x,dz=me.p.z-p.z,d=Math.hypot(dx,dz);if(d<r&&d>.01&&!me.car){me.p.x=p.x+dx/d*r;me.p.z=p.z+dz/d*r}
}
function fightStrike(R){
 const m=fight.m,f=new THREE.Vector3(Math.sin(me.yaw),0,Math.cos(me.yaw));
 const P=m.fight.phases[fight.ph];if(fight.mode==='act'&&P.strike&&P.strike(R,f))return;
 const p=m.fight.pos();const d=Math.hypot(p.x-me.p.x,p.z-me.p.z);if(d>R+m.fight.rad()+.4||me.monHit)return;
 me.monHit=true;if(fight.mode==='stun')fightHit();else if(fight.mode==='act')floatText(P.nope||'Pas encore !',p.clone().add(new THREE.Vector3(0,4,0)),'#ffe14d');
}

/* ---------- Bestiaire, carte d’ami et teaser ---------- */
const fmtDay=k=>{if(!k)return'';const[y,mo,d]=k.split('-').map(Number);return`${d} ${['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'][mo-1]} ${y}`};
// les boutons que des monstres amis ajoutent au Bestiaire (par exemple la roue de Roulette) : {id, lab, cond, act}
const BEST_BTNS=[];
function showBestiaire(){
 const friends=MONS.filter(m=>m.s.friend);const nexts=[];for(const m of MONS)if(m.next&&!MONS.some(x=>x.id===m.next.id)&&m.s.friend)nexts.push(m.next);
 const cards=MONS.map(m=>m.s.friend?`<div class="bcard"><em>${m.e}</em><b>${m.n}</b><i>${m.where}</i><p>${m.fact}</p><small>🎁 ${m.reward}</small><small>Amie depuis le ${fmtDay(m.s.date)}</small></div>`
  :`<div class="bcard lock"><em class="shadowE">${m.e}</em><b>${m.s.film?m.n:'???'}</b><i>${m.where}</i><p>${m.s.film?'Pas encore ton ami… Finis ses épreuves et va dans son repaire !':'Il arrive bientôt…'}</p></div>`).join('')
  +nexts.map(n=>`<div class="bcard lock"><em class="shadowE">${n.e}</em><b>???</b><i>${n.where}</i><p>Demain… une ombre approche.</p></div>`).join('');
 const m=openModal(`<div class="card" style="width:min(880px,100%)"><div class="ctop"><span class="tag">Mon Bestiaire · ${friends.length} ami${friends.length>1?'s':''}</span><div style="display:flex;gap:8px"><button class="say" id="bSay">🔊</button><button class="x" id="bX">✕</button></div></div>
  <h2>Mes monstres amis</h2><div class="btns" style="margin:0 0 6px"><button class="btn" id="bAlb">🏷️ Mon album de stickers de la Lune</button>${BEST_BTNS.filter(b=>b.cond()).map(b=>`<button class="btn" id="${b.id}">${b.lab}</button>`).join('')}</div><p class="instr">Chaque monstre était juste grognon. Une fois ton ami, il t’apprend un vrai secret de l’espace.</p><div class="album best">${cards}</div></div>`,'best');
 const txt=friends.length?'Ton Bestiaire. '+friends.map(f=>f.n+' : '+f.fact).join(' '):'Ton Bestiaire est encore vide. Deviens l’ami d’un monstre pour remplir ta première carte !';
 parler(txt);m.querySelector('#bSay').onclick=()=>parler(txt);m.querySelector('#bX').onclick=()=>{SFX.tap();closeModal();if(state==='menu')showMenu()};
 m.querySelector('#bAlb').onclick=()=>{SFX.tap();ecShowAlbum(()=>showBestiaire())};
 for(const b of BEST_BTNS){const e=m.querySelector('#'+b.id);if(e)e.onclick=()=>{SFX.tap();closeModal();b.act()}}
}
function showFriendCard(m,then){
 const txt=`Nouvel ami : ${m.n} ! ${m.why} Le secret de ${m.n} : ${m.fact}${AGE()>=8?' '+m.factMore:''} Tu gagnes : ${m.reward}.`;
 const md=openModal(`<div class="card fact friend"><div class="ctop"><span class="tag">🐾 Bestiaire · nouvelle carte</span><button class="say" id="cSay">🔊</button></div>
  <div class="fcard"><div class="emo">${m.e}</div><h2>${m.n}</h2><div class="who2">${SAVE.name?esc(SAVE.name)+' et '+m.n+' sont amis':'Vous êtes amis'} depuis le ${fmtDay(m.s.date)}</div>
  <p>${m.why}</p><p><b>🔬 Le vrai secret :</b> ${m.fact}</p>${AGE()>=8?`<p class="more">${m.factMore}</p>`:''}<p class="rew">🎁 ${m.reward}</p></div>
  <div class="btns"><button class="btn main" id="cOk">Dans mon Bestiaire ! +10 ⭐</button></div></div>`,'fcard');
 parler(txt);md.querySelector('#cSay').onclick=()=>parler(txt);
 md.querySelector('#cOk').onclick=()=>{SFX.ok();SAVE.stars+=10;save();updHUD();closeModal();then&&then()};
}
function showTeaser(n,then){
 const md=openModal(`<div class="card teaser"><div class="ctop"><span class="tag">Bip a vu quelque chose…</span><button class="say" id="tSay">🔊</button></div>
  <div class="emo shadowE big">${n.e}</div><h2>Demain…</h2><p class="instr">${n.txt}</p>
  <div class="btns"><button class="btn main" id="tOk">J’ai hâte !</button></div></div>`,'teaser');
 const txt='Bip : regarde cette ombre… '+n.txt;parler(txt);MSFX.snore();md.querySelector('#tSay').onclick=()=>parler(txt);
 md.querySelector('#tOk').onclick=()=>{SFX.tap();closeModal();then&&then()};
}
// (pour les essais automatiques : un monstre peut être joué de bout en bout sans ses mini-jeux)
jeuTest({monGiveCrystal,monLairOpen,monCrys,fightStun,fightPhase,fightWin,updFilm,playFilm,monStart,monTarget,monAttend,monPret,addMonster});
$('mBes').addEventListener('click',()=>{audioInit();SFX.tap();$('menu').classList.add('hide');showBestiaire()});

/* ---------- Carnet de mission, rayon, mini-carte, boucle ---------- */
function monJournalHTML(){
 const m=monCur();if(!m||!m.s.film)return'';const se=monSession(m);
 const st=(ok,cur)=>`${ok?' done':''}${cur?' cur':''}`;const tr=m.trials();const c1=tr.findIndex(x=>!x.d);
 return`<h2 style="font-size:22px;margin-top:6px">${m.e} Monstre du jour : ${m.n}</h2><p class="instr" style="margin:0 0 4px">${m.story}</p>
 <div class="steps"><div class="step${st(monCrys(m)>=3,false)}" style="background:#ece6ff"><em>①</em><span><b style="color:var(--indigo)">Session 1 · trois épreuves, trois cristaux</b></span><b>${monCrys(m)}/3</b></div>
 ${tr.map((x,i)=>`<div class="step${st(x.d,i===c1&&se===1)}"><em>${x.d?'✅':x.e}</em><span>${x.t}</span><b>${x.d?'✓':x.p||''}</b></div>`).join('')}
 <div class="step${st(false,false)}" style="background:#ece6ff"><em>②</em><span><b style="color:var(--indigo)">Session 2 · le repaire</b></span><b>${se>=2?'Ouvert !':se===1.5?`Dans ${monWaitMin(m)} min ou à ta prochaine visite`:'🔒 3 cristaux'}</b></div>
 <div class="step${st(false,se===2)}"><em>${m.e}</em><span>${m.fightT}</span><b>${fight.on?`Phase ${fight.ph+1}/3`:''}</b></div></div>`;
}
function monJournalSay(){
 const m=monCur();if(!m||!m.s.film)return'';const se=monSession(m);const tr=m.trials();const c=tr.find(x=>!x.d);
 if(se===1)return`Monstre du jour : ${m.n}. Session 1 : ${monCrys(m)} ${monCrys(m)>1?'cristaux':'cristal'} sur 3. Maintenant : ${c?c.t:''}.`;
 if(se===1.5)return`Tu as les trois cristaux ! ${m.n} fait la sieste. Son repaire s’ouvre dans ${monWaitMin(m)} minutes, ou à ta prochaine visite.`;
 if(se===2)return`Session 2 : le repaire de ${m.n} est ouvert. ${m.fightT}.`;
 return'';
}
function monTarget(){
 const m=monCur();if(!m||!m.s.film||film.on)return null;
 if(fight.on){const p=m.fight.pos();return[p.x,p.z,m.fight.hint()]}
 const se=monSession(m);
 if(se===1)return m.target();
 if(se===2)return(m.target2&&m.target2())||[m.lair.front[0],m.lair.front[1],`Le repaire de ${m.n} est ouvert : entre dans sa grotte !`];
 return null;
}
function monBusy(){return film.on||fight.on||MONS.some(m=>m.busy&&m.busy())}
function monStrike(R,cone){
 if(fight.on){fightStrike(R);return}
 for(const m of MONS)if(m.strike&&m.strike(R))return;
}
function monForce(p){
 if(Q.cos.back==='arrosoir'){for(let k=0;k<3;k++)burst(p.clone().add(new THREE.Vector3(0,1+k*.4,0)),0x6fd3ff,16,5+k);MSFX.splash();floatText('Splash !',p.clone().add(new THREE.Vector3(0,2.6,0)),'#9ff3ff')}
 if(fight.on&&fight.mode==='act'){const P=fight.m.fight.phases[fight.ph];P.force&&P.force(p)}
 for(const m of MONS){if(m.force&&m.planet===WORLD)m.force(p);m.forceAny&&m.forceAny(p)}
}
function monMap(c,tx,tz){for(const m of MONS)if(m.planet===WORLD&&m.map)m.map(c,tx,tz)}
let monFilmWait=0,monSaveT=0;
function updMonsters(dt,t){
 if(me.atk<=0)me.monHit=false;
 const m=monCur();
 if(m&&state==='play'){
  // l’annonce se joue dès que le chevalier est libre (sur Mars : une fois la base allumée)
  // (et que Bip a fini sa phrase : le film ne lui coupe pas la parole)
  if(!m.s.film){const free=!cut&&!cine.on&&!boss.on&&!race.on&&!tour.on&&!me.car&&$('modal').classList.contains('hide')&&$('quiz').classList.contains('hide')&&!voixParle()&&m.ready();
   monFilmWait=free?monFilmWait+dt:0;if(monFilmWait>1.4){monFilmWait=0;m.intro()}}
  else if(!m.s.friend){
   if(monCrys(m)<3||!monLairOpen(m)){m.s.play+=dt}
   if(monSession(m)===2&&!m.s.lair&&!cut){m.s.lair=true;save();bigText('Repaire ouvert !');SFX.unlock();say(`Le repaire de ${m.n} est ouvert ! Va dans sa grotte : c’est la session 2, le grand combat. Suis le rayon !`);setObjective()}
  }
 }
 if(state==='play'){monSaveT+=dt;if(monSaveT>5){monSaveT=0;SAVE.mon.lastPlay=Date.now();save()}}
 for(const x of MONS){if(x.planet===WORLD)x.upd(dt,t);x.always&&x.always(dt,t)}
 lieuAnnonce(dt);
 fightUpd(dt,t);
}
function monStart(){
 const now=Date.now(),gap=now-(SAVE.mon.lastPlay||0);
 // tous les monstres de la planète sont de nouveau amis : fin du mode « rejouer »
 if(monReplay()&&MONS.filter(m=>m.planet===WORLD).every(m=>m.s.friend)){SAVE.mon.replay[WORLD]=false;save()}
 for(const m of MONS){if(m.s.film&&!m.s.friend&&SAVE.mon.lastPlay&&gap>=MON_S2_GAP&&!m.s.ret)m.s.ret=true}
 SAVE.mon.lastPlay=now;save();
 for(const m of MONS)if(m.planet===WORLD)m.start();
}
