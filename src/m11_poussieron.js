/* ================= JOUR 11 : POUSSIÉRON, LE MOUTON DE POUSSIÈRE (la Lune) =================
   Personnage original : une grosse boule de laine grise toute duveteuse, faite de poussière de Lune, avec une petite
   tête sombre, deux grands yeux, des oreilles plates et deux petites cornes en spirale. Il grossit en roulant.
   Gag : il colle à tout ! Les objets se collent sur sa laine… et même Bip, qui tourne avec lui la tête en bas.
   Annonce : Bip montre le site du premier pas (1969) : le pied du module, les empreintes, le miroir laser, la plaque,
             le sismomètre. Poussiéron arrive en roulant : tout se colle sur lui (BLOP, BLOP), même Bip !
             POP, Bip est décollé… mais son antenne est restée collée. Poussiéron file vers son cratère, au sud.
   Session 1 : 🪞 le miroir laser : 3 messages radio de la Terre à lire, qui disent sous quel tas de poussière chercher,
               👣 les empreintes du premier pas : suivre les empreintes, souffler 3 nuages de poussière, retrouver la plaque,
               📡 le sismomètre : attraper le Poussinet (bébé de poussière) qui s’est sauvé avec, en 3 coups d’épée.
   Session 2 : 3 trampolines lunaires à dépoussiérer (une question chacun), puis le combat dans son cratère :
               1. il fonce sur toi en roulant : place-toi derrière un trampoline  2. il est énorme : pousse-le sur un
               trampoline (épée ou Élan)  3. il rebondit de trampoline en trampoline : saute et frappe-le en l’air.
               Une question par phase.
   Récompense : le sticker du premier pas (Apollo 11, juillet 1969 ; un écusson à porter) et le coup Rebond.
   Vrai fait : les premiers pas sur la Lune, en juillet 1969 ; des miroirs posés là servent encore à mesurer la distance
               Terre-Lune au laser (la lumière fait l’aller-retour en environ 2 secondes et demie). */

/* ---------- Bruitages ---------- */
Object.assign(MSFX,{
 baa:()=>{[0,.09,.18,.27,.36].forEach((d,i)=>tone(i%2?430:470,.1,'sawtooth',.07,1,d));tone(450,.5,'triangle',.08,.85,.02)},
 baah:()=>{[0,.08,.16,.24].forEach((d,i)=>tone(i%2?800:880,.09,'sawtooth',.05,1,d));tone(860,.35,'triangle',.05,.9,.02)},
 fluff:()=>{noise(.45,.2,900);noise(.3,.12,2400,.05);tone(160,.25,'sine',.12,.6)},
 stick:()=>{noise(.08,.25,3000);noise(.08,.22,2200,.07);noise(.1,.2,2600,.14);tone(500,.12,'square',.05,.5,.05)},
 boingp:()=>{sweep('sine',[160,620,300],[.12,.5],.26,[600,2400,900]);tone(900,.3,'sine',.06,1.6,.05)},
 laser:()=>{sweep('square',[2400,600],[.35],.05,[3200,1200]);tone(1760,.6,'sine',.08,1,.1);tone(2093,.5,'sine',.05,1,.3)},
 roll:()=>{noise(.6,.08,500);tone(90,.5,'sine',.08,.7)}
});

/* ---------- Le monstre ---------- */
const PO=addMonster({id:'poussieron',day:11,planet:'lune',n:'Poussiéron',e:'🐑',where:'La Lune · le site du premier pas, au sud',crysC:0xe8e0d0,crysE:'👣',
 why:'Il n’était pas méchant : Poussiéron voulait juste un câlin ! Mais il est fait de poussière de Lune, et cette poussière colle à tout… Alors tout ce qu’il touchait restait collé sur lui.',
 fact:'Les premiers pas sur la Lune, c’était en juillet 1969. Les astronautes y ont laissé des miroirs : aujourd’hui encore, des savants les visent au laser depuis la Terre pour mesurer la distance Terre-Lune.',
 factMore:'La lumière du laser part de la Terre, rebondit sur le miroir et revient en environ 2 secondes et demie : la Lune est à environ 384 000 km. Et c’est vrai, la poussière de Lune colle à tout : elle collait aux combinaisons des astronautes ! Sans vent, leurs empreintes sont toujours là.',
 reward:'le sticker du premier pas (juillet 1969) 👣, un écusson à porter, et le coup Rebond',
 story:'Poussiéron, le mouton de poussière, a roulé sur le site du premier pas : le miroir laser, la plaque et le sismomètre se sont collés sur sa laine… et même l’antenne de Bip ! Retrouve les trois objets, puis va le secouer dans son cratère !',
 fightT:'Les trampolines du cratère : 3 phases (derrière un trampoline, le pousser dessus, le frapper en l’air)',
 wakeT:'Oh ! Poussiéron a fini d’avoir le tournis. Recommence le même truc !',
 nextT:['Bravo ! Poussiéron se secoue… et change de truc !','Super ! Il perd de la poussière… et il rigole un peu aussi !'],
 againT:['Ton épée est rechargée ! Encore une fois !','Super ! Recommence le même truc !'],
 next:{id:'meteorix',e:'☄️',where:'La Lune · les dômes',txt:'Une ombre qui tombe du ciel… plein de petits cailloux qui crient « Pardon ! Pardon ! » en tombant… C’est Météorix !'}});
PO.s.tr=Object.assign({mir:0,mound:[false,false,false,false],cloud:[false,false,false],plaque:false,kid:0,pad:[false,false,false],sticker:false},PO.s.tr||{});
const poV=(x,y,z)=>new THREE.Vector3(x,y,z);

/* ---------- Récompenses : l’écusson du premier pas et le coup Rebond ---------- */
COSTUMES.push({id:'ecusson1969',slot:'face',n:'Écusson du premier pas (juillet 1969)',e:'👣'});
const poBadgeTex=(()=>{let tx=null;return()=>{if(tx)return tx;const c=document.createElement('canvas');c.width=256;c.height=256;const x=c.getContext('2d');
 x.fillStyle='#ffd23d';x.beginPath();x.arc(128,128,124,0,Math.PI*2);x.fill();x.fillStyle='#1d2350';x.beginPath();x.arc(128,128,108,0,Math.PI*2);x.fill();
 x.fillStyle='#b9bac0';x.beginPath();x.ellipse(128,250,170,90,0,0,Math.PI*2);x.fill();
 x.fillStyle='#2f6fd6';x.beginPath();x.arc(178,70,24,0,Math.PI*2);x.fill();x.fillStyle='#4caa5a';x.beginPath();x.ellipse(172,64,10,8,.5,0,Math.PI*2);x.fill();
 x.fillStyle='#fff';for(let i=0;i<14;i++){x.fillRect((i*53)%200+30,(i*37)%90+30,3,3)}
 x.save();x.translate(110,150);x.rotate(-.25);x.fillStyle='#6b6c78';x.beginPath();x.ellipse(0,0,26,40,0,0,Math.PI*2);x.fill();x.fillStyle='#b9bac0';for(let k=0;k<7;k++)x.fillRect(-22,-34+k*10,44,4);x.restore();
 x.fillStyle='#ffd23d';x.font='700 30px Fredoka,sans-serif';x.textAlign='center';x.fillText('1969',128,226);tx=new THREE.CanvasTexture(c);return tx}})();
{const g=new THREE.Group();g.position.set(-.14,.52,.3);const d=new THREE.Mesh(new THREE.CircleGeometry(.11,20),new THREE.MeshBasicMaterial({map:poBadgeTex()}));g.add(d);
 hero.torso.add(g);cosParts.ecusson1969=g;g.visible=Q.cos.face==='ecusson1969'}
if(PO.s.friend&&!SAVE.moves.includes('rebond'))SAVE.moves.push('rebond');// le coup reste acquis, partout
MOVES.push({id:'rebond',n:'Rebond',e:'🐑',how:'Deviens l’ami de Poussiéron',d:'Fais une Frappe-éclair (saute, puis Épée en l’air) : en touchant le sol, tu rebondis comme Poussiéron et tu fais une deuxième onde de choc !'});
// le coup Rebond : après l’onde de choc de la Frappe-éclair, on rebondit et on retombe avec une deuxième onde
const poSlam0=slam;let poReb=0;
slam=function(){poSlam0();if(hasMove('rebond')&&!me.car&&!poReb){poReb=.01;me.v.y=WV(9,7.5,9.5);me.ground=false;me.p.y+=.15;MSFX.boingp();floatText('Rebond !',me.p.clone().add(poV(0,2.6,0)),'#d9d2c3')}};
function poRebUpd(dt){if(!poReb)return;poReb+=dt;if(poReb>.25&&me.ground){poReb=0;SFX.slam();camShake=.3;wave(me.p,0xd9d2c3);burst(me.p.clone().add(poV(0,.4,0)),0xb9bac0,24,5);me.hitSet.clear();me.bossHit=false;me.monHit=false;strike(4.5,false)}else if(poReb>4)poReb=0}
PO.always=(dt,t)=>{poRebUpd(dt);if(IS_MOON&&!film.on)bip.children[3].visible=!(PO.s.film&&(!PO.s.friend||fight.on&&fight.m===PO))};
jeuTest({PO});
//==== LIEU lune ==== tout ce qui suit n’est chargé que sur ce monde ; au-dessus : ce qui sert partout (fiche du Bestiaire, cadeau, annonces)

/* ---------- Le modèle de Poussiéron (ou d’un petit Poussinet) ---------- */
function makePoussieron(o={}){
 const g=new THREE.Group();const B=new THREE.Group();B.position.y=1.15;g.add(B);
 const woolC=o.col||0xc9c2b4,wool2=o.col2||0xb3ab9c;
 const wool=lam(woolC,{flatShading:true}),woolD=lam(wool2,{flatShading:true}),face=lam(0x4a4552),white=lam(0xffffff),dark=lam(0x1c1a24),horn=lam(0xe9d9b0),pink=lam(0xffa3c4);
 const fleece=new THREE.Group();B.add(fleece);
 mesh(new THREE.SphereGeometry(1,14,10),wool,0,0,0,fleece);
 for(let i=0;i<26;i++){const u=(i*.618)%1,a=i*2.4;const y=u*2-1,r=Math.sqrt(1-y*y);
  const s=mesh(new THREE.IcosahedronGeometry(.32+(i%3)*.06,0),i%2?wool:woolD,Math.cos(a)*r*.98,y*.92,Math.sin(a)*r*.98,fleece);s.rotation.set(i,i*2,0)}
 // la tête sombre, devant
 const head=new THREE.Group();head.position.set(0,.05,.95);B.add(head);
 const hd=mesh(new THREE.SphereGeometry(.42,14,10),face,0,0,0,head);hd.scale.set(1,1.1,.85);
 const eyes=[-1,1].map(s=>{const e=new THREE.Group();e.position.set(.17*s,.12,.3);head.add(e);
  const w=mesh(new THREE.SphereGeometry(.15,12,8),white,0,0,0,e);w.scale.z=.6;const p=mesh(new THREE.SphereGeometry(.08,8,6),dark,0,-.01,.08,e);
  mesh(new THREE.SphereGeometry(.03,6,6),glowM(0xffffff),.03,.03,.13,e);return{e,w,p}});
 const mouth=mesh(new THREE.TorusGeometry(.09,.03,6,12,Math.PI),pink,0,-.2,.33,head);mouth.rotation.z=Math.PI;
 const ears=[-1,1].map(s=>{const e=mesh(new THREE.SphereGeometry(.16,8,6),face,.42*s,.12,.02,head);e.scale.set(1.6,.5,.8);return e});
 for(const s of[-1,1]){const h=mesh(new THREE.TorusGeometry(.13,.05,6,12,Math.PI*1.5),horn,.27*s,.34,-.02,head);h.rotation.set(0,Math.PI/2,s>0?.4:-.4)}
 // un petit toupet sur le front
 mesh(new THREE.IcosahedronGeometry(.2,0),wool,0,.42,.08,head);
 const legs=[[-.45,.45],[.45,.45],[-.45,-.45],[.45,-.45]].map(([x,z])=>{const l=mesh(new THREE.CylinderGeometry(.1,.12,.5,6),face,x,-.95,z,B);return l});
 // ce qui s’est collé sur sa laine
 const stuck=new THREE.Group();B.add(stuck);
 const stars=new THREE.Group();stars.position.y=2.9;g.add(stars);stars.visible=false;
 for(let i=0;i<4;i++){const s=new THREE.Mesh(starGeo,starMat);s.scale.setScalar(.35);const a=i*Math.PI/2;s.position.set(Math.sin(a)*1.1,0,Math.cos(a)*1.1);stars.add(s)}
 const P={g,B,fleece,head,eyes,mouth,ears,legs,stuck,stars,sq:0,jy:0,jv:0,rollA:0,shake:0};
 P.addStuck=(m,a,b)=>{const y=Math.sin(b),r=Math.cos(b);m.position.set(Math.sin(a)*r*1.05,y*1.05,Math.cos(a)*r*1.05);m.lookAt(m.position.clone().multiplyScalar(2));stuck.add(m);return m};
 P.clearStuck=()=>{while(stuck.children.length)stuck.remove(stuck.children[0])};
 P.anim=(dt,t,o={})=>{
  P.sq=Math.max(0,P.sq-dt*2.5);P.shake=Math.max(0,P.shake-dt);
  if(P.jy>0||P.jv>0){P.jv-=(o.g||4)*dt;P.jy+=P.jv*dt;if(P.jy<=0){P.jy=0;P.jv=0;P.sq=.9;P.landed&&P.landed()}}
  const air=P.jy>0;
  if(o.roll){P.rollA+=dt*o.roll;fleece.rotation.x=P.rollA;stuck.rotation.x=P.rollA}else{fleece.rotation.x*=.9;stuck.rotation.x=fleece.rotation.x}
  legs.forEach((l,i)=>{l.visible=!o.roll;l.position.y=-.95+(o.walk?Math.max(0,Math.sin(t*12+i*Math.PI/2))*.12:0)});
  head.visible=true;head.position.y=.05+(o.roll?Math.sin(t*14)*.05:0);
  B.position.y=1.15+P.jy+(o.hop?Math.abs(Math.sin(t*o.hop))*.6:0)+(o.roll?-.1:0);
  B.rotation.z=o.dizzy?Math.sin(t*5)*.25:P.shake>0?Math.sin(t*40)*.25*P.shake:0;B.rotation.x=air?-.2:0;
  B.scale.set(1+P.sq*.25,1-P.sq*.3,1+P.sq*.25);
  const sleep=o.sleep?.15:o.dizzy?.6:1;for(const e of eyes){e.w.scale.y=sleep;e.p.scale.y=sleep;e.p.position.x=o.dizzy?Math.sin(t*8+e.e.position.x*9)*.05:0}
  mouth.scale.setScalar(o.baa?1.9:o.happy||air?1.3:1);mouth.rotation.z=o.happy||o.baa||air?Math.PI:0;
  ears.forEach((e,i)=>e.rotation.z=(i?-1:1)*(o.happy?.4+Math.sin(t*9)*.2:.1));
  stars.visible=!!o.dizzy;stars.rotation.y+=dt*3;stars.position.y=2.9+P.jy;
 };
 return P;
}
const POT=PO.s.tr;
const poTrial=()=>!PO.s.film||PO.s.friend?0:!PO.s.crys[0]?1:!PO.s.crys[1]?2:!PO.s.crys[2]?3:0;
function poAsk(o,done){if(o.M&&!o.intro)o.intro=o.M.say;askQ(Object.assign({easy:false},o,{done:first=>{SAVE.stars+=first?3:1;updHUD();done&&done(first)}}))}

/* ---------- Le décor (uniquement sur la Lune) ---------- */
const POW={SITE:[30,-112],FV:[30,-98],A:[20,-150],LR:[47,-157],CH:[66,-124],
 TR:[[30,-112],[22,-100],[10,-90],[-4,-84],[-18,-80]],PLQ:[-22,-78],mounds:[],clouds:[],pads:[],prints:[]};
const PO_COL=[{n:'rouge',c:0xff5a4f,dot:'🔴',sym:'⭐',sn:'une étoile',clue:'la couleur d’une tomate'},{n:'bleu',c:0x4f8cff,dot:'🔵',sym:'🌙',sn:'une lune',clue:'la couleur du ciel de la Terre'},
 {n:'jaune',c:0xffd23d,dot:'🟡',sym:'🚀',sn:'une fusée',clue:'la couleur d’une banane'},{n:'vert',c:0x52d36b,dot:'🟢',sym:'☀️',sn:'un soleil',clue:'la couleur de l’herbe'}];
const POC={target:-1,msg:null,wrong:0,asking:false,laser:0};
const POK={p:new THREE.Vector3(),v:new THREE.Vector3(),air:0,vy:0,t:0,asking:false,hitT:0,scale:1};
const POF={p:new THREE.Vector3(),v:new THREE.Vector3(),st:'aim',t:0,air:0,dir:new THREE.Vector3(),miss:0,pad:-1,to:-1,grow:0,said:{},introT:0};
let POM=null,POKM=null;
const poNear=(p,r)=>Math.hypot(me.p.x-p[0],me.p.z-p[1])<r;
const poG=(x,z)=>poV(x,H(x,z),z);
// les objets laissés par les astronautes (le miroir laser, la plaque, le sismomètre)
function poMirrorObj(){const g=new THREE.Group();const fr=mesh(new THREE.BoxGeometry(1.6,1.2,.14),lam(0x9a9aa6),0,0,0,g);
 for(let i=0;i<5;i++)for(let j=0;j<4;j++){const c=new THREE.Mesh(new THREE.CircleGeometry(.11,10),new THREE.MeshBasicMaterial({color:0xcfe9ff}));c.position.set(-.6+i*.3,-.42+j*.28,.08);g.add(c)}return g}
const poPlaqueTex=(()=>{let tx=null;return()=>{if(tx)return tx;const c=document.createElement('canvas');c.width=256;c.height=160;const x=c.getContext('2d');
 x.fillStyle='#c9ccd6';x.fillRect(0,0,256,160);x.strokeStyle='#7a7e8c';x.lineWidth=6;x.strokeRect(4,4,248,152);
 x.fillStyle='#3b3f4c';x.textAlign='center';x.font='700 19px Fredoka,sans-serif';x.fillText('ICI, DES HUMAINS',128,40);x.fillText('VENUS DE LA TERRE',128,64);x.fillText('ONT MARCHÉ SUR LA LUNE',128,88);
 x.font='700 30px Fredoka,sans-serif';x.fillText('JUILLET 1969',128,128);x.font='14px sans-serif';x.fillText('« Venus en paix »',128,150);tx=new THREE.CanvasTexture(c);return tx}})();
function poPlaqueObj(){const g=new THREE.Group();mesh(new THREE.BoxGeometry(1.4,.9,.06),lam(0x8f93a0),0,0,0,g);
 const f=new THREE.Mesh(new THREE.PlaneGeometry(1.32,.82),new THREE.MeshBasicMaterial({map:poPlaqueTex()}));f.position.z=.04;g.add(f);return g}
function poSeismoObj(){const g=new THREE.Group();mesh(new THREE.CylinderGeometry(.35,.42,.6,10),lam(0xd8a93a,{emissive:0x3a2a08}),0,0,0,g);
 for(const s of[-1,1]){const w=mesh(new THREE.BoxGeometry(.9,.04,.5),lam(0x2a3a7a,{emissive:0x101a40}),s*.75,.1,0,g)}
 mesh(new THREE.CylinderGeometry(.03,.03,.5,6),lam(0xdddddd),0,.5,0,g);return g}
const poPrintTex=(()=>{let tx=null;return()=>{if(tx)return tx;const c=document.createElement('canvas');c.width=64;c.height=128;const x=c.getContext('2d');
 x.fillStyle='#ffffff';x.beginPath();x.ellipse(32,40,22,34,0,0,Math.PI*2);x.fill();x.beginPath();x.ellipse(32,100,18,24,0,0,Math.PI*2);x.fill();
 x.globalCompositeOperation='destination-out';for(let k=0;k<9;k++)x.fillRect(10,10+k*12,44,4);tx=new THREE.CanvasTexture(c);return tx}})();
const poSignTex=i=>{const c=document.createElement('canvas');c.width=128;c.height=128;const x=c.getContext('2d');x.fillStyle='#fffaf0';x.beginPath();x.arc(64,64,60,0,Math.PI*2);x.fill();
 x.font='76px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(PO_COL[i].sym,64,70);return new THREE.CanvasTexture(c)};
if(IS_MOON){
 const[sx,sz]=POW.SITE,[ax,az]=POW.A;
 {const segD=(x,z)=>{let d=1e9;for(let k=0;k<POW.TR.length-1;k++){const[a,b]=POW.TR[k],[c,e]=POW.TR[k+1];const vx=c-a,vz=e-b,L=vx*vx+vz*vz;const u=clamp(((x-a)*vx+(z-b)*vz)/L,0,1);d=Math.min(d,Math.hypot(x-a-vx*u,z-b-vz*u))}return d};
  const inZ=(x,z)=>Math.hypot(x-sx,z-sz)<17||Math.hypot(x-ax,z-az)<21||Math.hypot(x-POW.LR[0],z-POW.LR[1])<10||Math.hypot(x-POW.CH[0],z-POW.CH[1])<17||Math.hypot(x-POW.PLQ[0],z-POW.PLQ[1])<6||Math.hypot(x-POW.FV[0],z-POW.FV[1])<8||segD(x,z)<4;
  for(const c of COL)if(inZ(c.x,c.z)&&!c.id)c.off=true;
  for(const im of scene.children.filter(o=>o.isInstancedMesh&&o.count===340)){const m=new THREE.Matrix4(),p=new THREE.Vector3(),q=new THREE.Quaternion(),sc=new THREE.Vector3();let ch=false;
   for(let i=0;i<im.count;i++){im.getMatrixAt(i,m);m.decompose(p,q,sc);if(sc.x>0&&inZ(p.x,p.z)){sc.set(0,0,0);m.compose(p,q,sc);im.setMatrixAt(i,m);ch=true}}if(ch)im.instanceMatrix.needsUpdate=true}}
 POM=makePoussieron();POM.g.scale.setScalar(1.6);scene.add(POM.g);POM.g.visible=false;
 POW.lair=makeLair(POW.LR[0],POW.LR[1],Math.atan2(ax-POW.LR[0],az-POW.LR[1]),0xd9d2c3);PO.lair=POW.lair;
 // le site du premier pas : le pied du module, ses quatre jambes, le miroir, la plaque, le sismomètre
 {const g=new THREE.Group();g.position.copy(poG(sx,sz));scene.add(g);POW.site=g;
  const gold=lam(0xd8a93a,{emissive:0x3a2a08,flatShading:true}),grey=lam(0xb8bcc8);
  const body=mesh(new THREE.CylinderGeometry(1.9,1.9,1.5,8),gold,0,2,0,g);
  for(let i=0;i<4;i++){const a=i*Math.PI/2+Math.PI/4;const lx=Math.sin(a)*2.9,lz=Math.cos(a)*2.9;const leg=mesh(new THREE.CylinderGeometry(.08,.08,2.6,6),grey,lx*.75,1.2,lz*.75,g);leg.rotation.set(Math.cos(a)*.45,0,-Math.sin(a)*.45);
   mesh(new THREE.CylinderGeometry(.42,.48,.12,10),grey,lx,.08,lz,g)}
  const ladder=new THREE.Group();ladder.position.set(0,1,2.05);g.add(ladder);for(let k=0;k<4;k++)mesh(new THREE.BoxGeometry(.7,.06,.06),grey,0,k*.3-.4,0,ladder);
  // emplacements des trois objets (vides au début)
  const mir=poMirrorObj();mir.position.set(5,.95,1.5);mir.rotation.set(-.5,-.4,0);g.add(mir);
  const mirLeg=mesh(new THREE.CylinderGeometry(.06,.06,.9,6),grey,5,.45,1.5,g);
  const pq=poPlaqueObj();pq.position.set(0,1.05,2.12);pq.scale.setScalar(.7);g.add(pq);
  const se=poSeismoObj();se.position.set(-4.5,.35,2.5);g.add(se);
  const laser=new THREE.Mesh(new THREE.CylinderGeometry(.32,.32,1,10,1,true),glowM(0x6dff8a,.8));laser.material.fog=false;const lh=new THREE.Group();lh.add(laser);laser.rotation.x=Math.PI/2;laser.position.z=.5;g.add(lh);lh.position.set(5,1.1,1.5);lh.visible=false;
  POW.objs={mir,pq,se,laser:lh,lb:laser};
  addCol(sx,sz,2.2);
  // empreintes autour du module
  const pm=new THREE.MeshBasicMaterial({map:poPrintTex(),transparent:true,color:0x55566a,depthWrite:false});
  for(let i=0;i<14;i++){const a=i*.9,r=4+(i%4)*1.3;const x=sx+Math.sin(a)*r,z=sz+Math.cos(a)*r;const p=new THREE.Mesh(new THREE.PlaneGeometry(.42,.8),pm);p.rotation.set(-Math.PI/2,0,a+1.4);p.position.set(x,H(x,z)+.06,z);scene.add(p)}}
 // épreuve 1 : les tas de poussière, chacun avec son drapeau
 POW.mounds=PO_COL.map((C,i)=>{const a=.4+i*1.6;const x=sx+Math.sin(a)*11,z=sz+Math.cos(a)*11;const g=new THREE.Group();g.position.copy(poG(x,z));scene.add(g);
  const heap=mesh(new THREE.SphereGeometry(1.5,12,8,0,Math.PI*2,0,Math.PI/2),lam(0x8d8a86,{flatShading:true}),0,0,0,g);heap.scale.y=.75;
  for(let k=0;k<5;k++)mesh(new THREE.IcosahedronGeometry(.4,0),lam(0x9d9a94,{flatShading:true}),Math.sin(k*1.3)*.9,.35,Math.cos(k*1.3)*.9,g);
  mesh(new THREE.CylinderGeometry(.05,.05,3.2,6),lam(0xdddddd),1.3,1.6,0,g);
  const flag=new THREE.Mesh(new THREE.PlaneGeometry(1.1,.7),new THREE.MeshLambertMaterial({color:C.c,side:THREE.DoubleSide,emissive:C.c,emissiveIntensity:.25}));flag.position.set(1.86,2.85,0);g.add(flag);
  const sign=new THREE.Mesh(new THREE.CircleGeometry(.42,20),new THREE.MeshBasicMaterial({map:poSignTex(i),side:THREE.DoubleSide}));sign.position.set(1.3,3.65,0);g.add(sign);
  return{g,heap,flag,sign,i,x,z,dug:false,wob:0,col:addCol(x,z,1.2)}});
 // épreuve 2 : les empreintes du premier pas, et les nuages de poussière qui les cachent
 {const pm=new THREE.MeshBasicMaterial({map:poPrintTex(),transparent:true,color:0x9ff3ff,depthWrite:false,opacity:.0});POW.printM=pm;
  for(let k=0;k<POW.TR.length-1;k++){const[a,b]=POW.TR[k],[c,e]=POW.TR[k+1];const L=Math.hypot(c-a,e-b),n=Math.floor(L/1.4),yaw=Math.atan2(c-a,e-b);
   for(let j=0;j<n;j++){const u=j/n,side=j%2?.3:-.3;const x=a+(c-a)*u+Math.cos(yaw)*side,z=b+(e-b)*u-Math.sin(yaw)*side;const p=new THREE.Mesh(new THREE.PlaneGeometry(.42,.8),pm);
    p.rotation.set(-Math.PI/2,0,yaw);p.position.set(x,H(x,z)+.07,z);scene.add(p);POW.prints.push(p)}}}
 POW.clouds=[1,2,3].map((k,i)=>{const[x,z]=POW.TR[k];const g=new THREE.Group();g.position.copy(poG(x,z));scene.add(g);g.visible=false;
  const puffs=[];for(let j=0;j<7;j++){const s=new THREE.Mesh(new THREE.SphereGeometry(1.2+(j%3)*.3,10,8),new THREE.MeshLambertMaterial({color:0xa6a29a,transparent:true,opacity:.85,flatShading:true}));
   s.position.set(Math.sin(j*1.7)*1.3,1+Math.abs(Math.cos(j*2.3))*1.2,Math.cos(j*1.7)*1.3);g.add(s);puffs.push(s)}
  return{g,puffs,i,x,z,asking:false,pop:0}});
 {const[x,z]=POW.PLQ;const g=new THREE.Group();g.position.copy(poG(x,z));scene.add(g);g.visible=false;
  const heap=mesh(new THREE.SphereGeometry(1.4,12,8,0,Math.PI*2,0,Math.PI/2),lam(0x8d8a86,{flatShading:true}),0,0,0,g);heap.scale.y=.8;
  const pq=poPlaqueObj();pq.position.set(0,.9,0);pq.rotation.x=-.3;g.add(pq);pq.visible=false;
  const ring=new THREE.Mesh(new THREE.RingGeometry(1.8,2.3,28),glowM(0x9ff3ff,.5));ring.rotation.x=-Math.PI/2;ring.position.y=.08;g.add(ring);
  POW.plq={g,heap,pq,ring,x,z,asking:false}}
 // épreuve 3 : le Poussinet qui s’est sauvé avec le sismomètre
 {POKM=makePoussieron({col:0xd3cdc0,col2:0xbbb3a5});POKM.g.visible=false;scene.add(POKM.g);const se=poSeismoObj();se.scale.setScalar(.8);POKM.addStuck(se,0,1.2);POKM.seis=se}
 // session 2 : trois trampolines lunaires autour du cratère, couverts de poussière
 POW.pads=[0,1,2].map(i=>{const a=i*Math.PI*2/3+.5;const x=ax+Math.sin(a)*8.5,z=az+Math.cos(a)*8.5;const g=new THREE.Group();g.position.copy(poG(x,z));scene.add(g);g.visible=false;
  mesh(new THREE.CylinderGeometry(1.7,1.9,.5,16),lam(0x5d5a86),0,.25,0,g);
  const spring=new THREE.Group();g.add(spring);for(let k=0;k<4;k++){const r=mesh(new THREE.TorusGeometry(1.1-k*.12,.07,6,18),lam(0xdddddd),0,.55+k*.2,0,spring);r.rotation.x=Math.PI/2}
  const top=mesh(new THREE.CylinderGeometry(1.5,1.5,.18,18),lam(0x52d36b,{emissive:0x143a1a}),0,1.35,0,spring);
  const ring=new THREE.Mesh(new THREE.RingGeometry(1.9,2.4,28),glowM(0x52d36b,.5));ring.rotation.x=-Math.PI/2;ring.position.y=.08;g.add(ring);
  const dust=mesh(new THREE.SphereGeometry(1.8,12,8,0,Math.PI*2,0,Math.PI/2),lam(0x8d8a86,{flatShading:true}),0,.4,0,g);dust.scale.y=.8;
  return{g,spring,top,ring,dust,i,x,z,y:g.position.y,asking:false,sq:0}});
 // phase 1 : la bande qui montre où il va foncer
 {const s=new THREE.Mesh(new THREE.PlaneGeometry(2.2,14),glowM(0xff5a4f,.35));s.geometry.translate(0,-7,0);s.geometry.rotateX(-Math.PI/2);scene.add(s);s.visible=false;POW.stripe=s}
}
const poAC=()=>poG(POW.A[0],POW.A[1]);
const poSiteW=o=>o.getWorldPosition(new THREE.Vector3());

/* ---------- Épreuve 1 : le miroir laser et les messages radio de la Terre ---------- */
function poMsgFor(i){
 const C=PO_COL[i],a=AGE();
 if(a<=5)return{txt:`${C.dot} Le drapeau ${C.n.toUpperCase()}`,say:`Va au drapeau ${C.n} !`,auto:true,short:`le drapeau ${C.n} ${C.dot}`};
 if(a<=6)return{txt:`Va au drapeau ${C.n}.`,say:`Va au drapeau ${C.n}.`,auto:true,short:`le drapeau ${C.n}`};
 if(a<=8)return{txt:`Le morceau de miroir est sous le tas du drapeau ${C.n}, celui avec ${C.sn}.`,say:`Le morceau de miroir est sous le tas du drapeau ${C.n}, celui avec ${C.sn}.`,auto:false,short:'relis le message radio de la Terre'};
 const others=PO_COL.filter((x,k)=>k!==i&&!POW.mounds[k].dug);const no=others.length?others[0].n:'';
 const t=pick([`Ce n’est pas le drapeau ${no}. Le morceau est sous le tas qui porte ${C.sn}.`,`Cherche le tas dont le drapeau a ${C.clue}.`,`Le morceau n’est pas près du drapeau ${no}. Il est sous le drapeau qui a ${C.clue}.`]);
 return{txt:t,say:t,auto:false,short:'relis le message radio de la Terre'};
}
function poNewMsg(){const left=POW.mounds.filter(m=>!m.dug);if(!left.length)return;const m=pick(left);POC.target=m.i;POC.msg=poMsgFor(m.i);POC.wrong=0;POC.shown=false}
function poOpenMsg(){
 if(!POC.msg)poNewMsg();const it=POC.msg;if(!it)return;const wait=it.auto?Math.min(4200,1400+it.say.length*50):Math.min(6000,1800+it.txt.length*35);POC.shown=true;
 const md=openModal(`<div class="card radio2"><div class="ctop"><span class="tag">📻 Message de la Terre · morceau ${POT.mir+1}/3</span><button class="say" id="rSay" aria-label="Écouter">🔊</button></div>
  <h2>Où est le morceau de miroir ?</h2><div class="rmsg">« ${esc(it.txt)} »</div><p class="instr">${it.auto?'Écoute bien…':'Lis-le bien. Tu peux toucher 🔊 pour l’écouter.'}</p>
  <div class="btns"><button class="btn main" id="rOk" disabled>J’ai lu ! ✓</button></div></div>`,'radio2');
 if(it.auto)speak(it.say);else speak('Un message radio de la Terre ! Lis-le.');md.querySelector('#rSay').onclick=()=>speak(it.say);
 setTimeout(()=>{const b=md.querySelector('#rOk');if(b)b.disabled=false},wait);
 md.querySelector('#rOk').onclick=()=>{SFX.tap();closeModal();say(it.auto?it.say+' Frappe le tas de poussière avec ton épée !':'Va au bon tas de poussière et frappe-le avec ton épée !');setObjective()};
}
function poMoundHit(m){
 if(!m||m.dug||POC.asking||poTrial()!==1)return;
 if(!POC.shown){poOpenMsg();return}
 m.wob=1;MSFX.fluff();burst(m.g.position.clone().add(poV(0,1,0)),0xa6a29a,30,5);
 if(m.i!==POC.target){POC.wrong++;MSFX.sneeze();floatText(pick(['Atchoum !','Juste de la poussière !','Bêêê !']),m.g.position.clone().add(poV(0,3.4,0)),'#fff');
  say(POC.wrong>=2?'Juste de la poussière ! Écoute le message : '+POC.msg.say:'Atchoum ! Ce n’est que de la poussière. Relis le message radio de la Terre !');return}
 POC.asking=true;MSFX.laser();SFX.ok();const n=POT.mir;
 const shard=poMirrorObj();shard.scale.setScalar(.45);shard.position.copy(m.g.position).add(poV(0,2.2,0));scene.add(shard);POC.shard=shard;
 burst(shard.position.clone(),0xcfe9ff,40,6);floatText('Un morceau !',m.g.position.clone().add(poV(0,4,0)),'#cfe9ff');
 say(n===0?'Tu as trouvé un morceau du miroir laser ! Il est plein de petits miroirs ronds. Réponds pour le garder.':'Encore un morceau du miroir ! Une question pour le garder.');
 setTimeout(()=>poAsk({kind:'m',title:`🪞 Morceau de miroir ${n+1}/3`},()=>{POC.asking=false;m.dug=true;POT.mound[m.i]=true;POT.mir++;save();
  if(POC.shard){scene.remove(POC.shard);POC.shard=null}SFX.crystal();burst(m.g.position.clone().add(poV(0,2,0)),0xcfe9ff,40,6);m.g.visible=false;m.col.off=true;
  if(POT.mir>=3){POC.msg=null;poLaser()}else{poNewMsg();say(`Le morceau est rangé ! Encore ${3-POT.mir} morceau${3-POT.mir>1?'x':''}. Un nouveau message radio arrive…`);setTimeout(()=>{if(poTrial()===1&&state==='play'&&!POC.asking&&$('modal').classList.contains('hide'))poOpenMsg()},2600)}
  setObjective()}),1300);
}
function poLaser(){// le miroir est réparé : un laser part de la Terre, rebondit sur le miroir et repart (petit film)
 POW.objs.mir.visible=true;POC.laser=9;MSFX.laser();
 const M=poSiteW(POW.objs.mir),e=new THREE.Vector3(-420,230,-760).normalize(),sd=poV(e.z,0,-e.x).normalize();
 const give=()=>monGiveCrystal(PO,0,M.clone().add(poV(0,2,0)),'Épreuve 2 : suis les empreintes du premier pas, vers l’ouest. Souffle les nuages de poussière qui les cachent !');
 say('Le miroir laser est réparé ! Regarde : des savants, sur la Terre, envoient un rayon laser sur ce miroir. La lumière rebondit et revient sur la Terre en 2 secondes et demie : ça leur dit où est la Lune !');
 if(state!=='play'||film.on){POC.laser=6;bigText('Laser !');setTimeout(give,5200);return}
 playFilm([{d:6.5,on(){bigText('Laser !');setTimeout(()=>MSFX.laser(),1500);setTimeout(()=>MSFX.laser(),3500)},upd(k,dt){if(Math.random()<dt*10)burst(M.clone().add(poV(0,.3,0)),0x6dff8a,6,3)},
  cam:k=>[M.clone().addScaledVector(e,-7).addScaledVector(sd,4).add(poV(0,2.5,0)),M.clone().addScaledVector(e,4+k*40)],snap:true}],()=>{POC.laser=Math.max(POC.laser,1.5);give()});
}

/* ---------- Épreuve 2 : les empreintes, les nuages de poussière et la plaque ---------- */
const poCloudNext=()=>POW.clouds.find(c=>!POT.cloud[c.i])||null;
let poStuckKid=null;
function poCloudHit(c){
 if(!c||c.asking||POT.cloud[c.i]||poTrial()!==2)return;const k=c.i;
 c.asking=true;c.pop=1;MSFX.sneeze();MSFX.fluff();burst(c.g.position.clone().add(poV(0,1.5,0)),0xa6a29a,60,7);floatText('Pfffou !',c.g.position.clone().add(poV(0,4,0)),'#fff');
 if(k===1){// le gag : un Poussinet saute sur ton casque et s’y colle !
  c.asking=false;POT.cloud[k]=true;save();poKidOnHead();setObjective();return}
 say(k===0?'Pfffou ! Le nuage s’envole… Un petit Poussinet était caché dedans ! Il lâche un mot : écris-le.':'Pfffou ! Encore un Poussinet ! Il a une question pour toi.');
 const kid=makePoussieron({col:0xd8d2c6,col2:0xc2baab});kid.g.scale.setScalar(.45);kid.g.position.copy(c.g.position);scene.add(kid.g);c.kid=kid;MSFX.baah();
 setTimeout(()=>poAsk(k===0?{kind:'sp',title:'👣 Le Poussinet a un mot : écris-le'}:{kind:'m',title:'👣 La question du Poussinet'},()=>{c.asking=false;POT.cloud[k]=true;save();
  if(c.kid){const K=c.kid;K.jv=6;K.jy=.01;MSFX.baah();setTimeout(()=>{scene.remove(K.g)},1600);c.kidBye=1}
  say(poCloudNext()?'Le Poussinet saute de joie ! Suis les empreintes jusqu’au nuage suivant.':'Plus de nuages ! Au bout des empreintes, il y a un tas de poussière. Frappe-le !');setObjective()}),1300);
}
function poKidOnHead(){
 const kid=makePoussieron({col:0xd8d2c6,col2:0xc2baab});kid.g.scale.setScalar(.32);kid.g.position.set(0,.42,0);hero.head.add(kid.g);poStuckKid={K:kid,t:0,jumps:0,ground:true};
 MSFX.stick();MSFX.baah();floatText('Collé !',me.p.clone().add(poV(0,3,0)),'#fff');
 say('Bêêê ! Un Poussinet a sauté sur ton casque… et il est COLLÉ ! Hi hi ! Saute deux fois pour le faire tomber !');setTimeout(()=>MSFX.haha&&MSFX.haha(),900);
}
function poKidHeadUpd(dt,t){
 const S=poStuckKid;if(!S)return;S.t+=dt;S.K.anim(dt,t,{happy:1,baa:Math.sin(t*3)>.8});S.K.g.rotation.y=Math.sin(t*2)*.5;
 if(Math.random()<dt*.4)MSFX.baah();
 if(!me.ground&&S.ground){S.jumps++;MSFX.stick()}S.ground=me.ground;
 if(S.jumps>=2||S.t>14){hero.head.remove(S.K.g);const K=S.K;poStuckKid=null;scene.add(K.g);K.g.position.copy(me.p).add(poV(0,2.2,0));K.g.scale.setScalar(.45);K.jv=5;K.jy=.01;
  burst(me.p.clone().add(poV(0,2.2,0)),0xd8d2c6,30,5);floatText('Plop !',me.p.clone().add(poV(0,3.2,0)),'#fff');MSFX.baah();
  say('Plop ! Le Poussinet est tombé… il rigole et il s’en va en roulant. Continue sur les empreintes !');setTimeout(()=>scene.remove(K.g),2200);POW.flyKid=K}
}
function poPlaqueHit(){
 const P=POW.plq;if(!P||P.asking||POT.plaque||poTrial()!==2||poCloudNext())return;P.asking=true;
 MSFX.fluff();burst(P.g.position.clone().add(poV(0,1,0)),0xa6a29a,50,6);P.heap.visible=false;P.pq.visible=true;SFX.unlock();floatText('La plaque !',P.g.position.clone().add(poV(0,3,0)),'#9ff3ff');
 const old=AGE()>=9,yr=+String(today()).slice(0,4)||2026;
 const plaque='« Ici, des humains venus de la planète Terre ont marché sur la Lune pour la première fois. Juillet 1969. Nous sommes venus en paix. »';
 say('La plaque des astronautes ! Écoute ce qui est écrit : ici, des humains venus de la planète Terre ont marché sur la Lune pour la première fois. Juillet 1969. Nous sommes venus en paix.');
 const M=old?{txt:`${yr} − 1969`,say:`Les premiers pas sur la Lune, c’était en 1969. Nous sommes en ${yr}. Il y a combien d’années ?`,ans:yr-1969,full:`${yr} moins 1969, ça fait ${yr-1969} ans !`,cid:'ext'}
  :{txt:'En quelle année ?',say:'Lis la plaque : en quelle année les astronautes ont-ils marché sur la Lune ? Écris l’année.',ans:1969,full:'En 1969 ! Les premiers pas sur la Lune, c’était en juillet 1969.',cid:'ext'};
 setTimeout(()=>poAsk({kind:'m',M,intro:plaque,title:'📜 La plaque du premier pas'},()=>{P.asking=false;POT.plaque=true;save();P.g.visible=false;POW.objs.pq.visible=true;SFX.crystal();
  monGiveCrystal(PO,1,P.g.position.clone().add(poV(0,2,0)),'La plaque retourne sur le pied du module ! Épreuve 3 : un Poussinet s’est sauvé avec le sismomètre, vers l’est. Attrape-le avec ton épée !');setObjective()}),5600);
}
function poCloudsUpd(dt,t){
 const on=poTrial()===2;POW.printM.opacity=on?.35+Math.sin(t*3)*.15:0;
 for(const c of POW.clouds){
  if(c.kid){const K=c.kid;K.anim(dt,t,{happy:1,hop:c.kidBye?0:3,baa:Math.sin(t*4)>.7});if(c.kidBye){c.kidBye+=dt;K.g.position.y+=dt*1.5;K.g.position.x+=dt*3}K.g.rotation.y=Math.atan2(me.p.x-K.g.position.x,me.p.z-K.g.position.z);
   if(c.kidBye>1.6){c.kid=null}}
  if(c.pop>0){c.pop=Math.max(0,c.pop-dt*1.2);c.g.scale.setScalar(1+(1-c.pop)*1.5);c.puffs.forEach(p=>p.material.opacity=.85*c.pop);if(c.pop<=0)c.g.visible=false;continue}
  c.g.visible=on&&!POT.cloud[c.i];if(!c.g.visible)continue;c.g.scale.setScalar(1);c.puffs.forEach((p,j)=>{p.material.opacity=.85;p.position.y=1+Math.abs(Math.cos(j*2.3))*1.2+Math.sin(t*1.5+j)*.15})}
 const P=POW.plq;if(P){P.g.visible=(on||P.asking)&&!POT.plaque;P.ring.material.opacity=poCloudNext()?.15:.4+Math.sin(t*5)*.15}
 if(POW.flyKid){const K=POW.flyKid;K.anim(dt,t,{happy:1,roll:6});K.g.position.x+=dt*3}
}

/* ---------- Épreuve 3 : le Poussinet au sismomètre ---------- */
const poKidSpd=()=>AGE()<=6?3.2:AGE()<=8?4:4.6;
function poKidHit(){
 if(POK.asking||poTrial()!==3||POT.kid>=3)return;POK.asking=true;const n=POT.kid;
 POKM.shake=1;POKM.sq=1;MSFX.baah();MSFX.fluff();SFX.hit();burst(POK.p.clone().add(poV(0,1.5*POK.scale,0)),0xd3cdc0,40,6);floatText(pick(['Bêêê !','Pouf !','Touché !']),POK.p.clone().add(poV(0,3.5,0)),'#fff');
 say(n===0?'Touché ! Le Poussinet perd un peu de poussière. Réponds pour le calmer !':n===1?'Encore touché ! Il rapetisse. Une question !':'Dernier coup ! Le sismomètre se décolle… Une dernière question !');
 setTimeout(()=>poAsk(n===1?{kind:'sp',title:`📡 Le Poussinet ${n+1}/3 : écris le mot`}:{kind:'m',title:`📡 Le Poussinet ${n+1}/3`},()=>{POK.asking=false;POT.kid=n+1;save();POK.scale=[1.25,1,.8,.6][POT.kid];
  if(POT.kid>=3){POKM.seis.visible=false;POW.objs.se.visible=true;SFX.crystal();burst(POK.p.clone().add(poV(0,2,0)),0xd8a93a,50,6);
   say('Le sismomètre est libre ! Il retourne près du module. Il écoute les tremblements de la Lune… RRRR ! Tu entends ? C’est Poussiéron qui ronfle dans son cratère !');MSFX.quake&&MSFX.quake();camShake=.4;
   setTimeout(()=>monGiveCrystal(PO,2,POW.site.position.clone().add(poV(-4.5,2,2.5)),''),3600)}
  else{POK.v.set(0,0,0);say(`Il file en rebondissant ! Rattrape-le : encore ${3-POT.kid} coup${3-POT.kid>1?'s':''} d’épée.`)}
  setObjective()}),1300);
}
function poKidUpd(dt,t){
 const on=poTrial()===3||POK.asking;const K=POKM;if(!K)return;K.g.visible=on||(POT.kid>=3&&!PO.s.friend&&PO.s.film&&poNear(POW.CH,60));if(!K.g.visible)return;
 if(POT.kid>=3&&!POK.asking){K.seis.visible=false;K.anim(dt,t,{happy:1,hop:3});K.g.position.copy(POK.p);K.g.scale.setScalar(.6*1.4);return}
 K.seis.visible=true;const s=POK.scale||[1.25,1,.8,.6][POT.kid];
 if(POK.p.lengthSq()<1){POK.p.copy(poG(POW.CH[0],POW.CH[1]))}
 if(!POK.asking&&state==='play'){
  const dx=POK.p.x-me.p.x,dz=POK.p.z-me.p.z,d=Math.hypot(dx,dz);let ax=0,az=0;
  if(d<9&&d>.01){ax=dx/d;az=dz/d}else{POK.t+=dt;ax=Math.sin(POK.t*.4)*.5;az=Math.cos(POK.t*.3)*.5}
  const hx=POK.p.x-POW.CH[0],hz=POK.p.z-POW.CH[1],hr=Math.hypot(hx,hz);if(hr>14){ax-=hx/hr*1.6;az-=hz/hr*1.6}
  const sp=d<9?poKidSpd():1.2;POK.v.x+=(ax*sp-POK.v.x)*Math.min(1,dt*2.5);POK.v.z+=(az*sp-POK.v.z)*Math.min(1,dt*2.5);
  POK.p.x+=POK.v.x*dt;POK.p.z+=POK.v.z*dt;POK.p.y=H(POK.p.x,POK.p.z);
  // il rebondit au ralenti (gravité lunaire)
  POK.vy-=4*dt;POK.air+=POK.vy*dt;if(POK.air<=0){POK.air=0;POK.vy=d<9?3.2:1.6;K.sq=.6}
  if(d<5&&Math.random()<dt*.6)MSFX.baah();
 }
 K.g.position.copy(POK.p);K.g.position.y+=POK.air;K.g.scale.setScalar(s*1.4);
 const sp=Math.hypot(POK.v.x,POK.v.z);if(sp>.3)K.g.rotation.y=Math.atan2(POK.v.x,POK.v.z);
 K.anim(dt,t,{roll:sp>2.5?sp*1.5:0,walk:sp>.3&&sp<=2.5,happy:POK.asking,baa:POK.asking});
}

/* ---------- Le film d’annonce (~21 s) ---------- */
let poFilmX=null;
function poussieronIntro(){
 const v=poV;const C=POM;const S=POW.site.position.clone();const F=poG(POW.FV[0],POW.FV[1]);
 const toS=v(S.x-F.x,0,S.z-F.z).normalize();const sd=v(toS.z,0,-toS.x);
 const BP=F.clone().addScaledVector(toS,3).add(v(0,2.3,0));
 const IN=S.clone().addScaledVector(sd,-22);IN.y=H(IN.x,IN.z);const OUT=poG(POW.A[0],POW.A[1]);
 const MIR=poSiteW(POW.objs.mir),PQ=poSiteW(POW.objs.pq),SE=poSiteW(POW.objs.se);
 POW.objs.mir.visible=true;POW.objs.pq.visible=true;POW.objs.se.visible=true;
 C.g.visible=false;C.g.scale.setScalar(.7);C.clearStuck();C.jy=0;C.jv=0;C.g.position.copy(IN);
 const bipAnt=bip.children[3];let stuckBip=false,popped=false,roll=0;
 const stickAt=(obj,pos,a,b)=>{obj.visible=false;const m=obj===POW.objs.mir?poMirrorObj():obj===POW.objs.pq?poPlaqueObj():poSeismoObj();m.scale.setScalar(.5);C.addStuck(m,a,b);MSFX.stick();burst(pos,0xcfe9ff,26,4);floatText('Blop !',pos.clone().add(v(0,2,0)),'#fff')};
 poFilmX={done:false};
 playFilm([
  {d:5,on(){say('Bip : « Regarde, chevalier ! C’est ici que des astronautes ont marché sur la Lune pour la première fois, en 1969 ! Leurs empreintes sont encore là ! »');MSFX.bipr&&MSFX.bipr()},
   upd(k,dt){const t=performance.now()/1000;bip.position.copy(BP).add(v(0,Math.abs(Math.sin(t*5))*.15,0))},
   cam:k=>{const a=Math.atan2(toS.x,toS.z)+Math.PI+.5-k*.6;return[S.clone().add(v(Math.sin(a)*12,5-k*1.5,Math.cos(a)*12)),S.clone().add(v(0,1.5,0))]},snap:true},
  {d:4,on(){MSFX.roll();C.g.visible=true;say('Oh ! Une petite boule de poussière qui roule… elle grossit… elle grossit… BÊÊÊ ! Un mouton ?! Un mouton de poussière !');setTimeout(()=>{MSFX.baa();bigText('Poussiéron !')},2600)},
   upd(k,dt){const t=performance.now()/1000;const to=S.clone().addScaledVector(sd,-7);const d=to.clone().sub(C.g.position);d.y=0;if(d.length()>.3)C.g.position.addScaledVector(d.normalize(),Math.min(d.length(),dt*6));C.g.position.y=H(C.g.position.x,C.g.position.z);
    C.g.scale.setScalar(lerp(.7,1.8,Math.min(1,k*1.3)));C.g.rotation.y=Math.atan2(sd.x,sd.z);C.anim(dt,t,{roll:k<.65?7:0,baa:k>.65,happy:k>.65});bip.position.copy(BP);
    if(Math.random()<dt*8)burst(C.g.position.clone().add(v(0,.3,0)),0xa6a29a,4,2)},
   cam:k=>[S.clone().addScaledVector(sd,-1).addScaledVector(toS,-9).add(v(0,3,0)),C.g.position.clone().add(v(0,1.6,0))],snap:true},
  {d:4.5,on(){MSFX.roll();say('Il roule partout… et tout se colle sur sa laine ! BLOP, le miroir laser ! BLOP, la plaque ! BLOP, le sismomètre !');
    setTimeout(()=>stickAt(POW.objs.mir,MIR,.6,.3),900);setTimeout(()=>stickAt(POW.objs.pq,PQ,-1.2,.5),2100);setTimeout(()=>stickAt(POW.objs.se,SE,2.4,.1),3300)},
   upd(k,dt){const t=performance.now()/1000;const a=k*Math.PI*1.6-Math.PI*.5;const to=S.clone().add(v(Math.sin(a)*5.5,0,Math.cos(a)*5.5));C.g.position.lerp(to,Math.min(1,dt*3));C.g.position.y=H(C.g.position.x,C.g.position.z);
    C.g.rotation.y=a+Math.PI/2;C.anim(dt,t,{roll:8});bip.position.copy(BP);if(Math.random()<dt*6)burst(C.g.position.clone().add(v(0,.3,0)),0xa6a29a,4,2)},
   cam:k=>[S.clone().addScaledVector(toS,-12).add(v(0,7,0)),S.clone().add(v(0,1,0))],snap:true},
  {d:4.8,on(){say('Et là… il roule sur Bip ! Bip est COLLÉ sur sa laine, la tête en bas ! « Au secours, je tourne ! »');MSFX.baa();
    setTimeout(()=>{stuckBip=true;MSFX.stick();floatText('Collé !',BP.clone().add(v(0,1.2,0)),'#fff')},1000);setTimeout(()=>MSFX.haha&&MSFX.haha(),2000);
    setTimeout(()=>{popped=true;stuckBip=false;MSFX.plop?MSFX.plop():MSFX.pop();bipAnt.visible=false;const am=new THREE.Mesh(new THREE.SphereGeometry(.18,10,8),glowM(0x38d9f5));C.addStuck(am,1.4,.9);floatText('POP !',C.g.position.clone().add(v(0,4,0)),'#fff')},3600)},
   upd(k,dt){const t=performance.now()/1000;const to=BP.clone().addScaledVector(toS,1.5);to.y=H(to.x,to.z);const d=to.clone().sub(C.g.position);d.y=0;if(d.length()>.4)C.g.position.addScaledVector(d.normalize(),Math.min(d.length(),dt*5));C.g.position.y=H(C.g.position.x,C.g.position.z);
    C.anim(dt,t,{roll:stuckBip?5:popped?0:4,happy:popped});
    if(stuckBip){roll+=dt*5;const c=C.g.position.clone().add(v(0,1.15*1.8,0));bip.position.copy(c).add(v(Math.sin(roll)*2,Math.cos(roll)*2,0));bip.rotation.z=roll+Math.PI}
    else if(popped){bip.rotation.z=0;bip.position.lerp(BP.clone().add(v(0,.6,0)),Math.min(1,dt*3))}else bip.position.copy(BP)},
   cam:k=>{const m=BP.clone().lerp(C.g.position,.5);return[m.clone().addScaledVector(sd,8).add(v(0,1.8,0)),m.add(v(0,.6,0))]},snap:true},
  {d:3.6,on(){MSFX.baa();say('Bip : « Mon antenne ! Elle est restée collée ! » Poussiéron file vers son cratère, au sud… et les objets tombent en route ! Épreuve 1 : écoute les messages radio de la Terre.')},
   upd(k,dt){const t=performance.now()/1000;const d=OUT.clone().sub(C.g.position);d.y=0;C.g.position.addScaledVector(d.normalize(),dt*9);C.g.position.y=H(C.g.position.x,C.g.position.z);C.g.rotation.y=Math.atan2(d.x,d.z);C.anim(dt,t,{roll:9});
    bip.position.copy(BP).add(v(0,Math.abs(Math.sin(t*9))*.2,0));if(Math.random()<dt*8)burst(C.g.position.clone().add(v(0,.3,0)),0xa6a29a,4,2)},
   cam:k=>[S.clone().addScaledVector(toS,-6).add(v(0,6,0)),C.g.position.clone().add(v(0,2,0))]}
 ],()=>{poFilmX=null;bip.rotation.z=0;PO.s.film=true;save();PO.start();setObjective();
  setTimeout(()=>{if(state==='play'&&!cut&&poTrial()===1&&$('modal').classList.contains('hide'))poOpenMsg()},900)});
}
PO.ready=()=>IS_MOON&&WS.intro&&monAfter(PH)&&!tour.on&&!boss.on&&!cine.on;
PO.intro=()=>poussieronIntro();

/* ---------- Placement selon l’avancée ---------- */
function poPlace(){
 if(!IS_MOON)return;const C=POM;C.g.scale.setScalar(1.8);C.stars.visible=false;C.jy=0;C.jv=0;C.clearStuck();
 if(!PO.s.film){C.g.visible=false;return}
 C.g.visible=true;const L=POW.lair;const p=new THREE.Vector3(L.front[0],0,L.front[1]);
 if(PO.s.friend){p.addScaledVector(L.fwd,3).add(new THREE.Vector3(L.fwd.z*4,0,-L.fwd.x*4));C.g.scale.setScalar(1.2)}
 else{const am=new THREE.Mesh(new THREE.SphereGeometry(.18,10,8),glowM(0x38d9f5));C.addStuck(am,1.4,.9)}
 p.y=H(p.x,p.z);C.g.position.copy(p);C.g.rotation.y=Math.atan2(L.fwd.x,L.fwd.z);
}
function poObjs(){if(!IS_MOON)return;const o=POW.objs;o.mir.visible=POT.mir>=3||PO.s.friend||!PO.s.film;o.pq.visible=POT.plaque||PO.s.friend||!PO.s.film;o.se.visible=POT.kid>=3||PO.s.friend||!PO.s.film}
PO.start=()=>{
 if(!IS_MOON)return;const L=POW.lair;
 POW.mounds.forEach(m=>{m.dug=!!POT.mound[m.i];m.g.visible=!m.dug;m.col.off=m.dug||!PO.s.film||PO.s.friend});
 POC.asking=false;POC.msg=null;POC.shown=false;POC.laser=0;if(poTrial()===1)poNewMsg();
 POW.clouds.forEach(c=>{c.asking=false;c.pop=0;c.g.visible=false;if(c.kid){scene.remove(c.kid.g);c.kid=null}});
 if(POW.plq){POW.plq.asking=false;POW.plq.heap.visible=true;POW.plq.pq.visible=false}
 POK.asking=false;POK.p.set(0,0,0);POK.v.set(0,0,0);POK.air=0;POK.vy=0;POK.scale=[1.25,1,.8,.6][Math.min(3,POT.kid)];
 POW.pads.forEach(p=>{p.asking=false;p.dust.visible=!POT.pad[p.i]});
 poClearFight();poObjs();
 if(PO.s.friend)L.openDoor(true);else L.close();L.setSlots(monCrys(PO));
 poPlace();
};
PO.busy=()=>!!(POC.asking||POW.clouds.some(c=>c.asking)||(POW.plq&&POW.plq.asking)||POK.asking||POW.pads.some(p=>p.asking));

/* ---------- Session 1 : cibles, carnet, mini-carte ---------- */
PO.trials=()=>[
 {d:PO.s.crys[0],e:'🪞',t:'Le miroir laser : lis les messages radio de la Terre et trouve les 3 morceaux sous les tas de poussière',p:`${POT.mir}/3`},
 {d:PO.s.crys[1],e:'👣',t:'Les empreintes du premier pas : souffle les nuages de poussière et retrouve la plaque',p:`${POT.cloud.filter(Boolean).length+(POT.plaque?1:0)}/4`},
 {d:PO.s.crys[2],e:'📡',t:'Le sismomètre : attrape le Poussinet qui s’est sauvé avec (3 coups d’épée)',p:`${POT.kid}/3`}];
PO.target=()=>{
 const tr=poTrial();
 if(tr===1){if(POT.mir>=3)return[POW.SITE[0],POW.SITE[1],'Épreuve 1 : regarde le rayon laser qui part vers la Terre !'];if(!POC.shown||!POC.msg)return[POW.SITE[0],POW.SITE[1],'Épreuve 1 : va au site du premier pas : un message radio de la Terre arrive'];
  const m=POW.mounds[POC.target];return[POW.SITE[0],POW.SITE[1],`Épreuve 1 : ${POC.msg.auto?'va au '+POC.msg.short:'le message de la Terre : « '+POC.msg.txt+' »'} (${POT.mir}/3)`]}
 if(tr===2){const c=poCloudNext();if(c)return[c.x,c.z,`Épreuve 2 : suis les empreintes et souffle le nuage de poussière (${POT.cloud.filter(Boolean).length}/3)`];
  return[POW.PLQ[0],POW.PLQ[1],'Épreuve 2 : au bout des empreintes, frappe le tas de poussière']}
 if(tr===3){const p=POK.p.lengthSq()>1?POK.p:poG(POW.CH[0],POW.CH[1]);return[p.x,p.z,`Épreuve 3 : attrape le Poussinet au sismomètre avec ton épée (${POT.kid}/3)`]}
 return null;
};
const poPadNext=()=>POW.pads.find(p=>!POT.pad[p.i])||null;
PO.target2=()=>{const p=poPadNext();if(p)return[p.x,p.z,`Session 2 : dépoussière les trampolines du cratère avec ton épée (${POT.pad.filter(Boolean).length}/3)`];
 return[POW.A[0],POW.A[1],'Descends au milieu du cratère : Poussiéron t’attend !']};
PO.map=(c,tx,tz)=>{
 if(!PO.s.film)return;c.font='20px sans-serif';const tr=poTrial();
 if(tr===1)for(const m of POW.mounds)if(!m.dug)c.fillText('🏳️',tx(m.x),tz(m.z));
 if(tr===2){const cl=poCloudNext();if(cl)c.fillText('☁️',tx(cl.x),tz(cl.z));else c.fillText('📜',tx(POW.PLQ[0]),tz(POW.PLQ[1]))}
 if(tr===3)c.fillText('🐑',tx(POK.p.x||POW.CH[0]),tz(POK.p.z||POW.CH[1]));
 if(monSession(PO)===2)for(const p of POW.pads)if(!POT.pad[p.i])c.fillText('🌀',tx(p.x),tz(p.z));
 c.fillText(PO.s.friend?'😊':'🐑',tx(POW.LR[0]),tz(POW.LR[1]));
};

/* ---------- Session 2 : les trampolines à dépoussiérer ---------- */
function poPadHit(p){
 if(!p||p.asking||POT.pad[p.i])return;p.asking=true;const k0=POT.pad.filter(Boolean).length;
 SFX.hit();MSFX.fluff();burst(p.g.position.clone().add(poV(0,1.5,0)),0xa6a29a,40,5);floatText('Pfff… de la poussière !',p.g.position.clone().add(poV(0,3.5,0)),'#fff');
 say(k0===0?'Un trampoline lunaire, tout couvert de poussière ! Réponds pour le nettoyer. Sur la Lune, on rebondit très haut !':'Encore un trampoline poussiéreux ! Réponds pour le nettoyer.');
 setTimeout(()=>poAsk({kind:['m','sp','m'][k0],title:`🌀 Trampoline ${k0+1}/3`},()=>{p.asking=false;POT.pad[p.i]=true;save();p.dust.visible=false;MSFX.boingp();p.sq=1;
  burst(p.g.position.clone().add(poV(0,1.5,0)),0x52d36b,40,6);const k=POT.pad.filter(Boolean).length;
  say(k<3?`Il est propre ! Monte dessus pour essayer… BOING ! Encore ${3-k} trampoline${3-k>1?'s':''}.`:'Les trois trampolines sont prêts ! Descends au milieu du cratère : Poussiéron t’attend !');setObjective()}),1300);
}
const poPadsOn=()=>IS_MOON&&(monSession(PO)>=2||fight.on&&fight.m===PO);
const poPadNear=(p,r)=>{let b=null,bd=1e9;for(const P of POW.pads){if(!POT.pad[P.i]&&!PO.s.friend)continue;const d=Math.hypot(P.x-p.x,P.z-p.z);if(d<r&&d<bd){bd=d;b=P}}return b};
function poPadsUpd(dt,t){
 const on=poPadsOn();
 for(const P of POW.pads){P.g.visible=on;if(!on)continue;const ready=POT.pad[P.i]||PO.s.friend;P.dust.visible=!ready;P.ring.material.opacity=ready?.35+Math.sin(t*4+P.i)*.15:.12;
  P.sq=Math.max(0,P.sq-dt*2.5);P.spring.scale.y=1-Math.sin(P.sq*Math.PI)*.35;
  // le chevalier rebondit dessus (sauf en buggy)
  if(ready&&!me.car&&!cut&&state==='play'&&me.ground&&Math.hypot(me.p.x-P.x,me.p.z-P.z)<1.7&&Math.abs(me.p.y-P.y)<2){me.v.y=11.5;me.ground=false;me.p.y+=.2;P.sq=1;MSFX.boingp();
   burst(P.g.position.clone().add(poV(0,1.4,0)),0x52d36b,20,4);floatText('Boing !',me.p.clone().add(poV(0,2.6,0)),'#52d36b')}}
}

/* ---------- Coups d’épée pendant les épreuves ---------- */
PO.strike=R=>{
 if(!IS_MOON||me.monHit||fight.on)return false;const tr=poTrial();
 if(tr===1){let b=null,bd=1e9;for(const m of POW.mounds){if(m.dug)continue;const d=Math.hypot(m.x-me.p.x,m.z-me.p.z);if(d<R+1.6&&d<bd){bd=d;b=m}}if(b){me.monHit=true;poMoundHit(b);return true}}
 if(tr===2){for(const c of POW.clouds)if(!POT.cloud[c.i]&&!c.asking&&c===poCloudNext()&&Math.hypot(c.x-me.p.x,c.z-me.p.z)<R+2.4){me.monHit=true;poCloudHit(c);return true}
  const P=POW.plq;if(P&&!poCloudNext()&&!POT.plaque&&Math.hypot(P.x-me.p.x,P.z-me.p.z)<R+1.6){me.monHit=true;poPlaqueHit();return true}}
 if(tr===3&&!POK.asking){const d=Math.hypot(POK.p.x-me.p.x,POK.p.z-me.p.z);if(d<R+1.2*POK.scale+.6&&Math.abs(POK.p.y+POK.air-me.p.y)<3.5){me.monHit=true;poKidHit();return true}}
 if(monSession(PO)===2){for(const p of POW.pads)if(!POT.pad[p.i]&&!p.asking&&Math.hypot(p.x-me.p.x,p.z-me.p.z)<R+2){me.monHit=true;poPadHit(p);return true}}
 return false;
};
// l’Élan souffle aussi les nuages de poussière
PO.force=p=>{if(!IS_MOON||fight.on)return;if(poTrial()===2){const c=poCloudNext();if(c&&!c.asking&&Math.hypot(c.x-p.x,c.z-p.z)<9)poCloudHit(c)}};

/* ---------- Interactions ---------- */
if(IS_MOON){
 ITEMS.push({pos:()=>POM.g.position,r:6,icon:'🐑',label:'Poussiéron',cond:()=>!me.car&&PO.s.film&&!PO.s.friend&&!fight.on&&monSession(PO)===1.5,act:()=>{
  say(`Chut… Poussiéron fait la sieste, roulé en boule comme un gros coussin. Son cratère s’ouvrira dans ${monWaitMin(PO)} minute${monWaitMin(PO)>1?'s':''}, ou à ta prochaine visite.`);MSFX.snore()}});
 ITEMS.push({pos:()=>POM.g.position,r:6,icon:'🐑',label:'Poussiéron',cond:()=>!me.car&&PO.s.friend&&!fight.on&&!tour.on&&POM.g.visible,act:()=>{
  POM.sq=1;MSFX.baa();
  say(pick(['Poussiéron : « Bêêê ! La poussière de Lune colle à tout : elle collait aux combinaisons des astronautes ! »','Poussiéron : « Les empreintes de 1969 sont toujours là : sur la Lune, il n’y a pas de vent pour les effacer ! »','Poussiéron : « Le laser part de la Terre, rebondit sur le miroir et revient en 2 secondes et demie. Pas plus ! »','Poussiéron : « Pardon pour l’antenne de Bip… je voulais juste un câlin ! Bêêê ! »','Poussiéron : « Monte sur mes trampolines, dans mon cratère : BOING ! »']))}});
}

/* ---------- Session 2 : le combat dans le cratère, en 3 phases ---------- */
function poClearFight(){if(POW.stripe)POW.stripe.visible=false;POF.st='aim';POF.t=0;POF.air=0;POF.miss=0;POF.grow=0}
const poRad=()=>1.25*(1.8+POF.grow);
function poBounce(P,txt){// il roule sur un trampoline : BOING, un grand saut au ralenti, puis le tournis
 POF.st='bounce';POF.t=0;POF.pad=P.i;POF.from=POF.p.clone();POF.bto=poAC().lerp(POF.p,.4);P.sq=1;MSFX.boingp();burst(P.g.position.clone().add(poV(0,1.5,0)),0x52d36b,40,6);
 floatText('BOING !',POF.p.clone().add(poV(0,5,0)),'#52d36b');POF.txt=txt;if(POW.stripe)POW.stripe.visible=false;
}
function poStuckGag(){// il roule sur toi : tu es collé un instant (jamais de cœur perdu)
 const d=me.p.clone().sub(POF.p);d.y=0;if(d.lengthSq()<.01)d.set(1,0,0);d.normalize();me.v.x=d.x*9;me.v.z=d.z*9;me.v.y=4;me.ground=false;
 MSFX.stick();MSFX.baa();floatText(pick(['Collé !','Bêêê !','Plein de poussière !']),me.p.clone().add(poV(0,2.6,0)),'#fff');burst(me.p.clone().add(poV(0,1,0)),0xa6a29a,30,5);
}
const poItems=['Une chaussette !','Un caillou !','Une petite cuillère !','L’antenne de Bip !','Un bouton !','Un trombone !'];
PO.fight={
 pos:()=>POF.p,rad:()=>poRad(),
 hint:()=>fight.mode==='stun'?'Vite, frappe Poussiéron : il a le tournis !':fight.mode==='q'?'Réponds pour recharger ton épée':fight.mode==='intro'?'Poussiéron roule vers le milieu du cratère…':PO.fight.phases[fight.ph].hint,
 start(){const L=POW.lair;L.openDoor();POM.g.visible=true;POF.p.set(L.front[0],0,L.front[1]);POF.p.y=H(POF.p.x,POF.p.z);POF.introT=0;POF.air=0;POF.grow=0;POF.v.set(0,0,0);
  say('Poussiéron : « Bêêê ! Viens me faire un câlin… et reste collé avec moi pour toujours ! » Attention, il roule !',true);MSFX.baa()},
 stun(on){if(on){POF.st='stun';POF.air=0;if(POW.stripe)POW.stripe.visible=false}},
 ouch(){POM.sq=1.2;POM.shake=1;MSFX.baa();MSFX.fluff();burst(POF.p.clone().add(poV(0,2,0)),0xa6a29a,50,7);floatText(pick(poItems),POF.p.clone().add(poV(0,5,0)),'#fff');POF.grow=Math.max(0,POF.grow-.25)},
 upd(dt,t){
  if(fight.mode==='win')return;const C=POM;const sc=1.8+POF.grow;C.g.scale.setScalar(sc);
  if(fight.mode==='intro'){POF.introT+=dt;const A=poAC();const d=A.clone().sub(POF.p);d.y=0;if(d.length()>.5)POF.p.addScaledVector(d.normalize(),dt*5);POF.p.y=H(POF.p.x,POF.p.z);if(POF.introT>4)fightPhase()}
  const st=fight.mode==='stun'||fight.mode==='q';
  if(st){POF.air=Math.max(0,POF.air-dt*4)}
  C.jy=0;C.g.position.copy(POF.p);C.g.position.y+=POF.air;
  const rolling=fight.mode==='act'&&(POF.st==='charge'||POF.st==='push'&&POF.v.length()>2);
  if(!rolling&&POF.st!=='bounce')C.g.rotation.y+=angDiff(C.g.rotation.y,Math.atan2(me.p.x-POF.p.x,me.p.z-POF.p.z))*Math.min(1,dt*(st?1:4));
  C.anim(dt,t,{dizzy:st,happy:st,roll:rolling?(POF.st==='charge'?10:Math.min(10,POF.v.length()*1.5)):POF.st==='hop'?3:0,walk:fight.mode==='intro'||POF.st==='wander',baa:POF.st==='aim'&&Math.sin(t*6)>.6});
  if(st&&Math.random()<dt*.6)floatText(pick(['Bêêê…','Ça tourne…','Tout léger…']),POF.p.clone().add(poV(0,5,0)),'#fff');
  if(fight.mode==='act'&&Math.random()<dt*3&&rolling)burst(POF.p.clone().add(poV(0,.3,0)),0xa6a29a,3,2);
  // le saut du trampoline (toutes les phases)
  if(fight.mode==='act'&&POF.st==='bounce'){POF.t+=dt;const q=Math.min(1,POF.t/2.6);POF.p.lerpVectors(POF.from,POF.bto,q);POF.p.y=H(POF.p.x,POF.p.z);POF.air=Math.sin(q*Math.PI)*8;
   if(q>=1){POF.air=0;burst(POF.p.clone(),0xa6a29a,50,7);camShake=.35;SFX.land();MSFX.baa();fightStun(POF.txt||'BOING ! Il a rebondi… et il a le tournis ! Vite, frappe-le !')}}
 },
 phases:[
  {intro:'Phase 1 : Poussiéron fonce sur toi en roulant ! Place-toi derrière un trampoline vert : il va rouler dessus… et BOING !',hint:'Mets-toi derrière un trampoline : il roulera dessus',nope:'Il roule trop vite ! Fais-le passer sur un trampoline.',
   begin(){POF.st='aim';POF.t=0;POF.miss=0},again(){POF.st='aim';POF.t=0;POF.miss=0},
   upd(dt,t){
    if(POF.st==='bounce')return;POF.t+=dt;
    if(POF.st==='aim'){let tp=me.p;if(POF.miss>=2){const P=poPadNear(me.p,99);if(P)tp=poV(P.x,0,P.z)}
     POF.dir.set(tp.x-POF.p.x,0,tp.z-POF.p.z);if(POF.dir.lengthSq()<.01)POF.dir.set(1,0,0);POF.dir.normalize();
     const s=POW.stripe;s.visible=true;s.position.set(POF.p.x,POF.p.y+.15,POF.p.z);s.rotation.y=Math.atan2(POF.dir.x,POF.dir.z);s.material.opacity=.25+Math.sin(t*12)*.12;
     if(POF.t>(AGE()<=6?1.9:1.4)){POF.st='charge';POF.t=0;s.visible=false;MSFX.roll();MSFX.baa();if(POF.miss>=2&&!POF.said.ph1){POF.said.ph1=1;say('Regarde ! Il roule tout droit vers un trampoline !')}}}
    else if(POF.st==='charge'){const sp=AGE()<=6?7.5:9;POF.p.addScaledVector(POF.dir,sp*dt);POF.p.y=H(POF.p.x,POF.p.z);
     const P=poPadNear(POF.p,2.6);if(P){poBounce(P,'BOING ! Il a roulé sur le trampoline… il a le tournis ! Vite, frappe-le !');return}
     if(Math.hypot(me.p.x-POF.p.x,me.p.z-POF.p.z)<poRad()+.6&&me.p.y-POF.p.y<2.5){poStuckGag();POF.miss++;POF.grow=Math.min(.6,POF.grow+.1);POF.st='rest';POF.t=0;if(POF.miss===1)say('Bêêê ! Collé ! Cache-toi derrière un trampoline : il roulera dessus !');return}
     if(POF.t>2.6||POF.p.distanceTo(poAC())>15){POF.miss++;POF.grow=Math.min(.6,POF.grow+.1);POF.st='rest';POF.t=0}}
    else if(POF.st==='rest'){if(POF.t>.9){POF.st='aim';POF.t=0}}}},
  {intro:'Phase 2 : il a tellement roulé qu’il est devenu énorme ! Pousse-le avec ton épée ou ton Élan jusqu’à un trampoline !',hint:'Pousse Poussiéron sur un trampoline (épée ou Élan)',nope:'Pousse-le vers un trampoline !',
   begin(){POF.st='wander';POF.grow=.7;POF.v.set(0,0,0);say('Il est ÉNORME ! Il roule tout doucement… Pousse-le !')},again(){POF.st='wander';POF.v.set(0,0,0);POF.grow=.7},
   strike:R=>{if(POF.st==='bounce')return false;const d=Math.hypot(POF.p.x-me.p.x,POF.p.z-me.p.z);if(d>R+poRad()+.6)return false;poPush(10);return true},
   force:p=>{if(POF.st==='bounce')return;if(Math.hypot(POF.p.x-p.x,POF.p.z-p.z)<10)poPush(12)},
   upd(dt,t){
    if(POF.st==='bounce')return;const A=poAC();
    if(POF.v.length()<1.5){const d=me.p.clone().sub(POF.p);d.y=0;const L=d.length();if(L>poRad()+1.5){POF.v.addScaledVector(d.normalize(),dt*2)}if(POF.v.length()>1.4)POF.v.setLength(1.4)}
    POF.v.multiplyScalar(Math.max(0,1-dt*.9));POF.p.addScaledVector(POF.v,dt);
    const r=POF.p.clone().sub(A);r.y=0;if(r.length()>15){r.setLength(15);POF.p.x=A.x+r.x;POF.p.z=A.z+r.z;POF.v.multiplyScalar(-.5)}POF.p.y=H(POF.p.x,POF.p.z);
    const P=poPadNear(POF.p,2.7);if(P&&POF.v.length()>2){poBounce(P,'BOING ! Tu l’as poussé sur le trampoline ! Il a le tournis : frappe-le !')}}},
  {intro:'Phase 3 : il rebondit de trampoline en trampoline, tout là-haut ! Saute sur un trampoline toi aussi, et frappe-le en l’air !',hint:'Saute (sur un trampoline) et frappe Poussiéron en l’air',nope:'Il est trop haut ! Saute pour le frapper en l’air.',
   begin(){POF.grow=.4;poHopNext()},again(){POF.grow=.4;poHopNext()},
   strike:R=>poAirHit(R+.4),
   upd(dt,t){
    if(POF.st==='bounce')return;POF.t+=dt;
    // en l’air, l’épée (même la Frappe-éclair) le secoue dès qu’on passe tout près de lui
    if((POF.st==='sit'||POF.st==='hop')&&me.atk>0&&poAirHit(2))return;
    if(POF.st==='hop'){const q=Math.min(1,POF.t/2.8);POF.p.lerpVectors(POF.from,POF.toP,q);POF.p.y=H(POF.p.x,POF.p.z);POF.air=1.4+Math.sin(q*Math.PI)*6;
     if(q>=1){POF.st='sit';POF.t=0;const P=POW.pads[POF.to];P.sq=1;MSFX.boingp()}}
    else if(POF.st==='sit'){POF.air=1.4+Math.abs(Math.sin(POF.t*4))*2.6;if(POF.t>(AGE()<=6?3.2:2.4))poHopNext()}
    else if(POF.st==='fall'){POF.air=Math.max(0,POF.air-dt*3.2);if(POF.air<=0){burst(POF.p.clone(),0xa6a29a,50,7);camShake=.35;SFX.land();fightStun('Pouf ! Il est retombé, tout étourdi ! Vite, frappe-le !')}}}}
 ],
 win(done){
  poClearFight();POM.sq=1.6;MSFX.baa();camShake=.5;const hp=POF.p.clone().add(poV(0,3,0));burst(hp,0xa6a29a,90,9);
  setTimeout(()=>{bigText('Gagné !');burst(hp,0xffd23d,60,7)},700);
  PO.s.friend=true;PO.s.date=today();POT.sticker=true;SAVE.stars+=25;giveCostume('ecusson1969');unlockMove('rebond',true);save();updHUD();
  say('Poussiéron (tout gêné) : « Bêêê… pardon, Chevalier ! Je voulais juste un câlin. Mais tout ce que je touche reste collé sur moi ! »',true);
  setTimeout(()=>fadeTo(()=>{if(me.car)mount(false);const A=poAC();me.p.copy(A.clone().add(poV(5,0,0)));me.p.y=H(me.p.x,me.p.z);me.v.set(0,0,0);me.yaw=-Math.PI/2;hero.g.position.copy(me.p);hero.g.rotation.y=me.yaw},()=>poRewardFilm(done)),7000);
 }
};
function poPush(sp){
 const d=POF.p.clone().sub(me.p);d.y=0;if(d.lengthSq()<.01)d.set(1,0,0);d.normalize();
 // un petit coup de pouce vers le trampoline le plus proche (plus fort pour les petits)
 const P=poPadNear(POF.p,30);if(P){const tp=poV(P.x-POF.p.x,0,P.z-POF.p.z).normalize();d.lerp(tp,AGE()<=6?.55:.3).normalize()}
 POF.v.copy(d).multiplyScalar(sp);POM.sq=.8;MSFX.fluff();MSFX.roll();floatText(pick(['Pousse !','Roule !','Hop !']),POF.p.clone().add(poV(0,5.5,0)),'#ffe14d');
}
function poAirHit(R){
 if(POF.st!=='sit'&&POF.st!=='hop'||me.ground)return false;const hc=me.p.clone().add(poV(0,1,0)),pc=POF.p.clone().add(poV(0,POF.air+1.15*(1.8+POF.grow),0));
 if(hc.distanceTo(pc)>=R+poRad())return false;
 POF.st='fall';POF.t=0;POM.shake=1;MSFX.baa();MSFX.fluff();burst(pc,0xa6a29a,50,7);floatText('Secoué !',pc.clone().add(poV(0,2.5,0)),'#fff');say('Tu l’as secoué en plein vol ! Il retombe tout doucement, au ralenti…');return true;
}
function poHopNext(){
 let n=rint(0,2);if(n===POF.to)n=(n+1)%3;POF.from=POF.p.clone();const P=POW.pads[n];POF.toP=poV(P.x,0,P.z);POF.to=n;POF.st='hop';POF.t=0;MSFX.boingp();
}
// la question de la phase (au niveau normal de l’enfant)
PO.fightAsk=onOk=>poAsk({kind:fight.ph===1?'sp':'m',title:'⚡ Recharge ton épée : réponds juste !'},onOk);
function showSticker(then){
 const c=document.createElement('canvas');c.width=c.height=256;const img=poBadgeTex().image;c.getContext('2d').drawImage(img,0,0);
 const md=openModal(`<div class="card fact friend"><div class="ctop"><span class="tag">👣 Nouveau sticker !</span><button class="say" id="sSay">🔊</button></div>
  <div class="fcard"><img src="${c.toDataURL()}" alt="Sticker du premier pas" style="width:190px;height:190px;border-radius:50%;display:block;margin:6px auto;box-shadow:0 6px 18px rgba(0,0,0,.35)">
  <h2>Le sticker du premier pas</h2><p>Juillet 1969 : pour la première fois, des astronautes marchent sur la Lune. Leurs empreintes y sont toujours !</p><p class="rew">Montre-le à tes parents ! Tu peux aussi le porter : c’est un écusson dans ta garde-robe 👕.</p></div>
  <div class="btns"><button class="btn main" id="sOk">Super ! ✓</button></div></div>`,'fcard');
 const txt='Nouveau sticker : le sticker du premier pas ! Juillet 1969 : pour la première fois, des astronautes marchent sur la Lune. Montre-le à tes parents !';
 speak(txt);md.querySelector('#sSay').onclick=()=>speak(txt);md.querySelector('#sOk').onclick=()=>{SFX.ok();closeModal();then&&then()};
}
function poRewardFilm(done){
 const v=poV;const C=POM;const A=poAC();
 const CP=A.clone().add(v(-1.5,0,0));CP.y=H(CP.x,CP.z);C.g.visible=true;C.g.position.copy(CP);C.g.rotation.y=Math.atan2(me.p.x-CP.x,me.p.z-CP.z);C.jy=0;C.jv=0;C.g.scale.setScalar(1.8);
 const bpos=()=>me.p.clone().add(v(0,2.4,1));let shook=false;
 playFilm([
  {d:5,on(){say('Poussiéron se secoue comme un chien mouillé… PFFFOUUU ! Toute la poussière s’envole !');setTimeout(()=>{shook=true;MSFX.fluff();MSFX.baa();for(let k=0;k<4;k++)burst(C.g.position.clone().add(v(0,1.5+k*.6,0)),0xa6a29a,50,8);C.clearStuck();
    bip.children[3].visible=true;floatText('Mon antenne !',bpos().add(v(0,1,0)),'#38d9f5');MSFX.bipr&&MSFX.bipr()},1800)},
   upd(k,dt){const t=performance.now()/1000;C.shake=shook?0:1;C.anim(dt,t,{happy:shook,hop:shook?3:0});C.g.scale.setScalar(shook?lerp(C.g.scale.x,1.25,Math.min(1,dt*3)):1.8);bip.position.copy(bpos()).add(v(0,Math.abs(Math.sin(t*8))*.2,0))},
   cam:k=>{const m=CP.clone().lerp(me.p,.5);return[m.clone().add(v(0,5,-10)),m.add(v(0,1.8,0))]},snap:true},
  {d:5.4,on(){SFX.power();say('Bip : « Mon antenne est revenue ! Et Poussiéron te donne un sticker : le sticker du premier pas, juillet 1969 ! » Tu gagnes aussi le coup Rebond !')},
   upd(k,dt){const t=performance.now()/1000;C.anim(dt,t,{happy:1,hop:4,baa:Math.sin(t*3)>.7});bip.position.copy(bpos())},
   cam:k=>[me.p.clone().add(v(-3.5,2.2,3.5)),me.p.clone().add(v(0,1.6,0))],snap:true},
  {d:4,on(){SFX.win();bigText('Poussiéron est ton ami !');setTimeout(()=>{MSFX.baa();burst(C.g.position.clone().add(v(0,3,0)),0xffe14d,50,6)},900)},
   upd(k,dt){const t=performance.now()/1000;C.anim(dt,t,{happy:1,hop:5});bip.position.copy(bpos())},
   cam:k=>[CP.clone().add(v(-7,4+k*2,6)),CP.clone().add(v(0,2,0))],snap:true}
 ],()=>{bip.rotation.z=0;applyCostumes();poPlace();
  showSticker(()=>showFriendCard(PO,()=>showTeaser(PO.next,()=>{done();showUnlock('rebond');
   say(WS.boss?'Poussiéron est ton ami : il broute la poussière devant son cratère, au sud. Essaie ses trampolines, et ton coup Rebond !':'Poussiéron est ton ami ! Il reste à trouver les trois cristaux de lune pour éteindre le bouclier du Capitaine Grisaille.')})))});
}

/* ---------- Mise à jour ---------- */
let poIdle=0,poSnoreT=0;
PO.upd=(dt,t)=>{
 if(!IS_MOON)return;const C=POM;
 if(POC.laser>0){POC.laser-=dt;const L=POW.objs.laser;L.visible=POC.laser>0;const e=new THREE.Vector3(-420,230,-760).normalize();const len=500;L.lookAt(poSiteW(L).addScaledVector(e,10));POW.objs.lb.scale.y=len;POW.objs.lb.position.z=len/2;POW.objs.lb.material.opacity=.45+Math.sin(t*20)*.25}
 if(film.on)return;
 const tr=poTrial();for(const m of POW.mounds){m.g.visible=!m.dug&&(tr===1||!PO.s.film);m.col.off=!m.g.visible;m.wob=Math.max(0,m.wob-dt*2);m.heap.scale.set(1+Math.sin(m.wob*20)*m.wob*.15,.75,1);m.flag.rotation.y=Math.sin(t*2+m.i)*.15}
 if(POC.shard){POC.shard.rotation.y+=dt*3;POC.shard.position.y+=Math.sin(t*4)*.004}
 poCloudsUpd(dt,t);poKidHeadUpd(dt,t);poKidUpd(dt,t);poPadsUpd(dt,t);
 // épreuve 1 : le message radio arrive dès qu’on approche du site
 if(tr===1&&POT.mir<3&&!POC.shown&&!POC.asking&&state==='play'&&!cut&&!me.car&&poNear(POW.SITE,18)&&$('modal').classList.contains('hide')&&$('quiz').classList.contains('hide'))poOpenMsg();
 if(fight.on)return;
 const L=POW.lair;if(!PO.s.friend)L.setSlots(monCrys(PO));L.glow.material.opacity=.18+Math.sin(t*3)*.08;
 if(PO.s.film&&!PO.s.friend){const se=monSession(PO);C.g.visible=true;
  if(se===1.5){C.anim(dt,t,{sleep:1});poSnoreT+=dt;if(poSnoreT>4&&poNear(POW.LR,40)){poSnoreT=0;MSFX.snore();floatText('Z z z…',C.g.position.clone().add(poV(0,4,0)),'#fff')}}
  else{C.anim(dt,t,{hop:2.5});if(Math.random()<dt*.1&&poNear(POW.LR,40)){MSFX.baa();floatText(pick(['Bêêê !','Un câlin ?','Tout colle !']),C.g.position.clone().add(poV(0,4,0)),'#fff')}}}
 else if(PO.s.friend){C.anim(dt,t,{happy:1,hop:poNear(POW.LR,25)?3:0});poIdle+=dt;if(poIdle>14&&state==='play'&&poNear(POW.LR,40)){poIdle=0;MSFX.baa();floatText(pick(['Coucou !','Bêêê !','Tout propre !']),C.g.position.clone().add(poV(0,4,0)),'#fff')}}
 // session 2 : une fois les trampolines dépoussiérés, le combat commence au milieu du cratère
 if(PO.s.film&&!PO.s.friend&&state==='play'&&!cut&&monSession(PO)===2&&!poPadNext()&&!me.car&&poNear(POW.A,12))fightStart(PO);
};

/* ---------- Boss du jour : Poussiéron rejoint les boss de la Lune (à tour de rôle) ---------- */
PO.daily={n:'Poussiéron',e:'🐑',ball:0xd9d2c3,
 hello:'Poussiéron : « Bêêê ! Aujourd’hui, c’est moi le boss du jour ! » Frappe-le quand il a le tournis !',
 stun:['Poussiéron a le tournis ! Vite, frappe !','Il est tout étourdi ! Maintenant !','Bêêê… il tourne ! Vas-y !'],win:'Poussiéron se secoue et fait une pluie de poussière : « Bêêê ! Bien joué, Chevalier ! »',
 hitT:'Frappe Poussiéron, il a le tournis !',waitT:'Poussiéron : attends qu’il ait le tournis',goT:'Va jouer avec Poussiéron, le boss du jour',stepT:'Bats Poussiéron, le boss du jour : frappe-le quand il a le tournis',
 G:null,make(){if(!this.G){const C=makePoussieron();C.g.scale.setScalar(.9);this.G=C}return this.G},
 upd(dt,t,phase){const C=this.G;if(!C)return;C.anim(dt,t,{dizzy:phase==='dizzy',roll:phase==='spin'||phase==='flee'?8:0,happy:phase==='dizzy'});
  if(phase==='spin')C.g.rotation.y+=dt*9;else C.g.rotation.y=Math.atan2(me.p.x-tm.p.x,me.p.z-tm.p.z)}};
jeuTest({POT,POW,POC,POK,POF,get POM(){return POM},get POKM(){return POKM},poMoundHit,poOpenMsg,poCloudHit,poPlaqueHit,poKidHit,poPadHit,poHopNext,get poTrial(){return poTrial()},get poStuckKid(){return poStuckKid}});
