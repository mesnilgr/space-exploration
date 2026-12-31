/* ================= LIEUX, ENTITÉS, JEU ================= */
const SAVE_DEF={name:'',age:0,color:0,stars:0,crys:[false,false,false],camp:false,door:false,race:false,boss:false,facts:[],starsTaken:[],
 sp:{lv:-1,ok:{},err:{}},m:{idx:-1,streak:{},ok:{},err:{}},p:{lv:-1,wins:0},music:true,hurt:null,intro:false};
let SAVE=Object.assign(JSON.parse(JSON.stringify(SAVE_DEF)),store.get('save',{}));
// 30 déc. 2026 : jusqu'ici, le bouton « Musique » du menu de pause la coupait pour toujours, et un enfant pouvait le toucher sans le vouloir.
// On la remet donc une fois. Désormais, seuls les parents la coupent durablement (espace parents).
if(SAVE.musV!==1){SAVE.music=true;SAVE.musV=1}
/* Les statistiques de mots et de calculs sont précieuses : elles ont leur propre copie ('etoiles.stats'),
   jamais effacée par le jeu. Si la sauvegarde en a moins que la copie, on reprend la copie. */
const STAT_KEYS=['sp','m','r','p','mes','fra'];// mots, calculs, lecture, programmation, mesures, français : jamais effacés
const statWeight=o=>{let n=0;for(const k of['sp','m','r'])for(const f of['ok','err'])for(const v of Object.values((o&&o[k]&&o[k][f])||{}))n+=+v||0;return n};
{const bk=store.get('stats',null);if(bk&&statWeight(bk)>statWeight(SAVE))for(const k of STAT_KEYS)if(bk[k])SAVE[k]=bk[k]}
// Progression propre à chaque monde : Mars garde ses champs à la racine (sauvegardes existantes), la Lune a les siens.
if(!SAVE.lune||typeof SAVE.lune!=='object')SAVE.lune={};
SAVE.lune=Object.assign({crys:[false,false,false],camp:false,radio:0,plat:false,boss:false,facts:[],intro:false},SAVE.lune);
if(!SAVE.terre||typeof SAVE.terre!=='object')SAVE.terre={};
SAVE.terre=Object.assign({crys:[false,false,false],camp:false,beach:[],garden:[],boss:false,facts:[],intro:false,turtles:[],trees:[]},SAVE.terre);
// Les anneaux de Saturne (jour 14) : pas de camp ni de cristaux de mission, ce sont les monstres des anneaux qui font l’aventure.
if(!SAVE.saturne||typeof SAVE.saturne!=='object')SAVE.saturne={};
SAVE.saturne=Object.assign({crys:[true,true,true],camp:true,boss:false,facts:[],intro:false},SAVE.saturne);
// Les lieux sur gabarit (src/l00_lieux.js) : comme Saturne, ni camp ni cristaux de mission. Chaque lieu visité garde sa fiche dans SAVE.lieux.
if(!SAVE.lieux||typeof SAVE.lieux!=='object'||Array.isArray(SAVE.lieux))SAVE.lieux={};
if(ICI)SAVE.lieux[WORLD]=Object.assign({crys:[true,true,true],camp:true,boss:false,facts:[],intro:false},SAVE.lieux[WORLD]&&typeof SAVE.lieux[WORLD]==='object'?SAVE.lieux[WORLD]:{});
const WS=ICI?SAVE.lieux[WORLD]:WV(SAVE,SAVE.lune,SAVE.terre,SAVE.saturne);
const WFACTS=ICI?ICI.faits:WV(FACTS,FACTS_LUNE,FACTS_TERRE,FACTS_SAT);// (lieu sur gabarit : la liste se remplit à l'arrivée du paquet)
// un lieu sur gabarit s'ouvre à sa date, une fois Mars libérée : la Comète peut alors voyager
const lieuOuvert=id=>!!LIEUX_DEF[id]&&!!SAVE.boss&&today()>=LIEUX_DEF[id].ouvre;
// le paquet d'un lieu apporte ses textes : lieuRaconte({faits:[{t,e,s,m}…], histoire:'…', bienvenue:['…','…']})
function lieuRaconte(o){if(!ICI)return;ICI.faits.length=0;ICI.faits.push(...(o.faits||[]).slice(0,ICI.nf));ICI.histoire=o.histoire||'';ICI.bienvenue=o.bienvenue||['','']}
let SAVE_GEL=false;// pendant une restauration (g2e_fichier.js), le jeu n'écrit plus par-dessus
function save(){if(SAVE_GEL)return;store.set('save',SAVE);
 // copie des statistiques, seulement si elle n'en perd aucune
 try{const bk=store.get('stats',null);if(!bk||statWeight(SAVE)>=statWeight(bk)){const o={t:Date.now()};for(const k of STAT_KEYS)o[k]=SAVE[k];store.set('stats',o)}}catch(e){}
 publishShared()}
const AGE=()=>SAVE.age||6;
const hurtOn=()=>SAVE.hurt==null?AGE()>=7:SAVE.hurt;

/* ---------- Camp des Ronchonbots ---------- */
const campG=new THREE.Group();scene.add(campG);
const CY=H(...P.camp);campG.position.set(P.camp[0],CY,P.camp[1]);
const cage={};
if(IS_SAT)campG.visible=false;// pas de camp sur les anneaux
{
 for(let i=0;i<22;i++){const a=i/22*Math.PI*2;if(Math.abs(angDiff(a,Math.PI*1.25))<.35)continue;const x=Math.sin(a)*20,z=Math.cos(a)*20;
  mesh(new THREE.BoxGeometry(.4,2.2,.4),lam(0x5b4a8f),x,1.1,z,campG);const bar=mesh(new THREE.BoxGeometry(5.6,.25,.2),lam(0x9a8fbf),x,1.7,z,campG);bar.rotation.y=a+Math.PI/2}
 for(const[x,z,r]of[[-10,6,3.2],[9,-9,3.8],[11,8,2.8]]){const d=mesh(new THREE.SphereGeometry(r,16,10,0,Math.PI*2,0,Math.PI/2),lam(0x8f86b3),x,0,z,campG);
  mesh(new THREE.CylinderGeometry(.06,.06,2),lam(0x3b2f7a),x,r+.8,z,campG);mesh(new THREE.SphereGeometry(.18,8,6),glowM(0xff6f61),x,r+1.9,z,campG);addCol(P.camp[0]+x,P.camp[1]+z,r)}
 for(const[x,z]of[[-4,-11],[-6,-12],[5,12],[-13,-3]]){mesh(new THREE.BoxGeometry(1.4,1.4,1.4),lam(0xb58a4a),x,.7,z,campG).rotation.y=x;addCol(P.camp[0]+x,P.camp[1]+z,1.1)}
 const cg=new THREE.Group();campG.add(cg);cage.g=cg;cage.bars=new THREE.Group();cg.add(cage.bars);
 mesh(new THREE.CylinderGeometry(1.8,1.8,.4,16),lam(0x3b2f7a),0,.2,0,cg);
 for(let i=0;i<10;i++){const a=i/10*Math.PI*2;mesh(new THREE.CylinderGeometry(.08,.08,3.2),lam(0xbfc6d6),Math.sin(a)*1.6,1.8,Math.cos(a)*1.6,cage.bars)}
 mesh(new THREE.CylinderGeometry(1.8,1.8,.3,16),lam(0x3b2f7a),0,3.5,0,cage.bars);
 const lock=mesh(new THREE.BoxGeometry(.7,.6,.25),lam(0xffc23d),0,1.6,1.75,cage.bars);cage.lock=lock;
 cage.col=addCol(P.camp[0],P.camp[1],2.1);
}
/* ---------- Falaise et porte ---------- */
const doorG=new THREE.Group();scene.add(doorG);const DY=H(...P.door);doorG.position.set(P.door[0],DY,P.door[1]);doorG.rotation.y=Math.PI/2;
const door={};
{
 const Y=new THREE.Vector3(0,1,0);const colL=(x,z,r)=>{const w=new THREE.Vector3(x,0,z).applyAxisAngle(Y,Math.PI/2);return addCol(P.door[0]+w.x,P.door[1]+w.z,r)};
 const rockM=lam(0x9a3d1e,{flatShading:true}),wallM=lam(0x8e3a1c,{flatShading:true});
 // la falaise : des rochers de part et d'autre, assez loin pour laisser la niche libre
 for(const side of[-1,1])for(let k=0;k<5;k++){const s=(k===0?3:4)+rnd()*(k===0?1:3);const x=side*(6.6+k*3.6),z=-2.6-rnd()*1.6;
  const r=mesh(new THREE.DodecahedronGeometry(s,0),rockM,x,s*.7,z,doorG);r.rotation.set(rnd(),rnd(),rnd());colL(x,z,s*.75)}
 // la niche derrière la porte : deux montants, un linteau, un fond ; le cristal rose attend dedans
 for(const side of[-1,1]){mesh(new THREE.BoxGeometry(3.2,8,4.6),wallM,side*4.2,4,-2.7,doorG);colL(side*4.2,-1.4,1.7);colL(side*4.2,-3.6,1.7)}
 mesh(new THREE.BoxGeometry(5.4,2.6,4.6),wallM,0,6.7,-2.7,doorG);
 mesh(new THREE.BoxGeometry(6,8,1.6),wallM,0,4,-5.4,doorG);for(const x of[-1.8,0,1.8])colL(x,-5.2,1);
 const niche=new THREE.Mesh(new THREE.PlaneGeometry(4.6,.12),glowM(0xff6f9f));niche.rotation.x=-Math.PI/2;niche.position.set(0,.08,-3);doorG.add(niche);
 const d=new THREE.Group();d.position.set(0,0,-.9);doorG.add(d);door.g=d;
 const disc=mesh(new THREE.CylinderGeometry(2.4,2.4,.5,24),lam(0xbfc6d6),0,2.6,0,d);disc.rotation.x=Math.PI/2;
 for(let i=0;i<4;i++){const s=mesh(new THREE.BoxGeometry(4.2,.35,.1),lam(i%2?0x3b2f7a:0xffc23d),0,1.4+i*.8,.3,d)}
 const con=new THREE.Group();con.position.set(4.2,0,.8);doorG.add(con);
 mesh(new THREE.BoxGeometry(1,1.3,.8),lam(0x5b4a8f),0,.65,0,con);
 const scr=new THREE.Mesh(new THREE.PlaneGeometry(.8,.5),new THREE.MeshBasicMaterial({color:0x38d9f5}));scr.position.set(0,1.25,.25);scr.rotation.x=-.6;con.add(scr);door.scr=scr;
 const wp=new THREE.Vector3(0,0,-.9).applyAxisAngle(new THREE.Vector3(0,1,0),Math.PI/2);door.col=addCol(P.door[0]+wp.x,P.door[1]+wp.z,2.4);
 const cp=new THREE.Vector3(4.2,0,1.6).applyAxisAngle(new THREE.Vector3(0,1,0),Math.PI/2);door.console=[P.door[0]+cp.x,P.door[1]+cp.z];
 const kp=new THREE.Vector3(0,0,-3).applyAxisAngle(new THREE.Vector3(0,1,0),Math.PI/2);door.crys=[P.door[0]+kp.x,P.door[1]+kp.z];
}
/* ---------- Cristaux ---------- */
const CRYS_C=[0x38d9f5,0xff6f9f,0xffc23d];
const crystals=[0,1,2].map(i=>{const g=new THREE.Group();const m=new THREE.Mesh(new THREE.OctahedronGeometry(.7,0),new THREE.MeshLambertMaterial({color:CRYS_C[i],emissive:CRYS_C[i],emissiveIntensity:.6,flatShading:true}));m.scale.y=1.5;g.add(m);
 const h=new THREE.Mesh(new THREE.SphereGeometry(1.2,16,12),glowM(CRYS_C[i],.25));g.add(h);scene.add(g);return{g,m}});
function placeCrystals(){
 crystals[0].g.position.set(P.camp[0],CY+1.6,P.camp[1]);
 if(IS_MOON){moonCrystalPos(crystals)}
 else if(IS_EARTH){earthCrystalPos(crystals)}
 else{crystals[1].g.position.set(door.crys[0],DY+1.6,door.crys[1]);
  const e=RACE_SAMPLES[RACE_SAMPLES.length-1];crystals[2].g.position.set(e.x,e.y+1.8,e.z)}
 crystals.forEach((c,i)=>c.g.visible=!WS.crys[i]);
}
// socle de fin de course
{const e=RACE_SAMPLES[RACE_SAMPLES.length-1];mesh(new THREE.CylinderGeometry(1.4,1.8,.8,12),lam(0x5b4a8f),e.x,e.y+.2,e.z,scene)}
/* ---------- Course du canyon ---------- */
const rings=[];const RING_N=11;
{
 const geo=new THREE.TorusGeometry(3.4,.32,10,32);
 for(let i=0;i<RING_N;i++){const k=Math.round(12+i*(RACE_SAMPLES.length-20)/(RING_N-1));const p=RACE_SAMPLES[k],n=RACE_SAMPLES[Math.min(k+2,RACE_SAMPLES.length-1)];
  const m=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({color:0xffc23d,emissive:0xb87a00}));m.position.set(p.x,p.y+3.2,p.z);m.lookAt(n.x,p.y+3.2,n.z);scene.add(m);rings.push({m,done:false,q:false})}
 // arche de départ
 const s=RACE_SAMPLES[2],n=RACE_SAMPLES[5];const a=new THREE.Group();a.position.set(s.x,s.y,s.z);a.lookAt(n.x,s.y,n.z);scene.add(a);
 for(const x of[-6,6]){mesh(new THREE.BoxGeometry(.8,7,.8),lam(0x3b2f7a),x,3.5,0,a)}
 const top=mesh(new THREE.BoxGeometry(13,1.4,.6),lam(0xf08a3c),0,7.2,0,a);
 const c=document.createElement('canvas');c.width=512;c.height=64;const x=c.getContext('2d');x.fillStyle='#fff';x.font='700 44px Fredoka,sans-serif';x.textAlign='center';x.fillText('COURSE DU CANYON',256,48);
 const lab=new THREE.Mesh(new THREE.PlaneGeometry(12,1.4),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),transparent:true}));lab.position.set(0,7.2,.32);a.add(lab);
 const lab2=lab.clone();lab2.rotation.y=Math.PI;lab2.position.z=-.32;a.add(lab2);
}
/* ---------- Balises (faits sur Mars) ---------- */
const BEACON_POS=ICI?(ICI.balises||[[-22,-24],[30,-26],[-50,30],[70,40],[-120,-60],[140,-60],[10,140],[-150,70]]).slice(0,ICI.nf):IS_SAT?[[-22,-24],[30,-26],[-50,30],[70,40],[-120,-60],[140,-60],[10,140],[-150,70]]:IS_EARTH?[[-22,-26],[34,-14],[-40,40],[70,58],[-110,-20],[96,-90],[10,128],[-120,96]]:IS_MOON?[[-26,-22],[30,-30],[-40,70],[110,70],[-120,-80],[120,-120],[10,135],[-140,40]]:[[-24,-30],[40,-22],[-60,40],[60,60],[-120,-90],[130,-90],[-30,130],[118,215]];
const beacons=BEACON_POS.map(([x,z],i)=>{const g=new THREE.Group();g.position.set(x,H(x,z),z);scene.add(g);
 mesh(new THREE.CylinderGeometry(.18,.25,2.6),lam(0x3b2f7a),0,1.3,0,g);const top=new THREE.Mesh(new THREE.SphereGeometry(.45,14,10),glowM(0x38d9f5));top.position.y=2.9;g.add(top);
 const h=new THREE.Mesh(new THREE.SphereGeometry(.85,14,10),glowM(0x38d9f5,.25));h.position.y=2.9;g.add(h);addCol(x,z,.5);return{g,top,h,i}});
/* ---------- Étoiles à ramasser ---------- */
const starGeo=(()=>{const s=new THREE.Shape();for(let i=0;i<10;i++){const r=i%2?.22:.5,a=i*Math.PI/5+Math.PI/2;const x=Math.cos(a)*r,y=Math.sin(a)*r;i?s.lineTo(x,y):s.moveTo(x,y)}return new THREE.ExtrudeGeometry(s,{depth:.14,bevelEnabled:false})})();
const starMat=new THREE.MeshLambertMaterial({color:0xffd23d,emissive:0xb88a00});
const pickups=[];
{let n=0;seed=99;while(pickups.length<60&&n<2000){n++;const x=(rnd()-.5)*360,z=(rnd()-.5)*360;if(Math.hypot(x,z)>185)continue;let bad=false;for(const c of COL)if(Math.hypot(x-c.x,z-c.z)<c.r+1.5)bad=true;if(bad)continue;
 const m=new THREE.Mesh(starGeo,starMat);m.position.set(x,H(x,z)+1.2,z);scene.add(m);pickups.push({m,id:pickups.length})}
 // un ruban d'étoiles le long de la course
 for(let k=8;k<RACE_SAMPLES.length-6;k+=5){const p=RACE_SAMPLES[k];const m=new THREE.Mesh(starGeo,starMat);m.position.set(p.x,p.y+1.6,p.z);scene.add(m);pickups.push({m,id:pickups.length,race:1})}}
/* ---------- Colonne de lumière d'objectif ---------- */
const beam=new THREE.Mesh(new THREE.CylinderGeometry(1.4,1.4,90,20,1,true),new THREE.MeshBasicMaterial({color:0x9ff3ff,transparent:true,opacity:.28,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,fog:false}));scene.add(beam);
const arrow=new THREE.Mesh(new THREE.ConeGeometry(.35,.9,12),new THREE.MeshBasicMaterial({color:0x9ff3ff,transparent:true,opacity:.85}));arrow.renderOrder=9;scene.add(arrow);

/* ---------- Héros, Bip, glisseur ---------- */
const hero=makeHero();scene.add(hero.g);
const H0=new THREE.Vector3(P.ship[0]+13,0,P.ship[1]-10);const YAW0=Math.atan2(P.camp[0]-H0.x,P.camp[1]-H0.z);
const me={p:H0.clone(),v:new THREE.Vector3(),yaw:0,ground:true,atk:0,atkDur:1,mv:'',chain:0,lastEnd:-9,queued:false,hitSet:new Set(),bossHit:false,diveT:0,force:0,hearts:3,inv:0,walk:0,car:false,land:0};
me.p.y=H(me.p.x,me.p.z);
const bip=makeBip();scene.add(bip);
const sp=makeSpeeder();scene.add(sp.g);if(!IS_MARS)sp.g.visible=false;// pas de glisseur sur la Lune : le buggy lunaire de Cratator (m09) l’habille et le montre
const car={p:new THREE.Vector3(P.speeder[0],0,P.speeder[1]),yaw:0,spd:0,turbo:0,turboCd:0,tilt:0};car.p.y=H(car.p.x,car.p.z);
car.col=addCol(car.p.x,car.p.z,1.7,'car');// on ne traverse plus le glisseur ; désactivé quand on le pilote
function setSaberColor(i){hero.glowMat.color.setHex(SABER_COLORS[i].c)}

/* ---------- Robots ---------- */
const robots=[];
function spawnRobot(x,z,home,camp){
 const r=makeRobot();scene.add(r.g);const o={...r,p:new THREE.Vector3(x,H(x,z),z),yaw:rnd()*6,state:'patrol',home:home||[x,z],camp,t:rnd()*5,wp:null,cd:0,hop:0,alive:true,dieT:0,spot:0};
 o.g.position.copy(o.p);robots.push(o);return o;
}
const ROBO_SPOTS=ICI&&ICI.robots?ICI.robots:IS_SAT?[[60,-10],[-60,10],[-90,60],[-130,-100],[20,150]]:IS_EARTH?[[20,-50],[-30,40],[60,40],[-60,10],[30,80]]:IS_MOON?[[20,-60],[-30,90],[110,10],[-110,-10],[30,110]]:[[-40,-70],[50,30],[-80,60],[110,-20],[-20,80]];
function resetRobots(){
 for(const r of robots)scene.remove(r.g);robots.length=0;
 if(!WS.camp){const n=[3,3,4,5,5,5,5][clamp(AGE()-5,0,6)];for(let i=0;i<n;i++){const a=i/n*Math.PI*2;spawnRobot(P.camp[0]+Math.sin(a)*9,P.camp[1]+Math.cos(a)*9,P.camp,true)}}
 for(const[x,z]of ROBO_SPOTS)spawnRobot(x,z);
}
const roboSpeed=()=>[2.6,3,3.6,4,4.4,4.6,4.8][clamp(AGE()-5,0,6)];
function hitRobot(r,kind){
 if(!r.alive||r.state==='poof')return;r.state='poof';r.dieT=0;SFX.hit();
 floatText(kind==='force'?'Whoosh !':kind==='boom'?'Zing !':kind==='star'?'Étoile !':['Pouf !','Zap !','Bing !'][Math.floor(Math.random()*3)],r.p.clone().add(new THREE.Vector3(0,2.4,0)),'#ffe14d');
 SAVE.stars+=1;updHUD();
}
function updRobots(dt){
 const camp=robots.filter(r=>r.camp&&r.alive);
 for(const r of robots){
  if(!r.alive){r.dieT+=dt;if(!r.camp&&r.dieT>25&&r.p.distanceTo(me.p)>40){r.alive=true;r.state='patrol';r.g.visible=true;r.g.scale.setScalar(1);r.p.set(r.home[0],H(...r.home),r.home[1])}continue}
  r.t+=dt;r.cd-=dt;
  if(r.state==='poof'){r.dieT+=dt;r.yaw+=dt*18;r.g.position.y=r.p.y+Math.sin(Math.min(r.dieT/.5,1)*Math.PI)*1.5;r.g.rotation.y=r.yaw;r.g.scale.setScalar(1-Math.max(0,r.dieT-.3)*2);
   if(r.dieT>.5){r.alive=false;r.g.visible=false;r.dieT=0;burst(r.p.clone().add(new THREE.Vector3(0,1,0)),0xffe14d,30);burst(r.p.clone().add(new THREE.Vector3(0,1,0)),0x9ff3ff,14,4);SFX.poof();
    if(r.camp&&!robots.some(o=>o.camp&&o.alive))campCleared();else if(!boss.on)robotPoofAsk()}continue}
  const tgt=me.car?car.p:me.p;const dh=Math.hypot(tgt.x-r.p.x,tgt.z-r.p.z);const dHome=Math.hypot(r.p.x-r.home[0],r.p.z-r.home[1]);
  const busy=state!=='play'||cut;
  if(!busy&&r.state!=='chase'&&dh<13&&!me.car){r.state='chase';r.spot=.8;SFX.spot();floatText('!',r.p.clone().add(new THREE.Vector3(0,2.3,0)),'#ff6f61')}
  if(r.state==='chase'&&(dh>20||dHome>(r.camp?26:34)||busy||me.car))r.state='back';
  if(r.state==='back'&&dHome<3)r.state='patrol';
  let goal=null,spd=1.4;
  if(r.state==='patrol'){if(!r.wp||Math.hypot(r.p.x-r.wp[0],r.p.z-r.wp[1])<1){const a=rnd()*Math.PI*2,d=rnd()*(r.camp?11:9);r.wp=[r.home[0]+Math.sin(a)*d,r.home[1]+Math.cos(a)*d]}goal=r.wp}
  else if(r.state==='chase'){goal=[tgt.x,tgt.z];spd=roboSpeed();if(dh<1.5&&r.cd<=0){r.cd=1.4;bumpHero(r)}if(dh<1.2)spd=0}
  else goal=r.home,spd=2.4;
  if(r.spot>0){r.spot-=dt;spd=0}
  if(goal){const dx=goal[0]-r.p.x,dz=goal[1]-r.p.z,d=Math.hypot(dx,dz);if(d>.2){const ty=Math.atan2(dx,dz);r.yaw+=angDiff(r.yaw,ty)*Math.min(1,dt*6);r.p.x+=Math.sin(r.yaw)*spd*dt;r.p.z+=Math.cos(r.yaw)*spd*dt}}
  pushOut(r.p,.6);r.p.y=H(r.p.x,r.p.z);
  const hop=IS_MOON?Math.abs(Math.sin(r.t*(spd>2?4.2:2.6)))*(spd>.1?1.6:.5):Math.abs(Math.sin(r.t*(spd>2?11:7)))*(spd>.1?.25:.04);
  if(r.spring){const k=1-hop/1.6*.45;r.spring.scale.set(1,1.3-k*.6,1)}
  r.g.position.set(r.p.x,r.p.y+hop,r.p.z);r.g.rotation.y=r.yaw;r.b.rotation.z=Math.sin(r.t*7)*.08;
  r.fL.position.z=.04+Math.sin(r.t*9)*.15*(spd>.1?1:0);r.fR.position.z=.04-Math.sin(r.t*9)*.15*(spd>.1?1:0);
  r.eyeM.color.setHex(r.state==='chase'?0xffb35c:0xfff2b0);r.brow.rotation.z=r.state==='chase'?.45:.2;
 }
 // les robots ne se marchent pas dessus
 for(let i=0;i<robots.length;i++)for(let j=i+1;j<robots.length;j++){const a=robots[i],b=robots[j];if(!a.alive||!b.alive)continue;const dx=b.p.x-a.p.x,dz=b.p.z-a.p.z,d=Math.hypot(dx,dz);if(d<1.3&&d>.01){const k=(1.3-d)/2/d;a.p.x-=dx*k;a.p.z-=dz*k;b.p.x+=dx*k;b.p.z+=dz*k}}
}
function bumpHero(r){
 if(me.inv>0)return;const dx=me.p.x-r.p.x,dz=me.p.z-r.p.z,d=Math.hypot(dx,dz)||1;
 me.v.x=dx/d*9;me.v.z=dz/d*9;me.v.y=5;me.ground=false;me.inv=1.2;SFX.boing();floatText('Boing !',me.p.clone().add(new THREE.Vector3(0,2.2,0)),'#fff');
 if(hurtOn()){me.hearts--;updHUD();if(me.hearts<=0){me.hearts=0;setTimeout(()=>{if(state==='play')rescue()},500)}}
}
function rescue(){
 fadeTo(()=>{if(me.car)mount(false);if(race.on){race.on=false;race.slow=0;const qz=$('quiz');qz.classList.add('hide');qz.innerHTML=''}me.atk=0;me.mv='';hero.hips.rotation.x=0;me.p.copy(H0);me.p.y=H(me.p.x,me.p.z);me.v.set(0,0,0);me.hearts=maxHearts();updHUD();me.yaw=YAW0;camYaw=YAW0+Math.PI;
  for(const r of robots)if(r.state==='chase')r.state='back';},()=>say('Bip ! Je t’ai ramené au vaisseau. On réessaie ensemble !'));
}
const maxHearts=()=>AGE()<=6?5:3;

/* ---------- Boss ---------- */
const boss={on:false,hp:3,phase:'off',t:0,dz:0,p:new THREE.Vector3(),yaw:0,qBusy:false,sum:0};
let bossM=null;
function startBoss(){
 if(boss.on||WS.boss)return;boss.on=true;boss.hp=3;boss.phase='arrive';boss.t=0;
 if(!bossM){bossM=makeBoss();scene.add(bossM.g)}
 boss.p.set(P.boss[0],H(...P.boss)+30,P.boss[1]);bossM.g.visible=true;bossM.dizzy.visible=false;bossM.shield.visible=true;
 $('bossbar').classList.remove('hide');updBossBar();cut=true;SFX.boss();Music.boss(true);
 say(WV('Oh non ! Voici le Capitaine Grisaille, le chef des Ronchonbots !','Le voilà ! Le Capitaine Grisaille sort de sa base, dans un scaphandre bien trop grand !','Le Capitaine Grisaille atterrit dans la prairie… avec un chapeau de paille et une bouée canard !'));
 setTimeout(()=>{say(WV('« Ho ho ho ! Ces cristaux sont à moi ! »','« Encore toi ?! Ici, il n’y a même pas de vent pour me décoiffer… Tu ne m’attraperas jamais ! »','« Je voulais juste des vacances à la plage ! Mais ces cristaux feront de jolis glaçons pour ma limonade ! »'),true);},4200);
 setTimeout(()=>{cut=false;say(AGE()<=6?'Touche son bouclier avec ton épée, puis réponds à la question pour le casser !':'Frappe son bouclier avec ton épée : une bonne réponse le fera éclater !');setObjective()},8600);
}
function updBossBar(){$('bossHp').textContent='💜'.repeat(boss.hp)+'🤍'.repeat(3-boss.hp)}
function updBoss(dt){
 if(!boss.on)return;boss.t+=dt;const b=bossM;
 if(boss.phase==='arrive'){boss.p.y=lerp(boss.p.y,H(boss.p.x,boss.p.z),dt*1.6);if(boss.t>3)boss.phase='shield'}
 else if(boss.phase==='shield'||boss.phase==='dizzy'){
  const gy=H(boss.p.x,boss.p.z);
  if(boss.phase==='shield'){const a=boss.t*.35;const tx=P.boss[0]+Math.sin(a)*7,tz=P.boss[1]+Math.cos(a*1.3)*6;boss.p.x=lerp(boss.p.x,tx,dt);boss.p.z=lerp(boss.p.z,tz,dt);
   boss.sum-=dt;if(boss.sum<=0&&!cut){boss.sum=AGE()<=6?20:13;if(robots.filter(r=>r.alive&&r.boss).length<(AGE()<=6?1:2)){const r=spawnRobot(boss.p.x+3,boss.p.z+3,[boss.p.x,boss.p.z]);r.boss=true;r.state='chase';burst(r.p.clone().add(new THREE.Vector3(0,1,0)),0xc77dff,20)}}}
  else{boss.dz-=dt;if(boss.dz<=0){boss.phase='shield';b.shield.visible=true;b.dizzy.visible=false;SFX.shield();say('Il a remis son bouclier ! Encore une fois !')}}
  boss.p.y=gy+(IS_MOON&&boss.phase==='shield'?Math.abs(Math.sin(boss.t*1.3))*3.2:Math.sin(boss.t*2)*.2);
  const ty=Math.atan2(me.p.x-boss.p.x,me.p.z-boss.p.z);boss.yaw+=angDiff(boss.yaw,ty)*dt*2;
  b.dizzy.rotation.y+=dt*4;b.shield.material.opacity=.18+Math.sin(boss.t*4)*.06;
  const d=Math.hypot(me.p.x-boss.p.x,me.p.z-boss.p.z);if(d<3.6&&!me.car){const k=3.6/d;me.p.x=boss.p.x+(me.p.x-boss.p.x)*k;me.p.z=boss.p.z+(me.p.z-boss.p.z)*k}
 }
 else if(boss.phase==='flee'){boss.p.y+=dt*(4+boss.t*6);boss.yaw+=dt*10;if(boss.t>4){b.g.visible=false;boss.on=false;boss.phase='off'}}
 b.g.position.copy(boss.p);b.g.rotation.y=boss.yaw;b.b.rotation.z=boss.phase==='dizzy'?Math.sin(boss.t*6)*.2:0;
}
function bossSaberHit(){
 if(boss.phase==='shield'&&!boss.qBusy){boss.qBusy=true;SFX.shield();floatText('Bouclier !',boss.p.clone().add(new THREE.Vector3(0,5,0)),'#9ff3ff');
  const useSpell=boss.hp===2;const done=()=>{boss.qBusy=false;boss.phase='dizzy';boss.dz=AGE()<=6?10:7;bossM.shield.visible=false;bossM.dizzy.visible=true;SFX.crack();burst(boss.p.clone().add(new THREE.Vector3(0,2.4,0)),0x9ff3ff,40,8);
   floatText('Crac !',boss.p.clone().add(new THREE.Vector3(0,5,0)),'#9ff3ff');say('Le bouclier a éclaté ! Vite, touche-le avec ton épée !')};
  setTimeout(()=>{if(useSpell)openSpell(1,'Bouclier magique','Écris le mot pour casser le bouclier !',done);else openQuiz('Bouclier magique',done)},350);
 }
 else if(boss.phase==='dizzy'){boss.hp--;updBossBar();SFX.hit();burst(boss.p.clone().add(new THREE.Vector3(0,3,0)),0xffe14d,40,7);floatText(['Aïe aïe !','Ouille !','Hé !'][boss.hp%3],boss.p.clone().add(new THREE.Vector3(0,5,0)),'#ffe14d');
  if(boss.hp<=0)bossWin();else{boss.phase='shield';bossM.shield.visible=true;bossM.dizzy.visible=false;say(boss.hp===2?'Bravo ! Encore deux fois !':'Plus qu’une fois !');}}
}
function bossWin(){
 boss.phase='flee';boss.t=0;bossM.dizzy.visible=false;WS.boss=true;SAVE.stars+=20;save();$('bossbar').classList.add('hide');Music.boss(false);
 for(const r of robots)if(r.alive){r.state='poof';r.dieT=0}
 say(WV('« Je reviendrai… peut-être ! » Le Capitaine Grisaille s’enfuit dans sa soucoupe !','« Pfff… Je file sur Saturne ! Là-bas, j’ai des anneaux pour faire du toboggan ! » Le Capitaine Grisaille s’enfuit encore !','« Bon, bon… je vais trier mes déchets, promis ! » Le Capitaine Grisaille s’envole, sa bouée canard sous le bras !'),true);bigText('Victoire !');SFX.win();
 setTimeout(()=>{showVictory()},4500);
}

/* ---------- Entrées ---------- */
const keys={};let joy={x:0,y:0,on:false,id:null,cx:0,cy:0};let drag={id:null,x:0,y:0};let camYaw=Math.PI,camPitch=.32,camIdle=0;
addEventListener('keydown',e=>{if(e.target.tagName==='INPUT')return;keys[e.code]=true;
 if(state!=='play'){if(e.code==='Escape'&&$('modal').dataset.k==='pause')resume();return}
 if(e.code==='Space'){e.preventDefault();act('jump')}if(e.code==='KeyF')act('saber');if(e.code==='KeyR')act('force');if(e.code==='KeyE'||e.code==='Enter')act('use');if(e.code==='Escape')pause()});
addEventListener('keyup',e=>{keys[e.code]=false});
canvas.addEventListener('pointerdown',e=>{
 audioInit();if(state!=='play')return;
 if(e.pointerType!=='mouse'&&e.clientX<innerWidth*.45&&joy.id===null){joy.id=e.pointerId;joy.on=true;joy.cx=e.clientX;joy.cy=e.clientY;joy.x=joy.y=0;const s=$('stick');s.style.left=e.clientX+'px';s.style.top=e.clientY+'px';s.classList.remove('hide');$('stickHint').classList.add('hide');$('knob').style.transform=''}
 else if(drag.id===null){drag.id=e.pointerId;drag.x=e.clientX;drag.y=e.clientY}
 canvas.setPointerCapture(e.pointerId);
});
canvas.addEventListener('pointermove',e=>{
 if(e.pointerId===joy.id){let dx=e.clientX-joy.cx,dy=e.clientY-joy.cy;const d=Math.hypot(dx,dy),m=62;if(d>m){dx*=m/d;dy*=m/d}joy.x=dx/m;joy.y=-dy/m;$('knob').style.transform=`translate(${dx}px,${dy}px)`}
 else if(e.pointerId===drag.id){camYaw-=(e.clientX-drag.x)*.006;camPitch=clamp(camPitch+(e.clientY-drag.y)*.004,.08,.95);drag.x=e.clientX;drag.y=e.clientY;camIdle=0}
});
const endP=e=>{if(e.pointerId===joy.id){joy.id=null;joy.on=false;joy.x=joy.y=0;$('stick').classList.add('hide')}if(e.pointerId===drag.id)drag.id=null};
canvas.addEventListener('pointerup',endP);canvas.addEventListener('pointercancel',endP);
for(const[id,a]of[['bJump','jump'],['bSaber','saber'],['bForce','force'],['bAct','use']]){const b=$(id);b.addEventListener('pointerdown',e=>{e.preventDefault();audioInit();act(a)})}
function inputVec(){
 let x=joy.x,y=joy.y;
 if(keys.KeyW||keys.ArrowUp)y=1;if(keys.KeyS||keys.ArrowDown)y=-1;if(keys.KeyA||keys.ArrowLeft)x=-1;if(keys.KeyD||keys.ArrowRight)x=1;
 const m=Math.hypot(x,y);if(m>1){x/=m;y/=m}return{x,y,m:Math.min(1,m)};
}
function act(a){
 if(state!=='play'||cut)return;
 if(a==='use'){const it=nearest();if(it)it.act();return}
 if(me.car){if(a==='jump'&&car.turboCd<=0){car.turbo=1.2;car.turboCd=3;SFX.turbo();bigText('Turbo !')}return}
 if(a==='jump'&&me.ground){me.v.y=8.6*(pw('speed')?1.3:1)*gyBoost();me.ground=false;me.dj=false;SFX.jump()}
 else if(a==='jump'&&!me.ground&&hasMove('comet')&&!me.dj){me.dj=true;me.v.y=Math.max(me.v.y,7.5);SFX.dive();burst(me.p.clone().add(new THREE.Vector3(0,.6,0)),0xffe14d,22,4);floatText('Saut comète !',me.p.clone().add(new THREE.Vector3(0,2.4,0)),'#ffe14d')}
 if(a==='saber')startSaber();
 if(a==='force'&&me.force<=0){me.force=forceCd();SFX.force();wave(me.p,0xc77dff);const tmp=me.p.clone();const FR=hasMove('star')?10.5:8.5;if(hasMove('star'))starRain();svForce(tmp);
  for(const r of robots)if(r.alive&&r.state!=='poof'&&r.p.distanceTo(tmp)<FR)hitRobot(r,'force');
  if(boss.on&&boss.p.distanceTo(tmp)<9&&boss.phase==='shield')floatText('Bouclier !',boss.p.clone().add(new THREE.Vector3(0,5,0)),'#9ff3ff');
  if(boss.on&&boss.phase==='dizzy'&&boss.p.distanceTo(tmp)<9)bossSaberHit();tourForce(tmp);monForce(tmp);}
}

/* ---------- Interactions ---------- */
const ITEMS=[
 {pos:()=>car.p,r:4,icon:'🛵',label:'Monter',cond:()=>IS_MARS&&!me.car,act:()=>mountAsk()},
 {pos:()=>car.p,r:99,icon:'⬇️',label:'Descendre',cond:()=>me.car&&car.spd<4&&!race.on&&!car.air&&!cxLockCar()&&!gsLockCar(),act:()=>dismountAsk()},
 {pos:()=>new THREE.Vector3(P.camp[0],CY,P.camp[1]),r:4.4,icon:'🔒',label:'Cadenas',cond:()=>!WS.crys[0]&&!me.car,act:()=>{
  if(!WS.camp){say('Le cadenas est gardé ! Fais d’abord disparaître tous les Ronchonbots du camp.');return}
  openSpell(spellCount(),'Le cadenas magique','Écris le mot magique pour ouvrir la cage !',()=>{SAVE.stars+=5;openCage()})}},
 {pos:()=>new THREE.Vector3(door.console[0],DY,door.console[1]),r:3.4,icon:'🤖',label:'Programmer',cond:()=>IS_MARS&&!SAVE.door&&!me.car,act:()=>openDroid(()=>{openDoor()})},
 ...beacons.map(b=>({pos:()=>b.g.position,r:3.2,icon:'💬',label:'Lire',cond:()=>!me.car,act:()=>openFact(b.i)})),
 {pos:()=>shipG.position,r:9,icon:'🚀',label:'Vaisseau',cond:()=>!me.car&&!boss.on,act:()=>{
  if(IS_SAT||WS.boss||(IS_MOON||IS_EARTH)&&!boss.on&&WS.crys.filter(Boolean).length<3){showGalaxy(true);return}
  if(IS_MOON){say('Les trois cristaux de lune ! Va à la base du Capitaine Grisaille, son bouclier est éteint.');return}
  const n=WS.crys.filter(Boolean).length;if(n<3){say(`Il nous manque encore ${3-n} ${3-n>1?'cristaux':'cristal'} pour faire décoller la Comète !`);return}startBoss()}}
];
let curItem=null;
function nearest(){
 const p=me.car?car.p:me.p;let best=null,bd=1e9;
 for(const it of ITEMS){if(!it.cond())continue;const q=it.pos();const d=Math.hypot(p.x-q.x,p.z-q.z);if(d<it.r&&d<bd){bd=d;best=it}}
 return best;
}
function mount(on){
 me.atk=0;me.mv='';
 car.col.off=on;
 if(on){me.car=true;document.body.classList.add('car');car.spd=0;car.yaw=Math.atan2(Math.sin(me.yaw),Math.cos(me.yaw));SFX.mount();
  if(IS_MARS&&!SAVE.race&&!race.on)say('Vroum ! Pousse vers où tu veux aller, lâche pour t’arrêter. Va jusqu’à l’arche orange pour la course !');
  else if(SAT)say('Wiii ! La luge glisse sur la glace. Pousse vers où tu veux aller, le bouton Turbo fait foncer !');
  else if(IS_MOON)say('Vroum ! Le buggy lunaire démarre. Pousse vers où tu veux aller, lâche pour t’arrêter. Le bouton Turbo fait foncer !');}
 else{me.car=false;document.body.classList.remove('car');me.p.set(car.p.x+Math.cos(car.yaw)*2.6,0,car.p.z-Math.sin(car.yaw)*2.6);me.p.y=H(me.p.x,me.p.z);me.v.set(0,0,0);SFX.mount()}
 $('jumpI').textContent=on?'🔥':'⤒';$('jumpL').textContent=on?'Turbo':'Sauter';
}
/* ---------- Course ---------- */
const race={on:false,next:0,qs:0,qT:0,slow:0};
function raceQuestions(){return[3,4,5,5,5,5,5][clamp(AGE()-5,0,6)]}
function startRace(){race.on=true;race.next=0;race.qs=0;race.slow=0;rings.forEach(r=>{r.done=false;r.q=false;r.m.visible=true;r.m.material.color.setHex(0xffc23d)});
 const n=raceQuestions();const step=(RING_N-1)/n;rings.forEach((r,i)=>r.q=false);for(let k=0;k<n;k++)rings[Math.min(RING_N-1,Math.round(1+k*step))].q=true;
 bigText('Partez !');SFX.go();say('Passe dans les anneaux d’or ! Aux anneaux qui brillent, réponds au calcul pour gagner un turbo.');}
function updRace(dt){
 if(SAVE.race){rings.forEach(r=>r.m.visible=false);return}
 rings.forEach((r,i)=>{r.m.rotation.z+=dt*(r.q?2:.6);if(r.q&&!r.done)r.m.material.emissive.setHex(Math.sin(performance.now()/150)>0?0xff6f9f:0xb87a00)});
 if(!me.car)return;
 const s=RACE_SAMPLES[2];if(!race.on&&Math.hypot(car.p.x-s.x,car.p.z-s.z)<7&&!SAVE.race&&!monRaceHold())startRace();// pas pendant la course de Méga-Ronchon
 if(!race.on)return;
 const r=rings[race.next];if(!r)return;
 if(Math.hypot(car.p.x-r.m.position.x,car.p.z-r.m.position.z)<6){r.done=true;r.m.visible=false;burst(r.m.position,0xffc23d,24);SFX.ring();SAVE.stars++;updHUD();race.next++;
  if(r.q){race.slow=1;openQuiz('Course du canyon',()=>{race.slow=0;car.turbo=1.6;SFX.turbo();bigText('Turbo !')},true)}}
 else{// anneau manqué : passer au suivant si on l'a dépassé
  const n=rings[race.next+1];if(n&&car.p.distanceTo(n.m.position)<car.p.distanceTo(r.m.position)-6){r.m.visible=false;race.next++;if(r.q){race.slow=1;openQuiz('Course du canyon',()=>{race.slow=0;car.turbo=1.6;SFX.turbo()},true)}}}
}

/* ---------- Mise à jour du héros ---------- */
const GRAV=ICI?ICI.grav:WV(15,6.5,22);// Terre : la gravité la plus forte des trois, on saute moins haut// gravité lunaire bien plus faible : on saute beaucoup plus haut
function updHero(dt){
 const iv=inputVec();me.inv-=dt;me.force=Math.max(0,me.force-dt);
 $('forceCd').style.transform=`scaleY(${Math.min(1,me.force/forceCd())})`;
 if(me.car){updCar(dt,iv);return}
 const fx=-Math.sin(camYaw),fz=-Math.cos(camYaw),rx=Math.cos(camYaw),rz=-Math.sin(camYaw);
 let mx=fx*iv.y+rx*iv.x,mz=fz*iv.y+rz*iv.x;
 const run=keys.ShiftLeft||keys.ShiftRight||iv.m>.75;const spd=(run?8:5)*(iv.m>.05?1:0)*(boss.on&&cut?0:1)*(pw('speed')?1.6:1)*(me.mv==='slash'||me.mv==='back'?.55:me.mv==='spin'?.85:1);
 if(cut){mx=mz=0}
 const ml=Math.hypot(mx,mz);
 if(ml>.05){mx/=ml;mz/=ml;me.yaw+=angDiff(me.yaw,Math.atan2(mx,mz))*Math.min(1,dt*12)}
 const ctl=me.ground?1:(IS_MOON||IS_SAT?.75:.35);// sur la Lune, on se dirige mieux en l'air pour viser les rochers flottants
 if(!(me.padFly>0)){// pendant un saut de tremplin, la trajectoire reste balistique pour atterrir pile au sommet
 const grip=me.ground?((ICI?ICI.glisse:IS_SAT)&&me.p.y<H(me.p.x,me.p.z)+.4?4.2:10):3;// sur la glace des anneaux, ça glisse un peu
 me.v.x=lerp(me.v.x,mx*spd,Math.min(1,dt*grip*ctl));me.v.z=lerp(me.v.z,mz*spd,Math.min(1,dt*grip*ctl));}
 me.v.y-=GRAV*(onEnc()?EN_G:1)*dt;me.p.addScaledVector(me.v,dt);
 if(!(me.padFly>0))pushOut(me.p,.45);// le vol du tremplin passe au-dessus des rochers
 const gy=groundAt(me.p.x,me.p.z,me.p.y);
 if(me.p.y<=gy){if(!me.ground&&me.v.y<-6){burst(me.p.clone(),0xe08a57,10,2);SFX.land()}me.p.y=gy;me.v.y=0;me.ground=true;me.dj=false}else if(me.p.y>gy+.3)me.ground=false;
 // attaque
 updAttack(dt);
 // étoiles
 for(const s of pickups){if(!s.m.visible)continue;if(Math.abs(s.m.position.x-me.p.x)<1.5&&Math.abs(s.m.position.z-me.p.z)<1.5&&Math.abs(s.m.position.y-1.2-me.p.y)<2){takeStar(s)}}
 // cristaux à ramasser
 if(IS_MARS&&SAVE.door&&!WS.crys[1]&&Math.hypot(me.p.x-door.crys[0],me.p.z-door.crys[1])<3)getCrystal(1);
 if(cage.open&&!WS.crys[0]&&Math.hypot(me.p.x-P.camp[0],me.p.z-P.camp[1])<3.2)getCrystal(0);
 animHero(dt,ml>.05?spd:0);
}
function takeStar(s){s.m.visible=false;SAVE.stars++;SFX.star();burst(s.m.position,0xffd23d,10,3);updHUD()}
function animHero(dt,spd){
 const h=hero;me.walk+=dt*spd*1.7;const sw=Math.sin(me.walk)*(spd>0?Math.min(1,spd/5):0);
 h.g.position.copy(me.p);h.g.rotation.set(0,me.yaw,0);
 h.legL.rotation.x=sw*.8;h.legR.rotation.x=-sw*.8;h.armL.rotation.x=-sw*.7;
 h.hips.position.y=.95+Math.abs(Math.cos(me.walk))*.06*(spd>0?1:0);
 if(!me.ground){h.legL.rotation.x=-.6;h.legR.rotation.x=.3;h.armL.rotation.x=-2.4}
 if(me.atk>0&&me.mv)animAttack(h,dt);
 else{h.armR.rotation.x=lerp(h.armR.rotation.x,-.5+sw*.3,dt*10);h.armR.rotation.z=lerp(h.armR.rotation.z,0,dt*10);h.torso.rotation.y=lerp(h.torso.rotation.y,0,dt*10);h.armL.rotation.z=lerp(h.armL.rotation.z,0,dt*10);h.hips.rotation.x=0;h.saber.rotation.set(.5,0,-.55)}
 h.tail.rotation.x=-.2-Math.min(.9,spd*.1)+Math.sin(performance.now()/120)*.1;
 h.g.visible=!(me.inv>0&&Math.floor(me.inv*12)%2&&hurtOn());
}
// Pilotage simple : on pousse le joystick (ou les flèches) vers où l'on veut aller, le glisseur tourne vers
// cette direction et avance ; on lâche, il s'arrête. Vers le bas = demi-tour.
let carRef=null;
function raceAhead(){let bi=0,bd=1e9;for(let k=0;k<RACE_SAMPLES.length;k++){const p=RACE_SAMPLES[k];const d=(p.x-car.p.x)**2+(p.z-car.p.z)**2;if(d<bd){bd=d;bi=k}}
 const la=RACE_SAMPLES[Math.min(RACE_SAMPLES.length-1,bi+(Math.sqrt(bd)>8?3:7))];return{bi,yaw:Math.atan2(la.x-car.p.x,la.z-car.p.z)}}
function updCar(dt,iv){
 car.turboCd-=dt;car.turbo=Math.max(0,car.turbo-dt);
 const hasIn=iv.m>.15;
 if(!hasIn)carRef=null;else if(carRef===null)carRef=camYaw;
 // direction à peu près vers l'avant : le repère suit la caméra (on « braque ») ; sur le côté ou vers l'arrière : il reste figé (virage net, demi-tour)
 if(hasIn&&Math.abs(Math.atan2(iv.x,iv.y))<1)carRef+=angDiff(carRef,camYaw)*Math.min(1,dt*2.2);
 let want=car.yaw,thr=0;
 if(hasIn){const r=carRef;const mx=-Math.sin(r)*iv.y+Math.cos(r)*iv.x,mz=-Math.cos(r)*iv.y-Math.sin(r)*iv.x;want=Math.atan2(mx,mz);thr=Math.min(1,iv.m*1.15)}
 // pendant la course : si l'on va à peu près dans le bon sens, la piste guide le glisseur (plus fort pour les petits)
 let ra=null;if(race.on||monRaceGuide()){ra=raceAhead();const d=angDiff(want,ra.yaw);if(hasIn&&Math.abs(d)<1.2)want+=d*[.85,.75,.6,.45,.35,.3,.25][clamp(AGE()-5,0,6)]}
 if(car.turbo>0){thr=1;if(!hasIn&&ra)want=ra.yaw}
 const diff=angDiff(car.yaw,want);const air=!!car.air;// en l'air (tremplin du buggy lunaire) : on tourne à peine, la vitesse reste
 car.yaw+=clamp(diff,-3.4*dt,3.4*dt)*(air?.25:1);
 const align=Math.max(0,Math.cos(diff));// on ralentit pour tourner serré ou faire demi-tour
 const max=(car.turbo>0?30:20)*(race.slow?.3:1);
 const target=max*thr*(.25+.75*align);
 if(!air)car.spd=lerp(car.spd,target,Math.min(1,dt*(target>car.spd?1.8:3.4)));
 const steer=clamp(-diff,-1,1);
 car.p.x+=Math.sin(car.yaw)*car.spd*dt;car.p.z+=Math.cos(car.yaw)*car.spd*dt;
 car.p.hit=false;if(!air)pushOut(car.p,1.6);if(car.p.hit){car.spd*=.6;if(Math.abs(car.spd)>8){SFX.boing();burst(car.p.clone(),0xe08a57,8,3)}}
 // coincé contre un obstacle : on remet le glisseur sur la piste (pendant la course) ou on le recule
 // on regarde si le glisseur avance vraiment : poussé contre un rocher, il peut garder de la vitesse sans bouger
 car.chk=(car.chk||0)+dt;if(!car.lastP)car.lastP=car.p.clone();
 if(car.chk>=.5&&!air){const moved=Math.hypot(car.p.x-car.lastP.x,car.p.z-car.lastP.z);car.stuck=(hasIn&&thr>.3&&moved<1.2)?(car.stuck||0)+car.chk:0;car.chk=0;car.lastP.copy(car.p)}
 if(car.stuck>=1.5){car.stuck=0;
  if(ra){const p=RACE_SAMPLES[ra.bi],n=RACE_SAMPLES[Math.min(RACE_SAMPLES.length-1,ra.bi+3)];car.p.set(p.x,H(p.x,p.z)+.6,p.z);car.yaw=Math.atan2(n.x-p.x,n.z-p.z);say('Hop ! Je te remets sur la piste.')}
  else{car.p.x-=Math.sin(car.yaw)*3;car.p.z-=Math.cos(car.yaw)*3;car.yaw+=Math.PI;say('Hop ! On fait demi-tour.')}
  car.spd=0;carRef=null;burst(car.p.clone(),0x9ff3ff,20,4);SFX.mount()}
 const gy=H(car.p.x,car.p.z);
 if(air){car.vy-=GRAV*.75*dt;car.p.y+=car.vy*dt;if(car.vy<0&&car.p.y<=gy+.6){car.air=false;car.p.y=gy+.6;car.onLand&&car.onLand(car.vy)}}
 else{car.p.y=lerp(car.p.y,gy+.6+Math.sin(performance.now()/300)*.08,Math.min(1,dt*10));if(car.p.y<gy+.4)car.p.y=gy+.4}
 const ahead=H(car.p.x+Math.sin(car.yaw)*2,car.p.z+Math.cos(car.yaw)*2);
 car.tilt=lerp(car.tilt,-steer*.3*Math.min(1,Math.abs(car.spd)/10),dt*5);
 sp.g.position.copy(car.p);sp.g.rotation.set(0,car.yaw,0);sp.body.rotation.set(air?clamp(-car.vy*.06,-.5,.5):Math.atan2(gy-ahead,2)*.8,0,car.tilt);
 sp.under.material.opacity=.35+Math.sin(performance.now()/90)*.1+(car.turbo>0?.3:0);
 me.p.copy(car.p);me.yaw=car.yaw;car.col.x=car.p.x;car.col.z=car.p.z;
 // héros assis
 const h=hero;h.g.position.copy(car.p).add(new THREE.Vector3(Math.sin(car.yaw)*-.35,1.05,Math.cos(car.yaw)*-.35));h.g.rotation.set(sp.body.rotation.x,car.yaw,car.tilt);
 h.hips.rotation.x=0;h.armL.rotation.z=0;h.legL.rotation.x=h.legR.rotation.x=-1.4;h.armL.rotation.x=h.armR.rotation.x=-1.2;h.armR.rotation.z=0;h.hips.position.y=.55;h.torso.rotation.y=0;h.g.visible=true;
 for(const s of pickups){if(s.m.visible&&s.m.position.distanceTo(car.p)<2.6)takeStar(s)}
 if(!WS.crys[2]){const e=RACE_SAMPLES[RACE_SAMPLES.length-1];if(Math.hypot(car.p.x-e.x,car.p.z-e.z)<5){race.on=false;race.slow=0;SAVE.race=true;getCrystal(2)}}
 SFX.engine(Math.abs(car.spd)/30);
}

/* ---------- Événements de mission ---------- */
function campCleared(){if(WS.camp)return;WS.camp=true;save();checkUnlocks();bigText('Camp libéré !');SFX.win();say('Bravo ! Le camp est libéré ! Approche-toi de la cage et ouvre le cadenas magique.');setObjective()}
function openCage(){cage.open=true;cage.col.off=true;SFX.open();const t0=performance.now();const anim=()=>{const k=Math.min(1,(performance.now()-t0)/1200);cage.bars.position.y=k*4.2;cage.bars.rotation.y=k*2;if(k<1)requestAnimationFrame(anim)};anim();say('La cage est ouverte ! Prends le cristal bleu.')}
function openDoor(){SAVE.door=true;save();door.col.off=true;SFX.open();door.scr.material.color.setHex(0x52f06b);const t0=performance.now();const anim=()=>{const k=Math.min(1,(performance.now()-t0)/1500);door.g.position.y=-k*5.4;if(k<1)requestAnimationFrame(anim)};anim();say('La porte s’ouvre ! Va chercher le cristal rose.');setObjective()}
function getCrystal(i){
 if(WS.crys[i])return;WS.crys[i]=true;SAVE.stars+=10;save();crystals[i].g.visible=false;burst(crystals[i].g.position,CRYS_C[i],50,8);SFX.crystal();bigText('Cristal !');updHUD();
 const n=WS.crys.filter(Boolean).length;checkUnlocks();
 say(n<3?`Super ! Encore ${3-n} ${3-n>1?'cristaux':'cristal'} à retrouver.`:IS_MOON?'Les trois cristaux de lune ! Le bouclier de la base de Grisaille s’éteint. Vas-y !':IS_EARTH?'Les trois cristaux de la Terre ! Retourne au vaisseau : le Capitaine Grisaille va sûrement se montrer…':'Les trois cristaux ! Retourne au vaisseau pour décoller !');setObjective();
 if(n===3&&IS_MARS)setTimeout(shortcutHome,3500);
}
// Raccourci : avec les trois cristaux, loin du vaisseau, Bip ramène le héros (et le glisseur) au vaisseau
function shortcutHome(tries=0){
 if(WS.boss||boss.on)return;
 const p=me.car?car.p:me.p;if(Math.hypot(p.x-P.ship[0],p.z-P.ship[1])<60)return;
 if(state!=='play'||cut||!$('quiz').classList.contains('hide')){if(tries<40)setTimeout(()=>shortcutHome(tries+1),500);return}
 fadeTo(()=>{if(me.car)mount(false);car.p.set(P.speeder[0],H(...P.speeder)+.6,P.speeder[1]);car.yaw=-.6;car.spd=0;car.col.x=car.p.x;car.col.z=car.p.z;
  sp.g.position.copy(car.p);sp.g.rotation.set(0,car.yaw,0);
  me.p.copy(H0);me.p.y=H(me.p.x,me.p.z);me.v.set(0,0,0);me.yaw=Math.atan2(P.ship[0]-H0.x,P.ship[1]-H0.z);camYaw=me.yaw+Math.PI;setObjective()},
  ()=>say('Bip ! Je t’ai ramené au vaisseau avec les trois cristaux. Touche le vaisseau pour décoller !'));
}
// sur Titan ou Encelade, ce qui se passe ailleurs est loin : le rayon ramène d’abord à la Comète
function objTarget(){const o=objTarget0();if(onEnc()&&!(o[0]>600&&o[1]<0))return[ENCE[0],ENCE[1]-50,'Balade-toi sur Encelade, ou remonte dans la Comète pour retourner sur les anneaux'];return onTitan()&&!(o[0]>600&&o[1]>0)?[TITAN[0],TITAN[1]-46,'Balade-toi sur Titan, ou remonte dans la Comète pour retourner sur les anneaux']:o}
function objTarget0(){
 {const mt=monTarget();if(mt&&!race.on&&!boss.on&&(!tour.on||fight.on))return mt}
 // un nouveau monstre attend sur un lieu sur gabarit : c'est l'aventure du jour, elle passe avant les cristaux verts
 {const lh=lieuShipHint();if(lh&&!race.on&&!boss.on)return lh}
 {const dt=dailyTarget();if(dt&&!race.on&&!boss.on)return dt}
 {const sh=satShipHint();if(sh&&!race.on&&!boss.on)return sh}
 if(ICI)return lieuTarget();
 if(IS_SAT)return satTarget();
 if(IS_MOON)return moonTarget();
 if(IS_EARTH)return earthTarget();
 {const sv=svTarget();if(sv&&!race.on&&!boss.on)return sv}
 {const qt=questTarget();if(qt&&!race.on&&!boss.on)return qt}
 if(race.on&&me.car){const r=rings[race.next]||rings[RING_N-1];const e=RACE_SAMPLES[RACE_SAMPLES.length-1];return race.next>=RING_N?[e.x,e.z,'Fonce vers le cristal doré !']:[r.m.position.x,r.m.position.z,'Passe dans les anneaux d\u2019or']}
 if(boss.on)return[boss.p.x,boss.p.z,'Casse le bouclier du Capitaine Grisaille'];
 if(!WS.crys[0]){if(WS.camp)return[P.camp[0],P.camp[1],'Ouvre le cadenas de la cage avec le mot magique'];
  // le rayon montre le robot du camp le plus proche, pour ne jamais chercher le dernier
  const left=robots.filter(r=>r.camp&&r.alive&&r.state!=='poof');let near=null,nd=1e9;for(const r of left){const d=Math.hypot(r.p.x-me.p.x,r.p.z-me.p.z);if(d<nd){nd=d;near=r}}
  if(near&&Math.hypot(me.p.x-P.camp[0],me.p.z-P.camp[1])<45)return[near.p.x,near.p.z,left.length>1?`Libère le camp : encore ${left.length} Ronchonbots`:'Plus qu’un Ronchonbot ! Suis le rayon de lumière'];
  return[P.camp[0],P.camp[1],'Libère le camp des Ronchonbots avec ton épée et ton Élan']}
 if(!WS.crys[1])return SAVE.door?[door.crys[0],door.crys[1],'Prends le cristal rose derrière la porte']:[door.console[0],door.console[1],'Programme le droïde pour ouvrir la porte de la falaise'];
 if(!WS.crys[2])return me.car?(race.on?[...(()=>{const r=rings[race.next]||rings[RING_N-1];return[r.m.position.x,r.m.position.z]})(),'Passe dans les anneaux d’or']:[RACE_SAMPLES[2].x,RACE_SAMPLES[2].z,'Fonce jusqu’à l’arche de la course du canyon']):[car.p.x,car.p.z,'Monte sur le glisseur orange'];
 if(!WS.boss)return boss.on?[boss.p.x,boss.p.z,'Casse le bouclier du Capitaine Grisaille']:[P.ship[0],P.ship[1],'Retourne au vaisseau avec les trois cristaux'];
 if(!SAVE.lune.intro)return[P.ship[0],P.ship[1],'Mars est libre ! Monte dans la Comète pour aller sur la Lune'];
 const left=WFACTS.length-WS.facts.length;if(left>0){for(const b of beacons)if(!WS.facts.includes(b.i))return[b.g.position.x,b.g.position.z,`Mars est libre ! Trouve les balises bleues (${WS.facts.length}/${WFACTS.length})`]}
 return[P.ship[0],P.ship[1],'Mars est libre ! Monte dans le vaisseau pour voir ta galaxie'];
}
let lastObj='';
function setObjective(){const o=objTarget();$('objT').textContent=o[2];if(o[2]!==lastObj){lastObj=o[2]}}
